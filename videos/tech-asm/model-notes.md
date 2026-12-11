# tech-asm model 速查（gen-model.mjs 產生，勿手改）

零件 427、層 61、動作 115、錨點 15。

## a｜單片 ALD 反應腔機台（s1、s2、s4）（段 ab）
- layers：aFloor、aCab、aShell、aSusc、aWafer、aPins、aGv、aLid、aShw、aRf、aSrc、aPort、aPump、aGap
- actions：aGasA0x0、aGasA0x1、aGasA0x2、aGasA1x0、aGasA1x1、aGasA1x2、aGasA2x0、aGasA2x1、aGasA2x2、aGasA3x0、aGasA3x1、aGasA3x2、aGasA4x0、aGasA4x1、aGasA4x2、aGasA5x0、aGasA5x1、aGasA5x2、aGasA6x0、aGasA6x1、aGasA6x2、aGasA7x0、aGasA7x1、aGasA7x2、aGasA8x0、aGasA8x1、aGasA8x2、aGasA9x0、aGasA9x1、aGasA9x2、aGasA10x0、aGasA10x1、aGasA10x2、aGasA11x0、aGasA11x1、aGasA11x2、aGasA12x0、aGasA12x1、aGasA12x2、aGasA13x0、aGasA13x1、aGasA13x2、aGasA14x0、aGasA14x1、aGasA14x2、aGasA15x0、aGasA15x1、aGasA15x2、aPumpFlow0、aPumpFlow1、aPumpFlow2、aHi1、aHi2、aHi3、aHi4、aShwTilt、aHeatGlow、aVlvBlink、aRfBlink
- anchors：aPlate、aChamber、aGapA
- info.A：{"X":0,"CY":4.2,"YAW":-28,"GAS":["aGasA0x0","aGasA0x1","aGasA0x2","aGasA1x0","aGasA1x1","aGasA1x2","aGasA2x0","aGasA2x1","aGasA2x2","aGasA3x0","aGasA3x1","aGasA3x2","aGasA4x0","aGasA4x1","aGasA4x2","aGasA5x0","aGasA5x1","aGasA5x2","aGasA6x0","aGasA6x1","aGasA6x2","aGasA7x0","aGasA7x1","aGasA7x2","aGasA8x0","aGasA8x1","aGasA8x2","aGasA9x0","aGasA9x1","aGasA9x2","aGasA10x0","aGasA10x1","aGasA10x2","aGasA11x0","aGasA11x1","aGasA11x2","aGasA12x0","aGasA12x1","aGasA12x2","aGasA13x0","aGasA13x1","aGasA13x2","aGasA14x0","aGasA14x1","aGasA14x2","aGasA15x0","aGasA15x1","aGasA15x2"],"EXP":{"aLid":[0,6,0],"aShw":[0,3.6,0],"aRf":[2.825,3.6,1.502],"aSusc":[0,-2.7,0],"aPins":[0,-2.05,0],"aWafer":[0,-1.65,0],"aGv":[0.971,0,0.516],"aSrc":[-3.708,0,-1.972],"aPort":[1.221,-0.6,-2.296],"aPump":[1.878,0,-3.532]}}

## b｜深溝剖面（s3）（段 ab）
- layers：bFloor、bLSub、bRSub、bPv1、bAl1、bPv2、bAl2、bPv3、bAl3、bPv4、bAl4、bDep
- actions：bDepL0、bDepL1、bDepL2、bDepL3、bDepL4、bDepL5、bDepLi0、bDepLi1、bDepR0、bDepR1、bDepR2、bDepR3、bDepRi0、bDepRi1、bDepRi2、bDepRi3、bDepRi4
- anchors：bL、bR
- info.B：{"X":100,"CY":2.6,"XL":96.6,"XR":103.4}

## d｜A 脈衝自我限制（s5）（段 cd）
- layers：dFloor、dBox
- actions：dGlow
- anchors：dBox
- info.D：{"X":500,"CY":4}

## e｜吹淨＋B（s6）（段 cd）
- layers：eFloor、eBox
- actions：eGlow
- anchors：eBox
- info.E：{"X":600,"CY":4}

## f｜閥門時序循環（s7）（段 cd）
- layers：fFloor、fBox
- actions：fGlow
- anchors：fBox
- info.F：{"X":700,"CY":4}

## p｜加熱與射頻電路（s8）（段 cd）
- layers：pFloor、pBox
- actions：pGlow
- anchors：pBox
- info.P：{"X":800,"CY":4}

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

## i｜懸念源瓶（s11）（段 ef）
- layers：iFloor、iBottle、iLine、iCh、iQ
- actions：iN2、iBub、iOut、iHot、iPipeHi、iQGlow
- anchors：iBottle
- info.I：{"X":1200,"XB":1198.2,"XC":1202.4,"CY":2.9}

## j｜留言＋下一集（s12）（段 ef）
- layers：jFloor、jPed、jWaf、jDrv、jBot
- actions：jW0、jW1、jW2、jW3、jW4、jSpin、jDrvOn、jSig0、jSig1、jSig2、jSig3、jSig4、jBotOn
- anchors：jDrv、jBot
- info.J：{"X":1300,"CY":2.4}

