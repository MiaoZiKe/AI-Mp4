# tech-ic-massprod model 速查（gen-model.mjs 產生，勿手改）

零件 1721、層 215、動作 118、錨點 87。站別前綴：a=s1 b=s2 c=s3 d=s4 f=s5 e=s6（STA 正則 ^{pre}[A-Z0-9]）。
鏡頭建議（info.<站>.CAM：x, y, z, d, elev）；rotate 角度型動作的移動時間＝run 的 ramp 幀數（預設 THEME_3D.ops.ramp），開車、飛檔案建議 ramp 24–45。

## k｜IC-9 鉤子晶圓（x 600）
- layers：kFloor、kWafer、kStand、kChip、kPass
- actions：kPassGlow（閃 0.6Hz）、kScan（dot 流）、kScan2（dot 流）
- anchors：kChip、kWafer
- info.K：{"X":600,"WAFER":[600,9.8,-5,8.2],"CHIP":[600,2.25,3],"CAM":{"x":600,"y":3,"z":0,"d":14,"elev":12}}

## l｜IC-9 曝光機（x 660）
- layers：lFloor、lBase、lStage、lPins、lWafA、lExpA0、lExpA1、lExpA2、lExpA3、lExpA4、lExpA5、lWafB、lExpB0、lExpB1、lExpB2、lExpB3、lExpB4、lExpB5、lForkA、lForkB、lXfer、lPodIn、lPodOut、lFrame、lLens、lMask、lSrc、lCab、lCabX、lBeam、lSpot、lRayX、lRaySpot
- actions：lPhoton（dot 流）、lSpotGlow（閃 3Hz）、lRayFlow（dot 流）、lRayFlowL（dot 流）、lRayFlowR（dot 流）、lSrcBlink（閃 2Hz）、lMaskScan（vibrate）、lLensGlow（閃 1.5Hz）
- anchors：lSrc、lMask、lLens、lStage、lPodIn、lPodOut、lBeam
- info.L：{"X":660,"WY":2.62,"WY2":2.92,"WR":3,"DS":0.6,"CELLS":[[-0.6,-0.3],[0,-0.3],[0.6,-0.3],[0.6,0.3],[0,0.3],[-0.6,0.3]],"PODX":10.2,"EXPLODE":{"lSrc":7.6,"lMask":3.6,"lLens":2.2},"CAM":{"x":660,"y":8,"z":0,"d":50,"elev":18}}

## m｜IC-9 蝕刻腔（x 682）
- layers：mPed、mPump、mChuck、mBody、mLid、mQtz、mRF、mRFx、mPlasma、mIon、mMini、mMiniBeam
- actions：mPJit0（vibrate）、mPJit1（vibrate）、mPJit2（vibrate）、mPJit3（vibrate）、mPJit4（vibrate）、mPJit5（vibrate）、mPFlick（閃 4Hz）、mIon0（dot 流）、mIon1（dot 流）、mIon2（dot 流）、mIon3（dot 流）、mIon4（dot 流）、mIon5（dot 流）、mIon6（dot 流）、mIon7（dot 流）、mMiniGlow（閃 3Hz）
- anchors：mLid、mQtz、mBody、mPump、mRF、mChuck、mPlasma
- info.M：{"MX":682,"NX":691.2,"EXPLODE":{"lidA":2,"lidB":2.6,"qtzB":1,"body":1.6},"OHT":{"TY":11.2,"TZ0":-7.8,"TZ1":-6.2,"TX0":648,"TX1":702,"CARS":[[652,-6.2],[664,-6.2],[690,-7.8],[676,-7.8]]}}

## n｜IC-9 清洗站（x 691.2）
- layers：nBase、nSpin
- actions：nRot（轉 0.9 rps）、nWaterGlow（閃 1.5Hz）、nStream（liquid 流）、nFilm0（liquid 流）、nDrop0（dot 流）、nFilm1（liquid 流）、nDrop1（dot 流）、nFilm2（liquid 流）、nDrop2（dot 流）、nFilm3（liquid 流）、nDrop3（dot 流）
- anchors：nSpin
- info.N：undefined

## o｜IC-9 FFU／OHT（x 688）
- layers：oFFU、oFloor、oDuct、oOHT、oCar0、oCar1、oCar2、oCar3、oCnt、oCntOn0、oCntOn1、oCntOn2、oCntOn3、oCntOn4、oCntOn5
- actions：oAir0（dot 流）、oAirF0（arrow 流）、oAir1（dot 流）、oAirF1（arrow 流）、oAir2（dot 流）、oAirF2（arrow 流）、oAir3（dot 流）、oAirF3（arrow 流）、oRet（arrow 流）
- anchors：oFFU
- info.O：undefined

## p｜IC-9 晶圓測試站（x 728）
- layers：pFloor、pBase、pChuck、pFrame、pNeedle、pPCB、pStiff、pTester、pOkOff、pOk、pTHead
- actions：pMeterSwing（轉到 -40° hold）、pScrBlink（閃 2Hz）、pStiffGlow（閃 1.5Hz）、pNdlGlow（閃 1.5Hz）、pPogoGlow（閃 1.5Hz）、pOkGlow（穩亮）、pCurA（dot 流）、pCurB（dot 流）、pCurC（dot 流）
- anchors：pStiff、pPCB、pNeedle、pChuck
- info.P：{"X":728,"NT":2.75,"PCY":2.26,"GAP":0.45,"EXPLODE":{"pStiff":3.3,"pPCB":2.5,"pNeedle":1}}

## r｜IC-9 九關流程軌道（x 760）
- layers：rFloor、rBase、rLit、rLitS、rFoupL、rFoup、rCrate、rSvc、rBelt
- actions：rWinGlow（閃 1.2Hz）、rSignGlow（閃 1Hz）、rLitGlow（閃 1.2Hz）、rLitSGlow（閃 1.2Hz）、rConv（arrow 流）、rRun（dot 流）、rIn（arrow 流）、rOut（dot 流）
- anchors：rSvc、rFoup
- info.R：{"X":760,"PADS":[[757.4,-2.6],[760,-2.6],[762.6,-2.6],[762.6,0],[760,0],[757.4,0],[757.4,2.6],[760,2.6]],"STEP":2.6,"SVX":765.8,"SVZ":0.9,"SVW":1.55,"DOORX":765.3,"CAM":{"x":762,"y":2,"z":0,"d":34,"elev":40}}

## t｜IC-9 手機爆炸（x 800）
- layers：tCase、tBoard、tSoC、tBatt、tScreen、tScrOn
- actions：tSoCGlow（閃 1.6Hz）、tDotGlow（閃 1.4Hz）
- anchors：tScreen、tSoC、tBatt、tBoard
- info.T：{"X":800,"EXPLODE":{"tScreen":{"dy":2.4,"dz":-3.4},"tScrOn":{"dy":2.4,"dz":-3.4},"tBatt":{"dy":0.9,"dx":3.8},"tBoard":{"dy":0.8},"tSoC":{"dy":0.8}}}

## j｜IC-8 測試板（x 540）
- layers：jFloor、jBoard、jPogo、jBoardBot、jBoardTop、jSockLid、jChip、jPow、jLedOff、jLedOnA、jLedOnB、jScreen、jSim、jReal、jDiff、jPrZ、jPrO、jBga、jTopChip、jLine、jProbe、jSheet、jBack、jV0、jV1、jV2、jGate、jGateOk
- actions：jPowFlow（dot 流）、jRetFlowA（dot 流）、jRetFlowB（dot 流）、jDecFlowL（dot 流）、jDecFlowR（dot 流）、jSigFlow（dot 流）、jWaveSim（trace）、jWaveReal（trace）、jScanFlow（dot 流）、jDiffBlink（閃 1.2Hz）、jLineFlow（arrow 流）、jBackFlow（dot 流）、jGateGlow（穩亮）
- anchors：jBoard、jBoardTop、jBoardBot、jSockLid、jTp、jDec、jChip、jSup、jTerm、jLed、jBga、jTopChip、jLine、jScope、jCh1、jCh2、jSock、jTrig、jSim、jDiff、jSheet、jV1、jGate
- info.J：{"X":540,"CAM":{"x":540,"y":3.5,"z":0,"d":62,"elev":32}}

## h｜s1/s4 花錢（x 360）
- layers：hFloor、hGhost、hCoin0、hCoin1、hCoin2、hCoin3、hCoin4
- actions：
- anchors：hGhost、hCoin4
- info.H：{"X":360,"GHOST":[367,0],"COIN":[347,360],"CAM":{"x":358,"y":3.2,"z":0,"d":62,"elev":34}}

## g｜s3 光罩（x 420）
- layers：gFloor、gTray、gP0、gP1、gP2、gP3、gP4、gP5
- actions：
- anchors：gP5、gTray
- info.G：{"X":420,"TRAY":[421.5,-3],"CAM":{"x":423,"y":4.6,"z":0,"d":62,"elev":28}}

## i｜s5 拼團（x 480）
- layers：iFloor、iPlate、iD0、iD1、iD2、iD3、iFull、iSh0、iSh1、iSh2、iSh3
- actions：
- anchors：iPlate、iFull、iShare
- info.I：{"X":480,"PLATE":[483,-3],"FULL":[471,1.2],"CAM":{"x":479,"y":4.6,"z":0,"d":66,"elev":28}}

## a｜s1 鉤子（x 0）
- layers：aFloor、aChip、aCity、aWire、aStamp、aForm
- actions：aWireGlow（穩亮）、aSig0（dot 流）、aSig1（dot 流）、aSig2（dot 流）、aStampPulse（閃 0.6Hz）
- anchors：aChip、aStamp、aForm
- info.A：{"X":0,"CHIP":[0,0],"DH":8,"TOP":1.07,"STAMP":[-4.6,4.9,-11.2],"STAMP_DROP_DY":6,"FORM":{"x":6.6,"fx":5.2,"ys":[6.95,5.7,4.45,3.2],"z":-11.07},"CAM":{"x":0,"y":3,"z":-2,"d":64,"elev":40}}

## b｜s2 簽核四項（x 60）
- layers：bFloor、bTime、bTimeOn、bTimeOk、bTimeLate、bTimeCar、bPow、bPowOn、bPowOk、bGap、bGapOn、bGapOk、bGapRuler、bMatch、bMatchOn、bMatchOk、bMatchOver
- actions：bTimeDrive（平移 hold（SLIDE））、bTimePulse（dot 流）、bTimeOnGlow（穩亮）、bTimeOkGlow（穩亮）、bTimeLateBlink（閃 1.5Hz）、bPowNeedle（轉到 -45° hold）、bPowWobble（擺 ±4°）、bPowOnGlow（穩亮）、bPowOkGlow（穩亮）、bGapOnGlow（穩亮）、bGapOkGlow（穩亮）、bMatchSlide（平移 hold（SLIDE））、bMatchOnGlow（穩亮）、bMatchOkGlow（穩亮）
- anchors：bTime、bTimeCar、bPow、bGap、bMatch
- info.B：{"X":60,"CX":[50.1,56.7,63.3,69.9],"LAMP":{"dx":1.9,"y":5.4,"z":-2.3},"TIME":{"cx":50.1,"car":[48.1,0.6,0.6],"carDX":2.4,"gateX":51.2},"POW":{"cx":56.7,"gauge":[56,2.65,-0.8],"restDeg":175,"okDeg":130,"green":[100,160]},"GAP":{"cx":63.3,"lines":[-0.2,1.2],"ruler":[62.4,0.7,0.5]},"MATCH":{"cx":69.9,"left":[68.1,2.4,-0.6],"right":[70.5,2.4,-0.6],"slideDX":2.4},"CAM":{"x":60,"y":2.5,"z":0,"d":64,"elev":34}}

## c｜s3 驗屋（x 120）
- layers：cFloor、cHouse、cBar、cBoard、cTick0、cTick1、cTick2、cTick3、cTick4、cCross4、cSign
- actions：cBarLower（轉到 90°，until 後轉回）、cBarBlink（閃 1.5Hz）、cCrossBlink（閃 1Hz）、cTickGlow（穩亮）
- anchors：cHouse、cBar、cBoard、cCross4、cSign
- info.C：{"X":120,"HOUSE":{"x":[107,117],"z":[-3.5,2.5],"wallY":4.6,"peakY":7.3,"door":[112,2.5]},"BAR":{"pivot":[113.7,2,4.3],"len":3.6,"lowered":[110.1,113.7]},"BOARD":{"x":127,"fx":125.25,"ys":[9.463,7.9,6.338,4.775,3.213],"z":-0.87,"top":11.4,"sign":[128.6,1.7]},"CAM":{"x":118.3,"y":4.5,"z":0,"d":64,"elev":36}}

## d｜s4 檢修孔（x 180）
- layers：dFloor、dWall、dHatchIn、dLid、dProbe、dBeam、dChip、dTest、dLead、dTap、dTapNeedle、dTapOk
- actions：dLidOpen（轉到 -80°，until 後轉回）、dProbeIn（轉到 -4.589°，until 後轉回）、dProbeLight（穩亮）、dTestGlow（閃 0.5Hz）、dTapSig（dot 流）、dTapOkGlow（穩亮）
- anchors：dWall、dHatch、dProbe、dChip、dTest、dTap
- info.D：{"X":180,"WALL":[167,178,10],"HATCH":{"c":[172.5,5.2],"half":2,"zFront":-1,"back":-5.5},"LID_PIVOT":[170.5,5.2,-0.92],"PROBE":{"x":173,"y":5.2,"tipOut":0.6,"tipIn":-2.6},"CHIP":{"c":[187,0],"sub":5.5,"die":4.4,"top":0.75},"TEST":[189,2.2],"TAP":[189,0.75,8.2],"CAM":{"x":179.7,"y":3.5,"z":0,"d":64,"elev":42},"CAM_WALL":{"x":172.5,"y":4.5,"z":0,"d":62,"elev":32},"CAM_CHIP":{"x":187,"y":1,"z":2,"d":62,"elev":52}}

## f｜s5 先後（x 240）
- layers：fFloor、fRoute、fSt0、fSt1、fSt2、fSt3、fTest0、fTest1、fTest2
- actions：fFlow（arrow 流）、fTest0Glow（穩亮）、fTest1Glow（穩亮）、fTest2Glow（穩亮）
- anchors：fRoute、fSt0、fSt3、fTest0、fTest1、fTest2
- info.F：{"X":240,"STATIONS":[229.5,236.5,243.5,250.5],"ORDER":["藍圖","電路圖","驗收","交件"],"TEST_X":[233,240,247],"TEST_Y":4.6,"CAM":{"x":240,"y":2.5,"z":0,"d":64,"elev":34}}

## e｜s6 收尾（x 300）
- layers：eFloor、eForm、eTick0、eTick1、eTick2、eTick3、eFormOk、eSeal、ePad、eFile、eChute、eFab、eFabLit
- actions：eTickGlow（穩亮）、eFormOkGlow（穩亮）、eFileFly（平移 hold（SLIDE））、eChuteFlow（arrow 流）、eFabGlow（穩亮）、eSmoke（dot 流（free））
- anchors：eForm、eSeal、eFile、eFab
- info.E：{"X":300,"FORM":{"x":290,"fx":288.46,"ys":[7.035,5.66,4.285,2.91],"z":-1.87,"top":8.74},"SEAL":[291.4,1.6],"FILE":{"from":[295,1,1],"to":[305.2,1,1],"arcTop":0.965},"CHUTE":[296.1,304],"FAB":{"x":[306.6,313],"z":[-5,2.5],"h":5,"chimney":[308.4,10.5,-3.4]},"CAM":{"x":300,"y":3.5,"z":0,"d":66,"elev":34}}

## 用法提示
- 預設全部可見；要逐步出現的層（燈號 On/Ok/Late、勾、叉、章、測試方塊、光束、探針…）在 genscript 先 hid 再 pop。
- a：aStamp 用 drop(dy=info.A.STAMP_DROP_DY)；aForm pop。aSig0–2＋aWireGlow 讓電路板在動。
- b：四站 bTime/bPow/bGap/bMatch 可逐個 pop；bTimeLate 與 bTimeOk 疊在同一燈座（hide 切換，遲到＝bTimeLate＋bTimeLateBlink，準時＝bTimeOk＋bTimeOkGlow）；bTimeDrive 把小車開到終點（+info.B.TIME.carDX）；bPowNeedle 指針轉進綠區；bMatchSlide 把 bMatchOver 從藍圖滑到電路圖上；bGapRuler pop 量尺。
- c：cTick0–3 依序 pop、cCross4 先出現（cCrossBlink）＋cBar 出現＋cBarLower 放下（until＝升起）；之後 hide cCross4、pop cTick4、cSign 蓋章（drop）。
- d：dLidOpen 開蓋（until 後關回）；dProbeIn 探桿伸入 3.2（until 後退出），伸入後 pop dBeam＋dProbeLight；右半 dTestGlow、dTapSig 沿虛線跑；dTapNeedle 可 drop、dTapOk pop＋dTapOkGlow。
- f：fTest0/1/2 三個位置完全同款（同大小、同亮度），一次只 pop 一個（或依序換），不要用箭頭或推鏡強調其中一個；fFlow 是整條路線的方向，不屬於任何一個位置。
- e：eTick0–3＋eFormOk 全綠、eSeal drop 蓋章；eFileFly 拱形飛到碼頭（hold）、eChuteFlow 箭頭；到達後 pop eFabLit＋eFabGlow，eSmoke 煙。
