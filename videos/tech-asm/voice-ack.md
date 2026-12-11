# tech-asm（設備大廠-6：ASM 先藝科技）配音前自查

已讀配音規範 v3（2026-12-11）——tw-rotation `docs/marketing/channels/tc/voice_rules.md` 全份；另讀 video_rules.md「★★ 12-11 總整理」、本片 BRIEF.md、HANDOFF.md、run-v2.sh。
自查人：ASM 製作室（CEO），2026-12-12。

## 一、錄音前
| # | 規範 | 自查 | 結果 |
|---|---|---|---|
| 1 | 說明句只用金手指第三版 | script.json `voice.profile`＝`tech-b`（voice-profile.mjs TECH_B_LINE＝金手指第三版原句）；Iapetus、gemini-2.5-flash-preview-tts；未改說明句 | ✅ |
| 2 | 易念錯字改白話／替身字 | 念稿無走完、桌子、光罩、上集、矽、坩堝、鉻、鉬；s5「第一種」已改「第一道」（品管 r1）；「上」出現在 s1 上一集、s4 上面噴氣、s5 黏上表面、s10 一半以上、A 版 s11 螢幕上——皆常用語不宜改，錄後看 voice-gate「上」逐字並列秒數給 Andy；多音字「長出」「重複」錄後逐字聽 | ✅（錄後列秒數） |
| 3 | 術語、英文縮寫只放畫面不念 | 念稿只有「A S M」（公司名＋留言關鍵字）；ALD、PEALD、RF、MFC 只在標籤與 2D 卡 | ✅ |
| 4 | 錄前 tts-budget --need 1；整支一次請求；一次一抽 | `tts-budget.py --need 1` 後才送；mode take 整支一次；`tts-pitch-take.sh tech-asm --max=1`（A 版） | 錄前執行 |

## 二、錄音後
| # | 規範 | 做法 | 結果 |
|---|---|---|---|
| 5 | 配好先做跟動畫同步的整支有聲片 | run-v2.sh post 依這一抽重排時間軸 → Actions render-chunks 渲染整支有聲片交主控轉 Andy | 錄後執行 |
| 6 | 自動關卡只當參考，不自判再抽 | 只錄 1 抽；音高、IQR、捲舌、asr、音色只列數值與疑點秒數；Andy 說「重配」才重錄 | ✅ |
| 7 | 步調 | 主控 12-12：Andy 已核准 T-3 v2／T-4 v2 設定，本片照此——整篇 atempo 1.05（不移調）、每幕念完停 0.7 秒（pace v9q）；鏡頭 ≥2.5 秒、標籤 ≥2.0 秒不變（取代本檔第 7 條原速規定，依開室指示） | 錄後量 |
| 8 | 開頭與句首無語助詞、捲舌清楚、語氣正常介紹 | 錄後看 asr-gate 自由解碼、voice-gate 捲舌逐字表；人耳由 Andy 判 | 錄後列 |
| 9 | 原檔當場進 git | tts-pitch-take.sh backup_take() 當下 git add -f take/ 並 push | 錄後確認 |
