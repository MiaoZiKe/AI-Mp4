# tech-type-power model 速查（gen-model.mjs 產生，勿手改）

零件 236、層 37、動作 51、錨點 13。

## a｜s1 開場：機房一排排加速卡（接 T-2 片尾）（段 ab）
- layers：aFloor、aRow1、aRow2、aRow3、aRet
- actions：aOn1、aGrab1、aOn2、aGrab2、aOn3、aGrab3、aC1a、aC1b、aH1a、aH1b、aC2a、aC2b、aH2
- anchors：aRow3
- info.A：{"X":0,"CY":2,"RH":3.4}

## b｜s2 手機透視：電池一路電→電源管理晶片→多路不同電壓（段 ab）
- layers：bPhone、bScreen、bUi、bRailBat、bRailScr、bRailCam、bRailCpu、bGnd
- actions：bBatFlow、bScrFlow、bCamFlow、bCpuFlow、bGndCpu、bGndCam、bGndScr、bGndPmic、bBattOn、bPmicOn、bCpuOn、bCamOn、bScrOn
- anchors：bBat、bCamR
- info.B：{"X":100,"CY":0.6}

## c｜s3 大樓剖面：頂樓水塔→重力往下→減壓閥→各樓層水龍頭（段 ab）
- layers：cFloor、cBg、cFl0、cFl1、cFl2、cRoof、cTank、cRiser
- actions：cNdHi0、cNdLo0、cTapW0、cPrvOn0、cNdHi1、cNdLo1、cTapW1、cPrvOn1、cNdHi2、cNdLo2、cTapW2、cPrvOn2、cRiserPipe、cBr0Pipe、cBr1Pipe、cBr2Pipe、cTankOn
- anchors：cTank、cRis
- info.C：{"X":200,"CY":7,"RY":10.2}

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

