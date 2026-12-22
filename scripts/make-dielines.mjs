// Zero-dependency vector PDF 1.4 dieline generator for all 15 active KotakKita SKUs.
// Reads CATALOG directly from assets/data.js and writes crisp architectural dielines to dielines/<SKU>.pdf.
// Run: node scripts/make-dielines.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const outDir = new URL("../dielines/", import.meta.url);
mkdirSync(outDir, { recursive: true });

const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL("assets/data.js", root), "utf8"), ctx);
const catalog = ctx.window.CATALOG || [];

const MM_TO_PT = 72 / 25.4;
const PAGE_W = 595.28; // A4 portrait width (pt)
const PAGE_H = 841.89; // A4 portrait height (pt)

const pdfEsc = (s) => String(s || "")
  .replace(/[^\x20-\x7e]/g, "-")
  .replace(/\\/g, "\\\\")
  .replace(/\(/g, "\\(")
  .replace(/\)/g, "\\)");

function parseDims(s) {
  const m = String(s || "").match(/\d+/g);
  return m ? m.map(Number) : [180, 130, 50];
}

function buildDielinePdf(p) {
  const [pw, ph] = Array.isArray(p.print_area_mm) ? p.print_area_mm : [120, 90];
  const dims = parseDims(p.outer_dimensions_mm || p.inner_dimensions_mm);
  const wMm = dims[0] || pw;
  const dMm = dims[1] || ph;
  const hMm = dims[2] || 0;

  // Compute flat drawing bounding box in mm, then scale nicely into drawing frame (495pt x 430pt)
  const isBox = p.shape === "mailer" || p.shape === "rigidbox" || p.shape === "samplekit";
  const isTuck = p.shape === "tuckbox";
  const isRound = p.shape === "round";
  const flatW = isBox ? wMm + 2 * Math.max(hMm, 22) : isTuck ? 2 * (wMm + dMm) + 18 : Math.max(wMm, pw);
  const flatH = isBox ? dMm * 2 + 3 * Math.max(hMm, 22) : isTuck ? hMm + 2 * dMm + 30 : Math.max(dMm, ph);

  const boxLeft = 50, boxBottom = 215, boxW = PAGE_W - 100, boxH = 445;
  const scale = Math.min((boxW - 60) / (flatW * MM_TO_PT), (boxH - 60) / (flatH * MM_TO_PT), 2.4);
  const ptPerMm = MM_TO_PT * scale;
  const cx = PAGE_W / 2;
  const cy = boxBottom + boxH / 2;

  const cmds = [];
  const txt = (x, y, size, str, bold = false) => {
    cmds.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td (${pdfEsc(str)}) Tj ET`);
  };
  const rect = (x, y, w, h, op = "S") => {
    cmds.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${op}`);
  };
  const line = (x1, y1, x2, y2) => {
    cmds.push(`${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`);
  };

  // Page border & header block
  cmds.push("0.85 w 0.12 0.14 0.12 RG");
  rect(36, 36, PAGE_W - 72, PAGE_H - 72, "S");

  cmds.push("0.11 0.12 0.10 rg");
  txt(52, PAGE_H - 72, 16, `KOTAKKITA DIELINE SPEC — ${p.sku}`, true);
  txt(52, PAGE_H - 92, 11, `${p.title} (${String(p.category || "").replace(/_/g, " ").toUpperCase()} · MOQ ${p.moq})`);
  cmds.push("0.4 w 0.65 0.65 0.62 RG");
  line(52, PAGE_H - 106, PAGE_W - 52, PAGE_H - 106);

  // Spec grid
  cmds.push("0.22 0.24 0.21 rg");
  txt(52, PAGE_H - 126, 9.5, `Inner dimensions: ${p.inner_dimensions_mm || "—"}   |   Outer dimensions: ${p.outer_dimensions_mm || "—"}`);
  txt(52, PAGE_H - 142, 9.5, `Safe print area: ${pw} x ${ph} mm   |   Print mode: ${p.supports_custom ? "Printable (AQ / Soy Ink)" : "Plain unprinted stock (Eco Mono-Material)"}`);
  txt(52, PAGE_H - 158, 9.5, `Substrate: ${p.material_spec}`);

  // Drawing canvas subtle background
  cmds.push("0.969 0.957 0.933 rg");
  rect(boxLeft, boxBottom, boxW, boxH, "f");
  cmds.push("0.5 w 0.80 0.78 0.74 RG");
  rect(boxLeft, boxBottom, boxW, boxH, "S");

  if (isBox) {
    const W = wMm * ptPerMm;
    const D = dMm * ptPerMm;
    const H = Math.max(hMm, 22) * ptPerMm;
    const bx = cx - W / 2;
    const by = cy - D / 2;

    // Cut outline (dark ink solid)
    cmds.push("1.1 w 0.12 0.14 0.12 RG [] 0 d");
    rect(bx, by, W, D, "S"); // Base
    rect(bx, by + D, W, H, "S"); // Back wall
    rect(bx, by + D + H, W, D, "S"); // Top lid
    rect(bx, by + D * 2 + H, W, H * 0.55, "S"); // Tuck flap
    rect(bx, by - H, W, H, "S"); // Front wall
    rect(bx - H, by, H, D, "S"); // Left wall
    rect(bx + W, by, H, D, "S"); // Right wall

    // Crease / fold lines (terracotta dashed)
    cmds.push("0.8 w 0.70 0.28 0.16 RG [4 3] 0 d");
    line(bx, by, bx + W, by);
    line(bx, by + D, bx + W, by + D);
    line(bx, by + D + H, bx + W, by + D + H);
    line(bx, by + D * 2 + H, bx + W, by + D * 2 + H);
    line(bx, by, bx, by + D);
    line(bx + W, by, bx + W, by + D);

    // Printable safe area on top lid (stamp blue dashed)
    if (p.supports_custom) {
      const sw = pw * ptPerMm;
      const sh = ph * ptPerMm;
      cmds.push("0.9 w 0.16 0.24 0.78 RG [3 2] 0 d");
      rect(cx - sw / 2, by + D + H + (D - sh) / 2, sw, sh, "S");
    }
  } else if (isTuck) {
    const W = wMm * ptPerMm;
    const D = dMm * ptPerMm;
    const H = Math.max(hMm, 40) * ptPerMm;
    const G = 12 * ptPerMm;
    const flap = Math.min(D, 16 * ptPerMm);
    const totalW = G + 2 * (W + D);
    const x0 = cx - totalW / 2;
    const xGlue = x0;
    const xFront = x0 + G;
    const xRight = xFront + W;
    const xBack = xRight + D;
    const xLeft = xBack + W;
    const y0 = cy - H / 2;

    cmds.push("1.1 w 0.12 0.14 0.12 RG [] 0 d");
    rect(xGlue, y0 + 6, G, H - 12, "S");
    rect(xFront, y0, W, H, "S");
    rect(xRight, y0, D, H, "S");
    rect(xBack, y0, W, H, "S");
    rect(xLeft, y0, D, H, "S");
    // Top closure & tuck flap + dust flaps
    rect(xBack, y0 + H, W, D, "S");
    rect(xBack, y0 + H + D, W, flap, "S");
    rect(xRight, y0 + H, D, D * 0.72, "S");
    rect(xLeft, y0 + H, D, D * 0.72, "S");
    // Bottom closure & tuck flap + dust flaps
    rect(xFront, y0 - D, W, D, "S");
    rect(xFront, y0 - D - flap, W, flap, "S");
    rect(xRight, y0 - D * 0.72, D, D * 0.72, "S");
    rect(xLeft, y0 - D * 0.72, D, D * 0.72, "S");

    cmds.push("0.8 w 0.70 0.28 0.16 RG [4 3] 0 d");
    line(xFront, y0, xFront, y0 + H);
    line(xRight, y0, xRight, y0 + H);
    line(xBack, y0, xBack, y0 + H);
    line(xLeft, y0, xLeft, y0 + H);
    line(xFront, y0, xLeft + D, y0);
    line(xFront, y0 + H, xLeft + D, y0 + H);

    const sw = pw * ptPerMm;
    const sh = ph * ptPerMm;
    cmds.push("0.9 w 0.16 0.24 0.78 RG [3 2] 0 d");
    rect(xFront + (W - sw) / 2, y0 + (H - sh) / 2, sw, sh, "S");
  } else if (isRound) {
    const r = (Math.max(wMm, pw + 6) / 2) * ptPerMm;
    const k = 0.55228475 * r;
    // Outer cut circle
    cmds.push("1.2 w 0.12 0.14 0.12 RG [] 0 d");
    cmds.push(`${(cx + r).toFixed(2)} ${cy.toFixed(2)} m`);
    cmds.push(`${(cx + r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx + k).toFixed(2)} ${(cy + r).toFixed(2)} ${cx.toFixed(2)} ${(cy + r).toFixed(2)} c`);
    cmds.push(`${(cx - k).toFixed(2)} ${(cy + r).toFixed(2)} ${(cx - r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx - r).toFixed(2)} ${cy.toFixed(2)} c`);
    cmds.push(`${(cx - r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx - k).toFixed(2)} ${(cy - r).toFixed(2)} ${cx.toFixed(2)} ${(cy - r).toFixed(2)} c`);
    cmds.push(`${(cx + k).toFixed(2)} ${(cy - r).toFixed(2)} ${(cx + r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx + r).toFixed(2)} ${cy.toFixed(2)} c S`);

    // Inner safe circle
    const sr = (pw / 2) * ptPerMm;
    const sk = 0.55228475 * sr;
    cmds.push("0.9 w 0.16 0.24 0.78 RG [3 2] 0 d");
    cmds.push(`${(cx + sr).toFixed(2)} ${cy.toFixed(2)} m`);
    cmds.push(`${(cx + sr).toFixed(2)} ${(cy + sk).toFixed(2)} ${(cx + sk).toFixed(2)} ${(cy + sr).toFixed(2)} ${cx.toFixed(2)} ${(cy + sr).toFixed(2)} c`);
    cmds.push(`${(cx - sk).toFixed(2)} ${(cy + sr).toFixed(2)} ${(cx - sr).toFixed(2)} ${(cy + sk).toFixed(2)} ${(cx - sr).toFixed(2)} ${cy.toFixed(2)} c`);
    cmds.push(`${(cx - sr).toFixed(2)} ${(cy - sk).toFixed(2)} ${(cx - sk).toFixed(2)} ${(cy - sr).toFixed(2)} ${cx.toFixed(2)} ${(cy - sr).toFixed(2)} c`);
    cmds.push(`${(cx + sk).toFixed(2)} ${(cy - sr).toFixed(2)} ${(cx + sr).toFixed(2)} ${(cy - sk).toFixed(2)} ${(cx + sr).toFixed(2)} ${cy.toFixed(2)} c S`);
  } else {
    const W = Math.max(wMm, pw + 10) * ptPerMm;
    const H = Math.max(dMm, ph + 10) * ptPerMm;
    cmds.push("1.1 w 0.12 0.14 0.12 RG [] 0 d");
    rect(cx - W / 2, cy - H / 2, W, H, "S");

    if (p.shape === "tape") {
      cmds.push("0.7 w 0.70 0.28 0.16 RG [4 3] 0 d");
      line(cx - W / 2 + W * 0.33, cy - H / 2, cx - W / 2 + W * 0.33, cy + H / 2);
      line(cx - W / 2 + W * 0.67, cy - H / 2, cx - W / 2 + W * 0.67, cy + H / 2);
    }

    if (p.supports_custom) {
      const sw = pw * ptPerMm;
      const sh = ph * ptPerMm;
      cmds.push("0.9 w 0.16 0.24 0.78 RG [3 2] 0 d");
      rect(cx - sw / 2, cy - sh / 2, sw, sh, "S");
    }
  }

  // Legend & instructions footer
  cmds.push("0.11 0.12 0.10 rg [] 0 d");
  txt(52, 185, 10, "DIELINE LEGEND & PRE-PRESS RULES (100% PLASTIC-FREE / MONO-MATERIAL)", true);
  cmds.push("1.2 w 0.12 0.14 0.12 RG [] 0 d");
  line(52, 168, 86, 168);
  txt(94, 165, 9, "Cut / Trim line (Outer die)");
  cmds.push("0.9 w 0.70 0.28 0.16 RG [4 3] 0 d");
  line(240, 168, 274, 168);
  txt(282, 165, 9, "Crease / Fold line (Do not print critical text)");
  cmds.push("0.9 w 0.16 0.24 0.78 RG [3 2] 0 d");
  line(52, 150, 86, 150);
  txt(94, 147, 9, `Safe artwork zone (${pw} x ${ph} mm) — keep logos/text inside dashed border`);

  cmds.push("0.22 0.24 0.21 rg");
  txt(52, 120, 9, "1. Keep all artwork in vector SVG/PDF or 300+ DPI PNG with 3 mm bleed where artwork reaches trim.");
  txt(52, 104, 9, "2. No plastic BOPP lamination — KotakKita uses Soy/Water-based ink, AQ Varnish, or Blind Deboss only.");
  txt(52, 88, 9, `3. Minimum Order Quantity: ${p.moq} | Weight per unit: ${p.weight_grams} g | Scale indicator: Not 1:1 (fit to A4).`);
  txt(52, 54, 8, `Generated by scripts/make-dielines.mjs · KotakKita Packaging Sdn. Bhd. · ${p.sku}`);

  const stream = cmds.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    `3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj`,
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj",
    `6 0 obj << /Length ${Buffer.byteLength(stream, "latin1")} >> stream\n${stream}\nendstream endobj`
  ];

  let out = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(out, "latin1"));
    out += obj + "\n";
  }
  const xrefOffset = Buffer.byteLength(out, "latin1");
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    out += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  out += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(out, "latin1");
}

for (const p of catalog) {
  const buf = buildDielinePdf(p);
  writeFileSync(new URL(`${p.sku}.pdf`, outDir), buf);
}
console.log(`make-dielines.mjs: generated ${catalog.length} PDF dielines in dielines/`);
