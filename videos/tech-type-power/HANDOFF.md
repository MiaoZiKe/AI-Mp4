# tech-type-power（T-3 電源管理晶片）交接

## E＋F 段（s6–s10＋片尾卡）
- 分支 `claude/tech-type-power-ef`（從 claude/tech-type-power 83dadc1 開，已合併配音分支 claude/tech-type-power-voice e172b5f）；檔案只動 `seg/ef.mjs`、`seg/ef.py`、`src/components/three/power/EF.tsx`＋重產產出檔。
- 時間軸：配音版 65.50 秒（s6 884–1104、s7 1089–1341、s8 1326–1456、s9 1441–1658、s10 1643–1866、片尾卡 1851–1965）；動畫、標籤、卡片拍點全綁 cue。重跑用 `bash videos/tech-type-power/run-v8.sh gen`（不要跑 silent，會蓋掉配音時間軸）。
- 念稿 s6／s7 已是定稿字；s6 關鍵詞改「斷電」；出處：s6「Analog Devices 產品文件」、s7「科技新報」、s8「立錡官網」。
- 各幕：
  - s6 站 g（x 1000）：主機板左側電源管理晶片送一條電源軌（金）、處理器→電源管理晶片青色指示點（cpu 起）；晶粒 5 區（大核心藍、繪圖紫／小核心青、相機影像橘、數據機綠），每區一個「晶片內電源開關」（刀閘）。busy 起大核心、繪圖急閃；unused 起相機影像、數據機描邊；off 起這兩區刀片掀開 65° 轉紅、電流點同一拍停（ramp 3）、區塊蓋暗。依研究檔：斷電畫成晶片內開關，不畫成電源管理晶片直接切。2D 卡 tpw-ef-gate：5 區狀態（供電中→忙／休息→斷電）＋開關符號。
  - s7 站 h：電源管理晶片掀蓋（功率開關陣列＋控制區），後上方示波器底板上一條平滑行進曲線（cont−6 到 exp−20）；exp−38 起設計稿 4 層（綠、紅、藍、金線條的半透明板）從右側滑進、懸疊在晶粒上方（4 根細支撐）。2D 卡 tpw-ef-ana：左 0／1 方波、右連續曲線；node 起「多用最先進製程／不一定要」，exp 起「更看設計經驗」。無製程節點數字。
  - s8 站 i：手機主機板，電源管理晶片（pm 起琥珀描邊）分三路電流點到處理器、記憶體、相機排線座（板上金走線）。2D 卡 tpw-ef-co：立錡官方 LOGO `public/logos/richtek.png`（暫用 128×47，換 312×115 同路徑同比例不用改程式），rt−2 從右滑進 6 幀、琥珀框、亮 1352–1442（3.0 秒）；全幕一鏡。不放股票代號。
  - s9 站 j（YAWST −35°）：洗衣機剖面（正面、右側、頂板半透明）；split 起電源線電流點只流到控制板、電源燈亮綠；spin−28 起進水閥描邊、spin 起馬達描邊；滾筒、馬達全程不轉（沒有指令就不動）。2D 卡 tpw-ef-who：電源已到 ✓／進水閥待命／馬達、滾筒待命，who 起大問號彈出（到換幕約 1.9 秒）。
  - s10 站 k：控制板，電源晶片電流點到微控制器與繼電器（繼電器不動）；next 起微控制器描邊＋青光閃＝下一集。2D 卡 tpw-ef-chat（照 T-2 ta-chat）。片尾卡沿用骨架參數（comment 電源晶片、kicker 下一集 ▸ 微控制器、bubbleAt 52／typeStep 3＝回覆後停 0.67 秒、noMark、replyCenter、headLogoFade）。
- 標籤（琥珀、一次一張、≤8 字、≥60 幀）：忙：大核心、繪圖 919–1007｜晶片內電源開關 1009–1089｜連續變化＝類比 1119–1265｜設計經驗層層疊 1267–1327｜電源管理晶片 1330–1441｜電已送到 1443–1522｜進水閥、馬達待命 1524–1643｜電源晶片：分好電 1645–1764｜下一集：微控制器 1766–1851（幀號依配音時間軸，實際綁 cue）。
- 鏡位：每幕一鏡（cut_drift 慢推），參數可用環境變數試（GX0／GY0／GD0／GE0、HY0／HD0／HE0、IY0／ID0／IE0、JY0／JD0／JE0、KY0／KD0／KE0），預設即定案；s9 洗衣機下緣離 2D 卡只剩 8px，改鏡位要重跑 label-object-check。
- 關卡（配音時間軸）：hook-gate 過、validate 0 error、layout-check 0 error、card-overlap 0／0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過。
- 抽幀：Actions run 48743178068（sha 97a35bd）→ out-preview/tech-type-power/ef/r1；r1 修正後 run 48743644791（sha 4f428cf）→ out-preview/tech-type-power/ef/r2（884–1964 每 30 幀）。
- 待審疑點：s6 晶粒刀閘在縮圖上偏小（2D 卡有放大版開關符號補）；s7 設計稿疊層是示意（懸在晶粒上方，不是實體）；s9 洗衣機約佔畫面寬 62%。
- 12-11 雙審 r1 未過（chk/EF-mech.md、chk/EF-art.md）→ 一次修完：
  - s9：皮帶重畫（大輪外緣上半圈弧＋兩條直邊收到馬達小輪＋小輪下半圈，亮橘 efBelt）；spin−32 起 20 幀前板＋門（jFrontL，3.4）與滾筒（jDrum，2.6）沿滾筒軸往前滑出＝爆炸，皮帶輪（jPul）、皮帶、馬達留在原位露出；
    市電改兩條線（火線紅、中性線藍，半徑 0.15）從地上插頭沿右側板外（皮帶右側、不重疊）往上再接控制板，交流不標方向、用閃爍（jWire pulse）；進水閥改放左後上方；標籤合成一張「進水閥皮帶馬達」（xy 345,330，引線指皮帶右側直邊）；問號提早 12 幀（who−12）。
  - s6：刀閘刀片 1.5 倍（寬 0.72）、斷開改板面內繞 y 軸側擺 60°、軌道側接點改空心環；大核心、繪圖加灰色回流（RET：區塊後緣→載板邊→主機板→電源管理晶片）。出處改「來源：…」。
  - s7：示波器曲線與底板同拍進（start−2）。出處改「來源：…」。
  - s8：處理器／記憶體／相機座晶片面印 CPU／RAM／CAM（直線筆畫，材質 silk，不佔標籤）；往處理器那路先經第 4 顆電感；加灰色回流；本幕不放 3D 標籤（LOGO 卡亮時不和標籤並存）；LOGO 放大到 436px（卡寬 46%）、拿掉「立錡」黑體字與晶片列。
  - s10：微控制器封裝不發光（保持黑色），只有一號腳標記點閃＋光暈，加琥珀描邊；繼電器那路改由微控制器送出（next 起才有點）；加灰色回流。
  - 片尾卡：bubbleAt 10／typeStep 3＝第 52 幀回覆完整，停到片尾 2.07 秒。
  - 新增 assets.md（立錡 LOGO 出處）。電源管理晶片材質與 C／D 段相同（soc 黑＋glowAC 黃光）。
  - 這輪沒有同項連退兩輪，未新增自動檢查。
  - 關卡（配音時間軸，313ce35）：hook-gate 過、validate 0 error、layout-check 0 error、card-overlap 0／0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過。
  - 抽幀：r2 修正中間版 out-preview/tech-type-power/ef/r3–r7；定版 Actions run 48748481107（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48748481107，sha 313ce35 相符，884–1964 每 30 幀）→ out-preview/tech-type-power/ef/r8。
  - 待審疑點：立錡 LOGO 仍是 128×47 暫用檔，放大到 436px 會糊（原檔到了同路徑換）；s9 爆炸時前板與滾筒往左前方滑，門圈離左緣約 70px。
- 12-11 r3（視覺複審出處列不過＋結構複審過後主控追加）：
  - 出處改「機構《標題》」、拿掉「示意動畫」（卡片已有示意章）：s6「Analog Devices《MAX8588 PMIC》」、s7「科技新報《數位類比一家親》」、s8「立錡科技《Company Profile》」（照 research.md 引用的那篇；出處列只能一行，全標題放不下所以縮寫）。
  - s9 組回：wash+8 起 18 幀拆開 → 標「進水閥皮帶馬達」→ spin−3 起 18 幀組回 → 組好停約 0.5 秒 → who−12 問號，畫面是組好的洗衣機待命＋問號，問號彈完到換幕約 2.3 秒。
  - s6 加處理器→相機影像、數據機晶片內開關的細青指令線（unused 到 off＋2 有青點＝誰下令斷電）。
  - s10 留言卡左上加圖例「青點＝指令、黃點＝電」。
  - 電源管理晶片（s6、s8、s10）整顆不再發光（實測低強度也會整片染黃），保持黑色封裝（與 C／D 段 s4 同為 soc 黑色材質），只閃一號腳標記點＋光暈。
  - assets.md 補 Commons 檔頁網址、公有領域文字標誌與商標屬立錡說明。
  - 立錡 LOGO 改用官網向量原檔 `public/logos/richtek.svg`（158×19，合併 claude/tech-type-power 93777c9），依新比例排版：LOGO 寬 449px（卡寬 47%）、白底琥珀框置中；png 不再引用；assets.md 出處改立錡官網。
  - r3 關卡（09556a7，配音時間軸）：hook-gate 過、validate 0 error、layout-check 0 error、card-overlap 0／0、label-object-check 全片 0／0／0、--gap 0 段、--pipes 0 條不過。
  - r3 抽幀：Actions run 48750534598（https://github.com/MiaoZiKe/AI-Mp4/actions/runs/48750534598，sha 09556a7 相符）→ out-preview/tech-type-power/ef/r11（含審查指定 f914、1064、1094、1124、1304、1334、1394、1454、1544、1574、1784、1814）。
