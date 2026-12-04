# ②Reels 產線交接（上游 v7 第三棒 → Reels 子聊天室，2026-12-05）

前任：session_018gakVRfRKsx69Ua57XuLBm（上游 v7 第三棒／②Reels 產線）。本檔放在 AI-Mp4 main（本 session 只能存取 miaozike/ai-mp4，讀不到 tw-rotation）。

## 一、上游 v7（tech-upstream）— 產線目前這一支
- 分支 `claude/tech-upstream-v7`，最新 commit 見分支頭（工作 c6a8345＋workflow 修正數筆）。交接細節在 `videos/tech-upstream/handoff-v7.md`「18:00 第三棒」段。
- 停頓乙案已改：run-v7.sh TECH_HOLD 0.80、ALIGN_GAP_MAX 1.0、SILENCE_MAX 1.0、pace-check v7 tail 0.85–1.00（bc4b7ef）。
- 整支第 3 抽（益隆）：f0 129.7（126–136 ✔）；益「203→107 Hz」高起急降，tone-check 因 FA 框短判不過 → 交 Andy 耳聽。原始錄音 `ci/measure/take3`（25973ab）`videos/tech-upstream/v7-pron/full-take3/raw.wav`；短檔 `result/clips/`。
- **耳聽預覽（含畫面＋配音）**：分支 `ci/voiced/take3` commit 582e2f3，`out-preview/tech-upstream-voiced-preview.mp4`（1080×1920、120.3 秒）；`out-preview/tech-upstream-prep.log`。
- 預覽 pace-check v7：字速 4.09 ✔、換幕 0.90–0.93 ✔；**鏡頭停留不足 2 處**（s7 公司卡 @7.13 停 1.73<2.0、s12 @5.50 停 1.27<1.5）→ 正式版前改 genscript cue／minSec。
- TTS：上游 12-04 已用 5／6（試聽、整支 1–3 抽、意隆單句），剩 1；12-05 16:00（台北）重置。
- **下一步**：等 Andy 看預覽裁示第 3 抽 → 放行：修鏡頭 2 處 → 用 voiced-preview 流程出正式片（或 render-chunks）→ 傳字速給系統廠配音；不放行：tts-pitch-take 再抽（注意 tts-pitch-take.sh 內 LO/HI 仍寫 115–135，要改 126–136 或手判）。

## 二、S-03 準系統（tech-system-l6）
- 分支 `claude/tech-system-l6` 96b63a3：hold 0.95→0.80（乙案）、s1–s4 主板只留空座、繪圖晶片模組 s5 念到「繪圖晶片基板」才落下（上級指示修 0:20 矛盾）。r3 念稿／步調複審 9.0 過，3D 獨立 r3g 9.0 過。
- 無聲預覽 `ci/preview/l6-sock` f636488 `out-preview/tech-system-l6-silent-720p.mp4`；改前改後並排 1e04a2b `docs/reviews/l6-sock-frames/`。
- 卡點：念稿 243 字 vs Andy 乙案轉述 248 字，待持有 tw-rotation 者逐句比對 c211a736；未配音。

## 三、GitHub Actions（本室新增，聊天室只觸發、讀結果；皆推 ci/** 分支觸發，結果 [skip ci] 提交回同分支）
| workflow | 觸發分支 | ci-job.txt | 做什麼 |
|---|---|---|---|
| tts-measure.yml | ci/measure/** | 工作資料夾（job.json＋原始 wav） | 正式後處理、f0／IQR／重心、fa 對齊、tone-check＋短檔 |
| tech-checks.yml | ci/check/** | slug | validate、layout、card-overlap、kinematics、flow、precheck（有配音才 pace） |
| preview-silent.yml | ci/preview/** | slug | 4 台分段無聲渲染 → 720p |
| voiced-preview.yml | ci/voiced/** | slug／原始錄音路徑／run 腳本 | Actions 上 resplit＋align＋genscript → 8 台帶音軌分段 → 混片尾音 1080p |
- workflow 檔在各工作分支（tech-upstream-v7 有 tts-measure、voiced-preview；tech-system-l6 有 tech-checks、preview-silent），未進 main。
- 已知：card-overlap 在 Actions 字型未載入（字型 無），正式前用鏡像字型再跑。

## 四、注意
- 大 repo 用 `git fetch --filter=blob:none`＋sparse worktree；本機沒有 node_modules／torch，一切量測渲染走 Actions。
