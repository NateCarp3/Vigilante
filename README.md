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

## 3D intro

The homepage opens with a 3D version of the mascot logo (every visit; Skip button and Esc key close it).
- `static/js/intro.js` — the built intro (three.js included)
- `static/images/logos/mascot.svg` — the logo outline the 3D shape is made from
- `intro-src/` — the editable source. After editing `intro-src/intro.js`, run `npm install` and `npm run build` in that folder.
If a visitor's device can't do 3D, the flat logo shows instead.
