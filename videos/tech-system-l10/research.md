# S-04 查證紀錄（2026-12-04，配音前）
查證方式：本棒網路白名單擋 gigabyte.com（proxy 403），原頁未能自開。事實依據為上游發文包（tw-rotation claude/tc-system-s04 `post.md` 法遵段）：legal-compliance 子代理 12-04 上網抽查技嘉術語頁，L10 零件、測試項目、可單獨出貨或進 L11 皆對得上（信心高；原文為「可能包含」，範圍依廠商與專案而異）；Equus、AMAX 未抽查（信心中）。

| 事實（片中用到） | 幕 | 來源 | 信心 |
|---|---|---|---|
| 伺服器製造有常見分層，各廠定義不同；L6 準系統＝機殼、主機板、電源、散熱已裝，可能還沒有處理器、記憶體；L10＝配成可獨立運作的完整伺服器 | s2 | 技嘉官網術語頁 https://www.gigabyte.com/glossary/server-manufacturing-levels ；Equus 整合服務 https://channel.equuscs.com/services/integration/ ；AMAX https://www.amax.com/server-manufacturing-levels-defined | 高（技嘉，法遵抽查）；中（Equus、AMAX） |
| L10 典型作業：安裝 CPU、GPU、記憶體、儲存裝置、網路卡（另有 DPU 等擴充零件），依訂單／專案 | s3 | 技嘉術語頁 | 高 |
| L10 測試：開機驗證、零件偵測、韌體版本檢查、網路與儲存功能測試、燒機測試、CPU／GPU／記憶體／電源壓力測試 | s1、s5 | 技嘉術語頁 | 高 |
| L10 成品可單獨出貨，或進入 L11 整櫃整合 | s6、s7 | 技嘉術語頁 | 高 |
| 交屋前通電、試開關插座 | s4 | 我們的比喻（#97 三段：比喻物、像的地方、回本體） | — |

不上片（照上游 script.md「不寫的」）：開機測試從哪一層開始、裝配先後順序、燒機時數與通過標準（畫面計時器不顯示時數）、台廠點名與占比、L8／L9 中間層、BMC／線材／現場安裝。
