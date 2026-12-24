/* =====================================================================
   TerraPack 3D Studio — Three.js product viewer (ES module, vendored).
   Supports all 3-Tier Eco Packaging Architecture shapes & surfaces:
     Surfaces: kraft, white, cotton (Keaykolour weave), seed (botanical flecks)
     Shapes: samplekit, mailer, rigidbox, mailerbag, round, rect, sleeve,
             tape, tissue, honeycomb, card, tag, carrybag, dustbag, pouch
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
    case "round": return { w: n[0] || 50, h: n[0] || 50, d: 0.6 };
    case "rect": return { w: n[0] || 75, h: n[1] || 40, d: 0.6 };
    case "card": case "tag": return { w: n[0] || 100, h: n[1] || 148, d: (p.gsm || 350) >= 500 ? 2.2 : 1.2 };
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

/* Draw branding (logo, template, or blind deboss relief) into (cx, cy, maxW, maxH) */
function drawArt(ctx, st, img, cx, cy, maxW, maxH) {
  const isDeboss = !!(st.deboss || (st.product && DEBOSS_SKUS.has(st.product.sku) && (!st.opts || (st.opts.finish !== "water_ink" && st.opts.finish !== "deboss_ink"))));
  const ink = isDeboss ? "rgba(75,58,38,0.42)" : (st.ink === "white" ? "#ffffff" : "#15171a");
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
      ctx.shadowBlur = 0;
    }
    ctx.fillStyle = ink; ctx.strokeStyle = ink;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.globalAlpha = isDeboss ? 0.85 : (st.ink === "white" ? 0.95 : 0.88);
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
const mat = (map, extra) => new THREE.MeshStandardMaterial({ map, roughness: 0.92, metalness: 0, ...extra });

/* ---------- 3D Geometry Builders ---------- */
function mailerBox(st, img, d, surface) {
  const g = new THREE.Group();
  const isDual = !!(st.opts && st.opts.sides === "both");
  const side = plainTexture(surface, 512, Math.max(64, Math.round((512 * d.h) / d.w)), 11, (ctx, w, h) => {
    ctx.fillStyle = "rgba(0,0,0,.10)"; ctx.fillRect(0, 0, w, Math.max(3, h * 0.05));
    if (isDual) { ctx.fillStyle = "rgba(47,107,74,.28)"; ctx.fillRect(0, Math.max(3, h * 0.05), w, 3); }
  });
  const sideD = plainTexture(surface, 512, Math.max(64, Math.round((512 * d.h) / d.d)), 12, (ctx, w, h) => {
    ctx.fillStyle = "rgba(0,0,0,.10)"; ctx.fillRect(0, 0, w, Math.max(3, h * 0.05));
    ctx.strokeStyle = "rgba(60,35,10,.22)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w * 0.15, h * 0.1); ctx.lineTo(w * 0.15, h); ctx.moveTo(w * 0.85, h * 0.1); ctx.lineTo(w * 0.85, h); ctx.stroke();
  });
  const top = faceTexture(st, img, d.w, d.d, surface, {
    safe: { l: 0.12, t: 0.14, w: 0.76, h: 0.72 }, seed: 5,
    decorate: (ctx, w, h) => { ctx.fillStyle = "rgba(0,0,0,.06)"; ctx.fillRect(0, h - h * 0.06, w, h * 0.06); }
  });
  const bottom = plainTexture(surface, 256, 256, 13);
  const box = new THREE.Mesh(new THREE.BoxGeometry(d.w, d.h, d.d), [mat(sideD), mat(sideD), mat(top), mat(bottom), mat(side), mat(side)]);
  box.position.y = d.h / 2;
  box.castShadow = true;
  g.add(box);
  return g;
}

function rigidBox(st, img, d, surface) {
  const g = new THREE.Group();
  const baseH = d.h * 0.58;
  const lidH = d.h * 0.46;
  const baseTex = plainTexture(KRAFT_DARK, 256, 128, 17);
  const base = new THREE.Mesh(new THREE.BoxGeometry(d.w * 0.96, baseH, d.d * 0.96), mat(baseTex));
  base.position.y = baseH / 2;
  base.castShadow = true;
  g.add(base);

  const reveal = new THREE.Mesh(new THREE.BoxGeometry(d.w * 0.975, 5, d.d * 0.975), mat(null, { color: 0x8a6d4b }));
  reveal.position.y = d.h - lidH - 1;
  g.add(reveal);

  const lidSide = plainTexture(surface, 512, 128, 18);
  const lidTop = faceTexture(st, img, d.w, d.d, surface, {
    safe: { l: 0.16, t: 0.18, w: 0.68, h: 0.64 }, seed: 19,
    decorate: (ctx, w, h) => {
      ctx.strokeStyle = "rgba(110,92,68,0.18)";
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, w - 48, h - 48);
    }
  });
  const lid = new THREE.Mesh(
    new THREE.BoxGeometry(d.w, lidH, d.d),
    [mat(lidSide), mat(lidSide), mat(lidTop), mat(lidSide), mat(lidSide), mat(lidSide)]
  );
  lid.position.y = d.h - lidH / 2;
  lid.castShadow = true;
  g.add(lid);
  return g;
}

function tuckBox(st, img, d, surface) {
  const g = new THREE.Group();
  const sideTex = plainTexture(surface, 256, Math.max(128, Math.round((256 * d.h) / Math.max(40, d.d))), 22, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(40,48,42,0.10)";
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.beginPath(); ctx.moveTo(0, h * 0.08); ctx.lineTo(w, h * 0.08); ctx.stroke();
  });
  const topTex = plainTexture(surface, 256, 256, 23, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(35,40,36,0.16)";
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.beginPath();
    ctx.moveTo(w * 0.25, h * 0.88);
    ctx.quadraticCurveTo(w * 0.5, h * 0.72, w * 0.75, h * 0.88);
    ctx.stroke();
  });
  const frontTex = faceTexture(st, img, d.w, d.h, surface, {
    safe: { l: 0.12, t: 0.14, w: 0.76, h: 0.72 }, seed: 21,
    decorate: (ctx, w, h) => {
      ctx.strokeStyle = "rgba(35,40,36,0.14)";
      ctx.lineWidth = 3;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.beginPath(); ctx.moveTo(0, h * 0.06); ctx.lineTo(w, h * 0.06); ctx.stroke();
      ctx.fillStyle = "rgba(47,107,74,0.14)";
      ctx.fillRect(w * 0.14, h * 0.90, w * 0.72, Math.max(3, h * 0.015));
    }
  });
  const bottomTex = plainTexture(surface, 128, 128, 24);
  const r = 0.64;
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(d.w, d.h, d.d),
    [mat(sideTex, { roughness: r }), mat(sideTex, { roughness: r }), mat(topTex, { roughness: r }), mat(bottomTex, { roughness: r }), mat(frontTex, { roughness: r }), mat(sideTex, { roughness: r })]
  );
  body.position.y = d.h / 2;
  body.castShadow = true;
  g.add(body);

  const flap = new THREE.Mesh(new THREE.BoxGeometry(d.w * 0.985, 1.4, d.d * 0.985), mat(topTex, { roughness: r }));
  flap.position.y = d.h + 0.5;
  flap.castShadow = true;
  g.add(flap);
  return g;
}

function sleeveBox(st, img, d, bandSurface) {
  const g = new THREE.Group();
  const plainBox = mailerBox({ mode: "plain" }, null, d, KRAFT);
  g.add(plainBox);

  const bw = d.bandW || 60;
  const pad = 2.6;
  const bandTop = faceTexture(st, img, bw, d.d, bandSurface, {
    safe: { l: 0.1, t: 0.14, w: 0.8, h: 0.72 }, seed: 61
  });
  const bandSide = plainTexture(bandSurface, 128, 256, 62);
  const sleeve = new THREE.Mesh(
    new THREE.BoxGeometry(bw, d.h + pad, d.d + pad),
    [mat(bandSide), mat(bandSide), mat(bandTop), mat(bandSide), mat(bandSide), mat(bandSide)]
  );
  sleeve.position.y = d.h / 2;
  sleeve.castShadow = true;
  g.add(sleeve);
  return g;
}

function flatSheet(st, img, d, surface, opts = {}) {
  const g = new THREE.Group();
  const face = faceTexture(st, img, d.w, d.h, surface, { safe: opts.safe, seed: opts.seed, decorate: opts.decorate });
  const edge = mat(null, { color: surface === WHITE || surface === COTTON ? 0xe5dfd4 : 0xa77b4a });
  let mesh;
  if (opts.round) {
    const geo = new THREE.CylinderGeometry(d.w / 2, d.w / 2, d.d, 96);
    mesh = new THREE.Mesh(geo, [edge, mat(face), edge]);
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
    mesh = new THREE.Mesh(geo, [mat(face), edge]);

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
    mesh = new THREE.Mesh(geo, [edge, edge, edge, edge, mat(face), back]);
  }
  mesh.castShadow = true;
  if (opts.lie) {
    if (!opts.round) mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = d.d / 2;
  } else {
    mesh.rotation.x = -0.18;
    mesh.position.y = (d.h / 2) * Math.cos(0.18) + d.d;
  }
  g.add(mesh);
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
  const inside = mat(null, { color: 0x6e4a26, side: THREE.BackSide });
  const geo = new THREE.BoxGeometry(d.w, d.h, d.d);
  const back = mat(plainTexture(surface, 256, 256, 43));
  const bag = new THREE.Mesh(geo, [mat(side), mat(side), mat(null, { visible: false }), mat(plainTexture(surface, 128, 128, 44)), mat(front), back]);
  bag.position.y = d.h / 2;
  bag.castShadow = true;
  g.add(bag);
  const innerBox = new THREE.Mesh(new THREE.BoxGeometry(d.w * 0.99, d.h * 0.98, d.d * 0.98), inside);
  innerBox.position.y = d.h / 2 + d.h * 0.01;
  g.add(innerBox);
  const handleMat = mat(null, { color: isLux ? 0xf2ece0 : 0x8a6238, roughness: 1 });
  for (const z of [d.d / 2 - 4, -d.d / 2 + 4]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-d.w * 0.2, d.h - 6, z), new THREE.Vector3(-d.w * 0.18, d.h + d.h * 0.2, z),
      new THREE.Vector3(0, d.h + d.h * 0.3, z), new THREE.Vector3(d.w * 0.18, d.h + d.h * 0.2, z), new THREE.Vector3(d.w * 0.2, d.h - 6, z)
    ]);
    const h = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, isLux ? 4.4 : 3.2, 10, false), handleMat);
    h.castShadow = true;
    g.add(h);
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
  const front = faceTexture(st, img, d.w, d.h, surface, {
    safe: { l: 0.18, t: 0.28, w: 0.64, h: 0.5 }, seed: 71,
    decorate: (ctx, w, h) => {
      ctx.strokeStyle = "rgba(115,96,72,0.32)";
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 7]);
      ctx.beginPath(); ctx.moveTo(0, h * 0.16); ctx.lineTo(w, h * 0.16); ctx.stroke();
    }
  });
  const back = plainTexture(surface, 256, 256, 72);
  const side = plainTexture(surface, 64, 256, 73);
  const bag = new THREE.Mesh(geo, [mat(side), mat(side), mat(side), mat(side), mat(front), mat(back)]);
  bag.rotation.x = -0.14;
  bag.position.y = (d.h / 2) * Math.cos(0.14) + 6;
  bag.castShadow = true;
  g.add(bag);

  const cordMat = mat(null, { color: 0xded4c1, roughness: 1 });
  for (const dir of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(dir * d.w * 0.36, d.h * 0.82, 0),
      new THREE.Vector3(dir * d.w * 0.52, d.h * 0.72, 6),
      new THREE.Vector3(dir * d.w * 0.46, d.h * 0.58, 4)
    ]);
    const cord = new THREE.Mesh(new THREE.TubeGeometry(c, 24, 2.2, 8, false), cordMat);
    g.add(cord);
  }
  return g;
}

function standupPouch(st, img, d, surface) {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(d.w, d.h, d.d, 12, 18, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i), z = pos.getZ(i);
    const ny = (y + d.h / 2) / d.h;
    const depthFactor = ny > 0.82 ? 0.08 : Math.max(0.08, Math.pow(1 - ny, 0.72));
    pos.setZ(i, z * depthFactor);
  }
  geo.computeVertexNormals();
  const front = faceTexture(st, img, d.w, d.h, surface, {
    safe: { l: 0.14, t: 0.28, w: 0.72, h: 0.52 }, seed: 81,
    decorate: (ctx, w, h) => {
      ctx.fillStyle = "rgba(80,50,22,0.16)";
      ctx.fillRect(0, 0, w, h * 0.13);
      ctx.strokeStyle = "rgba(80,50,22,0.45)";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, h * 0.15); ctx.lineTo(w, h * 0.15); ctx.stroke();
      ctx.fillStyle = "rgba(47,107,74,0.65)";
      ctx.font = "700 22px Archivo, Arial, sans-serif";
      ctx.fillText("EN13432 COMPOSTABLE", 36, h - 34);
    }
  });
  const back = plainTexture(surface, 256, 256, 82);
  const side = plainTexture(KRAFT_DARK, 128, 256, 83);
  const pouch = new THREE.Mesh(geo, [mat(side), mat(side), mat(side), mat(side), mat(front), mat(back)]);
  pouch.position.y = d.h / 2;
  pouch.castShadow = true;
  g.add(pouch);
  return g;
}

function honeycombRoll(surface) {
  const g = new THREE.Group();
  const width = 220, rOut = 58, rIn = 24;
  const rollTex = plainTexture(surface, 512, 256, 91, (ctx, w, h) => {
    ctx.strokeStyle = "rgba(75,45,18,0.32)";
    ctx.lineWidth = 2;
    for (let y = 10; y < h; y += 14) {
      for (let x = (y % 28 === 10 ? 0 : 14); x < w; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 16, y); ctx.stroke();
      }
    }
  });
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rOut, rOut, width, 64), mat(rollTex));
  cyl.rotation.z = Math.PI / 2;
  cyl.position.set(0, rOut, -40);
  cyl.castShadow = true;
  g.add(cyl);

  const core = new THREE.Mesh(new THREE.CylinderGeometry(rIn, rIn, width + 4, 48), mat(null, { color: 0x7d5732 }));
  core.rotation.z = Math.PI / 2;
  core.position.set(0, rOut, -40);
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
      ctx.closePath();
      ctx.fill();
    }
  }
  const sheetGeo = new THREE.PlaneGeometry(width * 1.08, 220, 24, 24);
  const sp = sheetGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    sp.setZ(i, Math.sin(sp.getY(i) / 30) * 6 + 3);
  }
  sheetGeo.computeVertexNormals();
  const sheet = new THREE.Mesh(sheetGeo, mat(toTex(meshCanvas), { side: THREE.DoubleSide }));
  sheet.rotation.x = -Math.PI / 2 + 0.08;
  sheet.position.set(0, 8, 85);
  sheet.castShadow = true;
  g.add(sheet);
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
    { col: COTTON, label: "350g Cotton Deboss", x: 112, z: -20, rot: -0.22 },
    { col: SEED, label: "Seed Paper", x: 128, z: 12, rot: -0.38 },
    { col: WHITE, label: "RM 19 Voucher", x: 96, z: 46, rot: -0.12 }
  ];
  swatches.forEach((sw, idx) => {
    const tex = plainTexture(sw.col, 256, 180, 100 + idx, (ctx, w, h) => {
      ctx.fillStyle = "#1b1f1a";
      ctx.font = "700 20px Archivo, Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(sw.label, w / 2, h / 2 + 6);
      ctx.strokeStyle = "rgba(27,31,26,0.22)";
      ctx.lineWidth = 3;
      ctx.strokeRect(12, 12, w - 24, h - 24);
    });
    const card = new THREE.Mesh(new THREE.BoxGeometry(92, 1.5, 64), mat(tex));
    card.position.set(sw.x, 1.5 + idx * 2.2, sw.z);
    card.rotation.y = sw.rot;
    card.castShadow = true;
    g.add(card);
  });

  const stTex = plainTexture(KRAFT, 128, 128, 105, (ctx, w, h) => {
    ctx.strokeStyle = "#1b1f1a"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(w / 2, h / 2, w * 0.38, 0, Math.PI * 2); ctx.stroke();
  });
  const sticker = new THREE.Mesh(new THREE.CylinderGeometry(25, 25, 0.8, 64), mat(stTex));
  sticker.position.set(-75, d.h + 0.6, 36);
  g.add(sticker);
  return g;
}

function tissue(st, img, surface) {
  const g = new THREE.Group();
  const w = 500, h = 700;
  const geo = new THREE.PlaneGeometry(w, h, 40, 56);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    p.setZ(i, Math.sin(x / 55) * 9 + Math.cos(y / 70) * 11 + Math.sin((x + y) / 90) * 6);
  }
  geo.computeVertexNormals();
  const tex = patternTexture(st, img, surface, 512, [2.2, 3]);
  const m = new THREE.Mesh(geo, mat(tex, { side: THREE.DoubleSide, roughness: 1 }));
  m.rotation.x = -Math.PI / 2 + 0.5;
  m.position.y = 230;
  m.castShadow = true;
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
  const outerM = new THREE.Mesh(new THREE.CylinderGeometry(rOut, rOut, width, 96, 1, true), mat(outer));
  const core = new THREE.Mesh(new THREE.CylinderGeometry(rIn, rIn, width + 2, 64, 1, true), mat(null, { color: 0x9a7247, side: THREE.DoubleSide }));
  const ringGeo = new THREE.RingGeometry(rIn, rOut, 96, 1);
  const uv = ringGeo.attributes.uv, pos = ringGeo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / (2 * rOut) + 0.5, pos.getY(i) / (2 * rOut) + 0.5);
  const capA = new THREE.Mesh(ringGeo, mat(layers, { side: THREE.DoubleSide }));
  const capB = capA.clone();
  capA.rotation.x = -Math.PI / 2; capA.position.y = width / 2;
  capB.rotation.x = Math.PI / 2; capB.position.y = -width / 2;
  roll.add(outerM, core, capA, capB);
  roll.rotation.z = Math.PI / 2;
  roll.position.y = rOut;
  roll.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  g.add(roll);
  const stripTex = tapeTexture(st, img, surface, [1, 1.3], true);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(width, 260), mat(stripTex, { side: THREE.DoubleSide }));
  strip.rotation.x = -Math.PI / 2;
  strip.position.set(0, 0.6, 140);
  strip.receiveShadow = true;
  g.add(strip);
  return g;
}

/* ---------- viewer ---------- */
class Viewer {
  constructor(el) {
    this.el = el;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    this.renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    el.appendChild(this.renderer.domElement);
    this.renderer.domElement.setAttribute("aria-hidden", "true");

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 1, 10000);
    this.scene.add(new THREE.HemisphereLight(0xfff6e8, 0x5a4a3a, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 6;
    this.key = key;
    this.scene.add(key, key.target);
    const fill = new THREE.DirectionalLight(0xffe9cf, 0.5);
    fill.position.set(-400, 200, -300);
    this.scene.add(fill);
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000), new THREE.ShadowMaterial({ opacity: 0.22 }));
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.receiveShadow = true;
    this.scene.add(this.ground);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.autoRotate = !reduceMotion;
    this.controls.autoRotateSpeed = 1.2;
    this.controls.addEventListener("start", () => { this.controls.autoRotate = false; });

    this.object = null;
    this.visible = true;
    this.lastKey = "";
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(el);
    this.io = new IntersectionObserver((e) => { this.visible = e[0].isIntersecting; });
    this.io.observe(el);
    this.resize();
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      if (!this.visible || document.hidden) return;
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
      case "rect": obj = flatSheet(st, img, d, surface, { lie: true, safe: { l: 0.1, t: 0.12, w: 0.8, h: 0.76 } }); break;
      case "card": obj = flatSheet(st, img, d, surface, { safe: { l: 0.15, t: 0.15, w: 0.7, h: 0.7 } }); break;
      case "tag": obj = flatSheet(st, img, d, surface, { tag: true, safe: { l: 0.12, t: 0.32, w: 0.76, h: 0.5 } }); break;
      case "mailerbag":
        obj = flatSheet(st, img, d, surface, {
          safe: { l: 0.12, t: 0.22, w: 0.76, h: 0.62 },
          decorate: (ctx, w, h) => {
            ctx.fillStyle = "rgba(90,55,25,.22)"; ctx.fillRect(0, 0, w, h * 0.12);
            ctx.setLineDash([12, 8]); ctx.strokeStyle = "rgba(60,35,10,.45)"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(0, h * 0.13); ctx.lineTo(w, h * 0.13); ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = "rgba(36,115,150,.14)";
            ctx.fillRect(0, h - h * 0.04, w, h * 0.04);
          }
        });
        break;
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
    if (this.object) { this.scene.remove(this.object); this.dispose(this.object); }
    this.object = obj;
    this.scene.add(obj);
    if (productChanged) this.frame();
  }
  frame() {
    const box = new THREE.Box3().setFromObject(this.object);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const r = Math.max(sphere.radius, 1);
    const dist = r / Math.sin(THREE.MathUtils.degToRad(this.camera.fov / 2)) * 1.05;
    const flat = ["round", "rect"].includes(this.object.userData.shape);
    this.controls.target.copy(sphere.center);
    const dir = new THREE.Vector3(0.75, flat ? 1.3 : 0.62, 1).normalize();
    this.camera.position.copy(sphere.center).addScaledVector(dir, dist);
    this.camera.near = dist / 50; this.camera.far = dist * 20;
    this.camera.updateProjectionMatrix();
    this.controls.minDistance = dist * 0.45;
    this.controls.maxDistance = dist * 2.2;
    this.key.position.copy(sphere.center).add(new THREE.Vector3(r * 1.2, r * 2.6, r * 1.6));
    this.key.target.position.copy(sphere.center);
    const sc = this.key.shadow.camera;
    sc.left = sc.bottom = -r * 2.5; sc.right = sc.top = r * 2.5; sc.near = 1; sc.far = r * 8;
    sc.updateProjectionMatrix();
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
