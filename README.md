# Swiggy Budget Buddy: clickable prototype

Built for **Swiggy Food for Thought 2.0** ("What should Swiggy build next for India's college students?").

Budget Buddy is a feature inside the Swiggy app. It helps students make their monthly food money last the whole month:

- **Monthly budget and a daily limit that adjusts.** Spend less today and tomorrow's limit goes up.
- **"Meals under ₹X" chat.** Ask for "dinner under ₹120" and get dishes with the coupon and all fees already included.
- **Budget check in the cart**, plus a one-tap swap to a cheaper option.
- **Month-end mode.** Meals under ₹100, Instamart stock-ups and group orders with roommates.
- **Streaks and Student Rewards points** for staying on budget.
- **Meal-time notification, menu filter for "fits my budget", and logging cash spends.**

> This is a demo, not the real Swiggy app. Restaurants are real places listed near IMT Ghaziabad and Raj Nagar, but menus, prices, ratings and offers are illustrative, not live. Food photos are free stock photos (Unsplash). No Swiggy logo or artwork is used. All data stays in the browser, and nothing is sent anywhere.

---

## How to run it

No install and no build step. It's plain HTML, CSS and JavaScript.

**Option 1: just open it**
Double-click `index.html`. It opens in your browser.

**Option 2: run a local server** (recommended for filming)

```bash
cd "Github upload"
python3 -m http.server 8000
```

Then open http://localhost:8000.

On a laptop it shows inside a phone frame. On a phone, or a narrow window, it fills the screen like an app.

The font (Outfit) loads from Google Fonts. Without internet the app still works, just in a fallback font.

---

## Delivery radius and location

The delivery address is IMT Ghaziabad. Tap the address at the top to switch to Kavi Nagar, Raj Nagar Extension, Adhyatmik Nagar or Vasundhara and watch the restaurant list change.

- **Radius:** a restaurant shows only if it is within **7 km by road** of the address. Swiggy publishes no single limit; reports put food delivery at about 7 km (up to 10 km for some users) and 10-minute Bolt orders within 2 km.
- **Distance:** straight-line distance between the address and the restaurant's area centre, multiplied by 1.3 for roads. Campus coordinates are from Wikipedia and area centres from OpenStreetMap, so distances are approximate.
- **Time:** kitchen prep time plus about 3.5 minutes per km plus 5 minutes to hand over.
- **Price:** a distance charge of ₹8 per km applies beyond 4 km, so the same ₹99 dish costs more from a far outlet. Budget Buddy uses this in every recommendation.
- **Restaurants:** 35 in the catalogue, 34 deliver to IMT Ghaziabad. Each carries a `src` tag in `data.js`: `swiggy` (seen on a Swiggy listing page), `listing` (seen on Zomato, magicpin or Tripadvisor) or `chain` (assumed). Check the live app for what is really open.

## Demo flow (about 2 minutes)

1. **Home:** tap **Budget Buddy → Set budget**.
2. **Setup:** pick a monthly amount (₹1,000–₹30,000), the date your money comes in, your mess plan and your usual meals.
3. **Budget page:** ₹95 left for today, the monthly meter, streak and spend by week.
4. **Home again:** wait about 2 seconds for the meal-time notification and tap it.
5. **Chat:** options that fit today's budget come first. Tap **ADD**.
6. **Restaurant:** open Biryani By Kilo, add the Chicken Dum Biryani (Serves 1), then go to the cart. It shows the amount over budget and a **SWAP** to the Chicken Dum Biryani Mini.
7. **Slide to Pay:** order placed, live tracking, budget updated, streak and points.
8. **Budget → Month-end mode:** add the Instamart snack kit and place the order.
9. **Budget → + Add spend:** log a canteen spend.

**To restart for the next person:** Account → **LOG OUT**.

---

## Files

| File | What it does |
|------|--------------|
| `index.html` | The page and the phone frame |
| `styles.css` | All the styling (Swiggy-style colours, layout, animations) |
| `data.js` | Demo data: restaurants, menus, past orders, Instamart items |
| `app.js` | All screens and logic: navigation, budget maths, chat, cart, tracking |
| `img/` | Food photos used in the app |

### Where the real Swiggy MCP would plug in

In a live build, the demo data in `data.js` would come from Swiggy's MCP servers:

| Demo data | Swiggy MCP tool |
|-----------|-----------------|
| Restaurants | `search_restaurants` (Food) |
| Menus and dishes | `get_restaurant_menu`, `search_menu` |
| Coupons | `fetch_food_coupons`, `apply_food_coupon` |
| Cart and checkout | `update_food_cart`, `get_food_cart`, `place_food_order` |
| Order tracking | `track_food_order` |
| Past orders (budget tracking) | `get_food_orders`, `get_food_order_details` |
| Instamart | `search_products`, `your_go_to_items`, `update_cart`, `checkout` |

---

## Budget maths (so you can explain it)

- **Daily limit** = (monthly budget − spent before today) ÷ days left in the month, including today
- **Left today** = daily limit − spent today
- **Price shown to the student** = item price − coupon (20% up to ₹40 on orders of ₹99+) + ₹10 platform fee + 5% GST. Delivery is free on orders of ₹99+.
- The demo date is **20 December**, with ₹1,860 already spent of a ₹3,000 budget. That leaves ₹1,140 for 12 days, or **₹95 a day**.

You can change the demo date and past orders at the bottom of `data.js`.

---

⚠️ **Before making this repo public:** the competition rules say prototypes must not be shared publicly without Swiggy's approval. Keep the GitHub repo **private** until you have that approval.
