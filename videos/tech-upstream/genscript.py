"""tech-upstream 腳本產生器：python3 videos/tech-upstream/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
系列 4 開頭：上游總覽（晶片設計公司有哪幾類、台灣各家做什麼）。前一集 3-13 伺服器主機板；下一集 4-01 一顆晶片從規格到投片。念稿定稿於 script.md。
產生：python3 videos/tech-upstream/genscript.py → node scripts/three/silent-timeline.mjs tech-upstream → 再跑一次本檔（cue 來自 timeline.json）。配音後 align 再跑一次本檔。
2D 卡：src/components/three/HudUpstream.tsx（up-*）。來源：research.md。寫法照 tech-tester/genscript.py。
Andy 規則：第 38 條不加運作音效；第 39 條旁白間無聲 ≤1 秒；第 40 條公司卡 ≥1.2 秒×家數＋1.5、念完最後一家後 ≥1 秒才換幕；第 14、21 條念稿不用「上」；lessons 101 畫面不放查證日期。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
ASOF = "2026/11/30"
S = [
("s1", "hook", "前一集的主機板塞滿晶片，是誰設計的？",
 ["前一集的主機板", "塞滿晶片", "是誰設計的？"], ["Last episode's motherboard", "was packed with chips—", "who designed them?"],
 [("prev", "前一集"), ("full", "塞滿"), ("who", "誰設計")], ["主機板", "晶片", "設計"], ["示意，非特定機型"], 0.0),
("s2", "mechanism", "晶片太複雜，很少一家全包，所以分兩類，賣工具，和賣晶片。",
 ["晶片太複雜", "很少一家全包", "所以分兩類", "賣工具", "和賣晶片"], ["Chips are too complex", "for one company to do it all,", "so there are two kinds:", "those selling tools,", "and those selling chips."],
 [("cplx", "太複雜"), ("all", "全包"), ("two", "兩類"), ("tool", "賣工具"), ("chip", "賣晶片")], ["兩類", "工具", "晶片"], ["數位時代（ASIC 設計服務說明）；示意"], 0.15),
("s3", "mechanism", "第一種工具是設計軟體，像建築師的繪圖軟體，房子先畫好再蓋；晶片也先在軟體裡畫好、驗過，多是外商。",
 ["第一種工具是設計軟體", "像建築師的繪圖軟體", "房子先畫好再蓋", "晶片也先在軟體裡", "畫好、驗過", "多是外商"],
 ["Tool one: design software,", "like an architect's drafting software:", "a house is drawn before it's built.", "Chips, too, are first", "drawn and verified in software—", "mostly by foreign firms."],
 [("eda", "設計軟體"), ("arch", "建築師"), ("house", "房子"), ("chipsw", "晶片也先"), ("verify", "驗過"), ("foreign", "外商")], ["設計軟體", "繪圖軟體", "外商"], ["工商時報、Synopsys／Siemens 官網"], 0.15),
("s4", "mechanism", "第二種是矽智財，像樂高積木，現成的拿來拼；常用電路，付費就能用。台灣力旺，專做斷電也記得住的區塊，存密碼、設定。",
 ["第二種是矽智財", "像樂高積木", "現成的拿來拼", "常用電路", "付費就能用", "台灣力旺", "專做斷電也記得住的區塊", "存密碼、設定"],
 ["Two: silicon IP,", "like Lego bricks—", "ready-made, just snap them in.", "Common circuits", "can be licensed for a fee.", "Taiwan's eMemory", "makes memory blocks that keep data without power,", "for keys and settings."],
 [("ip", "矽智財"), ("lego", "樂高"), ("snap", "拿來拼"), ("blk", "常用電路"), ("fee", "付費"), ("em", "力旺"), ("key", "斷電"), ("pw", "存密碼")], ["矽智財", "樂高", "力旺"], ["Design & Reuse、力旺法說報導"], 0.15),
("s5", "mechanism", "第三種是設計服務，像裝潢統包，屋主開需求，統包做到完工；客戶開規格，它做到量產。創意電子和世芯，幫雲端大廠做 AI 晶片。",
 ["第三種是設計服務", "像裝潢統包", "屋主開需求", "統包做到完工", "客戶開規格", "它做到量產", "創意電子和世芯", "幫雲端大廠", "做 AI 晶片"],
 ["Three: design services,", "like a renovation contractor:", "the owner states the needs,", "the contractor finishes the job.", "The customer gives a spec;", "they take it to mass production.", "GUC and Alchip", "help cloud giants", "build AI chips."],
 [("svc", "設計服務"), ("gc", "統包"), ("own", "屋主"), ("done", "完工"), ("spec", "開規格"), ("mass", "量產"), ("guc", "創意電子"), ("alc", "世芯"), ("ai", "AI")], ["設計服務", "統包", "AI 晶片"], ["台積電 OIP、Taiwan News、數位時代"], 0.15),
("s6", "payoff", "另一類賣晶片，手機、AI、記憶體、電源、螢幕、網路，各有專門公司。",
 ["另一類賣晶片", "手機、AI", "記憶體、電源", "螢幕、網路", "各有專門公司"], ["The other kind sells chips:", "phones, AI,", "memory, power,", "displays, networking—", "each has specialist companies."],
 [("sell", "賣晶片"), ("ph", "手機"), ("ai", "AI"), ("mem", "記憶體"), ("pow", "電源"), ("disp", "螢幕"), ("net", "網路"), ("spec", "專門公司")], ["賣晶片", "用途"], ["各公司官網產品頁；示意"], 0.15),
("s7", "payoff", "台灣聯發科做手機主晶片，瑞昱做網路晶片，聯詠做螢幕驅動晶片。",
 ["台灣聯發科", "做手機主晶片", "瑞昱做網路晶片", "聯詠做螢幕驅動晶片"], ["In Taiwan, MediaTek", "makes phone processors,", "Realtek makes networking chips,", "Novatek makes display driver chips."],
 [("tw", "台灣"), ("mt", "聯發科"), ("soc", "手機主晶片"), ("rt", "瑞昱"), ("net", "網路晶片"), ("nv", "聯詠"), ("drv", "驅動")], ["聯發科", "瑞昱", "聯詠"], ["各公司官網、數位時代、GlobalData"], 0.15),
("s8", "cta", "但從規格到交給工廠，要走哪幾步？下一集看投片。留言 設計公司，拿資料。",
 ["但從規格", "到交給工廠", "要走哪幾步？", "下一集看投片", "留言「設計公司」", "拿資料"], ["But from spec", "to handing it to the factory,", "what are the steps?", "Next: tape-out.", "Comment \"design company\"", "for the notes."],
 [("spec", "規格"), ("fab", "工廠"), ("steps", "哪幾步"), ("next", "下一集"), ("tape", "投片"), ("kw", "留言")], ["規格", "投片", "留言"], ["示意"], 0.15),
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
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": nar.replace("AI", "A I").replace("矽", "細"),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [{"id": a, "text": b} for a, b in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = hold
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "接上集：伺服器主機板", "title": "晶片誰設計的？", "size": 120, "top": 272}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"next": "從規格到投片", "trail": ["一顆晶片怎麼交給工廠"], "comment": "設計公司", "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-tester）═════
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
EXTN = {"s6": ext_frames("s5", 2, "alc", 2), "s8": ext_frames("s7", 3, "nv", 2)}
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
BX, SX, EX, IX, DX, PX, NX, BY = X["BX"], X["SX"], X["EX"], X["IX"], X["DX"], X["PX"], X["NX"], X["BY"]
# ── 站 B（s1、s2 前半）：念到「塞滿晶片」各顆晶片依序跳起再落回；念到「誰設計」加速器正上方浮出藍色設計圖 ──
for k, lay in enumerate(["bAcc", "bCpu", "bMem", "bPwr", "bNet"]):
    VIS.append(mv(lay, f"s1:full{k * 4 - 2:+d}", f"s1:full{k * 4 + 14:+d}", 8, dy=0.9))
drop("bPrint", "s1:who-6", 1.6, 18, 0.04)
# 太複雜：所有晶片一起再跳一次
for k, lay in enumerate(["bAcc", "bCpu", "bMem", "bPwr", "bNet", "bBmc", "bSlot"]):
    VIS.append(mv(lay, f"s2:cplx{k * 2:+d}", f"s2:all{k * 2:+d}", 8, dy=0.7))
# ── 站 S（s2 後半）：兩塊招牌先落下，賣工具台、賣晶片台念到才落下 ──
drop("sSigns", "s2:two-6", 1.6, 14); drop("sTool", "s2:tool-8", 1.6, 14); drop("sChip", "s2:chip-8", 1.6, 14)
# ── 站 E（s3）：房子線框→晶片版圖→掃描條掃過→牆面三家 LOGO ──
drop("eHolo1", "s3:house-6", 1.6, 16); drop("eHolo2", "s3:chipsw-6", 1.6, 16)
vis("eScan", [("s3:verify-14", "s4:start")], 2)
VIS.append(mv("eScan", "s3:verify-12", FAR, 36, dx=4.2))
drop("eLogos", "s3:foreign-8", 1.6, 14)
# ── 站 I（s4）：積木依序落下拼入（處理器核心、高速介面、記憶體控制、安全記憶區塊），力旺名牌＋國旗 ──
drop("iCpu", "s4:lego-2", 1.6, 16, 0.08); drop("iIo", "s4:snap", 1.6, 16, 0.08); drop("iMc", "s4:blk", 1.6, 16, 0.08); drop("iSec", "s4:em-8", 1.6, 16, 0.08)
drop("iCo", "s4:em-2", 1.6, 14); drop("ifEm", "s4:em+4", 1.6, 14)
# ── 站 D（s5）：輸送線五站依序出現（統包＝一路做到完）；AI 晶片＋兩家名牌＋國旗 ──
for lay, cue in (("dSpec", "gc"), ("dLay", "own"), ("dWafer", "done"), ("dPkg", "spec"), ("dBox", "mass")):
    drop(lay, f"s5:{cue}-4", 2.0, 12)
drop("dAi", "s5:guc-10", 1.6, 16); drop("dCoG", "s5:guc-2", 1.6, 14); drop("dfG", "s5:guc+2", 1.6, 14); drop("dCoA", "s5:alc-2", 1.6, 14); drop("dfA", "s5:alc+2", 1.6, 14)
# ── 站 P（s6–s7）：六座展示台一開始就在；s7 念到公司才落下 LOGO 與國旗 ──
drop("pCoMt", "s7:mt-6", 1.6, 14); drop("pfMt", "s7:tw-2", 1.6, 14)
drop("pCoRt", "s7:rt-6", 1.6, 14); drop("pfRt", "s7:rt-2", 1.6, 14)
drop("pCoNv", "s7:nv-6", 1.6, 14); drop("pfNv", "s7:nv-2", 1.6, 14)
# ── 站 N（s8）：規格書→版圖→光罩→工廠依序出現；投片招牌 ──
drop("nSpec", "s8:spec-6", 1.6, 12); drop("nLay", "s8:spec+12", 1.6, 12); drop("nMask", "s8:fab-14", 1.6, 12); drop("nFab", "s8:fab-4", 1.6, 14); drop("nSign", "s8:tape-6", 1.6, 12)

def W(k): return f"s{k}:voice-6"
def E(k): return f"s{k}:voice-1"
STA = {"b": [(T0, "s2:two-6")], "s": [("s2:two-8", E(3))], "e": [(W(3), E(4))], "i": [(W(4), E(5))], "d": [(W(5), ENDV("s5"))],
       "p": [(W(6) if not EXTN.get("s6") else f"s6:voice{EXTN['s6'] - 1:+d}", ENDV("s7"))], "n": [(W(8) if not EXTN.get("s8") else f"s8:voice{EXTN['s8'] - 1:+d}", FAR)]}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l) or re.match(rf"^{pre}f[A-Z]", l):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))

# ═════ 各幕 ═════
PXS, DST = X["PXS"], X["DST"]
P = {}
P["s1"] = {"zoom": [{"to": "board", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", BX - 0.5, -2.2, 52, 40, 1, yaw=0.0), shot("start", BX - 0.5, -2.6, 48, 36, 60), shot("who-10", BX - 3.0, -1.0, 40, 30, 24)],
 "shift": VIS,
 "run": [run("bTraffic", "start-30", "s2:two-6", 8), run("bTraffic2", "start-30", "s2:two-6", 8), run("bPrintGlow", "who", "s2:two-6", 6)],
 "labels": [],
 "overlay": [sec("up-hook", "start", nxt("s1"), "系列 4・上游", "示意，非特定機型", {"prev": "prev", "full": "full", "these": "full", "who": "who"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "board", "at": "start-8", "dur": 1}, {"to": "map", "at": "two-8", "dur": 1}],
 "shot": [shot(CC, BX, -2.0, 56, 46, 1), shot("two-8", SX, -0.8, 48, 16, 1)],
 "labels": [lab("bPwr", "供電晶片", "Power", "blue", "cplx", "two-10", xy=[260, 330]), lab("sTool", "賣工具", "Tools", "blue", "tool", "chip-4", xy=[260, 330]), lab("sChip", "賣晶片", "Chips", "amber", "chip", "end", xy=[820, 330])],
 "overlay": [card("s2", "up-two", "設計這一段分兩類", "示意", {"cplx": "cplx", "all": "all", "two": "two", "tool": "tool", "chip": "chip"})]}
P["s3"] = {"zoom": [{"to": "eda", "at": CC, "dur": 1}],
 "shot": [shot(CC, EX, 0.3, 40, 14, 1), shot("chipsw-8", EX + 1.0, -0.8, 38, 22, 24), shot("foreign-10", EX, 2.2, 44, 8, 24)],
 "labels": [lab("eMonA", "繪圖軟體", "Drafting software", "blue", "arch", "house", xy=[260, 330]), lab("eHolo1", "房子設計圖", "House plan", "blue", "house+8", "chipsw-4", xy=[260, 330]),
            lab("eHolo2", "晶片版圖", "Chip layout", "amber", "chipsw+4", "foreign-12", xy=[820, 330]), lab("eLogos", "外商", "Foreign vendors", "blue", "foreign+4", "end", xy=[540, 330])],
 "run": [run("eTyping", "start", "s4:start", 4), run("eSig", "chipsw+6", "s4:start", 6), run("eOk", "verify+6", "s4:start", 4)],
 "overlay": [card("s3", "up-eda", "設計軟體：先畫好、驗過", "示意", {"eda": "eda", "arch": "arch", "house": "house", "chipsw": "chipsw", "verify": "verify", "foreign": "foreign"})]}
P["s4"] = {"zoom": [{"to": "ip", "at": CC, "dur": 1}],
 "shot": [shot(CC, IX - 1.5, -3.5, 38, 40, 1), shot("em-10", IX + 4.5, -1.2, 30, 24, 24)],
 "labels": [lab("iBin", "現成積木", "Ready-made", "blue", "lego+4", "snap+20", xy=[260, 330]), lab("iIo", "高速介面", "I/O block", "blue", "snap+26", "em-12", xy=[820, 330]),
            lab("iSec", "斷電記憶區塊", "Non-volatile memory", "amber", "key-4", "end", xy=[290, 330])],
 "run": [run("iSlotGlow", "start", "lego+10", 4), run("iSecGlow", "key-4", "s5:start", 4)],
 "overlay": [card("s4", "up-ip", "矽智財：現成的電路區塊", "公司說法", {"ip": "ip", "lego": "lego", "snap": "snap", "blk": "blk", "fee": "fee", "em": "em", "key": "key", "pw": "pw"})]}
P["s5"] = {"zoom": [{"to": "svc", "at": CC, "dur": 1}],
 "shot": [shot(CC, DX, -2.0, 44, 22, 1), shot("guc-14", DX, 0.5, 40, 10, 24)],
 "labels": [lab("dSpec", "規格", "Spec", "blue", "gc", "done", xy=[260, 330]), lab("dWafer", "晶圓", "Wafer", "blue", "done+4", "mass-2", xy=[540, 330]), lab("dBox", "量產", "Volume", "amber", "mass+4", "guc-14", xy=[820, 330]), lab("dAi", "客製 AI 晶片", "Custom AI chip", "amber", "ai-4", "end", xy=[540, 330])],
 "run": [run("dBelt", "start", "s6:start", 6), run("dRoll", "start", "s6:start", 6)] + [run(f"dLamp{i}", f"{c}", "s6:start", 4) for i, c in enumerate(["gc", "own", "done", "spec", "mass"])],
 "overlay": [card("s5", "up-svc", "設計服務：從規格做到量產", "公司說法、媒體報導", {"svc": "svc", "gc": "gc", "own": "own", "done": "done", "spec": "spec", "mass": "mass", "guc": "guc", "alc": "alc", "ai": "ai"})]}
P["s6"] = {"zoom": [{"to": "prod", "at": SC("s6"), "dur": 1}],
 "shot": [shot(SC("s6"), PX, -2.0, 46, 16, 1)],
 "run": [run("pPhGlow", "ph", "s8:start", 4), run("pAiGlow", "ai", "s7:start", 4), run("pMemGlow", "mem", "s7:start", 4), run("pPowGlow", "pow", "s7:start", 4),
         run("pDispGlow", "disp", "s8:start", 4), run("pDispScan", "disp", "s8:start", 6), run("pNetGlow", "net", "s8:start", 4), run("pNetPkt", "net", "s8:start", 6)],
 "overlay": [card("s6", "up-prod", "賣晶片：照用途分", "示意", {"sell": "sell", "ph": "ph", "ai": "ai", "mem": "mem", "pow": "pow", "disp": "disp", "net": "net", "spec": "spec"})]}
P["s7"] = {"zoom": [{"to": "prod", "at": CC, "dur": 1}],
 "shot": [shot(CC, PX, -1.5, 46, 12, 1)],
 "labels": [lab("pPhone", "聯發科", "MediaTek", "blue", "mt+4", "rt-2", xy=[260, 330], flag="TW"), lab("pNet", "瑞昱", "Realtek", "blue", "rt+2", "nv-2", xy=[820, 330], flag="TW"), lab("pDisp", "聯詠", "Novatek", "blue", "nv+2", "end", xy=[540, 330], flag="TW")],
 "overlay": [card("s7", "up-tw", "台灣：做什麼不同", "公司官網、媒體報導", {"tw": "tw", "mt": "mt", "soc": "soc", "rt": "rt", "net": "net", "nv": "nv", "drv": "drv"})]}
P["s8"] = {"zoom": [{"to": "next", "at": SC("s8"), "dur": 1}],
 "shot": [shot(SC("s8"), NX + 1.0, 1.0, 46, 20, 1), shot("spec", NX + 1.0, 1.2, 44, 22, 90)],
 "labels": [lab("nSpec", "規格", "Spec", "blue", "spec+2", "fab-12", xy=[260, 330]), lab("nMask", "光罩", "Photomask", "blue", "fab-8", "tape-4", xy=[540, 330]), lab("nFab", "晶圓廠", "Fab", "amber", "tape+2", "end", xy=[820, 330])],
 "run": [run("nData", "start", "s9:start", 6)],
 "overlay": [card("s8", "up-next", "下一集：從規格到投片", "示意", {"spec": "spec", "fab": "fab", "steps": "steps", "next": "next", "tape": "tape", "kw": "kw"})]}
for sid in EXTN:
    if EXTN[sid]: P[sid]["overlay"] = carry(sid) + P[sid]["overlay"]
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])

# ── 鏡頭高度與距離：由 rect-probe 調校（主素材框落在 y≈380–1060，中央一半不碰頁首讀數與下方示意卡），數值見 README ──
SHOT_TUNE = {"s1#0": [-2.28, 79.09], "s1#1": [-1.44, 73.0], "s1#2": [-0.56, 52.28], "s2#0": [-2.48, 74.06], "s2#1": [2.6, 52], "s3#0": [3.48, 52.9], "s3#1": [3.74, 50.46], "s3#2": [3.36, 50.6], "s4#0": [-1.4, 50.26], "s4#1": [1.24, 39.81], "s5#0": [1.24, 50.6], "s5#1": [3.31, 52.9], "s6#0": [0.6, 41], "s7#0": [1.6, 42], "s8#0": [-1.59, 69.95], "s8#1": [1.6, 54]}
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE: o["y"], o["d"] = SHOT_TUNE[k]
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("board", "伺服器主機板（示意）", "SERVER BOARD", "30 cm", "5 cm"), lv("map", "上游分兩類（示意）", "TWO KINDS", "1 m", "20 cm"),
          lv("eda", "設計軟體（示意）", "EDA", "1 m", "20 cm"), lv("ip", "矽智財（示意）", "SILICON IP", "10 mm", "2 mm"),
          lv("svc", "設計服務（示意）", "DESIGN SERVICE", "5 m", "1 m"), lv("prod", "產品別（示意）", "BY PRODUCT", "1 m", "20 cm"), lv("next", "下一集（示意）", "NEXT", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-upstream", "prevEpisode": "3-13：伺服器主機板", "title": "上游總覽：晶片設計公司有哪幾類（科技透明圈）", "asOf": ASOF, "styleVersion": 3, "stage": "three",
       "channel": {"name": "科技透明圈", "tag": "上游：晶片設計", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指第三版（tech-andy-fixes 第 34 條）；第 43 條 API 配音由 tts-pitch-take.sh"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意，非特定廠牌實機"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["晶片設計", "有哪幾類"], "sub": "工具・服務・產品", "frame": 40}, "sample": False, "scenes": scenes}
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
