"""段 A＋B（s1–s4）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
ROWS：念稿列（念稿一字不改照 script.md）。STA：本段站別時間窗。P：每幕 props（zoom／shot／run／labels／overlay，外加 s1 的 hook）。
本段前綴：a（反應腔機台）、b（深溝剖面）；備用 c、n、o。2D 卡 kind 一律 as-ab-*（src/components/three/asm/AB.tsx）。

時間設計（步調：鏡頭 ≥2.5 秒、每幕 ≤2 鏡、標籤 ≥2.0 秒每幕 ≤2 張；爆炸分組每組 60 幀、一次一組；拆開／組回各停 ≥1 秒；關鍵畫面停 ≥1.5 秒）：
  s1 第 0 幀＝剖開的反應腔正在噴 A 氣體（橙色細粒子層流）＋大字＋kicker＋五大 LOGO 列＋問號（as-ab-five）；鏡頭整幕不動（關鍵畫面 ≥1.5 秒）。
  s2 切到機台正面慢推向 ASM 銘板（LOGO 原檔貼圖＋荷蘭國旗）＋2D 名牌卡（LOGO＋荷蘭國旗＋先藝科技，as-ab-name）；不放 3D 標籤。
  s3 切到深溝剖面：small 起兩邊膜一步一步長（一般鍍膜：口厚底薄、溝口外凸｜原子層：處處一樣厚），粒子落下；
     標籤「口厚底薄」small+6→atom+8、「處處一樣厚」atom+10→XC（12-12 配音版 trench 起只剩 50 幀，提前）；2D 卡 as-ab-trench 兩欄厚度條依拍點亮。
  r3（審片 r2）：拆開／分組／組回整段從 s5:gasA 往回推（見下方 SPLIT／JOIN／HOLD0）：XC 切回反應腔（機櫃淡出）→ X0 拆開 6 幀到位 → 停 30 幀 → 4 組各 60 幀
     （3D 高亮＋2D 零件表，一次一組：①上蓋與噴淋頭＋射頻（噴淋頭翻 65° 露孔）②晶座往前下拉出（加熱絲、升降銷）③氣體源與快速閥 ④抽氣與真空（晶座組先退回，露出腔底抽氣管→蝶閥→幫浦））
     → R＝gasA−6 組回 6 幀，gasA 到位起噴 A 氣體 → 停到 SW＝ABEND−12 → 12 幀剖切面掃過 → ABEND＝s5:stick+34 段 C／D 接。
  s4 念稿（約 7 秒）放不下 4 組×2 秒＋停留，所以拆開從 s3 念完後幾幀就開始；鏡頭 XC 起一鏡（拆開到組回不動，組回起 14 幀推近）。videos/tech-asm/explode-sync-check.py 驗時序。
"""
from kit import *
import re

SEG = "ab"
PREFIX = ["a", "b", "c", "n", "o"]
ROWS = [
("s1", "hook", "上一集五大，還有誰主打原子層？",
 ["上一集五大", "還有誰主打原子層？"],
 ["Last time: the Big Five.", "Who else focuses on atomic layers?"],
 [("prev", "上一集", "hl"), ("five", "五大", "hl"), ("who", "還有誰", "hl"), ("ald", "原子層", "hl")],
 ["五大", "原子層"], [], 0.0, "還有誰？"),
("s2", "company", "荷蘭的 A S M，在台灣叫先藝科技。",
 ["荷蘭的 ASM", "在台灣叫先藝科技。"],
 ["The Netherlands' ASM,", "known in Taiwan as ASM Taiwan."],
 [("nl", "荷蘭", "hl"), ("asm", "A S M", "hl"), ("tw", "先藝科技", "hl")],
 ["ASM", "先藝科技"], ["ASM International 2026 年中期報告、科技新報", "示意動畫"], 0.15, "ASM 先藝"),
("s3", "why", "晶片越做越小，有些膜只能薄到幾個原子，連深溝的角落都要一樣厚。",
 ["晶片越做越小", "有些膜只能薄到幾個原子", "連深溝的角落", "都要一樣厚。"],
 ["Chips keep shrinking;", "some films are only a few atoms thick,", "and even the corners of deep trenches", "must be equally thick."],
 [("small", "越做越小", "hl"), ("atom", "幾個原子", "hl"), ("trench", "深溝", "hl"), ("same", "一樣厚", "hl")],
 ["原子層", "深溝"], ["Puurunen, J. Appl. Phys. 2005", "示意動畫"], 0.15, "深溝保形"),
("s4", "explode", "打開它的反應腔：上面噴氣，下面加熱，旁邊是氣瓶和快速閥，後面一直抽真空。",
 ["打開它的反應腔", "上面噴氣", "下面加熱", "旁邊是氣瓶和快速閥", "後面一直抽真空。"],
 ["Open up its reaction chamber:", "gas sprays from above,", "heat comes from below,", "gas bottles and fast valves sit beside it,", "and a vacuum pumps from behind."],
 [("open", "打開", "hl"), ("top", "上面噴氣", "hl"), ("heat", "下面加熱", "hl"), ("src", "氣瓶", "hl"), ("vac", "抽真空", "hl")],
 ["反應腔", "爆炸圖"], ["美國專利商標局 ALD 反應腔專利", "示意動畫"], 0.15, "反應腔拆開"),
]

# ── 時間錨點（綁幕首／cue；配音後跟著走）──
# r3：整段改成「從 s5:gasA 往回推」：組回到位＝gasA（念「先噴第一道氣體」時已組好），四組各 60 幀，拆開到位後停 30 幀才亮組①；
#   拆開起點因此落在 s3 念完之後幾幀（無聲：s3 念完 428、切鏡 429、拆開 431）。全部時間綁 cue，explode-sync-check.py 逐項驗（配音後重跑）。
SPLIT, JOIN, HOLD0 = 6, 6, 30          # 拆開幀數、組回幀數、拆開到位後停幾幀才亮組①
R = at_off("s5:gasA", -JOIN)           # 組回開始（R+JOIN＝gasA 到位）
G = [at_off(R, -60 * (4 - k)) for k in range(5)]   # 四組起點＋G[4]＝R
X0 = at_off(G[0], -(HOLD0 + SPLIT))    # 拆開
XC = at_off(X0, -2)                    # 切回反應腔
# r2：拆開到位後停 ≥30 幀才亮第 1 組；第 1 組綁念稿 top（「上面噴氣」前 25 幀＝無聲 438，拆開 408 到位後停 30 幀），
#   之後每組 60 幀接續（無聲：② 498／heat 488、③ 558／src 531、④ 618／vac 593）；若各組都對齊 cue，相鄰 cue 間距 25–62 幀放不下 60 幀。
ABEND = "s5:stick+20"  # r2 介面：組回（R+8 到位）→ 停 ≥30 幀 → 12 幀剖切面掃過 → 段 C／D 剖面從這幀接（無聲 728）
SW = at_off(ABEND, -12)
A_, B_ = INFO["A"], INFO["B"]
STA = {"a": [(T0, "s3:start"), (XC, ABEND)], "b": [("s3:start", XC)]}

def cam(env, dflt):
    v = os.environ.get(env)
    return tuple(float(x) for x in v.split(",")) if v else dflt
HOOK = cam("AB_HOOK", (0.3, 2.4, 31.0, 13))
CAB1 = cam("AB_CAB1", (-0.8, 2.2, 34.0, 9))
CAB2 = cam("AB_CAB2", (-1.4, 2.4, 30.0, 7))
TR1 = cam("AB_TR1", (B_["X"], 0.9, 40.0, 8))
TR2 = cam("AB_TR2", (B_["X"], 0.8, 37.0, 7))
WIDE = cam("AB_WIDE", (-0.9, 4.6, 48.5, 12))
CLOSE = cam("AB_CLOSE", (-1.8, 4.6, 29.0, 15))
GAS = A_["GAS"]
# 「停住的鏡頭」：從 at 起每 2 幀一個不動的切鏡關鍵格（layout-check：切鏡後 3 幀內的關鍵格算同一鏡），最後接一段推鏡＝同一鏡
def hold(at, n, c): return [shot(at_off(at, k), *c, 1) for k in range(0, n + 1, 2)]
def gas(at, until, ramp=6): return [run(g, at, until, ramp=ramp) for g in GAS]

P = {}
# ═════ s1 鉤子：第 0 幀＝剖開的反應腔正在噴 A 氣體＋大字＋五大 LOGO 列＋問號；鏡頭整幕不動 ═════
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", *HOOK, 1)],
 "run": gas("start-30", "s3:start", ramp=1) + [run("aVlvBlink", "start-30", "s3:start", ramp=1)],
 "labels": [],
 "hook": {"kicker": "接上集：設備五大", "title": "還有誰主打原子層？", "size": 96, "top": 150},
 "overlay": [card("s1", "as-ab-five", "設備五大之後", "第 6 間", {"q": "who"}, at="start-30", until="s2:start+2", y=1150, h=216)]}

# ═════ s2 公司：切到機台正面，慢推向 ASM 銘板；2D 名牌卡（LOGO＋荷蘭國旗＋先藝科技）═════
P["s2"] = {"zoom": [{"to": "company", "at": C, "dur": 1}],
 "shot": cut_drift("start", CAB1, CAB2, 96),
 "run": [],
 "labels": [],   # 銘板由 2D 名牌卡＋鏡頭推近交代；3D 標籤放哪都會蓋到推近後的主素材中央（layout-check），不放
 "overlay": [card("s2", "as-ab-name", "ASM 先藝科技", "公司", {"nl": "nl", "asm": "asm", "tw": "tw"}, at="start+2", until="s3:start", y=1150, h=216)]}

# ═════ s3 為什麼：深溝剖面，兩種鍍膜一步一步長 ═════
GR = [at_off("s3:small", d) for d in (-4, 10, 24, 38)]
for k in range(4):
    for pre in ("bPv", "bAl"): pop(f"{pre}{k + 1}", GR[k], 6)
P["s3"] = {"zoom": [{"to": "why", "at": C, "dur": 1}, {"to": "explode", "at": XC, "dur": 1}],
 "shot": cut_drift("start", TR1, TR2, 150) + hold(XC, 200, WIDE) + [shot(at_off(R, -k), *WIDE, 1) for k in range(150, -1, -2)] + [shot(at_off(R, 1), *CLOSE, 14)],
 "run": [run(f, at_off("s3:small", -6), XC, ramp=6) for f in [a for a in MODEL["actions"] if a.startswith("bDep")]],
 "labels": [lab("bL", "口厚底薄", "Thick top, thin bottom", "amber", "small+6", "atom+8", xy=[380, 400]),
            lab("bR", "處處一樣厚", "Equally thick everywhere", "amber", "atom+10", XC, xy=[750, 400])],
 "overlay": [card("s3", "as-ab-trench", "深溝鍍膜比一比", "示意", {"g": "small-4", "l": "small+30", "r": "trench+2"}, at="start+2", until=XC, y=1150, h=216)]}

# ═════ s4 爆炸四組 → 組回 → A 氣體噴下（跨進 s5 開頭，停到 ABEND）═════
for i, (lay, v) in enumerate(A_["EXP"].items()):
    VIS.append({"layer": lay, "at": X0, "until": R, "dur": SPLIT, "dx": v[0], "dy": v[1], "dz": v[2]})
    if lay in ("aSusc", "aPins", "aWafer"):   # r3：組④ 亮時晶座組先退回腔體正下方（只留 −Y），讓腔底抽氣管→蝶閥→幫浦整條看得見
        VIS.append({"layer": lay, "at": G[3], "until": R, "dur": 8, "dx": -v[0], "dy": 0, "dz": -v[2]})
VIS.append(hid("aCab", X0, at_off(R, 6), 6, 0))
# r2 轉場：SW 起青色剖切面從腔體前方掃到後方（12 幀），同時整台淡出；段 C／D 剖面在 ABEND 接上
pop("aSweep", SW, 2); move("aSweep", SW, 12, dz=-7.0)
for lay in [l for l in ALL_LAYERS if re.match(r"^a[A-Z]", l) and l not in ("aSweep", "aFloor")]: VIS.append(hid(lay, at_off(SW, 4), FAR, 8, 0))
P["s4"] = {"zoom": [],
 "pace": {"maxShots": 3, "shotMin": 60},
 "shot": [],
 "run": [run("aHi1", G[0], G[1], ramp=4), run("aRfBlink", G[0], G[1], ramp=4), run("aShwTilt", at_off(G[0], 8), ABEND, ramp=14), run("aShwBack", at_off(G[1], -24), ABEND, ramp=16),
         run("aHi2", G[1], G[2], ramp=4), run("aHeatGlow", G[1], G[2], ramp=4),
         run("aHi3", G[2], G[3], ramp=4), run("aVlvBlink", G[2], G[3], ramp=4),
         ] + [run(f"aPumpFlow{j}", G[3], R, ramp=4) for j in range(3)]   # r3：組④ 不加淡色高亮（保留深藍幫浦本色），靠抽氣粒子＋零件表標名
        + gas("s5:gasA", at_off(SW, 6), ramp=6) + [run("aVlvBlink", "s5:gasA", at_off(SW, 6), ramp=4)],   # r3：組回到位＝gasA，起噴
 "labels": [],
 "overlay": [card("s4", "as-ab-xpl", "反應腔爆炸圖", "型式示意", {"g1": G[0], "g2": G[1], "g3": G[2], "g4": G[3], "join": R}, at=at_off(X0, 10), until=at_off(R, 1), y=1150, h=220)]}
