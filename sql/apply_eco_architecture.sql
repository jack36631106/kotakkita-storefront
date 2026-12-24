-- =====================================================================
-- TerraPack — Complete Standalone SQL Migration & Seed Script (SQLite 3)
-- Runs full schema creation + deletes all 12 legacy SKUs + applies
-- 33 Eco Architecture SKUs, 3 Tier 3B Projects, 3 Add-ons & 5 Partners.
-- =====================================================================
-- =====================================================================
-- TerraPack — SQLite SQL Schema (Replaces Supabase completely)
-- Engine: SQLite 3 (via Node.js node:sqlite DatabaseSync in server.mjs)
-- =====================================================================
PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------------
-- 1. Products (3-Tier Eco Packaging Architecture — Non-Bundle Single SKUs)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
  sku TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  tier TEXT NOT NULL DEFAULT 'core' CHECK (tier IN ('core','upgrade','addon')),
  touchpoint INT NOT NULL DEFAULT 1 CHECK (touchpoint BETWEEN 0 AND 5),
  family TEXT NOT NULL DEFAULT 'mailer_box',
  rollout_phase TEXT NOT NULL DEFAULT 'P0' CHECK (rollout_phase IN ('P0','P1','P2')),
  category TEXT NOT NULL CHECK (category IN ('mailer_box','mailer_bag','folding_carton','accessory','bundle')),
  shape TEXT NOT NULL DEFAULT 'mailer' CHECK (shape IN (
    'mailer','mailerbag','tuckbox','round','rect','tape','honeycomb','card',
    'samplekit','rigidbox','sleeve','tissue','tag','carrybag','dustbag','pouch'
  )),
  surface TEXT NOT NULL DEFAULT 'kraft' CHECK (surface IN ('kraft','white','cotton','seed')),
  industries_json TEXT NOT NULL DEFAULT '[]',
  fits_guide TEXT,
  inner_dimensions_mm TEXT,
  outer_dimensions_mm TEXT,
  material_spec TEXT,
  flute TEXT,
  gsm INT,
  weight_grams INT NOT NULL DEFAULT 50 CHECK (weight_grams > 0),
  moq INT NOT NULL DEFAULT 50 CHECK (moq > 0),
  supports_custom INT NOT NULL DEFAULT 1 CHECK (supports_custom IN (0,1)),
  printed_only INT NOT NULL DEFAULT 0 CHECK (printed_only IN (0,1)),
  plain_sku TEXT,
  printed_sku TEXT,
  print_surcharge_sen INT NOT NULL DEFAULT 0 CHECK (print_surcharge_sen >= 0),
  benchmark_moq_qty INT DEFAULT 500,
  benchmark_unit_sen INT,
  supplier_doc_verified INT NOT NULL DEFAULT 0 CHECK (supplier_doc_verified IN (0,1)),
  eco_badges_json TEXT NOT NULL DEFAULT '[]',
  pricing_tiers_json TEXT NOT NULL,
  dieline_url TEXT,
  added_on TEXT DEFAULT (date('now')),
  is_active INT NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),
  options_json TEXT NOT NULL DEFAULT '{}',
  production_json TEXT NOT NULL DEFAULT '{}',
  print_area_mm_json TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------------------------------------------------------------------
-- 2. Tier 3B Next-Gen Biomaterial Bespoke Projects (custom.html WhatsApp)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tier3b_projects (
  code TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  touchpoints_json TEXT NOT NULL DEFAULT '[]',
  material_spec TEXT NOT NULL,
  benchmark_case TEXT NOT NULL,
  malaysia_partners TEXT NOT NULL,
  price_guide TEXT NOT NULL,
  requires_mold INT NOT NULL DEFAULT 1 CHECK (requires_mold IN (0,1)),
  rollout_phase TEXT NOT NULL DEFAULT 'P2' CHECK (rollout_phase IN ('P0','P1','P2')),
  is_active INT NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------------------------------------------------------------------
-- 3. Zero-Die Platform Add-ons
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS platform_addons (
  code TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  charge_type TEXT NOT NULL CHECK (charge_type IN ('per_unit','per_order','percent')),
  amount_sen INT NOT NULL DEFAULT 0,
  pct INT NOT NULL DEFAULT 0,
  benchmark_source TEXT,
  description TEXT,
  is_active INT NOT NULL DEFAULT 1 CHECK (is_active IN (0,1))
);

-- ---------------------------------------------------------------------
-- 4. Product Architecture Audit Log (records deleted legacy SKUs & applied SKUs)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS product_architecture_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  action TEXT NOT NULL CHECK (action IN ('deleted_legacy','applied_sku','applied_tier3b','applied_addon','applied_partner')),
  code TEXT NOT NULL,
  tier TEXT,
  summary TEXT NOT NULL,
  recorded_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------------------------------------------------------------------
-- 5. Preset Branding Templates
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS templates (
  code TEXT PRIMARY KEY,
  title TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  preview_image_url TEXT NOT NULL,
  editable_fields_json TEXT NOT NULL DEFAULT '[]',
  is_active INT NOT NULL DEFAULT 1 CHECK (is_active IN (0,1))
);

-- ---------------------------------------------------------------------
-- 6. Malaysian Asset-Light Print Partners
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS print_partners (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  region TEXT NOT NULL DEFAULT 'west_my',
  materials_json TEXT NOT NULL DEFAULT '[]',
  max_sheets INT NOT NULL DEFAULT 300 CHECK (max_sheets > 0),
  active INT NOT NULL DEFAULT 1 CHECK (active IN (0,1)),
  contact TEXT
);

-- ---------------------------------------------------------------------
-- 7. Orders, Payments Ledger & Audit Trail
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_number TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  company_name TEXT,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  region TEXT NOT NULL CHECK (region IN ('west_my','east_my')),
  shipping_address_json TEXT NOT NULL,
  items_json TEXT NOT NULL,
  subtotal_sen INT NOT NULL CHECK (subtotal_sen >= 0),
  artwork_touchup INT NOT NULL DEFAULT 0 CHECK (artwork_touchup IN (0,1)),
  addons_sen INT NOT NULL DEFAULT 0 CHECK (addons_sen >= 0),
  shipping_fee_sen INT NOT NULL CHECK (shipping_fee_sen >= 0),
  total_sen INT NOT NULL CHECK (total_sen = subtotal_sen + addons_sen + shipping_fee_sen),
  payment_method TEXT NOT NULL DEFAULT 'online' CHECK (payment_method IN ('online','duitnow')),
  payment_status TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid','pending_verification','paid','failed','refunded')),
  proof_status TEXT NOT NULL DEFAULT 'pending' CHECK (proof_status IN ('not_required','pending','approved')),
  fulfillment_status TEXT NOT NULL DEFAULT 'unfulfilled' CHECK (fulfillment_status IN ('unfulfilled','in_production','shipped','completed','cancelled')),
  tracking_number TEXT,
  due_date TEXT,
  gateway_session_id TEXT,
  payment_ref TEXT,
  paid_at TEXT,
  receipt_path TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders (created_at DESC);
CREATE INDEX IF NOT EXISTS orders_payment_status_idx ON orders (payment_status);
CREATE INDEX IF NOT EXISTS orders_gateway_session_idx ON orders (gateway_session_id);

CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_number TEXT REFERENCES orders(order_number),
  provider TEXT NOT NULL CHECK (provider IN ('stripe','duitnow_manual','local_sim')),
  event_id TEXT NOT NULL UNIQUE,
  event_type TEXT NOT NULL,
  provider_ref TEXT,
  amount_sen INT,
  currency TEXT,
  status TEXT,
  flagged INT NOT NULL DEFAULT 0 CHECK (flagged IN (0,1)),
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS payments_order_idx ON payments (order_number);

CREATE TABLE IF NOT EXISTS order_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_number TEXT NOT NULL,
  field TEXT NOT NULL,
  old_value TEXT,
  new_value TEXT,
  actor TEXT NOT NULL DEFAULT 'system',
  at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS order_events_order_idx ON order_events (order_number, at DESC);

-- ---------------------------------------------------------------------
-- 8. Custom Inquiries, Pilot Feedback & Verified Product Reviews
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS custom_inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  inquiry_number TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  item_type TEXT NOT NULL,
  dimensions_mm TEXT,
  estimated_qty INT,
  branding_notes TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS pilot_feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  seller_channel TEXT,
  ease_rating INT CHECK (ease_rating BETWEEN 1 AND 5),
  comment TEXT,
  context_ref TEXT,
  consent_public INT NOT NULL DEFAULT 0 CHECK (consent_public IN (0,1)),
  display_name TEXT,
  is_public INT NOT NULL DEFAULT 0 CHECK (is_public IN (0,1)),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS product_reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sku TEXT NOT NULL REFERENCES products(sku) ON UPDATE CASCADE ON DELETE CASCADE,
  order_number TEXT NOT NULL REFERENCES orders(order_number),
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  display_name TEXT,
  is_public INT NOT NULL DEFAULT 1 CHECK (is_public IN (0,1)),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (order_number, sku)
);
CREATE INDEX IF NOT EXISTS product_reviews_public_idx ON product_reviews (sku) WHERE is_public = 1;

-- ---------------------------------------------------------------------
-- 9. Artwork Preflight Checks
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS artwork_checks (
  path TEXT PRIMARY KEY,
  kind TEXT,
  width INT,
  height INT,
  alpha INT,
  vector INT,
  bytes INT,
  problems_json TEXT NOT NULL DEFAULT '[]',
  checked_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------------------------------------------------------------------
-- 10. SQL Triggers (Audit Trail & Timestamps)
-- ---------------------------------------------------------------------
DROP TRIGGER IF EXISTS products_touch_updated_at;
CREATE TRIGGER products_touch_updated_at AFTER UPDATE ON products
BEGIN
  UPDATE products SET updated_at = datetime('now') WHERE sku = NEW.sku;
END;

DROP TRIGGER IF EXISTS orders_audit_status;
CREATE TRIGGER orders_audit_status AFTER UPDATE ON orders
BEGIN
  UPDATE orders SET updated_at = datetime('now') WHERE id = NEW.id AND NEW.updated_at = OLD.updated_at;
  INSERT INTO order_events (order_number, field, old_value, new_value, actor)
  SELECT NEW.order_number, 'payment_status', OLD.payment_status, NEW.payment_status, 'sql'
  WHERE NEW.payment_status IS NOT OLD.payment_status;

  INSERT INTO order_events (order_number, field, old_value, new_value, actor)
  SELECT NEW.order_number, 'proof_status', OLD.proof_status, NEW.proof_status, 'sql'
  WHERE NEW.proof_status IS NOT OLD.proof_status;

  INSERT INTO order_events (order_number, field, old_value, new_value, actor)
  SELECT NEW.order_number, 'fulfillment_status', OLD.fulfillment_status, NEW.fulfillment_status, 'sql'
  WHERE NEW.fulfillment_status IS NOT OLD.fulfillment_status;
END;

-- ---------------------------------------------------------------------
-- 11. SQL Views
-- ---------------------------------------------------------------------
DROP VIEW IF EXISTS public_reviews;
CREATE VIEW public_reviews AS
  SELECT sku, rating, comment, coalesce(nullif(display_name, ''), 'Verified buyer') AS display_name, created_at
  FROM product_reviews WHERE is_public = 1;

DROP VIEW IF EXISTS public_testimonials;
CREATE VIEW public_testimonials AS
  SELECT seller_channel, ease_rating, comment, coalesce(nullif(display_name, ''), 'Pilot seller') AS display_name, created_at
  FROM pilot_feedback WHERE is_public = 1 AND consent_public = 1 AND comment IS NOT NULL;

DROP VIEW IF EXISTS v_product_tier_matrix;
DROP VIEW IF EXISTS v_product_catalog_summary;
CREATE VIEW v_product_catalog_summary AS
  SELECT category, family, sku, title, moq, gsm, supports_custom, printed_only, supplier_doc_verified
  FROM products
  WHERE is_active = 1
  ORDER BY CASE category
    WHEN 'mailer_box' THEN 1
    WHEN 'mailer_bag' THEN 2
    WHEN 'folding_carton' THEN 3
    WHEN 'accessory' THEN 4
    ELSE 5 END, rowid;


-- =====================================================================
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
WHERE sku IN ('SMP-KIT', 'ML-KRF-P', 'ML-KRF-PR', 'BX-S', 'BX-M', 'BX-F', 'BX-L', 'BX-DUAL', 'BX-RIGID-E', 'ST-50', 'ST-RC', 'SL-BOX-1C', 'SL-BOX-FC', 'SL-DEB', 'SL-SEED', 'TP-KRF-P', 'TP-KRF-PR', 'TS-ECO-P', 'TS-ECO-1C', 'TS-ECO-FC', 'FL-HCB', 'CD-SQ', 'CD-A6', 'TG-APP', 'CD-COT', 'CD-SEED', 'TG-LUX', 'BG-KRF-P', 'BG-KRF-PR', 'BG-KRF-LX', 'BG-COT', 'PC-CMP-P', 'PC-CMP-FC', 'BD-BEAUTY', 'BD-FOOD', 'BD-JEWEL', 'BX-XS', 'BX-T', 'ST-SQ', 'CD-HT', 'BG-MP', 'BG-CB', 'WR-TS', 'WR-TP', 'CST-PULP', 'CST-SEAWEED', 'CST-MYCELIUM')
   OR sku NOT IN ('MB-XS', 'MB-S', 'MB-M', 'MB-L', 'MB-XL', 'PM-S', 'PM-M', 'PM-L', 'FC-COS', 'FC-SUP', 'FC-FOD', 'AC-TAPE', 'AC-FILL', 'AC-STKR', 'AC-CARD', 'MB-S-W', 'MB-M-W', 'AC-LBL', 'SP-ECO', 'BD-LAUNCH', 'BD-APPAREL');

-- 2. Upsert all active single-SKU products
INSERT INTO products (sku, title, tier, touchpoint, family, rollout_phase, category, shape, surface, industries_json, fits_guide, inner_dimensions_mm, outer_dimensions_mm, material_spec, flute, gsm, weight_grams, moq, supports_custom, printed_only, plain_sku, printed_sku, print_surcharge_sen, benchmark_moq_qty, benchmark_unit_sen, supplier_doc_verified, eco_badges_json, pricing_tiers_json, dieline_url, added_on, is_active, options_json, production_json, print_area_mm_json)
VALUES
  ('MB-XS', 'Corrugated Mailer Box XS', 'core', 1, 'mailer_box', 'P0', 'mailer_box', 'mailer', 'kraft', '["beauty","accessories","electronics"]', 'Fits phone cases, lipsticks, earphones, cables & small jewellery or fashion accessories', '150x110x50', '156x114x53', '250 gsm natural brown kraft E-Flute corrugated — plain stock default, optional logo print upgrade', 'E-Flute', 250, 65, 50, 1, 0, NULL, NULL, 55, 500, 185, 1, '[{"type":"FSC Mix Kraft","doc":"Mill FSC Chain-of-Custody specification","ref":"KK-FSC-250","url":"docs/FSC-Spec-Summary.pdf"},{"type":"100% Plastic-Free","doc":"Zero PP lamination, mono-material corrugated","ref":"KK-PLF-01","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Water-Based Ink","doc":"Optional logo print using aqueous ink","ref":"KK-INK-AQ","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":135},{"min":100,"max":249,"unit_price_sen":115},{"min":250,"max":499,"unit_price_sen":95},{"min":500,"max":null,"unit_price_sen":82}]', 'dielines/MB-XS.pdf', '2026-12-01', 1, '{"sides":[{"id":"outside","label":"Outside lid logo print","sen":0},{"id":"both","label":"Outside + inside lid print (+story & QR)","sen":50}],"finish":[{"id":"none","label":"Natural uncoated kraft (plastic-free)","sen":0},{"id":"varnish","label":"Water-based protective varnish","sen":15}]}', '{"material":"eflute-kraft-250","ups":4}', '[140,98]'),
  ('MB-S', 'Corrugated Mailer Box S', 'core', 1, 'mailer_box', 'P0', 'mailer_box', 'mailer', 'kraft', '["beauty","accessories","food","electronics","supplements"]', 'Fits 1–2 skincare bottles, perfume, supplement jars, phone cases or snack packs', '200x150x60', '206x154x63', '250 gsm natural brown kraft E-Flute corrugated — plain stock default, optional logo print upgrade', 'E-Flute', 250, 95, 50, 1, 0, NULL, NULL, 60, 500, 240, 1, '[{"type":"FSC Mix Kraft","doc":"Mill FSC Chain-of-Custody specification","ref":"KK-FSC-250","url":"docs/FSC-Spec-Summary.pdf"},{"type":"100% Plastic-Free","doc":"Zero PP lamination, mono-material corrugated","ref":"KK-PLF-01","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Water-Based Ink","doc":"Optional logo print using aqueous ink","ref":"KK-INK-AQ","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":175},{"min":100,"max":249,"unit_price_sen":150},{"min":250,"max":499,"unit_price_sen":125},{"min":500,"max":null,"unit_price_sen":110}]', 'dielines/MB-S.pdf', '2026-12-01', 1, '{"sides":[{"id":"outside","label":"Outside lid logo print","sen":0},{"id":"both","label":"Outside + inside lid print (+story & QR)","sen":50}],"finish":[{"id":"none","label":"Natural uncoated kraft (plastic-free)","sen":0},{"id":"varnish","label":"Water-based protective varnish","sen":15}]}', '{"material":"eflute-kraft-250","ups":2}', '[190,138]'),
  ('MB-M', 'Corrugated Mailer Box M', 'core', 1, 'mailer_box', 'P0', 'mailer_box', 'mailer', 'kraft', '["beauty","electronics","food","accessories","supplements"]', 'Our #1 bestseller — fits beauty gift sets, small gadgets, boxed snacks & multi-item parcels', '250x200x80', '256x204x83', '250 gsm natural brown kraft E-Flute corrugated — plain stock default, optional logo print upgrade', 'E-Flute', 250, 140, 50, 1, 0, NULL, NULL, 70, 500, 320, 1, '[{"type":"FSC Mix Kraft","doc":"Mill FSC Chain-of-Custody specification","ref":"KK-FSC-250","url":"docs/FSC-Spec-Summary.pdf"},{"type":"100% Plastic-Free","doc":"Zero PP lamination, mono-material corrugated","ref":"KK-PLF-01","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Water-Based Ink","doc":"Optional logo print using aqueous ink","ref":"KK-INK-AQ","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":225},{"min":100,"max":249,"unit_price_sen":195},{"min":250,"max":499,"unit_price_sen":165},{"min":500,"max":null,"unit_price_sen":145}]', 'dielines/MB-M.pdf', '2026-12-01', 1, '{"sides":[{"id":"outside","label":"Outside lid logo print","sen":0},{"id":"both","label":"Outside + inside lid print (+story & QR)","sen":50}],"finish":[{"id":"none","label":"Natural uncoated kraft (plastic-free)","sen":0},{"id":"varnish","label":"Water-based protective varnish","sen":15}]}', '{"material":"eflute-kraft-250","ups":2}', '[240,188]'),
  ('MB-L', 'Corrugated Mailer Box L', 'core', 1, 'mailer_box', 'P0', 'mailer_box', 'mailer', 'kraft', '["electronics","food","beauty","accessories"]', 'Fits small appliances (hair dryers, mini blenders), headphones & snack gift bundles', '300x220x100', '307x225x104', '300 gsm heavy B-Flute natural brown kraft — extra crush resistance, optional logo print upgrade', 'B-Flute', 300, 210, 50, 1, 0, NULL, NULL, 85, 500, 420, 1, '[{"type":"FSC Mix Kraft","doc":"Mill FSC Chain-of-Custody specification","ref":"KK-FSC-300","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Heavy B-Flute","doc":"Edge-crush tested corrugated specification","ref":"KK-ECT-B300","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":315},{"min":100,"max":249,"unit_price_sen":275},{"min":250,"max":499,"unit_price_sen":235},{"min":500,"max":null,"unit_price_sen":205}]', 'dielines/MB-L.pdf', '2026-12-01', 1, '{"sides":[{"id":"outside","label":"Outside lid logo print","sen":0},{"id":"both","label":"Outside + inside lid print (+story & QR)","sen":50}],"finish":[{"id":"none","label":"Natural uncoated kraft (plastic-free)","sen":0},{"id":"varnish","label":"Water-based protective varnish","sen":15}]}', '{"material":"bflute-kraft-300","ups":1}', '[291,209]'),
  ('MB-XL', 'Corrugated Mailer Box XL', 'core', 1, 'mailer_box', 'P0', 'mailer_box', 'mailer', 'kraft', '["electronics","food","accessories"]', 'Fits larger small appliances, festive snack hampers & bulk multi-unit shipments', '360x280x120', '367x285x124', '300 gsm heavy B-Flute natural brown kraft — plain stock default, optional logo print upgrade', 'B-Flute', 300, 290, 50, 1, 0, NULL, NULL, 100, 500, 520, 1, '[{"type":"FSC Mix Kraft","doc":"Mill FSC Chain-of-Custody specification","ref":"KK-FSC-300","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Heavy B-Flute","doc":"Edge-crush tested corrugated specification","ref":"KK-ECT-B300","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":410},{"min":100,"max":249,"unit_price_sen":360},{"min":250,"max":499,"unit_price_sen":310},{"min":500,"max":null,"unit_price_sen":275}]', 'dielines/MB-XL.pdf', '2026-12-01', 1, '{"sides":[{"id":"outside","label":"Outside lid logo print","sen":0},{"id":"both","label":"Outside + inside lid print (+story & QR)","sen":50}],"finish":[{"id":"none","label":"Natural uncoated kraft (plastic-free)","sen":0},{"id":"varnish","label":"Water-based protective varnish","sen":15}]}', '{"material":"bflute-kraft-300","ups":1}', '[351,269]'),
  ('PM-S', 'Water-Resistant Kraft Mailer Bag S', 'core', 2, 'mailer_bag', 'P0', 'mailer_bag', 'mailerbag', 'kraft', '["apparel","accessories"]', 'Fits tudung, scarves, socks & light tops — lighter than rigid boxes with lower postage', '220x320 mm', '220x320 mm (+50 mm seal flap)', '160 gsm recycled kraft + eco plant-wax water-resistant coating, peel-and-seal + tear strip', '—', 160, 28, 50, 1, 0, NULL, NULL, 35, 1000, 75, 1, '[{"type":"Water-Resistant Barrier","doc":"Plant-wax moisture barrier spec (rain-safe transit)","ref":"KK-WR-160","url":"docs/Water-Resistant-Barrier-Spec.pdf"},{"type":"100% Plastic-Free","doc":"Recycled kraft fibre, zero poly film","ref":"KK-PLF-BAG","url":"docs/Water-Resistant-Barrier-Spec.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":75},{"min":100,"max":249,"unit_price_sen":62},{"min":250,"max":499,"unit_price_sen":52},{"min":500,"max":null,"unit_price_sen":45}]', 'dielines/PM-S.pdf', '2026-12-01', 1, '{"sides":[{"id":"one","label":"Front side logo print","sen":0},{"id":"both","label":"Both sides print","sen":35}]}', '{"material":"kraft-waterproof-160","ups":4}', '[180,230]'),
  ('PM-M', 'Water-Resistant Kraft Mailer Bag M', 'core', 2, 'mailer_bag', 'P0', 'mailer_bag', 'mailerbag', 'kraft', '["apparel"]', 'Apparel seller staple — fits 1–2 T-shirts, blouses, dresses or shawl sets; rain-safe', '280x380 mm', '280x380 mm (+60 mm seal flap)', '180 gsm thickened kraft/recycled paper + aqueous water-resistant coating (tear-resistant)', '—', 180, 42, 50, 1, 0, NULL, NULL, 40, 1000, 95, 1, '[{"type":"Water-Resistant Barrier","doc":"Aqueous water-repellent barrier spec (rain-safe)","ref":"KK-WR-180","url":"docs/Water-Resistant-Barrier-Spec.pdf"},{"type":"Recycled Kraft","doc":"180 gsm high-tear kraft paper mill sheet","ref":"KK-RCY-180","url":"docs/Water-Resistant-Barrier-Spec.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":98},{"min":100,"max":249,"unit_price_sen":82},{"min":250,"max":499,"unit_price_sen":68},{"min":500,"max":null,"unit_price_sen":59}]', 'dielines/PM-M.pdf', '2026-12-01', 1, '{"sides":[{"id":"one","label":"Front side logo print","sen":0},{"id":"both","label":"Both sides print","sen":35}]}', '{"material":"kraft-waterproof-180","ups":2}', '[240,290]'),
  ('PM-L', 'Extra-Thick Gusseted Paper Mailer Bag L', 'core', 2, 'mailer_bag', 'P0', 'mailer_bag', 'mailerbag', 'kraft', '["apparel"]', 'Fits hoodies, trousers, baju kurung sets & fabric bundles — extra-thick rainy-day protection', '350x450x80 mm', '350x450x80 mm', '200 gsm double-ply heavy recycled kraft + water-resistant coating + 80 mm expandable gusset', '—', 200, 64, 50, 1, 0, NULL, NULL, 50, 1000, 130, 1, '[{"type":"Extra-Thick 200gsm","doc":"Double-ply tear-resistant kraft spec","ref":"KK-HD-200","url":"docs/Water-Resistant-Barrier-Spec.pdf"},{"type":"Water-Resistant Barrier","doc":"Moisture-shielded outer coating","ref":"KK-WR-200","url":"docs/Water-Resistant-Barrier-Spec.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":135},{"min":100,"max":249,"unit_price_sen":115},{"min":250,"max":499,"unit_price_sen":95},{"min":500,"max":null,"unit_price_sen":82}]', 'dielines/PM-L.pdf', '2026-12-01', 1, '{"sides":[{"id":"one","label":"Front side logo print","sen":0},{"id":"both","label":"Both sides print","sen":35}]}', '{"material":"kraft-waterproof-200","ups":2}', '[310,360]'),
  ('FC-COS', 'FSC Folding Carton — Cosmetic & Serum Box', 'upgrade', 3, 'folding_carton', 'P1', 'folding_carton', 'tuckbox', 'white', '["beauty"]', 'Brand-grade inner retail box for 30–50 ml serums & skincare — crisp for product photography', '45x45x115', '47x47x117', '350 gsm smooth FSC paperboard + full-color CMYK print + water-based matte/satin varnish', '—', 350, 18, 100, 1, 1, NULL, NULL, 0, 1000, 190, 1, '[{"type":"FSC Certified Board","doc":"350 gsm FSC-certified virgin folding board","ref":"KK-FSC-350","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Water-Based Varnish","doc":"Aqueous protective coating (zero plastic film)","ref":"KK-AQ-VAR","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":100,"max":249,"unit_price_sen":260},{"min":250,"max":499,"unit_price_sen":190},{"min":500,"max":999,"unit_price_sen":135},{"min":1000,"max":null,"unit_price_sen":105}]', 'dielines/FC-COS.pdf', '2026-12-01', 1, '{"finish":[{"id":"matte_aq","label":"Water-based matte aqueous varnish (included)","sen":0},{"id":"satin_aq","label":"Water-based satin gloss varnish (included)","sen":0},{"id":"uncoated","label":"Uncoated natural FSC paperboard","sen":0}],"sides":[{"id":"outside","label":"Full-color CMYK exterior (included)","sen":0},{"id":"both","label":"Exterior + inside carton print","sen":45}]}', '{"material":"fsc-carton-350","ups":8}', '[39,93]'),
  ('FC-SUP', 'FSC Folding Carton — Supplement & Jar Box', 'upgrade', 3, 'folding_carton', 'P1', 'folding_carton', 'tuckbox', 'white', '["supplements","beauty"]', 'Custom printed retail inner box for health supplements, vitamin jars & skincare creams', '70x70x120', '72x72x122', '350 gsm smooth FSC paperboard + full-color CMYK print + water-based protective varnish', '—', 350, 26, 100, 1, 1, NULL, NULL, 0, 1000, 230, 1, '[{"type":"FSC Certified Board","doc":"350 gsm FSC-certified virgin folding board","ref":"KK-FSC-350","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Water-Based Varnish","doc":"Aqueous protective coating (zero plastic film)","ref":"KK-AQ-VAR","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":100,"max":249,"unit_price_sen":310},{"min":250,"max":499,"unit_price_sen":225},{"min":500,"max":999,"unit_price_sen":165},{"min":1000,"max":null,"unit_price_sen":128}]', 'dielines/FC-SUP.pdf', '2026-12-01', 1, '{"finish":[{"id":"matte_aq","label":"Water-based matte aqueous varnish (included)","sen":0},{"id":"satin_aq","label":"Water-based satin gloss varnish (included)","sen":0},{"id":"uncoated","label":"Uncoated natural FSC paperboard","sen":0}],"sides":[{"id":"outside","label":"Full-color CMYK exterior (included)","sen":0},{"id":"both","label":"Exterior + inside carton print","sen":45}]}', '{"material":"fsc-carton-350","ups":6}', '[64,98]'),
  ('FC-FOD', 'FSC Folding Carton — Specialty Food & Tea Box', 'upgrade', 3, 'folding_carton', 'P1', 'folding_carton', 'tuckbox', 'white', '["food","supplements"]', 'Camera-ready retail carton for drip coffee pouches, tea sachets, cookies & gift foods', '120x80x160', '122x82x162', '350 gsm food-safe FSC paperboard + full-color CMYK print + water-based satin coating', '—', 350, 45, 100, 1, 1, NULL, NULL, 0, 1000, 295, 1, '[{"type":"Food-Grade FSC","doc":"Virgin food-contact FSC board certificate","ref":"KK-FSC-FOOD","url":"docs/Food-Grade-Paperboard-Spec.pdf"},{"type":"Soy / Water Ink","doc":"Low-migration food packaging ink spec","ref":"KK-INK-FOOD","url":"docs/Food-Grade-Paperboard-Spec.pdf"}]', '[{"min":100,"max":249,"unit_price_sen":380},{"min":250,"max":499,"unit_price_sen":280},{"min":500,"max":999,"unit_price_sen":210},{"min":1000,"max":null,"unit_price_sen":165}]', 'dielines/FC-FOD.pdf', '2026-12-01', 1, '{"finish":[{"id":"matte_aq","label":"Water-based matte aqueous varnish (included)","sen":0},{"id":"satin_aq","label":"Water-based satin gloss varnish (included)","sen":0},{"id":"uncoated","label":"Uncoated natural FSC paperboard","sen":0}],"sides":[{"id":"outside","label":"Full-color CMYK exterior (included)","sen":0},{"id":"both","label":"Exterior + inside carton print","sen":45}]}', '{"material":"fsc-foodboard-350","ups":4}', '[114,138]'),
  ('AC-TAPE', 'Kraft Paper Packing Tape 48 mm × 50 m', 'addon', 4, 'tape', 'P0', 'accessory', 'tape', 'kraft', '["beauty","apparel","electronics","food","accessories","supplements"]', 'Ready-stock self-adhesive paper tape — seals Mailer Boxes cleanly & recycles together', '48 mm × 50 m', '48 mm × 50 m', '80 gsm natural kraft paper + natural rubber/starch adhesive (zero plastic OPP)', '—', 80, 240, 5, 0, 0, NULL, NULL, 0, 36, 850, 1, '[{"type":"100% Plastic-Free","doc":"Unbleached kraft paper tape without OPP film","ref":"KK-TP-48","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Recyclable with Box","doc":"Repulpable adhesive specification","ref":"KK-RCY-TP","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":5,"max":9,"unit_price_sen":650},{"min":10,"max":24,"unit_price_sen":550},{"min":25,"max":null,"unit_price_sen":460}]', 'dielines/AC-TAPE.pdf', '2026-12-01', 1, '{}', '{"material":"tape-kraft-48","ups":1}', '[184,36]'),
  ('AC-FILL', 'Kraft Cushioning Filler Paper 38 cm × 50 m', 'addon', 4, 'filler_paper', 'P0', 'accessory', 'honeycomb', 'kraft', '["beauty","electronics","food","supplements","accessories"]', 'Expandable 3D honeycomb kraft filler paper — protects glass jars & gadgets without bubble wrap', '380 mm × 50 m roll', '380 mm × 50 m roll', '80 gsm die-cut expandable kraft cushioning paper (stretches 1.6× up to 80 m)', '—', 80, 1350, 1, 0, 0, NULL, NULL, 0, 20, 2200, 1, '[{"type":"Replaces Bubble Wrap","doc":"100% kraft 3D honeycomb protective wrap","ref":"KK-FILL-80","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Recyclable","doc":"Single-stream paper recycling compatible","ref":"KK-RCY-KR","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":1,"max":4,"unit_price_sen":1690},{"min":5,"max":9,"unit_price_sen":1490},{"min":10,"max":null,"unit_price_sen":1290}]', 'dielines/AC-FILL.pdf', '2026-12-01', 1, '{}', '{"material":"honeycomb-kraft-80","ups":1}', '[100,100]'),
  ('AC-STKR', 'Eco Kraft Seal Stickers 50 mm', 'addon', 4, 'eco_sticker', 'P0', 'accessory', 'round', 'kraft', '["beauty","apparel","food","accessories","electronics","supplements"]', 'Ready-made eco seal stickers for mailer boxes & wrap — grab plain/stock or add your logo', '50x50 mm', '50x50 mm', '90 gsm uncoated kraft paper sticker + water-based acrylic adhesive (zero vinyl)', '—', 90, 1, 250, 1, 0, NULL, NULL, 8, 1000, 16, 1, '[{"type":"Uncoated Kraft","doc":"Paper facestock without BOPP plastic film","ref":"KK-STKR-90","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":250,"max":499,"unit_price_sen":14},{"min":500,"max":999,"unit_price_sen":11},{"min":1000,"max":null,"unit_price_sen":8}]', 'dielines/AC-STKR.pdf', '2026-12-01', 1, '{"finish":[{"id":"none","label":"Uncoated kraft paper (plastic-free)","sen":0}]}', '{"material":"label-kraft-90","ups":24}', '[44,44]'),
  ('AC-CARD', 'FSC Recycled Thank-You Cards A6', 'addon', 4, 'thankyou_card', 'P0', 'accessory', 'card', 'white', '["beauty","apparel","food","accessories","electronics","supplements"]', 'Ready-made thank-you inserts for Mailer Boxes & Bags — add in 1 click or print custom notes', '148x105 mm', '148x105 mm', '300 gsm uncoated FSC recycled card — writable & 100% plastic-free', '—', 300, 5, 100, 1, 0, NULL, NULL, 20, 1000, 38, 1, '[{"type":"FSC Recycled","doc":"300 gsm recycled uncoated card mill sheet","ref":"KK-CARD-300","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":100,"max":249,"unit_price_sen":38},{"min":250,"max":499,"unit_price_sen":28},{"min":500,"max":null,"unit_price_sen":22}]', 'dielines/AC-CARD.pdf', '2026-12-01', 1, '{"sides":[{"id":"single","label":"Single-sided print","sen":0},{"id":"double","label":"Double-sided print","sen":12}]}', '{"material":"card-fsc-300","ups":8}', '[142,99]'),
  ('MB-S-W', 'Mailer Box S — White Kraft', 'core', 1, 'mailer_box', 'P0', 'mailer_box', 'mailer', 'white', '["beauty","accessories","supplements"]', 'Crisp white exterior with natural kraft interior — ideal for skincare, jewellery & gift sets', '200x150x60', '206x154x63', '250 gsm white-top E-Flute corrugated — uncoated matte finish, optional custom logo print', 'E-Flute', 250, 95, 50, 1, 0, NULL, NULL, 60, 500, 260, 1, '[{"type":"FSC Mix Kraft","doc":"Mill FSC Chain-of-Custody specification","ref":"KK-FSC-250","url":"docs/FSC-Spec-Summary.pdf"},{"type":"100% Plastic-Free","doc":"Zero PP lamination, mono-material corrugated","ref":"KK-PLF-01","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":195},{"min":100,"max":249,"unit_price_sen":168},{"min":250,"max":499,"unit_price_sen":142},{"min":500,"max":null,"unit_price_sen":125}]', 'dielines/MB-S.pdf', '2026-12-10', 1, '{"sides":[{"id":"outside","label":"Outside lid logo print","sen":0},{"id":"both","label":"Outside + inside lid print (+story & QR)","sen":50}],"finish":[{"id":"none","label":"Natural uncoated kraft (plastic-free)","sen":0},{"id":"varnish","label":"Water-based protective varnish","sen":15}]}', '{"material":"eflute-kraft-250","ups":2}', '[190,138]'),
  ('MB-M-W', 'Mailer Box M — White Kraft', 'core', 1, 'mailer_box', 'P0', 'mailer_box', 'mailer', 'white', '["beauty","food","electronics","supplements"]', 'Clean white retail exterior — standout unboxing for gift bundles & curated beauty sets', '250x200x80', '256x204x83', '250 gsm white-top E-Flute corrugated — uncoated matte finish, optional custom logo print', 'E-Flute', 250, 140, 50, 1, 0, NULL, NULL, 70, 500, 350, 1, '[{"type":"FSC Mix Kraft","doc":"Mill FSC Chain-of-Custody specification","ref":"KK-FSC-250","url":"docs/FSC-Spec-Summary.pdf"},{"type":"Water-Based Ink","doc":"Optional logo print using aqueous ink","ref":"KK-INK-AQ","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":50,"max":99,"unit_price_sen":250},{"min":100,"max":249,"unit_price_sen":215},{"min":250,"max":499,"unit_price_sen":185},{"min":500,"max":null,"unit_price_sen":162}]', 'dielines/MB-M.pdf', '2026-12-10', 1, '{"sides":[{"id":"outside","label":"Outside lid logo print","sen":0},{"id":"both","label":"Outside + inside lid print (+story & QR)","sen":50}],"finish":[{"id":"none","label":"Natural uncoated kraft (plastic-free)","sen":0},{"id":"varnish","label":"Water-based protective varnish","sen":15}]}', '{"material":"eflute-kraft-250","ups":2}', '[240,188]'),
  ('AC-LBL', 'Thermal Waybill Labels A6 (500 pcs/roll)', 'addon', 4, 'eco_sticker', 'P0', 'accessory', 'rect', 'white', '["beauty","apparel","electronics","food","accessories","supplements"]', 'BPA-free direct thermal 100×150 mm shipping labels for Shopee, TikTok Shop & Lazada printers', '100x150 mm', '100x150 mm (500 pcs/roll)', 'BPA-free matte paper thermal stock, strong permanent adhesive, zero plastic carrier film', '—', 75, 580, 1, 0, 0, NULL, NULL, 0, 20, 1400, 1, '[{"type":"BPA-Free Paper","doc":"Uncoated paper thermal label specification","ref":"KK-LBL-100","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":1,"max":4,"unit_price_sen":1290},{"min":5,"max":9,"unit_price_sen":1120},{"min":10,"max":null,"unit_price_sen":980}]', 'dielines/AC-STKR.pdf', '2026-12-12', 1, '{}', '{"material":"label-kraft-90","ups":1}', '[100,100]'),
  ('SP-ECO', 'Starter Material & Size Sample Pack', 'core', 5, 'sample_pack', 'P0', 'bundle', 'samplekit', 'kraft', '["beauty","apparel","accessories","electronics","food","supplements"]', 'Test board strength, sizes & rain-safe bags first — includes MB-XS/S/M, PM-S/M/L swatches, kraft tape & card samples', '250x200x80', '256x204x83', 'Mixed E/B-Flute kraft, 160–200 gsm water-resistant mailer swatches, 350 gsm FSC carton & paper tape strips', 'E/B-Flute', 250, 480, 1, 0, 0, NULL, NULL, 0, 1, 1900, 1, '[{"type":"FSC Mix Kraft","doc":"Sample pack across all certified paper grades","ref":"KK-FSC-250","url":"docs/FSC-Spec-Summary.pdf"},{"type":"100% Plastic-Free","doc":"Full eco lineup preview kit","ref":"KK-PLF-01","url":"docs/Water-Resistant-Barrier-Spec.pdf"}]', '[{"min":1,"max":4,"unit_price_sen":1900},{"min":5,"max":null,"unit_price_sen":1600}]', 'dielines/MB-M.pdf', '2026-12-15', 1, '{}', '{"material":"eflute-kraft-250","ups":1}', '[100,100]'),
  ('BD-LAUNCH', 'Beauty & Gift Launch Bundle (50 Parcels)', 'core', 5, 'bundle', 'P0', 'bundle', 'mailer', 'kraft', '["beauty","accessories","supplements","food"]', 'All-in-one pack: 50 × Mailer Box S + 5 × Kraft Tape + 1 × Honeycomb Roll (38cm×50m) + 250 × Seal Stickers + 100 × Thank-You Cards', '200x150x60', 'Bundle pack (5 items)', '100% plastic-free mono-material parcel bundle — ships flat in 2–3 working days', 'E-Flute', 250, 8050, 1, 0, 0, NULL, NULL, 0, 5, 21000, 1, '[{"type":"100% Plastic-Free","doc":"Matched recyclable box, tape, filler & seal kit","ref":"KK-PLF-01","url":"docs/FSC-Spec-Summary.pdf"}]', '[{"min":1,"max":2,"unit_price_sen":18900},{"min":3,"max":null,"unit_price_sen":17500}]', 'dielines/MB-S.pdf', '2026-12-15', 1, '{}', '{"material":"eflute-kraft-250","ups":1}', '[60,null]'),
  ('BD-APPAREL', 'Apparel Rain-Safe Bundle (50 Parcels)', 'core', 5, 'bundle', 'P0', 'bundle', 'mailerbag', 'kraft', '["apparel","accessories"]', 'Ready-to-ship clothing bundle: 50 × Water-Resistant Mailer Bag M + 250 × Eco Seal Stickers + 100 × Thank-You Cards', '280x380 mm', 'Bundle pack (3 items)', '180 gsm rain-safe kraft mailer bags + uncoated paper stickers & FSC recycled thank-you cards', '—', 180, 2850, 1, 0, 0, NULL, NULL, 0, 5, 12200, 1, '[{"type":"Water-Resistant Barrier","doc":"Aqueous water-repellent barrier spec (rain-safe)","ref":"KK-WR-180","url":"docs/Water-Resistant-Barrier-Spec.pdf"}]', '[{"min":1,"max":2,"unit_price_sen":10900},{"min":3,"max":null,"unit_price_sen":9900}]', 'dielines/PM-M.pdf', '2026-12-15', 1, '{}', '{"material":"kraft-waterproof-180","ups":1}', '[120,null]')
ON CONFLICT(sku) DO UPDATE SET
  title = excluded.title,
  tier = excluded.tier,
  touchpoint = excluded.touchpoint,
  family = excluded.family,
  rollout_phase = excluded.rollout_phase,
  category = excluded.category,
  shape = excluded.shape,
  surface = excluded.surface,
  industries_json = excluded.industries_json,
  fits_guide = excluded.fits_guide,
  inner_dimensions_mm = excluded.inner_dimensions_mm,
  outer_dimensions_mm = excluded.outer_dimensions_mm,
  material_spec = excluded.material_spec,
  flute = excluded.flute,
  gsm = excluded.gsm,
  weight_grams = excluded.weight_grams,
  moq = excluded.moq,
  supports_custom = excluded.supports_custom,
  printed_only = excluded.printed_only,
  plain_sku = excluded.plain_sku,
  printed_sku = excluded.printed_sku,
  print_surcharge_sen = excluded.print_surcharge_sen,
  benchmark_moq_qty = excluded.benchmark_moq_qty,
  benchmark_unit_sen = excluded.benchmark_unit_sen,
  supplier_doc_verified = excluded.supplier_doc_verified,
  eco_badges_json = excluded.eco_badges_json,
  pricing_tiers_json = excluded.pricing_tiers_json,
  dieline_url = excluded.dieline_url,
  added_on = excluded.added_on,
  is_active = excluded.is_active,
  options_json = excluded.options_json,
  production_json = excluded.production_json,
  print_area_mm_json = excluded.print_area_mm_json;

-- 3. Clear removed bespoke projects table
DELETE FROM tier3b_projects;

-- 4. Sync 3 Zero-Die Platform Add-ons
DELETE FROM platform_addons WHERE code NOT IN ('ADDON-LID', 'ADDON-ARTWORK', 'ADDON-SETUP', 'ADDON-EXPRESS');
INSERT INTO platform_addons (code, title, charge_type, amount_sen, pct, benchmark_source, description, is_active)
VALUES
  ('ADDON-LID', 'Inside-Lid Printing (Story, QR & Recycling Guide)', 'per_unit', 50, 0, 'Dual-pass digital corrugated printing', '+RM 0.50 / box — prints your brand story and reorder QR inside the mailer box lid.', 1),
  ('ADDON-ARTWORK', 'Lightweight Artwork Touch-Up & Vector Conversion', 'per_order', 1500, 0, 'Malaysia SMB pre-press vector redraw service', '+RM 15.00 / order — converts low-res Canva PNGs or screenshots into print-ready vectors before proof.', 1),
  ('ADDON-SETUP', 'Low-MOQ Print Setup & Digital Proof Fee (waived at 250+ pcs)', 'per_order', 2500, 0, 'Malaysia digital short-run pre-press setup & proof handling', 'RM 25.00 / printed item line under 250 pcs (free for 250+ pcs, plain stock, and FSC Folding Cartons where CMYK setup is included).', 1),
  ('ADDON-EXPRESS', 'Express Production Turnaround (2–3 Working Days)', 'percent', 0, 20, 'Priority gang-run production scheduling', '+20% on unit price — priority slot for urgent campaign & marketplace restocks.', 1)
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
  ('center', 'Centered wordmark', 'box', 'templates/center.png', '["brand","handle","tagline"]', 1),
  ('stamp', 'Round stamp', 'sticker', 'templates/stamp.png', '["brand","tagline"]', 1),
  ('corner', 'Corner tag', 'card', 'templates/corner.png', '["brand","handle"]', 1)
ON CONFLICT(code) DO UPDATE SET
  title = excluded.title,
  category = excluded.category,
  preview_image_url = excluded.preview_image_url,
  editable_fields_json = excluded.editable_fields_json,
  is_active = excluded.is_active;

-- 6. Sync Malaysian Supply Chain Partners (remove unreferenced previous partners)
DELETE FROM print_partners
WHERE id NOT IN ('P-YFP', 'P-BAG', 'P-FSC', 'P-SUP');

INSERT INTO print_partners (id, name, region, materials_json, max_sheets, active, contact)
VALUES
  ('P-YFP', 'YF Corrugated Packaging Sdn Bhd — Melaka', 'west_my', '["eflute-kraft-250","bflute-kraft-300"]', 500, 1, 'Melaka · Standard E-Flute & B-Flute natural kraft mailer boxes + optional logo print'),
  ('P-BAG', 'Klang Valley Eco Mailer Bag Mill — Selangor', 'west_my', '["kraft-waterproof-160","kraft-waterproof-180","kraft-waterproof-200"]', 500, 1, 'Selangor · Thickened kraft & recycled paper apparel mailer bags with eco water-resistant coating'),
  ('P-FSC', 'Selangor FSC Offset & Folding Carton Press — Shah Alam', 'west_my', '["fsc-carton-350","fsc-foodboard-350"]', 400, 1, 'Shah Alam · Full-color CMYK FSC paperboard folding cartons for cosmetics, supplements & food'),
  ('P-SUP', 'Ready-Stock Seller Essentials Wholesale — Petaling Jaya', 'west_my', '["tape-kraft-48","honeycomb-kraft-80","label-kraft-90","card-fsc-300"]', 400, 1, 'PJ · Ready-sourced paper packing tape, honeycomb filler paper, eco seal stickers & thank-you cards')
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
  ('deleted_legacy', 'SMP-KIT', 'previous', 'Deleted "Eco Unboxing Sample Kit" — Replaced by SP-ECO Starter Material & Size Sample Pack'),
  ('deleted_legacy', 'ML-KRF-P', 'previous', 'Deleted "Plain Rigid Kraft Mailer 250 × 350 mm" — Replaced by Water-Resistant Kraft Mailer Bag lineup (PM-S, PM-M, PM-L)'),
  ('deleted_legacy', 'ML-KRF-PR', 'previous', 'Deleted "Low-MOQ Printed Rigid Kraft Mailer" — Consolidated into PM-M with plain default + optional logo print upgrade'),
  ('deleted_legacy', 'BX-S', 'previous', 'Deleted "Mailer Box S" — Replaced by standardized Mailer Box lineup (MB-XS to MB-XL)'),
  ('deleted_legacy', 'BX-M', 'previous', 'Deleted "Mailer Box M" — Replaced by standardized MB-M Corrugated Mailer Box'),
  ('deleted_legacy', 'BX-F', 'previous', 'Deleted "Bakery Window-less Box" — Consolidated into standard Corrugated Mailer Box sizes & FC-FOD Folding Carton'),
  ('deleted_legacy', 'BX-L', 'previous', 'Deleted "Heavy B-Flute Mailer Box L" — Replaced by MB-L and MB-XL Corrugated Mailer Boxes'),
  ('deleted_legacy', 'BX-DUAL', 'previous', 'Deleted "Full-Color Dual-Side Mailer Box" — Consolidated into MB-* optional inside-lid print upgrade'),
  ('deleted_legacy', 'BX-RIGID-E', 'previous', 'Deleted "Eco-Luxury Mono-Material Rigid Box" — Replaced by FSC Paperboard Folding Cartons (FC-COS, FC-SUP, FC-FOD)'),
  ('deleted_legacy', 'ST-50', 'previous', 'Deleted "Uncoated Kraft Round Sticker 50 mm" — Replaced by AC-STKR ready-sourced Eco Kraft Seal Sticker add-on'),
  ('deleted_legacy', 'ST-RC', 'previous', 'Deleted "Uncoated Matte Paper Label 75 × 40 mm" — Removed previous sticker SKU'),
  ('deleted_legacy', 'SL-BOX-1C', 'previous', 'Deleted "1-Colour Kraft Belly Band Sleeve" — Removed previous sleeve SKU'),
  ('deleted_legacy', 'SL-BOX-FC', 'previous', 'Deleted "Full-Color Recycled Cardboard Sleeve" — Removed previous sleeve SKU'),
  ('deleted_legacy', 'SL-DEB', 'previous', 'Deleted "Blind-Debossed Cotton Paper Belly Band" — Removed previous sleeve SKU'),
  ('deleted_legacy', 'SL-SEED', 'previous', 'Deleted "Plantable Wildflower Seed Paper Belly Band" — Removed previous sleeve SKU'),
  ('deleted_legacy', 'TP-KRF-P', 'previous', 'Deleted "Plain Unbleached Kraft Packing Tape" — Replaced by AC-TAPE ready-sourced Kraft Paper Packing Tape add-on'),
  ('deleted_legacy', 'TP-KRF-PR', 'previous', 'Deleted "Custom Logo Printed Kraft Packing Tape" — Consolidated into AC-TAPE ready-stock add-on'),
  ('deleted_legacy', 'TS-ECO-P', 'previous', 'Deleted "Plain Recycled Acid-Free FSC Tissue Paper" — Removed previous tissue SKU'),
  ('deleted_legacy', 'TS-ECO-1C', 'previous', 'Deleted "Custom Printed Soy-Ink FSC Tissue Paper" — Removed previous tissue SKU'),
  ('deleted_legacy', 'TS-ECO-FC', 'previous', 'Deleted "Full-Bleed Multi-Colour FSC Tissue" — Removed previous tissue SKU'),
  ('deleted_legacy', 'FL-HCB', 'previous', 'Deleted "Honeycomb Kraft Cushion Roll" — Replaced by AC-FILL Kraft Cushioning Filler Paper add-on'),
  ('deleted_legacy', 'CD-SQ', 'previous', 'Deleted "Square Mini Card 85 mm" — Consolidated into AC-CARD FSC Recycled Thank-You Card add-on'),
  ('deleted_legacy', 'CD-A6', 'previous', 'Deleted "Recycled Thank-You Card A6" — Replaced by AC-CARD ready-sourced FSC Recycled Thank-You Card add-on'),
  ('deleted_legacy', 'TG-APP', 'previous', 'Deleted "Recycled Apparel Hang Tag + Jute Twine" — Removed previous hang tag SKU'),
  ('deleted_legacy', 'CD-COT', 'previous', 'Deleted "Blind-Debossed FSC Cotton / Bamboo Card A6" — Removed previous luxury card SKU'),
  ('deleted_legacy', 'CD-SEED', 'previous', 'Deleted "Plantable Seed Paper Card / Tag" — Removed previous seed card SKU'),
  ('deleted_legacy', 'TG-LUX', 'previous', 'Deleted "600gsm Duplex Debossed Hang Tag + Cotton Cord" — Removed previous luxury hang tag SKU'),
  ('deleted_legacy', 'BG-KRF-P', 'previous', 'Deleted "Plain Kraft Paper Carry Bag (A4)" — Replaced by Water-Resistant Kraft Mailer Bag lineup (PM-S/M/L)'),
  ('deleted_legacy', 'BG-KRF-PR', 'previous', 'Deleted "Low-MOQ Printed Kraft Carry Bag (A4)" — Removed carry bag SKU'),
  ('deleted_legacy', 'BG-KRF-LX', 'previous', 'Deleted "200gsm Cotton-Ribbon Debossed Kraft Bag" — Removed luxury bag SKU'),
  ('deleted_legacy', 'BG-COT', 'previous', 'Deleted "Unbleached Organic Cotton / Linen Dust Bag" — Removed dust bag SKU'),
  ('deleted_legacy', 'PC-CMP-P', 'previous', 'Deleted "Plain Certified Compostable Stand-Up Pouch" — Removed pouch SKU'),
  ('deleted_legacy', 'PC-CMP-FC', 'previous', 'Deleted "Full-Color Certified Compostable Food Pouch" — Removed pouch SKU'),
  ('deleted_legacy', 'BD-BEAUTY', 'previous', 'Deleted "Beauty Starter Set" — Replaced by BD-LAUNCH'),
  ('deleted_legacy', 'BD-FOOD', 'previous', 'Deleted "Bakery Starter Set" — Previously deleted legacy bundle SKU'),
  ('deleted_legacy', 'BD-JEWEL', 'previous', 'Deleted "Jewellery Starter Set" — Previously deleted legacy bundle SKU'),
  ('deleted_legacy', 'BX-XS', 'previous', 'Deleted "Mini Jewellery Box" — Previously deleted legacy box SKU'),
  ('deleted_legacy', 'BX-T', 'previous', 'Deleted "Cosmetic Tuck-End Box" — Previously deleted legacy box SKU'),
  ('deleted_legacy', 'ST-SQ', 'previous', 'Deleted "Waterproof Square Sticker 40 mm" — Previously deleted PP vinyl plastic sticker'),
  ('deleted_legacy', 'CD-HT', 'previous', 'Deleted "Hang Tag 50 × 90 mm" — Previously deleted legacy hang tag'),
  ('deleted_legacy', 'BG-MP', 'previous', 'Deleted "Kraft Paper Mailer Bag 250 × 350 mm" — Previously deleted legacy mailer bag'),
  ('deleted_legacy', 'BG-CB', 'previous', 'Deleted "Kraft Carry Bag with Twisted Handle" — Previously deleted legacy carry bag'),
  ('deleted_legacy', 'WR-TS', 'previous', 'Deleted "Printed Tissue Paper 50 × 70 cm" — Previously deleted legacy tissue'),
  ('deleted_legacy', 'WR-TP', 'previous', 'Deleted "Printed Kraft Paper Tape 48 mm × 50 m" — Previously deleted legacy tape'),
  ('deleted_legacy', 'CST-PULP', 'previous', 'Deleted "Wet-Press Sugarcane Bagasse & Bamboo Molded Shell / Insert" — Removed bespoke biomaterial project'),
  ('deleted_legacy', 'CST-SEAWEED', 'previous', 'Deleted "Seaweed Natural Greaseproof Food Box & Bagasse Tray" — Removed bespoke biomaterial project'),
  ('deleted_legacy', 'CST-MYCELIUM', 'previous', 'Deleted "Mycelium Custom Shock-Proof Luxury Insert & Gift Box" — Removed bespoke biomaterial project'),
  ('applied_sku', 'MB-XS', 'core', 'Applied [mailer_box] Corrugated Mailer Box XS (MOQ 50)'),
  ('applied_sku', 'MB-S', 'core', 'Applied [mailer_box] Corrugated Mailer Box S (MOQ 50)'),
  ('applied_sku', 'MB-M', 'core', 'Applied [mailer_box] Corrugated Mailer Box M (MOQ 50)'),
  ('applied_sku', 'MB-L', 'core', 'Applied [mailer_box] Corrugated Mailer Box L (MOQ 50)'),
  ('applied_sku', 'MB-XL', 'core', 'Applied [mailer_box] Corrugated Mailer Box XL (MOQ 50)'),
  ('applied_sku', 'PM-S', 'core', 'Applied [mailer_bag] Water-Resistant Kraft Mailer Bag S (MOQ 50)'),
  ('applied_sku', 'PM-M', 'core', 'Applied [mailer_bag] Water-Resistant Kraft Mailer Bag M (MOQ 50)'),
  ('applied_sku', 'PM-L', 'core', 'Applied [mailer_bag] Extra-Thick Gusseted Paper Mailer Bag L (MOQ 50)'),
  ('applied_sku', 'FC-COS', 'upgrade', 'Applied [folding_carton] FSC Folding Carton — Cosmetic & Serum Box (MOQ 100)'),
  ('applied_sku', 'FC-SUP', 'upgrade', 'Applied [folding_carton] FSC Folding Carton — Supplement & Jar Box (MOQ 100)'),
  ('applied_sku', 'FC-FOD', 'upgrade', 'Applied [folding_carton] FSC Folding Carton — Specialty Food & Tea Box (MOQ 100)'),
  ('applied_sku', 'AC-TAPE', 'addon', 'Applied [accessory] Kraft Paper Packing Tape 48 mm × 50 m (MOQ 5)'),
  ('applied_sku', 'AC-FILL', 'addon', 'Applied [accessory] Kraft Cushioning Filler Paper 38 cm × 50 m (MOQ 1)'),
  ('applied_sku', 'AC-STKR', 'addon', 'Applied [accessory] Eco Kraft Seal Stickers 50 mm (MOQ 250)'),
  ('applied_sku', 'AC-CARD', 'addon', 'Applied [accessory] FSC Recycled Thank-You Cards A6 (MOQ 100)'),
  ('applied_sku', 'MB-S-W', 'core', 'Applied [mailer_box] Mailer Box S — White Kraft (MOQ 50)'),
  ('applied_sku', 'MB-M-W', 'core', 'Applied [mailer_box] Mailer Box M — White Kraft (MOQ 50)'),
  ('applied_sku', 'AC-LBL', 'addon', 'Applied [accessory] Thermal Waybill Labels A6 (500 pcs/roll) (MOQ 1)'),
  ('applied_sku', 'SP-ECO', 'core', 'Applied [bundle] Starter Material & Size Sample Pack (MOQ 1)'),
  ('applied_sku', 'BD-LAUNCH', 'core', 'Applied [bundle] Beauty & Gift Launch Bundle (50 Parcels) (MOQ 1)'),
  ('applied_sku', 'BD-APPAREL', 'core', 'Applied [bundle] Apparel Rain-Safe Bundle (50 Parcels) (MOQ 1)'),
  ('applied_addon', 'ADDON-LID', 'addon', 'Applied Platform Add-on: Inside-Lid Printing (Story, QR & Recycling Guide)'),
  ('applied_addon', 'ADDON-ARTWORK', 'addon', 'Applied Platform Add-on: Lightweight Artwork Touch-Up & Vector Conversion'),
  ('applied_addon', 'ADDON-SETUP', 'addon', 'Applied Platform Add-on: Low-MOQ Print Setup & Digital Proof Fee (waived at 250+ pcs)'),
  ('applied_addon', 'ADDON-EXPRESS', 'addon', 'Applied Platform Add-on: Express Production Turnaround (2–3 Working Days)'),
  ('applied_partner', 'P-YFP', 'supply_chain', 'Applied Malaysian Partner: YF Corrugated Packaging Sdn Bhd — Melaka'),
  ('applied_partner', 'P-BAG', 'supply_chain', 'Applied Malaysian Partner: Klang Valley Eco Mailer Bag Mill — Selangor'),
  ('applied_partner', 'P-FSC', 'supply_chain', 'Applied Malaysian Partner: Selangor FSC Offset & Folding Carton Press — Shah Alam'),
  ('applied_partner', 'P-SUP', 'supply_chain', 'Applied Malaysian Partner: Ready-Stock Seller Essentials Wholesale — Petaling Jaya');

COMMIT;

