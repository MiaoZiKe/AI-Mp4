"""tech-ic-signoff 腳本產生器：python3 videos/tech-ic-signoff/genscript.py → script.json＋_tts.txt（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 上游系列第 6 集「交件前最後驗收：驗屋，順便預留體檢孔（簽核、可測試設計）」。寫法照 tech-ic-verify/genscript.py。
念稿單一來源：本資料夾 script.md 的表格（7 幕，旁白一字不改）；字幕分段、英文副字幕、cue 在本檔。
步調（v8，12-06 #134）：含停頓 4.55–4.85 字／秒、換幕 0.70 秒（TECH_HOLD 0.55＋headSec 0.15）、鏡頭 ≥1.5 秒、轉場 15 幀、推鏡 ramp 12 幀。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-ic-signoff → 再跑本檔（cue 來自 timeline.json）。不跑 shot-tune（鏡頭全部手調）。
2D 卡：src/components/three/HudIcPd.tsx（ip-*）。畫面不放任何公司名稱與 LOGO、不放數字；示意圖案自己畫。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-ic-signoff"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.55"))
SPEED = float(os.environ.get("TECH_SPEED", "5.20" if os.environ.get("PACE_PROFILE", "v8") == "v8" else "4.70"))
FOREIGN = set()   # 本片沒有公司卡
S = [
("s1", "hook", "電路圖排好了，能直接交給工廠嗎？還不行，要先過最後一關驗收。",
 ["電路圖排好了", "能直接交給工廠嗎", "還不行", "要先過最後一關驗收。"],
 ["The circuit is laid out.", "Can it go straight to the factory?", "Not yet.", "It must pass one last check first."],
 [("circuit", "電路圖排好了", "hl"), ("no", "還不行", "hl"), ("check", "最後一關驗收", "hl")],
 ["簽核", "驗收"], [], 0.0),
("s2", "four", "這一關叫簽核，要驗四件事。訊號會不會遲到，耗電有沒有超標，線和線有沒有靠太近，排出來的電路圖，跟藍圖對不對得上。",
 ["這一關叫簽核", "要驗四件事", "訊號會不會遲到", "耗電有沒有超標", "線和線有沒有靠太近", "排出來的電路圖", "跟藍圖對不對得上。"],
 ["This stage is called sign-off,", "four things to check.", "Will the signal be late?", "Is power use over budget?", "Are wires too close together?", "Does the finished circuit", "match the blueprint?"],
 [("sign", "簽核", "hl"), ("time", "訊號會不會遲到", "hl"), ("power", "耗電有沒有超標", "hl"), ("space", "線和線有沒有靠太近", "hl"), ("match", "跟藍圖對不對得上", "hl")],
 ["簽核", "四件事"], ["半導體設計流程資料（簽核項目：時序、功耗、間距規則、與設計意圖比對）", "示意動畫"], 0.15),
("s3", "house", "像交屋前驗屋。水電、門窗，一項項打勾，全過才簽名。晶片只要一項沒過，就不能交件。",
 ["像交屋前驗屋", "水電、門窗", "一項項打勾", "全過才簽名", "晶片只要一項沒過", "就不能交件。"],
 ["Like inspecting a house before handover:", "plumbing, wiring, doors,", "ticked off one by one,", "sign only if all pass.", "If one chip item fails,", "it cannot be handed in."],
 [("house", "交屋前驗屋", "hl"), ("tick", "一項項打勾", "hl"), ("sign", "全過才簽名", "hl"), ("fail", "只要一項沒過", "hl"), ("stop", "不能交件", "hl")],
 ["驗屋", "打勾"], ["比喻，不需出處", "示意動畫"], 0.15),
("s4", "hatch", "設計時，還會先留一些測試用的電路，像在牆上預留檢修孔。晶片做好以後，要檢查，就能從這裡下手。",
 ["設計時", "還會先留一些", "測試用的電路", "像在牆上預留檢修孔", "晶片做好以後", "要檢查", "就能從這裡下手。"],
 ["During design,", "some extra", "test circuits are left in,", "like access hatches in a wall.", "After the chip is made,", "to inspect it,", "you can start from here."],
 [("chip", "測試用的電路", "hl"), ("wall", "牆上預留", "hl"), ("hatch", "檢修孔", "hl"), ("test", "從這裡下手", "hl")],
 ["測試電路", "檢修孔"], ["半導體可測試設計資料（設計時加入測試電路）", "示意動畫"], 0.15),
("s5", "where", "這些測試用的電路，在哪一關放進去，各家做法不同。",
 ["這些測試用的電路", "在哪一關放進去", "各家做法不同。"],
 ["These test circuits:", "at which stage they go in", "differs by company."],
 [("flow", "這些測試用的電路", "hl"), ("early", "在哪一關", "hl"), ("mid", "放進去", "hl"), ("late", "各家做法", "hl"), ("differ", "不同", "hl")],
 ["各家不同"], ["半導體可測試設計資料（放入時機各家不同）", "示意動畫，不代表固定順序"], 0.15),
("s6", "end", "驗收全過，檔案才能交給晶圓廠。留言「晶片驗收」，我把完整解說傳給你。",
 ["驗收全過", "檔案才能", "交給晶圓廠", "留言「晶片驗收」", "我把完整解說", "傳給你。"],
 ["Once every check passes,", "the file can be", "handed to the foundry.", "Comment \"chip sign-off\"", "and I'll send you", "the full explainer."],
 [("pass", "驗收全過", "hl"), ("give", "交給晶圓廠", "hl"), ("kw", "晶片驗收", "hl"), ("send", "完整解說", "hl")],
 ["晶片驗收"], [], 0.15),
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
scenes[0]["props"]["hook"] = {"kicker": "IC 上游系列", "title": "交件前最後驗收", "size": 56, "top": 196}
TRAIL = ["簽核、可測試設計", "驗收全過才交件"]
for b in BAN + ["下一集", "下一步", "接著看"]: assert all(b not in t for t in TRAIL), ("片尾禁用字", b)
scenes.append({"id": "s7", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": TRAIL, "comment": "晶片驗收", "logoAnim": "transparent"}}})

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
STA = {"a": [(T0, "s2:start")], "b": [("s2:start", "s3:start")], "c": [("s3:start", "s4:start")], "d": [("s4:start", "s5:start")],
       "f": [("s5:start", "s6:start")], "e": [("s6:start", FAR)]}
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
# ── s1：電路圖底板＋走線發光；念到「還不行」待簽核章落下；念到「最後一關驗收」驗收單出現 ──
drop("aStamp", "s1:no", 18, dy=I["A"]["STAMP_DROP_DY"]); pop("aForm", "s1:check", 6)
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", 0.0, 3.0, 64.0, 40, 1), shot("check", 1.5, 3.0, 62.0, 44, 24)],
 "run": [run("aWireGlow", "start", "s2:start"), run("aSig0", "start", "s2:start"), run("aSig1", "start+8", "s2:start"), run("aSig2", "start+16", "s2:start"), run("aStampPulse", "no+18", "s2:start")],
 "labels": [lab("aChip", "排好的電路圖", "Laid-out circuit", "blue", "circuit", "no-3"), lab("aStamp", "待簽核（示意）", "Awaiting sign-off", "amber", "no+8", "s1:end-3")],
 "overlay": [card("s1", "so-hook", "電路圖 → 驗收", "簽核", {"circuit": "circuit", "no": "no", "check": "check"}, at="start")]}
# ── s2：四個驗收站：念到哪一項，那一站亮燈、動一下，隨後轉綠 ──
for l in ["bTimeOn", "bTimeOk", "bPowOn", "bPowOk", "bGapOn", "bGapOk", "bMatchOn", "bMatchOk"]: VIS.append(hid(l, T0, "s2:sign", 1))
never("bTimeLate")
for nm, cue in [("Time", "time"), ("Pow", "power"), ("Gap", "space"), ("Match", "match")]:
    pop(f"b{nm}On", f"s2:{cue}", 4); gone(f"b{nm}On", f"s2:{cue}+40"); pop(f"b{nm}Ok", f"s2:{cue}+40", 4)
P["s2"] = {"zoom": [{"to": "four", "at": CC, "dur": 1}],
 "shot": [shot("start", 60.0, 2.5, 64.0, 34, 1)],
 "run": [run("bTimeDrive", "time", "s3:start", ramp=30), run("bTimePulse", "time", "s3:start"), run("bTimeOnGlow", "time", "time+40"), run("bTimeOkGlow", "time+40", "s3:start"),
         run("bPowNeedle", "power", "s3:start", ramp=30), run("bPowOnGlow", "power", "power+40"), run("bPowOkGlow", "power+40", "s3:start"),
         run("bGapOnGlow", "space", "space+40"), run("bGapOkGlow", "space+40", "s3:start"),
         run("bMatchSlide", "match", "s3:start", ramp=30), run("bMatchOnGlow", "match", "match+40"), run("bMatchOkGlow", "match+40", "s3:start")],
 "labels": [lab("bTime", "時序", "Timing", "blue", "time", "end"), lab("bPow", "耗電", "Power", "blue", "power", "end"), lab("bGap", "間距", "Spacing", "blue", "space", "end"), lab("bMatch", "對圖", "Match", "blue", "match", "end")],
 "overlay": [card("s2", "so-four", "簽核：四項都要驗", "示意", {"sign": "sign", "time": "time", "power": "power", "space": "space", "match": "match"})]}
# ── s3：房子驗收板逐項打勾 → 全過簽名章 → 一項沒過出現叉 → 念到「不能交件」擋桿放下 ──
for l in ["cTick0", "cTick1", "cTick2", "cTick3"]: pass
for i in range(4): pop(f"cTick{i}", f"s3:tick+{i * 14}", 4)
never("cTick4"); gone_cross = "s3:fail"; pop("cCross4", "s3:fail", 4)
drop("cSign", "s3:sign", 14, dy=3.0); gone("cSign", "s3:fail")
pop("cBar", "s3:stop", 4)
P["s3"] = {"zoom": [{"to": "house", "at": CC, "dur": 1}],
 "shot": [shot("start", 118.3, 4.5, 64.0, 36, 1)],
 "run": [run("cTickGlow", "tick", "s4:start"), run("cCrossBlink", "fail", "s4:start"), run("cBarLower", "stop", "s4:start", ramp=20), run("cBarBlink", "stop", "s4:start")],
 "labels": [lab("cHouse", "交屋驗收（比喻）", "House check", "blue", "house", "fail-3"), lab("cBoard", "驗收單", "Checklist", "blue", "tick", "fail-3"), lab("cCross4", "沒過", "Failed", "amber", "fail", "end")],
 "overlay": [card("s3", "so-house", "驗屋：一項項打勾", "比喻", {"house": "house", "tick": "tick", "fail": "fail", "sign": "sign"})]}
# ── s4：先看晶片上的測試電路 → 牆上檢修孔開蓋、探桿伸入 → 回到晶片：從探測點檢查 ──
for l in ["dBeam", "dTest", "dLead", "dTap", "dTapNeedle", "dTapOk"]: pass
pop("dTest", "s4:chip", 4); pop("dLead", "s4:chip+12", 4); pop("dBeam", "s4:hatch+30", 4)
pop("dTap", "s4:test-20", 4); drop("dTapNeedle", "s4:test", 14, dy=2.5); pop("dTapOk", "s4:test+24", 4)
P["s4"] = {"zoom": [{"to": "hatch", "at": CC, "dur": 1}],
 "shot": [shot("start", 187.0, 1.0, 62.0, 52, 1), shot("wall", 172.5, 4.5, 62.0, 32, 24), shot("test-24", 187.0, 1.0, 62.0, 52, 24)],
 "run": [run("dTestGlow", "chip", "s5:start"), run("dLidOpen", "hatch", "s5:start", ramp=24), run("dProbeIn", "hatch+30", "s5:start", ramp=30), run("dProbeLight", "hatch+30", "s5:start"),
         run("dTapSig", "test-20", "s5:start"), run("dTapOkGlow", "test+24", "s5:start")],
 "labels": [lab("dHatch", "檢修孔（比喻）", "Access hatch", "blue", "hatch", "test-30"), lab("dTap", "探測點（示意）", "Probe point", "amber", "test-16", "end")],
 "overlay": [card("s4", "so-hatch", "預留檢修孔＝先留測試電路", "示意", {"chip": "chip", "wall": "wall", "hatch": "hatch", "test": "test"})]}
# ── s5：流程條；測試電路方塊依序出現在前、中、後三處（同款同亮度），念到「不同」三個一起亮，不強調任何一處 ──
VIS.append(hid("fTest0", T0, "s5:early", 4)); VIS.append(hid("fTest0", "s5:mid", "s5:differ", 4))
VIS.append(hid("fTest1", T0, "s5:mid", 4)); VIS.append(hid("fTest1", "s5:late", "s5:differ", 4))
VIS.append(hid("fTest2", T0, "s5:late", 4))
P["s5"] = {"zoom": [{"to": "where", "at": CC, "dur": 1}],
 "shot": [shot("start", 240.0, 2.5, 64.0, 34, 1)],
 "run": [run("fFlow", "start", "s6:start"), run("fTest0Glow", "early", "s6:start"), run("fTest1Glow", "mid", "s6:start"), run("fTest2Glow", "late", "s6:start")],
 "labels": [lab("fRoute", "流程（示意，不是固定順序）", "Flow (illustrative)", "blue", "flow", "s5:end-3")],
 "overlay": [card("s5", "so-where", "放在哪一關：各家不同", "示意", {"flow": "flow", "early": "early", "mid": "mid", "late": "late", "differ": "differ"})]}
# ── s6：驗收單四格依序轉綠 → 簽名章落下 → 檔案飛向晶圓廠、廠房亮燈冒煙 ──
for i in range(4): pop(f"eTick{i}", f"s6:pass+{i * 10}", 4)
pop("eFormOk", "s6:pass+45", 4); drop("eSeal", "s6:pass+50", 14, dy=3.0)
pop("eFabLit", "s6:give+40", 4)
P["s6"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot("start", 300.0, 3.5, 66.0, 34, 1)],
 "run": [run("eTickGlow", "pass", "s7:start"), run("eFormOkGlow", "pass+45", "s7:start"), run("eFileFly", "give", "s7:start", ramp=40), run("eChuteFlow", "give", "s7:start"),
         run("eFabGlow", "give+40", "s7:start"), run("eSmoke", "give+40", "s7:start")],
 "labels": [lab("eFab", "晶圓廠（示意）", "Foundry", "blue", "give+10", "s6:end-3")],
 "overlay": [card("s6", "so-end", "全過 → 簽名 → 交給晶圓廠", "留言", {"pass": "pass", "give": "give", "kw": "kw", "send": "send"}, at="start")]}

for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "最後驗收", "SIGN-OFF", "5 m", "1 m"), lv("four", "簽核四項", "FOUR CHECKS", "3 m", "1 m"), lv("house", "驗屋", "INSPECTION", "3 m", "1 m"),
          lv("hatch", "檢修孔", "TEST ACCESS", "3 m", "1 m"), lv("where", "各家不同", "VARIES", "3 m", "1 m"), lv("end", "晶片驗收", "CHIP SIGN-OFF", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "IC 上游第 6 集：交件前最後驗收（科技透明圈）", "asOf": "2026/12/06", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "IC 上游系列主線第 6 集：開場用鉤子大字（#104 精神，不說前一集／上集）→ kicker 寫「IC 上游系列」。validate-three 開場三條若報錯照 IC-3／IC-4 記錄、請上級裁定，不改念稿",
       "channel": {"name": "科技透明圈", "tag": "IC 上游：簽核", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指（#96）；本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["交件前驗收", "驗什麼、怎麼驗？"], "sub": "簽核", "frame": 110}, "sample": False, "scenes": scenes}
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
