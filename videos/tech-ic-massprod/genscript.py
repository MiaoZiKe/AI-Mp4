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
 [("expo", "曝光", "hl"), ("etch", "蝕刻", "hl"), ("clean", "清洗", "hl"), ("trip", "來回跑很多趟", "hl"), ("light", "靠光", "hl"), ("plasma", "電漿", "hl"), ("water", "和水", "hl")],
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
 [("guc", "創意電子", "hl"), ("alc", "世芯", "co"), ("tape", "替客戶投片", "hl"), ("mp", "一路管到量產", "hl")],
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
               "props": {"endCard": {"kicker": "下一集", "next": "手機的大腦", "trail": TRAIL, "comment": "統包", "bubble": True, "replyAlign": "center", "logoAnim": "transparent"}}})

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
KI, LI, MI = I["K"], I["L"], I["M"]
KX, LX, MX, NX = KI["X"], LI["X"], MI["MX"], MI["NX"]
# ── 站別：s1 用 k（鉤子晶圓）、s2 起用 l（曝光機）；舊站 a–j 全部隱藏 ──
STA = {"k": [(T0, "s2:start")], "l": [("s2:start", "s5:start")], "m": [("s3:voice-2", "s5:start")], "n": [("s3:voice-2", "s5:start")], "o": [("s3:voice-2", "s5:start")], "p": [("s4:voice-2", "s5:voice-4")], "r": [("s5:voice-8", "s8:diff-6")], "t": [("s8:diff-10", FAR)]}
for p_ in "abcdefghij": STA[p_] = []
def pop(lay, at, dur=6): VIS.append(hid(lay, T0, at, dur))
def gone(lay, at, dur=1): VIS.append(hid(lay, at, FAR, dur))
def swap(lay, at, until, dur=1): VIS.append(hid(lay, at, until, dur))
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a_, b_ in wins:
                if a_ != T0: VIS.append(hid(l, prev, a_, 8 if pre == "r" else 1))   # 八關站 8 幀淡入（全片審片）
                prev = b_
            if prev != FAR: VIS.append(hid(l, prev, FAR, 8 if pre == "p" else 1))   # 測試站 8 幀淡出、八關站 8 幀淡入（交叉淡化，幕首不空）
P = {}
def mv(layers, at, dur, dx=0.0, dz=0.0, dy=0.0):   # 位移後停在那裡（累加）
    for l_ in layers: VIS.append({"layer": l_, "at": at, "until": FAR, "dur": dur, **({"dx": round(dx, 3)} if dx else {}), **({"dz": round(dz, 3)} if dz else {}), **({"dy": round(dy, 3)} if dy else {})})

# ═════ s1 鉤子：第 0 幀＝IC-8 片尾那顆 A1 晶片在展示台上、綠燈亮（過關）＋後面整片晶圓；念到「過關」起鏡頭拉遠，看到整片晶圓滿滿晶粒 ═════
# 第 0 幀主視覺＝晶片＋綠燈（晶圓與晶圓架先半透明 0.2，鏡頭拉遠時才實心），鉤子大字只蓋上方空白
for l_ in ("kWafer", "kStand"): VIS.append({"layer": l_, "at": T0, "until": "s1:mass+6", "dur": 1, "opacity": 0.1})
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", KX, 1.6, 30.0, 24, 1), shot("mass-6", KX, 9.4, 84.0, 10, 20)],
 "run": [run("kPassGlow", "start-30", "s2:start"), run("kScan", "mass+6", "s2:start"), run("kScan2", "mass+6", "s2:start")],
 "labels": [],   # r2：過關門入鏡後標籤沒有不壓件的位置；晶片頂面印 A1、2D 卡寫「上一集：過關」
 "overlay": [card("s1", "mp-hook", "過關之後", "示意", {"prev": "prev", "pass": "pass", "mass": "mass"}, at="start")]}
P["s1"]["shot"].insert(1, shot("start", KX, 1.7, 27.0, 24, 60))

# ═════ s2 放行量產（r2：CHK 第 1 輪必改 1–5）═════
# 時間表（相對 s2:start 幀數，無聲估算 s2 約 235 幀）：
#   2–12 曝光機沿光軸拆開（機架淡出、電纜跟著拉長）；12 起細線光路＋光點沿光路往下跑（拆開時就看得到光從光源→光罩→鏡組收斂→晶圓一格）
#   標籤一次一張、各 45 幀、零件停穩後才亮；點到的零件同時在動：光源 18–63（狀態燈與出光口閃）、光罩台＋光罩 66–111（光罩台左右掃描）、投影鏡組 111–156（透鏡逐片亮）；158 鏡頭換全景、165 晶圓盒淡入
#   154–164 組回；166–184 光錐逐格曝光 A 片三格（每格亮 4 幀、換格 2 幀）；晶圓台 168–213（標籤）
#   188 起換片：頂升針抬起 A 片→送片叉 A 從右邊盒子伸進來→針降、A 片落到叉上→204–234 叉子托 A 片送進右邊盒（1.0 秒）；
#   同時 204–234 左邊叉子 B 托 B 片送到吸盤上方（1.0 秒，兩片始終相距一個盒距，不會撞）
#   234 起 針抬起 B 片→叉子退回→針降、B 片落到吸盤；之後 B 片逐格曝光（接 s3 開頭「要曝光」）
S2 = lambda n: f"s2:start{n:+d}"
EXP = LI["EXPLODE"]
for l_, dy_ in EXP.items(): VIS.append({"layer": l_, "at": S2(2), "until": S2(154), "dur": 10, "dy": dy_})
VIS.append({"layer": "lFrame", "at": S2(2), "until": S2(154), "dur": 10, "opacity": 0.12})
swap("lCabX", T0, S2(3), 1); swap("lCabX", S2(155), FAR, 1)   # 電纜延長段：拆開時才有
for l_ in ("lRayX", "lRaySpot"): swap(l_, T0, S2(12), 4); swap(l_, S2(152), FAR, 3)
# 拆解期間：晶圓盒、導軌、送片叉、B 片收起（主素材只剩曝光機，標籤放左欄不蓋零件），組回時淡入
for l_ in ("lPodIn", "lPodOut", "lXfer", "lForkA", "lForkB", "lWafB") + tuple(f"lExpB{i}" for i in range(6)): VIS.append({"layer": l_, "at": "s2:start", "until": S2(165), "dur": 8, "opacity": 0.0})
CELLS = LI["CELLS"]; PODX = LI["PODX"]
ON, STEP = 4, 6
BEAM_ON = []
def expose(w, t0, n, i0=0, B=S2):   # B＝時間基準（S2 或 S3）；i0＝從第幾格開始
    grp = ["lStage", "lPins", f"lWaf{w}"] + [f"lExp{w}{i}" for i in range(6)]
    C_ = CELLS[i0:i0 + n]
    mv(grp, B(t0 - 4), 3, dx=-C_[0][0], dz=-C_[0][1])      # 先把第一格對到光錐下
    for i, (cx, cz) in enumerate(C_):
        t = t0 + i * STEP
        BEAM_ON.append((B(t), B(t + ON))); pop(f"lExp{w}{i0 + i}", B(t + 2), 2)
        if i < n - 1: nx, nz = C_[i + 1]; mv(grp, B(t + ON), STEP - ON, dx=-(nx - cx), dz=-(nz - cz))
    t_end = t0 + n * STEP
    mv(grp, B(t_end), 4, dx=C_[-1][0], dz=C_[-1][1])   # 晶圓台回到原點（換片位置）
    return t_end + 4
E0 = 166
t0 = expose("A", E0, 3)                                   # 188
A_ = ["lWafA"] + [f"lExpA{i}" for i in range(6)]
mv(["lPins"], S2(t0), 5, dy=0.40); mv(A_, S2(t0), 5, dy=0.36)               # 頂升針把 A 片抬高
VIS.append({"layer": "lForkA", "at": T0, "until": S2(t0 + 1), "dur": 10, "dx": PODX})   # 叉子 A 從右邊盒子（空的最下層）伸進來
mv(["lPins"], S2(t0 + 12), 4, dy=-0.40); mv(A_, S2(t0 + 12), 4, dy=-0.06)  # 針降、A 片落在叉子上
mv(["lForkA"] + A_, S2(t0 + 16), 30, dx=PODX)            # 托著 A 片送進右邊盒（1.0 秒）
B_ = ["lWafB"] + [f"lExpB{i}" for i in range(6)]
for l_ in B_ + ["lForkB"]: VIS.append({"layer": l_, "at": T0, "until": S2(t0 + 25), "dur": 30, "dx": -PODX})   # r2 建議：先取後放，B 片比 A 片晚 0.3 秒出發   # B 片在左邊盒子最下層、叉子托著；送到吸盤上方（1.0 秒）
mv(B_, T0, 1, dy=0.3)                                     # B 片在搬運高度
tB = t0 + 55
mv(["lPins"], S2(tB), 4, dy=0.40); mv(B_, S2(tB), 4, dy=0.06)      # 針抬起 B 片離開叉子
mv(["lForkB"], S2(tB + 4), 10, dx=-PODX)                  # 叉子退回左邊盒子
mv(["lPins"], S2(tB + 14), 6, dy=-0.40); mv(B_, S2(tB + 14), 6, dy=-0.36)   # 針降、B 片落到吸盤
tE = expose("B", tB + 24, 2)                              # B 片先印兩格（s3 開頭）
S3 = lambda n: f"s3:voice{n:+d}"   # 配音後：s3 畫面從開口才換（幕首 15 幀仍是 s2 字幕，不先切新構圖）
expose("B", 142, 4, i0=2, B=S3)                           # s3 拉成全景後 B 片再印四格（念「光、電漿和水」時三種現象同框）
# 光錐只在每格曝光時亮（換格、換片時關）
prev = T0
for a_, b_ in BEAM_ON:
    for l_ in ("lBeam", "lSpot"): swap(l_, prev, a_, 1)
    prev = b_
for l_ in ("lBeam", "lSpot"): swap(l_, prev, FAR, 1)
LXY = {"lSrc": [250, 300], "lMask": [289, 296], "lLens": [250, 660], "lStage": [200, 302]}   # 標籤放左欄、不壓零件（motion-check 驗）
P["s2"] = {"zoom": [{"to": "print", "at": CC, "dur": 1}],
 "shot": [shot("start", LX - 3.0, 7.4, 78.0, 14, 1), shot("start+154", LX, 2.6, 80, 16, 10)],   # 配音後量 body-measure：推鏡和組回同步（同為 start+154、10 幀），途中 3D 頂不掉出 292
 "run": [run("lRayFlow", S2(16), S2(155)), run("lRayFlowL", S2(16), S2(155)), run("lRayFlowR", S2(16), S2(155)),
         run("lSrcBlink", S2(18), S2(63)), run("lMaskScan", S2(66), S2(109), ramp=6), run("lLensGlow", S2(111), S2(156)),
         run("lSpotGlow", S2(E0), "s4:start")] + [run("lPhoton", a_, b_, ramp=1) for a_, b_ in BEAM_ON],   # 光點只在光錐亮時往下跑
 "labels": [lab("lSrc", "光源", "Light source", "amber", "start+18", "start+63", xy=LXY["lSrc"]), lab("lMask", "光罩台＋光罩", "Reticle stage + mask", "blue", "start+66", "start+111", xy=LXY["lMask"]),
            lab("lLens", "投影鏡組", "Projection lens", "amber", "start+111", "start+156", xy=LXY["lLens"]), lab("lStage", "晶圓台", "Wafer stage", "coral", "start+168", "start+213", xy=LXY["lStage"])],
 "overlay": [card("s2", "mp-print", "下單後一直印", "示意", {"order": "order", "mask": "mask", "batch": "batch", "paper": "paper", "film": "film"}, at="start")]}
# ═════ s3–s9：段落 3 起重做；先放鏡頭（曝光機全景、慢推）與必要卡 ═════
S3X, S3Y, S3D, S3X2 = 682.0, 2.2, 64, 694.5   # s3 構圖（body-measure 調）：蝕刻腔＋小曝光機＋清洗站＋左後方回風道
TAGXY = {"pump": [700, 1020], "rf": [900, 880]}   # 固定小名牌（畫面座標）
def stamp(text, at, until, color="amber", size=44, rot=-4, **kw):
    d = {"type": "stamp", "at": at, "until": until, "text": text, "color": color, "size": size, "rot": rot}
    d.update(kw); return d
# ═════ s3 產線（段落 3 r2：CHK 第 1 輪必改 1–8）═════
# 單一構圖（直接切到產線：蝕刻腔＋角落小曝光機＋清洗站＋天花板 FFU＋右側回風道＋穿孔地板），時間表（相對 s3:start，無聲估算約 182 幀）：
#   −16～−8（換幕前、畫面外）上蓋連石英窗先抬起 2.0；27–35 上蓋再上 2.6、石英窗再上 1.0（兩件分開）；72–80 腔體上移 1.6，露出靜電吸盤＋聚焦環；120–128 組回
#   標籤一次一張、各 45 幀：上蓋＋射頻線圈 −4–41（切鏡第一幀就亮）、石英窗 41–86（停穩 +6）、靜電吸盤＋聚焦環 86–131（停穩 +6）、腔體 131–176（組回停穩 +6；淡出在 s3 內結束，不延伸到 s4）（組回後、電漿在裡面；s4 前 10 幀沿用 s3 構圖讓標籤淡出）
#   128 起射頻開、電漿點亮（念「電漿」約 138）；角落小曝光機 108–136 光錐逐格亮（念「靠光」約 121）；念「和水」時清洗站加強；氣流、回風、甩水、搬運車、計數燈全程在動
#   抽氣泵、射頻電源的名字寫在 2D 卡（射頻簡圖與角落小圖示），3D 一次只有一張標籤（r3 品管必改）
EXM = MI["EXPLODE"]
VIS.append({"layer": "mLid", "at": S3(-16), "until": S3(120), "dur": 8, "dy": EXM["lidA"]}); VIS.append({"layer": "mQtz", "at": S3(-16), "until": S3(120), "dur": 8, "dy": EXM["lidA"]})
VIS.append({"layer": "mLid", "at": S3(27), "until": S3(120), "dur": 8, "dy": EXM["lidB"]}); VIS.append({"layer": "mQtz", "at": S3(27), "until": S3(120), "dur": 8, "dy": EXM["qtzB"]})
VIS.append({"layer": "mBody", "at": S3(72), "until": S3(120), "dur": 8, "dy": EXM["body"]})
swap("mRFx", S3(121), FAR, 1)
for l_ in ("mPlasma", "mIon"): swap(l_, T0, "s3:plasma-4", 2)   # 配音後綁「電漿」cue   # 拆開期間射頻關：電漿、離子組回後才點亮
QW = [(108 + i * 6, 112 + i * 6) for i in range(5)]   # 小曝光機光錐逐格亮滅
prev_ = T0
for a_, b_ in QW: swap("mMiniBeam", prev_, f"s3:light{a_ - 110:+d}", 1); prev_ = f"s3:light{b_ - 110:+d}"   # 配音後綁「靠光」cue
swap("mMiniBeam", prev_, FAR, 1)
for i_, t_ in enumerate([10, 36, 62, 88, 114, 162]): pop(f"oCntOn{i_}", S3(t_), 3)   # 跑一趟亮一顆
for i_, (x_, z_) in enumerate(MI["OHT"]["CARS"]): mv([f"oCar{i_}"], S3(0), 178, dx=14.0 if z_ > -7 else -14.0)   # 前軌往右、後軌往左（迴圈）
# s3 起曝光機那一站淡出（直接切到產線構圖），s4 起回來（s4 以後鏡頭段落 4 再做）
for l_ in [l for l in ALL_LAYERS if re.match(r"^l[A-Z0-9]", l)]: VIS.append({"layer": l_, "at": S3(-1), "until": "s5:start", "dur": 1, "opacity": 0.0})
MXY = {"mLid": [282, 300], "mQtz": [216, 560], "mChuck": [308, 1010], "mBody": [216, 720]}   # 上蓋標籤放在上蓋上方、吸盤標籤放在底座下方（左欄放不下時）
MRUN = [f"mPJit{g}" for g in range(6)] + ["mPFlick"] + [f"mIon{i}" for i in range(8)]
P["s3"] = {"zoom": [{"to": "loop", "at": CC, "dur": 1}],
 "shot": [shot("voice-1", S3X, S3Y, S3D, 16, 1), shot("voice+70", S3X, S3Y, S3D * 0.97, 16, 100)],   # 切鏡提前 1 幀：s3 第一幀就是新構圖
 "run": [run(a_, "plasma-4", "s4:start", ramp=3) for a_ in MRUN] + [run("mMiniGlow", "light-4", "light+28")]
        + [run("nRot", "voice", "s4:start"), run("nStream", "voice", "s4:start")] + [run(f"nFilm{k}", "voice", "s4:start") for k in range(4)] + [run(f"nDrop{k}", "voice", "s4:start") for k in range(4)]
        + [run(f"oAir{i}", "voice", "s4:start") for i in range(4)] + [run(f"oAirF{i}", "voice", "s4:start") for i in range(4)] + [run("oRet", "voice", "s4:start"), run("nWaterGlow", "water", "s4:start")],
 "labels": [lab("mLid", "上蓋＋射頻線圈", "Lid + RF coil", "amber", "voice-4", "voice+41", xy=MXY["mLid"]), lab("mQtz", "石英窗", "Quartz window", "blue", "voice+41", "voice+86", xy=MXY["mQtz"]),
            lab("mChuck", "靜電吸盤＋聚焦環", "E-chuck + focus ring", "coral", "voice+86", "voice+131", xy=MXY["mChuck"]), lab("mBody", "腔體", "Chamber", "blue", "voice+131", "voice+176", xy=MXY["mBody"])],
 "overlay": [card("s3", "mp-fab", "射頻電漿：光、電漿、水", "示意", {"expo": "expo", "etch": "etch", "clean": "clean", "trip": "trip", "light": "light", "plasma": "plasma", "water": "water"}, at="voice")]}
S4X, S4Y, S4D, S4E = 730.0, 0.8, 32.0, 8      # 推近：鎖探針尖與焊墊接觸點，右側量測表完整入鏡（body-measure 調）
S4X2, S4Y2, S4D2, S4E2 = 726.0, -0.5, 44.0, 34  # 拆開全景
# ═════ s4 出貨前（段落 4）═════
# 時間表（相對 s4:start，無聲估算約 206 幀；提示詞約 切割 45、封裝 57、通電測過 80、燈泡 109、出貨 178）：
#   −1 切到晶圓測試站推近（測試頭半透明，看得到探針與焊墊）；標籤「補強框」2–47
#   62–70 吸盤上升、探針碰到焊墊（接觸前不通電）；72 起電流沿 紅色電纜→探針→焊墊→吸盤接地→黑色電纜 流動、量測表指針擺到綠區；84 合格綠燈（跟「每顆通電測過」同步）
#   標籤「電路板」50–95（彈簧針圈亮）；92 測試頭抬走淡出、94 吸盤退下、探針卡沿軸拆開（補強框 +3.0、電路板 +2.0、探針頭 +1.0），鏡頭拉到全景
#   標籤「探針」108–153（針單獨亮邊）、「晶粒焊墊」156–201（晶圓左側、引線短）；拆開後吸盤逐顆換位（每顆都測）
#   186–192 探針卡三層沿軸組回（念「才能出貨」）；192–197 吸盤再頂上去（196 起電流）、探針再壓一次，電流再流、彈簧針圈亮
#   2D 卡：0–56 切割→封裝（一句帶過、示意）；56 起 測試電路圖（碰到才通；燈泡要接通後才亮）＋流程小字「切割前先在晶圓上測一次，封裝後再測」
S4 = lambda n: f"s4:start{n:+d}"
PI = I["P"]; PX = PI["X"]
# 配音後時間表（綁旁白 cue；s4 實際只到 s5 開口前）：補強框 start+2–47、電路板 start+50–95（推近、測試頭半透明）；
#   test−20 吸盤上升、test−12 探針碰焊墊（「每顆通電測過」開口）、test−10 電流、test+2 合格綠燈；test+4 測試頭抬走、test+6 探針卡沿軸拆開＋拉全景；
#   探針 test+18–63、晶粒焊墊 test+66–111；ship（才能出貨）三層組回、ship+8 吸盤再頂一次、ship+12 電流再流
T4 = lambda n: f"s4:test{n:+d}"; SHP = lambda n: f"s4:ship{n:+d}"
for l_, dy_ in PI["EXPLODE"].items(): VIS.append({"layer": l_, "at": T4(12), "until": SHP(0), "dur": 6, "dy": dy_})
VIS.append({"layer": "pFrame", "at": T4(12), "until": SHP(0), "dur": 6, "opacity": 0.12})
VIS.append({"layer": "pTHead", "at": "s4:voice-2", "dur": 1, "opacity": 0.3})              # 通電那段測試頭半透明：看得到探針壓焊墊
VIS.append({"layer": "pTHead", "at": T4(10), "until": SHP(2), "dur": 8, "dy": 4.0, "opacity": 0.0})   # 測完抬走淡出；組回後壓回
VIS.append({"layer": "pTHead", "at": SHP(2), "dur": 8, "opacity": 0.6})
mv(["pChuck"], T4(-20), 8, dy=PI["GAP"])                 # 吸盤上升，焊墊碰到針尖
mv(["pChuck"], T4(12), 6, dy=-PI["GAP"])                  # 測完退下
mv(["pChuck"], SHP(8), 4, dy=PI["GAP"])                  # 組回後再頂上去壓一次（念「才能出貨」）
# 拆開期間 XY 台帶吸盤逐顆換位（交代「每顆」都要測）
for k_, (dx_, dz_) in enumerate([(0.66, 0), (0, 0.66), (-0.66, 0), (0, -0.66)]): mv(["pChuck"], T4(26 + 22 * k_), 8, dx=dx_, dz=dz_)
swap("pOk", T0, T4(2), 2); gone("pOkOff", T4(2), 2)
PXY = {"pStiff": [420, 218], "pPCB": [420, 218], "pNeedle": [216, 700], "pChuck": [216, 860]}   # 推近時標籤放頁首下、機台上方空帶；拆開後放晶圓左側
P["s4"] = {"zoom": [{"to": "test", "at": CC, "dur": 1}],
 "shot": [shot("voice-1", S4X, S4Y, S4D, S4E, 1), shot("test+10", S4X2, S4Y2, S4D2, S4E2, 12)],   # 配音後：s4 構圖從開口才切（幕首仍是 s3 字幕）
 "run": [run(a_, "test-10", "test+12") for a_ in ("pCurA", "pCurB", "pCurC")] + [run(a_, "ship+12", "s5:start", ramp=2) for a_ in ("pCurA", "pCurB", "pCurC")] + [run("pMeterSwing", "test-10", "s10:start+300", ramp=12), run("pOkGlow", "test+2", "s5:start"), run("pScrBlink", "start", "s5:start"),
         run("pPogoGlow", "voice+48", "voice+93"), run("pNdlGlow", "test+24", "test+69"), run("pStiffGlow", "voice", "voice+45"), run("pPogoGlow", "ship+12", "s5:start")],
 "labels": [lab("pStiff", "補強框", "Stiffener", "amber", "voice", "voice+45", xy=PXY["pStiff"]), lab("pPCB", "電路板", "Probe card PCB", "blue", "voice+48", "voice+93", xy=PXY["pPCB"]),
            lab("pNeedle", "探針", "Probe needles", "coral", "test+24", "test+69", xy=PXY["pNeedle"]), lab("pChuck", "晶粒焊墊", "Die pads", "blue", "test+72", "test+117", xy=PXY["pChuck"])],
 "overlay": [card("s4", "mp-dice", "切割、封裝", "示意", {"dice": "dice", "pkg": "pkg"}, at="start", until="test-26"),
             card("s4", "mp-test", "通電測試：碰到才通", "示意", {"test": "test", "bulb": "bulb", "touch": "test-10", "ok": "test+2", "ship": "ship"}, at="test-26")]}
# ═════ 段落 5（s5–s7 統包）：r 八關流程（規格、藍圖、驗證、排電路、驗收、投片、點亮除錯、量產＝IC-2～IC-9；座面有七段數字 1–8）═════
# s5：念「不是每家」晶圓盒輕跳；「走完全程」亮點跑完八關；「規格」前兩關亮客戶藍、「藍圖」晶圓盒走到第 2 關
# s6：「排電路」排電路～量產五關亮橘（驗證維持中性灰：接手起點依客戶而定）、晶圓盒走到第 5 關（經過驗證）；「投片到量產」走到第 8 關；「整包」紙箱從上方罩下；
#     「設計服務公司」整箱沿前排滑到房子正面大門、進門；箭頭一路送進大門；招牌、窗亮、2D 標籤「設計服務公司」
# s7：「替客戶投片」起晶片從大門右側出貨帶水平前進（和 2D 進度條同步）
RI = I["R"]; RX = RI["X"]; RST = RI["STEP"]; RSV = RI["SVX"]; RP = RI["PADS"]; RDX = RI["DOORX"]
SH5 = [(RX + 0.8, -3.0, 33.0, 46), (RX + 1.0, -3.4, 35.0, 44)]; SH6 = [(RX + 2.0, -3.5, 37.0, 42), (RX + 3.0, -3.4, 37.0, 38)]; SH7 = (RSV + 1.6, -3.0, 30.0, 44)   # 鏡頭（body-measure 調）
pop("rLit", "s5:spec", 6); pop("rLitS", "s6:layout", 6)
VIS.append({"layer": "rFoup", "at": "s5:not", "until": "s5:not+8", "dur": 5, "dy": 0.6})   # 「不是每家」：晶圓盒輕跳
VIS.append(hid("rCrate", T0, "s6:pack", 2)); arrive("rCrate", "s6:pack", 10, dy=4.0)
mv(["rFoup"], "s5:blue", 14, dx=RST)                                  # 第 1 關 → 第 2 關（藍圖）
for k_, (dx_, dz_) in enumerate([(RST, 0), (0, RST), (-RST, 0)]): mv(["rFoup"], at_off("s6:layout", 8 * k_), 8, dx=dx_, dz=dz_)   # 排電路、驗收：經驗證走到第 5 關
for k_, (dx_, dz_) in enumerate([(-RST, 0), (0, RST), (RST, 0)]): mv(["rFoup"], at_off("s6:tape", 8 * k_), 8, dx=dx_, dz=dz_)    # 投片到量產：走到第 8 關
mv(["rFoup", "rCrate"], "s6:svc", 12, dx=round(RDX - RP[7][0], 2)); mv(["rFoup", "rCrate"], "s6:svc+12", 6, dz=-0.8)   # 沿前排滑到大門前、進門
gone("rFoup", "s6:svc+16", 4); gone("rCrate", "s6:svc+16", 4)
# s8「流程走完了」：八關全亮，第二個晶圓盒跑完一圈
VIS.append(hid("rFoupL", T0, "s8:start", 1))
for k_, (dx_, dz_) in enumerate([(RST, 0), (RST, 0), (0, RST), (-RST, 0), (-RST, 0), (0, RST), (RST, 0)]): mv(["rFoupL"], at_off("s8:done", 8 * k_), 8, dx=dx_, dz=dz_)
gone("rFoupL", "s8:done+64", 4)
RUN_R = [run("rConv", "s5:start", "s8:diff-6")]
P["s5"] = {"zoom": [{"to": "split", "at": CC, "dur": 1}],
 "shot": [shot("voice-1", *SH5[0], 1), shot("voice+50", *SH5[1], 60)],   # 配音後：從開口才切到八關站
 "run": RUN_R + [run("rRun", "all", "spec"), run("rLitGlow", "spec", "s6:start")], "labels": [],
 "overlay": [card("s5", "mp-flow", "晶片八關：誰來做？", "示意", {"not": "not", "all": "all", "spec": "spec", "blue": "blue"}, at="start")]}
P["s6"] = {"zoom": [{"to": "turnkey", "at": CC, "dur": 1}],
 "shot": [shot("start", *SH6[0], 50), shot("svc-10", *SH6[1], 30)],
 "run": [run("rLitSGlow", "layout", "s7:start"), run("rIn", "svc", "s7:tape"), run("rWinGlow", "svc+16", "s8:diff-6"), run("rSignGlow", "svc+16", "s8:diff-6")],
 "labels": [],   # 3D 標籤「設計服務公司」試過：直式構圖下任何位置都會蓋到主素材正中央或超出安全區（layout-check），改由 2D 卡標示
 "overlay": [card("s6", "mp-turn", "後段整包：統包", "示意", {"layout": "layout", "tape": "tape", "pack": "pack", "svc": "svc", "turn": "turn"}, at="start")]}
P["s7"] = {"zoom": [{"to": "co", "at": CC, "dur": 1}],
 "shot": [shot("start-1", *SH7, 1)],   # 公司卡期間不換鏡
 "run": [run("rOut", "tape", "s8:diff-6")], "labels": [],
 "overlay": [card("s7", "mp-co", "設計服務公司", "公司官網", {"guc": "guc", "alc": "alc", "tape": "tape", "mp": "mp"}, at="start")]}
# ═════ 段落 6（s8–s9）：s8 先看八關全亮、晶圓盒跑完一圈 → +78 切到手機（t）；+96 沿 y 軸爆炸（螢幕 +3.4、電池 +2.0、主機板＋主晶片 +1.0）；
#   標籤一次一張：螢幕 diff+10–55、手機主晶片 diff+58–103；念「手機裡那顆」(phone) 起主晶片發光；2D 卡：每種晶片做的事不一樣（手機、汽車、AI 伺服器）→ 手機那顆打問號
# s9：標籤 電池 2–47、主機板 50–95；+100 沿軸組回；組回後螢幕亮（下一集：手機的大腦）
TI = I["T"]; TX = TI["X"]
S8 = lambda n: f"s8:start{n:+d}"; S9 = lambda n: f"s9:start{n:+d}"
pop("tScrOn", "s9:start+108", 24)   # 組回後螢幕均勻漸亮
for l_, off_ in TI["EXPLODE"].items(): VIS.append({"layer": l_, "at": "s8:diff-14", "until": S9(100), "dur": 6, **off_})   # 切到手機前（鏡頭還在八關站）先拆好：切過去就是拆開狀態（3D 頂全程 200–292）
SH8 = [(RX + 1.5, -4.4, 36.0, 44), (TX + 1.2, -1.0, 34.0, 30), (TX + 0.6, -1.0, 33.0, 34)]; SH9 = [(TX + 1.6, -0.9, 32.0, 28), (TX + 0.2, -2.8, 26.0, 50)]
TXY = {"tScreen": [840, 330], "tSoC": [800, 880], "tBatt": [820, 880], "tBoard": [820, 880]}
P["s8"] = {"zoom": [{"to": "next", "at": CC, "dur": 1}],
 "shot": [shot("voice-1", *SH8[0], 1), shot("diff-8", *SH8[1], 1), shot("diff+37", *SH8[2], 120)],   # 拆開後鏡頭慢慢繞（微動）
 "run": [run("rLitGlow", "start", "diff-8"), run("rLitSGlow", "start", "diff-8"), run("tSoCGlow", "phone", "s9:start+100")],
 "labels": [lab("tBoard", "主機板", "Mainboard", "blue", "diff+10", "diff+55", xy=TXY["tBoard"]), lab("tSoC", "手機主晶片", "Phone main chip", "amber", "diff+58", "diff+103", xy=TXY["tSoC"])],   # 機構建議：先主機板、後主晶片
 "overlay": [card("s8", "mp-q", "每種晶片做的事不一樣", "示意", {"diff": "diff", "phone": "phone", "why": "why"}, at="start")]}
P["s9"] = {"zoom": [{"to": "cta", "at": CC, "dur": 1}], "shot": [shot("start", *SH9[0], 60), shot("start+100", *SH9[1], 6)],   # 鏡頭與組回同步（6 幀），3D 頂全程 200–292
 "run": [run("tDotGlow", "start+112", "s10:start+300")],
 "labels": [lab("tScreen", "螢幕", "Screen", "blue", "start+2", "start+47", xy=TXY["tScreen"]), lab("tBatt", "電池", "Battery", "coral", "start+50", "start+95", xy=TXY["tBatt"])],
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
