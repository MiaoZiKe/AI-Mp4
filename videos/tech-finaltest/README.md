# tech-finaltest：最終測試（併老化測試）：出貨前最後一關（科技透明圈 系列 3 第 15 集）
- 前一集 3-14 測試的三種機器（tech-tester）；下一集 IC 通路（tech-icdist）。留言關鍵字「最終測試」。
- 念稿 `script.md`（260 字，9 幕＋片尾卡）；查證 `research.md`；物理 `physics-spec.md`；畫面 `visual-spec.md`；素材 `assets.md`。
- 產生：`python3 videos/tech-finaltest/genscript.py`（自動跑 gen-model.mjs）；配音後 `bash scripts/three/make-tech.sh tech-finaltest --take=out/tech-finaltest-take.orig.wav --atempo=1.02 --dry`。
- 2D 卡：`src/components/three/HudFinal.tsx`（ft-*）。
- 站點：A 最終測試站（分選機＋測試機）｜B 老化爐＋老化板推車｜C 老化插座爆炸分解（剖開示意）｜T 台灣地圖三家測試廠｜G AI 晶片測試座＋溫控頭｜E 出貨（托盤、捲帶、防潮袋、紙箱、貨車）。

## 配音（API，Iapetus＋tech-b）
- 第 1 輪（念稿 s7「專做測試」）：3 次，137.9／140.4 退，126.3 Hz 收；後因物理評審指出矽格應為「以測試為主」，頻道負責人選 A 改稿重配。
- 第 2 輪（定稿）：2 次，136.4 退，**129.0 Hz、起伏 54.9** 收；atempo **1.02**；人聲跨度 63.03 秒＝含停頓 **4.125 字/秒**；換幕無聲 0.67～0.70 秒。voice.wav 量 128.7 Hz／55.4。

## 雙審（docs/reviews/2026-11-29-finaltest-*.md）
| 輪 | 機台擬真度 | 元件細節 | 爆炸分解 | 物理專業度＋品管 |
|---|---|---|---|---|
| r0 | 6.2 | 6.8 | 5.5 | 7.4 |
| r1 | 8.2 | 8.2 | 7.4 | 7.8 |
| r2 | 8.3 | 8.3 | 7.7 | 8.1 |
| r3 | （沿用 8.3） | （沿用 8.3） | **8.2** | **8.3** |
- 主要修正：老化爐改空心殼＋大觀察窗＋直立加熱管、爐前推車；分選機拿掉前框與頂框、龍門立柱；測試機露出＋測試頭；爆炸開口後依序拆、標籤錯開、念「蓋子一壓」組回、剖開示意看錫球壓彈簧針；AI 溫控頭改冷板＋溫控模組、藍進橘出；s6 壞品放進不良品盒；貨車開後門；防潮袋＋濕度卡＋乾燥劑。

## 已知限制
- 公司 LOGO：三家官網被環境擋、Commons 限流 → 文字名牌＋國旗。
- s4 拆開到組回只有約 50 幀（換幕停頓 0.6～0.8 秒上限卡住 head），三張拆解標籤錯開但有約 21 幀同時在畫面上（機構評審接受）。

## 成片 v1（11-29）
- 素材分支 renders/series2 `renders/tech-finaltest.v1.mp4`；render-chunks run 46282629725（程式碼 692b347，jobs 8，DISABLE_FROM_SURFACE 由 lib.mjs 預設）。
- 67.23 秒、1080×1920 H.264 30fps、2017 幀；整片 −15.6 LUFS；成片人聲 128.3 Hz／起伏 54.9。
- torn-check 撕裂 0 幀（逐幀 2017）；silencedetect（−40dB、1.0 秒）0 段；audio-check 0／0／0。
- 11-29 Andy 新規：「查證截至」框拿掉（levels note:""），2D 卡無日期小字。
