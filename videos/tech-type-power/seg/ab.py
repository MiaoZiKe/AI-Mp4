"""段 A＋B（s1–s3）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
ROWS：念稿列（念稿一字不改照 script.md；字幕短語、英文、cue、關鍵詞、出處、headSec、左上小標）。
STA：本段站別的時間窗（前綴→[(出現, 消失)…]），主檔依此自動顯隱該前綴所有層。
P：每幕 props（zoom／shot／run／labels／overlay，外加 s1 的 hook）。
本段前綴：a（s1）、b（s2）、c（s3）；備用 n、o。2D 卡 kind 一律 tpw-ab-*（src/components/three/power/AB.tsx）。
步調（12-11 Andy）：每幕 1 鏡（切鏡＋長慢推＝同一鏡）、標籤一次一張 ≥60 幀、每幕 ≤2 張；動畫一律綁 cue。"""
import os
from kit import *

SEG = "ab"
PREFIX = ["a", "b", "c", "n", "o"]
ROWS = [
("s1", "hook", "上一集晶片搶電，電壓怎麼穩住？",
 ["上一集晶片搶電", "電壓怎麼穩住？"],
 ["Last time, chips fought for power.", "How does the voltage stay steady?"],
 [("prev", "上一集", "hl"), ("grab", "晶片搶電", "hl"), ("volt", "電壓怎麼穩住", "hl")],
 ["電壓", "穩住"], [], 0.0, "電壓？"),
("s2", "rails", "手機電池只給一種電壓，處理器、螢幕、相機要的卻都不一樣。",
 ["手機電池只給一種電壓", "處理器、螢幕、相機", "要的卻都不一樣。"],
 ["A phone battery gives one voltage,", "but the processor, screen and camera", "each need a different one."],
 [("batt", "手機電池", "hl"), ("one", "一種電壓", "hl"), ("cpu", "處理器", "hl"), ("diff", "都不一樣", "hl")],
 ["電壓", "電池"], ["Analog Devices《MAX8588 智慧型手機 PMIC》", "示意動畫"], 0.15, "多種電壓"),
("s3", "water", "像大樓的水：水塔水壓很大，送進每一戶前要先減壓。",
 ["像大樓的水：", "水塔水壓很大", "送進每一戶前", "要先減壓。"],
 ["Like water in a building:", "the tank's pressure is high,", "so before it reaches each home,", "it has to be reduced."],
 [("bld", "大樓的水", "hl"), ("tank", "水塔水壓很大", "hl"), ("home", "每一戶", "hl"), ("down", "要先減壓", "hl")],
 ["水塔", "減壓"], ["美國 PNNL《Service Water Pressure》", "示意動畫"], 0.15, "水塔減壓"),
]

STA = {"a": [(T0, "s2:start")], "b": [("s2:start", "s3:start")], "c": [("s3:start", "s4:start")]}
E = lambda k, d: float(os.environ.get(k, d))   # 鏡位可用環境變數試（預設值即定案）

P = {}
# ═════ s1 開場（站 a 機房，接 T-2 片尾）：第 0 幀加速卡已全亮＋冷熱通道氣流在流＋大字鉤子；grab 三排急閃（同時搶電）；
#   2D 卡 tpw-ab-volt 類比電壓表（無數字：低／高、綠區＝穩定）指針第 0 幀就在抖，grab 大掉再阻尼回擺，volt 打上問號。整幕 1 鏡慢推。
A_ = INFO["A"]
AIRS = ["aC1a", "aC1b", "aH1a", "aH2"]
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": cut_drift("start-30", (A_["X"], E("AY0", 0.88), E("AD0", 36.5), 22), (A_["X"] + 0.3, E("AY1", 1.13), E("AD1", 33.8), 23), 140),
 "run": [run(f"aOn{r}", "start-30", "s2:start", ramp=1) for r in (1, 2, 3)]
        + [run(f"aGrab{r + 1}", at_off("grab", 2 * r), "grab+22", ramp=2) for r in range(3)]
        + [run(a, "start-30", "s2:start", ramp=1) for a in AIRS],
 "labels": [],
 "overlay": [card("s1", "tpw-ab-volt", "同時搶電：電壓表", "接上集", {"grab": "grab", "volt": "volt"}, at="start-30", until="s2:start+1")],
 "hook": {"kicker": "接上集：AI 晶片", "title": "電壓怎麼穩住？", "size": 96, "top": 150}}

# ═════ s2 多種電壓（站 b 手機透視）：batt 電池亮、電池那道電壓帶接到電源管理晶片（電流小點從電池往外）；
#   cpu 起依念到的順序（處理器 cpu、螢幕 cpu+22、相機 cpu+42，照念稿字距）各長出一道（處理器最低最粗、螢幕略高於電池、相機中；不排「電池最高」），零件通電發亮；
#   藍色接地線（全走板子後緣、不碰正極；穿過螢幕那道帶時走跨線橋下方）小點流回電池負極＝迴路閉合。螢幕立在機身後方當深色背景（亮起只亮邊框）；鏡頭拉近到主板（AB r2：主板＋電壓帶佔 3D 內容 ≥50%，subject-check 量）；標籤放在上方深色螢幕背板前。
B_ = INFO["B"]
pop("bRailBat", "s2:batt-4", 6)
pop("bRailCpu", "s2:cpu-2", 6)
pop("bRailScr", "s2:cpu+20", 6)
pop("bRailCam", "s2:cpu+40", 6)
pop("bUiBg", "s2:cpu+26", 8)
P["s2"] = {"zoom": [{"to": "rails", "at": "start-20", "dur": 1}],   # 鉤子大字在換幕前就退（hookOut＝本 zoom；s1 念完 voice end 後 → 換幕前 0.3 秒以上淡完，AB r1 視覺審）
 "shot": cut_drift("start", (B_["X"] + E("BX0", 3.8), E("BY0", 2.6), E("BD0", 27), int(E("BE0", 41))), (B_["X"] + E("BX1", 3.8), E("BY1", 2.7), E("BD1", 26.2), int(E("BE1", 43))), 180),
 "run": [run("bBattOn", "batt-2", "s3:start", ramp=4), run("bBatFlow", "batt-2", "s3:start", ramp=2), run("bPmicOn", "batt+8", "s3:start", ramp=4), run("bGndPmic", "batt+6", "s3:start", ramp=4),
         run("bCpuFlow", "cpu", "s3:start", ramp=4), run("bGndCpu", "cpu+10", "s3:start", ramp=4), run("bCpuOn", "cpu+6", "s3:start", ramp=4),
         run("bScrFlow", "cpu+22", "s3:start", ramp=4), run("bGndScr", "cpu+32", "s3:start", ramp=4), run("bScrOn", "cpu+28", "s3:start", ramp=6),
         run("bCamFlow", "cpu+42", "s3:start", ramp=4), run("bGndCam", "cpu+52", "s3:start", ramp=4), run("bCamOn", "cpu+48", "s3:start", ramp=4)],
 "labels": [lab("bBat", "電池只有一種電壓", "The battery gives just one voltage", "amber", "start+10", "cpu+2", xy=[int(E("BL1X", 460)), int(E("BL1Y", 312))]),
            lab("bCamR", "高度＝電壓各不同", "Height = voltage, each differs", "amber", "cpu+4", "s3:start-6", xy=[int(E("BL2X", 700)), int(E("BL2Y", 312))])],
 "overlay": [card("s2", "tpw-ab-rails", "各路電壓高低不同", "示意", {"batt": "batt", "cpu": "cpu", "scr": "cpu+22", "cam": "cpu+42"}, at="start+1", until="s3:start+1")]}

# ═════ s3 水塔（站 c 大樓剖面）：tank 水塔水亮→水沿出水管、立管往下（重力）→各層橫管→減壓閥→水龍頭往下流；
#   減壓前壓力表（低樓層更高）往右偏、減壓後兩層都偏左（低）；down 減壓閥亮。兩層樓（AB r1 視覺審：主體放大）。2D 卡 tpw-ab-prv 放大一組減壓閥：前高、後低、水流平穩。
#   關鍵畫面（全迴路水在流＋壓力表都到位）在 bld+25 完成，到換幕遠超過 1.5 秒；down 再亮減壓閥。
C_ = INFO["C"]
# AB r1 視覺審：水塔一開場就有水往下流（不等 tank）→ bld 起立管有水、由上往下依序到各層；tank 水塔亮；壓力表 bld+8 起到位。
runs3 = [run("cTankOn", "tank-4", "s4:start", ramp=6), run("cRiserPipe", "start+6", "s4:start", ramp=4)]
for k in range(2):
    j = 1 - k   # 由上往下：上層（k=1）先到水
    runs3 += [run(f"cNdHi{k}", f"bld+{4 + 3 * j}", FAR, ramp=8), run(f"cBr{k}Pipe", f"bld+{4 + 3 * j}", "s4:start", ramp=4),
              run(f"cTapW{k}", f"bld+{10 + 3 * j}", "s4:start", ramp=4), run(f"cNdLo{k}", f"bld+{10 + 3 * j}", FAR, ramp=8),
              run(f"cPrvOn{k}", f"down-{2 + 2 * k}", "s4:start", ramp=4)]
P["s3"] = {"zoom": [{"to": "water", "at": C, "dur": 1}],
 "shot": cut_drift("start", (C_["X"] + E("CX0", 0.3), E("CY0", 4.7), E("CD0", 52), int(E("CE0", 8))), (C_["X"] + E("CX1", 0.3), E("CY1", 4.6), E("CD1", 50.5), int(E("CE1", 9))), 160),
 "run": runs3,
 "labels": [lab("cTank", "水塔水壓很大", "The rooftop tank: high pressure", "amber", "start+3", "home-6", xy=[int(E("CL1X", 540)), int(E("CL1Y", 330))]),
            lab("cRis", "水靠重力往下流", "Water flows down by gravity", "amber", "home-4", "s4:start", xy=[int(E("CL2X", 540)), int(E("CL2Y", 330))])],   # v2：home−2→−4、cTank 收 home−4→−6（標籤放滿 60 幀）
 "overlay": [card("s3", "tpw-ab-prv", "減壓閥：前高、後低", "比喻", {"hi": "bld+4", "lo": "bld+10", "down": "down"}, at="start+1", until="s4:start+1")]}
