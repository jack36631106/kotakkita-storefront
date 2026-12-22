// Renders the home-page hero cut-out (transparent background) from the 3D studio:
// a branded starter set, large, so the hero can overlap it onto the sage panel.
//   python -m http.server 8765   (from the project folder, in another terminal)
//   node scripts/render-hero.mjs  (needs: npm i puppeteer-core sharp)
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER_PATH || "puppeteer-core");
const sharp = require(process.env.SHARP_PATH || "sharp");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";

const SHOTS = [
  { file: "hero-set.webp", sku: "FC-COS", logo: "beauty", zoom: 1.0, orbit: 0 },
  { file: "hero-box.webp", sku: "MB-M", logo: "beauty", zoom: 1.05, orbit: 0 }
];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 1400, deviceScaleFactor: 2 });
await page.goto("http://127.0.0.1:8765/products.html#mb-m", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 1500));
// a big square viewer on a transparent page
await page.addStyleTag({ content: `html,body,#studio,main{background:transparent!important}
  #viewer3d{position:fixed!important;inset:0 auto auto 0!important;width:1000px!important;height:1000px!important;z-index:9999;background:transparent!important}
  #viewer3d + p{display:none!important}
  body{visibility:hidden!important} #viewer3d,#viewer3d *{visibility:visible!important}` });
await page.evaluate(() => { const v = document.getElementById("viewer3d"); v.parentElement.style.background = "transparent"; v.parentElement.classList.remove("bg-gradient-to-b"); window.dispatchEvent(new Event("resize")); });
await new Promise((r) => setTimeout(r, 600));

for (const s of SHOTS) {
  await page.evaluate(({ sku, logo }) => {
    const d = Alpine.$data(document.querySelector("main"));
    d.view = "3d"; d.select(sku, true); d.mode = "upload"; d.useDemo(logo); d.scale = 72; d.ink = "dark";
    window.scrollTo(0, 0);
  }, s);
  await new Promise((r) => setTimeout(r, 1200));
  await page.evaluate((z) => { KK3D.reset(); if (KK3D.toggleSpin()) KK3D.toggleSpin(); KK3D.zoom(z); }, s.zoom);
  await new Promise((r) => setTimeout(r, 800));
  const png = await page.screenshot({ clip: { x: 0, y: 0, width: 1000, height: 1000 }, omitBackground: true, captureBeyondViewport: false });
  await sharp(png).trim({ threshold: 2 }).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 90 })
    .toFile(fileURLToPath(new URL(`../assets/renders/${s.file}`, import.meta.url)));
  console.log("wrote", s.file);
}
await browser.close();
