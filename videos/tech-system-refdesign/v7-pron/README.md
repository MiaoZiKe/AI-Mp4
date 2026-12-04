# 系統廠 v7 讀音試配（明天用，2 次請求＝兩份候選稿各 1 次）
- 候選稿：`cand-r1.json`、`cand-r2.json`（同 11 句、順序相反＝每句 2 抽）。華碩／華朔、仁寶／仁保兩組替身，其餘為規劃 3.3 風險字原句（鴻海、輝達、處理器、主板、只管、施工、第一類）。
- 執行（在 d4732de 的 scripts 上跑；本分支沒有 pron-trial.sh／tone-check.py）：把 `toneWatch-system.json` 三條接到 `scripts/three/tts-subst.json` 的 toneWatch 後，`TTS_NO_RETRY=1 bash scripts/three/pron-trial.sh tech-system-refdesign`。
- 動用前先回報上級預計 2 次、確認上游當日用量（每日總量 ≤7，上游優先）。
- 半上、三聲連讀、捲舌（仁寶、鴻海、廣達、處理器、主板、只管、系統廠）程式不判，一律切短檔交 Andy 人耳；Andy 點頭前不跑整支。
