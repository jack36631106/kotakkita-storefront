/* Page logic for index.html */
(function () {
  const C = window.STORE_CONFIG;

  document.addEventListener("alpine:init", () => {
    Alpine.data("home", () => ({
      shopTab: "best",
      recent: [],
      init() { this.recent = KK.recent().slice(0, 6); },

      /* 02 · categories (4 product-type groups) */
      get categories() {
        const lead = {
          mailer_boxes: "MB-M",
          mailer_bags: "PM-M",
          folding_cartons: "FC-COS",
          accessories: "AC-FILL"
        };
        return (window.PRODUCT_GROUPS || []).filter((g) => g.id !== "popular").map((g) => {
          const items = (g.skus || []).map(KK.product).filter(Boolean);
          return {
            id: g.id,
            label: g.label,
            sku: lead[g.id] || (items[0] && items[0].sku) || "MB-M",
            pic: KK.productPic(KK.product(lead[g.id]) || items[0], null),
            items: items.slice(0, 3).map((p) => p.title),
            from: items.length ? Math.min(...items.map(KK.fromSen)) : 105
          };
        });
      },
      slide(id, d) { const r = document.getElementById(id); if (r) r.scrollBy({ left: d * Math.min(r.clientWidth * 0.8, 600), behavior: "smooth" }); },

      /* 04 · shop grid */
      get shopList() {
        if (this.shopTab === "new") return CATALOG.slice().sort((a, b) => (b.added_on || "").localeCompare(a.added_on || "")).slice(0, 8);
        return ["MB-M", "MB-S", "PM-M", "FC-COS", "FC-FOD", "AC-TAPE", "AC-FILL", "AC-CARD"].map(KK.product).filter(Boolean);
      },

      /* 03 · true facts only */
      get facts() {
        return [
          { n: String(Math.min(...CATALOG.filter((p) => p.category === "mailer_box").map((p) => p.moq))), label: "Box &amp; bag<br>minimum" },
          { n: String(CATALOG.length), label: "Core &amp; add-on<br>online SKUs" },
          { n: String(CATALOG.filter((p) => p.category === "mailer_box").length), label: "Standard mailer<br>box sizes" },
          { n: String(C.turnaround.express.printedDays), label: "Day express<br>(+20%)" }
        ];
      },

      compare: [
        ["Minimum order", "500–1,000 pcs", "From 50 pcs (Folding cartons: 100)"],
        ["Corrugated Mailer Boxes", "Plain bulk bundles or costly plates", "5 standard brown kraft sizes + optional logo print"],
        ["Apparel Mailer Bags", "Thin plastic poly mailers or leaky paper", "160–200 gsm thickened kraft + eco rain-safe barrier"],
        ["Brand Inner Cartons", "1,000+ MOQ with plastic film", "350 gsm FSC cartons with CMYK + aqueous varnish"],
        ["Packing Add-Ons", "Separate Shopee suppliers & OPP tape", "1-click Paper Tape, Filler Paper, Stickers & Cards"]
      ],

      faq: [
        ["What are your 3 main packaging lines?", "1) Corrugated Mailer Boxes (5 standard sizes XS–XL in natural kraft, plain stock default with optional logo print), 2) Water-Resistant & Extra-Thick Paper Mailer Bags (3 apparel sizes S–L), and 3) FSC Paperboard Folding Cartons (brand-grade CMYK cartons for cosmetics, supplements & food)."],
        ["Are your paper mailer bags waterproof for rainy transit?", "Yes. PM-S, PM-M and PM-L use thickened 160–200 gsm kraft/recycled paper finished with an eco plant-wax or aqueous water-resistant barrier coating so they resist rain splashes without plastic poly film."],
        ["Do Corrugated Mailer Boxes require printing?", "No — plain natural brown kraft stock is our primary ready-stock option for fastest dispatch and lowest cost. You can toggle Preset Template or Add Logo Print (+print surcharge) anytime in the 3D Studio."],
        ["Why do FSC Folding Cartons have a 100-pc minimum & custom print?", "Our FSC Folding Cartons (FC-COS, FC-SUP, FC-FOD) are 350 gsm smooth retail inner boxes built for brands showcasing products on store/marketplace pages, printed full-color CMYK with water-based varnish included."],
        ["Can I add tape, filler paper, stickers and cards to my box order?", "Yes — all 4 Packing Add-On Accessories (AC-TAPE, AC-FILL, AC-STKR, AC-CARD) are ready-sourced stock items you can add in 1 click directly inside the 3D Studio or Cart Drawer."],
        ["How do I pay & verify orders?", "FPX online banking, Visa/Mastercard, GrabPay, or DuitNow transfer with receipt upload. All totals are re-calculated from our SQLite products table on server.mjs."]
      ]
    }));

    /* 03 · live 3D studio on the home page */
    Alpine.data("homeStudio", () => ({
      sku: "MB-M", logo: "beauty", live: false,
      skus: [
        { sku: "MB-M", label: "Mailer box M" },
        { sku: "MB-L", label: "Heavy B-Flute L" },
        { sku: "PM-M", label: "Water-resistant bag" },
        { sku: "FC-COS", label: "FSC cosmetic carton" },
        { sku: "AC-TAPE", label: "Paper packing tape" },
        { sku: "AC-CARD", label: "Thank-you card" }
      ],
      get p() { return KK.product(this.sku); },
      get state() {
        return { product: this.p, mode: "upload", ink: "dark", logoSrc: DEMO_LOGOS[this.logo].src, fileName: "", scale: 70, posX: 0, posY: 0, tpl: "center", brand: "", handle: "", tagline: "" };
      },
      init() {
        const push = () => {
          if (!window.KK3D || !window.KK3D.supported) return;
          const el = document.getElementById("viewer3d");
          if (el && window.KK3D.mount(el)) { window.KK3D.update(this.state); this.live = true; }
        };
        const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); push(); window.addEventListener("kk3d:ready", push); } }, { rootMargin: "300px" });
        io.observe(this.$el);
        this.$watch("state", () => { if (this.live) window.KK3D.update(this.state); });
      }
    }));
  });
})();
