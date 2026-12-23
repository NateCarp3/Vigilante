import os
import re

import stripe
from flask import Flask, render_template, abort, request, jsonify, url_for, send_from_directory
from werkzeug.middleware.proxy_fix import ProxyFix

app = Flask(__name__)
app.wsgi_app = ProxyFix(app.wsgi_app, x_proto=1, x_host=1)  # Render sits in front of the app

# --- Stripe checkout settings (set these in Render → Environment) ---
stripe.api_key = os.environ.get("STRIPE_SECRET_KEY")        # sk_test_... or sk_live_...
FREE_SHIPPING_MIN = 60                                        # free shipping on orders of $60+
STANDARD_SHIPPING = os.environ.get("STANDARD_SHIPPING")       # shipping charge in dollars for orders under $60, e.g. "8"

# Price list (dollars). Use these when adding new products.
PRICES = {
    "tee": 55,          # every shirt is $55
    "sweatsuit": 125,   # full set; top $65, bottom $50 if bought separately
    "sweatsuit_top": 65,
    "sweatsuit_bottom": 50,
    "beanie": 40,
    "hat": 40,
    "zip_hoodie": 80,
    "pullover": 70,
}

SWEATSUIT_OPTIONS = [
    {"label": "Full Set", "price": PRICES["sweatsuit"]},
    {"label": "Hoodie Only", "price": PRICES["sweatsuit_top"]},
    {"label": "Pants Only", "price": PRICES["sweatsuit_bottom"]},
]

ZIP_SET_OPTIONS = [
    {"label": "Full Set", "price": PRICES["sweatsuit"]},
    {"label": "Zip-Up Only", "price": PRICES["sweatsuit_top"]},
    {"label": "Pants Only", "price": PRICES["sweatsuit_bottom"]},
]

# Product catalog. "image" is the cut-out (no background) shown everywhere on the site;
# "photo" is the regular photo sent to Stripe checkout; "gallery" adds extra views on the product page.
PRODUCTS = [
    {
        "slug": "star-zip-set-heather",
        "name": "Star Zip Set",
        "color": "Heather Grey",
        "category": "sets",
        "price": PRICES["sweatsuit"],
        "options": ZIP_SET_OPTIONS,
        "image": "set-star-zip-heather.jpg",
        "alt": "Heather grey Vigilante star zip-up hoodie and sweatpant set",
        "badge": "New",
        "sizes": ["S", "M", "L", "XL", "2XL", "3XL"],
        "description": "Cropped zip-up hoodie and wide-leg sweatpants with the distressed blue star Vigilante "
                       "print across the chest and down the leg. [ADD FABRIC + FIT]",
    },
    {
        "slug": "vigilance-necessary-zip-up",
        "name": "Vigilance Necessary Zip-Up",
        "color": "Washed Grey",
        "category": "hoodies",
        "price": PRICES["zip_hoodie"],
        "image": "zip-vigilance-necessary.jpg",
        "alt": "Washed grey Vigilance Necessary zip-up hoodie",
        "badge": "New",
        "sizes": ["S", "M", "L", "XL", "2XL", "3XL"],
        "description": "Garment-washed zip-up with the Vigilance Necessary varsity arch and Lady Liberty "
                       "sunburst, repeated on the sleeve. [ADD FABRIC + WEIGHT]",
    },
    {
        "slug": "call-1800-vigilante-zip-up",
        "name": "1-800-Vigilante Zip-Up",
        "color": "Washed Purple",
        "category": "hoodies",
        "price": PRICES["zip_hoodie"],
        "image": "zip-1800-vigilante-purple.jpg",
        "alt": "Distressed washed purple Call 1-800-Vigilante zip-up hoodie",
        "badge": "New",
        "sizes": ["S", "M", "L", "XL", "2XL", "3XL"],
        "description": "Sun-faded purple zip-up with ripped detailing and the Call 1-800-Vigilante graphic. "
                       "[ADD FABRIC + WEIGHT]",
    },
    {
        "slug": "hollywood-hills-layered-long-sleeve",
        "name": "Hollywood Hills Layered Long Sleeve",
        "color": "Black / Cream",
        "category": "tees",
        "price": PRICES["tee"],
        "image": "longsleeve-hollywood-hills.jpg",
        "alt": "Black distressed Vigilante Hollywood Hills tee layered over a cream long sleeve",
        "badge": "New",
        "sizes": ["S", "M", "L", "XL", "2XL", "3XL"],
        "description": "Distressed black tee with the Vigilante Hollywood Hills rider graphic, layered over "
                       "cream long sleeves. [ADD FABRIC + WEIGHT]",
    },
    {
        "slug": "vigi-network-long-sleeve",
        "name": "Vigi Network Long Sleeve",
        "color": "White",
        "category": "tees",
        "price": PRICES["tee"],
        "image": "longsleeve-vigi-network-white.jpg",
        "gallery": ["cutouts/lookbook-vigi-network.webp"],
        "alt": "White cropped Vigi Network long sleeve with Beyond the Signal graphic",
        "badge": "New",
        "sizes": ["S", "M", "L", "XL", "2XL", "3XL"],
        "description": "Cropped boxy long sleeve with raw hems and the Vigi Network — Beyond the Signal "
                       "graphic. [ADD FABRIC + WEIGHT]",
    },
    {
        "slug": "vigi-angels-baby-tee",
        "name": "Vigi Angels Baby Tee",
        "color": "White",
        "category": "tees",
        "price": PRICES["tee"],
        "image": "tee-vigi-angels.jpg",
        "alt": "White fitted Vigi Angels baby tee with cherub graphic",
        "badge": "New",
        "sizes": ["XS", "S", "M", "L", "XL"],
        "description": "Fitted baby tee with the Vigi Angels cherub graphic. [ADD FABRIC + FIT]",
    },
    {
        "slug": "vigi-network-dad-hat",
        "name": "Vigi Network Dad Hat",
        "color": "Black",
        "category": "headwear",
        "price": PRICES["hat"],
        "image": "hat-vigi-network-black.jpg",
        "gallery": ["cutouts/hat-vigi-network-black-side.webp"],
        "alt": "Black Vigi Network dad hat",
        "badge": "New",
        "sizes": ["One Size"],
        "description": "Unstructured black dad hat with the Vigi Network patch on the front and the V logo "
                       "on the side. Adjustable strap.",
    },
    {
        "slug": "lightning-snapback-brown",
        "name": "Lightning Snapback",
        "color": "Brown Suede",
        "category": "headwear",
        "price": PRICES["hat"],
        "image": "hat-lightning-suede-brown.jpg",
        "alt": "Brown suede snapback with red and yellow Vigilante lightning patch",
        "badge": "New",
        "sizes": ["One Size"],
        "description": "Brown suede five-panel snapback with the embroidered Vigilante lightning and stars patch.",
    },
    {
        "slug": "star-beanie-black",
        "name": "Star Beanie",
        "color": "Black",
        "category": "headwear",
        "price": PRICES["beanie"],
        "image": "beanie-star-black.jpg",
        "alt": "Black rib-knit beanie with blue star Vigilante patch",
        "badge": "New",
        "sizes": ["One Size"],
        "description": "Slouchy rib-knit beanie with the blue star Vigilante patch.",
    },
    {
        "slug": "dreams-dont-die-tee",
        "name": "Dreams Don't Die Tee",
        "color": "Vintage Cream",
        "category": "tees",
        "price": PRICES["tee"],
        "image": "tee-dreams-dont-die.jpg",
        "alt": "Dreams Don't Die graphic tee in vintage cream",
        "badge": "Best Seller",
        "sizes": ["S", "M", "L", "XL", "2XL", "3XL"],
        "description": "Hand-drawn Vigilante graphic — skyline, stars and stripes, and the V signal — "
                       "across a washed, distressed cream tee. Raw edges and worn-in holes, finished "
                       "with Dreams Don't Die at the hem. [ADD FABRIC + WEIGHT]",
    },
    {
        "slug": "vigi-university-tee",
        "name": "Vigi University Tee",
        "color": "Washed White",
        "category": "tees",
        "price": PRICES["tee"],
        "image": "tee-vigi-university.jpg",
        "alt": "Vigi University distressed tee in washed white",
        "badge": "Best Seller",
        "sizes": ["S", "M", "L", "XL", "2XL", "3XL"],
        "description": "Washed, distressed tee with the Vigi University graduate print. [ADD FABRIC + WEIGHT]",
    },
    {
        "slug": "vigilante-set-blackout",
        "name": "Vigilante Set",
        "color": "Blackout",
        "category": "sets",
        "price": PRICES["sweatsuit"],
        "options": SWEATSUIT_OPTIONS,
        "image": "set-blackout.jpg",
        "alt": "Black Vigilante hoodie and sweatpant set",
        "badge": "Best Seller",
        "sizes": ["S", "M", "L", "XL", "2XL", "3XL"],
        "description": "Heavyweight hoodie and sweatpant set with the Vigilante V logo. [ADD FABRIC + FIT]",
    },
    {
        "slug": "vigilante-set-heather-grey",
        "name": "Vigilante Set",
        "color": "Heather Grey",
        "category": "sets",
        "price": PRICES["sweatsuit"],
        "options": SWEATSUIT_OPTIONS,
        "image": "set-heather-grey.jpg",
        "alt": "Heather grey Vigilante hoodie and sweatpant set",
        "badge": "New",
        "sizes": ["S", "M", "L", "XL", "2XL", "3XL"],
        "description": "Heavyweight hoodie and sweatpant set with the Vigilante V logo. [ADD FABRIC + FIT]",
    },
    {
        "slug": "distressed-beanie-black",
        "name": "Distressed Beanie",
        "color": "Black",
        "category": "headwear",
        "price": PRICES["beanie"],
        "image": "beanie-black.jpg",
        "alt": "Black distressed knit beanie with Vigilante patch",
        "badge": "Best Seller",
        "sizes": ["One Size"],
        "description": "Oversized rib-knit beanie with distressed edges and the Vigilante star patch.",
    },
    {
        "slug": "distressed-beanie-red",
        "name": "Distressed Beanie",
        "color": "Red",
        "category": "headwear",
        "price": PRICES["beanie"],
        "image": "beanie-red.jpg",
        "alt": "Red distressed knit beanie with Vigilante patch",
        "badge": "New",
        "sizes": ["One Size"],
        "description": "Oversized rib-knit beanie with distressed edges and the Vigilante star patch.",
    },
    {
        "slug": "distressed-beanie-pink",
        "name": "Distressed Beanie",
        "color": "Pink",
        "category": "headwear",
        "price": PRICES["beanie"],
        "image": "beanie-pink.jpg",
        "alt": "Pink distressed knit beanie with Vigilante patch",
        "badge": "New",
        "sizes": ["One Size"],
        "description": "Oversized rib-knit beanie with distressed edges and the Vigilante star patch.",
    },
    {
        "slug": "distressed-beanie-charcoal",
        "name": "Distressed Beanie",
        "color": "Charcoal",
        "category": "headwear",
        "price": PRICES["beanie"],
        "image": "beanie-grey.jpg",
        "alt": "Charcoal distressed knit beanie with Vigilante patch",
        "badge": "New",
        "sizes": ["One Size"],
        "description": "Oversized rib-knit beanie with distressed edges and the Vigilante star patch.",
    },
]

BY_SLUG = {p["slug"]: p for p in PRODUCTS}

# Every product shows as a cut-out (no background) so it floats on the page.
# The regular photo is kept for Stripe checkout.
for _p in PRODUCTS:
    _p["photo"] = _p["image"]
    _p["image"] = _p["cutout"] = "cutouts/" + _p["image"].rsplit(".", 1)[0] + ".webp"
    _p["gallery"] = [_p["image"]] + _p.get("gallery", [])

# Holo cards: every product is shown printed on a holographic foil card (static/js/holo.js).
# A pre-rendered still lives at static/images/holo/<slug>.webp; without one, the browser
# draws the card itself from the cut-out.
_HOLO_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static", "images", "holo")


def card_text(p):
    """What the product's holo card says."""
    sub = re.sub(r"\s*\[[^\]]*\]", "", p.get("description", "")).strip()
    price = p["price"]
    return {
        "title": p["name"],
        "eyebrow": f"Vigilante · {p['color']}",
        "subtitle": sub,
        "number": f"${price:,.0f}" if float(price).is_integer() else f"${price:,.2f}",
    }


for _p in PRODUCTS:
    _p["card"] = card_text(_p)
    _still = f"holo/{_p['slug']}.webp"
    _p["holo"] = _still if os.path.exists(os.path.join(_HOLO_DIR, _p["slug"] + ".webp")) else None

# Floating carousel order
LINEUP = ["star-zip-set-heather", "dreams-dont-die-tee", "lightning-snapback-brown", "call-1800-vigilante-zip-up",
          "distressed-beanie-red", "vigi-angels-baby-tee", "vigilante-set-blackout", "vigi-network-dad-hat",
          "hollywood-hills-layered-long-sleeve", "distressed-beanie-pink", "vigilance-necessary-zip-up",
          "vigi-university-tee", "star-beanie-black", "vigi-network-long-sleeve", "vigilante-set-heather-grey",
          "distressed-beanie-black"]

# Colorway section: background, giant-word and text colors for each colorway
COLORWAYS = [
    ("beanie", "BEANIES", [
        ("distressed-beanie-black", {"word": "BLACK", "bg": "#141414", "word_color": "#262626", "fg": "#FFFFFF"}),
        ("distressed-beanie-red", {"word": "RED", "bg": "#E3242B", "word_color": "#F04C52", "fg": "#FFFFFF"}),
        ("distressed-beanie-pink", {"word": "PINK", "bg": "#F48FB1", "word_color": "#F8AECA", "fg": "#111111"}),
        ("distressed-beanie-charcoal", {"word": "CHARCOAL", "bg": "#4B4E52", "word_color": "#5C5F63", "fg": "#FFFFFF"}),
    ]),
    ("set", "SWEATSUITS", [
        ("vigilante-set-blackout", {"word": "BLACKOUT", "bg": "#121212", "word_color": "#222222", "fg": "#FFFFFF"}),
        ("vigilante-set-heather-grey", {"word": "HEATHER", "bg": "#CDCDCB", "word_color": "#DDDDDB", "fg": "#111111"}),
        ("star-zip-set-heather", {"word": "STAR", "bg": "#3B8FC4", "word_color": "#56A3D3", "fg": "#FFFFFF"}),
    ]),
    ("zip", "ZIP-UPS", [
        ("vigilance-necessary-zip-up", {"word": "WASHED", "bg": "#B9B4AC", "word_color": "#C8C4BD", "fg": "#111111"}),
        ("call-1800-vigilante-zip-up", {"word": "PURPLE", "bg": "#7A4FC9", "word_color": "#8D66D6", "fg": "#FFFFFF"}),
    ]),
    ("hat", "HATS", [
        ("vigi-network-dad-hat", {"word": "NETWORK", "bg": "#F48FB1", "word_color": "#F8AECA", "fg": "#111111"}),
        ("lightning-snapback-brown", {"word": "SUEDE", "bg": "#5A3A2A", "word_color": "#6B4936", "fg": "#FFFFFF"}),
    ]),
]


@app.template_filter("money")
def money(value):
    if value is None:
        return "$[XX]"
    return f"${value:,.0f}" if float(value).is_integer() else f"${value:,.2f}"


@app.route("/")
def index():
    best = [BY_SLUG[s] for s in ("dreams-dont-die-tee", "vigilante-set-blackout",
                                 "distressed-beanie-black", "vigi-university-tee")]
    new = [p for p in PRODUCTS if p["badge"] == "New"][:8]
    lineup = [BY_SLUG[s] for s in LINEUP]
    colorways = [{"key": key, "label": label, "items": [dict(BY_SLUG[slug], **look) for slug, look in items]}
                 for key, label, items in COLORWAYS]
    return render_template("index.html", best=best, new=new, total=len(PRODUCTS),
                           lineup=lineup, colorways=colorways)


@app.route("/shop")
@app.route("/shop/<category>")
def shop(category=None):
    items = [p for p in PRODUCTS if category is None or p["category"] == category]
    if category and not items:
        abort(404)
    title = category.title() if category else "All Products"
    return render_template("shop.html", products=items, title=title)


@app.route("/product/<slug>")
def product(slug):
    p = BY_SLUG.get(slug)
    if not p:
        abort(404)
    related = [x for x in PRODUCTS if x["slug"] != slug][:4]
    return render_template("product.html", p=p, related=related)


def unit_price(p, option):
    """Price in dollars for a product (and sweatsuit piece), taken from the catalog — never from the browser."""
    if p.get("options"):
        return next((o["price"] for o in p["options"] if o["label"] == option), None)
    return p["price"]


@app.post("/create-checkout-session")
def create_checkout_session():
    if not stripe.api_key:
        return jsonify(error="Checkout isn't switched on yet."), 503
    items = (request.get_json(silent=True) or {}).get("items") or []
    line_items, subtotal = [], 0
    for it in items[:50]:
        p = BY_SLUG.get(str(it.get("id")))
        size = it.get("size")
        option = it.get("option") or None
        price = unit_price(p, option) if p else None
        if not p or size not in p["sizes"] or price is None:
            return jsonify(error="Something in your cart is no longer available. Please remove it and try again."), 400
        try:
            qty = max(1, min(10, int(it.get("qty", 1))))
        except (TypeError, ValueError):
            qty = 1
        name = f"{p['name']} \u201c{p['color']}\u201d" + (f" \u2014 {option}" if option else "")
        line_items.append({
            "price_data": {
                "currency": "usd",
                "unit_amount": int(round(price * 100)),
                "product_data": {
                    "name": name,
                    "description": f"Size: {size}",
                    "images": [url_for("static", filename="images/" + p["photo"], _external=True)],
                    "metadata": {"slug": p["slug"], "size": size, "option": option or ""},
                },
            },
            "quantity": qty,
        })
        subtotal += price * qty
    if not line_items:
        return jsonify(error="Your cart is empty."), 400

    if subtotal >= FREE_SHIPPING_MIN:
        shipping = {"display_name": "Free shipping", "amount": 0}
    elif STANDARD_SHIPPING:
        shipping = {"display_name": "Standard shipping", "amount": int(round(float(STANDARD_SHIPPING) * 100))}
    else:
        return jsonify(error="Shipping isn't set up yet."), 503

    try:
        session = stripe.checkout.Session.create(
            mode="payment",
            line_items=line_items,
            shipping_address_collection={"allowed_countries": ["US"]},
            shipping_options=[{"shipping_rate_data": {
                "type": "fixed_amount",
                "display_name": shipping["display_name"],
                "fixed_amount": {"amount": shipping["amount"], "currency": "usd"},
            }}],
            phone_number_collection={"enabled": True},
            success_url=url_for("order_success", _external=True) + "?session_id={CHECKOUT_SESSION_ID}",
            cancel_url=url_for("index", _external=True),
        )
    except stripe.StripeError as e:
        app.logger.error("Stripe error: %s", e)
        return jsonify(error="Checkout is having trouble right now. Please try again."), 502
    return jsonify(url=session.url)


def _file_version(path):
    """Short version string from a file's modified time, so browsers fetch the new copy after each update."""
    try:
        return str(int(os.path.getmtime(path)))
    except OSError:
        return "0"


@app.context_processor
def asset_versions():
    js = app.static_folder + "/js/"
    return {"intro_version": _file_version(js + "intro.js"), "asset_v": _file_version(js + "showroom.js"),
            "holo_v": _file_version(js + "holo.js")}


@app.route("/intro.js")
def intro_js():
    """The 3D intro script. Sends the pre-compressed copy (about 4x smaller) when the browser accepts it."""
    js_dir = app.static_folder + "/js"
    if "gzip" in request.headers.get("Accept-Encoding", ""):
        resp = send_from_directory(js_dir, "intro.js.gz", mimetype="application/javascript", max_age=86400)
        resp.headers["Content-Encoding"] = "gzip"
        resp.headers["Vary"] = "Accept-Encoding"
    else:
        resp = send_from_directory(js_dir, "intro.js", mimetype="application/javascript", max_age=86400)
    return resp


@app.route("/order/success")
def order_success():
    session = None
    sid = request.args.get("session_id", "")
    if stripe.api_key and sid.startswith("cs_"):
        try:
            session = stripe.checkout.Session.retrieve(sid)
        except stripe.StripeError:
            session = None
    return render_template("success.html", session=session)


if __name__ == "__main__":
    app.run(debug=True)
