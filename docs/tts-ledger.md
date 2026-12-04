# 配音收斂紀錄（tts-ledger）

| 日期 | 片 | 抽 | 參數 | f0 中位／IQR／重心 | 字速 | 結果 | 不合格原因 | Andy 耳聽 |
|---|---|---|---|---|---|---|---|---|
| 2026-12-04 | S-02 tech-system-refdesign | 1 | Gemini 2.5 flash TTS／Iapetus／tech-b，整篇 1 請求，方案 B 念稿 262 字 | 144.1 Hz／63.7／1766 | 原始 65.8 秒（≈3.98 字/秒含停頓） | ✖ 不合格（tone-check 華碩、技嘉 四聲皆過） | 音高高（超上限 136 約 6%，>5% 不可後處理） | — |
| 2026-12-04 | S-02 tech-system-refdesign | 2 | 同第 1 抽（與上游 v7／S-01 通過抽參數逐檔比對一致：Iapetus、flash TTS、tech-b、voice-profile.mjs 相同、無 seed／temperature） | — | — | ✖ 未生成 | 請求失敗（429 配額用盡；12-05 16:00 台北重置） | — |
| 2026-12-04 | S-02 tech-system-refdesign | 2（Andy「旁白配音在試試」） | 同第 1 抽 | 122.4 Hz／48.6／1462 | 原始 63.2 秒 | ⚠️ 低於下限 2.9%（≤5% 可後處理）；tone-check 華碩、技嘉 2/2 過；音高 +5% 試算 f0 128.3 | 音高低 | 待 Andy 耳聽：原版 vs +5% |
