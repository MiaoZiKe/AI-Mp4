# tech-type-power model 速查（gen-model.mjs 產生，勿手改）

零件 506、層 85、動作 82、錨點 22。

## a｜s1 開場：機房一排排加速卡（接 T-2 片尾）（段 ab）
- layers：aFloor、aRow1、aRow2、aRow3、aRet
- actions：aOn1、aGrab1、aOn2、aGrab2、aOn3、aGrab3、aC1a、aC1b、aH1a、aH2
- anchors：aRow3
- info.A：{"X":0,"CY":2,"RH":3.4}

## b｜s2 手機透視：電池一路電→電源管理晶片→多路不同電壓（段 ab）
- layers：bPhone、bMain、bScrBg、bUiBg、bRailBat、bRailScr、bRailCam、bRailCpu、bGnd
- actions：bBatFlow、bScrFlow、bCamFlow、bCpuFlow、bGndPmic、bGndCpu、bGndCam、bGndScr、bBattOn、bPmicOn、bCpuOn、bCamOn、bScrOn
- anchors：bBat、bCamR
- info.B：{"X":100,"CY":0.6}

## c｜s3 大樓剖面：頂樓水塔→重力往下→減壓閥→各樓層水龍頭（段 ab）
- layers：cFloor、cBg、cFl0、cFl1、cRoof、cTank、cRiser
- actions：cNdHi0、cNdLo0、cTapW0、cPrvOn0、cNdHi1、cNdLo1、cTapW1、cPrvOn1、cRiserPipe、cBr0Pipe、cBr1Pipe、cTankOn
- anchors：cTank、cRis
- info.C：{"X":200,"CY":7,"RY":6.8}

## d｜s4 手機爆炸圖（3 組）（段 cd）
- layers：dFloor、dScr、dBoard、dShield、dBatt、dBack、dOlBack、dOlScr、dOlBatt、dOlBoard、dOlShield
- actions：dHiCase、dHiBatt、dHiBoard、dPmicOn
- anchors：dPmic
- info.D：{"X":500,"DXP":{"dScr":-2,"dBoard":-1,"dShield":0,"dBatt":1,"dBack":2},"DG":2.6,"YAW":40,"OL":{"dOlBack":"dBack","dOlScr":"dScr","dOlBatt":"dBatt","dOlBoard":"dBoard","dOlShield":"dShield"}}

## e｜s5 電源管理晶片封裝爆炸圖（2 組）（段 cd）
- layers：eFloor、eBall、eSub、eBump、eDie、eMold、eOlMold、eOlDie、eOlBump、eOlSub、eOlBall
- actions：eHiTop、eHiBase、eWarm
- anchors：eMold、eSub
- info.E：{"X":600,"EXP":{"eBall":-2,"eSub":-1,"eBump":0,"eDie":0.9,"eMold":2.9},"DG":2,"YAW":35,"OL":{"eOlMold":"eMold","eOlDie":"eDie","eOlBump":"eBump","eOlSub":"eSub","eOlBall":"eBall"}}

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

