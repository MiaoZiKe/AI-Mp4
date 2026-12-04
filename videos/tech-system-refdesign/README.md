# tech-system-refdesign：參考設計——AI 伺服器的藍圖，輝達先畫好（科技透明圈 系統廠系列第 2 集）

- 念稿 `script.md`（取自 tw-rotation origin/main `social/tc/queue/20270117_system_refdesign/script.md`，旁白一字不改；262 字、7 幕拆 13 鏡＋片尾卡；比喻兩個：連鎖店公版店面設計圖、整套廚房設備；數字 2 個：八顆、一百多種）。留言關鍵字「參考設計」。
- 研究 `research.md`（s11「華碩、技嘉都有用這塊主板做的伺服器」：華碩 ESC NB8-E11＝HGX B200 8-GPU、技嘉 G894-SD3-AAX7＝HGX B300，各兩來源，**成立**）。素材 `assets.md`（輝達、華碩、技嘉 LOGO 皆 Commons 原檔，未改色未變形）。分鏡 `storyboard.md`（含 12-04 更正）。
- 產生：`python3 videos/tech-system-refdesign/genscript.py`（自動先跑 gen-model.mjs）→ `node scripts/three/silent-timeline.mjs tech-system-refdesign` → 再跑一次 genscript。2D 卡 `src/components/three/HudRefdesign.tsx`（ref-*，Hud.tsx 以前綴轉過去）。
- 站別（12-04 r2 起照出場順序排，x 相隔 60：R 0｜T 60｜M 120｜H 180｜K 240｜V 300｜L 360；換站用 18 幀平移帶過）：R 機房一櫃＋藍圖紙（s1–s2）｜T 連鎖店面（s3–s5，左右小店／大店）｜M 2U 機殼位置格＋選配＋縮圖牆（s6–s7）｜H 八顆晶片主板＋外圍（s8–s9）｜K 整套廚房（s10）｜V 兩台示意伺服器 10U／8U（s11，機身無字樣）｜L 機櫃第一層（s12–s13）。
- 鏡頭：y、d 由 rect-probe 調校（數值存 `shot_tune.json`，genscript 讀入；主素材框 y≈400–1035），x、elev 寫在 genscript.py。
- LOGO：輝達（s2、s6–s7、s8–s10 卡內）、華碩＋技嘉（s11 左右並排，對應左右兩台）；卡內只放 LOGO＋公司名，不放「無合作關係」聲明、不放查證日期。

## 六項檢查（無聲時間軸，2026/12/04）
| 檢查 | 結果 |
|---|---|
| validate（`node scripts/validate.mjs`，含 validate-three） | 0 error（179 warning：關鍵詞英文不在字幕、旁白字數提示等，與上游同類） |
| layout-check | 0 error、6 warning（主素材邊緣、IG 底部出處） |
| card-overlap | 0 error、0 warning（13 疊層、67 時間點） |
| kinematics | 0 error（本片無關節鏈） |
| flow | 0 error（2 條） |
| precheck（含抽幀） | 0 error、0 warning |
- s3a（s6）GPU／CPU／DPU 引線：三標籤左到右＝機殼內格左到右，每 0.5 秒抽 15 格人工看，引線不交叉、不壓字；程式 layout-check 1857 幀 0 筆重疊、card-overlap 0 筆。

## 雙審（**自審，待獨立複審**）
- 機構（元件擬真度／元件細節）：8／8 — `docs/reviews/2026-12-04-sysrefdesign-mech.md`
- 物理：8 — `docs/reviews/2026-12-04-sysrefdesign-physics.md`
- 本棒 session 沒有派子 agent 的工具，兩份都是製作者自審；交件前請主控派獨立 mechanical-engineer 與物理評審複審。

## 配音後人耳複聽風險詞
系統廠、處理器、施工、裝上（裝得上）、主板、這種、伺服器、出廠（script.md 列）；另加：輝達、華碩、技嘉、第一層、參考設計。tts 欄：AI→「A I」，其餘照 `scripts/three/tts-subst.json`（本片沒有命中替身字）。

## 已知問題
- 無聲時間軸下有 6 張標籤 <45 幀（s3 接口尺寸、s7 100 多種組合、s8 高速通道、s9 電源／散熱、s12 風扇／電源，因觸發詞在句尾）；配音對齊後再看，必要時把標籤提前。
- 換站為硬切（分鏡寫的「縮成方塊／穿越」轉場未做）；s7 四種組合切換偏瞬間；棧板、推車輪子不轉。
- 念稿幕 6 含「下一集」：12-04 上級更正為系統廠連續系列可保留，畫面標籤「下一集：第一層」照分鏡保留。
- 分鏡 Z3／Z4 的 y 值與引擎版面不同，已照引擎（section 卡 y1066–1396、字幕卡 y1452–1700）並記在 storyboard.md 12-04 更正。

## 下一棒
1. 主控派獨立雙審（機構含元件細節、物理）複審本版抽格 `out/tech-system-refdesign/review/`（本機產生，不進 git；重產：`node scripts/three/frames-dump.mjs tech-system-refdesign <資料夾> 120,250,530,800,960,1100,1255,1395,1490,1640`）。
2. 配音前重新 fetch 念稿（主控說法遵可能改句），有改就同步 genscript.py 的 S 與 script.md。
3. 配音（tts-gate-take）→ align → 再跑 genscript → 六項檢查 → subs → 渲染（頻道聊天室做）。

## r2（12/04，配音版＋獨立評審必改）
- 配音：`out/tech-system-refdesign-take.orig.wav`（第 2 抽）→ `make-tech.sh --take=… --atempo=1.0 --dry` → genscript → subs。配音版 1944 幀＝64.8 秒；pace-check 含停頓 4.33 字/秒、念完到換幕 0.40–0.80 秒（幕間無聲 ≤1.0 秒）；s11 華碩＋技嘉卡 130 幀＝4.33 秒（≥3.9）、念完「技嘉」到換幕 2.4 秒（≥1）。
- 依 `docs/reviews/2026-12-04-sysrefdesign-mech-indep.md`、`-physics-indep.md` 修：
  - 滑入全改「位移與透明度拆開」（`slide()`）：只在畫面外起點用 2 幀淡入，移動全程不透明；起點用 `PER=1 node scripts/three/rect-probe.mjs` 量過在畫面外。
  - 推車：店面三件設備改放在推車上（`CART`：車台、推把在車尾、四顆腳輪＝輪胎＋輪轂＋十字輻條＋胎面黃標記，每顆獨立零件），從側牆送貨門外（畫面外）沿牆根橫向推進；廚房推車同樣從右側送貨門推進。輪子 `rotate`＋`angle`＋`hold`、`pivots` 繞輪心，轉角＝推進距離÷輪半徑（`CART_D` 在 gen-model，genscript 的 slide dx 與 run 的 ramp 用同一個值，同一段緩動）。
  - 小店、大店從畫面左右兩側沿地面滑進（不再落下）；縮圖牆改成立在機殼後方地面上的看板（五支立柱、長底座腳、斜撐、橫樑），原地淡入、換站前收掉；「100 多種組合」標籤上移到 y296、等鏡頭停穩才出現，標籤框底與牆頂間距 43px。
  - 選配模組 `plug()`：s6 念到繪圖晶片／處理器／網路晶片時實體模組垂直落進插槽（9 幀、小回彈）；s7 四組選配依序先抽出（往上 9 幀）再插入。
  - H 站：機殼底盤屬主板層；左側板→後板→電源（從右側推進後方電源艙，念到「電源」到位）→右側板依序水平合攏，風扇模組由上往下扣進風扇框（10 幀）。電源改 `PSUMOD`（銀灰外殼、上蓋與側面通風孔、背面風扇護網、三腳插座、拉把、卡榫、狀態燈、金手指輸出端與線束）。主板短邊補 OAM 連接器與電源接頭；鰭片維持淡金屬，念到時只亮頂部邊框亮線。
  - L 站：托盤（衝孔底板、側壁上緣內折邊、螺絲、通風孔、滑軌、前掛耳把手與手轉螺絲、後牆）沿滑軌從櫃前推入；兩顆 PSUMOD 從後方插入；五顆風扇裝在可抽換框裡由上扣入。推近前上層樓與高櫃淡出，換成只到第一層上方的矮櫃段（無頂板），機櫃不再伸進頁首與標籤帶；鏡頭仰角 32° 看得到托盤內部。
  - V 站：透明上蓋加金屬邊框、中樑、螺絲，內部主板放低到上蓋下方；念到「這塊主板」鏡頭抬到仰角 34° 透過上蓋看到內部亮起。
  - M 站：插上 8 條記憶體（4 對）、處理器散熱器補銅底座＋固定架＋彈簧螺絲；s3a 三標籤錨點錯開（處理器指散熱器左前角、網路晶片指模組右側）。
  - 背景灰機櫃：門把座＋鎖頭、門片網孔點陣、門框接縫、上下通風格柵、鉸鏈、側板接縫。
  - 換站：鏡頭從上一站平移到下一站（voice−14 起 18 幀），同站換幕第一個鏡頭緩動 18 幀；標籤在平移前收掉。
- 綁死旁白的動作（重配音後要重調）：推車進場（s4 build／arrive）、小店大店（s5 size）、模組插拔（s6 gpu／cpu／dpu、s7 pick／mix／nv／many）、縮圖牆與標籤（s7 nv+14／nv+28）、機殼合攏與電源（s9 case／psu）、風扇扣入（s9 psu+4、s12 psu+4）、廚房推車（s10 kit−14）、s11 抬高鏡頭（board−12）、L 站淡出與托盤（s12 l1−14、case−4、psu−14）；換站平移與標籤收場以各幕 voice 起點為準。cue 名稱不變的話重跑 genscript 會自動跟著走，但幀數區間（推車 40 幀、合攏 18–20 幀）在步調放慢後要重看是否偏快。
- 六項檢查（配音版時間軸）：見交件回報；抽格 `out/fix-r2/`（540 寬，本機，不進 git）。

## r3（12/04，獨立機構複審 r2 未過項＋物理 r2 建議；沿用配音版時間軸 1944 幀，未重配音）
- s11（V 站）：透明上蓋下的內部改成 s8 同款縮小版八顆晶片主板——每顆模組＝綠色載板＋銅底座＋7 片直立鋁鰭片（看得到片縫）＋兩端壓條＋四角螺絲，中間四顆交換晶片帶小鰭片、主板後緣接頭；念到「這塊主板」只亮鰭片頂端外框細線（新色 `nvSoftC` 淡綠、無光暈），不再是米白方塊與螢光綠光斑。
- s11 背板頂由 9 降到 7.6（燈條 7.1），1600 幀背板上緣落在站名牌下方（約 y286，原 y≈205 疊 27px）；兩台展示台之間補深色底板（`vGap`）。
- s12（L 站）：電源改成前置抽換式、不透明（`steel` 外殼）放在托盤前段右下、風扇牆下方，背面朝鏡頭：出風格柵、三腳插座、深色 U 形拉把、卡榫、狀態燈都看得到；拿掉原本蓋在上面看起來像半透明淺藍方塊的電源艙蓋板（`lPsuBay`）；電源跟托盤一起沿滑軌推入（r2 的 `slide("lPsu")` 被寫進註解沒生效，電源會先浮在空機櫃裡，已修）；念到「電源」只亮拉把與燈。`PSUMOD` 拉把加粗、改深色、往外凸；新增 `MIRZ()` 把模組前後翻面。
- s9（H 站）機殼：底盤、側板、後板改槍灰金屬（新材質 `gunm`），底盤邊條補通風孔陣列、固定螺絲、導槽；側板上緣折邊補通風長孔、螺絲加大；外側加往外凸的 U 形提把；後板上緣補通風孔與螺絲。
- s6 引線：處理器標籤中心 x 560→500、網路晶片 860→880，兩條線在錨點端拉開。
- s5（物理建議）：小店、大店推進改 20 幀（size−14／size−10 起，size+6／size+10 到位），尺寸牌「小店」size+7、「大店」size+11 才出（各 ≥45 幀）；三間店間距 2→4.4 單位（全尺寸約 65px）。
- 輪子轉向：WHEEL_ACT 角度＝推進距離÷輪半徑，軸 +z、右手定則；冷藏櫃、收銀台往 +x 推＝順時針（從鏡頭看），烤箱、廚房推車往 −x 推＝逆時針，和推進方向一致（程式推導；抽格輪子在門框後方、輪標記太小，無法逐幀目視確認）。
- 本機無配音檔：抽格用 `public/audio/tech-system-refdesign/` 依 timeline 長度補的無聲 wav（不進 git，正式渲染要換回真配音）。
- s9 鏡頭：拉遠那一格改 case−16 起 24 幀（原 case−6 起 30 幀），在後板滑到位前完成，後板上緣不再從「機殼」標籤後面經過（加深機殼顏色後抽格看出來的）。
- 六項檢查（配音版時間軸）：validate 0 error（208 warning，同類）｜layout-check 0 error、5 warning｜card-overlap 0 error、0 warning（68 時間點）｜kinematics 0 error｜flow 0 error（2 條）｜precheck 0 error、0 warning。
- 重疊抽格：受影響片段每 15 幀（0.5 秒）全解析度，全新資料夾＋FORCE=1：`out/fix-r3-final/`（s5 556–640、s6 628–882、s9 1224–1322、s11–s13 1474–1848，另加 1239、1269、1278、1585、1600、1706、1745；本機，不進 git）；1600 幀背板上緣 y287。

## r4（12/04，物理複審 r3 必改 1＋建議 1；沿用配音版時間軸 1944 幀，幀號不變）
- 必改 1（f1675 托盤＋電源在畫面中央半透明浮現）：`LDZ` 5→30，起點落在畫面下緣外（rect-probe f1675 上緣 y1992＞1920），沿滑軌方向往機櫃推進，2 幀淡入發生在畫面外。推進途中改由同形複本 `lCaseIn`（gen-model 複製 lCase＋lPsu 全部零件，背景層、不算主素材）代演；正本 lCase／lPsu 同步移動但隱藏，到位那一幀原地交棒（複本演到 f1694、正本 f1695 起），幾何、材質、位置相同，看不出交棒；`lCaseHi`／`lPsuHi` 高亮同時套到複本。
- 「機殼」標籤延到 case+10（f1688）才出：托盤已進到字卡上方，引線不再往下穿過字卡指到畫面外。
- 建議 1（f1299「散熱」引線壓過合攏中的右側板）：`hFan` 錨點由風扇框右角（GX+12.2）移到中右（GX+8.2），引線在機殼內側落下，不經過右側板。
- 六項檢查：validate 0 error（210 warning，同類）｜layout-check 0 error、4 warning｜card-overlap 0 error、0 warning｜kinematics 0 error｜flow 0 error（2 條）｜precheck 0 error、0 warning。
- 抽格（全新資料夾＋FORCE=1，全解析度，本機不進 git）：`out/fix-r4-final/`：1295–1305 逐幀、1314、1670–1696 逐幀、s12 每 15 幀（1611–1746）、1701。1670–1681 托盤都還在畫面下緣外（機櫃空位維持空的），1682–1686 從字卡後方沿滑軌往上推進、全程不透明，1694 到位、1695 交棒無跳動。

## v7（12/04 子室：方案 B 念稿＋乙案步調）
- 念稿：tw-rotation claude/tc-system-voice-plan-v7 ec13ceb 方案 B（另一套做法／哪幾樣／一百多款，「種」0 筆；主控 12-04 裁示為正本）。
- 步調：`run-v7.sh`（TECH_HOLD 0.80、TECH_RAMP 12、ALIGN_TRANS 15、SILENCE/GAP 1.0、PACE v7）；genscript 讀 TECH_HOLD／TECH_RAMP。
- 無聲時間軸 2025 幀＝67.5 秒；tech-checks（ci/check/refdesign-v7）六項 0 error（layout 4 warning、precheck 1 warning）。
- 無聲預覽：ci/preview/refdesign-v7 cebec2f `out-preview/tech-system-refdesign-silent-720p.mp4`（720×1280、67.5 秒）。
- 配音：第 1 抽 f0 144.1 不合格（音高高）；第 2 抽 429 未生成，等 12-05 16:00 重置（見 docs/tts-ledger.md）。
- 待配音後重看：標籤 <45 幀（s7「100 多種組合」43、s9「散熱」36、s12「風扇」41）。
