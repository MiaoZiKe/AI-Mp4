# 第 9 集「放行量產、設計服務統包」物件細節表（段落 1–6）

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
| 9 | 蝕刻腔（反應式離子蝕刻，示意） | 圓筒腔體（金屬外殼＋觀察窗）、上蓋＋射頻線圈（銅色螺旋）、石英窗（上蓋下方透明板）、靜電吸盤＋聚焦環（晶圓放在上面）、腔底排氣口接抽氣泵；爆炸沿 y 軸拆四件（上蓋、石英窗、腔體、吸盤），組回後才點電漿 | Reactive-ion etching：https://en.wikipedia.org/wiki/Reactive-ion_etching；research.md #6 |
| 10 | 射頻電源＋匹配器 | 機櫃外殼、面板旋鈕／指示燈、橘色同軸電纜接到上蓋線圈、匹配器小盒在電纜中段；2D 卡畫「交流電源符號→匹配器→電極→接地」，標「實際為高頻交流」 | 同上（RF 電極驅動）；research.md #6 |
| 11 | 抽氣泵 | 圓筒泵體＋散熱鰭片、進氣管接腔底、排氣管往地板下；2D 卡風扇圖示標 Vacuum pump；把腔內抽成低壓才點得起電漿 | Reactive-ion etching（真空腔）；research.md #6 |
| 12 | 清洗站（單片旋轉清洗） | 旋轉吸盤＋晶圓（逆時針轉）、上方噴嘴落超純水、晶圓上螺旋薄膜、邊緣甩出水滴（切線方向）、外圍防濺杯 | RCA clean／晶圓濕式清洗：https://en.wikipedia.org/wiki/RCA_clean；research.md #7 |
| 13 | 天花板濾網（FFU）＋回風 | 天花板一排風機濾網板（格柵）、往下的平行細線氣流（等速）、穿孔架高地板、牆邊回風道（底部格柵）把空氣送回天花板 | Fan filter unit：https://en.wikipedia.org/wiki/Fan_filter_unit；Cleanroom：https://en.wikipedia.org/wiki/Cleanroom；research.md #8 |
| 14 | 探針卡測試站（晶圓針測，示意） | 底座＋XY 台＋升降柱、吸盤帶晶圓（晶粒格、每顆四個焊墊）、探針卡三層（補強框十字＋螺絲、綠色電路板＋彈簧針圈＋連接座、陶瓷探針頭＋細針）、測試頭（半透明）＋機械臂、測試機（量測表、合格燈、狀態列）、紅黑電纜；吸盤上升讓焊墊碰針才通電 | Probe card：https://en.wikipedia.org/wiki/Probe_card；Wafer testing：https://en.wikipedia.org/wiki/Wafer_testing；research.md #9 |
| 15 | 手機（爆炸分解，示意） | 外殼（底板＋四邊框）、螢幕（玻璃蓋板＋顯示面板，未亮深藍、亮起均勻淺藍＋圖示）、主機板（綠色板、四顆周邊晶片、相機模組）、手機主晶片（主機板上最大的一顆、金屬頂蓋，發光）、電池（扁長方軟包、淺灰標籤、＋／－極、排線接頭）；組好總厚約寬度的 1/8 | Smartphone：https://en.wikipedia.org/wiki/Smartphone；System on a chip：https://en.wikipedia.org/wiki/System_on_a_chip；Lithium polymer battery：https://en.wikipedia.org/wiki/Lithium_polymer_battery |
| 16 | 八關流程站＋設計服務公司（示意） | 八個關卡座蛇形三排、座面數字 1–8、每座小立牌（客戶藍／設計服務橘）、晶圓盒沿路線走、紙箱罩下打包；房子：斜屋頂、正面大門＋雨遮＋招牌＋窗、側窗、出貨帶從正面牆上開口送出晶片 | 示意（流程對 IC-2～IC-9 各集）；research.md #2–#4 |

## 物理表現（本段）
1. 光：沿直線，經光罩後收斂，越外圈越淡；不畫彎曲、不畫等寬光柱穿過不透明件（光罩台、托板中間都留開口）。
2. 機構：爆炸分解沿光軸（y 軸）拆開，標籤在該層分開之後才亮、一次一張、各 ≥1.5 秒，順序與位移順序一致，之後組回。
3. 晶圓搬運：一律走送片叉水平移動；晶圓盒槽位與吸盤同高。
