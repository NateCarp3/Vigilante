/**
 * Vigilante — the Live Wire outline around the product tiles (in place of their drop shadow).
 *
 * lib/live-wire is the Live Wire prompt's code, verbatim. This file only fits it to the shop:
 * the "logo" each engine traces is the tile's own rounded rectangle, sized so the strands run
 * along the tile's border (the layer sits behind the tile, so only the aura outside its border
 * shows, like the shadow it replaces), and the look uses the effect's light theme (ink strokes) in
 * Vigilante red because the shop's background is light.
 *
 * Browsers allow only ~16 WebGL canvases at once, so engines run only on tiles on or near the
 * screen (at most MAX_LIVE), are created as tiles scroll in and released as they scroll far
 * away. Tiles without an engine (no WebGL2, or over the cap) keep their usual drop shadow.
 */

import { LiveWire, supportsLiveWire, type LiveWireParams } from "./lib/live-wire/engine";
import { traceShape, type TracedShape } from "./lib/live-wire/trace";

/** The prompt's settings, recoloured for the light shop: red ink strokes. */
const SETTINGS: LiveWireParams = {
  color: "#e3242b",
  glowColor: "#ff5a5f",
  theme: "light",
  interactive: true,
  scale: 0.7, // replaced per tile so the traced outline lands on the tile's border
  intensity: 1,
  glow: 1,
  fill: 0,
  thickness: 1.8,
  strands: 2,
  bend: 0.35,
  crackle: 0.6,
  arcs: 0.4,
  flicker: 0.35,
  speed: 1.6,
  cursorIntensity: 0.75,
  cursorRadius: 100,
};

/** Room around the tile for the strands, the glow and the arcs, CSS px. */
const MARGIN = 60;
const MAX_LIVE = window.matchMedia?.("(max-width: 760px)").matches ? 6 : 10;

interface Live {
  engine: LiveWire;
  canvas: HTMLCanvasElement;
  box: HTMLElement;
  key: string;
  forget: () => void;
}

const live = new Map<HTMLElement, Live>();
const shapes = new Map<string, Promise<TracedShape | null>>();

/**
 * The tile's outline as an SVG data URL: a filled rounded rectangle the tile's size, on a
 * transparent margin (the tracer reads coverage from alpha only when the image has clear
 * pixels; the margin isn't part of the traced logo's box).
 */
const outlineOf = (w: number, h: number, r: number): string => {
  const m = Math.round(Math.max(w, h) * 0.08);
  return (
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w + m * 2}" height="${h + m * 2}" viewBox="0 0 ${w + m * 2} ${h + m * 2}">` +
        `<rect x="${m}" y="${m}" width="${w}" height="${h}" rx="${r}" ry="${r}" fill="#fff"/></svg>`,
    )
  );
};

/** Traced once per tile size (every tile in a row shares it). */
const shapeFor = (w: number, h: number, r: number): Promise<TracedShape | null> => {
  const key = `${w}x${h}r${r}`;
  let p = shapes.get(key);
  if (!p) {
    p = new Promise((resolve) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => resolve(traceShape(image));
      image.onerror = () => resolve(null);
      image.src = outlineOf(w, h, r);
    });
    shapes.set(key, p);
  }
  return p;
};

const sizeOf = (card: HTMLElement) => {
  const w = Math.round(card.offsetWidth / 4) * 4;
  const h = Math.round(card.offsetHeight / 4) * 4;
  const r = Math.round(parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0);
  return { w: Math.max(8, w), h: Math.max(8, h), r };
};

/** Fit the traced rectangle onto the tile: the engine fits to scale × the box's shorter fit. */
const paramsFor = (w: number, h: number): LiveWireParams => {
  const long = Math.max(w, h);
  return { ...SETTINGS, scale: long / (long + MARGIN * 2) };
};

/** False when every engine slot is taken (the tile waits for one to free up). */
const attach = (wrap: HTMLElement): boolean => {
  if (live.has(wrap)) return true;
  if (live.size >= MAX_LIVE) return false;
  const card = wrap.querySelector<HTMLElement>(".card");
  if (!card) return true;
  const box = document.createElement("div");
  box.className = "card-wire";
  box.setAttribute("aria-hidden", "true");
  box.style.inset = `-${MARGIN}px`;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "display:block;width:100%;height:100%";
  box.appendChild(canvas);
  wrap.appendChild(box);
  const { w, h, r } = sizeOf(card);
  let engine: LiveWire;
  try {
    engine = new LiveWire(box, canvas, paramsFor(w, h));
  } catch {
    box.remove();
    return true;
  }
  // The strands react to the cursor and to clicks on the tile; the layer itself lets them through.
  const forward = (e: PointerEvent) => {
    if (e.target === box) return; // our own copy bubbling back up
    box.dispatchEvent(
      new PointerEvent(e.type, { clientX: e.clientX, clientY: e.clientY, pointerId: e.pointerId, button: e.button, bubbles: false }),
    );
  };
  const types = ["pointermove", "pointerdown", "pointerleave", "pointercancel"] as const;
  types.forEach((t) => wrap.addEventListener(t, forward));
  // A new tile size (a resized window) traces a new outline; the engine morphs to it.
  let key = `${w}x${h}r${r}`;
  const resized = new ResizeObserver(() => {
    const next = sizeOf(card);
    const nextKey = `${next.w}x${next.h}r${next.r}`;
    if (nextKey === key) return;
    key = nextKey;
    engine.setParams(paramsFor(next.w, next.h));
    void shapeFor(next.w, next.h, next.r).then((shape) => shape && engine.setShape(shape));
  });
  resized.observe(card);
  const entry: Live = {
    engine,
    canvas,
    box,
    key,
    forget: () => {
      resized.disconnect();
      types.forEach((t) => wrap.removeEventListener(t, forward));
    },
  };
  live.set(wrap, entry);
  wrap.classList.add("wired");
  void shapeFor(w, h, r).then((shape) => {
    if (shape && live.get(wrap) === entry) engine.setShape(shape);
  });
  return true;
};

const detach = (wrap: HTMLElement): void => {
  const entry = live.get(wrap);
  if (!entry) return;
  live.delete(wrap);
  entry.forget();
  entry.engine.dispose();
  entry.box.remove();
  wrap.classList.remove("wired");
};

const start = (): void => {
  const wraps = Array.from(document.querySelectorAll<HTMLElement>(".card-wrap"));
  if (!wraps.length || !supportsLiveWire()) return;
  // Tiles come and go as they scroll near the screen; new engines are spread out so each
  // shader compile lands in its own frame.
  const waiting = new Set<HTMLElement>();
  let timer = 0;
  const pump = () => {
    timer = 0;
    const next = wraps.find((w) => waiting.has(w));
    if (!next || !attach(next)) return; // all slots busy: wait for a tile to leave
    waiting.delete(next);
    if (waiting.size) timer = window.setTimeout(pump, 60);
  };
  const near = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const wrap = e.target as HTMLElement;
        if (e.isIntersecting) waiting.add(wrap);
        else {
          waiting.delete(wrap);
          detach(wrap);
        }
      }
      if (waiting.size && !timer) timer = window.setTimeout(pump, 0);
    },
    { rootMargin: "150px 0px" },
  );
  wraps.forEach((w) => near.observe(w));
};

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
