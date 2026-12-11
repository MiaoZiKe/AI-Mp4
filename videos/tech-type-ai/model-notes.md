# tech-type-ai model 速查（gen-model.mjs 產生，勿手改）

零件 886、層 153、動作 215、錨點 33。

## k｜s1 開場
- layers：kFloor、kCard、kPhone
- actions：kFanSpinL、kFanSpinR、kAirInL、kAirFanL、kAirOutL、kAirInR、kAirFanR、kAirOutR、kSocGlow、kSocBeat
- anchors：kCard、kFan、kPhone
- info.K：{"X":0,"CX":1.5,"CY":5.2,"PH":[-3.6,10.6,4.6],"YAW":48,"CAM":{"x":1.5,"y":5.2,"z":0,"d":30,"elev":6}}

## m｜s2 乘加
- layers：mFloor、mBoard、mMat、mGrid
- actions：mPair000、mPair001、mPair002、mPair003、mHit00、mC00On、mPair010、mPair011、mPair012、mPair013、mHit01、mC01On、mPair020、mPair021、mPair022、mPair023、mHit02、mC02On、mPair030、mPair031、mPair032、mPair033、mHit03、mC03On、mPair100、mPair101、mPair102、mPair103、mHit10、mC10On、mPair110、mPair111、mPair112、mPair113、mHit11、mC11On、mPair120、mPair121、mPair122、mPair123、mHit12、mC12On、mPair130、mPair131、mPair132、mPair133、mHit13、mC13On、mPair200、mPair201、mPair202、mPair203、mHit20、mC20On、mPair210、mPair211、mPair212、mPair213、mHit21、mC21On、mPair220、mPair221、mPair222、mPair223、mHit22、mC22On、mPair230、mPair231、mPair232、mPair233、mHit23、mC23On、mPair300、mPair301、mPair302、mPair303、mHit30、mC30On、mPair310、mPair311、mPair312、mPair313、mHit31、mC31On、mPair320、mPair321、mPair322、mPair323、mHit32、mC32On、mPair330、mPair331、mPair332、mPair333、mHit33、mC33On、mGridGlowA、mGridGlowB
- anchors：mA、mC、mGrid
- info.M：{"X":100,"Y":7,"CAM":{"x":100,"y":7,"z":0,"d":24,"elev":4}}

## n｜s3 CPU
- layers：nFloor、nDie、nProf、nProfArmDn、nProfArmUp、nQ0、nQ1、nQ2、nQ3、nQ4、nQ5、nQ6、nQ7、nQ8
- actions：nCore0Glow、nCore1Glow、nCore2Glow、nCore3Glow、nCore4Glow、nCore5Glow、nCore6Glow、nCore7Glow
- anchors：nCore、nL3、nQueue、nProf
- info.N：{"X":200,"NQ":9,"NQZ0":8.2,"NQS":1,"CORES":["nCore0","nCore1","nCore2","nCore3","nCore4","nCore5","nCore6","nCore7"],"CAM":{"x":200,"y":0,"z":2,"d":30,"elev":50}}

## p｜s4 GPU＋操場
- layers：pFloor、pDie、pCores、pYard、pKid0、pKid0ArmDn、pKid0ArmUp、pKid1、pKid1ArmDn、pKid1ArmUp、pKid2、pKid2ArmDn、pKid2ArmUp、pKid3、pKid3ArmDn、pKid3ArmUp、pKid4、pKid4ArmDn、pKid4ArmUp
- actions：pCoreGlow0、pCoreGlow1、pCoreGlow2、pCoreGlow3、pCoreGlow4
- anchors：pDie、pL2、pKid、pKidB
- info.P：{"X":300,"Z":-7.5,"GZ":9.4,"nCores":1536,"nKids":48,"CAM":{"x":300,"y":0,"z":2,"d":40,"elev":60}}

## q｜s5 對照
- layers：qFloor、qDie、qCores、qQ0、qQ1、qQ2、qQ3、qQ4、qQ5、qQ6、qQ7、qPile、qPL0、qPL1、qPL2、qPL3、qPL4、qPL5、qPL6、qPL7、qPL8、qPL9、qPR0、qPR1、qPR2、qPR3、qPR4、qPR5、qPR6、qPR7、qPR8、qPR9、qSweep
- actions：qCore0Glow、qCore1Glow、qCore2Glow、qCore3Glow、qCoreGlow
- anchors：qL、qR
- info.Q：{"X":400,"QL":396.2,"QR":403.8,"QQ":8,"QQZ0":2.1,"QQS":0.68,"CAM":{"x":400,"y":0,"z":1,"d":34,"elev":55}}

## r｜s6 加速卡爆炸＋s7 多相供電
- layers：rFloor、rBack、rPcb、rPkg、rLid、rTim、rCold、rOlCold、rOlTim、rOlLid、rOlPkg、rOlPcb、rOlBack
- actions：rHiCool、rHiCold、rHiTim、rHiLid、rHiPkg、rHiPcb、rHiBack、rFeed、rIndAll、rPh0、rPh1、rPh2、rPh3、rCapOn、rBusy、rDieHot
- anchors：rInd、rIndL、rDie、rCold
- info.R：{"X":500,"RXP":{"rPcb":0.9,"rPkg":1.8,"rLid":2.7,"rTim":3.4,"rCold":4.2},"PK0":0.52,"CAM":{"x":500,"y":2.5,"z":0,"d":34,"elev":30}}

## u｜s6 2.5D 封裝爆炸
- layers：uFloor、uBall、uSub、uInt、uDie、uH0、uH1、uH2、uH3、uH4、uH5、uH6、uH7、uH8、uOlDie、uOlH0、uOlH1、uOlH2、uOlH3、uOlH4、uOlH5、uOlH6、uOlH7、uOlH8、uOlInt、uOlSub、uOlBall
- actions：uHiDie、uHiInt、uHiSub、uHiBall、uHiDram、uHiBase、uHiHbm、uCoreGlow0、uCoreGlow1、uCoreGlow2、uCoreGlow3、uRdlGlow、uFlowRd0、uFlowWr0、uFlowRd1、uFlowWr1、uFlowRd2、uFlowWr2、uFlowRd3、uFlowWr3
- anchors：uHbm、uInt、uDie
- info.U：{"X":600,"UXP":{"uSub":0.5,"uInt":1.3,"uDie":2.3,"uH":2.3,"uHk":0.15},"IP1":1.5,"DI1":2.3,"HTOP":2.4,"CAM":{"x":600,"y":2.5,"z":0,"d":30,"elev":30}}

## v｜s7 液冷冷板剖面
- layers：vFloor、vPkg、vCold、vW0、vW1、vW2、vW3、vW4、vW5、vPipe、vCdu
- actions：vFlowSup、vFlowDn、vFlowCh0、vFlowCh1、vFlowCh2、vFlowUp、vFlowRet、vHeat、vDieHot、vHeatOut、vCduCool
- anchors：vRet、vCh、vCdu
- info.V：{"X":700,"CDUX":705.6,"PY":2.9}

## x｜s8 機櫃間光纖
- layers：xFloor、xRackA、xRackB、xLed、xFib、xTray
- actions：xLedBlink、xLight、xTxOn、xRxOn
- anchors：xFib、xTx
- info.X：{"X":800,"XA":796.6,"XB":803.4,"TRY":8.2,"FZ":1.85}

## y｜s10 機房冷熱通道
- layers：yFloor、yRow1、yRow2、yRow3、yRet
- actions：yOn10、yOn11、yOn12、yOn13、yOn14、yGrab1、yOn20、yOn21、yOn22、yOn23、yOn24、yGrab2、yOn30、yOn31、yOn32、yOn33、yOn34、yGrab3、yC1a、yC1b、yH1a、yH1b、yC2a、yC2b、yH2
- anchors：yRow3、yRet
- info.Y：{"X":1000,"RHY":3.4,"YAW":-35}

## w｜s8–s9 訂製晶片＋設計稿
- layers：wFloor、wCore、wPhy、wCutB、wCutL、wCutR、wCutOB、wCutOL、wCutOR、wCutLn、wGhost、wPkg、wHbmL、wHbmR、wBp0、wBp1、wBp2、wBp3
- actions：wCutWarn、wAiOn、wPhyOn、wFlash、wFlowRd0、wFlowRd1、wFlowRd2、wFlowRd3、wFlowWr0、wFlowWr1、wFlowWr2、wFlowWr3、wTurn
- anchors：wCut、wCore、wBp
- info.W：{"X":900,"KX0":3.8,"KZ0":-2.6,"KZ1":0.8,"GX":4.6,"GZ0":-4.6,"WPK":0.34,"BPY":1.9}

