# tech-type-mobile 配音規範自查

已讀配音規範 v1（2026-12-11，docs/channels/tech-voice-rules.md，原檔 tw-rotation docs/marketing/channels/tc/voice_rules.md）

- [x] 1 說明句只用金手指第三版：voice.profile "tech-b" 預設 delivery 已改 tech-b3（voice-profile.mjs TECH_B3_LINE，與 docs/prompts/tech-旁白金手指.md 第 10 行一字不差）；送出前印出說明句確認是「語氣溫和親切…」那句。
- [x] 2 改稿避開易念錯字：s1「流程走完」→「流程跑完」、s3「一張桌子」→「一張書桌」；tts-subst.json 已記「走完→跑完」「桌子→書桌」，genscript 念稿替身字檢查 0 項。
- [x] 3 術語、英文縮寫只放畫面不念：念稿只有「AI」（拆成 A I 念），其餘縮寫（PMIC、PoP、NPU…）都只在畫面。
- [x] 4 錄前跑 tts-budget.py --need 1；整支稿一次請求、一次只錄一抽（--max=1）。
- [x] 5 配好先給 Andy：依該抽時間軸重排後，用 Actions 渲染跟動畫同步的整支有聲片（標試聽版），不給靜態封面或音檔片段。
- [x] 6 自動關卡只當參考：列數值與疑點秒數給 Andy，不自判不合格再抽；要再抽等 Andy 說「重配」。
- [x] 7 原速：atempo 1.00、不跑 s1-tighten、不刪停頓、不移調；每幕念完停 1.0 秒再換幕（run-v8.sh：TECH_HOLD 0.85、ALIGN_SILENCE_MAX／ALIGN_GAP_MAX 1.0）。
- [x] 8 必看：asr-gate 新增「句首稿外音」檢查（開頭 0.5 秒內判 error）；回報列 s1「跑完」、s3「書桌」逐字結果與「上」的念法。
- [x] 9 錄音原檔當場進 git（tts-pitch-take.sh 收或退都會備份推上 videos/tech-type-mobile/take/）。

備註：12-11 16:4x 這一抽（金手指第三版）是在規範 v1 送到之前就已送出請求；做法與上面 9 條一致，之後每抽都先過本檔檢查。
