# S-04 整機（tech-system-l10）配音前檢查（0 次額度）

日期：2026-12-05 04:00（台北）　分支頭：6a8c0f1　正本：tw-rotation `claude/tc-system-s04` 2a496d7 `social/tc/queue/20270119_system_l10/script.md`

| 項目 | 結果 |
|---|---|
| 念稿與正本逐句一致 | ✅ 8 句（s1–s8）比對一致；唯一差異 s1「AI」→ tts 寫「A I」（照念字母，系列慣例），字幕維持「AI」 |
| `_tts.txt` 與 script.json `tts` 一致 | ✅ |
| 替身字表（scripts/three/tts-subst.json）已套 | ✅ validate 0 error（表內 8 字詞本稿皆未出現） |
| 禁用字／「種」 | ✅「種」0、「矽」0、「量產」0、「招」0 |
| 字數與字速 | ✅ 268 字（漢字 266＋AI），正本 268；validate 估配音版 68 秒、無聲時間軸 69.0 秒，落在 66–70 秒 |
| validate.mjs | ✅ 0 error（247 warning 為動畫觸發與版面提示，非配音項） |

## 四聲／讀音監看字（配音後 fa、tone-check、人耳必聽）
- 記憶體 ×3（s1、s3、s5）：S-03 兩抽「憶」都偏弱，重點聽
- 一台 ×4（s1、s2、s6、s7）：「一」變調／吞音觀察
- A I 伺服器（s1）：A 與「伺」S-01 分數低
- 得先（ㄉㄟˇ）、處理器 ×3（處 ㄔㄨˇ）、韌體（ㄖㄣˋ）、長時間（ㄔㄤˊ）、撐不撐得住、整櫃 ×2、網路卡

## 交接註記（12-05 總主控與②主控對齊）
- 排程以 2027-01-20（三）17:00（台北）為準。tw-rotation `claude/tc-system-s04` 的 post.md 已由②主控改好（2e5fe4b：`scheduled_at: 2027-01-20T17:00+08:00`、`weekday: 三`）；**合併時只剩文章 date**（site/articles/tech/2027-01-19-tech-system-l10.json）要改；資料夾名 20270119_system_l10 不改。
- TTS 已准 1 次，等 12-05 16:00（台北）額度重置後送；不重抽，f0 在 126–136 直接用，否則照 S-03 B 案（rubberband 保留共振峰，倍率＝131÷原檔 f0），以 Andy 耳聽為準。
