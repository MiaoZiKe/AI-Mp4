# tech-ccl：銅箔基板 CCL（科技透明圈 系列 3 第 11 集）
- 前一集 IC 通路（11-29 v2 改片頭；v1 接玻璃基板）；下一集 3-12 銅箔與玻纖布。留言關鍵字「銅箔基板」。
- 念稿 `script.md`（256 字，10 幕＋片尾卡）；查證 `research.md`（含第七節三家公司出處）；物理 `physics-spec.md`；畫面 `visual-spec.md`；素材 `assets.md`。
- 產生：`python3 videos/tech-ccl/genscript.py` → `node scripts/three/silent-timeline.mjs tech-ccl` → 再跑一次 genscript。
- 2D 卡：`src/components/three/HudCcl.tsx`（ccl-*）。
- 檢查：precheck、validate、layout-check、card-overlap、kinematics-check、flow-check 0 error（2026/11/28）。

## v2（11-29，片頭改接 IC 通路）
- 成片：素材分支 renders/series2 的 `renders/tech-ccl.v2.mp4`（render-chunks run 46261224234，程式碼 785a2dc；v1 保留）。1984 幀、66.13 秒。
- 改動只在片頭：s1 念稿「主機板是什麼做的？前一集通路把晶片送進工廠，接著就要焊到主機板。這集看銅箔基板。」（念稿不放「上」→「焊到」）；kicker「接上集：IC 通路」；ccl-hook 卡左邊改成通路紙箱→主機板。其他幕內容不動；s3 鏡頭 y −1.2→−1.15（layout-check 主素材遮擋 0.0100 擦邊）。
- 順序依據：tw-rotation industry_map_order.md（3-10 → 3-14 → 3-15 → IC 通路 → 3-11）。IC 通路這集尚未製作（handoff_20261129：先不做）。
- 配音：API 1 次（Iapetus＋tech-b），原始 65.33 秒、f0 中位 122.4 Hz、起伏 49.8；atempo 1.06 後 voice.wav 123.1 Hz／49.8；念稿 259 字、人聲跨度 62.23 秒＝含停頓 4.16 字／秒；換幕無聲 0.67～0.71 秒（holdSec 0.6→0.4）。
- 檢查：precheck／validate／layout-check／card-overlap／kinematics／flow 0 error；torn-check 撕裂 0 幀；silencedetect（−40dB、1.0 秒）0 段。
