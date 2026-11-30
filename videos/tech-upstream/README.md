# tech-upstream：上游總覽——晶片設計公司有哪幾類，台灣各家做什麼（科技透明圈 系列 4 開頭總覽；前一集 3-13 伺服器主機板；下一集 4-01 從規格到投片）

- 念稿 `script.md`（260 字、8 幕、比喻三個皆三段：繪圖軟體／樂高／裝潢統包；數字 0；念稿無「上」字）。留言關鍵字「設計公司」（新② 11/30 同意；「上游」含「上」字避開）。
- 研究 `research.md`（每家「做什麼」兩來源；不寫市占、排名、股票代號）。素材 `assets.md`（聯發科、瑞昱、聯詠、新思、益華、西門子 Commons 原檔；創意電子、世芯、力旺文字名牌）。
- 產生：`python3 videos/tech-upstream/genscript.py`（自動先跑 gen-model.mjs）→ 配音後 align → 再跑一次 genscript。2D 卡 `src/components/three/HudUpstream.tsx`（up-*）。
- 站別：B 伺服器主機板＋浮出設計圖｜S 兩類（賣工具和服務／賣晶片）｜E 設計軟體工作站（房子線框→晶片版圖→掃描驗證；牆面三家外商 LOGO）｜I 矽智財積木拼入晶片底板（力旺）｜D 設計服務輸送線（規格→設計→晶圓廠代工→封測→量產；創意電子、世芯）｜P 六座產品展示台（3×2；聯發科、瑞昱、聯詠）｜N 規格→版圖→光罩→工廠。
- 鏡頭高度與距離由 rect-probe 調校，寫在 genscript.py 的 SHOT_TUNE（主素材框 y≈380–1060）。
- 雙審：機構 r1 元件擬真度 8／元件細節 8（docs/reviews/2026-11-30-upstream-mech.md）；物理 r2 8.3（-physics.md）。六項檢查 0 error（validate、layout-check、card-overlap、kinematics、flow、precheck）。

## 已知問題
- 創意電子、世芯、力旺沒有 Commons 原檔 LOGO → 文字名牌。
- 「世芯」快念可能被聽成「時薪」，需人耳確認。
- 評審不擋通過的建議：光罩模型仍偏像小樓、掃描條偏淡、s5 AI 晶片懸空展示、瑞昱國旗右緣略切。
