# tech-upstream：上游總覽——晶片設計公司有哪幾類，台灣各家做什麼（科技透明圈 系列 4 開頭總覽；前一集 3-13 伺服器主機板；下一集 4-01 從規格到投片）

- 念稿 `script.md`（260 字、8 幕、比喻三個皆三段：繪圖軟體／樂高／裝潢統包；數字 0；念稿無「上」字）。留言關鍵字「設計公司」（新② 11/30 同意；「上游」含「上」字避開）。
- 研究 `research.md`（每家「做什麼」兩來源；不寫市占、排名、股票代號）。素材 `assets.md`（聯發科、瑞昱、聯詠、新思、益華、西門子 Commons 原檔；創意電子、世芯、力旺文字名牌）。
- 產生：`python3 videos/tech-upstream/genscript.py`（自動先跑 gen-model.mjs）→ 配音後 align → 再跑一次 genscript。2D 卡 `src/components/three/HudUpstream.tsx`（up-*）。
- 站別：B 伺服器主機板＋浮出設計圖｜S 兩類（賣工具和服務／賣晶片）｜E 設計軟體工作站（房子線框→晶片版圖→掃描驗證；牆面三家外商 LOGO）｜I 矽智財積木拼入晶片底板（力旺）｜D 設計服務輸送線（規格→設計→晶圓廠代工→封測→量產；創意電子、世芯）｜P 六座產品展示台（3×2；聯發科、瑞昱、聯詠）｜N 規格→版圖→光罩→工廠。
- 鏡頭高度與距離由 rect-probe 調校，寫在 genscript.py 的 SHOT_TUNE（主素材框 y≈380–1060）。
- 雙審：機構 r1 元件擬真度 8／元件細節 8（docs/reviews/2026-11-30-upstream-mech.md）；物理 r2 8.3（-physics.md）。六項檢查 0 error（validate、layout-check、card-overlap、kinematics、flow、precheck）。
- 成片 v1（2026/11/30）：renders/series2 `renders/tech-upstream.v1.mp4`（render-chunks run 46345301676；66.07 秒、1982 幀、1080×1920 H.264、−15.6 LUFS；torn-check 撕裂 0 幀；silencedetect −40dB／1.0 秒 0 段）；原始配音 `renders/tech-upstream-take.orig.wav`。
- 配音：`NODE_USE_ENV_PROXY=1 bash scripts/three/tts-pitch-take.sh tech-upstream` → 第 1 版收下（f0 中位 126.3 Hz、起伏 IQR 61.2；規格 andy-fixes 第 41 條 115–135／≥38），原始 62.25 秒；tts-requests.json 記 3 筆（前 2 筆失敗重送）。`make-tech.sh --atempo=1.0`；人聲段 62.1 秒、260 字 → 含停頓 4.19 字／秒；換幕停 0.60–0.63 秒。

## v5（2026/11/30，交件版）：renders/series2 `renders/tech-upstream.v5.mp4`
- Andy 11/30 改版：開場獨立（不接前一集）、IC 設計產品地圖 12 格＋2D 地圖卡 15 格、片尾銜接晶圓代工流程、力旺法遵用語、聯詠念稿寫聯永、量產改說法。念稿 435 字、13 幕＋片尾卡。
- 配音：新關卡（audio_diag_20261130 第六節）`bash scripts/three/tts-gate-take.sh tech-upstream` 第 1 抽全過：f0 117.6 Hz、IQR 51.5；95% 截止 5062 Hz、重心 823 Hz、4–8 kHz 5.03%；對齊後捲舌念偏 1/52（1.9%）、風險詞 0、ㄔ 中位數 4099 Hz。原始配音 `renders/tech-upstream-v5-take.orig.wav`；風險詞人耳複聽 `renders/tech-upstream-v5-riskwords.wav`（14 處、每處前後 1 秒）。
- 語速（tech-andy-fixes 第 47 條）：atempo 1.08、含停頓 4.32 字／秒、念完到換幕 0.47–0.50 秒（HOLD 0.35、ALIGN_GAP_MAX=0.5）。
- 成片：104.47 秒、3134 幀、1080×1920 H.264、−15.7 LUFS（render-chunks run 46393392806）；torn-check 撕裂 0；silencedetect −40dB／>1 秒 0 段。不加背景音樂。
- 雙審 v2：機構 元件擬真 8／細節 8；物理 8.2。六項檢查 0 error。
- 不交：v2（atempo 1.113 舊規則）、v3（s2→s3 無聲 1.04 秒）、v4（幕間 0.8–0.9 秒，Andy 嫌慢的步調）。

## 已知問題
- 文字名牌（Commons 查無原檔或搜尋被限流）：創意電子、世芯、力旺、奇景、義隆、信驊、祥碩、立錡、原相、南亞科。
- 「世芯」快念可能被聽成「時薪」，需人耳確認。
- 評審不擋通過的建議：光罩模型仍偏像小樓、掃描條偏淡、s5 AI 晶片懸空展示、瑞昱國旗右緣略切。
