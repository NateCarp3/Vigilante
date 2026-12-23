"""Pre-render the holo card stills (static/images/holo/<slug>.webp) for every product.

The site draws a missing still in the visitor's browser, so this is optional: it just makes
the shop grid show the cards instantly. Run it after adding products:

    pip install playwright pillow && python -m playwright install chromium
    flask --app app run --port 5055        # in another terminal
    python tools/render_holo_stills.py     # writes static/images/holo/*.webp
"""
import argparse
import base64
import io
import os
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from app import PRODUCTS  # noqa: E402

OUT = os.path.join(ROOT, "static", "images", "holo")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", default="http://localhost:5055")
    ap.add_argument("--size", type=int, default=720, help="saved size in px (rendered at 2x)")
    ap.add_argument("--only", nargs="*", help="slugs to render (default: all)")
    ap.add_argument("--font-dir", help="folder with inter-latin-{400,500,600,700}-normal.woff2, if Google Fonts is unreachable")
    ap.add_argument("--chrome", help="path to a Chrome/Chromium binary")
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    items = [p for p in PRODUCTS if not args.only or p["slug"] in args.only]

    with sync_playwright() as pw:
        launch = {"args": ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]}
        if args.chrome:
            launch["executable_path"] = args.chrome
        browser = pw.chromium.launch(**launch)
        page = browser.new_page()
        page.on("console", lambda m: print("  [page]", m.text) if m.type == "error" else None)
        page.goto(args.url + "/order/success")
        page.wait_for_function("window.VigiHolo")
        if args.font_dir:
            css = ""
            for w in (400, 500, 600, 700):
                with open(os.path.join(args.font_dir, f"inter-latin-{w}-normal.woff2"), "rb") as f:
                    b64 = base64.b64encode(f.read()).decode()
                css += f'@font-face{{font-family:"Inter";font-weight:{w};src:url(data:font/woff2;base64,{b64}) format("woff2")}}\n'
            page.add_style_tag(content=css)
        for p in items:
            data = dict(p["card"], src=f"/static/images/{p['cutout']}")
            b64 = page.evaluate(
                """async ([d, size]) => {
                    const blob = await window.VigiHolo.renderStill(d, size);
                    const buf = new Uint8Array(await blob.arrayBuffer());
                    let s = ""; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
                    return btoa(s);
                }""",
                [data, args.size * 2],
            )
            img = Image.open(io.BytesIO(base64.b64decode(b64))).convert("RGBA")
            img = img.resize((args.size, args.size), Image.LANCZOS)
            path = os.path.join(OUT, p["slug"] + ".webp")
            img.save(path, "WEBP", quality=88, method=6)
            print("wrote", os.path.relpath(path, ROOT), f"{os.path.getsize(path) // 1024} KB")
        browser.close()


if __name__ == "__main__":
    main()
