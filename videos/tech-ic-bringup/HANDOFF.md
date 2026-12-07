# IC-8 重作交接（12-07，Andy「最後一次說明」後；本室用量到線，寫交接）
## 現況
- 舊版有聲預覽（96b53e0／md5 c9f00d2e…）**被 Andy 退件**：缺 ① 開頭銜接上一集 ② 吸引觀眾言論（不像念草稿）③ 片尾留言互動＋想看下一集；元件、設備、物理細節不足、沒有爆炸分解剖析。
- 已補規範與程式擋：`docs/channels/tech-gate-card.md`（一頁門檻卡）、`tech-andy-fixes.md` 第 50 條、`CLAUDE.md`「科技片製作門檻」、`scripts/three/tech-preflight.mjs`（tts-pitch-take.sh 與 voiced-preview prep 已接）、`tts-pitch-take.sh` 音高改 110–150 Hz。目前 `node scripts/three/tech-preflight.mjs tech-ic-bringup --stage=render` 缺 4 項（series、片尾旁白留言、objects.md、獨立審片）。
- 今日 TTS 已 7 次（都成功、沒被擋）；tts-budget.py 以上限 15 次估算還剩約 8 次，**不必等 16:00**（上限不明，被擋才停）。

## 重作待辦（依序）
1. **向上級確認**：上一集＝IC-7「投片」（結尾「檔案交出去，就是等第一批晶片回來」）；**下一集主題**（片尾要講，必須真實）。script.json 加 `"series": {"episode": 8, "prev": {"title": "投片", "mention": "上一集"}, "next": {"title": "＿＿"}}`。
2. **改稿（草稿，事實不變，下一集主題待填）**：
   - s1 「上一集檔案交出去了，第一批晶片回來，會直接量產嗎？」（封面主句不變：第一批晶片，會直接量產嗎？）
   - s2 「晶片回來，先通電：放上測試板，接上電，看它動不動。這一步叫點亮。」
   - s3 「像新車原型第一次發動，有聲音，只是開始。」 s4 「接著跑各種程式，跟電腦模擬對一對，哪裡不一樣，就是毛病，這叫除錯。」 s5 「找到毛病，就回頭改設計，再投片一次。」 s6 「版本常叫 A0、A1，數字往上加，就是又改了一次。」 s7 「所以第一版很少直接量產，改版是常態。」 s8 「改到過關，才進最後一關：量產。」
   - **新增旁白幕 s9**：「留言「改版」，我把完整解說傳給你。下一集，看＿＿＿。」（原片尾卡 s9 改 s10）；不寫良率、改版次數、光罩費、奈米數字；不提公司。
3. **物件查證（請另一個 Agent 做，不要自己查）**→ `videos/tech-ic-bringup/objects.md`（物件｜必畫細節｜出處，≥6 列）：測試板（多層板、走線、過孔、銲墊、電源接頭、去耦電容、插座、測試點、LED）、電源線與電流方向、示波器／邏輯分析儀探棒與波形、螢幕上的模擬 vs 實測結果、設計檔與回頭改的流程、晶片（錫球、上蓋、一號腳）、版本標示（A0→A1）。
4. **建模升級**（gen-model.mjs 站 j）：測試板加走線、過孔、電源接頭、去耦電容、測試點；**爆炸分解**：晶片離開插座、板子疊層分開再組回；電流沿走線流動、LED 亮起有光暈；波形對比有掃描線；片尾卡留言互動效果。
5. **配音**：內容與 preflight 都過就可直接 `bash scripts/three/tts-pitch-take.sh tech-ic-bringup`（preflight 通過才會送）；語速快、不像念草稿；asr-gate 全過；只交整支影片。
6. **獨立審片**（沒參與製作的審片人）→ `docs/reviews/<日期>-tech-ic-bringup.md`，≥8 分。
7. CI：把 claude/tech-ic-bringup 併進 ci/voiced/tech-ic-bringup-p2（新分支），ci-job.txt 指新 take；檢查 hook-gate、逐幀版面、撕裂幀 0、無聲 >1s 0、奇偶 O；有聲預覽影片＋HTML 報告用 SendUserFile 傳 Andy，再 send_message 給主控。
## 待清
舊集誤帶檔 `check-summary.html`、`tts-pitch.json`（已被本集覆寫）仍在；刪除要人核准。
