# 第 9 集「放行量產、設計服務統包」物件細節表（段落 1＋2 用）

整理日期：2026/12/11（3D 製作工程師依公開資料整理，交 mechanical-engineer 段落 CHK 時複核）。規則：只寫可畫的結構細節；不寫奈米、良率、道數、台積電；「示意」＝結構簡化、不代表特定機型。

| # | 物件 | 必畫細節 | 出處 |
|---|------|----------|------|
| 1 | 曝光機整機（掃描式、透射光學，示意） | 由上而下同一條光軸：光源 → 照明光路 → 光罩台＋光罩 → 投影鏡組 → 晶圓台；機架兩支後柱＋三層懸臂托板（斜撐；中間留開口讓光通過，前方留給送片叉手臂）；花崗岩基座＋防震腳；兩條導軌＋線性馬達定子 | ASML 微影原理：https://www.asml.com/technology/lithography-principles ；Stepper 條目：https://en.wikipedia.org/wiki/Stepper |
| 2 | 光源 | 外殼面板縫、通風格柵、狀態燈、警示色條；側邊雷射盒（散熱鰭片、導光管接進外殼）；往下的出光筒；電纜從插頭沿機台後方下地（爆炸時電纜跟著拉長，不懸空）| DUV 準分子雷射作光源：https://www.asml.com/technology/lithography-principles/light-and-lasers（research.md #5）；https://en.wikipedia.org/wiki/Excimer_laser |
| 3 | 光罩台＋光罩 | 移動台中間開口；兩條導軌＋線性馬達；四個真空吸墊托住光罩；光罩＝石英板＋鉻圖案（不透光線條，在朝鏡組的底面）；護膜框掛在光罩底面（r2 依 mechanical-engineer M1 改） | Photomask 條目（石英＋鉻、護膜）：https://en.wikipedia.org/wiki/Photomask ；護膜框：本次未找到單一出處，畫成示意 |
| 4 | 投影鏡組 | 直立鏡筒（剖開半透明看得到內部）、六片透鏡上下排列、上中下法蘭、上法蘭一圈螺栓；中法蘭坐在機架托板上 | Stepper 條目（縮小投影鏡組）：https://en.wikipedia.org/wiki/Stepper ；ASML 原理頁 |
| 5 | 晶圓台 | 移動台、四個滑塊騎在導軌上、兩個位置感測頭、真空吸盤（一圈真空孔、外緣）、晶圓（晶粒格、定位缺口）；逐格移動時晶圓台動、光錐不動 | Step-and-scan：https://en.wikipedia.org/wiki/Stepper ；晶圓缺口：https://en.wikipedia.org/wiki/Wafer_(electronics) |
| 6 | 光錐（光子，物理表第 1 列） | 光源→光罩：直的光柱；光罩→鏡組：稍散開；鏡組→晶圓：收斂成光錐落在一小格；內亮外淡兩層（邊界＋衰減）；每格曝光時亮、晶圓台換格時暗 | storyboard_acceptance.md 物理表；ASML 原理頁 |
| 7 | 晶圓盒／送片叉／頂升針 | 晶圓盒外殼 cx±3.4、朝機台那面開口、最下層槽口開放給叉子手臂；兩側齒槽、晶圓一層一片水平疊放、提把；送片叉兩支叉齒沿搬運方向、伸出晶圓兩邊、黃色叉尖、腕座＋手臂＋前方導軌滑座；吸盤三支頂升針把晶圓抬離吸盤讓叉子伸進去（不瞬移、搬運 1.0 秒） | FOUP 條目：https://en.wikipedia.org/wiki/FOUP ；tech-review-deductions.md「搬運瞬移」 |
| 8 | 鉤子：A1 晶片＋整片晶圓 | A1 晶片：基板、錫球、金屬上蓋、頂面深色印字 A1、一號腳點（照 IC-8 objects.md #3、#9）；綠色過關燈；整片晶圓直立在架上（三點撐住：兩側夾爪＋正下方托墊）、邊緣不做晶粒一圈、定位缺口、晶粒格＋銲墊 | IC-8 objects.md #3、#9；https://en.wikipedia.org/wiki/Wafer_(electronics) |

## 物理表現（本段）
1. 光：沿直線，經光罩後收斂，越外圈越淡；不畫彎曲、不畫等寬光柱穿過不透明件（光罩台、托板中間都留開口）。
2. 機構：爆炸分解沿光軸（y 軸）拆開，標籤在該層分開之後才亮、一次一張、各 ≥1.5 秒，順序與位移順序一致，之後組回。
3. 晶圓搬運：一律走送片叉水平移動；晶圓盒槽位與吸盤同高。
