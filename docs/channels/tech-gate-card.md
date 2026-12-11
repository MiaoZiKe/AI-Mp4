# 科技片門檻卡（一頁；每支開工必讀這頁，歷史細節才去翻 tech-andy-fixes.md）
更新：2026/12/11（Andy：步調過快、配音修正並避免再次發生）。缺任一格，`node scripts/three/tech-preflight.mjs <slug> --stage=tts|render` 會擋。

## 開工前
- [ ] 讀本頁；子聊天室只讀 `tech-child-brief.md`；上一支沒過的原因看 `tech-review-deductions.md` 最後 10 行。
- [ ] 系列片：問上級「上一集主題／結尾、下一集主題」並寫進 script.json 的 `series`（見下）。
## 念稿
- [ ] s1：第一句是提問（≤16 字封面主句、無小字）；**系列片 s1 要念出上一集**（例：「上一集檔案交出去了，……？」）。
- [ ] 講解像對人說話，不像念草稿；念稿 ≤260 字；至少 3 個生活比喻；替身字（光罩→光照、量測→測量…）。
- [ ] 最後有口語段：「留言「關鍵字」，我把完整解說傳給你。下一集，看＿＿。」（關鍵字＝`endCard.comment`，下一集要講的事要真實，向上級確認）。
## 畫面
- [ ] 內容定案後，**先請人查證每個物件的細節**→`videos/<slug>/objects.md`（表：物件｜必畫細節｜出處；≥6 列），建模照表。
- [ ] 設備、機械原理＝爆炸分解（沿軸拆開→逐件標名→組回）；電有電路線、風有葉片、水氣火聲有物理表現；運作動畫 ≥2 段同步旁白。
- [ ] 片尾卡：留言關鍵字有互動效果＋想看下一集。
- [ ] **步調（12-11 Andy：「步調過快 沒時間停留讓觀眾好好看」；靠畫面停留，不放慢旁白、不改念稿）**：
  - 每個鏡頭 ≥2.5 秒、每幕 ≤2 鏡（爆炸圖、供電＋冷板這類三段畫面可在 `props.pace` 放寬到 ≤3 鏡、每鏡 ≥2.0 秒）——**layout-check「步調」擋**（asOf ≥2026/12/11 判 error；validate 與 tech-checks gates 都會跑到）。
  - 標籤一次一張、每張實際播放 ≥2.0 秒、每幕 ≤2 張——**layout-check「步調」擋**（genscript 也印 ✖、結束碼 1）。
  - 關鍵畫面（電路圖完整、管路全迴路、公司 LOGO、懸念問號）完整出現後停 ≥1.5 秒不換鏡、不加新元素——**沒有自動檢查**，genscript 時間要寫在註解裡、審片逐條核。
  - 每 2–4 秒一個事件只算細微動態（流動、輪流亮），不得壓過停留；推拉要慢、拿掉非必要閃爍與第二層動畫——**審片人工核**。
## 配音（只有一條路）
- [ ] `bash scripts/three/tts-pitch-take.sh <slug>`（唯一）：Iapetus 男聲，**說明句用金手指第三版**（TECH_B_LINE，一字不差）。**真正擋件**（tts-pitch-take.sh 每抽檢查，任一不過存 reject 重抽、不挑一抽硬交）：**捲舌 voice-gate 念偏 ≤10%（含「上」念偏即不收）**、**asr-gate 比稿全過**、**起伏 IQR ≥6.5 半音**、**音色三項**（95% 截止、重心、4–8 kHz）。音高 f0 中位只是寬窗 **PITCH_LO–PITCH_HI，預設 120–155 Hz**（參考 IC-8 核准片 147.7 Hz；12-11 主控更正：音高不是旁白不合格主因）。
- [ ] **atempo ≤1.12**（不准 <1.0）：pace-check `--profile=v9` 擋；字速只記錄不擋（v8 的 4.55–4.85 作廢）。v9 也跑 layout-check「步調」（不看 asOf）。
- [ ] **`--allow-pitch` 已移除**：make-tech.sh 給了直接報錯；make-tech `--take`、tech-preflight（render）、tts-pitch-take 都用同一組 PITCH_LO／PITCH_HI（預設 120–155 Hz）；舊 tts-gate-take.sh 已停用。
- [ ] 不改共用關卡、不傳音檔片段。
## 審查與交件
- [ ] 渲染前獨立審片（`docs/reviews/<日期>-<slug>.md`，≥8 分）。
- [ ] hook-gate、validate、版面、pace、asr、撕裂幀 0、無聲 >1s 0、奇偶 O。
- [ ] **只傳整支有旁白的影片**＋HTML 報告（最新？md5、秒數、s1 與封面原句、各項數字）。
## script.json 欄位（preflight 讀）
`"series": {"episode": 8, "prev": {"title": "投片", "mention": "上一集"}, "next": {"title": "…"}}`（單集片寫 `"series": null`）、`endCard.comment`。
