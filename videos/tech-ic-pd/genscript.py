"""tech-ic-pd 腳本產生器：python3 videos/tech-ic-pd/genscript.py → script.json＋_tts.txt（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 上游系列第 5 集「把藍圖排成電路圖：擺位置、拉線（實體設計）」。寫法照 tech-ic-verify/genscript.py。
念稿單一來源：本資料夾 script.md 的表格（7 幕，旁白一字不改）；字幕分段、英文副字幕、cue 在本檔。
步調（v8，12-06 #134）：含停頓 4.55–4.85 字／秒、換幕 0.70 秒（TECH_HOLD 0.55＋headSec 0.15）、鏡頭 ≥1.5 秒、轉場 15 幀、推鏡 ramp 12 幀。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-ic-pd → 再跑本檔（cue 來自 timeline.json）。不跑 shot-tune（鏡頭全部手調）。
2D 卡：src/components/three/HudIcPd.tsx（ip-*）。畫面不放任何公司名稱與 LOGO、不放數字；示意圖案自己畫。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-ic-pd"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.55"))
SPEED = float(os.environ.get("TECH_SPEED", "5.20" if os.environ.get("PACE_PROFILE", "v8") == "v8" else "4.70"))
FOREIGN = set()   # 本片沒有公司卡
S = [
("s1", "hook", "驗完的藍圖，還只是一份文字。怎麼變成真正的電路圖？",
 ["驗完的藍圖", "還只是一份文字", "怎麼變成", "真正的電路圖？"],
 ["The verified blueprint", "is still just text.", "How does it become", "a real circuit diagram?"],
 [("bp", "藍圖", "hl"), ("text", "一份文字", "hl"), ("how", "怎麼變成", "hl")],
 ["實體設計", "藍圖"], [], 0.0),
("s2", "parts", "軟體先把文字，轉成一個個標準小元件，再決定每個元件擺哪裡、線怎麼拉。",
 ["軟體先把文字", "轉成一個個", "標準小元件", "再決定每個元件", "擺哪裡", "線怎麼拉。"],
 ["Software first turns the text", "into one by one", "standard small parts,", "then decides where each part", "goes", "and how wires run."],
 [("soft", "軟體先把文字", "hl"), ("cell", "標準小元件", "hl"), ("place", "擺哪裡", "hl"), ("wire", "線怎麼拉", "hl")],
 ["標準小元件", "擺位置", "拉線"], ["開源晶片實體設計流程、學術論文（擺放與拉線）"], 0.15),
("s3", "city", "像都市規劃。一小塊地，要塞進數不清的房子，還得拉好道路。",
 ["像都市規劃", "一小塊地", "要塞進數不清的房子", "還得拉好道路。"],
 ["It's like city planning:", "one small plot of land", "must fit countless houses", "and also have roads laid."],
 [("city", "都市規劃", "hl"), ("land", "一小塊地", "hl"), ("house", "數不清的房子", "hl"), ("road", "拉好道路", "hl")],
 ["都市規劃", "比喻"], ["示意動畫，不是量測"], 0.15),
("s4", "trade", "路太長，車會遲到。線拉太長，訊號就趕不上節拍。房子太擠，會過熱。元件擠在一起，晶片就會發燙。",
 ["路太長", "車會遲到", "線拉太長", "訊號就趕不上節拍", "房子太擠", "會過熱", "元件擠在一起", "晶片就會發燙。"],
 ["A road too long,", "the car arrives late.", "A wire too long,", "and the signal misses the beat.", "Houses too crowded,", "it overheats.", "Parts packed together,", "the chip gets hot."],
 [("longroad", "路太長", "hl"), ("late", "車會遲到", "hl"), ("wire", "線拉太長", "hl"), ("clk", "趕不上節拍", "hl"), ("crowd", "房子太擠", "hl"), ("hot", "會過熱", "hl"), ("chip", "元件擠在一起", "hl"), ("burn", "發燙", "hl")],
 ["遲到", "發燙"], ["學術論文（擺放目標：線長、壅塞、時序、功耗）", "示意動畫"], 0.15),
("s5", "loop", "所以擺位置和拉線，要反覆調整。晶片越大，調得越久。",
 ["所以擺位置", "和拉線", "要反覆調整", "晶片越大", "調得越久。"],
 ["So placing parts", "and routing wires", "must be tuned again and again.", "The bigger the chip,", "the longer the tuning."],
 [("move", "擺位置", "hl"), ("tune", "反覆調整", "hl"), ("big", "晶片越大", "hl"), ("long", "調得越久", "hl")],
 ["反覆調整"], ["開源晶片實體設計流程、學術論文", "示意動畫，輪數不是實測"], 0.15),
("s6", "eda", "這一步沒辦法手畫，全靠設計軟體算，也是晶片公司，大多要花錢買設計軟體的原因。",
 ["這一步沒辦法手畫", "全靠設計軟體算", "也是晶片公司", "大多要花錢買", "設計軟體的原因。"],
 ["This step can't be drawn by hand;", "it's all computed by design software,", "which is why chip companies", "mostly pay for", "design software."],
 [("hand", "沒辦法手畫", "hl"), ("soft", "設計軟體算", "hl"), ("pay", "花錢買", "hl")],
 ["設計軟體"], ["各家設計軟體官網產品頁", "開源流程亦存在，故寫「大多」"], 0.15),
("s7", "end", "排好之後，交件前還有一次總驗收。留言「晶片排線」，我把完整解說傳給你。",
 ["排好之後", "交件前還有", "一次總驗收", "留言「晶片排線」", "我把完整解說", "傳給你。"],
 ["Once it's laid out,", "before handing it in", "there's one final check.", "Comment \"chip layout\"", "and I'll send you", "the full explainer."],
 [("done", "排好之後", "hl"), ("check", "總驗收", "hl"), ("kw", "晶片排線", "hl"), ("send", "完整解說", "hl")],
 ["晶片排線"], [], 0.15),
]

SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar   # 依 tts-subst.json 逐條替換（光罩 → 光照，lessons #122）
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "矽", "量產", "義隆", "聯詠"]   # 「最高」本片不禁（念稿明定「最高可達七成」）
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」、]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1].replace(" ", "") in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    dur = round(head + nch / SPEED + HOLD_SEC, 2)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(z.replace("、", " ") for z in zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [dict({"id": a, "text": b}, **({"hl": True} if f == "hl" else {"co": True} if f == "co" else {})) for a, b, f in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": HOLD_SEC}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = HOLD_SEC
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "IC 上游系列", "title": "藍圖怎麼變成電路圖", "size": 56, "top": 196}
TRAIL = ["擺位置、拉線", "排好再總驗收"]
for b in BAN + ["下一集", "下一步", "接著看"]: assert all(b not in t for t in TRAIL), ("片尾禁用字", b)
scenes.append({"id": "s8", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": TRAIL, "comment": "晶片排線", "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-ic-arch）═════
FAR = "s8:start+400"
T0 = "s1:start-40"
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
def shot(at, x, y, d, elev, dur=30):
    return {"at": at, "dur": dur, "x": round(x, 3), "y": round(y, 3), "d": round(d, 3), "elev": elev}
def hid(lay, a, b, dur=1, o=0):
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
def sec(kind, at, until, title, tag, t=None, y=1066, h=330, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
VIS = []
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def arrive(lay, at, dur, rebound=0.06, **off):   # 從 off 位移處（片頭就在那裡）沿直線移到定位：緩起緩停＋到位時輕微回彈（3 幀）
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    VIS.append(dict({"layer": lay, "at": T0, "until": at, "dur": dur}, **off))
    if rebound:
        k = {a: (rebound if v > 0 else -rebound) for a, v in off.items()}
        VIS.append(dict({"layer": lay, "at": at_off(at, dur - 1), "until": at_off(at, dur + 2), "dur": 3}, **k))
def leave(lay, at, dur, **off):   # 從定位沿直線移開（緩起緩停），之後停在那裡
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    VIS.append(dict({"layer": lay, "at": at, "until": FAR, "dur": dur}, **off))
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, at=C, until=None, **kw): return sec(kind, at, until or nxt(sid), title, tag, t, cut=True, **kw)

I = INFO
A0, TX, DX, LX, RX, SX, EX = I["AX"], I["TX"], I["DX"], I["LX"], I["RX"], I["SX"], I["EX"]
def drop(lay, at, dur=18, **off):   # 從上方落到定位：先隱藏、到點出現並移到定位
    VIS.append(hid(lay, T0, at, 1)); arrive(lay, at, dur, rebound=0.04, **off)
def pop(lay, at, dur=6): VIS.append(hid(lay, T0, at, dur))
def gone(lay, at, dur=1): VIS.append(hid(lay, at, FAR, dur))
# ── 站別時間窗（硬切）：A 藍圖、T 標準小元件、D 都市、L 取捨、R 反覆、S 軟體、E 收尾 ──
STA = {"a": [(T0, "s2:start")], "t": [("s2:start", "s3:start")], "d": [("s3:start", "s4:start")], "l": [("s4:start", "s5:start")],
       "r": [("s5:start", "s6:start")], "s": [("s6:start", "s7:start")], "e": [("s7:start", FAR)]}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))
P = {}
# ── s1：A 站：藍圖文字稿（紙疊）浮現 → 念到「怎麼變成」虛線箭頭由紙跑向晶片 ──
pop("aPaper", "s1:bp", 8); pop("aBpL", "s1:text", 6); pop("aGuide", "s1:how", 6)
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", -7.0, 1.0, 66.0, 38, 1), shot("how", -6.0, 1.0, 44.0, 46, 1)],
 "run": [run("aToChip", "how", "s2:start")],
 "labels": [lab("aPaper", "文字藍圖", "Text blueprint", "blue", "text", "s1:end-3")],
 "overlay": [card("s1", "ip-hook", "文字藍圖 → 電路圖", "實體設計", {"bp": "bp", "text": "text", "how": "how"}, at="start")]}
# ── s2：T 站：文字稿進轉換機 → 四排標準小元件沿輸送帶出來，排進待擺放區 ──
for i in range(4): pop(f"tCell{i}", f"s2:cell+{i * 10}", 3)
P["s2"] = {"zoom": [{"to": "parts", "at": CC, "dur": 1}],
 "shot": [shot("start", TX - 2.0, 1.5, 66.0, 32, 1), shot("cell", TX + 8.0, 1.0, 36.0, 42, 24)],
 "run": [run("tGear", "start", "s3:start"), run("tFeed", "soft", "s3:start"), run("tBelt", "soft", "s3:start"),
         run("tOutA", "cell", "s3:start"), run("tOutB", "cell+8", "s3:start"), run("tOutC", "cell+16", "s3:start"), run("tOutP", "cell+24", "s3:start")],
 "labels": [lab("tStage", "標準小元件", "Standard cells", "blue", "cell+10", "s2:end-3")],
 "overlay": [card("s2", "ip-parts", "文字 → 標準小元件 → 擺放、拉線", "示意", {"soft": "soft", "cell": "cell", "place": "place", "wire": "wire"})]}
# ── s3：D 站：一塊地（晶片底板）→ 地塊亮起 → 14 棟房子逐一落下 → 道路一條條拉出、車流 ──
pop("dPlot", "s3:land", 8)
for i in range(14): drop(f"dHouse{i}", f"s3:house+{i * 5}", 16, dy=5.0)
for i in range(7): pop(f"dRoad{i}", f"s3:road+{i * 6}", 6)
P["s3"] = {"zoom": [{"to": "city", "at": CC, "dur": 1}],
 "shot": [shot("start", DX, 0.5, 42.0, 56, 1), shot("house", DX, 0.5, 36.0, 62, 24)],
 "run": [run("dRoadGlow", "road", "s4:start"), run("dCar0", "road+30", "s4:start"), run("dCar1", "road+36", "s4:start"), run("dCar2", "road+42", "s4:start")],
 "labels": [lab("dChip", "一小塊地（示意）", "A small plot", "blue", "land", "s3:house+60")],
 "overlay": [card("s3", "ip-city", "都市規劃：塞房子、拉道路", "比喻", {"city": "city", "land": "land", "house": "house", "road": "road"})]}
# ── s4：L 站：前半左板：長繞線＋車慢一拍、紅燈亮、時鐘節拍；後半右板：九塊擠在一起發紅、熱環 ──
for l in ["lBoard", "lEnds", "lLong", "lShort", "lClk", "lLate", "lOnTime"]: gone(l, "s4:crowd")
for l in ["lShort", "lOnTime"]: VIS.append(hid(l, T0, FAR, 1))
pop("lLate", "s4:late", 3)
for l in ["lHeatB", "lHot"] + [f"lBlk{i}" for i in range(9)]: VIS.append(hid(l, T0, "s4:crowd", 1))
VIS.append(hid("lHot", "s4:crowd", "s4:hot", 4)); VIS.append(hid("lCool", T0, FAR, 1))
for i in range(9):
    t = I["L"]["TOFF"][f"lBlk{i}"]; VIS.append({"layer": f"lBlk{i}", "at": T0, "until": FAR, "dur": 1, "dx": t["x"], "dz": t["z"]})
P["s4"] = {"zoom": [{"to": "trade", "at": CC, "dur": 1}],
 "shot": [shot("start", LX - 8.5, 1.5, 62.0, 42, 1), shot("wire", LX - 9.0, 1.5, 34.0, 38, 24), shot("crowd", LX + 10.0, 1.5, 36.0, 50, 1), shot("chip", LX + 10.0, 1.5, 26.0, 52, 24)],
 "run": [run("lCarLong", "longroad", "s4:crowd"), run("lTick", "wire", "s4:crowd"), run("lLateBlink", "late", "s4:crowd"),
         run("lHotGlow", "hot", "s5:start"), run("lHotBub", "hot", "s5:start")],
 "labels": [lab("lClk", "節拍（示意）", "Clock beat", "blue", "wire", "s4:crowd-4"), lab("lHot", "擠在一起：發熱（示意）", "Crowded: hot", "amber", "hot", "s4:end-3")],
 "overlay": [card("s4", "ip-trade", "太長會遲到、太擠會發燙", "取捨", {"longroad": "longroad", "late": "late", "wire": "wire", "clk": "clk", "crowd": "crowd", "hot": "hot", "chip": "chip", "burn": "burn"})]}
# ── s5：R 站：小版圖挪位、舊線收起、新線接上、燈亮；念到「晶片越大」硬切大版圖，輪次燈一盞盞亮（越大越久）──
for l in ["rBig", "rBigBlk", "rMove4", "rMove5", "rRoute2", "rRoute3", "rBarB", "rLoopB"] + [f"rRound{i}" for i in range(2, 7)]: VIS.append(hid(l, T0, "s5:big", 1))
for l in ["rSmall", "rMove0", "rMove1", "rMove2", "rMove3", "rRoute0", "rRoute1", "rBarS", "rLoopS", "rRound0", "rRound1"]: gone(l, "s5:big")
VIS.append(hid("rRoute1", T0, "s5:tune+12", 1)); VIS.append(hid("rRoute0", "s5:move", "s5:tune", 1)); VIS.append(hid("rRoute0", "s5:tune", FAR, 1))
VIS.append(hid("rRoute2", T0, FAR, 1)); VIS.append(hid("rRoute3", "s5:big", FAR, 1)); VIS.append(hid("rRoute3", T0, "s5:big", 1))
for i, dx in enumerate([0.6, -0.5]): VIS.append({"layer": f"rMove{i}", "at": "s5:move", "until": "s5:tune", "dur": 12, "dx": dx})
pop("rRound0", "s5:move+6", 3); pop("rRound1", "s5:tune+12", 3)
for i in range(5): pop(f"rRound{i + 2}", f"s5:big+{i * 12}", 3)
P["s5"] = {"zoom": [{"to": "loop", "at": CC, "dur": 1}],
 "shot": [shot("start", RX - 10.5, 1.0, 24.0, 52, 1), shot("big", RX + 8.5, 1.0, 34.0, 52, 1)],
 "run": [run("rLoopS", "start", "s5:big"), run("rRoundS", "move", "s5:big"), run("rLoopB", "big", "s6:start"), run("rRoundB", "big", "s6:start")],
 "labels": [lab("rSmall", "小晶片（示意）", "Small chip", "blue", "start", "s5:big-4"), lab("rBig", "大晶片：輪數更多（示意）", "Big chip: more rounds", "amber", "big", "s5:end-3")],
 "overlay": [card("s5", "ip-loop", "反覆調整：越大調越久", "示意", {"move": "move", "tune": "tune", "big": "big", "long": "long"})]}
# ── s6：S 站：手繪稿被打叉 → 念到「設計軟體算」軟體視窗升起、方塊與走線自動排出、齒輪轉、游標閃 ──
pop("sX", "s6:hand+18", 4)
for l in ["sWin", "sCur", "sGear"]: drop(l, "s6:soft", 18, dy=2.5)
pop("sRoute", "s6:soft+22", 4)
P["s6"] = {"zoom": [{"to": "eda", "at": CC, "dur": 1}],
 "shot": [shot("start", SX - 2.0, 4.0, 56.0, 22, 1), shot("soft", SX + 3.0, 7.0, 24.0, 10, 24), shot("pay", SX + 13.0, 3.5, 18.0, 10, 24)],
 "run": [run("sCalc", "soft+22", "s7:start"), run("sCurBlink", "soft", "s7:start"), run("sGear", "soft", "s7:start"), run("sGearS", "soft", "s7:start")],
 "labels": [lab("sWin", "設計軟體（示意）", "Design software", "blue", "soft+10", "s6:end-3")],
 "overlay": [card("s6", "ip-eda", "手畫不行：靠設計軟體算", "設計軟體", {"hand": "hand", "soft": "soft", "pay": "pay"})]}
# ── s7：E 站：排好的電路圖（房子＋發光走線）、訊號沿線跑 → 驗收板最後一格亮綠（預告總驗收）──
pop("eCheckOn", "s7:check+8", 4)
P["s7"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot("start", EX, 2.0, 56.0, 38, 1), shot("check", EX + 11.0, 6.0, 20.0, 10, 24)],
 "run": [run("eWireGlow", "start", "s8:start+90"), run("eSig0", "start", "s8:start+90"), run("eSig1", "start+8", "s8:start+90"), run("eSig2", "start+16", "s8:start+90"), run("eCheckGlow", "check+8", "s8:start+90")],
 "labels": [lab("eWire", "排好的電路圖（示意）", "Finished layout", "blue", "done", "s7:check-4"), lab("eCheck", "總驗收（預告）", "Final check", "amber", "check+10", "s7:end-3")],
 "overlay": [card("s7", "ip-end", "排好 → 總驗收", "留言", {"done": "done", "check": "check", "kw": "kw", "send": "send"}, at="start")]}

for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "藍圖變電路圖", "PHYSICAL DESIGN", "5 m", "1 m"), lv("parts", "標準小元件", "STANDARD CELLS", "3 m", "1 m"), lv("city", "都市規劃", "PLACEMENT", "3 m", "1 m"), lv("trade", "取捨", "TRADE-OFF", "3 m", "1 m"),
          lv("loop", "反覆調整", "ITERATION", "3 m", "1 m"), lv("eda", "設計軟體", "EDA", "3 m", "1 m"), lv("end", "晶片排線", "CHIP LAYOUT", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "IC 上游第 5 集：把藍圖排成電路圖（科技透明圈）", "asOf": "2026/12/06", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "IC 上游系列主線第 5 集：開場用鉤子大字（#104 精神，不說前一集／上集）→ kicker 寫「IC 上游系列」。validate-three 開場三條若報錯照 IC-3／IC-4 記錄、請上級裁定，不改念稿",
       "channel": {"name": "科技透明圈", "tag": "IC 上游：實體設計", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指（#96）；本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["藍圖變電路圖", "怎麼擺、怎麼拉？"], "sub": "實體設計", "frame": 110}, "sample": False, "scenes": scenes}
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
print(f"念稿字數 {n}｜替身字問題 {bad}｜無聲估計片長 {tot:.1f} 秒（含片尾卡 3.2）｜說話估 {speech:.1f} 秒（段內 {SPEED:.2f} 字／秒）＋換幕 {len(nv) - 1}×{HOLD_SEC + 0.15:.2f}＝含停頓字速 {cps:.2f} 字／秒（v8 目標 4.55–4.85）{'' if 4.55 <= cps <= 4.85 else '  ✖ 不在範圍'}")
_tlp = os.path.join(HERE, "timeline.json")
if os.path.exists(_tlp):
    _tl = {x["id"]: x for x in json.load(open(_tlp))["scenes"]}
    def fr(sid, a):
        if ":" in a: sid, a = a.split(":")
        m = re.match(r"([a-z0-9]+?)([+-]\d+)?$", a); c, o = m.group(1), int(m.group(2) or 0); t = _tl[sid]
        b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["startFrame"] + t["durationFrames"]}.get(c)
        return (b if b is not None else next(x["frame"] for x in t["cues"] if x["id"] == c)) + o
    short = [(sc["id"], l["text"], fr(sc["id"], l["until"]) - fr(sc["id"], l["at"])) for sc in scenes for l in sc["props"].get("labels", [])]
    print("標籤 <45 幀：", [x for x in short if x[2] < 45])
    # 鏡頭停留：相鄰兩個鏡頭關鍵格（含幕首、幕尾）≥1.5 秒；公司卡從念到起到幕尾或換卡 ≥2.0 秒；公司卡期間不得換鏡（本片無公司卡）
    bad_shot, mins, minco = [], 99.0, 99.0
    for s in scenes:
        if not s.get("cues"): continue
        t = _tl[s["id"]]; end = t["startFrame"] + t["durationFrames"]
        keys = sorted({max(t["startFrame"], fr(s["id"], o["at"])) for o in s["props"].get("shot", [])} | {t["startFrame"]})
        segs = [(b - a) / 30 for a, b in zip(keys, keys[1:] + [end])]
        mins = min(mins, min(segs))
        for a, b in zip(keys, keys[1:] + [end]):
            if (b - a) < 45 and not (s["id"] == "s1" and a == t["startFrame"]): bad_shot.append((s["id"], "鏡頭", a, round((b - a) / 30, 2)))
        co = [c for c in s["cues"] if c.get("co")]
        ovb = sorted({fr(s["id"], o["at"]) for o in s["props"].get("overlay", [])} | {min(end, fr(s["id"], o["until"])) for o in s["props"].get("overlay", [])} | {end})
        for c in co:
            a = fr(s["id"], c["id"]); b2 = next(x for x in ovb if x > a)
            d = (b2 - a) / 30; minco = min(minco, d); need = 2.5 if c["id"] in FOREIGN else 2.0
            if d < need: bad_shot.append((s["id"], c["text"], "公司卡", round(d, 2), "<", need))
            inside = [k for k in keys if a < k < b2]
            if inside: bad_shot.append((s["id"], c["text"], "公司卡期間換鏡", inside))
    print(f"鏡頭最短 {mins:.2f} 秒；不足：{bad_shot}")
    tl_end = max(x["startFrame"] + x["durationFrames"] for x in _tl.values())
    print(f"時間軸總長 {tl_end / 30:.2f} 秒")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
