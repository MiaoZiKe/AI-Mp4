// node videos/tech-type-ai/label-object-check.mjs [slug=tech-type-ai] [--step 3] [--max 0.03]
// 標籤壓 3D 物件檢查（CHK r1：card-overlap／layout-check 只看主素材框的「正中央」，抓不到標籤蓋到單一 3D 物件）。
// 做法：先跑 layout-check（--json）拿每張標籤的畫面框與出現幀；再用 rect-probe-entry 的 perLayer 量每一層 3D 物件投影框（8 個角投影取外接框，
// 已隱藏 opacity<0.3 的層不算）；標籤框與任一「物件層」交疊面積 > 標籤面積 × max（預設 3%）＝ error。
// 物件層＝所有層，排除：地板（*Floor）、背景格（mGrid）、掃光（qSweep）、整片核心層（pCores、qCores，已含在晶粒內）。
// 限制：投影外接框比實際輪廓大（斜放的卡、梯形的晶粒四角是空的），所以這個檢查偏嚴；引線穿件另見 layout-check。
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url"; import { spawnSync } from "node:child_process"; import { build } from "esbuild";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const { expandModel, expandScript } = await import(pathToFileURL(path.join(ROOT, "scripts/three/parts/index.mjs")).href);
const args = process.argv.slice(2), slug = args.find((a) => !a.startsWith("--") && !/^[\d.]+$/.test(a)) ?? "tech-type-ai";
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? Number(args[i + 1]) : d; };
const STEP = opt("--step", 3), MAX = opt("--max", 0.03);
const SKIP = /Floor$|^mGrid$|^qSweep$|^pCores$|^qCores$/;
const lc = spawnSync("node", [path.join(ROOT, "scripts/three/layout-check.mjs"), slug, "--json"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
const L = JSON.parse(lc.stdout.trim().split("\n").filter((l) => l.startsWith("{")).pop()).labels;
const d = path.join(ROOT, "videos", slug);
const s = JSON.parse(fs.readFileSync(path.join(d, "script.json"), "utf8")); s.timeline = JSON.parse(fs.readFileSync(path.join(d, "timeline.json"), "utf8"));
s.model = expandModel(JSON.parse(fs.readFileSync(path.join(d, "model.json"), "utf8"))); s.scenes = expandScript(s, s.model).scenes;
const out = path.join(ROOT, "out", ".bundle", `loc-${process.pid}`); fs.mkdirSync(out, { recursive: true }); process.on("exit", () => fs.rmSync(out, { recursive: true, force: true }));
await build({ entryPoints: [path.join(ROOT, "scripts/three/rect-probe-entry.ts")], bundle: true, platform: "node", format: "esm", outfile: path.join(out, "p.mjs"), logLevel: "error", jsx: "automatic", loader: { ".json": "json" },
  plugins: [{ name: "stub", setup(b) { b.onResolve({ filter: /^@remotion\/google-fonts\// }, () => ({ path: "f", namespace: "stub" })); b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "export const loadFont=()=>({fontFamily:'x',waitUntilDone:()=>Promise.resolve()});export const getInfo=()=>({fontFamily:'x'});", loader: "js" })); } }],
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" } });
const { perLayer } = await import(pathToFileURL(path.join(out, "p.mjs")).href);
let bad = 0;
for (const l of L) {
  const r = l.rect, A = (r.x1 - r.x0) * (r.y1 - r.y0), hits = new Map();
  for (let f = l.at + 4; f <= l.until - 2; f += STEP) {
    for (const [id, x0, y0, x1, y1] of perLayer(s, f)) {
      if (SKIP.test(id) || x1 < 0 || x0 > 1080 || y1 < 0 || y0 > 1920) continue;
      const ov = Math.max(0, Math.min(r.x1, x1) - Math.max(r.x0, x0)) * Math.max(0, Math.min(r.y1, y1) - Math.max(r.y0, y0));
      if (ov / A > MAX) { const h = hits.get(id) ?? { n: 0, f0: f, f1: f, k: 0 }; h.n++; h.f1 = f; h.k = Math.max(h.k, ov / A); hits.set(id, h); }
    }
  }
  if (hits.size) { bad++; console.log(`✖ 標籤「${l.text}」（${l.at}–${l.until} 幀，框 x${Math.round(r.x0)}–${Math.round(r.x1)} y${Math.round(r.y0)}–${Math.round(r.y1)}）壓到：` + [...hits].map(([id, h]) => `${id}（最多 ${Math.round(h.k * 100)}%，第 ${h.f0}–${h.f1} 幀）`).join("、")); }
  else console.log(`✔ 標籤「${l.text}」沒壓到 3D 物件`);
}
console.log(bad ? `✖ 標籤壓物件 ${bad} 張／${L.length}` : `✔ 標籤壓物件 0 張／${L.length}`);
process.exitCode = bad ? 1 : 0;
