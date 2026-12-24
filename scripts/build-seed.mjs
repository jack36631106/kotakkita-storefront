// Regenerates sql/seed.sql and sql/apply_eco_architecture.sql from assets/data.js + assets/config.js,
// and applies them into sql/terrapack.db using Node's built-in node:sqlite DatabaseSync.
// Usage: node scripts/build-seed.mjs
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { DatabaseSync } from "node:sqlite";

const root = new URL("..", import.meta.url);
const ctx = { window: {}, encodeURIComponent };
vm.runInNewContext(readFileSync(new URL("assets/config.js", root), "utf8"), ctx);
vm.runInNewContext(readFileSync(new URL("assets/data.js", root), "utf8"), ctx);

const {
  CATALOG,
  TIER3B_PROJECTS,
  PLATFORM_ADDONS,
  TEMPLATES,
  STORE_CONFIG
} = ctx.window;

const DELETED_LEGACY_SKUS = [
  { sku: "SMP-KIT", old_title: "Eco Unboxing Sample Kit", reason: "Replaced by SP-ECO Starter Material & Size Sample Pack" },
  { sku: "ML-KRF-P", old_title: "Plain Rigid Kraft Mailer 250 × 350 mm", reason: "Replaced by Water-Resistant Kraft Mailer Bag lineup (PM-S, PM-M, PM-L)" },
  { sku: "ML-KRF-PR", old_title: "Low-MOQ Printed Rigid Kraft Mailer", reason: "Consolidated into PM-M with plain default + optional logo print upgrade" },
  { sku: "BX-S", old_title: "Mailer Box S", reason: "Replaced by standardized Mailer Box lineup (MB-XS to MB-XL)" },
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
  { sku: "BD-BEAUTY", old_title: "Beauty Starter Set", reason: "Replaced by BD-LAUNCH" },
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

const q = (v) => (v === null || v === undefined ? "NULL" : `'${String(v).replace(/'/g, "''")}'`);
const json = (v) => q(JSON.stringify(v));
const n = (v) => (Number.isFinite(v) ? String(Math.trunc(v)) : "NULL");
const b = (v) => (v ? "1" : "0");

// Sanity checks before writing SQL
const partnerMaterials = new Set(STORE_CONFIG.demoPartners.flatMap((p) => p.materials));
for (const p of CATALOG) {
  const t = p.pricing_tiers;
  if (!t.length || t[0].min !== p.moq) throw new Error(`${p.sku}: first tier must start at MOQ`);
  t.forEach((x, i) => {
    if (i < t.length - 1 && x.max + 1 !== t[i + 1].min) throw new Error(`${p.sku}: tier gap after ${x.max}`);
    if (i === t.length - 1 && x.max !== null) throw new Error(`${p.sku}: last tier max must be null`);
  });
  if (p.supplier_doc_verified === false && p.eco_badges.length) throw new Error(`${p.sku}: badges without verification`);
  if (!p.production || !p.production.material) throw new Error(`${p.sku}: no production material`);
  if (!partnerMaterials.has(p.production.material)) {
    throw new Error(`${p.sku}: material "${p.production.material}" is not stocked by any partner in config.js`);
  }
  const optText = JSON.stringify(p.options || {}).toLowerCase();
  if (optText.includes("lamination")) {
    throw new Error(`${p.sku}: plastic lamination option violates Iron Law 1`);
  }
}

const cols = [
  "sku", "title", "tier", "touchpoint", "family", "rollout_phase", "category", "shape", "surface",
  "industries_json", "fits_guide", "inner_dimensions_mm", "outer_dimensions_mm", "material_spec",
  "flute", "gsm", "weight_grams", "moq", "supports_custom", "printed_only", "plain_sku", "printed_sku",
  "print_surcharge_sen", "benchmark_moq_qty", "benchmark_unit_sen", "supplier_doc_verified",
  "eco_badges_json", "pricing_tiers_json", "dieline_url", "added_on", "is_active",
  "options_json", "production_json", "print_area_mm_json"
];

const productRows = CATALOG.map((p) => `  (${[
  q(p.sku), q(p.title), q(p.tier || "core"), n(p.touchpoint), q(p.family), q(p.rollout_phase || "P0"), q(p.category), q(p.shape), q(p.surface),
  json(p.industries), q(p.fits_guide), q(p.inner_dimensions_mm), q(p.outer_dimensions_mm), q(p.material_spec),
  q(p.flute), n(p.gsm), n(p.weight_grams), n(p.moq), b(p.supports_custom), b(p.printed_only), q(p.plain_sku || null), q(p.printed_sku || null),
  n(p.print_surcharge_sen), n(p.benchmark_moq_qty), n(p.benchmark_unit_sen), b(p.supplier_doc_verified),
  json(p.eco_badges), json(p.pricing_tiers), q(p.dieline_url), q(p.added_on), "1",
  json(p.options || {}), json(p.production), json(p.print_area_mm)
].join(", ")})`).join(",\n");

const productUpdate = cols.filter((c) => c !== "sku").map((c) => `${c} = excluded.${c}`).join(",\n  ");

const tier3bSql = TIER3B_PROJECTS.length
  ? `DELETE FROM tier3b_projects WHERE code NOT IN (${TIER3B_PROJECTS.map((t) => q(t.code)).join(", ")});
INSERT INTO tier3b_projects (code, title, touchpoints_json, material_spec, benchmark_case, malaysia_partners, price_guide, requires_mold, rollout_phase, is_active)
VALUES
${TIER3B_PROJECTS.map((t) => `  (${[
  q(t.code), q(t.title), json(t.touchpoints), q(t.material_spec), q(t.benchmark_case),
  q(t.malaysia_partners), q(t.price_guide), b(t.requires_mold), q(t.rollout_phase), "1"
].join(", ")})`).join(",\n")}
ON CONFLICT(code) DO UPDATE SET
  title = excluded.title,
  touchpoints_json = excluded.touchpoints_json,
  material_spec = excluded.material_spec,
  benchmark_case = excluded.benchmark_case,
  malaysia_partners = excluded.malaysia_partners,
  price_guide = excluded.price_guide,
  requires_mold = excluded.requires_mold,
  rollout_phase = excluded.rollout_phase,
  is_active = excluded.is_active,
  updated_at = datetime('now');`
  : `DELETE FROM tier3b_projects;`;

const addonRows = PLATFORM_ADDONS.map((a) => `  (${[
  q(a.code), q(a.title), q(a.charge_type), n(a.amount_sen), n(a.pct), q(a.benchmark_source), q(a.description), "1"
].join(", ")})`).join(",\n");

const tplRows = TEMPLATES.map((t) => `  (${q(t.id)}, ${q(t.title)}, ${q({ center: "box", stamp: "sticker", corner: "card" }[t.id] || "box")}, ${q(`templates/${t.id}.png`)}, ${json(t.editable_fields)}, 1)`).join(",\n");

const partnerRows = STORE_CONFIG.demoPartners.map((p) => `  (${q(p.id)}, ${q(p.name)}, ${q(p.region)}, ${json(p.materials)}, ${n(p.max_sheets)}, 1, ${q(p.contact || "")})`).join(",\n");

const logEntries = [
  ...DELETED_LEGACY_SKUS.map((d) => `  ('deleted_legacy', ${q(d.sku)}, 'previous', ${q(`Deleted "${d.old_title}" — ${d.reason}`)})`),
  ...CATALOG.map((p) => `  ('applied_sku', ${q(p.sku)}, ${q(p.tier || "core")}, ${q(`Applied [${p.category}] ${p.title} (MOQ ${p.moq})`)})`),
  ...TIER3B_PROJECTS.map((t) => `  ('applied_tier3b', ${q(t.code)}, 'tier3b_bespoke', ${q(`Applied Custom Biomaterial: ${t.title}`)})`),
  ...PLATFORM_ADDONS.map((a) => `  ('applied_addon', ${q(a.code)}, 'addon', ${q(`Applied Platform Add-on: ${a.title}`)})`),
  ...STORE_CONFIG.demoPartners.map((p) => `  ('applied_partner', ${q(p.id)}, 'supply_chain', ${q(`Applied Malaysian Partner: ${p.name}`)})`)
].join(",\n");

const seedSql = `-- =====================================================================
-- TerraPack SQLite Seed & Legacy Cleanup — GENERATED by scripts/build-seed.mjs
-- Do not edit by hand: edit assets/data.js or assets/config.js, then run:
--   node scripts/build-seed.mjs
-- =====================================================================
PRAGMA foreign_keys = ON;
BEGIN TRANSACTION;

DROP TABLE IF EXISTS staff_sessions;
DROP TABLE IF EXISTS staff;
DROP TABLE IF EXISTS rate_limits;
DROP TRIGGER IF EXISTS orders_immutable_totals;
DROP VIEW IF EXISTS ops_orders_needing_action;
DROP TABLE IF EXISTS production_jobs;
DROP TABLE IF EXISTS batches;

-- 1. Hard-delete all previous products and any SKU outside the active catalog
DELETE FROM products
WHERE sku IN (${DELETED_LEGACY_SKUS.map((d) => q(d.sku)).join(", ")})
   OR sku NOT IN (${CATALOG.map((p) => q(p.sku)).join(", ")});

-- 2. Upsert all active single-SKU products
INSERT INTO products (${cols.join(", ")})
VALUES
${productRows}
ON CONFLICT(sku) DO UPDATE SET
  ${productUpdate};

-- 3. Clear removed bespoke projects table
${tier3bSql}

-- 4. Sync 3 Zero-Die Platform Add-ons
DELETE FROM platform_addons WHERE code NOT IN (${PLATFORM_ADDONS.map((a) => q(a.code)).join(", ")});
INSERT INTO platform_addons (code, title, charge_type, amount_sen, pct, benchmark_source, description, is_active)
VALUES
${addonRows}
ON CONFLICT(code) DO UPDATE SET
  title = excluded.title,
  charge_type = excluded.charge_type,
  amount_sen = excluded.amount_sen,
  pct = excluded.pct,
  benchmark_source = excluded.benchmark_source,
  description = excluded.description,
  is_active = excluded.is_active;

-- 5. Sync Templates
INSERT INTO templates (code, title, category, preview_image_url, editable_fields_json, is_active)
VALUES
${tplRows}
ON CONFLICT(code) DO UPDATE SET
  title = excluded.title,
  category = excluded.category,
  preview_image_url = excluded.preview_image_url,
  editable_fields_json = excluded.editable_fields_json,
  is_active = excluded.is_active;

-- 6. Sync Malaysian Supply Chain Partners (remove unreferenced previous partners)
DELETE FROM print_partners
WHERE id NOT IN (${STORE_CONFIG.demoPartners.map((p) => q(p.id)).join(", ")});

INSERT INTO print_partners (id, name, region, materials_json, max_sheets, active, contact)
VALUES
${partnerRows}
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  region = excluded.region,
  materials_json = excluded.materials_json,
  max_sheets = excluded.max_sheets,
  active = excluded.active,
  contact = excluded.contact;

-- 7. Record full deletion + architecture application ledger in SQL
DELETE FROM product_architecture_log;
INSERT INTO product_architecture_log (action, code, tier, summary)
VALUES
${logEntries};

COMMIT;
`;

const sqlDir = new URL("../sql/", import.meta.url);
mkdirSync(sqlDir, { recursive: true });
writeFileSync(new URL("seed.sql", sqlDir), seedSql);

const schemaSql = readFileSync(new URL("schema.sql", sqlDir), "utf8");
const applySql = `-- =====================================================================
-- TerraPack — Complete Standalone SQL Migration & Seed Script (SQLite 3)
-- Runs full schema creation + deletes all 12 legacy SKUs + applies
-- 33 Eco Architecture SKUs, 3 Tier 3B Projects, 3 Add-ons & 5 Partners.
-- =====================================================================
${schemaSql}

${seedSql}
`;
writeFileSync(new URL("apply_eco_architecture.sql", sqlDir), applySql);

// Build fresh sql/terrapack.db
const dbPath = fileURLToPath(new URL("terrapack.db", sqlDir));
for (const ext of ["", "-wal", "-shm"]) {
  rmSync(dbPath + ext, { force: true });
}
const db = new DatabaseSync(dbPath);
db.exec(applySql);

const prodCount = db.prepare("SELECT COUNT(*) AS n FROM products WHERE is_active = 1").get().n;
const t3bCount = db.prepare("SELECT COUNT(*) AS n FROM tier3b_projects WHERE is_active = 1").get().n;
const addonCount = db.prepare("SELECT COUNT(*) AS n FROM platform_addons WHERE is_active = 1").get().n;
const partnerCount = db.prepare("SELECT COUNT(*) AS n FROM print_partners WHERE active = 1").get().n;
const tplCount = db.prepare("SELECT COUNT(*) AS n FROM templates WHERE is_active = 1").get().n;
const legacyRemaining = db.prepare(
  `SELECT COUNT(*) AS n FROM products WHERE sku IN (${DELETED_LEGACY_SKUS.map(() => "?").join(",")})`
).get(...DELETED_LEGACY_SKUS.map((d) => d.sku)).n;
const delLogCount = db.prepare("SELECT COUNT(*) AS n FROM product_architecture_log WHERE action = 'deleted_legacy'").get().n;
db.close();

if (legacyRemaining !== 0) {
  throw new Error(`Expected 0 legacy products remaining, found ${legacyRemaining}`);
}

console.log(
  `seed.sql & terrapack.db: ${prodCount} products, ${t3bCount} tier3b_projects, ${addonCount} platform_addons, ${partnerCount} print_partners, ${tplCount} templates (${delLogCount} legacy SKUs deleted & logged)`
);
