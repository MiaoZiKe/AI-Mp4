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
- 抽幀：r1 run 48742742307（sha 19f7251）→ out-preview/tech-type-power/ab/r1；r3 定稿 run 48744569271（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48744569271，sha 3d2e8fa 核對相符，Actions 關卡 0 個 ✖）→ out-preview/tech-type-power/ab/r3/frames（f0、45、125、150、190、215、235、260、290、320、345、370、400、430、460、500＋sheet.png）。
- r1→r3 自查修：s2 原本俯角 50° 看不出電壓帶高度、下半空 → 仰角 30–33°、電壓帶加高 1.45 倍、加 2D 對照柱卡；電池貼紙發亮像白方塊 → 只亮正極片；s3 卡片減壓後指針改到綠區更深處。
- 待審疑點：s2 螢幕翻到前方平放面積大、亮起後偏淺藍；s3 3D 壓力表在縮圖上小（主要靠下方 2D 卡讀前高後低），3D 半透明管偏淡、主要看藍色水點；s2 開頭 10 幀鉤子大字還在淡出（與 T-2 s2 同做法）。
- 注意：Actions 同 slug 只留最新一個排隊，r2 兩次被別段擠掉（cancelled），觸發前要等佇列空。
- AB r1 雙審（chk/AB-art.md 視覺 必改 1–8、chk/AB-mech.md 結構 必改 1–6）一次修（aa4aeb7、d8180ae、本 commit）：
  - s1 空氣：粒子不做深度遮擋 → 只畫看得到的段（前排冷通道 C1 地板往上吸進第 1 排正面；兩條熱通道只畫機櫃頂以上往回風口那段），C2 與熱通道下半段拿掉；藍點不再落在第 2 排排氣面、橘點不落進風面。
  - s1 鉤子大字：s2 的 zoom（hookOut）改 s2:start-20＝s1 念完後才淡、換幕前 0.3 秒以上淡完（f112 起已無大字）。
  - s2：螢幕改「翻起立在機身後方」當深色背景（原本前方平放面積太大）；電源管理晶片旁補 2 顆電感＋3 顆電容；電池上加白色＋／−；電壓帶不排「電池最高」：螢幕略高於電池（常由電池升壓）、相機中、處理器最低最粗；佈線重排：正極 電池→晶片 往右，處理器往右、相機繞前方到右後、螢幕往後；接地全走板子後緣到負極片、不碰正極帶；處理器／相機接地穿過螢幕那道帶處開「跨線橋」（帶的下緣斷開，電路板不同層，兩線不相接）。標籤改放手機下方（上方是螢幕）。對照卡柱高同步改、柱名念到才出現。
  - s3：改兩層樓＋水塔，鏡頭拉近到 7 成寬；水塔水實心（不透明 0.9）＋亮藍水面線，tank 只亮水面線（整桶亮會洗白）；管線改深灰藍 0.62；3D 壓力表放大 1.8 倍掛在橫管下方（減壓前 下層 −70°／上層 −52°，減壓後兩層 +52°）；開場 start+6 立管就有水、bld 起由上往下到各層與水龍頭，2D 卡指針同拍（bld+4／bld+10）。
  - 出處：s2「Analog Devices《MAX8588 智慧型手機 PMIC》、示意動畫」（research 來源 A 產品頁原標題縮短，無年份）；s3「美國 PNNL《Service Water Pressure》、示意動畫」（原標題，年份未取得）。
  - f500 歸屬：配音時間軸 s3 314–508、s4 493–664，493–507 是換幕重疊區，s4（C＋D 段）的鏡頭、站別 d、標籤「減壓閥＝晶片」都從 s4:start＝493 起；本段大樓顯示到 s4:start。黃方塊與 s4 標籤屬 C＋D 段，要延後或做過場請 C＋D 改（本段範圍內大樓沒有提早消失）。
  - 關卡（d8180ae 起本機＋Actions）：hook-gate 過、validate 0、layout-check 0、card-overlap 0、label-object-check 全片 0／0／0、--gap 0、--pipes 0。抽幀 r5 run 48749190918（sha d8180ae）→ out-preview/tech-type-power/ab/r5。
- AB r2（視覺 s2 剩 A、B；結構 r2 全過）修（90e619c、56653b1、本 commit）：
  - 新檢查 `videos/tech-type-power/subject-check.mjs`（#153，s2「螢幕搶過主板」r1、r2 連兩輪退）：A 主體佔比＝主體層（bMain／bRail*／bGnd）投影框聯集 ÷ 全部 3D 物件層框聯集（裁到 y190～2D 卡或字幕卡上緣），<50% 連續 ≥15 幀＝error；B 陪襯搶眼（`--frames <抽幀資料夾>` 才跑）：陪襯層（螢幕背板）框扣掉主體框後的平均亮度＞主體框＝error，略過近白中性底色。Actions 會自動跑 A。
    校準：f29709b（r2 被退版）A 最低 10% 判不過、B 用 r6 抽幀 f235／f260／f300 螢幕比主體亮判不過；本版 A 最低 71%、B 用 r8 抽幀 6 張全過。
  - s2：主板與板上零件獨立成 bMain 層；鏡頭拉近主板（主板＋電壓帶約七成），電池、機殼左右裁出畫面；螢幕背板改成背景層（bScrBg／bUiBg，id 結尾 Bg＝各檢查當背景），亮起只亮一圈細邊框、UI 色塊調暗；標籤移到上方背板前；跨線橋兩側加金色貫孔小圓點（結構 r2 建議）。
  - 2D 對照卡：開頭先有電池柱虛線空位＋「電池」柱名，圖例跟電池柱同時出現（不再只露圖例與橫線）。
  - 已知：拉近後螢幕背板上緣伸到頁首後方（被頁首蓋住），背景層、不算主素材。
  - 關卡全 0（含 subject-check）；抽幀 r8 run 48753026985（sha 56653b1）→ out-preview/tech-type-power/ab/r8（f112、120、125、150、190、235、260、270、300）。

## C＋D 段（s4–s5）
- 分支 `claude/tech-type-power-cd`（從 e172b5f，配音第 1 抽時間軸 65.50 秒）；檔案 seg/cd.mjs、seg/cd.py、src/components/three/power/CD.tsx、objects.md（手機／封裝／降壓三列）。
- 時間（s4 493–664：pmic@508 valve@558 board@609；s5 649–899：sw@677 mhz@718 lc@764 ok@834；s6 起 884）：
  - 六點③要「手機 3 組＋封裝 2 組各 ≥2 秒＋拆開、組回各停 ≥1 秒」≈400 幀，s4 只有 171 幀，所以手機跨進 s5 約 30 幀、封裝放在 s5（「裡面的開關」＝晶粒功率開關區）。
  - s4 一鏡：手機 start 起拆開 → 外殼組 start+4～+64、電池 +64～+124、主機板 +124～+184（零件表卡 tpw-cd-xpl 同拍、3D 高亮＋描邊）→ +184 組回 → 合體停到 PSW＝s6:start−164（約 1.1 秒）；標籤「電源管理晶片」主機板組 60 幀。
  - s5 一鏡：PSW 切封裝 → 拆開 → 上層（封膠＋晶粒）PSW+4～+64 → 底座（凸塊＋載板＋錫球）PSW+64～s6:start−40 → 組回、合體停 1.0 秒到換幕；2 張標籤各 ≥60 幀。
  - 2D 卡 tpw-cd-buck（y1016 h380）s5:start+30 起：sw 開關閃框 → mhz 兩相交替（每相 12 幀、同時只開一個）＋電流小點（以切換點為起點，共用段換相不跳）＋切換點方波 → mhz+20 晶片框淡橘＋「晶片→主機板→外殼」熱往外（3D 功率開關區同拍微熱）→ lc 電感、電容亮＋電感電流三角波（升降不反向）＋輸出平穩線 → ok 轉綠打勾「剛好又穩住」，之後不加新元素（ok→換幕 50 幀≈1.7 秒）。
- 3D 做法：零件先平躺建模，再 STAND() 轉直立（厚度軸朝鏡頭）＋YAWST 斜擺 50°，以中間層為中心沿厚度軸往前後拆開（組回與拆開整體置中）。理由：--gap 規則要 3D 上緣 ≤y478，平躺的手機／封裝組回後太扁一定判空。
- 鏡位環境變數可試（預設即定案）：D_X0/Y0/D0/E0、D_X1…、D_DUR、E_X0…、E_DUR、D_YAW、E_YAW、D_DG、E_DG、D_LX、E_LX、E_LX2。餘裕很小（封裝下緣 ≈1007／卡上緣 1016、手機上緣 ≈420），改了要重跑 label-object-check 與 --gap。
- 關卡（本機，配音時間軸）：hook-gate 過、validate 0 error、layout-check 0 error（s4 1 鏡／2 張標籤以下、s5 1 鏡／2 張）、label-object-check 0／0／0、--gap 0 段、--pipes 0；card-overlap 看 Actions（0 error）。
- 抽幀：r1 run 48743366569（sha 2cb0fb2）→ out-preview/tech-type-power/cd/r1；r2 run 48743790800（sha 454815f）→ cd/r2；r3 run 48744314657（sha 4d66841，card-overlap 0）→ cd/r3（f740–880，晶粒功率開關區橘、控制區藍可見）。
- 待審疑點：①高亮用 glowAC（同 T-2），封膠高亮時會變奶油色；②手機直立斜擺後主體寬約 60%、高約 600px，偏瘦長；③手機用 PMIC 多為晶圓級封裝，本片照分鏡畫覆晶 BGA（objects.md 已註明）；④「上百萬次」畫面以每相 12 幀示意（不寫頻率數字）。
- r4／r5（CD-art、CD-mech 退件一次修完，chk/ 兩檔已入庫）：
  - 手機拆開後直接切封裝（PSW＝s4:start+184），不在畫面上組回（直立合體寬只 13%；「組回停 ≥1 秒」在交辦屬 (b) 封裝）；手機放大 1.1 倍；念到「電源管理晶片」（pmic）晶片就閃＋標籤到 PSW。
  - 封裝：上層 PSW+2～+64、底座 +64～+124，組回後合體停約 2.3 秒（不放組名，鏡頭推近）；標籤「上層：封膠＋晶粒」第二行「橘＝功率開關、藍＝控制」、「凸塊＋載板＋錫球」。
  - 高亮：不跑發光（r4 抽幀 olC 發光仍染黃），只留原色＋橘描邊，其他組降到 55%；發熱只染功率開關區、無光暈，組回後停。
  - 電路卡改 y1032 h364（封裝與卡距 ≥24px）、標題「降壓電路圖」、sw+4 淡入上滑；開關符號放大、電容板加長、框內點深琥珀白描邊、斷口不畫點、電池＋號、兩個方向箭頭。
  - 出處：s4「Analog Devices《MAX8588》產品頁」、s5「TI《SLUP432》《SLVAED3》」（research.md 無年份）。
  - 抽幀 r4 run 48745907761（sha 15e6558）→ cd/r4；r5 run 48746207469（sha 3b55325，card-overlap 0）→ cd/r5（f496–884：零件保留原色、橘描邊可見）。f496 是 s3→s4 交疊，手機剛開始拆開、仍窄，屬轉場。
- r6（主控裁示：每個硬體都要組回）：手機 3 組標完（PRE＝s4:start+184）→ 組回 12 幀（錯開 3 幀，約 f692 合體）→ 停到 PSW＝s4:start+222（約 0.75 秒）再切封裝。
  - s4 改 2 鏡（pace 3 鏡／≥60 幀）：第 1 鏡 start 起拆開全景慢推（150 幀）；第 2 鏡 start+150 起先停在同一全景（每 2 幀一個同位置關鍵格＝同一鏡不動），start+178（組回前 6 幀）起 22 幀推近到電源管理晶片所在位置（組回中心，約 f690 推到位、手機寬約 49%、下緣 ≤y1346 不壓右下「示意動畫」、不出現整支瘦長全景），合體停到 PSW（72 幀）。
  - 電源管理晶片標籤、零件表卡到 PRE 收；降壓電路卡改在 PSW 淡入（推近時手機下緣到 y1408，卡若早進會壓手機）。
  - 封裝：PSW+2～+64 上層、+64～+124 底座、組回後合體停約 1.1 秒（約 f852→884）；上層「橘＝功率開關、藍＝控制」改用 legend 疊層（中文字型 28px，色塊取 3D 同一份色票 cdPswC／cdCtlC），跟上層標籤同時段；上層標籤第二行回到英文。
  - 抽幀 r6 run 48747072187（sha decacbd）→ cd/r6；r7 run 48747750701（sha 6bcb880，card-overlap 0）→ cd/r7（f496–884）。
- r8（CD-art r2、CD-mech r2 複審一次修完）：
  - 新檢查（#153，主體寬度連兩輪被退）：`node videos/tech-type-power/seg/cd-width-check.mjs`（12-11 合併時已搬成 `videos/tech-type-power/width-check.mjs`＋`width-entry.ts`、預設全片、Actions 自動跑；入口原 seg/cd-width-entry.ts，逐零件投影，不用整層外接框；3D 主體寬 <45% 且連續 ≥15 幀＝error；預設只查 s4～s6 開頭，--from／--to 可全片）。校準：r7（6bcb880）判出 688–718（31.7%，＝美編目測 32%）、850–883（39.6%）；修後 0 段。放在 seg/ 不自動跑（避免影響別段），要升成共用請主控搬到 videos/tech-type-power/*-check.*。
  - 手機改「長邊橫放直立」（STAND land 模式）＋斜擺 40°：拆開寬約 70%、組回推近後約 59%；電源管理晶片往下移（不在屏蔽罩正下方），標籤放手機下方（y930）引線往下指，念到「電源管理晶片」（pmic）才出現、到組回開始收。
  - 時間：組回 10 幀（約 f690 合體）→ PSW＝s4:start+214（停約 0.55 秒）；封裝上層標籤 PSW～+60、底座 +62～+122、組回 8 幀（約 f840 合體）→ 停 1.47 秒到換幕。
  - 卡區不留白：零件表卡到 PRE+13（f690），降壓電路卡同幀 8 幀淡入上滑（opacity 0→1）接手。
  - 電路卡：開關再放大 1.3 倍（上 ≈104×52、下 ≈56×88）、電容板 64px；熱改兩行字「晶片微熱／→主機板→外殼」；圖例字 34px。
  - 出處：s4「Analog Devices《MAX8588 High-Efficiency PMIC》」、s5「TI《Buck Converter Design Basics》（2026）、示意動畫」（TI SLUP432 標題經兩次網路查詢一致；validate 一行寬度上限，寫不下「Texas Instruments」全名與 AD 標題並列；出處是每幕一組，s5 開頭 f649–707 手機畫面掛的是 TI）。
  - 電池組時背蓋淡到 32%（電池在背蓋正後方）。抽幀 r8 run 48749568698（sha f0a4bfd）→ cd/r8；r9 run 48750226466（sha 1a6a029，card-overlap 0）→ cd/r9（f510、540、580、677、690、700、714、724、840、884）。
- r10（CD-art r3、CD-mech r3）：PSW 改回 s4:start+222（手機合體停約 0.75 秒）；封裝 ERE＝PSW+122（約 f848 合體，停約 1.2 秒）；晶片標籤只在主機板組（f617–677，外殼／電池組時晶片可能被背蓋擋）、晶片閃光仍從 pmic 起；
  降壓電路卡 PRE+7（約 f684）淡入、零件表卡同幀收；圖例字 40；s5 出處去掉「示意動畫」＝與 s4 同樣顯示「來源：」前綴；封裝鏡頭上移（f800 下緣約 982、距卡 50px）；research.md 第 41 行補 SLUP432 標題、年份、作者、核實日期。
- r11（主控：組回後停 ≥1.0 秒）：PSW＝s4:start+227。幀數算式（第 1 抽配音時間軸，s4 起 493、s5 起 649、s6 起 884）：
  手機 拆開 493–506；外殼組 497–557、電池 557–617、主機板 617–677（各 60）；組回 677 起 10 幀＋錯開 3 幀→約 f690 合體；停 690→720＝30 幀（1.0 秒）；
  封裝 PSW＝720：上層標籤 720–780、底座 782–842（各 60）；組回 842 起 8 幀＋錯開 3 幀→約 f852 合體；停 852→884＝32 幀（1.07 秒）；電路圖畫齊 ok@834→884＝50 幀（1.67 秒）。
  s4 鏡頭 493–643（150）、643–720（77）；s5 鏡頭 720–884（164）。抽幀 r10 run 48751089315（sha a4fd793）→ cd/r10；r11 run 48751581369（sha 8e02949，card-overlap 0）→ cd/r11（f540、620、684、690、700、719、724、800、852、884）。

## E＋F 段（s6–s10＋片尾卡）
- 分支 `claude/tech-type-power-ef`（從 claude/tech-type-power 83dadc1 開，已合併配音分支 claude/tech-type-power-voice e172b5f）；檔案只動 `seg/ef.mjs`、`seg/ef.py`、`src/components/three/power/EF.tsx`＋重產產出檔。
- 時間軸：配音版 65.50 秒（s6 884–1104、s7 1089–1341、s8 1326–1456、s9 1441–1658、s10 1643–1866、片尾卡 1851–1965）；動畫、標籤、卡片拍點全綁 cue。重跑用 `bash videos/tech-type-power/run-v8.sh gen`（不要跑 silent，會蓋掉配音時間軸）。
- 念稿 s6／s7 已是定稿字；s6 關鍵詞改「斷電」；出處：s6「Analog Devices 產品文件」、s7「科技新報」、s8「立錡官網」。
- 各幕：
  - s6 站 g（x 1000）：主機板左側電源管理晶片送一條電源軌（金）、處理器→電源管理晶片青色指示點（cpu 起）；晶粒 5 區（大核心藍、繪圖紫／小核心青、相機影像橘、數據機綠），每區一個「晶片內電源開關」（刀閘）。busy 起大核心、繪圖急閃；unused 起相機影像、數據機描邊；off 起這兩區刀片掀開 65° 轉紅、電流點同一拍停（ramp 3）、區塊蓋暗。依研究檔：斷電畫成晶片內開關，不畫成電源管理晶片直接切。2D 卡 tpw-ef-gate：5 區狀態（供電中→忙／休息→斷電）＋開關符號。
  - s7 站 h：電源管理晶片掀蓋（功率開關陣列＋控制區），後上方示波器底板上一條平滑行進曲線（cont−6 到 exp−20）；exp−38 起設計稿 4 層（綠、紅、藍、金線條的半透明板）從右側滑進、懸疊在晶粒上方（4 根細支撐）。2D 卡 tpw-ef-ana：左 0／1 方波、右連續曲線；node 起「多用最先進製程／不一定要」，exp 起「更看設計經驗」。無製程節點數字。
  - s8 站 i：手機主機板，電源管理晶片（pm 起琥珀描邊）分三路電流點到處理器、記憶體、相機排線座（板上金走線）。2D 卡 tpw-ef-co：立錡官方 LOGO `public/logos/richtek.png`（暫用 128×47，換 312×115 同路徑同比例不用改程式），rt−2 從右滑進 6 幀、琥珀框、亮 1352–1442（3.0 秒）；全幕一鏡。不放股票代號。
  - s9 站 j（YAWST −35°）：洗衣機剖面（正面、右側、頂板半透明）；split 起電源線電流點只流到控制板、電源燈亮綠；spin−28 起進水閥描邊、spin 起馬達描邊；滾筒、馬達全程不轉（沒有指令就不動）。2D 卡 tpw-ef-who：電源已到 ✓／進水閥待命／馬達、滾筒待命，who 起大問號彈出（到換幕約 1.9 秒）。
  - s10 站 k：控制板，電源晶片電流點到微控制器與繼電器（繼電器不動）；next 起微控制器描邊＋青光閃＝下一集。2D 卡 tpw-ef-chat（照 T-2 ta-chat）。片尾卡沿用骨架參數（comment 電源晶片、kicker 下一集 ▸ 微控制器、bubbleAt 52／typeStep 3＝回覆後停 0.67 秒、noMark、replyCenter、headLogoFade）。
- 標籤（琥珀、一次一張、≤8 字、≥60 幀）：忙：大核心、繪圖 919–1007｜晶片內電源開關 1009–1089｜連續變化＝類比 1119–1265｜設計經驗層層疊 1267–1327｜電源管理晶片 1330–1441｜電已送到 1443–1522｜進水閥、馬達待命 1524–1643｜電源晶片：分好電 1645–1764｜下一集：微控制器 1766–1851（幀號依配音時間軸，實際綁 cue）。
- 鏡位：每幕一鏡（cut_drift 慢推），參數可用環境變數試（GX0／GY0／GD0／GE0、HY0／HD0／HE0、IY0／ID0／IE0、JY0／JD0／JE0、KY0／KD0／KE0），預設即定案；s9 洗衣機下緣離 2D 卡只剩 8px，改鏡位要重跑 label-object-check。
- 關卡（配音時間軸）：hook-gate 過、validate 0 error、layout-check 0 error、card-overlap 0／0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過。
- 抽幀：Actions run 48743178068（sha 97a35bd）→ out-preview/tech-type-power/ef/r1；r1 修正後 run 48743644791（sha 4f428cf）→ out-preview/tech-type-power/ef/r2（884–1964 每 30 幀）。
- 待審疑點：s6 晶粒刀閘在縮圖上偏小（2D 卡有放大版開關符號補）；s7 設計稿疊層是示意（懸在晶粒上方，不是實體）；s9 洗衣機約佔畫面寬 62%。
- 12-11 雙審 r1 未過（chk/EF-mech.md、chk/EF-art.md）→ 一次修完：
  - s9：皮帶重畫（大輪外緣上半圈弧＋兩條直邊收到馬達小輪＋小輪下半圈，亮橘 efBelt）；spin−32 起 20 幀前板＋門（jFrontL，3.4）與滾筒（jDrum，2.6）沿滾筒軸往前滑出＝爆炸，皮帶輪（jPul）、皮帶、馬達留在原位露出；
    市電改兩條線（火線紅、中性線藍，半徑 0.15）從地上插頭沿右側板外（皮帶右側、不重疊）往上再接控制板，交流不標方向、用閃爍（jWire pulse）；進水閥改放左後上方；標籤合成一張「進水閥皮帶馬達」（xy 345,330，引線指皮帶右側直邊）；問號提早 12 幀（who−12）。
  - s6：刀閘刀片 1.5 倍（寬 0.72）、斷開改板面內繞 y 軸側擺 60°、軌道側接點改空心環；大核心、繪圖加灰色回流（RET：區塊後緣→載板邊→主機板→電源管理晶片）。出處改「來源：…」。
  - s7：示波器曲線與底板同拍進（start−2）。出處改「來源：…」。
  - s8：處理器／記憶體／相機座晶片面印 CPU／RAM／CAM（直線筆畫，材質 silk，不佔標籤）；往處理器那路先經第 4 顆電感；加灰色回流；本幕不放 3D 標籤（LOGO 卡亮時不和標籤並存）；LOGO 放大到 436px（卡寬 46%）、拿掉「立錡」黑體字與晶片列。
  - s10：微控制器封裝不發光（保持黑色），只有一號腳標記點閃＋光暈，加琥珀描邊；繼電器那路改由微控制器送出（next 起才有點）；加灰色回流。
  - 片尾卡：bubbleAt 10／typeStep 3＝第 52 幀回覆完整，停到片尾 2.07 秒。
  - 新增 assets.md（立錡 LOGO 出處）。電源管理晶片材質與 C／D 段相同（soc 黑＋glowAC 黃光）。
  - 這輪沒有同項連退兩輪，未新增自動檢查。
  - 關卡（配音時間軸，313ce35）：hook-gate 過、validate 0 error、layout-check 0 error、card-overlap 0／0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過。
  - 抽幀：r2 修正中間版 out-preview/tech-type-power/ef/r3–r7；定版 Actions run 48748481107（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48748481107，sha 313ce35 相符，884–1964 每 30 幀）→ out-preview/tech-type-power/ef/r8。
  - 待審疑點：立錡 LOGO 仍是 128×47 暫用檔，放大到 436px 會糊（原檔到了同路徑換）；s9 爆炸時前板與滾筒往左前方滑，門圈離左緣約 70px。
- 12-11 r3（視覺複審出處列不過＋結構複審過後主控追加）：
  - 出處改「機構《標題》」、拿掉「示意動畫」（卡片已有示意章）：s6「Analog Devices《MAX8588 PMIC》」、s7「科技新報《數位類比一家親》」、s8「立錡科技《Company Profile》」（照 research.md 引用的那篇；出處列只能一行，全標題放不下所以縮寫）。
  - s9 組回：wash+8 起 18 幀拆開 → 標「進水閥皮帶馬達」→ spin−3 起 18 幀組回 → 組好停約 0.5 秒 → who−12 問號，畫面是組好的洗衣機待命＋問號，問號彈完到換幕約 2.3 秒。
  - s6 加處理器→相機影像、數據機晶片內開關的細青指令線（unused 到 off＋2 有青點＝誰下令斷電）。
  - s10 留言卡左上加圖例「青點＝指令、黃點＝電」。
  - 電源管理晶片（s6、s8、s10）整顆不再發光（實測低強度也會整片染黃），保持黑色封裝（與 C／D 段 s4 同為 soc 黑色材質），只閃一號腳標記點＋光暈。
  - assets.md 補 Commons 檔頁網址、公有領域文字標誌與商標屬立錡說明。
  - 立錡 LOGO 改用官網向量原檔 `public/logos/richtek.svg`（158×19，合併 claude/tech-type-power 93777c9），依新比例排版：LOGO 寬 449px（卡寬 47%）、白底琥珀框置中；png 不再引用；assets.md 出處改立錡官網。
  - r3 關卡（09556a7，配音時間軸）：hook-gate 過、validate 0 error、layout-check 0 error、card-overlap 0／0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過。
  - r3 抽幀：Actions run 48750534598（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48750534598，sha 09556a7 相符）→ out-preview/tech-type-power/ef/r11（含審查指定 f914、1064、1094、1124、1304、1334、1394、1454、1544、1574、1784、1814）。
- 12-11 終審（拆開、組回各停 ≥1 秒）：s9 時序改為 wash−9 起 16 幀拆開（1491–1507）→ 拆開停 1.1 秒 → spin−12 起 16 幀組回（1540–1556）→ 組好停 1.03 秒 → who−8 問號彈出（1587，彈完 1597 到換幕 1643＝1.53 秒，不加新元素）。
  拆開提早後「電已送到」標籤放不滿 60 幀，拿掉（2D 卡「電源 已到 ✓」＋電源燈綠已交代）；「進水閥皮帶馬達」1491–1556（拆開到組好）。只改 seg/ef.py。

## 合併與成片（12-11 主控合併，v1 有聲成片）
- 合併：claude/tech-type-power 依序合併 `-ab`（ac90c49）、`-cd`（fb00b5c）、`-ef`（0c5b8c8）；HANDOFF 三小節全保留；產出檔衝突不手合，照 SEGMENTS.md 跑 `bash videos/tech-type-power/run-v8.sh gen` 重產（配音時間軸 65.50 秒＝1965 幀不動，未跑 silent）。A＋B 終審紀錄 r3（工作區未 commit 版）一併收進 chk/AB-art.md；CD／EF 的 chk 工作區版本與分支相同。合併 commit 7e46c31。
- 寬度檢查升成全片：`seg/cd-width-check.mjs`＋`seg/cd-width-entry.ts` 搬成 `videos/tech-type-power/width-check.mjs`＋`width-entry.ts`，預設查 0～總幀數、第一個非 `--` 參數當 slug；放在 `videos/<slug>/*-check.mjs` ＝ tech-checks 的 gates 自動跑（同 subject-check）。全片 0 段（門檻 45%、連續 ≥15 幀），無需改畫面。
- 全片關卡（7e46c31，配音時間軸）：hook-gate 過、validate 0 error（373 warning）、layout-check 0 error（含步調）、card-overlap 0（Actions）、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過、subject-check 0、width-check 0、pace v9p 過（念完到換幕 1.10–1.17 秒，atempo 1.0）。
- 抽幀自查：Actions run 48753799273（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48753799273，sha 7e46c31 相符，關卡全 ✅）→ out-preview/tech-type-power/merge/r1（每幕中間＋換幕前後各一幀，35 幀＋sheet.png）。f884、f493–f508 無骨架佔位殘留（無「段 C／D 估位卡」、無黃方塊）。
- 渲染：素材 `push-render-assets.sh tech-type-power v1`（meta src 7e46c31、1965 幀）→ render-chunks run 48754408622（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48754408622，audio=cloud）→ renders/series2 分支 `renders/tech-type-power.v1.mp4`。
  - 注意：本機 origin/renders/series2 追蹤 ref 曾被 `--depth 1` 抓過，push-render-assets.sh 的 fetch 會 non-fast-forward 靜默失敗（-q）；先 `git update-ref -d refs/remotes/origin/renders/series2` 再跑。誤觸的舊素材渲染 run 48754251742 已取消。
- 有聲檢查：tech-checks voiced run 48755929804（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48755929804）全綠：gates 全 ✅、flicker 過、torn 撕裂 0 幀、meta md5 ad6e4c40671831b31d00b14c02e6f6ad／65.50 秒／1965 幀、pace v9p 過 → out-preview/tech-type-power/merge/voiced。
- 本機成品：out-preview/tech-type-power/tech-type-power.v1.mp4（28 MB，h264＋aac 48k 雙聲道，平均音量 −19.4 dB）；代表幀同資料夾 tech-type-power.v1-{s1-f66,s3-f411,s4-explode-f630,s5-circuit-f800,s8-logo-f1400,endcard-f1930}.png。

## v2（加速）（12-11 Andy 看 v1：「T-3 速度可以快點」）
- 做法：不重配、不送 TTS 請求，用同一抽原始錄音 `take/take-20261211-080351-f0136.4.orig.wav`（md5 9fbca76ea57dc6f411280ad40598e2f2）整篇 atempo 1.05（只變速不移調），念完停 1.0→0.7 秒（換幕後 0.15 秒開口）。只跑 `run-v8.sh post`（gen＋make-tech --dry：resplit→align→validate→layout-check→pace），未跑 silent。
- 設定可切換：`run-v8.sh` 加 `RUN_PROFILE`（預設 v2：TECH_HOLD 0.7、ALIGN_SILENCE_MAX／ALIGN_GAP_MAX 0.83、PACE_PROFILE v9q、atempo 1.05；`RUN_PROFILE=v1`＝原速、停 1.0、1.15、v9p）；post 沒給 `--take` 自動帶上面那抽（atempo 只在有 --take 時才重做 raw.wav）。上限設 0.83 不是 0.85：0.85 時幀取整量到 0.87 超出範圍。
- pace-check 新增 `--profile=v9q`：念完到下一幕開口 0.65–0.85 秒、atempo 固定 1.05（±0.01），其餘同 v9（字速只記錄、鏡頭停留、layout-check「步調」）；v9p 保留。
- 新時間軸 59.93 秒＝1798 幀（v1 65.50）：s1 0–119（3.97 秒）、s2 104–297（6.43）、s3 282–460（5.93）、s4 445–600（5.17）、s5 585–816（7.70）、s6 801–1003（6.73）、s7 988–1221（7.77）、s8 1206–1323（3.90）、s9 1308–1508（6.67）、s10 1493–1699（6.87）、片尾卡 1684–1798（3.80）。念完到換幕 0.80–0.83 秒。
- 時間軸縮短後的最小調整（只動 cue 偏移，念稿與畫面內容不變）：
  - s3（ab.py）：「水塔水壓很大」收 home−4→−6、「水靠重力往下流」home−2→−4（59→62 幀）。
  - s4／s5（cd.py）：s4 起到 s6 起只剩 356 幀（v1 391），手機 3 組＋組回停 1.0＋封裝 2 組＋組回停 1.0 最少要 390 幀，排不下 → 有標籤的組（主機板、封裝上層、底座）維持 60 幀，**⚠ 沒標籤的外殼組、電池組各 60→44 幀（1.47 秒，低於「爆炸分組 ≥2 秒」）**；PG1 +4→+2、PG2 +64→+46、PG3 +124→+90、PRE +184→+150、PSW +227→+193、第 2 鏡起點 150→116（P4＝PRE−34）。手機組回後停 30 幀（1.0 秒）、封裝組回（約 f771）停到換幕 f801＝30 幀（1.0 秒）。電路卡打勾 ok→ok−15（8 幀淡入，畫齊 f755→換幕 f801＝1.53 秒）。
  - s7（ef.py）：設計稿 4 層 exp−38→−49、示波器底板 exp−40→−51、曲線與「連續變化＝類比」收 exp−20→−31、「設計經驗層層疊」exp−18→−29（50→60 幀）。
  - s8：公司卡收 s9:start+1→+5（3.40→3.53 秒，第 40 條 ≥3.5），s9 卡 start→start+4 接手。
  - s9：拆開 wash−9→−23（f1343–1359）、拆開停 1.03 秒、組回 spin−12→−26（f1390–1406）、組好停 1.03 秒、問號 who−8→−19（彈完 f1447→換幕 f1493＝1.53 秒）；標籤「進水閥皮帶馬達」wash−23→spin−10（63 幀）。
  - label-object-check `--gap`：最後一段長度不再算到片尾之後（每 3 幀取樣時片尾 13 幀被算成 15 幀而誤判；逐幀查是 13 幀 <15，與 v1 同一個片尾收畫面）。
  - 註：這些偏移在 v1 時間軸（RUN_PROFILE=v1）也成立，但 s4／s9 會比 v1 定稿早；要完全回 v1 畫面請用 commit d172a5c 的 seg/*.py。
- 全片關卡（249fe0b，本機＋Actions）：hook-gate 過、validate 0 error（380 warning）、layout-check 0 error（含步調：最短鏡 s4 2.57 秒、最短標籤 2.00 秒、同幕 ≤2 鏡 ≤2 標）、card-overlap 0／0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過、subject-check 0、width-check 0、pace v9q 過（0.80–0.83 秒、atempo 1.05）。
- 渲染：`git update-ref -d refs/remotes/origin/renders/series2` 後 `push-render-assets.sh tech-type-power v2`（meta src 249fe0b、1798 幀，核對過）→ render-chunks run 48764090131（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48764090131，audio=cloud）→ renders/series2 `renders/tech-type-power.v2.mp4`。
- 有聲檢查：tech-checks voiced run 48765942177（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48765942177，pace_args `--profile=v9q --atempo=1.05`）全綠：gates 0 個 ✖、閃爍／奇偶過、撕裂 0 幀、meta md5 c37c366e97dc277879b478dfea107450／59.93 秒／1798 幀、pace v9q 過 → out-preview/tech-type-power/merge/voiced-v2。
- 本機成品：out-preview/tech-type-power/tech-type-power.v2.mp4（27.6 MB，h264＋aac 48k 雙聲道，平均音量 −19.2 dB）；代表幀同資料夾 tech-type-power.v2-{s2-f200,s4-f520,s5-f770,s9-f1460}.png。
