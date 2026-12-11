# T-1 手機晶片 研調（semi-chain-analyst，12-11；本環境 WebFetch 打不開 mediatek.com／qualcomm.com／arm.com／source.android.com，全靠 WebSearch 摘要，發文前人工點開原頁核）

| # | 片中用法 | 事實 | 出處網址 | 信心 |
|---|---|---|---|---|
| 1 | s2「運算、畫面、上網、拍照，多半擠在同一顆主晶片上」 | 聯發科天璣官網：CPU、GPU、NPU、ISP 與 5G 數據機整合在同一顆 SoC；天璣 9500 列 NPU 990、Imagiq 1190（ISP）、Mali-G1 Ultra MC12（GPU）；官網稱 5G 數據機「fully integrated」（見 9600 Pro、8500 頁） | https://www.mediatek.com/products/smartphones/mediatek-dimensity-9500；https://www.mediatek.com/products/smartphones/mediatek-dimensity-9600-pro | 中高 |
| 2 | s2 同上 | Qualcomm 驍龍 8 Elite Gen 5：Oryon CPU、Adreno GPU、Hexagon NPU、Spectra ISP，數據機為 X85 5G Modem-RF（原 8 Elite 為 X80），產品簡介列在同一平台（Modem-RF 系統是否與 SoC 同一顆晶粒，摘要未講明） | https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Gen-5-product-brief.pdf；https://www.qualcomm.com/smartphones/products/8-series/snapdragon-8-elite-mobile-platform | 中 |
| 3 | s2 同上 | Arm 手機 SoC 圖示：CPU、GPU、NPU、ISP、5G modem、Video、Display、Memory 皆在 SoC；「We pack a huge amount of functionality into a single silicon package」 | https://www.arm.com/markets/consumer-technologies/smartphones；https://developer.arm.com/cfs-file/__key/communityserver-blogs-components-weblogfiles/00-00-00-20-66/siggraph_5F00_mmg_5F00_2024_5F00_Mobile101.pdf | 中 |
| 4 | s2「多半」分寸 | 並非全部整合：Apple 除 iPhone 16e 用自家 C1 外，其餘 iPhone 用 Qualcomm 數據機（獨立晶片）；Qualcomm 自家方案稱 Modem-RF「System」，可為外掛／搭配。故用「多半」正確，不可寫「全部」 | https://www.macrumors.com/2025/02/19/apple-unveils-c1/；https://www.tomsguide.com/phones/apple-built-its-own-c1-modem-for-the-iphone-16e-heres-where-it-really-shines | 中 |
| 5 | s4「記憶體通常另做一顆，直接疊在主晶片上」 | PoP＝兩個封裝上下疊，邏輯（SoC）在下、記憶體（LPDDR）在上，省板面積、縮短走線；專利與 NXP 部落格說明 | https://www.nxp.com/company/about-nxp/smarter-world-blog/BL-MOBILE-PACKAGE-GOT-SMALLER；https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8896126 | 中 |
| 6 | s4 近年例子 | TechInsights：驍龍 8 Elite 與 12GB LPDDR5X 為共封裝（Galaxy S25 Ultra 拆解，記憶體廠 Micron／Samsung）；仍屬疊裝 | https://techinsights.com/ja/node/60106；https://electronics360.globalspec.com/article/22558/techinsights-teardown-samsung-galaxy-s25-ultra | 中 |
| 7 | s4 並排例子（決定是否改「常常」） | 有「改並排」的報導：Samsung Exynos 2600 的 Heat Pass Block／Side-by-Side（DRAM 與 SoC 並排以利散熱），Apple A20 Pro 傳聞同方向，皆為報導／傳聞，非官方文件；A19 Pro 封裝方式查不到確證 | https://wccftech.com/samsung-lpddr5x-half-chip-size-on-exynos-2600-with-no-performance-loss/；https://wccftech.com/apples-a20-pro-borrows-samsungs-side-by-side-dram-trick-and-places-a-vapor-chamber-on-the-die-echoing-exynos-2700s-heat-path-block-strategy/ | 低 |
| 8 | s5 大小核 | Arm 官方：big.LITTLE 的「LITTLE」為最高能效、「big」為持續高效能；軟體自動把任務分給合適核心，背景／輕負載由 LITTLE 處理；DynamIQ 把大小核放同一叢集並可各自調電壓頻率 | https://arm.com/technologies/big-little；https://arm.com/technologies/dynamiq；https://developer.arm.com/community/arm-community-blogs/b/architectures-and-processors-blog/posts/where-does-big-little-fit-in-the-world-of-dynamiq | 中高 |
| 9 | s5 補充 | 現行旗艦 CPU 常見「超大核＋大核＋小核」三級，非單純大小兩級（Arm Armv9.2 組合 A520／A725／X925；驍龍 8 Elite Gen 5 為 2 Prime＋5 Performance） | https://www.arm.com/products/silicon-ip-cpu/cortex-a/cortex-a510；https://www.qualcomm.com/content/dam/qcomm-martech/dm-assets/documents/Snapdragon-8-Elite-Gen-5-product-brief.pdf | 中 |
| 10 | s6「電從電池進來，分成好幾路」 | PMIC 以降壓轉換器（buck）與 LDO 提供核心、I/O、記憶體等多路電壓軌；SoC 以 I²C／SPI 控制開關與調壓；PMIC 支援動態調壓與電源閘控 | https://www.analog.com/en/resources/analog-dialogue/articles/soc-it-to-me-supercharge-with-pmic.html；https://en.wikipedia.org/wiki/Power_management_integrated_circuit | 中 |
| 11 | s6「只送給正在工作的那一塊」 | DVFS：依電力域個別調時脈或電壓以省電（專利）；Arm 稱手機須持續監控溫度並調整過熱或耗電區塊的電壓頻率。「閒置區塊整塊斷電」之 power gating 逐字說明只有 ADI 一句帶過，細節未查到 | https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11797045；https://developer.arm.com/cfs-file/__key/communityserver-blogs-components-weblogfiles/00-00-00-20-66/siggraph_5F00_mmg_5F00_2024_5F00_Mobile101.pdf | 中低 |
| 12 | s6「重活太久會發燙，晶片就自己降速」 | Android 官方：熱服務依溫度回報節流嚴重度，輕度時略過大核的加速／低效頻率，重度時限制系統整體能力（可能卡頓）；Arm：調整過熱區塊電壓頻率。注意節流由系統／晶片降頻，非晶片「自己」單獨決定 | https://source.android.com/docs/core/power/thermal-mitigation；https://developer.android.com/games/optimize/adpf/thermal | 中高 |
| 13 | s6 散熱路徑（晶片→導熱介面→均熱片／VC→機殼） | 公開說明：主晶片熱耦合到金屬均熱片，部分連到外殼；VC 為密封薄腔、水蒸發於熱源、冷凝於低溫端，再散到機身（Apple 把 VC 接到 unibody 與電池板）。導熱介面材料（TIM）那一層查不到可引的說明 | https://spectrum.ieee.org/iphone-17-pro-vapor-chamber；https://www.digitaltrends.com/mobile/mobile-features/what-is-vapor-chamber-cooling-smartphones-tested-explained/ | 中（TIM 一層：低） |
| 14 | s7「一塊專門跟基地台講話，把資料變成電波」 | 基頻（數據機）產生數位訊號與調變；RF 收發器混頻上變頻成射頻；功率放大器放大、開關濾波器選頻後交給天線輻射；接收反向（LNA→降頻→ADC）。專利與 AnandTech 一致 | https://www.anandtech.com/show/6541；https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9246444 | 中 |
| 15 | s8「台灣的聯發科，在設計手機主晶片」 | 聯發科官網天璣產品線為智慧型手機 SoC；MediaTek 為無晶圓廠（fabless）設計公司，天璣由台積電製造（3nm 流片新聞稿、台積電新聞稿；9600 Pro 為 2nm，屬媒體報導） | https://www.mediatek.com/press-room/mediatek-successfully-develops-first-chip-using-tsmcs-3nm-process-set-for-volume-production-in-2024；https://pr.tsmc.com/english/news/3058；https://i.mediatek.com/dimensity | 高 |
| 16 | s9「要訓練 AI，手機這顆扛不住」 | 訓練運算量大，幾乎都在雲端／資料中心；手機端 AI 幾乎只做推論，常需壓縮（量化、蒸餾）才放得進去；7B 參數 16 位元模型光權重就要約 14GB 記憶體 | https://www.baseten.co/inference-engineering/book/03-hardware/local-inference/；https://www.semianalysis.com/p/on-device-ai-double-edged-sword | 中（「資料中心 GPU／加速器」官方逐字說明未取到，建議補 NVIDIA／Google 官方頁） |

## LOGO 來源
- 官方：https://www.mediatek.com/brand-logos-chips（亦有 /brand-assets；列 SVG／PNG，含平行四邊形標與字標，使用條款未能打開確認）
- Wikimedia Commons：https://commons.wikimedia.org/wiki/File:MediaTek_logo.svg（頁面標示公有領域，作者 MediaTek Inc.，原檔取自官網向量；另有 https://commons.wikimedia.org/wiki/File:MediaTek_Logo_wiki.svg）。授權標示以頁面為準，上片前人工點開核。

## 不可主張
- 不寫「手機晶片全都內建數據機」：iPhone 多數機型數據機為外掛（Qualcomm），iPhone 16e 為 Apple C1，故只能「多半」。
- 驍龍「Modem-RF System」是否與應用處理器同一晶粒，查不到官方逐字，不寫「驍龍數據機做在同一顆矽晶粒」。
- 不寫「所有手機記憶體都疊在主晶片上」，也不寫「已全面改並排」：並排僅見 Exynos 2600／A20 Pro 的媒體報導，無官方確證。
- 不寫 Apple A 系列的記憶體封裝細節（A19 Pro 查不到）。
- 不寫「閒置區塊會被整塊斷電」之具體機制與比例（power gating 細節只有一句通論）。
- 不寫「晶片自己降速」為單一元件所為（降頻由熱管理／軟體與硬體共同觸發）；不寫 TIM 材質、導熱數字、VC 液體量。
- 不寫大小核省電百分比（Arm「3 倍效率」「省 75%」皆為舊的廠商宣稱）。
- 不寫 NPU 算力數字、製程節點、型號代數（9500／9600 Pro 等為不同代，易錯）。
- 聯發科：不寫市占、排名、龍頭、第一、客戶機型、股價。
- 手機能「完全不能」做 AI 訓練不可說死：裝置端訓練（如小模型微調）存在，只能說「大模型訓練」手機扛不住。
- LOGO 官方使用條款未確認前，不可說「可自由商用」。
