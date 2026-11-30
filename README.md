# The Protein Hub — Fuel & Treats 💖

Website for **The Protein Hub** (@theproteinhub96) — high-protein shakes, mega energy teas, protein coffee, treats, bowls & immunity shots. Delivery only in Reno & Sparks, NV.

## Features
- Hero, live "delivering now / next delivery" status (Pacific time)
- 🎄 December Specials with Christmas countdown
- Full menu with category tabs, pack sizes & "Add" buttons
- **Build Your Own** shake / energy tea / protein coffee / bowl with a live animated preview
- Order cart → customer enters delivery details → order sent by **text** (pre-filled SMS) or **Instagram DM** (auto-copied)
- Kitchen reels (videos), Immunity Shot packs, Detox Water reservations
- Hours, payments, $2-off promo, gallery w/ lightbox, contact form

## Editing
| What | File |
|---|---|
| Phone, socials, hours, form endpoint | `assets/js/config.js` |
| Menu items, prices, builder options | `assets/js/menu.js` |
| Styles / colors | `assets/css/styles.css` |

`price: null` shows **"Ask for price"** (priced when the order is confirmed).

### Email copies of orders (optional)
Create a free form at Formspree/Web3Forms and paste the endpoint into `formEndpoint` in `config.js`. Orders & contact messages will then also be emailed.

## Deploy
Static site — no build step. Import the repo into Vercel (Framework: **Other**) and deploy.

---
Website by [Nexora Digital](https://www.nexoradigital.live)
