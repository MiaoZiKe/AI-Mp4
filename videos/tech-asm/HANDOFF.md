骨架已就緒 a699ed9

# tech-asm（設備大廠-6：ASM 先藝科技，原子層沉積）交接
- 分支：ai-mp4 `claude/tech-asm`（自 `claude/tech-type-mcu` 開）。推送用 `git -c push.negotiate=true push`。上級②頻道主控；本檔由第一位建模製作（骨架＋段 A／B）寫。
- 規範：tw-rotation `docs/marketing/channels/tc/video_rules.md`「★★ 12-11 總整理」＋「12-11 Andy 六點」＋步調表；本資料夾 BRIEF.md、script.md（念稿唯一來源）、research.md、physics-spec.md、visual-spec.md、storyboard_acceptance.md。
- 框架＝照 `videos/tech-type-mcu`（HANDOFF.md 有完整說明）：三段各改自己的檔，主檔擋越界。

## 檔案分工（★ 只改自己那一列）
| 檔 | 內容 | 誰改 |
|---|---|---|
| `gen-model.mjs`、`lib/kit.mjs` | 主檔（匯入三段 build()、越界檢查、寫 model.json）、共用積木（MCU 原樣） | 不改 |
| `genscript.py`、`seg/kit.py` | 主檔（念稿逐幕比對 script.md、組裝、標籤／公司卡檢查；ASM_END=A\|B 片尾兩版）、工具 run／lab／shot／cut_drift／hid／card…（END＝s13） | 不改 |
| `seg/ab.mjs`＋`seg/ab.py`＋`src/components/three/asm/AB.tsx` | 段 A／B（s1–s4） | 段 A／B |
| `seg/cd.mjs`＋`seg/cd.py`＋`src/components/three/asm/CD.tsx` | 段 C／D（s5–s8） | 段 C／D |
| `seg/ef.mjs`＋`seg/ef.py`＋`src/components/three/asm/EF.tsx` | 段 E／F（s9–s12＋片尾卡 s13） | 段 E／F |
| `src/components/three/HudTypeAsm.tsx`、`asm/common.tsx`、`Hud.tsx`（kind `as-` 轉 HudTypeAsm）、`Brand.tsx`（asm、tel LOGO 已登記） | 2D 卡組裝／共用 | 不改 |
| `run-v2.sh`、`label-object-check.mjs`＋`label-object-entry.ts`、`gap-pipes-check.sh`、`contact-sheet.py`、`genmodel.py`（3D 貼圖 sign-asm／flag-NL） | 工具 | 不改 |
- 2D 卡 kind 一律 `as-<段>-*`（as-ab-five、as-cd-…、as-ef-co）；公司卡 kind 要以 `-co` 結尾（genscript 第 40 條）。新材質名以段名開頭（ab*／cd*／ef*）。
- 3D 貼圖：`tex/brand/sign-asm.png`（ASM LOGO 原檔白底置中）、`tex/brand/flag-NL.png`（荷蘭國旗）。本機 `node scripts/three/make-brand-tex.mjs tech-asm logo:asm flag:NL`；Actions 由 genmodel.py 自動產（public/tex 不進 git）。段 E／F 要別的 LOGO 貼圖，在自己的段檔註明、請主控補進 genmodel.py（本檔屬「不改」，避免三人同時改）。

## 站別（層 id＝前綴＋大寫；x＝站中心）
| 段 | 幕 | 前綴（x） | 備用 |
|---|---|---|---|
| A／B | s1–s4 | a＝單片 ALD 反應腔機台（0；s1、s2、s4）、b＝深溝剖面（100；s3） | c（200）、n（300）、o（400） |
| C／D | s5–s8 | d＝s5 A 脈衝自我限制（500）、e＝s6 吹淨＋B（600）、f＝s7 閥門時序循環（700）、p＝s8 加熱與射頻電路（800） | q（900） |
| E／F | s9–s12＋s13 | g＝s9 環繞式閘極＋記憶體深孔（1000）、h＝s10 公司卡＋台灣據點（1100）、i＝s11 懸念源瓶（1200）、j＝s12 留言＋下一集（1300） | k、r、s、t（1400–1700） |
- 骨架：c／d／e／f／p／g／h／i／j 目前是 `STATION()` 方柱＋`placeholder()`（一鏡＋一張標題標籤）；各段做實際畫面時把自己的 build()／P 整段換掉（保留 SEG／PREFIX／NAMES／ROWS／STA，ROWS 念稿已照 script.md，不改字）。
- 要用段 A／B 反應腔的零件（例如 s5–s8 要反應腔剖面、閥組、晶座、匹配箱），請在自己的段檔另建（前綴不同、x 不同），不要引用 a* 層（站別窗外會被藏）。反應腔尺寸照 visual-spec.md 第一節（單位 1＝10 cm，晶圓直徑 3）。

## 介面時間（各段要接的點）
- **A／B → C／D（s5 開頭）**：段 A／B 的反應腔爆炸「組回」後停在原畫面，並在 `s5:gasA` 起從噴淋頭噴 A 氣體（橙色細粒子層流＝念「先噴第一種氣體」），停到 **`s5:stick-2`**（＝念到「黏上表面」前 2 幀）。
  段 C／D 的 s5 站別窗與第一鏡從 **`ABEND = "s5:stick+34"`** 起（12-12 r2 改：原 s5:stick-2；A／B 在 ABEND−12 起 12 幀青色剖切面從前往後掃過反應腔並淡出，接段 C／D 剖面）（cd.py 已寫好 `ABEND`、`STA["d"]`、s5 第一鏡、標籤起點）。s5 左上小標（zoom「A 脈衝」）照常在 voice-3 換（畫面正在噴 A 氣體，標題相符）。
  原因：爆炸四組各 2 秒＋拆開／組回停留共約 9.4 秒，s4 念稿約 7 秒放不下（同 MCU 的做法：段 A／B 跨進下一幕開頭）。
- **C／D → E／F**：s9:start 換站（無跨幕）。若段 C／D 要跨進 s9，請兩段自己在 HANDOFF 寫明並改 STA。
- **片尾**：s12 念稿依 `ASM_END`（A＝預告驅動晶片｜B＝邀留言）；片尾卡 s13（ef.py END_SCENE，B 版拿掉 kicker／next）。`ASM_END=B bash videos/tech-asm/run-v2.sh silent` 產 B 版（記得再跑一次不帶變數回 A 版）。

## 無聲時間軸（骨架 A 版，30 fps；配音後會變，動畫一律綁幕首／cue）
| 幕 | 幀 | cues |
|---|---|---|
| s1 | 0–102 | prev@0 five@19 who@31 ald@62 |
| s5 | 626–801 | gasA@643 stick@687 full@724 stop@761 |
| s6–s8 | 801–1318 | 見 `python3 videos/tech-asm/genscript.py` 輸出 |
| s9–s12 | 1318–2023 | 同上 |
| s13 片尾卡 | 2023–2155 | — |

## 重跑
```bash
cd /home/user/ai-mp4; export NODE_USE_ENV_PROXY=1   # node_modules 若不在：npm ci --no-audit --no-fund
bash videos/tech-asm/run-v2.sh silent               # genscript → silent-timeline → genscript
node scripts/hook-gate.mjs tech-asm; npm run -s validate tech-asm; node scripts/three/layout-check.mjs tech-asm
node scripts/three/card-overlap.mjs tech-asm; node videos/tech-asm/label-object-check.mjs; bash videos/tech-asm/gap-pipes-check.sh
node scripts/three/make-brand-tex.mjs tech-asm logo:asm flag:NL                       # 本機抽幀前產 3D 貼圖
node scripts/three/frames-dump.mjs tech-asm <dir> 0,52,140 --scale 0.5               # 本機只准抽少量自查
```
- 抽幀走 Actions：`gh api -X POST repos/MiaoZiKe/ai-mp4/actions/workflows/tech-checks.yml/dispatches -f ref=main -f 'inputs[ref]=claude/tech-asm' -f 'inputs[slug]=tech-asm' -f 'inputs[stage]=silent' -f 'inputs[frames]=…'`；取圖 `git fetch --depth 1 origin ci/frames/tech-asm-<run_id> && git archive FETCH_HEAD | tar -x -C <dir>`；存 `out-preview/tech-asm/<段>/`（含 sheet.png）。
- 段落做完寫 `chk/<段>.md`（自評六點＋步調實測值），之後另派審片。

## 進度
- 12-11 骨架：工具鏈照 MCU 複製（slug tech-asm、kind `as-`、END s13、ASM_END A／B）；念稿 12 幕照 script.md；series episode 6（prev 科磊 KLA、next 驅動晶片〔A 版〕）、留言關鍵字 ASM；LOGO：Brand.tsx 登記 asm（Commons ASM_Logo.svg 原檔）、補登記 tel（五大列要用）；荷蘭國旗 FLAGS 已有 NL（2:3、#AE1C28／白／#21468B）。
  - s1 改字：validate「開場銜接」擋第一句沒有「上一集」＋kicker 要「接上集」開頭 → s1 改「上一集五大，還有誰專做原子層？」（13 字，估 2.8 秒念到問號；主控備案 15 字版估 3.2 秒超過 3 秒，不用），script.md 已同步；kicker「接上集：設備五大」。hook-gate 本身不擋「上一集」。
  - 關卡（骨架）：hook-gate 過、validate 0 error、layout-check 0 error、card-overlap 0、label-object-check 0／0／0、--gap 0、--pipes 0。
- 12-11 段 A／B 完成（s1–s4，只改 seg/ab.*、asm/AB.tsx）：
  - 站 a 反應腔機台（YAW −28 成 3/4）：機櫃（ASM 銘板＝LOGO 原檔貼圖 tex/brand/sign-asm.png、荷蘭國旗 flag-NL.png、型號小牌、緊急停止、燈號塔）；下殼剖開前方 100°（260° 立板＋切口亮邊、加熱帶、觀察孔、壓力計、泵送環、半透明陶瓷襯環）；
    組① 上蓋（螺栓、O 形環、法蘭、加熱帶、把手）＋噴淋頭（底面 300+ 孔、氣室、阻流板、進氣管、陶瓷絕緣環、饋入端子）＋射頻組（產生器、半透明匹配箱：可變電容×2＋線圈、黑同軸）；
    組② 晶座（半透明看得到內嵌加熱器、凹袋、三孔、軸、波紋管、熱電偶、供電線）＋晶圓（缺口）＋升降銷三支＋閘閥；組③ 源瓶（保溫套、雙閥、液位窗）＋水氣瓶＋閥組（4 閥、氣缸頭、綠燈）＋保溫管路＋氮氣瓶＋MFC；組④ 抽氣口（ISO 法蘭、蝶閥、致動器）＋深藍幫浦（格柵、接線盒、排氣管）。
    A 氣體：aGasA<k>x<j>（16 方向×3 條停滯點流線、每條 7 顆，橙）；抽氣流 aPumpFlow0–2；高亮 aHi1–4；aHeatGlow、aVlvBlink、aRfBlink；噴淋頭翻面 aShwTilt（rotate angle −65、3D 支點）。
  - 站 b 深溝剖面：兩試片（基板＋深溝），膜 4 層（bPv1–4 一般鍍膜：頂厚、溝口外凸、側壁越下越薄、底薄｜bAl1–4 原子層：各處同厚），沉積粒子 bDep*。
  - 時間（無聲 A 版）：s1 0–102（一鏡不動）、s2 102–215（一鏡慢推）、s3 215–415（深溝一鏡＋XC＝s3:end+6＝400 切回反應腔）、拆開 X0＝402、組 404／464／524／584、組回 R＝644、推近 645–659、A 氣體 s5:gasA（650）起、停到 ABEND＝s5:stick−2（692）。詳見 storyboard_acceptance.md「段 A／B 時間」。
  - 鏡位環境變數：AB_HOOK／AB_CAB1／AB_CAB2／AB_TR1／AB_TR2／AB_WIDE／AB_CLOSE（"x,y,d,仰角"），預設即定案；y 調小＝物件往上。
  - 2D 卡：as-ab-five（s1，五大 LOGO＋問號）、as-ab-name（s2，ASM LOGO＋荷蘭國旗＋先藝科技）、as-ab-trench（s3，厚度條）、as-ab-xpl（s3 尾～s5 頭，爆炸零件表 2×2）。
  - 關卡（段 A／B 提交 310d851，全片含段 E／F）：hook-gate 過、validate 0 error、layout-check 0 error（s1 1 鏡 3.40 秒、s2 1 鏡 3.77 秒、s3 2 鏡最短 6.17 秒、標籤最短 2.20 秒）、card-overlap 0、label-object-check 0／0／0、--gap 0 段、--pipes 0 條。
  - 抽幀：Actions tech-checks run #154（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48878250795，sha da591d4＝310d851＋段 E／F，段 A／B 檔相同；gates 全過）→ out-preview/tech-asm/A（f0–f380 共 11 張＋sheet.png）、B（f402–f692 共 13 張＋sheet.png）。
  - 共用工作樹注意：三段在同一個工作樹平行改，跑 genscript 時別段半成品會讓整支報錯。段 A／B 是在暫存 worktree（HEAD＋只換本段檔）跑關卡與抽幀、提交本段檔＋當時重產的 model／script／timeline，別段的未提交改動沒動到；各段提交前請自己重跑 run-v2.sh silent 重產再提交。

## CEO（ASM 製作室）進度備忘（12-11 晚）
- 已完成：BRIEF、research（查證 2026/12/11）、physics-spec／visual-spec、念稿（A／B 片尾，主控 12-11 指示：配音先錄 A 整支）、骨架 a699ed9。
- 進行中（子 agent 平行）：段 A／B（骨架作者，等 Actions 抽幀）、段 C／D、段 E／F、精選文章（tw-rotation 分支 claude/tech-asm-article，id 2027-02-07-tech-asm，三方審）。
- 待辦：三段 CHK 審片（animation-director＋reviewer＋mechanical-engineer 物理）→ 合併全片關卡 → voice-ack.md＋配音 A 版一抽（run-v2.sh post，atempo 1.05、換幕 0.7、pace v9q）→ Actions 渲染 → 整支有聲片交主控（md5、文章網址、15 條對照表）。

## 段 E／F（s9–s12＋片尾卡 s13，第三位建模）
- 12-12 製作完成（6360b09，只改 seg/ef.*、asm/EF.tsx、chk/EF.md）：s9 環繞式閘極剖面（ALD 膜一圈一圈包住三片通道）＋記憶體深孔（口壁底同厚），出處「ASM 官網技術文章（公司說法）」；
  s10 公司卡 as-ef-co（ASM LOGO 原檔只位移滑入＋荷蘭國旗＋「單片式原子層沉積」「市占 >55%（公司說法，2025）」＋台灣地圖林口／新竹／台中／台南／高雄 念到才亮、標媒體報導；出處 ASM 2025 年第四季投資人簡報），3D 單片式 ALD 模組＋銘板；
  s11 加熱源瓶＋載氣冒泡＋前驅物細粒子沿保溫管路＋立體大問號；s12 A 面板＋驅動晶片／B 三支氣瓶，2D 留言卡照 MCU；片尾卡照 MCU 參數（B 拿掉 kicker／next）。
- s10 beat 由 company 改 claim（與 s2 撞名，左上小標會顯示錯；念稿字不變）。鏡位可用環境變數 EF_G1／G2／H1／H2／I1／I2／J1／J2 試。
- 關卡（A、B 兩版，最後回 A）：hook-gate 過、validate 0、layout-check 0、card-overlap 0、label-object-check 0／0／0、--gap 0、--pipes 0；s9–s13 步調：鏡頭最短 3.97 秒（s11）、標籤最短 2.53 秒、每幕 ≤2 張。
- 抽幀：Actions tech-checks run 48878079490（#153，gates 全過）→ out-preview/tech-asm/EF/frames（22 幀＋sheet.png）。因 Actions 讀已提交的 model.json／script.json，本段另推 `ci/tech-asm-ef`（6360b09＋重產共用產出）給抽幀用，不合回本分支。
- 待審疑點見 chk/EF.md（s12 無 3D 標籤、s11 問號提早 8 幀、s9 結尾白色脈衝讓膜色偏白）。

## 段 C／D（s5–s8，第二位建模）
- 12-11（ca61b16）：只改 seg/cd.mjs、seg/cd.py、asm/CD.tsx、chk/CD.md、out-preview/tech-asm/CD/。
- 站 d／e：反應腔剖面（上蓋螺栓＋O 形環、噴淋頭擴散氣室＋阻流板＋段狀小孔、襯環、晶座加熱絲截面、升降銷、軸＋波紋管、抽氣口→集氣管→蝶閥→深藍幫浦）＋三顆快速閥（A 橙／吹淨 灰藍／B 青，綠燈開閥才亮）＋放大鏡（2 排 × 8 羥基格點）。
  s5：ABEND 起 A 層流（8 道 × 3 並排 × 10 顆，提早 45 幀在畫面外開跑＝切入就滿），stick→full 16 格逐格佔滿、full 起彈開被帶走；s6：殘餘 A＋淡黃副產物 purge+20 收完、吹淨 gasB−6 收、B 在 gasB 進（A、B 不同時），layer 起新層亮起＋重新長羥基。
- 站 f（s7）：閥組＋放大反應空間；start→cycle 第一圈最後一步吹淨，cycle+8 起快轉 4 圈（閥燈 A→吹淨→B→吹淨、每圈長一層，共 5 層），結束後停 ≥48 幀。2D 卡閥門時序圖、第 N 圈、約 0.1 奈米／循環（示意）。
- 站 p（s8）：加熱電路（直流電源→溫控器→鋸齒加熱絲→回電源、熱電偶回授、晶座 灰→暗紅→橙）＋射頻電路（產生器→同軸→匹配箱 C1／L／C2→絕緣饋入→噴淋頭→電漿→接地→回產生器，電流點來回＋同軸正弦＝交流）；B 閥 rf−8 起、電漿 plasma 起只在兩極間。
- 所有依時間軸算的幀（逐格佔滿、快轉圈長、標籤起訖）都由 cd.py `_fr()` 讀 timeline.json 現算；配音後照 run-v2.sh post 重跑即跟著走。鏡位環境變數 CD_D1／D2／E1／E2／F1／F2／P1／P1b。
- 關卡（主工作樹含三段現況）：hook-gate 過、validate 0 error、layout-check 0 error（s5 1 鏡 3.87 秒／標籤 3.80；s6 1 鏡 5.60／2 張最短 2.10；s7 1 鏡 4.37／2.07；s8 1 鏡 7.27／3.03）、card-overlap 0、label-object-check 0／0／0、--gap 0、--pipes 0。
- 抽幀：Actions tech-checks run 48879317894（#156，gates 全過）→ out-preview/tech-asm/CD/frames（52 幀＋sheet.png）。同 E／F 做法另推 `ci/tech-asm-cd`（ca61b16＋重產共用產出，sha 4d6e3d2）給抽幀用，不合回本分支（第一次 run 48878819574 讀到骨架舊 model.json，作廢）。
- 待審疑點見 chk/CD.md（整站縮在 2D 卡之上、s8 加熱電路元件偏小、s7 快轉每步 2–3 幀、s6 新層停 1.53 秒貼下限）。
- r2（84103d0）：審片 r1 七點修完（第一道氣體、粒子細而多、氣體分段到達、放大鏡 12 格、s8 電源溫控器放大；4.4 秒間隔在 s13 不在本段；s5 仍綁 ABEND）。抽幀 run 48881951786（#158，ci/tech-asm-cd2＝主工作樹現況＋script.md「第一道」、ab.py「主打」副本）→ out-preview/tech-asm/CD/frames（54 幀＋sheet）。注意：script.md 還是「第一種」、ab.py s1 還是「專做」，主分支 genscript 會擋到兩邊同步。
- 12-12 段 A／B r2（審片 r1 必改 7 點＋可改 4 點）：s1 念「主打」＋封面同步（genscript.py cover 一行）；s2 出處「ASM International 2026 年中期報告、科技新報」；
  s4 拆開 X0＝s3:end+6 到位 +8 → 停 30 幀 → 組①＝s4:top−25（無聲 438），之後每組 60 幀（② 498／heat 488、③ 558／src 531、④ 618／vac 593）；組回 R＝678（8 幀到 686）＋推近 14 幀 → 停到 SW＝ABEND−12（716）→ 剖切面掃 12 幀 → ABEND＝s5:stick+34（728）。
  組② 晶座往前下拆（−Y 2.6、+Z 3.8：晶座半透明露出加熱絲、升降銷伸出、晶圓在上）；組④ 改腔底抽氣（腔底 ISO 法蘭→抽氣管→節流蝶閥→轉向→深藍幫浦，往左後拆，不在閘閥下）；
  氣體粒子 depth（被實體擋住不穿畫）、內圈流線先貼晶圓再徑向往外、拿掉陶瓷襯環（粒子不穿實體）；噴淋頭翻 65° 後用反向轉動平滑翻回；外圈改白色陶瓷；爆炸鏡頭推近約 9%；2D 卡上移到 y1150（不碰角框）。
- 12-12 r2（a688a88）：A／B 差 s11＋s12（ef.py 讀 ASM_END；A 新站 k：晶圓→面板像素→問號指向驅動晶片，s12 推近驅動晶片＋標籤）；s10 出處改「ASM 2025 投資人日簡報（公司自行估計）」、據點「ASM 官網新聞、科技新報」；s9 改琥珀脈衝；片尾卡 4.0 秒、bubbleAt 36（事件間隔 ≤4 秒）。A／B 關卡 0 error；抽幀 run 48882922081 → out-preview/tech-asm/EF/r2。右下「示意圖」碰角框屬共用 Hud.tsx（x1−24），本段不能改，請主控處理。
- r3（662330d）：review-r2-mech 中央流線穿晶圓／晶座／軸已修（不取中央孔＋取到就報錯），粒子再打散；新關卡 videos/tech-asm/particle-solid-check.mjs（Actions 自動跑，0 不過）。抽幀 run 48885415130（#163，ci/tech-asm-cd3，gates 全過）→ out-preview/tech-asm/CD/frames（47 幀＋sheet）。
- 12-12 CEO：無聲時間軸要「疊代到穩定」才是定版——run-v2.sh silent 只跑一輪會停在 71.03 秒且 s3 標籤不過；再跑 silent-timeline＋genscript 兩輪穩定在 77.53 秒，全部關卡＋explode-sync-check＋particle-solid-check 皆過。genscript.py 第 126 行 cue 名稱改可含大寫（gasA）。配音後以實錄時間軸為準，重跑兩支新檢查。
