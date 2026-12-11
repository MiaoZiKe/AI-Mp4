"""段 C＋D（s5–s8）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。ROWS 念稿照 script.md 定稿，不改字。
本段前綴：d（s5，x 500）、e（s6，x 600）、f（s7，x 700）、p（s8，x 800）；備用 q（x 900）。2D 卡 kind 一律 as-cd-*（src/components/three/asm/CD.tsx）。
介面（和段 A／B）：s5 開頭到 s5:stick-2 是段 A／B 的反應腔（組回後停住＋A 氣體從噴淋頭層流噴下＝念「先噴第一道氣體」），
  本段 s5 的站別窗與第一鏡從 ABEND＝"s5:stick-2" 起；s5 左上小標（zoom）照常在 voice-3 換。

時間設計（12-11 Andy 步調：鏡頭 ≥75 幀、同幕 ≤2 鏡〔s8 電路幕 props.pace 放寬 ≤3 鏡、每鏡 ≥60〕、標籤一次一張 ≥60 幀、每幕 ≤2 張、≤8 字、
  關鍵畫面停 ≥1.5 秒；動畫一律綁幕首／cue，不手填秒數）。下面凡是「依時間軸算」的幀數（格點逐格佔滿、快轉循環、標籤起訖）都由 _fr() 讀 timeline.json
  現算、寫成「幕:cue±幀」，配音後重跑 genscript 就跟著念稿走（沒有 timeline 時用無聲預設）。
  s5（站 d，一鏡 ABEND 起慢推）：A 閥燈亮、橙色細粒子由閥→歧管→進氣管→擴散氣室→噴淋頭 8 道層流（×3 並排）→晶圓→徑向往外→抽氣環→集氣管→蝶閥→幫浦；
     放大鏡：stick 起 12 個格點一格一格被 A 分子佔住（stick→full 平均分配），full 起整排亮一下、之後飄來的 A 分子碰到被佔的格子彈開、被往右帶走（＝自我限制）。
     標籤「自我限制」（full 前起、到 s6:start）。2D 卡 as-cd-pulse：A 閥開→黏上表面→位置佔滿→多的被抽走＋格點計數 n／12。
  s6（站 e，一鏡慢推）：start 起殘餘 A（橙）與副產物（淡黃）往兩側、往下被抽走；purge 起吹淨閥燈亮、灰藍層流把殘餘推出去（殘餘 purge+20 收完）；
     gasB 起 B 閥燈亮、青色層流（吹淨在 gasB−6 收掉：A、B 不同時在腔內，下面有檢查）；放大鏡 gasB+6 起青點落到 A 分子上，react 起 A 分子轉青、
     副產物往上被帶走，layer 起 A 分子消失、新的一層亮起＋上面重新長滿羥基。標籤「氮氣吹淨」→「水氣反應」。2D 卡 as-cd-purge。
  s7（站 f，一鏡）：start→cycle＝第一圈的最後一步（吹淨閥燈、灰藍掃過反應空間），cycle 起第 1 層亮一下＝一個循環；cycle+8 起快轉 4 圈
     （每圈 A→吹淨→B→吹淨 四步閥燈輪流亮、B 步結束時新的一層長上去；圈長由長到短＝越轉越快），最後一圈結束後停住 ≥1.5 秒（吹淨細流動）到換幕。
     2D 卡 as-cd-cycle：閥門時序圖（A／吹淨／B 三列 × 四步）、游標跟著同一份步驟時間走、循環計數器跳、「約 0.1 奈米／循環，示意」。
  s8（站 p，兩鏡）：鏡一（start）看加熱電路：heat 起電流點 電源＋→溫控器→加熱絲→回電源−、加熱絲亮、晶座 灰→暗紅→橙（示意色溫）、熱電偶回授（綠箭頭）；
     鏡二（rf−10）看射頻：B 閥開（青色層流＝B 步），rf 起產生器燈亮、同軸上正弦來回、迴路上電流點來回（交流）、匹配箱 C1／L／C2 亮；
     plasma 起兩極之間粉紫輝光＋細粒子（只在 B 步）。標籤「電熱撐溫度」→「射頻點亮電漿」。2D 卡 as-cd-circ。"""
import json
from kit import *

SEG = "cd"
PREFIX = ["d", "e", "f", "p", "q"]
ROWS = [
("s5", "pulseA", "先噴第一道氣體，分子黏上表面，位置佔滿了，就再也黏不上。",
 ["先噴第一道氣體", "分子黏上表面", "位置佔滿了", "就再也黏不上。"],
 ["First, the first gas is pulsed in;", "molecules stick to the surface;", "once every site is taken,", "no more can stick."],
 [("gasA", "第一道氣體", "hl"), ("stick", "黏上表面", "hl"), ("full", "佔滿", "hl"), ("stop", "黏不上", "hl")],
 ["自我限制", "前驅物"], ["Puurunen, J. Appl. Phys. 2005", "示意動畫"], 0.15, "A 脈衝"),
("s6", "purgeB", "接著用氮氣吹乾淨，再噴水氣，和表面反應，長出薄薄一層。",
 ["接著用氮氣吹乾淨", "再噴水氣", "和表面反應", "長出薄薄一層。"],
 ["Then nitrogen purges it clean,", "water vapor is pulsed in,", "reacts with the surface,", "and grows one thin layer."],
 [("purge", "氮氣", "hl"), ("gasB", "水氣", "hl"), ("react", "反應", "hl"), ("layer", "薄薄一層", "hl")],
 ["吹淨", "水氣"], ["Puurunen, J. Appl. Phys. 2005", "示意動畫"], 0.15, "吹淨＋B"),
("s7", "cycle", "再吹一次，算一個循環；要多厚，就重複幾遍。",
 ["再吹一次", "算一個循環", "要多厚", "就重複幾遍。"],
 ["Purge once more:", "that's one cycle;", "for more thickness,", "just repeat it."],
 [("purge2", "再吹一次", "hl"), ("cycle", "一個循環", "hl"), ("thick", "多厚", "hl"), ("rep", "重複", "hl")],
 ["循環", "閥門時序"], ["Puurunen, J. Appl. Phys. 2005", "示意動畫"], 0.15, "一個循環"),
("s8", "heatRf", "晶座底下靠電熱撐住溫度；有些步驟還會打開射頻，點亮電漿，低溫也能反應。",
 ["晶座底下靠電熱", "撐住溫度", "有些步驟還會打開射頻", "點亮電漿", "低溫也能反應。"],
 ["Electric heaters under the susceptor", "hold the temperature;", "some steps also switch on RF", "to light a plasma,", "so it reacts even at low temperature."],
 [("heat", "電熱", "hl"), ("rf", "射頻", "hl"), ("plasma", "電漿", "hl"), ("low", "低溫", "hl")],
 ["加熱", "電漿"], ["Jyväskylä 大學論文（電漿輔助原子層沉積）", "示意動畫"], 0.15, "加熱＋電漿"),
]

ABEND = "s5:stick+20"   # 段 A／B 的反應腔停到這一幀（見檔頭「介面」）
STA = {"d": [(ABEND, "s6:start")], "e": [("s6:start", "s7:start")], "f": [("s7:start", "s8:start")], "p": [("s8:start", "s9:start")]}
D_, E_, F_, P_ = INFO["D"], INFO["E"], INFO["F"], INFO["P"]

# ── 依時間軸算幀（有 timeline.json 就照實際幀數；沒有就用無聲預設 dflt）──
_TL = None
def _fr(a):
    global _TL
    if _TL is None:
        p = os.path.join(HERE, "timeline.json")
        _TL = {x["id"]: x for x in json.load(open(p))["scenes"]} if os.path.exists(p) else {}
    sid, rest = a.split(":"); m = re.match(r"([A-Za-z0-9]+?)([+-]\d+)?$", rest); t = _TL.get(sid)
    if not t: return None
    b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["voiceEndFrame"]}.get(m.group(1))
    if b is None: b = next((c["frame"] for c in t["cues"] if c["id"] == m.group(1)), None)
    return None if b is None else b + int(m.group(2) or 0)
def gap(a, b, dflt):   # a→b 幾幀
    fa, fb = _fr(a), _fr(b)
    return fb - fa if fa is not None and fb is not None else dflt
def cam(env, dflt):   # 鏡位（x, y, d, 仰角）；可用環境變數試，預設即定案
    v = os.environ.get(env)
    return tuple(float(x) for x in v.split(",")) if v else dflt
W = [540, 330]   # 標籤位置（頁首下方）
def lab2(sid, a, nxt, t1, t2, p1, p2, en1, en2, xy1=W, xy2=W):
    """一幕兩張標籤：第一張 a→（第二張起點 b），第二張 b→下一幕首；b 取 a 後 ≥62 幀、且離幕尾 ≥62 幀（依時間軸）"""
    s0, s1 = f"{sid}:start", f"{nxt}:start"
    aa = a if ":" in a else f"{sid}:{a}"
    n = gap(s0, s1, 160); ao = gap(s0, aa, 4); want = gap(s0, t1, ao + 64)
    b = max(ao + 62, min(want, n - 66))
    return [lab(p1, t2[0], en1, "amber", a, f"{sid}:start+{b}", xy=xy1), lab(p2, t2[1], en2, "amber", f"{sid}:start+{b + 4}", s1, xy=xy2)]

P = {}
# ═════ s5 A 脈衝（站 d）═════
ST, FU, SP = "s5:stick", "s5:full", "s5:stop"
D1, D2 = cam("CD_D1", (D_["X"] - 0.2, 4.45, 35.0, 5)), cam("CD_D2", (D_["X"] - 0.2, 4.45, 34.0, 5))
NS = 12   # 放大鏡格點數（r2：一排 12 格，和 2D 卡計數一致）
nfill = max(NS, gap(ST, FU, 37))
FILL = [at_off(ST, 1 + round(i * (nfill - 3) / (NS - 1))) for i in range(NS)]
for i in range(NS): pop(f"dS{i}", FILL[i], 2)
# 氣體分段開跑（r2：每段等上一段第一顆到了才跑＝先經晶圓再到排氣）；info 裡是 [動作 id, 延遲幀]
def gas(lst, at, until, ramp=4): return [run(i, at_off(at, d), until, ramp=ramp) for i, d in lst]
n5 = gap(ABEND, "s6:start", 116)
LA5 = 2   # 站 d 一出現就掛（頁首不空）；到 s6:start
gasA = gas(D_["gas"], at_off(ABEND, -110), "s6:start", ramp=3)   # 提早 110 幀開跑（站 d 在畫面外）＝切進來時整條氣路已滿是層流（A 從 gasA 起就在噴，接段 A／B）
P["s5"] = {"zoom": [{"to": "pulseA", "at": C, "dur": 1}],
 "shot": cut_drift(ABEND, D1, D2, max(60, n5 - 6)),
 "run": gasA + [run(f"dIn{i}", ABEND, at_off(FU, 2), ramp=4) for i in range(6)]
        + [run(f"dBo{i}", at_off(FU, 1), "s6:start", ramp=4) for i in range(6)]
        + [run("dFullHi", at_off(FU, 1), at_off(FU, 24), ramp=6)],
 "labels": [lab("dMag", "自我限制", "Self-limiting", "amber", at_off(ABEND, LA5), "s6:start", xy=W)],
 "overlay": [card("s5", "as-cd-pulse", "A 脈衝：表面格點", "示意", {"open": ABEND, "stick": ST, "f0": FILL[0], "f1": FILL[-1], "full": FU, "stop": SP},
                  at=ABEND, until="s6:start", y=1216, h=180)]}

# ═════ s6 吹淨＋B（站 e）═════
PU, GB, RE, LY = "s6:purge", "s6:gasB", "s6:react", "s6:layer"
E1, E2 = cam("CD_E1", (E_["X"] - 0.2, 4.45, 35.0, 5)), cam("CD_E2", (E_["X"] - 0.2, 4.45, 34.0, 5))
n6 = gap("s6:start", "s7:start", 168)
pg = gap(PU, GB, 43)
RES_END = at_off(PU, min(20, max(6, pg - 22)))          # 殘餘 A 收完（ramp 8）
PG_END = at_off(GB, -6)                                  # 吹淨收掉（ramp 4），B 才進
if gap(RES_END, GB, 23) < 12: print(f"✖ s6：殘餘 A 收完到 B 進腔只剩 {gap(RES_END, GB, 23)} 幀（A、B 不得同時在腔內）")
pop("eNew", LY, 4); gone("eAll", at_off(LY, 3), 2)
P["s6"] = {"zoom": [{"to": "purgeB", "at": C, "dur": 1}],
 "shot": cut_drift("start", E1, E2, max(60, n6 - 6)),
 "run": [run(i, "start-30", RES_END, ramp=8) for i in E_["res"]]
        + gas(E_["purge"], at_off(PU, -2), PG_END)
        + gas(E_["gasB"], GB, "s7:start")
        + [run(f"eBin{i}", at_off(GB, 6), LY, ramp=4) for i in range(6)]
        + [run(f"eBy{i}", RE, "s7:start", ramp=6) for i in range(6)]
        + [run("eAllHi", at_off(RE, -2), at_off(LY, 3), ramp=4), run("eNewHi", LY, "s7:start", ramp=4)],
 "labels": lab2("s6", "start+4", "s7", GB, ("氮氣吹淨", "水氣反應"), "eMag", "eMag", "Nitrogen purge", "Water vapor reacts"),
 "overlay": [card("s6", "as-cd-purge", "吹淨，再換 B", "示意", {"purge": PU, "res": RES_END, "pgEnd": PG_END, "gasB": GB, "react": RE, "lay": LY},
                  at="start+2", until="s7:start", y=1216, h=180)]}

# ═════ s7 一個循環（站 f）：快轉 4 圈、膜一層一層疊 ═════
CY, RP = "s7:cycle", "s7:rep"
F1, F2 = cam("CD_F1", (F_["X"], 4.0, 27.0, 5)), cam("CD_F2", (F_["X"], 4.0, 26.2, 5))
n7 = gap("s7:start", "s8:start", 131); cy = gap("s7:start", CY, 36)
NX = F_["NL"] - 1                                         # 快轉幾圈（第 1 層是 s6 長的）
F0 = cy + 8; HOLD = 48; span = max(6 * NX, n7 - HOLD - F0)   # 快轉區間；最後停 ≥HOLD 幀（關鍵畫面停 1.5 秒）
wts = [12, 10, 8, 7][:NX]; ln = [max(6, round(span * w / sum(wts))) for w in wts]
cyc, a = [], F0
for L_ in ln: cyc.append((a, a + L_)); a += L_
s7 = lambda n: f"s7:start+{n}"
run7, t7 = [run("fPg" + str(i), "start-30", CY, ramp=4) for i in range(F_["NS"])] + [run("fLpP", "start", CY, ramp=2), run("fL0Hi", CY, at_off(CY, 24), ramp=6)], {"c0a": "s7:start", "c0b": CY}
for k, (a, b) in enumerate(cyc):
    q = [a + round((b - a) * j / 4) for j in range(5)]
    run7 += [run("fLpA", s7(q[0]), s7(q[1]), ramp=1), run("fLpP", s7(q[1]), s7(q[2]), ramp=1), run("fLpB", s7(q[2]), s7(q[3]), ramp=1), run("fLpP", s7(q[3]), s7(q[4]), ramp=1),
             run(f"fL{k + 1}Hi", s7(q[3]), s7(min(q[3] + 14, n7 - 2)), ramp=3)]
    pop(f"fL{k + 1}", s7(q[3]), 2)
    t7[f"c{k + 1}a"], t7[f"c{k + 1}b"] = s7(a), s7(b)
END7 = cyc[-1][1]
run7 += [run("fPg" + str(i), s7(END7), "s8:start", ramp=6) for i in range(F_["NS"])] + [run("fLpP", s7(END7), "s8:start", ramp=2)]
P["s7"] = {"zoom": [{"to": "cycle", "at": C, "dur": 1}],
 "shot": cut_drift("start", F1, F2, max(60, n7 - 6)),
 "run": run7,
 "labels": lab2("s7", "start+2", "s8", at_off(CY, 10), ("一個循環", "一層層疊高"), "fVlv", "fFilm", "One cycle", "Layer upon layer", xy2=[700, 330]),
 "overlay": [card("s7", "as-cd-cycle", "閥門時序：一個循環＝四步", "示意", t7, at="start+2", until="s8:start", y=1096, h=300)]}

# ═════ s8 加熱＋射頻（站 p，兩鏡）═════
HE, RF, PL, LO = "s8:heat", "s8:rf", "s8:plasma", "s8:low"
P1, P1b = cam("CD_P1", (P_["X"] - 0.6, 4.5, 38.0, 5)), cam("CD_P1b", (P_["X"] - 0.6, 4.5, 37.2, 5))
P2, P2b = cam("CD_P2", (P_["X"] - 0.6, 5.6, 21.0, 6)), cam("CD_P2b", (P_["X"] - 0.6, 5.6, 20.2, 6))
n8 = gap("s8:start", "s9:start", 218); rf = gap("s8:start", RF, 123)
SH2 = max(75, min(rf - 10, n8 - 75))
pop("pPl", PL, 4)
P["s8"] = {"zoom": [{"to": "heatRf", "at": C, "dur": 1}],
 "shot": cut_drift("start", P1, P1b, max(60, n8 - 6)),
 "run": [run("pHc", at_off(HE, -4), "s9:start", ramp=6), run("pHc2", at_off(HE, -4), "s9:start", ramp=6), run("pZigHi", HE, "s9:start", ramp=8),
         run("pCtlHi", at_off(HE, -6), "s9:start", ramp=4), run("pWarm", at_off(HE, 6), at_off(HE, 44), ramp=14), run("pHot", at_off(HE, 34), "s9:start", ramp=16),
         run("pTcF", at_off(HE, 18), "s9:start", ramp=6)]
        + gas(P_["gasB"], at_off(RF, -8), "s9:start")
        + [run("pGenOn", RF, "s9:start", ramp=3), run("pWave", at_off(RF, 2), "s9:start", ramp=6), run("pAc1", at_off(RF, 2), "s9:start", ramp=6),
           run("pAc2", at_off(RF, 2), "s9:start", ramp=6), run("pMatchHi", at_off(RF, 4), "s9:start", ramp=6),
           run("pGlowHi", PL, "s9:start", ramp=6)] + [run(f"pPf{i}", PL, "s9:start", ramp=6) for i in range(P_["NP"])],
 "labels": lab2("s8", "start+4", "s9", RF, ("電熱撐溫度", "射頻點亮電漿"), "pSus", "pPlas", "Electric heating", "RF lights the plasma", xy1=[700, 330], xy2=[790, 330]),
 "overlay": [card("s8", "as-cd-circ", "加熱與射頻：電路圖", "示意", {"heat": HE, "tc": at_off(HE, 18), "rf": RF, "match": at_off(RF, 4), "plasma": PL, "low": LO},
                  at="start+2", until="s9:start", y=1156, h=240)]}
