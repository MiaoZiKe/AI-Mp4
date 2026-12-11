"""段 E＋F（s7–s11＋片尾卡 s12）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：g（s7 不求快）、h（s8 汽車）、i（s9 公司）、j（s10 螢幕像素懸念）、k（s11＋片尾卡）；備用 r、s、t。2D 卡 kind 一律 mc-ef-*（src/components/three/mcu/EF.tsx）。
s9 公司卡（第 40 條、#146）：cue nvt 用 co＋hl；卡片 kind 必須以 -co 結尾（主檔公司卡檢查靠這個找卡）；LOGO 用 public/logos/nuvoton.png（官方原檔 582×76，100% 不透明、不改色）。

時間設計（12-11 Andy 步調：鏡頭 ≥75 幀、同幕 ≤2 鏡、標籤一次一張 ≥60 幀、每幕 ≤2 張、≤8 字、關鍵畫面停 ≥1.5 秒；一律綁幕首／cue，配音後跟著走）：
  s7（146 幀，一鏡慢推）：左手機晶片 start 起資料點飛快、fast 起發熱＋熱空氣往上；右 MCU cheap 起慢資料點、stby 起電池待機電流點＋呼吸亮；
      標籤「手機晶片：快、熱」start+2→cheap、「MCU：慢、省電」cheap+2→s8；2D 卡 mc-ef-cmp（快／熱／要散熱 vs 慢／省電／待機很久，耗電曲線示意無數字）。
  s8（113 幀，一鏡慢推）：car-2／+12／+26／+40 依序亮 車窗→雨刷→座椅→引擎（MCU 亮＋訊號點，車窗降、雨刷擺、座椅前移、引擎震）；
      標籤「各處都有 MCU」car+8→s9；2D 卡 mc-ef-car 四格同拍亮。不出現顆數。
  s9（113 幀，一鏡；卡片期間不換鏡）：展示台 MCU 慢轉、mcu-2 起亮；公司卡 mc-ef-co：nvt-2 LOGO 從右滑入（只位移、不淡入）、亮到卡片收起。
  s10（158 幀，兩鏡各 ≥75）：鏡一 start 洗衣機小螢幕（閃）→慢推到手機螢幕；鏡二 start+78 放大像素格，列掃描（每列 8 幀）→ lit 全部一起亮＋光子直線往上衰減；
      標籤「洗衣機小螢幕」start+2→start+76、「RGB 子像素」start+80→s11；2D 卡 mc-ef-q（小螢幕→手機螢幕→紅綠藍＋lit 大問號）。
  s11（178 幀，一鏡）：顯示面板淡亮；next-2 起驅動晶片亮、訊號沿源極線往上；標籤「下一集：驅動晶片」next→s12；
      2D 卡 mc-ef-chat：留言框打「MCU」→送出→「完整解說已傳給你 ✓」→「下一集：驅動晶片」橫條（drv 彈跳）。
  片尾卡 s12：照 T-2 定案（comment MCU、kicker 下一集▸驅動晶片、headLogoFade、replyCenter、bubbleAt 52／typeStep 3＝第 94 幀回覆出現、停 ≥0.6 秒）。"""
from kit import *

SEG = "ef"
PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"]
ROWS = [
("s7", "slow", "它不求跑得快，要的是便宜、穩定、待機很久，",
 ["它不求跑得快", "要的是便宜", "穩定、待機很久，"],
 ["It doesn't need to be fast;", "what it needs is to be cheap,", "stable, and on standby for a long time,"],
 [("fast", "跑得快", "hl"), ("cheap", "便宜", "hl"), ("stby", "待機很久", "hl")],
 ["便宜", "省電"], ["示意動畫"], 0.15, "不求快"),
("s8", "car", "所以一輛車裡，常常不只一顆。",
 ["所以一輛車裡", "常常不只一顆。"],
 ["So inside a car,", "there's often more than one."],
 [("car", "一輛車", "hl"), ("many", "不只一顆", "hl")],
 ["汽車"], ["Arm、Embedded World", "示意動畫"], 0.15, "一輛車"),
("s9", "tw", "台灣的新唐，就在做微控制器。",
 ["台灣的新唐", "就在做微控制器。"],
 ["Taiwan's Nuvoton", "makes microcontrollers."],
 [("nvt", "新唐", "co+hl"), ("mcu", "微控制器", "hl")],
 ["新唐"], ["新唐官網", "示意動畫"], 0.15, "新唐"),
("s10", "tease", "可是螢幕上那麼多小點，又是誰叫它們一起亮？",
 ["可是螢幕上那麼多小點", "又是誰叫它們一起亮？"],
 ["But all those tiny dots on a screen,", "who tells them to light up together?"],
 [("scr", "螢幕", "hl"), ("dots", "小點", "hl"), ("lit", "一起亮", "hl")],
 ["螢幕", "像素"], ["示意動畫"], 0.15, "誰叫它亮？"),
("s11", "cta", "留言「MCU」，我把完整解說傳給你。下一集，看驅動晶片。",
 ["留言「MCU」", "我把完整解說傳給你。", "下一集", "看驅動晶片。"],
 ["Comment \"MCU\"", "and I'll send the full explainer.", "Next episode:", "driver chips."],
 [("kw", "MCU", "hl"), ("send", "完整解說", "hl"), ("next", "下一集", "hl"), ("drv", "驅動晶片", "hl")],
 ["MCU", "驅動晶片"], [], 0.15, "MCU"),
]

# 站別時間窗（CHK r1：s7 小綠板組回後停到 s8 開頭 17 幀（v2 配音 atempo 1.05、換幕 0.7 秒：s8 鏡頭要 ≥75 幀）；s10 像素格組回後停 30 幀跨進 s11 開頭 14 幀）
GJ = "s8:start+17"
JK = "s11:start+14"
STA = {"g": [("s7:start", GJ)], "h": [(GJ, "s9:start")], "i": [("s9:start", "s10:start")], "j": [("s10:start", JK)], "k": [(JK, FAR)]}

# 片尾卡（s12，silent）：T-2 定案參數（noMark、replyCenter、headLogoFade）；CHK r1：「已傳給你 ✓」提早＋完整停 ≥1.5 秒
#   Hud.tsx：回覆完整出現＝bubbleAt＋(8＋typeStep×3 字)＋22 幀 → 46＋14＋22＝第 82 幀；片尾卡 4.4 秒＝132 幀 → 完整停 50 幀（1.67 秒）
TRAIL = ["運算、記憶、輸入輸出", "照步驟控制家電"]
END_SCENE = {"id": END, "beat": "end", "silent": True, "durationSec": 4.4, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
             "props": {"endCard": {"kicker": "下一集", "next": "驅動晶片", "trail": TRAIL, "comment": "MCU", "bubble": True, "bubbleAt": 46, "typeStep": 2, "noMark": True, "replyCenter": True, "headLogoFade": True, "logoAnim": "transparent"}}}
END_LEVEL = "MCU"

# 鏡位（x, y, d, 仰角）；可用環境變數試（EF_<名>="x,y,d,仰角"），預設即定案。y 調小＝物件往上
def cam(name, dflt):
    v = os.environ.get("EF_" + name)
    return tuple(float(x) for x in v.split(",")) if v else dflt
G_, H_, I_, J_, K_ = INFO["G"], INFO["H"], INFO["I"], INFO["J"], INFO["K"]
G1, G2 = cam("G1", (G_["X"], 0.3, 38.0, 24)), cam("G2", (G_["X"], 0.1, 35.0, 24))
H1, H2 = cam("H1", (H_["X"], -0.3, 39.0, 22)), cam("H2", (H_["X"], -0.2, 37.5, 22))
I1, I2 = cam("I1", (I_["X"], -0.3, 19.0, 26)), cam("I2", (I_["X"], -0.2, 16.5, 24))
J3, J4 = cam("J3", (J_["XG"], -0.4, 30.0, 54)), cam("J4", (J_["XG"], -1.3, 25.0, 52))
K1, K2 = cam("K1", (K_["X"] + 1.2, 1.9, 34.0, 10)), cam("K2", (K_["X"] + 1.2, 1.9, 31.5, 10))
CARD = dict(y=1032, h=364)   # 加高的 2D 卡（零件表／電路小圖／分層示意）

P = {}
# ═════ s7 不求快：手機晶片（快、熱）vs MCU（慢、省電、待機）＋MCU 小綠板拆一次（兩組各 60 幀）═════
# 幕只有 146 幀（無聲估），爆炸綁幕首才放得下：start+2 拆開（10 幀）→ 組一 晶片＋石英震盪器 start+10 → 組二 電路板＋接腳排 start+70 → start+130 組回（10 幀）→ 停到 s8:start+24
S7 = ["s7:start+10", "s7:start+70", "s7:start+130"]
for i, (lay, v) in enumerate(G_["EXP"].items()):
    VIS.append({"layer": lay, "at": f"s7:start+{2 + i}", "until": S7[2], "dur": 10, "dx": v[0], "dy": v[1], "dz": v[2]})
P["s7"] = {"zoom": [{"to": "slow", "at": C, "dur": 1}],
 "shot": cut_drift("start", G1, G2, 160),
 "run": [run("gFast", "start", GJ, ramp=4), run("gHot", "fast-4", GJ, ramp=8)] + [run(f"gHeat{i}", "fast", GJ, ramp=6) for i in range(3)]
        + [run("gSlow", "cheap-4", GJ, ramp=6), run("gStby", "stby-4", GJ, ramp=6), run("gMcuOn", "stby", GJ, ramp=8),
           run("gHi1", S7[0], S7[1], ramp=4), run("gHi2", S7[1], S7[2], ramp=4)],
 "labels": [lab("gSoc", "手機晶片：快、熱", "Phone chip: fast, hot", "amber", "start+2", "cheap", xy=[540, 300]),
            lab("gMcu", "MCU：慢、省電", "MCU: slow, frugal", "amber", "cheap+2", "s8:start", xy=[540, 300])],
 "overlay": [card("s7", "mc-ef-cmp", "手機晶片 vs MCU", "示意", {"fast": "fast", "cheap": "cheap", "stby": "stby", "g1": S7[0], "g2": S7[1], "join": S7[2]}, at="start+1", until=GJ, **CARD)]}

# ═════ s8 一輛車：車窗→雨刷→座椅→引擎 各一顆 MCU（貼在執行件旁）依序亮（不出現顆數）；2D 卡分層示意 ═════
T8 = ["s8:car+8", "s8:car+20", "s8:car+32", "s8:car+44"]
move("hWin", at_off(T8[0], 4), 24, dy=-0.7)
move("hSeat", at_off(T8[2], 4), 18, dx=0.35)
P["s8"] = {"zoom": [{"to": "car", "at": C, "dur": 1}],
 "shot": cut_drift(GJ, H1, H2, 88),
 "run": [run(f"hL{i + 1}", t, "s9:start", ramp=4) for i, t in enumerate(T8)] + [run(f"hS{i + 1}", at_off(t, 2), "s9:start", ramp=4) for i, t in enumerate(T8)]
        + [run("hWipe", at_off(T8[1], 4), "s9:start", ramp=6), run("hEngVib", at_off(T8[3], 4), "s9:start", ramp=4)],
 "labels": [lab("hCar", "各處都有 MCU", "MCUs all over the car", "amber", "car+8", "s9:start", xy=[540, 300])],
 "overlay": [card("s8", "mc-ef-car", "車上的 MCU（分層示意）", "示意", {"w1": T8[0], "w2": T8[1], "w3": T8[2], "w4": T8[3]}, at=at_off(GJ, 1), until="s9:start+1", **CARD)]}

# ═════ s9 台灣的新唐：公司 LOGO 卡（念到前 2 幀滑入、亮到卡片收起；卡片期間不換鏡）═════
P["s9"] = {"zoom": [{"to": "tw", "at": C, "dur": 1}],
 "shot": cut_drift("start", I1, I2, 110),
 "run": [run("iSpin", "start", "s10:start", ramp=1), run("iGlow", "mcu-2", "s10:start", ramp=6)],
 "labels": [],
 "overlay": [card("s9", "mc-ef-co", "台灣的新唐", "新唐官網", {"nvt": "nvt", "mcu": "mcu"}, at="start+1", until="s10:start+14")]}

# ═════ s10 懸念：像素格拆一次（組一 玻璃蓋＋RGB 子像素、組二 TFT 驅動層＋背板）→ 列掃描 → 一起亮、光子直線往上；2D 卡：小螢幕→手機→子像素＋問號 ═════
# 一鏡慢推（放大）；start+4 拆開（8 幀）→ 組一 start+12 → 組二 start+72 → start+134 組回（8 幀）→ 停到 s11:start+14
S10 = ["s10:start+12", "s10:start+72", "s10:start+134"]
for i, (lay, dy) in enumerate(J_["EXP"].items()):
    VIS.append({"layer": lay, "at": f"s10:start+{4 + i}", "until": S10[2], "dur": 8, "dy": dy})
P["s10"] = {"zoom": [{"to": "tease", "at": C, "dur": 1}],
 # 鏡頭：拆開期間停在 J3（每 2 幀一個不動的關鍵格＝同一鏡，layout-check 量法），組回那一拍起 10 幀推近到 J4（放大）＝整幕一鏡
 "shot": [shot(f"start+{k}", *J3, 1) for k in range(0, 135, 2)] + [shot("start+136", *J4, 10)],
 "run": [run("jHi1", S10[0], S10[1], ramp=4), run("jHi2", S10[1], S10[2], ramp=4)]
        # 列掃描：一次只亮一列（每列 6 幀、24 幀一輪；閘極線一條條選列），lit 起四列一起亮（同一動作後面的 run 蓋前面）
        + [run(f"jRow{c}{r}", at_off("dots", 6 * r + 24 * rep), at_off("dots", 6 * r + 24 * rep + 6), ramp=2) for rep in range(3) for r in range(4) for c in "RGB"]
        + [run(f"jRow{c}{r}", "lit", JK, ramp=3) for r in range(4) for c in "RGB"]
        + [run(f"jPh{c}{j}", "lit", JK, ramp=4) for c in "RGB" for j in range(4)],
 "labels": [lab("jPix", "RGB 子像素", "RGB subpixels", "amber", S10[0], S10[1], xy=[540, 290]),
            lab("jTft", "TFT 驅動層", "TFT driving layer", "amber", at_off(S10[1], 2), at_off(S10[2], 2), xy=[540, 283])],
 "overlay": [card("s10", "mc-ef-q", "螢幕上的小點", "示意", {"scr": "scr", "dots": "dots", "lit": "lit", "g1": S10[0], "g2": S10[1], "join": S10[2]}, at="start+1", until="s11:start+1", **CARD)]}

# ═════ s11 留言＋下一集：驅動晶片 ═════
P["s11"] = {"zoom": [{"to": "cta", "at": C, "dur": 1}],
 "shot": cut_drift(JK, K1, K2, 160),
 "run": [run("kDim", JK, FAR, ramp=8), run("kDrvOn", "next-2", FAR, ramp=6)] + [run(f"kSig{j}", "next+4", FAR, ramp=6) for j in range(5)],
 "labels": [lab("kDrv", "下一集：驅動晶片", "Next: driver chips", "amber", "next", "s12:start", xy=[540, 1000])],
 "overlay": [card("s11", "mc-ef-chat", "留言拿完整解說", "示意", {"kw": "kw", "send": "send", "next": "next", "drv": "drv"}, at="start+1", until="s12:start")]}
