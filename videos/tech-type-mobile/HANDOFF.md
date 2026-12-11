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
| 7 | commit＋push（timeline.json、storyboard.json、script.json、tts-pitch.json）；`bash scripts/three/push-render-assets.sh tech-type-mobile v1` | src/、scripts/ 不能有沒 commit 的改動；HEAD 要已在遠端；素材推到 renders/series2 的 assets/tech-type-mobile/ |
| 8 | `gh api -X POST repos/MiaoZiKe/ai-mp4/actions/workflows/render-chunks.yml/dispatches -f ref=main -f 'inputs[slug]=tech-type-mobile' -f 'inputs[ver]=v1' -f 'inputs[audio]=cloud'` | 16 台分段渲染＋雲端混片尾音；成品在 artifact，<99MB 也推到 renders/series2 |
| 9 | 下載成品，驗：md5、秒數、撕裂幀 0、無聲 >1 秒 0、奇偶、響度；抽格對照封面與 s1 原句 | 只交整支有旁白的影片＋HTML 報告 |

注意：段落 H（s9–s11）在 claude/tech-type-mobile-h 平行製作；兩支合併時 script.json、timeline.json、storyboard.json 以「H 合進來後重跑 genscript＋步驟 2」為準，不手動合 JSON。
