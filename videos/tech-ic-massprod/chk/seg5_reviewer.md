# IC-9 段落 5（s5–s7 統包）reviewer 品管

- 審核人：reviewer（獨立品管）｜日期：2026-12-11｜版本 `f6f6c6c`（抽幀 commit `f9bf668`，Actions run 48716767328）｜抽幀 `chk/frames-seg5/`（無聲估算時間軸）
- 只讀未改程式、未 commit。

| 檢查項 | 結果 | 證據 | 必改 |
|---|---|---|---|
| 念稿＝字幕 | ✅ | s5、s6、s7 念稿都在 script.md 內，字幕去標點後＝念稿 | — |
| 英文備註 | ✅ | s5「But not every company… the spec and the blueprint」、s6「the later layout and sign-off… like hiring a general contractor for a house」、s7「In Taiwan, GUC and Alchip… all the way to mass production」都對得上 | — |
| 九關名稱對 IC-2～IC-9 題名 | ✅ | HudIcMp.tsx `STG`／`STG_EP`：規格 IC-2、藍圖 IC-3、驗證 IC-4、排電路 IC-5（實體設計）、驗收 IC-6、投片 IC-7、點亮除錯 IC-8、量產 IC-9、出貨 IC-9；對照 tw-rotation `topic_list_ic_upstream_system_20261204.md` 第 47–54 行和各集 script.md 標題（IC-3 畫藍圖、IC-6 交件前驗收、IC-7 投片、IC-8 除錯與改版）一致；IC-1 是總覽不佔關，合理 | — |
| LOGO 念到才亮（#146） | ✅ | f1125 念到「創意電子」GUC 出現、世芯框還是空的；f1148 念到「世芯」alchip 才出現；兩個 LOGO 都留到 s8，各遠超過 1.2 秒 | — |
| LOGO 100% 不透明、不改色 | ✅ | `box()` 用 `lit` 0／1 切換（不漸淡）、`LogoSvg` 預設 opacity 1、沒有濾鏡；檔案是官網原檔（guc.png 570×143、alchip.svg 原色 #005B90 等）；f1148 放大看 GUC 綠、alchip 藍點原色 | 建議：alchip LOGO 在框裡只有約 GUC 的 1/3 寬、偏淡，h 64→約 90，讓兩家看起來一樣大 |
| **公司名後半句說明** | ❌ | 卡片寫「創意電子｜台灣 ASIC 設計服務」「世芯｜高效能 ASIC 設計服務」。①research.md 沒有任何一列寫到「ASIC」「高效能」（只有創意「ONE-STOP SOC DEVELOPMENT」、世芯「silicon design and production services」），兩句都沒出處；②只有創意寫「台灣」，世芯沒寫，可是念稿是「台灣的創意電子、世芯」（世芯總部在台北、台股掛牌），會讓人以為世芯不是台灣公司 | 兩句改成有官網出處的同格式說法（例：創意官網自稱 Advanced ASIC Leader→「先進 ASIC 設計服務」；世芯官網 High-Performance ASIC Leader→「高效能 ASIC 設計服務」，不用 Leader 的最高級字眼），兩家都拿掉或都加「台灣」；出處補進 research.md |
| 不念台積電、不點名客戶、不寫奈米 | ✅ | s5–s7 念稿、字幕、卡片文字都沒有；HudIcMp.tsx 全檔沒有台積／奈米／客戶名；genscript BAN 斷言有擋 | — |
| 標籤一次一張 | ✅ | s5–s7 沒有 3D 標籤（labels 都是空的），只有 2D 卡 | — |
| 字疊字 | ✅ | 32 張抽幀逐張看，f0888、f1078、f1125、f1148 卡片放大，沒有文字壓文字 | 建議：九關「排電路」三個字已經頂到框的左右邊，字級小一點或框寬一點 |
| 分鏡 s5、s6 畫面要點 | ✅ | s5 九關長條、規格／藍圖亮藍、後段灰（f0870–f0910）；s6 後段關卡亮橘→紙箱罩下→蓋統包章→滑進設計服務公司（f0935–f1015），房子統包小卡（f1060–f1098） | — |
| **s7 3D 主畫面** | ❌ | f1098–f1248（約 36.6–41.6 秒，整幕約 5 秒）鏡頭推近，主畫面幾乎只有一個空白灰色方塊（設計服務公司大樓），上方一條模糊的黃色色塊（招牌糊成一片、看不出字），窗戶和招牌都看不出來；只有右下一串綠點在長。觀眾認不出這是什麼，也違反 video_rules 第 20 條「零件要有看得到的細節，不能是積木」 | 鏡頭拉遠到看得出是一棟公司（招牌字清楚、窗戶亮、門口產線送出晶片），或在大樓表面補細節；招牌模糊要修掉 |
| ⑤ 不靜止 | ✅ | `motion-check --scenes s1,…,s7`：0 error（機台靜止 0 段、標籤壓零件 0 組） | — |
| validate | ✅ | 0 error、1006 warning（s5–s7 沒有時間以外的警告） | 配音後重跑 |
| hook-gate | ✅ | 通過 ✓ | — |
| layout-check | ✅ | 0 error、13 warning（HUD 讀數蓋主素材邊緣第 732–1268 幀，未蓋中央） | — |
| vis-check | ✅ | 0 項不合格（s5–s7 還沒有可見度規格） | — |

## 必改清單
1. 公司說明：兩句都要有官網出處並補進 research.md；「台灣」不能只標創意（兩家都標或都不標）。
2. s7 3D 主畫面只剩空白灰方塊＋模糊黃色招牌（約 5 秒）：拉遠或補細節，讓觀眾認得出是設計服務公司，招牌要清楚。

結論：不過
