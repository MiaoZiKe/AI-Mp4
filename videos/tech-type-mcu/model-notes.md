# tech-type-mcu model 速查（gen-model.mjs 產生，勿手改）

零件 290、層 34、動作 20、錨點 14。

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

## g｜s7 不求快（佔位）（段 ef）
- layers：gFloor、gBox
- actions：gGlow
- anchors：gBox
- info.G：{"X":1000,"CY":4}

## h｜s8 汽車（佔位）（段 ef）
- layers：hFloor、hBox
- actions：hGlow
- anchors：hBox
- info.H：{"X":1100,"CY":4}

## i｜s9 公司（佔位）（段 ef）
- layers：iFloor、iBox
- actions：iGlow
- anchors：iBox
- info.I：{"X":1200,"CY":4}

## j｜s10 螢幕像素（佔位）（段 ef）
- layers：jFloor、jBox
- actions：jGlow
- anchors：jBox
- info.J：{"X":1300,"CY":4}

## k｜s11 留言＋片尾卡（佔位）（段 ef）
- layers：kFloor、kBox
- actions：kGlow
- anchors：kBox
- info.K：{"X":1400,"CY":4}

