# Vigilante storefront (Flask)

## Run it

```
cd C:\Users\cyntc\flask\Vigilante
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000

## Pages

- `/` — homepage (hero, best sellers, Vigi University, just landed, categories, newsletter)
- `/shop`, `/shop/tees`, `/shop/sets`, `/shop/headwear` — product grids
- `/product/<slug>` — product page (size, quantity, add to cart)

## Where things live

- `app.py` — the product catalog (`PRODUCTS`). Set each `price` to a number (e.g. `45`) to replace the `$[XX]` placeholders.
- `templates/` — page HTML (Jinja). `base.html` holds the header, footer and cart drawer.
- `static/css/style.css` — all styling. Change `--accent` to recolor the site.
- `static/js/cart.js` — cart (saved in the browser for now; checkout isn't connected yet).
- `static/images/` — product photos.

## Still to fill in

Anything in `[BRACKETS]`: prices, free-shipping threshold, offer strip, fabric/fit details,
shipping & return policy, payment methods, BNPL provider, and extra product photos.

## Stripe checkout

Checkout sends shoppers to a Stripe-hosted payment page. Prices are always taken from `app.py`,
never from the browser. Orders of $60+ get free shipping; Stripe collects the shipping address.

Set these in **Render → your service → Environment**:

| Key | Value |
|---|---|
| `STRIPE_SECRET_KEY` | From Stripe Dashboard → Developers → API keys. Use `sk_test_...` to test, `sk_live_...` to go live. |
| `STANDARD_SHIPPING` | What to charge for shipping on orders under $60, in dollars, e.g. `8` |

Test card: `4242 4242 4242 4242`, any future date, any CVC, any ZIP.

Orders show up in Stripe Dashboard → Payments, with the customer's shipping address,
the items, sizes and sweatsuit pieces.

## Cinematic intro (top of the homepage)

The homepage opens with a scroll-driven 3D scene (adapted from the GetLayers "Bronze and Time" layer):
the camera circles a red-metal 3D mascot as you scroll, sparks rise, the background wave shifts from
Vigilante red to steel, and four text slides reveal letter by letter. Then the store continues below.
- Text for the four slides is in `templates/index.html` (the `cine-slide` blocks).
- `static/js/intro.js` (+ `.gz`) is the built 3D scene; `intro-src/intro.js` is the editable source.
  After editing it, run `npm install` and `npm run build` in `intro-src/`.
- `static/images/logos/mascot.svg` is the logo outline the 3D mascot is made from.
- "Skip intro" jumps straight to the store. Devices without 3D get the flat logo instead.

## Holo cards (product pictures)

Every product is shown printed on a holographic foil card (WebGL2, no libraries).

- Engine source: `holo-src/` (ported verbatim from the holo card prompt), plus `holo-src/src/vigi-holo.ts`, which puts the product's cut-out photo on the card. Build: `cd holo-src && npm install && npm run build` → `static/js/holo.js`.
- Product page: a live card that tilts toward the cursor (or the phone's motion). Clicking a thumbnail prints that photo on the card.
- Shop grid and lineup: still images of the cards in `static/images/holo/<slug>.webp`. A product without a still gets one drawn in the visitor's browser, so new products work right away; to pre-render them (faster pages), run `python tools/render_holo_stills.py` with the site running locally.
- Card text comes from `card_text()` in `app.py` (name, color, description, price).
