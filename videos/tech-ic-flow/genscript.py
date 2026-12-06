"""tech-ic-flow 腳本產生器：python3 videos/tech-ic-flow/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 上游系列第 1 集「一顆晶片從想法到大量生產，要過哪幾關？」（流程總覽，系列第一支）。寫法照 tech-system-compare/genscript.py（S-07）。
念稿單一來源：本資料夾 script.md（旁白一字不改，322 字）；分鏡：同處 storyboard.md（Andy 12-05 新規：含停頓 4.20–4.45 字／秒；換幕 tail 0.95＝TECH_HOLD 0.80＋headSec 0.15；鏡頭 ≥1.5 秒、公司卡 ≥2.0 秒）。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-ic-flow → 再跑本檔（cue 來自 timeline.json）→ shot-tune → 再跑本檔。配音後 align 再跑本檔。
2D 卡：src/components/three/HudIcFlow.tsx（icf-*）。動畫腳本：plan.md。
系列第一支（#103）：獨立開場不接上一集（#104）；片尾帶出第一支細項「規格書」，不用 #122② 禁用字；公司名只有創意電子、世芯、力旺；3D 不放任何文字貼圖。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-ic-flow"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.80"))
SPEED = float(os.environ.get("TECH_SPEED", "4.75"))
FOREIGN = set()   # 本集沒有外商卡（#123⑤）
# 幕格式：(id, beat, 念稿, 中文字幕短語, 英文字幕, cues[(id, 字, 旗標)], 畫面關鍵詞, 出處, headSec)；旗標 "" 一般｜"hl" 同卡高亮｜"co" 公司卡
S = [
("s1", "hook", "一顆晶片，從一個想法到大量生產，要過哪幾關？手機、AI 伺服器、螢幕裡的晶片，大致都走同一條路。",
 ["一顆晶片", "從一個想法", "到大量生產", "要過哪幾關？", "手機 AI 伺服器", "螢幕裡的晶片", "大致都走", "同一條路。"],
 ["One chip,", "from an idea", "to mass production —", "how many gates?", "Phones, AI servers,", "chips inside screens:", "they all walk", "the same road."],
 [("chip", "一顆晶片", ""), ("idea", "一個想法", ""), ("mass", "大量生產", "hl"), ("gates", "哪幾關", "hl"), ("phone", "手機", ""), ("srv", "AI 伺服器", ""), ("disp", "螢幕裡", ""), ("road", "同一條路", "hl")],
 ["晶片", "同一條路"], ["SemiAnalysis、維基百科"], 0.0),
("s2", "house", "這條路很像蓋房子：先談需求、畫圖、驗圖，沒問題才交給營造廠動工。晶片也是，前面幾關都在電腦裡做完，才交給晶圓廠。",
 ["這條路", "很像蓋房子", "先談需求", "畫圖 驗圖", "沒問題才交給", "營造廠動工。", "晶片也是", "前面幾關", "都在電腦裡做完", "才交給晶圓廠。"],
 ["This road is like", "building a house:", "talk needs first,", "draw, check the drawings,", "only then hand over", "to the builder.", "Chips work the same:", "the early gates", "all finish on a computer,", "then go to the fab."],
 [("house", "蓋房子", "hl"), ("need", "需求", ""), ("draw", "畫圖", ""), ("check", "驗圖", "hl"), ("ok", "沒問題", ""), ("build", "營造廠", "hl"), ("chip", "晶片也是", ""), ("pc", "電腦裡", "hl"), ("fab", "晶圓廠", "hl")],
 ["蓋房子＝晶片設計", "營造廠＝晶圓廠"], ["我們的比喻"], 0.15),
("s3", "design", "先想清楚要做什麼，寫成規格書；再畫藍圖，用專門的語言寫出電路；接著反覆檢查，模擬有沒有畫錯。",
 ["先想清楚", "要做什麼", "寫成規格書", "再畫藍圖", "用專門的語言", "寫出電路", "接著反覆檢查", "模擬有沒有", "畫錯。"],
 ["First, get clear", "on what to build,", "write it as a spec;", "then draw the blueprint,", "using a special language", "to write out the circuit;", "then check again and again,", "simulating to see", "if anything is wrong."],
 [("think", "想清楚", ""), ("spec", "規格書", "hl"), ("bp", "畫藍圖", "hl"), ("lang", "專門的語言", ""), ("ckt", "寫出電路", "hl"), ("chk", "反覆檢查", "hl"), ("sim", "模擬", ""), ("wrong", "畫錯", "")],
 ["規格書", "畫藍圖", "反覆檢查"], ["SemiAnalysis、DZone"], 0.15),
("s4", "layout", "確定沒錯，再把藍圖變成真正的電路圖，擺好元件、拉好線，最後總驗收，全過才交件。",
 ["確定沒錯", "再把藍圖", "變成真正的", "電路圖", "擺好元件", "拉好線", "最後總驗收", "全過才交件。"],
 ["Once it's confirmed,", "turn the blueprint", "into a real", "circuit layout,", "place the parts,", "route the wires,", "then a final acceptance;", "pass all, then hand in."],
 [("ok", "確定沒錯", ""), ("lay", "變成真正的", "hl"), ("place", "擺好元件", "hl"), ("wire", "拉好線", "hl"), ("acc", "總驗收", "hl"), ("pass", "全過", "hl")],
 ["排電路", "總驗收"], ["同 s3"], 0.15),
("s5", "mask", "交件後，工廠先做光罩，像印刷的底片：底片錯了，印出來就全錯。晶片做出來才發現錯，常常得改光罩再跑一輪，花時間也花錢。",
 ["交件後", "工廠先做光罩", "像印刷的底片", "底片錯了", "印出來就全錯。", "晶片做出來", "才發現錯", "常常得改光罩", "再跑一輪", "花時間也花錢。"],
 ["After hand-in,", "the fab first makes the mask,", "like printing film:", "a wrong film", "prints everything wrong.", "A chip made,", "then found wrong,", "often means remaking the mask,", "running it again,", "costing time and money."],
 [("sub", "交件後", ""), ("mask", "先做光罩", "hl"), ("film", "印刷的底片", "hl"), ("wrong", "底片錯了", "hl"), ("all", "全錯", "hl"), ("made", "晶片做出來", ""), ("found", "才發現錯", "hl"), ("redo", "改光罩", "hl"), ("loop", "再跑一輪", "hl"), ("cost", "花時間", "hl")],
 ["光罩＝底片", "改光罩"], ["AllAboutCircuits、SemiAnalysis"], 0.15),
("s6", "bring", "第一批晶片回來，設計公司還要自己通電、找問題，有問題就改版，過關才大量生產。",
 ["第一批晶片回來", "設計公司", "還要自己通電", "找問題", "有問題就改版", "過關才", "大量生產。"],
 ["The first chips are back,", "the design company", "still powers them up itself,", "hunts for problems,", "revises if there are any,", "and only after passing", "goes to mass production."],
 [("back", "第一批", ""), ("pwr", "通電", "hl"), ("find", "找問題", "hl"), ("rev", "改版", "hl"), ("pass", "過關", "hl"), ("mass", "大量生產", "hl")],
 ["點亮", "改版"], ["維基百科、AllAboutCircuits"], 0.15),
("s7", "co", "有些關卡可以外包：創意電子、世芯幫客戶從電路佈局一路做到出貨；力旺授權現成的記憶體電路區塊，不必每塊自己寫。",
 ["有些關卡", "可以外包", "創意電子 世芯", "幫客戶", "從電路佈局", "一路做到出貨", "力旺授權", "現成的", "記憶體電路區塊", "不必每塊自己寫。"],
 ["Some gates", "can be outsourced:", "two service firms", "help customers", "from layout", "through to shipping;", "one firm licenses", "ready-made", "memory circuit blocks,", "so you needn't write each."],
 [("out", "外包", "hl"), ("guc", "創意電子", "co"), ("alc", "世芯", "hl"), ("cust", "幫客戶", ""), ("lay", "電路佈局", "hl"), ("ship", "出貨", "hl"), ("ip", "力旺", "co"), ("ready", "現成的", "hl"), ("mem", "記憶體電路區塊", "hl")],
 ["創意電子", "世芯", "力旺"], ["公司官網、台積電 OIP"], 0.15),
("s8", "cta", "這八關，系列會一集拆一關，先從規格書開始。留言「晶片流程」，我把完整解說傳給你。",
 ["這八關", "系列會一集", "拆一關", "先從規格書開始。", "留言「晶片流程」", "我把完整解說", "傳給你。"],
 ["These eight gates:", "the series takes one", "gate per episode,", "starting with the spec.", "Comment \"chip flow\"", "and I'll send you", "the full explainer."],
 [("eight", "八關", "hl"), ("series", "系列", ""), ("one", "拆一關", "hl"), ("spec", "規格書", "hl"), ("kw", "晶片流程", ""), ("send", "完整解說", "hl")],
 ["八關", "晶片流程"], ["示意動畫"], 0.15),
]
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "最高", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "上一集", "下一集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "矽", "量產", "義隆", "聯詠"]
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
scenes[0]["props"]["hook"] = {"kicker": "IC 上游系列・流程總覽", "title": "一顆晶片，要過哪幾關？", "size": 58, "top": 196}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["一顆晶片，八道關卡", "IC 上游系列・流程總覽"], "comment": "晶片流程", "logoAnim": "transparent"}}})

# ═════ 工具（照 S-07）═════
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
def hid(lay, a, b, dur=1, o=0):
    assert lay in ALL_LAYERS, ("沒有這個層", lay)
    return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
def sec(kind, at, until, title, tag, t=None, y=1066, h=330, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
VIS = []
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def arrive(lay, at, dur, rebound=0.06, **off):   # 從 off 位移處沿直線移到定位（at 起動、at+dur 到位）：緩起緩停＋到位輕微回彈（3 幀）
    assert lay in ALL_LAYERS, lay
    VIS.append(dict({"layer": lay, "at": T0, "until": at, "dur": dur}, **off))
    if rebound:
        k = {a: (rebound if v > 0 else -rebound) for a, v in off.items()}
        VIS.append(dict({"layer": lay, "at": at_off(at, dur - 1), "until": at_off(at, dur + 2), "dur": 3}, **k))
def leave(lay, at, dur, **off):   # 從定位沿直線移開（緩起緩停），之後停在那裡
    assert lay in ALL_LAYERS, lay
    VIS.append(dict({"layer": lay, "at": at, "until": FAR, "dur": dur}, **off))
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, at=C, until=None, **kw): return sec(kind, at, until or nxt(sid), title, tag, t, cut=True, **kw)

I = INFO
XA, XH, XD, XL, XM, XB, XC, XR = (I[k] for k in ("XA", "XH", "XD", "XL", "XM", "XB", "XC", "XR"))
FPX, CKX, MKX, PRX, WFX, TBX, WSX, OSX, CBX, SPX, RBX, SMX, BPX = (I[k] for k in ("FPX", "CKX", "MKX", "PRX", "WFX", "TBX", "WSX", "OSX", "CBX", "SPX", "RBX", "SMX", "BPX"))
# ── 站別時間窗（硬切：站與站相隔 60，不平移經過別站）──
STA = {"a": [(T0, "s2:start")], "h": [("s2:start", "s3:start")], "d": [("s3:start", "s4:start")], "l": [("s4:start", "s5:start")],
       "m": [("s5:start", "s6:start")], "b": [("s6:start", "s7:start")], "c": [("s7:start", "s8:start")], "r": [("s8:start", FAR)]}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))
def lit(sid, p, n, at, kcue_off=14):   # 關卡 n 亮起＋打勾章（念到才出現）
    return run(f"{p}Lit{n}", at, f"s{int(sid[1:]) + 1}:start", 6)
def kmark(p, n, at): VIS.append(hid(f"{p}K{n}", T0, at, 6))

P = {}
# ── s1：三顆晶片並排（手機→AI 伺服器→螢幕依念到亮起）→ 念到「大量生產」晶片複製成一排 → 「同一條路」三顆靠攏、路面虛線亮起 ──
VIS += [hid("aRow0", T0, "s1:mass", 6), hid("aRow1", T0, at_off("s1:mass", 8), 6)]
leave("aPhone", "s1:road-8", 30, dx=2.2, dz=-1.4); leave("aDisp", "s1:road-8", 30, dx=-2.2)
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", XA + 2.0, 0.0, 80.0, 45, 1), shot("start", XA + 2.0, 0.0, 74.0, 40, 90), shot("road-14", XA + 2.0, 0.0, 78.0, 34, 40)],
 "run": [run("aPhHi", "phone", "s2:start", 6), run("aSvHi", "srv", "s2:start", 6), run("aDpHi", "disp", "s2:start", 6), run("aRoadHi", "road", "s2:start", 12)],
 "labels": [lab("aPh", "手機", "Phone", "blue", "phone", "road-14"), lab("aSv", "AI 伺服器", "AI server", "amber", "srv", "road-14"), lab("aDp", "螢幕", "Display", "blue", "disp-6", "road-14")],
 "overlay": [card("s1", "icf-hook", "一顆晶片，要過哪幾關？", "", {"chip": "chip", "mass": "mass", "gates": "gates", "phone": "phone", "srv": "srv", "disp": "disp", "road": "road"}, at="start")]}
# ── s2：需求便條→藍圖一層層畫出→驗圖章壓下（回彈）→ 營造廠塔吊起轉、樓板上去 → 藍圖疊進電腦螢幕、檔案沿路送往遠方 ──
VIS += [hid("hNote", T0, "s2:need", 6), hid("hEasel", T0, "s2:draw-8", 6), hid("hEasel", "s2:chip", FAR, 8)]
for j, l in enumerate(("hBp0", "hBp1", "hBp2")): VIS += [hid(l, T0, at_off("s2:draw", j * 8), 5), hid(l, "s2:chip", FAR, 8)]
VIS += [hid("hStamp", T0, at_off("s2:check", -8), 1), hid("hStamp", "s2:chip", FAR, 6), hid("hOk", T0, at_off("s2:check", 8), 1), hid("hFl2", T0, "s2:build+20", 10), hid("hPc", T0, "s2:chip", 8), hid("hFile", T0, "s2:pc", 6)]
arrive("hStamp", at_off("s2:check", -6), 14, rebound=0.05, dz=5.0)
leave("hFile", "s2:fab", 50, dx=34.0)
leave("hStamp", at_off("s2:check", 40), 12, dz=2.5, dy=3.0)   # 蓋完章抬離圖紙後淡出
VIS.append(hid("hStamp", at_off("s2:check", 54), FAR, 4))
P["s2"] = {"zoom": [{"to": "house", "at": "start-10", "dur": 1}],
 "shot": [shot("start", XH - 8.0, 5.9, 44.0, 14, 1), shot("build-8", XH + 3.5, 7.5, 95.0, 14, 30)],
 "run": [run("hCrane", "build", None, 36), run("hBpHi", "chip", "s3:start", 6)],
 "labels": [lab("hNote", "需求", "Needs", "amber", "need", "build-8"), lab("hBp", "藍圖", "Blueprint", "blue", "draw+8", "build-8"), lab("hSite", "營造廠", "Builder", "amber", "build+4", "fab-4"), lab("hPc", "電腦裡", "On a computer", "blue", "chip+6", "fab-8")],
 "overlay": [card("s2", "icf-house", "蓋房子＝晶片設計", "", {"house": "house", "build": "build", "chip": "chip", "pc": "pc", "fab": "fab"}, at="start")]}
# ── s3：規格書四欄依序填色 → 藍圖三分區＋程式文字一行行打出 → 模擬波形，紅框錯處→修正轉綠，循環兩次 ──
for i in range(4): VIS.append(hid(f"dSp{i}", T0, at_off("s3:think", i * 12), 5))
for i in range(3): VIS.append(hid(f"dZ{i}", T0, at_off("s3:bp", i * 10), 5)); VIS.append(hid(f"dCd{i}", T0, at_off("s3:lang", i * 9), 4))
VIS += [hid("dBad0", T0, "s3:chk", 1), hid("dBad0", "s3:sim", FAR, 1), hid("dOk0", T0, "s3:sim", 1), hid("dBad1", T0, "s3:wrong", 1), hid("dBad1", "s3:wrong+28", FAR, 1), hid("dOk1", T0, "s3:wrong+28", 1)]
kmark("d", 1, "s3:spec+10"); kmark("d", 2, "s3:bp+22"); kmark("d", 3, "s3:wrong+28")
P["s3"] = {"zoom": [{"to": "design", "at": CC, "dur": 1}],
 "shot": [shot("start", SPX, 7.4, 52.0, 12, 1), shot("bp-8", XD + 2.6, 7.4, 52.0, 12, 30), shot("chk-8", SMX, 7.2, 48.0, 12, 30)],
 "run": [run("dLit1", "spec", "s4:start", 6), run("dLit2", "bp", "s4:start", 6), run("dLit3", "chk", "s4:start", 6)],
 "labels": [],
 "overlay": [card("s3", "icf-design", "設計三關", "", {"think": "think", "spec": "spec", "bp": "bp", "chk": "chk", "sim": "sim"}, at="start")]}
# ── s4：元件方塊一格格落位（減速、回彈）→ 金屬線由短到長拉出 → 驗收清單逐項打勾、蓋「全過」章 ──
for g in range(4):
    VIS.append(hid(f"lCell{g}", T0, at_off("s4:place", g * 9), 1)); arrive(f"lCell{g}", at_off("s4:place", g * 9), 14, rebound=0.04, dy=5.0)
for g in range(3): VIS.append(hid(f"lWire{g}", T0, at_off("s4:wire", g * 10), 5))
for i in range(5): VIS.append(hid(f"lTk{i}", T0, at_off("s4:acc", 8 + i * 3), 4))
VIS.append(hid("lPass", T0, "s4:pass", 1)); arrive("lPass", "s4:pass", 12, rebound=0.05, dy=4.0)
kmark("l", 4, "s4:wire+24"); kmark("l", 5, "s4:pass+16")
for l in ["lList", "lS5"]: VIS.append(hid(l, T0, "s4:acc+6", 8))   # 版圖鏡頭時先不顯示清單（清單在畫面外但會撐大主素材框）
for l in ["lDie", "lMacro", "lS4", "lK4"] + [f"lCell{g}" for g in range(4)] + [f"lWire{g}" for g in range(3)]: VIS.append(hid(l, "s4:acc-8", FAR, 10))   # 鏡頭移到驗收清單時版圖淡出（讓 shot-tune 只框清單）
P["s4"] = {"zoom": [{"to": "layout", "at": CC, "dur": 1}],
 "shot": [shot("start", FPX, 1.0, 56.0, 55, 1), shot("acc-8", CKX, 7.4, 52.0, 12, 30)],
 "run": [run("lLit4", "lay", "s5:start", 6), run("lLit5", "acc", "s5:start", 6)],
 "labels": [],
 "overlay": [card("s4", "icf-layout", "排電路・總驗收", "", {"lay": "lay", "place": "place", "wire": "wire", "acc": "acc", "pass": "pass"}, at="start")]}
# ── s5：檔案遞進工廠窗口→光罩一層一片疊成一套 → 印刷底片錯一筆、整疊都錯 → 晶圓出現紅框錯處、箭頭繞回再跑一輪、時鐘與錢幣 ──
VIS += [hid("mFile", "s5:start+58", FAR, 1), hid("mFilm", T0, "s5:film", 6), hid("mBug", T0, "s5:found", 4), hid("mLoop", T0, "s5:redo", 6), hid("mClock", T0, "s5:cost", 6), hid("mCoin", T0, "s5:cost", 6)]
leave("mFile", "s5:start+6", 36, dx=9.0); leave("mFile", "s5:start+44", 14, dz=-5.4)
for k in range(5): VIS.append(hid(f"mMk{k}", T0, at_off("s5:mask", k * 6), 1)); arrive(f"mMk{k}", at_off("s5:mask", k * 6), 14, rebound=0.05, dy=5.5)
for i in range(8): VIS.append(hid(f"mPp{i}", T0, at_off("s5:wrong", i * 4), 1)); arrive(f"mPp{i}", at_off("s5:wrong", i * 4), 10, rebound=0, dx=-3.5)
kmark("m", 6, "s5:mask+36")
for l in ["mFab", "mMaskBase", "mPress", "mFilm", "mS6", "mK6"] + [f"mMk{k}" for k in range(5)] + [f"mPp{i}" for i in range(8)]: VIS.append(hid(l, "s5:made-9", FAR, 10))   # 鏡頭移到晶圓時，工廠牆、光罩、印刷機淡出（讓 shot-tune 只框晶圓、時鐘、錢幣）
P["s5"] = {"zoom": [{"to": "mask", "at": CC, "dur": 1}],
 "shot": [shot("start", XM - 3.0, 4.5, 76.0, 14, 1), shot("film+6", PRX - 1.0, 4.5, 30.0, 16, 30), shot("made-8", WFX, 0.9, 32.0, 36, 30)],
 "run": [run("mLit6", "mask", "s6:start", 6), run("mPrRoll", "film", "s5:made", 20), run("mLoop", "redo", "s6:start", 20), run("mClk", "cost", "s6:start", 10)],
 "labels": [lab("mFilm", "底片", "Film", "amber", "film+8", "made-10")],
 "overlay": [card("s5", "icf-mask", "交件・做光罩", "", {"sub": "sub", "mask": "mask", "film": "film", "redo": "redo", "loop": "loop", "cost": "cost"}, at="start")]}
# ── s6：第一批晶片托盤滑進→測試板通電（燈亮、示波器波形）→ 放大鏡找到問題、版本牌 A0→A1 翻牌 → 晶圓一片片出廠堆疊 ──
VIS += [hid("bWave", T0, "s6:pwr", 6), hid("bBug", T0, "s6:find+8", 4), hid("bLens", T0, "s6:find-16", 6)]
arrive("bTray", "s6:start", 30, rebound=0, dx=10.0)
leave("bLens", "s6:find-14", 24, dx=7.7, dy=-2.6)
for k in range(6): VIS.append(hid(f"bW{k}", T0, at_off("s6:pass", k * 7), 1)); arrive(f"bW{k}", at_off("s6:pass", k * 7), 14, rebound=0, dx=14.0)
kmark("b", 7, "s6:rev+24"); kmark("b", 8, "s6:mass+12")
P["s6"] = {"zoom": [{"to": "bring", "at": CC, "dur": 1}],
 "shot": [shot("start", XB - 3.0, 3.5, 70.0, 16, 1), shot("find-8", XB - 6.5, 3.0, 26.0, 20, 30), shot("pass-8", WSX, 2.0, 24.0, 22, 30)],
 "run": [run("bPwr", "pwr", "s7:start", 6), run("bChipHi", "pwr", "s7:start", 6), run("bBugHi", "find+8", "s7:start", 6), run("bFlip", "rev", None, 22), run("bLit7", "pwr", "s7:start", 6), run("bLit8", "mass", "s7:start", 6)],
 "labels": [lab("bBoard", "測試板", "Test board", "blue", "back+6", "find-10"), lab("bVer", "版本 A0→A1", "Version A0 to A1", "amber", "pwr+10", "pass-10")],
 "overlay": [card("s6", "icf-bring", "點亮・改版", "", {"back": "back", "pwr": "pwr", "find": "find", "rev": "rev", "pass": "pass", "mass": "mass"}, at="start")]}
# ── s7：設計服務括號罩住④～⑧路段（公司卡＝創意電子、世芯）→ 切到②藍圖站：力旺的現成記憶體電路區塊拼進藍圖 ──
for l in ("cBp", "cIpSign", "cS2", "cK2", "cArrow", "cBk0", "cBk1", "cBk2"): VIS.append(hid(l, T0, "s7:ip", 1))
for n in range(4, 9):
    for p in ("cS", "cK"): VIS.append(hid(f"{p}{n}", "s7:ip", FAR, 1))
VIS.append(hid("cBrace", "s7:ip", FAR, 1))
for n in range(4, 9): kmark("c", n, at_off("s7:start", 8 + (n - 4) * 4))
kmark("c", 2, "s7:ip+12")
for k in range(3): VIS.append(hid(f"cBk{k}", T0, at_off("s7:ready", k * 10), 1)); arrive(f"cBk{k}", at_off("s7:ready", k * 10), 16, rebound=0.04, dy=6.0)
P["s7"] = {"zoom": [{"to": "co", "at": CC, "dur": 1}],
 "shot": [shot("start", XC + 5.5, 6.0, 76.0, 10, 1), shot("ip", CBX, 7.0, 30.0, 10, 30)],
 "run": [run("cLit4", "start", "s7:ip", 6), run("cLit5", "start+4", "s7:ip", 6), run("cLit6", "start+8", "s7:ip", 6), run("cLit7", "start+12", "s7:ip", 6), run("cLit8", "start+16", "s7:ip", 6),
         run("cBrHi", "guc", "s7:ip", 6), run("cIpHi", "ip", "s8:start", 6), run("cLit2", "ip", "s8:start", 6)],
 "labels": [lab("cBrace", "設計服務", "Design services", "blue", "guc", "ip"), lab("cIp", "現成電路區塊", "Ready-made blocks", "amber", "ip+10", "end")],
 "overlay": [card("s7", "icf-co1", "設計服務：創意電子、世芯", "", {"guc": "guc", "alc": "alc", "lay": "lay"}, at="start", until="s7:ip"),
             card("s7", "icf-co2", "電路授權：力旺", "", {"ip": "ip", "ready": "ready", "mem": "mem"}, at="ip")]}
# ── s8：拉遠，八關站牌由左到右依序亮起、打勾；念到「規格書」①再亮一次 ──
for n in range(1, 9): kmark("r", n, at_off("s8:start", (n - 1) * 5 + 8))
P["s8"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot("start", XR, 5.8, 72.0, 10, 1)],
 "run": [run(f"rLit{n}", at_off("start", (n - 1) * 5), "s9:end", 6) for n in range(1, 9)] + [run("rS1Hi", "spec", "s9:end", 6), run("rRoadHi", "start", "s9:end", 12)],
 "overlay": [card("s8", "icf-recap", "八關總覽", "", {"eight": "eight", "one": "one", "spec": "spec"}, at="start", until="s8:kw"), card("s8", "icf-cta", "想看完整解說？", "", {"kw": "kw", "send": "send"}, at="kw")]}
P["s1"]["shift"] = VIS
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
_stp = os.path.join(HERE, "shot_tune.json")
FIXED = {"s5#0", "s5#2", "s1#0", "s1#1", "s1#2", "s2#0", "s2#1", "s3#0", "s3#1", "s3#2", "s4#0", "s6#0", "s7#0", "s8#0"}   # 鏡頭只對齊垂直範圍會把平面物件推得太近、寬站別對不到區域：這幾個手調（d≈0.35×視寬）
SHOT_TUNE = json.load(open(_stp)) if os.path.exists(_stp) else {}
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE and k not in FIXED: o["y"], o["d"] = SHOT_TUNE[k]
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "一顆晶片要過哪幾關", "CHIP JOURNEY", "5 m", "1 m"), lv("house", "比喻：蓋房子", "BUILDING A HOUSE", "5 m", "1 m"), lv("design", "設計三關", "DESIGN GATES", "4 m", "1 m"),
          lv("layout", "排電路與總驗收", "LAYOUT AND SIGN-OFF", "4 m", "1 m"), lv("mask", "光罩與印刷底片", "MASK AND FILM", "5 m", "1 m"), lv("bring", "點亮與改版", "BRING-UP", "5 m", "1 m"),
          lv("co", "設計服務與電路授權", "SERVICES AND IP", "6 m", "2 m"), lv("end", "八關回顧", "EIGHT GATES", "8 m", "2 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "一顆晶片從想法到大量生產，要過哪幾關？（IC 上游系列第 1 集）（科技透明圈）", "asOf": "2026/12/05", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "IC 上游系列第 1 集（系列第一支，#103）：獨立開場、不接上一集（#104），開場用問句鉤子；kicker 寫「IC 上游系列・流程總覽」。",
       "channel": {"name": "科技透明圈", "tag": "IC 上游：流程總覽", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指（#96）；本片尚未送任何 TTS 請求，時間軸先依字數估"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["一顆晶片", "要過哪幾關？"], "sub": "八關總覽", "frame": 150}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
# ── 禁用字（畫面字＋念稿，#122②）：script.json 全文＋HudIcFlow.tsx 全文 ──
BAN_SCREEN = ["大廠", "龍頭", "最大", "最高", "冠軍", "主要是", "專做", "下一集", "下一支", "下一步", "接著看", "前一集", "上集", "矽", "量產", "種"]
def _leaves(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for k, v in o.items(): yield from _leaves(v)
    elif isinstance(o, list):
        for v in o: yield from _leaves(v)
_tsx = open(os.path.join(HERE, "..", "..", "src", "components", "three", "HudIcFlow.tsx")).read()
_screen = list(_leaves(out)) + [_tsx]   # labels、cards、levels、chapter、字幕、HUD 內文（HudIcFlow.tsx 全文）
_blob = "\n".join(_screen)
hits = [b for b in BAN_SCREEN if b in _blob]
print(f"畫面字禁用字掃描：{len(_screen)} 段字串（labels、cards、levels、字幕、HudIcFlow.tsx 全文）× {len(BAN_SCREEN)} 詞，命中 {len(hits)} 筆")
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
print(f"念稿字數 {n}（AI 算一字＝{nAI}）｜替身字問題 {bad}｜禁用字（念稿＋畫面）命中 {hits}｜無聲估計片長 {tot:.1f} 秒（含片尾卡 3.2）｜說話估 {speech:.1f} 秒＋換幕 {len(nv) - 1}×{HOLD_SEC + 0.15:.2f}＝含停頓字速 {nAI / (nAI / SPEED + tails):.2f} 字／秒（目標 4.20–4.45）")
assert not hits, ("禁用字", hits)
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
    # 鏡頭停留（v7）：相鄰兩個鏡頭關鍵格（含幕首、幕尾）≥1.5 秒；公司卡從念到起到幕尾或換卡 ≥2.0 秒；公司卡期間不得換鏡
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
