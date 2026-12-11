"""tech-ic-massprod 腳本產生器：python3 videos/tech-ic-massprod/genscript.py → script.json＋_tts.txt（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 上游系列第 9 集（最後一集）「放行量產：過關之後怎麼大量生產？哪幾關可以整包交給別人」。從 IC-8 tech-ic-bringup/genscript.py 複製改寫。
念稿單一來源：script.md。步調 v8。規格：storyboard_acceptance.md（Andy 12-11 六點）。
進度：段落 1（s1 鉤子）＋段落 2（s2 放行量產：訂單→曝光機爆炸分解→組回→光錐逐格印、晶圓送入送出）已做；s3–s9 先放鏡頭與必要卡（段落 3 起重做）。
s7 公司卡附官方 LOGO（創意電子 guc、世芯 alchip；Brand.tsx 已登記），念到才亮，LOGO 全程不透明。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-ic-massprod"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.55"))
SPEED = float(os.environ.get("TECH_SPEED", "5.20" if os.environ.get("PACE_PROFILE", "v8") == "v8" else "4.70"))
FOREIGN = set()   # 兩家都是台灣公司：公司卡停留門檻照本國 2.0 秒（第 40 條）
S = [
("s1", "hook", "上一集晶片過關了，接著怎麼大量生產？",
 ["上一集晶片過關了", "接著怎麼大量生產？"],
 ["Last episode, the chip passed.", "How is it mass-produced?"],
 [("prev", "上一集", "hl"), ("pass", "過關", "hl"), ("mass", "大量生產", "hl")],
 ["過關", "量產"], [], 0.0),
("s2", "print", "晶片公司向晶圓廠下單，同一套光罩，一批接一批印在晶圓上，像印報紙，同一張底片一直印。",
 ["晶片公司向晶圓廠下單", "同一套光罩", "一批接一批印在晶圓上", "像印報紙", "同一張底片一直印。"],
 ["The chip company places an order with the fab.", "The same set of photomasks", "prints batch after batch onto wafers,", "like printing newspapers:", "one film, printed over and over."],
 [("order", "下單", "hl"), ("mask", "同一套光罩", "hl"), ("batch", "一批接一批", "hl"), ("paper", "印報紙", "hl"), ("film", "同一張底片", "hl")],
 ["光罩", "曝光"], ["半導體製程公開資料", "示意動畫"], 0.15),
("s3", "loop", "晶圓在廠裡要曝光、蝕刻、清洗，來回跑很多趟，每一趟都靠光、電漿和水。",
 ["晶圓在廠裡要曝光", "蝕刻、清洗", "來回跑很多趟", "每一趟都靠光", "電漿和水。"],
 ["In the fab, wafers are exposed,", "etched and cleaned,", "making many round trips;", "every trip relies on light,", "plasma and water."],
 [("expo", "曝光", "hl"), ("etch", "蝕刻", "hl"), ("clean", "清洗", "hl"), ("trip", "來回跑很多趟", "hl"), ("phys", "電漿和水", "hl")],
 ["蝕刻", "清洗"], ["半導體製程公開資料", "示意動畫"], 0.15),
("s4", "test", "做好的晶圓，還要切割、封裝，每顆通電測過，像燈泡出廠前都要點一下，才能出貨。",
 ["做好的晶圓", "還要切割、封裝", "每顆通電測過", "像燈泡出廠前", "都要點一下", "才能出貨。"],
 ["Finished wafers", "still get diced and packaged;", "every chip is powered and tested,", "like light bulbs before leaving the factory,", "each switched on once,", "before shipping."],
 [("dice", "切割", "hl"), ("pkg", "封裝", "hl"), ("test", "通電測過", "hl"), ("bulb", "燈泡", "hl"), ("ship", "出貨", "hl")],
 ["切割", "通電"], ["半導體測試公開資料", "示意動畫"], 0.15),
("s5", "split", "不過，不是每家都自己走完全程。有些公司只做前面的規格和藍圖，",
 ["不過，不是每家", "都自己走完全程。", "有些公司只做前面的", "規格和藍圖，"],
 ["But not every company", "walks the whole road itself.", "Some only do the front part:", "the spec and the blueprint,"],
 [("not", "不是每家", "hl"), ("all", "走完全程", "hl"), ("spec", "規格", "hl"), ("blue", "藍圖", "hl")],
 ["規格", "藍圖"], ["示意動畫"], 0.15),
("s6", "turnkey", "後面排電路、驗收、投片到量產，整包交給設計服務公司，像蓋房子找統包。",
 ["後面排電路、驗收", "投片到量產", "整包交給設計服務公司", "像蓋房子找統包。"],
 ["the later layout and sign-off,", "tape-out through mass production,", "all handed to a design-service company,", "like hiring a general contractor for a house."],
 [("layout", "排電路", "hl"), ("tape", "投片", "hl"), ("pack", "整包", "hl"), ("svc", "設計服務公司", "hl"), ("turn", "統包", "hl")],
 ["設計服務", "統包"], ["示意動畫"], 0.15),
("s7", "co", "台灣的創意電子、世芯，就在做這件事，替客戶投片，一路管到量產。",
 ["台灣的創意電子、世芯", "就在做這件事", "替客戶投片", "一路管到量產。"],
 ["In Taiwan, GUC and Alchip", "do exactly this:", "taping out for clients,", "all the way to mass production."],
 [("guc", "創意電子", "co"), ("alc", "世芯", "co"), ("tape", "替客戶投片", "hl"), ("mp", "一路管到量產", "hl")],
 ["創意電子", "世芯"], ["公司官網", "示意動畫"], 0.15),
("s8", "next", "流程走完了，可是每種晶片做的事都不一樣。手機裡那顆，憑什麼管得動整支手機？",
 ["流程走完了", "可是每種晶片", "做的事都不一樣。", "手機裡那顆", "憑什麼管得動整支手機？"],
 ["The process is complete,", "but every kind of chip", "does a different job.", "The one inside your phone:", "how does it run the whole phone?"],
 [("done", "流程走完了", "hl"), ("diff", "都不一樣", "hl"), ("phone", "手機裡那顆", "hl"), ("why", "憑什麼", "hl")],
 ["手機", "晶片"], ["示意動畫"], 0.15),
("s9", "cta", "留言「統包」，我把完整解說傳給你。下一集，看手機的大腦。",
 ["留言「統包」", "我把完整解說傳給你。", "下一集", "看手機的大腦。"],
 ["Comment \"turnkey\"", "and I'll send the full explainer.", "Next episode:", "the phone's brain."],
 [("kw", "統包", "hl"), ("send", "完整解說", "hl"), ("next", "下一集", "hl"), ("brain", "手機的大腦", "hl")],
 ["統包", "下一集"], [], 0.15),
]

SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar   # 依 tts-subst.json 逐條替換（光罩 → 光照，lessons #122）
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "矽", "義隆", "聯詠", "台積電", "良率", "奈米", "持股"]   # 照 IC-8；加上本片「不主張」的字
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」、]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1].replace(" ", "") in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN:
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
scenes[0]["props"]["hook"] = {"kicker": "接上集：改版過關", "title": "怎麼大量生產？", "size": 124, "top": 150}
TRAIL = ["放行量產", "設計服務統包"]
for b in BAN + ["下一集", "下一步", "接著看"]: assert all(b not in t for t in TRAIL), ("片尾禁用字", b)
scenes.append({"id": "s10", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"kicker": "下一集", "next": "手機的大腦", "trail": TRAIL, "comment": "統包", "bubble": True, "logoAnim": "transparent"}}})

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
KI, LI = I["K"], I["L"]
KX, LX = KI["X"], LI["X"]
# ── 站別：s1 用 k（鉤子晶圓）、s2 起用 l（曝光機）；舊站 a–j 全部隱藏 ──
STA = {"k": [(T0, "s2:start")], "l": [("s2:start", FAR)]}
for p_ in "abcdefghij": STA[p_] = []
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
def mv(layers, at, dur, dx=0.0, dz=0.0, dy=0.0):   # 位移後停在那裡（累加）
    for l_ in layers: VIS.append({"layer": l_, "at": at, "until": FAR, "dur": dur, **({"dx": round(dx, 3)} if dx else {}), **({"dz": round(dz, 3)} if dz else {}), **({"dy": round(dy, 3)} if dy else {})})

# ═════ s1 鉤子：第 0 幀＝IC-8 片尾那顆 A1 晶片在展示台上、綠燈亮（過關）＋後面整片晶圓；念到「過關」起鏡頭拉遠，看到整片晶圓滿滿晶粒 ═════
# 第 0 幀主視覺＝晶片＋綠燈（晶圓與晶圓架先半透明 0.2，鏡頭拉遠時才實心），鉤子大字只蓋上方空白
for l_ in ("kWafer", "kStand"): VIS.append({"layer": l_, "at": T0, "until": "s1:mass+6", "dur": 1, "opacity": 0.1})
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", KX, 1.6, 30.0, 24, 1), shot("mass-6", KX, 8.0, 80, 10, 20)],
 "run": [run("kPassGlow", "start-30", "s2:start"), run("kScan", "mass+6", "s2:start"), run("kScan2", "mass+6", "s2:start")],
 "labels": [lab("kChip", "A1 晶片：過關", "A1 chip: passed", "blue", "start+8", "mass-8", xy=[760, 470])],
 "overlay": [card("s1", "mp-hook", "過關之後", "示意", {"prev": "prev", "pass": "pass", "mass": "mass"}, at="start")]}
P["s1"]["shot"].insert(1, shot("start", KX, 1.7, 27.0, 24, 60))

# ═════ s2 放行量產 ═════
# 時間表（相對 s2:start 的幀數）：0–18 訂單飛進來落在送入盒上；4–16 曝光機沿光軸拆開（機架淡出）；
# 標籤一次一張、各 45 幀（1.5 秒）：光源 16–61、光罩台＋光罩 61–106、投影鏡組 106–151、晶圓台 151–196；190–202 組回；206 起光錐逐格曝光
S2 = lambda n: f"s2:start+{n}"
# 訂單在 2D 卡上飛（晶片公司→晶圓廠）；3D 單據本集不用。拆解期間左右晶圓盒先收起（主素材只剩曝光機，標籤放左欄不蓋中央），組回時淡入
gone("lOrder", T0)
for l_ in ("lPodIn", "lPodOut", "lWafB", "lForkB") + tuple(f"lExpB{i}" for i in range(6)): VIS.append({"layer": l_, "at": "s2:start", "until": S2(198), "dur": 1, "opacity": 0.0})
EXP = LI["EXPLODE"]
for l_, dy_ in EXP.items(): VIS.append({"layer": l_, "at": S2(4), "until": S2(196), "dur": 12, "dy": dy_})
VIS.append({"layer": "lFrame", "at": S2(4), "until": S2(196), "dur": 12, "opacity": 0.12})
LXY = {"lSrc": [270, 330], "lMask": [252, 520], "lLens": [270, 700], "lStage": [270, 880]}   # 標籤放左欄（主素材中央以外），引線指零件
# 光錐逐格曝光：每格亮 6 幀（光開）→ 晶圓台移到下一格 4 幀（光關）；晶圓台與晶圓一起動，光錐不動
CELLS = LI["CELLS"]; PODX = LI["PODX"]
E0 = 212; ON, STEP = 6, 10
def expose(w, t0):
    grp = ["lStage", f"lWaf{w}"] + [f"lExp{w}{i}" for i in range(6)]
    mv(grp, S2(t0 - 6), 5, dx=-CELLS[0][0], dz=-CELLS[0][1])      # 先把第一格對到光錐下
    for i, (cx, cz) in enumerate(CELLS):
        t = t0 + i * STEP
        swap("lBeam", S2(t + ON), S2(t + STEP), 1); swap("lSpot", S2(t + ON), S2(t + STEP), 1)
        pop(f"lExp{w}{i}", S2(t + 3), 2)
        if i < len(CELLS) - 1:
            nx, nz = CELLS[i + 1]; mv(grp, S2(t + ON), STEP - ON, dx=-(nx - cx), dz=-(nz - cz))
    t_end = t0 + len(CELLS) * STEP
    mv(grp, S2(t_end), 8, dx=CELLS[-1][0], dz=CELLS[-1][1])        # 晶圓台回到原點
    return t_end + 8
for l_ in ("lBeam", "lSpot"): swap(l_, T0, S2(E0), 1)
tA = expose("A", E0)
# A 片印完：送片叉伸進來、托著 A 片水平送進右邊送出盒（盒內最下層空槽）；叉子退回
pop("lForkA", S2(tA), 3); mv(["lWafA", "lForkA"] + [f"lExpA{i}" for i in range(6)], S2(tA + 3), 18, dx=PODX)
VIS.append(hid("lForkA", S2(tA + 22), FAR, 3))
# B 片：一開始就在左邊送入盒最下層（叉子托著），A 片送出同時送進來；到位後叉子退回盒子
for l_ in ["lWafB", "lForkB"] + [f"lExpB{i}" for i in range(6)]: VIS.append({"layer": l_, "at": T0, "until": S2(tA + 3), "dur": 18, "dx": -PODX})
mv(["lForkB"], S2(tA + 22), 12, dx=-PODX)
gone("lForkB", S2(tA + 34), 3)
tB = expose("B", tA + 30)
for l_ in ("lBeam", "lSpot"): swap(l_, S2(tB - 8), FAR, 1)
P["s2"] = {"zoom": [{"to": "print", "at": CC, "dur": 1}],
 "shot": [shot("start", LX, 9.6, 80.0, 14, 1), shot("start+190", LX, 2.0, 56.0, 22, 20)],
 "run": [run("lSpotGlow", S2(E0), "s4:start")],
 "labels": [lab("lSrc", "光源", "Light source", "amber", "start+10", "start+55", xy=LXY["lSrc"]), lab("lMask", "光罩台＋光罩", "Mask + stage", "blue", "start+56", "start+101", xy=LXY["lMask"]),
            lab("lLens", "投影鏡組", "Projection lens", "amber", "start+102", "start+147", xy=LXY["lLens"]), lab("lStage", "晶圓台", "Wafer stage", "coral", "start+148", "start+193", xy=LXY["lStage"])],
 "overlay": [card("s2", "mp-print", "下單後一直印", "示意", {"order": "order", "mask": "mask", "batch": "batch", "paper": "paper", "film": "film"}, at="start")]}
# ═════ s3–s9：段落 3 起重做；先放鏡頭（曝光機全景、慢推）與必要卡 ═════
for sid_ in ["s3", "s4", "s5", "s6", "s8"]:   # 全景：曝光機＋左右晶圓盒
    P[sid_] = {"zoom": [{"to": next(s["beat"] for s in scenes if s["id"] == sid_), "at": CC, "dur": 1}],
               "shot": [shot("start", LX, 7.5, 62.0, 18, 1), shot("start+45", LX, 7.0, 56.0, 18, 90)], "run": [], "labels": [], "overlay": []}
P["s3"]["run"] = [run("lSpotGlow", "start", "s4:start")]
P["s7"] = {"zoom": [{"to": "co", "at": CC, "dur": 1}], "shot": [shot("start", LX, 7.5, 62.0, 18, 1)], "run": [], "labels": [],
 "overlay": [card("s7", "mp-co", "設計服務公司", "公司官網", {"guc": "guc", "alc": "alc", "tape": "tape", "mp": "mp"}, at="start")]}
P["s9"] = {"zoom": [{"to": "cta", "at": CC, "dur": 1}], "shot": [shot("start", LX, 7.5, 62.0, 18, 1), shot("start+45", LX, 7.0, 58.0, 18, 80)], "run": [], "labels": [],
 "overlay": [card("s9", "mp-chat", "留言「統包」", "下一集：手機的大腦", {"kw": "kw", "send": "send", "next": "next", "brain": "brain"}, at="start")]}

_tp = os.path.join(HERE, "shot_tune.json"); TUNE = json.load(open(_tp)) if os.path.exists(_tp) else {}
for sid_, v_ in P.items():
    for i_, sh_ in enumerate(v_.get("shot", [])):
        t_ = TUNE.get(f"{sid_}#{i_}")
        if t_: sh_["y"], sh_["d"] = t_[0], t_[1]
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "量產？", "MASS PRODUCTION", "5 m", "1 m"), lv("print", "曝光", "LITHOGRAPHY", "3 m", "1 m"), lv("loop", "產線", "FAB LOOP", "3 m", "1 m"),
          lv("test", "測試", "TEST", "3 m", "1 m"), lv("split", "分工", "SPLIT", "3 m", "1 m"), lv("turnkey", "統包", "TURNKEY", "3 m", "1 m"), lv("co", "設計服務", "DESIGN SERVICE", "3 m", "1 m"),
          lv("next", "下一集", "NEXT", "3 m", "1 m"), lv("cta", "統包", "TURNKEY", "3 m", "1 m"), lv("end", "統包", "TURNKEY", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "IC 上游第 9 集：放行量產、設計服務統包（科技透明圈）", "asOf": "2026/12/11", "stage": "three", "styleVersion": 3, "series": {"episode": 9, "prev": {"title": "改版", "mention": "上一集"}, "next": {"title": "手機的大腦"}},
       "_開場": "Andy 12-11：s1 接續上一集（IC-8 改版過關）＋3 秒鉤子，第一句是提問",
       "channel": {"name": "科技透明圈", "tag": "IC 上游：量產", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3, "scanLines": 0.3},
       "cover": {"title": ["過關之後", "怎麼大量生產？"], "sub": "", "frame": 20}, "sample": False, "scenes": scenes}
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
    # 鏡頭停留：相鄰兩個鏡頭關鍵格（含幕首、幕尾）≥1.5 秒；公司卡從念到起到幕尾或換卡 ≥2.0 秒；公司卡期間不得換鏡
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
