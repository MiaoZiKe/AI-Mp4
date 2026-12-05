# AI-Mp4 製作規範（白話國際）

用程式自動生成知識科普短影音（Remotion + TypeScript）。

## 頻道設定
- 頻道名稱：白話國際
- 系列標籤：國際白話講
- 片尾 slogan：一支講透一件事
- 受眾：台灣一般散戶和上班族
- 語言：繁體中文、台灣用語，搭配英文副字幕

## 腳本寫作
- 口語白話，旁白一句 15–25 字
- 專有名詞出現時，馬上用一句話解釋
- 一幕只講一件事
- 時事題材必須上網查證，不依賴訓練資料；區分「已確定／分析預期／尚未確定」，未定者標示「截至 YYYY/M/D 尚未確定」
- 政治題材保持中立，不給投資建議（談市場用「分析師普遍認為…」）

## 影片規格
- 1080×1920、30fps、H.264 MP4
- 每幕 5–10 秒；無配音時長依中文字數估算（每秒約 5 字，再加 1 秒），資訊卡較密的幕可在 script.json 用 `durationSec` 指定
- 安全區：上下各留 220px、左右各留 64px

## 視覺設計系統
- 背景：深藍 #0B1026，加 6% 透明度細格線（每格 60px），中心有微弱的藍紫光暈
- 主色：青 #22E5D4、粉 #FF4FA3、黃 #FFD54A、紫 #8B7CFF；文字白
- 政治主題配色要中立：不用強烈的紅藍對立；需要區分兩黨時，用低飽和紅藍並列（`C.dem` / `C.rep`），並加文字標示
- 字型：Noto Sans TC、Inter（用 @remotion/google-fonts 載入）
- 圖示：一律自繪 SVG 霓虹描邊（`src/components/Icons.tsx`），stroke 3px 加外發光；不用外部圖片，不畫任何真實人物
- 卡片：圓角 20px、半透明深底、1.5px 發光邊框
- 固定元素：左上角 logo 加「白話國際」，右上角「國際白話講」膠囊
- 字幕：中文粗體 64px，關鍵詞上色；英文 28px、70% 透明度；中文每行 ≤14 字，於逗號處自動斷行，關鍵詞不拆行
- 動畫：元素淡入加上移（spring）、箭頭描線、打字機效果、數字和席次條遞增、換幕 0.3 秒淡入淡出
- 隨機效果用固定 seed

## 可重用元件（src/components/）
Background、Header、Subtitle、EndCard、TermCard、FlowRow、CompareSplit、BigNumber、SeatBar（席次條，含過半門檻線）、IconGrid、ImpactCard（含「已確定／分析預期／尚未確定」標籤）、SourceFooter

## 資料驅動
- `videos/<slug>/` 底下放：research.md、script.json（每幕的 id、旁白、中英字幕、關鍵詞、元件、參數、來源）、caption.md
- script.json 每幕：`{ id, narration, subtitle: {zh, en}, keywords, component, props, sources, durationSec? }`；頂層另有 `slug, title, asOf, cover`
- 指令：
  - `npm run still <slug>` → `out/<slug>/stills/*.png`（每幕）、`out/<slug>-cover.png`、`out/<slug>-overview.png`
  - `npm run render <slug>` → `out/<slug>.mp4`
  - `npm run fonts` → 把字型子集鏡像到 `public/fonts/`（still/render 會自動執行）。Remotion 啟動 Chrome 時帶 `--no-proxy-server`，在有 TLS 攔截代理的環境無法直連 Google Fonts，因此改讀本地鏡像；沒有鏡像時自動回退到 Google Fonts。
  - `npm run studio` 預覽
- TTS：`scripts/tts.mjs` 讀環境變數 `TTS_PROVIDER`（目前支援 `openai`，需 `OPENAI_API_KEY`）；未設定或沒有 key 時自動產出無聲版
- Chrome：預設使用 `/opt/pw-browsers` 的 headless shell，可用 `REMOTION_BROWSER` 覆寫

## 交付前檢查清單
- 數字與 research.md 來源一致；未定事項已標示
- 用詞中立、無投資建議
- 每幕截圖檢查：安全區、溢出、缺字方框
- 最後一幕是片尾卡；總長 70–100 秒；ffprobe 確認可播放
- 影片與圖片不 commit（見 .gitignore）

## 進度回報規則（Andy 12-04 指示，每次回報排程／進度都照這個格式）
- 回報一律用一張表，每支一列，欄位固定：`編號｜主題｜分支／檔案｜腳本（念稿）｜旁白（配音）｜渲染｜檢查｜狀態｜排程`
- 腳本、旁白、渲染、檢查各欄只寫：✅ 完成／🔄 進行中／⏳ 待執行／— 尚未開始，後面可附一句原因或卡點。
- 「狀態」欄只用：待執行／執行中／待審（成片給 Andy 看）／已通過／卡關（寫卡在誰、等什麼）。
- 表下分三段：①**可預覽影片**（給檔案或分支＋路徑＋片長、有聲或無聲）②**還沒開始的主題**（逐條列）③**下一步**（誰、做什麼、何時，例如 TTS 額度重置時間）。
- 排程時間寫到「YYYY-MM-DD HH:MM（台北）」；未排定寫「未排」；資料來自 tw-rotation 但讀不到時寫「待確認」，不要猜。
- 最新快照存 `docs/marketing/channels/status/`（檔名含日期），每次回報後更新同一檔並 commit。

## 配音把關與收斂（Andy 12-05 指示：配音不合格要越來越少）
- 現況（科技片 tts-pitch.json 共 100 抽，至 12-04）：請求失敗 8%、平板 5 抽；f0 中位 129 Hz、四分位 122–136。v7 門檻 126–136 Hz 只有 **32%** 一抽就過（太低 40、太高 23），3 抽全不過機率約 31%——不合格主因是門檻窄、模型每抽音高飄，不是念稿錯。
- **音高門檻放寬為 126–150 Hz（Andy 12-05）**：Andy 原話「為何還要再第幾抽 我發現S-03 這篇的這旁白很棒 所以u後將聲音放寬到150Hz 減省重新配」（起因：S-03 第 1 抽 148.6 Hz 耳聽很好）。f0 中位落在 126–150 即算音高合格；**一支只抽一次，原則上不再有第 2 抽**，有問題先用後處理或替身字修，非重抽不可須經主控報 Andy 同意。
- **聲音標竿（Andy 12-05）**：②科技頻道以 S-03 tech-system-l6 第 1 抽原音（148.6 Hz、IQR 90.2，gemini-2.5-flash-preview-tts／Iapetus／cmn-TW／tech-b，未後處理）為標竿，Andy 評「這聲音 90分」。檔案：`videos/tech-system-l6/v7-pron/full-take1/raw.wav`（分支 claude/tech-system-l6-v7voice）。新片配音耳聽以它比對。
- **旁白一律男生（Andy 12-05）**：科技頻道旁白是男生（音色 Iapetus、說明 B），成片不可聽起來像女生；量測與回報時一併確認，不另交 Andy 聽短檔。
- **語速基準（12-05 晚更新，`docs/channels/tech-andy-fixes.md` 第 48 條；Andy 核准 S-07：「後續的語速可以快點」）**：科技片 v7 含停頓 **4.20–4.45 字/秒**（取代 S-02 定的約 4.1）、換幕停頓 0.85–1.0 秒。原始錄音在範圍內照原速，**不准用 atempo 放慢**；偏慢才整篇加速（只改速不改音高，上限 1.10），不重抽。genscript 估時段內字速 `TECH_SPEED` 約 4.70。關卡：`scripts/three/pace-check.py --profile=v7`。
- **配音前（0 次額度）必過**：念稿與 tw-rotation 正本逐字一致；替身字／讀音表（tts-subst.json）已套；禁用字、「種」0 筆；四聲監看字列出；字數與目標字速估算過關。任何一項沒過不准送 TTS。
- **每抽後立刻量（Actions tts-measure）**：f0 中位、IQR≥38、重心、字速、fa 逐字信心、tone-check；不合格原因分類記錄：音高高／音高低／平板／讀音／字速／請求失敗。
- **補救優先順序**：①後處理可修的（音高差 ≤5%、字速差 ≤5%）用後處理修，不重抽（音高微調須經 Andy 耳聽同意才啟用）②單字讀音問題先改替身字再抽 ③其餘原則上不重抽（12-05 起一支只抽一次）；確需重抽須經主控報 Andy 同意。
- **有完整旁白就組有聲預覽（Andy 12-05）**：只要有一抽完整旁白（不論音高合不合格、是否還在等耳聽或選版），立刻連同畫面組成有聲預覽（Actions voiced-preview），直接在聊天室附影片（SendUserFile）＋GitHub 下載網址給 Andy 預覽，不必等主控轉、不必先等耳聽結論；有後處理候選版（如音高微調）就各組一支並排給。同時回報主控。
- **收斂紀錄**：每抽寫進 `docs/tts-ledger.md`（日期、片、參數、f0／IQR／字速、結果、不合格原因、Andy 耳聽結論）；每週回報一抽通過率與主要原因，並據此調整提示詞、門檻或後處理。目標：一抽通過率 ≥70%。

## 子聊天室分工（Andy 12-05 指示）
- 一個影片主題＝一個子聊天室，同時最多 3 個（含 ②Reels 自己手上那集）；Andy 確認核准後就封存該聊天室，再依序開下一集。
- 維持三層：子聊天室一律由 ②主控開，②Reels 與各子室都不再開室。TTS 額度由 ②主控統一配給（送前申請、一次一個請求）。
