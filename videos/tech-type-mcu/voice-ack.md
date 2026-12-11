# tech-type-mcu（T-4 微控制器 MCU）配音前自查

已讀配音規範 v1（2026-12-11）——tw-rotation `docs/marketing/channels/tc/voice_rules.md` 全份；另讀 video_rules.md「12-11 總整理」、docs/channels/tech-gate-card.md、T-2 VOICE_RENDER_RUNBOOK.md＋run-v8.sh、本片 HANDOFF.md。
自查人：T-4 配音與有聲預覽工程（子聊天室），2026-12-11。

## 一、錄音前
| # | 規範 | 自查 | 結果 |
|---|---|---|---|
| 1 | 說明句只用金手指第三版 | script.json `voice.profile`＝`tech-b`（delivery tech-b → voice-profile.mjs `TECH_B_LINE`，與 docs/prompts/tech-旁白金手指.md 第三版一字不差）；Iapetus、gemini-2.5-flash-preview-tts；沒改說明句、沒沿用其他抽 | ✅ |
| 2 | 易念錯字改白話／替身字 | 逐幕查 tts 欄：沒有走完、桌子、光罩、上集、矽、坩堝、鉻、鉬、聯詠、義隆；s1 用「上一集」（替身表要求的寫法）；「上」出現在 s1 上一集、s3 晶片上、s10 螢幕上——無法改白話（s1 是系列規定句），錄後看 voice-gate 的「上」逐字結果並列給 Andy | ✅（「上」錄後列秒數） |
| 3 | 術語、英文縮寫只放畫面不念 | 念稿只有「M C U」（留言關鍵字，片尾規定要念）；ADC、TRIAC、PWM、GPIO 只在標籤與 2D 卡 | ✅ |
| 4 | 錄前 tts-budget --need 1；整支一次請求；一次一抽 | `tts-budget.py --need 1` 通過（剩約 10 次）；tts-take.mjs mode take＝整支稿一次請求；`tts-pitch-take.sh tech-type-mcu --max=1` | ✅ |

## 二、錄音後
| # | 規範 | 做法 | 結果 |
|---|---|---|---|
| 5 | 配好先做跟動畫同步的整支有聲片給 Andy | 依這一抽重產時間軸（run-v8.sh post，atempo 1.00）→ render-chunks 多台渲染整支有聲預覽 mp4（C／D 段若未過審，標「預覽」） | 錄後執行 |
| 6 | 自動關卡只當參考，不自判再抽 | 只錄 1 抽（--max=1）；音高、IQR、捲舌、asr、音色只列數值與疑點秒數；要再抽等 Andy 說「重配」 | ✅ |
| 7 | 原速 atempo 1.00、每幕念完停 1.0 秒 | run-v8.sh post 自動帶 `--atempo=1.00`；TECH_HOLD 1.0、ALIGN_SILENCE_MAX／GAP_MAX 1.15；pace-check v9p 擋換幕 1.00–1.20 秒 | 錄後量 |
| 8 | 開頭與句首無語助詞、捲舌清楚、語氣正常介紹 | 錄後看 asr-gate 自由解碼（開頭是否多字）、voice-gate 捲舌逐字表；人耳由 Andy 判 | 錄後列 |
| 9 | 原檔當場進 git | tts-pitch-take.sh `backup_take()` 當下 `git add -f videos/tech-type-mcu/take/` 並 push；push 失敗就手動補推 | 錄後確認 |
