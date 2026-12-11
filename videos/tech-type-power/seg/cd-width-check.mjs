// node videos/tech-type-power/seg/cd-width-check.mjs [--from 幀] [--to 幀] [--min 0.45] [--run 15] [--step 3] [--print 幀,幀]
// 段 C＋D（#153：CD-art r1／r2 連兩輪「主體寬 <45%」被退→寫成檢查）：3D 主體（所有可見零件聯集，排除地板、描邊層）投影寬 ÷ 畫面寬 1080
//   < MIN（預設 45%）且連續 ≥RUN 幀（預設 15）＝error（結束碼 1）。預設只查 s4 開始～s6 開始（本段），--from／--to 可改全片。
//   逐零件投影（cd-width-entry.ts），不用整層外接框（斜擺薄板整層框偏大，r7 校準：整層框 49%、實際約 32%）。
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url"; import { build } from "esbuild";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../.."), d = path.join(ROOT, "videos", "tech-type-power");
const { expandModel, expandScript } = await import(pathToFileURL(path.join(ROOT, "scripts/three/parts/index.mjs")).href);
const args = process.argv.slice(2), opt = (k, v) => { const i = args.indexOf(k); return i >= 0 ? Number(args[i + 1]) : v; };
const s = JSON.parse(fs.readFileSync(path.join(d, "script.json"), "utf8")); s.timeline = JSON.parse(fs.readFileSync(path.join(d, "timeline.json"), "utf8"));
s.model = expandModel(JSON.parse(fs.readFileSync(path.join(d, "model.json"), "utf8"))); s.scenes = expandScript(s, s.model).scenes;
const sf = (id) => s.timeline.scenes.find((x) => x.id === id).startFrame;
const F0 = opt("--from", sf("s4")), F1 = opt("--to", sf("s6")), MIN = opt("--min", 0.45), RUN = opt("--run", 15), STEP = opt("--step", 3);
const out = path.join(ROOT, "out", ".bundle", `cdw-${process.pid}`); fs.mkdirSync(out, { recursive: true }); process.on("exit", () => fs.rmSync(out, { recursive: true, force: true }));
await build({ entryPoints: [path.join(d, "seg", "cd-width-entry.ts")], bundle: true, platform: "node", format: "esm", outfile: path.join(out, "p.mjs"), logLevel: "error", jsx: "automatic", loader: { ".json": "json" },
  plugins: [{ name: "stub", setup(b) { b.onResolve({ filter: /^@remotion\/google-fonts\// }, () => ({ path: "f", namespace: "stub" })); b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "export const loadFont=()=>({fontFamily:'x',waitUntilDone:()=>Promise.resolve()});export const getInfo=()=>({fontFamily:'x'});", loader: "js" })); } }],
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" } });
const { setup } = await import(pathToFileURL(path.join(out, "p.mjs")).href);
const P = setup(s), SKIP = /Floor$|Bg$|Grid$|Ol[A-Z]/;
const width = (f) => { const L = Object.values(P.parts(f, SKIP)); if (!L.length) return null;
  const x0 = Math.max(0, Math.min(...L.map((b) => b[0]))), x1 = Math.min(1080, Math.max(...L.map((b) => b[2]))); return Math.max(0, x1 - x0) / 1080; };
if (args.includes("--print")) { for (const f of args[args.indexOf("--print") + 1].split(",").map(Number)) console.log(f, (width(f) * 100).toFixed(1) + "%"); process.exit(0); }
const runs = []; let cur = null;
for (let f = F0; f < F1; f += STEP) { const w = width(f); const bad = w !== null && w < MIN;
  if (bad) { if (!cur) cur = { f0: f, f1: f, min: w }; cur.f1 = f; cur.min = Math.min(cur.min, w); } else if (cur) { runs.push(cur); cur = null; } }
if (cur) runs.push(cur);
const badRuns = runs.filter((r) => r.f1 - r.f0 + STEP >= RUN);
for (const r of badRuns) console.log(`✖ [主體寬度] 第 ${r.f0}–${r.f1} 幀：3D 主體寬最小 ${(r.min * 100).toFixed(1)}%（門檻 ${MIN * 100}%、連續 ≥${RUN} 幀）`);
console.log(`${badRuns.length ? "✖" : "✔"} 主體寬度 ${badRuns.length} 段（第 ${F0}–${F1} 幀，每 ${STEP} 幀，門檻 ${MIN * 100}%、連續 ≥${RUN} 幀）`);
process.exit(badRuns.length ? 1 : 0);
