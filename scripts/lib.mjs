import fs from "node:fs";
import { expandModel, expandScript } from "./three/parts/index.mjs";
import path from "node:path";
import { bundle } from "@remotion/bundler";

// 2026-11-29 撕裂幀根治（M6 tech-fa v1 第 1024/1028/1050/1057 幀，雲端分段渲染）：Remotion 預設用 Page.captureScreenshot 的
// fromSurface:true（從合成器的 surface 讀回整張圖），在記憶體／CPU 吃緊時合成器偶爾把透明 HUD 疊層第 1 列 512px tile（y512–1024）
// 讀成第 0 列 tile 的內容 → 頁首、LOGO、查證截至在 y≈512 再出現一次（Remotion 原始碼 screenshot-task.js 也註明 fromSurface 在記憶體壓力下約 0.1% 出錯）。
// 改成 fromSurface:false（渲染程序直接把整頁畫成一張圖，不經合成器 tile），本機實測畫面與原本一致（PSNR 52–58 dB）、不變慢。
// 檢查：scripts/three/torn-check.py（render-chunks.yml、make-tech.sh、selfcheck 逐幀跑，>0 幀判失敗）。要回到舊行為設 DISABLE_FROM_SURFACE=""（不建議）。
process.env.DISABLE_FROM_SURFACE ??= "1";
export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
export const BROWSER = process.env.REMOTION_BROWSER ||
  ["/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"].find((p) => fs.existsSync(p));

/** 讀 script.json；若有 timeline.json（配音時間軸）一併掛上，並確認音檔都在 */
export const loadScript = (slug) => {
  if (!slug) throw new Error("用法：npm run still|render <slug>");
  const p = path.join(ROOT, "videos", slug, "script.json");
  if (!fs.existsSync(p)) throw new Error(`找不到 ${p}`);
  const s = JSON.parse(fs.readFileSync(p, "utf8"));
  const tp = path.join(ROOT, "videos", slug, "timeline.json");
  s.timeline = fs.existsSync(tp) ? JSON.parse(fs.readFileSync(tp, "utf8")) : null;
  if (s.styleVersion === 3 && !s.stage) { // stage（例如 "ui" 仿介面動畫）＝沿用 v3 時間軸但不用紙材
    // v3（桌面紙拼貼）：沿用時間軸 v2；紙材 meta 一併掛上（public/v3/<slug>/meta.json，scripts/make-paper.py 產生）
    const mp = path.join(ROOT, "public", "v3", slug, "meta.json");
    if (!fs.existsSync(mp)) throw new Error(`找不到 ${path.relative(ROOT, mp)}：先 python3 scripts/make-paper.py ${slug}`);
    s.v3 = { assets: JSON.parse(fs.readFileSync(mp, "utf8")) };
    // skin（頂層，可省略＝desk）：紙材要用同一套 skin 產生，否則顏色對不上
    const made = s.v3.assets._info?.skin ?? "desk";
    if (made !== (s.skin ?? "desk")) throw new Error(`${slug} 的 skin 是「${s.skin ?? "desk"}」，但 public/v3/${slug}/ 的紙材是用「${made}」產生的：重跑 python3 scripts/make-paper.py ${slug}`);
  }
  // stage: "three"（3D 產品台）：swiftshader 開不出 WebGL，改用 swangle；一次只渲一幀（軟體算 3D 很吃 CPU 與記憶體）
  if (s.stage === "three") {
    chromiumOptions.gl = "swangle"; renderTuning.concurrency = Number(process.env.THREE_CONCURRENCY ?? 1);
    // 產品模型資料：script.json 的 model，或 videos/<slug>/model.json（零件清單、材質、層、標註點；格式見 docs/three-stage.md）
    const mp = path.join(ROOT, "videos", slug, "model.json");
    if (!s.model && fs.existsSync(mp)) s.model = JSON.parse(fs.readFileSync(mp, "utf8"));
    if (s.model) { s.model = expandModel(s.model); s.scenes = expandScript(s, s.model).scenes; } // 零件與動作庫（scripts/three/parts/，沒用到就原樣）
    if (!s.model) throw new Error(`${slug} 是 stage "three"，需要產品模型資料：videos/${slug}/model.json（或 script.json 的 model）`);
    // 量測用：THREE_FX="shadows=0,env=0" 暫時關掉幾種特效（scripts/three/bench-fx.mjs）
    if (process.env.THREE_FX) s.model = { ...s.model, fx: { ...(s.model.fx ?? {}), ...Object.fromEntries(process.env.THREE_FX.split(",").map((kv) => { const [k, v] = kv.split("="); return [k, v === "true" ? true : v === "false" ? false : Number(v)]; })) } };
  }
  if ([2, 3].includes(s.styleVersion) && s.timeline?.version !== 2)
    throw new Error(`${slug} 是 styleVersion ${s.styleVersion}，需要時間軸 v2：先 npm run align ${slug}（timeline.json 要有 version: 2）`);
  if (s.timeline) {
    for (const sc of s.timeline.scenes) {
      if (sc.audio && !fs.existsSync(path.join(ROOT, "public", sc.audio))) throw new Error(`timeline 指到的音檔不存在：public/${sc.audio}（請先 npm run tts ${slug}）`);
    }
    if ([2, 3].includes(s.styleVersion) && s.timeline.scenes.map((x) => x.id).join() !== s.scenes.map((x) => x.id).join())
      throw new Error(`${slug} 的 timeline.json 已過期（幕序與 script.json 不同）：先 npm run tts ${slug} && npm run align ${slug}`);
    const ids = new Set(s.timeline.scenes.map((x) => x.id));
    const missing = s.scenes.filter((x) => !ids.has(x.id)).map((x) => x.id);
    if (missing.length) console.warn(`⚠ timeline 缺少幕：${missing.join(", ")}（這些幕會用字數估算長度、無聲）`);
  }
  return s;
};

// bundle 寫到 out/.bundle/<pid>，結束時刪掉；以前寫在 /tmp 不清，會把磁碟塞滿
export const makeBundle = () => {
  const outDir = path.join(ROOT, "out/.bundle", String(process.pid));
  process.on("exit", () => { try { fs.rmSync(outDir, { recursive: true, force: true }); } catch {} });
  return bundle({ entryPoint: path.join(ROOT, "src/index.ts"), publicDir: path.join(ROOT, "public"), outDir });
};

// swiftshader 比預設的 swangle 快 2.5 倍（軟體渲染環境實測 194 vs 479 ms/frame）
export const chromiumOptions = { gl: "swiftshader" };
/** render 的平行數（預設 4）；loadScript 依 stage 調整（3D 產品台＝1） */
export const renderTuning = { concurrency: 4 };
export const fps = 30;
/**
 * 每幕截圖用的絕對幀。v2：timeline.json 的 stillFrame（單一時間來源）；v1：各幕結束前 12 幀（舊算法）
 */
export const stillFrames = (script) => {
  if (script.timeline?.version === 2) {
    const by = Object.fromEntries(script.timeline.scenes.map((x) => [x.id, x]));
    // v3：一鏡到底，下一幕一開始紙片就動，所以截圖不晚於下一幕開始前 1 幀；幕可用 still: "cue+N"（或 start／end ±N）指定代表畫面（v2 不變）
    if (script.styleVersion === 3) return script.scenes.map((s, i) => {
      const t = by[s.id], n = script.scenes[i + 1] && by[script.scenes[i + 1].id], cap = n ? n.startFrame - 1 : Infinity;
      if (!t) return 0;
      const m = /^([^\s+-]+)([+-]\d+)?$/.exec(String(s.still ?? ""));
      if (m) {
        const base = m[1] === "start" ? t.startFrame : m[1] === "end" ? t.voiceEndFrame : (t.cues ?? []).find((q) => q.id === m[1])?.frame;
        if (base === undefined || base === null) throw new Error(`${s.id}: still「${s.still}」找不到 cue「${m[1]}」`);
        return Math.max(t.startFrame, Math.min(base + Number(m[2] ?? 0), cap));
      }
      return Math.min(t.stillFrame ?? 0, cap);
    });
    return script.scenes.map((s) => by[s.id]?.stillFrame ?? 0);
  }
  let t = 0;
  return script.scenes.map((s) => { const n = sceneFrames(s, script.timeline); const fr = t + n - 12; t += n; return fr; });
};
/** v2：Composition 幀數必須 ＝ timeline 最後一幕的結束幀 */
export const assertFrames = (script, comp) => {
  if (script.timeline?.version !== 2) return;
  const tl = script.timeline;
  const last = tl.scenes[tl.scenes.length - 1];
  const end = last.startFrame + last.durationFrames;
  if (comp.durationInFrames !== tl.totalFrames || end !== tl.totalFrames)
    throw new Error(`幀數不一致：composition ${comp.durationInFrames}、timeline.totalFrames ${tl.totalFrames}、最後一幕結束 ${end}`);
  console.log(`✔ 幀數一致：${comp.durationInFrames}（timeline v2）`);
};
export const sceneFrames = (s, timeline) => {
  const tl = timeline?.scenes?.find((x) => x.id === s.id);
  if (tl) return Math.round(tl.durationSec * fps);
  if (s.durationSec) return Math.round(s.durationSec * fps);
  const chars = s.narration.replace(/[\s，。、！？：；「」（）,.!?]/g, "").length;
  return Math.min(10, Math.max(5, Math.ceil(chars / 5) + 1)) * fps;
};
