/* =====================================================================
   TerraPack storefront — shared logic for all pages
   Backed by SQLite + Node.js SQL server (server.mjs /api/*), with
   automatic static demo fallback when hosted without the SQL server.
   ===================================================================== */
(function () {
  const C = window.STORE_CONFIG;
  const KK = (window.KK = {});
  const API = (C.apiBase || "").replace(/\/+$/, "");

  /* ---------- storage (safe) ---------- */
  KK.load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  KK.save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- money & pricing (all integer sen) ---------- */
  KK.rm = (sen) => "RM " + (Math.round(sen) / 100).toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  KK.rm0 = (sen) => "RM " + Math.round(sen / 100).toLocaleString("en-MY");
  KK.product = (sku) => window.CATALOG.find((p) => p.sku === sku);
  KK.tierFor = (p, qty) => {
    const t = p.pricing_tiers.find((t) => qty >= t.min && (t.max === null || qty <= t.max));
    return t || p.pricing_tiers[0];
  };
  KK.isPrinted = (mode) => mode === "template" || mode === "upload";
  KK.normMode = (p, mode) => {
    if (!p || !p.supports_custom) return "plain";
    if (p.printed_only) return KK.isPrinted(mode) ? mode : "upload";
    return mode || "plain";
  };
  KK.cleanOptions = (p, opts) => {
    const out = {};
    Object.entries(p.options || {}).forEach(([k, list]) => {
      const pick = list.find((o) => opts && o.id === opts[k]) || list[0];
      if (pick) out[k] = pick.id;
    });
    return out;
  };
  KK.optionsSen = (p, opts) => Object.entries(KK.cleanOptions(p, opts)).reduce((s, [k, id]) => s + ((p.options[k].find((o) => o.id === id) || {}).sen || 0), 0);
  KK.turn = (t) => (C.turnaround[t] ? t : "standard");
  KK.unitSen = (p, qty, mode, opts, turnaround) => {
    const m = KK.normMode(p, mode);
    let u = KK.tierFor(p, qty).unit_price_sen + (KK.isPrinted(m) ? (p.print_surcharge_sen || 0) + KK.optionsSen(p, opts) : 0);
    const pct = C.turnaround[KK.turn(turnaround)].pct;
    return pct ? Math.round((u * (100 + pct)) / 100) : u;
  };
  KK.optionLabels = (p, opts) => Object.entries(KK.cleanOptions(p, opts)).map(([k, id]) => (p.options[k].find((o) => o.id === id) || {}).label).filter(Boolean);

  /* ---------- delivery dates (working days, Malaysian public holidays skipped) ---------- */
  const ymdLocal = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  KK.addWorkdays = (from, n) => {
    const d = new Date(from);
    let left = n;
    while (left > 0) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6 && !C.holidays.includes(ymdLocal(d))) left--;
    }
    return d;
  };
  KK.productionDays = (mode, turnaround) => { const t = C.turnaround[KK.turn(turnaround)]; return KK.isPrinted(mode) ? t.printedDays : t.plainDays; };
  KK.datesFor = (items, region) => {
    const days = Math.max(1, ...items.map((i) => KK.productionDays(i.mode, i.turnaround)));
    const dispatch = KK.addWorkdays(new Date(), days);
    const arrive = KK.addWorkdays(dispatch, C.courierDays[region] || C.courierDays.west_my);
    return { dispatch, arrive };
  };
  KK.fmtDay = (d) => d.toLocaleDateString("en-MY", { weekday: "short", day: "numeric", month: "short" });
  KK.fromSen = (p) => p.pricing_tiers[p.pricing_tiers.length - 1].unit_price_sen;
  KK.tierLabel = (t) => (t.max === null ? `${t.min}+` : `${t.min}–${t.max}`);

  /* ---------- shipping (weight-based, grams; free West MY from RM 300 up to 15 kg) ---------- */
  KK.shippingSen = (region, grams, subtotalSen) => {
    if (!grams) return 0;
    const r = C.shipping[region] || C.shipping.west_my;
    const kg = Math.max(1, Math.ceil(grams / 1000));
    if (region === "west_my" && subtotalSen >= C.shipping.freeWestThresholdSen) {
      const cap = C.shipping.freeWestMaxKg || 15;
      return kg > cap ? (kg - cap) * r.addKgSen : 0;
    }
    return r.firstKgSen + (kg - 1) * r.addKgSen;
  };

  /* ---------- low-MOQ print setup fee (waived at 250+ pcs & on folding cartons) ---------- */
  KK.setupSen = (p, qty, mode) => {
    if (!p || !KK.isPrinted(mode) || p.printed_only) return 0;
    if (qty >= (C.printSetupWaiveQty || 250)) return 0;
    return C.printSetupFeeSen || 0;
  };

  /* ---------- reference numbers e.g. EP-261124-K8M4 ---------- */
  KK.refNo = (prefix) => {
    const d = new Date();
    const ymd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    const cs = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let r = "";
    const a = new Uint32Array(4);
    (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => (a[i] = Math.random() * 1e9));
    a.forEach((n) => (r += cs[n % cs.length]));
    return `${prefix}-${ymd}-${r}`;
  };
  KK.rememberOrder = (order) => {
    const all = KK.load("kk_orders", []).filter((o) => o.order_number !== order.order_number);
    all.unshift(order);
    KK.save("kk_orders", all.slice(0, 20));
  };
  KK.findOrder = (no) => KK.load("kk_orders", []).find((o) => o.order_number === no) || null;
  KK.trackView = (sku) => { if (!KK.product(sku)) return; KK.save("kk_recent", [sku, ...KK.load("kk_recent", []).filter((x) => x !== sku)].slice(0, 8)); };
  KK.recent = () => KK.load("kk_recent", []).filter((s) => KK.product(s)).map(KK.product);
  KK.waLink = (text) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
  KK.digits = (s) => String(s || "").replace(/\D/g, "");
  KK.lastRef = "";

  /* ---------- line pricing ---------- */
  KK.priceItems = (items) => {
    let subtotal = 0, grams = 0;
    const lines = items.map((it) => {
      const p = KK.product(it.sku);
      if (!p) return null;
      const mode = KK.normMode(p, it.mode);
      const qty = Math.max(p.moq, parseInt(it.qty, 10) || p.moq);
      const options = KK.isPrinted(mode) ? KK.cleanOptions(p, it.options) : null;
      const turnaround = KK.turn(it.turnaround);
      const unit = KK.unitSen(p, qty, mode, options, turnaround);
      const setup = KK.setupSen(p, qty, mode);
      subtotal += unit * qty + setup;
      grams += p.weight_grams * qty;
      return { ...it, mode, qty, options, turnaround, title: p.title, unit_price_sen: unit, setup_fee_sen: setup, line_sen: unit * qty + setup };
    }).filter(Boolean);
    return { lines, subtotal, grams };
  };

  /* =====================================================================
     SQL BACKEND LAYER — Probes server.mjs (/api/health).
     When server.mjs is active -> SQLite SQL mode (KK.demo = false).
     When static-only -> browser localStorage demo fallback (KK.demo = true).
     ===================================================================== */
  KK.demo = true;
  let healthPromise = null;
  KK.checkSqlServer = () => {
    if (!healthPromise) {
      healthPromise = fetch(`${API}/api/health`, { method: "GET", headers: { Accept: "application/json" } })
        .then(async (r) => {
          if (!r.ok) return false;
          const d = await r.json().catch(() => null);
          if (d && d.ok && d.engine === "sqlite") {
            KK.demo = false;
            if (window.Alpine && Alpine.store("sys")) Alpine.store("sys").demo = false;
            return true;
          }
          return false;
        })
        .catch(() => false);
    }
    return healthPromise;
  };
  KK.checkSqlServer();

  KK.api = async (path, opts = {}) => {
    const headers = { ...(opts.headers || {}) };
    let body = opts.body;
    if (body && !(body instanceof Uint8Array) && !(body instanceof ArrayBuffer) && !(body instanceof Blob) && typeof body === "object") {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(body);
    }
    const res = await fetch(`${API}${path}`, { method: opts.method || (body ? "POST" : "GET"), headers, body });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  };

  KK.db = {
    async createOrder(payload) {
      if (await KK.checkSqlServer()) {
        const data = await KK.api("/api/orders", { body: payload });
        const order = { ...data.order };
        KK.rememberOrder(order);
        return order;
      }
      const { lines, subtotal, grams } = KK.priceItems(payload.items);
      if (!lines.length) throw new Error("Cart is empty");
      const artwork_touchup = payload.artwork_touchup === true;
      const addons_sen = artwork_touchup ? (C.artworkTouchupSen || 1500) : 0;
      const shipping = KK.shippingSen(payload.region, grams, subtotal);
      const order = {
        order_number: KK.refNo("KK"),
        customer_name: payload.customer_name, company_name: payload.company_name || "",
        customer_phone: payload.customer_phone, customer_email: payload.customer_email || "",
        region: payload.region, shipping_address: payload.shipping_address,
        items: lines.map((l) => ({
          sku: l.sku, title: l.title, qty: l.qty, unit_price_sen: l.unit_price_sen, mode: l.mode, ink: l.ink,
          artwork_path: l.artwork_path || null, artwork_name: l.artwork_name || null, demo_logo: l.demo_logo || null,
          template_id: l.template_id || null, template_inputs: l.template_inputs || null, placement: l.placement || null,
          options: l.options, turnaround: l.turnaround, preflight: l.preflight || null
        })),
        due_date: KK.datesFor(lines, payload.region).dispatch.toISOString().slice(0, 10),
        subtotal_sen: subtotal, artwork_touchup, addons_sen, shipping_fee_sen: shipping, total_sen: subtotal + addons_sen + shipping,
        payment_status: "unpaid",
        proof_status: lines.some((l) => KK.isPrinted(l.mode)) ? "pending" : "not_required",
        fulfillment_status: "unfulfilled",
        created_at: new Date().toISOString()
      };
      order.payment_method = payload.payment_method === "duitnow" ? "duitnow" : "online";
      KK.rememberOrder(order);
      return order;
    },

    async startOnlinePayment(order) {
      if (await KK.checkSqlServer()) {
        const data = await KK.api("/api/payments/create", { body: { order_number: order.order_number } });
        if (data.checkout_url) {
          return { redirect: data.checkout_url };
        }
        return { demo: true };
      }
      return { demo: true };
    },

    async settleSimulated(order, ok) {
      if (await KK.checkSqlServer()) {
        const data = await KK.api("/api/payments/simulate", { body: { order_number: order.order_number, ok } });
        const merged = { ...order, ...data.order };
        KK.rememberOrder(merged);
        return merged;
      }
      return this.demoSettle(order.order_number, ok);
    },

    async orderStatus(order) {
      if (await KK.checkSqlServer()) {
        const data = await KK.api("/api/orders/status", { body: { order_number: order.order_number } }).catch(() => null);
        return data ? data.status : null;
      }
      const o = KK.load("kk_orders", []).find((x) => x.order_number === order.order_number);
      return o ? { payment_status: o.payment_status, payment_method: o.payment_method, proof_status: o.proof_status, fulfillment_status: o.fulfillment_status } : null;
    },

    demoSettle(orderNo, ok) {
      const all = KK.load("kk_orders", []);
      const o = all.find((x) => x.order_number === orderNo);
      if (!o) return null;
      o.payment_status = ok ? "paid" : "failed";
      if (ok) { o.paid_at = new Date().toISOString(); o.payment_ref = KK.refNo("DEMO-PAY"); }
      KK.save("kk_orders", all);
      return o;
    },

    async submitReceipt(order, file) {
      if (file.size > 5 * 1024 * 1024) throw new Error("Receipt must be under 5 MB.");
      if (!/^(image\/(png|jpeg)|application\/pdf)$/.test(file.type)) throw new Error("Upload a PNG, JPG or PDF receipt.");
      if (await KK.checkSqlServer()) {
        const bytes = await file.arrayBuffer();
        const data = await KK.api("/api/receipts", {
          method: "POST",
          headers: {
            "Content-Type": file.type || "application/octet-stream",
            "X-Order-Number": order.order_number
          },
          body: bytes
        });
        return data.status || "pending_verification";
      }
      const all = KK.load("kk_orders", []);
      const o = all.find((x) => x.order_number === order.order_number);
      if (o && o.payment_status === "unpaid") { o.payment_status = "pending_verification"; KK.save("kk_orders", all); }
      return "pending_verification";
    },

    async lookupOrder(orderNo) {
      if (await KK.checkSqlServer()) {
        const data = await KK.api("/api/orders/lookup", { body: { order_number: orderNo } });
        return data.order || null;
      }
      const o = KK.load("kk_orders", []).find((o) => o.order_number.toUpperCase() === orderNo.trim().toUpperCase());
      if (!o) return null;
      return { order_number: o.order_number, items: o.items, created_at: o.created_at };
    },

    async saveInquiry(row) {
      if (await KK.checkSqlServer()) {
        await KK.api("/api/inquiries", { body: row });
        return;
      }
      const all = KK.load("kk_inquiries", []);
      all.unshift({ ...row, created_at: new Date().toISOString() });
      KK.save("kk_inquiries", all.slice(0, 50));
    },

    async saveFeedback(row) {
      if (await KK.checkSqlServer()) {
        await KK.api("/api/feedback", { body: row });
        return;
      }
      const all = KK.load("kk_feedback", []);
      all.unshift({ ...row, created_at: new Date().toISOString() });
      KK.save("kk_feedback", all);
    },

    async submitReview(r) {
      if (await KK.checkSqlServer()) {
        const data = await KK.api("/api/reviews", { body: r });
        if (!data.ok) throw new Error(data.error || "Could not verify order");
        return { published: true };
      }
      const o = KK.load("kk_orders", []).find((o) => o.order_number === r.order_number.trim().toUpperCase());
      if (!o) throw new Error("No order matches that order number.");
      if (o.payment_status !== "paid") throw new Error("You can review an order once it has been paid.");
      if (!o.items.some((i) => i.sku === r.sku)) throw new Error("That item isn't in this order.");
      const all = KK.load("kk_reviews", []).filter((x) => !(x.order_number === o.order_number && x.sku === r.sku));
      all.unshift({ sku: r.sku, rating: r.rating, comment: r.comment || "", display_name: r.display_name || "Verified buyer", order_number: o.order_number, created_at: new Date().toISOString() });
      KK.save("kk_reviews", all);
      return { published: true };
    },

    async listReviews() {
      if (await KK.checkSqlServer()) {
        const data = await KK.api("/api/reviews").catch(() => ({ reviews: [] }));
        return data.reviews || [];
      }
      return KK.load("kk_reviews", []);
    },

    async listTestimonials() {
      if (await KK.checkSqlServer()) {
        const data = await KK.api("/api/testimonials").catch(() => ({ testimonials: [] }));
        return data.testimonials || [];
      }
      return KK.load("kk_feedback", []).filter((f) => f.consent_public && f.comment).slice(0, 12);
    },

    async uploadArtwork(file) {
      const safe = file.name.replace(/[^\w.\-]+/g, "_").slice(-80);
      if (await KK.checkSqlServer()) {
        const bytes = await file.arrayBuffer();
        const data = await KK.api("/api/artworks", {
          method: "POST",
          headers: { "Content-Type": file.type || "application/octet-stream", "X-File-Name": safe },
          body: bytes
        });
        return data.path;
      }
      return `${new Date().toISOString().slice(0, 10)}/${KK.refNo("ART")}-${safe}`;
    },

    async preflightServer(path, sku, scale) {
      if (!(await KK.checkSqlServer())) return null;
      const data = await KK.api("/api/preflight-artwork", { body: { path, sku, scale } }).catch(() => null);
      return data ? data.result : null;
    }
  };

  /* =====================================================================
     PRE-PRESS CHECK (in-browser instant check; server repeats on stored file)
     ===================================================================== */
  KK.preflight = (p, meta, scale) => {
    const checks = [];
    const printW = ((p.print_area_mm?.[0] || 100) * (scale || 60)) / 100;
    if (meta.vector) checks.push({ level: "ok", text: "Vector file — prints sharp at any size" });
    else if (meta.width) {
      const dpi = Math.round(meta.width / (printW / 25.4));
      checks.push(dpi >= 300 ? { level: "ok", text: `${dpi} dpi at ${Math.round(printW)} mm wide — sharp` }
        : dpi >= 150 ? { level: "warn", text: `${dpi} dpi at ${Math.round(printW)} mm wide — usable, may look slightly soft` }
        : { level: "fail", text: `Only ${dpi} dpi at ${Math.round(printW)} mm wide — will print blurry. Upload a vector or add RM 15 Artwork Touch-Up at checkout` });
      checks.push(meta.alpha ? { level: "ok", text: "Transparent background" } : { level: "warn", text: "No transparent background — the white box around the logo will print" });
    }
    if (meta.size > 20 * 1024 * 1024) checks.push({ level: "fail", text: "File over 20 MB" });
    const status = checks.some((c) => c.level === "fail") ? "fail" : checks.some((c) => c.level === "warn") ? "warn" : "pass";
    return { status, checks, dpi: meta.width && !meta.vector ? Math.round(meta.width / (printW / 25.4)) : null };
  };

  KK.imageMeta = async (file) => {
    const vector = /\.(svg|pdf|ai)$/i.test(file.name);
    if (vector) return { vector: true, size: file.size };
    const b = new Uint8Array(await file.slice(0, 256 * 1024).arrayBuffer());
    if (b[0] === 0x89 && b[1] === 0x50) {
      const dv = new DataView(b.buffer);
      return { width: dv.getUint32(16), height: dv.getUint32(20), alpha: b[25] === 4 || b[25] === 6, size: file.size };
    }
    if (b[0] === 0xff && b[1] === 0xd8) {
      for (let i = 2; i < b.length - 9;) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xc3) return { height: (b[i + 5] << 8) | b[i + 6], width: (b[i + 7] << 8) | b[i + 8], alpha: false, size: file.size };
        i += 2 + ((b[i + 2] << 8) | b[i + 3]);
      }
    }
    return { size: file.size };
  };

  /* =====================================================================
     INLINE SVG ILLUSTRATIONS — all 15 Eco Architecture shapes
     ===================================================================== */
  let uid = 0;
  const kraftDefs = (id) => `<defs>
    <filter id="f${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${id}"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8b483"/><stop offset="1" stop-color="#c49a66"/></linearGradient>
  </defs>`;
  const logoImg = (key, x, y, w, h, extra) => {
    const L = key && window.DEMO_LOGOS[key];
    return L ? `<image href="${L.src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" style="mix-blend-mode:multiply" opacity=".88" ${extra || ""}/>` : "";
  };

  KK.boxSVG = (logo, whiteSurface) => {
    const id = ++uid;
    const topC = whiteSurface ? "#faf8f4" : "#e2c193";
    const leftC = whiteSurface ? "#dfd9ce" : "#b48555";
    const rightC = whiteSurface ? "#efebe3" : `url(#g${id})`;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Mailer box">${kraftDefs(id)}
      <ellipse cx="200" cy="268" rx="165" ry="18" fill="#000" opacity=".12"/>
      <path d="M50 120 L200 165 L200 262 L50 214Z" fill="${leftC}"/>
      <path d="M200 165 L350 120 L350 214 L200 262Z" fill="${rightC}"/>
      <path d="M50 120 L200 75 L350 120 L200 165Z" fill="${topC}"/>
      ${whiteSurface ? "" : `<g filter="url(#f${id})"><path d="M50 120 L200 75 L350 120 L200 165Z M50 120 L200 165 L200 262 L50 214Z M200 165 L350 120 L350 214 L200 262Z" fill="#fff"/></g>`}
      <path d="M200 165 L350 120" stroke="${whiteSurface ? "#ffffff" : "#f1d9b4"}" stroke-width="2"/>
      ${logo ? `<g transform="matrix(1 -.3 0 1 0 0) translate(0 60)">${logoImg(logo, 222, 172, 110, 62)}</g>` : ""}
    </svg>`;
  };

  KK.rigidBoxSVG = (logo) => {
    const id = ++uid;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Recycled rigid gift box">${kraftDefs(id)}
      <ellipse cx="200" cy="268" rx="155" ry="16" fill="#000" opacity=".12"/>
      <path d="M65 155 L200 198 L200 258 L65 214Z" fill="#b89b78"/>
      <path d="M200 198 L335 155 L335 214 L200 258Z" fill="#cdb18e"/>
      <path d="M58 118 L200 72 L342 118 L200 164Z" fill="#f6f1e7"/>
      <path d="M58 118 L200 164 L200 202 L58 156Z" fill="#e5ddd0"/>
      <path d="M200 164 L342 118 L342 156 L200 202Z" fill="#efe9dd"/>
      ${logo ? `<g transform="matrix(1 -.3 0 1 0 0) translate(0 58)">${logoImg(logo, 165, 130, 86, 48, 'opacity=".55"')}</g>` : ""}
    </svg>`;
  };

  KK.sleeveSVG = (logo, surface) => {
    const id = ++uid;
    const bandFill = surface === "white" ? "#fbfaf6" : surface === "cotton" ? "#f4efe6" : surface === "seed" ? "#ece2cf" : "#c89f6b";
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Box belly band sleeve">${kraftDefs(id)}
      <ellipse cx="200" cy="268" rx="165" ry="18" fill="#000" opacity=".12"/>
      <path d="M50 120 L200 165 L200 262 L50 214Z" fill="#b48555"/>
      <path d="M200 165 L350 120 L350 214 L200 262Z" fill="url(#g${id})"/>
      <path d="M50 120 L200 75 L350 120 L200 165Z" fill="#e2c193"/>
      <path d="M135 95 L230 66 L310 91 L215 120Z" fill="${bandFill}" stroke="#b8ab96"/>
      <path d="M135 95 L215 120 L215 218 L135 190Z" fill="${bandFill}" opacity=".9"/>
      ${surface === "seed" ? `<circle cx="205" cy="92" r="2" fill="#6b7d4e"/><circle cx="235" cy="98" r="1.8" fill="#8b6b42"/><circle cx="222" cy="84" r="1.6" fill="#6b7d4e"/>` : ""}
      ${logo ? `<g transform="matrix(1 -.3 0 1 0 0) translate(0 55)">${logoImg(logo, 188, 92, 68, 38)}</g>` : ""}
    </svg>`;
  };

  KK.sampleKitSVG = () => {
    const id = ++uid;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Eco Unboxing Sample Kit">${kraftDefs(id)}
      <ellipse cx="200" cy="272" rx="175" ry="16" fill="#000" opacity=".12"/>
      <g transform="translate(-32 8) scale(.88)">
        <path d="M50 120 L200 165 L200 262 L50 214Z" fill="#b48555"/>
        <path d="M200 165 L350 120 L350 214 L200 262Z" fill="url(#g${id})"/>
        <path d="M50 120 L200 75 L350 120 L200 165Z" fill="#e2c193"/>
        <text x="202" y="132" font-family="Georgia,serif" font-size="16" font-weight="bold" fill="#1b1f1a" text-anchor="middle">SAMPLE KIT</text>
      </g>
      <g transform="rotate(8 320 185)"><rect x="255" y="140" width="118" height="82" rx="5" fill="#ece2cf" stroke="#cbbfa9"/><text x="314" y="185" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="#2f6b4a" text-anchor="middle">SEED SWATCH</text></g>
      <g transform="rotate(-4 308 215)"><rect x="245" y="175" width="122" height="78" rx="5" fill="#0f1d33"/><text x="306" y="212" font-family="Georgia,serif" font-size="16" fill="#f5ecdf" text-anchor="middle">RM 19 VOUCHER</text><text x="306" y="230" font-family="Arial,sans-serif" font-size="9" fill="#d9b98f" text-anchor="middle">FIRST ORDER CREDIT</text></g>
      <circle cx="68" cy="236" r="28" fill="url(#g${id})" stroke="#a98052"/>
    </svg>`;
  };

  KK.stickerSVG = (logo, rect) => {
    const id = ++uid;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Uncoated sticker sheet">${kraftDefs(id)}
      <rect x="70" y="40" width="260" height="220" rx="8" fill="#f6f1e8" stroke="#e0d5c2"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => {
        const cx = 120 + (i % 3) * 80, cy = 100 + Math.floor(i / 3) * 100;
        return rect
          ? `<rect x="${cx - 36}" y="${cy - 20}" width="72" height="40" rx="5" fill="#fbfaf6" stroke="#cfc6b6"/>${logoImg(logo, cx - 30, cy - 16, 60, 32)}`
          : `<circle cx="${cx}" cy="${cy}" r="34" fill="url(#g${id})"/><circle cx="${cx}" cy="${cy}" r="34" fill="#fff" filter="url(#f${id})"/>${logoImg(logo, cx - 28, cy - 16, 56, 32)}`;
      }).join("")}
    </svg>`;
  };

  KK.cardSVG = (logo, surface) => {
    const id = ++uid;
    const fill = surface === "seed" ? "#ece2cf" : surface === "cotton" ? "#f4efe6" : "#fbf8f2";
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Thank-you card">${kraftDefs(id)}
      <ellipse cx="205" cy="262" rx="140" ry="12" fill="#000" opacity=".1"/>
      <g transform="rotate(-6 200 150)"><rect x="80" y="60" width="240" height="170" rx="4" fill="${fill}" stroke="#dfd4c2"/>
      ${surface === "seed" ? `<circle cx="105" cy="85" r="2.2" fill="#6b7d4e"/><circle cx="290" cy="195" r="2" fill="#8b6b42"/><circle cx="130" cy="205" r="1.8" fill="#6b7d4e"/>` : ""}
      ${logoImg(logo, 150, 80, 100, 56)}
      <text x="200" y="175" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#2a2420" text-anchor="middle">Thank you!</text>
      <path d="M150 195h100" stroke="#cbbfa9"/></g>
    </svg>`;
  };

  KK.tagSVG = (logo, surface) => {
    const id = ++uid;
    const isCotton = surface === "cotton";
    const tag = (x, r) => `<g transform="rotate(${r} ${x + 45} 150)">
      <path d="M${x} 70 h90 v170 h-90z" fill="${isCotton ? "#f4efe6" : `url(#g${id})`}" stroke="${isCotton ? "#d8cebe" : "none"}"/>
      ${isCotton ? "" : `<path d="M${x} 70 h90 v170 h-90z" fill="#fff" filter="url(#f${id})"/>`}
      <circle cx="${x + 45}" cy="92" r="7" fill="#efe9df" stroke="#9c7446"/>
      ${logoImg(logo, x + 8, 130, 74, 44)}<path d="M${x + 20} 205h50" stroke="#9c7446" opacity=".6"/></g>`;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Apparel hang tags">${kraftDefs(id)}
      <ellipse cx="200" cy="262" rx="140" ry="12" fill="#000" opacity=".1"/>
      <path d="M200 20 C190 50 170 60 165 92 M200 20 C215 50 235 60 240 92" stroke="${isCotton ? "#cfc4b0" : "#8b6d45"}" stroke-width="2.5" fill="none"/>
      ${tag(110, -8)}${tag(200, 7)}</svg>`;
  };

  KK.mailerBagSVG = (logo) => {
    const id = ++uid;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Rigid kraft mailer">${kraftDefs(id)}
      <ellipse cx="200" cy="276" rx="130" ry="12" fill="#000" opacity=".12"/>
      <g transform="rotate(-4 200 150)"><rect x="95" y="25" width="210" height="245" rx="4" fill="url(#g${id})"/><rect x="95" y="25" width="210" height="245" rx="4" fill="#fff" filter="url(#f${id})"/>
      <path d="M95 25 h210 v38 h-210z" fill="#b48555" opacity=".55"/><path d="M95 63 h210" stroke="#9c7446" stroke-dasharray="6 4"/>
      ${logoImg(logo, 125, 115, 150, 90)}</g></svg>`;
  };

  KK.carryBagSVG = (logo, cottonRibbon) => {
    const id = ++uid;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Kraft carry bag">${kraftDefs(id)}
      <ellipse cx="200" cy="276" rx="140" ry="12" fill="#000" opacity=".12"/>
      <path d="M160 92 C160 30 225 30 225 92" stroke="${cottonRibbon ? "#efe8d8" : "#8a6238"}" stroke-width="${cottonRibbon ? 9 : 7}" fill="none" stroke-linecap="round"/>
      <path d="M115 90 L265 90 L265 270 L115 270Z" fill="url(#g${id})"/>
      <path d="M265 90 L305 78 L305 255 L265 270Z" fill="#b48555"/>
      <path d="M115 90 L265 90 L305 78 L155 78Z" fill="#7a5230"/>
      <g filter="url(#f${id})"><path d="M115 90 L265 90 L265 270 L115 270Z M265 90 L305 78 L305 255 L265 270Z" fill="#fff"/></g>
      <path d="M115 112 h150" stroke="#9c7446" opacity=".5"/>
      ${logoImg(logo, 130, 145, 120, 72)}</svg>`;
  };

  KK.dustBagSVG = (logo) => {
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Organic cotton dust bag">
      <ellipse cx="200" cy="272" rx="115" ry="11" fill="#000" opacity=".1"/>
      <path d="M115 62 C78 65 72 95 112 88 M285 62 C322 65 328 95 288 88" stroke="#cfc3ad" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M122 45 Q200 52 278 45 L292 252 Q200 264 108 252 Z" fill="#f3ede1" stroke="#dcd2c0" stroke-width="2"/>
      <path d="M118 72 Q200 80 282 72" stroke="#bfb29b" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
      ${logoImg(logo, 138, 120, 124, 74)}</svg>`;
  };

  KK.pouchSVG = (logo) => {
    const id = ++uid;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Certified compostable stand-up pouch">${kraftDefs(id)}
      <ellipse cx="200" cy="274" rx="115" ry="12" fill="#000" opacity=".12"/>
      <path d="M118 32 L282 32 L296 264 Q200 274 104 264 Z" fill="url(#g${id})"/>
      <path d="M118 32 L282 32 L296 264 Q200 274 104 264 Z" fill="#fff" filter="url(#f${id})"/>
      <path d="M118 62 L282 62" stroke="#7a5230" stroke-width="3"/>
      <path d="M140 265 Q200 230 260 265" stroke="#8a6238" stroke-width="1.5" fill="none"/>
      <rect x="135" y="232" width="130" height="18" rx="9" fill="#2f6b4a" opacity=".88"/>
      <text x="200" y="244" font-family="Arial,sans-serif" font-size="8.5" font-weight="bold" fill="#fff" text-anchor="middle">TUV / EN13432 COMPOSTABLE</text>
      ${logoImg(logo, 135, 108, 130, 78)}</svg>`;
  };

  KK.honeycombSVG = () => {
    const id = ++uid;
    let cells = "";
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const x = 148 + c * 34 + (r % 2) * 17, y = 152 + r * 26;
        cells += `<polygon points="${x},${y - 10} ${x + 12},${y - 3} ${x + 12},${y + 5} ${x},${y + 12} ${x - 12},${y + 5} ${x - 12},${y - 3}" fill="#ece8e1" stroke="#9c7446" stroke-width="1.2"/>`;
      }
    }
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Honeycomb kraft cushion roll">${kraftDefs(id)}
      <ellipse cx="205" cy="266" rx="165" ry="14" fill="#000" opacity=".12"/>
      <rect x="52" y="70" width="110" height="175" rx="52" fill="url(#g${id})" stroke="#9c7446"/>
      <ellipse cx="107" cy="108" rx="54" ry="20" fill="#b48555"/><ellipse cx="107" cy="108" rx="22" ry="8" fill="#6b4a26"/>
      <path d="M132 135 L355 135 L368 258 L140 258 Z" fill="url(#g${id})"/>
      ${cells}
    </svg>`;
  };

  KK.tissueSVG = (logo) => {
    const L = logo && window.DEMO_LOGOS[logo];
    let rep = "";
    if (L) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) rep += logoImg(logo, 70 + x * 68 + (y % 2) * 34, 40 + y * 56, 46, 26, 'opacity=".55"');
    return `<svg viewBox="0 0 400 300" role="img" aria-label="FSC tissue paper">
      <path d="M60 40 Q200 20 345 45 L355 255 Q200 280 50 250Z" fill="#fbfbf8" stroke="#e6e2da"/>
      ${rep}
      <path d="M60 40 Q140 120 50 250" stroke="#ebe7df" fill="none"/><path d="M200 30 Q240 150 200 268" stroke="#efebe4" fill="none"/></svg>`;
  };

  KK.tapeSVG = (logo) => {
    const id = ++uid;
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Kraft paper tape roll">${kraftDefs(id)}
      <ellipse cx="200" cy="262" rx="150" ry="14" fill="#000" opacity=".12"/>
      <path d="M200 175 L370 175 L370 225 L200 225Z" fill="url(#g${id})"/><path d="M200 175 L370 175 L370 225 L200 225Z" fill="#fff" filter="url(#f${id})"/>
      ${logoImg(logo, 255, 180, 70, 40)}
      <ellipse cx="160" cy="150" rx="105" ry="105" fill="#b48555"/><ellipse cx="160" cy="150" rx="105" ry="105" fill="#fff" filter="url(#f${id})"/>
      <ellipse cx="160" cy="150" rx="92" ry="92" fill="none" stroke="#9c7446" opacity=".35"/>
      <ellipse cx="160" cy="150" rx="45" ry="45" fill="#efe9df" stroke="#8a6238" stroke-width="5"/>
      ${logoImg(logo, 112, 70, 96, 30)}</svg>`;
  };

  KK.tuckBoxSVG = (logo) => {
    return `<svg viewBox="0 0 400 300" role="img" aria-label="FSC Paperboard Folding Carton">
      <ellipse cx="200" cy="272" rx="110" ry="12" fill="#000" opacity=".1"/>
      <path d="M135 58 L235 44 L282 62 L182 78Z" fill="#faf8f3" stroke="#d5cec1"/>
      <path d="M135 58 L182 78 L182 262 L135 240Z" fill="#e9e3d8" stroke="#d5cec1"/>
      <path d="M182 78 L282 62 L282 246 L182 262Z" fill="#fbf9f5" stroke="#d5cec1"/>
      <path d="M182 94 L282 78" stroke="#d5cec1" stroke-width="1.5"/>
      ${logo ? `<g transform="matrix(1 -.16 0 1 0 36)">${logoImg(logo, 192, 118, 78, 52)}</g>` : ""}
    </svg>`;
  };

  KK.productSVG = (p, logo) => {
    if (!p) return "";
    switch (p.shape) {
      case "samplekit": return KK.sampleKitSVG();
      case "rigidbox": return KK.rigidBoxSVG(logo);
      case "tuckbox": return KK.tuckBoxSVG(logo);
      case "sleeve": return KK.sleeveSVG(logo, p.surface);
      case "round": return KK.stickerSVG(logo, false);
      case "rect": return KK.stickerSVG(logo, true);
      case "card": return KK.cardSVG(logo, p.surface);
      case "tag": return KK.tagSVG(logo, p.surface);
      case "mailerbag": return KK.mailerBagSVG(logo);
      case "carrybag": return KK.carryBagSVG(logo, false);
      case "dustbag": return KK.dustBagSVG(logo);
      case "pouch": return KK.pouchSVG(logo);
      case "honeycomb": return KK.honeycombSVG();
      case "tissue": return KK.tissueSVG(logo);
      case "tape": return KK.tapeSVG(logo);
      default: return KK.boxSVG(logo, p.surface === "white");
    }
  };

  KK.productPic = (p, logo) => {
    if (!p) return "";
    const R = window.RENDERS || {};
    const src = R[logo ? `${p.sku}@${logo}` : p.sku] || (!logo && R[p.sku]);
    if (!src) return KK.productSVG(p, logo);
    const L = logo && window.DEMO_LOGOS[logo];
    const alt = `${p.title}${L ? " printed with the " + L.name + " sample logo" : ", plain"}`;
    return `<img src="${src}" alt="${alt.replace(/"/g, "&quot;")}" class="h-full w-full object-cover" loading="lazy" decoding="async" width="960" height="719">`;
  };

  KK.stars = (avg, size) => {
    const px = size || 16;
    let out = "";
    for (let i = 1; i <= 5; i++) {
      const fill = Math.max(0, Math.min(1, avg - (i - 1)));
      const id = "st" + (++uid);
      out += `<svg width="${px}" height="${px}" viewBox="0 0 20 20" aria-hidden="true"><defs><linearGradient id="${id}"><stop offset="${fill * 100}%" stop-color="#e8a317"/><stop offset="${fill * 100}%" stop-color="#d9d3c7"/></linearGradient></defs><path fill="url(#${id})" d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"/></svg>`;
    }
    return `<span class="inline-flex items-center gap-px align-middle" role="img" aria-label="${avg.toFixed(1)} out of 5 stars">${out}</span>`;
  };
  KK.isNew = (p) => p.added_on && Date.now() - new Date(p.added_on).getTime() < 45 * 864e5;
  KK.typeLabel = (p) => ({
    mailer_box: "Corrugated Mailer Box",
    mailer_bag: "Water-Resistant Mailer Bag",
    folding_carton: "FSC Folding Carton",
    tape: "Kraft Paper Tape",
    filler_paper: "Kraft Filler Paper",
    eco_sticker: "Eco Paper Sticker",
    thankyou_card: "Thank-You Card",
    sample_pack: "Sample Kit",
    bundle: "Seller Bundle"
  }[p && p.family] || "Eco Packaging");

  KK.inkLabel = (id) => ((window.INK_COLORS || []).find((c) => c.id === id) || {}).label || (id === "white" ? "Opaque White" : "Charcoal Black");
  KK.inkFilterClass = (id) => ({ white: "ink-white", navy: "ink-navy", forest: "ink-forest", rust: "ink-rust" }[id] || "ink-dark");
  KK.inkTextClass = (id) => ({ white: "ink-white-text", navy: "ink-navy-text", forest: "ink-forest-text", rust: "ink-rust-text" }[id] || "ink-dark-text");

  const I18N = {
    en: { about: "About", products: "Products", prices: "Price List", track: "Track Order", contact: "Contact Us", cta_sub: "Free West MY shipping from RM 300 (up to 15 kg) · Gang-run eco packaging · Mon–Fri 9am–6pm MYT" },
    bm: { about: "Tentang Kami", products: "Produk", prices: "Senarai Harga", track: "Jejak Pesanan", contact: "Hubungi Kami", cta_sub: "Penghantaran percuma Semenanjung dari RM 300 (hingga 15 kg) · Bebas plastik · Isn–Jum 9pg–6ptg MYT" },
    zh: { about: "关于我们", products: "产品", prices: "价格表", track: "查询订单", contact: "联系我们", cta_sub: "西马满 RM 300 免运费 (限 15 kg) · 无塑环保拼版包装 · 周一至五 9am–6pm MYT" }
  };
  KK.t = (k) => {
    const lang = (window.Alpine && Alpine.store("lang") && Alpine.store("lang").code) || KK.load("kk_lang", "en");
    return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
  };

  /* =====================================================================
     ALPINE: stores + shared components
     ===================================================================== */
  document.addEventListener("alpine:init", () => {
    Alpine.store("sys", { demo: KK.demo });
    Alpine.store("lang", {
      code: KK.load("kk_lang", "en"),
      set(c) { this.code = ["en", "bm", "zh"].includes(c) ? c : "en"; KK.save("kk_lang", this.code); },
      t(k) { return (I18N[this.code] && I18N[this.code][k]) || I18N.en[k] || k; }
    });
    Alpine.store("pdpa", {
      ok: !!KK.load("kk_pdpa_ok", false),
      accept() { this.ok = true; KK.save("kk_pdpa_ok", true); }
    });
    KK.checkSqlServer().then((live) => { Alpine.store("sys").demo = !live; });

    const cleanCart = KK.load("kk_cart", []).filter((i) => i && KK.product(i.sku));
    KK.save("kk_cart", cleanCart);

    Alpine.store("cart", {
      items: cleanCart,
      open: false,
      toast: "",
      persist() { KK.save("kk_cart", this.items); },
      add(item) {
        const p = KK.product(item.sku);
        if (!p) return;
        item.qty = Math.max(p.moq, parseInt(item.qty, 10) || p.moq);
        item.mode = KK.normMode(p, item.mode);
        item.key = item.key || KK.refNo("L");
        this.items.push(item);
        this.persist();
        this.flash(`Added ${item.qty} × ${p.title}`);
      },
      hasSku(sku) { return this.items.some((i) => i.sku === sku); },
      quickAdd(sku) {
        const p = KK.product(sku);
        if (!p) return;
        const hit = this.items.find((i) => i.sku === sku && !KK.isPrinted(i.mode));
        if (hit) {
          hit.qty = hit.qty + p.moq;
          this.persist();
          this.flash(`Updated ${p.title} to ${hit.qty} pcs`);
          return;
        }
        this.add({ sku: p.sku, qty: p.moq, mode: KK.normMode(p, "plain"), turnaround: "standard" });
      },
      remove(key) { this.items = this.items.filter((i) => i.key !== key); this.persist(); },
      setQty(key, q) {
        const it = this.items.find((i) => i.key === key);
        if (!it) return;
        const p = KK.product(it.sku);
        if (!p) return;
        it.qty = Math.max(p.moq, parseInt(q, 10) || p.moq);
        this.persist();
      },
      clear() { this.items = []; this.persist(); },
      flash(msg) { this.toast = msg; clearTimeout(this._t); this._t = setTimeout(() => (this.toast = ""), 2600); },
      get priced() { return KK.priceItems(this.items); },
      get count() { return this.items.length; },
      get subtotal() { return this.priced.subtotal; },
      get freeLeft() { return Math.max(0, C.shipping.freeWestThresholdSen - this.subtotal); },
      get freePct() { return Math.min(100, Math.round((this.subtotal / C.shipping.freeWestThresholdSen) * 100)); }
    });

    Alpine.store("social", {
      reviews: [], testimonials: [], loaded: false,
      async load() {
        const [r, t] = await Promise.all([KK.db.listReviews().catch(() => []), KK.db.listTestimonials().catch(() => [])]);
        const seed = window.SEED_REVIEWS || [];
        this.reviews = (r && r.length) ? r.concat(seed) : seed;
        this.testimonials = t || [];
        this.loaded = true;
      },
      stats(sku) {
        const rs = this.reviews.filter((r) => r.sku === sku);
        return { count: rs.length, avg: rs.length ? rs.reduce((a, r) => a + r.rating, 0) / rs.length : 0 };
      },
      for(sku) { return this.reviews.filter((r) => r.sku === sku); }
    });
    Alpine.store("social").load();

    Alpine.store("wish", {
      items: KK.load("kk_wish", []).filter((s) => KK.product(s)),
      open: false,
      has(sku) { return this.items.includes(sku); },
      toggle(sku) {
        this.items = this.has(sku) ? this.items.filter((x) => x !== sku) : [sku, ...this.items].slice(0, 40);
        KK.save("kk_wish", this.items);
        Alpine.store("cart").flash(this.has(sku) ? "Saved to your list" : "Removed from your list");
      },
      get count() { return this.items.length; }
    });

    Alpine.store("ui", {
      search: false, q: "", quick: null,
      openSearch() {
        this.search = true; this.q = "";
        let tries = 0;
        const go = () => { const el = document.getElementById("kk-search"); if (el && el.offsetParent) el.focus(); if (document.activeElement !== el && ++tries < 12) setTimeout(go, 40); };
        Alpine.nextTick(go);
      },
      get results() {
        const terms = this.q.toLowerCase().split(/\s+/).filter(Boolean);
        if (!terms.length) return [];
        const cat = {
          mailer_box: "corrugated mailer box kraft e-flute b-flute",
          mailer_bag: "water resistant kraft paper mailer bag apparel",
          folding_carton: "fsc paperboard folding carton cosmetic supplement food",
          accessory: "paper tape honeycomb filler cushion sticker thank you card thermal label waybill",
          bundle: "sample pack swatch kit bundle starter beauty apparel"
        };
        return window.CATALOG.filter((p) => {
          const hay = [p.title, p.sku, p.fits_guide, p.material_spec, KK.typeLabel(p), cat[p.category], p.industries.join(" ")].join(" ").toLowerCase();
          return terms.every((t) => hay.includes(t));
        }).slice(0, 8);
      },
      get qp() { return this.quick ? KK.product(this.quick) : null; }
    });

    Alpine.data("feedbackBox", () => ({
      channel: "", rating: 0, comment: "", consent: false, name: "", sent: false, busy: false, err: "",
      channels: ["Shopee", "TikTok Shop", "Instagram", "Other"],
      async submit() {
        if (!this.rating) { this.err = "Tap a rating from 1 to 5 first."; return; }
        this.busy = true; this.err = "";
        try {
          await KK.db.saveFeedback({
            seller_channel: this.channel || null, ease_rating: this.rating, comment: this.comment.slice(0, 1000) || null, context_ref: KK.lastRef || null,
            consent_public: !!(this.consent && this.comment.trim()), display_name: this.consent ? this.name.trim().slice(0, 60) || null : null
          });
          if (this.consent) Alpine.store("social").load();
          this.sent = true;
        } catch (e) { this.err = "Couldn't save — please try again."; }
        this.busy = false;
      }
    }));
  });

  /* ---------- shared chrome injected before Alpine starts ---------- */
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\?.*$/, "") || "index.html";
  const isHome = page === "index.html";
  const logoMark = `<svg viewBox="0 0 40 40" class="h-9 w-9 shrink-0" aria-hidden="true"><path d="M5 18 L20 26 L20 37 L5 29 Z" fill="#c49a66"/><path d="M20 26 L35 18 L35 29 L20 37 Z" fill="currentColor" opacity=".92"/><path d="M5 18 L20 10 L35 18 L20 26 Z" fill="currentColor" opacity=".68"/><path d="M12.5 14 L27.5 22" stroke="#faf8f4" stroke-width="1.4" stroke-linecap="round" opacity=".8"/><path d="M20 16.5 C20 8.5 27 4 34 4.5 C33.2 11.5 28 17 20 16.5 Z" fill="#2f6b4a"/><path d="M20 16.5 C19.4 10.5 14.8 7 10 7.5 C10.6 12.8 14.5 16.5 20 16.5 Z" fill="#5f6e58"/></svg>`;
  const brandLockup = `<span class="flex items-center gap-2.5">${logoMark}<span class="leading-none"><span class="block font-display text-[21px] tracking-[.02em]">${C.brand}</span><span class="mt-1 block text-[9.5px] font-bold uppercase tracking-[.32em] opacity-70">Eco packaging</span></span></span>`;
  const icon = {
    search: `<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7.5-4.6-9.2-9.4C1.6 7.2 3.9 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.3 0 5.6 3.2 4.4 6.6C19.5 15.4 12 20 12 20z"/></svg>`,
    bag: `<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`
  };
  KK.icon = icon;
  const GROUPS = window.PRODUCT_GROUPS || [];
  const header = document.getElementById("site-header");
  if (header) header.outerHTML = `
  <header class="sticky top-0 z-40 border-b border-[#d4e3e6] bg-[#eaf3f4] text-[#15465b] no-print"
    x-data="{ menu: false, mega: false, mobProducts: false, activeGroup: 'popular', groups: window.PRODUCT_GROUPS || [] }"
    @mouseleave="mega=false" @click.outside="mega=false; menu=false"
    @keydown.escape.window="menu=false; mega=false"
    @keydown.window="if ($event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { $event.preventDefault(); $store.ui.openSearch(); }">
    <div class="bg-[#0f1d33] px-4 py-1.5 text-[#f5ecdf]">
      <div class="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 text-[12px]">
        <span x-text="$store.lang.t('cta_sub')">Free West MY shipping from RM 300 · Plastic-free packaging · Mon–Fri 9am–6pm MYT</span>
        <div class="flex items-center gap-1" role="group" aria-label="Language">
          <template x-for="lg in [{c:'en',l:'EN'},{c:'bm',l:'BM'},{c:'zh',l:'中文'}]" :key="lg.c">
            <button type="button" class="rounded px-2 py-0.5 text-[11px] font-bold transition" :class="$store.lang.code===lg.c ? 'bg-[#f5ecdf] text-[#0f1d33]' : 'text-[#f5ecdf]/70 hover:text-white'" @click="$store.lang.set(lg.c)" x-text="lg.l"></button>
          </template>
        </div>
      </div>
    </div>
    <div class="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-5 py-3">
      <a href="index.html" class="shrink-0 text-[#15465b]" aria-label="${C.brand} home">${brandLockup}</a>
      <nav class="hidden items-center gap-7 text-[15px] font-medium text-[#15465b] lg:flex" aria-label="Main">
        <a href="about.html" class="py-2 transition-colors hover:text-[#247396] ${page === "about.html" ? "font-semibold text-[#247396]" : ""}" x-text="$store.lang.t('about')">About</a>
        <button type="button" class="flex items-center gap-1 py-2 transition-colors hover:text-[#247396]" :class="mega || '${page}'==='products.html' ? 'text-[#247396] font-semibold' : ''" :aria-expanded="mega" aria-controls="mega-products" @mouseenter="mega=true" @click="mega=!mega">
          <span x-text="$store.lang.t('products')">Products</span>
          <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 transition-transform" :class="mega && 'rotate-180'" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <a href="products.html#price-list" class="py-2 transition-colors hover:text-[#247396]" x-text="$store.lang.t('prices')">Price List</a>
        <a href="track.html" class="py-2 transition-colors hover:text-[#247396] ${page === "track.html" ? "font-semibold text-[#247396]" : ""}" x-text="$store.lang.t('track')">Track Order</a>
        <a href="custom.html" class="py-2 transition-colors hover:text-[#247396] ${page === "custom.html" ? "font-semibold text-[#247396]" : ""}" x-text="$store.lang.t('contact')">Contact Us</a>
      </nav>
      <div class="flex items-center gap-1 text-[#15465b]">
        <button type="button" class="round-btn hover:bg-[#15465b]/10" @click="$store.ui.openSearch()" aria-label="Search products (press /)">${icon.search}</button>
        <button type="button" class="round-btn relative hover:bg-[#15465b]/10" @click="$store.wish.open=true" aria-label="Saved items">${icon.heart}<span x-show="$store.wish.count" x-text="$store.wish.count" class="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#15465b] px-1 text-[10.5px] font-bold text-[#eaf3f4]" style="display:none"></span></button>
        <button type="button" class="round-btn relative hover:bg-[#15465b]/10" @click="$store.cart.open=true" aria-label="Open cart">${icon.bag}<span x-show="$store.cart.count" x-text="$store.cart.count" class="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#15465b] px-1 text-[10.5px] font-bold text-[#eaf3f4]" style="display:none"></span></button>
        <button type="button" class="round-btn border border-[#15465b]/25 lg:!hidden" @click="menu=!menu" :aria-expanded="menu" aria-controls="mobile-menu" aria-label="Menu">
          <svg x-show="!menu" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h16M4 16h16"/></svg>
          <svg x-show="menu" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" style="display:none"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
    </div>

    <!-- Full-width Products dropdown (under header bar) -->
    <div id="mega-products" x-show="mega" x-transition.opacity.duration.120ms style="display:none"
      class="absolute inset-x-0 top-full z-50 border-b border-black/10 bg-white text-ink shadow-[0_22px_45px_-20px_rgba(15,29,51,.25)]">
      <div class="border-b border-[#e2e6ec] bg-[#f2f4f7]">
        <div class="mx-auto flex max-w-[1320px] items-center justify-between gap-1 overflow-x-auto px-4">
          <template x-for="g in groups" :key="g.id">
            <button type="button"
              class="shrink-0 whitespace-nowrap border-b-2 px-2.5 py-3.5 text-[13px] font-semibold transition-colors"
              :class="activeGroup===g.id ? 'border-[#1b1f1a] text-[#247396]' : 'border-transparent text-[#1b1f1a] hover:text-[#247396]'"
              @mouseenter="activeGroup=g.id" @click="activeGroup=g.id" x-text="g.label"></button>
          </template>
        </div>
      </div>
      <div class="mx-auto max-w-[1320px] px-8 py-7">
        <div class="grid grid-cols-1 gap-x-10 gap-y-3.5 sm:grid-cols-2 md:grid-cols-4">
          <template x-for="it in (groups.find(x => x.id === activeGroup) || groups[0] || { items: [] }).items" :key="it.code + '-' + it.label">
            <a :href="it.href" @click="mega=false" class="block text-[14.5px] leading-snug text-[#6b7580] transition-colors hover:text-[#15465b]" x-text="it.label"></a>
          </template>
        </div>
        <div class="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-4 text-[13px]">
          <span class="text-ink/55">100% plastic-free eco packaging · grouped by product type · from 50 pieces</span>
          <a :href="activeGroup==='popular' ? 'products.html#catalog' : 'products.html#' + activeGroup" @click="mega=false" class="font-semibold text-[#247396] hover:underline">View all products in this category →</a>
        </div>
      </div>
    </div>

    <nav id="mobile-menu" x-show="menu" x-transition.opacity class="max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-[#15465b]/10 bg-[#eaf3f4] px-5 pb-6 pt-3 text-[#15465b] lg:hidden" style="display:none" aria-label="Mobile">
      <a href="about.html" @click="menu=false" class="flex min-h-[48px] items-center justify-between border-b border-[#15465b]/10 text-[16px] font-medium" x-text="$store.lang.t('about')">About</a>
      <button type="button" class="flex min-h-[48px] w-full items-center justify-between border-b border-[#15465b]/10 text-[16px] font-semibold" @click="mobProducts=!mobProducts">
        <span x-text="$store.lang.t('products')">Products</span><span x-text="mobProducts ? '−' : '+'"></span>
      </button>
      <div x-show="mobProducts" class="space-y-3 border-b border-[#15465b]/10 py-3 pl-2">
        <template x-for="g in groups.filter(x => x.id !== 'popular')" :key="g.id">
          <div>
            <a :href="'products.html#' + g.id" @click="menu=false" class="block text-[13px] font-bold text-[#247396]" x-text="g.label"></a>
            <div class="mt-1 grid grid-cols-1 gap-1 pl-2">
              <template x-for="it in g.items" :key="it.code">
                <a :href="it.href" @click="menu=false" class="py-0.5 text-[13.5px] text-[#4b5c66]" x-text="it.label"></a>
              </template>
            </div>
          </div>
        </template>
      </div>
      <a href="products.html#price-list" @click="menu=false" class="flex min-h-[48px] items-center justify-between border-b border-[#15465b]/10 text-[16px] font-medium" x-text="$store.lang.t('prices')">Price List</a>
      <a href="track.html" @click="menu=false" class="flex min-h-[48px] items-center justify-between border-b border-[#15465b]/10 text-[16px] font-medium" x-text="$store.lang.t('track')">Track Order</a>
      <a href="custom.html" @click="menu=false" class="flex min-h-[48px] items-center justify-between text-[16px] font-medium" x-text="$store.lang.t('contact')">Contact Us</a>
    </nav>
  </header>`;

  const footer = document.getElementById("site-footer");
  if (footer) footer.outerHTML = `
  <footer class="no-print mt-20 rounded-t-[36px] bg-navy text-cream/75" x-data="{ subVal: '', subDone: false, subMsg: '', subscribe() { if (!this.subVal.trim()) return; const list = KK.load('kk_newsletter', []); list.unshift({ contact: this.subVal.trim(), at: new Date().toISOString() }); KK.save('kk_newsletter', list.slice(0,20)); this.subDone = true; this.subMsg = 'Subscribed! We will share seasonal stock & packaging updates.'; this.subVal = ''; } }">
    <div class="mx-auto grid max-w-[1320px] gap-10 px-5 pb-10 pt-16 md:grid-cols-[1.4fr_1fr_1fr_1.15fr]">
      <div><a href="index.html" class="text-cream">${brandLockup}</a>
        <p class="mt-5 max-w-xs text-[15px] leading-relaxed">${C.tagline}. 100% plastic-free mono-material packaging produced in Malaysia.</p>
        <p class="mt-3 text-[13px] text-cream/55">Support hours: Mon–Fri, 9:00 AM – 6:00 PM MYT</p>
        <a href="${KK.waLink("Hi! I have a question about TerraPack eco packaging.")}" class="pill pill-light mt-5">WhatsApp us <span class="chip">${icon.arrow}</span></a></div>
      <div class="text-[14px]"><p class="mb-3 text-[11px] font-bold uppercase tracking-[.22em] text-gold">Shop</p>
        ${GROUPS.filter((g) => g.id !== "popular").map((g) => `<a class="block py-1 hover:text-cream" href="products.html#${g.id}">${g.label}</a>`).join("")}
        <a class="block py-1 hover:text-cream" href="products.html#price-list">Boxes Price List</a></div>
      <div class="text-[14px]"><p class="mb-3 text-[11px] font-bold uppercase tracking-[.22em] text-gold">Company &amp; Help</p>
        <a class="block py-1 hover:text-cream" href="about.html">About Us</a>
        <a class="block py-1 hover:text-cream" href="track.html">Track Order</a>
        <a class="block py-1 hover:text-cream" href="custom.html">Custom &amp; Bulk Quote</a>
        <a class="block py-1 hover:text-cream" href="checkout.html#reorder">Quick Reorder</a>
        <a class="block py-1 hover:text-cream" href="checkout.html#review">Review an Order</a>
        <a class="block py-1 hover:text-cream" href="index.html#faq">FAQ</a>
        <a class="block py-1 hover:text-cream" href="policies.html#shipping">Shipping Policy</a>
        <a class="block py-1 hover:text-cream" href="policies.html#refund">Refund &amp; Reprint</a>
        <a class="block py-1 hover:text-cream" href="policies.html#privacy">Privacy (PDPA)</a>
        <a class="block py-1 hover:text-cream" href="policies.html#terms">Terms of Service</a></div>
      <div class="text-[14px]"><p class="mb-3 text-[11px] font-bold uppercase tracking-[.22em] text-gold">Seller Updates</p>
        <p class="text-[13.5px] leading-relaxed text-cream/65">Get restock alerts, seasonal packaging guides &amp; new size launches.</p>
        <form class="mt-3 flex flex-col gap-2" @submit.prevent="subscribe()" x-show="!subDone">
          <input type="text" x-model="subVal" placeholder="Email or WhatsApp no." class="h-11 rounded-xl border border-white/20 bg-white/10 px-3 text-[14px] text-cream placeholder:text-cream/45 outline-none focus:border-gold">
          <button type="submit" class="h-10 rounded-full bg-cream text-[13px] font-bold text-navy hover:bg-gold">Join updates</button>
        </form>
        <p class="mt-3 rounded-xl bg-white/10 p-3 text-[13px] text-gold" x-show="subDone" x-text="subMsg"></p>
        <div class="mt-5 flex flex-wrap gap-1.5 text-[11px] font-bold">
          <span class="rounded bg-white/10 px-2 py-1 text-cream/85">FPX</span>
          <span class="rounded bg-white/10 px-2 py-1 text-cream/85">Visa / MC</span>
          <span class="rounded bg-white/10 px-2 py-1 text-cream/85">DuitNow</span>
          <span class="rounded bg-white/10 px-2 py-1 text-cream/85">GrabPay</span>
          <span class="rounded bg-white/10 px-2 py-1 text-cream/85">TnG eWallet</span>
          <span class="rounded bg-white/10 px-2 py-1 text-gold">SSL Secure</span>
        </div></div>
    </div>
    <div class="border-t border-white/10 px-5 py-5 text-center text-[12.5px] text-cream/55">© ${new Date().getFullYear()} TerraPack · All rights reserved · <a class="hover:text-cream" href="policies.html#privacy">PDPA Privacy</a> · <a class="hover:text-cream" href="policies.html#terms">Terms</a> · <a class="hover:text-cream" href="credits.html">Credits</a></div>
  </footer>
  <a href="${KK.waLink("Hi! I have a question about TerraPack packaging.")}" target="_blank" rel="noopener" class="wa-fab no-print" aria-label="Chat with us on WhatsApp">
    <svg viewBox="0 0 24 24" class="h-5 w-5 shrink-0 fill-current" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.44 15.1L2 22l5.05-1.55A9.9 9.9 0 1 0 12.04 2zm5.8 14.1c-.24.68-1.42 1.3-1.97 1.37-.5.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.08 1.32 2.38 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.4z"/></svg>
    <span class="wa-fab-txt">Chat · 9am–6pm MYT</span>
  </a>
  <div x-data x-show="!$store.pdpa.ok" style="display:none" class="pdpa-bar no-print">
    <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/15 bg-white p-4 text-[13.5px] shadow-xl">
      <p class="flex-1 text-ink/75">We use essential storage to keep your cart, language &amp; order drafts. See our <a href="policies.html#privacy" class="font-semibold text-[#247396] underline">PDPA Privacy Policy</a>.</p>
      <button type="button" class="shrink-0 rounded-full bg-navy px-4 py-2 text-[12.5px] font-bold text-cream" @click="$store.pdpa.accept()">Accept</button>
    </div>
  </div>`;

  const drawer = document.getElementById("cart-drawer");
  if (drawer) drawer.outerHTML = `
  <div x-data class="no-print">
    <div x-show="$store.cart.open" x-transition.opacity class="fixed inset-0 z-50 bg-ink/40" @click="$store.cart.open=false" style="display:none"></div>
    <aside x-show="$store.cart.open" x-transition:enter="transition duration-200" x-transition:enter-start="translate-x-full" x-transition:leave="transition duration-150" x-transition:leave-end="translate-x-full"
      class="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream shadow-2xl" style="display:none" @keydown.escape.window="$store.cart.open=false" aria-label="Cart">
      <div class="flex items-center justify-between border-b border-ink/10 px-5 py-4">
        <h2 class="font-display text-2xl">Your <span class="serif-it">cart</span></h2>
        <button class="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5" @click="$store.cart.open=false" aria-label="Close cart"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="border-b border-ink/10 bg-kraftlt px-5 py-3 text-[15px]">
        <template x-if="$store.cart.freeLeft > 0"><p>Add <b x-text="KK.rm($store.cart.freeLeft)"></b> more for <b>free West Malaysia shipping</b></p></template>
        <template x-if="$store.cart.freeLeft === 0"><p class="font-semibold">Free West MY shipping unlocked (up to 15 kg)</p></template>
        <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-white"><div class="h-full rounded-full bg-stamp transition-all" :style="'width:'+$store.cart.freePct+'%'"></div></div>
      </div>
      <div class="flex-1 overflow-y-auto px-5 py-3">
        <template x-if="!$store.cart.count"><div class="py-16 text-center text-ink/60"><p class="text-lg">Your cart is empty.</p><a href="products.html" class="mt-4 inline-block font-semibold text-stamp underline">Browse eco packaging</a></div></template>
        <template x-for="l in $store.cart.priced.lines" :key="l.key">
          <div class="flex gap-3 border-b border-ink/10 py-4">
            <div class="img-well h-16 w-20 shrink-0 overflow-hidden rounded-lg" x-html="KK.productPic(KK.product(l.sku), l.demo_logo)"></div>
            <div class="min-w-0 flex-1">
              <div class="flex justify-between gap-2"><p class="font-semibold leading-tight" x-text="l.title"></p><p class="whitespace-nowrap font-semibold" x-text="KK.rm(l.line_sen)"></p></div>
              <p class="text-[13px] text-ink/60" x-text="(KK.isPrinted(l.mode) ? 'Printed · ' + KK.inkLabel(l.ink) + (KK.optionLabels(KK.product(l.sku), l.options).length ? ' · ' + KK.optionLabels(KK.product(l.sku), l.options).join(' · ') : '') + (l.setup_fee_sen ? ' · +' + KK.rm(l.setup_fee_sen) + ' setup' : '') : 'Plain stock') + (l.turnaround==='express' ? ' · Express' : '') + ' · ' + KK.rm(l.unit_price_sen) + '/pc'"></p>
              <div class="mt-2 flex items-center gap-2">
                <input type="number" inputmode="numeric" class="h-10 w-24 rounded-lg border border-ink/20 px-2 text-base" :min="KK.product(l.sku).moq" :step="KK.product(l.sku).moq < 10 ? 1 : 10" :value="l.qty" @change="$store.cart.setQty(l.key, $event.target.value)" :aria-label="'Quantity for '+l.title">
                <span class="text-[13px] text-ink/50" x-text="'MOQ '+KK.product(l.sku).moq"></span>
                <button class="ml-auto min-h-[40px] px-2 text-[14px] text-ink/60 underline hover:text-stamp" @click="$store.cart.remove(l.key)">Remove</button>
              </div>
            </div>
          </div>
        </template>
        <div class="mt-3 rounded-2xl border border-ink/10 bg-white/80 p-3" x-show="$store.cart.count">
          <p class="text-[11px] font-bold uppercase tracking-[.16em] text-ink/60">1-Click Packing Add-Ons (Boost Protection)</p>
          <div class="mt-2 space-y-2">
            <template x-for="acc in CATALOG.filter(x => x.category === 'accessory')" :key="'dr-' + acc.sku">
              <div class="flex items-center justify-between gap-2 text-[13px]">
                <div class="min-w-0 flex-1">
                  <p class="truncate font-semibold" x-text="acc.title"></p>
                  <p class="price text-[12px] text-ink/60" x-text="acc.moq + ' × ' + KK.rm(acc.pricing_tiers[0].unit_price_sen) + ' (' + KK.rm(acc.moq * acc.pricing_tiers[0].unit_price_sen) + ')'"></p>
                </div>
                <button type="button" class="shrink-0 rounded-full border border-ink/20 bg-paper px-3 py-1 text-[12px] font-semibold hover:bg-ink hover:text-paper" @click="$store.cart.quickAdd(acc.sku)" x-text="$store.cart.hasSku(acc.sku) ? '+ More' : '+ Add'"></button>
              </div>
            </template>
          </div>
        </div>
      </div>
      <div class="border-t border-ink/10 px-5 py-4" x-show="$store.cart.count">
        <div class="flex justify-between text-lg"><span>Subtotal</span><b x-text="KK.rm($store.cart.subtotal)"></b></div>
        <p class="text-[13px] text-ink/60">Shipping &amp; optional RM 15 Artwork Touch-Up calculated at checkout.</p>
        <a href="checkout.html" class="pill pill-navy mt-3 w-full justify-between">Checkout as guest <span class="chip">${KK.icon.arrow}</span></a>
      </div>
    </aside>

    <!-- INSTANT SEARCH -->
    <div x-show="$store.ui.search" class="kk-fade fixed inset-0 z-[70] bg-navy/70 backdrop-blur-sm" style="display:none" @click.self="$store.ui.search=false" @keydown.escape.window="$store.ui.search=false" role="dialog" aria-modal="true" aria-label="Search products">
      <div class="mx-auto mt-[8vh] w-[min(720px,92vw)] overflow-hidden rounded-3xl bg-cream shadow-2xl">
        <label class="flex items-center gap-3 border-b border-ink/10 px-5">${icon.search}<span class="sr-only">Search</span>
          <input id="kk-search" x-model="$store.ui.q" type="search" autocomplete="off" class="h-16 flex-1 bg-transparent text-[18px] outline-none placeholder:text-ink/40" placeholder="Search mailer box, white kraft, water-resistant bag, paper tape, sample pack…">
          <kbd class="rounded-md border border-ink/15 px-1.5 text-[12px] text-ink/50">Esc</kbd></label>
        <div class="max-h-[60vh] overflow-y-auto p-3">
          <template x-if="!$store.ui.q.trim()">
            <div class="p-3"><p class="text-[11px] font-bold uppercase tracking-[.22em] text-ink/50">Popular</p>
              <div class="mt-3 flex flex-wrap gap-2">${["mailer box", "white kraft", "water resistant", "folding carton", "sample pack", "bundle", "paper tape", "thermal label"].map((t) => `<button type="button" class="min-h-[40px] rounded-full border border-ink/15 bg-white px-4 text-[14px] hover:border-ink/40" @click="$store.ui.q='${t}'">${t}</button>`).join("")}</div></div>
          </template>
          <template x-for="p in $store.ui.results" :key="p.sku">
            <a :href="'products.html#' + p.sku.toLowerCase()" class="flex items-center gap-4 rounded-2xl p-2 hover:bg-white" @click="$store.ui.search=false">
              <span class="img-well h-14 w-20 shrink-0 overflow-hidden rounded-xl" x-html="KK.productPic(p, null)"></span>
              <span class="min-w-0 flex-1"><span class="block font-semibold" x-text="p.title"></span><span class="block truncate text-[13px] text-ink/60" x-text="KK.typeLabel(p) + ' · ' + p.fits_guide"></span></span>
              <span class="price text-[14px]" x-text="'from ' + KK.rm(KK.fromSen(p))"></span>
            </a>
          </template>
          <p class="p-4 text-[15px] text-ink/60" x-show="$store.ui.q.trim() && !$store.ui.results.length">Nothing matches. <a href="custom.html" class="font-semibold text-ink underline">Request a custom packaging quote</a>.</p>
        </div>
      </div>
    </div>

    <!-- QUICK VIEW -->
    <div x-show="$store.ui.quick" x-transition.opacity class="fixed inset-0 z-[70] grid place-items-center bg-navy/70 p-4 backdrop-blur-sm" style="display:none" @click.self="$store.ui.quick=null" @keydown.escape.window="$store.ui.quick=null" role="dialog" aria-modal="true" aria-label="Quick view">
      <template x-if="$store.ui.qp">
        <div class="grid w-[min(920px,100%)] overflow-hidden rounded-[28px] bg-cream shadow-2xl md:grid-cols-2">
          <div class="img-well aspect-[4/3] md:aspect-auto" x-html="KK.productPic($store.ui.qp, null)"></div>
          <div class="relative p-6 md:p-8">
            <button type="button" class="round-btn absolute right-3 top-3 hover:bg-ink/5" @click="$store.ui.quick=null" aria-label="Close"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
            <p class="text-[11px] font-bold uppercase tracking-[.22em] text-ink/50" x-text="$store.ui.qp.sku + ' · ' + KK.typeLabel($store.ui.qp)"></p>
            <h2 class="mt-1 font-display text-[30px] leading-tight" x-text="$store.ui.qp.title"></h2>
            <p class="mt-2 text-[15px] text-ink/70" x-text="$store.ui.qp.fits_guide"></p>
            <table class="mt-4 w-full text-[14px]"><tbody>
              <template x-for="t in $store.ui.qp.pricing_tiers" :key="t.min"><tr class="border-t border-ink/10"><td class="py-2" x-text="KK.tierLabel(t) + ' pcs'"></td><td class="price py-2 text-right font-semibold" x-text="KK.rm(t.unit_price_sen) + ' / pc base'"></td></tr></template>
            </tbody></table>
            <p class="mt-2 text-[13px] text-ink/60" x-text="'Size ' + $store.ui.qp.inner_dimensions_mm + ' · ' + $store.ui.qp.material_spec"></p>
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <a :href="'products.html#' + $store.ui.qp.sku.toLowerCase()" class="pill pill-navy" @click="$store.ui.quick=null">Open in 3D Studio <span class="chip">${icon.arrow}</span></a>
              <button type="button" class="link-line" x-show="!$store.ui.qp.plain_sku && !$store.ui.qp.printed_only" @click="$store.cart.add({ sku: $store.ui.qp.sku, qty: $store.ui.qp.moq, mode: 'plain', turnaround: 'standard' }); $store.ui.quick=null" x-text="'Add ' + $store.ui.qp.moq + ($store.ui.qp.supports_custom ? ' plain' : '')"></button>
              <button type="button" class="round-btn ml-auto border border-ink/15" @click="$store.wish.toggle($store.ui.qp.sku)" :aria-pressed="$store.wish.has($store.ui.qp.sku)" aria-label="Save"><span :class="$store.wish.has($store.ui.qp.sku) ? 'text-kraftdk [&_path]:fill-current' : ''">${icon.heart}</span></button>
            </div>
          </div>
        </div>
      </template>
    </div>

    <!-- WISHLIST -->
    <div x-show="$store.wish.open" x-transition.opacity class="fixed inset-0 z-50 bg-ink/40" @click="$store.wish.open=false" style="display:none"></div>
    <aside x-show="$store.wish.open" x-transition:enter="transition duration-200" x-transition:enter-start="translate-x-full" x-transition:leave="transition duration-150" x-transition:leave-end="translate-x-full"
      class="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream shadow-2xl" style="display:none" @keydown.escape.window="$store.wish.open=false" aria-label="Saved items">
      <div class="flex items-center justify-between border-b border-ink/10 px-5 py-4"><h2 class="font-display text-2xl">Saved <span class="serif-it">items</span></h2>
        <button class="round-btn hover:bg-ink/5" @click="$store.wish.open=false" aria-label="Close saved items"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <div class="flex-1 overflow-y-auto px-5 py-3">
        <p class="py-16 text-center text-ink/60" x-show="!$store.wish.count">Tap the heart on any product to save it here.</p>
        <template x-for="sku in $store.wish.items" :key="sku">
          <div class="flex items-center gap-3 border-b border-ink/10 py-3">
            <span class="img-well h-16 w-20 shrink-0 overflow-hidden rounded-lg" x-html="KK.productPic(KK.product(sku), null)"></span>
            <div class="min-w-0 flex-1"><p class="font-semibold leading-tight" x-text="KK.product(sku).title"></p><p class="price text-[13px] text-ink/60" x-text="'from ' + KK.rm(KK.fromSen(KK.product(sku))) + '/pc · MOQ ' + KK.product(sku).moq"></p>
              <div class="mt-1 flex gap-3 text-[13px]"><a :href="'products.html#' + sku.toLowerCase()" class="font-semibold underline">Customise</a><button type="button" class="text-ink/60 underline" @click="$store.wish.toggle(sku)">Remove</button></div></div>
          </div>
        </template>
      </div>
    </aside>

    <div x-show="$store.cart.toast" x-transition class="fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-cream shadow-lg" style="display:none" role="status">
      <span x-text="$store.cart.toast"></span> · <button class="font-semibold underline" @click="$store.cart.open=true">View cart</button>
    </div>
  </div>`;

  KK.feedbackHTML = `
  <div x-data="feedbackBox" class="rounded-2xl border border-ink/10 bg-white p-5">
    <template x-if="!sent"><div>
      <h3 class="font-display text-xl font-extrabold">10-second feedback</h3>
      <p class="text-[15px] text-ink/70">Help us improve our packaging &amp; ordering experience.</p>
      <p class="mt-4 text-[14px] font-semibold">Where do you mainly sell?</p>
      <div class="mt-2 flex flex-wrap gap-2">
        <template x-for="c in channels" :key="c"><button type="button" class="min-h-[40px] rounded-full border px-4 text-[15px]" :class="channel===c ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:border-ink/50'" @click="channel=c" x-text="c"></button></template>
      </div>
      <p class="mt-4 text-[14px] font-semibold">How easy was this? (1 = hard, 5 = very easy)</p>
      <div class="mt-2 flex gap-2">
        <template x-for="n in [1,2,3,4,5]" :key="n"><button type="button" class="h-11 w-11 rounded-full border text-lg font-semibold" :class="rating>=n ? 'border-stamp bg-stamp text-white' : 'border-ink/20 hover:border-ink/50'" @click="rating=n" x-text="n" :aria-label="'Rate '+n"></button></template>
      </div>
      <label class="mt-4 block text-[14px] font-semibold" for="fb-comment">What should we improve?</label>
      <textarea id="fb-comment" x-model="comment" rows="2" maxlength="1000" class="mt-1 w-full rounded-lg border border-ink/20 p-3 text-base" placeholder="Optional"></textarea>
      <label class="mt-3 flex items-start gap-3 text-[15px]"><input type="checkbox" x-model="consent" class="mt-1 h-5 w-5 accent-[#5f6e58]"><span>You may show my comment on the website (first name and selling channel only)</span></label>
      <label class="mt-2 block text-[14px] font-semibold" x-show="consent">Name to show<input x-model="name" maxlength="60" class="mt-1 h-11 w-full rounded-lg border border-ink/20 px-3 text-base font-normal" placeholder="e.g. Aisyah, Luma Skin"></label>
      <p class="mt-2 text-[14px] text-stamp" x-show="err" x-text="err"></p>
      <button type="button" class="mt-3 min-h-[44px] rounded-full bg-ink px-6 font-semibold text-paper disabled:opacity-50" :disabled="busy" @click="submit">Send feedback</button>
    </div></template>
    <template x-if="sent"><p class="text-lg font-semibold">Thank you — your feedback was saved.</p></template>
  </div>`;
})();
