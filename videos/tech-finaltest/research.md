# tech-finaltest 研究（3-15 最終測試＋老化測試；查證截至 2026/11/29）
查證日期：2026/11/29（全部用 WebSearch；公司官網 kyec.com.tw／ardentec.com／sigurd.com.tw 在這個雲端環境被網路設定擋下，無法直接開，公司資料改用公司投資人簡報轉載、公開資訊轉載站與媒體交叉）

標記：【已確定】＝標準文件、公司財報公告或多方一致的事實｜【公司說法】｜【媒體報導（誰）】｜【分析預期】｜【查不到（截至 2026/11/29）】

---

## 1. 最終測試（FT）是什麼、和 CP 差在哪

- 【已確定】CP（Chip Probe，又叫 Wafer Sort）：晶圓做完、還沒切割封裝時，用探針卡的探針碰晶粒接墊測試，先把壞晶粒挑掉，免得浪費封裝成本。FT（Final Test，成品測試）：封裝完成後再測，除了晶片本身功能，也要確認封裝過程（打線、熱壓等）有沒有造成不良。
  - 來源：uptogo.com.tw 科普 https://uptogo.com.tw/?p=1505193 ；uanalyze 優分析 https://uanalyze.com.tw/articles/141865423 ；USPTO 專利 11835574（探針卡在切割前直接接觸晶圓上的 IC）https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11835574
- 【已確定】FT 的三件設備：測試機（ATE，送電訊號、判讀結果）＋測試座（socket，晶片放進去、腳位接通）＋分選機（handler，負責搬運晶片進出測試座、控溫、依結果分類）。分選機廠鴻勁的說法：「測試機只提供電的訊號，搬運 IC 到各測試站的機械動作都由分選機完成」。
  - 來源：數位時代 鴻勁 IPO 報導 https://www.bnext.com.tw/article/84909/hon-precision-ipo ；USPTO 專利 12591006（tester 含 socket 與導電針）；Amkor 測試服務頁 https://amkor.com/test/ （handler 的自動控溫、socket 耐溫）
- 【已確定】三溫測試（低溫／常溫／高溫）常見：專利文件寫「晶圓與 IC 封裝體常在三種溫度條件下測試（tri-temp testing）」；UTAC 官網分選機規格標 Tri Temperature −55～150°C；鴻勁 ATC 主動溫控可在 −70°C～175°C 操作（公司說法）。
  - 來源：USPTO 專利 11835574；UTAC https://utacgroup.com/test-services/final-test-services/ ；數位時代 https://www.bnext.com.tw/article/84909/hon-precision-ipo ；工商時報旺得富 https://wantrich.chinatimes.com/news/20250910900589-420101
  - 注意：不是每顆晶片都做三溫，依產品等級（車用、工規常做）而定——這句是常識推論，沒找到統計數字，旁白可說「很多晶片會在冷、常溫、熱三種溫度各測一次」。

## 2. 老化測試（Burn-in）

- 【已確定】定義：在高溫＋高於正常的電壓下讓晶片運作一段時間，把「早夭」（early-life / infant mortality）的潛在缺陷提早逼出來。JEDEC JESD22-A108 原文：短時間的高溫偏壓壽命測試「俗稱 burn-in」，可用來篩除 infant mortality 相關失效，但 burn-in 的詳細用法不在標準範圍內。
  - 來源：JESD22-A108B 原文 PDF https://www.thierry-lequeu.fr/data/JEDECSTD/22A108B.PDF ；Keysight 應用說明 5989-5560（中文版）https://www.keysight.com/tw/zh/assets/7018-01433/application-notes/5989-5560.pdf ；EAG burn-in 服務頁 https://eag.com/services/engineering/burn-in-reliability/
- 【已確定】溫度：JESD22-A108 對高溫偏壓測試要求接面溫度至少 125°C（除非另訂）；實驗室常用 125°C 或 150°C。
  - 來源：JESD22-A108B（同上）；EAG（同上）；IEC 60749-23 預覽 https://www.vde-verlag.de/iec-normen/preview-pdf/info_iec60749-23{ed2.0}en.pdf
- 【已確定，但範圍大】時間：Winbond 品質可靠度報告列 Early Life（早期壽命）測試＝Tj 125°C 偏壓烘烤 48–168 小時；另一來源說傳統元件 burn-in 為 90–125°C、24–168 小時，時間長短是「良率 vs 成本」的取捨，不是標準規定。量產篩選常比這短（專利提到「超過 100°C、超過 8 或 12 小時」）。
  - 來源：Winbond https://www.winbond.com/export/sites/winbond/about-winbond/quality-policy/file/Introduction.pdf ；eesemi https://eesemi.com/reltests.htm ；USPTO 專利 9082644
  - 建議旁白：「大約一百二十五度、加高電壓，跑幾個小時到幾天」——不要講單一數字。
  - 區分：1,000 小時那個是 HTOL（產品認證用的壽命測試，抽樣），不是每顆出貨都燒 1,000 小時。
- 【已確定】浴缸曲線：故障率前段高（早夭）、中段低平、後段因老化上升；burn-in 是把左邊那段先在工廠裡跑掉。JEDEC 原文只講 infant mortality，浴缸曲線是可靠度工程通用概念（Keysight 應用說明有講早期失效）。
- 【已確定】燒機板＋燒機爐：封裝體插進 burn-in board 上的測試座，整板推進 burn-in 爐（烤箱）加溫加壓。
  - 來源：USPTO 專利 9082644（老化板測試座＋老化烘箱）；Digitimes／中文媒體報導京元自製 burn-in 設備（見 3、4）

## 3. 系統級測試（SLT）與 AI 晶片

- 【已確定】SLT：把晶片放在接近真實產品的系統板上，開機跑真軟體，模擬終端使用情境。鴻勁表示其設備七成用於 FT、三成用於 SLT（公司說法）。
  - 來源：uanalyze https://uanalyze.com.tw/articles/141865423 ；數位時代鴻勁報導（同上）；Teradyne 部落格 2026/8/24 https://teradyne.com/2026/08/24/slt-in-the-ai-era-validating-reliability-at-scale/ （設備商說法）
- 【媒體報導（Financial Times 轉述 Advantest 執行長；Tom's Hardware）】Blackwell 資料中心 GPU 的測試時間是 Hopper 的 3–4 倍，因為小晶片與 HBM 要分開測、上中介層後再測。https://www.tomshardware.com/pc-components/gpus/blackwell-gpu-reportedly-takes-3x-to-4x-longer-to-test-than-hopper
- 【分析預期（野村證券，經首爾經濟日報、TrendForce 轉述）】Blackwell 最終測試時間約 Hopper 的 4 倍，Rubin 可能到 7 倍。https://www.trendforce.com/news/?p=64987 （原始野村報告查不到，只有二手轉述，旁白建議只用「測試時間變成好幾倍」＋標分析預期）
- 【媒體報導】Aehr（燒機設備商）2026/11 表示高功率 burn-in 系統擴產，部分已送到台灣封測廠。https://uanalyze.com.tw/articles/2723758241

## 4. 公司

### 京元電子 KYEC（2449）
- 定位：台灣最大的專業（獨立）測試廠——【媒體/第三方說法】有第三方網站稱「全球最大專業測試廠」，但找不到研究機構排名佐證；TrendForce 2024 全球封測前十大，京元電排第九（【已確定】，自由時報／TechNews 轉述 TrendForce https://technews.tw/2025/05/13/2024-osat-top10/ 、https://ec.ltn.com.tw/article/breakingnews/5041822 ）。旁白建議：「台灣專做測試的龍頭之一」或「全球前十大封測廠裡、專做測試的那一家」。
- 總部：**新竹市**（公道五路二段 81 號）——不是苗栗竹南。主要廠區在苗栗（竹南、銅鑼、頭份）與桃園楊梅，另有新加坡廠。【已確定】
  - 來源：Yahoo Finance 公司資料 https://au.finance.yahoo.com/quote/2449.TW/profile ；KYEC 官網 About（搜尋摘要）https://www.kyec.com.tw/en/About ；新加坡 EDB 新聞稿 https://www.edb.gov.sg/en/about-edb/media-releases-publications/kyec-opens-singapore-facility-marking-global-expansion.html
- 成立：1987 年 5 月（官網摘要）。
- 業務：晶圓針測、成品測試、burn-in、SLT；公司 2026/5 投資人簡報稱機台 5,500 台以上，自製測試設備是核心能力（【公司說法】https://financialreports.eu/filings/kyec-2449/investor-presentation/2026/47068360/ ）。
- 2025 年營收：**349.33 億元，年增 30.08%**，年度次高（僅次 2022 年 367.82 億）；毛利率 35.84% 創新高；EPS 9.01 元。【已確定】
  - 來源：中央社 2026/3/6 https://www.cna.com.tw/news/afe/202603060261.aspx ；蕃新聞/yam 2026/1 自結 349.34 億 https://n.yam.com/Article/20260127965778 ；旺得富 https://wantrich.chinatimes.com/news/20260107900581-420101
- AI 營收比重：2025 年約 25–30%（主要資料中心客戶）；2026 年預估 35–40%。【分析預期／法人說法】
  - 來源：旺得富 https://wantrich.chinatimes.com/news/20260128900394-420101 ；財訊/MoneyWeekly https://www.moneyweekly.com.tw/_Article?AID=208596 ；經濟日報 https://money.udn.com/money/amp/story/5607/9399210
- 主要客戶：輝達（Nvidia）等 AI 客戶【媒體報導，公司不公布客戶】；報導稱輝達預付產能款（金額公司未揭露）。自由時報 https://ec.ltn.com.tw/article/breakingnews/5292815 ；Digitimes https://www.digitimes.com/news/a20241230PD206.html
- 2026 擴產：資本支出預算 393.72 億元創新高【已確定，公司公告；年增率報導不一：6.41% vs 24.1%，旁白不要講年增率】；擴廠：2026 苗栗頭份、桃園楊梅、新加坡；2027 苗栗銅鑼、竹南。來源：自由時報（同上）、旺得富 https://wantrich.chinatimes.com/news/20260120900320-420101
- 京隆處分：2024/4/26 宣布出售蘇州京隆科技全部股權，交易約 217.15 億元、處分利益約 38.27 億元，理由含地緣政治與美國管制；資金回台投資。【已確定】TechNews https://finance.technews.tw/2024/04/26/kyec-equity/ ；Taipei Times https://www.taipeitimes.com/News/front/archives/2024/04/27/2003817012
- 近況【媒體報導】：本土投顧稱 Rubin 出貨時程延後，下修京元第三季營收預估（ETtoday https://finance.ettoday.net/news/3217140 ，日期未確認）——片中不用。

### 欣銓 Ardentec（3264）
- 一句話：專做測試（以晶圓測試為主，也做成品測試與晶圓級 burn-in），被視為台灣前三大專業晶圓測試公司。【已確定業務登記；排名為第三方說法】
- 總部：**新竹縣湖口鄉**（新竹工業區，工業三路 3 號）；成立 1999 年。來源：鉅亨網 https://www.cnyes.com/twstock/3264/company/profile ；TechNews 公司登記資料 https://info.technews.tw/company/70751779-%E6%AC%A3%E9%8A%93%E7%A7%91%E6%8A%80%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8 ；Cake https://www.cake.me/companies/ardentec-corporation-dcb52c
- 2025 營收約 140.3 億元、年增 7.08%（Yahoo 月營收累計 https://tw.stock.yahoo.com/quote/3264/revenue ）；龍潭新廠承接 AI ASIC 測試（經濟日報 https://udn.com/news/story/7254/9368670 ；Digitimes 2026/3 https://apps.digitimes.com/news/a20260310PD228.html ）。

### 矽格 Sigurd（6257）
- 一句話：封裝＋測試代工，以測試為主力（委外封測）。總部：**新竹縣竹東鎮**（北興路一段 436 號）；成立 1988 年。【已確定】鉅亨網 https://www.cnyes.com/twstock/intro.aspx?code=6257 ；TechNews 公司資料 https://info.technews.tw/company/23218022-矽格股份有限公司
- 2025 營收 195.87 億元、年增 7.51%，創新高；2026 資本支出 59.3 億元創新高。工商時報 https://www.ctee.com.tw/news/20260310700785-430201 ；財訊 https://www.moneyweekly.com.tw/_Article?AID=207741

### 日月光投控 ASE（3711，參考）
- 一句話：全球最大封測廠，封裝也做最終測試。TrendForce 2024 年全球封測市占 44.6% 第一（營收 185.4 億美元）。【已確定】自由時報 https://ec.ltn.com.tw/article/breakingnews/5041822 ；TechNews https://technews.tw/2025/05/13/2024-osat-top10/
- 2025 測試業務營收年增 36%（公司說法，股東會資料）；封測營收 3,802 億元。旺得富 https://wantrich.chinatimes.com/news/20260624900346-420101 ；TechNews https://finance.technews.tw/2026/02/05/ase-fr-2025q4/
- 總部：高雄（楠梓）——【媒體報導多處提及高雄楠梓廠區，未直接找到「總部」字樣的官方頁】udn https://udn.com/news/story/7240/9491532 。若選它，建議寫「高雄起家」或改選欣銓／矽格。

## 5. 好懂的數字候選
| 數字 | 標記 | 來源 |
|---|---|---|
| 燒機約 125°C（JEDEC 高溫偏壓最低接面溫度） | 已確定 | JESD22-A108B；EAG |
| 燒機時間：幾小時到 168 小時（一週） | 已確定（範圍，依產品） | Winbond；eesemi；專利 9082644 |
| 京元 2025 年營收 349 億元、年增約三成 | 已確定 | 中央社 2026/3/6；yam 2026/1 |
| 京元 AI 營收占比 2025 約 25–30% | 分析預期（法人） | 旺得富 2026/1/28；MoneyWeekly |
| Blackwell 測試時間是 Hopper 的 3–4 倍 | 媒體報導（FT 轉述 Advantest 執行長） | Tom's Hardware；TrendForce（野村 4 倍） |
| 京元 2026 資本支出 393.72 億元創新高 | 已確定（公司公告） | 自由時報；旺得富 |
| 三溫測試範圍 −55～150°C（UTAC 分選機規格） | 公司說法 | UTAC 官網；鴻勁 −70～175°C |

## 6. 測完之後
- 【已確定】合格品依包裝形式出貨：捲帶（tape & reel，晶片一顆顆放進載帶凹槽、上封蓋帶、捲成一盤）或 JEDEC 標準托盤（tray，一盤一盤疊起綁好），另有管狀（tube）；怕濕的封裝要先烘乾、加乾燥劑裝防潮袋（dry pack），再裝箱。
  - 來源：TI 包裝說明 SZZA021 https://ti.com/lit/pdf/SZZA021 ；Micron CSN-16 https://www.micron.cn/content/dam/micron/global/public/products/customer-service-note/csn16.pdf ；Intel 封裝手冊第 10 章 https://www.intel.com/content/dam/www/public/us/en/documents/packaging-databooks/packaging-chapter-10-databook.pdf
- 出貨：直接給大客戶（品牌、系統廠），或交給 IC 通路商再分給成千上萬家中小客戶——下一集講 IC 通路。（一般產業常識，沒有特別查數字）

## 查不到／不確定（截至 2026/11/29）
- 「京元是全球最大專業測試廠」：查不到研究機構排名佐證。
- 野村「Rubin 測試時間 7 倍」原始報告：只有二手轉述。
- 京元 2026 資本支出年增率：報導不一（6.41% / 24.1%）。
- 京元、欣銓、矽格官網被環境網路設定擋，無法直接開（需允許 kyec.com.tw、ardentec.com、sigurd.com.tw）。
