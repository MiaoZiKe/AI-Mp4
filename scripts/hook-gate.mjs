#!/usr/bin/env node
// hook-gate：鉤子試問法自動關卡（tw-rotation lessons #63、#117、#119、#145；2026-12-06 Andy 退件 IC-5）
// 用法：node scripts/hook-gate.mjs <slug> [--dir <資料夾>]   （預設讀 videos/<slug>/）
// 讀 script.md 第 1 幕（念稿、畫面標籤）與封面字（script.json 的 cover；沒有 script.json 時只能擋、不能放行）。
// 不過 → 結束碼 1 並印原因；讀不到檔案或找不到封面字 → 結束碼 2（寧可擋也不放行）。
// 規則（任一條不符就擋）：
//   A. s1 第一句必須是提問（以「？」結尾）。
//   B. 封面主句必須是提問（以「？」結尾），全部字（不含標點、空白）≤ 16 字（規範約 15 字）。
//   C. 封面不得有小字：cover.sub 必須為空，script.md 第 1 幕不得標「小字」。
// 警告（不擋）：s1 第一句超過 16 字，3 秒可能讀不完。
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith("--"));
const di = args.indexOf("--dir");
const dir = di >= 0 ? args[di + 1] : slug ? path.join("videos", slug) : null;
if (!dir) { console.error("用法：node scripts/hook-gate.mjs <slug> [--dir <資料夾>]"); process.exit(2); }

const MAX_COVER = 16, MAX_FIRST = 16;
const cnt = (s) => [...s.replace(/[\s，。、？?！!：:；;「」『』（）()…·\-—～~]/g, "")].length;
const fail = [], warn = [];

const mdPath = path.join(dir, "script.md");
if (!fs.existsSync(mdPath)) { console.error(`hook-gate：找不到 ${mdPath}`); process.exit(2); }
const rows = fs.readFileSync(mdPath, "utf8").split("\n").filter((l) => /^\|\s*1[\s　]/.test(l));
if (!rows.length) { console.error(`hook-gate：${mdPath} 找不到第 1 幕（| 1 ...）列`); process.exit(2); }
const cells = rows[0].split("|").map((c) => c.trim());
const narration = cells[2] || "", label = cells[3] || "";
const first = (narration.match(/^[^。？?！!]*[。？?！!]?/) || [""])[0].trim();

// 封面字
let coverTitle = "", coverSub = "";
const jsPath = path.join(dir, "script.json");
if (fs.existsSync(jsPath)) {
  const c = JSON.parse(fs.readFileSync(jsPath, "utf8")).cover || {};
  coverTitle = Array.isArray(c.title) ? c.title.join("") : String(c.title || "");
  coverSub = String(c.sub || "").trim();
}
if (!coverTitle) { console.error(`hook-gate：${jsPath} 沒有 cover.title，無法檢查封面字`); process.exit(2); }

console.log(`hook-gate ${slug || dir}`);
console.log(`  s1 念稿：${narration}`);
console.log(`  s1 第一句：${first}`);
console.log(`  封面主句：${coverTitle}（${cnt(coverTitle)} 字）`);
console.log(`  封面小字：${coverSub || "（無）"}`);

if (!/[？?]$/.test(first)) fail.push(`s1 第一句不是提問（要以「？」結尾）：「${first}」`);
else if (cnt(first) > MAX_FIRST) warn.push(`s1 第一句 ${cnt(first)} 字，3 秒可能讀不完（建議 ≤ ${MAX_FIRST}）`);
if (!/[？?]$/.test(coverTitle)) fail.push(`封面主句不是提問（要以「？」結尾）：「${coverTitle}」`);
if (cnt(coverTitle) > MAX_COVER) fail.push(`封面主句 ${cnt(coverTitle)} 字，超過約 15 字（上限 ${MAX_COVER}）：「${coverTitle}」`);
if (coverSub) fail.push(`封面有小字「${coverSub}」（#119：封面不放小字，cover.sub 要清空）`);
if (/小字/.test(label)) fail.push(`script.md 第 1 幕標了小字：「${label}」（#119：封面不放小字）`);

warn.forEach((w) => console.log(`  ⚠ ${w}`));
if (fail.length) { fail.forEach((f) => console.log(`  ✗ ${f}`)); console.log("hook-gate：不通過（結束碼 1），不准渲染。"); process.exit(1); }
console.log("hook-gate：通過 ✓");
