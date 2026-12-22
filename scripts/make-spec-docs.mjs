// Zero-dependency PDF generator for KotakKita material specification summaries.
// Usage: node scripts/make-spec-docs.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "docs");
mkdirSync(outDir, { recursive: true });

function esc(s) {
  return String(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildPdf(title, subtitle, sections) {
  const lines = [];
  const push = (text, x, y, font, size, color = "0.08 0.11 0.18") => {
    lines.push(`${color} rg BT /${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${esc(text)}) Tj ET`);
  };

  // Header band
  lines.push("0.059 0.114 0.200 rg 0 740 595 102 re f");
  push("KOTAKKITA PACKAGING SDN. BHD.", 48, 804, "F2", 10, "0.78 0.64 0.49");
  push(title, 48, 776, "F2", 20, "0.97 0.95 0.92");
  push(subtitle, 48, 756, "F1", 10, "0.86 0.88 0.91");

  let y = 702;
  for (const sec of sections) {
    lines.push(`0.88 0.86 0.82 rg 48 ${y + 12} 499 0.8 re f`);
    push(sec.heading.toUpperCase(), 48, y - 6, "F2", 9.5, "0.14 0.45 0.59");
    y -= 24;
    for (const row of sec.lines) {
      push(row, 48, y, "F1", 10.5, "0.12 0.14 0.16");
      y -= 16;
    }
    y -= 14;
  }

  // Footer
  lines.push("0.88 0.86 0.82 rg 48 58 499 0.8 re f");
  push("Material Specification Summary Sheet - Sample reference document for buyer review.", 48, 42, "F1", 8.5, "0.45 0.47 0.50");
  push("All KotakKita SKUs exclude plastic OPP lamination, vinyl film, and poly bubble wrap.", 48, 30, "F1", 8.5, "0.45 0.47 0.50");

  const stream = lines.join("\n");
  const objs = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj",
    `6 0 obj << /Length ${Buffer.byteLength(stream, "utf8")} >> stream\n${stream}\nendstream endobj`
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objs) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj + "\n";
  }
  const xrefPos = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objs.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  pdf += `trailer << /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return pdf;
}

const docs = [
  {
    file: "FSC-Spec-Summary.pdf",
    title: "FSC Board & Natural Kraft Specification",
    subtitle: "Ref: KK-FSC-250 / KK-FSC-300 / KK-FSC-350  |  Issued: December 2026",
    sections: [
      {
        heading: "1. Covered Product Lines",
        lines: [
          "- Corrugated Mailer Boxes (XS, S, M): 250 gsm natural brown kraft E-Flute (mono-material)",
          "- Corrugated Mailer Boxes (L, XL): 300 gsm heavy B-Flute natural kraft corrugated",
          "- FSC Folding Cartons (FC-COS, FC-SUP, FC-FOD): 350 gsm smooth virgin FSC paperboard",
          "- FSC Recycled Thank-You Cards (AC-CARD): 300 gsm uncoated FSC recycled card"
        ]
      },
      {
        heading: "2. Material & Printing Standards",
        lines: [
          "- Paper fibre sourcing: Responsibly managed forestry (FSC Mix / FSC Recycled stock grades)",
          "- Lamination: NONE (zero plastic BOPP/PET matte or gloss film applied)",
          "- Ink system: Water-based aqueous / soy-based low-VOC inks for all custom logo printing",
          "- Surface coating (optional): Water-based matte or satin protective varnish"
        ]
      },
      {
        heading: "3. End-of-Life & Recycling Guidance (Malaysia)",
        lines: [
          "- Flatten boxes along crease lines and keep clean and dry.",
          "- Seal with kraft paper packing tape (AC-TAPE) and paper stickers (AC-STKR) so no peeling is needed.",
          "- Dispose into Malaysia blue paper/cardboard recycling bins or local buy-back centres."
        ]
      }
    ]
  },
  {
    file: "Water-Resistant-Barrier-Spec.pdf",
    title: "Eco Water-Resistant Barrier Specification",
    subtitle: "Ref: KK-WR-160 / KK-WR-180 / KK-WR-200  |  Issued: December 2026",
    sections: [
      {
        heading: "1. Covered Mailer Bag SKUs",
        lines: [
          "- PM-S (220 x 320 mm): 160 gsm recycled kraft + plant-wax moisture barrier coating",
          "- PM-M (280 x 380 mm): 180 gsm thickened kraft + aqueous water-repellent barrier",
          "- PM-L (350 x 450 x 80 mm): 200 gsm double-ply gusseted kraft + moisture-shielded coating"
        ]
      },
      {
        heading: "2. Transit & Weather Performance",
        lines: [
          "- Designed to resist rain splashes and damp courier handling during Peninsular & East MY delivery.",
          "- Integrated peel-and-seal adhesive strip plus easy-open tear strip for tamper-evident closure.",
          "- Zero polyethylene (PE) inner film lamination, allowing easier paper pulping and recycling."
        ]
      },
      {
        heading: "3. Storage Recommendations",
        lines: [
          "- Store flat in a cool, dry location away from direct sunlight and floor moisture.",
          "- Best used within 12 months of receipt for optimal peel-and-seal strip adhesion."
        ]
      }
    ]
  },
  {
    file: "Food-Grade-Paperboard-Spec.pdf",
    title: "Food-Grade Folding Carton & Ink Specification",
    subtitle: "Ref: KK-FSC-FOOD / KK-INK-FOOD  |  Issued: December 2026",
    sections: [
      {
        heading: "1. Covered Packaging SKU",
        lines: [
          "- FC-FOD (120 x 80 x 160 mm): Specialty Food & Tea FSC Paperboard Folding Carton",
          "- Substrate: 350 gsm virgin FSC paperboard (no recycled greyback odours)",
          "- Exterior finish: Water-based satin protective varnish (zero plastic film)"
        ]
      },
      {
        heading: "2. Printing & Safety Notes",
        lines: [
          "- Low-migration soy / water-based CMYK inks intended for outer retail packaging.",
          "- Suitable for sealed drip coffee pouches, tea sachets, cookies, and dry packaged food.",
          "- Direct contact with wet, oily, or unpackaged food requires an approved food-safe inner pouch."
        ]
      },
      {
        heading: "3. Quality Control",
        lines: [
          "- Crease-cut tolerance: +/- 1.5 mm standard folding carton specification.",
          "- Batch inspection performed for board whiteness, odour neutrality, and tuck-tab snap fit."
        ]
      }
    ]
  }
];

for (const d of docs) {
  const full = path.join(outDir, d.file);
  writeFileSync(full, buildPdf(d.title, d.subtitle, d.sections), "binary");
  console.log("wrote", path.relative(root, full));
}
