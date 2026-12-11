# tech-asm 研究紀錄：設備大廠-6：ASM（先藝科技，ASM International）（科技透明圈）

查證日期：2026/12/11。方法：WebSearch 摘要＋WebFetch 抓得到的頁面與 PDF（asm.com 的 Q4 2025 新聞稿、Q4 2025 投資人簡報、2026 上半年中期報告 PDF 已下載讀全文）。以下網站在此環境解析不到、無法直開：live.euronext.com、globenewswire.com、en.wikipedia.org、cna.com.tw、ctee.com.tw、bits-chips.nl、asmpt.com、zenodo.org；這些只在搜尋摘要出現者，標「（搜尋摘要）」。asm.com 的 2025 年報本文沒抓到可讀版，年報數字改用新聞稿與簡報替代。
狀態標籤：【確】已確定｜【廠】公司說法｜【媒】媒體報導（標誰報的）｜【示】示意。查不到就寫「查不到，不寫」。

## 一、接上集與這集回答什麼
| # | 內容 | 狀態 | 來源 |
|---|---|---|---|
| 1 | 上一集＝設備五大-5「科磊 KLA」（量測檢測）。這集開頭接「五大之外，還有一家專做原子層的」 | 【確】 | BRIEF.md（總綱） |
| 2 | 設備五大＝ASML、應用材料、科林、東京威力、科磊；ASM 是第 6 間，不在五大內（五大名單為本系列自訂說法，非官方排名） | 【確】系列定義 | BRIEF.md |
| 3 | 這集回答：薄到一層一層原子堆的膜怎麼長？為什麼 2 奈米以下少不了它？台灣有什麼關係？ | 【確】 | BRIEF.md |
| 4 | 下一集題目：以主控回覆為準，未回覆前片尾暫寫占位 | 待主控 | BRIEF.md |

## 二、公司基本
| # | 內容 | 狀態 | 來源 |
|---|---|---|---|
| 5 | 全名 ASM International N.V.（荷蘭股份有限公司），原意 Advanced Semiconductor Materials | 【廠】 | asm.com 歷史頁；中期報告 Note 1 |
| 6 | 總部 荷蘭 Almere（登記地址 Versterkerstraat 8, 1322 AP Almere） | 【確】 | 2026 上半年中期報告 Note 1（asm.com PDF） |
| 7 | 成立 1968 年，創辦人 Arthur del Prado（1931–2016），擔任執行長到 2008 | 【廠】 | asm.com 歷史頁（2026/12/11 讀） |
| 7a | 成立年份有分歧：Physics Today 寫 1964 年創立、1968 年登記為民營公司。本片採公司說法 1968 | 衝突，取公司說法 | Physics Today（搜尋摘要） |
| 8 | 上市地 阿姆斯特丹泛歐交易所（Euronext Amsterdam），代號 ASM（社群文不寫代號） | 【確】 | 中期報告 Note 1 |
| 9 | 公司自述：「a materials discovery company」；全球 4800 多人 | 【廠】 | asm.com/about（2026/12/11 讀） |
| 10 | 官網產品分類：ALD、Epitaxy、PECVD、Vertical Furnace、Service | 【廠】 | asm.com 年報 2025 頁、about 頁 |
| 11 | 2025 年營收創高，約 32 億歐元（「record €3.2 billion」）；以固定匯率計成長 12%，連續第 9 年雙位數成長 | 【廠】 | ASM Q4 2025 新聞稿（asm.com PDF，2026/3/3） |
| 11a | 2024 年營收 29.33 億歐元、固定匯率 +12% | 【媒】摘要 | Euronext 公告摘要（搜尋摘要）；未在原文核對，片中如要用需再核 |
| 12 | 2025 年邏輯／晶圓代工為最大客戶應用，主因客戶擴 2 奈米 GAA 產能；記憶體占設備營收 16%（2024：25%） | 【廠】 | Q4 2025 新聞稿 |
| 13 | 中國：2025 設備銷售年減，但仍占 ASM 總營收「超過 30%」 | 【廠】 | Q4 2025 新聞稿 |
| 14 | 地區：公司只分美國／歐洲／亞洲三塊。2026 上半年：亞洲 1,467.5／美國 295.2／歐洲 103.0（百萬歐元），亞洲約占 79%。**台灣單獨占比，公司不揭露 → 查不到，不寫** | 【確】（三大區）／台灣查不到 | 中期報告 Note 5（營收依客戶廠房所在地歸屬） |

## 三、ALD 與產品
| # | 內容 | 狀態 | 來源 |
|---|---|---|---|
| 15 | 公司說法：單晶圓 ALD 市占「>55%」（長期目標：維持 >55%）；單晶圓 ALD 市場 2024 約 30 億美元→2030 約 51～61 億美元（區間），市場數字為 ASM 自行估計（Investor Day 2025；簡報第 25 頁頁尾，精選文章事實核對 12-12 更正，原誤記 TechInsights） | 【廠】 | ASM Q4 2025 投資人簡報（asm.com PDF，2026/3/3）。另有媒體稱「全球過半市占」（technews 2024/10/22 引 ASM 說法），兩者一致 |
| 16 | 「ALD 占設備營收一半以上」：2024 年公司說「clearly more than half of equipment sales」。2025 同句式未在原文核對 → 片中如寫，標 2024 | 【廠】2024（搜尋摘要） | Euronext 2025/2/25 公告摘要（無法直開，需再核） |
| 17 | ALD 平台（ASM 官網／簡報）：Pulsar（鉿基高介電閘極氧化層）、EmerALD（金屬閘極、電容電極）、XP8 系列（單晶圓，可做電漿輔助 PEALD 與 PECVD）、Dragon XP8（PECVD 介電膜）、TENZA（3D NAND 高深寬比填洞，ASM 說深寬比可超過 100:1） | 【廠】 | asm.com 產品頁、2017 技術研討簡報、asm.com「Beyond Moore's law」文（無日期） |
| 18 | 磊晶 Epi：Epsilon（150／200 毫米）、Intrepid（300 毫米先進電晶體與記憶體）；Epi 市場 2024–2030 年複合成長 9–13%（公司預估） | 【廠】 | 簡報；產品型號出處為搜尋摘要，需再核 |
| 19 | 垂直爐管：A412 PLUS 在 2017 簡報出現（雙舟雙反應爐）；A400／A600 型號沒查到官方頁 → 不寫型號，只寫「垂直爐管」 | 【廠】A412／A400、A600 查不到 | 2017 簡報 |
| 20 | 碳化矽（SiC）磊晶：2022/7/18 宣布、2022/10/3 完成收購義大利 LPE（米蘭），企業價值 4.25 億歐元，另最多 1 億歐元盈利對價 | 【廠】 | asm.com 新聞稿（2022/10/3 完成）；eeNews Europe（4.25 億） |
| 21 | 公司歷史：「2007 年 Pulsar ALD 成為第一個用於量產、採鉿基高介電閘極的系統」 | 【廠】 | asm.com 歷史頁 |
| 22 | 2025 新進展：鉬（Mo）ALD 與區域選擇性沉積（ASD）進入 2 奈米節點量產；公司表示有信心在 1.4 奈米 GAA 再拿市占 | 【廠】 | Q4 2025 新聞稿 |

### 為何先進製程需要 ALD
| # | 內容 | 狀態 | 來源 |
|---|---|---|---|
| 23 | 通則：ALD 以循環式、自我限制（self-limiting）的表面反應，一次沉積一個原子層；膜均勻、在深窄結構裡也包得住（保形） | 【確】通則 | EPFL CMI「Atomic Layer Deposition for Semiconductors」；IEEE 技術導覽（搜尋摘要） |
| 24 | 高介電係數金屬閘極（HKMG）：SiO2 閘極變到約 1 奈米以下，穿隧漏電太大，改用鉿基高介電氧化層，以 ALD 沉積；Intel 45 奈米世代起 | 【確】通則 | 教科書級文獻（EPFL 文件）；asm.com 歷史頁（2007 Pulsar 量產） |
| 25 | GAA：公司說 ALD 用於 GAA 電晶體的高介電金屬閘極氧化層；GAA 通道垂直堆疊（公司寫「最多四層通道」），層數變多、結構變立體，更需要保形薄膜 | 【廠】 | asm.com「Beyond Moore's law」 |
| 26 | DRAM：電容結構複雜立體，ALD 沉積 ZrO2–Al2O3–ZrO2 奈米疊層與 ALD TiN 電極；公司說 ALD 高介電氧化層也用在高效能 DRAM 周邊電路 | 【確】（教材）＋【廠】 | EPFL 文件（搜尋摘要）；asm.com |
| 27 | 3D NAND：高深寬比填洞（上項 TENZA）、電荷捕捉層以 ALD 沉積 | 【廠】 | asm.com；電荷捕捉層為搜尋摘要 |
| 28 | 公司對市場的說法：邏輯與 DRAM 的層數增加，使 ALD 與 Epi 的層數密度上升（「increasing ALD and Epi layer intensity」） | 【廠】 | Q4 2025 投資人簡報 |

### ALD 的由來（權威通則）
| # | 內容 | 狀態 | 來源 |
|---|---|---|---|
| 29 | Tuomo Suntola 於 1974 年在芬蘭發明（當時稱原子層磊晶 ALE，Atomic Layer Epitaxy）；蘇聯在 1960 年代另有獨立的「分子層疊」方法 | 【確】學術史 | Puurunen 2014《Chemical Vapor Deposition》（Zenodo，經搜尋摘要，原文無法開）；Suntola 條目 |
| 30 | Suntola 1987 年創辦 Microchemistry Ltd（芬蘭國家石油公司 Neste 子公司）；被 ASM 收購後成 ASM Microchemistry Oy | 【媒】 | Wikipedia「Tuomo Suntola」（搜尋摘要，原文開不了） |
| 31 | 收購年份衝突：asm.com 歷史頁寫「1999 年收購 ASM Microchemistry」；Wikipedia Suntola 條目寫 1998 年出售。**片中用公司說法 1999，或只說「1990 年代末」** | 衝突，取公司說法 | asm.com 歷史頁；Wikipedia（搜尋摘要）；BCC Research 亦寫 1999 |

### ALD 物理通則（physics-spec 引用，補列來源與狀態）
| # | 內容 | 狀態 | 來源 |
|---|---|---|---|
| 32 | ALD 循環與自我限制：前驅物 A 脈衝化學吸附（TMA 與表面羥基反應放出甲烷）→吹淨→反應物 B 脈衝→吹淨；表面位置佔滿即停 | 【確】通則 | 來源 21（Puurunen 2005，僅 VTT 摘要頁、搜尋摘要）；自我限制成因（甲基立體阻礙）見 physics-spec S6 |
| 33 | 每循環厚度：Al2O3（TMA/H2O）約 0.9 Å（80°C）至約 1.1 Å（150°C 以上），即約 0.1 奈米；升溫略降。畫面標「約、示意」 | 【確】通則（單一研究摘要，信心中） | 來源 21（搜尋摘要） |
| 34 | 溫度窗：ALD 常見約 150～350°C；Al2O3 熱式常用約 200～300°C（原文未查到，標示意範圍） | 【確】通則（搜尋摘要） | 來源 21（講義摘要） |
| 35 | 射頻（PEALD）：13.56 MHz 電容耦合電漿（CCP）＋阻抗匹配網路，直接電漿＝基板位於兩電極之間；缺點：離子轟擊可能損傷基板 | 【確】通則（搜尋摘要） | 來源 22（Jyväskylä 大學論文） |
| 36 | ALD 反應腔、加熱器等結構通例（只作結構通例，不代表 ASM 特定機型） | 【廠】專利 | 來源 23（ASM 美國專利） |

## 四、台灣
| # | 內容 | 狀態 | 來源 |
|---|---|---|---|
| 32 | 台灣子公司中文名「台灣先藝科技股份有限公司」，英文稱 ASM Taiwan。**正式登記英文名、統編沒查到，不寫** | 【媒】中文名／英文登記名查不到 | 104 人力銀行公司頁；technews 2024/10/22 |
| 33 | 台灣辦公室：林口、新竹、台中、台南 4 處、員工逾 400 人（約全球員工近十分之一）；之後另有高雄據點 | 【媒】 | technews 2024/10/22（台灣先藝與清大贊助科學列車新聞）；asm.com 新聞「new hubs in Taiwan」 |
| 34 | 2024/12/3 新竹新辦公室（竹北高鐵附近）開幕，執行長 Hichem M'Saad 與台灣總經理呂秉澄出席；高雄新據點 2024 年底完成；總經理說未來三年員工數每年雙位數成長 | 【廠】＋【媒】 | asm.com 新聞（開幕日期 2024/12/3）；經濟日報、工商時報、中央社（搜尋摘要：稱「新竹總部」）。asm.com 原文沒稱 headquarters，片中寫「新竹新辦公室」較穩 |
| 35 | 台南科學園區培訓中心 2023 年設立，培訓 ALD 設備工程師，預期到 2025 年底約 300 名工程師受訓 | 【廠】＋【媒】 | technews 2024/10/22；asm.com |
| 36 | 台灣沒有找到「在台設廠／擴建工廠」的報導，是辦公室、據點與培訓中心；ASM 自述製造集中在新加坡、另有韓國華城（Hwaseong）製造與創新中心（2025 年完成）。**片中不寫台灣設廠** | 【確】查不到設廠 | asm.com 歷史頁（新加坡）、Q4 2025 新聞稿（韓國） |
| 37 | 進入台灣年份：asm.com 稱「接近在台第 19 年」（2024 年底），指向約 2005–06；經濟日報摘要說 2007 年。有衝突 → 不寫年份 | 衝突，不寫 | asm.com 新聞；經濟日報（搜尋摘要） |
| 38 | 2024 年 12 月 ASM 獲台積電「卓越績效獎」（連續第 4 年）；僅表示關係，沒有營收占比 | 【廠】 | ASM 新聞稿 2024/12/9（GlobeNewswire，搜尋摘要）。TSMC 占 ASM 營收比重查不到 → 不寫 |

## 五、易混淆：ASM International ≠ ASMPT
| # | 內容 | 狀態 | 來源 |
|---|---|---|---|
| 39 | ASMPT（2022 年 8 月前叫 ASM Pacific Technology，香港上市）做封裝與 SMT 後段設備；ASM International 做前段晶圓製程（ALD、Epi 等）。兩間不同公司、不同股票 | 【確】 | asm.com 歷史頁；Wikipedia ASMPT（搜尋摘要，2022 改名為避免與 ASM International 混淆） |
| 40 | 歷史：ASMPT 1975 年起於香港，原是 ASM International 的亞洲據點，1989 年在香港上市；ASM International 2013/3/15 賣出控制權股份 | 【廠】2013／【媒】1975、1989 | 中期報告 Note（「On March 15, 2013 … divested a controlling stake」）；asm.com 歷史頁；Wikipedia（搜尋摘要） |
| 41 | 目前持股：ASM 持有 ASMPT 24.56%（2026/6/30，權益法）；2025 年 12 月稀釋到 24.65%。2025 上半年中期說明約 25%。2025 Q3 認列 1.81 億歐元的減損迴轉（非現金） | 【確】 | ASM 2026 上半年中期報告（asm.com PDF）；Q4 2025 新聞稿 |
| 42 | 另一個易混淆：ASML（荷蘭，曝光機）與 ASM 業界俗稱「ASM 三兄弟」（ASML、ASM International、ASMPT）；片中只提需要時一句帶過 | 【媒】 | 遠見／科技新報「ASML 三兄弟」報導（搜尋結果標題，內文未讀） |
| 43 | 還有「American Society for Metals」也叫 ASM International（材料學會）；Commons 該分類裡有它的標誌，選圖時要避開 | 【確】 | Commons「Category:ASM International logos」（搜尋結果） |

## 六、LOGO（#146 原檔）
| # | 內容 | 狀態 | 來源 |
|---|---|---|---|
| 44 | Wikimedia Commons：`File:ASM Logo.svg`，說明「Official ASM logo as of 2023」，上傳者／作者 ASM International N.V.，2023/4/6 上傳，授權「公共領域（簡單幾何或文字）」，頁面註明仍可能有商標限制 | 【確】 | https://commons.wikimedia.org/wiki/File:ASM_Logo.svg（2026/12/11 讀） |
| 45 | 直連原檔：https://upload.wikimedia.org/wikipedia/commons/2/23/ASM_Logo.svg ；Commons 標稱 512×159；檔內 viewBox 283.29×87.97；單色 #5f4664（紫），純文字商標 | 【確】 | 同上＋實下載檔 |
| 46 | 已下載：`/home/user/ai-mp4/out/tech-asm/assets-raw/asm.svg`（md5 8668fd3618177ada7551a0c7f05ad6dd）；另複製為 `/home/user/ai-mp4/public/logos/asm.svg`（與 asml.svg 同樣放 SVG）。**PNG 未產出**：本環境 ImageMagick 轉 SVG 失敗（缺暫存檔），需在 GitHub Actions 或有 rsvg／Chromium 處轉 `asm.png` | 【確】 | 本室實作 |
| 47 | 舊標誌（2023 前）：`File:ASM International logo.svg`；不用。確認不是 ASMPT 的標誌（作者欄為 ASM International N.V.、官網 asm.com） | 【確】 | Commons |

## 七、查不到／不採用
- 台灣單獨營收占比（公司只分美／歐／亞）。
- ASM 對台積電等單一客戶的營收占比。
- ALD 占 2025 年總營收或設備營收的精確百分比（只有 2024「一半以上」的摘要）。
- A400／A600 垂直爐管型號；XP8 以外 PEALD 平台的最新命名需以 asm.com 當日頁面為準。
- 台灣設廠／擴建工廠報導：沒有。
- 進入台灣年份（2005–06 vs 2007 衝突）。
- 年報 2025 本文：asm.com 有 PDF／ESEF 但本環境抓不到可讀文字。
- 市占「mid 50s」的說法只見於摘要；採公司簡報的「>55%」。
- 收購 Microchemistry 年份 1998 vs 1999（取 1999，公司說法）。

## 八、來源清單（正式名稱＋網址＋讀取日 2026/12/11）
1. ASM International，「History」，https://www.asm.com/about/history
2. ASM International，「About」，https://www.asm.com/about
3. ASM International，「Annual Report 2025」亮點頁，https://www.asm.com/investors/highlights-annual-report-2025（只有 +12%、連續 9 年雙位數成長）
4. ASM International，Press Release Q4 2025（2026/3/3），https://www.asm.com/media/yvxbavwe/20260303-asm-reports-q4-and-full-year-2025-results.pdf
5. ASM International，Q4 and FY 2025 results 投資人簡報（2026/3/3），https://www.asm.com/media/o0el4c3i/q425_investor_presentation.pdf
6. ASM International，Statutory Interim Report 2026（2026/7），https://www.asm.com/media/4s2bztwz/asm-statutory-interim-report-2026.pdf
7. ASM International，「ASM stays ahead of what's next with new hubs in Taiwan」，https://www.asm.com/news/asm-stays-ahead-of-what-s-next-with-new-hubs-in-taiwan
8. ASM International，「Beyond Moore's law: ALD powers vertical innovation」（無日期），https://www.asm.com/news/beyond-moore-s-law-ald-powers-vertical-innovation
9. ASM International，Investor technology seminar 簡報（2017/7/11），https://www.asm.com/media/3amchhmm/20170711-asmi-investor-technology-seminar-presentation-july-11-2017-revrel.pdf（搜尋摘要）
10. ASM International，「ASM completes acquisition of LPE」（2022/10/3），https://asm.com/press-releases/asm-completes-acquisition-of-lpe-2527162；eeNews Europe「ASMI buys Italian SiC equipment maker for €425m」，https://www.eenewseurope.com/en/asmi-buys-italian-sic-equipment-maker-for-e425m（搜尋摘要）
11. Wikimedia Commons，「File:ASM Logo.svg」，https://commons.wikimedia.org/wiki/File:ASM_Logo.svg
12. 科技新報（technews.tw），「ASM 與清大…科學列車」（2024/10/22），https://technews.tw/2024/10/22/asm-nthu-nstctrain/
13. 中央社，「ASM 新竹總部開幕擴大招募 員工人數估逐年增 2 位數」（2024/12/3），https://www.cna.com.tw/news/afe/202412030343.aspx（僅搜尋摘要）
14. 工商時報，https://www.ctee.com.tw/news/20241204700548-430503（僅搜尋摘要）
15. 104 人力銀行，「台灣先藝科技股份有限公司」，https://104.com.tw/company/cs9k128（搜尋摘要）
16. Puurunen, R. L.，Chemical Vapor Deposition 2014（ALD 歷史），https://zenodo.org/record/3228179/files/Puurunen-2014-Chemical_Vapor_Deposition.pdf（搜尋摘要）
17. Wikipedia，「Tuomo Suntola」、「ASMPT」（搜尋摘要，原文無法開，僅輔證）
18. EPFL CMI，「Atomic Layer Deposition for Semiconductors」，https://www.epfl.ch/research/facilities/cmi/wp-content/uploads/2020/07/Atomic-Layer-Deposition-for-Semiconductors.pdf（搜尋摘要）
19. Physics Today，「ASM International's innovative divisions」，https://physicstoday.aip.org/features/asm-internationals-innovative-divisions（搜尋摘要）
20. Euronext，「ASM announces fourth quarter 2024 results」（2025/2/25），https://live.euronext.com/en/products/equities/company-news/2025-02-25-asm-announces-fourth-quarter-2024-results（搜尋摘要）
21. Puurunen, R. L.，"Surface chemistry of atomic layer deposition: A case study for the trimethylaluminum/water process"，J. Appl. Phys. 97, 121301 (2005)（ALD 綜述），VTT 版 https://cris.vtt.fi/en/publications/surface-chemistry-of-atomic-layer-deposition-a-case-study-for-the/（搜尋摘要；支持第 32～34 項）
22. Jyväskylä 大學論文（PEALD 硬體：Beneq TFS-200＋Advanced Energy CESAR 133，13.56 MHz CCP），https://jyx.jyu.fi/bitstreams/a0ddd34d-cf0b-477f-a490-ebe9eacff0a8/download（搜尋摘要；支持第 35 項。論文題名未於 physics-spec 載明）
23. ASM International 美國專利 US11814715、US11342216 等（ALD 反應腔結構通例），https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11342216（【廠】專利；支持第 36 項）
