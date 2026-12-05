# tech-ic-arch 素材來源
| 素材 | 檔案 | 來源 | 處理 |
|---|---|---|---|
| 晶心科 LOGO | public/logos/andes.png | https://commons.wikimedia.org/wiki/File:Andes-logo.png（Actions 上 fetch-logos.py 抓 Commons 官方 960px PNG；來源寫入 Brand.tsx） | 未重畫、未改色、未變形 |
| 力旺 LOGO | （未取得） | Commons 搜尋、Wikidata P154、中英文維基百科頁面找檔名、力旺官網（含瀏覽器 UA）都沒有可用原檔；Actions log 在 ci/frames/icarch-* 的 logos.json | 公司卡該格只寫公司中文名「力旺」（不重畫、不用非原檔）；待官網或 Commons 有原檔再補 |
3D 全部程式建模（gen-model.mjs），無外部圖片、無品牌字、無人物；積木只用通用無字樣式（法遵必改 2）；畫面不放外商名稱與 LOGO，USB 只用文字。
示意程式碼（ia-code、cL 行）由本片自己撰寫，非抄自任何外部範例，且標「示意」。

力旺 LOGO 試過的路（v2 確認維持文字卡）：Commons 搜尋（eMemory、EMemory Technology、ememory logo）、Wikidata 搜尋 eMemory／力旺電子的 P154 logo 屬性、zh／en 維基百科頁面圖片清單找 logo 檔名、力旺官網 ememory.com 與 ememory.com.tw（一般 UA 與瀏覽器 UA，回 404／522）、Commons 限流 429 已加退避重試；皆無可用原檔，不重畫。
