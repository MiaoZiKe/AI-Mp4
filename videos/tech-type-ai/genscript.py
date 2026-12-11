"""tech-type-ai 腳本產生器：python3 videos/tech-type-ai/genscript.py → script.json＋_tts.txt（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 種類系列第 2 集「AI 為什麼用顯示卡晶片」。寫法照 tech-ic-bringup/genscript.py（IC-8）。
念稿單一來源：script.md（一字不改）。步調 v8。A–F 段（s1–s11＋片尾卡）已做。"""
import json, re, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-type-ai"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.55"))
SPEED = float(os.environ.get("TECH_SPEED", "5.20" if os.environ.get("PACE_PROFILE", "v8") == "v8" else "4.70"))
FOREIGN = set()
S = [
("s1", "hook", "上一集是手機大腦，AI 為何用顯示卡？",
 ["上一集是手機大腦", "AI 為何用顯示卡？"],
 ["Last episode: the phone's brain.", "Why does AI use graphics cards?"],
 [("prev", "上一集", "hl"), ("phone", "手機大腦", "hl"), ("gpu", "顯示卡", "hl")],
 ["顯示卡", "AI"], [], 0.0),
("s2", "mac", "AI 算的不難，是多：一次要做成千上萬個乘法加法。",
 ["AI 算的不難", "是多：一次要做", "成千上萬個乘法加法。"],
 ["AI math isn't hard,", "there's just a lot: at once,", "tens of thousands of multiply-adds."],
 [("easy", "不難", "hl"), ("many", "是多", "hl"), ("tenk", "成千上萬", "hl"), ("mul", "乘法", "hl"), ("add", "加法", "hl")],
 ["乘加", "矩陣"], ["research.md（乘加為主）", "示意動畫"], 0.15),
("s3", "cpu", "一般處理器像幾位教授，什麼難題都會，但一次只能解幾題；",
 ["一般處理器", "像幾位教授", "什麼難題都會", "但一次只能解幾題；"],
 ["A regular processor is like a few professors:", "they can solve anything,", "any hard problem,", "but only a few at a time;"],
 [("cpu", "一般處理器", "hl"), ("prof", "幾位教授", "hl"), ("hard", "難題都會", "hl"), ("few", "只能解幾題", "hl")],
 ["處理器", "教授"], ["research.md", "示意動畫"], 0.15),
("s4", "gpu", "顯示卡晶片像一操場的小學生，只會簡單算術，但同時開工。",
 ["顯示卡晶片", "像一操場的小學生", "只會簡單算術", "但同時開工。"],
 ["A graphics chip", "is like a playground of kids:", "they only know simple math,", "but they all start at once."],
 [("gpu", "顯示卡晶片", "hl"), ("kids", "小學生", "hl"), ("simple", "簡單算術", "hl"), ("all", "同時開工", "hl")],
 ["小學生", "同時"], ["research.md", "示意動畫"], 0.15),
("s5", "par", "AI 剛好就是大量簡單算術，交給小學生快得多。",
 ["AI 剛好就是", "大量簡單算術", "交給小學生", "快得多。"],
 ["AI happens to be", "lots of simple math,", "so hand it to the kids:", "much faster."],
 [("ai", "剛好就是", "hl"), ("lots", "大量簡單算術", "hl"), ("kids", "交給小學生", "hl"), ("fast", "快得多", "hl")],
 ["平行", "快"], ["示意動畫"], 0.15),
("s6", "pkg", "算得快，資料也要餵得進來，所以旁邊疊著高頻寬記憶體，封在同一塊底座上。",
 ["算得快", "資料也要餵得進來", "所以旁邊疊著", "高頻寬記憶體", "封在同一塊底座上。"],
 ["Fast math", "needs data fed in,", "so beside it are stacks of", "high-bandwidth memory,", "sealed on the same base."],
 [("feed", "餵得進來", "hl"), ("hbm", "高頻寬記憶體", "hl"), ("base", "同一塊底座", "hl")],
 ["記憶體", "封裝"], ["research.md", "示意動畫"], 0.15),
("s7", "pwr", "這麼多人同時算，吃電又燙，要粗壯的供電，還要用液體把熱帶走。",
 ["這麼多人同時算", "吃電又燙", "要粗壯的供電", "還要用液體把熱帶走。"],
 ["So many working at once", "eat power and run hot:", "they need heavy power delivery", "and liquid to carry heat away."],
 [("hot", "吃電又燙", "hl"), ("power", "粗壯的供電", "hl"), ("water", "用液體把熱帶走", "hl")],
 ["供電", "液體"], ["research.md", "示意動畫"], 0.15),
("s8", "asic", "有些雲端服務商乾脆量身訂做，只做 AI 的晶片，針對自己的用途設計。",
 ["有些雲端服務商", "乾脆量身訂做", "只做 AI 的晶片", "針對自己的用途設計。"],
 ["Some cloud providers", "simply go custom:", "chips only for AI,", "designed for their own use."],
 [("cloud", "雲端服務商", "hl"), ("custom", "量身訂做", "hl"), ("only", "只做 AI 的晶片", "hl"), ("own", "自己的用途", "hl")],
 ["量身訂做", "雲端服務商"], ["research.md", "示意動畫"], 0.15),
("s9", "tw", "台灣的創意電子、世芯，就提供這類晶片的設計服務。",
 ["台灣的創意電子、世芯", "就提供這類晶片的", "設計服務。"],
 ["Taiwan's GUC and Alchip", "offer design services", "for chips like these."],
 [("guc", "創意電子", "co+hl"), ("alchip", "世芯", "co+hl"), ("svc", "設計服務", "hl")],
 ["設計服務"], ["公司官網", "媒體報導"], 0.15),
("s10", "tease", "可是幾千顆晶片同時搶電，電壓怎麼穩住？",
 ["可是幾千顆晶片", "同時搶電", "電壓怎麼穩住？"],
 ["But with thousands of chips", "grabbing power at once,", "how does the voltage stay steady?"],
 [("k", "幾千顆晶片", "hl"), ("grab", "同時搶電", "hl"), ("volt", "電壓怎麼穩住", "hl")],
 ["電壓", "穩壓"], ["示意動畫"], 0.15),
("s11", "cta", "留言「AI晶片」，我把完整解說傳給你。下一集，看電源晶片。",
 ["留言「AI晶片」", "我把完整解說傳給你。", "下一集", "看電源晶片。"],
 ["Comment \"AI chip\"", "and I'll send the full explainer.", "Next episode:", "power chips."],
 [("kw", "AI晶片", "hl"), ("send", "完整解說", "hl"), ("next", "下一集", "hl"), ("pmic", "電源晶片", "hl")],
 ["AI晶片", "電源晶片"], [], 0.15),
]

SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")   # 大寫字母拆開念
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "冠軍", "第一名", "市占", "排名", "倍", "最省電", "更省電", "輝達", "NVIDIA"]
# 12-11 美編退件：出處列原本寫內部檔名「research.md」→ 改真實來源短名（依 research.md 查證來源；validate 擋 .md／.json／research／下一集）
SRCFIX = {"s2": ["NVIDIA 技術文件", "示意動畫"], "s3": ["NVIDIA 技術文件", "示意動畫"], "s4": ["NVIDIA 技術文件", "示意動畫"], "s5": ["NVIDIA 技術文件", "示意動畫"],
          "s6": ["台積電官網", "示意動畫"], "s7": ["Vertiv、TI 技術文件", "示意動畫"], "s8": ["IEEE", "示意動畫"]}
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    src = SRCFIX.get(sid, src)
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」、]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；：「」、]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1].replace(" ", "") in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    dur = round(head + nch / SPEED + HOLD_SEC, 2)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(z.replace("、", " ") for z in zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [dict({"id": a, "text": b}, **({"hl": True} if "hl" in f.split("+") else {}), **({"co": True} if "co" in f.split("+") else {})) for a, b, f in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": HOLD_SEC}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = HOLD_SEC
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "接上集：手機的大腦", "title": "AI 為何用顯示卡？", "size": 96, "top": 150}
TRAIL = ["乘加、平行、顯示卡", "小核心同時開工"]
for b in BAN + ["下一集", "接著看"]: assert all(b not in t for t in TRAIL), ("片尾禁用字", b)
END = f"s{len(S) + 1}"
# F 段：片尾卡 3.2→3.8 秒＋打字每字 3 幀、第 52 幀開始（＝「下一集」橫條出現那幀）→ 第 94 幀「已傳給你 ✓」完整出現、停 0.67 秒；noMark＝拿掉右下重複的開口圈浮水印（IC-8 r3 退件：被泡泡壓邊）；replyCenter＝「已傳給你 ✓」置中（靠左會壓到左下角框線）
scenes.append({"id": END, "beat": "end", "silent": True, "durationSec": 3.8, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"kicker": "下一集", "next": "電源晶片", "trail": TRAIL, "comment": "AI晶片", "bubble": True, "bubbleAt": 52, "typeStep": 3, "noMark": True, "replyCenter": True, "headLogoFade": True, "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-ic-bringup）═════
FAR = f"{END}:start+400"
T0 = "s1:start-40"
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def run(i, at, until=None, ramp=int(os.environ.get("TECH_RAMP", "12")), **kw):
    assert i in MODEL["actions"], ("沒有這個動作", i)
    d = {"id": i, "at": at, "ramp": ramp}
    if until: d["until"] = until
    d.update(kw); return d
def lab(part, text, en, color, at, until, xy=None, **kw):
    assert part in MODEL["anchors"], ("沒有這個錨點", part)
    d = {"part": part, "text": text, "en": en, "color": color, "at": at, "until": until, "cut": True}
    if xy: d["xy"] = xy
    d.update(kw); return d
# 12-11 Andy 步調：一幕 ≤2 鏡、每鏡 ≥2.5 秒；切鏡（dur 1）＋2 幀後接一段長慢推＝同一鏡（layout-check「步調」量法）
def cut_drift(at, a, b, dur):
    return [shot(at, *a, 1), shot(at_off(at, 2), *b, dur)]
def shot(at, x, y, d, elev, dur=30):
    return {"at": at, "dur": dur, "x": round(x, 3), "y": round(y, 3), "d": round(d, 3), "elev": elev}
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
def hid(lay, a, b, dur=1, o=0):
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
def sec(kind, at, until, title, tag, t=None, y=1066, h=330, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
VIS = []
def arrive(lay, at, dur, rebound=0.06, **off):   # 片頭就在 off 位移處，沿直線移到定位（緩起緩停＋輕微回彈）
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    VIS.append(dict({"layer": lay, "at": T0, "until": at, "dur": dur}, **off))
    if rebound:
        k = {a: (rebound if v > 0 else -rebound) for a, v in off.items()}
        VIS.append(dict({"layer": lay, "at": at_off(at, dur - 1), "until": at_off(at, dur + 2), "dur": 3}, **k))
def move(lay, at, dur, **off): VIS.append(dict({"layer": lay, "at": at, "until": FAR, "dur": dur}, **off))   # 累加位移（停在新位置）
def pop(lay, at, dur=6): VIS.append(hid(lay, T0, at, dur))
def gone(lay, at, dur=1): VIS.append(hid(lay, at, FAR, dur))
def swap(lay, at, until, dur=1): VIS.append(hid(lay, at, until, dur))
C = "voice-3"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, at=C, until=None, **kw): return sec(kind, at, until or nxt(sid), title, tag, t, cut=True, **{"y": 1096, "h": 300, **kw})

# ── 站別時間窗：k＝s1、y＝s10（機房冷熱通道）、r 另含 s11（加速卡供電區＝下一集電源晶片）、x＝s8 前段（機櫃間光纖）、w＝s8 後段＋s9（訂製晶粒→設計稿）、r／u＝s6、r＋v＝s7、m＝s2、n＝s3、p＝s4、q＝s5 ──
# 12-11 步調：x 光纖鏡頭到 custom+17（v3 配音 custom 離幕首 59 幀 → 76 幀 ≥2.5 秒）（≥2.5 秒）；3D 在 custom+18 換站（hid 漸變 1 幀），2D 卡同幀換；r→u 在 s7:start-122、r→v 在 s8:start-60
STA = {"k": [(T0, "s2:start")], "y": [("s10:start", "s11:start")], "x": [("s8:start", "s8:custom+17")], "w": [("s8:custom+17", "s10:start")], "m": [("s2:start", "s3:start")], "n": [("s3:start", "s4:start")], "p": [("s4:start", "s5:start")], "q": [("s5:start", "s6:start")],
       "r": [("s6:start", "s7:start-122"), ("s7:start", "s8:start-60"), ("s11:start", FAR)], "u": [("s7:start-122", "s7:start")], "v": [("s8:start-60", "s8:start")]}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a_, b_ in wins:
                if a_ != T0: VIS.append(hid(l, prev, a_, 1))
                prev = b_
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))
P = {}
K, MM, N, PP, Q = INFO["K"], INFO["M"], INFO["N"], INFO["P"], INFO["Q"]

# ═════ A 段 s1：第 0 幀就有主視覺＋大字；手機晶片從前方縮到左上、顯示卡從右滑入、風扇已在轉 ═════
arrive("kPhone", "s1:start-12", 30, rebound=0, dx=3.6, dy=-4.6, dz=5.0)
arrive("kCard", "s1:start-16", 30, dx=10.0)
FAN = lambda at, until: [run("kFanSpinL", at, until, ramp=1), run("kFanSpinR", at, until, ramp=1), run("kAirInL", at, until, ramp=1), run("kAirInR", at, until, ramp=1), run("kAirOutL", at, until, ramp=1), run("kAirOutR", at, until, ramp=1)]
KXc, KYc = K["CX"] - 1.0, K["CY"] + 2.4
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": cut_drift("start-30", (KXc + 1.0, KYc - 0.6, 49.0, 10), (KXc + 0.9, KYc - 0.65, 47.5, 12), 150),   # 12-11 步調：原 3 鏡（最短 0.67 秒）→ 1 鏡慢推
 "run": FAN("start-30", "s2:start") + [run("kSocGlow", "start-30", "s2:start", ramp=1), run("kSocBeat", "gpu-8", "s2:start", ramp=3), run("kAirFanL", "gpu-10", "s2:start", ramp=8), run("kAirFanR", "gpu-10", "s2:start", ramp=8)],   # CHK r1：f75 起冷風展開到整個扇面＋晶片脈衝
 "labels": [lab("kFan", "風扇吹過散熱鰭片", "Fans push air through the fins", "blue", "phone", "s1:end-2", xy=[660, 520])],
 "overlay": []}

# ═════ B 段 s2：矩陣相乘，每拍亮 A 一列＋B 一行、C 一格；下方乘加單元電路圖同一拍跑一格；念到「成千上萬」拉遠成上萬格 ═════
# CHK r1：一格 C＝A 一列×B 一行＝4 次乘加。C(0,0) 每拍 12 幀慢慢跑、C(0,1) 每拍 6 幀，其後每格 4 幀（每拍 1 幀，拉遠時快轉）；第 4 拍做完才寫入 C
BEATS, WRITES = [], []
for c in range(16):
    st = 4 + 12 * 4 if c == 1 else 76 + 4 * (c - 2) if c >= 2 else 4
    step = 12 if c == 0 else 6 if c == 1 else 1
    BEATS += [f"start+{st + step * k}" for k in range(4)]; WRITES.append(f"start+{st + step * 4}")
runs2 = []
for c in range(16):
    i, j = divmod(c, 4)
    if c < 2:
        for k in range(4):
            b = 4 * c + k; runs2.append(run(f"mPair{i}{j}{k}", BEATS[b], BEATS[b + 1] if b + 1 < len(BEATS) else WRITES[c], ramp=2))
    else: runs2.append(run(f"mHit{i}{j}", BEATS[4 * c], WRITES[c], ramp=1))
    runs2.append(run(f"mC{i}{j}On", WRITES[c], "s3:start", ramp=3))
pop("mGrid", "s2:tenk-6", 14)
MX_, MY_ = MM["X"], MM["Y"]
P["s2"] = {"zoom": [{"to": "mac", "at": "start+2", "dur": 1}],   # 12-11：鉤子大字在轉場中先退（hookOut＝本 zoom），標籤接上不留頁首空白
 "shot": cut_drift("start", (MX_, MY_ - 0.5, 44.5, 4), (MX_ + 1.0, MY_ - 3.95, 67.5, 9), 130),   # 12-11 步調：原 4 鏡 → 1 鏡（近景切入，整幕慢拉遠到上萬格）
 "run": runs2 + [run("mGridGlowA", "tenk", "s3:start"), run("mGridGlowB", "tenk+6", "s3:start")],
 "labels": [lab("mC", "一格＝一串乘加", "One cell = a chain of multiply-adds", "amber", "start+10", "tenk-6", xy=[540, 330])],
 "overlay": [card("s2", "ta-mac", "乘加單元電路圖", "示意", dict({"t0": "start"}, **{f"b{k}": v for k, v in enumerate(BEATS)}, **{f"w{k}": v for k, v in enumerate(WRITES)}, mul="mul", add="add", tenk="tenk"), at="start", until="s3:start+1")]}

# ═════ s3：CPU 晶粒，少數大核心；題目卡排隊一張張進，進一張亮一個核心 ═════
NX_ = N["X"]; NB = [f"s3:start+{8 + 16 * b}" for b in range(N["NQ"])]   # 位移寫在 s1 的 props.shift，一律帶幕名
runs3 = []
for q in range(N["NQ"]):
    for b in range(q + 1): move(f"nQ{q}", NB[b], 10, dz=-N["NQS"])
    swap(f"nQ{q}", at_off(NB[q], 9), FAR, 4)
    runs3.append(run(f"{N['CORES'][q % 8]}Glow", at_off(NB[q], 10), at_off(NB[q], 40), ramp=4))
gone("nProfArmUp", T0)   # 教授不舉手（只有放下的手）
P["s3"] = {"zoom": [{"to": "cpu", "at": C, "dur": 1}],
 "shot": cut_drift("start", (NX_, 2.1, 54.0, 44), (NX_ + 0.5, 1.2, 53.3, 43), 140),
 "run": runs3,
 "labels": [lab("nCore", "大核心＝幾位教授", "Big cores = a few professors", "amber", "cpu-4", "hard+2", xy=[540, 330]),   # 12-11 步調：每幕 ≤2 張、每張 ≥2 秒
            lab("nQueue", "題目一張張排隊進", "Problems queue one by one", "amber", "hard+4", "s4:start+2", xy=[540, 1280])],
 "overlay": []}

# ═════ s4：GPU 晶粒，上千小核心；操場小學生舉手與核心同步亮 ═════
PX_ = PP["X"]
# 舉手：核心 pulse 1 Hz（run 起算第 7–22 幀最亮）→ 同一窗內 ArmUp 顯示、ArmDn 隱藏，其餘時間相反
# CHK r1：波浪式——第 g 排（後→前）與第 g 組核心晚 g×4 幀；核心 pulse 1 Hz（run 起算第 7–22 幀最亮）＝該排舉手窗
WAVE = 4
for g in range(5):
    g0 = at_off("s4:all-10", g * WAVE); prev = T0
    for k in range(8):
        a, b = at_off(g0, 30 * k + 7), at_off(g0, 30 * k + 22)
        VIS.append(hid(f"pKid{g}ArmUp", prev, a, 2)); VIS.append(hid(f"pKid{g}ArmDn", a, b, 2)); prev = b
    VIS.append(hid(f"pKid{g}ArmUp", prev, FAR, 2))
P["s4"] = {"zoom": [{"to": "gpu", "at": C, "dur": 1}],
 "shot": cut_drift("start", (PX_, 1.2, 64.0, 44), (PX_ + 0.1, 1.4, 62.8, 45), 150),
 "run": [run(f"pCoreGlow{g}", at_off("all-10", g * WAVE), "s5:start", ramp=1) for g in range(5)],
 "labels": [lab("pDie", "上千核心＝小學生", "Thousands of cores = kids", "amber", "gpu+6", "all-24", xy=[540, 330]),
            lab("pKidB", "舉手＝同時開工", "Hands up = all start", "amber", "all-22", "s5:start+10", xy=[700, 330])],
 "overlay": []}

# ═════ s5：同一批題目，左排隊慢慢做、右一次清空（無數字）═════
QL_ = Q["QL"]; QB = [f"s5:start+{10 + 18 * b}" for b in range(7)]
runs5 = []
for q, at in enumerate(QB):
    for b in range(q + 1): move(f"qQ{q}", QB[b], 8, dz=-Q["QQS"])
    swap(f"qQ{q}", at_off(at, 7), FAR, 3)
    runs5.append(run(f"qCore{q % 4}Glow", at_off(at, 8), at_off(at, 22), ramp=3))
    pop(f"qPL{q}", at_off(at, 9), 4)
for q in range(7, 10): pop(f"qPL{q}", FAR, 1)
swap("qPile", "s5:kids+5", FAR, 4)
pop("qSweep", "s5:kids-1", 2); move("qSweep", "s5:kids", 14, dx=7.6); gone("qSweep", "s5:kids+16", 3)   # CHK r1：一次清空＝光帶橫掃
for s in range(10): pop(f"qPR{s}", at_off("s5:kids", 2 + s), 3)
P["s5"] = {"zoom": [{"to": "par", "at": C, "dur": 1}],
 "shot": cut_drift("start", (Q["X"], 3.6, 39.5, 62), (Q["X"] + 0.05, 3.6, 39.2, 63), 120),
 "run": runs5 + [run("qCoreGlow", "kids", "s6:start", ramp=3)],
 "labels": [lab("qL", "排隊，一題一題做", "Queued, one at a time", "amber", "start+12", "kids-8", xy=[540, 330]), lab("qR", "一次全部做完", "All done at once", "amber", "kids-6", "s6:start+12", xy=[540, 330])],
 "overlay": []}

# ═════ C 段 s6：加速卡爆炸（r）→ 2.5D 封裝爆炸（u）→ 組回 → 資料 HBM 底層邏輯晶粒⇄中介層走線⇄運算晶粒 ═════
# C r1 改：標名 9 件分 3 組（組一 加速卡 4 件；組二 封裝上層 2 件；組三 底座 3 件）；每組名字出現後留到幕尾（≥1.5 秒），組內逐件亮、每件 ≥0.6 秒（18 幀）；
#   零件表亮哪件，3D 該件同幀描邊（rOl／uOl 層）＋亮光；3 張 HUD 標籤各 ≥1.5 秒、一次一張、同一色（琥珀，照 B 段），標籤講的件＝當時亮的件。
# 時間（start＝s6 第 0 幀 708；feed@753、hbm@811、base@857）：
#   r：start+2 拆開 → 散熱組 start、封裝模組 start+18、背板 start+36、電路板＋供電 feed+9（＝供電標籤 feed+9～hbm-4，到切換）→ feed+17 組回、feed+28 推近、feed+38 起實心合體靜止 ≥0.5 秒 → hbm-2 切到封裝放大
#   u：hbm-2 拆開 → 運算晶粒 hbm-2、HBM 疊層 hbm+16（hbm+14 起 8 層分開、base-12 收回）→（組二標籤 hbm-2～base-3）→ base-1 組回（base+13 起實心合體到幕尾）
#      → 組三：矽中介層 base-3、載板 base+15、錫球 base+33（組三標籤 base-1～幕尾）；標籤之間空 2 幀（淡出淡入不重疊）→ base+16 起資料光點成束雙向、核心由兩側往中間亮
R_, U_, OLM = INFO["R"], INFO["U"], INFO["OL"]
# 12-11 Andy 步調（「步調過快 沒時間停留讓觀眾好好看」）：s6 改成 3 組、每組名字＋3D 高亮 ≥2 秒、組內同時亮；2 鏡（每鏡 ≥2 秒）、2 張標籤；
#   r（組一 加速卡）start→RSW：start+2 拆開、拆開後停到切換（不在畫面上組回，s7 回到同一張卡已是組好的）；
#   u：RSW 拆開（組二 封裝上層：運算晶粒＋HBM 同時亮）→ GC（組三 底座：中介層＋載板＋錫球同時亮）→ GC+8 組回、完整合體停 ≥1 秒 → 資料光點。
#   HBM 逐層分開（第二層動畫）拿掉。組二、組三各 60 幀，綁在 s7:start 往前算（換幕前一定放得下）。
RSW = "s7:start-122"   # r→u 切換（＝組二開始）
GC = "s7:start-60"     # 組三開始
S6V = []   # 本幕位移（之後複製給描邊層）
RD = {"rPcb": 4, "rPkg": 3, "rLid": 2, "rTim": 1, "rCold": 0}
for lay, d_ in R_["RXP"].items():
    # 12-11 r2（六點③ 組回要看得到）：start 起拆開（8 幀、每層晚 1 幀）→ RSW−32 起由下往上組回（10 幀）→ 約 RSW−18 實心合體，停 ≥0.5 秒才切封裝；
    #   組回的同時鏡頭推向封裝模組（同一鏡，不另佔時間）
    S6V.append({"layer": lay, "at": f"s6:start+{RD[lay]}", "until": at_off(RSW, -32 + (4 - RD[lay])), "dur": 8, "dy": d_})
UXK = float(os.environ.get("UXK", "0.7"))   # 12-11 步調：封裝拆開距離 ×0.7（拆開與組回的鏡頭不用大幅升降）
U_ = dict(U_, UXP={k: (v * UXK if isinstance(v, (int, float)) else v) for k, v in U_["UXP"].items()})
S6V += [{"layer": "uDie", "at": RSW, "until": at_off(GC, 8), "dur": 14, "dy": U_["UXP"]["uDie"]},
        {"layer": "uInt", "at": at_off(RSW, 2), "until": at_off(GC, 9), "dur": 14, "dy": U_["UXP"]["uInt"]},
        {"layer": "uSub", "at": at_off(RSW, 4), "until": at_off(GC, 10), "dur": 12, "dy": U_["UXP"]["uSub"]}]
for k in range(9):
    S6V.append({"layer": f"uH{k}", "at": RSW, "until": at_off(GC, 8), "dur": 14, "dy": U_["UXP"]["uH"]})
VIS += S6V
for ol, base_ in OLM.items():   # 描邊層跟著原層位移
    VIS += [dict(v, layer=ol) for v in S6V if v["layer"] == base_]
# 9 件：(零件表欄, 列, 名字, 亮件動作, 描邊層, 亮起, 熄滅)——同組同時亮
GA, GB, GE = "s6:start", RSW, "s7:start"
XI = [("a", 0, "散熱組", "rHiCool", ["rOlCold", "rOlTim", "rOlLid"], GA, GB),
      ("a", 1, "封裝模組", "rHiPkg", ["rOlPkg"], GA, GB),
      ("a", 3, "背板", "rHiBack", ["rOlBack"], GA, GB),
      ("a", 2, "電路板＋供電", "rHiPcb", ["rOlPcb"], GA, GB),
      ("b", 0, "運算晶粒", "uHiDie", ["uOlDie"], GB, at_off(GC, -2)),
      ("b", 1, "HBM 疊層", "uHiHbm", [f"uOlH{k}" for k in range(9)], GB, at_off(GC, -2)),
      ("c", 0, "矽中介層", "uHiInt", ["uOlInt"], GC, GE),
      ("c", 1, "載板", "uHiSub", ["uOlSub"], GC, GE),
      ("c", 2, "錫球", "uHiBall", ["uOlBall"], GC, GE)]
runs6 = []
for col_, row_, nm_, act_, ols_, a_, b_ in XI:
    runs6.append(run(act_, a_, b_, ramp=4))
    for ol in ols_: VIS.append(hid(ol, T0, a_, 1)); VIS.append(hid(ol, b_, FAR, 1))
FLOW0 = at_off(GC, 28)   # 組回完成（約 GC+22）後才開始流
FLOWS = [f"uFlow{d}{i}" for i in range(4) for d in ("Rd", "Wr")]
runs6 += [run(fl, at_off(FLOW0, 4 * (n % 2)), "s7:start", ramp=4) for n, fl in enumerate(FLOWS)]
runs6 += [run(f"uCoreGlow{g}", at_off(FLOW0, 6), "s7:start", ramp=6) for g in range(4)] + [run("uRdlGlow", FLOW0, "s7:start", ramp=6)]
XT = {f"{c}{r}": a for c, r, _, _, _, a, _ in XI}; XT.update({f"{c}{r}e": b for c, r, _, _, _, _, b in XI}); XT.update(ga=GA, gb=GB, gc=GC, leg=FLOW0)
P["s6"] = {"zoom": [{"to": "pkg", "at": C, "dur": 1}], "pace": {"maxShots": 3, "shotMin": 60},
 "shot": cut_drift("start", (R_["X"], 2.2, 41.5, 28), (R_["X"], float(os.environ.get("RY1", "-1.0")), float(os.environ.get("RD1", "35.0")), int(os.environ.get("RE1", "52"))), int(os.environ.get("RDUR", "55"))) + cut_drift(RSW, (U_["X"], float(os.environ.get("UY0", "0.8")), 35.0, 28), (U_["X"], float(os.environ.get("UY1", "-0.7")), float(os.environ.get("UD1", "31.6")), int(os.environ.get("UE1", "64"))), int(os.environ.get("UDUR", "135"))),
 "run": runs6,
 "labels": [lab("uHbm", "晶粒＋HBM 並排", "Die with HBM beside it", "amber", RSW, at_off(GC, -2), xy=[540, 330]),
            lab("uInt", "底座：中介層＋載板", "Base: interposer and substrate", "amber", GC, "s7:start+14", xy=[540, 330])],
 "overlay": [card("s6", "ta-xpl", "爆炸圖零件表", "示意", XT, at="start", until="s7:start+1")]}

# ═════ D 段 s7：供電與液冷（start＝908；hot@953「吃電又燙」、power@982「粗壯的供電」、water@1022「用液體把熱帶走」）═════
#   站 r（加速卡，散熱組拿掉、看得到晶粒與四周電感）：start 起核心閃（上千核心同時算）→ hot 晶粒轉熱色＋輸出電容亮＋4 相電感依序輪流亮（每相 8 幀，與 2D 卡同一公式）
#   → power 推近電感、2D 卡出相位時序圖與「低電壓、大電流」→ water-13 切到站 v 冷板剖面：冷卻液 CDU→入水口→流道（藍→紫→橘）→出水口→CDU，熱流箭頭由下往上
#   D r2：切到站 v 與冷卻液標籤提早 9 幀（water-13／water-11），跟上旁白「液體」
#   2D 卡 ta-pwr（多相降壓電路圖）start 出現、留到 s8:start+1；HUD 標籤 3 張（琥珀、一次一張、各 ≥45 幀、間隔 2 幀）。
# 12-11 Andy 步調：s7 兩鏡（加速卡一路慢推到電感／切到冷板 ≥2 秒）、兩張標籤；切到站 v 綁在 s8:start-60；
#   供電卡「相位時序圖＋低電壓大電流」提早到 hot+6，電路圖完整後到切鏡前停 ≥1.5 秒不加新東西；冷板管路 14 幀內畫完、停到換幕。
VSW = "s8:start-60"
V_, PSLOT = INFO["V"], 8
NPH = 9   # hot→VSW 約 61 幀 → 8 格（多 1 格被 until 截掉）
runs7 = [run("rBusy", "start", "hot+2", ramp=3), run("rDieHot", "hot", VSW, ramp=6), run("rCapOn", "hot+2", VSW, ramp=4), run("rIndAll", "hot+2", VSW, ramp=4)]
runs7 += [run(f"rPh{n % 4}", f"hot+{PSLOT * n}", f"hot+{PSLOT * (n + 1)}", ramp=2) for n in range(NPH)]
for lay in ["rCold", "rTim", "rLid"]: VIS.append(hid(lay, "s7:start", "s8:start-60", 6))   # 散熱組拿掉，晶粒露出來
VFL = ["vFlowSup", "vFlowDn", "vFlowCh0", "vFlowCh1", "vFlowCh2", "vFlowUp", "vFlowRet"]
runs7 += [run(a, at_off(VSW, -2), "s8:start", ramp=4) for a in VFL + ["vHeat", "vHeatOut", "vDieHot", "vCduCool"]]
for i in range(6): pop(f"vW{i}", at_off("s8:start-60", 2 * i), 4)   # 冷卻液由入口往出口依序出現（藍→紅）
P["s7"] = {"zoom": [{"to": "pwr", "at": C, "dur": 1}],
 "pace": {"maxShots": 3, "shotMin": 60},
 "shot": cut_drift("start", (R_["X"], -3.0, 38.5, 72), (R_["X"], -2.9, 37.8, 70), 110) + cut_drift(VSW, (V_["X"] + 2.0, -2.3, 49.5, 38), (V_["X"] + 2.0, -2.3, 49.0, 39), 60),
 "run": runs7,
 "labels": [lab("rInd", "粗壯供電：多相輪流", "Heavy power: phases take turns", "amber", "hot-2", at_off(VSW, -2), xy=[540, 330]),
            lab("vRet", "冷卻液把熱帶走", "Coolant carries the heat away", "amber", at_off(VSW, 4), "s8:start+6", xy=[380, 330])],
 "overlay": [card("s7", "ta-pwr", "多相供電電路圖", "示意", {"on": "start", "hot": "hot", "power": "hot+6", "water": "water"}, at="start", until="s8:start+1", y=1016, h=380)]}

# ═════ E 段 s8–s9（12-11）：訂製晶片與設計服務（s8 start 1079；cloud@1095「雲端服務商」、custom@1136「量身訂做」、only@1158「只做 AI 的晶片」、own@1210「自己的用途」；
#   s9 start 1267；guc@1289、alchip@1312、svc@1369）
#   s8 前段（站 x，start→custom+3，61 幀）：雲端機房兩座機櫃，機櫃間光纖光子 A→B 單向（雷射端→接收端）；下方 2D 卡 ta-fib 光纖剖面（外被／包層／纖芯＋全反射鋸齒，左發右收同方向）。
#   s8 後段（站 w，custom+3→（3D 在 custom+4 出現，2D 卡同幀換））：通用晶粒 → 用不到的區塊珊瑚色描邊閃（custom+4）＋琥珀剪裁虛線 → custom+25 往外滑開淡出＝剪掉、留原本外框淡線 → only 起 AI 核心亮
#     → own-6 晶粒抬起、封裝出現、HBM 從兩側貼進來 → own+12 資料光點；下方 2D 卡 ta-fit「量身訂做」比喻（布料沿身形剪，剪的時間與 3D 同一拍）。
#   s9（同一鏡位、全幕不換鏡，第 40 條）：2D 卡 ta-co：念到「創意電子」「世芯」各自 LOGO 卡滑進來亮（官方原檔、100% 不透明，亮到幕尾）；
#     設計稿交棒：客戶需求（start+8）→設計服務（alchip+18）→設計稿交出（svc）；3D 晶粒上方設計稿分 3 批畫出，svc 往下貼到晶粒上＝交出、晶粒閃。
X_, W_ = INFO["X"], INFO["W"]
# F 段順手（E 審查建議 1）：剪裁畫面角落小字「示意」（區塊位置不是實際晶片排法）
TAG_XY = (int(os.environ.get("TAG_X", "874")), int(os.environ.get("TAG_Y", "1043")))
def TAGNOTE(text, at, until): return {"type": "stamp", "style": "tag", "text": text, "at": at, "until": until, "color": "blue", "size": 28, "x": TAG_XY[0], "y": TAG_XY[1], "cut": True}
for lay in ["wCutB", "wCutL", "wCutR", "wCutOB", "wCutOL", "wCutOR"]: VIS.append(hid(lay, "s8:custom+35", FAR, 12))
for lay in ["wCutOB", "wCutOL", "wCutOR"]: pop(lay, "s8:custom+17", 3)   # E r1：只描邊要剪的區塊（珊瑚色框），不再整片上色
for a_, d_ in [("B", {"dx": 3.0}), ("L", {"dx": -2.0}), ("R", {"dx": 2.0})]: move(f"wCut{a_}", "s8:custom+33", 14, **d_); move(f"wCutO{a_}", "s8:custom+33", 14, **d_)
pop("wCutLn", "s8:custom+17", 3); gone("wCutLn", "s8:custom+57", 4)
pop("wGhost", "s8:custom+35", 6); gone("wGhost", "s8:own-12", 6)
for lay in ["wCore", "wPhy"]: move(lay, "s8:own-6", 10, dy=W_["WPK"])
pop("wPkg", "s8:own-5", 6)
for lay, dx in [("wHbmL", -4.0), ("wHbmR", 4.0)]: pop(lay, "s8:own-2", 4); arrive(lay, "s8:own-2", 12, **{"dx": dx})
BPD = -round(W_["BPY"] - (W_["WPK"] + 0.32), 3)   # 設計稿往下貼到晶粒頂面
# 12-11 步調：兩張 LOGO 都完整（alchip+6）後停 ≥1.5 秒不加新東西 → 設計稿第 3、4 批改到 alchip+50 一起畫
for g, at in enumerate(["s9:start+4", "s9:guc+10", "s9:alchip+50", "s9:alchip+50"]):
    pop(f"wBp{g}", at, 6); move(f"wBp{g}", "s9:svc", 14, dy=BPD); gone(f"wBp{g}", "s9:svc+12", 6)
WFL = [f"wFlow{d}{i}" for i in range(4) for d in ("Rd", "Wr")]
WS = (W_["X"], -2.3, 37.6, 60)   # s8 後段（own 起）＋s9 鏡位（s9 全幕不動）
WC = (W_["X"], 0.25, 30.0, 60)    # s8 剪裁段鏡位（晶粒還沒抬、HBM 還沒進來，整組放高一點）
P["s8"] = {"zoom": [{"to": "asic", "at": C, "dur": 1}],
 "shot": cut_drift("start", (X_["X"], 3.2, 41.0, 16), (X_["X"], 3.3, 40.0, 17), 70) + cut_drift("custom+17", WC, WS, int(os.environ.get("WDUR", "100"))),   # 12-11 步調：5 鏡 → 2 鏡（光纖 ≥2.5 秒；訂製段一鏡到底、構圖＝s9）
 "run": [run("xLight", "start-12", "custom+18", ramp=1), run("xTxOn", "start-12", "custom+18", ramp=1), run("xRxOn", "start-12", "custom+18", ramp=1),   # 12-11：機櫃狀態燈閃（非必要閃爍）拿掉
         run("wCutWarn", "custom+17", "custom+35", ramp=3), run("wTurn", "custom+57", "own-14", ramp=12), run("wAiOn", "only", "s10:start", ramp=6), run("wPhyOn", "only+4", "s10:start", ramp=6)]
        + [run(a, at_off("own+12", 3 * (n % 2)), "s10:start", ramp=3) for n, a in enumerate(WFL)],
 "labels": [lab("xFib", "光纖：光在纖芯前進", "Light travels inside the fiber core", "amber", "start+8", "custom+15", xy=[540, 330]),
            lab("wCore", "剪掉多餘，只留 AI", "Cut the extras, keep only AI", "amber", "custom+49", "s9:start", xy=[540, 330])],
 "overlay": [card("s8", "ta-fib", "光纖剖面：全反射", "示意", {"on": "start"}, at="start+1", until="custom+18"),
             card("s8", "ta-fit", "比喻：量身訂做", "比喻", {"on": "custom+18", "cut": "custom+33", "fit": "custom+49", "own": "own"}, at="custom+18", until="s9:start+1"),
             TAGNOTE("示意：位置非實際", "custom+18", "own-8")]}
P["s9"] = {"zoom": [{"to": "tw", "at": C, "dur": 1}],
 "shot": [shot("start", WS[0], WS[1], WS[2], WS[3], 1)],
 "run": [run("wFlash", "svc+10", "svc+26", ramp=3)],
 "labels": [lab("wBp", "設計稿：電路布局", "Design drawing: the chip layout", "amber", "guc+14", "s10:start", xy=[540, 330])],
 "overlay": [card("s9", "ta-co", "設計稿交棒", "公司官網", {"req": "start+8", "guc": "guc-2", "alchip": "alchip-2", "h1": "alchip+50", "h2": "svc"}, at="start+1", until="s10:start+1", y=1016, h=380)]}

# ═════ F 段 s10–s11＋片尾卡（12-11）：s10 start 1409（k@1425「幾千顆晶片」、grab@1454「同時搶電」、volt@1477「電壓怎麼穩住」）；s11 start 1528（kw@1544、send@1579、next@1619、pmic@1642）
#   s10（站 y 機房，三排機櫃 3/4 視角）：冷熱通道氣流一進場就在流（冷藍：地板→上→吸進正面；熱橘：背面排出→熱通道往上→回風口）；
#     加速卡燈一排接一排點亮（第 1 排 k-14、第 2 排 k-4、第 3 排 k+6，每櫃晚 2 幀）→ grab 全部急閃（同時搶電）→ volt 鏡頭推近。
#     2D 卡 ta-volt：類比電壓表（幾何畫、不寫數字）：每排點亮＝一次負載跳升 → 指針往「低」掉再阻尼回擺（負載暫態），負載越大抖越兇；grab 大掉；volt 打上大問號。
#   s11（站 r 加速卡，供電區電感＋功率級輪流亮＝下一集主角電源晶片）：2D 卡 ta-chat 留言框打「AI晶片」→送出→「完整解說已傳給你」→「下一集：電源晶片」橫條（pmic 彈跳）。
#   片尾卡：endCard.bubble（打字游標→送出→已傳給你✓）＋「下一集 ▸ 電源晶片」。
Y_ = INFO["Y"]; YROW = ["k-14", "k-4", "k+6"]
runs10 = [run(f"yOn{r + 1}{c}", at_off(YROW[r], 2 * c), "s11:start", ramp=3) for r in range(3) for c in range(5)]
runs10 += [run(f"yGrab{r + 1}", at_off("grab", 2 * r), "grab+20", ramp=2) for r in range(3)]
runs10 += [run(a, "start-2", "s11:start", ramp=1) for a in ["yC1a", "yC1b", "yH1a", "yH1b", "yC2a", "yC2b", "yH2"]]
YC = (Y_["X"] + float(os.environ.get("YCX", "0")), float(os.environ.get("YCY", "0.88")), float(os.environ.get("YCD", "35")), int(os.environ.get("YCE", "22")))
P["s10"] = {"zoom": [{"to": "tease", "at": C, "dur": 1}],
 "shot": cut_drift("start", (YC[0], YC[1], YC[2] + 1.5, YC[3]), (YC[0] + 0.3, YC[1] + float(os.environ.get("YPY", "0.25")), YC[2] - float(os.environ.get("YPD", "1.2")), YC[3] + 1), 110),   # 12-11 步調：3 鏡 → 1 鏡慢推
 "run": runs10,
 "labels": [lab("yRow3", "加速卡一排排亮", "Accelerator rows light up", "amber", "start+2", "start+62", xy=[540, 314]),
            lab("yRet", "冷通道進、熱通道出", "Cold aisle in, hot aisle out", "amber", "start+64", "s11:start+12", xy=[540, 314])],
 # 12-11 步調：問號提早到 grab+6（同時搶電→電壓大掉→問號），完整後到換幕停 ≥1.5 秒
 "overlay": [card("s10", "ta-volt", "電壓穩得住嗎？", "示意", {"r0": YROW[0], "r1": YROW[1], "r2": YROW[2], "grab": "grab", "volt": "grab+6"}, at="start", until="s11:start")]}
NPH11 = 20
P["s11"] = {"zoom": [{"to": "cta", "at": C, "dur": 1}],
 "shot": cut_drift("start", (R_["X"], -3.0, 38.5, 72), (R_["X"], -3.0, 38.0, 72), 80) + [shot("next-6", R_["X"] + 0.4, -3.0 + float(os.environ.get("RPY", "0")), float(os.environ.get("RPD", "37.2")), 72, 60)],
 "run": [run("rIndAll", "start", "s12:start", ramp=2)] + [run(f"rPh{n % 4}", f"start+{PSLOT * n}", f"start+{PSLOT * (n + 1)}", ramp=2) for n in range(NPH11)],
 "labels": [lab("rInd", "加速卡的供電區", "The card's power area", "amber", "start+14", "next-2", xy=[540, 330]),
            lab("rInd", "下一集：電源晶片", "Next: power chips", "amber", "next", "s12:start", xy=[540, 330])],
 "overlay": [card("s11", "ta-chat", "留言「AI晶片」", "下一集", {"kw": "kw", "send": "send", "next": "next", "mp": "pmic"}, at="start")]}

# shot_tune.json（scripts/three/shot-tune.mjs 解出的 {"s3#0": [y, d]}）：有寫的鏡頭才覆蓋；目前空（鏡位手調，已過 layout-check）
_tp = os.path.join(HERE, "shot_tune.json"); TUNE = json.load(open(_tp)) if os.path.exists(_tp) else {}
for sid_, v_ in P.items():
    for i_, sh_ in enumerate(v_.get("shot", [])):
        t_ = TUNE.get(f"{sid_}#{i_}")
        if t_: sh_["y"], sh_["d"] = t_[0], t_[1]
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": "",   # CHK r1：左上小標只留中文（34px），英文等寬小字拿掉
     "_en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "顯示卡？", "GPU", "5 m", "1 m"), lv("mac", "乘加", "MULTIPLY-ADD", "3 m", "1 m"), lv("cpu", "教授", "CPU", "3 m", "1 m"), lv("gpu", "小學生", "GPU", "3 m", "1 m"),
          lv("par", "平行", "PARALLEL", "3 m", "1 m"), lv("pkg", "封裝", "PACKAGE", "3 m", "1 m"), lv("pwr", "供電散熱", "POWER + COOLING", "3 m", "1 m"), lv("asic", "訂製", "CUSTOM", "3 m", "1 m"),
          lv("tw", "設計服務", "DESIGN SERVICE", "3 m", "1 m"), lv("tease", "電壓？", "VOLTAGE", "3 m", "1 m"), lv("cta", "AI晶片", "NEXT", "3 m", "1 m"), lv("end", "AI晶片", "AI CHIP", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "IC 種類第 2 集：AI 為什麼用顯示卡晶片（科技透明圈）", "asOf": "2026/12/11", "stage": "three", "styleVersion": 3,
       "series": {"episode": 2, "prev": {"title": "手機的大腦", "mention": "上一集"}, "next": {"title": "電源晶片"}},
       "_開場": "Andy 12-11：系列片 s1 銜接上一集（T-1 手機的大腦），第一句是提問",
       "channel": {"name": "科技透明圈", "tag": "IC 種類：AI 晶片", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3, "scanLines": 0.3},
       "cover": {"title": ["AI 為何", "用顯示卡？"], "sub": "", "frame": 20}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)

bad = []
for s in scenes:
    t = s.get("tts") or ""
    for r in SUBST:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z]|[A-Z]{2}", t): bad.append((s["id"], "數字或英文（大寫字母要拆開念）"))
n = sum(len(re.sub(r"[，。？！、；：「」\s]", "", s.get("narration") or "")) for s in scenes)
nv = [s for s in scenes if s.get("narration")]
speech = n / SPEED; tails = (len(nv) - 1) * (HOLD_SEC + 0.15)
tot = sum(s["durationSec"] for s in scenes)
cps = n / (speech + tails)
print(f"念稿字數 {n}｜替身字問題 {bad}｜無聲估計片長 {tot:.1f} 秒（含片尾卡 3.8）｜含停頓字速 {cps:.2f} 字／秒（v8 目標 4.55–4.85）{'' if 4.55 <= cps <= 4.85 else '  ✖ 不在範圍'}")
_tlp = os.path.join(HERE, "timeline.json")
if os.path.exists(_tlp):
    _tl = {x["id"]: x for x in json.load(open(_tlp))["scenes"]}
    def fr(sid, a):
        if ":" in a: sid, a = a.split(":")
        m = re.match(r"([a-z0-9]+?)([+-]\d+)*$", a); c = m.group(1); o = sum(int(x) for x in re.findall(r"[+-]\d+", a[len(c):])); t = _tl[sid]
        b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["voiceEndFrame"]}.get(c)   # C r2：engine 的 end＝念完那一幀（voiceEndFrame），不是幕尾
        return (b if b is not None else next(x["frame"] for x in t["cues"] if x["id"] == c)) + o
    short = [(sc["id"], l["text"], fr(sc["id"], l["until"]) - fr(sc["id"], l["at"])) for sc in scenes for l in sc["props"].get("labels", [])]
    SHORT45 = [x for x in short if x[2] < 60]   # 12-11 Andy 步調：標籤實際播放 <60 幀（2.0 秒）＝error（結束碼 1；原 45）
    print("標籤 <60 幀：", SHORT45, "  ✖" if SHORT45 else "")
    for sc in scenes:
        if len(sc["props"].get("labels", [])) > 2: print("✖ 標籤 >2 張：", sc["id"]); SHORT45.append((sc["id"], "每幕 >2 張", 0))
    longl = [(sc["id"], l["text"]) for sc in scenes for l in sc["props"].get("labels", []) if len(re.sub(r"[ ，。？；：、「」＋＝（）()]", "", l["text"])) > 8]
    print("標籤 >8 字：", longl, "  ✖" if longl else "")
    for sc in scenes:   # 同一幕標籤不得同時出現（一次一張）
        ls = sorted((fr(sc["id"], l["at"]), fr(sc["id"], l["until"]), l["text"]) for l in sc["props"].get("labels", []))
        for (a1, b1, t1), (a2, b2, t2) in zip(ls, ls[1:]):
            if a2 < b1: print("✖ 標籤重疊：", sc["id"], t1, t2)
    for sid in ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12"]:
        t = _tl[sid]; print(f"{sid}：{t['startFrame']}–{t['startFrame'] + t['durationFrames']} 幀（{t['startFrame'] / 30:.2f}–{(t['startFrame'] + t['durationFrames']) / 30:.2f} 秒）cues " + " ".join(f"{c['id']}@{c['frame']}" for c in t["cues"]))
    # 公司卡（第 40 條）：念到公司名到卡片收起 ≥2.0 秒；卡片完整顯示 ≥1.2×家數＋1.5 秒（最少 3.5）；念完最後一家到換幕 ≥1.0 秒；卡片期間不換鏡
    for sc in scenes:
        co = [c for c in sc["cues"] if c.get("co")]
        if not co: continue
        t = _tl[sc["id"]]; end = t["startFrame"] + t["durationFrames"]
        ov = [o for o in sc["props"].get("overlay", []) if o.get("kind") == "ta-co"][0]; oa, ob = fr(sc["id"], ov["at"]), fr(sc["id"], ov["until"])
        first, last = min(fr(sc["id"], c["id"]) for c in co), max(fr(sc["id"], c["id"]) for c in co)
        keys = [fr(sc["id"], o["at"]) for o in sc["props"].get("shot", [])]
        bad = [k for k in keys if first - 2 < k < ob]
        print(f"公司卡 {sc['id']}：卡片 {oa}–{ob}（{(ob - oa) / 30:.2f} 秒，需 ≥{max(3.5, 1.2 * len(co) + 1.5):.1f}）；" + "、".join(f"{c['text']} {fr(sc['id'], c['id'])}→{ob}（{(ob - fr(sc['id'], c['id'])) / 30:.2f} 秒）" for c in co)
              + f"；念完最後一家到換幕 {(end - last) / 30:.2f} 秒；卡片期間換鏡 {bad or '無'}"
              + ("" if (ob - oa) / 30 >= max(3.5, 1.2 * len(co) + 1.5) and all((ob - fr(sc['id'], c['id'])) / 30 >= 2.0 for c in co) and (end - last) / 30 >= 1.0 and not bad else "  ✖"))
    tl_end = max(x["startFrame"] + x["durationFrames"] for x in _tl.values())
    print(f"時間軸總長 {tl_end / 30:.2f} 秒")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
if os.path.exists(_tlp) and SHORT45: sys.exit(f"✖ 標籤實際播放 <60 幀或每幕 >2 張：{SHORT45}")
