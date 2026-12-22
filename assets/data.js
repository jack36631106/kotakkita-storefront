/* =====================================================================
   KOTAKKITA FOCUSED E-COMMERCE PACKAGING CATALOG
   3 Core Product Lines + 4 Ready-Sourced Add-On Accessories (15 SKUs)
   Mirrors sql/schema.sql & sql/seed.sql (SQLite SQL backend).
   Prices in integer sen. "max": null on the highest tier.
   100% Plastic-Free & Water-Based / Plant-Wax Coatings Only.
   ===================================================================== */

window.DELETED_LEGACY_SKUS = [
  { sku: "SMP-KIT", old_title: "Eco Unboxing Sample Kit", reason: "Removed previous catalog item in favor of 3 Core Product Lines + 4 Add-on Accessories" },
  { sku: "ML-KRF-P", old_title: "Plain Rigid Kraft Mailer 250 × 350 mm", reason: "Replaced by Water-Resistant Kraft Mailer Bag lineup (PM-S, PM-M, PM-L)" },
  { sku: "ML-KRF-PR", old_title: "Low-MOQ Printed Rigid Kraft Mailer", reason: "Consolidated into PM-M with plain default + optional logo print upgrade" },
  { sku: "BX-S", old_title: "Mailer Box S", reason: "Replaced by standardized 5-size Corrugated Mailer Box lineup (MB-XS to MB-XL)" },
  { sku: "BX-M", old_title: "Mailer Box M", reason: "Replaced by standardized MB-M Corrugated Mailer Box" },
  { sku: "BX-F", old_title: "Bakery Window-less Box", reason: "Consolidated into standard Corrugated Mailer Box sizes & FC-FOD Folding Carton" },
  { sku: "BX-L", old_title: "Heavy B-Flute Mailer Box L", reason: "Replaced by MB-L and MB-XL Corrugated Mailer Boxes" },
  { sku: "BX-DUAL", old_title: "Full-Color Dual-Side Mailer Box", reason: "Consolidated into MB-* optional inside-lid print upgrade" },
  { sku: "BX-RIGID-E", old_title: "Eco-Luxury Mono-Material Rigid Box", reason: "Replaced by FSC Paperboard Folding Cartons (FC-COS, FC-SUP, FC-FOD)" },
  { sku: "ST-50", old_title: "Uncoated Kraft Round Sticker 50 mm", reason: "Replaced by AC-STKR ready-sourced Eco Kraft Seal Sticker add-on" },
  { sku: "ST-RC", old_title: "Uncoated Matte Paper Label 75 × 40 mm", reason: "Removed previous sticker SKU" },
  { sku: "SL-BOX-1C", old_title: "1-Colour Kraft Belly Band Sleeve", reason: "Removed previous sleeve SKU" },
  { sku: "SL-BOX-FC", old_title: "Full-Color Recycled Cardboard Sleeve", reason: "Removed previous sleeve SKU" },
  { sku: "SL-DEB", old_title: "Blind-Debossed Cotton Paper Belly Band", reason: "Removed previous sleeve SKU" },
  { sku: "SL-SEED", old_title: "Plantable Wildflower Seed Paper Belly Band", reason: "Removed previous sleeve SKU" },
  { sku: "TP-KRF-P", old_title: "Plain Unbleached Kraft Packing Tape", reason: "Replaced by AC-TAPE ready-sourced Kraft Paper Packing Tape add-on" },
  { sku: "TP-KRF-PR", old_title: "Custom Logo Printed Kraft Packing Tape", reason: "Consolidated into AC-TAPE ready-stock add-on" },
  { sku: "TS-ECO-P", old_title: "Plain Recycled Acid-Free FSC Tissue Paper", reason: "Removed previous tissue SKU" },
  { sku: "TS-ECO-1C", old_title: "Custom Printed Soy-Ink FSC Tissue Paper", reason: "Removed previous tissue SKU" },
  { sku: "TS-ECO-FC", old_title: "Full-Bleed Multi-Colour FSC Tissue", reason: "Removed previous tissue SKU" },
  { sku: "FL-HCB", old_title: "Honeycomb Kraft Cushion Roll", reason: "Replaced by AC-FILL Kraft Cushioning Filler Paper add-on" },
  { sku: "CD-SQ", old_title: "Square Mini Card 85 mm", reason: "Consolidated into AC-CARD FSC Recycled Thank-You Card add-on" },
  { sku: "CD-A6", old_title: "Recycled Thank-You Card A6", reason: "Replaced by AC-CARD ready-sourced FSC Recycled Thank-You Card add-on" },
  { sku: "TG-APP", old_title: "Recycled Apparel Hang Tag + Jute Twine", reason: "Removed previous hang tag SKU" },
  { sku: "CD-COT", old_title: "Blind-Debossed FSC Cotton / Bamboo Card A6", reason: "Removed previous luxury card SKU" },
  { sku: "CD-SEED", old_title: "Plantable Seed Paper Card / Tag", reason: "Removed previous seed card SKU" },
  { sku: "TG-LUX", old_title: "600gsm Duplex Debossed Hang Tag + Cotton Cord", reason: "Removed previous luxury hang tag SKU" },
  { sku: "BG-KRF-P", old_title: "Plain Kraft Paper Carry Bag (A4)", reason: "Replaced by Water-Resistant Kraft Mailer Bag lineup (PM-S/M/L)" },
  { sku: "BG-KRF-PR", old_title: "Low-MOQ Printed Kraft Carry Bag (A4)", reason: "Removed carry bag SKU" },
  { sku: "BG-KRF-LX", old_title: "200gsm Cotton-Ribbon Debossed Kraft Bag", reason: "Removed luxury bag SKU" },
  { sku: "BG-COT", old_title: "Unbleached Organic Cotton / Linen Dust Bag", reason: "Removed dust bag SKU" },
  { sku: "PC-CMP-P", old_title: "Plain Certified Compostable Stand-Up Pouch", reason: "Removed pouch SKU" },
  { sku: "PC-CMP-FC", old_title: "Full-Color Certified Compostable Food Pouch", reason: "Removed pouch SKU" },
  { sku: "BD-BEAUTY", old_title: "Beauty Starter Set", reason: "Previously deleted legacy bundle SKU" },
  { sku: "BD-APPAREL", old_title: "Apparel Starter Set", reason: "Previously deleted legacy bundle SKU" },
  { sku: "BD-FOOD", old_title: "Bakery Starter Set", reason: "Previously deleted legacy bundle SKU" },
  { sku: "BD-JEWEL", old_title: "Jewellery Starter Set", reason: "Previously deleted legacy bundle SKU" },
  { sku: "BX-XS", old_title: "Mini Jewellery Box", reason: "Previously deleted legacy box SKU" },
  { sku: "BX-T", old_title: "Cosmetic Tuck-End Box", reason: "Previously deleted legacy box SKU" },
  { sku: "ST-SQ", old_title: "Waterproof Square Sticker 40 mm", reason: "Previously deleted PP vinyl plastic sticker" },
  { sku: "CD-HT", old_title: "Hang Tag 50 × 90 mm", reason: "Previously deleted legacy hang tag" },
  { sku: "BG-MP", old_title: "Kraft Paper Mailer Bag 250 × 350 mm", reason: "Previously deleted legacy mailer bag" },
  { sku: "BG-CB", old_title: "Kraft Carry Bag with Twisted Handle", reason: "Previously deleted legacy carry bag" },
  { sku: "WR-TS", old_title: "Printed Tissue Paper 50 × 70 cm", reason: "Previously deleted legacy tissue" },
  { sku: "WR-TP", old_title: "Printed Kraft Paper Tape 48 mm × 50 m", reason: "Previously deleted legacy tape" },
  { sku: "CST-PULP", old_title: "Wet-Press Sugarcane Bagasse & Bamboo Molded Shell / Insert", reason: "Removed bespoke biomaterial project" },
  { sku: "CST-SEAWEED", old_title: "Seaweed Natural Greaseproof Food Box & Bagasse Tray", reason: "Removed bespoke biomaterial project" },
  { sku: "CST-MYCELIUM", old_title: "Mycelium Custom Shock-Proof Luxury Insert & Gift Box", reason: "Removed bespoke biomaterial project" }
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
    print_surcharge_sen: 50, benchmark_moq_qty: 500, benchmark_unit_sen: 140,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-250" },
      { type: "100% Plastic-Free", doc: "Zero PP lamination, mono-material corrugated", ref: "KK-PLF-01" },
      { type: "Water-Based Ink", doc: "Optional logo print using aqueous ink", ref: "KK-INK-AQ" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 160 },
      { min: 100, max: 249, unit_price_sen: 130 },
      { min: 250, max: null, unit_price_sen: 105 }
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
    print_surcharge_sen: 55, benchmark_moq_qty: 500, benchmark_unit_sen: 195,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-250" },
      { type: "100% Plastic-Free", doc: "Zero PP lamination, mono-material corrugated", ref: "KK-PLF-01" },
      { type: "Water-Based Ink", doc: "Optional logo print using aqueous ink", ref: "KK-INK-AQ" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 220 },
      { min: 100, max: 249, unit_price_sen: 180 },
      { min: 250, max: null, unit_price_sen: 145 }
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
    print_surcharge_sen: 65, benchmark_moq_qty: 500, benchmark_unit_sen: 250,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-250" },
      { type: "100% Plastic-Free", doc: "Zero PP lamination, mono-material corrugated", ref: "KK-PLF-01" },
      { type: "Water-Based Ink", doc: "Optional logo print using aqueous ink", ref: "KK-INK-AQ" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 290 },
      { min: 100, max: 249, unit_price_sen: 235 },
      { min: 250, max: null, unit_price_sen: 195 }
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
    print_surcharge_sen: 80, benchmark_moq_qty: 500, benchmark_unit_sen: 340,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-300" },
      { type: "Heavy B-Flute", doc: "Edge-crush tested corrugated specification", ref: "KK-ECT-B300" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 390 },
      { min: 100, max: 249, unit_price_sen: 320 },
      { min: 250, max: null, unit_price_sen: 265 }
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
    print_surcharge_sen: 95, benchmark_moq_qty: 500, benchmark_unit_sen: 430,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Mix Kraft", doc: "Mill FSC Chain-of-Custody specification", ref: "KK-FSC-300" },
      { type: "Heavy B-Flute", doc: "Edge-crush tested corrugated specification", ref: "KK-ECT-B300" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 490 },
      { min: 100, max: 249, unit_price_sen: 410 },
      { min: 250, max: null, unit_price_sen: 345 }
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
    print_surcharge_sen: 35, benchmark_moq_qty: 1000, benchmark_unit_sen: 60,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Water-Resistant Barrier", doc: "Plant-wax moisture barrier spec (rain-safe transit)", ref: "KK-WR-160" },
      { type: "100% Plastic-Free", doc: "Recycled kraft fibre, zero poly film", ref: "KK-PLF-BAG" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 85 },
      { min: 100, max: 249, unit_price_sen: 68 },
      { min: 250, max: null, unit_price_sen: 55 }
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
    print_surcharge_sen: 40, benchmark_moq_qty: 1000, benchmark_unit_sen: 80,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Water-Resistant Barrier", doc: "Aqueous water-repellent barrier spec (rain-safe)", ref: "KK-WR-180" },
      { type: "Recycled Kraft", doc: "180 gsm high-tear kraft paper mill sheet", ref: "KK-RCY-180" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 115 },
      { min: 100, max: 249, unit_price_sen: 92 },
      { min: 250, max: null, unit_price_sen: 75 }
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
    print_surcharge_sen: 50, benchmark_moq_qty: 1000, benchmark_unit_sen: 110,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Extra-Thick 200gsm", doc: "Double-ply tear-resistant kraft spec", ref: "KK-HD-200" },
      { type: "Water-Resistant Barrier", doc: "Moisture-shielded outer coating", ref: "KK-WR-200" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 155 },
      { min: 100, max: 249, unit_price_sen: 125 },
      { min: 250, max: null, unit_price_sen: 102 }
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
    print_surcharge_sen: 0, benchmark_moq_qty: 1000, benchmark_unit_sen: 120,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Certified Board", doc: "350 gsm FSC-certified virgin folding board", ref: "KK-FSC-350" },
      { type: "Water-Based Varnish", doc: "Aqueous protective coating (zero plastic film)", ref: "KK-AQ-VAR" }
    ],
    pricing_tiers: [
      { min: 100, max: 249, unit_price_sen: 185 },
      { min: 250, max: 499, unit_price_sen: 135 },
      { min: 500, max: null, unit_price_sen: 98 }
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
    print_surcharge_sen: 0, benchmark_moq_qty: 1000, benchmark_unit_sen: 150,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Certified Board", doc: "350 gsm FSC-certified virgin folding board", ref: "KK-FSC-350" },
      { type: "Water-Based Varnish", doc: "Aqueous protective coating (zero plastic film)", ref: "KK-AQ-VAR" }
    ],
    pricing_tiers: [
      { min: 100, max: 249, unit_price_sen: 225 },
      { min: 250, max: 499, unit_price_sen: 165 },
      { min: 500, max: null, unit_price_sen: 120 }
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
    print_surcharge_sen: 0, benchmark_moq_qty: 1000, benchmark_unit_sen: 195,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Food-Grade FSC", doc: "Virgin food-contact FSC board certificate", ref: "KK-FSC-FOOD" },
      { type: "Soy / Water Ink", doc: "Low-migration food packaging ink spec", ref: "KK-INK-FOOD" }
    ],
    pricing_tiers: [
      { min: 100, max: 249, unit_price_sen: 295 },
      { min: 250, max: 499, unit_price_sen: 225 },
      { min: 500, max: null, unit_price_sen: 170 }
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
    print_surcharge_sen: 0, benchmark_moq_qty: 36, benchmark_unit_sen: 650,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "100% Plastic-Free", doc: "Unbleached kraft paper tape without OPP film", ref: "KK-TP-48" },
      { type: "Recyclable with Box", doc: "Repulpable adhesive specification", ref: "KK-RCY-TP" }
    ],
    pricing_tiers: [
      { min: 5, max: 9, unit_price_sen: 690 },
      { min: 10, max: 24, unit_price_sen: 590 },
      { min: 25, max: null, unit_price_sen: 490 }
    ],
    dieline_url: "dielines/AC-TAPE.pdf"
  },
  {
    sku: "AC-FILL", tier: "addon", touchpoint: 4, family: "filler_paper", rollout_phase: "P0",
    shape: "honeycomb", surface: "kraft", added_on: "2026-12-01",
    title: "Kraft Cushioning Filler Paper 30 cm × 30 m", category: "accessory",
    industries: ["beauty", "electronics", "food", "supplements", "accessories"],
    fits_guide: "Expandable 3D honeycomb kraft filler paper — protects glass jars & gadgets without bubble wrap",
    inner_dimensions_mm: "300 mm × 30 m roll", outer_dimensions_mm: "300 mm × 30 m roll",
    material_spec: "80 gsm die-cut expandable kraft cushioning paper (stretches 1.6× up to 48 m)",
    flute: "—", gsm: 80, weight_grams: 720, moq: 1, supports_custom: false, printed_only: false,
    print_surcharge_sen: 0, benchmark_moq_qty: 20, benchmark_unit_sen: 1800,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Replaces Bubble Wrap", doc: "100% kraft 3D honeycomb protective wrap", ref: "KK-FILL-80" },
      { type: "Recyclable", doc: "Single-stream paper recycling compatible", ref: "KK-RCY-KR" }
    ],
    pricing_tiers: [
      { min: 1, max: 4, unit_price_sen: 2100 },
      { min: 5, max: 9, unit_price_sen: 1850 },
      { min: 10, max: null, unit_price_sen: 1590 }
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
    flute: "—", gsm: 90, weight_grams: 1, moq: 100, supports_custom: true, printed_only: false,
    print_surcharge_sen: 8, benchmark_moq_qty: 1000, benchmark_unit_sen: 12,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "Uncoated Kraft", doc: "Paper facestock without BOPP plastic film", ref: "KK-STKR-90" }
    ],
    pricing_tiers: [
      { min: 100, max: 249, unit_price_sen: 18 },
      { min: 250, max: 499, unit_price_sen: 14 },
      { min: 500, max: null, unit_price_sen: 10 }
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
    flute: "—", gsm: 300, weight_grams: 5, moq: 50, supports_custom: true, printed_only: false,
    print_surcharge_sen: 20, benchmark_moq_qty: 1000, benchmark_unit_sen: 30,
    supplier_doc_verified: true,
    eco_badges: [
      { type: "FSC Recycled", doc: "300 gsm recycled uncoated card mill sheet", ref: "KK-CARD-300" }
    ],
    pricing_tiers: [
      { min: 50, max: 99, unit_price_sen: 45 },
      { min: 100, max: 249, unit_price_sen: 35 },
      { min: 250, max: null, unit_price_sen: 26 }
    ],
    dieline_url: "dielines/AC-CARD.pdf"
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
    "AC-CARD": ["card-fsc-300", 8]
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

  window.CATALOG.forEach((p) => {
    const [material, ups] = PROD[p.sku] || ["misc", 1];
    p.production = { material, ups };
    p.print_area_mm = area(p);
    p.options = p.supports_custom ? (SKU_OPTIONS[p.sku] || {}) : {};
  });
})();

/* Kept empty cleanly for API schema compatibility */
window.TIER3B_PROJECTS = [];
window.TOUCHPOINTS = [
  { id: 1, name: "Corrugated Mailer Boxes", category: "mailer_box", summary: "5 standard natural kraft sizes (XS–XL) with optional logo print upgrade." },
  { id: 2, name: "Water-Resistant Mailer Bags", category: "mailer_bag", summary: "Light, tear-resistant 160–200 gsm paper bags with eco rain-safe coating." },
  { id: 3, name: "FSC Folding Cartons", category: "folding_carton", summary: "Made-to-order full-color CMYK FSC paperboard inner boxes for beauty, supplements & food." },
  { id: 4, name: "Packing Add-On Accessories", category: "accessory", summary: "Ready-sourced paper tape, honeycomb filler paper, eco stickers & thank-you cards." }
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
  { brand: "Core Flagship · Mailer Boxes", format: "5 standard sizes in natural brown kraft", material: "250–300 gsm E/B-Flute Corrugated", lesson: "Plain kraft ships fast at minimal inventory cost, with an optional logo print upgrade for non-apparel parcels." },
  { brand: "Apparel Sellers · Mailer Bags", format: "Water-resistant thickened paper mailers", material: "160–200 gsm kraft + plant-wax / AQ coat", lesson: "Replaces plastic poly mailers with lighter weight, lower postage, and rain protection during transit." },
  { brand: "Brand Upgrade · Folding Cartons", format: "Full-color FSC retail inner cartons", material: "350 gsm FSC board + water-based varnish", lesson: "Higher-margin upgrade for cosmetics, supplements & food brands needing camera-ready product pages." },
  { brand: "AOV Booster · 1-Click Add-Ons", format: "Ready-sourced packing essentials", material: "Paper tape, filler paper, stickers, cards", lesson: "Buyers checking out with Mailer Boxes add tape, honeycomb filler, stickers & thank-you cards in 1 click." },
  { brand: "Low-MOQ Capital Efficiency", format: "Start from 50 pcs (cartons 100 pcs)", material: "No RM 2,000+ die-plate lockup", lesson: "Frees working capital for inventory and ad spend while scaling to 250+ volume pricing." },
  { brand: "Mono-Material Recyclability", format: "100% plastic-free parcel ecosystem", material: "Paper tape + uncoated stickers + FSC board", lesson: "Every box, bag, filler roll and seal recycles together without peeling plastic OPP tape." }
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
  { id: "accessory", label: "Packing Add-Ons" }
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
    skus: ["MB-XS", "MB-S", "MB-M", "MB-L", "MB-XL"],
    bespoke: [],
    items: [
      { code: "MB-XS", label: "Mailer Box XS (150 × 110 × 50 mm)", href: "products.html#mb-xs" },
      { code: "MB-S", label: "Mailer Box S (200 × 150 × 60 mm)", href: "products.html#mb-s" },
      { code: "MB-M", label: "Mailer Box M (250 × 200 × 80 mm)", href: "products.html#mb-m" },
      { code: "MB-L", label: "Mailer Box L — B-Flute (300 × 220 × 100 mm)", href: "products.html#mb-l" },
      { code: "MB-XL", label: "Mailer Box XL — B-Flute (360 × 280 × 120 mm)", href: "products.html#mb-xl" }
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
    label: "Packing Add-Ons",
    skus: ["AC-TAPE", "AC-FILL", "AC-STKR", "AC-CARD"],
    bespoke: [],
    items: [
      { code: "AC-TAPE", label: "Kraft Paper Packing Tape (48 mm × 50 m)", href: "products.html#ac-tape" },
      { code: "AC-FILL", label: "Kraft Cushioning Filler Paper (30 cm × 30 m)", href: "products.html#ac-fill" },
      { code: "AC-STKR", label: "Eco Kraft Seal Stickers (50 mm)", href: "products.html#ac-stkr" },
      { code: "AC-CARD", label: "FSC Recycled Thank-You Cards (A6)", href: "products.html#ac-card" }
    ]
  }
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
