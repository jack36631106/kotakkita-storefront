# KotakKita — Plastic-Free E-Commerce Packaging Storefront

Stack: HTML5 + Tailwind CSS + Alpine.js + Three.js · **Node.js (`v24+`) + SQLite (`node:sqlite`) SQL Backend (`server.mjs`)** · Static `localStorage` fallback when served without Node.

> "KotakKita" is a configurable placeholder brand name in `assets/config.js`.

## Product Lineup (15 SKUs: 3 Core Lines + 4 Add-On Accessories)

Every SKU enforces **100% Plastic-Free** standards (zero OPP plastic tape, zero vinyl stickers, zero plastic matte/gloss film — only natural brown kraft, aqueous/plant-wax moisture barriers, FSC paperboard, and water-based coatings/inks):

1. **Corrugated Mailer Boxes (Flagship Core Line — 5 Standard Sizes):**
   `MB-XS` (`150×110×50 mm`), `MB-S` (`200×150×60 mm`), `MB-M` (`250×200×80 mm`), `MB-L` (`300×220×100 mm`), `MB-XL` (`360×280×120 mm`). Natural brown kraft plain stock by default with optional logo print upgrade.
2. **Water-Resistant & Extra-Thick Paper Mailer Bags (Apparel Core Line — 3 Sizes):**
   `PM-S` (`220×320 mm`, 160 gsm), `PM-M` (`280×380 mm`, 180 gsm), `PM-L` (`350×450×80 mm`, 200 gsm double-ply). Rain-safe eco coating with lower postage weight than boxes; plain stock default + optional logo print.
3. **FSC Paperboard Folding Cartons (Brand Upgrade Line — 3 Sizes, MOQ 100):**
   `FC-COS` (Cosmetic & Serum Box `45×45×115 mm`), `FC-SUP` (Supplement & Jar Box `70×70×120 mm`), `FC-FOD` (Specialty Food & Tea Box `120×80×160 mm`). Full-color CMYK print + water-based protective varnish on 350 gsm FSC board.
4. **Packing Add-On Accessories (4 Ready-Sourced AOV Boosters):**
   `AC-TAPE` (Kraft Paper Packing Tape `48 mm × 50 m`), `AC-FILL` (Kraft Cushioning Filler Paper `30 cm × 30 m`), `AC-STKR` (Eco Kraft Seal Stickers `50 mm`), `AC-CARD` (FSC Recycled Thank-You Cards A6). Available for 1-click add-on in the 3D Studio and Cart Drawer.

### Previous Catalog Cleanup & SQL Audit Log
All 48 previous catalog SKUs and project codes (`SMP-KIT`, `BX-*`, `ML-*`, `ST-*`, `SL-*`, `TP-*`, `TS-*`, `FL-HCB`, `CD-*`, `TG-*`, `BG-*`, `PC-*`, `BD-*`, `WR-*`, `CST-*`) are hard-deleted from `products` and recorded alongside all 15 active SKUs in SQLite `product_architecture_log`.

## Pages
| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero showcase, product-type directory cards, live 3D Studio preview, shop highlights, gallery, FAQs |
| Catalog & 3D Studio | `products.html` | Interactive Three.js 3D view + 2D print face, Product-Type category bar (zero Tier labels), Plain/Logo Upgrade mode for boxes/bags, CMYK mode for FSC cartons, 1-click Packing Add-Ons panel, PDF dielines & Price List |
| Contact & Custom Quote | `custom.html` | Bespoke dimensions, folding carton dielines & wholesale quotes saved to SQLite `custom_inquiries` + WhatsApp handoff |
| Checkout, Invoice & Reorder | `checkout.html` | Guest checkout, West/East MY shipping, Artwork Touch-Up (+RM 15.00), server-side SQLite pricing (`POST /api/orders`), simulated payment or DuitNow receipt upload, A4 invoice & Quick Reorder |

## Run with Live SQLite SQL Backend

Requires **Node.js 24+** (`node:sqlite` built-in — zero `npm install` needed):

```bash
# 1. Regenerate SQL seeds & build sql/kotakkita.db (15 SKUs, 48 previous SKUs deleted & logged)
node scripts/build-seed.mjs

# 2. Start the Node + SQLite server on http://localhost:8000
node server.mjs
```

## Database & Asset Scripts

- `sql/schema.sql` — Complete SQLite 3 schema (tables, triggers, indexes, views).
- `sql/seed.sql` — Generated full SQL seed (`node scripts/build-seed.mjs`).
- `sql/apply_eco_architecture.sql` — Standalone SQL migration script that deletes previous SKUs, upserts the 15-SKU catalog, and writes `product_architecture_log`.
- `scripts/make-dielines.mjs` — Zero-dependency vector PDF dieline generator for all 15 active SKUs (`node scripts/make-dielines.mjs`).
- Rebuild CSS after editing HTML/JS classes:
  ```bash
  npx tailwindcss@3 -c tailwind.config.js -i assets/tailwind.src.css -o assets/tailwind.css --minify
  ```
