# 科技片門檻卡（一頁；每支開工必讀這頁，歷史細節才去翻 tech-andy-fixes.md）
更新：2026/12/07（Andy 最後一次說明）。缺任一格，`node scripts/three/tech-preflight.mjs <slug> --stage=tts|render` 會擋。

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
## 配音（只有一條路）
- [ ] `bash scripts/three/tts-pitch-take.sh <slug>`：Iapetus 男聲、說明 B、**110–150 Hz**、IQR ≥38、最多 3 次；語速快（v8：4.55–4.85 字/秒）。
- [ ] asr-gate 全過；不改共用關卡、不傳音檔片段。
## 審查與交件
- [ ] 渲染前獨立審片（`docs/reviews/<日期>-<slug>.md`，≥8 分）。
- [ ] hook-gate、validate、版面、pace、asr、撕裂幀 0、無聲 >1s 0、奇偶 O。
- [ ] **只傳整支有旁白的影片**＋HTML 報告（最新？md5、秒數、s1 與封面原句、各項數字）。
## script.json 欄位（preflight 讀）
`"series": {"episode": 8, "prev": {"title": "投片", "mention": "上一集"}, "next": {"title": "…"}}`（單集片寫 `"series": null`）、`endCard.comment`。
