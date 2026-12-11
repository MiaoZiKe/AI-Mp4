# tech-asm model 速查（gen-model.mjs 產生，勿手改）

零件 149、層 39、動作 41、錨點 12。

## a｜反應腔機台（s1、s2、s4）（段 ab）
- layers：aFloor、aBox
- actions：aGlow
- anchors：aBox
- info.A：{"X":0,"CY":4}

## b｜深溝剖面（s3）（段 ab）
- layers：bFloor、bBox
- actions：bGlow
- anchors：bBox
- info.B：{"X":100,"CY":4}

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

