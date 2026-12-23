/**
 * Live Wire — the WebGL2 renderer.
 *
 * Raw WebGL2, no libraries. Two texture slots (field R16F + halo RG16F)
 * hold the current and the previous logo, a new logo morphs in over 1.6 s,
 * the first one grows in over 1.4 s, colours and ink ease, the cursor heats
 * the outline on a damped spring, clicks send pulses and bursts of arcs.
 *
 * The host owns the canvas and the container; the engine owns the render
 * loop (paused off-screen by an IntersectionObserver), the pointer listeners
 * on the container and the GL context. Reduced motion (the visitor's
 * `prefers-reduced-motion` unless the host passes `options.reducedMotion`)
 * slows time to 0.2×, stops the flicker, the random arcs and the click pulses.
 */

import { ARCS, FRAGMENT, PULSES, VERTEX } from "./shaders";
import { spawnArc, type Arc, type ArcFocus, type TracedShape } from "./trace";

/** Everything the look reads, every frame. */
export interface LiveWireParams {
  /** Strand colour, `#rrggbb`. */
  color: string;
  /** Glow / halo colour, `#rrggbb`. */
  glowColor: string;
  /** Logo size as a fraction of the frame's shorter fit (0.2‥1). */
  scale: number;
  intensity: number;
  glow: number;
  thickness: number;
  /** 1‥6 strands (rounded). */
  strands: number;
  bend: number;
  crackle: number;
  arcs: number;
  flicker: number;
  /** Tinted body inside the logo (0‥1). */
  fill: number;
  speed: number;
  interactive: boolean;
  cursorIntensity: number;
  /** Cursor heat radius, CSS px. */
  cursorRadius: number;
  /** "light" = opaque ink strokes for a light background. */
  theme: "dark" | "light";
}

/** Keep the drawing buffer under this many device pixels. */
const PIXEL_BUDGET = 4e6;
/** The frame budget never takes the pixel ratio below this share: the
 *  strands are drawn in CSS px, so a lower ratio only softens them, and
 *  under 0.6 of a 2× screen the thin core starts to read as blur. */
const BUDGET_FLOOR = 0.6;

// ── Frame budget (tuned on a MacBook Air, 2026-11-25) ───────────────────
// The one adaptive-resolution policy the heavy tool engines inline (each
// engine file is shipped verbatim by "Copy prompt", so it stays
// self-contained). It watches the gap between this engine's frames: after a
// warm-up, a window where more than a tenth of the frames miss 60 Hz (a gap
// over 19 ms) steps `scale` (a multiplier on the canvas pixel ratio) down by
// 0.7–0.9 (more the slower the frames), never below `floor`. The scale that
// dropped frames becomes a ceiling; after a long clean run the scale creeps
// back up a step below it, so a laptop that heats up and cools down finds
// its level without oscillating. `reset()` after a look change (cross-fades
// and recompiles never count, and the ceiling is forgotten — the new look may
// be cheaper) and after a pause.
//
// GPU timer queries are not used: on Chrome / ANGLE-Metal (the MacBook Air)
// EXT_disjoint_timer_query_webgl2 reads 1.5–4× the real cost of a frame and
// moves with the GPU's clock, so it cannot say how much room there is.

const BUDGET_WINDOW = 45;
const BUDGET_SLOW_GAP_MS = 19;
const BUDGET_CALM_WINDOWS = 10;

class FrameBudget {
  scale = 1;
  private readonly gaps = new Float32Array(BUDGET_WINDOW);
  private count = 0;
  private skip = 30;
  private ceiling = 1;
  private calm = 0;

  private readonly floor: number;

  // A plain field, not a parameter property: the pasted file must compile
  // under `erasableSyntaxOnly` (the stock Vite template).
  constructor(floor: number) {
    this.floor = floor;
  }

  /** One drawn frame, `gapMs` after the previous one. True when `scale`
   *  changed (the caller resizes before its next draw). */
  sample(gapMs: number): boolean {
    // Not a frame interval (a clock that stood still or jumped back, a tab
    // resumed): ignored. A negative mean made `scale` NaN and the canvas
    // 0 × 0 (MacBook Air pass 2, found by the tool QA's virtual clock).
    if (!(gapMs > 0 && gapMs < 1000)) return false;
    if (this.skip > 0) {
      this.skip--;
      return false;
    }
    this.gaps[this.count++] = gapMs;
    if (this.count < BUDGET_WINDOW) return false;
    this.count = 0;
    let slow = 0;
    let sum = 0;
    for (let i = 0; i < BUDGET_WINDOW; i++) {
      const gap = this.gaps[i]!;
      sum += gap;
      if (gap > BUDGET_SLOW_GAP_MS) slow++;
    }
    const mean = sum / BUDGET_WINDOW;
    let next = this.scale;
    // At 50 fps on a 60 Hz screen most gaps are still 16.7 ms and every
    // fifth is 33 ms, so the share of missed frames decides, not the median.
    if (slow > BUDGET_WINDOW / 10) {
      this.ceiling = this.scale;
      // cost ∝ pixels ∝ scale²: aim the next window at ~14 ms, 0.7–0.9 a step.
      next = this.scale * Math.max(0.7, Math.min(0.9, Math.sqrt(14 / mean)));
      this.calm = 0;
    } else if (slow <= 1 && this.scale < this.ceiling && ++this.calm >= BUDGET_CALM_WINDOWS) {
      next = Math.min(this.ceiling * 0.95, this.scale * 1.08);
      this.calm = 0;
    }
    next = Math.round(Math.min(1, Math.max(this.floor, next)) * 40) / 40;
    if (next === this.scale) return false;
    this.scale = next;
    this.skip = 10;
    return true;
  }

  /** Forget the window and the ceiling (look change, resize, after a pause). */
  reset(): void {
    this.count = 0;
    this.skip = 30;
    this.calm = 0;
    this.ceiling = 1;
  }
}


type Vec3 = [number, number, number];

/** The continuous knobs a look change cross-fades (the rest switch at once). */
const FADED_KEYS = ["intensity", "glow", "thickness", "bend", "crackle", "fill"] as const;
type FadedKey = (typeof FADED_KEYS)[number];

const hexToRgb = (hex: string): Vec3 => {
  let h = String(hex || "").replace("#", "");
  if (h.length === 3) h = h.replace(/./g, (c) => c + c);
  const n = parseInt(h.slice(0, 6), 16);
  return Number.isNaN(n)
    ? [1, 1, 1]
    : [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

interface Slot {
  shape: TracedShape | null;
  field: WebGLTexture;
  glow: WebGLTexture;
}

interface Placement {
  fit: number;
  ox: number;
  oy: number;
  unit: number;
}

interface Pulse {
  x: number;
  y: number;
  born: number;
}

const UNIFORMS = [
  "tFieldFrom",
  "tGlowFrom",
  "tFieldTo",
  "tGlowTo",
  "uMapFrom",
  "uSizeFrom",
  "uMapTo",
  "uSizeTo",
  "uMorph",
  "uResolution",
  "uUnit",
  "uTime",
  "uPresence",
  "uHover",
  "uHoverRadius",
  "uPulses",
  "uPulseBoost",
  "uFlash",
  "uColor",
  "uGlowColor",
  "uIntensity",
  "uGlow",
  "uThickness",
  "uStrands",
  "uBend",
  "uCrackle",
  "uFlicker",
  "uFill",
  "uInk",
  "uArcEnds",
  "uArcShape",
] as const;
type UniformName = (typeof UNIFORMS)[number];

const compile = (gl: WebGL2RenderingContext, type: number, source: string): WebGLShader => {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Couldn't create a shader.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Live Wire shader failed to compile: ${log ?? ""}`);
  }
  return shader;
};

/** True when this browser can run the effect (WebGL2 + float textures). */
export const supportsLiveWire = (): boolean => {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
};

export class LiveWire {
  readonly canvas: HTMLCanvasElement;
  private readonly container: HTMLElement;
  private readonly gl: WebGL2RenderingContext;
  private program!: WebGLProgram;
  private vao!: WebGLVertexArrayObject;
  private buffers: WebGLBuffer[] = [];
  private loc!: Record<UniformName, WebGLUniformLocation | null>;
  private slots!: [Slot, Slot];

  private params: LiveWireParams;
  private readonly reducedMotion: boolean;
  private readonly arcEnds = new Float32Array(ARCS * 4);
  private readonly arcShape = new Float32Array(ARCS * 4);
  private readonly pulseData = new Float32Array(PULSES * 4);
  private readonly pointer = { x: 0, y: 0, over: false };
  private readonly hover = { x: 0, y: 0, vx: 0, vy: 0, power: 0 };
  private readonly sparks: Arc[] = [];
  private readonly pulses: Pulse[] = [];
  private readonly hues: [Vec3, Vec3] = [
    [1, 1, 1],
    [1, 1, 1],
  ];

  /** The eased knobs actually drawn (a look change fades them, see `fadeLook`). */
  private readonly shown: Record<FadedKey, number> = {
    intensity: 0, glow: 0, thickness: 0, bend: 0, crackle: 0, fill: 0,
  };
  /** A look change in progress: from what was on screen, over `dur` ms. */
  private fade: { start: number; dur: number; hues: [Vec3, Vec3]; knobs: Record<FadedKey, number> } | null =
    null;

  private incoming: TracedShape | null = null;
  private target = 0;
  private pending: TracedShape | null = null;
  private morph = 1;
  private burst: { x: number; y: number } | null = null;
  private progress = 0;
  private ink = 0;
  private settled = false;
  private time = 0;
  private width = 1;
  private height = 1;
  private raf = 0;
  private last = performance.now();
  private visible = true;
  private disposed = false;
  /** The context is lost (GPU reset): the loop waits for the restore. */
  private lost = false;
  /** Adaptive pixel ratio for the live loop (see {@link FrameBudget}). */
  private readonly budget = new FrameBudget(BUDGET_FLOOR);
  /** The budget moved, or a grab drew at full size: resize before the next draw. */
  private rescale = false;

  private readonly resizeObserver: ResizeObserver;
  private readonly intersectionObserver: IntersectionObserver;

  constructor(
    container: HTMLElement,
    canvas: HTMLCanvasElement,
    params: LiveWireParams,
    options: { reducedMotion?: boolean } = {},
  ) {
    this.container = container;
    this.canvas = canvas;
    this.params = params;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) throw new Error("WebGL2 is not available.");
    this.gl = gl;
    this.initGL();

    this.reducedMotion =
      options.reducedMotion ??
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ??
      false;

    canvas.addEventListener("webglcontextlost", this.onLost);
    canvas.addEventListener("webglcontextrestored", this.onRestored);
    container.addEventListener("pointermove", this.onMove);
    container.addEventListener("pointerdown", this.onDown);
    container.addEventListener("pointerleave", this.onLeave);
    container.addEventListener("pointercancel", this.onLeave);

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.intersectionObserver = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.start();
    });
    this.intersectionObserver.observe(container);

    this.resize();
    this.start();
  }

  /** Replace the look (read every frame; colours and ink ease on their own). */
  setParams(params: LiveWireParams): void {
    this.params = params;
  }

  /**
   * Cross-fade to the params set next (a preset switch): the colours and the
   * brightness knobs ease from what is on screen over `seconds`, on the same
   * smoothstep as the logo morph, instead of snapping (knobs) or racing ahead
   * of the morph (colours). Direct edits keep the quick ease.
   */
  fadeLook(seconds: number): void {
    if (!this.settled) return;
    this.fade = {
      start: performance.now(),
      dur: Math.max(1, seconds * 1000),
      hues: [[...this.hues[0]], [...this.hues[1]]],
      knobs: { ...this.shown },
    };
    this.budget.reset();
  }

  /** Show a traced logo: the first one grows in, later ones morph over. */
  setShape(shape: TracedShape): void {
    this.incoming = shape;
    this.budget.reset();
  }

  /** The canvas's CSS aspect (width / height). */
  get aspect(): number {
    return this.width / this.height;
  }

  /** Draw one frame now, without advancing time — for a PNG grab that reads
   *  the canvas in the same task (the buffer is not preserved). */
  renderNow(): void {
    // An export reads this canvas: draw it at the full pixel ratio, not the
    // budget's, and let the next frame go back to the budget size.
    if (this.budget.scale < 1) {
      this.resize(1);
      this.rescale = true;
    }
    this.draw(this.last, 0);
  }

  dispose(): void {
    this.disposed = true;
    this.visible = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.resizeObserver.disconnect();
    this.intersectionObserver.disconnect();
    const c = this.container;
    c.removeEventListener("pointermove", this.onMove);
    c.removeEventListener("pointerdown", this.onDown);
    c.removeEventListener("pointerleave", this.onLeave);
    c.removeEventListener("pointercancel", this.onLeave);
    this.canvas.removeEventListener("webglcontextlost", this.onLost);
    this.canvas.removeEventListener("webglcontextrestored", this.onRestored);
    if (this.lost) return;
    const gl = this.gl;
    for (const slot of this.slots) {
      gl.deleteTexture(slot.field);
      gl.deleteTexture(slot.glow);
    }
    for (const b of this.buffers) gl.deleteBuffer(b);
    gl.deleteVertexArray(this.vao);
    gl.deleteProgram(this.program);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }

  // ── internals ──────────────────────────────────────────────────────

  /** Program, triangle, uniforms and the two shape slots — at start and after a restore. */
  private initGL(): void {
    const gl = this.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);

    const program = gl.createProgram();
    if (!program) throw new Error("Couldn't create a program.");
    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error(`Live Wire program failed to link: ${gl.getProgramInfoLog(program) ?? ""}`);
    }
    this.program = program;

    // One triangle covering the viewport (ogl's `Triangle`).
    const vao = gl.createVertexArray();
    if (!vao) throw new Error("Couldn't create a vertex array.");
    this.vao = vao;
    gl.bindVertexArray(vao);
    const attribute = (name: string, data: number[]): WebGLBuffer => {
      const buffer = gl.createBuffer();
      if (!buffer) throw new Error("Couldn't create a buffer.");
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      const at = gl.getAttribLocation(program, name);
      if (at >= 0) {
        gl.enableVertexAttribArray(at);
        gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      }
      return buffer;
    };
    this.buffers = [
      attribute("position", [-1, -1, 3, -1, -1, 3]),
      attribute("uv", [0, 0, 2, 0, 0, 2]),
    ];
    gl.bindVertexArray(null);

    const loc = {} as Record<UniformName, WebGLUniformLocation | null>;
    for (const name of UNIFORMS) loc[name] = gl.getUniformLocation(program, name);
    this.loc = loc;

    const makeSlot = (): Slot => ({
      shape: null,
      field: this.makeTexture(gl.R16F, gl.RED, 1, 1, new Float32Array([1000])),
      glow: this.makeTexture(gl.RG16F, gl.RG, 1, 1, new Float32Array([0, 0])),
    });
    // After a restore the traced shapes go back on the GPU.
    const shapes = this.slots ? [this.slots[0].shape, this.slots[1].shape] : [null, null];
    this.slots = [makeSlot(), makeSlot()];
    this.slots.forEach((slot, i) => {
      const shape = shapes[i];
      if (shape) this.load(slot, shape);
    });
  }

  /** preventDefault lets the browser restore the context; the loop stops. */
  private readonly onLost = (e: Event): void => {
    e.preventDefault();
    this.lost = true;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  };

  /** Rebuild every GL object, re-upload the shapes, and resume. */
  private readonly onRestored = (): void => {
    if (this.disposed) return;
    this.lost = false;
    this.initGL();
    this.start();
  };

  private makeTexture(
    internalFormat: number,
    format: number,
    width: number,
    height: number,
    data: Float32Array,
  ): WebGLTexture {
    const gl = this.gl;
    const texture = gl.createTexture();
    if (!texture) throw new Error("Couldn't create a texture.");
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.upload(texture, internalFormat, format, width, height, data);
    return texture;
  }

  private upload(
    texture: WebGLTexture,
    internalFormat: number,
    format: number,
    width: number,
    height: number,
    data: Float32Array,
  ): void {
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, width, height, 0, format, gl.FLOAT, data);
  }

  private load(slot: Slot, next: TracedShape): void {
    const gl = this.gl;
    slot.shape = next;
    this.upload(slot.field, gl.R16F, gl.RED, next.width, next.height, next.field);
    this.upload(slot.glow, gl.RG16F, gl.RG, next.glowWidth, next.glowHeight, next.glow);
  }

  private place(shape: TracedShape): Placement {
    const s = this.params;
    const { width, height } = this;
    const fit = Math.max(
      1e-4,
      Math.min((width * s.scale) / shape.logoWidth, (height * s.scale) / shape.logoHeight),
    );
    return {
      fit,
      ox: width / 2 - (shape.pad + shape.logoWidth / 2) * fit,
      oy: height / 2 - (shape.pad + shape.logoHeight / 2) * fit,
      unit: (Math.max(shape.logoWidth, shape.logoHeight) * fit) / 100,
    };
  }

  private readonly resize = (scale = this.budget.scale): void => {
    this.width = Math.max(1, this.container.clientWidth);
    this.height = Math.max(1, this.container.clientHeight);
    const dpr =
      Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(PIXEL_BUDGET / (this.width * this.height))) * scale;
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
  };

  private start(): void {
    if (this.raf || !this.visible || this.disposed || this.lost) return;
    this.last = performance.now();
    this.budget.reset();
    this.raf = requestAnimationFrame(this.frame);
  }

  private readonly frame = (now: number): void => {
    this.raf = 0;
    const gap = now - this.last;
    const dt = Math.min(0.05, Math.max(0, gap / 1000));
    this.last = now;
    if (this.rescale) {
      this.rescale = false;
      this.resize();
    }
    this.draw(now, dt);
    // A morph draws two logos; only settled frames count.
    if (this.morph >= 1 && this.budget.sample(gap)) this.rescale = true;
    if (this.visible && !this.disposed && !this.lost) this.raf = requestAnimationFrame(this.frame);
  };

  private draw(now: number, dt: number): void {
    const s = this.params;
    const { slots, sparks, pulses, hover, pointer, arcEnds, arcShape, pulseData } = this;

    const incoming = this.incoming;
    if (incoming && incoming !== slots[this.target].shape) this.pending = incoming;
    if (this.pending && this.morph >= 1) {
      if (slots[this.target].shape) {
        this.target = 1 - this.target;
        this.morph = 0;
        sparks.length = 0;
      }
      this.load(slots[this.target], this.pending);
      this.pending = null;
    }
    if (this.morph < 1) this.morph = Math.min(1, this.morph + dt / (this.pending ? 0.3 : 1.6));

    const to = slots[this.target].shape;
    const from = this.morph < 1 ? slots[1 - this.target].shape : null;
    if (to) this.progress = Math.min(1, this.progress + dt / 1.4);
    const progress = this.progress;
    const presence = progress * progress * (3 - 2 * progress);
    if (!to) return;

    const near = this.place(to);
    const far = from ? this.place(from) : near;
    const morph = this.morph;
    const blend = morph * morph * (3 - 2 * morph);
    const unit = far.unit + (near.unit - far.unit) * blend;

    const engaged = s.interactive && pointer.over;
    if (engaged && hover.power < 0.01) {
      hover.x = pointer.x;
      hover.y = pointer.y;
      hover.vx = 0;
      hover.vy = 0;
    }
    hover.vx += ((pointer.x - hover.x) * 120 - hover.vx * 19) * dt;
    hover.vy += ((pointer.y - hover.y) * 120 - hover.vy * 19) * dt;
    hover.x += hover.vx * dt;
    hover.y += hover.vy * dt;
    hover.power +=
      ((engaged ? 1 : 0) - hover.power) * (1 - Math.exp(-dt / (engaged ? 0.3 : 0.55)));

    const motion = this.reducedMotion ? 0.2 : 1;
    this.time += dt * s.speed * motion;
    const time = this.time;

    for (let i = sparks.length - 1; i >= 0; i--) {
      if (time - sparks[i].born > sparks[i].life) sparks.splice(i, 1);
    }
    const focus = (spot: { x: number; y: number }): ArcFocus => ({
      x: (spot.x - near.ox) / near.fit,
      y: (spot.y - near.oy) / near.fit,
      radius: Math.max(1, s.cursorRadius) / near.fit,
    });
    if (this.burst && morph >= 1 && s.arcs > 0) {
      for (let i = 0; i < 3 && sparks.length < ARCS; i++) {
        const spark = spawnArc(to, time, focus(this.burst));
        if (spark) sparks.push(spark);
      }
    }
    this.burst = null;
    if (!this.reducedMotion && presence > 0.8 && morph >= 1 && sparks.length < ARCS) {
      const chance = dt * s.speed * s.arcs;
      if (Math.random() < chance * 6 * hover.power * s.cursorIntensity) {
        const spark = spawnArc(to, time, focus(hover));
        if (spark) sparks.push(spark);
      } else if (Math.random() < chance * 2.2) {
        const spark = spawnArc(to, time, null);
        if (spark) sparks.push(spark);
      }
    }

    for (let i = 0; i < ARCS; i++) {
      const o = i * 4;
      const spark = sparks[i];
      if (!spark) {
        arcShape[o + 1] = 0;
        continue;
      }
      const k = (time - spark.born) / spark.life;
      arcEnds[o] = near.ox + spark.ax * near.fit;
      arcEnds[o + 1] = near.oy + spark.ay * near.fit;
      arcEnds[o + 2] = near.ox + spark.bx * near.fit;
      arcEnds[o + 3] = near.oy + spark.by * near.fit;
      arcShape[o] = spark.bow * near.fit;
      arcShape[o + 1] = Math.sin(Math.PI * Math.min(1, Math.max(0, k))) * presence;
      arcShape[o + 2] = spark.seed;
    }

    let boost = 0;
    let flash = 0;
    for (let i = pulses.length - 1; i >= 0; i--) {
      if ((now - pulses[i].born) / 1000 > 2) pulses.splice(i, 1);
    }
    for (let i = 0; i < PULSES; i++) {
      const o = i * 4;
      const pulse = pulses[i];
      if (!pulse) {
        pulseData[o + 3] = 0;
        continue;
      }
      const age = (now - pulse.born) / 1000;
      pulseData[o] = pulse.x;
      pulseData[o + 1] = pulse.y;
      pulseData[o + 2] = age;
      pulseData[o + 3] = 1;
      boost = Math.max(boost, Math.exp(-age * 1.7));
      flash += Math.exp(-age * 7);
    }

    const targets = [hexToRgb(s.color), hexToRgb(s.glowColor)];
    const fade = this.fade;
    if (fade) {
      const k = Math.min(1, (now - fade.start) / fade.dur);
      const e = k * k * (3 - 2 * k);
      for (let i = 0; i < 2; i++) {
        for (let c = 0; c < 3; c++) this.hues[i][c] = fade.hues[i][c] + (targets[i][c] - fade.hues[i][c]) * e;
      }
      for (const key of FADED_KEYS) this.shown[key] = fade.knobs[key] + (s[key] - fade.knobs[key]) * e;
      if (k >= 1) this.fade = null;
    } else {
      const shift = this.settled ? 1 - Math.exp(-dt / 0.35) : 1;
      for (let i = 0; i < 2; i++) {
        for (let c = 0; c < 3; c++) this.hues[i][c] += (targets[i][c] - this.hues[i][c]) * shift;
      }
      for (const key of FADED_KEYS) this.shown[key] = s[key];
    }
    this.settled = true;
    this.ink += ((s.theme === "light" ? 1 : 0) - this.ink) * (1 - Math.exp(-dt / 0.25));

    const gl = this.gl;
    const u = this.loc;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.program);

    const fromSlot = slots[1 - this.target];
    const toSlot = slots[this.target];
    const bind = (unitIndex: number, texture: WebGLTexture, at: WebGLUniformLocation | null) => {
      gl.activeTexture(gl.TEXTURE0 + unitIndex);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(at, unitIndex);
    };
    bind(0, fromSlot.field, u.tFieldFrom);
    bind(1, fromSlot.glow, u.tGlowFrom);
    bind(2, toSlot.field, u.tFieldTo);
    bind(3, toSlot.glow, u.tGlowTo);

    gl.uniform4f(u.uMapTo, near.ox, near.oy, near.fit, to.glowOffset);
    gl.uniform4f(u.uSizeTo, to.width, to.height, to.glowWidth, to.glowHeight);
    if (from) {
      gl.uniform4f(u.uMapFrom, far.ox, far.oy, far.fit, from.glowOffset);
      gl.uniform4f(u.uSizeFrom, from.width, from.height, from.glowWidth, from.glowHeight);
    } else {
      gl.uniform4f(u.uMapFrom, 0, 0, 1, 0);
      gl.uniform4f(u.uSizeFrom, 1, 1, 1, 1);
    }
    gl.uniform1f(u.uMorph, morph);
    gl.uniform2f(u.uResolution, this.width, this.height);
    gl.uniform1f(u.uUnit, unit);
    gl.uniform1f(u.uTime, time);
    gl.uniform1f(u.uPresence, presence);
    gl.uniform3f(u.uHover, hover.x, hover.y, hover.power * Math.max(0, s.cursorIntensity));
    gl.uniform1f(u.uHoverRadius, Math.max(1, s.cursorRadius));
    gl.uniform4fv(u.uPulses, pulseData);
    gl.uniform1f(u.uPulseBoost, boost);
    gl.uniform1f(u.uFlash, flash);
    gl.uniform3fv(u.uColor, this.hues[0]);
    gl.uniform3fv(u.uGlowColor, this.hues[1]);
    const shown = this.shown;
    gl.uniform1f(u.uIntensity, shown.intensity);
    gl.uniform1f(u.uGlow, shown.glow);
    gl.uniform1f(u.uThickness, shown.thickness);
    gl.uniform1f(u.uStrands, Math.max(1, Math.min(6, Math.round(s.strands))));
    gl.uniform1f(u.uBend, shown.bend);
    gl.uniform1f(u.uCrackle, shown.crackle);
    gl.uniform1f(u.uFlicker, this.reducedMotion ? 0 : s.flicker);
    gl.uniform1f(u.uFill, shown.fill);
    gl.uniform1f(u.uInk, this.ink);
    gl.uniform4fv(u.uArcEnds, arcEnds);
    gl.uniform4fv(u.uArcShape, arcShape);

    gl.bindVertexArray(this.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }

  private readonly onMove = (e: PointerEvent): void => {
    const rect = this.container.getBoundingClientRect();
    this.pointer.x = e.clientX - rect.left;
    this.pointer.y = e.clientY - rect.top;
    this.pointer.over = true;
  };

  private readonly onDown = (e: PointerEvent): void => {
    this.onMove(e);
    if (!this.params.interactive || this.reducedMotion) return;
    this.pulses.push({ x: this.pointer.x, y: this.pointer.y, born: performance.now() });
    if (this.pulses.length > PULSES) this.pulses.shift();
    this.burst = { x: this.pointer.x, y: this.pointer.y };
  };

  private readonly onLeave = (): void => {
    this.pointer.over = false;
  };
}

