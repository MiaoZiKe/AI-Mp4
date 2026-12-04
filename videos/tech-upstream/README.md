# tech-upstream：上游總覽——晶片設計公司有哪幾類，台灣各家做什麼（科技透明圈 總覽片；v6 起：上游是最後一支總覽，片尾不導向下一集）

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

## v6（12/04，三點修正）：分支 claude/tech-upstream-v6（念稿、畫面已改；配音與渲染待下一棒）
- Andy 12/04 三點：①「義隆」的「義」念 yì（同「益」）；② 刪禁用字「雲端大廠」；③ 發文順序中游→下游→上游，上游是最後一支總覽，片尾不准再導向晶圓／下一集，改成整個上游的回顧收尾。
- ① 根因：v5 的 genscript.py 把 tts 寫死成 `.replace("矽","細").replace("聯詠","聯永")`，沒讀 `scripts/three/tts-subst.json`，所以表裡的「義隆→益隆」沒套到（genscript 的檢查有抓到但沒擋）。v6 改成 `tts_of()` 逐條套整張替身字表（義隆→益隆、聯詠→聯永、矽→細＝細智財…），narration／字幕維持原字；`_tts.txt` 由 genscript.py 末段產生，tts-manifest.json 由 `scripts/tts.mjs`／`tts-take.mjs` 讀 script.json 的 tts 欄產生，所以下一棒重配就會吃到新字。
- ② s5 念稿「幫雲端大廠做 AI 晶片」→「幫客戶做客製 AI 晶片」（research.md 第 16 列公司說法：台積電 OIP，GUC＝AI、HPC ASIC 服務、Alchip＝HPC／AI ASIC）；字幕「幫客戶做｜客製 AI 晶片」；HudUpstream up-svc 卡字同步改。
- ③ s13 念稿改「整理一下，晶片設計分兩類：賣工具服務的，有設計軟體、矽智財、設計服務；賣晶片的，照用途分，從手機、螢幕到伺服器、記憶體，台灣都有公司在做。留言 設計公司，拿資料。」（無「上」字、數字 0）。畫面：站 N（規格→版圖→光罩→工廠、「晶圓代工｜下一步」招牌）整段不出現，s13 留在產品展示台拉遠（鏡頭照 s12#1 調校值）；up-next 卡改成回顧卡（賣工具服務 3 格／賣晶片照用途 5 格／台灣都有公司在做／留言「設計公司」拿資料）；片尾卡拿掉「下一支」，軌跡改「賣工具服務｜賣晶片」；gen-model 招牌字「下一步」改「交給工廠」（該層已不出現）。
- 禁用字掃描（大廠、龍頭、第一名次、最大、最高、冠軍、主要是、專做、下一集、下一支、下一步、接著看、前一集、上集、電子資訊業、電子零組件業、市占、排名）：念稿、字幕、畫面字卡、貼圖字 0 筆（「第一種」為序數，不是名次；程式註解與開場豁免說明不上畫面）。
- 已跑：`python3 videos/tech-upstream/genscript.py`（念稿字數 467、問題 0）、`node scripts/validate.mjs tech-upstream` 0 error、`tsc --noEmit` HudUpstream 0 錯。timeline.json、storyboard.json 仍是 v5 對齊結果，下一棒：silent-timeline → 重配（tts-gate-take）→ align → 再跑 genscript → subs（重產 storyboard）→ 渲染；配音後人耳必聽「義隆、聯詠、矽智財、世芯」。

- 配音與成片（12/04，已完成）：配音關卡共 9 抽（1 抽因本機缺 torch 作廢、2 抽因幕界斷音卡音訊檢查、其餘為捲舌／音高不過；第 9 抽全過）：f0 118.8 Hz、IQR 51.4；95% 截止 7395 Hz、重心 1413 Hz、4–8 kHz 12.99%；捲舌念偏 0/52、風險詞 0、ㄔ 中位數 5800 Hz。原始含停頓 4.41 字／秒，已落在 4.10–4.45，故 atempo 1.0（再加 1.08 會超標）；HOLD 0.35、ALIGN_GAP_MAX=0.5；念完到換幕 0.47–0.50 秒。原始配音 `out/tech-upstream-v6-final.orig.wav`（不進 repo）。
- 風險詞：益隆（f0 106→74 Hz 下降＝四聲 yì）、聯永（ASR 辨成聯詠）、細智財×2、世芯（ASR 辨成視星，非時薪），人耳複聽檔 `renders/tech-upstream-v6-riskwords.wav`（5 處、每處前後 1 秒）。
- 成片：109.73 秒、3292 幀、1080×1920 H.264、−15.5 LUFS（正片 −15.6）；render-chunks run 47249284549（18 個 job 全成功，約 17.5 分）；torn-check 撕裂 0；silencedetect −40dB／>1 秒 0 段；六項檢查 0 error。成品 `renders/tech-upstream.v6.mp4`（素材分支 renders/series2 同名檔）。
- 環境備註：本機要先 `python3 -m venv .venv` 並裝 torch（CPU 版）＋transformers 才能跑 fa.py；Actions 產物下載被代理擋，改用 `gh api contents?ref=renders/series2` 取檔。

## 已知問題
- 文字名牌（Commons 查無原檔或搜尋被限流）：創意電子、世芯、力旺、奇景、義隆、信驊、祥碩、立錡、原相、南亞科。
- 「世芯」快念可能被聽成「時薪」，需人耳確認。
- 評審不擋通過的建議：光罩模型仍偏像小樓、掃描條偏淡、s5 AI 晶片懸空展示、瑞昱國旗右緣略切。
