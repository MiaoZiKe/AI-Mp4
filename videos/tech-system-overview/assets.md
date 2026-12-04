# tech-system-overview 素材來源（S-01 系統廠總覽）

## 公司 LOGO（lessons #116：官方原檔、不改色不變形、不暗示合作）
| 公司 | 檔案 | 來源（原檔頁） | 授權 | 取得方式與日期 |
|---|---|---|---|---|
| 廣達 | public/logos/quanta.png（960×272） | https://commons.wikimedia.org/wiki/File:Quanta_Computer.svg | Commons 標示公有領域（Public domain） | 2026/12/04 由 commons.wikimedia.org/w/thumb.php 取 Wikimedia 自己轉出的 960px PNG（upload.wikimedia.org 原檔被限流回 429）；未重畫、未改色、只等比縮放 |
| 仁寶 | public/logos/compal.png（960×191） | https://commons.wikimedia.org/wiki/File:Compal_Electronics_logo.svg | Commons 標示公有領域（Public domain） | 同上，2026/12/04 |
| 鴻海 | public/logos/foxconn.png（960×113） | https://commons.wikimedia.org/wiki/File:Foxconn_Logo.svg | Commons 標示公有領域（Public domain） | 同上，2026/12/04；鴻海對外品牌為 Foxconn |

- 核對：三張圖逐一目視確認「公司名＝LOGO」（廣達電腦 Quanta Computer 字標＋Q 形標、COMPAL 字標、FOXCONN 字標）。
- 使用處：2D 公司卡（HudSystem.tsx sys-co，白底名牌框）與 3D 立牌（make-brand-tex.mjs 產 sign-quanta／sign-compal／sign-foxconn，白底＋原檔置中）。
- LOGO 旁不加「合作」「夥伴」字樣；畫面不放無合作關係聲明（Andy 12-04）。

## 其他
- 3D 模型全部程式建模（gen-model.mjs），示意、非特定廠牌或機型；手機不畫蘋果外觀（無瀏海、無咬痕、鏡頭為直排三鏡頭膠囊島，不是方形島三角排列）。
- 招牌「系統廠｜把零件組成一台機器」為 make-brand-tex.mjs 的文字名牌（白底深藍字）。
- 不用任何照片、不放比比、不放股票代號。
