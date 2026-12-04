# tech-downstream：下游總覽——晶片做好之後還要經過哪幾關，台灣各家做什麼（科技透明圈 系列 3 開頭；前一集 M6 材料分析與故障分析；下一集 3-1 晶圓切割與薄化；排 12/31）
- 狀態（2026/11/30 台北）：成片 renders/series2 `renders/tech-downstream.v1.mp4`（render-chunks run 46343912693，程式碼 ee79d8b，8 台；65.6 秒、1968 幀、1080×1920 H.264、−15.6 LUFS；torn-check 撕裂 0 幀；silencedetect −40dB／1.0 秒（片尾卡前）0 段）。留言關鍵字「下游」。
- 念稿 `script.md`（260 字、11 幕＋片尾卡；無「上」「量測」「矽」；念稿「文曄」tts 寫「文葉」）。比喻 4 個皆三段：雞蛋裝盒／轉接頭／體檢／批發商；數字 0。查證 `research.md`；畫面 `visual-spec.md`；物理 `physics-spec.md`；素材 `assets.md`（8 家 LOGO 無原檔 → 白底文字名牌＋台灣旗）。
- 產生：`python3 videos/tech-downstream/genscript.py`（自動跑 gen-model.mjs；gen-model 會先跑 tech-dicing／abfsub／wirebond／tester／icdist 的 gen-model 再依 x 範圍搬站點）→ align 後再跑一次 genscript（公司卡延長依 timeline 算）。2D 卡 `src/components/three/HudDownstream.tsx`（dsn-*）。
- 配音：`NODE_USE_ENV_PROXY=1 bash scripts/three/tts-pitch-take.sh tech-downstream` → API 2 次（第 1 次 142.9 Hz 退、第 2 次 129.0 Hz 收，IQR 62.4，原始 63.53 秒）；`make-tech.sh --take=out/tech-downstream-take.orig.wav --atempo=1.04 --dry`；HOLD 0.5（s10 0.47）。人聲跨度 62.43 秒＝含停頓 4.16 字／秒；換幕無聲 0.60–0.63 秒；voice.wav f0 129.0 Hz／起伏 63.4；對齊信心 ≥0.909。
- 雙審：機構 r2 8.2／元件細節 8.2（docs/reviews/2026-11-30-downstream-mech.md）、物理與事實 r2 8.5（-physics.md）。六項檢查 0 error。
- 字幕：行內「、」會被 splitPhrases 當斷點、過短段併入下一段（曾讓「景碩」接成「景碩測試有京元電子」）→ 行內改全形空白。

## 已知問題
- 公司卡延長（第 40 條）：s10 開頭約 1.1 秒畫面仍是 s9 的載板／測試卡與名牌台，旁白已念「通路有大聯大」。
- 建議未做：切割冷卻水噴柱、s6 註明切割前先針測、s2 裸晶片旁四疊方塊（HBM 示意）與頂面紋路、文曄晚 6–8 幀落下。
- 欣興 Commons 有 LOGO（File:Unimicron Technology logo.svg）但 API 限流沒抓到，待補。

## v2（2026/11/30 傍晚，頻道②：0:55 換站修正＋新配音規格重配）
- 成片：renders/series2 `renders/tech-downstream.v2.mp4`（render-chunks run 46380218766，程式碼 70a3c8c）；64.03 秒、1921 幀、−15.6 LUFS；撕裂 0；>1 秒無聲 0。
- 畫面：s10 一開口就切到大聯大／文曄名牌台，卡片 6 列（s9 四家保留＋通路兩家，字 28px）。v1 換到通路在 54.6 秒（旁白已念 1.1 秒），v2 換站與旁白「通路有大聯大」同時。雙審 r3：機構 8.2／元件細節 8.2、物理 8.5。
- 配音（audio_diag_20261130 第六節新關卡，tts-gate-take.sh＋voice-gate.py）：今日 3 抽都未全過 ⚠️。收第 2 抽（gate n=1）：f0 131.1 Hz、IQR 67.9；捲舌 0/25 念偏、ㄔ 中位數 4334 Hz、風險詞 0；音色重心 720 Hz、4–8 kHz 4.74% 過，**95% 截止 4277 Hz 未達 4500** ⚠️。另兩抽：136.4 Hz＋音色悶（3727／671）；145.5 Hz＋「出」念偏。
- 後製：atempo 1.12（上限）；幕間停頓 ALIGN_GAP_MAX=0.45 → 0.40–0.47 秒；含停頓 4.27 字/秒（目標 ≥4.3，差 0.03 ⚠️，已到 atempo 上限）；voice.wav 133.3 Hz／IQR 70.6。

## v4 定案（2026-11-30，Andy PASS）
- 正式成片：分支 renders/series2，`renders/tech-downstream.v4.mp4`（66.4 秒；程式碼 20244a5）。不再修改。
- 語速：atempo 1.08、含停頓 4.16 字/秒、念完到下一幕開口 0.47–0.50 秒（tech-andy-fixes 第 47 條）。
- 配音：11/30 抽10＋4kHz 以上高架 +2 dB（有後製提升）；對齊後四關全過。v3 作廢（其配音當時用舊對齊位置量捲舌，並未真正過關）。
