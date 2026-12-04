# tech-mobo：AI 伺服器主機板，為什麼越疊越多層（科技透明圈 系列 3 第 13 集，系列 3 收尾）
- 前一集 3-12 銅箔與玻纖布（片頭接「布和銅升級好」＋沿用其結尾問句）；下一集 系列 4 上游總覽（晶片設計公司有哪幾類、台灣各家做什麼）。留言關鍵字「主機板」。
- 念稿 `script.md`（259 字，9 幕＋片尾卡，數字 2 個）；查證 `research.md`；物理 `physics-spec.md`；畫面 `visual-spec.md`；素材 `assets.md`。
- 產生：`python3 videos/tech-mobo/genscript.py`（自動跑 gen-model.mjs）→ `node scripts/three/silent-timeline.mjs tech-mobo` → 配音、align 後再跑一次 genscript。
- 2D 卡：`src/components/three/HudMobo.tsx`（mobo-*）；Brand.tsx 新增泰國國旗 TH。
- 雙審：物理 r1 8.2（專業度 8.3、物理感 8.0、比喻 8.2；docs/reviews/2026-11-30-mobo-physics.md）；機構 r1 機台 8.0、爆炸分解 8.1、元件細節 8.1（-mech.md）。六項檢查 0 error（配音時間軸）。
- 配音：API 1 次（Iapetus＋tech-b），原始 68.77 秒、f0 中位 129.7 Hz、起伏 61.6；atempo 1.09 後 voice.wav 130.8 Hz／61.4；260 字、人聲跨度 62.13 秒＝含停頓 4.18 字／秒；換幕無聲 0.77～0.80 秒。規格依 tts-pitch-take.sh／andy-fixes 第 41 條（115–135 Hz、IQR ≥38）。
- 成片 v1：素材分支 renders/series2 的 `renders/tech-mobo.v1.mp4`（render-chunks run 46346936635，8 台，程式碼 b09d3fd）；1981 幀、66.03 秒、1080×1920 H.264、−15.5 LUFS；torn-check 撕裂 0 幀；silencedetect（−40dB、1.0 秒）0 段；抽格自查 OK。

## 已知問題
- 金像電、臻鼎查無 LOGO 原檔（官網在本環境連不上、Commons 無）→ 文字名牌＋國旗。
- 「一般伺服器板十幾層」找不到第二獨立來源，念稿改不帶數字的「多一截」；數字只剩「二十多層」（三源）。
- 評審建議未做（不擋）：熱壓流膠、s9 較靜態、s5 卡補「回流貼著訊號走」、油管彎管、孔壁鍍銅色再深。
