# tech-type-mcu model 速查（gen-model.mjs 產生，勿手改）

零件 380、層 42、動作 69、錨點 16。

## a｜洗衣機（s1 主視覺＋s2 爆炸）（段 ab）
- layers：aFloor、aBase、aSideL、aSideR、aBack、aTop、aFront、aTub、aMotor、aBoard、aCord
- actions：aFlowL、aFlowN、aLcdBlink、aHiShell、aHiDrum、aHiBoard、aMcuGlow
- anchors：aMcu、aDoor、aWasher
- info.A：{"X":0,"CY":4.2,"YAW":-28,"EXP":{"aTop":[0,3.4,0],"aSideL":[-2.296,0,-1.221],"aSideR":[2.296,0,1.221],"aBack":[1.596,0,-3.002],"aFront":[-1.596,0,3.002],"aMotor":[0.939,0,-1.766],"aBoard":[0,1.8,0]}}

## b｜控制板特寫（s2 尾～s3）（段 ab）
- layers：bFloor、bPcb
- actions：
- anchors：
- info.B：{"X":100,"CY":0.5,"PCBT":0.22}

## c｜MCU LQFP 爆炸（s3）（段 ab）
- layers：cBot、cLead、cDie、cWire、cTop
- actions：cHiCore、cHiMem、cHiIo、cHiWire、cBusFlow
- anchors：cDie、cTop、cMcu
- info.C：{"X":100,"CY":0.8,"YLF":0.84,"EXP":{"cBot":0.25,"cLead":1.55,"cWire":2.75,"cDie":3.95,"cTop":7.1}}

## d｜s4 管家（佔位）（段 cd）
- layers：dFloor、dBox
- actions：dGlow
- anchors：dBox
- info.D：{"X":500,"CY":4}

## e｜s5 水位感測器（佔位）（段 cd）
- layers：eFloor、eBox
- actions：eGlow
- anchors：eBox
- info.E：{"X":600,"CY":4}

## f｜s6 進水閥＋馬達（佔位）（段 cd）
- layers：fFloor、fBox
- actions：fGlow
- anchors：fBox
- info.F：{"X":700,"CY":4}

## g｜s7 不求快：手機晶片 vs MCU（段 ef）
- layers：gFloor、gPhone、gMcu
- actions：gFast、gHeat0、gHeat1、gHeat2、gHot、gSlow、gStby、gMcuOn
- anchors：gSoc、gMcu
- info.G：{"X":1000,"CY":1.2,"XL":996.6,"XR":1003.4}

## h｜s8 汽車透視：四處各一顆 MCU（段 ef）
- layers：hFloor、hCar、hWin、hSeat、hEng
- actions：hL1、hL2、hL3、hL4、hS1、hS2、hS3、hS4、hWipe、hEngVib
- anchors：hCar
- info.H：{"X":1100,"CY":2.2}

## i｜s9 新唐：展示台 MCU（段 ef）
- layers：iFloor、iPed、iChip
- actions：iSpin、iGlow
- anchors：iChip
- info.I：{"X":1200,"CY":1.3}

## j｜s10 螢幕像素懸念（段 ef）
- layers：jFloor、jWash、jPhone、jGrid
- actions：jRowR0、jRowG0、jRowB0、jRowR1、jRowG1、jRowB1、jRowR2、jRowG2、jRowB2、jRowR3、jRowG3、jRowB3、jPhR0、jPhR1、jPhR2、jPhR3、jPhG0、jPhG1、jPhG2、jPhG3、jPhB0、jPhB1、jPhB2、jPhB3、jLcdBlink、jPhOn、jDrvT
- anchors：jLcd、jPix
- info.J：{"X":1300,"XW":1295.5,"XP":1301.6,"XG":1316,"CY":3.2}

## k｜s11 下一集：驅動晶片（段 ef）
- layers：kFloor、kPanel、kCof
- actions：kDrvOn、kDim、kSig0、kSig1、kSig2、kSig3、kSig4
- anchors：kDrv
- info.K：{"X":1400,"CY":4}

