// node scripts/three/motion-check.mjs <slug> [--dir <資料夾>] [--json]：不開瀏覽器、不渲染（約十幾秒），用和畫面同一份的 engine.ts／hudLayout.ts 逐幀算兩件事：
//  ① 機台靜止只換標籤（內容幕 3D 主素材連續 >1.5 秒沒有畫面事件）② 標籤壓零件（標籤框和可見零件投影外框重疊 >6% 標籤面積）。有 error 時結束碼 1。
// 2026/12/11 IC-9 段落 CHK 第 1 輪退件（f0141–f0289 機台靜止 5 秒只換標籤；「光源」「光罩台＋光罩」標籤壓件）寫成自動檢查，lessons #153。
// --scenes s1,s2：只查這幾幕（段落 CHK 時只驗做完的段落）；沒寫就讀環境變數 MC_SCENES，兩者都沒有＝全片。
// --dir：從別的資料夾讀 script.json／model.json／timeline.json（驗證舊版本會不會被擋，例如 git show 某 commit 的三個檔）。
import fs from "node:fs";
import { expandModel, expandScript } from "./parts/index.mjs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const slug = process.argv[2], asJson = process.argv.includes("--json");
if (!slug) { console.error("用法：node scripts/three/motion-check.mjs <slug> [--dir <資料夾>]"); process.exit(2); }
const di = process.argv.indexOf("--dir"), DIR = di > 0 ? path.resolve(process.argv[di + 1]) : path.join(ROOT, "videos", slug);
const sp = path.join(DIR, "script.json");
const script = JSON.parse(fs.readFileSync(sp, "utf8"));
const tp = path.join(DIR, "timeline.json"), mp = path.join(DIR, "model.json");
script.timeline = fs.existsSync(tp) ? JSON.parse(fs.readFileSync(tp, "utf8")) : null;
if (!script.model && fs.existsSync(mp)) script.model = JSON.parse(fs.readFileSync(mp, "utf8"));
if (script.model) { script.model = expandModel(script.model); script.scenes = expandScript(script, script.model).scenes; } // 零件與動作庫
if (!script.hud || !script.timeline) { const r = { issues: [], skipped: !script.hud ? "沒有 hud" : "沒有 timeline.json" }; console.log(asJson ? JSON.stringify(r) : `略過：${r.skipped}`); process.exit(0); }
// 打包：字型模組在 node 裡不需要（換成空殼），其他照原樣
const outDir = path.join(ROOT, "out", ".bundle", `motion-${process.pid}`);
fs.mkdirSync(outDir, { recursive: true });
process.on("exit", () => fs.rmSync(outDir, { recursive: true, force: true }));
const outfile = path.join(outDir, "check.mjs");
await build({
  entryPoints: [path.join(ROOT, "scripts/three/motion-check-entry.ts")], bundle: true, platform: "node", format: "esm", outfile, logLevel: "error",
  jsx: "automatic", loader: { ".json": "json" },
  plugins: [{ name: "stub-fonts", setup(b) { b.onResolve({ filter: /^@remotion\/google-fonts\// }, () => ({ path: "fonts", namespace: "stub" })); b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "export const loadFont = () => ({ fontFamily: 'x', waitUntilDone: () => Promise.resolve() }); export const getInfo = () => ({ fontFamily: 'x' });", loader: "js" })); } }],
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" },
});
const { check } = await import(pathToFileURL(outfile).href);
const si = process.argv.indexOf("--scenes"), scArg = si > 0 ? process.argv[si + 1] : process.env.MC_SCENES, scenes = scArg ? scArg.split(",").filter(Boolean) : undefined;   // 沒寫 --scenes 時讀環境變數 MC_SCENES   // --scenes s1,s2：只查已做完的段落
if (process.env.OVR_OUT) globalThis.__OVR = [];   // overlap-report.mjs 逐幀重疊收集
const res = check(script, { scenes });
if (process.env.OVR_OUT) fs.writeFileSync(process.env.OVR_OUT, JSON.stringify(globalThis.__OVR));
if (asJson) console.log(JSON.stringify(res));
else {
  const fr = (r) => (r ? `（第 ${r[0]}–${r[1]} 幀，${(r[0] / 30).toFixed(2)}–${(r[1] / 30).toFixed(2)} 秒）` : "");
  for (const i of res.issues) console.log(`${i.level === "error" ? "✖" : "⚠"} [${i.kind}] ${i.msg}${fr(i.frames)}`);
  const ne = res.issues.filter((i) => i.level === "error").length;
  console.log(`${ne ? "✖" : "✔"} 動態與標籤檢查 ${slug}：${ne} error（機台靜止 ${res.stats.still ?? 0} 段、標籤壓零件 ${res.stats.overlap ?? 0} 組；${res.stats.frames} 幀、${res.stats.labels} 張標籤）`);
}
process.exitCode = res.issues.some((i) => i.level === "error") ? 1 : 0;
