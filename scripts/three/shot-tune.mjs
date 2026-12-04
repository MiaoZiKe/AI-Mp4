// node scripts/three/shot-tune.mjs <slug>：照 rect-probe 把每個鏡頭的 y、d 解到主素材框 y≈395–1040，寫回 videos/<slug>/shot_tune.json（genscript 讀）。開發用，不渲染。
// 做法：每個鏡頭取「鏡頭到位後」一幀，對 (y, d) 用有限差分解 2×2，最多 8 輪；鏡頭 x、elev 不動。需先跑 genscript＋silent-timeline（或配音版 timeline）。
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url"; import { build } from "esbuild";
import { expandModel, expandScript } from "./parts/index.mjs";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const slug = process.argv[2], d0 = path.join(ROOT, "videos", slug);
const Y0 = Number(process.env.TY0 ?? 395), Y1 = Number(process.env.TY1 ?? 1040);
const raw = JSON.parse(fs.readFileSync(path.join(d0, "script.json"), "utf8")); const timeline = JSON.parse(fs.readFileSync(path.join(d0, "timeline.json"), "utf8"));
const model0 = JSON.parse(fs.readFileSync(path.join(d0, "model.json"), "utf8"));
const out = path.join(ROOT, "out", ".bundle", `tune-${process.pid}`); fs.mkdirSync(out, { recursive: true }); process.on("exit", () => fs.rmSync(out, { recursive: true, force: true }));
await build({ entryPoints: [path.join(ROOT, "scripts/three/rect-probe-entry.ts")], bundle: true, platform: "node", format: "esm", outfile: path.join(out, "p.mjs"), logLevel: "error", jsx: "automatic", loader: { ".json": "json" },
  plugins: [{ name: "stub", setup(b) { b.onResolve({ filter: /^@remotion\/google-fonts\// }, () => ({ path: "f", namespace: "stub" })); b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "export const loadFont=()=>({fontFamily:'x',waitUntilDone:()=>Promise.resolve()});export const getInfo=()=>({fontFamily:'x'});", loader: "js" })); } }],
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" } });
const { probe } = await import(pathToFileURL(path.join(out, "p.mjs")).href);
const tl = Object.fromEntries(timeline.scenes.map((x) => [x.id, x]));
const frameOf = (sid, a) => { if (a.includes(":")) [sid, a] = a.split(":"); const m = a.match(/^([a-z0-9]+?)([+-]\d+)?$/), c = m[1], o = Number(m[2] ?? 0), t = tl[sid];
  const b = { start: t.startFrame, voice: t.voiceStartFrame, end: t.startFrame + t.durationFrames }[c]; return (b ?? t.cues.find((q) => q.id === c).frame) + o; };
const evalRect = (s, f) => { const sc = JSON.parse(JSON.stringify(s)); sc.timeline = timeline; sc.model = expandModel(JSON.parse(JSON.stringify(model0))); sc.scenes = expandScript(sc, sc.model).scenes; return probe(sc, [f])[0][1]; };
const tune = fs.existsSync(path.join(d0, "shot_tune.json")) ? JSON.parse(fs.readFileSync(path.join(d0, "shot_tune.json"), "utf8")) : {};
const only = process.env.ONLY ? process.env.ONLY.split(",") : null;
for (const sc of raw.scenes) for (const [i, sh] of (sc.props?.shot ?? []).entries()) {
  const key = `${sc.id}#${i}`; if (only && !only.includes(key)) continue;
  const f = Math.max(2, frameOf(sc.id, sh.at) + (sh.dur ?? 30) + 3);
  const sceneOf = raw.scenes.find((x) => x.id === sc.id), shot = sceneOf.props.shot[i];
  let y = tune[key]?.[0] ?? shot.y, d = tune[key]?.[1] ?? shot.d, best = null;
  const R = (yy, dd) => { shot.y = yy; shot.d = dd; const r = evalRect(raw, f); return r ? [r[1], r[3]] : null; };
  for (let it = 0; it < 8; it++) {
    const r = R(y, d); if (!r) { console.log(key, "無主素材框，略過"); break; }
    const err = Math.abs(r[0] - Y0) + Math.abs(r[1] - Y1); if (!best || err < best.err) best = { y, d, r, err };
    if (Math.abs(r[0] - Y0) <= 12 && Math.abs(r[1] - Y1) <= 12) break;
    const ry = R(y + 0.5, d), rd = R(y, d * 1.05); if (!ry || !rd) break;
    const a = [[(ry[0] - r[0]) / 0.5, (rd[0] - r[0]) / (d * 0.05)], [(ry[1] - r[1]) / 0.5, (rd[1] - r[1]) / (d * 0.05)]], det = a[0][0] * a[1][1] - a[0][1] * a[1][0];
    if (Math.abs(det) < 1e-6) break;
    const e0 = Y0 - r[0], e1 = Y1 - r[1]; const dy = (e0 * a[1][1] - a[0][1] * e1) / det, dd = (a[0][0] * e1 - a[1][0] * e0) / det;
    y = Math.round((y + Math.max(-6, Math.min(6, dy))) * 100) / 100; d = Math.round(Math.max(8, d + Math.max(-40, Math.min(40, dd))) * 100) / 100;
  }
  if (best) { tune[key] = [best.y, best.d]; console.log(key, `f${f}`, "y", best.y, "d", best.d, "→", best.r.join("–")); }
}
fs.writeFileSync(path.join(d0, "shot_tune.json"), JSON.stringify(tune, null, 1));
