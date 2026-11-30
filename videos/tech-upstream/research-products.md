# tech-upstream 補充研究：IC 設計公司的產品別（查證日 2026/11/30，台北）

方法：WebSearch 約 25 組中英文關鍵字。每家「做這類 IC」都要兩個獨立來源（官網／官方文件＋媒體，或兩家媒體／申報文件）。
限制：這次雲端環境擋掉各公司官網網域（aspeedtech.com、phison.com、siliconmotion.com、paradetech.com、asmedia.com.tw、richtek.com 都解析失敗），**官網頁面沒有直接打開**；表中官方來源是搜尋結果帶回的官方頁或第三方官方文件（SEC 20-F、台積電 OIP 夥伴頁、年報 PDF），原文重點取自搜尋摘要。上片前若要逐字引用官網，需把這些網域加進環境網路白名單再核一次。
頻道規則：不寫股票代號、市占、排名、「龍頭／最大／第一」；不寫客戶名；不給投資建議。搜尋結果裡出現的市占與排名說法都沒有抄進來。

## 一、總表

| 類別 | 做什麼（≤15 字） | 比喻建議 | 台灣代表公司 | 狀態 |
|---|---|---|---|---|
| 手機 SoC | 手機的大腦，運算通訊全包 | 手機裡的「整間辦公室」：CPU、繪圖、AI、數據機塞在同一顆 | 聯發科 | 已確定 |
| AI／ASIC 客製晶片（設計服務） | 照客戶規格代設計到量產 | 統包營造：屋主開需求，從設計圖到蓋好交屋 | 創意電子；世芯（開曼註冊、總部台北） | 已確定 |
| SSD 控制 IC | 管快閃記憶體怎麼存取 | 倉庫管理員：決定貨放哪一格、壞格不用、平均使用 | 群聯；慧榮（開曼註冊、總部竹北） | 已確定 |
| BMC 伺服器管理 IC | 遠端顧伺服器的健康 | 大樓管理員：機房裡遠端看溫度、風扇、開關機 | 信驊 | 已確定 |
| PCIe／高速介面 IC（retimer、switch） | 讓高速訊號跑遠不走樣 | retimer＝接力站：訊號跑累了重新整隊再出發；switch＝交流道：一條路分給好幾台裝置 | 祥碩（switch、USB／PCIe 控制）；譜瑞（retimer，開曼註冊，見備註） | 已確定（譜瑞的「台灣」定位見備註） |
| PMIC 電源管理 IC | 把電分成各零件要的電壓 | 家裡的配電箱：總電進來，分成每個房間要的電 | 立錡 | 已確定 |
| 類比 IC（電源以外也含） | 處理電壓、溫度等真實訊號 | 翻譯員：把真實世界連續的變化翻成晶片聽得懂的話（並驅動馬達、風扇） | 致新（電源管理＋風扇馬達驅動） | 已確定 |
| 記憶體（DRAM／NOR／NAND） | 存資料，暫存或長期保存 | DRAM＝辦公桌（快但斷電就清空）；Flash＝檔案櫃（斷電也記得） | 南亞科（DRAM）；華邦電（DRAM、NOR Flash）；旺宏（NOR／NAND Flash）——**三家都是 IDM，自己設計也自己有晶圓廠，不是純 IC 設計** | 已確定 |
| 顯示驅動 IC | 告訴每個像素亮多少 | 指揮樂團：同時對上百萬個像素下指令、對準節拍（時序控制） | 聯詠；奇景（開曼註冊、總部台南） | 已確定 |
| 網通 IC | 讓裝置連上網路 | 郵差／分信中心：有線網路、Wi-Fi 把封包送到對的地方 | 瑞昱 | 已確定 |
| MCU 微控制器 | 家電裡的小電腦，管一件事 | 電器裡的小管家：洗衣機轉幾圈、電鍋何時跳 | 新唐 | 已確定 |
| 觸控 IC（含觸控板、指紋） | 偵測手指在哪、怎麼滑 | 感應地毯：哪裡被踩到、往哪個方向走 | 義隆 | 已確定 |
| 光學／影像感測 IC | 把光變成訊號，看動作 | 電子眼：滑鼠底下每秒拍很多張地面照，比對移動 | 原相 | 已確定 |
| USB／Type-C 控制 IC（集線器、PD 充電） | 一個孔分多個、管充電 | 延長線＋變壓器：一個 USB-C 孔分出多個孔，並協商要給多少瓦的電 | 威鋒 | 已確定 |

## 二、逐家來源（每家兩個獨立來源＋一句原文重點）

### 手機 SoC
- **聯發科**
  1. 官網新聞室 https://www.mediatek.com/zh-tw/press-room/mediatek-unveils-dimensity-9500s-and-dimensity-8500-to-propel-performance-gaming-and-efficiency-in-flagship-and-premium-smartphones ——「聯發科技發表天璣 9500s 與天璣 8500 行動晶片」（2026/1/15）。
  2. 數位時代 https://www.bnext.com.tw/article/55651/mediatek-announces-dimensity-1000-5g-soc ——天璣 1000 為聯發科首款 5G SoC。

### AI／ASIC 客製晶片（設計服務）
- **創意電子**
  1. 台積電 OIP 夥伴頁 https://www.tsmc.com/dedicatedFoundry/oip/value_chain_aggregator_guc ——"GUC's comprehensive design services include 'spec-in' and SoC integration, physical implementation, advanced packaging technologies, turn-key manufacturing"。
  2. DIGITIMES https://www.digitimes.com.tw/tech/dt/n/shwnws.asp?CnlID=13&id=738069 ——創意電子提供 Turnkey ASIC 設計服務，支援資料中心 AI 推論處理器流片。
  - 補：數位時代 ASIC 設計服務說明 https://www.bnext.com.tw/article/80157/asic-design-service-explanation
- **世芯**（註冊地開曼群島，總部台北）
  1. 台積電 OIP 夥伴頁 https://www.tsmc.com/english/dedicatedFoundry/oip/value-chain-alliance/alchip ——稱世芯為 dedicated high-performance computing and AI ASIC company，服務含 IC 與封裝設計、量產服務。
  2. GlobeNewswire 新聞稿 https://www.globenewswire.com/news-release/2025/06/09/3095630/0/en/Alchip-Technologies-Broadens-Global-Design-Capabilities.html ——擴充越南、日本設計中心。
  - 註冊地：數位時代 https://www.bnext.com.tw/article/79113/alchip-amazon-strength ——母公司位於英屬開曼群島、總部在台灣（台北）。（文中有客戶名，片中不引用）
  - 注意：媒體多寫「頂尖／領導」，片中不用。

### SSD 控制 IC
- **群聯**
  1. 群聯官網文章區 https://www.phison.com/zh-tw/category/article/phison-in-the-news （搜尋帶回，官網本身無法直接打開）＋ T客邦 https://www.techbang.com/posts/90338-phison-pcie-5-0-ssd-e26-controller ——「群聯 PCIe Gen 5 SSD 主控方案 PS5026-E26 已完成設計 Taped-Out」。
  2. StorageReview https://www.storagereview.com/zh-TW/review/phison-e28-ssd-controller-first-take-exceptional-gen5-speeds-meet-enhanced-power-management ——「PS5028-E28 控制器是該公司第二代 PCIe Gen5 用戶端 SSD 平台」。
- **慧榮**（開曼群島註冊的控股公司，營運主體在台灣，總部新竹竹北）
  1. SEC 20-F https://www.sec.gov/Archives/edgar/data/0001329394/000119312506140505/d20f.htm ——"incorporated in the Cayman Islands on January 27, 2005… Substantially all of the Company's operations are conducted through Silicon Motion, Inc.… located in Taiwan"。
  2. 中時新聞網 https://wantrich.chinatimes.com/news/20251117900516-420501 ——慧榮推出 Nearline SSD 用 SM8388 控制晶片（8 通道 PCIe Gen5 SSD 控制器）。
  - 注意：20-F 帶回的是 2005–2015 年版，最新地址沒逐字核；竹北總部另有 CIO Taiwan 報導 https://www.cio.com.tw/huirong-technology-held-a-ground-breaking-ceremony-on-february-24-for-the-headquarters-of-the-bamboo-north-enterprise/ 。

### BMC 伺服器管理 IC
- **信驊**
  1. iThome https://www.ithome.com.tw/tech/164954 ——第 7 代 BMC AST2600 系列（28 奈米）與輔助管理晶片 AST1030。
  2. T客邦 https://www.techbang.com/posts/115920-computex-2024-bmc-ast2700 ——第 8 代 BMC AST2700（12 奈米），AST2750 可同時管理兩個運算節點。
  - 補：聯合報 https://udn.com/news/story/7240/9531727 （與萊迪思合作的次世代資料中心管理控制）。
  - 旁註：新唐也有 BMC 晶片（NPCM8mnx，https://www.mem.com.tw/tag/%E6%96%B0%E5%94%90%E7%A7%91%E6%8A%80 ），只找到一個來源，**BMC 類不列新唐**。

### PCIe／高速介面 IC（retimer、switch）
- **祥碩**
  1. Wikipedia https://en.wikipedia.org/wiki/ASMedia ——"It produces designs for USB, PCI Express and SATA controllers"；2024 年展示 USB4 與 PCIe Gen 5 物理層晶片。
  2. 工商時報 https://www.ctee.com.tw/news/20260725700185-430502 （或 https://www.ctee.com.tw/news/20260516700016-430502 ）——祥碩 PCIe Gen4 12/24 Lane Switch 已量產，48/80 Lane 陸續推出（法人說法）。
  - 補：WPG 代理產品頁 https://www.wpgholdings.com/productline/detail/en/ASMedia ——High-speed Switch controller IC、USB controller IC、PCIe bridge controller。
- **譜瑞**（開曼註冊；見備註）
  1. 富果法說筆記 https://blog.fugle.tw/post/earnings-call-4966-2026-09-09 ——高速介面產品含 Redriver、Retimer、Mux、Converter、Hub、Host、PD Controller，支援 DisplayPort、USB、PCIe 等。
  2. TechNews https://technews.tw/?p=925446 ——譜瑞已推出 PCIe Gen5 Retimer，正與伺服器廠設計導入；USB4 Retimer 已量產。
  - **備註（要主編決定）**：法說筆記寫「2005 年於開曼設立，美國加州子公司是營運主體，2007 年設台灣分公司」。這與「註冊海外、主要營運在台灣」不完全相同；若片中要講「台灣公司」，建議只把祥碩當高速介面的台灣代表，譜瑞放卡片小字或不放。

### PMIC 電源管理 IC
- **立錡**
  1. 立錡官網公司簡介 https://www.richtek.com/m/About%20Richtek/Company%20Profile?sc_lang=en （搜尋帶回，未能直接打開）——類比 IC 設計公司，總部新竹，產品用於電腦、消費電子、通訊、面板。
  2. WPG 代理商產品線頁 https://test.wpgholdings.com/sacg/pline_detail/zhtw/RICHTEK ——立錡 1998 年成立，主攻電源管理類比 IC。
  - 補：Yahoo 股市 PMIC 族群報導 https://tw.stock.yahoo.com/news/%E6%80%A5%E5%96%AE%E6%95%88%E6%87%89-pmic%E6%97%8F%E7%BE%A4%E5%89%8D%E4%BA%8C%E6%9C%88%E7%B8%BE%E6%98%82-201000653.html
  - 注意：搜尋摘要有一處把「致新」寫成 Silergy，錯。**致新＝GMT（Global Mixed-mode Technology），矽力-KY＝Silergy，是兩家不同公司**。

### 類比 IC
- **致新**
  1. DIGITIMES https://www.digitimes.com.tw/tech/dt/n/shwnws.asp?id=764410 ——致新談 PMIC 需求與搶晶圓。
  2. 中時新聞網 https://wantrich.chinatimes.com/news/20251007900417-420101 ——致新出貨車內散熱風扇馬達 IC、拓展伺服器散熱。
  - 補：LCSC 品牌頁 https://www.lcsc.com/brand-detail/204.html （GMT 電源與馬達驅動品牌）。
  - 片中說法建議：「類比 IC 包含電源管理，也包含馬達、風扇驅動」，PMIC 與類比可以合成一張卡。

### 記憶體（IDM，要標明）
- **南亞科**（DRAM，自有晶圓廠）
  1. 數位時代 https://www.bnext.com.tw/article/62509/nanya-2021 ——南亞科致力於 DRAM 之研發、設計、製造與銷售，於新北泰山南林園區建 12 吋廠。
  2. Taipei Times https://www.taipeitimes.com/News/biz/archives/2026/07/11/2003860548 ——南亞科提高資本支出擴產新廠。
- **華邦電**（DRAM、NOR Flash，自有晶圓廠）
  1. 口袋學堂 https://www.pocket.tw/school/articles/7377/ ——南亞科、旺宏、華邦電「擁有自有晶圓廠（Fab），屬於重資產的 IDM 模式」。
  2. 數位時代 https://www.bnext.com.tw/article/62034/winbond-electronics-electric-car ——華邦電的 NOR Flash 與車用記憶體布局。
- **旺宏**（NOR／NAND Flash，自有晶圓廠）
  1. 口袋學堂 https://www.pocket.tw/school/articles/7377/ （同上，IDM）。
  2. 中時新聞網 https://wantrich.chinatimes.com/news/20260529900412-420101 ——旺宏 MLC／SLC NAND 供應（外資觀點，片中只取「做 NAND」）。
  - 片中必講：這三家「自己設計、自己製造」，跟前面只做設計的公司不同。

### 顯示驅動 IC
- **聯詠**
  1. StockAnalysis 公司簡介 https://stockanalysis.com/quote/tpe/3034/company ——"a fabless chip design company that designs, develops, and sells a range of display driver ICs and SoC solutions"。
  2. 聯合報 https://udn.com/news/story/7253/9488749 ——聯詠法說：OLED TDDI、OLED NB Driver 等驅動產品。
- **奇景**（開曼群島註冊的控股公司，總部台南）
  1. SEC 20-F https://www.sec.gov/Archives/edgar/data/1342338/000110465921044259/tm214047d1_20f.htm ——display driver ICs and timing controllers used in TVs, laptops, monitors, phones…；Cayman exempted company，主要辦公室在台南新市。
  2. 工商時報 https://www.ctee.com.tw/news/20240305700226-439901 ——奇景顯示驅動與時序控制 IC、車用 TCON。

### 網通 IC
- **瑞昱**
  1. Wikipedia https://en.wikipedia.org/wiki/Realtek ——fabless；network interface controllers、PHY、switch controllers、gateway controllers、wireless LAN ICs。
  2. T客邦 https://www.techbang.com/posts/81226-realtek-rtl8125b-series-of-network-control-chips-25gbe-ethernet-solution ——RTL8125B 第二代 2.5GbE 乙太網路控制晶片，用於路由器、交換器、NAS。
  - 補：數位時代 https://www.bnext.com.tw/article/60293/realtek-semiconductor （乙太網路、Wi-Fi、路由器）。

### MCU 微控制器
- **新唐**
  1. DIGITIMES https://www.digitimes.com.tw/tech/dt/n/shwnws.asp?id=256271 ——新唐 NuMicro M051 系列 32 位元 MCU。
  2. 聯合報 https://udn.com/news/story/7240/9603893 ——微芯 MCU 漲價，新唐產品重疊度高（說明新唐做 MCU）。
  - 補：Macnica 產品頁 https://www.macnica.co.jp/en/business/semiconductor/manufacturers/ntcj/products/144025/ （NuMicro 8 位元與 32 位元 MCU）。

### 觸控 IC
- **義隆**
  1. 優分析法說整理 https://uanalyze.com.tw/articles/3417958475 ——筆電相關業務含觸控板、觸控 IC、指點桿、指紋辨識感測器。
  2. 數位時代 https://www.bnext.com.tw/article/52415/hwawei-amoled-nb-touch-ic-tddi ——義隆筆電觸控 IC。
  - 注意：媒體大量用市占與「龍頭」，片中不用；客戶名不寫。

### 光學／影像感測 IC
- **原相**
  1. 天下雜誌 https://www.cw.com.tw/article/5071864 ——原相以 CMOS 影像感測起家，做光學滑鼠感測器。
  2. 優分析 https://uanalyze.com.tw/articles/4352359280 ——原相電競滑鼠感測業績與 CMOS 影像感測器其他應用。

### USB／Type-C 控制 IC
- **威鋒**
  1. 聯合報 https://udn.com/news/story/7240/9357036 ——威鋒發表工業級 USB Hub 控制晶片 VL819i、VL822i。
  2. TechPowerUp https://www.techpowerup.com/316993/via-labs-vl832-usb4-device-achieves-usb-if-certification ——VL832 USB4 裝置端控制器通過 USB-IF 認證，搭配 PD 控制器。
  - 補：TechNews https://technews.tw/?p=1561844 （USB-C 多螢幕 MST Hub VL610）。

## 三、不列清單
| 候選 | 類別 | 不列原因 |
|---|---|---|
| 矽力-KY | PMIC | 開曼註冊，但年報寫主要營運地是**中國杭州子公司**（https://www.silergy.com/elinstudio/upload/2013_annual_reports.pdf ），不符合「主要營運在台灣」。 |
| 新唐 | BMC | 有 BMC 產品（NPCM8mnx），但只找到一個來源；MCU 類已列它。 |
| 創惟 | USB Hub | 只在一篇 TechNews 族群報導中出現（https://technews.tw/2023/01/05/pcie-gen4-usb-4-in-2023/ ），未找到第二來源；USB 類已有威鋒。 |
| 茂達 | 風扇馬達驅動／類比 | 只有一篇聯合報（https://udn.com/news/story/7240/9249395 ），沒找第二來源。 |
| 譜瑞 | 高速介面 | 有兩個來源確認產品，但營運主體寫在美國子公司；列在表中但加註，是否當「台灣代表」由主編決定。 |
| 聯詠的 CMOS 影像感測 | 影像感測 | 只有 StockAnalysis 一處提到，影像感測類只列原相。 |

## 四、上片前要再做
- 環境網路放行各公司官網後，逐家打開官網產品頁核一句原文（目前官方來源以 SEC 申報、台積電 OIP 頁、年報 PDF、新聞室為主）。
- 片中不放股票代號、市占、排名、客戶名；來源中的「龍頭／領導／第一」都不引用。
