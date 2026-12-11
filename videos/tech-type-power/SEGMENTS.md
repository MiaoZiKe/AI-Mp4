# T-3 分段製作說明（tech-type-power｜電源管理晶片）

三位製作同時開工、各改自己的檔，不互踩。主檔（gen-model.mjs、genscript.py、HudTypePower.tsx）只負責匯入與組裝，**而且會擋越界**（改到別段的幕、用別段前綴、覆蓋共用材質 → 直接報錯停下）。

## 一、分段與檔案

| 段 | 幕 | 3D 站別（gen-model） | genscript 每幕設定 | 2D 卡 | 2D 卡 kind |
|---|---|---|---|---|---|
| A＋B | s1–s3 | `seg/ab.mjs` | `seg/ab.py` | `src/components/three/power/AB.tsx` | `tpw-ab-*` |
| C＋D | s4–s5 | `seg/cd.mjs` | `seg/cd.py` | `src/components/three/power/CD.tsx` | `tpw-cd-*` |
| E＋F | s6–s10＋片尾卡 s11 | `seg/ef.mjs` | `seg/ef.py` | `src/components/three/power/EF.tsx` | `tpw-ef-*` |

- 各段 `.py` 的 `ROWS` 是該段的念稿列（念稿、字幕短語、英文、cue、關鍵詞、出處、headSec、左上小標）。**念稿一字不改照 script.md**（主檔逐幕比對 script.md，不一致就停）；cue 可以自己加（cue 文字必須出現在念稿裡）。
- 出處目前都寫「示意動畫」（s8 是「立錡官網」「媒體報導」），各段依查證結果改正式名稱；validate 擋 `.md／.json／research／下一集／TODO／待查`。
- s8 公司卡（第 40 條、#146）：cue `rt` 是 `co+hl`，卡片 kind 一定要以 `-co` 結尾（主檔公司卡檢查靠這個找卡）。**TODO-LOGO**：`public/logos/richtek.svg`（或 .png）由另一位查證中，目前 EF.tsx 畫虛線佔位框；檔案到位後照 `HudTypeAi.tsx` 的 `Co`（`LogoSvg`／`logoW` from `../Brand`）換掉，`seg/ef.py` 的 `logo` 欄位填正確檔名。

## 二、站別代號與 x 範圍（層 id＝前綴小寫字母＋大寫開頭，例如 `bPhone`、`fInd`）

| 段 | 前綴（現用） | x | 備用前綴（x） |
|---|---|---|---|
| A＋B | a＝s1 開場、b＝s2 多種電壓、c＝s3 水塔 | 0、100、200 | n（300）、o（400） |
| C＋D | d＝s4 手機爆炸、e＝s4 封裝爆炸（骨架先藏）、f＝s5 降壓電路 | 500、600、700 | p（800）、q（900） |
| E＋F | g＝s6 晶粒分區、h＝s7 類比、i＝s8 公司、j＝s9 洗衣機、k＝s10＋片尾卡 | 1000、1100、1200、1300、1400 | r（1500）、s（1600）、t（1700） |

- 每段一律只建自己 x 範圍內的東西（A＋B x 0–499、C＋D 500–999、E＋F 1000–1799），避免一站的遠景拍到別段的站。
- 動作 id、錨點 id 也要用本段前綴開頭（`bSplit`、`fPhaseA`…）。新材質／色票用段名開頭（`abWater`、`cdInd`、`efWash`），**不准覆蓋既有的**（gen-model 會擋）。
- 站別時間窗：在自己 `.py` 的 `STA = {"前綴": [(出現, 消失), …]}`，主檔自動把該前綴所有層在窗外隱藏（空串列＝全片藏）。
- 要整站平移／斜擺：在自己 `build()` 最後呼叫 `SHIFTZ("前綴", dz)`／`YAWST("前綴", [cx,0,cz], 度)`，只准動自己的前綴。

## 三、幀範圍怎麼取（綁 cue，不寫死幀號）

時間字串一律「幕:基準±幀」，基準＝`start`（幕首）、`voice`（開口）、`end`（念完那一幀，不是幕尾）、或該幕 cue id；同幕內可省略幕名（`"mhz+4"`）。配音後 cue 幀會跟著念稿走，所以動畫、標籤、2D 卡拍點一律綁 cue。genscript 有 timeline.json 時會印每幕幀範圍與 cue 幀。

目前無聲時間軸（原速 4.60 字／秒、念完停 1.0 秒、換幕後 0.15 秒開口；總長 **64.80 秒＝1944 幀**）：

| 幕 | 幀（秒） | cue |
|---|---|---|
| s1 | 0–115（0.00–3.83） | prev@0 grab@20 volt@46 |
| s2 | 115–306（3.83–10.20） | batt@120 one@159 cpu@185 diff@250 |
| s3 | 306–478（10.20–15.93） | bld@318 tank@344 home@396 down@422 |
| s4 | 478–650（15.93–21.67） | pmic@483 valve@548 board@594 |
| s5 | 650–880（21.67–29.33） | sw@675 mhz@714 lc@753 ok@818 |
| s6 | 880–1058（29.33–35.27） | busy@911 rest@931 unused@963 off@1002 |
| s7 | 1058–1308（35.27–43.60） | cont@1083 ana@1148 node@1200 exp@1252 |
| s8 | 1308–1434（43.60–47.80） | rt@1333 pm@1365 |
| s9 | 1434–1645（47.80–54.83） | split@1452 wash@1478 spin@1537 who@1582 |
| s10 | 1645–1830（54.83–61.00） | kw@1663 send@1702 next@1748 mcu@1774 |
| s11 片尾卡 | 1830–1944（61.00–64.80） | — |

## 四、12-11 Andy 新規：原速＋換幕停 1.0 秒（主控轉，取代 T-2 加速設定）

- 配音一律原速 **atempo 1.00**（pace 上限 ≤1.12 保留、不准 <1.0）；每幕**念完停 1.0 秒再換幕**（holdSec 1.0），換幕後 headSec 0.15 秒開口。
- 無聲估算：`TECH_SPEED=4.60`（原速字速，T-2 v4 成品人聲段 5.16 字／秒 ÷ 1.12 反推）、`TECH_HOLD=1.0`；genscript 預設值就是這組，直接跑或 `run-v8.sh` 跑結果相同。
- 語速關卡 `pace-check.py --profile=v9p`：v9 全部（atempo ≤1.12、字速只記錄、鏡頭停留、layout-check「步調」）＋念完到下一幕開口 1.00–1.20 秒。`run-v8.sh` 已設 `PACE_PROFILE=v9p`、`post` 沒給 `--atempo` 自動帶 1.00、`ALIGN_SILENCE_MAX／ALIGN_GAP_MAX=1.15`。
- **v2（12-11 Andy 看 v1：「T-3 速度可以快點」）**：同一抽原始錄音整篇 atempo 1.05、念完停 0.7 秒（換幕無聲上限 0.83）、pace `--profile=v9q`（念完到下一幕開口 0.65–0.85 秒、atempo 固定 1.05）；`run-v8.sh` 預設 `RUN_PROFILE=v2`，`RUN_PROFILE=v1` 切回上面原速設定。見 HANDOFF「v2（加速）」。
- 配音每錄一抽就做整支有聲片交件，自動關卡只當參考，不自行重抽（見 storyboard_acceptance.md）。

## 五、共用積木（三位都只用、不改）

| 檔 | 內容 |
|---|---|
| `lib/kit.mjs` | T-2 gen-model 共用段原樣：材質、`BOX／PA／PIPE／PIPEA／VC／HXC／ZC／SPH／FAN／CHIP／DIMM／BLOCK／OUTLINE／VOUT／DASHRECT／VDASH／PEOPLE／FLOOR／cam`…＋`OLBOX`（描邊層）、`SHIFTZ`、`YAWST`、`plen`、佔位站 `STATION`。共用陣列 `parts／layers／anchors／actions／info／palette／materials` 直接 push／Object.assign。 |
| `seg/kit.py` | genscript 工具：`run／lab／shot／cut_drift／hid／sec／card／arrive／move／pop／gone／swap／at_off／nxt`、`VIS`、`T0／FAR／C／END`、`MODEL／INFO`、骨架用 `placeholder()`。 |
| `src/components/three/power/common.tsx` | 2D 卡共用：`Card／Sv／on／CT／zh／DARK／NAVY`（來自 HudIcTp）、`tAt(o, 名字)` 取拍點幀、色票 `AMBER／TEAL／ABLUE／DAMBER`、`ease`、骨架 `Placeholder`。 |

**各段禁止改**：`lib/kit.mjs`、`seg/kit.py`、`gen-model.mjs`、`genscript.py`、`HudTypePower.tsx`、`power/common.tsx`、`Hud.tsx`、`label-object-check.mjs`／`label-object-entry.ts`、`gap-pipes-check.sh`、`run-v8.sh`、`script.md`、`scripts/**`。需要新共用積木：先寫在自己段檔裡（段字首命名），要提升成共用再跟主控講、由一人統一改。產出檔（`model.json`、`model-notes.md`、`script.json`、`timeline.json`、`storyboard.json`、`_tts.txt`）三段都會重產，**commit 前先 `git pull --rebase`，衝突時直接重跑下方重跑指令再 commit**（不要手合併產出檔）。

## 六、重跑與關卡（每段完成都跑，全部 0 error 才推）

```bash
cd /home/user/ai-mp4; export NODE_USE_ENV_PROXY=1
bash videos/tech-type-power/run-v8.sh silent          # genscript → silent-timeline → genscript（配音前用這個）
node scripts/hook-gate.mjs tech-type-power
npm run -s validate tech-type-power                   # 0 error
node scripts/three/layout-check.mjs tech-type-power   # 0 error，含「步調」：鏡頭 ≥75 幀、同幕 ≤2 鏡、標籤 ≥60 幀、每幕 ≤2 張、同幕不同時
node scripts/three/card-overlap.mjs tech-type-power   # 需要 Chromium；本機沒有就看 Actions 的結果
node videos/tech-type-power/label-object-check.mjs    # 標籤壓件／引線穿件／物件被遮（預設全片；--until <幀> 只查前段）
bash videos/tech-type-power/gap-pipes-check.sh        # --gap 頁首空白（y190 下 >12%／物件 >15%、連續 ≥15 幀）＋--pipes 管路可見（flow 動作 id 以 Pipe 或 Pipe+數字結尾才查）
```

genscript 本身也擋：念稿≠script.md、字幕短語 >11 字、標籤 <60 幀、每幕 >2 張、**標籤 >8 字**、同幕標籤重疊、公司卡（第 40 條）。validate 另擋出處含內部檔名。音高寬窗 PITCH_LO／PITCH_HI 120–155 Hz、禁用 `--allow-pitch` 在配音階段（make-tech／tts-pitch-take）。

## 七、抽幀與渲染：一律走 Actions（不在本機渲染整片）

工作流程檔在 ai-mp4 main（`.github/workflows/tech-checks.yml`），用 inputs.ref checkout 本分支；silent 階段會跑 hook-gate、validate、layout-check、card-overlap，以及 `videos/tech-type-power/*-check.*`（label-object-check.mjs、gap-pipes-check.sh），再依 frames 抽幀（寬 540）＋拼 sheet。

```bash
# 1. 先 push 自己的 commit 到 claude/tech-type-power，再觸發（frames 可寫幀號，或 a-b/step；空白＝每幕中間一幀）
T0=$(date -u +%Y-%m-%dT%H:%M:%SZ)
gh api -X POST repos/MiaoZiKe/ai-mp4/actions/workflows/tech-checks.yml/dispatches -f ref=main \
  -f 'inputs[ref]=claude/tech-type-power' -f 'inputs[slug]=tech-type-power' -f 'inputs[stage]=silent' -f 'inputs[frames]=650-880/15'
# 2. 找自己的 run_id
gh api 'repos/MiaoZiKe/ai-mp4/actions/workflows/tech-checks.yml/runs?event=workflow_dispatch&per_page=20' \
  --jq "[.workflow_runs[] | select(.display_title | startswith(\"tech-checks tech-type-power @ claude/tech-type-power\")) | select(.created_at >= \"$T0\")][-1].id"
# 3. 等跑完（gh run watch <run_id> 或查 status），取圖（容器下載不了 artifact，改從孤兒分支取）
mkdir -p out-preview/tech-type-power/<段>/r1
git fetch --depth 1 origin ci/frames/tech-type-power-<run_id> && git archive FETCH_HEAD | tar -x -C out-preview/tech-type-power/<段>/r1
# 4. 核對 README 裡的 sha 是自己推的 commit；gates/gates.txt 是關卡全文；frames/ 有單幀與 sheet.png
#    自己拼總覽：python3 videos/tech-type-power/contact-sheet.py <frames 資料夾> <輸出.png> [欄數=4] [縮放=0.5]
```

⚠ 同一 slug＋stage 共用一個 concurrency 群組：正在跑的不會被取消，但**排隊中只留最新一個，較早排隊的會被取消**（GitHub 規則）。三段同時要抽幀時，觸發前先查有沒有 queued 的 run（`gh api 'repos/MiaoZiKe/ai-mp4/actions/workflows/tech-checks.yml/runs?status=queued' --jq '.workflow_runs[].display_title'`），有就等它開始跑再觸發；被取消的 run（conclusion=cancelled）重新觸發即可。frames 只抽自己段的幀範圍。
