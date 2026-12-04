# tech-icdist：IC 通路（科技透明圈 系列 3）
- 前一集 3-15 最終測試（片頭接「過了最後一關」）；下一集 3-11 銅箔基板（片尾「晶片送進工廠，接著就要焊到主機板。主機板是什麼做的？」對 3-11 v2 片頭）。留言關鍵字「通路」。
- 念稿 `script.md`（260 字，9 幕＋片尾卡；念稿「文葉」＝字幕「文曄」）；查證 `research.md`；畫面 `visual-spec.md`；物理 `physics-spec.md`；素材 `assets.md`（LOGO 待補原檔）。
- 產生：`python3 videos/tech-icdist/genscript.py`（自動跑 gen-model.mjs）→ align 後再跑一次 genscript（公司卡 CO_N 依 timeline 算）。
- 2D 卡：`src/components/three/HudIcd.tsx`（icd-*）。
- 配音：API 1 次（Iapetus＋tech-b），原始 64.69 秒、f0 中位 124.4 Hz；atempo 1.05 後 voice.wav 124.7 Hz／起伏 47.0；人聲跨度 62.3 秒＝含停頓 4.17 字／秒；換幕無聲 0.67～0.77 秒。
- 檢查：precheck／validate／layout-check／card-overlap／kinematics／flow 0 error。雙審：機構 8.0、元件細節 8.0（第三輪）、物理與事實 8.3（第二輪）。
- 成片 v1：素材分支 renders/series2 的 `renders/tech-icdist.v1.mp4`（render-chunks run 46276530530，程式碼 68ff533）；1964 幀、65.47 秒；torn-check 撕裂 0 幀；silencedetect（−40dB、1.0 秒）0 段；抽格自查 OK。
