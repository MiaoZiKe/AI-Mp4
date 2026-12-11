# tech-type-power model 速查（gen-model.mjs 產生，勿手改）

零件 107、層 38、動作 15、錨點 11。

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

## d｜s4 手機爆炸圖（3 組）（段 cd）
- layers：dFloor、dScr、dBoard、dShield、dBatt、dBack、dOlBack、dOlScr、dOlBatt、dOlBoard、dOlShield
- actions：dHiCase、dHiBatt、dHiBoard、dPmicOn
- anchors：dPmic
- info.D：{"X":500,"DXP":{"dScr":-2,"dBoard":-1,"dShield":0,"dBatt":1,"dBack":2},"DG":2.6,"YAW":50,"OL":{"dOlBack":"dBack","dOlScr":"dScr","dOlBatt":"dBatt","dOlBoard":"dBoard","dOlShield":"dShield"}}

## e｜s5 電源管理晶片封裝爆炸圖（2 組）（段 cd）
- layers：eFloor、eBall、eSub、eBump、eDie、eMold、eOlMold、eOlDie、eOlBump、eOlSub、eOlBall
- actions：eHiTop、eHiBase、eWarm
- anchors：eMold、eSub
- info.E：{"X":600,"EXP":{"eBall":-2,"eSub":-1,"eBump":0,"eDie":0.9,"eMold":2.9},"DG":1.5,"YAW":50,"OL":{"eOlMold":"eMold","eOlDie":"eDie","eOlBump":"eBump","eOlSub":"eSub","eOlBall":"eBall"}}

## g｜s6 晶粒分區（佔位）（段 ef）
- layers：gFloor、gBox
- actions：gGlow
- anchors：gBox
- info.G：{"X":1000,"CY":4}

## h｜s7 類比（佔位）（段 ef）
- layers：hFloor、hBox
- actions：hGlow
- anchors：hBox
- info.H：{"X":1100,"CY":4}

## i｜s8 公司（佔位）（段 ef）
- layers：iFloor、iBox
- actions：iGlow
- anchors：iBox
- info.I：{"X":1200,"CY":4}

## j｜s9 洗衣機（佔位）（段 ef）
- layers：jFloor、jBox
- actions：jGlow
- anchors：jBox
- info.J：{"X":1300,"CY":4}

## k｜s10 留言＋片尾卡（佔位）（段 ef）
- layers：kFloor、kBox
- actions：kGlow
- anchors：kBox
- info.K：{"X":1400,"CY":4}

