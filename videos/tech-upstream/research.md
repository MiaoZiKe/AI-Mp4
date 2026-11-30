# tech-upstream 研究筆記（查證日 2026/11/30，台北）

方法：WebSearch 8 組關鍵字（中英文），每家「做什麼」至少兩個獨立來源；系列規劃參考 tw-rotation `docs/marketing/channels/tc/series4_upstream_plan.md`（2026/11/26 草案，單一來源，只當線索）。
頻道規則：不寫市占、排名、股票代號；「龍頭／最大」不上片；不給投資建議。查證日期只寫在本檔（lessons 第 101 條，畫面不放）。

## 分類架構（已確定，通則）
- 上游＝IC 設計這一段，可分「賣工具與服務」（設計軟體 EDA、矽智財 IP、ASIC 設計服務）與「賣晶片」（依用途：手機、AI 加速器、記憶體、電源／類比／MCU、顯示驅動、網通）。來源：series4_upstream_plan.md 第一節（集數架構）；Wikipedia「Semiconductor intellectual property core」（IP 是可重複使用、經驗證、授權給設計者的電路區塊）。

## 工具與服務
| 項目 | 片中說法 | 狀態 | 來源 1 | 來源 2 |
|---|---|---|---|---|
| 設計軟體（EDA）多是外商 | 「多是外商」；卡片列新思、益華（美國）、西門子（德國，EDA 部門來自 2016 年收購的 Mentor Graphics） | 已確定 | 工商時報 2025/5/29 ctee.com.tw/news/20250529700062-439901（三大 EDA 新思、益華、西門子；美系工具） | Siemens 官網 siemens.com/zh-tw/company/electronic-design-automation（Siemens EDA 來自收購 Mentor）；Synopsys 官網 synopsys.com/zh-tw/glossary/what-is-electronic-design-automation.html |
| 矽智財＝別人做好、驗證過的電路區塊，付授權費／權利金使用 | 樂高比喻；「付費就能用」 | 已確定 | Wikipedia Semiconductor intellectual property core（reusable unit…licensed；royalty per chip） | 力旺法說報導（授權金＋量產後依晶圓價格比例收權利金）：statementdog.com/news/18063、富果 blog.fugle.tw/post/earnings-call-3529-2026-03-26 |
| 力旺：邏輯製程嵌入式非揮發性記憶體 IP（NeoBit、NeoFuse 一次寫入；NeoMTP、NeoFlash、NeoEE 多次寫入；NeoPUF 安全） | 「專做斷電也記得住的區塊，存密碼、設定」（非揮發＝斷電資料不消失；用途之一是存金鑰、設定） | 已確定（公司說法；新② 11/30 要求改寫，不只講密碼） | Design & Reuse design-reuse.com/news/32005（NeoFuse anti-fuse eNVM；公司簡介：logic-based non-volatile memory）、/news/39395（eMemory cryptographic security） | 聯合報 udn.com/news/story/7254/8942378（力旺法說）；優分析 uanalyze.com.tw/articles/7936159548（安全 IP） |
| 設計服務（ASIC）：客戶出規格，設計服務做設計到量產（turnkey 代客向晶圓廠、封測廠下單） | 統包比喻；「客戶開規格，它做到量產」 | 已確定 | 數位時代 bnext.com.tw/article/80157（ASIC 設計服務說明） | 台積電 OIP 頁 tsmc.com/english/dedicatedFoundry/oip/value-chain-alliance/guc（spec-in、實體設計、先進封裝、turnkey manufacturing） |
| 創意電子、世芯：幫雲端大廠做客製 AI 晶片 | 「幫雲端大廠做 AI 晶片」；2D 卡標「公司說法、媒體報導」 | 公司說法（台積電 OIP 公司介紹：Alchip＝HPC／AI ASIC，GUC＝AI、HPC ASIC 服務）＋媒體報導（Taiwan News、數位時代：雲端業者找設計服務做 ASIC，點名世芯、創意）；個別客戶名不上片 | Taiwan News taiwannews.com.tw/en/news/6419264（雲端業者找設計服務做 ASIC；台灣的世芯、創意） | 台積電 OIP 頁（Alchip：dedicated HPC and AI ASIC；GUC：leads ASIC service in AI、HPC）；數位時代 bnext.com.tw/article/90634 |

## 賣晶片（產品別）
| 公司 | 片中說法 | 狀態 | 來源 1 | 來源 2 |
|---|---|---|---|---|
| 聯發科 | 做手機主晶片（天璣 Dimensity 5G 手機晶片；另有 Wi-Fi、電視、車用等） | 已確定 | 聯發科官網 mediatek.com/zh-tw | 工商時報 ctee.com.tw/news/tech/412460.html；uptogo.com.tw/?p=1557720（產品線整理） |
| 瑞昱 | 做網路晶片（乙太網路控制器、Wi-Fi；另有音訊等） | 已確定 | 數位時代 bnext.com.tw/article/60293（網通、Wi-Fi 6） | GlobalData 公司簡介 globaldata.com/company-profile/realtek-semiconductor-corp/（Ethernet controllers、automotive Ethernet PHY） |
| 聯詠 | 做螢幕驅動晶片（顯示驅動 IC 與 SoC） | 已確定 | 數位時代 bnext.com.tw/article/19917（聯詠驅動 IC） | WPG 產品線頁 wpgholdings.com/wpig/pline_detail/en/Novatek（display driver ICs & SoC）；GlobalData 公司簡介 |
| 手機、AI、記憶體、電源、螢幕、網路各有專門公司 | 只講分類，不點名外商 | 已確定（通則） | series4_upstream_plan.md 4-06～4-11 | 各家官網產品頁（上列） |

## 不上片／查不到
- 市占、排名（例如 EDA 三大合計七成多、全球前十大 IC 設計）：頻道規則不寫。
- 創意、世芯、力旺 Commons 無 LOGO 原檔 → 2D 卡與 3D 用白底文字名牌（assets.md）。
- 個別客戶名（亞馬遜、Google、微軟）屬媒體報導，不上片。
