# IC-7 交接（用量到線，未做 LOGO 補件）
狀態：5527ad2 已交件（mp4 48.1 秒、md5 6b54baa134db68cd56059c60c88065e2）。音軌 take1.t110.wav 不重配。
待辦（主控第十四棒指示）：
1. s5「台積電很早就有這項服務」那段畫面加台積電官方 LOGO：`src/components/three/Brand.tsx` 已有 `tsmc`（public/logos/tsmc.svg，Wikimedia Commons Tsmc-text.svg）。放在 HudIcTp.tsx 的 tp-mpw 卡，不放字幕、主標，不與其他元素重疊；來源記進 videos/tech-ic-tapeout/assets.md（尚未建立）。
2. s2／s6 檔案卡（HudIcTp.tsx 的 FileIc，x=70）放大到可讀。
3. 重推 ci/voiced/tech-ic-tapeout-p4（ci-job.txt 三行同 p3），重跑 hook-gate、版面逐幀、抖動 O；轉文字比稿音軌不變、沿用 p3 結果並註明。
4. 附新封面幀截圖（cover.title＝晶片還沒出生／錢怎麼先花了？）與 LOGO 出現幀截圖路徑。

## 12-07 補 LOGO 進度（本室寫，前文用量到線）
- 已做：HudIcTp.tsx s5 tp-mpw 卡右上角台積電 LOGO（念到「台積電很早」亮框）、Pill 縮窄讓位；FileIc 加縮放，s2 檔案卡 1.5 倍、s6 1.2 倍；assets.md 記來源；script.md 加幕表與 LOGO 說明；帶入 hook-gate（本地通過）。
- 已推 ci/voiced/tech-ic-tapeout-p4 bc72003（Actions run 47677314679，沿用 take1.t110.wav，不重配）。
- 待做：run 完成後 pull 取得 out-preview 成片，檢查 ①hook-gate（CI prep 內）②卡片重疊／版面（本地缺 timeline.json，CI prep 後在 out-preview/*-prep.log）③flicker.log 奇偶 O（E 依裁定不擋，合併步驟會因 E 結束碼 1，成片仍會提交）④抽 LOGO 亮起幀（s5 末段）、封面幀、檔案卡放大後 s2／s6 截圖；⑤轉文字比稿沿用 p3（音軌不變）。
- 風險：Mpw 卡 LOGO 位置未實機看過；s2 檔案卡放大 1.5 倍可能壓到箭頭（Arr x1=190），以抽格為準。

## 12-06 補 LOGO 驗收（驗收室）
- run 47677314679：prep 成功、8 段渲染全成功；只有 merge「接段、混片尾音、提交」失敗＝抖動 E 超門檻（s1–s6，依裁定不擋）；O 檢查全幕 0、通過；成片已提交 ef4a7983bb。
- 成片：分支 ci/voiced/tech-ic-tapeout-p4 @ef4a7983bb，out-preview/tech-ic-tapeout-voiced-preview.mp4（https://github.com/miaozike/ai-mp4/raw/ci/voiced/tech-ic-tapeout-p4/out-preview/tech-ic-tapeout-voiced-preview.mp4），48.1 秒，md5 bfc166471f73fb828c6776432ca64fd9。
- 版面：0 error、218 warning（IG 底部出處、換幕延後、「一整套（示意）」標籤蓋 3D 邊緣，皆為舊有可接受警告）。轉文字比稿 6 幕全過（prep 內重跑）。hook-gate 本地已過，CI prep.log 無獨立輸出。
- s1 原句：「晶片還沒出生，錢就先花掉了，這是怎麼回事？先從交件那一刻說起。」封面：「晶片還沒出生／錢怎麼先花了？」，皆為提問、無小字。
- 驗收小圖：check-logo/s5-logo.png（台積電 LOGO 在 tp-mpw 卡右上，不壓 MPW 標籤）、s2-file.png、s6-file.png（檔案卡放大後不壓箭頭）、cover.png。
- 已知問題：E 閃爍超門檻（沿用裁定）。無需重渲染。
