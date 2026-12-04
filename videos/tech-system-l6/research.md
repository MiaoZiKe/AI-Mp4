# S-03 查證紀錄（2026-12-04，配音前）
查證方式：派 ai-server-analyst 的工具本棒沒有，改由本棒自己用 WebSearch 查（只讀搜尋摘要；網路白名單擋 gigabyte.com、sinotrade.com.tw 原頁，**沒點進原文**）。信心度因此打折，配音前請 ai-server-analyst 開原頁複核。
| 事實（片中用到） | 來源（摘要） | 信心 |
|---|---|---|
| L6＝準系統：主板、機殼、電源、散熱、背板、基本 I/O 組成平台，尚無完整伺服器配置；L10＝可獨立運作的完整伺服器；製造商對中間層級定義可能不同 | 技嘉官網 server manufacturing levels（gigabyte.com/glossary/server-manufacturing-levels） | 中高（官方詞彙頁，摘要） |
| 準系統通則：機殼、主機板、電源（部分含散熱），買方自備處理器、記憶體、硬碟 | Lenovo 詞彙 what-is-barebone；Newegg Server Barebones 分類頁；Wikipedia Barebone computer | 高（通則，三處一致） |
| 台灣媒體說法：L6＝裝好主機板、尚未放 CPU 與記憶體（準系統） | 永豐金證券 richclub「L6、L10、L11、L12 是什麼」摘要 | 中（摘要另述 CPU 與記憶體在 L9 才整合，與技嘉 L10 不同，正好佐證「各家不同」） |
| HGX＝8 顆 GPU 基板，由伺服器廠自行組成伺服器，CPU、儲存、網路、散熱由伺服器廠選配 | NVIDIA 企業參考架構文件（docs.nvidia.com HGX AI factory components）、Leviathan Systems、GPUPartner 詞彙 | 高（S-02 研調已有輝達 HGX 頁，兩來源以上） |
| 「準系統 HGX（L6）」台灣廠做 | Yahoo 台灣報導（舊，單一來源） | 低：旁白只說「常見是」，不點名誰做 |
| 「規格常由客戶自己決定，所以先不裝才好改」 | 推論（由 HGX 文件「選配由 OEM／客戶」＋準系統通則「買方自備」） | 中，畫面標「我們的整理」 |
來源互相矛盾、**不採用**：部落格說 L6＝把 GPU、CPU、記憶體焊成運算基板、L10 才裝進機殼（權威性低，與技嘉不同）。
不上片：英業達 L6 占六成、廣達兩成（單一報導）；廣達、鴻海市占各逾 35%（2025 預估）；L6 由哪幾家做（說法互相矛盾，不點名）。
