# T-1「手機晶片」物理表（幕次待分鏡確認：下表「幕」欄以暫定幕名標示，分鏡定稿後請對照調整）

查證日期：2026/12/11。信心度：高＝教科書／官方明文；中＝多來源一致；低＝通用常識。
暫定幕名：爆炸＝整機爆炸幕；電源＝供電幕；資料＝記憶體／運算幕；熱＝發熱散熱幕；無線＝通訊幕；螢幕＝顯示幕。

| # | 現象 | 幕 | 正確表現 | 禁止 | 出處 | 信心 |
|---|------|----|----------|------|------|------|
| 1 | 電：電池到各區塊的閉合迴路 | 電源 | 電池→PMIC→多路電源軌（不同電壓）→各區塊→接地回電池負極，**畫成閉合迴路**；電流方向用慣例（正極出發，經負載回負極）；只有「工作中」的區塊有電流粒子與亮起，閒置區塊暗、無粒子；電流大小用粒子密度／速度表現，不改變方向 | 單向、不回流、迴路斷開卻有流動；全部區塊永遠同時亮；電流忽左忽右 | 工程通識；buck 轉換器架構：<https://en.wikipedia.org/wiki/Buck_converter>、<https://www.analog.com/en/technical-articles/dc-to-dc-buck-converter-tutorial.html> | 高 |
| 2 | 電路圖符號（簡圖） | 電源 | 電池：長短平行線（長線＝正極）；Buck 降壓：開關（上管）＋第二開關或二極體（續流）＋電感（線圈符號）＋輸出電容＋負載（電阻或方塊）＋接地符號（三道橫線倒三角）；開關開關交替，電感電流起伏但不斷；輸出電壓由導通時間比例（工作週期）決定，輸入端與輸出端要標高低壓（例如較高→較低，**不寫具體數字或標「示意」**）；PMIC 內部同時有多組 buck，各出一路電源軌 | 把降壓畫成電阻分壓；電感與電容符號畫反；缺接地；開關兩管同時導通（短路）；輸出電壓比輸入高（那是升壓） | Buck 拓樸、交替導通、電感電容低通濾波、工作週期設輸出：<https://en.wikipedia.org/wiki/Buck_converter>、<https://developerhelp.microchip.com/xwiki/bin/view/applications/power/mastering-buck-converters/topology/intro/> | 高 |
| 3 | 資料流：記憶體↔控制器↔核心 | 資料 | 雙向匯流排：讀取時資料由記憶體流向核心、寫入時反向，用兩色或雙向箭頭並分時出現；一組並行線（多條線同時帶多位元）；時脈脈衝為規則方波，由時脈源同步送到各區塊，資料在時脈邊緣跟著走；資料路徑層級：核心→快取→記憶體控制器→LPDDR（越近越快、越大越慢，示意）；資料以小方塊／光點成群沿走線流動 | 資料只往一個方向（無讀寫）；資料光點穿過封裝材料不沿走線；時脈忽快忽慢；光點瞬間移動 | 記憶體階層／SLC 位於 CPU／GPU／NPU 與主記憶體之間：<https://www.notebookcheck.net/Leaked-Exynos-2700-die-shot-reveals-what-Samsung-has-improved-over-the-Exynos-2600-for-the-upcoming-Galaxy-S27-series.1386348.0.html>；時脈與匯流排概念為電子學通識（中低，無單一頁面） | 中 |
| 4 | 熱：熱點與傳導方向 | 熱 | 熱點出現在「工作中」的大核與 GPU（動態）；熱由高溫往低溫傳導（SoC→TIM→屏蔽罩→均溫板→中框→背蓋）；溫度色階單向漸變：冷＝藍／青、暖＝黃、熱＝橙紅，距熱源越遠越冷、越淡；熱量沿層擴散，不會自己往熱源集中 | 熱由低溫往高溫；冷色區反而是熱源；顏色隨機閃；先熱後才有工作（因果倒置）；熱穿過真空 | 熱傳導／熱流方向由高溫到低溫（熱力學第二定律，教科書通識）；散熱路徑：<https://patents.google.com/patent/US10509447B2/en> | 高 |
| 5 | 熱：均溫板內工質循環 | 熱 | 密封薄腔：熱源處的液態工質受熱蒸發（吸熱）→蒸氣往較冷區域擴散→在冷區冷凝成液體（放熱）→毛細結構把液體吸回熱源處→循環；面內熱量被攤平，使整片均溫；示意為剖面，液體在毛細層（多孔），蒸氣在中間空腔 | 液體在重力下流回（毛細力才是主因，手機任何姿勢皆可）；蒸氣由冷往熱；毛細層畫成空管；整片 VC 熱源處最冷 | 專利明文：蒸發、蒸氣擴散、冷凝、毛細回流：<https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11864350>；Computerworld（去離子水、密封腔）：<https://www.computerworld.com/article/4062437/heres-what-we-know-about-the-iphones-vapor-chamber-cooling-system.html>；IEEE Spectrum：<https://spectrum.ieee.org/iphone-17-pro-vapor-chamber> | 高 |
| 6 | 熱：溫度與降速的因果 | 熱 | 因果順序：負載高→核心耗電增加→產生熱→溫度上升→達到保護門檻→系統降頻（時脈變慢、畫面幀率下降）→熱產生減少→溫度回降；用時間軸或儀表表示「先熱後降」，降速是**結果**；降頻後時脈脈衝間隔變寬 | 降速在先、溫度上升在後；降頻後仍繼續升溫；把降頻畫成當機；溫度數字寫具體值（無出處，標示意） | 熱降頻通識（手機因散熱限制性能，見 IEEE Spectrum：<https://spectrum.ieee.org/iphone-17-pro-vapor-chamber>；Digital Trends：<https://www.digitaltrends.com/mobile/mobile-features/what-is-vapor-chamber-cooling-smartphones-tested-explained/>）；精確門檻與機制各家不同，標示意 | 中 |
| 7 | 熱：石墨片擴散方向 | 熱 | 石墨片使熱沿「面內」快速攤平、穿過厚度方向慢：畫成熱量沿平面橫向擴散、縱向（厚度）較慢 | 石墨片垂直方向快速導熱；畫成各向同性 | 面內 150–1500 vs 厚度方向 5–20 W/mK：<https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9247034> | 高（專利數字，畫面勿寫） |
| 8 | 熱：機殼對空氣散熱（對流＋輻射） | 熱 | 機殼表面把熱傳給鄰近空氣，受熱的空氣變輕、**向上**浮升（自然對流），冷空氣由下方補入；同時有熱輻射（紅外，微弱，畫淡色向外）；手機無風扇，空氣流動緩慢、不是強風 | 機殼外有風扇般的強勁橫向吹風；熱空氣往下沉；對流線條急速亂竄 | 熱傳三式（傳導、對流、輻射）教科書通識；手機無風扇，被動散熱：<https://www.digitaltrends.com/mobile/mobile-features/what-is-vapor-chamber-cooling-smartphones-tested-explained/> | 高（原理）／中（出處為間接） |
| 9 | 電磁波：天線輻射 | 無線 | 天線向外輻射無線電波，以光速（約每秒 30 萬公里）向外擴散，畫成**同心波前向外擴張**（從天線點向外的圓／球殼，離越遠振幅越淡）；強度隨距離平方衰減（倍距約弱 6 dB 量級，畫面不寫數字，只畫變淡）；速度恆定、與頻率無關，不受重力 | 波前變成會轉彎的箭頭、飄移、拋物線；波比光慢到肉眼看見緩慢爬行（可加速示意，標「示意：實際為光速」）；越遠反而越亮 | 自由空間路徑損耗（球面擴散、平方反比）：<https://en.wikipedia.org/wiki/Free-space_path_loss>、<https://platform.commit.tu-berlin.de/en/book/telecom/chapter/ch05/section/s01>；Nokia Bell Labs 傳播基礎：<https://www.nokia.com/bell-labs/publications-and-media/publications/radio-propagation-fundamentals/> | 高 |
| 10 | 電磁波：遮擋與反射 | 無線 | 直線傳播；遇到建築物／牆壁被遮擋，穿過後變弱（吸收、反射），陰影區訊號弱；部分可繞射或反射到另一路徑，畫成「新的直線段」而不是圓弧轉彎箭頭（反射處入射角＝反射角）；訊號強度圖示用格數條或波前淡度，被遮擋後變淡 | 單一箭頭彎曲繞過牆；穿過厚牆毫無衰減；反射角隨意 | 傳播、反射、繞射、吸收分開建模：<https://en.wikipedia.org/wiki/Free-space_path_loss>、<https://platform.commit.tu-berlin.de/en/book/telecom/chapter/ch05/section/s01> | 高 |
| 11 | 基地台—手機鏈路 | 無線 | 手機天線發射→空中電波→基地台天線接收→塔頂 RRH→光纖→BBU；方向要雙向（手機上傳、基地台下載），上下行用不同顏色或分時；三扇區天線各自朝外，電波只朝該扇區方向擴散（不是全部亂射） | 光纖畫成電波；上行下行都同一箭頭；三面天線向同一個方向 | 扇區、RRH 在塔頂、BBU 以光纖連接：<https://wikipedia.com/wiki/BTS_tower>、<https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9871593> | 中高 |
| 12 | 射頻前端訊號路徑 | 無線 | 發射：收發器→功率放大器 PA→濾波器／雙工器→天線開關→天線；接收：天線→開關→濾波→低雜訊放大器 LNA→收發器；兩方向箭頭分開、不得同線互相穿過；濾波器只通過特定頻段 | 接收與發射同一路徑單向；PA 在天線之外；LNA 放在 PA 前導致箭頭倒流 | 專利：PA→濾波→天線、雙工器、LNA：<https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12597904>、<https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12308341> | 中高 |
| 13 | 螢幕光：像素發光 | 螢幕 | 每個像素（紅綠藍三個子像素）自己發光（OLED），光由像素**直線**向前（朝觀看者）射出，向外錐形發散、越遠越淡；子像素亮度決定顏色，三色混合成白；關閉的子像素黑（OLED 黑色不發光） | 光線彎曲、環繞；光往螢幕裡面射；黑色像素仍發光；光線像手電筒般等寬光柱不衰減 | 光直線傳播為幾何光學基礎；OLED 自發光（教科書通識，未取單一網址，信心中；建模者可補查顯示器官方說明） | 中 |
| 14 | 光子能量與顏色 | 螢幕、無線 | 無線電波與可見光同屬電磁波，只是頻率不同：可見光頻率高、無線電波頻率低；光子畫成小亮點沿直線射出；無線電波可畫成波前（不要畫成可見光粒子）；兩者同速（光速） | 把無線電波畫成可見的彩色光束；紅光與藍光速度不同；光子被反彈成隨機彎曲路徑 | 電磁波譜通識（物理教科書）；Nokia Bell Labs：<https://www.nokia.com/bell-labs/publications-and-media/publications/radio-propagation-fundamentals/> | 高 |
| 15 | 電：開關／電容／電感動作 | 電源 | Buck 的 ON 階段：電流經上開關→電感（儲能，電流上升）→負載與電容；OFF 階段：上開關斷開，電感電流**續流**經下開關／二極體持續流向負載，電容放電補電，電流方向不反轉；輸出紋波極小用平滑直線表現 | OFF 階段電流消失或反向；電感電流瞬間跳零；電容畫成短路 | 同第 2 條 buck 出處（Wikipedia、Microchip） | 高 |

## 最容易出錯的五個陷阱（給動畫師）

1. **電波畫成會轉彎的箭頭，或把可見光畫成電波**：電波直線傳播、擴散成波前，越遠越淡；遇遮擋靠反射／繞射形成新的直線段。
2. **熱流方向或因果倒置**：熱永遠從高溫往低溫；一定是「負載高→發熱→升溫→降頻」，降頻是結果不是原因。均溫板內工質：熱端蒸發、冷端冷凝、毛細力回流。
3. **電路迴路沒閉合、單向不回流**：電池→PMIC→區塊→接地回電池負極，所有電流粒子都在閉合路徑上；Buck 兩個開關不得同時導通，OFF 階段電感電流續流不得歸零。
4. **內部層序錯誤**：電池與主機板在中框內是「並排同層」，不是疊在一起；PoP 是 DRAM 在上、SoC 在下，兩層用邊緣一圈錫球連接；散熱層序 SoC→TIM→屏蔽罩→VC／石墨→中框→機殼；fan-out（InFO）沒有有機基板與 C4 凸塊。
5. **示意被當成事實**：SoC 平面分區位置與比例、數據機是否整合、天線饋點、各機型內部佈局都沒有官方通用答案；畫面一律標「示意圖，非實物比例」，且不得套真實品牌 die shot、機型外觀與 logo。
