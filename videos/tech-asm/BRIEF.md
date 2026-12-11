# tech-asm 製作總綱（設備大廠-6：ASM 先藝科技／ASM International）
- 上級：②頻道主控；本室＝ASM 製作室（CEO 協調）。分支 ai-mp4 `claude/tech-asm`（自 `claude/tech-type-mcu` 3301f7b 開）。
- 暫排發布：2027-02-07（日）17:00（主控可再調）。精選文章 id：`2027-02-07-tech-asm`。留言關鍵字：「ASM」（另設「先藝」）。
- 系列：設備五大＝ASML(12/09)、應用材料 AMAT(12/10)、科林 Lam(12/11)、東京威力 TEL(12/12)、科磊 KLA(12/13)；本支是第 6 間。前片樣板：`videos/tech-kla/`（同系列）、工具鏈與分段框架：`videos/tech-type-mcu/`（HANDOFF.md、seg/、run-v8.sh、pace-check v9q）。
- Andy 要求（一次做對，逐條 CHK）：
  ① 開頭接設備五大系列＋3 秒內問句鉤子（例：「五大之外，還有一家專做原子層的？」），第 0 幀主視覺＋大字。
  ② 結尾懸念＋預告下一篇（題目以主控回覆為準，未回覆前暫寫占位）。
  ③ 機台／反應腔爆炸解析圖：沿軸拆開→分組標名（每組 ≥2 秒、一次一張）→組回；拆開、組回各停 ≥1 秒。
  ④ 電路或氣路示意：ALD 脈衝順序（前驅物 A 脈衝→吹淨→反應物 B 脈衝→吹淨＝一個循環）、閥門時序、加熱（晶座加熱器電路）、射頻（電漿輔助：RF 產生器→匹配箱→電極）。
  ⑤ 運作生動但不壓縮停留：鏡頭 ≥2.5 秒、每幕 ≤2 鏡、標籤 ≥2.0 秒且每幕 ≤2 張、關鍵畫面停 1.5 秒。
  ⑥ 氣體、電漿、熱物理正確：氣體＝大量細粒子沿流向、層流；ALD 自我限制（表面位置被佔滿就不再長）；電漿＝電極間輝光細粒子；熱＝加熱器電流→晶座升溫（色溫示意）。
  公司 LOGO 用官網或 Wikimedia Commons 原檔（#146），荷蘭國旗程式繪製；畫面出處只寫正式名稱（機構＋報告），不得出現內部檔名。
- 查證：ASM International（荷蘭 Almere 總部；台灣子公司「先藝科技」）主力 ALD、磊晶 Epi、PECVD、垂直爐管等。**不得和 ASM Pacific Technology（ASMPT，封裝設備）混淆**；公司說法為準、要第二來源。
- 配音：金手指第三版、一次一抽；本片照 Andy 12-11 對 T-3／T-4 認可：整篇 atempo 1.05（不移調）、換幕停 0.7 秒；配音前讀 tw-rotation `docs/marketing/channels/tc/voice_rules.md` 並寫 voice-ack.md。易念錯字照替身字表。英文縮寫只放畫面不念（ALD、PECVD、ASM 念「A S M」可）。
- 重運算（渲染、抽幀、檢查）一律 GitHub Actions（tech-checks、render-chunks）。
- 交件：成片路徑＋md5、精選文章網址、15 條對照表（video_rules.md ★★ 12-11 總整理）。
