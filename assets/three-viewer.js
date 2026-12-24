/* =====================================================================
   TerraPack 3D Studio — Three.js product viewer (ES module, vendored).
   - Zero shadows (clean flat-lit floating studio presentation)
   - Interactive hinged 3D unfold / flat-out (展开) mode (0 → 1)
   - Raycast click-on-part explanation hooks with visual highlight
   ===================================================================== */
import * as THREE from "./vendor/three.module.min.js";
import { OrbitControls } from "./vendor/OrbitControls.js";

const KRAFT = "#c99d68";
const KRAFT_DARK = "#a77b4a";
const WHITE = "#f6f5f1";
const COTTON = "#f4efe6";
const SEED = "#ece2cf";
const DEBOSS_SKUS = new Set();
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function surfaceColor(s) {
  if (s === "white") return WHITE;
  if (s === "cotton") return COTTON;
  if (s === "seed") return SEED;
  return KRAFT;
}

/* ---------- parsing ---------- */
function dims(p) {
  const nums = String(p.outer_dimensions_mm || "").match(/\d+(\.\d+)?/g) || [];
  const n = nums.map(Number);
  switch (p.shape) {
    case "round": return { w: n[0] || 50, h: n[0] || 50, d: 0.8 };
    case "rect": return { w: n[0] || 75, h: n[1] || 40, d: 0.8 };
    case "card": case "tag": return { w: n[0] || 100, h: n[1] || 148, d: (p.gsm || 350) >= 500 ? 2.2 : 1.4 };
    case "sleeve": return { w: 256, d: 204, h: 83, bandW: n[1] || 60 };
    case "mailerbag": return { w: n[0] || 250, h: n[1] || 350, d: 10 };
    case "tuckbox": return { w: n[0] || 70, d: n[1] || 70, h: n[2] || 120 };
    case "dustbag": return { w: n[0] || 200, h: n[1] || 280, d: 24 };
    case "pouch": return { w: n[0] || 150, h: n[1] || 220, d: n[2] || 70 };
    case "honeycomb": return { w: 300, h: 120, d: 120 };
    case "tissue": return { w: 500, h: 700, d: 0 };
    case "tape": return { w: 48, h: 48, d: 0 };
    case "rigidbox": return { w: n[0] || 230, d: n[1] || 170, h: n[2] || 80 };
    case "samplekit": return { w: 206, d: 154, h: 53 };
    default: return { w: n[0] || 200, d: n[1] || 150, h: n[2] || 60 };
  }
}

/* ---------- canvas textures ---------- */
const imgCache = new Map();
function loadImage(src) {
  if (!src) return Promise.resolve(null);
  if (imgCache.has(src)) return imgCache.get(src);
  const pr = new Promise((res) => {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
  });
  imgCache.set(src, pr);
  return pr;
}

function paper(ctx, w, h, color, seed) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  let s = seed || 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);

  if (color === SEED) {
    const flecks = Math.round((w * h) / 280);
    for (let i = 0; i < flecks; i++) {
      const rx = rnd() * w, ry = rnd() * h;
      const pick = rnd();
      ctx.fillStyle = pick < 0.45 ? "rgba(95,78,45,0.22)" : pick < 0.8 ? "rgba(74,98,56,0.20)" : "rgba(150,95,52,0.18)";
      ctx.beginPath();
      ctx.ellipse(rx, ry, 1 + rnd() * 2.6, 0.7 + rnd() * 1.4, rnd() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (color === COTTON) {
    ctx.strokeStyle = "rgba(120,100,75,0.045)";
    ctx.lineWidth = 1;
    for (let y = 0; y < h; y += 5) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    for (let x = 0; x < w; x += 6) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    return;
  }

  const kraft = color === KRAFT || color === KRAFT_DARK;
  const dots = Math.round((w * h) / (kraft ? 90 : 260));
  for (let i = 0; i < dots; i++) {
    const a = rnd() * (kraft ? 0.09 : 0.03);
    ctx.fillStyle = rnd() > 0.5 ? `rgba(70,40,15,${a})` : `rgba(255,245,225,${a})`;
    ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  if (kraft) {
    ctx.strokeStyle = "rgba(90,55,25,.07)";
    ctx.lineWidth = 1;
    for (let i = 0; i < (w * h) / 6000; i++) {
      const x = rnd() * w, y = rnd() * h, l = 6 + rnd() * 18, a = rnd() * Math.PI;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
    }
  }
}

function tintedLogo(img, color) {
  const c = document.createElement("canvas");
  c.width = img.naturalWidth || img.width || 480;
  c.height = img.naturalHeight || img.height || 240;
  const x = c.getContext("2d");
  x.drawImage(img, 0, 0, c.width, c.height);
  x.globalCompositeOperation = "source-in";
  x.fillStyle = color;
  x.fillRect(0, 0, c.width, c.height);
  return c;
}

function drawArt(ctx, st, img, cx, cy, maxW, maxH) {
  const isDeboss = !!(st.deboss || (st.product && DEBOSS_SKUS.has(st.product.sku) && (!st.opts || (st.opts.finish !== "water_ink" && st.opts.finish !== "deboss_ink"))));
  const ink = isDeboss ? "rgba(75,58,38,0.42)" : (st.ink === "white" ? "#ffffff" : st.ink === "navy" ? "#0f1d33" : st.ink === "forest" ? "#2f5d42" : st.ink === "rust" ? "#8b4528" : "#15171a");
  ctx.save();
  if (st.mode === "upload") {
    if (img) {
      const ar = (img.naturalWidth || 2) / (img.naturalHeight || 1);
      let w = maxW, h = w / ar;
      if (h > maxH) { h = maxH; w = h * ar; }
      if (isDeboss) {
        ctx.globalAlpha = 0.55;
        ctx.drawImage(tintedLogo(img, "rgba(255,252,245,0.85)"), cx - w / 2 + 2, cy - h / 2 + 2.5, w, h);
        ctx.globalAlpha = 0.48;
        ctx.drawImage(tintedLogo(img, "rgba(72,54,34,0.85)"), cx - w / 2 - 1, cy - h / 2 - 1.5, w, h);
      } else if (st.ink === "white") {
        ctx.globalAlpha = 0.94;
        ctx.drawImage(tintedLogo(img, "#fff"), cx - w / 2, cy - h / 2, w, h);
      } else if (st.ink && st.ink !== "dark") {
        ctx.globalAlpha = 0.92;
        ctx.drawImage(tintedLogo(img, ink), cx - w / 2, cy - h / 2, w, h);
      } else {
        ctx.globalCompositeOperation = "multiply";
        ctx.globalAlpha = 0.9;
        ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
      }
    } else {
      const w = maxW, h = Math.min(maxH, maxW / 2);
      ctx.setLineDash([10, 8]); ctx.lineWidth = Math.max(2, w / 120); ctx.strokeStyle = "#5f6e58";
      ctx.strokeRect(cx - w / 2, cy - h / 2, w, h);
      ctx.fillStyle = "#5f6e58"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = `600 ${Math.round(h / 6)}px Archivo, Arial, sans-serif`;
      ctx.fillText(st.fileName ? "Artwork attached" : (isDeboss ? "Blind deboss area" : "Your logo here"), cx, cy);
    }
  } else if (st.mode === "template") {
    const brand = (st.brand || "Your Brand").trim();
    const handle = st.handle ? "@" + st.handle.replace(/^@/, "") : "";
    const fs = maxW * 0.15;
    if (isDeboss) {
      ctx.shadowColor = "rgba(255,255,255,0.85)";
      ctx.shadowOffsetX = 1.5;
      ctx.shadowOffsetY = 2;
    }
    ctx.fillStyle = ink; ctx.strokeStyle = ink;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.globalAlpha = isDeboss ? 0.85 : (st.ink === "white" ? 0.95 : 0.9);
    const fit = (txt, weight, size, max, family) => {
      let s = size;
      ctx.font = `${weight} ${s}px ${family || "Archivo, Arial Black, sans-serif"}`;
      while (ctx.measureText(txt).width > max && s > 6) { s -= 1; ctx.font = `${weight} ${s}px ${family || "Archivo, Arial Black, sans-serif"}`; }
      return s;
    };
    if (st.tpl === "stamp") {
      const r = Math.min(maxW, maxH) / 2;
      ctx.lineWidth = r * 0.08;
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2); ctx.stroke();
      fit(brand.toUpperCase(), 900, r * 0.38, r * 1.5);
      ctx.fillText(brand.toUpperCase(), cx, cy - r * 0.08);
      const tag = (st.tagline || "Handmade in Malaysia").toUpperCase();
      fit(tag, 500, r * 0.13, r * 1.45, "Archivo, Arial, sans-serif");
      ctx.fillText(tag, cx, cy + r * 0.32);
    } else if (st.tpl === "corner") {
      const s1 = fit(brand, 900, fs * 0.8, maxW * 0.9);
      ctx.textAlign = "left";
      const bw = Math.max(ctx.measureText(brand).width, maxW * 0.35) + s1 * 0.8;
      const bh = s1 * 2.1;
      ctx.lineWidth = Math.max(2, s1 * 0.08);
      ctx.strokeRect(cx - bw / 2, cy - bh / 2, bw, bh);
      ctx.fillText(brand, cx - bw / 2 + s1 * 0.4, cy - s1 * 0.25);
      ctx.font = `600 ${Math.round(s1 * 0.38)}px Archivo, Arial, sans-serif`;
      ctx.fillText(handle || "@yourshop", cx - bw / 2 + s1 * 0.4, cy + s1 * 0.55);
    } else {
      const s1 = fit(brand.toUpperCase(), 900, fs, maxW);
      ctx.fillText(brand.toUpperCase(), cx, cy - (st.tagline || handle ? s1 * 0.35 : 0));
      let y = cy + s1 * 0.45;
      if (st.tagline) { ctx.font = `italic 400 ${Math.round(s1 * 0.38)}px Archivo, Georgia, serif`; ctx.fillText(st.tagline, cx, y); y += s1 * 0.45; }
      if (handle) { ctx.font = `600 ${Math.round(s1 * 0.32)}px Archivo, Arial, sans-serif`; ctx.fillText(handle, cx, y); }
    }
  }
  ctx.restore();
}

function faceTexture(st, img, faceW, faceH, surface, opts = {}) {
  const long = 1024;
  const W = faceW >= faceH ? long : Math.round((long * faceW) / faceH);
  const H = faceW >= faceH ? Math.round((long * faceH) / faceW) : long;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  paper(ctx, W, H, surface, opts.seed);
  if (opts.decorate) opts.decorate(ctx, W, H);
  if (st.mode !== "plain") {
    const safe = opts.safe || { l: 0.12, t: 0.12, w: 0.76, h: 0.76 };
    const sw = safe.w * W, sh = safe.h * H;
    const cx = safe.l * W + sw / 2 + (st.posX / 100) * sw;
    const cy = safe.t * H + sh / 2 + (st.posY / 100) * sh;
    drawArt(ctx, st, img, cx, cy, (sw * st.scale) / 100, sh);
  }
  return toTex(c);
}

function plainTexture(surface, w, h, seed, decorate) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  paper(ctx, w, h, surface, seed);
  if (decorate) decorate(ctx, w, h);
  return toTex(c);
}

function patternTexture(st, img, surface, tile, repeat) {
  const c = document.createElement("canvas");
  c.width = tile; c.height = tile;
  const ctx = c.getContext("2d");
  paper(ctx, tile, tile, surface, 3);
  if (st.mode !== "plain") {
    const sz = tile * 0.42 * (st.scale / 60);
    drawArt(ctx, st, img, tile * 0.28, tile * 0.3, sz, sz * 0.6);
    drawArt(ctx, st, img, tile * 0.78, tile * 0.8, sz, sz * 0.6);
  }
  const t = toTex(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  return t;
}

let maxAniso = 4;
function toTex(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  return t;
}
const mat = (map, extra) => new THREE.MeshStandardMaterial({ map, roughness: 0.9, metalness: 0, ...extra });

/* Attach clickable metadata to a mesh (so raycaster knows which zone was clicked) */
function tagPart(mesh, id, dimText) {
  mesh.userData.part = { id, dimText: dimText || "" };
  return mesh;
}

/* Crisp panel helper with crease border */
function panelMesh(w, h, t, topMat, bottomMat, edgeColor, partId, dimText) {
  const edge = mat(null, { color: edgeColor, roughness: 0.95 });
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, t, h),
    [edge, edge, topMat, bottomMat, edge, edge]
  );
  // Subtle fold-line outline so unfolded dieline reads crisply without shadows
  const lines = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(w, t, h)),
    new THREE.LineBasicMaterial({ color: 0x5c4226, transparent: true, opacity: 0.28 })
  );
  m.add(lines);
  return tagPart(m, partId, dimText);
}

/* ---------- 3D Geometry Builders (with unfold updaters!) ---------- */

/**
 * Hinged Corrugated Mailer Box — smoothly unfolds from 0 (closed) to 1 (flat dieline)!
 * Coordinates when unfold = 1 (flat on y=0, looking from above):
 *   Back edge -> Top Lid -> Front Tuck Flap
 *   Left Wall <- Base -> Right Wall
 *   Front Wall below Base
 */
function mailerBox(st, img, d, surface) {
  const g = new THREE.Group();
  const T = Math.max(1.8, Math.min(3.2, d.h * 0.032));
  const isWhite = surface === WHITE;
  const edgeCol = isWhite ? 0xd9d2c5 : 0x8f6639;
  const innerCol = surface === WHITE ? WHITE : KRAFT_DARK;
  const innerTex = plainTexture(innerCol, 256, 256, 13, (ctx, w, h) => {
    // Faint corrugated lines inside
    ctx.strokeStyle = isWhite ? "rgba(0,0,0,0.03)" : "rgba(60,35,10,0.08)";
    ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 10) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  });
  const baseOutTex = plainTexture(surface, 256, 256, 14);
  const sideOutTex = plainTexture(surface, 512, Math.max(64, Math.round((512 * d.h) / d.w)), 11, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(60,35,10,.16)"; ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, w - 8, h - 8);
  });
  const sideDOutTex = plainTexture(surface, 512, Math.max(64, Math.round((512 * d.h) / d.d)), 12, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(60,35,10,.22)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w * 0.15, 0); ctx.lineTo(w * 0.15, h); ctx.moveTo(w * 0.85, 0); ctx.lineTo(w * 0.85, h); ctx.stroke();
  });
  const lidOutTex = faceTexture(st, img, d.w, d.d, surface, {
    safe: { l: 0.12, t: 0.14, w: 0.76, h: 0.72 }, seed: 5,
    decorate: (ctx, w, h) => {
      // Subtle fold crease guide near front tuck
      ctx.setLineDash([12, 8]);
      ctx.strokeStyle = isWhite ? "rgba(21,70,91,0.18)" : "rgba(60,35,10,0.22)";
      ctx.lineWidth = 3;
      ctx.strokeRect(w * 0.12, h * 0.14, w * 0.76, h * 0.72);
      ctx.setLineDash([]);
    }
  });
  const flapOutTex = plainTexture(surface, 256, 64, 15);
  const dustTex = plainTexture(surface, 128, 256, 16);

  // 1. Base Panel (stays flat on y = 0)
  const base = panelMesh(d.w, d.d, T, mat(innerTex), mat(baseOutTex), edgeCol, "base", `${d.w} × ${d.d} mm`);
  base.position.y = T / 2;
  g.add(base);

  // 2. Back Wall (hinged at z = -d.d / 2)
  const backPivot = new THREE.Group();
  backPivot.position.set(0, T / 2, -d.d / 2);
  g.add(backPivot);
  const backWall = panelMesh(d.w, d.h, T, mat(innerTex), mat(sideOutTex), edgeCol, "back_wall", `${d.w} × ${d.h} mm`);
  backWall.position.set(0, 0, -d.h / 2);
  backPivot.add(backWall);

  // 3. Top Lid (hinged at rear edge of Back Wall, z = -d.h)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0, -d.h);
  backPivot.add(lidPivot);
  // Top face of lid = outer printable side when folded (rotates -90 - 90 = -180deg)
  // Wait: when backPivot rotates +90deg UP and lidPivot rotates +90deg FORWARD:
  // Normal +Y becomes -Z (back), then rotates forward to +Y -> Wait! Check right-hand rule:
  // Rotating +X by +90deg moves (0,0,-1) to (0,+1,0) [UP]! And (0,+1,0) to (0,0,+1) [INWARD]!
  // Rotating lidPivot further by +90deg moves (0,0,-1) to (0,0,+1) [FORWARD], and (0,+1,0) to (0,-1,0) [DOWN]!
  // So the lid's OUTER (printed) face is bottom (-Y) when flat unfolded OR top (+Y) when closed!
  // Let's keep printed logo visible in BOTH states cleanly: put printable lidOutTex on the outer (-Y) side AND a light inner print preview or mirror!
  // Better yet: make lid unfold BACK-SIDE facing UP so customer always sees the printed logo RIGHT-SIDE-UP when unfolded?!
  // Wait: when flat at 0deg, +Y is UP (toward viewer looking from above). So let's keep `innerTex` on +Y (inside) and `lidOutTex` on -Y (outside),
  // AND when fully flat unfolded (u=1) user can orbit under OR see crisp inner + outer! Even better: put a subtle printed artwork hint on the lid!
  // Actually, if we unfold the box so the OUTER printed side faces UP when flat (classic packaging dieline viewer!),
  // just fold flaps the exact real way with lidOutTex on the OUTER face (-Y in unfolded coords, which becomes +Y when folded closed!).
  // AND when unfolded, we put a subtle rotated replica on the inside only if dual-sided (`sides === 'both'`).
  const isDual = !!(st.opts && st.opts.sides === "both");
  const lidInnerMat = isDual ? mat(lidOutTex) : mat(innerTex);
  const lid = panelMesh(d.w, d.d, T, lidInnerMat, mat(lidOutTex), edgeCol, "top_lid", `${d.w} × ${d.d} mm`);
  lid.position.set(0, 0, -d.d / 2);
  lidPivot.add(lid);

  // 4. Front Tuck Flap (hinged at outer edge of Top Lid)
  const tuckH = Math.max(24, Math.min(d.h * 0.92, d.h - 2));
  const tuckPivot = new THREE.Group();
  tuckPivot.position.set(0, 0, -d.d);
  lidPivot.add(tuckPivot);
  const tuckFlap = panelMesh(d.w * 0.94, tuckH, T * 0.9, mat(innerTex), mat(flapOutTex), edgeCol, "front_flap", `${Math.round(d.w * 0.94)} × ${Math.round(tuckH)} mm`);
  tuckFlap.position.set(0, 0, -tuckH / 2);
  tuckPivot.add(tuckFlap);

  // 5. Lid Left & Right Dust Flaps (hinged at x = ±d.w/2 on Top Lid)
  const dustW = Math.max(18, Math.min(d.h * 0.88, d.d * 0.42));
  const lidDustLPivot = new THREE.Group();
  lidDustLPivot.position.set(-d.w / 2, 0, -d.d / 2);
  lidPivot.add(lidDustLPivot);
  const lidDustL = panelMesh(dustW, d.d * 0.92, T * 0.82, mat(innerTex), mat(dustTex), edgeCol, "dust_flap", `${Math.round(dustW)} × ${Math.round(d.d * 0.92)} mm`);
  lidDustL.position.set(-dustW / 2, 0, 0);
  lidDustLPivot.add(lidDustL);

  const lidDustRPivot = new THREE.Group();
  lidDustRPivot.position.set(d.w / 2, 0, -d.d / 2);
  lidPivot.add(lidDustRPivot);
  const lidDustR = panelMesh(dustW, d.d * 0.92, T * 0.82, mat(innerTex), mat(dustTex), edgeCol, "dust_flap", `${Math.round(dustW)} × ${Math.round(d.d * 0.92)} mm`);
  lidDustR.position.set(dustW / 2, 0, 0);
  lidDustRPivot.add(lidDustR);

  // 6. Front Wall (hinged at z = +d.d / 2)
  const frontPivot = new THREE.Group();
  frontPivot.position.set(0, T / 2, d.d / 2);
  g.add(frontPivot);
  const frontWall = panelMesh(d.w, d.h, T, mat(innerTex), mat(sideOutTex), edgeCol, "front_wall", `${d.w} × ${d.h} mm`);
  frontWall.position.set(0, 0, d.h / 2);
  frontPivot.add(frontWall);

  // 7. Left & Right Side Walls (hinged at x = ±d.w / 2)
  const leftPivot = new THREE.Group();
  leftPivot.position.set(-d.w / 2, T / 2, 0);
  g.add(leftPivot);
  const leftWall = panelMesh(d.h, d.d, T, mat(innerTex), mat(sideDOutTex), edgeCol, "side_wall", `${d.d} × ${d.h} mm`);
  leftWall.position.set(-d.h / 2, 0, 0);
  leftPivot.add(leftWall);

  const rightPivot = new THREE.Group();
  rightPivot.position.set(d.w / 2, T / 2, 0);
  g.add(rightPivot);
  const rightWall = panelMesh(d.h, d.d, T, mat(innerTex), mat(sideDOutTex), edgeCol, "side_wall", `${d.d} × ${d.h} mm`);
  rightWall.position.set(d.h / 2, 0, 0);
  rightPivot.add(rightWall);

  // 8. Front lock wings on Left & Right side walls (fold flat when unfolded)
  const wingLen = Math.max(18, Math.min(d.h * 0.88, 36));
  const wingLPivot = new THREE.Group();
  wingLPivot.position.set(-d.h, 0, 0);
  leftPivot.add(wingLPivot);
  const wingL = panelMesh(wingLen, d.d * 0.9, T * 0.78, mat(innerTex), mat(dustTex), edgeCol, "lock_tab", `${Math.round(wingLen)} × ${Math.round(d.d * 0.9)} mm`);
  wingL.position.set(-wingLen / 2, 0, 0);
  wingLPivot.add(wingL);

  const wingRPivot = new THREE.Group();
  wingRPivot.position.set(d.h, 0, 0);
  rightPivot.add(wingRPivot);
  const wingR = panelMesh(wingLen, d.d * 0.9, T * 0.78, mat(innerTex), mat(dustTex), edgeCol, "lock_tab", `${Math.round(wingLen)} × ${Math.round(d.d * 0.9)} mm`);
  wingR.position.set(wingLen / 2, 0, 0);
  wingRPivot.add(wingR);

  // Store fold animation updater (u: 0 = closed box, 1 = completely flat dieline!)
  g.userData.setUnfold = (u) => {
    const f = 1 - Math.max(0, Math.min(1, u)); // f=1 closed, f=0 flat
    const HP = Math.PI / 2;
    // Slight clearance during mid-fold so flaps never z-fight
    backPivot.rotation.x = f * HP;
    // When fully closed, lid sits cleanly over walls; when unfolding, swings smoothly open to flat!
    lidPivot.rotation.x = f * HP;
    tuckPivot.rotation.x = f * HP;
    // Dust flaps fold inward (+Z rotation on left, -Z on right) when closing
    lidDustLPivot.rotation.z = -f * HP * 0.99;
    lidDustRPivot.rotation.z = f * HP * 0.99;
    // Front & side walls fold UP toward viewer
    frontPivot.rotation.x = -f * HP;
    leftPivot.rotation.z = -f * HP;
    rightPivot.rotation.z = f * HP;
    wingLPivot.rotation.z = -f * HP * 0.96;
    wingRPivot.rotation.z = f * HP * 0.96;
    // Rotate whole box smoothly to outer-face-up press-sheet view when fully unfolded (like a real dieline!)
    g.rotation.x = u * Math.PI;
    g.position.y = u * (T + 2);
    g.position.z = -u * (d.d * 0.35);
  };
  g.userData.setUnfold(0);
  return g;
}

/**
 * Hinged Folding Carton (tuckbox) — unfolds vertically into flat retail carton dieline!
 */
function tuckBox(st, img, d, surface) {
  const g = new THREE.Group();
  const T = Math.max(1.2, Math.min(2.0, d.w * 0.02));
  const edgeCol = 0xd2cabd;
  const r = 0.68;

  const sideTex = plainTexture(surface, 256, Math.max(128, Math.round((256 * d.h) / Math.max(40, d.d))), 22, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(40,48,42,0.12)"; ctx.lineWidth = 2; ctx.strokeRect(4, 4, w - 8, h - 8);
  });
  const topTex = plainTexture(surface, 256, 256, 23, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(35,40,36,0.16)"; ctx.lineWidth = 3; ctx.strokeRect(10, 10, w - 20, h - 20);
  });
  const frontTex = faceTexture(st, img, d.w, d.h, surface, {
    safe: { l: 0.12, t: 0.14, w: 0.76, h: 0.72 }, seed: 21,
    decorate: (ctx, w, h) => {
      ctx.strokeStyle = "rgba(35,40,36,0.14)"; ctx.lineWidth = 3; ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.fillStyle = "rgba(47,107,74,0.16)"; ctx.fillRect(w * 0.14, h * 0.9, w * 0.72, Math.max(3, h * 0.015));
    }
  });
  const innerTex = plainTexture(surface, 128, 128, 24);
  const glueTex = plainTexture(COTTON, 64, 256, 25, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(15,29,51,0.18)"; ctx.setLineDash([8, 6]); ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, w - 8, h - 8);
  });

  // Pivot helper: panels lie upright in XY plane when unfolded (facing +Z!)
  const makePanel = (w, h, frontM, backM, partId, dimText) => {
    const edge = mat(null, { color: edgeCol });
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, T), [edge, edge, edge, edge, frontM, backM]);
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, T)), new THREE.LineBasicMaterial({ color: 0x3b4840, transparent: true, opacity: 0.25 })));
    return tagPart(m, partId, dimText);
  };

  // Back Panel (anchor center)
  const backPanel = makePanel(d.w, d.h, mat(sideTex, { roughness: r }), mat(innerTex, { roughness: r }), "back_wall", `${d.w} × ${d.h} mm`);
  g.add(backPanel);

  // Left Side Panel (hinged at -d.w/2)
  const leftP = new THREE.Group();
  leftP.position.set(-d.w / 2, 0, 0);
  g.add(leftP);
  const leftPanel = makePanel(d.d, d.h, mat(sideTex, { roughness: r }), mat(innerTex, { roughness: r }), "side_wall", `${d.d} × ${d.h} mm`);
  leftPanel.position.set(-d.d / 2, 0, 0);
  leftP.add(leftPanel);

  // Glue Tab (hinged at far left edge of Left Side)
  const glueW = Math.max(12, d.w * 0.22);
  const glueP = new THREE.Group();
  glueP.position.set(-d.d, 0, 0);
  leftP.add(glueP);
  const glueTab = makePanel(glueW, d.h * 0.96, mat(glueTex, { roughness: 0.95 }), mat(glueTex, { roughness: 0.95 }), "glue_tab", `${Math.round(glueW)} × ${Math.round(d.h * 0.96)} mm`);
  glueTab.position.set(-glueW / 2, 0, 0);
  glueP.add(glueTab);

  // Right Side Panel (hinged at +d.w/2)
  const rightP = new THREE.Group();
  rightP.position.set(d.w / 2, 0, 0);
  g.add(rightP);
  const rightPanel = makePanel(d.d, d.h, mat(sideTex, { roughness: r }), mat(innerTex, { roughness: r }), "side_wall", `${d.d} × ${d.h} mm`);
  rightPanel.position.set(d.d / 2, 0, 0);
  rightP.add(rightPanel);

  // Front Display Panel (hinged at far edge of Right Side — swings around to face customer!)
  const frontP = new THREE.Group();
  frontP.position.set(d.d, 0, 0);
  rightP.add(frontP);
  const frontPanel = makePanel(d.w, d.h, mat(frontTex, { roughness: r }), mat(innerTex, { roughness: r }), "tuck_body_front", `${d.w} × ${d.h} mm`);
  frontPanel.position.set(d.w / 2, 0, 0);
  frontP.add(frontPanel);

  // Top Closure Flap (hinged at top of Back Panel)
  const topP = new THREE.Group();
  topP.position.set(0, d.h / 2, 0);
  g.add(topP);
  const topFlap = makePanel(d.w, d.d, mat(topTex, { roughness: r }), mat(innerTex, { roughness: r }), "tuck_top_flap", `${d.w} × ${d.d} mm`);
  topFlap.position.set(0, d.d / 2, 0);
  topP.add(topFlap);

  // Top Tuck Tongue
  const tongH = Math.max(12, Math.min(22, d.d * 0.34));
  const tongP = new THREE.Group();
  tongP.position.set(0, d.d, 0);
  topP.add(tongP);
  const tongue = makePanel(d.w * 0.94, tongH, mat(topTex, { roughness: r }), mat(innerTex, { roughness: r }), "front_flap", `${Math.round(d.w * 0.94)} × ${Math.round(tongH)} mm`);
  tongue.position.set(0, tongH / 2, 0);
  tongP.add(tongue);

  // Bottom Closure Flap (hinged at bottom of Back Panel)
  const botP = new THREE.Group();
  botP.position.set(0, -d.h / 2, 0);
  g.add(botP);
  const botFlap = makePanel(d.w, d.d, mat(topTex, { roughness: r }), mat(innerTex, { roughness: r }), "base", `${d.w} × ${d.d} mm`);
  botFlap.position.set(0, -d.d / 2, 0);
  botP.add(botFlap);

  // Dust Flaps on Left/Right Top
  const dFlapH = Math.max(14, d.d * 0.45);
  const ldTopP = new THREE.Group(); ldTopP.position.set(-d.d / 2, d.h / 2, 0); leftP.add(ldTopP);
  const ldTop = makePanel(d.d * 0.9, dFlapH, mat(innerTex), mat(innerTex), "dust_flap", `${Math.round(d.d * 0.9)} × ${Math.round(dFlapH)} mm`);
  ldTop.position.set(0, dFlapH / 2, 0); ldTopP.add(ldTop);

  const rdTopP = new THREE.Group(); rdTopP.position.set(d.d / 2, d.h / 2, 0); rightP.add(rdTopP);
  const rdTop = makePanel(d.d * 0.9, dFlapH, mat(innerTex), mat(innerTex), "dust_flap", `${Math.round(d.d * 0.9)} × ${Math.round(dFlapH)} mm`);
  rdTop.position.set(0, dFlapH / 2, 0); rdTopP.add(rdTop);

  g.userData.setUnfold = (u) => {
    const f = 1 - Math.max(0, Math.min(1, u));
    const HP = Math.PI / 2;
    // Rotate left, right, front inward to form tube (+Z forward)
    leftP.rotation.y = f * HP;
    glueP.rotation.y = f * HP;
    rightP.rotation.y = -f * HP;
    frontP.rotation.y = -f * HP;
    topP.rotation.x = f * HP;
    tongP.rotation.x = f * HP;
    botP.rotation.x = -f * HP;
    ldTopP.rotation.x = f * HP * 0.98;
    rdTopP.rotation.x = f * HP * 0.98;
    // Keep carton centered vertically & rotate so front faces viewer when closed!
    g.position.y = d.h / 2 + 8;
    g.rotation.y = f * Math.PI;
    g.position.z = f * (-d.d / 2);
  };
  g.userData.setUnfold(0);
  return g;
}

function rigidBox(st, img, d, surface) {
  const g = new THREE.Group();
  const baseH = d.h * 0.58;
  const lidH = d.h * 0.46;
  const base = tagPart(new THREE.Mesh(new THREE.BoxGeometry(d.w * 0.96, baseH, d.d * 0.96), mat(plainTexture(KRAFT_DARK, 256, 128, 17))), "base", `${Math.round(d.w * 0.96)} × ${Math.round(d.d * 0.96)} × ${Math.round(baseH)} mm`);
  base.position.y = baseH / 2;
  g.add(base);

  const reveal = new THREE.Mesh(new THREE.BoxGeometry(d.w * 0.975, 5, d.d * 0.975), mat(null, { color: 0x8a6d4b }));
  reveal.position.y = d.h - lidH - 1;
  g.add(reveal);

  const lidSide = plainTexture(surface, 512, 128, 18);
  const lidTop = faceTexture(st, img, d.w, d.d, surface, {
    safe: { l: 0.16, t: 0.18, w: 0.68, h: 0.64 }, seed: 19,
    decorate: (ctx, w, h) => { ctx.strokeStyle = "rgba(110,92,68,0.18)"; ctx.lineWidth = 4; ctx.strokeRect(24, 24, w - 48, h - 48); }
  });
  const lid = tagPart(new THREE.Mesh(
    new THREE.BoxGeometry(d.w, lidH, d.d),
    [mat(lidSide), mat(lidSide), mat(lidTop), mat(lidSide), mat(lidSide), mat(lidSide)]
  ), "top_lid", `${d.w} × ${d.d} mm`);
  lid.position.y = d.h - lidH / 2;
  g.add(lid);

  g.userData.setUnfold = (u) => {
    lid.position.y = (d.h - lidH / 2) + u * (d.h * 0.95);
    lid.rotation.x = -u * 0.28;
    reveal.position.y = (d.h - lidH - 1) + u * (d.h * 0.25);
  };
  return g;
}

function sleeveBox(st, img, d, bandSurface) {
  const g = new THREE.Group();
  const plainBox = mailerBox({ mode: "plain" }, null, d, KRAFT);
  g.add(plainBox);

  const bw = d.bandW || 60;
  const pad = 2.6;
  const bandTop = faceTexture(st, img, bw, d.d, bandSurface, { safe: { l: 0.1, t: 0.14, w: 0.8, h: 0.72 }, seed: 61 });
  const bandSide = plainTexture(bandSurface, 128, 256, 62);
  const sleeve = tagPart(new THREE.Mesh(
    new THREE.BoxGeometry(bw, d.h + pad, d.d + pad),
    [mat(bandSide), mat(bandSide), mat(bandTop), mat(bandSide), mat(bandSide), mat(bandSide)]
  ), "top_lid", `${bw} × ${d.d} mm`);
  sleeve.position.y = d.h / 2;
  g.add(sleeve);

  g.userData.setUnfold = (u) => {
    if (plainBox.userData.setUnfold) plainBox.userData.setUnfold(u);
    sleeve.position.x = u * (d.w * 0.85);
    sleeve.position.y = d.h / 2 + u * 20;
  };
  return g;
}

function mailerBag(st, img, d, surface) {
  const g = new THREE.Group();
  const flapH = Math.round(d.h * 0.13);
  const bodyH = d.h - flapH;
  const edge = mat(null, { color: 0xa77b4a });

  const bodyFace = faceTexture(st, img, d.w, bodyH, surface, {
    safe: { l: 0.12, t: 0.14, w: 0.76, h: 0.72 }, seed: 35,
    decorate: (ctx, w, h) => {
      ctx.fillStyle = "rgba(36,115,150,.12)";
      ctx.fillRect(0, h - h * 0.06, w, h * 0.06);
      ctx.strokeStyle = "rgba(36,115,150,.28)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, h - h * 0.06); ctx.lineTo(w, h - h * 0.06); ctx.stroke();
    }
  });
  const backTex = plainTexture(surface, 256, 256, 36);
  const body = tagPart(new THREE.Mesh(
    new THREE.BoxGeometry(d.w, bodyH, d.d),
    [edge, edge, edge, edge, mat(bodyFace), mat(backTex)]
  ), "bag_body", `${d.w} × ${bodyH} mm`);
  body.position.y = bodyH / 2;
  g.add(body);

  // Hinged Peel-and-Seal Rain Flap
  const flapPivot = new THREE.Group();
  flapPivot.position.set(0, bodyH, -d.d / 2);
  g.add(flapPivot);
  const flapTex = plainTexture(KRAFT_DARK, 512, 128, 37, (ctx, w, h) => {
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.fillRect(w * 0.06, h * 0.38, w * 0.88, h * 0.18);
    ctx.setLineDash([12, 8]); ctx.strokeStyle = "rgba(60,35,10,0.45)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, h * 0.78); ctx.lineTo(w, h * 0.78); ctx.stroke();
  });
  const flap = tagPart(new THREE.Mesh(
    new THREE.BoxGeometry(d.w, flapH, 2.2),
    [edge, edge, edge, edge, mat(flapTex), mat(plainTexture(surface, 256, 64, 38))]
  ), "bag_flap", `${d.w} × ${flapH} mm`);
  flap.position.set(0, -flapH / 2, d.d + 1.2);
  flapPivot.add(flap);

  g.userData.setUnfold = (u) => {
    // 0 = sealed folded down over front; 1 = peeled up flat open above body!
    flapPivot.rotation.x = -u * Math.PI;
    flap.position.z = d.d * (1 - u) + 1.2;
    g.position.y = 0;
  };
  g.userData.setUnfold(0);
  return g;
}

function flatSheet(st, img, d, surface, opts = {}) {
  const g = new THREE.Group();
  const face = faceTexture(st, img, d.w, d.h, surface, { safe: opts.safe, seed: opts.seed, decorate: opts.decorate });
  const edge = mat(null, { color: surface === WHITE || surface === COTTON ? 0xe5dfd4 : 0xa77b4a });
  let mesh;
  if (opts.round) {
    const geo = new THREE.CylinderGeometry(d.w / 2, d.w / 2, d.d, 96);
    mesh = tagPart(new THREE.Mesh(geo, [edge, mat(face), edge]), "sticker_face", `Ø ${d.w} mm`);
    mesh.rotation.y = Math.PI / 2;
  } else if (opts.tag) {
    const w = d.w, h = d.h, c = w * 0.22;
    const s = new THREE.Shape();
    s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2 - c); s.lineTo(w / 2 - c, h / 2);
    s.lineTo(-w / 2 + c, h / 2); s.lineTo(-w / 2, h / 2 - c);
    s.closePath();
    const hole = new THREE.Path(); hole.absarc(0, h / 2 - c * 0.9, w * 0.06, 0, Math.PI * 2, true); s.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(s, { depth: d.d, bevelEnabled: false, curveSegments: 24 });
    const uv = geo.attributes.uv, pos = geo.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
    geo.translate(0, 0, -d.d / 2);
    mesh = tagPart(new THREE.Mesh(geo, [mat(face), edge]), "card_front", `${d.w} × ${d.h} mm`);

    const cordColor = surface === COTTON ? 0xe8e0d0 : 0x9b794d;
    const loopCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, h / 2 - c * 0.9, 0.8),
      new THREE.Vector3(-w * 0.18, h / 2 + h * 0.22, 0),
      new THREE.Vector3(0, h / 2 + h * 0.34, -0.5),
      new THREE.Vector3(w * 0.18, h / 2 + h * 0.22, 0),
      new THREE.Vector3(0, h / 2 - c * 0.9, -0.8)
    ]);
    const cord = new THREE.Mesh(new THREE.TubeGeometry(loopCurve, 32, 1.1, 8, false), mat(null, { color: cordColor, roughness: 1 }));
    cord.rotation.x = -0.18;
    cord.position.y = (d.h / 2) * Math.cos(0.18) + d.d;
    g.add(cord);
  } else {
    const geo = new THREE.BoxGeometry(d.w, d.h, d.d);
    const back = mat(plainTexture(surface, 256, 256, 31));
    mesh = tagPart(new THREE.Mesh(geo, [edge, edge, edge, edge, mat(face), back]), opts.partId || "card_front", `${d.w} × ${d.h} mm`);
  }
  if (opts.lie) {
    if (!opts.round) mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = d.d / 2;
  } else {
    mesh.rotation.x = -0.18;
    mesh.position.y = (d.h / 2) * Math.cos(0.18) + d.d;
  }
  g.add(mesh);

  g.userData.setUnfold = (u) => {
    if (!opts.round) {
      mesh.rotation.x = opts.lie ? -Math.PI / 2 : (-0.18 - u * 1.38);
      mesh.position.y = opts.lie ? d.d / 2 : ((d.h / 2) * Math.cos(0.18) * (1 - u) + d.d);
    }
  };
  return g;
}

function carryBag(st, img, d, surface) {
  const g = new THREE.Group();
  const isLux = st.product && st.product.sku === "BG-KRF-LX";
  const front = faceTexture(st, img, d.w, d.h, surface, {
    safe: { l: 0.12, t: 0.2, w: 0.76, h: 0.6 }, seed: 41,
    decorate: (ctx, w, h) => { ctx.fillStyle = "rgba(0,0,0,.08)"; ctx.fillRect(0, 0, w, h * 0.07); }
  });
  const side = plainTexture(surface, 256, Math.round((256 * d.h) / d.d), 42, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(60,35,10,.22)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h * 0.85); ctx.lineTo(0, h); ctx.moveTo(w / 2, h * 0.85); ctx.lineTo(w, h); ctx.stroke();
  });
  const bag = tagPart(new THREE.Mesh(
    new THREE.BoxGeometry(d.w, d.h, d.d),
    [mat(side), mat(side), mat(null, { visible: false }), mat(plainTexture(surface, 128, 128, 44)), mat(front), mat(plainTexture(surface, 256, 256, 43))]
  ), "bag_body", `${d.w} × ${d.h} × ${d.d} mm`);
  bag.position.y = d.h / 2;
  g.add(bag);
  const handleMat = mat(null, { color: isLux ? 0xf2ece0 : 0x8a6238, roughness: 1 });
  for (const z of [d.d / 2 - 4, -d.d / 2 + 4]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-d.w * 0.2, d.h - 6, z), new THREE.Vector3(-d.w * 0.18, d.h + d.h * 0.2, z),
      new THREE.Vector3(0, d.h + d.h * 0.3, z), new THREE.Vector3(d.w * 0.18, d.h + d.h * 0.2, z), new THREE.Vector3(d.w * 0.2, d.h - 6, z)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 48, isLux ? 4.4 : 3.2, 10, false), handleMat));
  }
  return g;
}

function dustBag(st, img, d, surface) {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(d.w, d.h, d.d, 16, 20, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const ny = (y + d.h / 2) / d.h;
    const cinch = ny > 0.78 ? 1 - Math.sin(((ny - 0.78) / 0.22) * Math.PI * 0.82) * 0.26 : 1;
    const pillow = Math.sin(ny * Math.PI) * (1 - Math.pow(Math.abs(x) / (d.w / 2), 2)) * 8;
    pos.setX(i, x * cinch);
    pos.setZ(i, z * cinch + (z >= 0 ? pillow : -pillow));
  }
  geo.computeVertexNormals();
  const front = faceTexture(st, img, d.w, d.h, surface, { safe: { l: 0.18, t: 0.28, w: 0.64, h: 0.5 }, seed: 71 });
  const bag = tagPart(new THREE.Mesh(geo, [mat(plainTexture(surface, 64, 256, 73)), mat(plainTexture(surface, 64, 256, 73)), mat(plainTexture(surface, 64, 256, 73)), mat(plainTexture(surface, 64, 256, 73)), mat(front), mat(plainTexture(surface, 256, 256, 72))]), "bag_body", `${d.w} × ${d.h} mm`);
  bag.position.y = d.h / 2;
  g.add(bag);
  return g;
}

function standupPouch(st, img, d, surface) {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(d.w, d.h, d.d, 12, 18, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i), z = pos.getZ(i);
    const ny = (y + d.h / 2) / d.h;
    pos.setZ(i, z * (ny > 0.82 ? 0.08 : Math.max(0.08, Math.pow(1 - ny, 0.72))));
  }
  geo.computeVertexNormals();
  const front = faceTexture(st, img, d.w, d.h, surface, { safe: { l: 0.14, t: 0.28, w: 0.72, h: 0.52 }, seed: 81 });
  const pouch = tagPart(new THREE.Mesh(geo, [mat(plainTexture(KRAFT_DARK, 128, 256, 83)), mat(plainTexture(KRAFT_DARK, 128, 256, 83)), mat(plainTexture(KRAFT_DARK, 128, 256, 83)), mat(plainTexture(KRAFT_DARK, 128, 256, 83)), mat(front), mat(plainTexture(surface, 256, 256, 82))]), "bag_body", `${d.w} × ${d.h} × ${d.d} mm`);
  pouch.position.y = d.h / 2;
  g.add(pouch);
  return g;
}

function honeycombRoll(surface) {
  const g = new THREE.Group();
  const width = 220, rOut = 58, rIn = 24;
  const rollTex = plainTexture(surface, 512, 256, 91, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(75,45,18,0.32)"; ctx.lineWidth = 2;
    for (let y = 10; y < h; y += 14) for (let x = (y % 28 === 10 ? 0 : 14); x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 16, y); ctx.stroke(); }
  });
  const cyl = tagPart(new THREE.Mesh(new THREE.CylinderGeometry(rOut, rOut, width, 64), mat(rollTex)), "filler_roll", "38 cm × 50 m");
  cyl.rotation.z = Math.PI / 2; cyl.position.set(0, rOut, -40);
  g.add(cyl);

  const core = tagPart(new THREE.Mesh(new THREE.CylinderGeometry(rIn, rIn, width + 4, 48), mat(null, { color: 0x7d5732 })), "tape_core", "Recyclable kraft core");
  core.rotation.z = Math.PI / 2; core.position.set(0, rOut, -40);
  g.add(core);

  const meshCanvas = document.createElement("canvas");
  meshCanvas.width = 512; meshCanvas.height = 512;
  const ctx = meshCanvas.getContext("2d");
  paper(ctx, 512, 512, surface, 92);
  ctx.fillStyle = "#ece8e1";
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 10; col++) {
      const cx = col * 52 + (row % 2) * 26, cy = row * 44;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 15); ctx.lineTo(cx + 18, cy - 5); ctx.lineTo(cx + 18, cy + 8);
      ctx.lineTo(cx, cy + 18); ctx.lineTo(cx - 18, cy + 8); ctx.lineTo(cx - 18, cy - 5);
      ctx.closePath(); ctx.fill();
    }
  }
  const sheetGeo = new THREE.PlaneGeometry(width * 1.08, 220, 24, 24);
  const sp = sheetGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) sp.setZ(i, Math.sin(sp.getY(i) / 30) * 6 + 3);
  sheetGeo.computeVertexNormals();
  const sheet = tagPart(new THREE.Mesh(sheetGeo, mat(toTex(meshCanvas), { side: THREE.DoubleSide })), "filler_sheet", "Die-cut honeycomb mesh");
  sheet.rotation.x = -Math.PI / 2 + 0.08; sheet.position.set(0, 8, 85);
  g.add(sheet);

  g.userData.setUnfold = (u) => {
    sheet.scale.y = 1 + u * 0.7;
    sheet.position.z = 85 + u * 65;
  };
  return g;
}

function sampleKit() {
  const g = new THREE.Group();
  const d = { w: 206, d: 154, h: 53 };
  const sampleState = { mode: "template", ink: "dark", tpl: "center", brand: "TERRAPACK", tagline: "Eco Sample Kit", handle: "RM 19 Voucher Inside", scale: 68, posX: 0, posY: 0 };
  const box = mailerBox(sampleState, null, d, KRAFT);
  box.position.x = -26;
  g.add(box);

  const swatches = [
    { col: COTTON, label: "350g FSC Board", x: 122, z: -26, rot: -0.22 },
    { col: SEED, label: "Eco Paper Sample", x: 138, z: 14, rot: -0.38 },
    { col: WHITE, label: "RM 19 Voucher", x: 108, z: 54, rot: -0.12 }
  ];
  const cards = [];
  swatches.forEach((sw, idx) => {
    const tex = plainTexture(sw.col, 256, 180, 100 + idx, (ctx, w, h) => {
      ctx.fillStyle = "#1b1f1a"; ctx.font = "700 20px Archivo, Arial, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(sw.label, w / 2, h / 2 + 6);
      ctx.strokeStyle = "rgba(27,31,26,0.22)"; ctx.lineWidth = 3; ctx.strokeRect(12, 12, w - 24, h - 24);
    });
    const card = tagPart(new THREE.Mesh(new THREE.BoxGeometry(92, 1.5, 64), mat(tex)), "sample_swatch", sw.label);
    card.position.set(sw.x, 1.5 + idx * 2.2, sw.z);
    card.rotation.y = sw.rot;
    g.add(card);
    cards.push({ card, baseX: sw.x, baseZ: sw.z });
  });

  g.userData.setUnfold = (u) => {
    if (box.userData.setUnfold) box.userData.setUnfold(u);
    cards.forEach(({ card, baseX, baseZ }, i) => {
      card.position.x = baseX + u * (55 + i * 22);
      card.position.z = baseZ + u * (i * 18);
    });
  };
  return g;
}

function tissue(st, img, surface) {
  const g = new THREE.Group();
  const geo = new THREE.PlaneGeometry(500, 700, 40, 56);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    p.setZ(i, Math.sin(x / 55) * 9 + Math.cos(y / 70) * 11 + Math.sin((x + y) / 90) * 6);
  }
  geo.computeVertexNormals();
  const m = tagPart(new THREE.Mesh(geo, mat(patternTexture(st, img, surface, 512, [2.2, 3]), { side: THREE.DoubleSide, roughness: 1 })), "card_front", "500 × 700 mm");
  m.rotation.x = -Math.PI / 2 + 0.5; m.position.y = 230;
  g.add(m);
  return g;
}

function tapeTexture(st, img, surface, repeat, rotate) {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 246;
  const ctx = c.getContext("2d");
  paper(ctx, c.width, c.height, surface, 4);
  if (st.mode !== "plain") {
    const k = st.scale / 60;
    drawArt(ctx, st, img, c.width / 2 + (st.posX / 100) * c.width * 0.4, c.height / 2, c.width * 0.42 * k, c.height * 0.78 * Math.min(1, k));
  }
  const t = toTex(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  if (rotate) { t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; }
  return t;
}

function tapeRoll(st, img, surface) {
  const g = new THREE.Group();
  const width = 48, rOut = 70, rIn = 38;
  const outer = tapeTexture(st, img, surface, [2, 1], false);
  const layers = plainTexture(KRAFT_DARK, 512, 512, 51, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(255,230,190,.18)"; ctx.lineWidth = 1;
    for (let r = (rIn / rOut) * w / 2; r < w / 2; r += 4) { ctx.beginPath(); ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2); ctx.stroke(); }
  });
  const roll = new THREE.Group();
  const outerM = tagPart(new THREE.Mesh(new THREE.CylinderGeometry(rOut, rOut, width, 96, 1, true), mat(outer)), "tape_strip", "48 mm × 50 m");
  const core = tagPart(new THREE.Mesh(new THREE.CylinderGeometry(rIn, rIn, width + 2, 64, 1, true), mat(null, { color: 0x9a7247, side: THREE.DoubleSide })), "tape_core", "Recyclable paper core");
  const ringGeo = new THREE.RingGeometry(rIn, rOut, 96, 1);
  const uv = ringGeo.attributes.uv, pos = ringGeo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / (2 * rOut) + 0.5, pos.getY(i) / (2 * rOut) + 0.5);
  const capA = new THREE.Mesh(ringGeo, mat(layers, { side: THREE.DoubleSide }));
  const capB = capA.clone();
  capA.rotation.x = -Math.PI / 2; capA.position.y = width / 2;
  capB.rotation.x = Math.PI / 2; capB.position.y = -width / 2;
  roll.add(outerM, core, capA, capB);
  roll.rotation.z = Math.PI / 2; roll.position.y = rOut;
  g.add(roll);

  const strip = tagPart(new THREE.Mesh(new THREE.PlaneGeometry(width, 260), mat(tapeTexture(st, img, surface, [1, 1.3], true), { side: THREE.DoubleSide })), "tape_strip", "48 mm wide adhesive strip");
  strip.rotation.x = -Math.PI / 2; strip.position.set(0, 0.6, 140);
  g.add(strip);

  g.userData.setUnfold = (u) => {
    strip.scale.y = 1 + u * 0.9;
    strip.position.z = 140 + u * 110;
  };
  return g;
}

/* ---------- viewer (NO SHADOWS + unfold anim + raycast click highlight) ---------- */
class Viewer {
  constructor(el) {
    this.el = el;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    this.renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = false; // Zero shadows — crisp floating studio look
    maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    el.appendChild(this.renderer.domElement);
    this.renderer.domElement.setAttribute("aria-hidden", "true");

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 1, 10000);
    // Bright, shadow-free even lighting so every unfolded flap and crease reads clearly
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xe8dfd0, 1.65));
    const key = new THREE.DirectionalLight(0xffffff, 0.72);
    key.position.set(350, 500, 420);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0xfff5e8, 0.52);
    fill.position.set(-400, 260, -360);
    this.scene.add(fill);
    const under = new THREE.DirectionalLight(0xffffff, 0.35);
    under.position.set(0, -400, 200);
    this.scene.add(under);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.maxPolarAngle = Math.PI * 0.92; // Allow orbiting slightly below unfolded dielines too
    this.controls.autoRotate = !reduceMotion;
    this.controls.autoRotateSpeed = 1.0;
    this.controls.addEventListener("start", () => { this.controls.autoRotate = false; });

    this.object = null;
    this.visible = true;
    this.lastKey = "";
    this.unfoldCurrent = 0;
    this.unfoldTarget = 0;
    this.selectedMeshes = [];
    this.selectedPartId = null;

    // Click vs drag raycasting
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    let downX = 0, downY = 0;
    const dom = this.renderer.domElement;
    dom.addEventListener("pointerdown", (e) => { downX = e.clientX; downY = e.clientY; });
    dom.addEventListener("pointerup", (e) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) this.pickPart(e);
    });
    dom.style.cursor = "pointer";

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(el);
    this.io = new IntersectionObserver((e) => { this.visible = e[0].isIntersecting; });
    this.io.observe(el);
    this.resize();
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      if (!this.visible || document.hidden) return;
      if (Math.abs(this.unfoldCurrent - this.unfoldTarget) > 0.002) {
        this.unfoldCurrent += (this.unfoldTarget - this.unfoldCurrent) * 0.14;
        if (Math.abs(this.unfoldCurrent - this.unfoldTarget) <= 0.002) this.unfoldCurrent = this.unfoldTarget;
        if (this.object && this.object.userData.setUnfold) this.object.userData.setUnfold(this.unfoldCurrent);
      }
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }
  resize() {
    const w = this.el.clientWidth || 400, h = this.el.clientHeight || 300;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
  clearHighlight() {
    for (const m of this.selectedMeshes) {
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      mats.forEach((mt) => { if (mt && mt.emissive) { mt.emissive.setHex(0x000000); mt.emissiveIntensity = 0; } });
    }
    this.selectedMeshes = [];
    this.selectedPartId = null;
  }
  highlightPart(partId) {
    this.clearHighlight();
    if (!this.object || !partId) return;
    this.selectedPartId = partId;
    this.object.traverse((o) => {
      if (o.isMesh && o.userData.part && o.userData.part.id === partId) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((mt) => {
          if (mt && mt.emissive) { mt.emissive.setHex(0x247396); mt.emissiveIntensity = 0.28; }
        });
        this.selectedMeshes.push(o);
      }
    });
  }
  pickPart(e) {
    if (!this.object) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObject(this.object, true);
    const hit = hits.find((h) => h.object && h.object.userData && h.object.userData.part);
    if (hit) {
      const part = hit.object.userData.part;
      this.highlightPart(part.id);
      this.controls.autoRotate = false;
      window.dispatchEvent(new CustomEvent("kk3d:part", { detail: { id: part.id, dimText: part.dimText, sku: this.object.userData.sku } }));
    } else {
      this.clearHighlight();
      window.dispatchEvent(new CustomEvent("kk3d:part", { detail: null }));
    }
  }
  dispose(obj) {
    obj.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      ms.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
    });
  }
  async update(st) {
    const p = st.product;
    if (!p) return;
    const keyStr = JSON.stringify([p.sku, st.mode, st.ink, st.logoSrc, st.fileName, st.scale, st.posX, st.posY, st.tpl, st.brand, st.handle, st.tagline, st.opts]);
    if (keyStr === this.lastKey) return;
    this.lastKey = keyStr;
    const token = (this.token = (this.token || 0) + 1);
    const img = st.mode === "upload" ? await loadImage(st.logoSrc) : null;
    if (token !== this.token) return;
    const productChanged = !this.object || this.object.userData.sku !== p.sku;

    const surface = surfaceColor(p.surface);
    const d = dims(p);
    let obj;
    switch (p.shape) {
      case "samplekit": obj = sampleKit(); break;
      case "rigidbox": obj = rigidBox(st, img, d, surface); break;
      case "tuckbox": obj = tuckBox(st, img, d, surface); break;
      case "sleeve": obj = sleeveBox(st, img, d, surface); break;
      case "round": obj = flatSheet(st, img, d, surface, { round: true, lie: true, safe: { l: 0.14, t: 0.14, w: 0.72, h: 0.72 } }); break;
      case "rect": obj = flatSheet(st, img, d, surface, { lie: true, partId: "sticker_face", safe: { l: 0.1, t: 0.12, w: 0.8, h: 0.76 } }); break;
      case "card": obj = flatSheet(st, img, d, surface, { safe: { l: 0.15, t: 0.15, w: 0.7, h: 0.7 } }); break;
      case "tag": obj = flatSheet(st, img, d, surface, { tag: true, safe: { l: 0.12, t: 0.32, w: 0.76, h: 0.5 } }); break;
      case "mailerbag": obj = mailerBag(st, img, d, surface); break;
      case "carrybag": obj = carryBag(st, img, { w: d.w, d: d.d, h: d.h }, surface); break;
      case "dustbag": obj = dustBag(st, img, d, surface); break;
      case "pouch": obj = standupPouch(st, img, d, surface); break;
      case "honeycomb": obj = honeycombRoll(surface); break;
      case "tissue": obj = tissue(st, img, surface); break;
      case "tape": obj = tapeRoll(st, img, surface); break;
      default: obj = mailerBox(st, img, d, surface);
    }
    obj.userData.sku = p.sku;
    obj.userData.shape = p.shape;
    if (obj.userData.setUnfold) obj.userData.setUnfold(this.unfoldCurrent);
    if (this.object) { this.clearHighlight(); this.scene.remove(this.object); this.dispose(this.object); }
    this.object = obj;
    this.scene.add(obj);
    if (productChanged) {
      window.dispatchEvent(new CustomEvent("kk3d:part", { detail: null }));
      this.frame();
    }
  }
  setUnfold(val, instant) {
    this.unfoldTarget = Math.max(0, Math.min(1, Number(val) || 0));
    if (instant) {
      this.unfoldCurrent = this.unfoldTarget;
      if (this.object && this.object.userData.setUnfold) this.object.userData.setUnfold(this.unfoldCurrent);
    }
    if (this.object) this.frame(this.unfoldTarget);
  }
  frame(overrideUnfold) {
    if (!this.object) return;
    // Temporarily measure bounds at target unfold state so camera frames the unfolded dieline cleanly
    const prev = this.unfoldCurrent;
    const target = overrideUnfold !== undefined ? overrideUnfold : prev;
    if (this.object.userData.setUnfold && overrideUnfold !== undefined) this.object.userData.setUnfold(target);
    const box = new THREE.Box3().setFromObject(this.object);
    if (this.object.userData.setUnfold && overrideUnfold !== undefined) this.object.userData.setUnfold(prev);

    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const r = Math.max(sphere.radius, 1);
    const dist = r / Math.sin(THREE.MathUtils.degToRad(this.camera.fov / 2)) * 1.1;
    const flat = target > 0.65 || ["round", "rect"].includes(this.object.userData.shape);
    this.controls.target.copy(sphere.center);
    const dir = flat ? new THREE.Vector3(0.08, 1.0, 0.42).normalize() : new THREE.Vector3(0.72, 0.65, 1).normalize();
    this.camera.position.copy(sphere.center).addScaledVector(dir, dist);
    this.camera.near = dist / 50; this.camera.far = dist * 20;
    this.camera.updateProjectionMatrix();
    this.controls.minDistance = dist * 0.4;
    this.controls.maxDistance = dist * 2.4;
    this.home = { pos: this.camera.position.clone(), target: this.controls.target.clone() };
  }
  reset() {
    if (!this.home) return;
    this.camera.position.copy(this.home.pos);
    this.controls.target.copy(this.home.target);
    this.controls.autoRotate = !reduceMotion;
  }
  toggleSpin() { this.controls.autoRotate = !this.controls.autoRotate; return this.controls.autoRotate; }
}

function webglOK() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; }
}

let viewer = null;
window.KK3D = {
  supported: webglOK(),
  mount(el) {
    if (!this.supported || viewer) return !!viewer;
    viewer = new Viewer(el);
    return true;
  },
  update(state) { if (viewer) viewer.update(state); },
  setUnfold(v, instant) { if (viewer) viewer.setUnfold(v, instant); },
  clearPart() { if (viewer) viewer.clearHighlight(); },
  reset() { if (viewer) viewer.reset(); },
  toggleSpin() { return viewer ? viewer.toggleSpin() : false; },
  zoom(k) {
    if (!viewer) return;
    const c = viewer.camera.position, t = viewer.controls.target;
    c.sub(t).multiplyScalar(k).add(t);
    viewer.controls.update();
  }
};
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (viewer) { viewer.lastKey = ""; window.dispatchEvent(new Event("kk3d:ready")); } });
window.dispatchEvent(new Event("kk3d:ready"));
