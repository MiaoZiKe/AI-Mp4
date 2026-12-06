"""tech-ic-tapeout 腳本產生器：python3 videos/tech-ic-tapeout/genscript.py → script.json＋_tts.txt（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 上游系列第 7 集「交件給晶圓廠：投片、做光罩，小公司怎麼拼團分攤」。寫法照 tech-ic-signoff/genscript.py（IC-6）。
念稿單一來源：script.md。步調 v8。畫面不放公司名與 LOGO、不放數字。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-ic-tapeout"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.55"))
SPEED = float(os.environ.get("TECH_SPEED", "5.20" if os.environ.get("PACE_PROFILE", "v8") == "v8" else "4.70"))
FOREIGN = set()   # 本片沒有公司卡
S = [
("s1", "hook", "晶片還沒出生，錢就先花掉了，這是怎麼回事？先從交件那一刻說起。",
 ["晶片還沒出生", "錢就先花掉了", "這是怎麼回事", "先從交件那一刻說起。"],
 ["The chip isn't born yet,", "but the money is already spent.", "What is going on?", "Start from the hand-in moment."],
 [("born", "晶片還沒出生", "hl"), ("money", "錢就先花掉了", "hl"), ("why", "這是怎麼回事", "hl")],
 ["投片", "先花錢"], [], 0.0),
("s2", "submit", "驗收過的檔案交給晶圓廠，這一刻叫投片。像把設計圖交給工廠開模，工廠要先照檔案做光罩。",
 ["驗收過的檔案", "交給晶圓廠", "這一刻叫投片", "像把設計圖", "交給工廠開模", "工廠要先", "照檔案做光罩。"],
 ["The approved file", "goes to the foundry.", "This moment is tape-out.", "Like handing a design", "to a factory to make a mold.", "The factory first makes", "masks from the file."],
 [("file", "驗收過的檔案", "hl"), ("give", "交給晶圓廠", "hl"), ("tape", "投片", "hl"), ("mold", "開模", "hl"), ("mask", "做光罩", "hl")],
 ["投片", "開模"], ["半導體設計流程公開資料（tape-out）", "示意動畫"], 0.15),
("s3", "mask", "光罩像印刷用的底片，一層圖案一片。晶片有很多層，就要一整套，做好才能開工。",
 ["光罩像印刷用的底片", "一層圖案一片", "晶片有很多層", "就要一整套", "做好才能開工。"],
 ["A mask is like printing film,", "one pattern layer per sheet.", "A chip has many layers,", "so you need a whole set,", "ready before work can start."],
 [("film", "印刷用的底片", "hl"), ("one", "一層圖案一片", "hl"), ("many", "很多層", "hl"), ("set", "一整套", "hl"), ("ready", "做好才能開工", "hl")],
 ["光罩", "一整套"], ["半導體光罩公開資料", "示意動畫"], 0.15),
("s4", "cost", "所以晶片還沒出生，錢就先花掉了。光罩要多少錢，各家估計差很多，只能說是估計。",
 ["所以晶片還沒出生", "錢就先花掉了", "光罩要多少錢", "各家估計差很多", "只能說是估計。"],
 ["So before the chip is born,", "the money is already spent.", "How much do masks cost?", "Estimates differ a lot,", "so it can only be an estimate."],
 [("spent", "錢就先花掉了", "hl"), ("cost", "光罩要多少錢", "hl"), ("diff", "估計差很多", "hl"), ("est", "只能說是估計", "hl")],
 ["先花錢", "估計"], ["各家估計不同，不寫數字", "示意動畫"], 0.15),
("s5", "mpw", "小公司付不起一整套怎麼辦？很多家把設計拼在同一套光罩上，一起做，像共乘分攤車資。這叫多案共乘，台積電從一九九八年就有這項服務。",
 ["小公司", "付不起一整套", "怎麼辦", "很多家把設計", "拼在同一套光罩上", "一起做", "像共乘分攤車資", "這叫多案共乘", "台積電從一九九八年", "就有這項服務。"],
 ["A small company", "can't afford a full set.", "What now?", "Many firms put designs", "on the same set of masks,", "made together,", "like sharing a ride's fare.", "This is multi-project wafer.", "TSMC has offered it since 1998.", "(per TSMC's website)"],
 [("small", "小公司", "hl"), ("pool", "很多家把設計", "hl"), ("share", "共乘分攤車資", "hl"), ("mpw", "多案共乘", "hl"), ("year", "一九九八年", "hl")],
 ["多案共乘", "拼團"], ["台積電官網 CyberShuttle 頁（1998 年起）", "台積電新聞稿 1998 年 0.25 微米 MPW 服務"], 0.15),
("s6", "end", "檔案交出去，就是等第一批晶片回來。留言「投片」，我把完整解說傳給你。",
 ["檔案交出去", "就是等第一批晶片回來", "留言「投片」", "我把完整解說", "傳給你。"],
 ["Once the file is out,", "we wait for the first chips.", "Comment \"tape-out\"", "and I'll send you", "the full explainer."],
 [("sent", "檔案交出去", "hl"), ("wait", "等第一批晶片回來", "hl"), ("kw", "投片", "hl"), ("send", "完整解說", "hl")],
 ["投片"], [], 0.15),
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
scenes[0]["props"]["hook"] = {"kicker": "IC 上游系列", "title": "晶片還沒出生", "size": 56, "top": 196}
TRAIL = ["投片、光罩、多案共乘", "交件那一刻先花錢"]
for b in BAN + ["下一集", "下一步", "接著看"]: assert all(b not in t for t in TRAIL), ("片尾禁用字", b)
scenes.append({"id": "s7", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": TRAIL, "comment": "投片", "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-ic-arch）═════
FAR = "s7:start+400"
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
# ── 站別時間窗（硬切）：a=s1、b=s2、c=s3、d=s4、f=s5、e=s6 ──
STA = {"h": [(T0, "s2:start"), ("s4:start", "s5:start")], "g": [("s3:start", "s4:start")], "i": [("s5:start", "s6:start")],
       "e": [("s2:start", "s3:start"), ("s6:start", FAR)], "a": [], "b": [], "c": [], "d": [], "f": []}
def drop(lay, at, dur=18, **off):   # 從上方落到定位：先隱藏、到點出現並移到定位
    VIS.append(hid(lay, T0, at, 1)); arrive(lay, at, dur, rebound=0.04, **off)
def pop(lay, at, dur=6): VIS.append(hid(lay, T0, at, dur))
def gone(lay, at, dur=1): VIS.append(hid(lay, at, FAR, dur))
def never(lay): VIS.append(hid(lay, T0, FAR, 1))
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a_, b_ in wins:
                if a_ != T0: VIS.append(hid(l, prev, a_, 1))
                prev = b_
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))
P = {}
# ── s1：空的晶片位置（還沒出生）＋五疊金幣由低到高（錢先花掉）；station h ──
for i in range(5): pop(f"hCoin{i}", f"s1:money+{i * 9}", 6)
pop("hGhost", "s1:born", 6)
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", 358.0, 2.4, 66.0, 34, 1), shot("money-6", 353.0, 2.6, 54.0, 32, 24)],
 "run": [],
 "labels": [lab("hGhost", "還沒出生（示意）", "Not born yet", "amber", "born+6", "money-3"), lab("hCoin4", "先花掉的錢（示意）", "Money spent", "blue", "money+30", "s1:end-3")],
 "overlay": [card("s1", "tp-hook", "晶片還沒出生，錢先花掉", "示意", {"born": "born", "money": "money", "why": "why"}, at="start")]}
# ── s2：投片＝驗收過的檔案送去晶圓廠（沿用站 e 的驗收單、檔案、滑道、廠房）──
pop("eFabLit", "s2:give+40", 4)
P["s2"] = {"zoom": [{"to": "submit", "at": CC, "dur": 1}],
 "shot": [shot("start", 300.0, 2.0, 86.0, 34, 1)],
 "run": [run("eTickGlow", "start", "s3:start"), run("eFormOkGlow", "start", "s3:start"), run("eFileFly", "give", "s3:start", ramp=40), run("eChuteFlow", "give", "s3:start"),
         run("eFabGlow", "give+40", "s3:start"), run("eSmoke", "give+40", "s3:start")],
 "labels": [lab("eFab", "晶圓廠（示意）", "Foundry", "blue", "give+10", "s2:end-3")],
 "overlay": [card("s2", "tp-submit", "投片：檔案交給工廠開模", "比喻", {"file": "file", "give": "give", "tape": "tape", "mold": "mold", "mask": "mask"}, at="start")]}
# ── s3：六片光罩依序疊上托盤（一層一片）→ 一整套 ──
for i, c in enumerate(["film", "one", "one+14", "many", "many+12", "many+24"]): pop(f"gP{i}", f"s3:{c}", 5)
P["s3"] = {"zoom": [{"to": "mask", "at": CC, "dur": 1}],
 "shot": [shot("start", 423.0, 4.6, 66.0, 28, 1), shot("set-6", 424.5, 4.2, 72.0, 26, 24)],
 "run": [],
 "labels": [lab("gP5", "光罩：一層一片（示意）", "One mask per layer", "blue", "one", "set-3"), lab("gTray", "一整套（示意）", "A full set", "amber", "set", "end")],
 "overlay": [card("s3", "tp-mask", "光罩＝印刷底片，一層一片", "比喻", {"film": "film", "one": "one", "many": "many", "set": "set", "ready": "ready"})]}
# ── s4：空晶片位置＋金幣已堆好；一個「估計」標籤 ──
P["s4"] = {"zoom": [{"to": "cost", "at": CC, "dur": 1}],
 "shot": [shot("start", 358.0, 2.4, 66.0, 34, 1), shot("diff-6", 354.0, 2.6, 56.0, 32, 24)],
 "run": [],
 "labels": [lab("hCoin4", "光罩費（估計）", "Mask cost (estimate)", "amber", "cost", "s4:end-3")],
 "overlay": [card("s4", "tp-cost", "光罩費：各家估計不同", "估計", {"spent": "spent", "cost": "cost", "diff": "diff", "est": "est"})]}
# ── s5：一疊高金幣（付不起整套）→ 一片大光罩，四家各佔一塊 → 金幣分成四小疊 ──
pop("iPlate", "s5:pool", 5)
for k in range(4): pop(f"iD{k}", f"s5:pool+{k * 10}", 5); pop(f"iSh{k}", f"s5:share+{k * 8}", 5)
gone("iFull", "s5:share")
P["s5"] = {"zoom": [{"to": "mpw", "at": CC, "dur": 1}],
 "shot": [shot("start", 475.0, 4.0, 64.0, 30, 1), shot("pool-6", 481.5, 4.6, 72.0, 28, 24)],
 "run": [],
 "labels": [lab("iFull", "整套的錢（示意）", "Full set cost", "amber", "small", "pool-3"), lab("iPlate", "同一套光罩（示意）", "One shared set", "blue", "pool+20", "s5:end-3")],
 "overlay": [card("s5", "tp-mpw", "多案共乘：拼一套光罩分攤", "比喻", {"small": "small", "pool": "pool", "share": "share", "mpw": "mpw", "year": "year"})]}
# ── s6：檔案已送到晶圓廠，廠房亮燈；等第一批晶片回來 ──
P["s6"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot("start", 303.0, 3.0, 76.0, 34, 1)],
 "run": [run("eFileFly", "start", "s7:start", ramp=2), run("eTickGlow", "start", "s7:start"), run("eFormOkGlow", "start", "s7:start"), run("eFabGlow", "start", "s7:start"), run("eSmoke", "start", "s7:start")],
 "labels": [lab("eFab", "等第一批晶片（示意）", "Waiting for first chips", "blue", "wait", "s6:end-3")],
 "overlay": [card("s6", "tp-end", "檔案交出去 → 等晶片回來", "留言", {"sent": "sent", "wait": "wait", "kw": "kw", "send": "send"}, at="start")]}

for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "先花錢", "TAPE-OUT", "5 m", "1 m"), lv("submit", "投片", "TAPE-OUT", "3 m", "1 m"), lv("mask", "光罩", "MASKS", "3 m", "1 m"),
          lv("cost", "估計", "ESTIMATE", "3 m", "1 m"), lv("mpw", "多案共乘", "SHUTTLE", "3 m", "1 m"), lv("end", "投片", "TAPE-OUT", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "IC 上游第 7 集：交件給晶圓廠（科技透明圈）", "asOf": "2026/12/06", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "IC 上游系列主線第 7 集：開場用鉤子大字（#104 精神，不說前一集／上集）→ kicker 寫「IC 上游系列」。validate-three 開場三條若報錯照 IC-3／IC-4 記錄、請上級裁定，不改念稿",
       "channel": {"name": "科技透明圈", "tag": "IC 上游：投片", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指（#96）；本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["晶片還沒出生", "錢就先花掉了"], "sub": "投片", "frame": 110}, "sample": False, "scenes": scenes}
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
