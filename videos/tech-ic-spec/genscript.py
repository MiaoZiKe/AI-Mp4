"""tech-ic-spec 腳本產生器：python3 videos/tech-ic-spec/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 上游系列第 2 集「想清楚要做什麼：晶片的規格書」（2026-12-05，3D 無聲預覽；不配音、不送 TTS）。寫法照 tech-system-compare/genscript.py。
念稿單一來源：本資料夾 script.md（＝tw-rotation social/tc/queue/20270126_ic_spec/script.md，法遵修訂版 268 字）；分鏡：storyboard.md。
步調（12-05 新規 v7）：換幕 tail 0.95＝TECH_HOLD 0.80＋headSec 0.15；段內字速估 4.80（含停頓約 4.28）；鏡頭 ≥1.5 秒；推鏡 ramp 12 幀；不准 atempo 放慢。
產生：genscript → silent-timeline → 再跑本檔（cue 來自 timeline.json）→ shot-tune → 再跑本檔。2D 卡：src/components/three/HudIcSpec.tsx（sp-*）。
全片不出現公司名與 LOGO；PPA 只放標籤不念；不出現「下一集／下一步／接著看」。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-ic-spec"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.80"))
SPEED = float(os.environ.get("TECH_SPEED", "4.80"))
FOREIGN = set()   # 全片無外商卡
S = [
("s1", "hook", "設計一顆晶片，第一步不是畫電路，是先寫一份文件：規格書。",
 ["設計一顆晶片", "第一步不是畫電路", "是先寫一份文件", "規格書。"],
 ["Designing a chip:", "the first step isn't drawing circuits,", "it's writing a document first:", "the spec sheet."],
 [("chip", "設計一顆晶片", "hl"), ("draw", "畫電路", "hl"), ("doc", "先寫一份文件", "hl"), ("spec", "規格書", "hl")],
 ["規格書"], ["EDA 廠商技術文", "ASIC 設計流程指南"], 0.0),
("s2", "what", "規格書寫明這顆晶片要做哪些事、算多快、耗多少電、一顆成本多少。",
 ["規格書寫明", "這顆晶片", "要做哪些事", "算多快", "耗多少電", "一顆成本多少。"],
 ["The spec sheet states", "what this chip", "must do,", "how fast it computes,", "how much power it uses,", "and what each chip costs."],
 [("what", "哪些事", "hl"), ("fast", "算多快", "hl"), ("pwr", "多少電", "hl"), ("cost", "成本", "hl")],
 ["功能", "速度", "耗電", "成本"], ["EDA 廠商技術文", "ASIC 設計流程指南"], 0.15),
("s3", "feast", "像辦桌前，先跟廚師講好幾桌、預算多少、誰不吃辣；廚師照這張單子，決定買什麼菜、備多少。晶片也一樣，後面每一關，都照著規格書去做。",
 ["像辦桌前", "先跟廚師講好", "幾桌、預算多少", "誰不吃辣", "廚師照這張單子", "決定買什麼菜", "備多少。", "晶片也一樣", "後面每一關", "都照著規格書去做。"],
 ["Like a banquet:", "first tell the chef", "how many tables, the budget,", "who can't eat spicy;", "the chef follows this order", "to decide what to buy", "and how much to prep.", "Chips are the same:", "every later step", "follows the spec sheet."],
 [("feast", "辦桌前", "hl"), ("count", "幾桌", "hl"), ("budget", "預算多少", "hl"), ("chili", "不吃辣", "hl"), ("cook", "廚師照這張單子", "hl"), ("buy", "買什麼菜", "hl"), ("chip", "晶片也一樣", "hl"), ("gate", "每一關", "hl"), ("spec", "規格書去做", "hl")],
 ["辦桌單＝規格書"], ["我們的比喻（Andy 選題清單）"], 0.15),
("s4", "trade", "麻煩的是，這幾項會互相拉扯。預算固定，想多上幾道菜，料就得換便宜的；晶片想算得更快，通常要塞更多電路，面積變大，也更耗電。所以寫規格，其實是在取捨。",
 ["麻煩的是", "這幾項會互相拉扯", "預算固定", "想多上幾道菜", "料就得換便宜的", "晶片想算得更快", "通常要塞更多電路", "面積變大", "也更耗電", "所以寫規格", "其實是在取捨。"],
 ["The catch:", "these items pull against each other.", "With a fixed budget,", "adding more dishes", "means cheaper ingredients;", "for a chip to run faster,", "it usually needs more circuits,", "so the area grows", "and it burns more power.", "So writing the spec", "is really about trade-offs."],
 [("pull", "互相拉扯", "hl"), ("fixed", "預算固定", "hl"), ("dish", "多上幾道菜", "hl"), ("cheap", "換便宜的", "hl"), ("fast", "算得更快", "hl"), ("more", "塞更多電路", "hl"), ("area", "面積變大", "hl"), ("power", "更耗電", "hl"), ("spec", "所以寫規格", ""), ("trade", "取捨", "hl")],
 ["取捨", "PPA"], ["EDA 廠商 PPA 說明", "設計技術部落格"], 0.15),
("s5", "origin", "這些條件通常不是工程師自己想的，多半是從客戶和市場的需求來。",
 ["這些條件", "通常不是", "工程師自己想的", "多半是從", "客戶和市場", "的需求來。"],
 ["These requirements", "usually aren't", "something engineers dream up;", "they mostly come", "from customers and the market's", "needs."],
 [("cond", "這些條件", "hl"), ("cust", "客戶", "hl"), ("mkt", "市場", "hl"), ("need", "需求來", "hl")],
 ["客戶需求", "市場需求"], ["市場需求文件寫作指南", "半導體 PRD 指南"], 0.15),
("s6", "late", "規格寫錯，後面的工作可能都白做；要是晶片做出來才發現，光罩往往得再做一次，時間和錢都再花一遍。",
 ["規格寫錯", "後面的工作", "可能都白做", "要是晶片做出來", "才發現", "光罩往往得", "再做一次", "時間和錢", "都再花一遍。"],
 ["If the spec is wrong,", "the work after it", "may all be wasted;", "if it's only found", "after the chip is made,", "the masks often have to", "be made again,", "and time and money", "are spent all over again."],
 [("wrong", "規格寫錯", "hl"), ("waste", "可能都白做", "hl"), ("made", "晶片做出來", ""), ("mask", "光罩往往得", "hl"), ("again", "再做一次", "hl"), ("time", "時間和錢", "hl"), ("twice", "再花一遍", "hl")],
 ["越晚發現越貴"], ["電子業技術文章", "ASIC 設計流程指南"], 0.15),
("s7", "close", "所以這份文件要先吵清楚，才輪到畫藍圖。",
 ["所以這份文件", "要先吵清楚", "才輪到畫藍圖。"],
 ["So this document must be", "hashed out first,", "before the blueprint is drawn."],
 [("doc", "這份文件", "hl"), ("argue", "先吵清楚", "hl"), ("plan", "畫藍圖", "hl")],
 ["定案章"], ["流程順序同幕 1 出處"], 0.15),
("s8", "cta", "留言「規格書」，我把完整解說傳給你。",
 ["留言「規格書」", "我把完整解說", "傳給你。"], ["Comment \"spec sheet\"", "and I'll send you", "the full explainer."],
 [("kw", "規格書", ""), ("send", "完整解說", "hl")], ["規格書"], ["示意動畫"], 0.15),
]
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "最高", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "矽", "量產", "義隆", "聯詠"]
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」]", "", z)) <= 11 or "AI" in z, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", "") or c[1].replace(" ", "") in "".join(zh).replace(" ", ""), (sid, c)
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
scenes[0]["props"]["hook"] = {"kicker": "IC 上游", "title": "設計晶片，第一步做什麼？", "size": 58, "top": 196}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["先把規格想清楚", "再畫藍圖"], "comment": "規格書", "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-system-compare）═════
FAR = "s9:start+400"
T0 = "s1:start-40"
def run(i, at, until=None, ramp=12, **kw):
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
def hid(lay, a, b, dur=1, o=0): return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
def sec(kind, at, until, title, tag, t=None, y=1066, h=330, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
VIS = []
def has(lay): return lay in ALL_LAYERS
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def arrive(lay, at, dur, rebound=0.06, **off):   # 從 off 位移處（片頭就在那裡）沿直線移到定位：緩起緩停＋到位時輕微回彈（3 幀）
    VIS.append(dict({"layer": lay, "at": T0, "until": at, "dur": dur}, **off))
    if rebound:
        k = {a: (rebound if v > 0 else -rebound) for a, v in off.items()}
        VIS.append(dict({"layer": lay, "at": at_off(at, dur - 1), "until": at_off(at, dur + 2), "dur": 3}, **k))
def leave(lay, at, dur, **off):   # 從定位沿直線移開（緩起緩停），之後停在那裡
    VIS.append(dict({"layer": lay, "at": at, "until": FAR, "dur": dur}, **off))
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, at=C, until=None, **kw): return sec(kind, at, until or nxt(sid), title, tag, t, cut=True, **kw)
I = INFO
DX, KX, BX, FX, TX, MX, RX = (I[k] for k in ("DX", "KX", "BX", "FX", "TX", "MX", "RX"))
CX0 = I["T"]["CX0"]; GATES = I["F"]["GATES"]
# ── 站別時間窗（硬切）──
STA = {"d": [(T0, "s2:start"), ("s7:start", FAR)], "k": [("s2:start", "s3:start")], "b": [("s3:start", "s3:chip")], "f": [("s3:chip", "s4:start")],
       "t": [("s4:start", "s5:start")], "m": [("s5:start", "s6:start")], "r": [("s6:start", "s7:start")]}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))
P = {}
# ── s1：空白裸晶（慢推）；念到「畫電路」鉛筆靠近又停住；念到「先寫一份文件」規格書從右側滑入桌面、書籤亮 ──
arrive("dBook", "s1:doc+4", 26, rebound=0.05, dx=14)
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", DX - 4.0, 8.4, 30.0, 30, 1), shot("start", DX - 3.0, 8.2, 26.0, 30, 80), shot("doc", DX + 2.5, 8.6, 32.0, 28)],
 "run": [run("dPencilMove", "draw", "s1:doc", 20), run("dBkTilt", "doc+20", "s2:start", 6)],
 "labels": [lab("dDie", "空白晶片（示意）", "Blank die (schematic)", "blue", "start+10", "doc"), lab("dBook", "規格書", "Spec sheet", "amber", "spec", "end")],
 "overlay": [card("s1", "sp-hook", "設計晶片，第一步做什麼？", "", {"chip": "chip", "draw": "draw", "doc": "doc", "spec": "spec"}, at="start")]}
# ── s2：規格書翻開，四欄依念到的字亮：勾選、指針、電量、成本牌翻牌 ──
for i in range(4): VIS.append(hid(f"kTick{i}", T0, at_off("s2:what", i * 14), 6))
VIS.append(hid("kCell4", T0, "s2:pwr+10", 6)); VIS.append(hid("kCell5", T0, "s2:pwr+20", 6))
for i in range(4): VIS.append(hid(f"kCell{i}", T0, "s2:pwr" if i else "s2:pwr-6", 6) if False else hid(f"kCell{i}", T0, at_off("s2:pwr", i * 4 - 4), 6))
P["s2"] = {"zoom": [{"to": "fields", "at": "start-10", "dur": 1}],
 "shot": [shot("start", KX, 1.0, 46.0, 62, 1), shot("pwr", KX + 1.0, 1.0, 40.0, 56, 40)],
 "run": [run("kNeedleRun", "fast", "s2:pwr", 40), run("kTagFlip", "cost", "s3:start", 24)],
 "labels": [lab("kList", "功能清單", "Functions", "blue", "what", "fast"), lab("kDial", "速度表", "Speed", "amber", "fast", "pwr"), lab("kBat", "電量", "Power", "amber", "pwr", "cost"), lab("kTag", "成本", "Cost", "blue", "cost", "end")],
 "overlay": [card("s2", "sp-fields", "規格書的四欄", "", {"what": "what", "fast": "fast", "pwr": "pwr", "cost": "cost"}, at="start")]}
# ── s3：辦桌（圓桌一張張出現）→ 點菜單 → 廚師工作台菜籃依單子裝菜 → 流程軌關卡燈依序亮 ──
for i in range(4): VIS.append(hid(f"bTbl{i}", T0, at_off("s3:feast", i * 8 - 12), 8))
VIS.append(hid("bCross", T0, "s3:chili", 6))
for i in range(6):
    VIS.append(hid(f"bVeg{i}", T0, at_off("s3:cook", 6 + i * 7), 2))
    arrive(f"bVeg{i}", at_off("s3:cook", 8 + i * 7), 12, rebound=0.0, dy=7)
arrive("fBook", "s3:chip", 1, rebound=0, dx=0) if False else None
VIS.append({"layer": "fBook", "at": "s3:chip+6", "until": FAR, "dur": 92, "dx": 19})
P["s3"] = {"zoom": [{"to": "feast", "at": "start-10", "dur": 1}],
 "shot": [shot("start", BX - 13.0, 2.0, 66.0, 34, 1), shot("count", BX + 3.0, 7.0, 24.0, 22, 30), shot("cook", BX + 10.0, 4.5, 84.0, 30, 30), shot("chip", FX - 1.5, 1.0, 62.0, 22, 30)],
 "run": [run("bWokPulse", "cook", "s3:chip", 6)] + [run(f"fLamp{i}", at_off("chip", f_), "s4:start", 6) for i, f_ in enumerate((34, 46, 54, 63, 75))],
 "labels": [lab("bTbl", "圓桌", "Round table", "blue", "feast", "count"), lab("bMenu", "點菜單", "Order sheet", "amber", "count", "cook-14"), lab("bWok", "廚師工作台", "Chef's station", "blue", "cook+6", "chip"), lab("fGate", "每一關", "Each stage", "amber", "gate", "end")],
 "overlay": [card("s3", "sp-menu", "辦桌單", "我們的比喻", {"feast": "feast", "count": "count", "budget": "budget", "chili": "chili", "cook": "cook", "buy": "buy"}, at="start", until="s3:chip"),
             card("s3", "sp-rule", "辦桌單＝規格書", "我們的比喻", {"chip": "chip", "gate": "gate", "spec": "spec"}, at="chip")]}
# ── s4：天平（菜多了、料換便宜）→ 速度推高、面積長大、電量上升、散熱片冒熱氣 → 滑桿回到平衡點、規格書寫定 ──
for i in range(3):
    VIS.append(hid(f"tDish{i}", T0, at_off("s4:dish", i * 12), 2)); arrive(f"tDish{i}", at_off("s4:dish", i * 12 + 2), 12, rebound=0.0, dy=6)
VIS.append({"layer": "tKnob0", "at": "s4:fast", "until": "s4:spec", "dur": 26, "dy": 4.2}); VIS.append({"layer": "tKnob0", "at": "s4:spec", "until": FAR, "dur": 26, "dy": 1.2})
VIS.append({"layer": "tKnob1", "at": "s4:area", "until": "s4:spec", "dur": 26, "dy": 3.6}); VIS.append({"layer": "tKnob1", "at": "s4:spec", "until": FAR, "dur": 26, "dy": 1.0})
VIS.append({"layer": "tKnob2", "at": "s4:power", "until": "s4:spec", "dur": 26, "dy": 4.0}); VIS.append({"layer": "tKnob2", "at": "s4:spec", "until": FAR, "dur": 26, "dy": 1.2})
VIS.append(hid("tDieBig", T0, "s4:area", 10)); VIS.append(hid("tChip", "s4:area", FAR, 10)); VIS.append(hid("tSinkB", T0, "s4:area", 10)); VIS.append(hid("tSink", "s4:area", FAR, 10))
for i in range(2, 6): VIS.append(hid(f"tCell{i}", T0, at_off("s4:power", (i - 2) * 7), 6))
VIS.append(hid("tSheet", T0, "s4:spec+10", 8))
for lay, dy in (("tPanL", -0.76), ("tPanR", 0.76), ("tDish0", -0.76), ("tDish1", -0.76), ("tDish2", -0.76)): VIS.append({"layer": lay, "at": "s4:dish+10", "until": FAR, "dur": 30, "dy": dy})
for i in range(3): VIS.append(hid(f"tPuff{i}", T0, at_off("s4:fast", 10 + i * 10), 8))
P["s4"] = {"zoom": [{"to": "trade", "at": "start-10", "dur": 1}],
 "shot": [shot("start", TX - 15.0, 8.6, 26.0, 20, 1), shot("fast", CX0 - 3.8, -1.6, 74.0, 24, 36), shot("spec", CX0 - 3.8, -1.6, 78.0, 20, 36)],
 "run": [run("tBeamSwing", "dish+10", "s5:start", 30), run("tGradeFlip", "cheap", "s5:start", 26)],
 "labels": [lab("tScale", "辦桌天平（比喻）", "Banquet scale (analogy)", "amber", "start+10", "fast"), lab("tSl", "三支滑桿", "Three sliders", "blue", "fast+36", "area-6"), lab("tDie", "晶片面積", "Die area", "amber", "area", "power-10")],
 "overlay": [card("s4", "sp-budget", "預算固定", "我們的比喻", {"pull": "pull", "fixed": "fixed", "dish": "dish", "cheap": "cheap"}, at="start", until="s4:fast"),
             card("s4", "sp-ppa", "速度↑ → 面積↑、耗電↑", "PPA", {"fast": "fast", "more": "more", "area": "area", "power": "power"}, at="fast", until="s4:spec"),
             card("s4", "sp-trade", "寫規格就是取捨", "", {"spec": "spec", "trade": "trade"}, at="spec")]}
# ── s5：客戶（藍）、市場（橘）各 3 張有字的需求卡先輕浮動，念到「客戶」「市場」依序流進規格書；書每吸一張微彈、封面轉深藍 ──
DXS = {0: 9.75, 1: 6.85, 2: 3.95}
for i in range(6):
    u = i < 3; k = i % 3; st = at_off("s5:cust", -6 + (2 - k) * 8) if u else at_off("s5:mkt", (2 - k) * 6)
    VIS.append({"layer": f"mCard{i}", "at": "s5:start+10", "until": "s5:cust-12", "dur": 20, "dy": 0.3})
    VIS.append({"layer": f"mCard{i}", "at": st, "until": FAR, "dur": 16, "dx": DXS[k]})
    VIS.append(hid(f"mCard{i}", at_off(st, 16), FAR, 3))
    for L_ in ("mBookL", "mCover2"): VIS.append({"layer": L_, "at": at_off(st, 16), "until": at_off(st, 20), "dur": 3, "dy": 0.3})
VIS.append(hid("mCover2", T0, at_off("s5:mkt", 28), 10))
P["s5"] = {"zoom": [{"to": "origin", "at": "start-10", "dur": 1}],
 "shot": [shot("start-30", MX, 1.4, 66.0, 28, 1), shot("start", MX, 1.2, 62.0, 28, 150)],
 "run": [], "labels": [lab("mBook", "規格書", "Spec sheet", "amber", "cust", "end")],
 "overlay": [card("s5", "sp-need", "條件從哪來", "", {"cond": "cond", "cust": "cust", "mkt": "mkt", "need": "need"}, at="start")]}
# ── s6：晶圓紅叉蓋章 → 光罩架上幾片滑出、再一片片放入；沙漏翻轉、錢幣堆變矮 ──
VIS.append(hid("rCross", T0, "s6:wrong-8", 1)); arrive("rCross", "s6:wrong", 10, rebound=0.05, dy=3.5)
for i in (0, 1, 5): VIS.append(hid(f"rNew{i}", T0, FAR, 1)); VIS.append(hid(f"rBad{i}", T0, FAR, 1))
for k, i in enumerate((2, 3, 4)):
    leave(f"rMask{i}", at_off("s6:mask", k * 6), 20, dz=14 + 5 * k, dx=-1.5 + 1.5 * k)
    VIS.append(hid(f"rBad{i}", T0, at_off("s6:mask", k * 6 - 2), 2)); leave(f"rBad{i}", at_off("s6:mask", k * 6), 20, dz=14 + 5 * k, dx=-1.5 + 1.5 * k); VIS.append(hid(f"rBad{i}", at_off("s6:mask", k * 6 + 28), FAR, 4))
    VIS.append(hid(f"rMask{i}", at_off("s6:mask", k * 6 + 28), FAR, 4))
    VIS.append(hid(f"rNew{i}", T0, at_off("s6:again", k * 9 - 2), 2)); arrive(f"rNew{i}", at_off("s6:again", k * 9), 18, rebound=0.04, dz=16)
for k, i in enumerate((3, 2, 1)): VIS.append(hid(f"rCoin{i}", at_off("s6:twice", k * 8), FAR, 6))
P["s6"] = {"zoom": [{"to": "late", "at": "start-10", "dur": 1}],
 "shot": [shot("start", RX - 12.0, -2.2, 52.0, 36, 1), shot("mask", RX + 10.2, 5.5, 74.0, 18, 36)],
 "run": [run("rHgFlip", "time", "s7:start", 30)],
 "labels": [lab("rWafer", "晶圓", "Wafer", "blue", "start+10", "mask"), lab("rGlass", "時間", "Time", "blue", "time+4", "end")],
 "overlay": [card("s6", "sp-late", "寫錯的代價", "", {"wrong": "wrong", "waste": "waste", "made": "made"}, at="start", until="s6:mask"),
             card("s6", "sp-cost", "越晚發現越貴（示意）", "", {"mask": "mask", "again": "again", "time": "time", "twice": "twice"}, at="mask")]}
# ── s7：規格書蓋「定案」章，推到繪圖桌（藍圖）──
VIS.append(hid("dMark", T0, "s7:argue+8", 2)); VIS.append(hid("dStamp", T0, "s7:argue-12", 2))
arrive("dStamp", "s7:argue", 10, rebound=0.0, dy=3); leave("dStamp", "s7:argue+16", 12, dy=3); VIS.append(hid("dStamp", "s7:argue+30", FAR, 2))
for l in ("dBook", "dMark"): VIS.append({"layer": l, "at": "s7:plan", "until": FAR, "dur": 30, "dx": 10, "dy": -0.4})
P["s7"] = {"zoom": [{"to": "close", "at": "start-10", "dur": 1}],
 "shot": [shot("start", DX + 5.0, 8.6, 32.0, 30, 1), shot("plan-24", DX + 13.0, 3.2, 56.0, 30, 36)],
 "overlay": [card("s7", "sp-stamp", "先把規格吵清楚", "", {"doc": "doc", "argue": "argue", "plan": "plan"}, at="start")]}
# ── s8：同一張桌子慢拉遠，留言「規格書」 ──
P["s8"] = {"zoom": [{"to": "end", "at": "start-10", "dur": 1}],
 "shot": [shot("start-30", DX + 13.0, 3.2, 56.0, 28, 1), shot("start", DX + 13.0, 3.6, 66.0, 26, 80)],
 "overlay": [card("s8", "sp-cta", "想看完整解說？", "", {"kw": "kw", "send": "send"})]}
P["s1"]["shift"] = VIS
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
_stp = os.path.join(HERE, "shot_tune.json")
FIXED = {"s3#0", "s3#2", "s3#3", "s4#1", "s4#2", "s5#0", "s5#1", "s6#0", "s6#1", "s7#1", "s8#0", "s8#1"}   # 全部手調：站內物件尺寸差很大，shot-tune 自動算會裁到
SHOT_TUNE = json.load(open(_stp)) if os.path.exists(_stp) else {}
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE and k not in FIXED: o["y"], o["d"] = SHOT_TUNE[k]
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "晶片的規格書", "THE SPEC SHEET", "3 m", "1 m"), lv("fields", "規格書四欄", "FOUR FIELDS", "5 m", "1 m"), lv("feast", "比喻：辦桌", "BANQUET", "5 m", "1 m"),
          lv("trade", "取捨", "TRADE-OFFS", "5 m", "1 m"), lv("origin", "條件從哪來", "REQUIREMENTS", "5 m", "1 m"), lv("late", "寫錯的代價", "COST OF ERROR", "5 m", "1 m"),
          lv("close", "先吵清楚", "SETTLE FIRST", "3 m", "1 m"), lv("end", "規格書", "SPEC SHEET", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "想清楚要做什麼：晶片的規格書（IC 上游第 2 集）（科技透明圈）", "asOf": "2026/12/05", "stage": "three", "styleVersion": 3, "seriesFirst": False,
       "_開場豁免": "IC 上游第 2 集：開場用獨立問句鉤子（#104，不說上一集、不重講總覽）→ kicker 寫「IC 上游」；片尾只說「才輪到畫藍圖」，不導向下一集（#122）。",
       "channel": {"name": "科技透明圈", "tag": "IC 上游：規格書", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "本版為無聲預覽，不配音、不送 TTS；金手指（#96）配音另案申請"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0, "scanLines": False},
       "cover": {"title": ["晶片的", "規格書"], "sub": "第一步先寫什麼？", "frame": 150}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
for s in scenes:
    t = s.get("tts") or ""
    for r in SUBST:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z]|[A-Z]{2}", t): bad.append((s["id"], "數字或英文（大寫字母要拆開念）"))
n = sum(len(re.sub(r"[，。？！、；：「」\s]", "", s.get("narration") or "")) for s in scenes)
nAI = sum(len(re.sub(r"[，。？！、；：「」\s]", "", (s.get("narration") or "").replace("AI", "A"))) for s in scenes)
nv = [s for s in scenes if s.get("narration")]
speech = n / SPEED; tails = (len(nv) - 1) * (HOLD_SEC + 0.15)
tot = sum(s["durationSec"] for s in scenes)
print(f"念稿字數 {n}（AI 算一字＝{nAI}）｜替身字問題 {bad}｜無聲估計片長 {tot:.1f} 秒（含片尾卡 3.2）｜說話估 {speech:.1f} 秒＋換幕 {len(nv) - 1}×{HOLD_SEC + 0.15:.2f}＝含停頓字速 {nAI / (nAI / SPEED + tails):.2f} 字／秒（目標 4.20–4.45（v7））")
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
    # 鏡頭停留（v7）：相鄰兩個鏡頭關鍵格（含幕首、幕尾）≥1.5 秒；公司卡從念到起到幕尾或換卡 ≥2.0 秒（輝達 ≥2.5）；公司卡期間不得換鏡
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
    print(f"鏡頭最短 {mins:.2f} 秒；公司卡最短 {minco:.2f} 秒；不足：{bad_shot}")
    tl_end = max(x["startFrame"] + x["durationFrames"] for x in _tl.values())
    print(f"時間軸總長 {tl_end / 30:.2f} 秒")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
