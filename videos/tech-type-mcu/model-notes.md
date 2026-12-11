# tech-type-mcu model 速查（gen-model.mjs 產生，勿手改）

零件 687、層 59、動作 109、錨點 19。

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

## d｜s4 管家＋快洗鍵→MCU 接腳（段 cd）
- layers：dFloor、dBut、dTick、dMain、dBtn
- actions：dBreath、dSig、dPadHi、dPinHi、dMcuGlow、dRow0Hi、dLcdBlink、dLink、dRow1Hi、dRow2Hi、dRow3Hi
- anchors：dButler、dMcu
- info.D：{"X":500,"CY":3.1}

## e｜s5 壓力式水位感測器→ADC→核心（段 cd）
- layers：eFloor、eMain
- actions：eAirPipe、eSig、eDig、eDiaHi、eAdcHi、eCoreHi
- anchors：eSens、eAdc
- info.E：{"X":600,"CY":5.6}

## f｜s6 光耦合→TRIAC→進水閥、PWM→逆變橋→馬達（段 cd）
- layers：fFloor、fCore、fValve、fDrv、fMot、fPlg、fW0、fW1、fW2、fW3、fW4、fWtr
- actions：fLFlow、fCFlow、fNFlow、fGate、fLight、fGate2、fSpin、fPwm、fGH、fGL、fPhF0、fPhF1、fPhF2、fFb、fSwA、fSwB、fFbHi、fLedHi、fOptoHi、fCoilHi、fTimer、fStopHi、fGdHi、fInPipe、fFallPipe
- anchors：fTriac、fMotor
- info.F：{"X":700,"CY":6,"LV":5}

## g｜s7 不求快：手機晶片 vs MCU（段 ef）
- layers：gFloor、gPhone、gMcu、gMChip、gMXt、gMHdr
- actions：gFast、gHeat0、gHeat1、gHeat2、gHot、gSlow、gStby、gMcuOn、gHi1、gHi2
- anchors：gSoc、gMcu
- info.G：{"X":1000,"CY":1.2,"XL":996.6,"XR":1003.4,"EXP":{"gMChip":[0,1.5,0],"gMXt":[0,1,-0.5],"gMHdr":[0,0.7,0.6]}}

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
- layers：jFloor、jBack、jTft、jRgb、jGlass
- actions：jRowR0、jRowG0、jRowB0、jRowR1、jRowG1、jRowB1、jRowR2、jRowG2、jRowB2、jRowR3、jRowG3、jRowB3、jPhR0、jPhR1、jPhR2、jPhR3、jPhG0、jPhG1、jPhG2、jPhG3、jPhB0、jPhB1、jPhB2、jPhB3、jHi1、jHi2
- anchors：jPix、jTft
- info.J：{"X":1300,"XG":1300,"CY":0.6,"EXP":{"jTft":0.45,"jRgb":0.95,"jGlass":1.45}}

## k｜s11 下一集：驅動晶片（段 ef）
- layers：kFloor、kPanel、kCof
- actions：kDrvOn、kDim、kSig0、kSig1、kSig2、kSig3、kSig4
- anchors：kDrv
- info.K：{"X":1400,"CY":4}

