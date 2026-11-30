"""tech-downstream 腳本產生器：python3 videos/tech-downstream/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
系列 3 開頭總覽：晶片做好之後還要經過哪幾關，台灣各家做什麼（前一集 M6 材料分析與故障分析；下一集 3-1 晶圓切割與薄化）。念稿定稿於 script.md。
產生：python3 videos/tech-downstream/genscript.py → node scripts/three/silent-timeline.mjs tech-downstream → 再跑一次本檔。配音後 align 產生新 timeline.json，再跑一次本檔。
2D 卡：src/components/three/HudDownstream.tsx（dsn-*）。3D 站點搬自下游各集（gen-model.mjs）。寫法照 tech-tester/genscript.py。
Andy 規則：第 38 條不加運作音效；第 39 條旁白間無聲 ≤1 秒；第 40 條公司卡 ≥1.2 秒×家數＋1.5、念完最後一家後 ≥1 秒才換幕；lessons 101 不放查證日期框。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
ASOF = "2026/11/30"
S = [
("s1", "hook", "前一集說要切晶圓，切完就能用嗎？還不行，先看整個下游。",
 ["前一集說要切晶圓", "切完就能用嗎？", "還不行", "先看整個下游"], ["Last time: dice the wafer.", "Is a chip ready once it's cut?", "Not yet.", "First, the whole downstream."],
 [("prev", "前一集"), ("cut", "切晶圓"), ("use", "能用嗎"), ("no", "還不行"), ("down", "下游")], ["切晶圓", "下游"], ["示意動畫，不是量測"], 0.0),
("s2", "you", "晶片又小又脆，像雞蛋，要裝盒才帶得走；晶片也得包好。",
 ["晶片又小又脆", "像雞蛋", "要裝盒才帶得走", "晶片也得包好"], ["Chips are tiny and fragile,", "like an egg:", "it needs a carton to travel.", "Chips must be packaged too."],
 [("tiny", "又小"), ("frag", "又脆"), ("egg", "雞蛋"), ("box", "裝盒"), ("pack", "包好")], ["又小又脆", "雞蛋", "包好"], ["示意動畫，不是量測"], 0.15),
("s3", "mechanism", "第一關切割，晶圓磨薄，再沿格線切開。",
 ["第一關切割", "晶圓磨薄", "再沿格線切開"], ["Stage one: dicing.", "Grind the wafer thin,", "then cut along the grid."],
 [("cut", "切割"), ("thin", "磨薄"), ("grid", "格線"), ("dice", "切開")], ["切割", "磨薄", "格線"], ["DISCO 官方應用說明（研磨、切割）；示意"], 0.15),
("s4", "mechanism", "第二關封裝，替晶片接線、包好：打線、覆晶、扇出和先進封裝。",
 ["第二關封裝", "替晶片接線　包好", "打線　覆晶", "扇出和先進封裝"], ["Stage two: packaging,", "wiring the chip and sealing it:", "wire bond, flip chip,", "fan-out and advanced packaging."],
 [("pkg", "封裝"), ("wire", "接線"), ("seal", "包好"), ("wb", "打線"), ("fc", "覆晶"), ("fo", "扇出"), ("adv", "先進封裝")], ["封裝", "打線", "覆晶"], ["日月光官網（覆晶、扇出）；示意"], 0.15),
("s5", "mechanism", "很多封裝底下墊著載板，像轉接頭讓粗細兩頭接起來，把細接點放寬給主機板。",
 ["很多封裝底下", "墊著載板", "像轉接頭", "讓粗細兩頭接起來", "把細接點", "放寬給主機板"], ["Under many packages", "sits a substrate,", "like an adapter", "joining a fine end to a coarse one:", "it takes the chip's tiny contacts", "and spreads them out for the board."],
 [("sub", "載板"), ("adp", "轉接頭"), ("two", "兩頭"), ("fine", "細接點"), ("wide", "放寬"), ("mb", "給主機板")], ["載板", "轉接頭", "主機板"], ["專利 US 8993378、ECTC 2023；示意"], 0.15),
("s6", "mechanism", "第三關測試，像體檢一項項驗，不合格不放行；晶片也是，壞的挑掉。",
 ["第三關測試", "像體檢一項項驗", "不合格不放行", "晶片也是", "壞的挑掉"], ["Stage three: testing.", "Like a checkup, item by item:", "fail and you don't pass.", "Chips are the same:", "bad ones are picked out."],
 [("test", "測試"), ("check", "體檢"), ("item", "一項項"), ("fail", "不合格"), ("chip", "晶片也是"), ("bad", "壞的")], ["測試", "體檢", "挑掉"], ["專利 US 10118200；示意"], 0.15),
("s7", "twist", "第四關通路，像批發商整批買、拆小量賣，分給工廠。最後焊到主機板。",
 ["第四關通路", "像批發商", "整批買　拆小量賣", "分給工廠", "最後焊到主機板"], ["Stage four: distribution,", "like a wholesaler:", "buy in bulk, sell in small lots,", "handing chips out to factories.", "Finally, they're soldered to boards."],
 [("dist", "通路"), ("whole", "批發商"), ("bulk", "整批買"), ("small", "拆小量"), ("fab", "分給工廠"), ("last", "最後"), ("solder", "焊到")], ["通路", "批發商", "主機板"], ["TechNews、經濟日報；示意"], 0.15),
("s8", "payoff", "台灣誰在做？日月光投控，打線到先進封裝都做；力成記憶體封測起家，也做扇出。",
 ["台灣誰在做？", "日月光投控", "打線到先進封裝都做", "力成記憶體封測起家", "也做扇出"], ["Who does it in Taiwan?", "ASE Technology Holding", "does wire bond through advanced packaging;", "Powertech started in memory packaging and test", "and is also working on fan-out."],
 [("tw", "台灣"), ("ase", "日月光"), ("all", "都做"), ("pti", "力成"), ("mem", "記憶體"), ("fo", "扇出")], ["日月光投控", "力成", "扇出"], ["日月光官網、工商時報、TechNews"], 0.15),
("s9", "payoff", "載板有欣興、南電、景碩；測試有京元電子，專門測晶片。",
 ["載板有欣興", "南電　景碩", "測試有京元電子", "專門測晶片"], ["Substrates: Unimicron,", "Nan Ya PCB and Kinsus.", "Testing: King Yuan Electronics,", "a dedicated chip tester."],
 [("sub", "載板"), ("uni", "欣興"), ("nya", "南電"), ("kin", "景碩"), ("kyec", "京元"), ("only", "專門測")], ["欣興", "南電", "京元電子"], ["TrendForce、經濟日報、中央社"], 0.15),
("s10", "payoff", "通路有大聯大、文曄，代理很多原廠。",
 ["通路有大聯大　文曄", "代理很多原廠"], ["Distribution: WPG and WT Microelectronics,", "agents for many chipmakers."],
 [("dist", "通路"), ("wpg", "大聯大"), ("wt", "文曄"), ("agent", "代理")], ["大聯大", "文曄", "通路"], ["TechNews、經濟日報、文曄官網"], 0.15),
("s11", "cta", "一片晶圓怎麼切？下一集看晶圓切割與薄化。留言下游，拿資料。",
 ["一片晶圓怎麼切？", "下一集看", "晶圓切割與薄化", "留言「下游」", "拿資料"], ["How do you cut a wafer?", "Next episode:", "wafer dicing and thinning.", "Comment \"downstream\"", "for the full notes."],
 [("how", "怎麼切"), ("next", "下一集"), ("dice", "切割"), ("kw", "留言")], ["晶圓切割", "下游", "留言"], ["示意動畫，不是量測"], 0.15),
]
HOLD = 0.12  # 2026/11/30 v2：幕間停頓由 ALIGN_GAP_MAX=0.45 封頂（新規格句號後 0.45 秒）；hold 只補不足
TTS_SUB = {"文曄": "文葉"}
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    assert "上" not in nar and "量測" not in nar and "矽" not in nar, ("念稿禁字", sid)
    for z in zh: assert len(re.sub(r"[ 　，。？「」、]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？、「」]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", "").replace("　", ""), (sid, c)
    nch = len(re.sub(r"[，。？！、；：\s]", "", nar))
    hold = HOLD; dur = round(0.2 + head + nch / 5.2 + hold, 1)
    tts = nar
    for a, b in TTS_SUB.items(): tts = tts.replace(a, b)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts,
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [{"id": a, "text": b} for a, b in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = hold
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "接上集：材料分析與故障分析", "title": "切完就能用嗎？", "size": 120, "top": 272}
END = f"s{len(S) + 1}"
scenes.append({"id": END, "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"next": "晶圓切割與薄化", "trail": ["下游第一關"], "comment": "下游", "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-tester）═════
FAR = f"{END}:start+400"
T0 = "s1:start-40"
def run(i, at, until=None, ramp=6, **kw):
    assert i in MODEL["actions"], i
    d = {"id": i, "at": at, "ramp": ramp}
    if until: d["until"] = until
    d.update(kw); return d
def lab(part, text, en, color, at, until, xy=None, **kw):
    assert part in MODEL["anchors"], part
    d = {"part": part, "text": text, "en": en, "color": color, "at": at, "until": until, "cut": True}
    if xy: d["xy"] = xy
    d.update(kw); return d
YAW = [0.0]
def shot(at, x, y, d, elev, dur=30, yaw=0.0):
    o = {"at": at, "dur": dur, "x": round(x, 3), "y": y, "d": d, "elev": elev}
    if abs(yaw - YAW[0]) > 1e-6: o["yaw"] = round(yaw - YAW[0], 4); YAW[0] = yaw
    return o
def hid(lay, a, b, dur=10, o=0): return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
def mv(lay, a, b, dur=22, **kw):
    assert lay in ALL_LAYERS, lay
    d = {"layer": lay, "at": a, "until": b, "dur": dur}; d.update(kw); return d
def sec(kind, at, until, title, tag, t=None, y=1066, h=330, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
VIS = []
def drop(lay, at, dy=6.0, dur=16, bounce=0.06):
    VIS.append({"layer": lay, "at": T0, "until": at, "dur": dur, "dy": dy, "fallIn": True, "bounce": bounce, "opacity": 0})
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"

# ── 第 40 條：公司卡延長（依 timeline.json 自動算）──
_tlp = os.path.join(HERE, "timeline.json")
_tl = {x["id"]: x for x in json.load(open(_tlp))["scenes"]} if os.path.exists(_tlp) else {}
def ext_frames(sid, n, last_cue, name_len):
    nx = f"s{int(sid[1:]) + 1}"
    if sid not in _tl or nx not in _tl: return 0
    c0, c1 = _tl[sid]["voiceStartFrame"] - 3, _tl[nx]["voiceStartFrame"] - 3
    lc = next((c["frame"] for c in _tl[sid]["cues"] if c["id"] == last_cue), c0)
    need = round(max(3.5, 1.2 * n + 1.5) * 30) + 6
    return max(0, need - (c1 - c0), (lc + name_len * 6 + 30 + 3) - c1)
# v2：s10 不再延長 s9 的卡（s10 一開口就換到通路站），改由 s10 的卡保留 s9 四家（第 40 條：四家顯示 ≥6.3 秒）
EXTN = {"s9": ext_frames("s8", 2, "pti", 2), "s10": 0, "s11": ext_frames("s10", 2, "wt", 2)}
def SA(sid):
    n = EXTN.get(sid, 0); return f"voice{n - 3:+d}" if n else C
def SC(sid):
    n = EXTN.get(sid, 0); return f"voice{n - 4:+d}" if n else CC
def card(sid, kind, title, tag, t=None, **kw):
    return sec(kind, SA(sid), nxt(sid), title, tag, t, cut=True, **kw)
def carry(sid):
    if not EXTN.get(sid): return []
    pv = f"s{int(sid[1:]) - 1}"; o = json.loads(json.dumps(next(x for x in OWN[pv]["overlay"] if x.get("type") == "section")))
    o["at"], o["until"] = C, SA(sid)
    if "t" in o: o["t"] = {k: {"at": (v["at"] if ":" in v["at"] else f"{pv}:{v['at']}")} for k, v in o["t"].items()}
    return [o]

# ═════ 各站顯示時段：每站只在用到它的幕出現（其他時間隱藏，省渲染、不穿幫）═════
ST = INFO["ST"]
def W(k): return f"s{k}:{SC(f's{k}')}" if k > 1 else T0
def E(k): return f"s{k + 1}:{SC(f's{k + 1}')}" if k < len(S) else FAR
GROUPS = {"dc": [(1, 1), (3, 3), (11, 11)], "kb": [(2, 2), (5, 5)], "wb": [(4, 4)], "ts": [(6, 6)], "ir": [(7, 7)], "in": [(7, 7)], "co": [(8, 10)]}
LAYS = {k: list(v["layers"]) for k, v in ST.items()}
LAYS["dc"] += ["fldc"]; LAYS["ts"] += ["flts"]; LAYS["ir"] += ["flir"]
LAYS["co"] = [l for l in ALL_LAYERS if re.match(r"^co[A-Z]", l)] + ["flco"]
WIN = {}
for g, rng in GROUPS.items():
    WIN[g] = [(W(a), E(b)) for a, b in rng]
# s7 前半通路倉庫、念到「最後」切到主機板
WIN["ir"] = [(W(7), "s7:last-2")]; WIN["in"] = [("s7:last-2", E(7))]
for g, wins in WIN.items():
    for l in LAYS[g]:
        prev = T0
        for a, b in wins:
            if a != T0: VIS.append(hid(l, prev, a, 1))
            prev = b
        if prev != FAR: VIS.append(hid(l, prev, FAR, 1))

# ── 站 K：s2 只看裸晶片（載板、錫球、主機板先藏起來）→ s5 三層爆炸（晶片往上、載板中間、主機板往下）→ 組回 ──
for l in ("kbSub", "kbBalls", "kbMb"): VIS.append(hid(l, "s2:start-2", "s5:voice-4", 1))
VIS += [mv("kbChip", "s5:sub+4", "s5:mb+4", 18, dy=2.4), mv("kbBumps", "s5:sub+4", "s5:mb+4", 18, dy=2.4), mv("kbChipGlow", "s5:sub+4", "s5:mb+4", 18, dy=2.4),
        mv("kbMb", "s5:sub+8", "s5:mb+4", 18, dy=-3.0)]
VIS.append(hid("wbMoldA", T0, FAR, 1))
# ── 站 C：念到才落下（名牌台）──
CO = {"ase": "s8:voice-4", "pti": "s8:pti-6", "unimicron": "s9:voice-4", "nanyapcb": "s9:nya-6", "kinsus": "s9:kin-6", "kyec": "s9:kyec-6", "wpg": "s10:voice-4", "wt": "s10:wt-6"}
for name, at in CO.items():
    drop(f"co{name[0].toUpperCase() if False else name[0].upper()}{name[1:]}", at, 3.0, 14)

# ═════ 各幕 ═════
DX = lambda g: ST[g]["X"]
D0, K0, B0, T0X, R0, N0 = DX("dc"), DX("kb"), DX("wb"), DX("ts"), DX("ir"), DX("in")
dxs = lambda g: ST[g]["dx"]
CXg = INFO["CO"]
P = {}
P["s1"] = {"zoom": [{"to": "cut", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", D0 + 1.0, 9.0, 109, 30, 1), shot("start", D0 + 1.0, 9.0, 101, 28, 150)],
 "shift": VIS,
 "run": [run("dcTableFeed", "start-30", "s2:start", 6), run("dcBladeSpin", "start-30", "s2:start", 6), run("dcWater", "start-30", "s2:start", 6), run("dcWater2", "start-30", "s2:start", 6)],
 "labels": [lab("dcWafer", "晶圓", "Wafer", "blue", "cut-4", "end"), lab("dcBlade", "切割刀片", "Dicing blade", "amber", "use-4", "end")],
 "overlay": [sec("dsn-hook", "start", nxt("s1"), "系列 3・下游總覽", "示意", {"prev": "prev", "use": "use", "no": "no", "down": "down"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "stack", "at": CC, "dur": 1}],
 "shot": [shot(CC, K0, 1.2, 30, 30, 1), shot("start", K0, 1.0, 26, 28, 120)],
 "labels": [lab("kbChip", "裸晶片", "Bare die", "amber", "tiny", "end", xy=[260, 330])],
 "run": [run("kbChipGlow", "frag", "s3:start", 6)],
 "overlay": [card("s2", "dsn-why", "為什麼要有下游", "示意", {"tiny": "tiny", "frag": "frag", "egg": "egg", "box": "box", "pack": "pack"})]}
P["s3"] = {"zoom": [{"to": "cut", "at": CC, "dur": 1}],
 "shot": [shot(CC, D0 + 0.4, 9.82, 58, 6, 1, yaw=-0.75), shot("thin", D0 + 0.4, 9.62, 58, 6, 40, yaw=-0.75), shot("grid", D0 + 1.0, 9.02, 56, 8, 24, yaw=-0.35)],
 "labels": [lab("dcBlade", "鑽石刀片", "Diamond blade", "amber", "cut+4", "end", xy=[260, 330]), lab("dcNozzle", "冷卻水", "Coolant", "blue", "grid-12", "end", xy=[820, 330]), lab("dcWafer", "晶圓", "Wafer", "blue", "cut+4", "grid-14", xy=[820, 330])],
 "run": [run("dcBladeSpin", "start", "s4:start", 6), run("dcWater", "start", "s4:start", 6), run("dcWater2", "start", "s4:start", 6), run("dcSawDust", "grid", "s4:start", 6), run("dcTableFeed", "grid", "s4:start", 6)],
 "overlay": [card("s3", "dsn-cut", "第一關：切割與薄化", "示意", {"cut": "cut", "thin": "thin", "grid": "grid", "dice": "dice"})]}
P["s4"] = {"zoom": [{"to": "pkg", "at": CC, "dur": 1}],
 "shot": [shot(CC, B0, -4.0, 62, 42, 1, yaw=0.0), shot("pkg", B0, -4.0, 56, 40, 60), shot("wb-6", B0 + 1.0, -3.0, 46, 46, 50)],
 "labels": [lab("wbDieA", "晶片", "Die", "blue", "pkg", "end", xy=[260, 330]), lab("wbWireA", "金線（打線）", "Bond wires", "amber", "wire", "end", xy=[780, 330]), lab("wbPadA", "焊墊", "Bond pads", "blue", "seal", "end", xy=[780, 990])],
 "run": [run("wbPadPulseA", "wire-6", "s5:start", 6), run("wbLeadPulseA", "wire", "s5:start", 6), run("wbCurrentA", "wb-4", "s5:start", 6)],
 "overlay": [card("s4", "dsn-pkg", "第二關：封裝的四種接法", "示意", {"pkg": "pkg", "wire": "wire", "seal": "seal", "wb": "wb", "fc": "fc", "fo": "fo", "adv": "adv"})]}
P["s5"] = {"zoom": [{"to": "stack", "at": CC, "dur": 1}],
 "shot": [shot(CC, K0, 0.0, 56, 22, 1), shot("sub", K0, -0.6, 52, 22, 40)],
 "labels": [lab("kbChip", "晶片", "Chip", "blue", "sub+8", "end", xy=[260, 330]), lab("kbSub", "載板", "Substrate", "amber", "sub+12", "end", xy=[820, 330])],
 "run": [run("kbChipGlow", "fine", "s6:start", 6)],
 "overlay": [card("s5", "dsn-sub", "載板：晶片底下的轉接頭", "示意", {"sub": "sub", "adp": "adp", "two": "two", "fine": "fine", "wide": "wide", "mb": "mb"})]}
P["s6"] = {"zoom": [{"to": "test", "at": CC, "dur": 1}],
 "shot": [shot(CC, T0X - 0.8, 6.4, 70, 20, 1), shot("test", T0X - 0.8, 6.0, 64, 18, 90)],
 "labels": [lab("tsTMain", "測試機", "Tester", "blue", "test", "end"), lab("tsTHand", "分選機", "Handler", "blue", "item", "end"), lab("tsTSock", "測試座", "Test socket", "amber", "chip", "end")],
 "run": [run("tsTSigOut", "check", "s7:start", 8), run("tsTSigBack", "item", "s7:start", 8)],
 "overlay": [card("s6", "dsn-test", "第三關：測試", "示意", {"test": "test", "check": "check", "item": "item", "fail": "fail", "chip": "chip", "bad": "bad"})]}
P["s7"] = {"zoom": [{"to": "dist", "at": CC, "dur": 1}, {"to": "board", "at": "last-2", "dur": 1}],
 "shot": [shot(CC, R0 - 1.5, 2.2, 49, 18, 1), shot("bulk", R0 - 1.5, 2.0, 46, 18, 60), shot("last-2", N0 - 0.2, 0.0, 32, 32, 1)],
 "labels": [lab("irCRackA", "通路倉庫", "Warehouse", "blue", "dist", "last-8", xy=[300, 330]), lab("irCShelfA", "分批送到工廠", "To factories", "amber", "small", "last-8", xy=[780, 330]),
            lab("inNChipA", "晶片焊到主機板", "Soldered to the board", "amber", "last", "end")],
 "run": [run("irCGo", "small", "s7:last", 6), run("inNSig", "solder", "s8:start", 6)],
 "overlay": [card("s7", "dsn-dist", "第四關：通路，最後焊到主機板", "示意", {"dist": "dist", "whole": "whole", "bulk": "bulk", "small": "small", "fab": "fab", "last": "last", "solder": "solder"})]}
G = INFO["CO"]
gx = lambda names: sum(G[n] for n in names) / len(names)
P["s8"] = {"zoom": [{"to": "co", "at": CC, "dur": 1}],
 "shot": [shot(CC, gx(["ase", "pti"]), 3.8, 47, 10, 1)],
 "overlay": [card("s8", "dsn-co1", "台灣誰在做：封裝", "公司說法、媒體報導", {"tw": "tw", "ase": "ase", "all": "all", "pti": "pti", "mem": "mem", "fo": "fo"})]}
P["s9"] = {"zoom": [{"to": "co", "at": SC("s9"), "dur": 1}],
 "shot": [shot(SC("s9"), G["nanyapcb"], 3.6, 68, 11, 1), shot("kyec-10", G["kinsus"] + 3.0, 3.6, 46, 11, 20)],
 "overlay": [card("s9", "dsn-co2", "台灣誰在做：載板、測試", "公司說法、媒體報導", {"sub": "sub", "uni": "uni", "nya": "nya", "kin": "kin", "kyec": "kyec", "only": "only"})]}
P["s10"] = {"zoom": [{"to": "co", "at": SC("s10"), "dur": 1}],
 "shot": [shot(SC("s10"), gx(["wpg", "wt"]), 3.8, 47, 10, 1)],
 "overlay": [card("s10", "dsn-co3", "台灣誰在做：載板、測試、通路", "公司說法、媒體報導", {"uni": "s9:uni", "nya": "s9:nya", "kin": "s9:kin", "kyec": "s9:kyec", "dist": "dist", "wpg": "wpg", "wt": "wt", "agent": "agent"})]}
P["s11"] = {"zoom": [{"to": "cut", "at": SC("s11"), "dur": 1}],
 "shot": [shot(SC("s11"), D0 + 1.0, 9.0, 101, 28, 1), shot("next", D0 + 0.4, 9.6, 70, 12, 90, yaw=-0.5)],
 "labels": [lab("dcWafer", "下一集：晶圓切割", "Next: wafer dicing", "amber", "next", "end")],
 "run": [run("dcBladeSpin", "start", f"{END}:start", 6), run("dcWater", "how", f"{END}:start", 6), run("dcTableFeed", "how", f"{END}:start", 6)],
 "overlay": [card("s11", "dsn-next", "下一集：晶圓切割與薄化", "示意", {"how": "how", "next": "next", "dice": "dice", "kw": "kw"})]}
OWN = {k: json.loads(json.dumps(v)) for k, v in P.items()}
for sid in EXTN:
    if EXTN[sid]: P[sid]["overlay"] = carry(sid) + P[sid]["overlay"]
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])

lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("cut", "切割機（示意）", "DICING SAW", "60 cm", "10 cm"), lv("stack", "晶片・載板・主機板（示意）", "CHIP STACK", "30 mm", "5 mm"),
          lv("pkg", "導線架上的晶片（示意）", "WIRE BOND", "20 mm", "1 mm"), lv("test", "測試區（示意）", "TEST CELL", "2 m", "50 cm"),
          lv("dist", "通路倉庫（示意）", "WAREHOUSE", "10 m", "1 m"), lv("board", "主機板（示意）", "BOARD", "50 cm", "5 cm"), lv("co", "台灣公司（示意）", "TAIWAN", "10 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-downstream", "prevEpisode": "M6：材料分析與故障分析", "title": "下游總覽：晶片做好之後還要經過哪幾關（科技透明圈）", "asOf": ASOF, "styleVersion": 3, "stage": "three",
       "channel": {"name": "科技透明圈", "tag": "晶片往下游走", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指第三版（tech-andy-fixes 第 34 條）；第 43 條 API 配音由 tts-pitch-take.sh"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意，非特定廠牌實機"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["晶片做好後", "還要過幾關"], "sub": "切割・封裝・測試・通路", "frame": 40}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
subst = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
for s in scenes:
    t = s.get("tts") or ""
    for r in subst:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z]|[A-Z]{2}", t): bad.append((s["id"], "數字或英文"))
n = sum(len(re.sub(r"[，。？！、；：\s]", "", s.get("narration") or "")) for s in scenes)
tot = sum(s["durationSec"] for s in scenes)
print("念稿字數", n, "問題", bad, "無聲估計片長", round(tot, 1), "秒；公司卡延長", EXTN)
if _tl:
    def fr(sid, a):
        if ":" in a: sid, a = a.split(":")
        m = re.match(r"([a-z0-9]+?)([+-]\d+)?$", a); c, o = m.group(1), int(m.group(2) or 0); t = _tl[sid]
        b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["startFrame"] + t["durationFrames"]}.get(c)
        return (b if b is not None else next(x["frame"] for x in t["cues"] if x["id"] == c)) + o
    short = [(sc["id"], l["text"], fr(sc["id"], l["until"]) - fr(sc["id"], l["at"])) for sc in scenes for l in sc["props"].get("labels", [])]
    print("標籤 <45 幀：", [x for x in short if x[2] < 45])
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
