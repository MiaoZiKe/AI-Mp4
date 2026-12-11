// node scripts/three/overlap-report.mjs <slug>：逐幀重疊像素報表 → videos/<slug>/chk/overlap-report.md
// 2026/12/11 IC-9 段落 6 審片人連續多輪要求「程式逐幀重疊報表」（CLAUDE.md 10-11「元素不可重疊，程式逐幀＋人工抽格」；lessons #153 重複退件寫成自動）。
// 用和 layout-check／motion-check 同一份算法（engine.ts／hudLayout.ts 投影），每一幀都量：
//   標籤×零件（3D 零件投影外框外擴 4px；超過 1.5% 標籤面積＝motion-check 判壓件）、標籤×標籤、標籤×頁首段名、標籤×2D 卡、2D 卡×2D 卡、字幕×卡片、標籤×字幕。
// 輸出：類別總表（有重疊的幀數、最大重疊像素、判定）＋每秒摘要（全片每幀分組）＋有重疊的幀清單（依配對合併成區間）。有「判定重疊」時結束碼 1。
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const slug = process.argv[2];
if (!slug) { console.error("用法：node scripts/three/overlap-report.mjs <slug>"); process.exit(2); }
const tmp = path.join(ROOT, "out", `ovr-${process.pid}`); fs.mkdirSync(tmp, { recursive: true });
const run = (js, out) => { try { execFileSync("node", [path.join(ROOT, "scripts/three", js), slug, "--json"], { env: { ...process.env, OVR_OUT: out, MC_SCENES: "" }, stdio: ["ignore", "ignore", "inherit"] }); } catch { /* 有 error 時結束碼非 0，照樣讀收集結果 */ } return fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : []; };
const rec = [...run("motion-check.mjs", path.join(tmp, "m.json")), ...run("layout-check.mjs", path.join(tmp, "l.json"))];
fs.rmSync(tmp, { recursive: true, force: true });
const tl = JSON.parse(fs.readFileSync(path.join(ROOT, "videos", slug, "timeline.json"), "utf8"));
const total = Math.max(...tl.scenes.map((s) => s.startFrame + s.durationFrames)), fps = 30;
const sceneOf = (f) => [...tl.scenes].reverse().find((s) => f >= s.startFrame)?.id ?? "";
// 判定：標籤×零件只有超過門檻（第 6 欄＝1）才算壓件；小於門檻是外框外擴碰邊（列在報表、不算）
const cats = ["標籤×零件", "標籤×標籤", "標籤×頁首段名", "標籤×2D 卡", "2D 卡×2D 卡", "字幕×卡片", "標籤×字幕"];
const S = Object.fromEntries(cats.map((c) => [c, { frames: new Set(), hard: new Set(), max: 0 }]));
const pairs = {};
for (const [f, c, a, b, px, hard] of rec) {
  const s = (S[c] ??= { frames: new Set(), hard: new Set(), max: 0 }); s.frames.add(f); if (hard) s.hard.add(f); s.max = Math.max(s.max, px);
  const k = `${c}｜${a}｜${b}｜${hard ? "判定重疊" : "碰邊（未達門檻）"}`; (pairs[k] ??= []).push([f, px]);
}
const ranges = (arr) => { const fs_ = [...new Set(arr.map((x) => x[0]))].sort((x, y) => x - y), out = []; for (const f of fs_) { const r = out[out.length - 1]; if (r && f - r[1] <= 2) r[1] = f; else out.push([f, f]); } return out; };
const hardTotal = new Set(rec.filter((r) => r[5]).map((r) => r[0]));
const L = [];
L.push(`# ${slug} 逐幀重疊報表`, "", `產生：${new Date().toISOString()}｜scripts/three/overlap-report.mjs｜全片 ${total} 幀（${(total / fps).toFixed(2)} 秒），每一幀都量。`, "",
  `**結論：判定重疊 ${hardTotal.size} 幀**（標籤×零件超過 1.5% 標籤面積，或其他類別任何像素重疊）。`, "",
  "## 類別總表", "", "| 類別 | 有接觸的幀數 | 判定重疊幀數 | 最大重疊像素 |", "|---|---|---|---|");
for (const c of Object.keys(S)) L.push(`| ${c} | ${S[c].frames.size} | ${S[c].hard.size} | ${S[c].max} |`);
L.push("", "## 每秒摘要（全片；每列＝1 秒 30 幀）", "", "| 秒 | 幀 | 幕 | 判定重疊幀數 | 碰邊幀數（未達門檻） |", "|---|---|---|---|---|");
const soft = new Set(rec.filter((r) => !r[5]).map((r) => r[0]));
for (let t = 0; t * fps < total; t++) { const a = t * fps, b = Math.min(total, a + fps) - 1; let h = 0, so = 0; for (let f = a; f <= b; f++) { if (hardTotal.has(f)) h++; else if (soft.has(f)) so++; } L.push(`| ${t} | ${a}–${b} | ${sceneOf(a)} | ${h} | ${so} |`); }
L.push("", "## 有重疊的幀清單（依配對合併成區間）", "");
const ks = Object.keys(pairs).sort((x, y) => (x.includes("判定") === y.includes("判定") ? x.localeCompare(y) : x.includes("判定") ? -1 : 1));
if (!ks.length) L.push("（無）");
else { L.push("| 類別 | 元素 A | 元素 B | 判定 | 幀區間 | 最大像素 |", "|---|---|---|---|---|---|");
  for (const k of ks) { const [c, a, b, j] = k.split("｜"), v = pairs[k]; L.push(`| ${c} | ${a} | ${b} | ${j} | ${ranges(v).map(([x, y]) => (x === y ? `${x}` : `${x}–${y}`)).join("、")} | ${Math.max(...v.map((x) => x[1]))} |`); } }
const man = path.join(ROOT, "videos", slug, "chk", "overlap-manual.md");   // 人工抽格紀錄（CLAUDE.md 10-11：程式逐幀＋人工抽格）接在報表後面
if (fs.existsSync(man)) L.push("", fs.readFileSync(man, "utf8").trim());
const outp = path.join(ROOT, "videos", slug, "chk", "overlap-report.md"); fs.mkdirSync(path.dirname(outp), { recursive: true }); fs.writeFileSync(outp, L.join("\n") + "\n");
console.log(`${hardTotal.size ? "✖" : "✔"} 逐幀重疊報表 ${slug}：判定重疊 ${hardTotal.size} 幀；碰邊 ${soft.size} 幀；報表 ${path.relative(ROOT, outp)}`);
process.exit(hardTotal.size ? 1 : 0);
