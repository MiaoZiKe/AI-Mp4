# tech-asm model 速查（gen-model.mjs 產生，勿手改）

零件 859、層 97、動作 283、錨點 19。

## a｜單片 ALD 反應腔機台（s1、s2、s4）（段 ab）
- layers：aFloor、aCab、aShell、aSusc、aWafer、aPins、aGv、aLid、aShw、aRf、aSrc、aPort、aPump、aGap、aSweep
- actions：aGasA0x0、aGasA0x1、aGasA0x2、aGasA1x0、aGasA1x1、aGasA1x2、aGasA2x0、aGasA2x1、aGasA2x2、aGasA3x0、aGasA3x1、aGasA3x2、aGasA4x0、aGasA4x1、aGasA4x2、aGasA5x0、aGasA5x1、aGasA5x2、aGasA6x0、aGasA6x1、aGasA6x2、aGasA7x0、aGasA7x1、aGasA7x2、aGasA8x0、aGasA8x1、aGasA8x2、aGasA9x0、aGasA9x1、aGasA9x2、aGasA10x0、aGasA10x1、aGasA10x2、aGasA11x0、aGasA11x1、aGasA11x2、aGasA12x0、aGasA12x1、aGasA12x2、aGasA13x0、aGasA13x1、aGasA13x2、aGasA14x0、aGasA14x1、aGasA14x2、aGasA15x0、aGasA15x1、aGasA15x2、aPumpFlow0、aPumpFlow1、aPumpFlow2、aHi1、aHi2、aHi3、aHi4、aShwTilt、aShwBack、aHeatGlow、aVlvBlink、aRfBlink
- anchors：aPlate、aChamber、aGapA
- info.A：{"X":0,"CY":4.2,"YAW":-28,"GAS":["aGasA0x0","aGasA0x1","aGasA0x2","aGasA1x0","aGasA1x1","aGasA1x2","aGasA2x0","aGasA2x1","aGasA2x2","aGasA3x0","aGasA3x1","aGasA3x2","aGasA4x0","aGasA4x1","aGasA4x2","aGasA5x0","aGasA5x1","aGasA5x2","aGasA6x0","aGasA6x1","aGasA6x2","aGasA7x0","aGasA7x1","aGasA7x2","aGasA8x0","aGasA8x1","aGasA8x2","aGasA9x0","aGasA9x1","aGasA9x2","aGasA10x0","aGasA10x1","aGasA10x2","aGasA11x0","aGasA11x1","aGasA11x2","aGasA12x0","aGasA12x1","aGasA12x2","aGasA13x0","aGasA13x1","aGasA13x2","aGasA14x0","aGasA14x1","aGasA14x2","aGasA15x0","aGasA15x1","aGasA15x2"],"EXP":{"aLid":[0,6,0],"aShw":[0,3.6,0],"aRf":[2.825,3.6,1.502],"aSusc":[-1.784,-2.6,3.355],"aPins":[-1.784,-1.85,3.355],"aWafer":[-1.784,-1.3,3.355],"aGv":[0.971,0,0.516],"aSrc":[-3.708,0,-1.972],"aPort":[-2.401,-0.3,-0.597],"aPump":[-4.501,0,-0.694]}}

## b｜深溝剖面（s3）（段 ab）
- layers：bFloor、bLSub、bRSub、bPv1、bAl1、bPv2、bAl2、bPv3、bAl3、bPv4、bAl4、bDep
- actions：bDepL0、bDepL1、bDepL2、bDepL3、bDepL4、bDepL5、bDepLi0、bDepLi1、bDepR0、bDepR1、bDepR2、bDepR3、bDepRi0、bDepRi1、bDepRi2、bDepRi3、bDepRi4
- anchors：bL、bR
- info.B：{"X":100,"CY":2.6,"XL":96.6,"XR":103.4}

## d｜A 脈衝自我限制（s5）（段 cd）
- layers：dFloor、dCh、dGas、dMg、dMgL、dS0、dS1、dS2、dS3、dS4、dS5、dS6、dS7、dS8、dS9、dS10、dS11
- actions：dGaF、dGaI、dGaS0、dGaS1、dGaS2、dGaS3、dGaS4、dGaS5、dGaS6、dGaS7、dGaS8、dGaS9、dGaS10、dGaX、dGaLamp、dIn0、dBo0、dIn1、dBo1、dIn2、dBo2、dIn3、dBo3、dIn4、dBo4、dIn5、dBo5、dFullHi
- anchors：dMag
- info.D：{"X":500,"CY":4.6,"gas":[["dGaF",0],["dGaI",21],["dGaS0",29],["dGaS1",29],["dGaS2",29],["dGaS3",29],["dGaS4",29],["dGaS5",29],["dGaS6",29],["dGaS7",29],["dGaS8",29],["dGaS9",29],["dGaS10",29],["dGaX",73],["dGaLamp",0]]}

## e｜吹淨＋B（s6）（段 cd）
- layers：eFloor、eCh、eGas、eMg、eMgL、eAll、eNew
- actions：eRa0、eRb0、eRa1、eRb1、eRa2、eRb2、eRa3、eRb3、eRx、ePgF、ePgI、ePgS0、ePgS1、ePgS2、ePgS3、ePgS4、ePgS5、ePgS6、ePgS7、ePgS8、ePgS9、ePgS10、ePgX、ePgLamp、eGbF、eGbI、eGbS0、eGbS1、eGbS2、eGbS3、eGbS4、eGbS5、eGbS6、eGbS7、eGbS8、eGbS9、eGbS10、eGbX、eGbLamp、eBin0、eBy0、eBin1、eBy1、eBin2、eBy2、eBin3、eBy3、eBin4、eBy4、eBin5、eBy5、eNewHi、eAllHi
- anchors：eMag
- info.E：{"X":600,"CY":4.6,"res":["eRa0","eRb0","eRa1","eRb1","eRa2","eRb2","eRa3","eRb3","eRx"],"purge":[["ePgF",0],["ePgI",16],["ePgS0",24],["ePgS1",24],["ePgS2",24],["ePgS3",24],["ePgS4",24],["ePgS5",24],["ePgS6",24],["ePgS7",24],["ePgS8",24],["ePgS9",24],["ePgS10",24],["ePgX",61],["ePgLamp",0]],"gasB":[["eGbF",0],["eGbI",11],["eGbS0",19],["eGbS1",19],["eGbS2",19],["eGbS3",19],["eGbS4",19],["eGbS5",19],["eGbS6",19],["eGbS7",19],["eGbS8",19],["eGbS9",19],["eGbS10",19],["eGbX",63],["eGbLamp",0]]}

## f｜閥門時序循環（s7）（段 cd）
- layers：fFloor、fVlv、fRx、fL0、fL1、fL2、fL3、fL4
- actions：fL0Hi、fL1Hi、fL2Hi、fL3Hi、fL4Hi、fGa0、fGa1、fGa2、fGa3、fGa4、fGa5、fGa6、fGa7、fPg0、fPg1、fPg2、fPg3、fPg4、fPg5、fPg6、fPg7、fGb0、fGb1、fGb2、fGb3、fGb4、fGb5、fGb6、fGb7、fLpA、fLpP、fLpB
- anchors：fVlv、fFilm
- info.F：{"X":700,"CY":4.6,"NL":5,"NS":8}

## p｜加熱與射頻電路（s8）（段 cd）
- layers：pFloor、pCh、pGas、pHt、pRf、pPl
- actions：pHc、pHc2、pTcF、pZigHi、pWarm、pHot、pCtlHi、pAc1、pAc2、pWave、pGenOn、pMatchHi、pGlowHi、pPf0、pPf1、pPf2、pPf3、pPf4、pPf5、pPf6、pPf7、pPf8、pGbF、pGbI、pGbS0、pGbS1、pGbS2、pGbS3、pGbS4、pGbS5、pGbS6、pGbS7、pGbS8、pGbS9、pGbS10、pGbLamp
- anchors：pSus、pPlas
- info.P：{"X":800,"CY":4.4,"gasB":[["pGbF",0],["pGbI",11],["pGbS0",19],["pGbS1",19],["pGbS2",19],["pGbS3",19],["pGbS4",19],["pGbS5",19],["pGbS6",19],["pGbS7",19],["pGbS8",19],["pGbS9",19],["pGbS10",19],["pGbLamp",0]],"NP":9}

## g｜環繞式閘極＋記憶體深孔（s9）（段 ef）
- layers：gFloor、gGaa、gF0、gF1、gF2、gF3、gF4、gHole、gL0、gL1、gL2、gL3、gL4
- actions：gW0、gW1、gW2、gW3、gW4、gGas0、gGas1、gGas2、gHgas0、gHgas1、gHgas2
- anchors：gGaa、gHole
- info.G：{"X":1000,"XL":997,"XR":1003,"CY":2.7}

## h｜公司：單片式 ALD 模組＋銘板（s10）（段 ef）
- layers：hFloor、hPed、hMod、hSrc
- actions：hA、hB、hSwing、hGa、hGb
- anchors：hMod
- info.H：{"X":1100,"XM":1100.6,"CY":2.6}

## i｜B 版懸念源瓶（s11）（段 ef）
- layers：iFloor、iBottle、iLine、iCh、iQ
- actions：iN2、iBub、iOut、iHot、iPipeHi、iQGlow
- anchors：iBottle
- info.I：{"X":1200,"XB":1198.2,"XC":1202.4,"CY":2.9}

## j｜B 版留言＋氣瓶（s12）（段 ef）
- layers：jFloor、jPed、jWaf、jDrv、jBot
- actions：jW0、jW1、jW2、jW3、jW4、jSpin、jDrvOn、jSig0、jSig1、jSig2、jSig3、jSig4、jBotOn
- anchors：jDrv、jBot
- info.J：{"X":1300,"CY":2.4}

## k｜A 版晶片→螢幕像素→驅動晶片（s11＋s12）（段 ef）
- layers：kFloor、kChip、kScr、kDrv、kQ
- actions：kDieOn、kRowR0、kRowG0、kRowB0、kRowR1、kRowG1、kRowB1、kRowR2、kRowG2、kRowB2、kRowR3、kRowG3、kRowB3、kDrvQ、kDrvOn、kSig0、kSig1、kSig2、kSig3、kSig4、kSig5、kQGlow
- anchors：kScr、kDrv
- info.K：{"X":1400,"XW":1397.1,"XP":1401.4,"CY":2.4}

