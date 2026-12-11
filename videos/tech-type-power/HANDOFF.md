# tech-type-power（T-3 電源管理晶片）交接
> 各段只寫自己的小節；主控合併三段時整理成總表。

## A＋B 段（s1–s3）
- 分支：ai-mp4 `claude/tech-type-power-ab`（rebase 在 e172b5f：第 1 抽配音時間軸 65.50 秒之上）。只改 `seg/ab.mjs`、`seg/ab.py`、`src/components/three/power/AB.tsx`（＋重產的 model.json／model-notes.md／script.json）。
- 配音時間軸：s1 0–133（prev@10 grab@27 volt@63）、s2 118–329（batt@134 one@169 cpu@202 diff@275）、s3 314–508（bld@336 tank@367 home@425 down@447）。時間軸已是配音版，所以只跑 `run-v8.sh gen`，**不要再跑 silent**（會蓋掉配音時間軸）。
- s1 開場（站 a，x 0）：照 T-2 s10 機房（三排×5 櫃×8 層加速卡、冷熱通道氣流、YAWST −35°），第 0 幀亮條已全亮＋氣流在流＋大字「電壓怎麼穩住？」（kicker「接上集：AI 晶片」）；grab 三排白光急閃（每排晚 2 幀）。2D 卡 `tpw-ab-volt`＝T-2 ta-volt 同款類比電壓表（無數字、低／高、綠區＝穩定），第 0 幀指針就在抖，grab 大掉再阻尼回擺，volt 打問號。整幕 1 鏡慢推，無標籤。
- s2 多種電壓（站 b，x 100）：手機橫放拆開（背蓋＋電池＋主機板，螢幕翻到前方平放＋排線）。電壓帶＝立在板上的半透明琥珀牆：高度＝電壓、厚度＝電流（電池最高→電源管理晶片→處理器最低最粗、螢幕高、相機中，無數字）。batt 電池帶出現＋電流小點（電池往外）＋電源管理晶片自己的接地；cpu、cpu+22、cpu+42 依念稿順序長出三路，各自零件發亮、藍色接地線小點流回電池負極（迴路閉合，沒有接地就不流）。標籤 2 張：「電池只有一種電壓」→「高度＝電壓各不同」（指相機那一道）。2D 卡 `tpw-ab-rails` 同拍長出四根對照柱（柱高＝電壓、柱寬＝電流）。仰角 30→33°、1 鏡。
- s3 水塔（站 c，x 200）：大樓正面剖開三層＋屋頂半透明水塔（看得到水位）。水：水塔→出水管→左牆立管往下→各層橫管→減壓閥（黃銅）→水龍頭往下流進洗手台（加速度下落），只往下／往旁邊，不往上。每層兩顆 3D 壓力表：減壓前越低樓層偏右越多（水柱越高），減壓後三層同樣偏左（低）；tank+12 起由頂樓往下依序到水，tank+29 全迴路完成（到換幕 >1.5 秒）；down 前後減壓閥亮。標籤「水塔水壓很大」→「水靠重力往下流」（指屋頂出水管）。2D 卡 `tpw-ab-prv`：管線左→右、減壓前表到紅區（高）、減壓閥、減壓後表到綠區（低）、水龍頭穩定出水，down 出「先減壓」箭頭。管線 flow 名稱 `cRiserPipe`、`cBr0–2Pipe`（--pipes 會查）。
- 出處：s2「Analog Devices 產品文件、示意動畫」，s3「美國 PNNL 給水壓力指南、示意動畫」，s1 無。
- 鏡位可用環境變數試（AY0/AD0…、BX0/BY0/BD0/BE0…、CX0/CY0/CD0/CE0…、標籤位置 BL1X…），預設值即定案；改了要重跑 label-object-check 與 --gap。
- 關卡（本機＋Actions 都 0）：hook-gate 過、validate 0 error、layout-check 0 error（步調：s1 1 鏡、s2 1 鏡＋2 標籤、s3 1 鏡＋2 標籤，皆 ≥2.0 秒）、card-overlap 0／0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過。
- 抽幀：Actions run 48742742307（r1，sha 19f7251）→ out-preview/tech-type-power/ab/r1；r2 見下。
