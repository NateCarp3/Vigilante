/**
 * Vigilante — the Live Wire outline around the mascot logo in the store's header.
 *
 * lib/live-wire is the Live Wire prompt's code, verbatim. This file only fits it to the header:
 * the logo the engine traces is the mascot image itself, and the effect's layer sits behind
 * the logo, sized and centred so the traced outline lands exactly on the visible mascot. The
 * look uses the effect's light theme (ink strokes) in Vigilante red, because the header is
 * light. Without WebGL2 the logo simply shows as before.
 */

import { LiveWire, supportsLiveWire, type LiveWireParams } from "./lib/live-wire/engine";
import { traceShape } from "./lib/live-wire/trace";

/** The prompt's settings, recoloured for the light header: red ink strokes. */
const SETTINGS: LiveWireParams = {
  color: "#e3242b",
  glowColor: "#ff5a5f",
  theme: "light",
  interactive: true,
  scale: 0.7, // replaced so the traced outline lands on the logo
  intensity: 1,
  glow: 1.4,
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

/** Room around the logo for the strands, the glow and the arcs, CSS px. */
const MARGIN = 28;

/** The visible (non-transparent) part of the image, as fractions of its size. */
const contentBox = (img: HTMLImageElement) => {
  const w = 200;
  const h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { x: 0, y: 0, w: 1, h: 1 };
  ctx.drawImage(img, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h).data;
  let left = w;
  let top = h;
  let right = -1;
  let bottom = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] < 8) continue;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
  }
  if (right < 0) return { x: 0, y: 0, w: 1, h: 1 };
  return { x: left / w, y: top / h, w: (right - left + 1) / w, h: (bottom - top + 1) / h };
};

const mount = (link: HTMLElement, img: HTMLImageElement): void => {
  const box = document.createElement("div");
  box.className = "logo-wire";
  box.setAttribute("aria-hidden", "true");
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "display:block;width:100%;height:100%";
  box.appendChild(canvas);
  link.prepend(box);

  const content = contentBox(img);
  /** Put the layer around the logo's visible part, and fit the traced outline onto it. */
  const layout = (): LiveWireParams => {
    const w = img.offsetWidth * content.w;
    const h = img.offsetHeight * content.h;
    const left = img.offsetLeft + img.offsetWidth * content.x;
    const top = img.offsetTop + img.offsetHeight * content.y;
    box.style.left = `${left - MARGIN}px`;
    box.style.top = `${top - MARGIN}px`;
    box.style.width = `${w + MARGIN * 2}px`;
    box.style.height = `${h + MARGIN * 2}px`;
    const long = Math.max(w, h, 1);
    return { ...SETTINGS, scale: long / (long + MARGIN * 2) };
  };

  let engine: LiveWire;
  try {
    engine = new LiveWire(box, canvas, layout());
  } catch {
    box.remove();
    return;
  }
  // The strands react to the cursor and to clicks on the logo; the layer itself lets them through.
  const forward = (e: PointerEvent) => {
    if (e.target === box) return;
    box.dispatchEvent(
      new PointerEvent(e.type, { clientX: e.clientX, clientY: e.clientY, pointerId: e.pointerId, button: e.button, bubbles: false }),
    );
  };
  for (const t of ["pointermove", "pointerdown", "pointerleave", "pointercancel"]) link.addEventListener(t, forward as EventListener);
  // The header logo shrinks on phones: follow its size.
  new ResizeObserver(() => engine.setParams(layout())).observe(img);
  const shape = traceShape(img);
  if (shape) engine.setShape(shape);
  link.classList.add("wired");
};

const start = (): void => {
  const link = document.querySelector<HTMLElement>(".site-header .logo");
  const img = link?.querySelector<HTMLImageElement>("img");
  if (!link || !img || !supportsLiveWire()) return;
  if (img.complete && img.naturalWidth) mount(link, img);
  else img.addEventListener("load", () => mount(link, img), { once: true });
};

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
