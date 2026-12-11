"""段 E＋F（s9–s12＋片尾卡 s13）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。ROWS 念稿照 script.md 定稿，不改字。
本段前綴：g（s9，x 1000）、h（s10，x 1100）、i（s11，x 1200）、j（s12，x 1300）；備用 k、r、s、t（x 1400–1700）。2D 卡 kind 一律 as-ef-*（src/components/three/asm/EF.tsx）。
片尾兩版（環境變數 ASM_END=A|B，genscript 讀）：A＝預告下一集「驅動晶片」；B＝不預告、邀留言。只換 s12 念稿（兩版都在 script.md）、s12 的 3D／標籤／卡片收尾與片尾卡。

時間設計（12-11 Andy 步調：鏡頭 ≥75 幀、同幕 ≤2 鏡、標籤一次一張 ≥60 幀、每幕 ≤2 張、≤8 字、關鍵畫面停 ≥1.5 秒；一律綁幕首／cue，配音後跟著走）：
  s9（一鏡慢推，兩個剖面並排）：gaa 起環繞式閘極的 ALD 膜每 7 幀長一圈（5 圈）；hole 起深孔的膜每 7 幀長一層（口、壁、底同厚）；stack 起各層由內往外依序亮一次（一層一層）。
      氣體細粒子 gaa−8／hole−8 起往下落。標籤「環繞式閘極」start+2→hole−1、「記憶體深孔」hole+1→s10；2D 卡 as-ef-use。出處「ASM 官網技術文章（公司說法）」。
  s10（一鏡；公司卡期間不換鏡，genscript 第 40 條）：展示台單片式 ALD 模組輕擺、觀察窗 A／B 交替亮、氣源管路細粒子；
      公司卡 as-ef-co：asm−2 LOGO 從右滑入（只位移不淡入、不改色）＋荷蘭國旗；ald 亮「單片式原子層沉積」；half 亮「市占 >55%（公司說法，2025）」；
      tw 起台灣地圖（Brand.tsx twPath 真實輪廓）據點林口→新竹→台中→台南→高雄 每 6 幀亮一個（標「媒體報導」）。卡片 start+1→s11:start。
  s11（一鏡慢推＝放大源瓶）：載氣進、冒泡、前驅物蒸氣沿保溫管路送進反應腔（細粒子，start 起）；gas−2 管路亮橙；who−8 大問號跳出＋閃（到換幕停 ≥1.5 秒）。標籤「加熱源瓶」start+2→s12−6（左側，引線指保溫套）；2D 卡 as-ef-q。
  s12（一鏡）：晶圓慢轉、各層依序亮；A 版背後顯示面板（幕首就在、暗），next−2 起驅動晶片亮、訊號沿源極線上送；
      B 版背後三支氣瓶（幕首就在），ask−2 起瓶蓋亮。不放 3D 標籤（面板佔上半部，放了會壓件；「下一集：驅動晶片」在 2D 卡橫條）。2D 卡 as-ef-chat（照 MCU mc-ef-chat：打「ASM」→送出→已傳給你 ✓→A 下一集橫條／B 留言邀請橫條）。
  片尾卡 s13：照 MCU 參數（comment ASM、typeStep 2、noMark、replyCenter、headLogoFade）；B 版拿掉 kicker／next。12-12 r1：4.4→4.0 秒、bubbleAt 46→36（validate 事件間隔 ≤4 秒；回覆第 72 幀完整、停 1.6 秒）。A／B 差 s11＋s12（ASM_END 同時切）：A 用站 k，B 用站 i、j。"""
import os
from kit import *

SEG = "ef"
PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"]
ASM_END = os.environ.get("ASM_END", "A").upper()
S12 = {
 "A": ("s12", "cta", "留言「A S M」，我把完整解說傳給你。下一集，看驅動晶片。",
  ["留言「ASM」", "我把完整解說傳給你。", "下一集", "看驅動晶片。"],
  ["Comment \"ASM\",", "and I'll send you the full explainer.", "Next episode:", "driver chips."],
  [("kw", "A S M", "hl"), ("send", "完整解說", "hl"), ("next", "下一集", "hl"), ("drv", "驅動晶片", "hl")],
  ["ASM", "驅動晶片"], [], 0.15, "ASM"),
 "B": ("s12", "cta", "留言「A S M」，我把完整解說傳給你；想看這些氣體從哪來，也留言告訴我。",
  ["留言「ASM」", "我把完整解說傳給你", "想看這些氣體從哪來", "也留言告訴我。"],
  ["Comment \"ASM\",", "and I'll send you the full explainer;", "want to know where these gases come from?", "Tell me in the comments."],
  [("kw", "A S M", "hl"), ("send", "完整解說", "hl"), ("ask", "從哪來", "hl"), ("tell", "留言告訴我", "hl")],
  ["ASM", "氣體"], [], 0.15, "ASM"),
}[ASM_END]
# 12-12 主控核准：A／B 差 s11＋s12（A 懸念指向驅動晶片；B 維持氣體懸念）
S11 = {
 "A": ("s11", "tease", "晶片做好了，螢幕上那麼多小點，又是誰叫它們亮？",
  ["晶片做好了", "螢幕上那麼多小點", "又是誰叫它們亮？"],
  ["The chips are done;", "all those tiny dots on a screen,", "who tells them to light up?"],
  [("chip", "晶片", "hl"), ("dots", "小點", "hl"), ("who", "誰叫它們亮", "hl")],
  ["螢幕", "懸念"], ["示意動畫"], 0.15, "懸念"),
 "B": ("s11", "tease", "可是噴進去的那些氣體，又是誰做的？",
  ["可是噴進去的那些氣體", "又是誰做的？"],
  ["But the gases sprayed in—", "who makes those?"],
  [("gas", "氣體", "hl"), ("who", "誰做的", "hl")],
  ["氣體", "懸念"], [], 0.15, "懸念"),
}[ASM_END]
ROWS = [
("s9", "use", "最新的環繞式閘極、記憶體的深孔，都靠這樣一層一層疊。",
 ["最新的環繞式閘極", "記憶體的深孔", "都靠這樣一層一層疊。"],
 ["The newest gate-all-around transistors", "and deep holes in memory", "are all built up layer by layer like this."],
 [("gaa", "環繞式閘極", "hl"), ("hole", "深孔", "hl"), ("stack", "一層一層", "hl")],
 ["環繞式閘極", "深孔"], ["ASM 官網技術文章（公司說法）", "示意動畫"], 0.15, "用途"),
("s10", "claim", "A S M 說，單片式原子層沉積，它拿下一半以上，在台灣也有好幾個據點。",
 ["ASM 說", "單片式原子層沉積", "它拿下一半以上", "在台灣也有好幾個據點。"],
 ["ASM says", "in single-wafer ALD", "it holds more than half,", "and it has several sites in Taiwan."],
 [("asm", "A S M", "hl+co"), ("ald", "單片式", "hl"), ("half", "一半以上", "hl"), ("tw", "台灣", "hl")],
 ["公司說法", "台灣據點"], ["ASM 2025 投資人日簡報（公司估計）", "ASM 官網、科技新報"], 0.15, "公司說法"),
S11,
S12,
]

STA = {"g": [("s9:start", "s10:start")], "h": [("s10:start", "s11:start")]}
if ASM_END == "A": STA.update({"i": [], "j": [], "k": [("s11:start", FAR)]})   # A：s11＋s12 同一站 k（晶片→螢幕→驅動晶片）
else: STA.update({"i": [("s11:start", "s12:start")], "j": [("s12:start", FAR)], "k": []})
# 鏡位（x, y, d, 仰角）；可用環境變數試（EF_<名>="x,y,d,仰角"），預設即定案
def cam(name, dflt):
    v = os.environ.get("EF_" + name)
    return tuple(float(x) for x in v.split(",")) if v else dflt
G_, H_, I_, J_, K_ = INFO["G"], INFO["H"], INFO["I"], INFO["J"], INFO["K"]
G1, G2 = cam("G1", (G_["X"], 0.5, 36.0, 12)), cam("G2", (G_["X"], 0.5, 34.0, 12))
H1, H2 = cam("H1", (H_["X"], 0.3, 29.0, 14)), cam("H2", (H_["X"], 0.3, 27.5, 14))
I1, I2 = cam("I1", (I_["X"] - 1.2, 2.2, 32.0, 10)), cam("I2", (I_["X"] - 1.3, 2.2, 30.0, 10))
J1, J2 = cam("J1", (J_["X"], 0.6, 21.0, 16)), cam("J2", (J_["X"], 0.6, 19.5, 16))
K1, K2 = cam("K1", (K_["X"] + 0.3, 0.2, 38.0, 10)), cam("K2", (K_["X"] + 0.4, 0.2, 36.0, 10))
K3, K4 = cam("K3", (K_["XP"], 1.1, 26.0, 10)), cam("K4", (K_["XP"], 1.1, 24.0, 10))
TALL = dict(y=1032, h=364)   # 加高的 2D 卡（公司卡＋台灣地圖）

P = {}
# ═════ s9 用途：環繞式閘極（膜一圈一圈包住通道）＋記憶體深孔（口、壁、底一樣厚）═════
for k in range(5):
    pop(f"gF{k}", f"s9:gaa+{2 + 7 * k}", 4)
    pop(f"gL{k}", f"s9:hole+{2 + 7 * k}", 4)
P["s9"] = {"zoom": [{"to": "use", "at": C, "dur": 1}],
 "shot": cut_drift("start", G1, G2, 170),
 "run": [run(f"gGas{i}", "gaa-8", "s10:start", ramp=6) for i in range(3)] + [run(f"gHgas{i}", "hole-8", "s10:start", ramp=6) for i in range(3)]
        + [run(f"gW{k}", f"stack+{6 * k}", f"stack+{6 * k + 14}", ramp=4) for k in range(5)]
        + [run(f"gW{k}", "stack+34", "s10:start", ramp=6) for k in range(5)],
 "labels": [lab("gGaa", "環繞式閘極", "Gate-all-around", "amber", "start+2", "hole-1", xy=[300, 250]),
            lab("gHole", "記憶體深孔", "Deep hole in memory", "amber", "hole+1", "s10:start", xy=[780, 250])],
 "overlay": [card("s9", "as-ef-use", "用途", "示意", {"gaa": "gaa", "hole": "hole", "stack": "stack"}, at="start+1", until="s10:start")]}

# ═════ s10 公司說法：公司卡（LOGO＋荷蘭國旗＋市占）＋台灣據點；卡片期間不換鏡 ═════
P["s10"] = {"zoom": [{"to": "claim", "at": C, "dur": 1}],
 "shot": cut_drift("start", H1, H2, 210),
 "run": [run("hSwing", "start", "s11:start", ramp=8), run("hA", "start", "s11:start", ramp=4), run("hB", "start+30", "s11:start", ramp=4),
         run("hGa", "start", "s11:start", ramp=4), run("hGb", "start", "s11:start", ramp=4)],
 "labels": [],
 "overlay": [card("s10", "as-ef-co", "公司說法", "ASM 2025 投資人日簡報（公司自行估計）", {"asm": "asm", "ald": "ald", "half": "half", "tw": "tw"}, at="start+1", until="s11:start", **TALL)]}

# ═════ s11 懸念 ═════
if ASM_END == "A":
    # A：做好的晶圓一格格亮（chip）→ 面板像素一列列亮（dots 起每列 6 幀，24 幀一輪，掃兩輪後全亮）→ who−8 問號跳出、驅動晶片閃（指向下一集）
    pop("kQ", "s11:who-8", 4); arrive("kQ", "s11:who-8", 8, dy=1.0); gone("kQ", "s12:start", 6)
    rows = [run(f"kRow{c}{r}", at_off("dots", 6 * r + 24 * rep), at_off("dots", 6 * r + 24 * rep + 6), ramp=2) for rep in range(2) for r in range(4) for c in "RGB"]
    rows += [run(f"kRow{c}{r}", "dots+48", FAR, ramp=4) for r in range(4) for c in "RGB"]
    P["s11"] = {"zoom": [{"to": "tease", "at": C, "dur": 1}],
     "shot": cut_drift("start", K1, K2, 120),
     "run": [run("kDieOn", "chip-2", FAR, ramp=6)] + rows + [run("kDrvQ", "who-8", "s12:next-2", ramp=4), run("kQGlow", "who-6", "s12:start", ramp=4)],
     "labels": [lab("kScr", "螢幕小點", "Pixels on a screen", "amber", "dots-4", "s12:start-6", xy=[640, 250])],
     "overlay": [card("s11", "as-ef-q2", "誰叫它們亮", "示意", {"chip": "chip", "dots": "dots", "who": "who-8"}, at="start+1", until="s12:start")]}
else:
    # B：源瓶放大＋管路裡的氣體細粒子＋大問號
    pop("iQ", "s11:who-8", 4)
    arrive("iQ", "s11:who-8", 8, dy=1.2)   # 問號提早 8 幀跳出：到換幕停 ≥1.5 秒（關鍵畫面）
    P["s11"] = {"zoom": [{"to": "tease", "at": C, "dur": 1}],
     "shot": cut_drift("start", I1, I2, 120),
     "run": [run("iN2", "start", "s12:start", ramp=4), run("iBub", "start+6", "s12:start", ramp=4), run("iOut", "start", "s12:start", ramp=4),
             run("iHot", "start", "s12:start", ramp=6), run("iPipeHi", "gas-2", "s12:start", ramp=6), run("iQGlow", "who-6", "s12:start", ramp=4)],
     "labels": [lab("iBottle", "加熱源瓶", "Heated source", "amber", "start+2", "s12:start-6", xy=[214, 640])],
     "overlay": [card("s11", "as-ef-q", "氣體從哪來", "示意", {"gas": "gas", "who": "who-8"}, at="start+1", until="s12:start")]}

# ═════ s12 留言＋下一集（A）／邀留言（B）═════
if ASM_END == "A":
    # A：同一站 k，鏡頭推近面板底邊的驅動晶片；next−2 起驅動晶片亮、訊號沿每行往上送（像素保持亮）
    P["s12"] = {"zoom": [{"to": "cta", "at": C, "dur": 1}],
     "shot": cut_drift("start", K3, K4, 214),
     "run": [run("kDrvOn", "next-2", FAR, ramp=6)] + [run(f"kSig{i}", "next+4", FAR, ramp=6) for i in range(6)],
     "labels": [lab("kDrv", "驅動晶片", "Driver chip", "amber", "start+2", "s13:start", xy=[540, 1000])],
     "overlay": [card("s12", "as-ef-chat", "留言拿完整解說", "示意", {"kw": "kw", "send": "send", "next": "next", "drv": "drv"}, at="start+1", until="s13:start")]}
else:
    swap("jDrv", T0, FAR)   # 三支氣瓶從幕首就在，ask−2 起瓶蓋亮
    P["s12"] = {"zoom": [{"to": "cta", "at": C, "dur": 1}],
     "shot": cut_drift("start", J1, J2, 214),
     "run": [run("jSpin", "start", FAR, ramp=1)] + [run(f"jW{k}", f"start+{4 + 8 * k}", FAR, ramp=6) for k in range(5)] + [run("jBotOn", "ask-2", FAR, ramp=6)],
     "labels": [],
     "overlay": [card("s12", "as-ef-chat", "留言拿完整解說", "示意", {"kw": "kw", "send": "send", "ask": "ask", "tell": "tell"}, at="start+1", until="s13:start")]}
TRAIL = ["原子層沉積", "一層一層精準控厚"]
_end = {"kicker": "下一集", "next": "驅動晶片", "trail": TRAIL, "comment": "ASM", "bubble": True, "bubbleAt": 36, "typeStep": 2, "noMark": True, "replyCenter": True, "headLogoFade": True, "logoAnim": "transparent"}
if ASM_END == "B": _end = {k: v for k, v in _end.items() if k not in ("kicker", "next")}
END_SCENE = {"id": END, "beat": "end", "silent": True, "durationSec": 4.0, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [], "props": {"endCard": _end}}
END_LEVEL = "ASM"
