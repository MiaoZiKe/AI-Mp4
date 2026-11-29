"""tech-tester 腳本產生器：python3 videos/tech-tester/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
3-14：測試的三種機器（科技透明圈 系列 3；前一集 3-10 玻璃基板，片尾「但晶片封好要先測，下一集看測試的三種機器」；下一集 3-15 最終測試）。念稿定稿於 script.md。
產生：python3 videos/tech-tester/genscript.py → node scripts/three/silent-timeline.mjs tech-tester → 再跑一次本檔（cue 來自 timeline.json）。配音後 align 產生新 timeline.json，再跑一次本檔。
2D 卡：src/components/three/HudTester.tsx（tester-*）。構造與物理：physics-spec.md；來源：research.md。寫法照 tech-glass/genscript.py。
Andy 規則：第 38 條不加運作音效；第 39 條旁白間無聲 ≤1 秒；第 40 條公司卡 ≥1.2 秒×家數＋1.5、念完最後一家後 ≥1 秒才換幕；第 14、21 條念稿不用「上」。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
ASOF = "2026/11/29"
S = [
("s1", "hook", "前一集說晶片封好要先測，誰來測？答案是三種機器。",
 ["前一集說", "晶片封好要先測", "誰來測？", "答案是三種機器"], ["Last episode:", "packaged chips get tested first.", "So who does the testing?", "Three kinds of machines."],
 [("prev", "前一集"), ("test", "先測"), ("who", "誰來測"), ("three", "三種機器")], ["測試", "三種機器"], ["專利 US 10118200 等（final test 流程）；示意"], 0.0),
("s2", "mechanism", "第一種是測試機，像驗血機，一管血驗很多項，哪項超標就有問題；測試機也一次測很多項，電壓不對，就判壞。",
 ["第一種是測試機", "像驗血機", "一管血驗很多項", "哪項超標就有問題", "測試機也一次", "測很多項", "電壓不對", "就判壞"], ["First: the tester,", "like a blood analyzer:", "one tube, many tests;", "anything out of range is a problem.", "The tester likewise", "checks many items at once;", "if the voltage is off,", "the chip is marked bad."],
 [("ate", "測試機"), ("blood", "驗血機"), ("many", "很多項"), ("over", "超標"), ("sig", "一次"), ("volt", "電壓不對"), ("bad", "判壞")], ["測試機", "驗血機", "判壞"], ["專利 US 10118200、US 7043388；示意"], 0.15),
("s3", "mechanism", "第二種是測試座，一根根彈簧針頂住錫球。它像插座，本身不發電，只管接通；測試座也只讓訊號過。",
 ["第二種是測試座", "一根根彈簧針", "頂住錫球", "它像插座", "本身不發電", "只管接通", "測試座也只讓", "訊號過"], ["Second: the test socket.", "Rows of spring pins", "press on the solder balls.", "It's like a wall socket:", "it makes no power,", "it only connects.", "The test socket likewise", "just lets signals through."],
 [("sock", "測試座"), ("pin", "彈簧針"), ("ball", "錫球"), ("plug", "插座"), ("nopow", "不發電"), ("conn", "接通"), ("pass", "訊號過")], ["測試座", "彈簧針", "插座"], ["專利 US 11235355（彈簧針、負載板）；示意，不標針數"], 0.15),
("s4", "mechanism", "第三種是分選機，把晶片夾進測試座，測完再分盤。像郵局分信，看地址丟格子；分選機看成績。",
 ["第三種是分選機", "把晶片夾進測試座", "測完再分盤", "像郵局分信", "看地址丟格子", "分選機看成績"], ["Third: the handler.", "It puts chips into the socket,", "then sorts them after the test.", "Like a post office", "sorting mail by address,", "the handler sorts by score."],
 [("hand", "分選機"), ("pick", "夾進"), ("sock", "測試座"), ("done", "測完"), ("bin", "分盤"), ("mail", "郵局"), ("addr", "地址"), ("grade", "成績")], ["分選機", "分盤", "郵局"], ["專利 US 5290134、US 10118200；示意"], 0.15),
("s5", "twist", "但 AI 晶片又大又熱，溫度一飄，結果就不準。所以分選機要邊測邊控溫，熱了冷卻，冷了加熱。",
 ["但 AI 晶片", "又大又熱", "溫度一飄", "結果就不準", "所以分選機要", "邊測邊控溫", "熱了冷卻", "冷了加熱"], ["But AI chips", "are big and hot.", "If the temperature drifts,", "results go wrong.", "So the handler must", "control heat while testing:", "cool it when hot,", "heat it when cold."],
 [("ai", "AI"), ("hot", "又熱"), ("drift", "一飄"), ("wrong", "不準"), ("ctrl", "控溫"), ("cool", "熱了冷卻"), ("warm", "冷了加熱")], ["AI 晶片", "溫度", "控溫"], ["鴻勁法說會（數位時代）；示意，不標溫度"], 0.15),
("s6", "payoff", "測試機的國際大廠，有日本的愛德萬測試、美國的泰瑞達。",
 ["測試機的國際大廠", "有日本的愛德萬測試", "美國的泰瑞達"], ["Major tester makers include", "Japan's Advantest", "and America's Teradyne."],
 [("big", "國際大廠"), ("jp", "日本"), ("adv", "愛德萬"), ("us", "美國"), ("ter", "泰瑞達")], ["愛德萬", "泰瑞達", "測試機"], [f"科技新報、Seeking Alpha；截至 {ASOF}"], 0.15),
("s7", "payoff", "台灣有穎崴做測試座，鴻勁做分選機和控溫設備。",
 ["台灣有穎崴", "做測試座", "鴻勁做分選機", "和控溫設備"], ["In Taiwan, WinWay", "makes test sockets;", "Hon Precision makes handlers", "and thermal control gear."],
 [("tw", "台灣"), ("win", "穎崴"), ("wsk", "做測試座"), ("hon", "鴻勁"), ("ctrl", "控溫")], ["穎崴", "鴻勁", "控溫"], [f"數位時代、科技新報、聯合報；截至 {ASOF}"], 0.15),
("s8", "cta", "三種合作，挑出好晶片。但有些晶片出貨前，還要加熱跑很久，下一集看最終測試。留言 測試機，拿資料。",
 ["三種合作", "挑出好晶片", "但有些晶片", "出貨前", "還要加熱跑很久", "下一集", "看最終測試", "留言「測試機」", "拿資料"], ["Working together,", "they pick out good chips.", "But some chips,", "before shipping,", "must run hot for a long time.", "Next episode:", "final test.", "Comment \"tester\"", "for the notes."],
 [("team", "三種合作"), ("good", "好晶片"), ("ship", "出貨前"), ("burn", "加熱"), ("next", "下一集"), ("final", "最終測試"), ("kw", "留言")], ["好晶片", "最終測試", "留言"], [f"截至 {ASOF}；示意"], 0.15),
]
HOLD = 0.47
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    assert "上" not in nar, ("念稿不用「上」", sid)
    for z in zh: assert len(re.sub(r"[ ，。？「」]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    nch = len(re.sub(r"[，。？！、；：\s]", "", nar))
    hold = HOLD; dur = round(0.2 + head + nch / 5.2 + hold, 1)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": nar.replace("AI", "A I"),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [{"id": a, "text": b} for a, b in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = hold
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "接上集：玻璃基板", "title": "誰來測晶片？", "size": 120, "top": 272}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"next": "最終測試", "trail": ["出貨前最後一關"], "comment": "測試機", "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-glass）═════
FAR = "s9:start+400"
T0 = "s1:start-40"
def run(i, at, until=None, ramp=6, **kw):
    d = {"id": i, "at": at, "ramp": ramp}
    if until: d["until"] = until
    d.update(kw); return d
def lab(part, text, en, color, at, until, xy=None, **kw):
    d = {"part": part, "text": text, "en": en, "color": color, "at": at, "until": until, "cut": True}
    if xy: d["xy"] = xy
    d.update(kw); return d
YAW = [0.0]
def shot(at, x, y, d, elev, dur=30, yaw=None):
    o = {"at": at, "dur": dur, "x": x, "y": y, "d": d, "elev": elev}
    if yaw is not None and abs(yaw - YAW[0]) > 1e-6: o["yaw"] = round(yaw - YAW[0], 4); YAW[0] = yaw
    return o
def hid(lay, a, b, dur=10, o=0): return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
def mv(lay, a, b, dur=22, **kw):
    d = {"layer": lay, "at": a, "until": b, "dur": dur}; d.update(kw); return d
def sec(kind, at, until, title, tag, t=None, y=1066, h=330, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
VIS = []
def vis(lay, wins, dur=3):
    assert lay in ALL_LAYERS, lay
    prev = T0
    for a, b in wins:
        if a != T0: VIS.append(hid(lay, prev, a, dur))
        prev = b
    if prev != FAR: VIS.append(hid(lay, prev, FAR, dur))
def drop(lay, at, dy=6.0, dur=16, bounce=0.06):
    vis(lay, [(at, FAR)], 1)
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
EXTN = {"s7": ext_frames("s6", 2, "ter", 3), "s8": ext_frames("s7", 2, "hon", 2)}
def SA(sid):
    n = EXTN.get(sid, 0); return f"voice{n - 3:+d}" if n else C
def SC(sid):
    n = EXTN.get(sid, 0); return f"voice{n - 4:+d}" if n else CC
def ENDV(sid):
    nx = f"s{int(sid[1:]) + 1}"; n = EXTN.get(nx, 0); return f"{nx}:voice{n - 1:+d}" if n else f"{nx}:voice-1"
def card(sid, kind, title, tag, t=None, **kw):
    return sec(kind, SA(sid), nxt(sid), title, tag, t, cut=True, **kw)
def carry(sid):
    if not EXTN.get(sid): return []
    pv = f"s{int(sid[1:]) - 1}"; o = json.loads(json.dumps(next(x for x in P[pv]["overlay"] if x.get("type") == "section")))
    o["at"], o["until"] = C, SA(sid)
    if "t" in o: o["t"] = {k: {"at": (v["at"] if ":" in v["at"] else f"{pv}:{v['at']}")} for k, v in o["t"].items()}
    return [o]

X = INFO
# ── 站 T（s1–s2）：測試頭爆炸（機殼往上、板卡兩組往上抽出）→ 合回 → 訊號去程／回程 → 判壞紅燈 ──
VIS += [mv("tHdCase", "s2:ate+4", "s2:sig-12", 18, dy=5.2), mv("tHdCardB", "s2:ate+10", "s2:sig-14", 18, dy=2.4), mv("tHdCardA", "s2:ate+14", "s2:sig-16", 18, dy=1.4)]
vis("tBad", [("s2:bad-4", FAR)], 2)
# ── 站 S（s3）：測試座由下而上爆炸（壓頭、晶片、導引框、座體往上分開；針留在底板上）→ 合回 → 晶片壓下、針頭內縮 ──
for lay, dy, k in (("sLid", 5.0, 0), ("sChip", 3.8, 2), ("sTop", 2.6, 4), ("sBody", 1.6, 6)):
    VIS.append(mv(lay, f"s3:sock{k:+d}", f"s3:ball{-14 + k:+d}", 18, dy=dy))
VIS += [mv("sTip", "s3:ball+2", FAR, 10, dy=-0.35), mv("sChip", "s3:ball+2", FAR, 10, dy=-0.35), mv("sLid", "s3:ball+2", FAR, 10, dy=-0.35)]
VIS += [mv(l, "s3:pin+10", "s3:ball", 10, dy=0.7) for l in ("sChip", "sLid")]   # 先停在針頭正上方，念到「錫球」才壓下
# ── 站 H（s4）：取放頭：下降吸住 → 抬起 → 移到測試座 A → 放下壓住（測試中）→ 抬起 → 移到好盤 → 放下 → 放開抬起 ──
SA_DX = round(X["SOCK_A"] - X["PICK0"], 3); GD_DX = round(X["GOOD_X"] - X["SOCK_A"], 3)
HEAD = ["hCarr", "hPick"]
BD_DX = round(X["BAD_X"] - X["SOCK_A"], 3); BACK_DX = round(X["PICK0"] - X["BAD_X"], 3)
# 吸嘴下降吸住（不回彈）→ 抬起（吸嘴與晶片一起）→ 平移到測試座 A（念「測試座」前到位）→ 下降壓住、測試中 → 抬起 → 平移到壞盤 → 放下、放開 → 空的取放頭回到進料盤
VIS.append(mv("hPick", "s4:hand+4", FAR, 8, dy=-1.45))
VIS += [mv(l, "s4:hand+14", FAR, 10, dy=2.4) for l in ("hPick", "hCarry")]
VIS += [mv(l, "s4:hand+26", FAR, 16, dx=SA_DX) for l in HEAD + ["hCarry"]]
VIS += [mv(l, "s4:sock-2", "s4:done+8", 10, dy=-1.19) for l in ("hPick", "hCarry")]
VIS += [mv(l, "s4:done+20", FAR, 22, dx=BD_DX) for l in HEAD + ["hCarry"]]
VIS += [mv("hCarry", "s4:bin+18", FAR, 10, dy=-1.75), mv("hPick", "s4:bin+18", "s4:bin+30", 10, dy=-1.75)]
VIS += [mv(l, "s4:mail+6", FAR, 34, dx=BACK_DX) for l in HEAD]
# ── 站 H（s5）：控溫壓頭爆炸（外殼、冷板、加熱片往上）→ 合回 → 熱往上、冷卻液進出、加熱片補熱 ──
for lay, dy, k in (("hPrCase", 3.0, 0), ("hPrCold", 1.8, 4), ("hPrHeat", 0.9, 8)):
    VIS.append(mv(lay, f"s5:ai{4 + k:+d}", f"s5:wrong{-10 + k:+d}", 16, dy=dy))
# ── 站 C（s6–s7）：念到才落下（愛德萬＋日本旗、泰瑞達＋美國旗、穎崴＋台灣旗、鴻勁＋台灣旗）──
drop("cAdv", "s6:big", 3.0, 14); drop("cfAdv", "s6:jp-2", 3.0, 14)
drop("cTer", "s6:big+10", 3.0, 14); drop("cfTer", "s6:us-2", 3.0, 14)
drop("cWin", "s7:win-8", 3.0, 14); drop("cfWin", "s7:tw-2", 3.0, 14)
drop("cHon", "s7:hon-8", 3.0, 14); drop("cfHon", "s7:hon-2", 3.0, 14)
VIS.append(hid("cfTer", "s7:voice-6", FAR, 1))
# ── 站 N（s8）：疊好的好晶片料盤、裝箱、最終測試招牌 ──
drop("nStack", "s8:team-6", 2.0, 12); drop("nBox", "s8:ship-6", 2.5, 12); drop("nOven", "s8:burn-6", 3.0, 14); drop("nSign", "s8:final-6", 3.0, 12)

def W(k): return f"s{k}:voice-6"
def E(k): return f"s{k}:voice-1"
STA = {"t": [(T0, E(3))], "s": [(W(3), E(4))], "h": [(W(4), E(6))], "c": [(W(6), ENDV("s7"))], "n": [(W(8) if not EXTN.get("s8") else f"s8:voice{EXTN['s8'] - 1:+d}", FAR)]}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l) or (pre == "c" and l.startswith("cf")):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))

# ═════ 各幕 ═════
TX, SX, UX, CXS, NX = X["TX"], X["SX"], X["UX"], X["CXS"], X["NX"]
P = {}
P["s1"] = {"zoom": [{"to": "cell", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", TX - 0.8, 6.8, 84, 20, 1, yaw=0.0), shot("start", TX - 0.8, 6.4, 78, 18, 90)],
 "shift": VIS,
 "run": [run("tSigOut", "start-30", "s2:ate", 8), run("tSigBack", "start-30", "s2:ate", 8)],
 "labels": [lab("tMain", "測試機", "Tester", "blue", "test-4", "end"), lab("tHand", "分選機", "Handler", "blue", "who-2", "end"), lab("tSock", "測試座", "Test socket", "amber", "three-10", "end")],
 "overlay": [sec("tester-hook", "start", nxt("s1"), "系列 3・測試", "示意，非特定廠牌", {"prev": "prev", "test": "test", "who": "who", "three": "three"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "cell", "at": "start-8", "dur": 1}],
 "shot": [shot(CC, TX - 2.0, 4.0, 36, 16, 1), shot("ate+4", TX - 2.0, 6.2, 44, 14, 24), shot("sig-12", TX - 4.0, 4.6, 54, 18, 26)],
 "labels": [lab("tCase", "機殼", "Cover", "blue", "ate+8", "many-8"), lab("tCards", "板卡", "Pin cards", "amber", "blood-2", "sig-8"),
            lab("tLB", "負載板", "Load board", "blue", "many-4", "sig-2"), lab("tCable", "電纜", "Cables", "blue", "sig-4", "end"), lab("tBad", "判壞", "Fail", "amber", "bad-16", "end", xy=[820, 330])],
 "run": [run("tSigOut", "sig-6", "s3:start", 6), run("tSigBack", "sig+10", "s3:start", 6), run("tBadOn", "bad-4", "s3:start", 4)],
 "overlay": [card("s2", "tester-ate", "測試機：送訊號、看回應", "示意", {"ate": "ate", "blood": "blood", "many": "many", "over": "over", "sig": "sig", "volt": "volt", "bad": "bad"})]}
P["s3"] = {"zoom": [{"to": "socket", "at": CC, "dur": 1}],
 "shot": [shot(CC, SX, 2.6, 30, 22, 1), shot("sock", SX, 5.4, 46, 16, 24), shot("ball-14", SX, 2.6, 28, 14, 24)],
 "labels": [lab("sLid", "壓頭", "Pusher", "blue", "sock+12", "pin+22", xy=[260, 330]), lab("sChip", "晶片", "Chip", "blue", "sock+10", "ball+20", xy=[540, 330]),
            lab("sBody", "座體", "Housing", "blue", "sock+14", "ball-2", xy=[820, 330]), lab("sPinF", "彈簧針", "Spring pins", "amber", "pin+26", "nopow+6", xy=[260, 330]),
            lab("sBall2", "錫球", "Solder balls", "amber", "ball+6", "conn-4", xy=[820, 330]), lab("sLB", "負載板", "Load board", "blue", "conn-2", "end", xy=[820, 330]), lab("sTip", "訊號通過", "Signal passes", "amber", "pass-12", "end", xy=[290, 330])],
 "run": [run("sSigUp", "conn-6", "s4:start", 6), run("sSigDn", "conn+6", "s4:start", 6)],
 "overlay": [card("s3", "tester-socket", "測試座：彈簧針頂住錫球", "示意，不標針數", {"sock": "sock", "pin": "pin", "ball": "ball", "plug": "plug", "nopow": "nopow", "conn": "conn", "pass": "pass"})]}
P["s4"] = {"zoom": [{"to": "hand", "at": CC, "dur": 1}],
 "shot": [shot(CC, UX - 4.0, 2.6, 58, 22, 1), shot("done+16", UX + 7.0, 2.6, 58, 22, 40)],
 "labels": [lab("hIn", "進料盤", "Input tray", "blue", "hand-4", "hand+44"), lab("hPick", "取放頭", "Pick head", "amber", "hand", "sock+20", xy=[260, 330]),
            lab("hSite", "測試中", "Testing", "blue", "sock-6", "done+24", xy=[800, 990]), lab("hGood", "好盤", "Good bin", "blue", "addr-4", "end"), lab("hBad", "壞盤", "Bad bin", "amber", "bin+6", "end", xy=[820, 330])],
 "run": [run("hTestLed", "sock+8", "done+8", 4)],
 "overlay": [card("s4", "tester-hand", "分選機：夾、壓、分盤", "示意", {"hand": "hand", "pick": "pick", "done": "done", "bin": "bin", "mail": "mail", "addr": "addr", "grade": "grade"})]}
P["s5"] = {"zoom": [{"to": "hand", "at": CC, "dur": 1}],
 "shot": [shot(CC, X["SOCK_B"], 5.0, 40, 14, 1), shot("ai", X["SOCK_B"], 5.0, 40, 14, 20), shot("wrong-16", X["SOCK_B"], 4.4, 33, 16, 22)],
 "labels": [lab("hPrCase", "控溫壓頭", "Thermal head", "blue", "ai+6", "drift+16", xy=[290, 330]), lab("hPrCold", "冷板", "Cold plate", "blue", "ai+12", "wrong-12", xy=[820, 330]),
            lab("hPrHeat", "加熱片", "Heater", "amber", "warm-8", "end", xy=[820, 330]), lab("hChipB", "AI 晶片", "AI chip", "amber", "drift+24", "end", xy=[260, 330])],
 "run": [run("hHeatUp", "hot-6", "s6:start", 6), run("hCoolIn", "cool-6", "s6:start", 6), run("hCoolOut", "cool", "s6:start", 6), run("hHeater", "warm-4", "s6:start", 6), run("hTestLed", "start", "s6:start", 4)],
 "overlay": [card("s5", "tester-heat", "邊測邊控溫", "示意，不標溫度", {"ai": "ai", "hot": "hot", "drift": "drift", "wrong": "wrong", "ctrl": "ctrl", "cool": "cool", "warm": "warm"})]}
P["s6"] = {"zoom": [{"to": "co", "at": CC, "dur": 1}],
 "shot": [shot(CC, (CXS[0] + CXS[1]) / 2 + 0.2, 3.6, 50, 10, 1)],
 "labels": [lab("cAdv", "愛德萬測試", "Advantest", "blue", "jp", "end", flag="JP"), lab("cTer", "泰瑞達", "Teradyne", "blue", "us", "end", flag="US")],
 "overlay": [card("s6", "tester-co", "測試機的國際大廠", f"截至 {ASOF}", {"big": "big", "jp": "jp", "adv": "adv", "us": "us", "ter": "ter"})]}
P["s7"] = {"zoom": [{"to": "co", "at": SC("s7"), "dur": 1}],
 "shot": [shot(SC("s7"), (CXS[2] + CXS[3]) / 2 + 0.6, 3.6, 48, 10, 1)],
 "labels": [lab("cWin", "穎崴", "WinWay", "blue", "win+4", "end", flag="TW"), lab("cHon", "鴻勁", "Hon Precision", "blue", "hon+4", "end", flag="TW")],
 "overlay": [card("s7", "tester-tw", "台灣廠商", f"公司說法、媒體報導；截至 {ASOF}", {"tw": "tw", "win": "win", "wsk": "wsk", "hon": "hon", "ctrl": "ctrl"})]}
P["s8"] = {"zoom": [{"to": "co", "at": SC("s8"), "dur": 1}],
 "shot": [shot(SC("s8"), NX - 0.4, 2.6, 38, 18, 1), shot("start", NX - 0.4, 2.8, 41, 20, 120)],
 "labels": [lab("nStack", "好晶片", "Good chips", "blue", "team+4", "burn", xy=[260, 330]), lab("nBox", "出貨", "Ship", "blue", "ship+2", "end", xy=[540, 330]), lab("nOven", "老化爐", "Burn-in oven", "amber", "burn", "end", xy=[840, 330])],
 "run": [run("nOvenHot", "burn", "s9:start", 6)],
 "overlay": [card("s8", "tester-next", "下一集：最終測試", f"截至 {ASOF}", {"team": "team", "good": "good", "ship": "ship", "burn": "burn", "next": "next", "final": "final", "kw": "kw"})]}
for sid in EXTN:
    if EXTN[sid]: P[sid]["overlay"] = carry(sid) + P[sid]["overlay"]
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])

lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": f"查證截至 {ASOF}", "noteAlways": True}
levels = [lv("cell", "測試區（示意）", "TEST CELL", "2 m", "50 cm"), lv("socket", "測試座剖面（示意）", "TEST SOCKET", "10 mm", "1 mm"),
          lv("hand", "分選機內部（示意）", "HANDLER INSIDE", "30 cm", "5 cm"), lv("co", "產業（示意）", "INDUSTRY", "10 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-tester", "prevEpisode": "3-10：玻璃基板", "title": "測試的三種機器（科技透明圈）", "asOf": ASOF, "styleVersion": 3, "stage": "three",
       "channel": {"name": "科技透明圈", "tag": "晶片往下游走", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指第三版（tech-andy-fixes 第 34 條）；第 43 條 API 配音由 tts-pitch-take.sh"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意，非特定廠牌實機"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["測試的", "三種機器"], "sub": "測試機・測試座・分選機", "frame": 40}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
subst = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
for s in scenes:
    t = s.get("tts") or ""
    for r in subst:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z]|[A-Z]{2}", t): bad.append((s["id"], "數字或英文（大寫字母要拆開念）"))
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
