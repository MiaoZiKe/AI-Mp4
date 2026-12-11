// node videos/tech-asm/gen-model.mjs → 寫 videos/tech-asm/model.json＋model-notes.md（科技透明圈 設備大廠-6「ASM 先藝科技：原子層沉積」，2026/12/11；框架照 tech-type-mcu）。
// 主檔只負責：匯入共用積木（lib/kit.mjs）→ 依序呼叫三段的 build()（seg/ab.mjs、cd.mjs、ef.mjs）→ 檢查各段沒越界 → 寫檔。
// ★ 三位製作不改本檔：站別、材質、動作、錨點都寫在自己的段檔。需要改本檔（例如加全片後處理）先跟主控講。
// 越界檢查（不過就停）：①每段新增的層／動作／錨點 id 必須以本段前綴開頭（seg/*.mjs 的 PREFIX）；②零件 id 不可重複；
//   ③不准覆蓋既有的材質或色票（新增可以，同名不同值＝撞名）。
import fs from "node:fs";
import path from "node:path";
import * as K from "./lib/kit.mjs";
import * as AB from "./seg/ab.mjs";
import * as CD from "./seg/cd.mjs";
import * as EF from "./seg/ef.mjs";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const { parts, layers, anchors, actions, info, palette, materials, R2 } = K;
const SEGS = [AB, CD, EF];

const own = new Map();   // 前綴 → 段
for (const S of SEGS) for (const p of S.PREFIX) { if (own.has(p)) throw new Error(`前綴 ${p} 同時被 ${own.get(p)} 和 ${S.SEG} 使用`); own.set(p, S.SEG); }
const errs = [];
for (const S of SEGS) {
  const L0 = layers.length, A0 = new Set(Object.keys(actions)), N0 = new Set(Object.keys(anchors));
  const mat0 = { ...materials }, palSnap = { ...palette };
  S.build();
  const okId = (id) => S.PREFIX.some((p) => new RegExp(`^${p}[A-Z0-9]`).test(id));
  for (const l of layers.slice(L0)) if (!okId(l.id)) errs.push(`[${S.SEG}] 層 ${l.id} 不是本段前綴（${S.PREFIX.join("／")}）`);
  for (const a of Object.keys(actions)) if (!A0.has(a) && !okId(a)) errs.push(`[${S.SEG}] 動作 ${a} 不是本段前綴`);
  for (const a of Object.keys(anchors)) if (!N0.has(a) && !okId(a)) errs.push(`[${S.SEG}] 錨點 ${a} 不是本段前綴`);
  for (const [k, v] of Object.entries(palSnap)) if (JSON.stringify(palette[k]) !== JSON.stringify(v)) errs.push(`[${S.SEG}] 覆蓋了色票 ${k}`);
  for (const [k, v] of Object.entries(mat0)) if (JSON.stringify(materials[k]) !== JSON.stringify(v)) errs.push(`[${S.SEG}] 覆蓋了材質 ${k}`);
}
const seen = new Set();
for (const q of parts) { if (seen.has(q.id)) errs.push(`零件 id 重複：${q.id}（層 ${q.layer}）`); seen.add(q.id); }
if (errs.length) { console.error("✖ gen-model 越界檢查不過：\n  " + errs.join("\n  ")); process.exit(1); }

const model = {
  name: "示意 科技透明圈 設備大廠-6 ASM：單片 ALD 反應腔（型式示意）、深溝剖面、脈衝循環（各段站別見 model-notes.md）",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 40, elev: 30, y: 3 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: JSON.parse(JSON.stringify(info), (k, v) => (typeof v === "number" ? R2(v) : v)),
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model) + "\n");
const byPre = (p) => layers.map((l) => l.id).filter((id) => new RegExp(`^${p}[A-Z0-9]`).test(id));
const notes = ["# tech-asm model 速查（gen-model.mjs 產生，勿手改）", "", `零件 ${parts.length}、層 ${layers.length}、動作 ${Object.keys(actions).length}、錨點 ${Object.keys(anchors).length}。`, ""];
for (const S of SEGS) for (const [p, name] of Object.entries(S.NAMES)) {
  const re = new RegExp(`^${p}[A-Z0-9]`);
  notes.push(`## ${p}｜${name}（段 ${S.SEG}）`, `- layers：${byPre(p).join("、")}`, `- actions：${Object.keys(actions).filter((a) => re.test(a)).join("、")}`,
    `- anchors：${Object.keys(anchors).filter((a) => re.test(a)).join("、")}`, `- info.${p.toUpperCase()}：${JSON.stringify(model.info[p.toUpperCase()] ?? null)}`, "");
}
fs.writeFileSync(path.join(HERE, "model-notes.md"), notes.join("\n") + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作、${Object.keys(anchors).length} 個錨點`);
