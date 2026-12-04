# tech-downstream 查證：下游總覽（晶片做好之後的每一關，台灣各家做什麼）
查證 2026/11/30（子聊天室）。原則：每家「做什麼」至少兩個來源；不寫市占、排名、代號、「龍頭／最大」。多數條目沿用下游各集已查證的 research.md（列出出處），本集再用 WebSearch 補查力成、日月光。

## 一、流程（每一關做什麼）
| # | 說法 | 狀態 | 來源 |
|---|---|---|---|
| 1 | 切割前先從背面研磨把晶圓磨薄，再沿切割道（格線）切成一顆顆晶片；也有先切再磨（DBG） | 已確定 | DISCO 官方應用說明（disco.co.jp/eg/solution/library/dbg/dbg_process.html）；Hamamatsu 官方；videos/tech-dicing/research.md 1-5 |
| 2 | 封裝＝替晶片接出電路並包覆保護；接法有打線、覆晶、扇出型（含面板級），以及多顆晶片拼在一起的先進封裝（CoWoS、FoCoS 等） | 已確定 | 日月光官網（Fan-Out、FCCSP 中文頁）；videos/tech-wirebond、tech-flipchip、tech-fanout research.md |
| 3 | 載板夾在晶片與主機板中間：頂面接細密凸塊、底面大顆錫球焊到主機板，把「由密拉疏」轉接出去 | 已確定（結構） | USPTO 8993378；ECTC 2023（40 µm 微凸塊／150 µm C4）；videos/tech-abfsub/research.md 第 18、19、151 列 |
| 4 | 測試：測試機送訊號、比對回應，不合格判壞挑掉；部分晶片出貨前還有老化（加熱長時間跑） | 已確定 | USPTO 10118200；videos/tech-tester、tech-finaltest research.md |
| 5 | IC 通路：向原廠整批進貨、拆小量賣給工廠，另有備貨、技術支援與帳期 | 已確定 | TechNews 2020/03/20〈IC 通路雙雄〉；經濟日報 money.udn.com/money/story/5607/9260729；videos/tech-icdist/research.md |
| 6 | 最後由工廠把封裝好的晶片焊到主機板（電路板） | 已確定 | videos/tech-abfsub/research.md 第 51 列（底面 BGA 錫球接主機板）；tech-icdist s9 |

## 二、台灣公司（只寫角色）
| 公司 | 本片說法 | 狀態 | 來源（兩個以上） |
|---|---|---|---|
| 日月光投控 | 封裝：打線、覆晶到先進封裝都做 | 公司說法、媒體報導 | 日月光官網 Leadframe／FCCSP／Fan-Out 頁（ase.aseglobal.com）；中時新聞網 wantrich 2026/5/8（楠梓擴廠鎖定 AI 先進封裝與高階覆晶 FoCoS、FCBGA）；富果法說摘要 2026/2/5（LEAP 先進封裝） |
| 力成 | 記憶體封測起家，也做扇出（面板級扇出 FOPLP） | 媒體報導 | TechNews〈從記憶體封測到先進封裝，力成 FOPLP 布局〉technews.tw/?p=1510055；工商時報 ctee.com.tw/news/20241230700065-439901（服務涵蓋凸塊、針測、封裝、測試、預燒；FOPLP）；富果法說 2025/7/29（2025 上半年邏輯 45%、DRAM 23%、NAND 23%）→ 所以不寫「主力是記憶體」 |
| 欣興、南電、景碩 | 做 IC 載板（ABF 與 BT 都做） | 公司說法、媒體報導 | videos/tech-abfsub/research.md 第 105–107 列；videos/tech-bt/research.md 第 49 列（旺得富 2026/7/16 大和報告、經濟日報） |
| 京元電子 | 專業測試廠（晶圓測試、成品測試、老化） | 媒體報導 | videos/tech-finaltest/research.md「京元電子 KYEC」節（TrendForce 2024 封測十大轉述、中央社 2026/3/6）；videos/tech-flipchip/research.md 第 46 列（核心是測試，不是覆晶封裝廠） |
| 大聯大、文曄 | IC 通路商，代理很多原廠 | 公司說法、媒體報導 | TechNews 2020/03/20；經濟日報 5607/9260729；文曄官網 wtmec.com 公司簡介；videos/tech-icdist/research.md 第 6、7 條 |

## 三、不上片
- 各家市占、營收、排名、股票代號；力成 FOPLP 量產時程（截至 2026/11/30 尚未確定，媒體稱預計 2027 年中）；日月光擴廠金額。
- 切割、載板、測試的設備或材料外商（各集另講）。
