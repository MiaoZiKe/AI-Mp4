# tech-tester：測試的三種機器（科技透明圈 系列 3 第 14 集；前一集 3-10 玻璃基板；下一集 3-15 最終測試）
- 狀態（2026/11/29 台北）：成片 renders/series2 `renders/tech-tester.v1.mp4`（render-chunks run 46282451590，8 台；66.9 秒、2007 幀、1080×1920 H.264、−15.8 LUFS；torn-check 撕裂 0 幀；silencedetect −40dB／1.0 秒 0 段）。留言關鍵字「測試機」。第一次 run 46278587406 merge 被 audio-check 擋（s5 句尾 43.23 秒斷音）→ 各幕音檔尾端 80ms 淡出後重渲。Andy 11/29：右上「查證截至」框拿掉（levels note:""）。
- 念稿 `script.md`（260 字、無「上」字、比喻三個皆三段：驗血機／插座／郵局分信；數字 0 個）。頻道負責人 11/29：s6 不寫市占（只講角色）、s7 改角色描述；物理評審 r0：s2 比喻補②③、s8 改預告老化（「有些晶片出貨前，還要加熱跑很久，下一集看最終測試」）。
- 產生：`python3 videos/tech-tester/genscript.py`（自動先跑 gen-model.mjs）→ 配音後 align → 再跑一次 genscript。2D 卡 `src/components/three/HudTester.tsx`（tester-*）；Brand.tsx 新增 advantest、teradyne LOGO（Commons 原檔 PNG）。
- 配音：`NODE_USE_ENV_PROXY=1 bash scripts/three/tts-pitch-take.sh tech-tester` → API 1 次，原始錄音 f0 中位 124.4 Hz、起伏（IQR）76.3、69.85 秒；`bash scripts/three/make-tech.sh tech-tester --take=out/tech-tester-take.orig.wav --atempo=1.12 --dry`；HOLD 0.47 → 換幕停 0.60–0.80 秒；人聲段 63.73 秒，含停頓 4.08 字／秒（atempo 已到上限 1.12，換幕停已到下限 0.6，差 0.02 未達 4.1）。
- 雙審：物理 r1 8.5（docs/reviews/2026-11-29-tester-physics.md）、機構 r2 8.0／元件細節 8.1（-mech.md）。六項檢查 0 error。

## v2（2026/11/29，頻道負責人轉達 Andy：查證日期全部拿掉）
- 2D 卡右上與出處列的「截至 2026/11/29」拿掉（出處名稱保留）；renders/series2 `renders/tech-tester.v2.mp4`（66.9 秒、2007 幀；撕裂 0；>1 秒無聲 0）。v1 保留。字／秒 4.08 頻道負責人接受，不重配。

## 已知問題
- 含停頓 4.08 字／秒，略低於 4.1–4.2（見上）。
- 穎崴、鴻勁官網在本環境連不上、Commons 無原檔 → 文字名牌（assets.md）。
- 機構評審不擋交件的建議：3D 窗上方仍有空牆（s8）、s3「負載板」引線偏右。
