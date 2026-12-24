# TerraPack — Design System (Master) · v7 "Navy editorial"

> **v7 supersedes the "packing table" direction below** (kept for history). Source of truth for every page.

## v7 at a glance
| | |
|---|---|
| Mood | Quiet luxury, editorial, trustworthy — a premium packaging house, not a wholesaler |
| Colour | `navy #0f1d33` (dark bands, primary buttons) · `cream #fbf8f3` / `paper #f3efe8` (grounds) · `kraft #c8a27c` / `gold #d9b98f` (accents, focus ring) · `mist #e7ecf1` · text `ink #14202f` |
| Type | **Fraunces** (display, weight 400, italic second line via `.serif-it`) + **Manrope** (UI/body). Buttons & labels: 12.5px, 800, tracking .14em, uppercase |
| Section label | `<p class="eyebrow" data-n="02"><span class="rule"></span>Text</p>` → `02 ——— TEXT` |
| Buttons | `.pill.pill-light` (cream on dark), `.pill.pill-navy` (on light), `.pill-ghost`; each ends in a round `.chip` arrow · text links `.link-line` |
| Glass | `.glass` (real blur) **only over photographs**; `.glass-flat` (dark) / `.glass-light` (light) over plain or gradient grounds — blur there costs frames and shows nothing; `.glass-navy` when white text may sit over a light area |
| Radius | 36px bands · 24–30px cards/panels · pills full |
| Motion | hero enters once on load (`data-enter`); hover lift/zoom; no scroll-triggered fades, no carousels on a timer |
| Imagery | studio renders of the real 3D models for products; photographs (stand-ins until the own shoot) for context; credits in `credits.html` |
| Honesty | no invented reviews, customer counts or ratings; facts strip uses catalogue numbers only |

---

# TerraPack — Design System (Master)

> Source of truth for every page. Page-specific overrides go in `pages/<page>.md`.
> Built with the UI/UX Pro Max skill's priority rules (accessibility → touch → performance → style → layout → type/colour → motion → forms → navigation). The skill's searchable palette/font database was not available in this environment, so tokens below are hand-picked and contrast-checked, not database matches.

## 1. Direction — "Packing table"
The whole site behaves like a small-brand packing table: **kraft board** for hero and offers, a **green cutting mat with grid lines** under the 2D design studio, **corrugated-flute edges** between sections, and **blue stamp ink** for every primary action. Flat, tactile, warm. No glass, no neon, no gradients-as-decoration.

| Product type | Style | Mood |
|---|---|---|
| E-commerce, B2B micro-sellers, eco packaging | Organic flat + tactile (soft depth on cards/buttons only) | Practical, warm, trustworthy, crafted |

## 2. Colour tokens (Tailwind names)
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `ink` | `#1b1f1a` | Body text, dark buttons | 15.2:1 on paper |
| `paper` | `#f7f4ee` | Page background, cards on kraft/mat | — |
| `kraft` | `#d6b48a` | Hero / offer / reorder fields | ink on kraft 8.6:1 |
| `kraftlt` | `#e8d8bd` | Soft kraft panels, highlighted tier row | ink 11.9:1 |
| `kraftdk` | `#7a5230` | Kraft-coloured text, quote marks | 6.2:1 on paper |
| `mat` | `#24493f` | Cutting-mat studio, partner strip, order summary | paper on mat 9.1:1 |
| `leaf` | `#2f6b4a` | Verified eco badges only | white on leaf 6.3:1 |
| `stamp` | `#2a3cc7` | Primary CTA, links, focus ring | white on stamp 8.2:1 |
| muted text | `ink/65` ≈ `#6b6558` | Secondary text | 5.3:1 on paper |

Rules: never put small cobalt text on kraft (4.2:1) — use ink there. Green is reserved for eco/verified meaning and the mat surface, never for decoration. WhatsApp buttons keep WhatsApp-recognisable green `#1f8f4e`.

## 3. Typography
- **Archivo** (Google Fonts, variable `wdth 62–125`, `wght 100–900`) for everything.
- Display/headings: `font-display` → weight 800–900, **width 118%** (packaging-label feel), line-height 1.02–1.08, `text-wrap: balance`.
- Body 16–17px, line-height 1.55, max ~70 characters. Nothing below 13px. Labels in sentence case.
- Prices: `tabular-nums`, never wrap (`.price`).

## 4. Surfaces & backgrounds
| Class | What it is | Where |
|---|---|---|
| `body` | Paper + fixed fine paper grain (SVG noise, 5% opacity) | All pages |
| `.kraft-field` | Kraft with fibre dots + two soft lighter/darker organic blobs | Home hero, offer, custom-quote page, reorder |
| `.mat-field` | Cutting-mat green with 10 mm minor / 50 mm major grid lines | 2D Studio, partner strip, footer band |
| `.flute-top` / `.flute-bottom` | Corrugated-flute wave edge (SVG mask) | Transitions into and out of kraft/mat bands |
| `.card` | Paper, 1px ink/8 border, radius 20px, shadow-sm; hover lifts 2px | Product, bundle, gallery tiles |
| `.sheet` | Paper card that "sits" on kraft/mat: radius 28px, layered shadow | Studio panels, forms, confirmation |

## 5. Components
- **Buttons:** pill, min 48px tall (44px minimum anywhere), `stamp` primary / `ink` secondary / 2px ink outline tertiary. Press = translateY(1px) + shadow collapse (150 ms). Visible 3px stamp focus ring.
- **Chips/filters:** 44px tall, ink fill when active.
- **Inputs:** 48px, 16px text (no iOS zoom), label always visible above, error text directly under the field.
- **Icons:** inline SVG line icons, 2px stroke. No emoji or text glyphs as icons.
- **Badges:** "New" = stamp; eco = leaf; rating stars = amber `#e8a317` + count text (never colour alone).

## 6. Motion
- Section reveal: fade + 12px rise, 280 ms ease-out, once per element, staggered 60 ms in grids.
- Hover lift 180 ms; drawer 220 ms in / 150 ms out (exit faster than enter).
- Hero logo swap every 3.2 s.
- `prefers-reduced-motion: reduce` → all of the above off.

## 7. Layout
- Content max 1152px (`max-w-6xl`), bands full-bleed. Mobile-first; stack below 640px; no horizontal scroll at 360px.
- Spacing scale 4/8/12/16/24/32/48/64/96.

## 8. Anti-patterns (don't)
Purple/blue gradients · glassmorphism · emoji icons · fake testimonials, ratings or "bestseller" labels · eco claims without `supplier_doc_verified` · grey-on-grey text · hover-only affordances · disabling zoom.
