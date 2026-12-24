// =====================================================================
// TerraPack — Local SQLite + Node.js HTTP/REST Server (Zero-Dependency)
// Replaces Supabase completely. Uses Node 24 built-in node:sqlite + node:http.
// Run: node server.mjs   (opens http://localhost:8000)
// =====================================================================
import http from "node:http";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8000);
const DB_PATH = process.env.TERRAPACK_DB || path.join(__dirname, "sql", "terrapack.db");
const ARTWORKS_DIR = path.join(__dirname, "storage", "artworks");
const RECEIPTS_DIR = path.join(__dirname, "storage", "payment-receipts");

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
fs.mkdirSync(ARTWORKS_DIR, { recursive: true });
fs.mkdirSync(RECEIPTS_DIR, { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;");

// Bootstrap schema + seed automatically if database is fresh
const hasProducts = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='products'").get();
if (!hasProducts) {
  const schema = fs.readFileSync(path.join(__dirname, "sql", "schema.sql"), "utf8");
  const seed = fs.readFileSync(path.join(__dirname, "sql", "seed.sql"), "utf8");
  db.exec(schema);
  db.exec(seed);
}

/* ---------- Pricing / Shipping / Calendar (mirrored from assets/config.js) ---------- */
const SHIPPING = {
  west_my: { firstKgSen: 800, addKgSen: 200 },
  east_my: { firstKgSen: 1800, addKgSen: 1000 },
  freeWestThresholdSen: 30000,
  freeWestMaxKg: 15
};
const PRINT_SETUP_FEE_SEN = 2500;
const PRINT_SETUP_WAIVE_QTY = 250;
const TURNAROUND = {
  standard: { printedDays: 7, plainDays: 2, pct: 0 },
  express: { printedDays: 3, plainDays: 1, pct: 20 }
};
const ARTWORK_TOUCHUP_SEN = 1500;
const HOLIDAYS = [
  "2026-12-25", "2027-01-01", "2027-02-06", "2027-02-07", "2027-02-08",
  "2027-03-10", "2027-03-11", "2027-05-01", "2027-05-17", "2027-05-20",
  "2027-06-07", "2027-08-31", "2027-09-16", "2027-12-25"
];
const DEMO_LOGOS = ["beauty", "bakery", "apparel", "candle", "coffee", "jewel", "pets", "sambal"];
const MODES = ["plain", "template", "upload"];
const TEMPLATES = ["center", "stamp", "corner"];
const PAY_METHODS = ["online", "duitnow"];
const INKS = ["dark", "white", "navy", "forest", "rust"];
const ORDER_RE = /^(KK|EP)-\d{6}-[A-Z0-9]{4}$/;
const INQ_RE = /^INQ-\d{6}-[A-Z0-9]{4}$/;
const ART_PATH_RE = /^\d{4}-\d{2}-\d{2}\/ART-\d{6}-[A-Z0-9]{4}-[A-Za-z0-9_.-]{1,80}$/;
const EMAIL_RE = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,24}$/i;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8"
};

/* ---------- Formatting & Validation Helpers ---------- */
const digits = (s) => String(s ?? "").replace(/\D/g, "");
const clip = (s, n) => String(s ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
const isPrinted = (m) => m === "template" || m === "upload";

function refNo(prefix) {
  const d = new Date(Date.now() + 8 * 3600_000);
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, "");
  const cs = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 4; i++) out += cs[crypto.randomInt(cs.length)];
  return `${prefix}-${ymd}-${out}`;
}

function addWorkdaysMY(days) {
  const d = new Date(Date.now() + 8 * 3600_000);
  let left = days;
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    const ymd = d.toISOString().slice(0, 10);
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6 && !HOLIDAYS.includes(ymd)) left--;
  }
  return d.toISOString().slice(0, 10);
}

function shippingSen(region, grams, subtotalSen) {
  if (!grams) return 0;
  const r = SHIPPING[region] || SHIPPING.west_my;
  const kg = Math.max(1, Math.ceil(grams / 1000));
  if (region === "west_my" && subtotalSen >= SHIPPING.freeWestThresholdSen) {
    return kg > SHIPPING.freeWestMaxKg ? (kg - SHIPPING.freeWestMaxKg) * r.addKgSen : 0;
  }
  return r.firstKgSen + (kg - 1) * r.addKgSen;
}

function tierFor(tiers, qty) {
  return tiers.find((t) => qty >= t.min && (t.max === null || qty <= t.max)) || tiers[0];
}

function cleanOptions(productOptions, picked) {
  const out = {};
  for (const [k, list] of Object.entries(productOptions || {})) {
    const hit = list.find((o) => picked && o.id === picked[k]) || list[0];
    if (hit) out[k] = hit.id;
  }
  return out;
}

function optionsSen(productOptions, clean) {
  return Object.entries(clean || {}).reduce((s, [k, id]) => {
    const opt = (productOptions?.[k] || []).find((o) => o.id === id);
    return s + (opt?.sen || 0);
  }, 0);
}

function applyTurnaround(unit, t) {
  const pct = (TURNAROUND[t] || TURNAROUND.standard).pct;
  return pct ? Math.round((unit * (100 + pct)) / 100) : unit;
}

/* ---------- Artwork Inspection & Preflight ---------- */
function inspectArtworkBytes(b) {
  const facts = { kind: "unknown", width: null, height: null, alpha: null, vector: 0, problems: [] };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) {
    const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    facts.kind = "png";
    facts.width = dv.getUint32(16);
    facts.height = dv.getUint32(20);
    facts.alpha = (b[25] === 4 || b[25] === 6) ? 1 : 0;
  } else if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    facts.kind = "jpg";
    facts.alpha = 0;
    for (let i = 2; i < b.length - 9;) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xc3) {
        facts.height = (b[i + 5] << 8) | b[i + 6];
        facts.width = (b[i + 7] << 8) | b[i + 8];
        break;
      }
      i += 2 + ((b[i + 2] << 8) | b[i + 3]);
    }
    if (!facts.width) facts.problems.push("Could not read the JPEG's size — please re-export it");
  } else if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) {
    facts.kind = "pdf";
    facts.vector = 1;
  } else if (b[0] === 0x25 && b[1] === 0x21 && b[2] === 0x50 && b[3] === 0x53) {
    facts.kind = "ai";
    facts.vector = 1;
  } else {
    const text = Buffer.from(b.subarray(0, 2 * 1024 * 1024)).toString("utf8");
    if (/<svg[\s>]/i.test(text)) {
      facts.kind = "svg";
      facts.vector = 1;
      if (/<image[\s>]/i.test(text)) facts.problems.push("This SVG embeds a bitmap image — send the original vector or a high-resolution PNG");
    } else {
      facts.problems.push("Not a PNG, JPG, SVG, PDF or AI file");
    }
  }
  return facts;
}

function preflightVerdict(check, printAreaMm, scale) {
  if (!check) return { status: "warn", checks: [{ level: "warn", text: "File not checked yet — our pre-press team will look at it" }], dpi: null };
  const problems = typeof check.problems_json === "string" ? JSON.parse(check.problems_json) : (check.problems || []);
  const checks = problems.map((p) => ({ level: "fail", text: p }));
  const wMm = ((printAreaMm?.[0] ?? 100) * Math.min(100, Math.max(20, scale || 60))) / 100;
  let dpi = null;
  if (check.vector) {
    checks.push({ level: "ok", text: "Vector file — prints sharp at any size" });
  } else if (check.width) {
    dpi = Math.round(check.width / (wMm / 25.4));
    checks.push(
      dpi >= 300 ? { level: "ok", text: `${dpi} dpi at ${Math.round(wMm)} mm wide` }
      : dpi >= 150 ? { level: "warn", text: `${dpi} dpi at ${Math.round(wMm)} mm wide — may look soft` }
      : { level: "fail", text: `Only ${dpi} dpi at ${Math.round(wMm)} mm wide — will print blurry` }
    );
    if (check.alpha === 0) checks.push({ level: "warn", text: "No transparent background" });
  }
  const status = checks.some((c) => c.level === "fail") ? "fail" : checks.some((c) => c.level === "warn") ? "warn" : "pass";
  return { status, checks, dpi };
}

function sniffReceipt(b) {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: "png", type: "image/png" };
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", type: "image/jpeg" };
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return { ext: "pdf", type: "application/pdf" };
  return null;
}

/* ---------- HTTP Helpers ---------- */
function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(body);
}

function readRawBody(req, maxBytes = 21 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > maxBytes) {
        reject(Object.assign(new Error("Payload too large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

async function readJsonBody(req, maxBytes = 64 * 1024) {
  const buf = await readRawBody(req, maxBytes);
  try {
    return JSON.parse(buf.toString("utf8") || "{}");
  } catch {
    throw Object.assign(new Error("Invalid JSON"), { status: 400 });
  }
}

function findOrder(orderNo) {
  const no = String(orderNo ?? "").trim().toUpperCase();
  if (!ORDER_RE.test(no)) return null;
  return db.prepare("SELECT * FROM orders WHERE order_number = ?").get(no);
}

function serializeOrderPublic(o) {
  return {
    order_number: o.order_number,
    customer_name: o.customer_name,
    company_name: o.company_name,
    customer_phone: o.customer_phone,
    customer_email: o.customer_email,
    region: o.region,
    shipping_address: JSON.parse(o.shipping_address_json),
    items: JSON.parse(o.items_json),
    subtotal_sen: o.subtotal_sen,
    artwork_touchup: !!o.artwork_touchup,
    addons_sen: o.addons_sen,
    shipping_fee_sen: o.shipping_fee_sen,
    total_sen: o.total_sen,
    payment_method: o.payment_method,
    payment_status: o.payment_status,
    proof_status: o.proof_status,
    fulfillment_status: o.fulfillment_status,
    tracking_number: o.tracking_number,
    due_date: o.due_date,
    paid_at: o.paid_at,
    payment_ref: o.payment_ref,
    created_at: o.created_at
  };
}

function hydrateProduct(row) {
  return {
    sku: row.sku,
    title: row.title,
    tier: row.tier,
    touchpoint: row.touchpoint,
    family: row.family,
    rollout_phase: row.rollout_phase,
    category: row.category,
    shape: row.shape,
    surface: row.surface,
    industries: JSON.parse(row.industries_json || "[]"),
    fits_guide: row.fits_guide,
    inner_dimensions_mm: row.inner_dimensions_mm,
    outer_dimensions_mm: row.outer_dimensions_mm,
    material_spec: row.material_spec,
    flute: row.flute,
    gsm: row.gsm,
    weight_grams: row.weight_grams,
    moq: row.moq,
    supports_custom: !!row.supports_custom,
    printed_only: !!row.printed_only,
    plain_sku: row.plain_sku || null,
    printed_sku: row.printed_sku || null,
    print_surcharge_sen: row.print_surcharge_sen,
    benchmark_moq_qty: row.benchmark_moq_qty,
    benchmark_unit_sen: row.benchmark_unit_sen,
    supplier_doc_verified: !!row.supplier_doc_verified,
    eco_badges: JSON.parse(row.eco_badges_json || "[]"),
    pricing_tiers: JSON.parse(row.pricing_tiers_json || "[]"),
    dieline_url: row.dieline_url,
    added_on: row.added_on,
    options: JSON.parse(row.options_json || "{}"),
    production: JSON.parse(row.production_json || "{}"),
    print_area_mm: JSON.parse(row.print_area_mm_json || "[100,100]")
  };
}

/* ---------- API Router ---------- */
async function handleApi(req, res, urlPath) {
  if (req.method === "GET" && urlPath === "/api/health") {
    const count = db.prepare("SELECT COUNT(*) AS n FROM products WHERE is_active = 1").get().n;
    return sendJson(res, 200, { ok: true, engine: "sqlite", products: count, stripe_configured: !!(process.env.STRIPE_SECRET_KEY && process.env.SITE_URL) });
  }

  if (req.method === "GET" && urlPath === "/api/catalog") {
    const products = db.prepare("SELECT * FROM products WHERE is_active = 1 ORDER BY touchpoint, rowid").all().map(hydrateProduct);
    const tier3b = db.prepare("SELECT * FROM tier3b_projects WHERE is_active = 1").all().map((t) => ({
      code: t.code,
      title: t.title,
      touchpoints: JSON.parse(t.touchpoints_json || "[]"),
      material_spec: t.material_spec,
      benchmark_case: t.benchmark_case,
      malaysia_partners: t.malaysia_partners,
      price_guide: t.price_guide,
      requires_mold: !!t.requires_mold,
      rollout_phase: t.rollout_phase
    }));
    const addons = db.prepare("SELECT * FROM platform_addons WHERE is_active = 1").all();
    const templates = db.prepare("SELECT code AS id, title, category, preview_image_url, editable_fields_json FROM templates WHERE is_active = 1").all().map((t) => ({
      id: t.id,
      title: t.title,
      category: t.category,
      preview_image_url: t.preview_image_url,
      editable_fields: JSON.parse(t.editable_fields_json || "[]")
    }));
    return sendJson(res, 200, { products, tier3b_projects: tier3b, platform_addons: addons, templates });
  }

  if (req.method === "GET" && urlPath === "/api/reviews") {
    const rows = db.prepare("SELECT sku, rating, comment, display_name, created_at FROM public_reviews ORDER BY created_at DESC LIMIT 500").all();
    return sendJson(res, 200, { reviews: rows });
  }

  if (req.method === "GET" && urlPath === "/api/testimonials") {
    const rows = db.prepare("SELECT seller_channel, ease_rating, comment, display_name, created_at FROM public_testimonials ORDER BY created_at DESC LIMIT 12").all();
    return sendJson(res, 200, { testimonials: rows });
  }

  if (req.method === "POST" && urlPath === "/api/artworks") {
    const rawName = String(req.headers["x-file-name"] || "artwork.png");
    const safe = rawName.replace(/[^\w.\-]+/g, "_").slice(-80) || "artwork.png";
    const bytes = await readRawBody(req, 20 * 1024 * 1024);
    if (!bytes.length) return sendJson(res, 400, { error: "Empty file" });
    const d = new Date().toISOString().slice(0, 10);
    const relPath = `${d}/${refNo("ART")}-${safe}`;
    const dest = path.join(ARTWORKS_DIR, relPath);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, bytes);
    return sendJson(res, 200, { path: relPath });
  }

  if (req.method === "POST" && urlPath === "/api/preflight-artwork") {
    const body = await readJsonBody(req, 2048);
    const relPath = String(body.path || "");
    if (!ART_PATH_RE.test(relPath)) return sendJson(res, 400, { error: "Bad path" });
    const full = path.resolve(ARTWORKS_DIR, relPath);
    if (!full.startsWith(ARTWORKS_DIR + path.sep) || !fs.existsSync(full)) return sendJson(res, 404, { error: "File not found" });
    const buf = fs.readFileSync(full);
    const facts = inspectArtworkBytes(new Uint8Array(buf));
    db.prepare(
      `INSERT INTO artwork_checks (path, kind, width, height, alpha, vector, bytes, problems_json, checked_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(path) DO UPDATE SET kind=excluded.kind, width=excluded.width, height=excluded.height,
         alpha=excluded.alpha, vector=excluded.vector, bytes=excluded.bytes, problems_json=excluded.problems_json, checked_at=excluded.checked_at`
    ).run(relPath, facts.kind, facts.width, facts.height, facts.alpha, facts.vector, buf.length, JSON.stringify(facts.problems));
    const prod = db.prepare("SELECT print_area_mm_json FROM products WHERE sku = ?").get(clip(body.sku, 30));
    const area = prod ? JSON.parse(prod.print_area_mm_json || "[100,100]") : null;
    const result = preflightVerdict({ ...facts, problems_json: JSON.stringify(facts.problems) }, area, Number(body.scale) || 60);
    return sendJson(res, 200, { result });
  }

  if (req.method === "POST" && urlPath === "/api/orders") {
    const body = await readJsonBody(req, 64 * 1024);

    const phone = digits(body.customer_phone);
    const region = body.region === "east_my" ? "east_my" : body.region === "west_my" ? "west_my" : null;
    const addr = body.shipping_address || {};
    const items = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
    const email = clip(body.customer_email, 160);
    const paymentMethod = PAY_METHODS.includes(body.payment_method) ? body.payment_method : "online";

    if (!clip(body.customer_name, 120)) return sendJson(res, 400, { error: "Name required" });
    if (!/^(60|0)1\d{7,9}$/.test(phone)) return sendJson(res, 400, { error: "Valid Malaysian mobile required" });
    if (email && !EMAIL_RE.test(email)) return sendJson(res, 400, { error: "Check the email address" });
    if (!region) return sendJson(res, 400, { error: "Region required" });
    if (!clip(addr.line1, 200) || !/^\d{5}$/.test(String(addr.postcode || "")) || !clip(addr.city, 80) || !clip(addr.state, 40)) {
      return sendJson(res, 400, { error: "Complete address required" });
    }
    if (!items.length) return sendJson(res, 400, { error: "Cart is empty" });

    let subtotal = 0;
    let grams = 0;
    let maxDays = 1;
    const lines = [];
    const num = (v, lo, hi, d) => { const x = Number(v); return Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d; };

    for (const it of items) {
      const sku = clip(it.sku, 30);
      const row = db.prepare("SELECT * FROM products WHERE sku = ? AND is_active = 1").get(sku);
      if (!row) return sendJson(res, 400, { error: `Unknown or inactive SKU: ${sku}` });
      const p = hydrateProduct(row);
      const mode = !p.supports_custom
        ? "plain"
        : p.printed_only
          ? (isPrinted(it.mode) ? it.mode : "upload")
          : (MODES.includes(it.mode) ? it.mode : "plain");
      const qty = Math.min(1_000_000, Math.max(p.moq, parseInt(it.qty, 10) || p.moq));
      const turnaround = TURNAROUND[it.turnaround] ? it.turnaround : "standard";
      const options = isPrinted(mode) ? cleanOptions(p.options, it.options) : null;
      const baseUnit = tierFor(p.pricing_tiers, qty).unit_price_sen + (isPrinted(mode) ? (p.print_surcharge_sen || 0) + optionsSen(p.options, options) : 0);
      const unit = applyTurnaround(baseUnit, turnaround);
      const setupFeeSen = isPrinted(mode) && !p.printed_only && qty < PRINT_SETUP_WAIVE_QTY ? PRINT_SETUP_FEE_SEN : 0;

      maxDays = Math.max(maxDays, isPrinted(mode) ? TURNAROUND[turnaround].printedDays : TURNAROUND[turnaround].plainDays);
      subtotal += unit * qty + setupFeeSen;
      grams += p.weight_grams * qty;

      const ti = it.template_inputs || null;
      const artPath = clip(it.artwork_path, 300);
      const scale = num(it.placement?.scale, 20, 100, 60);
      let preflight = null;
      if (mode === "upload" && ART_PATH_RE.test(artPath)) {
        const chk = db.prepare("SELECT * FROM artwork_checks WHERE path = ?").get(artPath);
        preflight = preflightVerdict(chk || null, p.print_area_mm, scale).status;
      } else if (mode === "upload" && DEMO_LOGOS.includes(it.demo_logo)) {
        preflight = "pass";
      }

      lines.push({
        sku: p.sku,
        title: p.title,
        qty,
        unit_price_sen: unit,
        setup_fee_sen: setupFeeSen,
        mode,
        ink: isPrinted(mode) ? (INKS.includes(it.ink) ? it.ink : "dark") : null,
        artwork_path: mode === "upload" && ART_PATH_RE.test(artPath) ? artPath : null,
        artwork_name: mode === "upload" ? clip(it.artwork_name, 120) || null : null,
        demo_logo: mode === "upload" && DEMO_LOGOS.includes(it.demo_logo) ? it.demo_logo : null,
        template_id: mode === "template" && TEMPLATES.includes(it.template_id) ? it.template_id : null,
        template_inputs: mode === "template" && ti ? { brand: clip(ti.brand, 24), handle: clip(ti.handle, 30), tagline: clip(ti.tagline, 32) } : null,
        placement: isPrinted(mode) && it.placement ? { scale, x: num(it.placement.x, -40, 40, 0), y: num(it.placement.y, -40, 40, 0) } : null,
        options,
        turnaround,
        preflight
      });
    }

    const artworkTouchup = body.artwork_touchup === true ? 1 : 0;
    const addonsSen = artworkTouchup ? ARTWORK_TOUCHUP_SEN : 0;
    const shipping = shippingSen(region, grams, subtotal);
    const total = subtotal + addonsSen + shipping;
    if (total > 10_000_000) return sendJson(res, 400, { error: "Orders above RM 100,000 need a custom quote" });

    const proofStatus = lines.some((l) => isPrinted(l.mode)) ? "pending" : "not_required";
    const dueDate = addWorkdaysMY(maxDays);
    const cleanAddr = {
      line1: clip(addr.line1, 200),
      line2: clip(addr.line2, 200),
      postcode: String(addr.postcode),
      city: clip(addr.city, 80),
      state: clip(addr.state, 40)
    };

    for (let attempt = 0; attempt < 5; attempt++) {
      const orderNo = refNo("KK");
      try {
        db.prepare(
          `INSERT INTO orders (
             order_number, customer_name, company_name, customer_phone, customer_email,
             region, shipping_address_json, items_json, subtotal_sen, artwork_touchup, addons_sen,
             shipping_fee_sen, total_sen, payment_method, proof_status, due_date
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).run(
          orderNo, clip(body.customer_name, 120), clip(body.company_name, 120) || null, phone, email || null,
          region, JSON.stringify(cleanAddr), JSON.stringify(lines), subtotal, artworkTouchup, addonsSen,
          shipping, total, paymentMethod, proofStatus, dueDate
        );
        const inserted = db.prepare("SELECT * FROM orders WHERE order_number = ?").get(orderNo);
        return sendJson(res, 200, { order: serializeOrderPublic(inserted) });
      } catch (e) {
        if (!String(e.message).includes("UNIQUE")) throw e;
      }
    }
    return sendJson(res, 500, { error: "Could not allocate order number" });
  }

  if (req.method === "POST" && urlPath === "/api/payments/create") {
    const body = await readJsonBody(req, 4096);
    const o = findOrder(body.order_number);
    if (!o) return sendJson(res, 404, { error: "Order not found" });
    if (o.payment_status === "paid") return sendJson(res, 409, { error: "This order is already paid" });
    if (o.total_sen < 200) return sendJson(res, 400, { error: "Amount too small for online payment" });

    if (!process.env.STRIPE_SECRET_KEY || !process.env.SITE_URL) {
      return sendJson(res, 200, { simulated: true });
    }

    const site = process.env.SITE_URL.replace(/\/+$/, "");
    const no = encodeURIComponent(o.order_number);
    const items = JSON.parse(o.items_json);
    const summary = items.map((i) => `${i.qty} × ${i.title}`).join(", ").slice(0, 480);
    const p = new URLSearchParams({
      mode: "payment",
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": "myr",
      "line_items[0][price_data][unit_amount]": String(o.total_sen),
      "line_items[0][price_data][product_data][name]": `TerraPack order ${o.order_number}`,
      "line_items[0][price_data][product_data][description]": summary || "Packaging order",
      client_reference_id: o.order_number,
      "metadata[order_number]": o.order_number,
      success_url: `${site}/checkout.html?order=${no}&pay=success`,
      cancel_url: `${site}/checkout.html?order=${no}&pay=cancel`,
      locale: "en"
    });
    ["fpx", "card", "grabpay"].forEach((m, i) => p.set(`payment_method_types[${i}]`, m));
    if (o.customer_email) p.set("customer_email", o.customer_email);

    const sr = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: p
    });
    const data = await sr.json();
    if (!sr.ok) return sendJson(res, 502, { error: data?.error?.message || "Payment gateway error" });
    db.prepare("UPDATE orders SET gateway_session_id = ? WHERE id = ? AND payment_status != 'paid'").run(data.id, o.id);
    return sendJson(res, 200, { checkout_url: data.url });
  }

  if (req.method === "POST" && urlPath === "/api/payments/simulate") {
    const body = await readJsonBody(req, 4096);
    const o = findOrder(body.order_number);
    if (!o) return sendJson(res, 404, { error: "Order not found" });
    const ok = body.ok === true;
    if (o.payment_status === "paid") return sendJson(res, 200, { order: serializeOrderPublic(o) });

    if (ok) {
      const ref = refNo("SQL-PAY");
      db.exec("BEGIN IMMEDIATE");
      try {
        db.prepare(
          "UPDATE orders SET payment_status = 'paid', paid_at = datetime('now'), payment_ref = ?, payment_method = 'online' WHERE id = ? AND payment_status != 'paid'"
        ).run(ref, o.id);
        db.prepare(
          `INSERT OR IGNORE INTO payments (order_number, provider, event_id, event_type, provider_ref, amount_sen, currency, status)
           VALUES (?, 'local_sim', ?, 'payment.simulated', ?, ?, 'myr', 'paid')`
        ).run(o.order_number, `sim:${o.order_number}:${Date.now()}`, ref, o.total_sen);
        db.exec("COMMIT");
      } catch (e) {
        db.exec("ROLLBACK");
        throw e;
      }
    } else {
      db.prepare("UPDATE orders SET payment_status = 'failed' WHERE id = ? AND payment_status = 'unpaid'").run(o.id);
    }
    const updated = db.prepare("SELECT * FROM orders WHERE id = ?").get(o.id);
    return sendJson(res, 200, { order: serializeOrderPublic(updated) });
  }

  if (req.method === "POST" && urlPath === "/api/receipts") {
    const orderNo = String(req.headers["x-order-number"] || "");
    const o = findOrder(orderNo);
    if (!o) return sendJson(res, 404, { ok: false, error: "Order not found" });
    if (o.payment_status === "paid") return sendJson(res, 200, { ok: true, status: "paid" });
    const buf = await readRawBody(req, 5 * 1024 * 1024);
    const kind = sniffReceipt(new Uint8Array(buf));
    if (!kind) return sendJson(res, 415, { ok: false, error: "Upload a PNG, JPG or PDF receipt." });

    const relPath = `${o.order_number}/${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${kind.ext}`;
    const dest = path.join(RECEIPTS_DIR, relPath);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, buf);

    db.prepare(
      "UPDATE orders SET receipt_path = ?, payment_method = 'duitnow', payment_status = 'pending_verification' WHERE id = ? AND payment_status IN ('unpaid','failed','pending_verification')"
    ).run(relPath, o.id);
    db.prepare(
      "INSERT OR IGNORE INTO payments (order_number, provider, event_id, event_type, provider_ref, status) VALUES (?, 'duitnow_manual', ?, 'receipt.uploaded', ?, 'pending_verification')"
    ).run(o.order_number, `receipt:${relPath}`, relPath);
    return sendJson(res, 200, { ok: true, status: "pending_verification" });
  }

  if (req.method === "POST" && urlPath === "/api/orders/status") {
    const body = await readJsonBody(req, 2048);
    const o = findOrder(body.order_number);
    if (!o) return sendJson(res, 404, { status: null });
    return sendJson(res, 200, {
      status: {
        payment_status: o.payment_status,
        payment_method: o.payment_method,
        paid_at: o.paid_at,
        payment_ref: o.payment_ref,
        proof_status: o.proof_status,
        fulfillment_status: o.fulfillment_status,
        tracking_number: o.tracking_number
      }
    });
  }

  if (req.method === "POST" && urlPath === "/api/orders/lookup") {
    const body = await readJsonBody(req, 2048);
    const o = findOrder(body.order_number);
    if (!o) return sendJson(res, 200, { order: null });
    return sendJson(res, 200, { order: { order_number: o.order_number, items: JSON.parse(o.items_json), created_at: o.created_at } });
  }

  if (req.method === "POST" && urlPath === "/api/inquiries") {
    const b = await readJsonBody(req, 16 * 1024);
    const no = String(b.inquiry_number || "").trim().toUpperCase();
    const name = clip(b.customer_name, 120);
    const phone = digits(b.customer_phone);
    const itemType = clip(b.item_type, 80);
    const dims = clip(b.dimensions_mm, 60) || null;
    const qty = b.estimated_qty == null ? null : parseInt(b.estimated_qty, 10);
    const notes = clip(b.branding_notes, 1000) || null;
    if (!INQ_RE.test(no) || !name || !/^(60|0)1\d{7,9}$/.test(phone) || !itemType) {
      return sendJson(res, 400, { error: "Invalid inquiry data" });
    }
    db.prepare(
      "INSERT INTO custom_inquiries (inquiry_number, customer_name, customer_phone, item_type, dimensions_mm, estimated_qty, branding_notes, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'new')"
    ).run(no, name, phone, itemType, dims, qty, notes);
    return sendJson(res, 200, { ok: true, inquiry_number: no });
  }

  if (req.method === "POST" && urlPath === "/api/feedback") {
    const b = await readJsonBody(req, 8192);
    const rating = parseInt(b.ease_rating, 10);
    if (!(rating >= 1 && rating <= 5)) return sendJson(res, 400, { error: "Rating must be 1–5" });
    const ch = ["Shopee", "TikTok Shop", "Instagram", "Other"].includes(b.seller_channel) ? b.seller_channel : null;
    const comment = clip(b.comment, 1000) || null;
    const consent = b.consent_public && comment ? 1 : 0;
    const displayName = consent ? (clip(b.display_name, 60) || null) : null;
    db.prepare(
      "INSERT INTO pilot_feedback (seller_channel, ease_rating, comment, context_ref, consent_public, display_name, is_public) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(ch, rating, comment, clip(b.context_ref, 40) || null, consent, displayName, consent);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "POST" && urlPath === "/api/reviews") {
    const b = await readJsonBody(req, 8192);
    const orderNo = String(b.order_number ?? "").trim().toUpperCase();
    const sku = clip(b.sku, 30);
    const rating = parseInt(b.rating, 10);
    if (!ORDER_RE.test(orderNo)) return sendJson(res, 200, { ok: false, error: "Invalid order number." });
    if (!(rating >= 1 && rating <= 5)) return sendJson(res, 400, { ok: false, error: "Rating must be 1–5." });
    const o = db.prepare("SELECT order_number, items_json, payment_status FROM orders WHERE order_number = ?").get(orderNo);
    if (!o) return sendJson(res, 200, { ok: false, error: "No order matches that order number." });
    if (o.payment_status !== "paid") return sendJson(res, 200, { ok: false, error: "You can review an order once it has been paid." });
    const items = JSON.parse(o.items_json);
    if (!items.some((i) => i.sku === sku)) return sendJson(res, 200, { ok: false, error: "That item isn't in this order." });

    db.prepare(
      `INSERT INTO product_reviews (order_number, sku, rating, comment, display_name, is_public)
       VALUES (?, ?, ?, ?, ?, 1)
       ON CONFLICT(order_number, sku) DO UPDATE SET rating=excluded.rating, comment=excluded.comment, display_name=excluded.display_name, is_public=1`
    ).run(orderNo, sku, rating, clip(b.comment, 600) || null, clip(b.display_name, 60) || null);
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { error: "API route not found" });
}

/* ---------- Static File Handler ---------- */
function serveStatic(req, res, urlPath) {
  let clean = decodeURIComponent(urlPath.split("?")[0]);
  if (clean === "/") clean = "/index.html";
  const rel = clean.replace(/^\/+/, "");
  const parts = rel.split("/").filter(Boolean);
  if (!parts.length) return sendJson(res, 404, { error: "Not found" });

  const top = parts[0].toLowerCase();
  const full = path.resolve(__dirname, rel);
  if (!full.startsWith(__dirname + path.sep) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
    return;
  }

  const ext = path.extname(full).toLowerCase();
  const headers = {
    "Content-Type": MIME[ext] || "application/octet-stream"
  };
  if (top === "dielines") headers["Content-Disposition"] = "attachment";
  res.writeHead(200, headers);
  fs.createReadStream(full).pipe(res);
}

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
      if (url.pathname.startsWith("/api/")) {
        await handleApi(req, res, url.pathname);
      } else {
        serveStatic(req, res, url.pathname);
      }
    } catch (e) {
      const status = e.status || 500;
      if (!res.headersSent) sendJson(res, status, { error: e.message || "Server error" });
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`TerraPack SQL Storefront listening on http://localhost:${PORT} (SQLite: ${DB_PATH})`);
  });
}
