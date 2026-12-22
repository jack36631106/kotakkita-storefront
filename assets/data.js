/* =====================================================================
   KOTAKKITA E-COMMERCE PACKAGING CATALOG
   Corrugated Mailer Boxes, Water-Resistant Mailer Bags, FSC Folding
   Cartons, Packing Essentials, Sample Pack & Seller Bundles (21 SKUs)
   Prices in integer sen. "max": null on the highest tier.
   100% Plastic-Free & Water-Based / Plant-Wax Coatings Only.
   ===================================================================== */

window.INK_COLORS = [
  { id: "dark", label: "Charcoal Black", hex: "#1b1f1a" },
  { id: "white", label: "Opaque White", hex: "#f7f5f0" },
  { id: "navy", label: "Midnight Navy", hex: "#0f1d33" },
  { id: "forest", label: "Forest Green", hex: "#2f5d42" },
  { id: "rust", label: "Kraft Terracotta", hex: "#8b4528" }
];

window.CATALOG = [
  /* =====================================================================
     CORE LINE 1: CORRUGATED MAILER BOXES (5 Standard Sizes · Absolute Flagship)
     Plain natural brown kraft primary + optional custom logo print upgrade
     ===================================================================== */
  {
    sku: "MB-XS", tier: "core", touchpoint: 1, family: "mailer_box", rollout_phase: "P0",
    shape: "mailer", surface: "kraft", added_on: "2026-12-01",
    title: "Corrugated Mailer Box XS", category: "mailer_box",
    industries: ["beauty", "accessories", "electronics"],
    fits_guide: "Fits phone cases, lipsticks, earphones, cables & small jewellery or fashion accessories",
    inner_dimensions_mm: "150x110x50", outer_dimensions_mm: "156x114x53",
    material_spec: "250 gsm natural brown kraft E-Flute corrugated — plain stock default, optional logo print upgrade",
    flute: "E-Flute", gsm: 250, weight_grams: 65, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 55, benchmark_moq_qty: 500, benchmark_unit_sen: 185,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-250" },
      { type: "100% Plastic-Free", doc: "Zero PP lamination, mono-material corrugated", ref: "KK-PLF-01" },
      { type: "Water-Based Ink", doc: "Optional logo print using aqueous ink", ref: "KK-INK-AQ" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 135 },
      { min: 100, max: 249, unit_price_sen: 115 },
      { min: 250, max: 499, unit_price_sen: 95 },
      { min: 500, max: null, unit_price_sen: 82 }
    ],
    dieline_url: "dielines/MB-XS.pdf"
  },
  {
    sku: "MB-S", tier: "core", touchpoint: 1, family: "mailer_box", rollout_phase: "P0",
    shape: "mailer", surface: "kraft", added_on: "2026-12-01",
    title: "Corrugated Mailer Box S", category: "mailer_box",
    industries: ["beauty", "accessories", "food", "electronics", "supplements"],
    fits_guide: "Fits 1–2 skincare bottles, perfume, supplement jars, phone cases or snack packs",
    inner_dimensions_mm: "200x150x60", outer_dimensions_mm: "206x154x63",
    material_spec: "250 gsm natural brown kraft E-Flute corrugated — plain stock default, optional logo print upgrade",
    flute: "E-Flute", gsm: 250, weight_grams: 95, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 60, benchmark_moq_qty: 500, benchmark_unit_sen: 240,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-250" },
      { type: "100% Plastic-Free", doc: "Zero PP lamination, mono-material corrugated", ref: "KK-PLF-01" },
      { type: "Water-Based Ink", doc: "Optional logo print using aqueous ink", ref: "KK-INK-AQ" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 175 },
      { min: 100, max: 249, unit_price_sen: 150 },
      { min: 250, max: 499, unit_price_sen: 125 },
      { min: 500, max: null, unit_price_sen: 110 }
    ],
    dieline_url: "dielines/MB-S.pdf"
  },
  {
    sku: "MB-M", tier: "core", touchpoint: 1, family: "mailer_box", rollout_phase: "P0",
    shape: "mailer", surface: "kraft", added_on: "2026-12-01",
    title: "Corrugated Mailer Box M", category: "mailer_box",
    industries: ["beauty", "electronics", "food", "accessories", "supplements"],
    fits_guide: "Our #1 bestseller — fits beauty gift sets, small gadgets, boxed snacks & multi-item parcels",
    inner_dimensions_mm: "250x200x80", outer_dimensions_mm: "256x204x83",
    material_spec: "250 gsm natural brown kraft E-Flute corrugated — plain stock default, optional logo print upgrade",
    flute: "E-Flute", gsm: 250, weight_grams: 140, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 70, benchmark_moq_qty: 500, benchmark_unit_sen: 320,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-250" },
      { type: "100% Plastic-Free", doc: "Zero PP lamination, mono-material corrugated", ref: "KK-PLF-01" },
      { type: "Water-Based Ink", doc: "Optional logo print using aqueous ink", ref: "KK-INK-AQ" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 225 },
      { min: 100, max: 249, unit_price_sen: 195 },
      { min: 250, max: 499, unit_price_sen: 165 },
      { min: 500, max: null, unit_price_sen: 145 }
    ],
    dieline_url: "dielines/MB-M.pdf"
  },
  {
    sku: "MB-L", tier: "core", touchpoint: 1, family: "mailer_box", rollout_phase: "P0",
    shape: "mailer", surface: "kraft", added_on: "2026-12-01",
    title: "Corrugated Mailer Box L", category: "mailer_box",
    industries: ["electronics", "food", "beauty", "accessories"],
    fits_guide: "Fits small appliances (hair dryers, mini blenders), headphones & snack gift bundles",
    inner_dimensions_mm: "300x220x100", outer_dimensions_mm: "307x225x104",
    material_spec: "300 gsm heavy B-Flute natural brown kraft — extra crush resistance, optional logo print upgrade",
    flute: "B-Flute", gsm: 300, weight_grams: 210, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 85, benchmark_moq_qty: 500, benchmark_unit_sen: 420,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-300" },
      { type: "Heavy B-Flute", doc: "Edge-crush tested corrugated specification", ref: "KK-ECT-B300" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 315 },
      { min: 100, max: 249, unit_price_sen: 275 },
      { min: 250, max: 499, unit_price_sen: 235 },
      { min: 500, max: null, unit_price_sen: 205 }
    ],
    dieline_url: "dielines/MB-L.pdf"
  },
  {
    sku: "MB-XL", tier: "core", touchpoint: 1, family: "mailer_box", rollout_phase: "P0",
    shape: "mailer", surface: "kraft", added_on: "2026-12-01",
    title: "Corrugated Mailer Box XL", category: "mailer_box",
    industries: ["electronics", "food", "accessories"],
    fits_guide: "Fits larger small appliances, festive snack hampers & bulk multi-unit shipments",
    inner_dimensions_mm: "360x280x120", outer_dimensions_mm: "367x285x124",
    material_spec: "300 gsm heavy B-Flute natural brown kraft — plain stock default, optional logo print upgrade",
    flute: "B-Flute", gsm: 300, weight_grams: 290, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 100, benchmark_moq_qty: 500, benchmark_unit_sen: 520,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-300" },
      { type: "Heavy B-Flute", doc: "Edge-crush tested corrugated specification", ref: "KK-ECT-B300" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 410 },
      { min: 100, max: 249, unit_price_sen: 360 },
      { min: 250, max: 499, unit_price_sen: 310 },
      { min: 500, max: null, unit_price_sen: 275 }
    ],
    dieline_url: "dielines/MB-XL.pdf"
  },

  /* =====================================================================
     CORE LINE 2: WATER-RESISTANT & EXTRA-THICK PAPER MAILER BAGS (3 Sizes)
     Lighter shipping cost for apparel sellers; weather-resistant eco coating
     ===================================================================== */
  {
    sku: "PM-S", tier: "core", touchpoint: 2, family: "mailer_bag", rollout_phase: "P0",
    shape: "mailerbag", surface: "kraft", added_on: "2026-12-01",
    title: "Water-Resistant Kraft Mailer Bag S", category: "mailer_bag",
    industries: ["apparel", "accessories"],
    fits_guide: "Fits tudung, scarves, socks & light tops — lighter than rigid boxes with lower postage",
    inner_dimensions_mm: "220x320 mm", outer_dimensions_mm: "220x320 mm (+50 mm seal flap)",
    material_spec: "160 gsm recycled kraft + eco plant-wax water-resistant coating, peel-and-seal + tear strip",
    flute: "—", gsm: 160, weight_grams: 28, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 35, benchmark_moq_qty: 1000, benchmark_unit_sen: 75,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Water-Resistant Barrier", doc: "Plant-wax moisture barrier spec (rain-safe transit)", ref: "KK-WR-160" },
      { type: "100% Plastic-Free", doc: "Recycled kraft fibre, zero poly film", ref: "KK-PLF-BAG" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 75 },
      { min: 100, max: 249, unit_price_sen: 62 },
      { min: 250, max: 499, unit_price_sen: 52 },
      { min: 500, max: null, unit_price_sen: 45 }
    ],
    dieline_url: "dielines/PM-S.pdf"
  },
  {
    sku: "PM-M", tier: "core", touchpoint: 2, family: "mailer_bag", rollout_phase: "P0",
    shape: "mailerbag", surface: "kraft", added_on: "2026-12-01",
    title: "Water-Resistant Kraft Mailer Bag M", category: "mailer_bag",
    industries: ["apparel"],
    fits_guide: "Apparel seller staple — fits 1–2 T-shirts, blouses, dresses or shawl sets; rain-safe",
    inner_dimensions_mm: "280x380 mm", outer_dimensions_mm: "280x380 mm (+60 mm seal flap)",
    material_spec: "180 gsm thickened kraft/recycled paper + aqueous water-resistant coating (tear-resistant)",
    flute: "—", gsm: 180, weight_grams: 42, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 40, benchmark_moq_qty: 1000, benchmark_unit_sen: 95,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Water-Resistant Barrier", doc: "Aqueous water-repellent barrier spec (rain-safe)", ref: "KK-WR-180" },
      { type: "Recycled Kraft", doc: "180 gsm high-tear kraft paper mill sheet", ref: "KK-RCY-180" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 98 },
      { min: 100, max: 249, unit_price_sen: 82 },
      { min: 250, max: 499, unit_price_sen: 68 },
      { min: 500, max: null, unit_price_sen: 59 }
    ],
    dieline_url: "dielines/PM-M.pdf"
  },
  {
    sku: "PM-L", tier: "core", touchpoint: 2, family: "mailer_bag", rollout_phase: "P0",
    shape: "mailerbag", surface: "kraft", added_on: "2026-12-01",
    title: "Extra-Thick Gusseted Paper Mailer Bag L", category: "mailer_bag",
    industries: ["apparel"],
    fits_guide: "Fits hoodies, trousers, baju kurung sets & fabric bundles — extra-thick rainy-day protection",
    inner_dimensions_mm: "350x450x80 mm", outer_dimensions_mm: "350x450x80 mm",
    material_spec: "200 gsm double-ply heavy recycled kraft + water-resistant coating + 80 mm expandable gusset",
    flute: "—", gsm: 200, weight_grams: 64, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 50, benchmark_moq_qty: 1000, benchmark_unit_sen: 130,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Extra-Thick 200gsm", doc: "Double-ply tear-resistant kraft spec", ref: "KK-HD-200" },
      { type: "Water-Resistant Barrier", doc: "Moisture-shielded outer coating", ref: "KK-WR-200" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 135 },
      { min: 100, max: 249, unit_price_sen: 115 },
      { min: 250, max: 499, unit_price_sen: 95 },
      { min: 500, max: null, unit_price_sen: 82 }
    ],
    dieline_url: "dielines/PM-L.pdf"
  },

  /* =====================================================================
     CORE LINE 3: FSC PAPERBOARD FOLDING CARTONS (3 Brand-Upgrade Sizes)
     High-margin custom retail inner boxes (MOQ 100, made-to-order print)
     ===================================================================== */
  {
    sku: "FC-COS", tier: "upgrade", touchpoint: 3, family: "folding_carton", rollout_phase: "P1",
    shape: "tuckbox", surface: "white", added_on: "2026-12-01",
    title: "FSC Folding Carton — Cosmetic & Serum Box", category: "folding_carton",
    industries: ["beauty"],
    fits_guide: "Brand-grade inner retail box for 30–50 ml serums & skincare — crisp for product photography",
    inner_dimensions_mm: "45x45x115", outer_dimensions_mm: "47x47x117",
    material_spec: "350 gsm smooth FSC paperboard + full-color CMYK print + water-based matte/satin varnish",
    flute: "—", gsm: 350, weight_grams: 18, moq: 100, supports_custom: true, printed_only: true,
    print_surcharge_sen: 0, benchmark_moq_qty: 1000, benchmark_unit_sen: 190,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Certified Board", doc: "350 gsm FSC-certified virgin folding board", ref: "KK-FSC-350" },
      { type: "Water-Based Varnish", doc: "Aqueous protective coating (zero plastic film)", ref: "KK-AQ-VAR" }
    ],
    pricing_tiers: [
      { min: 100, max: 249, unit_price_sen: 260 },
      { min: 250, max: 499, unit_price_sen: 190 },
      { min: 500, max: 999, unit_price_sen: 135 },
      { min: 1000, max: null, unit_price_sen: 105 }
    ],
    dieline_url: "dielines/FC-COS.pdf"
  },
  {
    sku: "FC-SUP", tier: "upgrade", touchpoint: 3, family: "folding_carton", rollout_phase: "P1",
    shape: "tuckbox", surface: "white", added_on: "2026-12-01",
    title: "FSC Folding Carton — Supplement & Jar Box", category: "folding_carton",
    industries: ["supplements", "beauty"],
    fits_guide: "Custom printed retail inner box for health supplements, vitamin jars & skincare creams",
    inner_dimensions_mm: "70x70x120", outer_dimensions_mm: "72x72x122",
    material_spec: "350 gsm smooth FSC paperboard + full-color CMYK print + water-based protective varnish",
    flute: "—", gsm: 350, weight_grams: 26, moq: 100, supports_custom: true, printed_only: true,
    print_surcharge_sen: 0, benchmark_moq_qty: 1000, benchmark_unit_sen: 230,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Certified Board", doc: "350 gsm FSC-certified virgin folding board", ref: "KK-FSC-350" },
      { type: "Water-Based Varnish", doc: "Aqueous protective coating (zero plastic film)", ref: "KK-AQ-VAR" }
    ],
    pricing_tiers: [
      { min: 100, max: 249, unit_price_sen: 310 },
      { min: 250, max: 499, unit_price_sen: 225 },
      { min: 500, max: 999, unit_price_sen: 165 },
      { min: 1000, max: null, unit_price_sen: 128 }
    ],
    dieline_url: "dielines/FC-SUP.pdf"
  },
  {
    sku: "FC-FOD", tier: "upgrade", touchpoint: 3, family: "folding_carton", rollout_phase: "P1",
    shape: "tuckbox", surface: "white", added_on: "2026-12-01",
    title: "FSC Folding Carton — Specialty Food & Tea Box", category: "folding_carton",
    industries: ["food", "supplements"],
    fits_guide: "Camera-ready retail carton for drip coffee pouches, tea sachets, cookies & gift foods",
    inner_dimensions_mm: "120x80x160", outer_dimensions_mm: "122x82x162",
    material_spec: "350 gsm food-safe FSC paperboard + full-color CMYK print + water-based satin coating",
    flute: "—", gsm: 350, weight_grams: 45, moq: 100, supports_custom: true, printed_only: true,
    print_surcharge_sen: 0, benchmark_moq_qty: 1000, benchmark_unit_sen: 295,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Food-Grade FSC", doc: "Virgin food-contact FSC board certificate", ref: "KK-FSC-FOOD" },
      { type: "Soy / Water Ink", doc: "Low-migration food packaging ink spec", ref: "KK-INK-FOOD" }
    ],
    pricing_tiers: [
      { min: 100, max: 249, unit_price_sen: 380 },
      { min: 250, max: 499, unit_price_sen: 280 },
      { min: 500, max: 999, unit_price_sen: 210 },
      { min: 1000, max: null, unit_price_sen: 165 }
    ],
    dieline_url: "dielines/FC-FOD.pdf"
  },

  /* =====================================================================
     PACKING ADD-ON ACCESSORIES (4 Ready-Sourced AOV Boosters)
     Ordered alongside Mailer Boxes & Mailer Bags in 1 click
     ===================================================================== */
  {
    sku: "AC-TAPE", tier: "addon", touchpoint: 4, family: "tape", rollout_phase: "P0",
    shape: "tape", surface: "kraft", added_on: "2026-12-01",
    title: "Kraft Paper Packing Tape 48 mm × 50 m", category: "accessory",
    industries: ["beauty", "apparel", "electronics", "food", "accessories", "supplements"],
    fits_guide: "Ready-stock self-adhesive paper tape — seals Mailer Boxes cleanly & recycles together",
    inner_dimensions_mm: "48 mm × 50 m", outer_dimensions_mm: "48 mm × 50 m",
    material_spec: "80 gsm natural kraft paper + natural rubber/starch adhesive (zero plastic OPP)",
    flute: "—", gsm: 80, weight_grams: 240, moq: 5, supports_custom: false, printed_only: false,
    print_surcharge_sen: 0, benchmark_moq_qty: 36, benchmark_unit_sen: 850,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "100% Plastic-Free", doc: "Unbleached kraft paper tape without OPP film", ref: "KK-TP-48" },
      { type: "Recyclable with Box", doc: "Repulpable adhesive specification", ref: "KK-RCY-TP" }
    ],
    pricing_tiers: [
      { min: 5, max: 9, unit_price_sen: 650 },
      { min: 10, max: 24, unit_price_sen: 550 },
      { min: 25, max: null, unit_price_sen: 460 }
    ],
    dieline_url: "dielines/AC-TAPE.pdf"
  },
  {
    sku: "AC-FILL", tier: "addon", touchpoint: 4, family: "filler_paper", rollout_phase: "P0",
    shape: "honeycomb", surface: "kraft", added_on: "2026-12-01",
    title: "Kraft Cushioning Filler Paper 38 cm × 50 m", category: "accessory",
    industries: ["beauty", "electronics", "food", "supplements", "accessories"],
    fits_guide: "Expandable 3D honeycomb kraft filler paper — protects glass jars & gadgets without bubble wrap",
    inner_dimensions_mm: "380 mm × 50 m roll", outer_dimensions_mm: "380 mm × 50 m roll",
    material_spec: "80 gsm die-cut expandable kraft cushioning paper (stretches 1.6× up to 80 m)",
    flute: "—", gsm: 80, weight_grams: 1350, moq: 1, supports_custom: false, printed_only: false,
    print_surcharge_sen: 0, benchmark_moq_qty: 20, benchmark_unit_sen: 2200,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Replaces Bubble Wrap", doc: "100% kraft 3D honeycomb protective wrap", ref: "KK-FILL-80" },
      { type: "Recyclable", doc: "Single-stream paper recycling compatible", ref: "KK-RCY-KR" }
    ],
    pricing_tiers: [
      { min: 1, max: 4, unit_price_sen: 1690 },
      { min: 5, max: 9, unit_price_sen: 1490 },
      { min: 10, max: null, unit_price_sen: 1290 }
    ],
    dieline_url: "dielines/AC-FILL.pdf"
  },
  {
    sku: "AC-STKR", tier: "addon", touchpoint: 4, family: "eco_sticker", rollout_phase: "P0",
    shape: "round", surface: "kraft", added_on: "2026-12-01",
    title: "Eco Kraft Seal Stickers 50 mm", category: "accessory",
    industries: ["beauty", "apparel", "food", "accessories", "electronics", "supplements"],
    fits_guide: "Ready-made eco seal stickers for mailer boxes & wrap — grab plain/stock or add your logo",
    inner_dimensions_mm: "50x50 mm", outer_dimensions_mm: "50x50 mm",
    material_spec: "90 gsm uncoated kraft paper sticker + water-based acrylic adhesive (zero vinyl)",
    flute: "—", gsm: 90, weight_grams: 1, moq: 250, supports_custom: true, printed_only: false,
    print_surcharge_sen: 8, benchmark_moq_qty: 1000, benchmark_unit_sen: 16,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Uncoated Kraft", doc: "Paper facestock without BOPP plastic film", ref: "KK-STKR-90" }
    ],
    pricing_tiers: [
      { min: 250, max: 499, unit_price_sen: 14 },
      { min: 500, max: 999, unit_price_sen: 11 },
      { min: 1000, max: null, unit_price_sen: 8 }
    ],
    dieline_url: "dielines/AC-STKR.pdf"
  },
  {
    sku: "AC-CARD", tier: "addon", touchpoint: 4, family: "thankyou_card", rollout_phase: "P0",
    shape: "card", surface: "white", added_on: "2026-12-01",
    title: "FSC Recycled Thank-You Cards A6", category: "accessory",
    industries: ["beauty", "apparel", "food", "accessories", "electronics", "supplements"],
    fits_guide: "Ready-made thank-you inserts for Mailer Boxes & Bags — add in 1 click or print custom notes",
    inner_dimensions_mm: "148x105 mm", outer_dimensions_mm: "148x105 mm",
    material_spec: "300 gsm uncoated FSC recycled card — writable & 100% plastic-free",
    flute: "—", gsm: 300, weight_grams: 5, moq: 100, supports_custom: true, printed_only: false,
    print_surcharge_sen: 20, benchmark_moq_qty: 1000, benchmark_unit_sen: 38,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Recycled", doc: "300 gsm recycled uncoated card mill sheet", ref: "KK-CARD-300" }
    ],
    pricing_tiers: [
      { min: 100, max: 249, unit_price_sen: 38 },
      { min: 250, max: 499, unit_price_sen: 28 },
      { min: 500, max: null, unit_price_sen: 22 }
    ],
    dieline_url: "dielines/AC-CARD.pdf"
  },

  /* =====================================================================
     WHITE-OUTSIDE CORRUGATED MAILER BOXES (Popular Retail Upgrade)
     ===================================================================== */
  {
    sku: "MB-S-W", tier: "core", touchpoint: 1, family: "mailer_box", rollout_phase: "P0",
    shape: "mailer", surface: "white", added_on: "2026-12-10",
    title: "Mailer Box S — White Kraft", category: "mailer_box",
    industries: ["beauty", "accessories", "supplements"],
    fits_guide: "Crisp white exterior with natural kraft interior — ideal for skincare, jewellery & gift sets",
    inner_dimensions_mm: "200x150x60", outer_dimensions_mm: "206x154x63",
    material_spec: "250 gsm white-top E-Flute corrugated — uncoated matte finish, optional custom logo print",
    flute: "E-Flute", gsm: 250, weight_grams: 95, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 60, benchmark_moq_qty: 500, benchmark_unit_sen: 260,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-250", url: "docs/FSC-Spec-Summary.pdf" },
      { type: "100% Plastic-Free", doc: "Zero PP lamination, mono-material corrugated", ref: "KK-PLF-01", url: "docs/FSC-Spec-Summary.pdf" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 195 },
      { min: 100, max: 249, unit_price_sen: 168 },
      { min: 250, max: 499, unit_price_sen: 142 },
      { min: 500, max: null, unit_price_sen: 125 }
    ],
    dieline_url: "dielines/MB-S.pdf"
  },
  {
    sku: "MB-M-W", tier: "core", touchpoint: 1, family: "mailer_box", rollout_phase: "P0",
    shape: "mailer", surface: "white", added_on: "2026-12-10",
    title: "Mailer Box M — White Kraft", category: "mailer_box",
    industries: ["beauty", "food", "electronics", "supplements"],
    fits_guide: "Clean white retail exterior — standout unboxing for gift bundles & curated beauty sets",
    inner_dimensions_mm: "250x200x80", outer_dimensions_mm: "256x204x83",
    material_spec: "250 gsm white-top E-Flute corrugated — uncoated matte finish, optional custom logo print",
    flute: "E-Flute", gsm: 250, weight_grams: 140, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 70, benchmark_moq_qty: 500, benchmark_unit_sen: 350,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-250", url: "docs/FSC-Spec-Summary.pdf" },
      { type: "Water-Based Ink", doc: "Optional logo print using aqueous ink", ref: "KK-INK-AQ", url: "docs/FSC-Spec-Summary.pdf" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 250 },
      { min: 100, max: 249, unit_price_sen: 215 },
      { min: 250, max: 499, unit_price_sen: 185 },
      { min: 500, max: null, unit_price_sen: 162 }
    ],
    dieline_url: "dielines/MB-M.pdf"
  },

  /* =====================================================================
     ADDITIONAL PACKING ESSENTIAL: THERMAL SHIPPING LABELS
     ===================================================================== */
  {
    sku: "AC-LBL", tier: "addon", touchpoint: 4, family: "eco_sticker", rollout_phase: "P0",
    shape: "rect", surface: "white", added_on: "2026-12-12",
    title: "Thermal Waybill Labels A6 (500 pcs/roll)", category: "accessory",
    industries: ["beauty", "apparel", "electronics", "food", "accessories", "supplements"],
    fits_guide: "BPA-free direct thermal 100×150 mm shipping labels for Shopee, TikTok Shop & Lazada printers",
    inner_dimensions_mm: "100x150 mm", outer_dimensions_mm: "100x150 mm (500 pcs/roll)",
    material_spec: "BPA-free matte paper thermal stock, strong permanent adhesive, zero plastic carrier film",
    flute: "—", gsm: 75, weight_grams: 580, moq: 1, supports_custom: false, printed_only: false,
    print_surcharge_sen: 0, benchmark_moq_qty: 20, benchmark_unit_sen: 1400,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "BPA-Free Paper", doc: "Uncoated paper thermal label specification", ref: "KK-LBL-100", url: "docs/FSC-Spec-Summary.pdf" }
    ],
    pricing_tiers: [
      { min: 1, max: 4, unit_price_sen: 1290 },
      { min: 5, max: 9, unit_price_sen: 1120 },
      { min: 10, max: null, unit_price_sen: 980 }
    ],
    dieline_url: "dielines/AC-STKR.pdf"
  },

  /* =====================================================================
     SAMPLE PACK & PRE-BUILT SELLER BUNDLES
     ===================================================================== */
  {
    sku: "SP-ECO", tier: "core", touchpoint: 5, family: "sample_pack", rollout_phase: "P0",
    shape: "samplekit", surface: "kraft", added_on: "2026-12-15",
    title: "Starter Material & Size Sample Pack", category: "bundle",
    industries: ["beauty", "apparel", "accessories", "electronics", "food", "supplements"],
    fits_guide: "Test board strength, sizes & rain-safe bags first — includes MB-XS/S/M, PM-S/M/L swatches, kraft tape & card samples",
    inner_dimensions_mm: "250x200x80", outer_dimensions_mm: "256x204x83",
    material_spec: "Mixed E/B-Flute kraft, 160–200 gsm water-resistant mailer swatches, 350 gsm FSC carton & paper tape strips",
    flute: "E/B-Flute", gsm: 250, weight_grams: 480, moq: 1, supports_custom: false, printed_only: false,
    print_surcharge_sen: 0, benchmark_moq_qty: 1, benchmark_unit_sen: 1900,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Sample pack across all certified paper grades", ref: "KK-FSC-250", url: "docs/FSC-Spec-Summary.pdf" },
      { type: "100% Plastic-Free", doc: "Full eco lineup preview kit", ref: "KK-PLF-01", url: "docs/Water-Resistant-Barrier-Spec.pdf" }
    ],
    pricing_tiers: [
      { min: 1, max: 4, unit_price_sen: 1900 },
      { min: 5, max: null, unit_price_sen: 1600 }
    ],
    dieline_url: "dielines/MB-M.pdf"
  },
  {
    sku: "BD-LAUNCH", tier: "core", touchpoint: 5, family: "bundle", rollout_phase: "P0",
    shape: "mailer", surface: "kraft", added_on: "2026-12-15",
    title: "Beauty & Gift Launch Bundle (50 Parcels)", category: "bundle",
    industries: ["beauty", "accessories", "supplements", "food"],
    fits_guide: "All-in-one pack: 50 × Mailer Box S + 5 × Kraft Tape + 1 × Honeycomb Roll (38cm×50m) + 250 × Seal Stickers + 100 × Thank-You Cards",
    inner_dimensions_mm: "200x150x60", outer_dimensions_mm: "Bundle pack (5 items)",
    material_spec: "100% plastic-free mono-material parcel bundle — ships flat in 2–3 working days",
    flute: "E-Flute", gsm: 250, weight_grams: 8050, moq: 1, supports_custom: false, printed_only: false,
    print_surcharge_sen: 0, benchmark_moq_qty: 5, benchmark_unit_sen: 21000,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "100% Plastic-Free", doc: "Matched recyclable box, tape, filler & seal kit", ref: "KK-PLF-01", url: "docs/FSC-Spec-Summary.pdf" }
    ],
    pricing_tiers: [
      { min: 1, max: 2, unit_price_sen: 18900 },
      { min: 3, max: null, unit_price_sen: 17500 }
    ],
    dieline_url: "dielines/MB-S.pdf"
  },
  {
    sku: "BD-APPAREL", tier: "core", touchpoint: 5, family: "bundle", rollout_phase: "P0",
    shape: "mailerbag", surface: "kraft", added_on: "2026-12-15",
    title: "Apparel Rain-Safe Bundle (50 Parcels)", category: "bundle",
    industries: ["apparel", "accessories"],
    fits_guide: "Ready-to-ship clothing bundle: 50 × Water-Resistant Mailer Bag M + 250 × Eco Seal Stickers + 100 × Thank-You Cards",
    inner_dimensions_mm: "280x380 mm", outer_dimensions_mm: "Bundle pack (3 items)",
    material_spec: "180 gsm rain-safe kraft mailer bags + uncoated paper stickers & FSC recycled thank-you cards",
    flute: "—", gsm: 180, weight_grams: 2850, moq: 1, supports_custom: false, printed_only: false,
    print_surcharge_sen: 0, benchmark_moq_qty: 5, benchmark_unit_sen: 12200,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Water-Resistant Barrier", doc: "Aqueous water-repellent barrier spec (rain-safe)", ref: "KK-WR-180", url: "docs/Water-Resistant-Barrier-Spec.pdf" }
    ],
    pricing_tiers: [
      { min: 1, max: 2, unit_price_sen: 10900 },
      { min: 3, max: null, unit_price_sen: 9900 }
    ],
    dieline_url: "dielines/PM-M.pdf"
  }
];

/* =====================================================================
   PRODUCTION DATA — press-sheet imposition, plastic-free options, print areas.
   Mirrored into sql/seed.sql by scripts/build-seed.mjs.
   ===================================================================== */
(function () {
  const PROD = {
    "MB-XS": ["eflute-kraft-250", 4],
    "MB-S": ["eflute-kraft-250", 2],
    "MB-M": ["eflute-kraft-250", 2],
    "MB-L": ["bflute-kraft-300", 1],
    "MB-XL": ["bflute-kraft-300", 1],
    "PM-S": ["kraft-waterproof-160", 4],
    "PM-M": ["kraft-waterproof-180", 2],
    "PM-L": ["kraft-waterproof-200", 2],
    "FC-COS": ["fsc-carton-350", 8],
    "FC-SUP": ["fsc-carton-350", 6],
    "FC-FOD": ["fsc-foodboard-350", 4],
    "AC-TAPE": ["tape-kraft-48", 1],
    "AC-FILL": ["honeycomb-kraft-80", 1],
    "AC-STKR": ["label-kraft-90", 24],
    "AC-CARD": ["card-fsc-300", 8],
    "MB-S-W": ["eflute-kraft-250", 2],
    "MB-M-W": ["eflute-kraft-250", 2],
    "AC-LBL": ["label-kraft-90", 1],
    "SP-ECO": ["eflute-kraft-250", 1],
    "BD-LAUNCH": ["eflute-kraft-250", 1],
    "BD-APPAREL": ["kraft-waterproof-180", 1]
  };

  // Plastic-free options ONLY (zero PP/BOPP coatings)
  const BOX_OPTS = {
    sides: [
      { id: "outside", label: "Outside lid logo print", sen: 0 },
      { id: "both", label: "Outside + inside lid print (+story & QR)", sen: 50 }
    ],
    finish: [
      { id: "none", label: "Natural uncoated kraft (plastic-free)", sen: 0 },
      { id: "varnish", label: "Water-based protective varnish", sen: 15 }
    ]
  };
  const BAG_OPTS = {
    sides: [
      { id: "one", label: "Front side logo print", sen: 0 },
      { id: "both", label: "Both sides print", sen: 35 }
    ]
  };
  const CARTON_OPTS = {
    finish: [
      { id: "matte_aq", label: "Water-based matte aqueous varnish (included)", sen: 0 },
      { id: "satin_aq", label: "Water-based satin gloss varnish (included)", sen: 0 },
      { id: "uncoated", label: "Uncoated natural FSC paperboard", sen: 0 }
    ],
    sides: [
      { id: "outside", label: "Full-color CMYK exterior (included)", sen: 0 },
      { id: "both", label: "Exterior + inside carton print", sen: 45 }
    ]
  };
  const STKR_OPTS = {
    finish: [{ id: "none", label: "Uncoated kraft paper (plastic-free)", sen: 0 }]
  };
  const CARD_OPTS = {
    sides: [
      { id: "single", label: "Single-sided print", sen: 0 },
      { id: "double", label: "Double-sided print", sen: 12 }
    ]
  };

  const SKU_OPTIONS = {
    "MB-XS": BOX_OPTS, "MB-S": BOX_OPTS, "MB-M": BOX_OPTS, "MB-L": BOX_OPTS, "MB-XL": BOX_OPTS,
    "MB-S-W": BOX_OPTS, "MB-M-W": BOX_OPTS,
    "PM-S": BAG_OPTS, "PM-M": BAG_OPTS, "PM-L": BAG_OPTS,
    "FC-COS": CARTON_OPTS, "FC-SUP": CARTON_OPTS, "FC-FOD": CARTON_OPTS,
    "AC-STKR": STKR_OPTS,
    "AC-CARD": CARD_OPTS
  };

  const nums = (s) => (String(s || "").match(/\d+(\.\d+)?/g) || []).map(Number);
  const area = (p) => {
    const n = nums(p.outer_dimensions_mm);
    switch (p.shape) {
      case "mailer": return [Math.max(60, n[0] - 16), Math.max(40, n[1] - 16)];
      case "mailerbag": return [Math.max(120, n[0] - 40), Math.max(120, n[1] - 90)];
      case "tuckbox": return [Math.max(30, n[0] - 8), Math.max(60, (n[2] || 115) - 24)];
      case "round": return [n[0] - 6, n[0] - 6];
      case "card": return [n[0] - 6, n[1] - 6];
      case "honeycomb": return [100, 100];
      case "tape": return [184, 36];
      default: return [100, 100];
    }
  };

  const DOC_FOR = {
    "KK-FSC-250": "docs/FSC-Spec-Summary.pdf",
    "KK-FSC-300": "docs/FSC-Spec-Summary.pdf",
    "KK-FSC-350": "docs/FSC-Spec-Summary.pdf",
    "KK-PLF-01": "docs/FSC-Spec-Summary.pdf",
    "KK-INK-AQ": "docs/FSC-Spec-Summary.pdf",
    "KK-ECT-B300": "docs/FSC-Spec-Summary.pdf",
    "KK-WR-160": "docs/Water-Resistant-Barrier-Spec.pdf",
    "KK-WR-180": "docs/Water-Resistant-Barrier-Spec.pdf",
    "KK-WR-200": "docs/Water-Resistant-Barrier-Spec.pdf",
    "KK-PLF-BAG": "docs/Water-Resistant-Barrier-Spec.pdf",
    "KK-RCY-180": "docs/Water-Resistant-Barrier-Spec.pdf",
    "KK-HD-200": "docs/Water-Resistant-Barrier-Spec.pdf",
    "KK-AQ-VAR": "docs/FSC-Spec-Summary.pdf",
    "KK-FSC-FOOD": "docs/Food-Grade-Paperboard-Spec.pdf",
    "KK-INK-FOOD": "docs/Food-Grade-Paperboard-Spec.pdf",
    "KK-TP-48": "docs/FSC-Spec-Summary.pdf",
    "KK-RCY-TP": "docs/FSC-Spec-Summary.pdf",
    "KK-FILL-80": "docs/FSC-Spec-Summary.pdf",
    "KK-RCY-KR": "docs/FSC-Spec-Summary.pdf",
    "KK-STKR-90": "docs/FSC-Spec-Summary.pdf",
    "KK-CARD-300": "docs/FSC-Spec-Summary.pdf",
    "KK-LBL-100": "docs/FSC-Spec-Summary.pdf"
  };

  window.CATALOG.forEach((p) => {
    const [material, ups] = PROD[p.sku] || ["misc", 1];
    p.production = { material, ups };
    p.print_area_mm = area(p);
    p.options = p.supports_custom ? (SKU_OPTIONS[p.sku] || {}) : {};
    p.stock_status = p.printed_only ? "Made to Order" : "In Stock — Ready to Ship";
    p.pack_note = p.category === "mailer_box" ? "Shipped flat-packed in bundles of 25"
      : p.category === "mailer_bag" ? "Packed flat in bundles of 50"
      : p.category === "folding_carton" ? "Shipped flat-packed & pre-glued"
      : p.category === "bundle" ? "Packed together in one shipment"
      : "Ready-stock fulfilment";
    p.eco_badges = (p.eco_badges || []).map((b) => ({ ...b, url: b.url || DOC_FOR[b.ref] || "docs/FSC-Spec-Summary.pdf" }));
  });
})();

/* Kept empty cleanly for API schema compatibility */
window.TIER3B_PROJECTS = [];
window.TOUCHPOINTS = [
  { id: 1, name: "Corrugated Mailer Boxes", category: "mailer_box", summary: "Standard brown & white kraft sizes (XS–XL) with optional logo print upgrade." },
  { id: 2, name: "Water-Resistant Mailer Bags", category: "mailer_bag", summary: "Light, tear-resistant 160–200 gsm paper bags with eco rain-safe coating." },
  { id: 3, name: "FSC Folding Cartons", category: "folding_carton", summary: "Made-to-order full-color CMYK FSC paperboard inner boxes for beauty, supplements & food." },
  { id: 4, name: "Packing Essentials", category: "accessory", summary: "Ready-stock paper tape, honeycomb filler paper, thermal labels, stickers & thank-you cards." },
  { id: 5, name: "Sample Pack & Seller Bundles", category: "bundle", summary: "Test material quality first or grab matched plastic-free parcel bundles." }
];

window.PLATFORM_ADDONS = [
  {
    code: "ADDON-LID",
    title: "Inside-Lid Printing (Story, QR & Recycling Guide)",
    charge_type: "per_unit",
    amount_sen: 50,
    pct: 0,
    benchmark_source: "Dual-pass digital corrugated printing",
    description: "+RM 0.50 / box — prints your brand story and reorder QR inside the mailer box lid."
  },
  {
    code: "ADDON-ARTWORK",
    title: "Lightweight Artwork Touch-Up & Vector Conversion",
    charge_type: "per_order",
    amount_sen: 1500,
    pct: 0,
    benchmark_source: "Malaysia SMB pre-press vector redraw service",
    description: "+RM 15.00 / order — converts low-res Canva PNGs or screenshots into print-ready vectors before proof."
  },
  {
    code: "ADDON-SETUP",
    title: "Low-MOQ Print Setup & Digital Proof Fee (waived at 250+ pcs)",
    charge_type: "per_order",
    amount_sen: 2500,
    pct: 0,
    benchmark_source: "Malaysia digital short-run pre-press setup & proof handling",
    description: "RM 25.00 / printed item line under 250 pcs (free for 250+ pcs, plain stock, and FSC Folding Cartons where CMYK setup is included)."
  },
  {
    code: "ADDON-EXPRESS",
    title: "Express Production Turnaround (2–3 Working Days)",
    charge_type: "percent",
    amount_sen: 0,
    pct: 20,
    benchmark_source: "Priority gang-run production scheduling",
    description: "+20% on unit price — priority slot for urgent campaign & marketplace restocks."
  }
];

window.BENCHMARKS = [
  { brand: "Corrugated Mailer Boxes", format: "Brown & white kraft from 50 pcs", material: "250–300 gsm E/B-Flute Corrugated", lesson: "Plain stock ships in 2 working days with no die-plate lockup, or add custom logo printing in water-based ink." },
  { brand: "Apparel Mailer Bags", format: "Water-resistant thickened paper mailers", material: "160–200 gsm kraft + plant-wax / AQ coat", lesson: "Replaces plastic poly mailers with lighter weight, lower postage, and rain protection during transit." },
  { brand: "FSC Folding Cartons", format: "Full-color retail inner cartons", material: "350 gsm FSC board + water-based varnish", lesson: "Crisp CMYK print for cosmetics, supplements & specialty food brands needing camera-ready retail presentation." },
  { brand: "One-Stop Packing Essentials", format: "Ready-stock sealing & cushioning", material: "Paper tape, filler paper, labels & cards", lesson: "Bundle kraft tape, honeycomb wrap, BPA-free waybill labels, stickers & thank-you cards in one shipment." },
  { brand: "Low-MOQ Flexibility", format: "Start from 50 pcs (cartons 100 pcs)", material: "Sample pack available from RM 19", lesson: "Test sizes and print layouts before committing to large runs — keep cash free for inventory and marketing." },
  { brand: "Mono-Material Recyclability", format: "100% plastic-free parcel ecosystem", material: "Zero OPP tape, vinyl, or plastic film", lesson: "Every box, bag, filler roll and seal recycles together straight into Malaysia blue paper recycling bins." }
];

window.INDUSTRIES = [
  { id: "beauty", label: "Beauty & Skincare" },
  { id: "apparel", label: "Apparel & Scarves" },
  { id: "accessories", label: "Accessories & Phone Cases" },
  { id: "electronics", label: "Small Appliances & Gadgets" },
  { id: "food", label: "Snacks & Specialty Food" },
  { id: "supplements", label: "Health Supplements" }
];

window.CATEGORIES = [
  { id: "mailer_box", label: "Corrugated Mailer Boxes" },
  { id: "mailer_bag", label: "Water-Resistant Mailer Bags" },
  { id: "folding_carton", label: "FSC Folding Cartons" },
  { id: "accessory", label: "Packing Essentials" },
  { id: "bundle", label: "Sample Pack & Bundles" }
];

window.PRODUCT_GROUPS = [
  {
    id: "popular",
    label: "Most Popular",
    items: [
      { code: "MB-M", label: "Corrugated Mailer Box M (250 × 200 × 80 mm)", href: "products.html#mb-m" },
      { code: "MB-S", label: "Corrugated Mailer Box S (200 × 150 × 60 mm)", href: "products.html#mb-s" },
      { code: "MB-L", label: "Heavy B-Flute Mailer Box L (300 × 220 mm)", href: "products.html#mb-l" },
      { code: "MB-XS", label: "Compact Mailer Box XS (Phone Cases / Lips)", href: "products.html#mb-xs" },
      { code: "PM-M", label: "Water-Resistant Kraft Mailer Bag M (Apparel)", href: "products.html#pm-m" },
      { code: "PM-L", label: "Extra-Thick Gusseted Paper Mailer Bag L", href: "products.html#pm-l" },
      { code: "FC-COS", label: "FSC Cosmetic & Serum Folding Carton", href: "products.html#fc-cos" },
      { code: "FC-SUP", label: "FSC Supplement & Jar Folding Carton", href: "products.html#fc-sup" },
      { code: "FC-FOD", label: "FSC Specialty Food & Tea Carton", href: "products.html#fc-fod" },
      { code: "AC-TAPE", label: "Kraft Paper Packing Tape (48 mm × 50 m)", href: "products.html#ac-tape" },
      { code: "AC-FILL", label: "Kraft Honeycomb Cushion Filler Paper", href: "products.html#ac-fill" },
      { code: "AC-CARD", label: "FSC Recycled Thank-You Cards (A6)", href: "products.html#ac-card" }
    ]
  },
  {
    id: "mailer_boxes",
    label: "Corrugated Mailer Boxes",
    skus: ["MB-XS", "MB-S", "MB-M", "MB-L", "MB-XL", "MB-S-W", "MB-M-W"],
    bespoke: [],
    items: [
      { code: "MB-XS", label: "Mailer Box XS (150 × 110 × 50 mm)", href: "products.html#mb-xs" },
      { code: "MB-S", label: "Mailer Box S (200 × 150 × 60 mm)", href: "products.html#mb-s" },
      { code: "MB-M", label: "Mailer Box M (250 × 200 × 80 mm)", href: "products.html#mb-m" },
      { code: "MB-L", label: "Mailer Box L — B-Flute (300 × 220 × 100 mm)", href: "products.html#mb-l" },
      { code: "MB-XL", label: "Mailer Box XL — B-Flute (360 × 280 × 120 mm)", href: "products.html#mb-xl" },
      { code: "MB-S-W", label: "Mailer Box S — White Kraft", href: "products.html#mb-s-w" },
      { code: "MB-M-W", label: "Mailer Box M — White Kraft", href: "products.html#mb-m-w" }
    ]
  },
  {
    id: "mailer_bags",
    label: "Water-Resistant Mailer Bags",
    skus: ["PM-S", "PM-M", "PM-L"],
    bespoke: [],
    items: [
      { code: "PM-S", label: "Water-Resistant Kraft Bag S (220 × 320 mm)", href: "products.html#pm-s" },
      { code: "PM-M", label: "Water-Resistant Kraft Bag M (280 × 380 mm)", href: "products.html#pm-m" },
      { code: "PM-L", label: "Extra-Thick Gusseted Bag L (350 × 450 × 80 mm)", href: "products.html#pm-l" }
    ]
  },
  {
    id: "folding_cartons",
    label: "FSC Folding Cartons",
    skus: ["FC-COS", "FC-SUP", "FC-FOD"],
    bespoke: [],
    items: [
      { code: "FC-COS", label: "Cosmetic & Serum Box (45 × 45 × 115 mm)", href: "products.html#fc-cos" },
      { code: "FC-SUP", label: "Supplement & Jar Box (70 × 70 × 120 mm)", href: "products.html#fc-sup" },
      { code: "FC-FOD", label: "Specialty Food & Tea Box (120 × 80 × 160 mm)", href: "products.html#fc-fod" }
    ]
  },
  {
    id: "accessories",
    label: "Packing Essentials",
    skus: ["AC-TAPE", "AC-FILL", "AC-STKR", "AC-CARD", "AC-LBL"],
    bespoke: [],
    items: [
      { code: "AC-TAPE", label: "Kraft Paper Packing Tape (48 mm × 50 m)", href: "products.html#ac-tape" },
      { code: "AC-FILL", label: "Kraft Cushioning Filler Paper (38 cm × 50 m)", href: "products.html#ac-fill" },
      { code: "AC-STKR", label: "Eco Kraft Seal Stickers (50 mm)", href: "products.html#ac-stkr" },
      { code: "AC-CARD", label: "FSC Recycled Thank-You Cards (A6)", href: "products.html#ac-card" },
      { code: "AC-LBL", label: "Thermal Waybill Labels A6 (500/roll)", href: "products.html#ac-lbl" }
    ]
  },
  {
    id: "bundles",
    label: "Samples & Bundles",
    skus: ["SP-ECO", "BD-LAUNCH", "BD-APPAREL"],
    bespoke: [],
    items: [
      { code: "SP-ECO", label: "Starter Material & Size Sample Pack", href: "products.html#sp-eco" },
      { code: "BD-LAUNCH", label: "Beauty & Gift Launch Bundle (50 Parcels)", href: "products.html#bd-launch" },
      { code: "BD-APPAREL", label: "Apparel Rain-Safe Bundle (50 Parcels)", href: "products.html#bd-apparel" }
    ]
  }
];

/* Customer reviews & testimonials shown until verified orders populate live data */
window.SEED_REVIEWS = [
  { sku: "MB-M", rating: 5, display_name: "Aisyah N., Luma Skin (KL)", comment: "Switched from 500-pc bulk orders. Print came out super sharp on natural kraft and the boxes arrived flat with zero dented corners.", created_at: "2026-11-18T09:30:00Z" },
  { sku: "MB-M", rating: 5, display_name: "Daniel Tan, Kopi Pagi (JB)", comment: "WhatsApp proof turnaround was fast and repeat reorders matched the first batch colour accurately.", created_at: "2026-12-02T14:15:00Z" },
  { sku: "MB-S", rating: 5, display_name: "Farah I., Botanik MY (Shah Alam)", comment: "Fits two 30 ml serum bottles plus honeycomb filler snugly. Customers actually mention the plastic-free box in Shopee reviews.", created_at: "2026-11-26T11:20:00Z" },
  { sku: "MB-L", rating: 4, display_name: "Marcus Lim, Klang Gadgets", comment: "Heavy B-flute holds up well for mini appliances. Would love even more larger sizes in stock soon.", created_at: "2026-11-29T16:40:00Z" },
  { sku: "PM-M", rating: 5, display_name: "Siti H., Kain & Co. (Bangi)", comment: "Survived heavy evening rain on a J&T drop-off with zero soak-through. Much nicer unboxing than thin black poly bags.", created_at: "2026-12-05T10:05:00Z" },
  { sku: "PM-L", rating: 5, display_name: "Nadia R., Studio Baju (Penang)", comment: "200 gsm double-ply fits two baju kurung sets comfortably. Strong peel-and-seal strip.", created_at: "2026-12-08T13:50:00Z" },
  { sku: "FC-COS", rating: 5, display_name: "Cheryl Ng, Glowlab (PJ)", comment: "350 gsm matte aqueous varnish looks super clean in product photos and finally no plastic lamination to worry about.", created_at: "2026-12-04T08:45:00Z" },
  { sku: "AC-TAPE", rating: 5, display_name: "Hafiz A., Sambal Mak Tok (Melaka)", comment: "Sticks firmly on corrugated kraft boxes and tears easily by hand without scissors.", created_at: "2026-11-22T15:10:00Z" },
  { sku: "AC-FILL", rating: 5, display_name: "Mei Ling, Ceramics by ML (Ipoh)", comment: "Zero broken jars since switching from plastic bubble wrap to this honeycomb kraft roll.", created_at: "2026-12-01T12:00:00Z" },
  { sku: "AC-CARD", rating: 5, display_name: "Zara M., Bunga Studio (Subang)", comment: "Thick writable card stock — pens don't smudge and the A6 size sits flat in MB-S and MB-M boxes.", created_at: "2026-12-06T17:20:00Z" },
  { sku: "SP-ECO", rating: 5, display_name: "Kelvin O., Penang Roasters", comment: "Smart way to check real board thickness and compare S vs M sizes before printing our first 100 boxes.", created_at: "2026-12-16T09:10:00Z" }
];

/* Preset branding templates (templates table) */
window.TEMPLATES = [
  { id: "center", title: "Centered wordmark", editable_fields: ["brand", "handle", "tagline"] },
  { id: "stamp", title: "Round stamp", editable_fields: ["brand", "tagline"] },
  { id: "corner", title: "Corner tag", editable_fields: ["brand", "handle"] }
];

/* Unboxing showcase — linked exclusively to the active 15-SKU lineup */
window.GALLERY = [
  { industry: "beauty", sku: "MB-M", label: "Branded Flagship Mailer Box M", logo: "beauty" },
  { industry: "accessories", sku: "MB-XS", label: "Compact Mailer XS for phone cases & lipsticks", logo: "jewel" },
  { industry: "electronics", sku: "MB-L", label: "Heavy B-Flute Mailer L for small appliances", logo: "candle" },
  { industry: "apparel", sku: "PM-M", label: "Rain-safe 180gsm paper mailer for tees", logo: "apparel" },
  { industry: "apparel", sku: "PM-L", label: "200gsm gusseted paper bag for hoodies", logo: "apparel" },
  { industry: "beauty", sku: "FC-COS", label: "350gsm FSC serum & cosmetic carton", logo: "beauty" },
  { industry: "supplements", sku: "FC-SUP", label: "Full-color FSC supplement jar box", logo: "candle" },
  { industry: "food", sku: "FC-FOD", label: "Specialty drip coffee & tea FSC carton", logo: "coffee" },
  { industry: "food", sku: "AC-STKR", label: "50 mm uncoated kraft seal stickers", logo: "bakery" },
  { industry: "beauty", sku: "AC-CARD", label: "A6 FSC thank-you cards for unboxing", logo: "beauty" }
];

/* 1-click demo brands (invented sample brands, monochrome so ink toggle works) */
(function () {
  const svg = (inner, vb) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb || "0 0 240 120"}">${inner}</svg>`);
  window.DEMO_LOGOS = {
    beauty: {
      label: "Beauty", name: "Luma Skin", industry: "beauty",
      src: svg(`<g fill="#111"><path d="M120 10c18 14 22 34 0 52-22-18-18-38 0-52z"/><path d="M120 62c-6-12-16-18-30-18 2 14 12 22 30 18z" opacity=".75"/><path d="M120 62c6-12 16-18 30-18-2 14-12 22-30 18z" opacity=".75"/>
      <text x="120" y="96" font-family="Georgia,serif" font-size="26" letter-spacing="6" text-anchor="middle">LUMA</text>
      <text x="120" y="114" font-family="Arial,sans-serif" font-size="10" letter-spacing="5" text-anchor="middle">SKIN · KL</text></g>`)
    },
    bakery: {
      label: "Bakery", name: "Roti Lab", industry: "food",
      src: svg(`<g fill="none" stroke="#111" stroke-width="5"><circle cx="120" cy="60" r="52"/><circle cx="120" cy="60" r="44" stroke-width="2"/></g>
      <g fill="#111"><path d="M120 22c4 6 4 12 0 18-4-6-4-12 0-18zM110 30c6 2 9 7 8 13-6-2-9-7-8-13zM130 30c-6 2-9 7-8 13 6-2 9-7 8-13z"/>
      <rect x="118" y="38" width="4" height="10"/>
      <text x="120" y="72" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="17" text-anchor="middle" textLength="78" lengthAdjust="spacingAndGlyphs">ROTI LAB</text>
      <text x="120" y="88" font-family="Arial,sans-serif" font-size="7" text-anchor="middle" textLength="66" lengthAdjust="spacingAndGlyphs">PENANG · EST 2024</text></g>`)
    },
    apparel: {
      label: "Apparel", name: "Kain & Co.", industry: "apparel",
      src: svg(`<g fill="#111"><rect x="18" y="30" width="60" height="60" rx="6"/><text x="48" y="74" font-family="Arial Black,Arial,sans-serif" font-size="36" font-weight="900" fill="#fff" text-anchor="middle">K</text>
      <text x="90" y="66" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="30" textLength="140" lengthAdjust="spacingAndGlyphs">KAIN&amp;CO</text>
      <text x="93" y="86" font-family="Arial,sans-serif" font-size="10" letter-spacing="4">EVERYDAY BAJU</text></g>`)
    },
    candle: {
      label: "Wellness", name: "Lilin Studio", industry: "supplements",
      src: svg(`<g fill="#111"><path d="M120 8c9 11 10 20 0 30-10-10-9-19 0-30z"/><path d="M120 22c3 4 3 8 0 12-3-4-3-8 0-12z" fill="#fff"/>
      <rect x="106" y="40" width="28" height="30" rx="3"/><rect x="100" y="70" width="40" height="4" rx="2"/>
      <text x="120" y="98" font-family="Georgia,serif" font-size="24" letter-spacing="5" text-anchor="middle">LILIN</text>
      <text x="120" y="114" font-family="Arial,sans-serif" font-size="9" text-anchor="middle" textLength="190" lengthAdjust="spacingAndGlyphs">BOTANICALS · IPOH</text></g>`)
    },
    coffee: {
      label: "Coffee", name: "Kopi Pagi", industry: "food",
      src: svg(`<g fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"><path d="M38 52h44v16a22 22 0 0 1-44 0z"/><path d="M82 56h6a8 8 0 0 1 0 16h-7"/>
      <path d="M50 44c-4-6 4-8 0-14M60 44c-4-6 4-8 0-14M70 44c-4-6 4-8 0-14" stroke-width="3"/><path d="M30 96h60"/></g>
      <g fill="#111"><text x="104" y="66" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="30">KOPI</text>
      <text x="104" y="92" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="22" letter-spacing="3">PAGI</text>
      <text x="105" y="108" font-family="Arial,sans-serif" font-size="9" textLength="92" lengthAdjust="spacingAndGlyphs">ROASTED IN JB</text></g>`)
    },
    jewel: {
      label: "Accessories", name: "Bunga Studio", industry: "accessories",
      src: svg(`<g fill="none" stroke="#111" stroke-width="3"><path d="M120 10l16 16-16 30-16-30z"/><path d="M104 26h32M112 26l8 30 8-30"/>
      <circle cx="120" cy="33" r="27" stroke-width="1.5"/></g>
      <g fill="#111"><text x="120" y="92" font-family="Georgia,serif" font-style="italic" font-size="30" text-anchor="middle">bunga</text>
      <text x="120" y="112" font-family="Arial,sans-serif" font-size="9" letter-spacing="6" text-anchor="middle">CASES &amp; GOODS</text></g>`)
    },
    pets: {
      label: "Snacks", name: "Paw Kaki", industry: "food",
      src: svg(`<g fill="#111"><ellipse cx="52" cy="72" rx="20" ry="17"/><ellipse cx="30" cy="48" rx="7" ry="10" transform="rotate(-20 30 48)"/><ellipse cx="45" cy="34" rx="7" ry="10" transform="rotate(-6 45 34)"/>
      <ellipse cx="62" cy="34" rx="7" ry="10" transform="rotate(8 62 34)"/><ellipse cx="76" cy="48" rx="7" ry="10" transform="rotate(22 76 48)"/>
      <text x="96" y="62" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="30">PAW</text>
      <text x="96" y="90" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="30">KAKI</text>
      <text x="97" y="106" font-family="Arial,sans-serif" font-size="9" textLength="132" lengthAdjust="spacingAndGlyphs">TREATS FOR YOUR KAKI</text></g>`)
    },
    sambal: {
      label: "Food", name: "Sambal Mak Tok", industry: "food",
      src: svg(`<g fill="#111"><path d="M120 30c24-2 46 10 54 30-20-6-40-4-60 6-14 7-30 8-42 2 12-24 28-36 48-38z"/><path d="M168 54c6-10 14-14 22-12-4 6-10 10-18 14z"/>
      <path d="M190 42c2-6 6-9 11-9" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>
      <text x="120" y="96" font-family="Georgia,serif" font-weight="700" font-size="22" text-anchor="middle">Sambal Mak Tok</text>
      <text x="120" y="113" font-family="Arial,sans-serif" font-size="9" letter-spacing="4" text-anchor="middle">RESEPI ASLI · MELAKA</text></g>`)
    }
  };
})();
