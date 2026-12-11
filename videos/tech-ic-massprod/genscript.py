"""tech-ic-bringup 腳本產生器：python3 videos/tech-ic-bringup/genscript.py → script.json＋_tts.txt（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 上游系列第 7 集「交件給晶圓廠：投片、做光罩，小公司怎麼拼團分攤」。寫法照 tech-ic-signoff/genscript.py（IC-6）。
念稿單一來源：script.md。步調 v8。s5 的 tp-mpw 卡附台積電官方 LOGO（Andy 12-07）、不放數字。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-ic-bringup"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.55"))
SPEED = float(os.environ.get("TECH_SPEED", "5.20" if os.environ.get("PACE_PROFILE", "v8") == "v8" else "4.70"))
FOREIGN = set()   # 本片沒有公司卡
S = [
("s1", "hook", "上一集投片了，晶片回來，會直接量產嗎？",
 ["上一集投片了", "晶片回來", "會直接量產嗎？"],
 ["Last episode, we taped out.", "The chips are back,", "straight to mass production?"],
 [("prev", "上一集", "hl"), ("first", "晶片", "hl"), ("back", "回來", "hl"), ("mass", "直接量產", "hl")],
 ["第一批", "量產"], [], 0.0),
("s2", "power", "晶片回來，先通電：放上測試板，接上電，看它動不動。這一步叫點亮。",
 ["晶片回來", "先通電", "放上測試板", "接上電", "看它動不動。", "這一步叫點亮。"],
 ["The chip is back,", "first, power on:", "put it on the test board,", "connect power,", "see if it moves.", "This step is bring-up."],
 [("board", "放上測試板", "hl"), ("power", "接上電", "hl"), ("move", "動不動", "hl"), ("lit", "點亮", "hl")],
 ["點亮", "測試板"], ["半導體測試公開資料", "示意動畫"], 0.15),
("s3", "car", "就像新車原型第一次發動，燈亮了、有電流，不代表沒問題，只是開始。",
 ["就像新車原型", "第一次發動", "燈亮了、有電流", "不代表沒問題", "只是開始。"],
 ["Like a new car prototype", "starting for the first time:", "lights on, current flowing,", "that does not mean no problems,", "it is only the start."],
 [("car", "新車原型", "hl"), ("first", "第一次發動", "hl"), ("sound", "燈亮了", "hl"), ("start", "只是開始", "hl")],
 ["發動", "開始"], ["示意動畫"], 0.15),
("s4", "debug", "接著跑各種程式，像考完試對答案，跟電腦模擬對一對，哪裡不一樣，就是毛病。這叫除錯。",
 ["接著跑各種程式", "像考完試對答案", "跟電腦模擬對一對", "哪裡不一樣", "就是毛病。", "這叫除錯。"],
 ["Then run all kinds of programs,", "like checking exam answers,", "compare with the simulation.", "Where it differs", "is the bug.", "This is debugging."],
 [("prog", "跑各種程式", "hl"), ("find", "電腦模擬", "hl"), ("diff", "哪裡不一樣", "hl"), ("name", "除錯", "hl")],
 ["除錯", "模擬"], ["示意動畫"], 0.15),
("s5", "fix", "找到毛病，就回頭改設計，像稿子有錯字，改完得重印，再投片一次。",
 ["找到毛病", "就回頭改設計", "像稿子有錯字", "改完得重印", "再投片一次。"],
 ["Find the bug,", "go back and fix the design,", "like a typo in a manuscript,", "reprint after fixing,", "tape out once more."],
 [("bug", "找到毛病", "hl"), ("fix", "回頭改設計", "hl"), ("again", "再投片一次", "hl")],
 ["改設計", "再投片"], ["示意動畫"], 0.15),
("s6", "rev", "新版的名字會往上加一格，從 A0 變 A1。有時只改上面幾層，有時得全部重做。",
 ["新版的名字會往上加一格", "從 A0 變 A1。", "有時只改上面幾層", "有時得全部重做。"],
 ["The new version's name goes up one step,", "from A0 to A1.", "Sometimes only the top few layers change,", "sometimes everything is redone."],
 [("ver", "新版的名字", "hl"), ("ver2", "A0 變 A1", "hl"), ("up", "只改上面幾層", "hl"), ("again", "全部重做", "hl")],
 ["版本", "A0"], ["示意動畫"], 0.15),
("s7", "norm", "因為第一版常有沒想到的毛病，所以很少直接量產，改版是常態，不是失敗。",
 ["因為第一版", "常有沒想到的毛病", "所以很少直接量產", "改版是常態", "不是失敗。"],
 ["Because the first version", "often has bugs nobody expected,", "so it rarely goes straight to production;", "revision is the norm,", "not a failure."],
 [("first", "第一版", "hl"), ("bug", "沒想到的毛病", "hl"), ("rare", "很少直接量產", "hl"), ("norm", "改版是常態", "hl")],
 ["改版", "常態"], ["示意動畫"], 0.15),
("s8", "gate", "一路改到全部過關，才會走到最後一關，也就是量產。",
 ["一路改到全部過關", "才會走到最後一關", "也就是量產。"],
 ["Keep revising until all pass,", "then you reach the final gate,", "which is mass production."],
 [("pass", "全部過關", "hl"), ("last", "最後一關", "hl"), ("mass", "量產", "hl")],
 ["過關", "量產"], ["示意動畫"], 0.15),
("s9", "cta", "留言「改版」，我把完整解說傳給你。下一集，看晶片量產。",
 ["留言「改版」", "我把完整解說傳給你。", "下一集", "看晶片量產。"],
 ["Comment \"revision\"", "and I'll send the full explainer.", "Next episode:", "chip mass production."],
 [("kw", "改版", "hl"), ("send", "完整解說", "hl"), ("next", "下一集", "hl"), ("mp", "晶片量產", "hl")],
 ["改版", "量產"], [], 0.15),
]

SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("A0", "A 零").replace("A1", "A 一")   # 依 tts-subst.json 逐條替換（光罩 → 光照，lessons #122）
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "矽", "義隆", "聯詠"]   # 「最高」本片不禁（念稿明定「最高可達七成」）
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」、]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1].replace(" ", "") in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN:
        if sid=="s9" and b in ("量產",): continue
        assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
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
scenes[0]["props"]["hook"] = {"kicker": "接上集：投片之後", "title": "會直接量產嗎？", "size": 124, "top": 150}
TRAIL = ["點亮、除錯、改版", "改版是常態"]
for b in BAN + ["下一集", "下一步", "接著看"]: assert all(b not in t for t in TRAIL), ("片尾禁用字", b)
scenes.append({"id": "s10", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"kicker": "下一集", "next": "晶片量產", "trail": TRAIL, "comment": "改版", "bubble": True, "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-ic-arch）═════
FAR = "s10:start+400"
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
def card(sid, kind, title, tag, t=None, at=C, until=None, **kw): return sec(kind, at, until or nxt(sid), title, tag, t, cut=True, **{"y": 1096, "h": 300, **kw})

I = INFO
# ── 站別：本集只用 j（測試板）；舊站全部隱藏 ──
STA = {"j": [(T0, FAR)]}
for p_ in "abcdefghi": STA[p_] = []
def pop(lay, at, dur=6): VIS.append(hid(lay, T0, at, dur))
def gone(lay, at, dur=1): VIS.append(hid(lay, at, FAR, dur))
def swap(lay, at, until, dur=1): VIS.append(hid(lay, at, until, dur))
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a_, b_ in wins:
                if a_ != T0: VIS.append(hid(l, prev, a_, 1))
                prev = b_
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))
P = {}
JX = 540
for lay in ["jLedOn", "jScreen", "jSim", "jReal", "jDiff", "jSheet", "jBack", "jV0", "jV1", "jV2", "jGate", "jGateOk", "jPow"]: pass
# 一開始：板子通電在跑（s1 第 0 幀就有東西在動）；s2 起把電源與燈收起來，依幕逐步出現
for l_ in ["jBoard", "jBoardTop", "jBoardBot", "jSockLid", "jChip", "jPow", "jLedOff", "jLedOn"]: pass
pop("jProbe", "s4:prog", 6); gone("jProbe", "s5:start")
pop("jBga", "s9:start", 1); pop("jTopChip", "s9:start", 1); pop("jLine", "s9:start", 1)
swap("jPow", "s2:start", "s2:power-8", 1); [swap(l_, "s2:start", "s2:lit-6", 1) for l_ in ("jLedOnA", "jLedOnB")]
# 爆炸分解（s2）：片頭就是拆開的樣子——上層走線、接地層、插座壓蓋、晶片沿厚度方向分開，露出彈簧針；念到「放上測試板」晶片與壓蓋落回，再把各層合上
for l_ in ("jChip", "jPrZ", "jPrO"): VIS.append({"layer": l_, "at": "s2:start", "until": "s2:board", "dur": 14, "dy": 4.6})
# r6 必改 2（第八棒）：3D 晶片印字跟著旁白換版本——s6 念「A0 變 A1」起換成 A1，到 s7 講「第一版」再換回 A0
swap("jPrO", T0, "s6:ver2", 1); swap("jPrO", "s7:start", FAR, 1); swap("jPrZ", "s6:ver2", "s7:start", 1)
VIS.append({"layer": "jPogo", "at": "s2:start+6", "until": "s2:board-4", "dur": 10, "dy": 0.7})
VIS.append({"layer": "jSockLid", "at": "s2:start", "until": "s2:board+8", "dur": 14, "dy": 3.2})
VIS.append({"layer": "jBoardTop", "at": "s2:start", "until": "s2:power+12", "dur": 14, "dy": 2.2})
VIS.append({"layer": "jBoardBot", "at": "s2:start", "until": "s2:power+12", "dur": 14, "dy": -2.2})
for lay in ["jScreen", "jSim"]: pop(lay, "s4:start", 6)
pop("jReal", "s4:prog", 6); pop("jDiff", "s4:diff", 5)
for lay in ["jScreen", "jSim", "jReal", "jDiff"]: gone(lay, "s5:start", 1)
pop("jSheet", "s5:fix", 6); pop("jBack", "s5:fix+8", 5)
for i, c in enumerate(["ver", "ver2", "up"]): pop(f"jV{i}", f"s6:{c}", 6)
for lay in ["jSheet", "jBack"]: gone(lay, "s6:start", 1)
for lay in ["jV0", "jV1", "jV2"]: gone(lay, "s8:start", 1)
pop("jGate", "s8:start", 4); pop("jGateOk", "s8:last", 5)
for lay in ["jBoard", "jBoardTop", "jBoardBot", "jSockLid", "jChip", "jPrZ", "jPogo", "jPow", "jLedOff", "jLedOnA", "jLedOnB", "jGate", "jGateOk"]: gone(lay, "s9:start", 1)
# LED 亮暗交替：A（0、2）與 B（1、3）每 15 幀輪流蓋掉（紅綠燈式閃爍，1 秒一輪）
for sid_, a0_, n_ in [("s1", "start-30", 130), ("s2", "lit", 100), ("s3", "start", 170), ("s4", "start", 215), ("s5", "start", 165), ("s7", "start", 185)]:
    for k_ in range(0, n_, 15):
        VIS.append(hid("jLedOnA" if (k_ // 15) % 2 else "jLedOnB", at_off(f"{sid_}:{a0_}", k_), at_off(f"{sid_}:{a0_}", k_ + 15), 1))
def jc(sid, kind, title, tag, t, at=None): return card(sid, kind, title, tag, t, **({"at": at} if at else {}))
LIVE = lambda at, until: [run("jPowFlow", at, until), run("jRetFlowA", at, until), run("jRetFlowB", at, until), run("jSigFlow", at, until)]
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", JX + 1, 0.44, 44.35, 36, 1), shot("back-6", JX, 0.52, 43.49, 34, 24)],
 "run": LIVE("start-30", "s2:start") + [],
 "labels": [],
 "overlay": [jc("s1", "bu-hook", "第一批晶片回來了", "示意", {"first": "first", "back": "back", "mass": "mass"}, "start")]}
P["s2"] = {"zoom": [{"to": "power", "at": CC, "dur": 1}],
 "shot": [shot("start", JX + 2, 1.2, 58.0, 46, 1), shot("board-8", JX - 2, 3.5, 70.0, 46, 24), shot("lit-6", JX - 1, 3.0, 64.0, 58, 30)],
 "run": [run("jPowFlow", "power", "s3:start"), run("jRetFlowA", "power", "s3:start"), run("jRetFlowB", "power", "s3:start"), run("jSigFlow", "power", "s3:start"), run("jDecFlowL", "move", "s3:start"), run("jDecFlowR", "move", "s3:start"),
        ],
 "labels": [lab("jBoardTop", "走線層（示意）", "Trace layer", "amber", "start+24", "start+42", xy=[300, 1020]), lab("jBoardBot", "接地層（示意）", "Ground layer", "amber", "start+52", "start+66", xy=[300, 1020]), lab("jSock", "彈簧針（示意）", "Socket pins", "coral", "start+76", "board+10", xy=[300, 1020]),
            lab("jLed", "LED與電阻", "LED + resistor", "amber", "lit", "s2:end-3")],
 "overlay": [jc("s2", "bu-power", "點亮：測試板通電", "示意", {"board": "board", "power": "power", "move": "move", "lit": "lit"}, "board+6"),
             # r6 必改（第八棒）：板子截面改放下方 2D 卡位（整寬），不再蓋到上方 3D 主體；拆開期間（約 2.5 秒）先看截面，念到「放上測試板」再換通電卡
             card("s2", "bu-stack", "板子截面：走線層、接地層、過孔", "示意", {"top": "start+20", "gnd": "start+34", "via": "start+48"}, at="start", until="board+6")]}
P["s3"] = {"zoom": [{"to": "car", "at": CC, "dur": 1}],
 "shot": [shot("start", JX - 1, 3.0, 64.0, 32, 1), shot("sound-6", JX - 1, 2.2, 50.0, 30, 30)],
 "run": LIVE("start", "s4:start") + [run("jDecFlowL", "start", "s4:start"), run("jDecFlowR", "start", "s4:start")],
 "labels": [lab("jLed", "燈亮了（示意）", "LEDs on", "amber", "sound", "s3:end-3"), lab("jDec", "去耦電容補電", "Decoupling caps", "blue", "start+20", "sound-3")],
 "overlay": [jc("s3", "bu-car", "新車第一次發動", "比喻", {"car": "car", "first": "first", "sound": "sound", "start": "start"})]}
P["s4"] = {"zoom": [{"to": "debug", "at": CC, "dur": 1}],
 "shot": [shot("start", JX, 5.6, 60.0, 20, 1), shot("find-6", JX, 6.4, 50.0, 18, 30)],
 "run": [run("jWaveSim", "start", "s5:start"), run("jWaveReal", "prog", "s5:start"), run("jScanFlow", "prog", "s5:start"), run("jDiffBlink", "diff", "s5:start")],
 "labels": [lab("jCh1", "CH1 電腦模擬", "CH1 · 1 V/div", "amber", "find", "diff", xy=[300, 290]), lab("jCh2", "CH2 晶片實測", "CH2 · 1 V/div", "blue", "prog", "find-2", xy=[300, 290]), lab("jTrig", "觸發位準", "Trigger · 1 µs/div", "coral", "find+6", "diff"), lab("jDiff", "不一樣的地方（示意）", "A mismatch", "coral", "diff+6", "s4:end-3", xy=[700, 300])],
 "overlay": [jc("s4", "bu-debug", "除錯：找出差異", "示意", {"prog": "prog", "find": "find", "diff": "diff", "name": "name"})]}
P["s5"] = {"zoom": [{"to": "fix", "at": CC, "dur": 1}],
 "shot": [shot("start", JX - 2, 3.0, 78.0, 40, 1), shot("fix-6", JX - 1, 3.0, 70.0, 42, 30)],
 "run": [run("jBackFlow", "fix+8", "s6:start")],
 "labels": [lab("jBoard", "回頭改再投片（示意）", "Revise and re-tape-out", "amber", "again", "s5:end-3", xy=[360, 1020])],
 "overlay": [jc("s5", "bu-fix", "回頭改設計，再投片", "示意", {"bug": "bug", "fix": "fix", "again": "again"})]}
P["s6"] = {"zoom": [{"to": "rev", "at": CC, "dur": 1}],
 "shot": [shot("start", JX - 2, 0.52, 43.5, 34, 1), shot("up-6", JX - 1, -2.15, 57.2, 32, 30)],
 "run": LIVE("start", "s7:start"),"labels": [],
 "overlay": [jc("s6", "bu-rev", "版本：A0、A1", "示意", {"ver": "ver", "ver2": "ver2", "up": "up", "again": "again"})]}
P["s7"] = {"zoom": [{"to": "norm", "at": CC, "dur": 1}],
 "shot": [shot("start", JX, 3.5, 70.0, 34, 1), shot("rare-6", JX + 1, 3.5, 62.0, 32, 30)],
 "run": LIVE("start", "s8:start"), "labels": [lab("jChip", "第一版（示意）", "First version", "blue", "first", "s7:end-3")],
 "overlay": [jc("s7", "bu-norm", "改版是常態", "示意", {"first": "first", "bug": "bug", "rare": "rare", "norm": "norm"})]}
P["s8"] = {"zoom": [{"to": "gate", "at": CC, "dur": 1}],
 "shot": [shot("start", JX + 5, 3.2, 74.0, 32, 1), shot("last-6", JX + 5.5, 3.5, 66.0, 30, 30)],
 "run": [run("jGateGlow", "last", "s10:start")] + LIVE("start", "s9:start"), "labels": [lab("jGate", "最後一關（示意）", "Final gate", "blue", "last", "s8:end-3")],
 "overlay": [jc("s8", "bu-gate", "改到過關才量產", "示意", {"pass": "pass", "last": "last", "mass": "mass"})]}
P["s9"] = {"zoom": [{"to": "cta", "at": CC, "dur": 1}],
 "shot": [shot("start", JX + 9.25, 0.4, 44.0, 30, 1), shot("send-6", JX + 9.25, 0.4, 42.0, 30, 30)],
 "run": [run("jLineFlow", "start", "s10:start")],
 "labels": [lab("jTopChip", "頂面印字 A0", "Top print: A0", "blue", "kw", "send-3"), lab("jBga", "底面錫球", "Solder balls + pin 1", "amber", "send+3", "next"), lab("jLine", "下一集：量產線", "Next: mass production", "coral", "next", "s9:end-3", xy=[330, 1020])],
 "overlay": [jc("s9", "bu-chat", "留言「改版」", "下一集：晶片量產", {"kw": "kw", "send": "send", "next": "next", "mp": "mp"})]}

# r4 必改 2（12-07 第七棒）：板子扁平，仰角 30° 左右只佔一條橫帶、頁首下空 200–320px → 這幾幕改較俯視的仰角，讓板子在畫面上變高
ELEV = {"s3": 58, "s5": 58, "s6": 58, "s7": 58, "s8": 62, "s9": 52}
for sid_, e_ in ELEV.items():
    for sh_ in P[sid_]["shot"]: sh_["elev"] = e_
_tp = os.path.join(HERE, "shot_tune.json"); TUNE = json.load(open(_tp)) if os.path.exists(_tp) else {}
for sid_, v_ in P.items():
    for i_, sh_ in enumerate(v_.get("shot", [])):
        t_ = TUNE.get(f"{sid_}#{i_}")
        if t_ and f"{sid_}#{i_}" not in ("s1#0", "s1#1"): sh_["y"], sh_["d"] = t_[0], t_[1]
# r4 必改 9（12-07）：靜止段補鏡頭動作（鉤子 3→40、s6 ver 後、s9 尾段），用調好的鏡位慢推 8–12%
def _drift(sid, at, src, k, dur, dx=0):
    b = P[sid]["shot"][src]; P[sid]["shot"].append(shot(at, b["x"] + dx, b["y"], b["d"] * k, b["elev"], dur))
_drift("s1", "prev", 0, 0.86, 40, 2); _drift("s6", "ver2", 0, 0.95, 60, 1.5)
# r6 必改 5（第八棒）：s9 送出到下一集之間不要靜止——念到「完整解說」起慢推 80 幀
P["s9"]["shot"][1].update(y=P["s9"]["shot"][0]["y"], d=round(P["s9"]["shot"][0]["d"] * 0.97, 3), dur=80)
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "量產？", "BRING-UP", "5 m", "1 m"), lv("power", "點亮", "POWER-ON", "3 m", "1 m"), lv("car", "發動", "FIRST START", "3 m", "1 m"),
          lv("debug", "除錯", "DEBUG", "3 m", "1 m"), lv("fix", "改版", "REVISION", "3 m", "1 m"), lv("rev", "版本", "A0 A1", "3 m", "1 m"), lv("norm", "常態", "NORM", "3 m", "1 m"), lv("gate", "過關", "FINAL GATE", "3 m", "1 m"), lv("cta", "量產", "NEXT", "3 m", "1 m"), lv("end", "改版", "REVISION", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "IC 上游第 8 集：除錯與改版（科技透明圈）", "asOf": "2026/12/07", "stage": "three", "styleVersion": 3, "series": {"episode": 8, "prev": {"title": "投片", "mention": "上一集"}, "next": {"title": "晶片量產"}},
       "_開場": "Andy 12-07：系列片 s1 銜接上一集（IC-7 投片），第一句仍是提問",
       "channel": {"name": "科技透明圈", "tag": "IC 上游：改版", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指（#96）；本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3, "scanLines": 0.3},
       "cover": {"title": ["第一批晶片", "會直接量產嗎？"], "sub": "", "frame": 110}, "sample": False, "scenes": scenes}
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
