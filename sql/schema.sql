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
