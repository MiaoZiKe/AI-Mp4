// node scripts/three/body-tune.mjs <slug> <key,key,...> [--top 262 --bot 1085]：照 r6 審片量法（body-measure.py：PCB 綠／深藍灰本體上下緣）解每個鏡頭的 (y, d)，寫回 videos/<slug>/shot_tune.json。
// 跟 shot-tune.mjs 不同：直接渲染真的畫面來量（空地板不算內容），每個鏡頭約 6–8 張。先跑 genscript（讀 script.json 的鏡頭與目前的 tune）。
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
import { renderStill, selectComposition } from "@remotion/renderer";
import { BROWSER, loadScript, makeBundle, chromiumOptions } from "../lib.mjs";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const [slug, keysArg] = process.argv.slice(2);
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? Number(process.argv[i + 1]) : d; };
const T0 = arg("--top", 262), T1 = arg("--bot", 1085);
await import("../fetch-fonts.mjs");
const base = loadScript(slug); const d0 = path.join(ROOT, "videos", slug);
const tl = Object.fromEntries(base.timeline.scenes.map((x) => [x.id, x]));
const frameOf = (sid, a) => { if (a.includes(":")) [sid, a] = a.split(":"); const m = a.match(/^([a-z0-9]+?)([+-]\d+)?$/), c = m[1], o = Number(m[2] ?? 0), t = tl[sid];
  const b = { start: t.startFrame, voice: t.voiceStartFrame, end: t.startFrame + t.durationFrames }[c]; return (b ?? t.cues.find((q) => q.id === c).frame) + o; };
const serveUrl = await makeBundle();
const tmp = path.join(ROOT, "out", "chk", "tune"); fs.mkdirSync(tmp, { recursive: true });
const tunePath = path.join(d0, "shot_tune.json"); const tune = JSON.parse(fs.readFileSync(tunePath, "utf8"));
let comp = null;
const evalAt = async (props, f) => {
  const opts = { serveUrl, inputProps: props, browserExecutable: BROWSER, chromiumOptions, logLevel: "error" };
  comp = await selectComposition({ ...opts, id: "Video" });
  const out = path.join(tmp, `t.png`); await renderStill({ ...opts, composition: comp, frame: f, output: out });
  return Object.values(JSON.parse(execFileSync("python3", [path.join(ROOT, "scripts/three/body-measure.py"), out], { encoding: "utf8" })))[0];
};
for (const key of keysArg.split(",")) {
  const [sid, iS] = key.split("@")[0].split("#"); const i = Number(iS); const fOverride = key.includes("@") ? Number(key.split("@")[1]) : null;
  const props = JSON.parse(JSON.stringify(base)); const sh = props.scenes.find((x) => x.id === sid).props.shot[i];
  const f = fOverride ?? frameOf(sid, sh.at) + (sh.dur ?? 30) + 3;
  const R = async (y, d) => { sh.y = y; sh.d = d; const r = await evalAt(props, f); return r[0] == null ? null : r; };
  let y = sh.y, d = sh.d, best = null, J = null;
  for (let it = 0; it < 9; it++) {
    const r = await R(y, d); if (!r) { console.log(key, "量不到本體"); break; }
    const err = Math.abs(r[0] - T0) * 2 + Math.max(0, T1 - r[1]) + Math.max(0, r[1] - 1094) * 3;
    if (!best || err < best.err) best = { y, d, r, err };
    console.log(key, `f${f} it${it} y=${y} d=${d} → ${r.join("–")}`);
    if (Math.abs(r[0] - T0) <= 10 && Math.abs(r[1] - T1) <= 20) break;
    if (r[0] < 206) { d = Math.round(d * 1.1 * 100) / 100; J = null; continue; }   // 本體已經頂進頁首（被頁首底板蓋住、量不出真上緣）：先拉遠
    if (!J) { const ry = await R(y + 0.5, d), rd = await R(y, d * 1.05); if (!ry || !rd) break; J = [[(ry[0] - r[0]) / 0.5, (rd[0] - r[0]) / (d * 0.05)], [(ry[1] - r[1]) / 0.5, (rd[1] - r[1]) / (d * 0.05)]]; }
    const det = J[0][0] * J[1][1] - J[0][1] * J[1][0]; if (Math.abs(det) < 1e-6) break;
    const e0 = T0 - r[0], e1 = T1 - r[1]; const dy = (e0 * J[1][1] - J[0][1] * e1) / det, dd = (J[0][0] * e1 - J[1][0] * e0) / det;
    y = Math.round((y + Math.max(-4, Math.min(4, dy))) * 100) / 100; d = Math.round(Math.max(8, d + Math.max(-25, Math.min(25, dd))) * 100) / 100;
  }
  if (best) { tune[key.split("@")[0]] = [best.y, best.d]; fs.writeFileSync(tunePath, JSON.stringify(tune, null, 1)); console.log("✔", key, best.y, best.d, best.r.join("–")); }
}
