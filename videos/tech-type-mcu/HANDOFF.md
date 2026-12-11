# tech-type-mcu（T-4 微控制器 MCU）交接
- 分支：ai-mp4 `claude/tech-type-mcu`（從 `claude/tech-type-ai` 95088ca 開）。上級②頻道主控；本檔由第一位建模製作（段 A／B）寫。
- 規範：tw-rotation video_rules.md「12-11 Andy 六點」「旁白不合格＋步調過快」、lessons #161／#164；本資料夾 storyboard_acceptance.md；查證 objects.md、research.md（另一位查證員寫）。
- 框架：照 T-3 `tech-type-power` 分段框架（SEGMENTS.md 那套）＝T-2 工具鏈拆成共用＋三段檔，各段只改自己的檔、主檔擋越界：
  | 檔 | 內容 | 誰改 |
  |---|---|---|
  | `gen-model.mjs`、`lib/kit.mjs` | 主檔（匯入三段 build()、越界檢查、寫 model.json）、共用積木（T-2 gen-model 共用段原樣） | 不改 |
  | `genscript.py`、`seg/kit.py` | 主檔（念稿逐幕比對 script.md、組裝、標籤／公司卡檢查；MCU 念成 M C U）、工具 run／lab／shot／cut_drift／hid／card… | 不改 |
  | `seg/ab.mjs`＋`seg/ab.py`＋`src/components/three/mcu/AB.tsx` | 段 A／B（s1–s3） | 段 A／B |
  | `seg/cd.mjs`＋`seg/cd.py`＋`mcu/CD.tsx` | 段 C／D（s4–s6）：12-11 已建模（6ce3dab） | 段 C／D |
  | `seg/ef.mjs`＋`seg/ef.py`＋`mcu/EF.tsx` | 段 E／F（s7–s11＋片尾卡 s12）：12-11 已建（見下方「段 E／F」） | 段 E／F |
  | `src/components/three/HudTypeMcu.tsx`、`mcu/common.tsx`、`Hud.tsx`（kind `mc-` 轉 HudTypeMcu） | 2D 卡組裝／共用 | 不改 |
  | `run-v8.sh`、`label-object-check.mjs`＋`label-object-entry.ts`、`gap-pipes-check.sh`、`contact-sheet.py` | 照 T-3 | 不改 |
- 2D 卡 kind：一律 `mc-<段>-*`（mc-ab-wsh、mc-ab-mcu、mc-cd-ph、mc-ef-co）；公司卡 kind 要以 `-co` 結尾（第 40 條檢查）。
- 站別（層 id＝前綴＋大寫）：
  | 段 | 前綴（x） | 備用 |
  |---|---|---|
  | A／B | a＝洗衣機（0）、b＝控制板特寫（100）、c＝MCU LQFP（100，疊在 b 上） | n（300）、o（400） |
  | C／D | d＝s4 管家＋按鍵（500）、e＝s5 壓力式水位感測器（600）、f＝s6 進水閥＋馬達驅動（700） | p（800）、q（900） |
  | E／F | g＝s7（1000）、h＝s8 汽車（1100）、i＝s9 新唐（1200）、j＝s10 螢幕像素（1300）、k＝s11＋片尾卡（1400） | r、s、t（1500–1700） |
  - 段 C／D 留站照查證：水位感測器畫壓力式＋導氣管（不畫浮球）；進水閥＝交流線圈：MCU 腳→光耦合→TRIAC→線圈跨 L／N；馬達：PWM→閘極驅動→逆變橋→三相馬達＋電流回授，MCU 不直接推馬達。
  - 站 a 洗衣機已建好可沿用的件：快洗鍵 `aBtnQ`（s4 按下）、壓力式氣室 `aAirCh`＋導氣管 `aAirTube`、進水閥 `aValve`（機背上方）、直驅馬達 `aMotor`、控制板 `aBoard`（光耦合 aOpto、TRIAC aTriac、繼電器 aRelay）；要用請在自己的段檔另建（前綴不同），或請段 A／B 開時間窗。
- 介面（接口）：段 A／B 的 MCU（站 b／c）停到 **s4:start+40**（組回後停 ≥1.5 秒跨進 s4 開頭 1.33 秒）；段 C 的 s4 站別窗與第一鏡從 s4:start+40 起（cd.py 已改好）。
- 進度：
  - 12-11 骨架（9b7b1df）：念稿 11 幕照 script.md（含主控 12-11 改字：s3「輸入輸出」、s8「所以一輛車裡」、s10「那麼多小點」）、片尾卡 s12（comment MCU、下一集 驅動晶片）、series episode 4（prev 電源晶片、next 驅動晶片）；pace-check 帶入 T-3 的 v9p。
  - 12-11 段 A／B 完成（6601aba）：
    - 站 a 洗衣機（前開滾筒，yaw −28° 成 3/4）：側板、背板（進水閥）、半透明上蓋、前門（門框＋四角、門封、門圈、玻璃、把手、鉸鏈、踢腳板）、操作面板（洗劑盒、旋鈕、按鍵 3、小螢幕閃）、半透明外桶＋滾筒（舉升片、孔）、排水口、壓力式氣室＋導氣管、直驅馬達（外轉子、定子 12 齒、軸）、控制板（MCU、TRIAC＋散熱片、繼電器、光耦合、隔離槽、晶振、電容、小電源晶片、端子排、排線）、電源線（半透明外被＋棕 L＋藍 N，電流點 L 進、N 回）。
    - 站 b 控制板特寫：綠板、MCU 焊墊＋放射走線、晶振、電容、小電源晶片、隔離槽右側高壓區（光耦合、TRIAC＋散熱片）、排線座。
    - 站 c MCU（LQFP，4.4 見方、每邊 12 腳）：下塑封／導線架（晶粒座、48 支內腳、海鷗翼外接腳）／金線 48 條（晶粒焊墊拱起→內腳尖）／晶粒（運算核心、快閃、SRAM、GPIO、ADC／計時器／UART、匯流排、48 焊墊）／上塑封（第 1 腳圓點）；拆開 +y：0.7／1.4／2.15／2.9／6.2。
    - 時間（無聲時間軸）：E0＝s1:start+45；洗衣機 3 組 49／109／169（各 60 幀）、229 組回、230 起推近 14 幀、停到 MC＝s3:start−24（263）；MCU 263 拆開、晶粒 3 組 267／327／387、447 組回＋推近 10 幀、停到 s4:start+40（518）。標籤：s2「指令來自控制板」199–261、s3「三合一：一顆晶片」455–518。2D 卡：mc-ab-wsh 48–230、mc-ab-mcu 265–448。
    - 鏡頭量法：「停住的鏡頭」＝每 2 幀一個不動的切鏡關鍵格（seg/ab.py `hold()`），layout-check 算同一鏡；用來讓鏡頭先不動、到某一拍才推（s1 0–44 不動、s2 拆開中不動、s3 MCU 拆開中不動）。
    - 鏡位可用環境變數試：AB_HOOK／AB_WIDE／AB_PUSH／AB_MCU1／AB_MCU2（"x,y,d,仰角"）、AB_CK（MCU 拆開倍數）；預設值即定案。注意：畫面會自動置中主素材，y 調大物件反而往下。
    - 關卡（6601aba，無聲時間軸 57.67 秒）：hook-gate 過、validate 0 error、layout-check 0 error（步調：s1 1 鏡、s2 2 鏡最短 3.13 秒、標籤最短 2.07 秒）、card-overlap 0、label-object-check（--until 520）0／0／0、--gap 全片 0 段、--pipes 0 條不過。pace-check 要配音後才能跑（無聲時間軸沒有 voice 欄）。
    - 抽幀：Actions tech-checks run #122（https://github.com/MiaoZiKe/ai-mp4/actions/runs/48746635896，README sha 6601aba 核對相符；Actions 端 gates 同樣全過）→ out-preview/tech-type-mcu/A（f0、20、44、60、90、120、150＋sheet.png）、B（f175–f515 共 15 張＋sheet.png）。
    - 看 sheet 自查：無壓件、無空頁首、3D 不進 2D 卡；抽幀後順手修 s3 左上小標「MCU 拆開」提早到 MC（原本 263–284 還寫「洗衣機拆開」），只動 zoom 時間、關卡重跑全過。
    - 待審疑點：①洗衣機拆開圖受 2D 零件表擠壓，3D 只用 y≈405–1176，拆開時洗衣機偏小；②晶粒頂面三組區塊在 1080 寬約 330px，高亮（琥珀淡亮）偏淡，CPU 組在縮圖上不夠跳；③MCU 組回停留跨進 s4 開頭 1.33 秒（左上小標已換「照表操課」、字幕已是 s4）；④s4 第一鏡（段 C）要從 s4:start+40 起。
- 重跑：
  ```bash
  cd /home/user/ai-mp4; export NODE_USE_ENV_PROXY=1
  bash videos/tech-type-mcu/run-v8.sh silent          # genscript → silent-timeline → genscript
  node scripts/hook-gate.mjs tech-type-mcu; npm run -s validate tech-type-mcu; node scripts/three/layout-check.mjs tech-type-mcu
  node scripts/three/card-overlap.mjs tech-type-mcu; node videos/tech-type-mcu/label-object-check.mjs --until 520; bash videos/tech-type-mcu/gap-pipes-check.sh
  node scripts/three/frames-dump.mjs tech-type-mcu <dir> 0,52,140 --scale 0.5   # 本機有 chrome-headless-shell，可直接抽幾幀
  ```
- 抽幀走 Actions（方法同 T-3 SEGMENTS.md 第七節）：`gh api -X POST repos/MiaoZiKe/ai-mp4/actions/workflows/tech-checks.yml/dispatches -f ref=main -f 'inputs[ref]=claude/tech-type-mcu' -f 'inputs[slug]=tech-type-mcu' -f 'inputs[stage]=silent' -f 'inputs[frames]=…'`，取圖 `git fetch --depth 1 origin ci/frames/tech-type-mcu-<run_id> && git archive FETCH_HEAD | tar -x -C <dir>`。
- 注意：工作目錄的 `public/logos/nuvoton.png` 被別人改過（582×76 RGBA，未 commit），段 E／F 做公司卡時請確認哪一版是官方原檔。
  - 12-11 CHK r1（chk/AB.md：A ⑥7、B ③7 ⑤7）一次修完（09bf6d6）：s1 改念「上一集電分好了，誰叫洗衣機動？」（script.md 念稿＋幕表、封面「誰叫洗衣機動？」），s1 縮成 0–115 幀；電源線移到右側中下段、棕 L／藍 N 拉開 0.6、線粗 0.11、電流點 0.15＋拖尾；MCU 拆開 cBot 0.25／cLead 1.55／cWire 2.75／cDie 3.95／cTop 7.1，金線單獨金色高亮（cHiWire）；晶粒三組改綁 cue（核心＝MC+2，MC＝s3:calc+6；記憶體＝mem；周邊＝io），亮了留到組回 R＝s3:io+62，深藍／深青／深橘；「三合一」標籤 R+8→s4:start（362–432）；洗衣機組距改 E0+2 起、組回 8 幀，組回停 30 幀到 MC。時間軸總長 56.13 秒。
    - 關卡全 0（hook-gate、validate、layout-check、card-overlap、label-object-check 全片、--gap、--pipes）；Actions run 48748509241（sha 09bf6d6 相符，gates 0 個 ✖）→ out-preview/tech-type-mcu/A、B 重抽。
    - 仍為取捨：周邊與接腳高亮「亮了留著」（三組會同時亮，但各自顏色），MCU 切入比「運算」晚 6 幀（洗衣機組回要先停滿 1 秒）。
  - 12-11 r2（雙審過，chk/AB.md r2 段）順修：MCU 切入 MC＝s3:calc−2（比 r1 提早 8 幀；主控要 10–15 幀，但洗衣機上蓋要在 G2+60 才蓋好，再早蓋 --gap 會判頁首空白 15 幀，組回後又要停滿 30 幀，所以只能提早 8 幀）；洗衣機組三 G2+42 起組回、上蓋晚 10 幀最後蓋上；推近 6 幀；導線架＋外接腳改金屬銀（needle）與黑塑封拉開；「指令來自控制板」G2+16→MC−2。
    - ① 左上小標白底框：不是樣式不一致，是小標白底在背後換成灰色桌面（MCU 推近鏡頭時）才看得出來；s4:start–+40 是段 A／B 的 MCU 畫面，但 s4 小標（照表操課）屬段 C／D 的 zoom。共用 Hud 樣式不改；建議段 C／D 把 s4 zoom 放在 s4:start+40（自己的站出現時）或維持現狀。
- 段 C／D（s4–s6，第二位建模；12-11，6ce3dab／bc5ee39）：只改 seg/cd.*、mcu/CD.tsx。
  - 時間（無聲時間軸 56.13 秒）：s4 432–558（butler@483 press@502；本段窗與第一鏡從 s4:start+40＝472 起，左上小標也改在 start+40 才換）、s5 558–690（step@582 sense@628）、s6 690–862（valve@715 motor@734 stop@760 strict@793；STOP＝stop+18＝778）。
  - 站 d（s4，一鏡 472 起慢推）：管家（燕尾服、紅領結，輕微呼吸）右手拿步驟表（夾板＋4 列）；右上洗衣機操作面板（正面半透明：旋鈕、標準／脫水／快洗鍵、鍵帽→桿→導電橡膠→板上兩片金接點、小螢幕閃）；排線→直立小板上的 MCU（QFP）。press−3 快洗鍵往內按 0.2（8 幀回彈）→接點亮→訊號點沿排線、走線流進 MCU 上排第 5 腳（press+14 腳亮）→press+20 步驟表第一列亮、+26 打綠勾。標籤「照表操課的管家」start+42→s5:start。
  - 站 e（s5，一鏡 120 幀慢推，電路圖）：正面外桶（半透明）＋上方進水管（水滴往下落、越落越快）；水位 6 階上升（每 20 幀一階，每階一層 eW0–5 接力）、桶底小氣室與頸管裡的水同步被擠高；導氣管（透明）裡白色箭頭往壓力感測器（空氣被壓縮）；感測器小板（金屬殼＋膜片＋進氣嘴＋3 腳）；MCU 上蓋半透明看得到晶粒（ADC 橘、核心藍、記憶體青、GPIO、匯流排）。sense 起膜片亮→黃色類比訊號點→MCU 上排第 2 腳→ADC（sense+16 亮）→青色數位箭頭沿匯流排→核心（sense+32 閃）。標籤「壓力式水位」start+4→sense−2、「ADC 轉數位」sense→s6:start。2D 卡 mc-cd-sns（y1216 h180）：水位↑→空氣被壓縮→壓力感測器→ADC→核心依拍點亮＋「壓力式：導氣管傳壓力，不用浮球」。
  - 站 f（s6，一鏡 168 幀：慢推＋仰角 10→16，整張電路都在畫面裡，水管全程可見）：MCU 正面計時器錶盤（12 刻度、紅點、指針 valve→STOP 剛好轉一圈，轉速由 cd.py 依 timeline 算，配音後跟著走）；上排 MCU 腳→光耦合（半透明，LED 紅亮＋光點→光敏元件）→TRIAC（TO-220）閘極；交流迴路：端子台 L（棕）→TRIAC MT2→MT1→閥線圈→N（藍）回端子台，電流點棕進藍回、閉合；進水閥線圈剖面（軛鐵、左右各 3×9 銅線截面、骨架、固定鐵芯、彈簧、活塞＋橡膠墊、半透明閥體、閥座、進水口＋管內靜水），valve+2 活塞吸起 0.3、+6 水由進水管流過閥口、+10 從出水管往下落進桶（accel）。下排 PWM 腳→閘極驅動 IC→高／低側閘極線→逆變橋 3 臂 6 開關（對角輪流亮）、直流＋／−母線、直流電容、分流電阻→三相線 U／V／W（在前面跨過母線、不相接）→定子接點；滾筒（舉升片、三叉架）＋直驅馬達（軸、外轉子磁鐵 N 紅／S 藍、定子 12 齒＋銅繞線）整組 yaw −50° 成 3/4、馬達沿軸往後拆開；motor+4 滾筒與外轉子一起轉（rampSpin）、+12 綠色電流回授回 MCU 下排第 1 腳。STOP：所有流動點慢下來停住、滾筒 40 幀減速、活塞落回、水停、錶盤紅閃到換幕。標籤「TRIAC 開閥」start+4→+82、「逆變橋轉馬達」start+86→s7:start。2D 卡 mc-cd-drv（y1216 h180）：兩條鏈依拍點亮＋右側小錶「時間到 全停」＋strict 打勾。
  - 鏡位環境變數：CD_D1／D2、CD_E1／E2、CD_F1／F2（"x,y,d,仰角"），預設即定案。2D 卡下緣要 ≤y1396（示意標籤），所以卡片放 y1216，3D 下緣要 ≤1216。
  - 關卡（bc5ee39，合併 E／F 後全片）：hook-gate 過、validate 0 error、layout-check 0 error（步調：s4 1 鏡 2.87 秒／標籤 1 張 2.80 秒；s5 1 鏡 4.40 秒／2 張最短 2.07 秒；s6 1 鏡 5.73 秒／2 張最短 2.60 秒）、card-overlap 0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過（eWaterPipe、eAirPipe、fInPipe、fFallPipe 都 ≥60%）。
  - 抽幀：Actions tech-checks run 48751094499（README sha fa7ec33＝bc5ee39＋E／F 抽幀檔，內容相符；gates 0 個 ✖）→ out-preview/tech-type-mcu/CD（f474–f860 共 17 張＋sheet.png）。
  - 待審疑點：①s4 3D 只到 y≈1150，管家腳下到字幕卡約 300px 是桌面；②s6 整張電路一個畫面，TRIAC、光耦合在 1080 寬約 40–60px，偏小（為了水管全程可見沒推近）；③s5 水位上升先於 s6「打開進水閥」（storyboard 指定 s5 水位上升，進水管上方沒畫閥）；④STOP 後到換幕約 2.8 秒畫面只剩滾筒減速、錶盤紅閃、鏡頭慢推。
  - 12-11 CHK r1（chk/CD.md：s4 ④7 ⑤7 版面6、s5 ⑥6、s6 ④7 步調7）一次修完（dd6c0e0＋ee87443）：
    - s5：拿掉進水管與水柱、水位不再上升（閥還沒開）；桶底靜止低水位、導氣管箭頭少而慢＝讀到「水位低」；卡改「水位低→氣壓小→壓力感測器→ADC→核心」＋「閥還沒開：先讀到水位低，下一步才開閥」（eWaterPipe 懸空一併消失）。
    - s6 拆層、兩鏡錯開：鏡一（start，72 幀推近閥路）光耦合 1.0、TRIAC 0.9 寬（≈110–125px）、端子台立體 L（棕）／N（藍）字母＋交流「～」圓牌；開閥後水往下落、水位 5 階上升（valve+12 起每 8 幀）、VCLOSE＝valve+46 水位到閥關（流動點即停不殘留）；
      鏡二（SH2＝start+76）閥路層收起、馬達路層（fDrv、fMot）出現：PWM→閘極驅動→逆變橋→三相→馬達＋綠色電流回授（亮）；STOP＝strict+4 全停、滾筒 36 幀減速、鏡頭緩推到換幕（停後 ≥2 秒）。標籤二「逆變橋轉馬達」改指馬達（xy 620,330），不穿件。卡：上排「交流線圈」、下排加「回授」、右上「步驟 3／4→4／4」。
    - s4：管家整組放大下移；切入就有列游標一格一格往下掃；MCU→步驟表訊號線（按鍵後訊號點從 MCU 流到表、第 1 格打勾、游標停第 2 格）；新卡 mc-cd-btn「快洗鍵→輸入腳→MCU」＋步驟表 4 格。
    - 層：fCore（MCU＋桶／滾筒）、fValve、fPlg、fWtr（進水流，開閥那段才出現）、fW0–4（水位）、fDrv、fMot；fFallPipe 放 fCore（--pipes 不被滾筒外框擋）。
    - 關卡（ee87443，全片 56.73 秒）：hook-gate 過、validate 0 error、layout-check 0 error（s6 2 鏡最短 2.53 秒、標籤最短 2.33 秒）、card-overlap 0、label-object-check 0／0／0、--gap 0、--pipes 0；Actions run 48753887080（sha ee87443 相符，gates 0 個 ✖）→ out-preview/tech-type-mcu/CD（17 張＋sheet，已換新）。
  - 12-11 CHK r2（chk/CD.md r2 段：s4 過；s6 兩項）修完（8b5b3ce＋2aa59be）：馬達路綁 motor cue（鏡一內滾筒開轉、卡片下排 PWM→馬達亮、步驟 4／4）；全停綁 STOP＝stop+12；鏡一左移讓 MCU 完整入鏡；
    馬達路 3D 光點（fDrv）從鏡二 SH2 才跑、到 STOP 起 24 幀慢下來（flow 光點不受層隱藏影響，鏡一跑會在 MCU 下冒紫點）。關卡全 0；Actions run 48755223073（sha 2aa59be 相符，gates 0 個 ✖）→ out-preview/tech-type-mcu/CD 換新。
    - 仍為取捨：鏡一推近時 MCU 左半出畫（錶盤與上排腳在畫內）；鏡二「全停」比念「時間到就停」晚約 1.1 秒（要讓馬達路先轉過）。
- 段 E／F（s7–s11＋片尾卡 s12，第三位建模；12-11，27cf1e1）：只改 seg/ef.*、mcu/EF.tsx。
  - 時間（無聲時間軸 56.13 秒）：s7 862–1008（fast@887 cheap@926 stby@952）、s8 1008–1121（car@1026 many@1065）、s9 1121–1234（nvt@1146 mcu@1178）、s10 1234–1392（scr@1252 dots@1291 lit@1343）、s11 1392–1570（kw@1410 send@1443 next@1488 drv@1514）、片尾卡 s12 1570–1684。動畫全部綁幕首／cue。
  - 站 g（s7，一鏡慢推）：左＝直立手機＋拆開主機板（BGA 應用處理器、銅散熱片；資料點一圈飛快、fast 起發熱脈衝＋熱空氣 3 道往上越高越淡），右＝小綠板 MCU（LQFP）＋鈕扣電池（cheap 起慢資料點、stby 起電池→MCU 一兩顆慢電流點＋呼吸亮）。無數字。標籤「手機晶片：快、熱」start+2→cheap、「MCU：慢、省電」cheap+2→s8。2D 卡 mc-ef-cmp：快／熱／散熱 vs 慢／省電／待機久＋耗電曲線（高、跳 vs 低、平偶爾醒一下，只寫高／低）。
  - 站 h（s8，一鏡）：汽車側面透視（半透明車殼、車窗、擋風玻璃、輪胎）；車窗 car-2 → 雨刷 car+12 → 座椅 car+26 → 引擎 car+40 各一顆 MCU 亮＋訊號點流到執行件（車窗玻璃降、雨刷擺、座椅前滑、引擎震）。標籤「各處都有 MCU」car+8→s9（不出現顆數）。2D 卡 mc-ef-car 四格同拍亮。出處「Arm、Embedded World」「示意動畫」。
  - 站 i（s9，一鏡、卡片期間不換鏡）：展示台 MCU 慢轉，mcu-2 起亮。公司卡 mc-ef-co：public/logos/nuvoton.png（committed 版 582×76 官方原檔，34b998d）100% 不透明不改色，nvt-2 從右滑入 6 幀（只位移）、琥珀框亮到卡片收起（1122–1235，3.77 秒；新唐念到→收起 2.97 秒）；下排「台灣・新竹總部」「做：微控制器」（mcu 亮）。出處「新唐官網」。註：Brand.tsx 的 nuvoton 尺寸仍寫舊 960×119，本卡自己用 582:76 算寬，沒改 Brand.tsx（主控要統一再改）。
  - 站 j（s10，兩鏡）：鏡一 start 停在洗衣機面板小螢幕（閃）40 幀→拉到「小螢幕＋手機」（手機 start+56 淡入，拉鏡中途太近會伸進 2D 卡），手機底部排線上一顆小驅動晶片微亮（懸念）；鏡二 start+78 放大像素格（6×4 像素、每像素紅綠藍三條、閘極線橫＋源極線直），start+80 起一次只亮一列掃描（6 幀／列），lit 起四列一起亮＋光子從子像素直直往上、越遠越淡。標籤「洗衣機小螢幕」start+2→+66、「RGB 子像素」start+80→s11。2D 卡 mc-ef-q：小螢幕→手機螢幕→紅綠藍子像素，lit 大問號彈跳。
  - 站 k（s11，一鏡）：顯示面板（左）＋底邊 COF 軟板驅動晶片，next-2 起驅動晶片亮、next+4 訊號沿源極線往上；標籤「下一集：驅動晶片」next→s12（放面板下方，引線不穿件）。2D 卡 mc-ef-chat：打「MCU」→送出→「完整解說已傳給你 ✓」→「下一集：驅動晶片」橫條（drv 彈跳）。片尾卡 s12 照 T-2 定案參數（骨架已設，沒改）。
  - 鏡位可用環境變數試 EF_G1／G2／H1／H2／I1／I2／J1–J4／K1／K2（"x,y,d,仰角"），預設即定案。注意：y 調小＝物件往上（頁首空白靠這個修）。
  - 抽幀：Actions tech-checks run #137（https://github.com/MiaoZiKe/ai-mp4/actions/runs/48750665377，README sha 27cf1e1 相符、Actions 端 gates 全過）→ out-preview/tech-type-mcu/EF/frames（29 幀＋sheet.png）。自看：無壓件、無空頁首、3D 不進 2D 卡；片尾卡「已傳給你 ✓」置中不壓框，第 94 幀出現停 0.67 秒。待審疑點：①s8 車子在 3D 區偏中下、車與 2D 卡之間留白；②s10 光子點在俯角下看成往上飄的彩色點，直線方向要細看；③片尾卡開頭 logoAnim（transparent）那幾幀是共用片尾動畫；④s7 卡片在 fast 前只有標題（約 0.8 秒）。
  - 關卡（27cf1e1）：hook-gate 過、validate 0 error、layout-check 0 error（步調：s7 1 鏡 4.87 秒／標籤 2 張最短 2.07 秒；s8 1 鏡；s9 1 鏡；s10 2 鏡最短 2.60 秒、標籤最短 2.13 秒；s11 1 鏡）、card-overlap 0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條、tech-preflight --stage=tts 通過；公司卡第 40 條過。
  - 12-11 E／F CHK r1（chk/EF.md：E ③7 ④7；F ③7＋版面＋片尾關鍵畫面）一次修完：
    - ① s8：鏡頭仰角 22°、d 39→37.5、車置中整台入鏡，與 2D 卡間距縮；MCU 貼執行件：車窗 MCU 在車門內升降馬達旁（加車門內板、升降導軌、馬達）、雨刷 MCU 在擋風玻璃下樞軸馬達旁、座椅 MCU 在椅墊下滑軌馬達旁、引擎 MCU 在引擎艙引擎旁；MCU→馬達的訊號走線畫出來（flow track）。2D 卡 mc-ef-car 改「分層示意」：左車輪廓＋四處位置、右四層斜錯開板，同拍亮。
    - ② s10 光子限高（子像素上方 1.9、衰減加大），不碰頁首；頁首左上小標白底是共用 Hud 的 zoom 樣式，本段不准改共用檔，沒動（若要收小請主控在 Hud.tsx 統一改）。
    - ③ 片尾卡 3.8→4.4 秒、bubbleAt 52→46、typeStep 3→2：「已傳給你 ✓」第 82 幀完整出現、停 50 幀（1.67 秒）。總片長 56.73 秒。
    - ④ 爆炸：s7 小綠板拆成 4 層（MCU 晶片／石英震盪器／接腳排／電路板＋電池＋穩壓 IC），start+2 拆開→組一 晶片＋石英震盪器 start+10→組二 電路板＋接腳排 start+70→start+130 組回→停 30 幀到 s8:start+24（站 g 跨進 s8 開頭 24 幀，s8 第一鏡從 s8:start+24 起）；
      s10 改整幕一鏡對像素格：四層（背板／TFT 驅動層：每子像素一顆薄膜電晶體＋閘極線、源極線／RGB 子像素／玻璃蓋）start+4 拆開→組一 玻璃蓋＋RGB 子像素 start+12→組二 TFT 驅動層＋背板 start+72→start+134 組回→停到 s11:start+14（s11 第一鏡從那裡起）；拆開期間鏡頭停住、組回那拍 10 幀推近（放大）。
      洗衣機小螢幕→手機→子像素的放大順序改由 2D 卡 mc-ef-q 跟 cue 走（3D 洗衣機面板、手機拿掉）。各組名在 2D 零件表（mc-ef-cmp／mc-ef-q 下排，組一／組二各 60 幀、組回打勾）；標籤 s10「RGB 子像素」（組一）、「TFT 驅動層」（組二）。
    - ⑤ 電路：mc-ef-cmp 右格畫待機電路符號：電池（長板正極）→穩壓→MCU→回負極，電流點順時針；MCU 休眠／喚醒每 36 幀交替（喚醒時電流點變多變快）。左格耗電曲線兩條合一格比較。卡片一出現就有骨架（不再空白）。
    - ⑥ Brand.tsx 新唐尺寸改成新檔 582×76（來源改寫新唐官網首頁 LOGO 原檔）。
    - 2D 卡 s7／s8／s10 加高到 y1032 h364（裝零件表／電路小圖／分層示意）。
    - 抽幀：Actions tech-checks run #145（https://github.com/MiaoZiKe/ai-mp4/actions/runs/48753210145，sha 9eebc27 相符、gates 全過）→ out-preview/tech-type-mcu/EF/r1/frames（23 幀＋sheet.png）。自看：車整台入鏡、光子不碰頁首、片尾卡回覆 f1652 起完整停到 f1701。
    - 關卡：validate 0 error、layout-check 0 error（步調：s7 1 鏡 5.67 秒；s8 1 鏡 2.97 秒；s10 1 鏡 5.73 秒、標籤最短 2.00 秒）、card-overlap 0、label-object-check 0／0／0、--gap 0 段、--pipes 0、hook-gate 過、preflight(tts) 過。
- 配音第 1 抽（12-11 17:29 台北，配音與有聲預覽工程；主控核准開錄一抽）：
  - 自查：videos/tech-type-mcu/voice-ack.md（配音規範 v1 逐條）；說明句 profile tech-b（＝金手指第三版 TECH_B_LINE）、Iapetus、整支一次請求、`tts-pitch-take.sh --max=1`、錄前 tts-budget --need 1 過。
  - 原檔：videos/tech-type-mcu/take/take-20261211-093108-f0137.9-reject1.orig.wav（48.53 秒；tts-pitch.json 記 reject1＝asr-gate 擋，照規範只記錄、不自判再抽，要重配等 Andy）。
  - 參考數值（不擋）：f0 中位 137.9 Hz、IQR 7.14 半音、10–90% 13.97 半音；捲舌 1/18（5.6%）只有 s5「驟」21.27 秒念偏、「上」0 次念偏；ㄔ 重心 5222 Hz；音色 95% 截止 5848／重心 1044／4–8 kHz 9.16%。
  - asr-gate（重切後）：s1 23%（「一」0.55 秒、「衣」2.73 秒解不出）、s8 25%（「一」36.19／37.87 秒）、s11 連續 3 字（「M C U」48.35–48.75 秒，解成 msyu）擋；s2 21% 貼線；其餘過。疑似模型對「一」與英文字母解碼弱，需人耳。數值檔 take/asr-gate-1.json、voice-gate-1.json、voice-measure-1.json。
  - post：`make-tech.sh --dry --take=out/tech-type-mcu-take-reject-1.wav --atempo=1.00`（run-v8.sh post 第一步 genscript 因舊時間軸擋住，改直接跑 make-tech 再 genscript）→ 時間軸 58.33 秒、1750 幀（742cdf3）。
  - 關卡：pace v9p 換幕 1.10–1.17 秒（中位 1.13）、含停頓 3.51 字／秒（只記錄）；layout-check 步調最短鏡頭 2.53 秒（s6）、最短標籤 1.57 秒＝s5「ADC 轉數位」47 幀 ✖（1 error，seg/cd.py 標籤 SN→s6:start，配音後 sense 落在 s5 尾，屬段 C／D，本室不改；建議延到 s6:start+13 或提早起）；其餘標籤最短 2.00 秒。label-object-check 0／0／0、--gap 0、--pipes 0、card-overlap 0、hook-gate 過、公司卡 3.53 秒過。
  - s6 開閥早於水位上升：valve@748（24.93 秒）活塞 +2、落水 +4、水位第一階 +12（760）；s5 無水位上升動作（靜止低水位）。✅
  - 12-11 主控通知畫面六段雙審過（8046be2）→ 拉最新重產（程式碼與 742cdf3 相同，時間軸不變），先前 742cdf3 的渲染 run 48755459549 已取消。
  - 全停核對：STOP＝s6:stop+12＝822 幀（27.40 秒），「停」字 27.73 秒，差 0.33 秒 ≤0.5 ✅；開閥 748 早於水位第一階 760 ✅。
  - 成片候選 voice1：render-chunks run 48755839749（16 台，程式碼 8046be2）→ 1750 幀、58.333 秒、23 MB、md5 d1e112ca47caf7aadd5c75c6d5e263b9；檔案 renders/series2:renders/tech-type-mcu.voice1.mp4、claude/tech-type-mcu:out-preview/tech-type-mcu/tech-type-mcu.voice1.mp4。無聲 ≥1 秒 12 段＝每次換幕念完停 1.0 秒＋片尾 1.0 秒（規範要求）。
  - 未過：s5「ADC 轉數位」47 幀 <60（layout-check 1 error）。本室修 seg/cd.py 被權限擋下（任務規定也不動 cd.*）；建議段 C／D：eSens 結束改 at_off(SN,-16)、eAdc 起點改 at_off(SN,-14)（兩張各 61 幀，不疊、不跨進 s6），改完 genscript 重渲。
  - 成片候選 voice1b（段 C／D 修 s5 標籤後重渲；同一抽配音，不重錄）：seg/cd.py 壓力式水位止於 sense−16、ADC 轉數位起於 sense−14（配音時間軸 61／76 幀）；layout-check 0 error、pace v9p 過（換幕 1.10–1.17 秒）、label-object-check 0／0／0、--gap 0、--pipes 0、card-overlap 0、hook-gate 過（e688b20）。
    素材推 renders/series2（push-render-assets.sh voice1b）→ render-chunks run 48757685303（16 台）→ 1750 幀、58.333 秒、23 MB、md5 9d7d2b141627409405401147e9fc9ee4；檔案 renders/series2:renders/tech-type-mcu.voice1b.mp4、claude/tech-type-mcu:out-preview/tech-type-mcu/tech-type-mcu.voice1b.mp4。
- 12-11 v2 收尾（段 E／F 工程代收；cb6350b）：拉最新（A／B 9904258、C／D 1ca0789、E／F 9120fdc）→ run-v2.sh post 從頭重產（同一抽、atempo 1.05、換幕 0.7 秒；本機沒卡住，make-tech 對齊與音訊檢查正常跑完）。
  - 關卡全 0：validate 0 error、layout-check 0 error（步調最短鏡頭 2.43 秒〔s2〕、最短標籤 2.00 秒）、pace-check v9q 過（念完到換幕 0.80–0.87 秒）、label-object-check 全片 0／0／0、--gap 0、--pipes 0、card-overlap 0、hook-gate 過、公司卡（s9 3.57 秒，新唐→收卡 2.70 秒）。
  - 開閥 valve@676 → 活塞 678、落水 680、水位第一階 688 ✅；全停 STOP＝stop@735+12＝747（距「停」字 ≤0.5 秒）✅。
  - 素材推 renders/series2（push-render-assets.sh tech-type-mcu v2）→ render-chunks run 48764482415（https://github.com/MiaoZiKe/ai-mp4/actions/runs/48764482415）→ 1590 幀、53.00 秒、21 MB、md5 dbe4ea86bf16c4348a1f5bea18f9cf71；檔案 renders/series2:renders/tech-type-mcu.v2.mp4、claude/tech-type-mcu:out-preview/tech-type-mcu/tech-type-mcu.v2.mp4。
