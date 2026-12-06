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
