/**
 * Vigilante — the holo cards on the site.
 *
 * The engine in lib/holo-card is ported verbatim from the holo card prompt. This file only
 * adapts it to the store: the product's cut-out photo is the card's art (its transparent
 * background becomes bare foil), and the product's name, category, description and price
 * are the card's text.
 *
 *  - Product page: one live card that tilts toward the cursor (`[data-holo-live]`).
 *  - Grids and the lineup: still images of the card. Pre-rendered stills ship in
 *    static/images/holo/; any product without one (a new product) gets its still drawn
 *    here, in the browser, from `[data-holo-pending]` images.
 */

import { HoloCard } from "@/lib/holo-card/engine";
import { composeCard, prepareFonts } from "@/lib/holo-card/compose";
import { shapeOf, type HoloSettings, type HoloText } from "@/data/holo-card-presets";

/** The prompt's exact settings, with the store's colours for the stage glow. */
export const SETTINGS: HoloSettings = {
  template: "trading",
  art: "fox",
  foil: "spectrum",
  foilGain: 1,
  foilScale: 1,
  hue: 0,
  chroma: 1,
  sparkle: 0.7,
  artFoil: 0.35,
  frameFoil: 1,
  foilTint: "#ffffff",
  glare: 1,
  softness: 0.5,
  ambient: 0.9,
  bloom: 0.7,
  lightColor: "#ffffff",
  tilt: 22,
  bounce: 0.55,
  sway: 0.6,
  gyro: true,
  stock: "#141019",
  ink: "#fff1dc",
  edge: "#2a1a22",
  finish: "foil",
  radius: 0.042,
  thickness: 0.016,
  relief: 1,
  artZoom: 1,
  artX: 0,
  artY: 0,
  background: "#0b0b10",
  glowColor: "#e3242b",
  glow: 0.8,
};

export interface ProductCardData {
  /** URL of the cut-out photo (transparent background). */
  src: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  number: string;
}

const SHAPE = shapeOf(SETTINGS.template, SETTINGS.radius, SETTINGS.thickness);
/** The trading layout's art window is 85 × 76 units of the card's width. */
const ART_ASPECT = 85 / 76;

let fontsReady: Promise<void> | null = null;
const fonts = (): Promise<void> => {
  if (!fontsReady) {
    // The card's type follows the site's body face.
    document.body.style.setProperty("--font-general", '"Inter"');
    fontsReady = prepareFonts();
  }
  return fontsReady;
};

const images = new Map<string, Promise<HTMLImageElement>>();
const loadImage = (src: string): Promise<HTMLImageElement> => {
  let p = images.get(src);
  if (!p) {
    p = new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Couldn't load ${src}`));
      img.src = src;
    });
    images.set(src, p);
  }
  return p;
};

/**
 * The cut-out, centred in a transparent canvas shaped like the art window, so the whole
 * garment shows (the engine fills the window edge to edge) with foil all around it.
 */
const artOf = (img: HTMLImageElement): HTMLCanvasElement => {
  const w = 1100;
  const h = Math.round(w / ART_ASPECT);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const pad = 0.07;
  const k = Math.min((w * (1 - pad * 2)) / img.naturalWidth, (h * (1 - pad * 2)) / img.naturalHeight);
  const dw = img.naturalWidth * k;
  const dh = img.naturalHeight * k;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  return canvas;
};

const textOf = (d: ProductCardData): HoloText => ({
  eyebrow: d.eyebrow,
  title: d.title,
  subtitle: d.subtitle,
  number: d.number,
});

const dataOf = (el: HTMLElement): ProductCardData => ({
  src: el.dataset.holoSrc ?? "",
  title: el.dataset.holoTitle ?? "",
  eyebrow: el.dataset.holoEyebrow ?? "",
  subtitle: el.dataset.holoSub ?? "",
  number: el.dataset.holoNumber ?? "",
});

// ── The live card (product page) ─────────────────────────────────────

const mountLive = async (stage: HTMLElement): Promise<void> => {
  const data = dataOf(stage);
  await fonts();
  const img = await loadImage(data.src);
  const canvas = document.createElement("canvas");
  canvas.className = "holo-canvas";
  canvas.style.cssText = "position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:pan-y";
  stage.appendChild(canvas);
  let card: HoloCard;
  try {
    card = new HoloCard(stage, canvas, SETTINGS);
  } catch {
    canvas.remove(); // No WebGL2: the still image under it stays.
    return;
  }
  const print = (art: HTMLImageElement, fade: number) => {
    const sheets = composeCard({ settings: SETTINGS, text: textOf(data), upload: artOf(art) }, SHAPE);
    card.setSheets(sheets, { settings: SETTINGS, fade });
  };
  print(img, 0);
  stage.classList.add("holo-live");
  // Another photo of the product (the thumbnails under the card).
  stage.addEventListener("holo:art", (e) => {
    const src = (e as CustomEvent<string>).detail;
    void loadImage(src).then((next) => print(next, 0.45));
  });
};

// ── Stills (grids, lineup) ───────────────────────────────────────────

let stillCard: { card: HoloCard; size: number } | null = null;
let queue: Promise<unknown> = Promise.resolve();

/** A still of the card, with a transparent background, as a PNG blob. */
export const renderStill = (data: ProductCardData, size = 700, pose = { yaw: 0.2, pitch: 0.1 }): Promise<Blob> => {
  const job = queue.then(async () => {
    await fonts();
    const img = await loadImage(data.src);
    if (!stillCard || stillCard.size !== size) {
      const box = document.createElement("div");
      box.style.cssText = `position:fixed;left:-${size * 3}px;top:0;width:${size}px;height:${size}px;pointer-events:none`;
      document.body.appendChild(box);
      const canvas = document.createElement("canvas");
      box.appendChild(canvas);
      // Static, no motion: the card holds the pose it is given.
      stillCard = { card: new HoloCard(box, canvas, SETTINGS, true, true), size };
    }
    const { card } = stillCard;
    const sheets = composeCard(
      { settings: SETTINGS, text: textOf(data), upload: artOf(img), frontOnly: true, longEdge: 1200 },
      SHAPE,
    );
    card.setSheets(sheets, { settings: SETTINGS, fade: 0 });
    // Pose the springs directly (the loop isn't running for an off-screen card).
    const springs = card as unknown as {
      yaw: { x: number; v: number };
      pitch: { x: number; v: number };
      aim: { x: number; y: number };
    };
    springs.yaw.x = pose.yaw;
    springs.yaw.v = 0;
    springs.pitch.x = pose.pitch;
    springs.pitch.v = 0;
    springs.aim.x = 0.25;
    springs.aim.y = 0.45;
    const out = document.createElement("canvas");
    out.width = size;
    out.height = size;
    const ctx = out.getContext("2d");
    if (!ctx) throw new Error("No 2D canvas.");
    card.capture(size, size, ctx, true);
    return new Promise<Blob>((resolve, reject) =>
      out.toBlob((b) => (b ? resolve(b) : reject(new Error("Still failed."))), "image/png"),
    );
  });
  queue = job.catch(() => undefined);
  return job;
};

/** Draw the stills that weren't pre-rendered, one at a time, swapping each in. */
const fillPending = async (): Promise<void> => {
  const pending = Array.from(document.querySelectorAll<HTMLImageElement>("img[data-holo-pending]"));
  if (!pending.length) return;
  for (const img of pending) {
    try {
      // A software GPU takes seconds a card: leave the plain photos there.
      if (stillCard?.card.software) return;
      const blob = await renderStill(dataOf(img));
      img.src = URL.createObjectURL(blob);
      img.removeAttribute("data-holo-pending");
      img.classList.add("holo-still");
    } catch {
      return; // No WebGL2: the plain cut-outs stay.
    }
  }
};

const start = () => {
  document.querySelectorAll<HTMLElement>("[data-holo-live]").forEach((el) => {
    void mountLive(el).catch((err: unknown) => console.error("Holo card:", err));
  });
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  (idle ?? ((cb: () => void) => setTimeout(cb, 300)))(() => void fillPending());
};

(window as unknown as { VigiHolo: unknown }).VigiHolo = { renderStill, SETTINGS };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
