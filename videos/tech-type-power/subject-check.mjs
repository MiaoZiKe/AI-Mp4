// node videos/tech-type-power/subject-check.mjs [slug=tech-type-power] [--frames <抽幀資料夾>] [--step 3]
// 主體佔比與陪襯搶眼檢查（AB s2「螢幕大片淡藍搶過主板與電壓帶」r1、r2 連兩輪被退 → #153 寫成檢查，2026/12/11 段 A＋B）。
// 規則（RULES 每條一幕一段時間）：
//   A. 主體佔比：每 STEP 幀取「主體層」投影外接框聯集 ÷「全部 3D 物件層」投影外接框聯集（兩者都裁到 3D 區＝x 0–1080、y 190 到當時 2D 卡上緣或字幕卡上緣），
//      < MIN（預設 50%）連續 ≥ RUN 幀（預設 15）＝error。投影框來自 label-object-entry.ts（與 label-object-check 同一套，含 ART_FIT）。
//   B. 陪襯搶眼（--frames 給抽幀資料夾才跑，檔名 fNNNN.png，任何縮放）：每張在 RULES 範圍內的幀，算陪襯層框（扣掉主體框）與主體框的平均亮度（Rec.709），
//      陪襯 > 主體＝error（抽幀稀疏，每張各自判）。框是外接矩形，會框到頁面淺色底：近白中性色像素（亮度 >215、色差 <28）當背景略過。要裝 Python3＋Pillow。
// 物件層（佔比 A 的分母）排除：*Floor、*Bg（背景）；陪襯（B）可以是背景層，照樣量亮度。層 id 規則照 seg 檔命名。
// 校準：f29709b（r2 被退版）s2 主體佔比最低約 25%、陪襯（亮起的螢幕）比主體亮 → 判不過；修後見 HANDOFF A＋B 段。
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url"; import { spawnSync } from "node:child_process"; import { build } from "esbuild";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const { expandModel, expandScript } = await import(pathToFileURL(path.join(ROOT, "scripts/three/parts/index.mjs")).href);
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const slug = args.find((a, i) => !a.startsWith("--") && !["--frames", "--step", "--min", "--run"].includes(args[i - 1])) ?? "tech-type-power";
const STEP = Number(opt("--step", 3)), MIN = Number(opt("--min", 0.5)), RUN = Number(opt("--run", 15)), FR = opt("--frames", "");
// 幕、時間（基準＝start／voice／end 或 cue，±幀）、主體層、陪襯層
const RULES = [
  { scene: "s2", from: "start+15", to: "end+20", subject: /^b(Main|Rail|Gnd)/, accent: /^b(Screen|Ui|ScrBg|UiBg)$/, name: "s2 主板與電壓帶" },
];
const d = path.join(ROOT, "videos", slug);
const s = JSON.parse(fs.readFileSync(path.join(d, "script.json"), "utf8")); s.timeline = JSON.parse(fs.readFileSync(path.join(d, "timeline.json"), "utf8"));
s.model = expandModel(JSON.parse(fs.readFileSync(path.join(d, "model.json"), "utf8"))); s.scenes = expandScript(s, s.model).scenes;
const lc = spawnSync("node", [path.join(ROOT, "scripts/three/layout-check.mjs"), slug, "--json"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
const LC = JSON.parse(lc.stdout.trim().split("\n").filter((l) => l.startsWith("{")).pop()), OV = LC.overlays.filter((o) => o.type === "section");
const out = path.join(ROOT, "out", ".bundle", `sub-${process.pid}`); fs.mkdirSync(out, { recursive: true }); process.on("exit", () => fs.rmSync(out, { recursive: true, force: true }));
await build({ entryPoints: [path.join(d, "label-object-entry.ts")], bundle: true, platform: "node", format: "esm", outfile: path.join(out, "p.mjs"), logLevel: "error", jsx: "automatic", loader: { ".json": "json" },
  plugins: [{ name: "stub", setup(b) { b.onResolve({ filter: /^@remotion\/google-fonts\// }, () => ({ path: "f", namespace: "stub" })); b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "export const loadFont=()=>({fontFamily:'x',waitUntilDone:()=>Promise.resolve()});export const getInfo=()=>({fontFamily:'x'});", loader: "js" })); } }],
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" } });
const { setup } = await import(pathToFileURL(path.join(out, "p.mjs")).href);
const P = setup(s), CAP = P.L.CAP_TOP, TL = Object.fromEntries(s.timeline.scenes.map((x) => [x.id, x]));
const fr = (sid, a) => { const m = a.match(/^([a-z0-9]+?)((?:[+-]\d+)*)$/), t = TL[sid]; const b = { start: t.startFrame, voice: t.voiceStartFrame, end: t.voiceEndFrame }[m[1]] ?? t.cues.find((c) => c.id === m[1]).frame;
  return b + (m[2].match(/[+-]\d+/g) ?? []).reduce((x, y) => x + Number(y), 0); };
const uni = (bs) => bs.length ? { x0: Math.min(...bs.map((b) => b.x0)), y0: Math.min(...bs.map((b) => b.y0)), x1: Math.max(...bs.map((b) => b.x1)), y1: Math.max(...bs.map((b) => b.y1)) } : null;
const clip = (b, R) => b && { x0: Math.max(b.x0, R.x0), y0: Math.max(b.y0, R.y0), x1: Math.min(b.x1, R.x1), y1: Math.min(b.y1, R.y1) };
const area = (b) => (b ? Math.max(0, b.x1 - b.x0) * Math.max(0, b.y1 - b.y0) : 0);
const region = (f) => { const tops = OV.filter((v) => v.at <= f && f < v.until).map((v) => v.rect.y0); return { x0: 0, y0: 190, x1: 1080, y1: Math.min(CAP, ...tops) }; };
let bad = 0;
for (const R of RULES) {
  const f0 = fr(R.scene, R.from), f1 = fr(R.scene, R.to); let run = null, worst = 1; const runs = [];
  for (let f = f0; f <= f1; f += STEP) {
    const L = P.layers(f).filter((o) => !/Floor$|Bg$/.test(o.id)), Rg = region(f);
    const sub = clip(uni(L.filter((o) => R.subject.test(o.id))), Rg), all = clip(uni(L), Rg), r = area(all) ? area(sub) / area(all) : 1;
    worst = Math.min(worst, r);
    if (r < MIN) { if (!run) run = { a: f, b: f, r }; run.b = f; run.r = Math.min(run.r, r); } else if (run) { runs.push(run); run = null; }
  }
  if (run) runs.push(run);
  const err = runs.filter((x) => x.b - x.a + STEP >= RUN);
  for (const x of err) console.log(`✖ [主體佔比] ${R.name}：第 ${x.a}–${x.b} 幀 主體只佔 3D 內容 ${Math.round(x.r * 100)}%（門檻 ${MIN * 100}%，連續 ≥${RUN} 幀）`);
  if (!err.length) console.log(`✔ [主體佔比] ${R.name}：第 ${f0}–${f1} 幀最低 ${Math.round(worst * 100)}%（門檻 ${MIN * 100}%）`);
  bad += err.length;
  // B. 陪襯搶眼（抽幀亮度）
  if (FR && fs.existsSync(FR)) {
    const files = fs.readdirSync(FR).map((n) => [n, n.match(/^f(\d+)\.png$/)]).filter(([, m]) => m).map(([n, m]) => [path.join(FR, n), Number(m[1])]).filter(([, f]) => f >= f0 && f <= f1);
    const jobs = files.map(([p, f]) => { const LA = P.layers(f), Rg = region(f);   // 陪襯可以是背景層（*Bg），亮度照算
      return { p, f, sub: clip(uni(LA.filter((o) => R.subject.test(o.id))), Rg), acc: clip(uni(LA.filter((o) => R.accent.test(o.id))), Rg) }; }).filter((j) => j.sub && j.acc && area(j.acc) > 0);
    const py = `import json,sys
from PIL import Image
J=json.load(sys.stdin);o=[]
for j in J:
  im=Image.open(j['p']).convert('RGB');k=im.width/1080.0;px=im.load()
  def lum(b,ex=None):
    s=n=0
    for y in range(int(b['y0']*k),int(b['y1']*k),2):
      for x in range(int(b['x0']*k),int(b['x1']*k),2):
        if ex and ex['x0']*k<=x<ex['x1']*k and ex['y0']*k<=y<ex['y1']*k: continue
        r,g,bb=px[x,y];l=0.2126*r+0.7152*g+0.0722*bb
        if l>215 and max(r,g,bb)-min(r,g,bb)<28: continue
        s+=l;n+=1
    return s/n if n else 0
  o.append([j['f'],lum(j['sub']),lum(j['acc'],j['sub'])])
print(json.dumps(o))`;
    const r = spawnSync("python3", ["-c", py], { input: JSON.stringify(jobs), encoding: "utf8" });
    if (r.status) { console.log("⚠ 亮度檢查跑不起來：" + r.stderr.trim().split("\n").pop()); continue; }
    for (const [f, ls, la] of JSON.parse(r.stdout)) {
      const b = la > ls; if (b) bad++;
      console.log(`${b ? "✖" : "✔"} [陪襯搶眼] ${R.name} f${f}：主體平均亮度 ${ls.toFixed(0)}、陪襯 ${la.toFixed(0)}${b ? "（陪襯比主體亮）" : ""}`);
    }
  }
}
console.log(`${bad ? "✖" : "✔"} 主體佔比／陪襯搶眼：${bad} 處不過`); process.exit(bad ? 1 : 0);
