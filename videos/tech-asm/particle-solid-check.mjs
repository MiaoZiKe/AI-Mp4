// node videos/tech-asm/particle-solid-check.mjs [slug=tech-asm]
// 段 C／D r3（review-r2-mech：噴淋頭中央那道粒子直直穿過晶圓、晶座、支撐軸到腔底）：氣體粒子不得穿過實體。
// 做法：讀 model.json，取站 d／e／f／p 的每個 flow 動作，沿路徑每段取 24 點（含 lanes 並排偏移），
//   不得落在「實體」零件的包圍盒內（內縮 0.01）：晶圓、晶座、支撐軸、腔底板、側壁、噴淋頭底板各段（孔在段與段之間）、
//   放大鏡的晶圓基板／氧化層、s6 新層、s7 放大空間的基板與膜層、噴淋頭段。上蓋不算（進氣管穿過上蓋）。
// 有違規就列出（動作 id、第幾段、穿過哪個零件、點座標）並以結束碼 1 結束；Actions tech-checks 會自動跑 videos/<slug>/*-check.*。
import fs from "node:fs"; import path from "node:path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const slug = process.argv[2] ?? "tech-asm";
const m = JSON.parse(fs.readFileSync(path.join(ROOT, "videos", slug, "model.json"), "utf8"));
const SOLID = /^[defp](Wf|Sus|Shaft|Bot\d|WallL|WallR|Sh\d+|MgSub|MgOx|NewL|Sub|L\dB)$/;
const EPS = 0.01, boxes = [];
for (const q of m.parts) {
  if (!q.id || !SOLID.test(q.id) || q.at) continue;
  const [x, y, z] = q.pos ?? [0, 0, 0]; let h;
  if (q.shape === "box") h = [q.size[0] / 2, q.size[1] / 2, q.size[2] / 2];
  else if (q.shape === "cyl") { const vert = q.rot && q.rot[0] === 90; h = vert ? [q.size[0], q.size[1] / 2, q.size[0]] : [q.size[0], q.size[0], q.size[1] / 2]; }
  else continue;
  boxes.push({ id: q.id, lo: [x - h[0] + EPS, y - h[1] + EPS, z - h[2] + EPS], hi: [x + h[0] - EPS, y + h[1] - EPS, z + h[2] - EPS] });
}
const inside = (p, b) => p.every((v, i) => v > b.lo[i] && v < b.hi[i]);
let bad = 0, nAct = 0;
for (const [id, a] of Object.entries(m.actions)) {
  if (a.type !== "flow" || !/^[defp][A-Z]/.test(id) || !Array.isArray(a.path)) continue;
  nAct++;
  const lanes = Math.max(1, a.lanes ?? 1), gap = a.laneGap ?? 1, ld = a.laneDir ?? [0, 1, 0], hit = new Map();
  for (let ln = 0; ln < lanes; ln++) {
    const off = ld.map((d) => d * (ln - (lanes - 1) / 2) * gap);
    for (let s = 0; s < a.path.length - 1; s++) for (let k = 0; k <= 24; k++) {
      const u = k / 24, p = a.path[s].map((v, i) => v + (a.path[s + 1][i] - v) * u + off[i]);
      for (const b of boxes) if (inside(p, b) && !hit.has(`${s}:${b.id}`)) hit.set(`${s}:${b.id}`, p.map((v) => Math.round(v * 100) / 100));
    }
  }
  if (hit.size) { bad++; console.log(`✖ [粒子穿實體] ${id}：` + [...hit].map(([k, p]) => `第 ${+k.split(":")[0] + 1} 段穿過 ${k.split(":")[1]}（${p.join(", ")}）`).join("、")); }
}
console.log(`${bad ? "✖" : "✔"} 粒子不穿實體：查 ${nAct} 個流動動作、${boxes.length} 個實體，${bad} 個不過`);
process.exit(bad ? 1 : 0);
