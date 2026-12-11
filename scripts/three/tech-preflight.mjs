#!/usr/bin/env node
// 科技片門檻 preflight（Andy 2026/12/07：規範一再漏做→用程式擋）。對照 docs/channels/tech-gate-card.md。
// 用法：node scripts/three/tech-preflight.mjs <slug> --stage=tts|render   （缺項→結束碼 1；--warn-only 只列不擋）
import fs from "node:fs"; import path from "node:path";
const slug = process.argv[2], stage = (process.argv.find((a) => a.startsWith("--stage=")) || "--stage=tts").slice(8), warnOnly = process.argv.includes("--warn-only");
if (!slug) { console.error("用法：node scripts/three/tech-preflight.mjs <slug> --stage=tts|render"); process.exit(2); }
const dir = path.join("videos", slug), bad = [], ok = [];
const need = (cond, okMsg, badMsg) => (cond ? ok.push(okMsg) : bad.push(badMsg));
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null);
const sj = read(path.join(dir, "script.json"));
if (!sj) { console.error(`✖ 找不到 ${dir}/script.json`); process.exit(2); }
const js = JSON.parse(sj), sc = js.scenes || [], spoken = sc.filter((s) => s.narration);
const first = spoken[0]?.narration || "", last = spoken.at(-1)?.narration || "";
const ec = sc.find((s) => s.props?.endCard)?.props?.endCard || {};
// 1 系列銜接
need("series" in js, "series 欄位已填", "script.json 缺 `series`（系列片寫 {episode,prev:{title,mention},next:{title}}；單集寫 null）→ 問上級上一集／下一集");
const series = js.series;
if (series && series.prev) need(first.includes(series.prev.mention || "上一集"), `s1 銜接上一集（念出「${series.prev.mention || "上一集"}」）`, `s1 沒有銜接上一集：系列片 s1 旁白要念出「${series.prev.mention || "上一集"}」（Andy 12-07）`);
// 2 片尾互動＋下一集
need(!!ec.comment, `片尾留言關鍵字＝${ec.comment}`, "endCard.comment 沒填");
need(ec.comment && /留言/.test(last) && last.replace(/\s/g, "").includes(String(ec.comment).replace(/\s/g, "")), "最後一段旁白講出「留言＋關鍵字」", "最後一段旁白要念「留言「關鍵字」…」（互動，Andy 12-07）");
if (series) need(/下一集/.test(last) && !!(series.next && series.next.title), "片尾講到下一集且 series.next 已填", "片尾旁白要讓人想看下一集（念出「下一集…」）且 series.next.title 要填（向上級確認真實主題）");
// 3 物件細節查證表
const ob = read(path.join(dir, "objects.md")), rows = ob ? ob.split("\n").filter((l) => /^\|/.test(l) && !/^\|[\s:-|]+$/.test(l)).slice(1) : [];
need(rows.length >= 6 && rows.every((r) => r.split("|").filter((c) => c.trim()).length >= 3), `objects.md ${rows.length} 列`, `缺 ${dir}/objects.md 或不足 6 列（物件｜必畫細節｜出處）：內容定案後先請人查證每個物件要畫的細節`);
if (stage === "render") {
  const rv = fs.existsSync("docs/reviews") ? fs.readdirSync("docs/reviews").filter((f) => f.includes(slug)) : [];
  need(rv.length > 0, `獨立審片報告 ${rv.join("、")}`, `docs/reviews/ 沒有含「${slug}」的獨立審片報告（渲染前要先審，≥8 分）`);
  let f0 = null; try { const d = JSON.parse(read(path.join(dir, "tts-pitch.json"))); const r = d.runs.at(-1); f0 = r.chosenF0 ?? r.attempts.at(-1)?.f0Median; } catch {}
  const PLO = Number(process.env.PITCH_LO ?? 120), PHI = Number(process.env.PITCH_HI ?? 155);   // 12-11 主控：與 make-tech／tts-pitch-take 同一組參數，預設 120–155（IC-8 核准片 147.7 Hz）
  need(f0 != null && f0 >= PLO && f0 <= PHI, `音高 ${f0} Hz（${PLO}–${PHI}）`, `tts-pitch.json 沒有 ${PLO}–${PHI} Hz 的音高紀錄（${f0}）：配音要走 tts-pitch-take.sh`);
}
ok.forEach((m) => console.log("✔ " + m)); bad.forEach((m) => console.log("✖ " + m));
if (bad.length) { console.log(`tech-preflight(${stage})：${bad.length} 項缺，照 docs/channels/tech-gate-card.md 補`); process.exit(warnOnly ? 0 : 1); }
console.log(`tech-preflight(${stage})：通過`);
