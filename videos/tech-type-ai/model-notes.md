# tech-type-ai model 速查（gen-model.mjs 產生，勿手改）

零件 310、層 63、動作 55、錨點 15。

## k｜s1 開場
- layers：kFloor、kCard、kPhone
- actions：kFanSpinL、kFanSpinR、kAirInL、kAirOutL、kAirInR、kAirOutR、kSocGlow
- anchors：kCard、kFan、kPhone
- info.K：{"X":0,"CX":1.5,"CY":5.2,"PH":[-4.3,10.4,-1.5],"CAM":{"x":1.5,"y":5.2,"z":0,"d":30,"elev":6}}

## m｜s2 乘加
- layers：mFloor、mBoard、mMat、mGrid
- actions：mHit00、mC00On、mHit01、mC01On、mHit02、mC02On、mHit03、mC03On、mHit10、mC10On、mHit11、mC11On、mHit12、mC12On、mHit13、mC13On、mHit20、mC20On、mHit21、mC21On、mHit22、mC22On、mHit23、mC23On、mHit30、mC30On、mHit31、mC31On、mHit32、mC32On、mHit33、mC33On、mGridGlowA、mGridGlowB
- anchors：mA、mC、mGrid
- info.M：{"X":100,"Y":7,"CAM":{"x":100,"y":7,"z":0,"d":24,"elev":4}}

## n｜s3 CPU
- layers：nFloor、nDie、nProf、nProfArmDn、nProfArmUp、nQ0、nQ1、nQ2、nQ3、nQ4、nQ5、nQ6、nQ7、nQ8、nQ9
- actions：nCore0Glow、nCore1Glow、nCore2Glow、nCore3Glow、nCore4Glow、nCore5Glow、nCore6Glow、nCore7Glow
- anchors：nCore、nL3、nQueue、nProf
- info.N：{"X":200,"NQ":10,"NQZ0":8.3,"NQS":1.15,"CORES":["nCore0","nCore1","nCore2","nCore3","nCore4","nCore5","nCore6","nCore7"],"CAM":{"x":200,"y":0,"z":2,"d":30,"elev":50}}

## p｜s4 GPU＋操場
- layers：pFloor、pDie、pCores、pYard、pKid、pKidArmDn、pKidArmUp
- actions：pCoreGlow
- anchors：pDie、pL2、pKid
- info.P：{"X":300,"Z":-7.5,"GZ":7.6,"nCores":1536,"nKids":50,"CAM":{"x":300,"y":0,"z":2,"d":40,"elev":60}}

## q｜s5 對照
- layers：qFloor、qDie、qCores、qQ0、qQ1、qQ2、qQ3、qQ4、qQ5、qQ6、qQ7、qQ8、qQ9、qPile、qPL0、qPL1、qPL2、qPL3、qPL4、qPL5、qPL6、qPL7、qPL8、qPL9、qPR0、qPR1、qPR2、qPR3、qPR4、qPR5、qPR6、qPR7、qPR8、qPR9
- actions：qCore0Glow、qCore1Glow、qCore2Glow、qCore3Glow、qCoreGlow
- anchors：qL、qR
- info.Q：{"X":400,"QL":395.8,"QR":404.2,"QQ":10,"QQZ0":2.4,"QQS":0.9,"CAM":{"x":400,"y":0,"z":1,"d":34,"elev":55}}

