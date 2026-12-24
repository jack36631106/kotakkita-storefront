/* Page logic for checkout.html */
(function () {
  const WEST = ["Johor", "Kedah", "Kelantan", "Melaka", "Negeri Sembilan", "Pahang", "Perak", "Perlis", "Pulau Pinang", "Selangor", "Terengganu", "W.P. Kuala Lumpur", "W.P. Putrajaya"];
  const EAST = ["Sabah", "Sarawak", "W.P. Labuan"];
  const S = STORE_CONFIG.shipping;
  const blank = { name: "", company: "", phone: "", email: "", region: "west_my", line1: "", line2: "", postcode: "", city: "", state: "", billSame: true, billAddress: "", notes: "", pay: "online", touchup: false };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function pseudoQR(seed) {
    let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const n = 25, cells = [];
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#111"/>`;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) continue;
      h = (h * 1103515245 + 12345) >>> 0;
      if ((h >>> 16) & 1) cells.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
    }
    return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" shape-rendering="crispEdges" aria-label="Sample payment QR"><rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" fill="#fff"/><g fill="#111">${cells.join("")}</g>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`;
  }

  document.addEventListener("alpine:init", () => {
    Alpine.data("checkout", () => ({
      f: Object.assign({}, blank, KK.load("kk_checkout_draft", {})),
      err: {}, busy: false, saveErr: "", order: null, quoteCopied: false,
      payErr: "", polling: false, rcpt: { busy: false, msg: "", err: false },
      demoPay: { open: false, bank: "", banks: ["Maybank2u", "CIMB Clicks", "Public Bank", "RHB Now", "Hong Leong", "Bank Islam", "Card (Visa/MC)", "GrabPay"] },
      r: { no: "", msg: "", ok: false, busy: false },
      rv: { no: "", items: [], sku: "", rating: 0, comment: "", name: "", busy: false, err: "", done: false, msg: "" },
      regions: [
        { id: "west_my", label: S.west_my.label, rate: `${KK.rm(S.west_my.firstKgSen)} first kg + ${KK.rm(S.west_my.addKgSen)}/kg · free from ${KK.rm0(S.freeWestThresholdSen)} (up to ${S.freeWestMaxKg || 15} kg)` },
        { id: "east_my", label: S.east_my.label, rate: `${KK.rm(S.east_my.firstKgSen)} first kg + ${KK.rm(S.east_my.addKgSen)}/kg` }
      ],
      init() {
        this.$watch("f", (v) => KK.save("kk_checkout_draft", v), { deep: true });
        const jump = () => { const h = location.hash.slice(1); if (h === "reorder" || h === "review") { this.order = null; this.$nextTick(() => { const el = document.getElementById(h); if (el) el.scrollIntoView(); }); } };
        jump(); window.addEventListener("hashchange", jump);
        this.handleReturn();
      },
      handleReturn() {
        const q = new URLSearchParams(location.search);
        const no = (q.get("order") || "").toUpperCase();
        const pay = q.get("pay");
        if (!/^(TL|KK|EP)-\d{6}-[A-Z0-9]{4}$/.test(no)) return;
        try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
        const saved = KK.findOrder(no);
        if (!saved) return;
        this.order = saved; KK.lastRef = no;
        if (pay === "cancel") { this.payErr = "Payment was cancelled. Your order is saved — you can try again."; this.refreshStatus(); }
        else this.pollStatus();
      },
      fmtDate(d) { try { return new Date(d).toLocaleString("en-MY", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } },
      get statusBadge() {
        const s = this.order && this.order.payment_status;
        if (s === "paid") return { text: "Paid", cls: "bg-leaf text-white" };
        if (s === "pending_verification") return { text: "Receipt received · verifying", cls: "bg-kraftlt text-ink" };
        if (s === "failed") return { text: "Payment failed · order saved", cls: "bg-red-100 text-red-900" };
        return { text: "Order placed · awaiting payment", cls: "bg-paper text-ink" };
      },
      get onlineHeading() {
        if (this.polling) return "Confirming your payment…";
        return this.order && this.order.payment_status === "failed" ? "Payment didn't go through" : "Finish paying online";
      },
      async refreshStatus() {
        if (!this.order) return null;
        const st = await KK.db.orderStatus(this.order).catch(() => null);
        if (st) { Object.assign(this.order, st); KK.rememberOrder(this.order); }
        return st;
      },
      async pollStatus() {
        this.polling = true;
        for (let i = 0; i < 20; i++) {
          const st = await this.refreshStatus();
          if (st && st.payment_status !== "unpaid") break;
          await sleep(i < 5 ? 2000 : 4000);
        }
        this.polling = false;
        if (this.order.payment_status === "unpaid") this.payErr = "We haven't received confirmation yet. If money left your account, it will update shortly — or WhatsApp us with your order number.";
      },
      async payOnline() {
        this.payErr = ""; this.busy = true;
        try {
          const r = await KK.db.startOnlinePayment(this.order);
          if (r.redirect) { location.assign(r.redirect); return; }
          this.demoPay.bank = ""; this.demoPay.open = true;
        } catch (e) { this.payErr = "Couldn't open the payment page. Please try again, or pay by DuitNow transfer."; }
        this.busy = false;
      },
      async demoFinish(ok) {
        this.demoPay.open = false;
        try {
          const o = await KK.db.settleSimulated(this.order, ok);
          if (o) Object.assign(this.order, { payment_status: o.payment_status, paid_at: o.paid_at, payment_ref: o.payment_ref });
          if (!ok) this.payErr = "Payment was cancelled. Your order is saved — you can try again.";
        } catch (e) {
          this.payErr = e.message || "Could not update payment status.";
        }
      },
      async uploadReceipt(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const r = this.rcpt; r.busy = true; r.err = false; r.msg = "Uploading…";
        try {
          const status = await KK.db.submitReceipt(this.order, file);
          this.order.payment_status = status || "pending_verification";
          KK.rememberOrder(this.order);
          r.msg = "Receipt uploaded.";
        } catch (err) { r.err = true; r.msg = err.message || "Upload failed — please send it on WhatsApp instead."; e.target.value = ""; }
        r.busy = false;
      },
      get hintOrder() { const o = KK.load("kk_orders", []); return o.length ? o[0].order_number : ""; },
      get states() { return this.f.region === "east_my" ? EAST : WEST; },
      get hasPrintedItem() { return Alpine.store("cart").priced.lines.some((l) => KK.isPrinted(l.mode)); },
      get sum() {
        const { subtotal, grams } = Alpine.store("cart").priced;
        const addons = this.f.touchup && subtotal > 0 ? (STORE_CONFIG.artworkTouchupSen || 1500) : 0;
        const shipping = KK.shippingSen(this.f.region, grams, subtotal);
        const items = Alpine.store("cart").items;
        const dates = items.length ? KK.datesFor(items, this.f.region) : null;
        return { subtotal, addons, grams, shipping, total: subtotal + addons + shipping, dates };
      },
      describe(l) {
        const bits = [];
        if (!KK.isPrinted(l.mode)) bits.push("Plain stock");
        else {
          bits.push("Printed, " + KK.inkLabel(l.ink));
          if (l.mode === "template" && l.template_inputs) bits.push("Template: " + (l.template_inputs.brand || "") + (l.template_inputs.handle ? " / @" + l.template_inputs.handle.replace(/^@/, "") : ""));
          if (l.mode === "upload" && l.artwork_name) bits.push("Artwork: " + l.artwork_name);
          const p = KK.product(l.sku);
          if (p) bits.push(...KK.optionLabels(p, l.options));
        }
        bits.push((l.turnaround === "express" ? "Express (+20%)" : "Standard") + " turnaround");
        if (l.setup_fee_sen) bits.push("+" + KK.rm(l.setup_fee_sen) + " print setup");
        return bits.join(" · ");
      },
      validate() {
        const e = {}, f = this.f;
        if (!f.name.trim()) e.name = "Required";
        if (!/^(60|0)1\d{7,9}$/.test(KK.digits(f.phone))) e.phone = "Enter a Malaysian mobile number";
        if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Check your email";
        if (!f.line1.trim()) e.line1 = "Required";
        if (!/^\d{5}$/.test(f.postcode.trim())) e.postcode = "5-digit postcode";
        if (!f.city.trim()) e.city = "Required";
        if (!this.states.includes(f.state)) e.state = "Choose a state";
        this.err = e;
        if (Object.keys(e).length) this.$nextTick(() => { const el = document.querySelector("main .text-red-700:not(:empty)"); if (el) el.parentElement.scrollIntoView({ behavior: "smooth", block: "center" }); });
        return !Object.keys(e).length;
      },
      async place() {
        if (!this.validate()) return;
        this.busy = true; this.saveErr = "";
        const f = this.f;
        try {
          const order = await KK.db.createOrder({
            customer_name: f.name.trim(), company_name: f.company.trim(), customer_phone: KK.digits(f.phone), customer_email: f.email.trim(),
            region: f.region, payment_method: f.pay === "duitnow" ? "duitnow" : "online",
            artwork_touchup: !!f.touchup,
            shipping_address: { line1: f.line1.trim(), line2: f.line2.trim(), postcode: f.postcode.trim(), city: f.city.trim(), state: f.state },
            items: Alpine.store("cart").items.map(({ key, ...rest }) => rest)
          });
          if (!f.billSame && f.billAddress.trim()) order.billing_address = f.billAddress.trim();
          if (f.notes.trim()) order.order_notes = f.notes.trim();
          this.order = order; KK.lastRef = order.order_number;
          Alpine.store("cart").clear();
          window.scrollTo({ top: 0 });
          this.busy = false;
          if (order.payment_method === "online") await this.payOnline();
          return;
        } catch (e) { this.saveErr = e.message || "We couldn't place your order. Please try again or WhatsApp us."; }
        this.busy = false;
      },
      get qrSVG() { return pseudoQR(this.order ? this.order.order_number + this.order.total_sen : "x"); },
      get receiptMsg() {
        const o = this.order;
        return `Hi! I've paid for order ${o.order_number}.\nTotal: ${KK.rm(o.total_sen)}\nName: ${o.customer_name}${o.company_name ? " (" + o.company_name + ")" : ""}\nAttaching my DuitNow receipt.`;
      },
      async copyQuote() {
        const lines = Alpine.store("cart").priced.lines.map((l) => `- ${l.qty} x ${l.title} (${this.describe(l)}): ${KK.rm(l.line_sen)}`);
        const txt = `Tellus Quote Summary\n${lines.join("\n")}\nSubtotal: ${KK.rm(this.sum.subtotal)}\nShipping (${this.f.region === "east_my" ? "East" : "West"} MY): ${this.sum.shipping ? KK.rm(this.sum.shipping) : "Free"}\nTotal: ${KK.rm(this.sum.total)}`;
        try { await navigator.clipboard.writeText(txt); this.quoteCopied = true; setTimeout(() => (this.quoteCopied = false), 2000); } catch (e) {}
      },
      printInvoice() { try { window.print(); } catch (e) {} },
      async rvFind() {
        const v = this.rv; v.err = "";
        if (!/^(TL|KK|EP)-\d{6}-[A-Z0-9]{4}$/i.test(v.no.trim())) { v.err = "Enter an order number like TL-261222-K8M4."; return; }
        v.busy = true;
        try {
          const o = await KK.db.lookupOrder(v.no.trim().toUpperCase());
          if (!o) v.err = "No order matches that order number.";
          else { v.items = o.items.filter((i) => KK.product(i.sku)).map((i) => ({ sku: i.sku, title: KK.product(i.sku).title })); v.sku = v.items[0] ? v.items[0].sku : ""; v.no = o.order_number; }
        } catch (e) { v.err = "Lookup failed — please try again."; }
        v.busy = false;
      },
      async rvSubmit() {
        const v = this.rv; v.err = "";
        if (!v.sku) { v.err = "Choose an item."; return; }
        if (!v.rating) { v.err = "Tap 1 to 5 stars."; return; }
        v.busy = true;
        try {
          const res = await KK.db.submitReview({ order_number: v.no, sku: v.sku, rating: v.rating, comment: v.comment.trim().slice(0, 600), display_name: v.name.trim().slice(0, 60) });
          v.done = true;
          v.msg = res.published ? "Thanks! Your review is now on the product page." : "Thanks! Your review has been saved.";
          Alpine.store("social").load();
        } catch (e) { v.err = e.message || "Could not submit — please try again."; }
        v.busy = false;
      },
      rvReset() { Object.assign(this.rv, { sku: this.rv.items[0] ? this.rv.items[0].sku : "", rating: 0, comment: "", done: false, msg: "", err: "" }); },
      async lookup() {
        const r = this.r; r.msg = ""; r.ok = false;
        if (!/^(TL|KK|EP)-\d{6}-[A-Z0-9]{4}$/i.test(r.no.trim())) { r.msg = "Order numbers look like TL-261222-K8M4."; return; }
        r.busy = true;
        try {
          const o = await KK.db.lookupOrder(r.no.trim().toUpperCase());
          if (!o) { r.msg = "No order matches that order number. Check it, or WhatsApp us."; }
          else {
            const cart = Alpine.store("cart");
            o.items.forEach((it) => { if (KK.product(it.sku)) cart.add({ sku: it.sku, qty: it.qty, mode: it.mode, ink: it.ink, demo_logo: it.demo_logo || null, artwork_name: it.artwork_name || null, artwork_path: it.artwork_path || null, template_id: it.template_id || null, template_inputs: it.template_inputs || null, placement: it.placement || null, options: it.options || null, turnaround: it.turnaround || "standard" }); });
            r.ok = true; r.msg = `Loaded ${o.items.length} item${o.items.length > 1 ? "s" : ""} from ${o.order_number} into your cart — prices updated to today's tiers.`;
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        } catch (e) { r.msg = "Lookup failed — please try again."; }
        r.busy = false;
      }
    }));
  });
})();
