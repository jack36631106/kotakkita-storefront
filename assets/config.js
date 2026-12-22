/* =====================================================================
   STORE CONFIG — edit this file to go live.
   All money is stored in integer SEN (RM 3.80 = 380).
   ===================================================================== */
window.STORE_CONFIG = {
  brand: "KotakKita",                     // KotakKita
  tagline: "Plastic-free mailer boxes, rain-safe paper bags, FSC folding cartons & packing essentials — low upfront cost from 50 pcs",
  currency: "MYR",
  region: "MY",                           // expandable: SG / ID / TH

  // SQL backend API base (empty = same-origin server.mjs /api/*; falls back to static demo mode if offline)
  apiBase: "",

  // WhatsApp number in international format, digits only (no +, no spaces)
  whatsapp: "60123456789",

  // DuitNow / bank details shown after checkout (replace with your business account)
  payment: {
    bank: "Maybank",
    accountName: "KOTAKKITA",
    accountNo: "5123 4567 8901",
    duitnowId: "202601234567 (SSM)",
    qrImage: ""                           // optional: path to your real DuitNow QR PNG, e.g. "assets/duitnow-qr.png"
  },

  // Weight-based shipping (grams). Mirrored server-side in server.mjs
  shipping: {
    west_my: { label: "West Malaysia (Peninsular)", firstKgSen: 800, addKgSen: 200 },
    east_my: { label: "East Malaysia (Sabah, Sarawak, Labuan)", firstKgSen: 1800, addKgSen: 1000 },
    freeWestThresholdSen: 30000,          // free West MY shipping from RM 300 (up to 15 kg)
    freeWestMaxKg: 15                     // excess weight above 15 kg billed at addKgSen/kg
  },

  // Low-MOQ print setup & digital proof fee (applied per printed non-carton line below waiveQty; waived at 250+ pcs)
  printSetupFeeSen: 2500,                 // RM 25.00
  printSetupWaiveQty: 250,

  // Turnaround (working days in production before dispatch). Mirrored in server.mjs
  turnaround: {
    standard: { label: "Standard", printedDays: 7, plainDays: 2, pct: 0 },
    express:  { label: "Express (2–3 days)", printedDays: 3, plainDays: 1, pct: 20 }   // +20% on the unit price
  },
  artworkTouchupSen: 1500,                // +RM 15.00 per order: convert Canva/screenshot into print-ready vector
  courierDays: { west_my: 2, east_my: 4 },
  // Malaysian public holidays that stop production (federal; CHECK and extend every year). Mirrored server-side.
  holidays: ["2026-12-25", "2027-01-01", "2027-02-06", "2027-02-07", "2027-02-08", "2027-03-10", "2027-03-11",
             "2027-05-01", "2027-05-17", "2027-05-20", "2027-06-07", "2027-08-31", "2027-09-16", "2027-12-25"],

  // Malaysian Asset-Light Supply Chain Partners (mirrored in sql/seed.sql print_partners table)
  demoPartners: [
    {
      id: "P-YFP",
      name: "YF Corrugated Packaging Sdn Bhd — Melaka",
      region: "west_my",
      max_sheets: 500,
      contact: "Melaka · Standard E-Flute & B-Flute natural kraft mailer boxes + optional logo print",
      materials: [
        "eflute-kraft-250",
        "bflute-kraft-300"
      ]
    },
    {
      id: "P-BAG",
      name: "Klang Valley Eco Mailer Bag Mill — Selangor",
      region: "west_my",
      max_sheets: 500,
      contact: "Selangor · Thickened kraft & recycled paper apparel mailer bags with eco water-resistant coating",
      materials: [
        "kraft-waterproof-160",
        "kraft-waterproof-180",
        "kraft-waterproof-200"
      ]
    },
    {
      id: "P-FSC",
      name: "Selangor FSC Offset & Folding Carton Press — Shah Alam",
      region: "west_my",
      max_sheets: 400,
      contact: "Shah Alam · Full-color CMYK FSC paperboard folding cartons for cosmetics, supplements & food",
      materials: [
        "fsc-carton-350",
        "fsc-foodboard-350"
      ]
    },
    {
      id: "P-SUP",
      name: "Ready-Stock Seller Essentials Wholesale — Petaling Jaya",
      region: "west_my",
      max_sheets: 400,
      contact: "PJ · Ready-sourced paper packing tape, honeycomb filler paper, eco seal stickers & thank-you cards",
      materials: [
        "tape-kraft-48",
        "honeycomb-kraft-80",
        "label-kraft-90",
        "card-fsc-300"
      ]
    }
  ],

  // Home-page flagship highlight
  featuredOffer: {
    sku: "MB-M",
    eyebrow: "Absolute Flagship · 5 Standard Sizes",
    headline: "Natural brown kraft corrugated mailer boxes — plain stock or logo upgrade",
    blurb: "Plain natural kraft stock ships fast at the lowest per-unit price, with optional custom logo print from 50 pcs.",
    promoCode: ""
  },

  // Marketplaces your customers sell on (shown as plain text, no logos)
  sellerChannels: ["Shopee", "TikTok Shop", "Lazada", "Instagram", "Facebook Shops", "WhatsApp Business"]
};
