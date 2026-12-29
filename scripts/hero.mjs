/**
 * Renders the Adret image at the top of the README, for GitHub's dark and
 * light themes, from the app screenshots and brand files of the Adret repo.
 *
 *   node scripts/hero.mjs
 *
 * Expects ../hiking-trail-platform and ../website-portfolio next to this
 * repo (override with ADRET_REPO and PORTFOLIO_REPO), both with their
 * node_modules installed. Writes assets/adret-{dark,light}.webp.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ADRET = resolve(process.env.ADRET_REPO ?? join(ROOT, "../hiking-trail-platform"));
const PORTFOLIO = resolve(process.env.PORTFOLIO_REPO ?? join(ROOT, "../website-portfolio"));

const require = createRequire(join(ADRET, "package.json"));
const { chromium } = require("playwright");
const sharp = require("sharp");

const W = 1280;
const H = 560;
const SCALE = 1.5;

const THEMES = {
  dark: { ground: "#14110f", edge: "#34302c", text: "#f6f3ee", accent: "#f2a650", line: "#d6cdc2", lineAlpha: 0.13, shadow: "rgba(0,0,0,.55)" },
  light: { ground: "#fdfbf7", edge: "#e3ddd3", text: "#1c1917", accent: "#9f5c0f", line: "#6b5d4c", lineAlpha: 0.16, shadow: "rgba(60,45,25,.28)" },
};

const uri = (path, type) => `data:${type};base64,${readFileSync(path).toString("base64")}`;
const shot = (name) => uri(join(ADRET, "website/src/assets/screenshots/en", `${name}.webp`), "image/webp");

const font = uri(
  join(PORTFOLIO, "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"),
  "font/woff2",
);
const contours = JSON.parse(readFileSync(join(ADRET, "shared/brand/contours/gran-paradiso.json"), "utf8"));

const points = (line) => {
  const out = [];
  for (let i = 0; i < line.length; i += 2) out.push(`${line[i]} ${line[i + 1]}`);
  return `M${out.join("L")}`;
};
const contourPaths = contours.levels
  .map((l) => `<path d="${l.lines.map(points).join("")}" stroke-width="${l.index ? 2.2 : 1.1}"/>`)
  .join("");

const html = (theme, c) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url(${font}); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: ${W}px; height: ${H}px; font-family: Inter; background: transparent; }
.card { position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: 18px;
  background: ${c.ground}; color: ${c.text}; }
.card::after { content: ""; position: absolute; inset: 0; border: 1px solid ${c.edge}; border-radius: 18px; }
.contours { position: absolute; left: -260px; top: -120px; width: 1500px; fill: none; stroke: ${c.line}; opacity: ${c.lineAlpha}; }
.lockup { position: absolute; left: 60px; top: 60px; height: 66px; }
h1 { position: absolute; left: 60px; top: 196px; font-size: 42px; line-height: 1.18; white-space: nowrap;
  font-weight: 650; letter-spacing: -0.026em; }
.site { position: absolute; left: 60px; bottom: 56px; font-size: 27px; font-weight: 600; color: ${c.accent}; }
.shot { position: absolute; display: block; box-shadow: 0 24px 60px ${c.shadow}, 0 0 0 1px ${c.edge}; }
.desktop { left: 500px; top: 60px; width: 860px; border-radius: 12px; }
.phone { left: 990px; top: 128px; width: 228px; border-radius: 24px; box-shadow: 0 24px 60px ${c.shadow}, 0 0 0 6px #0c0a09, 0 0 0 7px ${c.edge}; }
</style><div class="card">
<svg class="contours" viewBox="0 0 ${contours.frame.join(" ")}">${contourPaths}</svg>
<img class="lockup" src="${uri(join(ADRET, `adret-brand/logo/svg/adret-lockup-${theme}.svg`), "image/svg+xml")}">
<h1>Mountain data<br>from many sources,<br>on one map</h1>
<div class="site">adret.it</div>
<img class="shot desktop" src="${shot(`desktop-1-map-${theme}`)}">
<img class="shot phone" src="${shot(`phone-2-trail-${theme}`)}">
</div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: SCALE });
for (const [theme, c] of Object.entries(THEMES)) {
  await page.setContent(html(theme, c), { waitUntil: "load" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  const png = await page.screenshot({ omitBackground: true });
  const file = join(ROOT, "assets", `adret-${theme}.webp`);
  const { size } = await sharp(png).webp({ quality: 86 }).toFile(file);
  console.log(`${file} ${Math.round(size / 1024)} KB`);
}
await browser.close();
