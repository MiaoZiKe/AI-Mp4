# tech-system-overview：S-01 系統廠總覽——晶片做好後，誰把它組成產品？（科技透明圈 下游系統廠系列第 1 集）

- 念稿 `script.md`（副本；正本 tw-rotation `social/tc/queue/20270116_system_overview/script.md`，8 幕、262 字，旁白一字不改；比喻麵包店三段；數字 0）。留言關鍵字「系統廠」。
- 分鏡 `storyboard.md`（8 幕＋片尾卡、7 站）。素材 `assets.md`（廣達、仁寶、鴻海 Commons 原檔 LOGO）。
- 產生：`python3 videos/tech-system-overview/genscript.py`（自動先跑 gen-model.mjs）→ `node scripts/three/silent-timeline.mjs tech-system-overview` → 再跑一次 genscript。2D 卡 `src/components/three/HudSystem.tsx`（sys-*，Hud.tsx 路由）。
- 站別：H 展示台（手機背面＋筆電；背蓋與鍵盤面掀開露出內部與工廠色名牌座、處理器浮起）｜S 系統工作台（主機板→晶片→電池→鍵盤面落下、螢幕亮）｜K 麵包店（設計圖＝配方；藍配方卡＋龍門寫字臂＝工廠寫、橘配方卡＋筆架＝品牌寫、門楣橘招牌）｜L 筆電組裝線（橘需求單→藍設計圖→組裝→貼橘品牌標；廣達、仁寶立牌）｜M 手機組裝線（橘設計圖→主機板→螢幕→背蓋→裝箱；鴻海立牌）｜O 自有品牌小店（全橘）｜R AI 伺服器機櫃（設計圖落在看板架、棧板、拖板車）。色彩：品牌＝橘、工廠＝藍。
- 幕 7 字卡「下一集：AI 伺服器的標準藍圖」（上級 12-04 更正：系統廠為連續系列，預告 S-02；本集禁用字清單不含「下一集」）。片尾卡軌跡「系統廠總覽｜設計加製造｜照圖組裝｜自有品牌」、留言「系統廠」。
- 鏡頭由 rect-probe 調校（genscript.py 的 SHOT_TUNE＝[x, y, d]；調校器 `out/sys-tune/tune.mjs`，開發用不進 git）；場景大件（桌、牆、輸送線、招牌）設為背景層，主素材框只算主角物件。

## 檢查（無聲時間軸，2026/12/04）
- 六項 0 error：validate（0 error／194 warning）、layout-check（0／6）、card-overlap（0／0）、kinematics（0，無關節鏈）、flow（0，2 條）、precheck（0／1：s5 後段 5.9 秒無新事件）。
- 公司卡（第 40 條，無聲估算）：s4 廣達＋仁寶全亮 4.83 秒（需 ≥3.9）、念完仁寶到幕尾 3.87 秒；s5 鴻海全亮 6.40 秒（需 ≥3.5）、念完到幕尾 5.87 秒；卡片期間鏡頭不動。配音對齊後 genscript 會重印，不足時照第 40 條補丁延卡。
- 重疊檢查：程式 1968 幀 0 筆（layout-check＋card-overlap）；人工抽 23 格（縮 540 寬）0 筆。
- 禁用字（下一支、前一集、上集、大廠、龍頭、最大、第一名、市占、排名）：念稿、字幕、字卡、3D 標籤、片尾卡 0 筆（genscript 自動掃）；英文縮寫 ODM／OEM／EMS／OBM 只在畫面標籤，tts 0 筆。

## 雙審（docs/reviews/2026-12-04-sysoverview-mech.md、-physics.md）
- 機構：元件擬真度 8／元件細節 8；物理：8.1。**本子聊天室無派子 agent 工具，兩審由建模者分角色自審，非獨立評審**，建議主對話另派獨立評審覆核。

## 已知問題
- 雙審非獨立（見上）。
- 幕 1 手機在畫面偏小；龍門寫字臂比例偏大；掀開的背蓋與鍵盤面以半透明表示「拿開」。
- 幕 8 分鏡寫「留言卡即字幕、字幕不另出」，目前沿用引擎字幕（字幕與卡同字、分區不重疊）。
- 設計圖原分鏡寫「貼在櫃面」，因櫃面是托盤面板，改落在機櫃左側看板架。
- LOGO 為 Commons 960px PNG 轉檔（upload.wikimedia.org 原檔 SVG 被限流 429），未改色不變形。

## 配音後人耳複聽風險詞
- 「貼上招牌」的「上」（捲舌易念成「喪」；念稿不改字，第 14、21 條例外，需人耳確認）、招牌、仁寶（寶）、鴻海、系統廠、廠、產品、組裝、出廠、廣達。

## 下一棒
配音（`bash scripts/three/tts-gate-take.sh tech-system-overview`，金手指、音高 115–135 Hz）→ align（ALIGN_GAP_MAX=0.5）→ 再跑 genscript（看公司卡秒數）→ subs → 六項檢查 → 渲染（render-chunks）→ torn-check 0、silencedetect −40dB／1.0 秒 0 段。
