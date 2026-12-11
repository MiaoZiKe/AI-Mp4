// node videos/tech-type-power/label-object-check.mjs [slug=tech-type-power] [--step 3] [--max 0.03] [--until 幀]
// T-3：照 T-2 videos/tech-type-ai/label-object-check.mjs 搬來，只改①預設 slug ②--until 預設＝全片 ③略過層改成通用規則（*Floor、*Bg、*Grid）
//   ④--pipes 預設管線＝flow 動作 id 以 Pipe 或 Pipe+數字結尾（例如 cWaterPipe）⑤--gap 有不過的段結束碼改 1（T-2 只印）。
// 標籤壓 3D 物件檢查（CHK r1：card-overlap／layout-check 只看主素材框的「正中央」，抓不到標籤蓋到單一 3D 物件）。
// 做法：先跑 layout-check（--json）拿每張標籤的畫面框、出現幀、2D 卡與字幕卡位置；再用 label-object-entry.ts 量每一層 3D 物件投影框
// （8 個角投影取外接框，乘上 ART_FIT 換成畫面座標——r1 版漏乘，框比實際小約 1.3 倍，所以抓不到；已隱藏 opacity<0.3 的層不算）。三種判定：
//   A. 標籤壓件：標籤框與任一物件層交疊 > 標籤面積 × max（預設 3%）
//   B. 引線穿件：照實際畫法（錨點→拐點→標籤側邊，D r1 校準）兩段線段，穿過「不含標註點」的物件層投影框（框內縮 6px）；端點不在目標層框內＝沒指到
//   C. 物件被遮：物件層投影框下緣伸進字幕卡（y ≥ CAP_TOP）或當時出現的 2D 卡超過 8px
// --until <幀>（預設＝全片總幀數）只查這之前。
// D. 頁首空白（--gap，見下方）
// 物件層＝所有層，排除：地板（*Floor）、背景格（mGrid）、掃光（qSweep）、整片核心層（pCores、qCores，已含在晶粒內）。
// 限制：投影外接框比實際輪廓大（斜放的卡、梯形的晶粒四角是空的），所以這個檢查偏嚴；引線穿件另見 layout-check。
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url"; import { spawnSync } from "node:child_process"; import { build } from "esbuild";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const { expandModel, expandScript } = await import(pathToFileURL(path.join(ROOT, "scripts/three/parts/index.mjs")).href);
const args = process.argv.slice(2), slug = args.find((a, i) => !a.startsWith("--") && !/^[\d.,]+$/.test(a) && args[i - 1] !== "--pipes") ?? "tech-type-power";   // E 段：--pipes 後面的 regex 不是 slug
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? Number(args[i + 1]) : d; };
const STEP = opt("--step", 3), MAX = opt("--max", 0.03), UNTIL0 = opt("--until", 0), LS = opt("--lead-shrink", 2);   // D r1：引線穿件的物件框內縮 6→2px（擦過角也算）
const SKIP = /Floor$|Bg$|Grid$/;
const lc = spawnSync("node", [path.join(ROOT, "scripts/three/layout-check.mjs"), slug, "--json"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
const LC = JSON.parse(lc.stdout.trim().split("\n").filter((l) => l.startsWith("{")).pop()), OV = LC.overlays.filter((o) => o.type === "section");
const d = path.join(ROOT, "videos", slug);
const s = JSON.parse(fs.readFileSync(path.join(d, "script.json"), "utf8")); s.timeline = JSON.parse(fs.readFileSync(path.join(d, "timeline.json"), "utf8"));
s.model = expandModel(JSON.parse(fs.readFileSync(path.join(d, "model.json"), "utf8"))); s.scenes = expandScript(s, s.model).scenes;
const UNTIL = UNTIL0 || (s.timeline.totalFrames ?? 1e9), L = LC.labels.filter((l) => l.at < UNTIL);   // T-3：預設全片
const out = path.join(ROOT, "out", ".bundle", `loc-${process.pid}`); fs.mkdirSync(out, { recursive: true }); process.on("exit", () => fs.rmSync(out, { recursive: true, force: true }));
await build({ entryPoints: [path.join(d, "label-object-entry.ts")], bundle: true, platform: "node", format: "esm", outfile: path.join(out, "p.mjs"), logLevel: "error", jsx: "automatic", loader: { ".json": "json" },
  plugins: [{ name: "stub", setup(b) { b.onResolve({ filter: /^@remotion\/google-fonts\// }, () => ({ path: "f", namespace: "stub" })); b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "export const loadFont=()=>({fontFamily:'x',waitUntilDone:()=>Promise.resolve()});export const getInfo=()=>({fontFamily:'x'});", loader: "js" })); } }],
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" } });
const { setup } = await import(pathToFileURL(path.join(out, "p.mjs")).href);
const P = setup(s), CAP = P.L.CAP_TOP;
const PART = Object.fromEntries(s.scenes.flatMap((sc) => (sc.props?.labels ?? []).map((x) => [x.text, x.part])));
const objs = (f) => P.layers(f).filter((o) => !SKIP.test(o.id) && o.x1 > 0 && o.x0 < 1080 && o.y1 > 0 && o.y0 < 1920);
if (args.includes("--boxes")) { for (const f of args[args.indexOf("--boxes") + 1].split(",").map(Number)) console.log(f, objs(f).filter((o) => !/Arm|^nQ[1-8]|^qQ[1-6]|^qP[LR]|^pKid[0-3]$/.test(o.id)).map((o) => `${o.id} ${[o.x0, o.y0, o.x1, o.y1].map(Math.round).join(",")}`).join(" | ")); console.log("CAP_TOP", CAP); process.exit(0); }
// E. 管路閉合可見（D r2，#153：物理表「管路開口沒接」連兩輪靠人眼抓）：--pipes [regex，預設 ^(vFlow(Sup|Ret)|xLight)$；E 段起光纖（xLight）也算管線]
//    每條管線（flow 動作 path）每段（長 ≥0.5）在畫面上的可見比例 ≥ PIPE_MIN（預設 60%）；被不透明零件擋住、出畫面、進字幕卡都算看不到。只在該層可見的幀檢查（每 6 幀）。
if (args.includes("--pipes")) {
  const i0 = args.indexOf("--pipes"), rx = new RegExp(args[i0 + 1] && !args[i0 + 1].startsWith("--") ? args[i0 + 1] : "Pipe\\d*$"), PM = opt("--pipe-min", 0.6), F1 = s.timeline.totalFrames ?? 1800;
  let bad = 0;
  for (const [id, act] of Object.entries(s.model.actions).filter(([k, a]) => rx.test(k) && a.type === "flow")) {
    const worst = new Map(); let nf = 0;
    for (let f = 0; f < F1; f += 6) { const r = P.pipeVis(f, act, CAP); if (!r) continue; nf++;
      for (const q of r) if (q.len >= 0.5 && q.vis < PM) { const w = worst.get(q.i) ?? { f0: f, f1: f, v: 1 }; w.f1 = f; w.v = Math.min(w.v, q.vis); worst.set(q.i, w); } }
    if (!nf) continue;
    if (worst.size) { bad++; console.log(`✖ [管路看不到] ${id}：` + [...worst].map(([i, w]) => `第 ${i + 1} 段（可見最低 ${Math.round(w.v * 100)}%，第 ${w.f0}–${w.f1} 幀）`).join("、")); }
    else console.log(`✔ ${id}：每段可見 ≥${PM * 100}%（${nf} 個取樣幀）`);
  }
  console.log(`${bad ? "✖" : "✔"} 管路閉合可見：${bad} 條不過`); process.exit(bad ? 1 : 0);
}
// D. 頁首空白（C r2，#153：同一項連兩輪被退寫成檢查）：每 STEP 幀取「最高內容」＝當時看得到的 3D 物件層投影框上緣、標籤框上緣、2D 卡上緣中最小者；
//    ①內容區頂端 GAP_TOP（預設 190，頁首安全框下）到最高內容之間的空白 > 畫面高 × GAP_MAX（預設 12%）且連續 ≥ GAP_MIN 幀（預設 15＝0.5 秒）→ error。
//    用法：node videos/tech-type-power/label-object-check.mjs --gap [--from 0] [--to 總幀數]（只跑這一項）
if (args.includes("--gap")) {
  const GT = opt("--gap-top", 190), GM = opt("--gap-max", 0.12), GN = opt("--gap-min", 15), F0 = opt("--from", 0), F1 = opt("--to", s.timeline.totalFrames ?? 1800), H = 1920, lim = H * GM;
  // 背景格（mGrid，s2 拉遠的上萬格）在這裡算內容（標籤壓件那邊不算）；地板、掃光、核心整片層照舊不算
  const objsG = (f) => P.layers(f).filter((o) => !/Floor$|Bg$/.test(o.id) && o.x1 > 0 && o.x0 < 1080 && o.y1 > 0 && o.y0 < 1920);
  const AL = LC.labels, runs = [], OBJ_MAX = opt("--obj-max", 0.15); let cur = null, nBad = 0;
  for (let f = F0; f < F1; f += STEP) {
    const lab = AL.filter((l) => l.at <= f && f < l.until).map((l) => l.rect.y0), ov = OV.filter((v) => v.at <= f && f < v.until).map((v) => v.rect.y0), ob = objsG(f).map((o) => o.y0).filter((y) => y >= GT - 40);
    // 兩條（任一條成立就算空）：①全部內容（3D 物件、標籤、2D 卡）最高處離 y190 > 12%；②只看 3D 物件 > OBJ_MAX（預設 15%）——標籤一閃一閃，
    //   有標籤時頁首被標籤佔住，但標籤收走的空檔（r2 f808）物件整組放太低一樣看得出空，所以物件本身也要夠高
    const mn = (a) => (a.length ? Math.min(...a) : 9999), gA = Math.max(0, Math.round(mn([...ob, ...lab, ...ov]) - GT)), gO = Math.max(0, Math.round(mn(ob) - GT));
    const gap = Math.max(gA > lim ? gA : 0, gO > H * OBJ_MAX ? gO : 0), bad = gap > 0;
    if (bad) { if (!cur) cur = { f0: f, f1: f, max: gap }; cur.f1 = f; cur.max = Math.max(cur.max, gap); } else if (cur) { runs.push(cur); cur = null; }
  }
  if (cur) runs.push(cur);
  for (const r of runs) { const n = Math.min(r.f1 + STEP, F1) - r.f0; if (n >= GN)   // v2：最後一段不算到片尾之後（每 3 幀取樣時，片尾 13 幀會被算成 15 幀）
    { nBad++; console.log(`✖ [頁首空白] 第 ${r.f0}–${r.f1} 幀（${(r.f0 / 30).toFixed(2)}–${(r.f1 / 30).toFixed(2)} 秒）：內容區頂端 y${GT} 到最高內容空白最多 ${r.max}px（${((r.max / H) * 100).toFixed(1)}%；門檻 全部內容 ${GM * 100}%／只看物件 ${OBJ_MAX * 100}%）`); } }
  console.log(`${nBad ? "✖" : "✔"} 頁首空白 ${nBad} 段（第 ${F0}–${F1} 幀，每 ${STEP} 幀，門檻 ${GM * 100}%、連續 ≥${GN} 幀）`);
  process.exit(nBad ? 1 : 0);
}
const segHit = (ax, ay, bx, by, r) => { // 線段與矩形相交（Liang–Barsky）
  let t0 = 0, t1 = 1; const dx = bx - ax, dy = by - ay;
  for (const [p, q] of [[-dx, ax - r.x0], [dx, r.x1 - ax], [-dy, ay - r.y0], [dy, r.y1 - ay]]) { if (p === 0) { if (q < 0) return false; continue; } const t = q / p; if (p < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); if (t0 > t1) return false; }
  return true; };
const fmt = (m) => [...m].map(([id, h]) => `${id}（${h.v}，第 ${h.f0}–${h.f1} 幀）`).join("、");
const note = (m, id, f, v) => { const h = m.get(id) ?? { f0: f, f1: f, v }; h.f1 = f; if (typeof v === "number" && v > (h.v ?? 0)) h.v = v; m.set(id, h); };
let nA = 0, nB = 0, nC = 0;
for (const l of L) {
  const r = l.rect, A = (r.x1 - r.x0) * (r.y1 - r.y0), hitA = new Map(), hitB = new Map();
  for (let f = l.at + 4; f <= l.until - 2; f += STEP) {
    const os = objs(f), an = P.anchor(f, PART[l.text] ?? "");
    for (const o of os) { const ov = Math.max(0, Math.min(r.x1, o.x1) - Math.max(r.x0, o.x0)) * Math.max(0, Math.min(r.y1, o.y1) - Math.max(r.y0, o.y0)); if (ov / A > MAX) note(hitA, o.id, f, Math.round((ov / A) * 100)); }
    if (an) {
      // D r1 校準（#153）：引線照 Hud.tsx HudLabels 實際畫法——錨點→拐點（標籤側邊外 30px、標籤中心高度）→標籤側邊；左右照 hudLayout（標籤中心 < 錨點 x＝標籤在左）。
      //   舊版用「標籤框最近點→錨點」的直線，實際引線從側邊斜拉下來穿過冷板時判不到（c06f2fe f1024–f1075）。
      const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2, left = cx < an.x, ex = left ? r.x1 : r.x0, kx = ex + (left ? 30 : -30);
      const segs = [[an.x, an.y, kx, cy], [kx, cy, ex, cy]];
      for (const o of os) { if (o.id === an.layer) continue; const q = { x0: o.x0 + LS, x1: o.x1 - LS, y0: o.y0 + LS, y1: o.y1 - LS }; if (q.x0 >= q.x1 || q.y0 >= q.y1) continue;
        const inside = an.x > q.x0 && an.x < q.x1 && an.y > q.y0 && an.y < q.y1; if (!inside && segs.some(([a, b, c, d]) => segHit(a, b, c, d, q))) note(hitB, o.id, f, "穿過"); }
      const tg = os.find((o) => o.id === an.layer);   // 端點要落在目標物件框內才算指到
      if (tg && !(an.x >= tg.x0 - 20 && an.x <= tg.x1 + 20 && an.y >= tg.y0 - 20 && an.y <= tg.y1 + 20)) note(hitB, `${an.layer}（端點不在目標框內）`, f, "沒指到");
      if (args.includes("--leader") && f === l.at + 4) console.log(`  引線 ${l.text}：錨點 (${Math.round(an.x)}, ${Math.round(an.y)}) 拐點 (${Math.round(kx)}, ${Math.round(cy)}) ${left ? "標籤在左" : "標籤在右"}`);
    }
  }
  if (hitA.size) { nA++; console.log(`✖ [標籤壓件] 「${l.text}」（${l.at}–${l.until} 幀，框 y${Math.round(r.y0)}–${Math.round(r.y1)}）壓到：${fmt(hitA)}（交疊佔標籤 %）`); }
  if (hitB.size) { nB++; console.log(`✖ [引線穿件] 「${l.text}」的引線穿過：${fmt(hitB)}`); }
  if (!hitA.size && !hitB.size) console.log(`✔ 「${l.text}」沒壓件、引線沒穿件`);
}
const hitC = new Map();
for (let f = 0; f < UNTIL; f += STEP * 2) for (const o of objs(f)) {
  const cuts = [["字幕卡", CAP], ...OV.filter((v) => v.at <= f && f < v.until).map((v) => [`2D 卡「${v.text}」`, v.rect.y0])];
  for (const [nm, y] of cuts) if (o.y1 - y > 8 && o.y0 < y) note(hitC, `${o.id}→${nm}`, f, Math.round(o.y1 - y));
}
if (hitC.size) { nC = hitC.size; console.log(`✖ [物件被遮] 物件下緣伸進字幕卡／2D 卡（最多 px）：${fmt(hitC)}`); }
console.log(`${nA + nB + nC ? "✖" : "✔"} 標籤壓件 ${nA} 張、引線穿件 ${nB} 張、物件被遮 ${nC} 處（標籤 ${L.length} 張，第 0–${UNTIL} 幀）`);
process.exitCode = nA + nB + nC ? 1 : 0;
