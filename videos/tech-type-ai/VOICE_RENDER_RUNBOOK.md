# tech-type-ai（T-2）配音後處理 → Actions 分段渲染 → 有聲檢查：一鍵手冊

整理：2026-12-11 13:10 台北（準備室，只做乾跑與量測；沒送任何 TTS 請求、沒呼叫 generativelanguage、沒渲染、沒改 timeline.json／genscript 產物）。
配音：`out/tech-type-ai-take.orig.wav`（git 備份 `videos/tech-type-ai/take/take-20261211-050201-f0137.1.orig.wav`，f0 137.1 Hz、63.57 秒、tts-pitch.json 已記 accepted）。**不要再配音。**

## 〇、目前狀態一覽

| 項目 | 結果 | 待補 |
|---|---|---|
| preflight `--stage=tts` | ✅ 通過（系列、上一集、片尾關鍵字 AI晶片、下一集、objects.md 12 列） | — |
| preflight `--stage=render` | ⚠️ 1 項缺：`docs/reviews/` 沒有含「tech-type-ai」的獨立審片報告 | 見第五節：獨立子 agent 審片 ≥8 分後寫檔 |
| 音高 f0 中位 | 137.1 Hz：preflight（110–150）✅；**make-tech `--take` 關卡是 115–135 → 會擋** | （12-11 起 --allow-pitch 已移除，音高 126–136 Hz 由 make-tech／preflight 擋）舊做法：post 加 `--allow-pitch`（下方指令已含） |
| 起伏 #134 | IQR 8.27 半音（≥6.5 ✅）、10–90% 13.17 半音（≥12 ✅） | — |
| 問句句尾高 ≥2 半音 | ⚠️ 程式量不準（見第一節 3），須人耳 | s1「顯示卡？」、s10「穩住？」聽句尾 |
| 音色（voice-gate 第 2 關） | ✅ 95% 截止 7172 Hz（≥4500）、重心 1220 Hz（≥700）、4–8 kHz 10.0%（≥3.5%） | 捲舌第 3 關要 align 後才能量（post 之後跑） |
| 轉文字比稿 asr-gate（1.0×、目前切幕） | ⚠️ 10／11 幕過；**s1 擋**（錯字率 25% > 22%，最長連續錯 2） | 見第一節 2：是切幕把開頭吃掉，不是念錯 |
| 本機環境 | ✅ `.venv`（torch 2.6.0+cpu、transformers 5.27、pypinyin、numpy）已裝；MMS-300M 模型 1.2 GB 已快取；ffmpeg／flock／node 22／gh 都在 | 環境重建會消失，重裝見第二節 |

## 一、配音檢查結果（逐幕）

### 1. 音高與起伏（`.venv/bin/python -I scripts/voice-measure.py <take>`）
f0Median 137.1 Hz、f0IqrSemi 8.27、f0Range1090Semi 13.17、說話 63.19 秒、純說話 52.3 秒、停頓 25 處（0.15–0.92 秒）。

### 2. 轉文字比稿 asr-gate（lessons #140：自由解碼逐字比念稿，連續 ≥3 字對不上或錯字率超標即擋）
量法：用 tts-manifest.json 的切幕（public/audio/tech-type-ai/01-s1.wav…11-s11.wav，1.0× 未加速）在暫存 worktree 組一份臨時 timeline 跑（不動正式 timeline）。全 11 幕 25 秒（模型已快取）。

| 幕 | 字數 | 錯 | 錯字率 | 最長連續錯 | 對齊信心（最低字） | 結果 |
|---|---|---|---|---|---|---|
| s1 | 16 | 4 | 25% | 2 | 0.825（0.041） | ❌ 擋（錯字率 > 22%） |
| s2 | 21 | 2 | 10% | 2 | 0.887（0.058） | ✅ |
| s3 | 24 | 4 | 17% | 1 | 0.917（0.195） | ✅ |
| s4 | 24 | 5 | 21% | 2 | 0.912（0.036） | ✅（貼線） |
| s5 | 20 | 2 | 10% | 1 | 0.903（0.039） | ✅ |
| s6 | 31 | 4 | 13% | 2 | 0.893（0.081） | ✅ |
| s7 | 26 | 3 | 12% | 1 | 0.912（0.066） | ✅ |
| s8 | 29 | 4 | 14% | 1 | 0.902（0.083） | ✅ |
| s9 | 21 | 0 | 0% | 0 | 0.944（0.409） | ✅ |
| s10 | 17 | 1 | 6% | 1 | 0.961（0.755） | ✅ |
| s11 | 23 | 2 | 9% | 1 | 0.881（0.069） | ✅ |

s1 細節：自由解碼 `ajisishoujidanaoaiweiheyongxianshika`，念稿 `shang✗ yi✗ ji shi✗ shou ji da nao ei✗ ai wei he yong xian shi ka`——開頭「上一」沒解出來。
**原因判定：切幕吃掉開頭，不是念錯。** 同一支原始錄音改從 0.00 秒切到 3.96 秒（多留 0.27 秒開口前）再跑，s1 錯 3／16＝19%、最長連續 2 → ✅ 過，11 幕全過。
處置：post 重切（resplit＋atempo）後一定重跑 asr-gate；若 s1 仍擋，先人耳聽 s1 前 0.5 秒「上一集」是否完整，完整就記錄「切點誤擋」並以 `--no-block` 參考結果放行（須主控同意）；不完整才考慮改稿重配（要額度，主控決定）。

### 3. 問句句尾高 ≥2 半音（#134）
目前沒有現成關卡程式。暫用 fa 逐字時間＋自相關 f0 粗量（八度誤判多，只當參考）：
- s1「…顯示卡？」：末字「卡」量不到有聲幀；末兩字「示卡」比句身中位低 1.8 半音 → **量不到／疑似不過，須人耳**。
- s10「…電壓怎麼穩住？」：末字「住」121 Hz，比句身中位（153 Hz）低 4.1 半音，但比前三字「怎麼穩」（90／107／69 Hz）高約 +5 半音 → **判定不了，須人耳**。
（避免機制建議：把「問句末字 vs 前三字中位」寫成 voice-gate 第 4 關，要主控排工；本室不改共用關卡。）

### 4. 建議 atempo（含停頓目標 4.55–4.85 字／秒，上限 1.18、不准 <1.0）
算法同 pace-check v8：字數＝script.json narration 去標點 254 字；跨度＝各幕說話長÷atempo＋換幕間隔（max(原始間隔÷atempo 上限 0.8, hold 0.55＋headSec 0.15＝0.70)）。

| atempo | 跨度（秒） | 含停頓字／秒 | 純說話字／秒 | v8（4.55–4.85） |
|---|---|---|---|---|
| 1.05 | 60.43 | 4.20 | 4.76 | ❌ |
| 1.10 | 58.00 | 4.38 | 4.99 | ❌ |
| 1.12 | 57.09 | 4.45 | 5.08 | ❌ |
| 1.15 | 55.79 | 4.55 | 5.22 | 貼下限 |
| 1.16 | 55.37 | 4.59 | 5.29 | ✅ |
| **1.17** | **54.95** | **4.62** | 5.31 | ✅ **建議** |
| 1.18 | 54.55 | 4.66 | 5.35 | ✅（上限） |

**建議 `--atempo=1.17`**（留 0.07 字／秒餘裕給 align 的轉場幀數誤差；若 pace-check 實測 <4.55 改 1.18）。

## 二、本機環境（環境重建後一鍵重裝，約 3.5 分鐘）

```bash
cd /home/user/ai-mp4
python3 -m venv .venv \
 && .venv/bin/pip install -q --index-url https://download.pytorch.org/whl/cpu torch==2.6.0 \
 && .venv/bin/pip install -q transformers safetensors pypinyin numpy          # 約 15 秒
# 預下載 MMS-300M（1.2 GB，約 3 分鐘；之後 fa 一次 56 秒錄音約 10 秒）
echo '[{"id":"t","file":"videos/tech-type-ai/take/take-20261211-050201-f0137.1.orig.wav","text":"上一集"}]' | .venv/bin/python scripts/fa.py >/dev/null
```
其他依賴已確認存在：ffmpeg／ffprobe、flock、node 22（node_modules 已裝）、gh、系統 python3 的 numpy。layout-check 不開瀏覽器（3 秒）。

## 三、配音後處理（本機，約 4–6 分鐘）——**等主控通知 genscript 改完才跑**

```bash
cd /home/user/ai-mp4
export ALIGN_PROVIDER=fa ALIGN_SKIP_TRANSCRIBE=1   # 保證 align 不回退 Gemini 聽寫（不呼叫 generativelanguage）
bash videos/tech-type-ai/run-v8.sh post --take=out/tech-type-ai-take.orig.wav --atempo=1.17 --allow-pitch
# post＝genscript → make-tech --dry（hook-gate→atempo→tts-take --resplit→align --force→validate→layout-check→pace v8）→ genscript → validate → layout-check
.venv/bin/python scripts/asr-gate.py tech-type-ai --json=out/tech-type-ai-asr-gate.json   # 約 25 秒；s1 見第一節 2
.venv/bin/python -I scripts/three/voice-gate.py tech-type-ai --raw out/tech-type-ai-take.orig.wav   # 音色＋捲舌（約 30 秒）
python3 scripts/three/pace-check.py tech-type-ai --atempo=1.17 --profile=v8
node scripts/three/tech-preflight.mjs tech-type-ai --stage=render
```
注意：
- `--take` 會把原始錄音放到 tts-take 雜湊路徑、atempo 後覆寫 `public/audio/tech-type-ai/.take-c8f9a55535.raw.wav`（舊檔自動備份到 `out/old-tech-type-ai-take/`）；`--resplit` 只在帶 `--asr` 時才聽寫，本流程不帶。
- 不加 `--allow-pitch` 會在第 1 步被 make-tech 的 115–135 Hz 擋下（137.1 Hz 已由 preflight 110–150 與主控放行）。
- 跑完 commit 時間軸：`git add videos/tech-type-ai/{timeline,storyboard,script,tts-manifest,tts-verify}.json && git commit && git -c push.negotiate=true push origin HEAD:claude/tech-type-ai`（雲端檢查讀的是分支上的 json）。

## 四、Actions 分段渲染（約 1 分鐘推素材＋10–20 分鐘渲染）

前提：preflight render ✅（含 ≥8 分審片報告）、src／scripts 沒有未 commit 改動、HEAD 已推到遠端（腳本會檢查，不符就停）。

**推素材**（`push-render-assets.sh` 沒有乾跑選項；讀程式確認它做的事）：
- 推到分支 `renders/series2`（可用 `BRANCH=` 改），路徑 `assets/tech-type-ai/`：`audio/`（public/audio/tech-type-ai 整包，含原始錄音與 11 幕）、`video/`（videos/tech-type-ai/*.json 快照）、`tex/`（model.json 沒用貼圖 → 空）、`meta.json`（ver、程式碼 commit＝當下 HEAD、totalFrames、時間）、`track.wav`（有 out/tech-type-ai.v1.wav 才帶；本流程沒有 → 雲端自己做音軌）。
- 乾跑檢查已過：storyboard.json 在、public/audio/tech-type-ai/ 在、src／scripts 乾淨、HEAD 760d1bc 已在遠端、renders/series2 存在。

```bash
cd /home/user/ai-mp4
bash scripts/three/push-render-assets.sh tech-type-ai v1
gh api -X POST repos/MiaoZiKe/ai-mp4/actions/workflows/render-chunks.yml/dispatches -f ref=main \
  -f 'inputs[slug]=tech-type-ai' -f 'inputs[ver]=v1' -f 'inputs[asset_branch]=renders/series2' \
  -f 'inputs[chunk]=40' -f 'inputs[jobs]=16' -f 'inputs[conc]=2' -f 'inputs[audio]=cloud'
# 找 run：
gh api 'repos/MiaoZiKe/ai-mp4/actions/workflows/render-chunks.yml/runs?event=workflow_dispatch&per_page=5' --jq '.workflow_runs[0] | {id,status,conclusion,html_url}'
# 成品：renders/series2 分支的 renders/tech-type-ai.v1.mp4（merge 步已跑撕裂幀關卡，0 幀才推）
git fetch --depth 1 origin renders/series2 && git show FETCH_HEAD:renders/tech-type-ai.v1.mp4 > out/tech-type-ai.v1.mp4
```

## 五、有聲檢查 tech-checks（voiced，約 5–10 分鐘）

```bash
T0=$(date -u +%FT%TZ)
gh api -X POST repos/MiaoZiKe/ai-mp4/actions/workflows/tech-checks.yml/dispatches -f ref=main \
  -f 'inputs[ref]=claude/tech-type-ai' -f 'inputs[slug]=tech-type-ai' -f 'inputs[stage]=voiced' \
  -f 'inputs[mp4_path]=renders/tech-type-ai.v1.mp4' -f 'inputs[asset_branch]=renders/series2' \
  -f 'inputs[pace_args]=--profile=v8 --atempo=1.17' -f 'inputs[frames]='
RID=$(gh api 'repos/MiaoZiKe/ai-mp4/actions/workflows/tech-checks.yml/runs?event=workflow_dispatch&per_page=20' \
  --jq "[.workflow_runs[] | select(.display_title | startswith(\"tech-checks tech-type-ai @ claude/tech-type-ai\")) | select(.created_at >= \"$T0\")][-1].id")
# 結果（容器下載不了 artifact，看孤兒分支）：
git fetch --depth 1 origin ci/frames/tech-type-ai-$RID && mkdir -p out/ci-$RID && git archive FETCH_HEAD | tar -x -C out/ci-$RID
```
voiced 會跑：gates（hook-gate、validate、layout-check、card-overlap、自訂 label-object-check）、每幕中間抽幀拼圖、成片 flicker／torn／meta（md5、秒數、幀數、pace-check）。pace 讀分支上的 storyboard，所以第三節的 json 必須先推。

### 渲染前必備：獨立審片報告
檔名 `docs/reviews/2026-12-1X-tech-type-ai-r1.md`（preflight 只認檔名含 `tech-type-ai`；之後輪次 r2、r3…）。格式照 `docs/reviews/2026-12-07-tech-ic-bringup-r8.md`：
標題「# 第 N 輪獨立審片：tech-type-ai（T-2）」→ 審查日期、「審片員未參與製作」、依據（抽幀檔與幀號、script.md、tech-gate-card.md）→ 上一輪必改逐條判定表 → 新發現 → 六面向評分表（① 開頭鉤子 ② 講解像對人說話 ③ 爆炸分解與細節 ④ 運作動畫 ⑤ 片尾互動 ⑥ 版面）→「**總分：(…)÷6＝X**」→ 仍需修改清單。**≥8 才可渲染**，分數由獨立子 agent 判，不可放水。抽幀可先用 tech-checks stage=silent 產。

## 六、轉文字比稿上 Actions 的評估（不實作）
- 已有現成：`.github/workflows/voiced-preview.yml`（推 `ci/voiced/**` 觸發）的 prep 已裝 .venv＋快取 MMS 模型，resplit→align（ALIGN_PROVIDER=fa）→genscript→validate→pace→**asr-gate 不過就不渲染**，再 8 台渲染＋混音，成品提交回同分支。IC-8 就是這樣跑（run 47807301912）。
- 時間：模型快取命中時 asr-gate 約 30 秒；未命中多 3 分鐘下載；prep 整段約 6–8 分鐘（主要是裝 torch 與 playwright）。
- 建議：本機已裝好、25 秒就跑完，**本片在本機跑最快**；若環境又重建，改走 voiced-preview：開 `ci/voiced/tech-type-ai-p1`，根目錄 `ci-job.txt` 三行：`tech-type-ai`／`videos/tech-type-ai/take/take-20261211-050201-f0137.1.orig.wav`／`videos/tech-type-ai/run-v8.sh`。注意 voiced-preview 不做 atempo（直接用原始錄音），要先在本機產 atempo 1.17 版 wav 進 git 再指給第 2 行。
- 若要併進 tech-checks：在 gates job 加裝 .venv＋HF 快取一步、`stage=voiced` 時跑 asr-gate，約多 1 分鐘（快取命中）；屬共用 workflow，要主控排工。

## 七、整條路預估

| 步驟 | 分鐘 |
|---|---|
| 環境重裝（只在環境重建後） | 0（已裝）／3.5 |
| 第三節 post＋asr-gate＋voice-gate＋pace＋commit／push | 5–8 |
| 獨立審片 r1（不含修改） | 15–30 |
| 推素材＋render-chunks 16 台 | 11–21 |
| tech-checks voiced | 5–10 |
| **合計（審片一次過）** | **約 36–70 分鐘** |

## 八、實跑紀錄（2026-12-11 下午，atempo 1.17）
- post 跑完。先前的 3 個版面錯誤加上 s9 鏡頭停留不足，用 genscript 最小修正解掉：s2「一格＝一串乘加」改成 start+16 才進（鉤子大字隨轉場退場後）；s4「一操場小學生」改成 kids+12 才進（「上千個小核心」退場後）；s9 創意電子、世芯兩個 cue 改成 co+hl（公司卡期間本來就是同一個鏡頭，現在語速關卡不再把它們算成換鏡）。念稿、轉場、換幕規格都沒動。
- 關卡：asr-gate 11 幕全過（s1 19%／s2 5%／s3 17%／s4 17%／s5 10%／s6 13%／s7 12%／s8 14%／s9 0%／s10 18%／s11 13%，最長連續錯 ≤2）；pace v8 含停頓 4.63 字／秒、換幕 0.67–0.80 秒、鏡頭 12 段全過；validate 0 錯、layout-check 0 錯、card-overlap 0 錯、label-object-check（--gap --pipes）0 錯、hook-gate 過、preflight render 過；起伏 IQR 8.19 半音、10–90% 12.97 半音（加速後 f0 139.5 Hz）。
- 參考（不擋）：genscript 提示有 7 張標籤顯示不到 45 幀（s3 幾位教授 44、題目一張張排隊進 32；s4 舉手＝同時開工 39；s5 一次全部做完 44；s6 供電電感＋電容 40、晶粒＋HBM 並排 43、底座：中介層＋載板 34），原因是配音後時間軸變緊，不在本次授權修正範圍。

## 九、已知問題：捲舌念偏（voice-gate 第 3 關，不擋、不重配，交件時請 Andy 人耳判斷）
24 個捲舌聲母字有 12 字念偏（50%，門檻 ≤10%）；ㄔ 重心中位數 6549 Hz（門檻 ≤6500）；風險詞念偏 0。#134 規定只交一版，重配要 Andy 先開口。

| 時間（秒） | 幕 | 稿字（所在詞） | 聲母 | 摩擦重心 Hz（≥6900＝念偏） |
|---|---|---|---|---|
| 0.33 | s1 | 上（上一集） | ㄕ | 7043 |
| 16.47 | s4 | 只（只會簡單算術） | ㄓ | 7275 |
| 17.40 | s4 | 術（簡單算術） | ㄕ | 7602 |
| 21.27 | s5 | 術（大量簡單算術） | ㄕ | 7282 |
| 26.53 | s6 | 著（旁邊疊著） | ㄓ | 7174 |
| 29.80 | s7 | 這（這麼多人） | ㄓ | 7854 |
| 30.57 | s7 | 時（同時算） | ㄕ | 6904 |
| 31.10 | s7 | 吃（吃電又燙） | ㄔ | 7108 |
| 36.53 | s8 | 商（雲端服務商） | ㄕ | 7015 |
| 37.47 | s8 | 身（量身訂做） | ㄕ | 7060 |
| 44.20 | s9 | 這（這類晶片） | ㄓ | 7216 |
| 47.70 | s10 | 時（同時搶電） | ㄕ | 7084 |
（時間是 voice-gate 依對齊後 timeline 給的秒數。）

## 十、成品（v1）
- 渲染 run 48720112931（16 台，05:21–05:33 UTC，約 12 分鐘）：1787 幀、59.567 秒、32 MB、撕裂 0 幀、md5 28955a01e5bf8f0950017cd1a6b43248。
- 有聲檢查 tech-checks run 48721640956（約 2 分鐘，README sha 021c4a4）：gates 全過、flicker E 各幕平均 ≤1.32（門檻 1.6）、奇偶 O 各幕平均 ≤1.22（門檻 8；s12 片尾卡最大 12，19/114 幀 ≥3 區塊）、torn 0、pace 4.63 字/秒；ffmpeg silencedetect（−45 dB、≥1 秒）沒有無聲段。
- 檔案位置：`renders/series2:renders/tech-type-ai.v1.mp4`、`claude/tech-type-ai:out-preview/tech-type-ai/tech-type-ai.v1.mp4`。

## 十一、v2（12-11 下午）
- 7 張標籤 <45 幀已修（genscript）：s3 大核心（cpu-4 起）→幾位教授→題目排隊依序提前接棒，最後一張到 s4:start+2（再晚會在轉場壓到 s4 操場與小學生，label-object-check 第一版 v2 抓到，已重渲）；s4「舉手」延到 s5:start+7、s5「排隊」晚 2 幀進；s5「一次全部做完」延到 s6:start+10；s6 三張依序接棒，最後一張延到 s7:start+14，所以 s7「上千核心同時算」改成 start+16 才進、「粗壯供電」晚 5 幀進。念稿、時間軸、轉場都沒動。
- 避免機制：layout-check-entry.ts 新增「標籤時長」檢查（實際播放 <45 幀，asOf ≥2026/12/11 判 error，舊片 warning），validate 與 tech-checks gates 都會跑到；genscript 的「標籤 <45 幀」也改成結束碼 1。用 021c4a4 的標籤設定驗過：layout-check／validate 7 error，genscript exit 1。
- s12 奇偶 O 最大 12 的那幾幀（1680–1721，片尾卡進場）：大位移幀的隔幀差大多 ≥ 相鄰差，屬於合法運動；1681、1693 隔幀差略小於相鄰差（18.8 對 20.1、15.1 對 17.7），研判是進場回彈；1729–1730 灰階差 <1，是雜訊。不是閃爍。
- s2：第一次修正（標籤 start+16）在轉場中留下 12 幀頁首空白（label-object-check --gap 第 111–123 幀 12.9%）。改成 s2 換層級 zoom 提早到 start+2（鉤子大字在轉場中先退），標籤改 start+10 接上，--gap 與 layout-check 都 0。
- 更正：前兩次回報的「label-object-check（--gap --pipes）0 錯」，實際只跑了 --gap／--pipes 段，A／B 段（壓件、引線）沒跑到。v1 在 tech-checks gates 有跑 A／B 段且通過；之後三段（預設、--gap、--pipes）都要分開跑。

## 十二、v3-preview（12-11 下午，預覽用，正式版需重配）
- 用途：只給 Andy 判斷「金手指第三版說明句方向對不對」。錄音＝videos/tech-type-ai/take/take-20261211-063605-f0152.9-reject1.orig.wav（tts-pitch.json 紀錄保持 reject1），atempo 1.12。
- **請 Andy 聽 s7 35.2–35.9 秒「還要用液體把熱帶走」**：asr-gate 判「液體把」連續 3 字念不對（自由解碼 yongtr），本次 `--no-block` 只記錄。其他 10 幕過（s1 12%、s2 5%、s3 8%、s4 4%、s5 10%、s6 13%、s8 7%、s9 10%、s10 12%、s11 9%）。
- preflight render 預覽跳過（tts-pitch.json 沒有這抽的收件紀錄）。
- 渲染 run 48731911277（16 台，06:53–07:06 UTC）：1824 幀、60.80 秒、35 MB、md5 80d2fcafd2d3e07a8199024a84392881；有聲檢查 tech-checks run 48733661487。
- 檔案：`renders/series2:renders/tech-type-ai.v3-preview.mp4`、`claude/tech-type-ai:out-preview/tech-type-ai/tech-type-ai.v3-preview.mp4`。

## 十三、v4（出處列修正版，供 Andy 與 v3 二選一）
- 只改畫面下方出處列（research.md → 真實來源短名），配音、時間軸、念稿同 v3。渲染 run 48735467829：1824 幀、60.80 秒、md5 c41b0eb96b68ff31a57c6c95841f3ed7；有聲檢查 run 48737192979 全過（撕裂 0、語速 v9 過）。
- 檔案：`renders/series2:renders/tech-type-ai.v4.mp4`、`claude/tech-type-ai:out-preview/tech-type-ai/tech-type-ai.v4.mp4`（抽幀總覽 out-preview/tech-type-ai/v4/sheet.png）。
