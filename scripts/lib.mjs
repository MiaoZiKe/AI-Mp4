import fs from "node:fs";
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

export const loadScript = (slug) => {
  if (!slug) throw new Error("用法：npm run still|render <slug>");
  const p = path.join(ROOT, "videos", slug, "script.json");
  if (!fs.existsSync(p)) throw new Error(`找不到 ${p}`);
  return JSON.parse(fs.readFileSync(p, "utf8"));
};

export const makeBundle = () => bundle({ entryPoint: path.join(ROOT, "src/index.ts"), publicDir: path.join(ROOT, "public") });

export const chromiumOptions = { gl: "swangle" };
export const fps = 30;
export const sceneFrames = (s) => {
  if (s.durationSec) return Math.round(s.durationSec * fps);
  const chars = s.narration.replace(/[\s，。、！？：；「」（）,.!?]/g, "").length;
  return Math.min(10, Math.max(5, Math.ceil(chars / 5) + 1)) * fps;
};
