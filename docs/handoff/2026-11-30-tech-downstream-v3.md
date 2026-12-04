# tech-downstream v3 交接（2026/11/30 17:00 台北；原子聊天室用量過高，交新子聊天室）
## Andy 退 v2 的要求（頻道②轉達）
1. 不加速：atempo 1.0（最多 1.03）；含停頓 3.6～3.9 字／秒（v2 4.27 太快）。
2. 畫面看得到：旁白講完 ≥0.8 秒才換幕；幕間停頓 0.8～1.2 秒（第 39 條無聲 ≤1.0 秒，取 0.8～1.0）；重點圖（換站、公司卡）停留 ≥1.5 秒；片長可拉長。
3. 配音四關全過才可交（音高 115–135／IQR≥38；音色 95% 截止 ≥4500、重心 ≥700、4–8k ≥3.5%；捲舌念偏 ≤10%、風險詞不偏、ㄔ 中位 ≤6.5k；語速）。沒過不准交 Andy，等下一輪額度重抽並回報卡在哪關。
4. 交件回報分支＋路徑給頻道②（它傳 Andy）。

## 現況
- 分支 claude/nifty-goodall-syke8a-1548。畫面、2D 卡、雙審（機構 8.2／細節 8.2、物理 8.5）都定了；v2 成片 renders/series2 `renders/tech-downstream.v2.mp4`（被退）。紀錄 videos/tech-downstream/README.md。
- 11/30 配音已抽 3 次（今日額度用完），沒有一抽四關全過：
  - out/tech-downstream-gate-take-1.wav（目前選用）：131.1 Hz、IQR 67.9、捲舌 0/25、ㄔ 4334、重心 720、4–8k 4.74%，**95% 截止 4277 <4500 不過**；原始含停頓 3.72 字/秒（atempo 1.0 時大概就在 3.6～3.9 範圍內，正好符合新要求）。
  - out/tech-downstream-take-g1.wav：136.4 Hz、音色悶（3727／671）。
  - out/tech-downstream-gate-take-2.wav：145.5 Hz、「出」念偏。
  （out/ 不進 git；新子聊天室容器裡沒有這些檔，需重抽。）

## v3 怎麼做
1. 等額度（台北 16:00 重置；免費層上限不固定，先試一次）。`bash scripts/three/tts-gate-take.sh tech-downstream --max=3`（每抽自動對齊並量四關，結果 videos/tech-downstream/tts-gate.json）。**全過才往下**；不過就回報頻道②卡在哪關，等下一輪。
2. 停頓：videos/tech-downstream/genscript.py 的 HOLD 改 0.8（讓旁白念完後畫面留 ≥0.8 秒）；不要設 ALIGN_GAP_MAX 0.45（v2 用過，太短）——用預設 0.8 或 `ALIGN_GAP_MAX=1.0`，量幕間 0.8～1.0 秒。
3. `bash scripts/three/make-tech.sh tech-downstream --take=out/tech-downstream-take.orig.wav --atempo=1.0 --dry` → `python3 videos/tech-downstream/genscript.py`（公司卡延長、cue 自動跟）→ 六項檢查（validate、precheck、layout-check、card-overlap、kinematics-check、flow-check）。
4. 量：含停頓 3.6～3.9 字/秒、幕間 0.8～1.0、每幕念完到換幕 ≥0.8 秒、公司卡 ≥1.5 秒（第 40 條算式已在 genscript）。
5. `bash scripts/three/push-render-assets.sh tech-downstream v3` → `gh api -X POST repos/MiaoZiKe/AI-Mp4/actions/workflows/render-chunks.yml/dispatches -f ref=claude/nifty-goodall-syke8a-1548 -f 'inputs[slug]=tech-downstream' -f 'inputs[ver]=v3' -f 'inputs[asset_branch]=renders/series2' -f 'inputs[jobs]=8'` → 取 renders/tech-downstream.v3.mp4 → torn-check、silencedetect（−40dB、>1 秒 0 段）、抽格。
6. 回報頻道②：分支＋renders 路徑、四關數字、字/秒、幕間停頓、片長。
