# tech-tester 查證：3-14 測試的三種機器（截至 2026/11/29）
狀態標記：【已確定】公司或官方文件、多家一致｜【媒體報導】誰報的｜【分析預期】研究機構估計｜【既有知識待核】

## 1. 三種機器各做什麼（final test，封裝後的成品測試）
- 【已確定】封裝好、切開的晶片做的測試叫 final test（封裝測試）。分選機（handler）把晶片放進測試座、施力壓緊讓接點接觸；測試座的接點常用彈簧針（pogo pin），座子裝在負載板（load board），負載板把訊號接到測試機；測試機跑測試程式，再把分級結果（bin）回傳分選機，分選機把測完的晶片依結果放到不同的盤。來源：USPTO 專利 US 10118200／US 11235355「System and method for binning at final test」、US 7043388「System and apparatus for testing packaged devices」、US 5290134「Pick and place for automatic test handler」（皆 image-ppubs.uspto.gov 全文）。
- 【已確定】彈簧針會磨損，要定期更換（同上專利群敘述）。念稿只講「只讓訊號通過」，不講更換。
- 【已確定】可同時測多顆（平行測試）提高產能（同上）。畫面示意 4 個測試座並排，不標數量。

## 2. 測試機：愛德萬測試、泰瑞達（念稿只講角色，不念市占：頻道負責人 11/29「市占一律不寫」；以下市占僅留作背景）
- 【分析預期】兩家合計市占：日經報導約 80%（愛德萬約 50%、泰瑞達約 30%，2023 年）——technews.tw「半導體測試設備需求增，愛德萬測試搭上 AI 成長順風車」(https://technews.tw/?p=1330788) 轉述。
- 【分析預期】2025 年測試機市場約 90 億美元，愛德萬 65%（SoC 66%），兩家合計約九成——Seeking Alpha「Advantest/Teradyne: Market Share Shifts In This Duopoly」；dcf-analysis Advantest Porter's Five Forces（2025/12）同樣寫兩家約 90%（SoC：愛德萬 54%、泰瑞達約 38%）。愛德萬 65% 另見 finance.technews.tw 2026/4/28「AI 旺、台灣暴增 測試設備商愛德萬獲利飆、破紀錄」。
- 【已確定】愛德萬＝日本公司（東京），泰瑞達＝美國公司（麻州）。

## 3. 台灣：穎崴（測試座）、鴻勁（分選機＋控溫）
- 【媒體報導】穎崴：半導體測試介面廠，產品含測試座（含高頻高速同軸測試座 Coaxial Socket、HyperSocket）與垂直探針卡，AI／GPU 帶動出貨——數位時代 bnext.com.tw/article/60666；科技新報 finance.technews.tw/2025/02/07；聯合報 udn.com/news/story/7253/9152040（法說會）。
- 【媒體報導】鴻勁：後段測試分選機（Handler）與主動溫控（ATC）設備；2024 年營收結構測試分選機 42%、ATC 33%、水冷板 23%；溫控系統用於伺服器 CPU／GPU 測試——數位時代 bnext.com.tw/article/81080（法說會）、bnext.com.tw/article/84909（上市）；科技新報 finance.technews.tw/2026/01/12「輝達、AMD 都靠它把關，鴻勁如何拿下九成 AI 晶片測試市場？」（AI FT 分選機九成，單一來源、統計範圍不同 → 不上念稿）。
- 社群文不放股票代號（任務指示）。

## 4. AI 晶片測試要控溫（s5）
- 【媒體報導】AI 晶片功耗高，測試時發熱大，要用主動溫控把晶片維持在設定溫度，否則測試結果不準——鴻勁 ATC 說明（bnext 81080）；穎崴推液冷散熱方案 E-Flux（工商時報 ctee.com.tw/news/20260429700594-430502）。
- 畫面：分選機壓頭內的控溫頭（冷板＋加熱片＋冷卻液進出），示意，不標溫度、瓦數。

## 5. 銜接
- 前一集 3-10 玻璃基板 v2 片尾：「但晶片封好要先測，下一集看測試的三種機器」（videos/tech-glass/script.md）。
- 下一集 3-15 最終測試（併老化測試；tw-rotation series_plan.md 第 71 行）。念稿說「有些晶片出貨前，還要加熱跑很久」＝老化（burn-in），不寫時數、溫度。
