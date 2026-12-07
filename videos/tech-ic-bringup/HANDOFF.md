# IC-8 重作交接（第四棒收尾；12-07）
## 現況（分支 claude/tech-ic-bringup，已推）
- 已做：s1 銜接上一集（「上一集交件了，晶片回來，會直接量產嗎？」）、s9 口語段（留言「改版」＋下一集看晶片量產）、s10 片尾卡（endCard.next＝晶片量產）、series 已填；objects.md（獨立子代理查證，12 列）；測試板建模（走線、過孔、去耦電容、測試點、DIP、針座、插座彈簧針、探棒、波形與掃描點）；s2 用 shift 做的分解。validate 0 error、layout-check 0 error、pace 含停頓 4.62 字/秒（atempo 1.1）、tts preflight 通過。
- IC-9 名稱：repo 內查無 IC-9 規劃，「晶片量產」依主控指示填，待核。
- 配音：本輪 TTS 又用 3 次（環境缺 .venv，腳本量不到音高誤判；已補裝 .venv，並用 voice-measure 補量：124.4／123.7／128.3 Hz，IQR 皆≥38）。選第 2 抽（out/tech-ic-bringup-take.orig.wav，不進 git），tts-pitch.json 已註明。**若改念稿要重配，需先報主控（額度）。**
- 獨立審片（另一子代理）：**6.0／10，不過**，見 docs/reviews/2026-12-07-tech-ic-bringup.md。preflight render 階段目前有審片檔，但分數不足，不可渲染交件。
## 審片必改（照做到 ≥8 才渲染）
1. s2 真正的爆炸分解（走線層／板／接地層沿厚度分開、晶片離開插座露出彈簧針、壓蓋開合、再組回；可改用 props.explode／assemble）。
2. s2 電源改可調電源供應器（顯示電壓電流、限流旋鈕）＋紅黑雙線，電流走封閉迴路、去耦電容補電、電流表數字上升。
3. LED 看得出是 LED（有限流電阻），亮暗交替閃爍；s3 的 3D 要有事件，不與 s2 同畫面靜止。
4. s4 示波器補 8×10 格線、CH 標記、觸發箭頭；實測波形有振鈴、模擬平滑、同時間軸；螢幕與 2D 卡不蓋板子與晶片。
5. 全片 3D 主素材放大上移，填滿頁首下約 350px 空白；2D 卡不蓋主素材；s8／s9 板子別被切在左邊。
6. s1 第 0 幀要有 ≥120px 大字加一個在動的東西（目前主標約 56px）。
7. s9／s10 留言「改版」要有互動效果（留言泡泡打字、傳送）；s10 明確顯示「下一集：晶片量產」；s9 不要與 s8 同閘門畫面。
8. 晶片封裝補底面錫球、一號腳、頂面印字含 A0；s6 加「只改上面幾層 vs 全部重做」的層疊圖。
9. 念稿：s3「有聲音」比喻不通；s6、s8 偏條列；補「為什麼第一版不能直接量產」的因果句；「交件」改「投片」。（念稿一改要重配，先把 1–8 與念稿一次改完再重配一次。）
## 流程提醒
- genscript.py（念稿／時間軸）、gen-model.mjs（站 j）、run-v8.sh（post 要帶 --take 與 --atempo）。NODE_USE_ENV_PROXY=1。.venv 已建（不進 git）。
- 渲染前要有 ≥8 分審片；之後 CI：併進 ci/voiced/tech-ic-bringup-p2，ci-job.txt 指新 take；整支有聲預覽＋HTML 報告用 SendUserFile 傳 Andy。
## 待清
舊集誤帶 check-summary.html 未處理（需確認屬舊集才刪）。
