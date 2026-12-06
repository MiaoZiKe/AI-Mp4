# tech-ic-pd model.json 說明（gen-model.mjs 產生）

零件 547、層 99、動作 33、錨點 49。單位≈10 cm；鏡頭從 +z 看 −z。一次性出現／移動用 layer 的 shift（hid／arrive／leave），持續動畫用 run(動作 id, 時間窗)。

## info 欄位

| 欄位 | 內容 |
|---|---|
| AX／TX／DX／LX／RX／SX／EX | 各站中心 x：0／60／120／180／240／300／360（z 中心皆 0） |
| A | PAPER（紙疊中心 [x,z]）、DH（晶粒半寬 8）、TOP（格線頂面 y） |
| T | T0、CX0／CX1（輸送帶兩端 x）、ROWZ（四排 z）、CELLX（每排每顆 x）、STAGE（托盤 [x0,x1,z0,z1]） |
| D | D0、HOUSES（[x0,x1,z0,z1,大小]，相對 D0）、ROADS、STUBS、TOP、HB（房子底 y）、KH（大中小高度）、ROADY（下層／上層道路 y） |
| L | L0、LONG／SHORT（折線，相對 L0）、HC（熱區中心）、LOOSE／TIGHT（間距）、TOFF（每塊擠在一起時的 {x,z} 位移，給 arrive／leave 用）、CLOCK、LAMP |
| R | R0、SC／BC（小／大版圖中心）、SBLK、MOVE_MAX（挪位上限：小 0.6、大 0.3，超過會碰到線或鄰塊）、ROUNDX（燈 x）、LOOPS／LOOPB |
| S | S0、WZ（視窗 z）、SCREEN（螢幕範圍）、GEARS（兩齒輪中心） |
| E | E0、EC（電路圖中心 x＝E0−4）、CHECK（勾框 x、五格 y、z） |

## layers

| layer id | 站 | 內容 |
|---|---|---|
| aFloor | A 晶片底板 | 桌面（bg） |
| aChip | A 晶片底板 | 晶片底板：基板、外圈接點、金封環、晶粒、銲墊環、細格線 |
| aPaper | A 晶片底板 | 藍色描圖紙一疊（四張） |
| aBpL | A 晶片底板 | 頂張紙上的文字行（無真實文字） |
| aGuide | A 晶片底板 | 紙→晶片的虛線（aToChip 箭頭沿它跑） |
| tFloor | T 標準小元件 | 桌面（bg） |
| tPaper | T 標準小元件 | 文字稿一疊 |
| tLine | T 標準小元件 | 文字稿上的文字行 |
| tBox | T 標準小元件 | 轉換機（機身、進出料口、指示燈、齒輪、進紙平台） |
| tConv | T 標準小元件 | 輸送帶（皮帶、肋條、側欄、滾輪、框、腳、馬達） |
| tStage | T 標準小元件 | 待擺放區托盤＋四排虛線格 |
| tCell0 | T 標準小元件 | 標準小元件第一排（藍、窄） |
| tCell1 | T 標準小元件 | 第二排（青綠、中寬） |
| tCell2 | T 標準小元件 | 第三排（黃、寬） |
| tCell3 | T 標準小元件 | 第四排（紫、窄高） |
| dFloor | D 都市擺放 | 桌面（bg） |
| dChip | D 都市擺放 | 晶片底板（同 A 款） |
| dPlot | D 都市擺放 | 十四塊地塊淡色薄片（房子落下前先亮） |
| dHouse0 | D 都市擺放 | 房子 0（大，x -6.7～-3、z -6.7～-3） |
| dHouse1 | D 都市擺放 | 房子 1（中，x -1.6～1.6、z -6.7～-5） |
| dHouse2 | D 都市擺放 | 房子 2（中，x -1.6～1.6、z -4.6～-3） |
| dHouse3 | D 都市擺放 | 房子 3（中，x 3～6.7、z -6.7～-5） |
| dHouse4 | D 都市擺放 | 房子 4（中，x 3～6.7、z -4.6～-3） |
| dHouse5 | D 都市擺放 | 房子 5（中，x -6.7～-3、z -1.6～1.6） |
| dHouse6 | D 都市擺放 | 房子 6（大，x -1.6～1.6、z -1.6～1.6） |
| dHouse7 | D 都市擺放 | 房子 7（小，x 3～4.65、z -1.6～1.6） |
| dHouse8 | D 都市擺放 | 房子 8（小，x 5.05～6.7、z -1.6～1.6） |
| dHouse9 | D 都市擺放 | 房子 9（大，x -6.7～-3、z 3～6.7） |
| dHouse10 | D 都市擺放 | 房子 10（小，x -1.6～-0.2、z 3～4.6） |
| dHouse11 | D 都市擺放 | 房子 11（小，x 0.2～1.6、z 3～4.6） |
| dHouse12 | D 都市擺放 | 房子 12（中，x -1.6～1.6、z 5～6.7） |
| dHouse13 | D 都市擺放 | 房子 13（大，x 3～6.7、z 3～6.7） |
| dRoad0 | D 都市擺放 | 主幹道 x=−2.3（沿 z，下層） |
| dRoad1 | D 都市擺放 | 主幹道 x=+2.3（沿 z，下層） |
| dRoad2 | D 都市擺放 | 主幹道 z=−2.3（沿 x，上層＋通孔） |
| dRoad3 | D 都市擺放 | 主幹道 z=+2.3（沿 x，上層＋通孔） |
| dRoad4 | D 都市擺放 | 支線組一（接左幹道） |
| dRoad5 | D 都市擺放 | 支線組二（接右幹道） |
| dRoad6 | D 都市擺放 | 支線組三（接上下幹道） |
| lFloor | L 取捨 | 桌面（bg） |
| lBoard | L 取捨 | 左底板（時序） |
| lEnds | L 取捨 | 起點（藍）、終點（青）區塊 |
| lLong | L 取捨 | 長繞線（黃） |
| lShort | L 取捨 | 短直線（青） |
| lClk | L 取捨 | 節拍時鐘（立柱、錶盤、刻度、指針、燈座、熄燈） |
| lLate | L 取捨 | 紅燈（遲到） |
| lOnTime | L 取捨 | 綠燈（準時） |
| lHeatB | L 取捨 | 右底板（擠／散） |
| lBlk0 | L 取捨 | 區塊 0（定位＝拉開後；擠在一起＝位移 info.L.TOFF.lBlk0） |
| lBlk1 | L 取捨 | 區塊 1（定位＝拉開後；擠在一起＝位移 info.L.TOFF.lBlk1） |
| lBlk2 | L 取捨 | 區塊 2（定位＝拉開後；擠在一起＝位移 info.L.TOFF.lBlk2） |
| lBlk3 | L 取捨 | 區塊 3（定位＝拉開後；擠在一起＝位移 info.L.TOFF.lBlk3） |
| lBlk4 | L 取捨 | 區塊 4（定位＝拉開後；擠在一起＝位移 info.L.TOFF.lBlk4） |
| lBlk5 | L 取捨 | 區塊 5（定位＝拉開後；擠在一起＝位移 info.L.TOFF.lBlk5） |
| lBlk6 | L 取捨 | 區塊 6（定位＝拉開後；擠在一起＝位移 info.L.TOFF.lBlk6） |
| lBlk7 | L 取捨 | 區塊 7（定位＝拉開後；擠在一起＝位移 info.L.TOFF.lBlk7） |
| lBlk8 | L 取捨 | 區塊 8（定位＝拉開後；擠在一起＝位移 info.L.TOFF.lBlk8） |
| lHot | L 取捨 | 熱環＋六顆熱泡（擠在一起時用） |
| lCool | L 取捨 | 九個冷色環（拉開後用） |
| rFloor | R 反覆 | 桌面（bg） |
| rSmall | R 反覆 | 小版圖底板 |
| rMove0 | R 反覆 | 小版圖可挪區塊 0（挪位 ≤0.6） |
| rMove1 | R 反覆 | 小版圖可挪區塊 1（挪位 ≤0.6） |
| rMove2 | R 反覆 | 小版圖可挪區塊 2（挪位 ≤0.6） |
| rMove3 | R 反覆 | 小版圖可挪區塊 3（挪位 ≤0.6） |
| rRoute0 | R 反覆 | 小版圖舊線（黃，繞） |
| rRoute1 | R 反覆 | 小版圖新線（青，直） |
| rBig | R 反覆 | 大版圖底板 |
| rBigBlk | R 反覆 | 大版圖固定的十四塊區塊 |
| rMove4 | R 反覆 | 大版圖可挪區塊（挪位 ≤0.3） |
| rMove5 | R 反覆 | 大版圖可挪區塊（挪位 ≤0.3） |
| rRoute2 | R 反覆 | 大版圖舊線 |
| rRoute3 | R 反覆 | 大版圖新線 |
| rBarS | R 反覆 | 小版圖輪次燈座（兩盞熄燈） |
| rRound0 | R 反覆 | 小版圖輪次燈亮（第 1 盞） |
| rRound1 | R 反覆 | 小版圖輪次燈亮（第 2 盞） |
| rBarB | R 反覆 | 大版圖輪次燈座（五盞熄燈） |
| rRound2 | R 反覆 | 大版圖輪次燈亮（第 1 盞） |
| rRound3 | R 反覆 | 大版圖輪次燈亮（第 2 盞） |
| rRound4 | R 反覆 | 大版圖輪次燈亮（第 3 盞） |
| rRound5 | R 反覆 | 大版圖輪次燈亮（第 4 盞） |
| rRound6 | R 反覆 | 大版圖輪次燈亮（第 5 盞） |
| rLoopS | R 反覆 | 小版圖循環軌道 |
| rLoopB | R 反覆 | 大版圖循環軌道 |
| sFloor | S 軟體 | 桌面（bg） |
| sSheet | S 軟體 | 手繪稿紙 |
| sDraw | S 軟體 | 歪扭鉛筆線（兩個方塊＋兩條連線） |
| sPen | S 軟體 | 筆 |
| sX | S 軟體 | 紅色大叉 |
| sWin | S 軟體 | 設計軟體視窗（腳座、外框、深色螢幕、標題列三點、空白格線） |
| sCur | S 軟體 | 游標 |
| sRoute | S 軟體 | 螢幕上自動擺出的四個方塊＋走線 |
| sGear | S 軟體 | 大小齒輪＋立柱底座 |
| eFloor | E 收尾 | 桌面（bg） |
| eChip | E 收尾 | 晶片底板（同 A 款） |
| eCity | E 收尾 | 十四棟房子（同 D 座標，整片一層） |
| eWire | E 收尾 | 銅色發光走線（同 D 道路＋支線＋通孔） |
| eCheck | E 收尾 | 驗收板：腳座、立板、五個空框、橫線 |
| eCheckOn | E 收尾 | 最後一格亮綠＋白色勾 |

## actions

| action id | 類型 | 驅動什麼 |
|---|---|---|
| aToChip | flow | 虛線上三個箭頭由紙往晶片跑 |
| tGear | rotate | 轉換機前面齒輪轉 |
| tFeed | flow | 描圖紙薄片從紙疊滑進轉換機 |
| tBelt | rotate | 輸送帶兩滾輪轉 |
| tOutA | flow | 藍色小元件沿皮帶跑 |
| tOutB | flow | 青綠小元件沿皮帶跑 |
| tOutC | flow | 黃色小元件沿皮帶跑 |
| tOutP | flow | 紫色小元件沿皮帶跑 |
| dCar0 | flow | 車流：左幹道（x −2.3）→ 橫幹 z +2.3 → 右幹道往 +z |
| dCar1 | flow | 車流：橫幹 z −2.3（由左往右）→ 右幹道往 −z |
| dCar2 | flow | 車流：橫幹 z +2.3（由右往左）→ 左幹道往 +z |
| dRoadGlow | pulse | 四條主幹道穩定發光 |
| lCarLong | flow | 車（一顆）沿長繞線跑，車速與短線相同（rate＝3／路長），一圈較久 |
| lCarShort | flow | 車沿短直線跑 |
| lTick | rotate | 時鐘指針轉（節拍） |
| lLateBlink | pulse | 紅燈閃（需 lLate 顯示） |
| lOnTimeGlow | pulse | 綠燈穩亮（需 lOnTime 顯示） |
| lHotGlow | pulse | 九個區塊本體轉紅橙並閃、中心大光暈 |
| lHotBub | pulse | 熱泡閃 |
| lCoolGlow | pulse | 九個區塊轉冷藍色穩亮 |
| rLoopS | flow | 小版圖外圈箭頭循環 |
| rLoopB | flow | 大版圖外圈箭頭循環 |
| rRoundS | pulse | 小版圖亮燈加光暈（亮哪幾盞靠 rRound0..1 顯示） |
| rRoundB | pulse | 大版圖亮燈加光暈（rRound2..6） |
| sCalc | flow | 光點沿螢幕走線跑（軟體在算） |
| sCurBlink | pulse | 游標閃 |
| sGear | rotate | 大齒輪轉 |
| sGearS | rotate | 小齒輪反向轉 |
| eWireGlow | pulse | 全部銅走線穩定發光 |
| eSig0 | flow | 訊號沿走線跑（同 dCar0 路徑） |
| eSig1 | flow | 訊號（同 dCar1） |
| eSig2 | flow | 訊號（同 dCar2） |
| eCheckGlow | pulse | 最後一格勾框亮綠＋光暈 |

## anchors

| anchor id | 掛在 layer | 位置 p | 標籤偏移 dx,dy |
|---|---|---|---|
| aChip | aChip | [0, 1.05, -4] | 0, -170 |
| aPaper | aPaper | [-18.5, 0.3, -3.6] | 0, -120 |
| aBpL | aBpL | [-18.5, 0.25, 0] | 0, -140 |
| tPaper | tPaper | [41.5, 0.3, -3.4] | 0, -120 |
| tBox | tBox | [48, 3.2, 0] | 0, -110 |
| tConv | tConv | [56.2, 1.3, 0] | 0, -140 |
| tStage | tStage | [70, 0.6, -6] | 0, -150 |
| tCell0 | tCell0 | [64.15, 0.85, -4.2] | -60, -110 |
| tCell1 | tCell1 | [64.3, 0.85, -1.4] | -60, -110 |
| tCell2 | tCell2 | [65, 0.85, 1.4] | -60, -110 |
| tCell3 | tCell3 | [64.15, 1.25, 4.2] | -60, -110 |
| dChip | dChip | [120, 1.05, -8] | 0, -150 |
| dPlot | dPlot | [115.15, 1.07, -4.85] | -60, -120 |
| dHouse0 | dHouse0 | [115.15, 2.39, -4.85] | -60, -120 |
| dHouse6 | dHouse6 | [120, 2.39, 0] | 0, -140 |
| dHouse7 | dHouse7 | [123.83, 1.64, 0] | 40, -120 |
| dHouse13 | dHouse13 | [124.85, 2.39, 4.85] | 60, -100 |
| dRoad0 | dRoad0 | [117.7, 1.07, 4] | -60, -110 |
| dRoad2 | dRoad2 | [125, 1.14, -2.3] | 60, -120 |
| dRoad4 | dRoad4 | [117.3, 1.07, -4.8] | -60, -120 |
| lEnds | lEnds | [166, 1.32, 0] | -40, -120 |
| lDst | lEnds | [176, 1.32, 0] | 40, -140 |
| lLong | lLong | [170.2, 0.32, -6.5] | 0, -120 |
| lShort | lShort | [171, 0.32, 0] | 0, -120 |
| lClk | lClk | [176, 4.5, 2.7] | 0, -110 |
| lLate | lLate | [176, 5.65, 2.73] | 0, -90 |
| lOnTime | lOnTime | [176, 5.65, 2.74] | 0, -90 |
| lHot | lHot | [190, 3.3, -1.9] | 0, -120 |
| lCool | lCool | [190, 0.32, 2.9] | 0, 90 |
| lBlk4 | lBlk4 | [190, 1.28, -1.9] | 0, -150 |
| rSmall | rSmall | [229, 0.5, -5.5] | 0, -140 |
| rBig | rBig | [248, 0.5, -7.5] | 0, -140 |
| rMove0 | rMove0 | [226.4, 1.38, -3.6] | -50, -110 |
| rRoute1 | rRoute1 | [229, 0.52, 1.4] | 0, 100 |
| rRoute3 | rRoute3 | [248, 0.52, -1] | 0, -150 |
| rRound0 | rRound0 | [228.2, 0.52, 6.2] | 0, 90 |
| rRound2 | rRound2 | [244.8, 0.52, 8.2] | 0, 90 |
| rBarB | rBarB | [248, 0.52, 8.2] | 0, 90 |
| sSheet | sSheet | [287, 0.05, -5] | 0, -120 |
| sX | sX | [287, 0.74, -0.5] | 0, -150 |
| sPen | sPen | [287.5, 0.45, 2.9] | 0, 90 |
| sWin | sWin | [303, 11.4, -5] | 0, -100 |
| sRoute | sRoute | [302.5, 9.2, -4.7] | 0, -110 |
| sGear | sGear | [313, 6.6, -4.4] | 30, -100 |
| eChip | eChip | [356, 1.05, -8] | 0, -150 |
| eCity | eCity | [356, 2.39, 0] | 0, -150 |
| eWire | eWire | [353.7, 1.07, 5] | -60, -110 |
| eCheck | eCheck | [372.4, 11.6, -1.5] | 0, -100 |
| eCheckOn | eCheckOn | [370.6, 1.4, -1.4] | -90, 0 |

## 建議鏡頭（shot x, y, d, elev）

| 站 | 全景 | 特寫 |
|---|---|---|
| A | x −5、y 1、d 55–70、elev 25–40 | 紙疊 x −18.5、d 16–24、elev 45–60；晶片 x 0、d 28–36、elev 45–60 |
| T | x 58、y 1.5、d 60–75、elev 25–40 | 轉換機＋皮帶 x 52、d 22–30、elev 20–30；待擺放區 x 70、d 22–30、elev 40–55 |
| D | x 120、y 1、d 34–45、elev 45–65（俯視才看得到房子與道路） | 單棟／路口 d 16–24、elev 40–55 |
| L | x 181、y 1.5、d 55–70、elev 30–45 | 長短線 x 171、d 24–32、elev 40–55（時鐘要 elev ≤35 才看得清錶盤）；擠熱 x 190、z −1.9、d 22–30、elev 40–55 |
| R | x 239、y 1、d 60–75、elev 35–50 | 小版圖 x 229、d 20–26、elev 45–60；大版圖 x 248、d 28–36、elev 45–60 |
| S | x 300、y 5、d 50–65、elev 15–25 | 手繪稿 x 287、d 16–22、elev 50–65；視窗 x 303、y 7、d 18–24、elev 5–15；齒輪 x 314、y 3.5、d 12–16、elev 5–15 |
| E | x 360、y 2、d 50–60、elev 30–40 | 電路圖 x 356、d 28–36、elev 45–60；勾框 x 371、y 6、d 16–22、elev 5–15 |

## 使用注意

- 同站的成對層要互斥顯示：lLate／lOnTime、lLong／lShort、lHot（擠）／lCool（散）、rRoute0／rRoute1、rRoute2／rRoute3；舊新線疊放時新線高 0.01，不會閃面。
- 擠熱：lBlk0..8 定位在拉開後，片頭用 arrive(lBlk i, …, x=TOFF.x, z=TOFF.z) 從擠的位置移到定位；lHot 只在擠的時候顯示（熱環在拉開位置會穿過區塊）。
- 反覆：rMove* 挪位時先隱藏 rRoute*（線接在定位上），挪回定位後再出新線。
- dPlot 與房子不重疊（地塊在房子正下方的薄片），可一直留著；dRoad4..6 支線從房子邊緣接到幹道，建議在對應房子落定後再出。
- 沒有文字貼圖（不需字型載入）；沒有數字、公司名、LOGO。
