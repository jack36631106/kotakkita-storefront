/* Page logic for products.html */
(function () {
  const SAFE = {
    samplekit: { l: 24, t: 26, w: 52, h: 46 },
    mailer: { l: 24, t: 26, w: 52, h: 46 },
    rigidbox: { l: 22, t: 24, w: 56, h: 52 },
    tuckbox: { l: 27, t: 18, w: 46, h: 66 },
    round: { l: 30, t: 22, w: 40, h: 56 },
    rect: { l: 17, t: 30, w: 66, h: 40 },
    sleeve: { l: 28, t: 28, w: 44, h: 44 },
    card: { l: 18, t: 18, w: 64, h: 64 },
    tag: { l: 40, t: 38, w: 20, h: 40 },
    mailerbag: { l: 34, t: 34, w: 32, h: 46 },
    carrybag: { l: 32, t: 40, w: 36, h: 38 },
    dustbag: { l: 30, t: 32, w: 40, h: 46 },
    pouch: { l: 30, t: 32, w: 40, h: 44 },
    honeycomb: { l: 20, t: 25, w: 60, h: 50 },
    tissue: { l: 14, t: 16, w: 72, h: 68 },
    tape: { l: 10, t: 40, w: 80, h: 20 }
  };

  const lidSVG = (whiteSurface) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs>
      <filter id="kf"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .25 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
      <rect width="400" height="300" fill="#efe9df"/>
      <rect x="44" y="40" width="312" height="226" rx="6" fill="#000" opacity=".12" transform="translate(4 8)"/>
      <rect x="44" y="40" width="312" height="226" rx="6" fill="${whiteSurface ? "#faf8f4" : "#d3ab78"}" stroke="${whiteSurface ? "#dcd6ca" : "none"}"/>
      ${whiteSurface ? "" : `<rect x="44" y="40" width="312" height="226" rx="6" fill="#fff" filter="url(#kf)"/>`}
      <path d="M44 62h312" stroke="${whiteSurface ? "#d0c8ba" : "#b48555"}" stroke-width="2"/><path d="M60 52h280" stroke="${whiteSurface ? "#ffffff" : "#e8cda5"}" stroke-width="3" stroke-linecap="round"/>
      <path d="M150 266 l20 -10 h60 l20 10" fill="none" stroke="${whiteSurface ? "#c8c0b2" : "#b48555"}" stroke-width="2"/></svg>`;

  const rigidSVG = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#ebe5db"/>
      <rect x="46" y="34" width="308" height="232" rx="4" fill="#000" opacity=".12" transform="translate(4 8)"/>
      <rect x="46" y="34" width="308" height="232" rx="4" fill="#f4efe6" stroke="#d9d0c0"/>
      <rect x="66" y="54" width="268" height="192" fill="none" stroke="#c8beac" stroke-width="2"/></svg>`;

  const tuckBoxFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#ebe7df"/>
      <rect x="92" y="22" width="216" height="256" rx="4" fill="#000" opacity=".1" transform="translate(4 7)"/>
      <rect x="92" y="22" width="216" height="256" rx="4" fill="#faf8f3" stroke="#d8d1c4"/>
      <path d="M92 48h216" stroke="#d0c8ba" stroke-width="1.5"/>
      <path d="M160 22 Q200 36 240 22" fill="none" stroke="#c6beb0" stroke-width="1.5"/>
      <path d="M92 252h216" stroke="#d8d1c4" stroke-dasharray="5 4"/></svg>`;

  const sleeveFace = (surface) => {
    const band = surface === "white" ? "#fbfaf6" : surface === "cotton" ? "#f4efe6" : surface === "seed" ? "#ece2cf" : "#c99f6d";
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#efe9df"/>
      <rect x="44" y="40" width="312" height="226" rx="6" fill="#d3ab78" stroke="#b48555"/>
      <rect x="108" y="34" width="184" height="238" fill="#000" opacity=".1" transform="translate(3 4)"/>
      <rect x="108" y="34" width="184" height="238" fill="${band}" stroke="#c2b6a1"/>
      ${surface === "seed" ? `<circle cx="140" cy="70" r="2.5" fill="#6b7d4e"/><circle cx="255" cy="210" r="2" fill="#8b6b42"/><circle cx="165" cy="225" r="2.2" fill="#6b7d4e"/>` : ""}</svg>`;
  };

  const stickerFace = (rect) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs>
      <filter id="kf"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
      <rect width="400" height="300" fill="#efe9df"/>
      ${rect ? `<rect x="54" y="74" width="292" height="152" rx="12" fill="#000" opacity=".12" transform="translate(3 6)"/><rect x="54" y="74" width="292" height="152" rx="12" fill="#fbfaf6" stroke="#d8cfbf"/>`
             : `<circle cx="200" cy="150" r="118" fill="#000" opacity=".12" transform="translate(3 6)"/><circle cx="200" cy="150" r="118" fill="#d3ab78"/><circle cx="200" cy="150" r="118" fill="#fff" filter="url(#kf)"/>`}</svg>`;

  const kraftDefs = `<defs><filter id="kf"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .25 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>`;
  const tagFace = (surface) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${kraftDefs}<rect width="400" height="300" fill="#efe9df"/>
      <path d="M150 54 L250 54 L250 290 L150 290Z M150 54 L172 16 L228 16 L250 54Z" fill="#000" opacity=".1" transform="translate(3 6)"/>
      <path d="M172 16 L228 16 L250 54 L250 290 L150 290 L150 54Z" fill="${surface === "cotton" ? "#f4efe6" : "#d3ab78"}"/>
      ${surface === "cotton" ? "" : `<path d="M172 16 L228 16 L250 54 L250 290 L150 290 L150 54Z" fill="#fff" filter="url(#kf)"/>`}
      <circle cx="200" cy="58" r="9" fill="#efe9df" stroke="#9c7446"/></svg>`;
  const bagFace = (carry) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${kraftDefs}<rect width="400" height="300" fill="#efe9df"/>
      ${carry ? `<path d="M165 92 C165 20 235 20 235 92" stroke="#8a6238" stroke-width="8" fill="none" stroke-linecap="round"/>` : ""}
      <rect x="110" y="${carry ? 80 : 30}" width="180" height="${carry ? 220 : 270}" fill="#000" opacity=".1" transform="translate(3 6)"/>
      <rect x="110" y="${carry ? 80 : 30}" width="180" height="${carry ? 220 : 270}" fill="#d3ab78"/><rect x="110" y="${carry ? 80 : 30}" width="180" height="${carry ? 220 : 270}" fill="#fff" filter="url(#kf)"/>
      ${carry ? `<path d="M110 104h180" stroke="#9c7446" opacity=".5"/>` : `<rect x="110" y="30" width="180" height="40" fill="#9c7446" opacity=".35"/><path d="M110 72h180" stroke="#7a5230" stroke-dasharray="7 5"/>`}</svg>`;
  const dustBagFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#e8e2d7"/>
      <path d="M115 36 L285 36 L296 276 Q200 286 104 276 Z" fill="#f4efe6" stroke="#d5cab7" stroke-width="2"/>
      <path d="M112 72 Q200 82 288 72" stroke="#bfb29b" stroke-width="2" stroke-dasharray="6 4" fill="none"/></svg>`;
  const pouchFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${kraftDefs}<rect width="400" height="300" fill="#efe9df"/>
      <path d="M110 26 L290 26 L302 276 Q200 284 98 276 Z" fill="#d3ab78"/><path d="M110 26 L290 26 L302 276 Q200 284 98 276 Z" fill="#fff" filter="url(#kf)"/>
      <path d="M110 62 L290 62" stroke="#7a5230" stroke-width="3"/></svg>`;
  const tissueFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#e4e0d8"/>
      <rect x="40" y="30" width="320" height="240" fill="#fdfdfb" stroke="#e6e2da"/></svg>`;
  const tapeFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${kraftDefs}<rect width="400" height="300" fill="#efe9df"/>
      <rect x="0" y="112" width="400" height="76" fill="#000" opacity=".1" transform="translate(0 5)"/><rect x="0" y="112" width="400" height="76" fill="#d3ab78"/><rect x="0" y="112" width="400" height="76" fill="#fff" filter="url(#f)"/></svg>`;
  const cardFace = (surface) => {
    const fill = surface === "seed" ? "#ece2cf" : surface === "cotton" ? "#f4efe6" : "#fdfbf7";
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#e7e1d6"/>
      <rect x="56" y="34" width="288" height="232" rx="4" fill="#000" opacity=".12" transform="translate(3 7)"/><rect x="56" y="34" width="288" height="232" rx="4" fill="${fill}" stroke="#e1d8c9"/></svg>`;
  };

  document.addEventListener("alpine:init", () => {
    Alpine.data("studio", () => ({
      group: "all", ind: "all", sku: "MB-M", search: "", sort: "featured",
      view: window.KK3D && !window.KK3D.supported ? "2d" : "3d", spin: true, has3D: true,
      qty: 50, mode: "plain", userChosePrint: false, ink: "dark", tab: "size", opts: {}, turnaround: "standard", meta: null, pf: null, stickyAtc: false,
      logo: null, fileName: "", filePath: "", fileMsg: "", fileErr: false,
      scale: 60, posX: 0, posY: 0,
      tpl: "center", brand: "", handle: "", tagline: "",

      init() {
        const q = new URLSearchParams(location.search).get("logo");
        if (q && Object.prototype.hasOwnProperty.call(DEMO_LOGOS, q)) { this.userChosePrint = true; this.mode = "upload"; this.useDemo(q); }
        this.opts = KK.cleanOptions(this.p, {});
        this.readHash();
        window.addEventListener("hashchange", () => this.readHash());
        this.$watch("scale", () => this.runPreflight());
        KK.trackView(this.sku);
        this.$nextTick(() => {
          const btn = document.getElementById("main-atc"), cat = document.getElementById("catalog");
          if (!btn) return;
          let queued = false;
          const upd = () => {
            queued = false;
            const btnGone = btn.getBoundingClientRect().bottom < 0;
            const inCatalog = cat ? cat.getBoundingClientRect().top < innerHeight * 0.4 : false;
            const want = btnGone && !inCatalog;
            if (want !== this.stickyAtc) this.stickyAtc = want;
          };
          addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(upd); } }, { passive: true });
          upd();
        });
        const push = () => {
          if (!window.KK3D) return;
          if (!window.KK3D.supported) { this.has3D = false; this.view = "2d"; return; }
          const el = document.getElementById("viewer3d");
          if (el && this.view === "3d" && window.KK3D.mount(el)) window.KK3D.update(this.view3d);
        };
        window.addEventListener("kk3d:ready", push);
        this.$watch("view3d", push);
        this.$watch("view", (v) => { if (v === "3d") this.$nextTick(push); });
        this.$nextTick(push);
      },
      get view3d() {
        return {
          product: this.p, mode: this.mode, ink: this.ink, logoSrc: this.logo ? this.logo.src : "", fileName: this.fileName,
          scale: this.scale, posX: this.posX, posY: this.posY, tpl: this.tpl, brand: this.brand, handle: this.handle, tagline: this.tagline,
          opts: this.opts
        };
      },
      reset3d() { if (window.KK3D) window.KK3D.reset(); this.spin = true; },
      toggleSpin() { if (window.KK3D) this.spin = window.KK3D.toggleSpin(); },
      readHash() {
        const h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
        if (!h) return;
        if (h === "price-list") { this.scrollTo("price-list"); return; }
        if (h === "catalog" || h === "all") { this.group = "all"; this.ind = "all"; this.scrollTo("catalog"); return; }
        const grp = (window.PRODUCT_GROUPS || []).find((g) => g.id === h && g.id !== "popular");
        if (grp) { this.group = grp.id; this.ind = "all"; this.scrollTo("catalog"); return; }
        const legacyCatMap = {
          mailer_box: "mailer_boxes",
          mailer_bag: "mailer_bags",
          folding_carton: "folding_cartons",
          accessory: "accessories",
          bundle: "bundles",
          box: "mailer_boxes",
          bag: "mailer_bags"
        };
        if (legacyCatMap[h]) { this.group = legacyCatMap[h]; this.ind = "all"; this.scrollTo("catalog"); return; }
        if (INDUSTRIES.some((i) => i.id === h)) { this.ind = h; this.group = "all"; this.scrollTo("catalog"); return; }
        if (h === "new") { this.sort = "new"; this.scrollTo("catalog"); return; }
        const prod = CATALOG.find((x) => x.sku.toLowerCase() === h);
        if (prod) this.select(prod.sku, true);
      },
      scrollTo(id) { this.$nextTick(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }); },
      select(sku, fromHash) {
        const next = KK.product(sku);
        if (!next) return;
        this.sku = next.sku;
        this.qty = next.moq;
        this.tab = "size";
        this.opts = KK.cleanOptions(next, {});
        if (!next.supports_custom) {
          this.mode = "plain";
        } else if (next.printed_only) {
          this.mode = KK.isPrinted(this.mode) ? this.mode : "upload";
          if (this.mode === "upload" && !this.logo && !this.fileName) {
            this.useDemo(next.sku === "FC-FOD" ? "coffee" : "beauty");
          }
        } else {
          this.mode = this.userChosePrint ? this.mode : "plain";
        }
        this.runPreflight();
        KK.trackView(next.sku);
        if (!fromHash) { try { history.replaceState(null, "", "#" + next.sku.toLowerCase()); } catch (e) {} }
        this.scrollTo("studio");
      },
      setMode(m) {
        if (!this.p.supports_custom) {
          this.mode = "plain";
          return;
        }
        if (m === "plain" && this.p.printed_only) {
          this.mode = KK.isPrinted(this.mode) ? this.mode : "upload";
          return;
        }
        this.userChosePrint = m !== "plain";
        this.mode = m;
        if (m === "upload" && !this.logo && !this.fileName) {
          this.useDemo(this.p.sku === "FC-FOD" ? "coffee" : "beauty");
        }
      },

      get p() { return KK.product(this.sku) || CATALOG[0]; },
      get typeGroups() { return (window.PRODUCT_GROUPS || []).filter((g) => g.id !== "popular"); },
      get directoryItems() {
        if (this.group === "all") {
          const seen = new Set(), all = [];
          for (const g of this.typeGroups) {
            for (const it of g.items) {
              if (!seen.has(it.code)) { seen.add(it.code); all.push(it); }
            }
          }
          return all;
        }
        const g = this.typeGroups.find((x) => x.id === this.group);
        return g ? g.items : [];
      },
      get currentGroup() {
        const p = this.p;
        if (!p) return null;
        return this.typeGroups.find((g) => (g.skus || []).includes(p.sku)) || null;
      },
      get sameTypeItems() {
        const g = this.currentGroup;
        if (!g || !g.skus) return [];
        return g.skus.map(KK.product).filter(Boolean);
      },
      get bespokeForCurrent() {
        const g = this.currentGroup;
        const code = g && g.bespoke && g.bespoke[0];
        return code ? (window.TIER3B_PROJECTS || []).find((x) => x.code === code) : null;
      },
      get list() {
        const terms = this.search.toLowerCase().split(/\s+/).filter(Boolean);
        const activeGrp = this.group === "all" ? null : this.typeGroups.find((g) => g.id === this.group);
        const allowSkus = activeGrp ? new Set(activeGrp.skus || []) : null;
        const hay = (x) => [x.title, x.sku, x.fits_guide, x.material_spec, KK.typeLabel(x), x.category, x.industries.join(" ")].join(" ").toLowerCase();
        const out = CATALOG.filter((x) =>
          (!allowSkus || allowSkus.has(x.sku)) &&
          (this.ind === "all" || x.industries.includes(this.ind)) &&
          terms.every((t) => hay(x).includes(t))
        );
        const S = Alpine.store("social");
        const by = {
          new: (a, b) => (b.added_on || "").localeCompare(a.added_on || ""),
          price_asc: (a, b) => KK.fromSen(a) - KK.fromSen(b),
          price_desc: (a, b) => KK.fromSen(b) - KK.fromSen(a),
          moq: (a, b) => a.moq - b.moq || KK.fromSen(a) - KK.fromSen(b),
          rating: (a, b) => S.stats(b.sku).avg - S.stats(a.sku).avg || S.stats(b.sku).count - S.stats(a.sku).count
        }[this.sort];
        return by ? out.slice().sort(by) : out;
      },
      get bespokeList() {
        const projects = window.TIER3B_PROJECTS || [];
        if (this.group === "all") return projects;
        const g = this.typeGroups.find((x) => x.id === this.group);
        const codes = new Set((g && g.bespoke) || []);
        return projects.filter((b) => codes.has(b.code));
      },
      get addonEssentials() {
        return ["AC-TAPE", "AC-FILL", "AC-STKR", "AC-CARD"].map(KK.product).filter(Boolean);
      },
      get related() {
        const p = this.p; if (!p) return [];
        return CATALOG.filter((x) => x.sku !== p.sku && x.category !== p.category).slice(0, 3);
      },
      fmtDims(d) { return d ? d.replace(/x/g, " × ").replace(/(\d)$/, "$1 mm").replace("mm mm", "mm") : ""; },

      /* pricing */
      get printed() { return this.p.supports_custom && KK.isPrinted(this.mode); },
      get q() { return Math.max(this.p.moq, parseInt(this.qty, 10) || this.p.moq); },
      get tierObj() { return KK.tierFor(this.p, this.q); },
      get unit() { return KK.unitSen(this.p, this.q, this.mode, this.opts, this.turnaround); },
      cell(q, t) { return KK.unitSen(this.p, q, this.mode, this.opts, t) * q + KK.setupSen(this.p, q, this.mode); },
      get setup() { return KK.setupSen(this.p, this.q, this.mode); },
      get optionsExtra() { return this.printed ? KK.optionsSen(this.p, this.opts) : 0; },
      get matrixQtys() {
        const p = this.p; if (!p) return [];
        const set = new Set(p.pricing_tiers.map((t) => t.min));
        [2, 4, 10].forEach((k) => set.add(p.moq * k));
        set.add(this.q);
        return [...set].sort((a, b) => a - b).slice(0, 7);
      },
      get dates() { return KK.datesFor([{ mode: this.printed ? this.mode : "plain", turnaround: this.turnaround }], "west_my"); },
      get total() { return this.unit * this.q + this.setup; },
      get bench() { return (this.p.benchmark_moq_qty || 500) * (this.p.benchmark_unit_sen || 0); },
      get freed() { return this.bench - this.total; },
      get benchNote() {
        return `Benchmark assumption: a conventional custom-printed factory run of ${this.p.benchmark_moq_qty} pcs at ${KK.rm(this.p.benchmark_unit_sen)}/pc = ${KK.rm(this.bench)}. A stated estimate for comparison only — excludes plates, delivery and storage.`;
      },
      get nextTier() {
        const t = this.p.pricing_tiers.find((t) => t.min > this.q);
        if (!t) return "";
        const waiveNote = this.setup > 0 && t.min >= (STORE_CONFIG.printSetupWaiveQty || 250) ? " & waive the RM 25 setup fee" : "";
        return `Add ${t.min - this.q} more to pay ${KK.rm(KK.unitSen(this.p, t.min, this.mode, this.opts, this.turnaround))}/pc${waiveNote}.`;
      },
      bump(d) {
        const step = this.p.moq >= 100 ? 50 : this.p.moq >= 20 ? 10 : this.p.moq >= 6 ? 6 : 1;
        this.qty = Math.max(this.p.moq, this.q + d * step);
      },
      fixQty() { this.qty = this.q; },

      /* preview */
      get kraftFace() { return this.p.surface === "kraft"; },
      get safe() { return SAFE[this.p.shape] || SAFE.mailer; },
      get faceSVG() {
        switch (this.p.shape) {
          case "rigidbox": return rigidSVG();
          case "tuckbox": return tuckBoxFace();
          case "sleeve": return sleeveFace(this.p.surface);
          case "card": return cardFace(this.p.surface);
          case "round": return stickerFace(false);
          case "rect": return stickerFace(true);
          case "tag": return tagFace(this.p.surface);
          case "mailerbag": return bagFace(false);
          case "carrybag": return bagFace(true);
          case "dustbag": return dustBagFace();
          case "pouch": return pouchFace();
          case "honeycomb": return KK.honeycombSVG();
          case "tissue": return tissueFace();
          case "tape": return tapeFace();
          case "samplekit": return KK.sampleKitSVG();
          default: return lidSVG(this.p.surface === "white");
        }
      },
      get safeStyle() { const s = this.safe; return `left:${s.l}%;top:${s.t}%;width:${s.w}%;height:${s.h}%`; },
      get artStyle() {
        const s = this.safe;
        const cx = s.l + s.w / 2 + (this.posX / 100) * s.w, cy = s.t + s.h / 2 + (this.posY / 100) * s.h;
        return `left:${cx}%;top:${cy}%;width:${(s.w * this.scale) / 100}%;max-height:${s.h}%;object-fit:contain`;
      },
      useDemo(k) { this.logo = { src: DEMO_LOGOS[k].src, demo: k }; this.fileName = ""; this.filePath = ""; this.fileMsg = `Loaded sample logo: ${DEMO_LOGOS[k].name}`; this.fileErr = false; this.meta = { vector: true, size: 2000 }; this.runPreflight(); },
      runPreflight() { this.pf = this.meta && this.p ? KK.preflight(this.p, this.meta, this.scale) : null; },
      async onFile(e) {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        this.fileErr = false;
        if (f.size > 20 * 1024 * 1024) { this.fileErr = true; this.fileMsg = "That file is over 20 MB — please compress it or send it on WhatsApp."; e.target.value = ""; return; }
        if (!/\.(png|svg|jpe?g|pdf|ai)$/i.test(f.name)) { this.fileErr = true; this.fileMsg = "Please upload PNG, SVG, JPG, PDF or AI."; e.target.value = ""; return; }
        this.fileName = f.name;
        this.logo = /\.(png|svg|jpe?g)$/i.test(f.name) ? { src: URL.createObjectURL(f), demo: null } : null;
        this.meta = await KK.imageMeta(f); this.runPreflight();
        this.fileMsg = "Uploading…";
        try {
          this.filePath = await KK.db.uploadArtwork(f);
          KK.db.preflightServer(this.filePath, this.p.sku, this.scale).then((r) => { if (r && r.status === "fail" && this.pf) this.pf = r; });
          this.fileMsg = `Attached: ${f.name} — ready for pre-press proof`;
        } catch (err) { this.fileErr = true; this.fileMsg = "Upload failed — you can still order and send the file on WhatsApp."; }
      },
      addToCart() {
        const mode = KK.normMode(this.p, this.mode);
        if (mode === "upload" && !this.logo && !this.fileName) {
          this.fileErr = true; this.fileMsg = "Pick a sample logo or upload your artwork first — or switch to Plain stock."; return;
        }
        if (mode === "template" && !this.brand.trim()) { this.brand = this.brand.trim(); alertBrand(); return; }
        Alpine.store("cart").add({
          sku: this.p.sku, qty: this.q, mode, ink: this.printed ? this.ink : null,
          demo_logo: mode === "upload" && this.logo ? this.logo.demo : null,
          artwork_name: mode === "upload" ? (this.fileName || (this.logo && this.logo.demo ? "Sample: " + DEMO_LOGOS[this.logo.demo].name : "")) : null,
          artwork_path: mode === "upload" ? this.filePath || null : null,
          template_id: mode === "template" ? this.tpl : null,
          template_inputs: mode === "template" ? { brand: this.brand.trim(), handle: this.handle.trim(), tagline: this.tagline.trim() } : null,
          placement: this.printed ? { scale: this.scale, x: this.posX, y: this.posY } : null,
          options: this.printed ? KK.cleanOptions(this.p, this.opts) : null,
          turnaround: this.turnaround,
          preflight: mode === "upload" && this.pf ? this.pf.status : null
        });
      }
    }));
  });
  function alertBrand() { const el = document.querySelector('input[placeholder="Luma Skin"]'); if (el) { el.focus(); el.classList.add("ring-2", "ring-red-500"); setTimeout(() => el.classList.remove("ring-2", "ring-red-500"), 1800); } }
})();
