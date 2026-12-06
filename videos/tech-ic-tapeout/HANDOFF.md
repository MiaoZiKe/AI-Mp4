# IC-7 交接（用量到線，未做 LOGO 補件）
狀態：5527ad2 已交件（mp4 48.1 秒、md5 6b54baa134db68cd56059c60c88065e2）。音軌 take1.t110.wav 不重配。
待辦（主控第十四棒指示）：
1. s5「台積電很早就有這項服務」那段畫面加台積電官方 LOGO：`src/components/three/Brand.tsx` 已有 `tsmc`（public/logos/tsmc.svg，Wikimedia Commons Tsmc-text.svg）。放在 HudIcTp.tsx 的 tp-mpw 卡，不放字幕、主標，不與其他元素重疊；來源記進 videos/tech-ic-tapeout/assets.md（尚未建立）。
2. s2／s6 檔案卡（HudIcTp.tsx 的 FileIc，x=70）放大到可讀。
3. 重推 ci/voiced/tech-ic-tapeout-p4（ci-job.txt 三行同 p3），重跑 hook-gate、版面逐幀、抖動 O；轉文字比稿音軌不變、沿用 p3 結果並註明。
4. 附新封面幀截圖（cover.title＝晶片還沒出生／錢怎麼先花了？）與 LOGO 出現幀截圖路徑。
