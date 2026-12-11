# tech-type-power model 速查（gen-model.mjs 產生，勿手改）

零件 243、層 54、動作 46、錨點 20。

## a｜s1 開場（佔位）（段 ab）
- layers：aFloor、aBox
- actions：aGlow
- anchors：aBox
- info.A：{"X":0,"CY":4}

## b｜s2 多種電壓（佔位）（段 ab）
- layers：bFloor、bBox
- actions：bGlow
- anchors：bBox
- info.B：{"X":100,"CY":4}

## c｜s3 水塔（佔位）（段 ab）
- layers：cFloor、cBox
- actions：cGlow
- anchors：cBox
- info.C：{"X":200,"CY":4}

## d｜s4 手機爆炸（佔位）（段 cd）
- layers：dFloor、dBox
- actions：dGlow
- anchors：dBox
- info.D：{"X":500,"CY":4}

## e｜s4 封裝爆炸（佔位，尚未用）（段 cd）
- layers：eFloor、eBox
- actions：eGlow
- anchors：eBox
- info.E：{"X":600,"CY":4}

## f｜s5 降壓電路（佔位）（段 cd）
- layers：fFloor、fBox
- actions：fGlow
- anchors：fBox
- info.F：{"X":700,"CY":4}

## g｜s6 處理器晶粒分區＋晶片內電源開關（段 ef）
- layers：gFloor、gBoard、gPmic、gDie、gSwBig、gSwGpu、gSwLit、gSwIsp、gSwMod、gOlIsp、gDimIsp、gOlMod、gDimMod
- actions：gBigOpen、gBigRed、gBigCur、gBigHot、gGpuOpen、gGpuRed、gGpuCur、gGpuHot、gLitOpen、gLitRed、gLitCur、gLitHot、gIspOpen、gIspRed、gIspCur、gIspHot、gModOpen、gModRed、gModCur、gModHot、gBigRet、gGpuRet、gIspCmd、gModCmd、gPmOn、gSig
- anchors：gSwBig、gSwGpu、gSwLit、gSwIsp、gSwMod、gBig
- info.G：{"X":998.8,"CY":0.4}

## h｜s7 類比晶片＋設計稿疊層（段 ef）
- layers：hFloor、hChip、hWave、hLay0、hLay1、hLay2、hLay3、hPost
- actions：hCurve、hPwrOn
- anchors：hWave、hLay3
- info.H：{"X":1100,"CY":1.5}

## i｜s8 主機板上的電源管理晶片（立錡公司卡）（段 ef）
- layers：iFloor、iBoard、iPmic、iPmOl
- actions：iPmOn、iToSoc、iRet、iToMem、iToCam
- anchors：iPmic
- info.I：{"X":1200,"CY":0.2}

## j｜s9 洗衣機剖面（電已到、全部待命）（段 ef）
- layers：jFloor、jBody、jFrontL、jDrum、jPul、jMotor、jValve、jOlValve、jOlMotor、jCtrl、jLed、jCord
- actions：jLedOn、jWire
- anchors：jLed、jValve、jMotor
- info.J：{"X":1300,"CY":4.2}

## k｜s10 控制板：電源晶片＋微控制器（下一集）（段 ef）
- layers：kFloor、kBoard、kPmic、kMcu、kMcuOl
- actions：kPmOn、kMcuQ、kToMcu、kToRly、kRet
- anchors：kPmic、kMcu
- info.K：{"X":1400,"CY":0.2}

