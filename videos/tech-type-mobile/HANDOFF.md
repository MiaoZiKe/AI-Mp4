# tech-type-mobile（T-1 手機晶片）交接

- 製作室：②影片 T-1 製作室（12-11 開，opus）。上級②頻道主控 session_018gakVSuuzr7H1xUoGza1H8。
- 分支：ai-mp4 `claude/tech-type-mobile`（從 claude/tech-ic-massprod a477b13 開；main 無共同祖先不准併）。
- 規範：tw-rotation video_rules.md「12-11 Andy 六點」、lessons #161；本資料夾 storyboard_acceptance.md；段落 CHK 紀錄 chk/。
- 進度：
  - 12-11 念稿 script.md（258 字、0 數字、3 比喻）、六點分鏡驗收表完成；研調（semi-chain-analyst）、物件細節＋物理表（mechanical-engineer）進行中。
  - 12-11 建模／製作工程師：骨架（gen-model.mjs、genscript.py、run-v8.sh、shot_tune.json、assets.md、model.json、script.json、無聲時間軸）＋段落 A（s1）完成，自檢 chk/A-self.md、總覽 chk/A-sheet.jpg、抽幀 chk/A-frames/。等審；審過才做段落 B（s2–s3）。
  - 指令：`bash videos/tech-type-mobile/run-v8.sh gen`（產檔＋三關卡）；`bash videos/tech-type-mobile/run-v8.sh chk <段落> <幀,...>`（抽幀＋總覽）。手機站鏡頭可用環境變數 SX／SY／SD、標籤 LX／LY 試（預設值即定稿）。


## 配音後到交件（逐步指令清單，12-11 建模／製作工程師整理）
前提：念稿 script.md 已定稿（一字不改）；配音只走 `tts-pitch-take.sh`（整支一次），不准直接跑 tts-take.mjs；整片渲染只丟 GitHub Actions（render-chunks.yml），本機不渲染整片。
本機環境：`.venv` 要有 numpy、praat-parselmouth、pypinyin（音高）與 `scripts/fa-requirements.txt`（torch、transformers；對齊與 asr-gate 用）。環境重建後先 `python3 -m venv .venv && .venv/bin/pip install numpy pypinyin praat-parselmouth -r scripts/fa-requirements.txt`。

| 步 | 指令 | 看什麼 |
|---|---|---|
| 0 | `TZ=Asia/Taipei date`；`python3 scripts/three/tts-budget.py --need 1` | 結束碼 4＝額度不夠，停 |
| 1 | `bash scripts/three/tts-pitch-take.sh tech-type-mobile --max=1` | f0 110–150 Hz、IQR ≥38；印出「✔ 原始錄音已備份並推送」（videos/tech-type-mobile/take/）；沒推上就 `git add -f` 手動推 |
| 2 | `bash videos/tech-type-mobile/run-v8.sh post --take=out/tech-type-mobile-take.orig.wav` | genscript → make-tech.sh --dry（resplit、align、validate、layout-check、pace）→ genscript → validate／layout-check；TTS 請求筆數不變 |
| 3 | `.venv/bin/python scripts/asr-gate.py tech-type-mobile` | 轉文字比稿全過（結束碼 0）；擋下的幕看成片秒數＋念出拼音 |
| 4 | `python3 scripts/three/pace-check.py tech-type-mobile --profile=v8` | 含停頓字速 4.55–4.85；s1 念完 ≤3.0 秒 |
| 5 | 依新時間軸重抽各段關鍵幀：`bash videos/tech-type-mobile/run-v8.sh chk <段落> <幀,...>`；另跑 `chk/static-check.py`、`chk/label-check.py`、`chk/frame-check.py` | 卡片／LOGO（s8：念到「聯」才亮、念完 ≥1 秒才換幕）、標籤時間都綁 cue，會跟著移；重核一次 |
| 6 | `node scripts/three/tech-preflight.mjs tech-type-mobile --stage=render` | 要有 docs/reviews/<日期>-tech-type-mobile.md 獨立審片（≥8 分）與 tts-pitch.json 音高紀錄才會過 |
| 7 | commit＋push（timeline.json、storyboard.json、script.json、tts-pitch.json）；**渲染前一定先跑** `bash scripts/three/push-render-assets.sh tech-type-mobile <ver>`，把 public/audio/tech-type-mobile/ 推到素材分支（render-chunks 才找得到音檔；12-11 主控） | src/、scripts/ 不能有沒 commit 的改動；HEAD 要已在遠端；素材推到 renders/series2 的 assets/tech-type-mobile/ |
| 8 | `gh api -X POST repos/MiaoZiKe/ai-mp4/actions/workflows/render-chunks.yml/dispatches -f ref=main -f 'inputs[slug]=tech-type-mobile' -f 'inputs[ver]=v1' -f 'inputs[audio]=cloud'` | 16 台分段渲染＋雲端混片尾音；成品在 artifact，<99MB 也推到 renders/series2 |
| 9 | 下載成品，驗：md5、秒數、撕裂幀 0、無聲 >1 秒 0、奇偶、響度；抽格對照封面與 s1 原句 | 只交整支有旁白的影片＋HTML 報告 |

注意：段落 H（s9–s11）在 claude/tech-type-mobile-h 平行製作；兩支合併時 script.json、timeline.json、storyboard.json 以「H 合進來後重跑 genscript＋步驟 2」為準，不手動合 JSON。

## 12-11 配音紀錄（建模／製作工程師）
- 台北 12:58 用 tts-pitch-take.sh 整支稿配音 1 次（HTTP 200）。額度：錄前這一輪已用 0、估計剩 10；錄後已用 1、估計剩 9。
- 原始錄音已在 git：videos/tech-type-mobile/take/take-20261211-045912-f0146.3.orig.wav（commit 40eeb22）。f0 中位數 146.3 Hz、IQR 74.1，原長 56.29 秒。
- 對齊用 atempo 1.10（`run-v8.sh post --take=out/tech-type-mobile-take.orig.wav --atempo=1.10 --allow-pitch`）。make-tech 的音高門檻還是舊的 115–135 Hz，Andy 12-07 已改成 110–150 Hz，所以加 --allow-pitch。
- 加速後：含停頓 4.77 字/秒（v8 規定 4.55–4.85，合格）；念完到換幕 0.67–0.77 秒（合格）；全片 58.8 秒。
- 沒過的項目：
  1. s1 要念到 3.37 秒才念完，目標 ≤3.0 秒（s1 第一句 17 字）。
  2. pace-check 的鏡頭停留項：s8 開頭到「聯發科」只有 0.90 秒，規定 ≥1.5 秒。公司卡規定念到才亮，兩條規則互相衝突，待定。
  3. asr-gate 擋下 s4：錯字率 24%，上限 22%。自由解碼掉了幾個「yi」音（記憶、一顆、一層），疑似解碼器漏解，要人耳確認。依指示不重錄。

## 12-11 第二輪（主控指示）
- s1 收緊：用 `videos/tech-type-mobile/s1-tighten.py` 處理，順序是 tts-take --resplit 之後、align 之前。
  - 剪掉「走完，」後停頓的中間 0.10 秒（剩約 0.12 秒），接縫 10ms 交叉淡化。
  - s1 單獨再加 atempo 1.0727，與整篇 1.10 合計約 1.18，只變速、不移調；頭尾各 10ms 淡入淡出。
  - 改完後 s1 念完是 3.10 秒（第 93 幀），原本 3.37 秒，目標 ≤3.0 沒達到：這是 1.18 倍上限下的實測最小值。
  - 重新 resplit 會把 s1 改回原樣，要再跑一次這個腳本。
- s4 比稿結果見 asr-s4-note.md：MMS 擋下（24%）；Whisper-small 只有 2 個同音字不同。待人耳確認。
- s8：「聯發科」cue 改成同框高亮（不切鏡頭），pace-check 過了（含停頓 4.79 字/秒）。
- 規則衝突：s8 念完是 1339 幀，換到 s9 是 1347 幀，只隔 0.27 秒，公司卡也在這時收掉。換幕無聲上限 0.8 秒（#134、ALIGN_SILENCE_MAX）會把 s8 的 holdSec 1.10 壓掉，所以做不到「念完 ≥1 秒才換幕」（#146），待主控決定。

## 12-11 第三輪（主控決定）
- s8 換幕：ALIGN_SILENCE_MAX 只對 s8 放寬到 1.0（說明寫在 run-v8.sh），s8 的 holdSec 改成 0.85。現在 s8 念完 1339、s9 開口 1368（隔 1.0 秒）；公司卡顯示到 1367（念完後約 0.95 秒）。
  - 轉場是 15 幀，s9 畫面在 1353 就切進來，所以 1353–1367 公司卡疊在 s9 畫面上。
  - 要「念完 ≥1 秒才切畫面」又要「旁白間無聲 ≤1.0 秒」，在 15 幀轉場下做不到（要 1.5 秒無聲），待決定。
  - pace-check 會擋 s8：念完到下一幕開口 0.97 秒，v8 規定 0.6–0.8，這是上面放寬造成的。
- s1 起音：第 0 幀到第一個字是 0.30 秒，這是 align 的「首字不早於 0.3 秒」規則，加上 audio-repair 片頭會做 0.3 秒淡入。壓到 0.03 秒的話，淡入會吃掉「上」字，所以沒壓；s1 念完仍是 3.10 秒（⚠️）。
- frame-check：s1 資料點 size 從 0.12 改成 0.34；s2 鏡頭距離 BD2 從 56 改成 50；「主機板＋電池」標籤移到 LB3。
- 標籤合併（自檢）：s1 合成「主晶片＋PMIC（示意）」，s6 合成「主晶片熱→均溫板（示意）」。配音後幕長變短，兩張各 ≥1.5 秒放不下，照 A 審查建議併成一張。

## 12-11 合併 H＋全片重核（c9cdb07；Actions run 48722154283，silent 關卡用配音時間軸抽 133 幀）
- s1 念完 3.10 秒（⚠️ 已知，以實測值交）。
- s8：LOGO 在 1262–1367 顯示 3.5 秒；念完 1339，s9 開口 1368（隔 1.0 秒）；s9 畫面 1353 切進來，1353–1367 公司卡疊在 s9 畫面上。
- 關卡結果：
  - validate、layout、card-overlap、hook-gate 0 error。
  - label-check 通過。
  - pace：含停頓 4.78 字/秒；只有 s8 擋下（0.97 秒 >0.8，是主控核准的例外）。
  - static-check 到 s10 結束（第 0–1664 幀）通過；frame-check 第 0–1664 幀 0 error。
  - s11 片尾卡（1665 起）有 ② 空場和靜止警告：片尾卡落定靜止，列為例外。
- render preflight 剩審片報告（docs/reviews/）一項。
- 全片總覽：chk/full-sheet.jpg（每 2 秒一張，加各段關鍵幀）。
- stage=voiced 要有渲染好的 mp4（mp4_path）才能跑；這輪還沒渲染，所以先用 silent 關卡跑配音時間軸（音檔已在 git）。

## 12-11 重配（Andy 新收件條件：音高中位數 126–136 Hz、捲舌念偏 ≤10%、asr 過、IQR 達標；最多 3 次）
| 抽 | 時間（台北） | f0 中位數 | IQR | 捲舌念偏（voice-gate） | asr-gate | 原始錄音（git） | 結果 |
|---|---|---|---|---|---|---|---|
| 1 | 14:23 | 134.8 | 67.1 | 6/24＝25%（>10%）、風險詞「主」念偏（s4 19.2 秒）；音色：95% 截止 2531 Hz（規定 ≥4500）、重心 629 Hz（規定 ≥700） | 10 幕全過 | take/take-20261211-062404-f0134.8.orig.wav | ✖ 捲舌 |
| 2 | 14:25 | 142.0 | 72.1 | 音高不合格，沒往下跑 | — | take/take-20261211-062602-f0142.0.orig.wav | ✖ 音高 |
| 3 | 14:26 | 169.0 | 77.2 | 音高不合格，沒往下跑 | — | take/take-20261211-062654-f0169.0.orig.wav | ✖ 音高 |
- 3 次都不合格，依指示停下。這一輪額度已用 4 次（含最早 146.3 Hz 那次），估計剩 6 次，台北 16:00 重置。
- 工作區已回到 146.3 Hz 那版的時間軸與音檔（commit 6735ce6 的狀態）。
- render-chunks run 48726110294 用 146.3 Hz 那版渲染成功，只當內部檢查，不交件；成片還沒下載檢查。
- 步調新規定（鏡頭 ≥75 幀、標籤 ≥60 幀、每幕 ≤2 張標籤、爆炸改分組標、停留 1.5 秒）還沒開始重排，要等合格的配音再一起重排。

## 12-11 Andy：原速＋換幕停 1.0 秒（取代 #134 的加速）
- 用的配音：Andy 選定 take/take-20261211-045912-f0146.3.orig.wav（「這個OK」），atempo 1.00，不跑 s1-tighten，不移調；make-tech 照 Andy 選定加 --allow-pitch。
- 每幕念完停 1.0 秒（TECH_HOLD 0.85＋headSec 0.15、ALIGN_SILENCE_MAX／ALIGN_GAP_MAX 1.0），下一幕開口那幀硬切（transition cut）。全片 66.9 秒。
- 步調規則照舊（pace2-check）；鏡頭改用「start+75」，各幕標籤時間配合重排。
- 共用 pace-check 的 v8 門檻（含停頓字速 4.55–4.85、念完到換幕 0.6–0.8 秒）已被 Andy 這次的指示取代：實測 4.20 字/秒、念完到換幕 0.97–1.00 秒。
- 12-11 成片 v2：render-chunks run 48740418690，素材分支 renders/series2 的 renders/tech-type-mobile.v2.mp4。
  - 66.90 秒、2007 幀、1080×1920、30fps；md5 6a2883ffac8c99769ce8b05f592edafc。
  - 撕裂幀 0；無聲 >1 秒 0 段；奇偶閃爍 O 平均 ≤8 通過（s11 片尾卡最大 12）。
  - s1 念完 3.67 秒，原速沒有收緊。
  - asr：s4 錯字率 24%（MMS 擋，待人耳確認，見 asr-s4-note.md），其他 9 幕過。
  - 總覽 chk/final-sheet.jpg。

## 12-11 試聽版 v3-preview（金手指第三版，待 Andy 確認）
- 錄音：take/take-20261211-083621-f0122.4-reject1.orig.wav（檔名的 reject1 是腳本自動判的，只當參考）。
  - 音高 122.4 Hz、IQR 6.47 半音（規定 ≥6.5）、捲舌念偏 5/25＝20%。
  - voice-gate 標了音色和風險詞念偏：s4「主」21.9 秒、s5「找」31.7 秒、s5「主」31.9 秒。
- asr 10 幕全過，沒有句首稿外音：s1「跑完」解成 paowan；s3「書桌」解成 shuzuo（桌的 zh 解成 z）。
- 原速、每幕念完停 1.0 秒：全片 68.6 秒、2058 幀，s1 念完 3.63 秒。
- render-chunks run 48746610914 → renders/series2:renders/tech-type-mobile.v3-preview.mp4，md5 f64c862754cfe6a19f4ff5ca9ac64dc4。
- 撕裂幀 0；無聲 3 段各約 1.01–1.02 秒（24.6、48.4、58.1 秒，就是換幕停 1.0 秒那段）。

## 正式版＝v3（Andy 12-11 核准「T-1 可以準備發布」）
- 成品：renders/series2 的 renders/tech-type-mobile.v3.mp4（v3-preview 原檔複製，內容不變；素材分支 commit 44372f0）；本機 out/tech-type-mobile.v3.mp4。
- md5 f64c862754cfe6a19f4ff5ca9ac64dc4；68.6 秒；render-chunks run 48746610914。
- 配音：take/take-20261211-083621-f0122.4-reject1.orig.wav（金手指第三版、原速；檔名的 reject1 是腳本自動判的，Andy 已核可）。
- 封面：videos/tech-type-mobile/cover.jpg（第 0 幀「一顆晶片憑什麼管整支手機？」，1080×1920，取自正式版 mp4；和 Actions run 48749674486 渲染的第 0 幀比對過相同）。
- 本片工作結束，不再改片。
