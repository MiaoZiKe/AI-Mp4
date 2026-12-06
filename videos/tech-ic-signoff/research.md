# IC-6 簽核／可測試設計 查證紀錄（2026-12-06，WebSearch 摘要）

| # | 主張（念稿用法） | 第一來源 | 第二來源 | 信心 |
|---|---|---|---|---|
| 1 | 簽核＝交件（tape-out）前必須通過的一系列驗證；常見項目：時序（訊號能否在目標節拍內到達）、功耗／電壓降、版圖規則檢查（間距等製造規則）、版圖與電路對照（LVS，對得上設計）；念稿只寫定性四項，不寫數字 | Wikipedia〈Signoff (electronic design automation)〉https://en.wikipedia.org/wiki/Signoff_(electronic_design_automation) | Siemens EDA Calibre 部落格（DRC／LVS 說明）https://blogs.sw.siemens.com/calibre/2025/10/06/design-rule-checking-in-todays-integrated-circuit-design-environment ；Cadence 部落格（in-design signoff）https://community.cadence.com/cadence_blogs_8/b/di/posts/tortoise-versus-hare-or-how-to-improve-your-time-to-tapeout-using-in-design-signoff | 高（定性） |
| 2 | 交屋前驗屋比喻：一項項打勾，全過才簽名 | 選題清單第 6 集 | — | 比喻，不需出處 |
| 3 | 設計時先加入測試用電路（可測試設計 DFT，例如掃描鏈 scan chain），晶片做好後可從這些電路進行檢查；加入時機各家做法不同（選題清單「不可主張事項」IC 上游第 1 條：不可斷言固定順序） | 簽核檢查清單含掃描鏈連線檢查（上列 Wikipedia 與 Calibre 資料） | 選題清單第 6 集草稿 | 中（念稿只寫「先留測試用的電路」「在哪一關放進去，各家做法不同」） |
| 4 | 「檢修孔」比喻是否貼切：待 semi-chain-analyst 確認（選題清單註記），念稿保留「像在牆上預留檢修孔」，交件時請主控確認 | 選題清單 | — | 待確認 |

## 不寫
- 任何數字、公司名與 LOGO、台灣公司（無）、測試機台與挑良品（下游總覽已講）、可測試設計的固定先後順序、「每家」「一定」等絕對說法。
