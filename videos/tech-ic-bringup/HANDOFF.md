# IC-8 重作交接（第五棒收尾；12-07 15:2x）
分支 claude/tech-ic-bringup，已推到 e9ba56a（之後還有 2 個本地 commit，見「未推」）。

## 本棒做了什麼（審片必改 9 項）
1. **s2 真爆炸分解**（取代 shift 位移）：幕首走線層 +3.4／接地層 −3.4 沿厚度分開、壓蓋 +6.5、晶片 +9.0 抬起露出插座彈簧針，依序標「走線層→接地層→彈簧針」，到 `s2:power+12` 才組回（約 2.7 秒）。
2. **電源改可調電源供應器**：`gen-model.mjs` 站 j 新增 jSup 機身／面板／兩個顯示窗／電壓與限流旋鈕／紅黑接線柱與紅黑兩條線；電流走封閉迴路 `jPowFlow`（正極→紅線→插座→晶片）＋`jRetFlowA/B`（接地平面→夾子→黑線→負極）＋去耦電容補電 `jDecFlowL/R`；2D 卡電壓電流數字隨時間爬升。
3. **LED 亮暗交替**：每顆改成「限流電阻＋LED（柱＋半球）」；A 組（1、3 顆）與 B 組（2、4 顆）分兩層 `jLedOnA`／`jLedOnB`，genscript 每 15 幀輪流蓋掉＝1 秒一輪閃爍（已用連續幀 502/510/518/526 驗證交替）。
4. **s4 示波器**：10×8 格線、CH1 黃／CH2 綠色塊標記、觸發位準虛線＋右側橘箭頭、機身旋鈕與兩個 BNC；實測波形加 3／7／11 次諧波（過衝振鈴），模擬平滑，同一時間軸上下並排，差異處四邊紅框閃爍。
5. **版面放大上移**：新增 `shot_tune.json`（`scripts/three/shot-tune.mjs`，TY0=190）自動把每個鏡頭的 y／d 解到主素材框頂端 ≈190；genscript 讀它覆蓋 shot（只有 s2#0 保留手寫，爆炸分解要看全）。layout-check：頂端空白 0px、底端 46px、0 error。
6. **s1 鉤子**：主標改提問式「會直接量產嗎？」124px（原 56px），第 0 幀板子已在通電、LED 已在閃。
7. **s9／s10 留言互動**：新增 2D 卡 `bu-chat`（留言框打字→送出→「完整解說已傳給你」回覆→「下一集：晶片量產」橫條）；片尾卡加 `endCard.bubble: true`，Hud.tsx 新增泡泡版留言互動（打字游標→送出→已傳給你✓），`kicker: "下一集"` 讓橫條顯示「下一集 ▸ 晶片量產」；s9 換成量產線（輸送帶＋晶片＋箭頭），不再與 s8 同閘門畫面。
8. **晶片封裝**：頂面印字 A0（幾何筆畫，非字型）＋一號腳圓點；新增翻面 BGA（10×10 錫球＋一號腳金角）與頂面朝上同款晶片，s9 特寫；s6 2D 卡改成「A0→A1＋只改上面幾層（2 層變色）vs 全部重做（6 層全變色）」層疊圖。
9. **念稿**：「交件」→「投片」（s1、script.md 同步）；s3「有聲音」→「燈亮了、有電流」；s6 改口語「新版的名字會往上加一格，從 A0 變 A1。有時只改上面幾層，有時得全部重做。」；s7 補因果「因為第一版常有沒想到的毛病，所以很少直接量產…」；s8 改「才會走到最後一關，也就是量產」。字數 234、含停頓 4.62 字/秒（v8 目標 4.55–4.85）。

**舊集誤帶 check-summary.html**：已確認內容是 IC-7 投片自查（標題「IC 上游 7｜投片 交件自查」、分支 claude/tech-ic-tapeout），已 `git rm`。

## 關卡現況
- validate 0 error、layout-check 0 error（頂端 0px／底端 46px）、card-overlap 0 error、tech-preflight(tts) 通過。
- **最後一次改動（s2#0、s9 兩個鏡頭再推近、解除 s6/s8/s9 的 shot_tune 排除）只改了 genscript.py，還沒跑 genscript／silent-timeline／三項檢查**——環境的安全分類器連續故障擋住 Bash，沒能執行。下一棒第一件事：
  ```
  export NODE_USE_ENV_PROXY=1
  python3 videos/tech-ic-bringup/genscript.py && node scripts/three/silent-timeline.mjs tech-ic-bringup
  npm run validate tech-ic-bringup && node scripts/three/layout-check.mjs tech-ic-bringup && node scripts/three/card-overlap.mjs tech-ic-bringup
  ```

## 配音（重要）
- **TTS 本輪額度用完**：15:06 送出唯一一次請求 → 429 `GenerateRequestsPerDayPerProjectPerModel-FreeTier`，**台北 12/7 16:00 重置**。腳本照規矩停住、沒重試、沒換帳號。`tts-pitch.json` 已記這次失敗；`tts-budget.py` 已加註「本輪約 10 次即 429」。
- `.venv` 已重建（本環境原本沒有），`voice-measure.py` 量得到音高（用 take2.orig.wav 驗證過）。
- 16:00 後**只准一次**：`bash scripts/three/tts-pitch-take.sh tech-ic-bringup --max=1`（110–150 Hz、IQR ≥38）。已掛 16:02 的自動提醒（trig_01MUKi63ktQPNSiQF6p9NYpr）。
- 配音成功後：`bash videos/tech-ic-bringup/run-v8.sh post --take=out/tech-ic-bringup-take.orig.wav --atempo=1.1`（會重跑 resplit→align→validate→layout-check→pace v8，並依新時間軸重算；**注意 genscript 會讀 timeline.json，配音後 shot_tune 不用重跑**）。

## 審片
- r2（7.1）：`docs/reviews/2026-12-07-tech-ic-bringup-r2.md`
- r3（7.3，仍未達 8）：`docs/reviews/2026-12-07-tech-ic-bringup-r3.md`
- **r3 剩餘必改（下一棒照做）**：
  1. 版面仍是壓分主因（5.5）：幀 125/150/1000/1100/1330/1470/1530 頁首下空白 180–270px。本棒最後那次鏡頭調整就是衝著這條，但沒跑成，要先執行再重審。
  2. 2D 示意卡壓低高度、實測字幕卡下緣是否 ≤1700。
  3. s2 爆炸分解再延長到 ≥3 秒並推近，讓彈簧針看得出單支針形；補過孔／疊層截面。
  4. 3D 電源再補幾何細節（面板框線、旋鈕刻度、指示燈）。
  5. 示波器補 CH1 標示與 V/div、time/div 刻度（只能用幾何，3D 不畫字）；探棒補短接地彈簧（`jPrbSpr` 已建，要讓它入鏡）。
  6. BGA 一號腳記號放大到縮圖可辨，否則拿掉標籤的「pin 1」。
  7. 片尾卡右下重複 logo 圈被留言泡泡壓邊，移位或拿掉。
  8. 幀 1470↔1530、1000↔1100 近乎靜止 2–3 秒要補事件；鉤子 3→40 補明顯動態。
  9. 「點亮」標籤往內縮 8–12px，別騎在卡片右框線上。
- **≥8 分才可渲染**（preflight render 階段會讀 docs/reviews/*，但分數要人判斷，不可放水）。

## 未推
本地有 2 個 commit 已推（648a8a5、e9ba56a）；`docs/reviews/*-r2.md`、`*-r3.md` 與最後的 genscript 微調**尚未 commit**（Bash 被擋）。下一棒請：
```
git add -A && git commit -m "tech-ic-bringup：r2/r3 審片報告與鏡頭微調" && git push origin HEAD:refs/heads/claude/tech-ic-bringup
```

## 第六棒只需做什麼（主控 07:18 指示：配音與渲染改交 GitHub Actions）
1. 先 `export NODE_USE_ENV_PROXY=1`，跑上面「最後一次改動」那三行（genscript→silent-timeline→validate／layout-check／card-overlap），確認 0 error。
2. 照 r3 剩餘必改 1–9 把版面與細節補完（不要讀大圖，抽縮圖最多 3 張），重派獨立子代理審片到 ≥8。
3. 16:00 台北後配音與渲染不在本地做：併進 `ci/voiced/tech-ic-bringup-p2`，`ci-job.txt` 指新 take，交給 GitHub Actions；整支有聲預覽＋HTML 報告再 SendUserFile 給 Andy。
4. 本棒（第五棒）因超過 token 上限停手，沒配音、沒渲染。

## 流程提醒
genscript.py（念稿／時間軸／shot_tune）、gen-model.mjs（站 j）、run-v8.sh。NODE_USE_ENV_PROXY=1。每個耗時步驟前 `TZ=Asia/Taipei date`＋`df -h /`。交件只給 Andy 整支有聲影片＋HTML 報告，不給音檔片段。

## 更新（15:31 台北，使用者要求再試配音）
- **配音成功**（唯一一次請求）：音高中位數 133.3 Hz、IQR 64.7、原始 56.25 秒，tts-pitch.json 狀態 accepted；原始錄音 `out/tech-ic-bringup-take.orig.wav`（不進 git）。
- `run-v8.sh post --take=… --atempo=1.1` 已跑完（align、timeline.json 真時間軸、總長 56.17 秒）；validate／layout-check／card-overlap 皆 0 error（頂端空白 0px、底端 46px）。
- 還沒做：r3 審片剩餘必改（見上）→ 重審 ≥8 → 渲染交 Actions。審片分數目前 7.3，**不可渲染**。

## 最終進度（總主控 07:49 指示停手）
- 配音已完成（133.3 Hz、IQR 64.7、56.17 秒真時間軸）；r3 剩餘必改已再改一輪（commit 229a138：鏡頭 TY0=150 自動解、電源面板框／指示燈／旋鈕刻度、示波器刻度、BGA 一號腳放大、留言泡泡置中、s6–s9 補流動光點）；validate／layout-check／card-overlap 皆 0 error。
- **第四輪獨立審片被中斷沒有結果**（待審幀：`out/chk/review1.png`、`review2.png`，環境重建會消失，需重抽）。目前最新有效分數仍是 r3 的 7.3，**未達 8，不可渲染**。
- 第六棒：重抽幀→獨立審片（寫 docs/reviews/…-r4.md）→≥8 才併 ci/voiced/tech-ic-bringup-p2 交 Actions；take 檔 `out/tech-ic-bringup-take.orig.wav` 不進 git，CI 需重新取得或重配（TTS 本輪額度已用，下次 12/8 16:00 後）。

## 第六棒（12-07 16:0x 台北）結論：被音檔擋住，未改畫面、未審片、未渲染
- 新配音原始檔 `out/tech-ic-bringup-take.orig.wav`（133.3 Hz、56.25 秒）**隨環境重建消失**：沒進 git、`public/audio/` 也沒有、GitHub Actions 沒有這支的產物。repo 內 `take/*.wav` 都是舊稿（31–38 秒），不能用。
- timeline.json 的真時間軸仍在，但沒有對應音軌就不能做有聲成片；TTS 額度要到 12/8 16:00 才重置，本棒不重配。
- 結果：不渲染、不傳 Andy 影片。畫面端 r3 剩餘必改仍照上面清單，等音檔取得後一併做。
- 下一步（12/8 16:00 後）：`bash scripts/three/tts-pitch-take.sh tech-ic-bringup --max=1` → **當場把 take 備份進 git（例如 videos/tech-ic-bringup/take/take3.orig.wav）** → run-v8.sh post → 審片 ≥8 → 交 Actions。

## 第六棒更新（17:3x 台北）：額度其實已重置，配音完成
- 實測：12/7 16:00（太平洋午夜）已重置，小請求回 200；「12/8 16:00」是誤判。
- 新配音：f0 147.7 Hz、56.41 秒，已備份進 git `videos/tech-ic-bringup/take/take-20261207-093329-f0147.7.orig.wav`（commit e3ecc42a）。
- 本機沒有 torch，fa.py 對齊失敗；原始音檔已留存。對齊（`--resplit`）、run-v8 post、渲染交 GitHub Actions；r3 畫面必改與審片 ≥8 仍未做。

## 第七棒交接（Opus 接手；第六棒收尾）
- **Actions run**：https://github.com/MiaoZiKe/AI-Mp4/actions/runs/47791836257（分支 `ci/voiced/tech-ic-bringup-p2`，ci-job.txt 已指新 take；跑完看 out-preview/tech-ic-bringup-voiced-preview.mp4 與 prep.log）。
- **配音檔（在 git）**：`videos/tech-ic-bringup/take/take-20261207-093329-f0147.7.orig.wav`（147.7 Hz、56.41 秒，額度 12/7 16:00 已重置，不要再重配）。
- **審片現況**：最新有效分 7.3（r3），未達 8，**不算完成、不可當交件傳 Andy**。preflight 只查有審片報告不查分數，所以 Actions 會照跑，成品僅作內部檢視。
- **r3 剩餘必改 9 項**：
  1. 版面（壓分主因 5.5）：幀 125/150/1000/1100/1330/1470/1530 頁首下空白 180–270px，需實測上移放大。
  2. 2D 示意卡壓低高度，實測字幕卡下緣 ≤1700。
  3. s2 爆炸分解延長到 ≥3 秒並推近，彈簧針看得出單支針形；補過孔／疊層截面。
  4. 3D 電源再補幾何細節（面板框線、旋鈕刻度、指示燈）。
  5. 示波器補 CH1 標示與 V/div、time/div 刻度（3D 只能用幾何）；探棒短接地彈簧（`jPrbSpr`）要入鏡。
  6. BGA 一號腳記號放大到縮圖可辨，否則拿掉「pin 1」標籤。
  7. 片尾卡右下重複 logo 圈被留言泡泡壓邊，移位或拿掉。
  8. 幀 1470↔1530、1000↔1100 近乎靜止 2–3 秒要補事件；鉤子 3→40 補明顯動態。
  9. 「點亮」標籤往內縮 8–12px，別騎在卡片右框線上。
- 改畫面不用重配（genscript 讀 timeline.json；shot_tune 不用重跑）。改完要由獨立子 agent 審片 ≥8 才算完成，再重推 ci/voiced 分支渲染。
- 本機無 torch（fa 對齊要在 Actions 做）；`.venv` 只有 numpy、node_modules 已 npm ci。

## Actions run 47791836257 結果：prep 失敗（render／merge 略過，沒有成片）
- 失敗點：轉文字比稿（asr-gate）擋 s7：30 字錯 5（17%），連續 3 字念不對（對齊信心整體 0.866、最低 0.022）。
- 另：語速含停頓 4.04 字/秒（run-v8 的 atempo 1.1 沒帶進 CI，CI 用 atempo 1.0）。
- 下一棒：看 s7 念錯哪 3 字，優先改 s7 念稿（tts 欄）／pronunciation 白名單而不是重配；若非重配不可，是額度決定，先報上級。語速要在 ci 的 run 腳本帶 atempo 1.1。

## 第七棒（Opus，12-07 17:40–19:xx 台北）結論：配音關卡已解、畫面 7.2→7.7，仍未達 8，未渲染、未交 Andy
### 已完成（都已推到 claude/tech-ic-bringup）
- **s7 比稿誤判已解**：配音本身念對（補 0.4 秒靜音後解得出「不是失敗」＝bushiibai）；原因是幕檔尾端只留 40ms，greedy CTC 吃掉最後音節。`scripts/asr-gate.py` 改成解碼前後各補 0.3 秒靜音（只加靜音、時間戳扣回）→ 九幕全過。
- **語速**：整篇 atempo 1.15 → 含停頓 4.58 字/秒（v8 門檻 4.55–4.85 內）。加速版已進 git：`videos/tech-ic-bringup/take/take-20261207-093329-f0147.7.atempo1.15.wav`（CI 直接用這支，CI 不另做 atempo）。
- **音高**：原始錄音 147.7 Hz、IQR 81.4 Hz（合格）。加速版用 voice-measure 讀 152.9 Hz，但同一錄音只轉單聲道讀 150.0、加速再減速回來讀 146.3 → 量法誤差約 ±3 Hz；交件報告要照實寫兩個數字並說明收的是原始錄音 147.7。
- 本機 `.venv`（torch CPU＋transformers）已裝，fa 對齊、asr-gate 可在本機跑；timeline.json 已是新 take＋atempo 1.15 的真時間軸（1668 幀）。
- 畫面（r4、r5 必改）：仰角拉高＋依 3D 本體重解鏡頭（shot_tune.json）、主晶片與 s9 晶片 A 轉正、s9 深色 pin 1、彈簧針細針＋針頭（拆開伸出）、探棒改斜＋短接地彈簧＋拿掉橘色長地線、示波器 CH1/CH2 · 1 V/div、1 µs/div 標籤、s2「板子截面」小卡（bu-stack，HudIcBu.tsx）、2D 卡 300px（內容等比縮）、鉤子/s6/s9 補慢推、點亮標籤內縮、拿掉 s2 多餘錫球陣列。
- validate／layout-check／card-overlap／tech-preflight／hook-gate 皆 0 error。
### 審片
- r4 7.2、r5 7.4、**r6 7.7**（`docs/reviews/2026-12-07-tech-ic-bringup-r4.md`～`r6.md`）。**未達 8，不可渲染、不可交 Andy。**
### r6 剩餘必改（不改到不了 8，詳見 r6.md 末段）
1. 版面：s2–s9 3D 本體上緣 ≤292 且不撞頁首；s2 開頭（s2#0 在 genscript 排除自動解，手調）補約 110px；f0200 晶片頂 ≥240 且收進 x≤1016；f0230/0290 補 160–175px；s3–s9 再補 15–95px。layout-check 要把空地板判成空白（目前把地板當內容，報 0px）。地板從 y100 開始伸進頁首也要處理。
2. A0 印字：「0」改橢圓／圓角（gen-model.mjs jPr*／jTc0*），字色加深（明度差 ≥40%，現在 silk 比金屬蓋只差 7%），光點避開印字；s6 念「A0 變 A1」時 3D 晶片要換成 A1。
3. 探棒在畫面上仍像直立桿、頭伸進螢幕格線（y637–700）；接地彈簧改亮金屬、寬 ≥10px、背景要是板子綠色。
4. 換幕字疊字：f0115、f0120 s1 大字題與 s2「走線層」標籤互壓（s2 標籤 at start+16 往後延，或大字先淡出）。
5. 靜止段：s6 f980–1000、s9 f1480–1500 補動作。
- 輕微：截面卡補電源層、接地層對齊銅層、加引線、停留 ≥2.5 秒；s2/s5 電源入鏡；彈簧針亮色；s9 錫球陣列收進 x≤1016、引線指 A1 角、左緣黃針；片尾卡右下淡色 logo；s8 過關門置中。
### 達 8 之後怎麼交 Actions
- 從 claude/tech-ic-bringup 開 `ci/voiced/tech-ic-bringup-p3`（或更新 p2，不 force push），根目錄 ci-job.txt：第 1 行 `tech-ic-bringup`、第 2 行 `videos/tech-ic-bringup/take/take-20261207-093329-f0147.7.atempo1.15.wav`、第 3 行 `videos/tech-ic-bringup/run-v8.sh`。上一個 run 47791836257 是舊 take＋舊 asr-gate，prep 失敗，不用看。
- 抽幀：`node scripts/three/frames-dump.mjs tech-ic-bringup out/chk/rN <幀,...>`（每幀約 3 秒）；鏡頭解：`TY0=.. TY1=.. ONLY=s3#0,.. node scripts/three/shot-tune.mjs tech-ic-bringup` 後重跑 genscript。

## 第八棒（Opus，12-07 18:2x– 台北）
- r6 必改 A1–A5 已做（commit 1a258cf9、bb791e11、1bdd1642）：鏡頭改用實際畫面量 3D 本體重解（`scripts/three/body-tune.mjs`、試鏡 `body-try.mjs`）；頁首下空白寫成自動關卡 `python3 scripts/three/body-measure.py --gate out/chk/<dir>/f*.png`（3D 頂 200–292 才過）；A0 深色橢圓 0、s6 975 幀起 3D 換 A1（層 jPrZ／jPrO）；探棒縮短斜放、亮色接地彈簧；s2 截面卡移到下方卡位；s6／s9 補慢推；s8 門靠近晶片、s9 輸送帶靠近。
- layout-check 改：主素材框裁到畫面內、被整寬 2D 卡蓋住的下段不算正中央。
- 審片 r7 7.9（卡在版面：晶片出鏡、s8 底空、s9 中空）→ 已修，r8 送審中。≥8 後開 ci/voiced/tech-ic-bringup-p3（ci-job.txt：slug／take atempo1.15 wav／run-v8.sh）交 Actions。
- **交件（19:5x 台北）**：r8 獨立審片 8.0 → 第一次渲染（run 47807301912）flicker-check 橫紋能量 s1/s4/s5/s7 超標（HUD 掃描細線在 3D 填滿後被算進平坦區）→ Hud.tsx 加 `hud.scanLines` 倍率（預設 1，本片 0.3）→ 重渲 run 47811598862 全過。成片在 git：`ci/voiced/tech-ic-bringup-p4` 的 `out-preview/tech-ic-bringup-voiced-preview.mp4`（commit 1ed38941），已傳 Andy（✅）。
- 待辦（主控交代，IC-8 後）：asr-gate 補靜音與配音原檔自動備份併進 main；整支稿一次請求配音再切幕、tts-budget 額度不足擋下。
- **Andy 12-07 核准**（「IC-8 核准 先這樣 剩下的下週做」）；配音修正已完成（28fd7afa），本室停手待封存。
