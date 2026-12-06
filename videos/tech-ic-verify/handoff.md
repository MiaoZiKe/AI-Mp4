# IC-4 驗證集 交接（2026-12-06，第十二棒主控裁示：停工、由新室改稿重做）

## 狀態
- 分支 claude/tech-ic-verify，最新內容 commit 1233748（念稿＋查證＋3D 四站＋7 張 iv- 卡＋icverify-check 流程；本機六關 0 error：validate、layout-check、card-overlap、kinematics、flow、precheck）。
- 沒有成片、沒有可用配音。ci/voiced/tech-ic-verify-p1 是失敗的 pace-only 試跑分支，可刪。

## 配音 take1（只送過 1 次 TTS，第 2 次被權限擋下、未送）
- 檔案：videos/tech-ic-verify/take/take1.orig.wav（原始）、take1.t105.wav（atempo 1.05）；tts-pitch.json 有紀錄。
- 過：f0 128.3 Hz（115–135）、起伏（voice-measure --gate，IQR 11.2 半音）。
- 未過：語速關卡（含停頓 3.88 字/秒，v8 要 4.55–4.85；加速上限 1.12 也只到約 4.1）；asr-gate 第 1 幕擋件（17 字錯 4，錯字率 24% > 22%）。
- 原因推測：念稿只有 208 字、7 幕，原音幕內停頓偏多。新稿重做就要重配。

## 待改處（Andy 退件 IC-5 的同一規則：lessons #63、#117、#119）
1. s1「設計一顆晶片，最花時間的不是畫，是檢查。」是陳述句、不合規；開頭與封面要用鉤子試問法（問句鉤子）。
2. 封面不要小字（現在 hook 卡有小字「驗證」）。
3. 其餘念稿（s2–s7）、查證、3D 可沿用，改稿後重跑 genscript、silent-timeline、validate、layout-check、card-overlap，再重配（≤3 次，需 Andy 批准 tts-pitch-take.sh）。

## 其他未結事項
- 英文副字幕公司名（新思／益華／西門子）：主控裁定照 IC-1～3 已核准寫法，舊片有就留、沒有就拿掉（尚未改）。
- 「賠上的是」照念稿，配音後 asr-gate＋人耳確認。
- SemiAnalysis 原文（2026-05-12 EDA primer，70% 數字源自 Siemens）這環境連不上，只引到搜尋摘要；列進發文前人工確認清單。
- 交件規則：給 Andy 看的檔案一律 HTML；影片註明是否最新、md5、秒數。
