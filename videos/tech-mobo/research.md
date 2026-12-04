# tech-mobo 查證：AI 伺服器主機板（為什麼越疊越多層）
查證日期：2026/11/30（台北）。本片畫面不放查證日期框（lessons 101），日期只留在這裡與貼文出處。
限制：本次 WebFetch 被網路設定擋下，部分來源只讀到搜尋摘要（標「摘要」）。

## §1 構造與製程（已確定，教科書層級）
1. 多層板＝芯板（雙面覆銅的 core）＋膠片（prepreg，半固化樹脂＋玻纖布）交錯疊，最外層放銅箔；熱壓時膠片融化流進層間再永久固化。層數多為偶數。
   - Altium〈PCB Fabrication Process Part 2〉https://resources.altium.com/p/pcb-fabrication-process-what-every-design-engineer-needs-know-part-2 （未標日期）
   - JLCPCB〈High multilayer PCB manufacturing〉https://jlcpcb.com/blog/the-ultimate-guide-to-high-multilayer-pcb-manufacturing-for-engineers （未標日期）
2. 流程：內層曝光蝕刻 → 黑化／棕化 → 疊板 → 真空熱壓 → 鑽孔 → 孔壁鍍銅（通孔把各層接通）。來源同上＋USPTO US5785789。
3. 熱壓溫度約 180–200°C（專利範例，依樹脂而定）；旁白不念溫度。USPTO US11445619、US5268064。

## §2 層數為什麼變多
4. 每層高速訊號旁要有一整片不中斷的參考層（多半是接地層）：回流沿訊號下方走、阻抗可控、串音（互相干擾）小。（已確定）
   - iConnect007〈Beyond Design: Stackup Planning Part 3〉https://iconnect007.com/article/92474/beyond-design-stackup-planning-part-3/92477/design
   - Cadence〈Grounding and return paths〉https://resources.pcb.cadence.com/blog/grounding-and-return-paths-essential-for-high-speed-designs
5. 晶片接腳（BGA 錫球）多：外圈的接腳在表層就能拉線出去，內圈要經過孔換到更深的層（逃線 fan-out）；接腳越多越內圈，需要的訊號層越多。（已確定，同 §1 Altium／Cadence 疊構文章；畫面示意）
6. 數字（媒體報導／分析估算，非官方規格）：
   - 一般主機板「十幾層」：科技新報 2023/8（DGX A100 CPU 主板 12–14 層，LINE TODAY 轉載 https://today.line.me/tw/v3/article/PG20y7o ）。一般伺服器的確切層數各家說法不一（8–16 都有），旁白只說「約十幾層」，畫面標「估算」。
   - 各來源原文說法（新② 11/30 要求逐一寫明）：
     - TrendForce 2023/7/31（英文）：GPU 板組（GPU board）層數可能到 20 層以上，層數越多良率越低。
     - 科技新報 2023/8（LINE TODAY 轉載）：以 DGX A100 為例，CPU 主板 12–14 層；SXM 版 OAM 約 20 層（四階 HDI）；UBB 26 層通孔板。
     - 工商時報 2025/11/21（摘要）：AWS Trainium 平台的 UBB 為 26 層設計。
     → 「十幾層」只有科技新報一個具體數字（CPU 主板 12–14），找不到第二個獨立來源（11/30 再查：Whitley 平台 12–14 層的說法查不到可引用原文）→ 旁白不念一般主機板層數，改「比一般主機板多出一截」；「二十多層」TrendForce＋科技新報＋工商時報三源一致。
   - AI 加速器底板「二十多層」：TrendForce 2023/7/31（GPU 板組可到 20 層以上）https://www.trendforce.com/news/2023/07/31/high-tech-pcb-manufacturers-poised-to-gain-from-remarkable-increase-in-ai-server-pcb-revenue/ ；科技新報 2023/8（OAM 約 20 層、UBB 26 層）；工商時報 2025/11/21（Trainium 平台 UBB 26 層）https://www.ctee.com.tw/news/20251121700064-439901 （摘要）。兩源以上一致 → 旁白「常見二十多層」。

## §3 層數多的難題
7. 背鑽：通孔穿過最後一層有接線的層之後，多出來的銅管叫殘段（stub），會反射訊號；從板背面用稍大的鑽頭鑽到指定深度挖掉（仍留一小段）。（已確定）
   - Altium 文件〈Controlled depth drilling / back drilling〉https://www.altium.com/documentation/altium-designer/pcb/high-speed-design/configuring-stackup-controlled-depth-drilling-back-drilling
   - JLCPCB〈Via stubs in high-speed PCB〉https://jlcpcb.com/blog/via-stubs-high-speed-pcb ；USPTO US7448880
8. 層間對位、縱橫比（板厚÷孔徑）變高、多次壓合（Altium〈Registration Challenges in UHDI〉、〈Aspect ratios〉）——本片不展開。

## §4 台灣公司（只講角色；不寫市占、排名、股票代號；查無「龍頭／最大」原文）
9. 金像電：伺服器與網通（交換器）用多層板為主（媒體報導：優分析 https://uanalyze.com.tw/articles/3656959361 ；經濟日報 https://money.udn.com/money/story/5607/9236922 ；工商時報 2025/11/21 列為 UBB 供應商之一）。旁白：「做伺服器與交換器的高層數板」。
10. 臻鼎：在泰國與淮安擴充高層數板（HLC）與 HDI 產能，泰國二廠預定 2027 年量產（公司說法，經媒體報導：iConnect007 2026 股東會報導 https://iconnect007.com/article/150204/zhen-ding-2026-agm-ai-demand-drives-pcb-growth-and-fiveyear-expansion-plan/150201/pcb ；科技新報 2025/11/12 https://technews.tw/2025/11/12/large-amount/ ）。旁白：「在泰國蓋廠擴產」。兩源原文：iConnect007（股東會報導）＝泰國一廠爬坡、二廠預定 2027 年量產，擴充 HLC 與 iHDI；科技新報 2025/11/12＝臻鼎加大泰國與淮安高階 AI 伺服器板投資（摘要）。
11. 另有定穎、健鼎、博智被報導做 AI／ASIC 伺服器或網通板（多為投顧觀點、摘要），本片不念。

## §5 比喻（三段：比喻物→特性→回到本體，lessons 97）
- 蓋大樓（s2）：每層樓各有走道、樓板把樓層隔開 → 芯板各有走線、膠片隔開又黏牢。
- 電梯井（s3）：電梯井貫穿各樓、搭電梯換樓層 → 鍍銅孔貫穿各層，訊號沿孔壁換層。
- 隔音樓板（s5）：擋住隔壁樓層的聲音 → 整片接地銅擋住相鄰訊號的雜訊（串音）。
- 死巷（s7）：跑進死巷會撞回頭 → 殘段讓訊號反射回來 → 從背面鑽掉。

## §6 查不到／不一致
- 一般伺服器板確切層數無兩源一致（只說十幾層）。AI 板「30 層以上」、Rubin 78 層背板只有單一來源 → 不用。金像電 56 層能力單一來源 → 不用。
- 公司 LOGO：gce.com.tw 在本環境連不上、Commons 無原檔 → 白底文字名牌＋國旗（assets.md）。
