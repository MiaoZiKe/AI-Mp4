"""tech-mobo 腳本產生器：python3 videos/tech-mobo/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
PCB-3：AI 伺服器主機板，為什麼越疊越多層（科技透明圈 系列 3 第 13 集，系列 3 收尾；前一集 3-12 銅箔與玻纖布；下一集 系列 4 上游總覽：晶片設計公司）。念稿定稿於 script.md。
2D 卡：src/components/three/HudMobo.tsx（mobo-*）。構造：physics-spec.md；模組清單：visual-spec.md。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
SRC_PCB = "Altium、JLCPCB 多層板製程技術文章；示意"
S = [
("s1", "hook", "主機板為什麼越疊越多層？前一集布和銅升級好，這集來疊。",
 ["主機板為什麼", "越疊越多層？", "前一集布和銅升級好", "這集來疊"], ["Why do motherboards", "keep adding layers?", "Last time, cloth and copper got upgraded;", "now we stack them."],
 [("q", "越疊越多層"), ("prev", "布和銅升級好"), ("stack", "這集來疊")], ["主機板", "多層"], ["示意動畫，不是量測"]),
("s2", "mechanism", "多層板像蓋大樓，芯板是各層樓，各有走線，膠片當樓板隔開，熱壓黏成一塊。",
 ["多層板像蓋大樓", "芯板是各層樓", "各有走線", "膠片當樓板隔開", "熱壓黏成一塊"], ["A multilayer board is like a building:", "each core is a floor", "with its own traces;", "prepreg is the slab between floors,", "and heat and pressure bond it all."],
 [("bld", "蓋大樓"), ("core", "芯板"), ("trace", "各有走線"), ("pp", "膠片當樓板"), ("press", "熱壓"), ("one", "黏成一塊")], ["大樓", "芯板", "膠片"], [SRC_PCB + "（厚度放大）"]),
("s3", "mechanism", "層和層怎麼連？鑽孔把孔壁鍍銅，像電梯井，訊號搭電梯換樓層。",
 ["層和層怎麼連？", "鑽孔把孔壁鍍銅", "像電梯井", "訊號搭電梯換樓層"], ["How do layers connect?", "Drill a hole and plate its wall with copper —", "like an elevator shaft:", "signals ride it to change floors."],
 [("q", "怎麼連"), ("drill", "鑽孔"), ("plate", "孔壁鍍銅"), ("lift", "電梯井"), ("ride", "換樓層")], ["鑽孔", "鍍銅", "電梯井"], [SRC_PCB + "（剖面）"]),
("s4", "mechanism", "人工智慧晶片接腳太多，每條訊號要自己的路，一層擺不下，只好多蓋幾層。",
 ["人工智慧晶片", "接腳太多", "每條訊號要自己的路", "一層擺不下", "只好多蓋幾層"], ["AI chips have so many pins,", "", "and every signal needs its own path;", "one layer can't hold them all,", "so more floors get built."],
 [("pin", "接腳太多"), ("own", "自己的路"), ("full", "一層擺不下"), ("more", "多蓋幾層")], ["接腳", "一層擺不下", "多蓋幾層"], ["Altium、Cadence 疊構與逃線技術文章；示意"]),
("s5", "mechanism", "快的訊號旁要夾整片銅當接地層，像隔音樓板，擋住隔壁雜訊。",
 ["快的訊號旁", "要夾整片銅", "當接地層", "像隔音樓板", "擋住隔壁雜訊"], ["Fast signals need", "a full sheet of copper beside them", "as a ground plane —", "like a soundproof floor,", "blocking noise from next door."],
 [("fast", "快的訊號"), ("cu", "整片銅"), ("gnd", "接地層"), ("wall", "隔音樓板"), ("block", "擋住")], ["接地層", "隔音樓板", "雜訊"], ["iConnect007、Cadence 技術文章；波形是示意，不是量測"]),
("s6", "payoff", "所以加速器底板比一般伺服器板多一截，常見二十多層。",
 ["所以加速器底板", "比一般伺服器板", "多一截", "常見二十多層"], ["So AI accelerator baseboards", "are a good stretch thicker", "than a typical server board —", "often twenty-plus layers."],
 [("ai", "加速器底板"), ("norm", "一般伺服器板"), ("ten", "多一截"), ("many", "二十多層")], ["加速器底板", "二十多層"], ["TrendForce、科技新報、工商時報；估算"]),
("s7", "twist", "但電梯井太長，訊號只到中間，多的那段像死巷，訊號會彈回來，所以從背面鑽掉。",
 ["但電梯井太長", "訊號只到中間", "多的那段像死巷", "訊號會彈回來", "所以從背面鑽掉"], ["But the shaft gets long:", "the signal only goes halfway,", "and the extra part is a dead end", "where signals bounce back —", "so it's drilled out from the back."],
 [("long", "電梯井太長"), ("mid", "只到中間"), ("dead", "死巷"), ("bounce", "彈回來"), ("back", "背面鑽掉")], ["死巷", "彈回來", "背面鑽掉"], ["Altium 背鑽文件、JLCPCB 技術文章；示意"]),
("s8", "payoff", "金像電做伺服器與交換器的高層數板；臻鼎在泰國蓋廠擴產。",
 ["金像電做伺服器", "與交換器的", "高層數板", "臻鼎在泰國", "蓋廠擴產"], ["Gold Circuit makes, for servers", "and switches,", "high-layer-count boards;", "Zhen Ding is building in Thailand", "to expand capacity."],
 [("gce", "金像電"), ("srv", "伺服器與交換器"), ("hlc", "高層數板"), ("zdt", "臻鼎"), ("th", "泰國蓋廠")], ["金像電", "臻鼎", "高層數板"], ["經濟日報、工商時報、iConnect007 報導"]),
("s9", "cta", "板子做好，晶片才有地方放。下一集開新系列，看晶片設計公司有哪幾類、台灣各家做什麼。留言主機板，拿完整資料。",
 ["板子做好", "晶片才有地方放", "下一集開新系列", "看晶片設計公司", "有哪幾類", "台灣各家做什麼", "留言主機板", "拿完整資料"],
 ["Once the board is done,", "chips have a place to sit.", "Next: a new series —", "chip design companies:", "what kinds there are,", "and what Taiwan's firms do.", "Comment \"motherboard\"", "for the full notes."],
 [("done", "板子做好"), ("place", "地方放"), ("next", "下一集"), ("des", "晶片設計公司"), ("tw", "台灣各家"), ("kw", "留言主機板")], ["主機板", "晶片設計"], ["示意動畫，不是量測"]),
]
def TTS(t):
    for a, b in [("上一集", "前一集"), ("量測", "測量"), ("矽", "細")]:
        t = t.replace(a, b)
    return t
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src) in enumerate(S):
    if sid == "s4":   # s4 中英合併第 1、2 段（英文一句講完）
        zh = ["人工智慧晶片接腳太多"] + zh[2:]; en = ["AI chips have so many pins,"] + en[2:]
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？、；]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？、；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？、；]", "", "".join(zh)) == re.sub(r"[ ，。？、；]", "", nar), (sid, "字幕和念稿不同")
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    nch = len(re.sub(r"[，。？！、；：\s]", "", nar))
    head = 0.0 if sid == "s1" else 0.3
    hold = 0.4
    dur = round(max(4.6, head + nch / 5.2 + 0.2 + hold), 1)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": TTS(nar),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [{"id": a, "text": b} for a, b in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = hold
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read().split("## 可直接貼")[1].split("\n## ")[0].split("\n\n")[1:]
paras = [p.strip() for p in md if p.strip()]
assert [s["tts"] for s in scenes] == paras, ("念稿與 script.md 不同", [s["tts"] for s in scenes], paras)
scenes[0]["props"]["hook"] = {"kicker": "接上集：布和銅升級好了", "title": "主機板越疊越多層？", "size": 100, "top": 236}
scenes.append({"id": "s10", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"next": "晶片設計公司有哪幾類", "trail": ["疊成大樓、電梯井換層、隔音樓板、背鑽"], "comment": "主機板", "logoAnim": "transparent"}}})

# ═════════ 工具 ═════════
FAR = "s10:start+400"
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
LAYERS = [l["id"] for l in MODEL["layers"] if not l.get("bg")]
VIS = []
def vis(lay, wins, dur=3):
    """依「可見區間」清單產生隱藏：區間之外全藏。a＝T0 表示一開始就看得到；b＝FAR 表示一直看到片尾"""
    assert lay in LAYERS, lay
    prev = T0
    for a, b in wins:
        if a != T0: VIS.append(hid(lay, prev, a, dur))
        prev = b
    if prev != FAR: VIS.append(hid(lay, prev, FAR, dur))
def drop(lay, at, dy=1.6, dur=12, bounce=0.06):
    """從上方受重力落下（之前不顯示）"""
    assert lay in LAYERS, lay
    VIS.append({"layer": lay, "at": T0, "until": at, "dur": dur, "dy": dy, "fallIn": True, "bounce": bounce, "opacity": 0})
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, **kw):
    return sec(kind, C, nxt(sid), title, tag, t, cut=True, **kw)

# ── 站 K：念到「越疊越多層」角落那塊抬起、12 層散開（上層先走、位移上層 ≥ 下層） ──
for i in range(INFO["KSL"]):
    VIS.append(mv(f"kSl{i}", "s1:q-4", "s2:voice", 16, dy=round(1.0 + i * 0.16, 3)))
# ── 站 B：一開始九張分開浮著（大樓一層層），念到「熱壓」由下往上疊回，上熱板壓下 ──
for i in range(9):
    VIS.append(mv(f"bL{i}", T0, f"s2:press+{2 * i}", 14, dy=round(0.42 * i, 3)))
for f in range(5): drop(f"bBld{f + 1}", f"s2:bld+{2 + 6 * f}", dy=1.4, dur=10, bounce=0.05)
BPRESS = round(6.0 - INFO["BTOP"] - 0.02, 3)
VIS.append(mv("bTop", "s2:press+18", FAR, 16, dy=-BPRESS))
# ── 站 D：鑽頭往下（鑽到底再抬起），洞一層層打穿；念到「孔壁鍍銅」鍍層出現 ──
DROP = round(2.4 - (INFO["DY0"] - 0.03), 3)
VIS.append(mv("dFoot", "s3:q-6", "s3:drill+4", 10, dy=-1.2))   # 壓力腳先壓住蓋板，鑽完一起抬起
VIS.append(mv("dHead", "s3:q", "s3:drill+2", 14, dy=-DROP))   # 念到「怎麼連」開始下鑽（加減速）、到底停一下、念到「鑽孔」後垂直退刀
for i in range(INFO["DN"]):
    top = INFO["DY0"] + (i + 1) * INFO["DT"]
    k = round(max(0, 2.4 - top) / DROP * 14)
    vis(f"dPlug{i}", [(T0, f"s3:q{k:+d}")], 2)
vis("dPlate", [("s3:plate-4", FAR)], 6)
VIS.append(mv("dHead", "s3:drill+18", FAR, 14, dx=-7.0)); vis("dHead", [(T0, "s3:plate+14")], 4); VIS.append(mv("dFoot", "s3:drill+18", FAR, 14, dx=-7.0)); vis("dFoot", [(T0, "s3:plate+14")], 4)   # 垂直退刀完才沿橫樑滑開，推近孔口時不入鏡
# ── 站 C：念到「多蓋幾層」第 2～4 層才落下來，走線一層層長出 ──
vis("cT0", [("s4:own-4", FAR)], 6)
for L in (1, 2, 3):
    drop(f"cL{L}", f"s4:more+{-6 + 8 * L}", dy=1.0, dur=10, bounce=0.04)
    vis(f"cT{L}", [(f"s4:more+{2 + 8 * L}", FAR)], 6)
# ── 站 G：念到「接地層」整片銅從右邊滑進兩層中間 ──
VIS.append(mv("gPlane", T0, "s5:gnd+4", 20, dx=11.0))
# ── 站 L：一般板先落、加速器底板念到才落 ──
drop("lNorm", "s6:norm", dy=1.2, dur=12, bounce=0.05); drop("lAI", "s6:ai", dy=1.6, dur=12, bounce=0.05)
# ── 站 R：念到「背面鑽掉」鑽頭從下往上，殘段一截截被挖掉 ──
RUP = round(INFO["REY"] - 0.1 - INFO["RTIP"], 3)
VIS.append(mv("rBit", "s7:back-2", "s7:back+44", 18, dy=RUP))
for k in range(INFO["RSN"]):
    yk = INFO["RY0"] + (k + 0.5) * (INFO["REY"] - INFO["RY0"]) / INFO["RSN"]
    fr = round((yk - INFO["RTIP"]) / RUP * 18) - 2
    vis(f"rStub{k}", [(T0, f"s7:back{fr:+d}")], 2)
vis("rBack", [("s7:back+2", FAR)], 4)

# ═════ 各幕（看向 x, y, 距離, 仰角）═════
KV = (0.0, -1.0, 40, 40); KV2 = (3.0, -0.4, 26, 30)
BV = (27.6, 4.2, 58, 12)
DV = (60.0, 1.0, 30, 10); DV2 = (60.0, 1.0, 26, 8)
CV = (90.0, 0.8, 30, 40)
GV = (120.0, 0.4, 30, 14)
LV = (150.0, -0.6, 34, 14)
RV = (180.0, 1.8, 24, 6)
VV = (210.0, -0.4, 32, 18)
NV = (240.0, 0.6, 34, 22)
def S_(at, v, dur=30, yaw=None): return shot(at, v[0], v[1], v[2], v[3], dur, yaw)
P = {}
P["s1"] = {"shot": [S_("start-30", KV, 1, yaw=0.0), S_("q-6", KV2, 24)], "shift": VIS,
 "run": [run("kSig", "start-30", "s2:start", 4), run("kSig2", "start-30", "s2:start", 4), run("kDie", "start-30", "s2:start", 6)],
 "labels": [lab("kSliceA", "切開看：一層層銅", "Cut open: copper layers", "amber", "q+10", "stack+20")],
 "overlay": [sec("mobo-hook", "start", nxt("s1"), "系列 3・第 13 集", "示意", {"q": "q", "prev": "prev", "stack": "stack"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "stack", "at": CC, "dur": 1}],
 "shot": [S_(CC, BV, 1)],
 "run": [run("bHeat", "press+14", "s3:start", 8), run("bPPHot", "press+24", "s3:start", 8)],
 "labels": [lab("bCoreA", "芯板：各有走線", "Core: its own traces", "amber", "core-4", "pp-6"),
            lab("bPPA", "膠片：隔開又黏牢", "Prepreg: separates and bonds", "blue", "pp-4", "press+6"),
            lab("bTopA", "熱壓：黏成一塊", "Heat + pressure: one board", "amber", "press+12", "one+40", xy=[540, 990])],
 "overlay": [card("s2", "mobo-bld", "像蓋大樓：芯板＝樓層、膠片＝樓板", "示意（厚度放大）", {"bld": "bld", "core": "core", "pp": "pp", "press": "press", "one": "one"})]}
P["s3"] = {"zoom": [{"to": "via", "at": CC, "dur": 1}],
 "shot": [S_(CC, DV, 1), S_("plate+16", DV2, 24)],
 "run": [run("dSpin", "start-20", "s4:start", 10), run("dChips", "q+6", "drill+2", 4), run("dPlateGlow", "plate", "lift+20", 6), run("dSig", "ride-12", "s4:start", 4)],
 "labels": [lab("dBitA", "鑽頭打穿整疊", "Drill through the stack", "amber", "q+4", "plate-6"),
            lab("dPlateA", "孔壁鍍銅", "Copper-plated hole wall", "blue", "plate-4", "ride-14"),
            lab("dTrA", "換到內層走線", "Signal moves to an inner layer", "amber", "ride-10", "end-6")],
 "overlay": [card("s3", "mobo-via", "鍍銅孔：像電梯井", "示意（剖面）", {"drill": "drill", "plate": "plate", "lift": "lift", "ride": "ride"})]}
P["s4"] = {"zoom": [{"to": "pin", "at": CC, "dur": 1}],
 "shot": [S_(CC, CV, 1)],
 "run": [run("cBall", "pin-4", "own+20", 6)],
 "labels": [lab("cBallA", "底下錫球＝接腳", "Solder balls = pins", "amber", "pin-4", "own-6"),
            lab("cL0A", "外圈在表層拉出去", "Outer rows escape on top", "blue", "own-4", "full-2"),
            lab("cL3A", "內圈從孔往下換層", "Inner rows drop through vias", "amber", "full+2", "end-6")],
 "overlay": [card("s4", "mobo-pin", "接腳太多：一層擺不下", "示意（逃線）", {"pin": "pin", "own": "own", "full": "full", "more": "more"})]}
P["s5"] = {"zoom": [{"to": "gnd", "at": CC, "dur": 1}],
 "shot": [S_(CC, GV, 1)],
 "run": [run("gSigT", "start-20", "s6:start", 4), run("gNoise", "start-20", "gnd+8", 6), run("gNoise2", "start-20", "gnd+8", 6), run("gVicT", "start-20", "gnd+10", 6),
         run("gLedBad", "start-20", "gnd+10", 4), run("gBlocked", "gnd+8", "s6:start", 6), run("gVicOK", "gnd+10", "s6:start", 6)],
 "labels": [lab("gTopA", "快的訊號", "Fast signal", "amber", "fast-4", "cu-4"),
            lab("gPlaneA", "接地層：整片銅", "Ground plane: solid copper", "blue", "gnd-2", "block-4"),
            lab("gBotA", "雜訊被擋住了", "Noise blocked", "amber", "block-2", "block+44")],
 "overlay": [card("s5", "mobo-gnd", "接地層：像隔音樓板", "波形是示意，不是量測", {"fast": "fast", "gnd": "gnd", "wall": "wall", "block": "block"})]}
P["s6"] = {"zoom": [{"to": "count", "at": CC, "dur": 1}],
 "shot": [S_(CC, LV, 1)],
 "labels": [lab("lAIA", "加速器底板（示意）", "AI accelerator baseboard", "blue", "ai+4", "norm-4"),
            lab("lNormA", "一般伺服器板（示意）", "Typical server board", "amber", "norm+4", "end-6")],
 "overlay": [card("s6", "mobo-count", "層數對照（估算）", "媒體報導；依產品而異", {"norm": "norm", "ten": "ten", "ai": "ai", "many": "many"})]}
P["s7"] = {"zoom": [{"to": "back", "at": CC, "dur": 1}],
 "shot": [S_(CC, RV, 1)],
 "run": [run("rSig", "start-20", "s8:start", 4), run("rRefl", "mid-4", "back+16", 4), run("rSpin", "start-20", "s8:start", 10)],
 "labels": [lab("rExA", "訊號在這層就出去", "Signal exits here", "amber", "mid-4", "dead-6"),
            lab("rStubA", "多的一段：殘段", "Extra length: stub", "blue", "dead-4", "back-6"),
            lab("rBitA", "背鑽：從背面鑽掉", "Back-drill from below", "amber", "back-4", "end-6")],
 "overlay": [card("s7", "mobo-back", "背鑽：把死巷挖掉", "示意（剖面）", {"long": "long", "dead": "dead", "bounce": "bounce", "back": "back"})]}
# 第 40 條：兩家公司 → 卡片完整顯示 ≥ 1.2×2＋1.5＝3.9 秒（117 幀）；不夠就延到 s9 開頭，幀數依 timeline.json 自動算
_tl = {x["id"]: x for x in json.load(open(os.path.join(HERE, "timeline.json")))["scenes"]} if os.path.exists(os.path.join(HERE, "timeline.json")) else {}
if "s8" in _tl and "s9" in _tl:
    _c0, _c1 = _tl["s8"]["voiceStartFrame"] - 3, _tl["s9"]["voiceStartFrame"] - 3
    CO_N = max(0, 117 - (_c1 - _c0), (_tl["s8"]["voiceEndFrame"] + 30) - _c1)
else:
    CO_N = 0
EXT, EXTC = f"voice{CO_N - 3:+d}", f"voice{CO_N - 4:+d}"
CO = ("mobo-co", "高層數板（台灣）", "媒體報導")
COT = {"gce": "gce", "srv": "srv", "zdt": "zdt", "th": "th"}
P["s8"] = {"zoom": [{"to": "co", "at": CC, "dur": 1}],
 "shot": [S_(CC, VV, 1)],
 "overlay": [sec(CO[0], C, nxt("s8"), CO[1], CO[2], COT, cut=True, h=392, y=1000)]}
P["s9"] = {"zoom": [{"to": "next", "at": EXTC, "dur": 1}],
 "shot": [S_(EXTC, NV, 1)],
 "run": [run("nScr", EXT, "s10:start", 8)],
 "labels": [lab("nMonA", "晶片設計：先畫平面圖", "Chip design: floorplan", "blue", "des-4", "des+41"),
            lab("nChipA", "設計好才交給代工", "Then sent to the foundry", "amber", "des+43", "kw+10")],
 "overlay": ([sec(CO[0], C, EXT, CO[1], CO[2], {k: f"s8:{v}" for k, v in COT.items()}, cut=True, h=392, y=1000)] if CO_N else []) +
            [sec("mobo-next", EXT, "s10:start", "下一集：晶片設計公司", "留言「主機板」", {"done": "done", "next": "next", "des": "des", "tw": "tw", "kw": "kw"}, cut=True)]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])

lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}   # lessons 101：不放查證日期框
levels = [lv("start", "AI 伺服器主機板（示意）", "AI SERVER BOARD", "30 cm", "3 cm"), lv("stack", "多層疊構（示意，厚度放大）", "LAYER STACK-UP", "10 cm", "1 cm"),
          lv("via", "鑽孔與鍍銅（剖面示意）", "PLATED THROUGH-HOLE", "5 mm", "0.5 mm"), lv("pin", "接腳逃線（示意）", "BREAKOUT ROUTING", "5 cm", "5 mm"),
          lv("gnd", "接地層（示意）", "GROUND PLANE", "5 mm", "0.5 mm"), lv("count", "層數對照（示意）", "LAYER COUNT", "10 mm", "1 mm"),
          lv("back", "背鑽（剖面示意）", "BACK-DRILLING", "5 mm", "0.5 mm"), lv("co", "高層數板（台灣）", "SUPPLIERS", "100 cm", "10 cm"), lv("next", "晶片設計（下一集）", "NEXT", "50 cm", "5 cm")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-mobo", "prevEpisode": "3-12：銅箔與玻纖布", "title": "AI 伺服器主機板（科技透明圈）", "asOf": "2026/11/30", "styleVersion": 3, "stage": "three",
       "channel": {"name": "科技透明圈", "tag": "晶片往下游", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指第三版"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意，非特定廠牌實機"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["AI 伺服器主機板", "為什麼越疊越多層"], "sub": "芯板＋膠片疊成大樓", "frame": 40}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
for s in scenes:
    t = s.get("tts") or ""
    if "上" in t: bad.append((s["id"], "念稿有上"))
    if re.search(r"[0-9A-Za-z]", t): bad.append((s["id"], "數字或英文"))
    for w in ["量測", "矽"]:
        if w in t: bad.append((s["id"], w))
n = sum(len(re.sub(r"[，。？！、；：\s]", "", s.get("tts") or "")) for s in scenes)
tot = sum(s["durationSec"] for s in scenes)
print("念稿字數", n, "問題", bad, "無聲估計片長", round(tot, 1), "秒；各幕", [s["durationSec"] for s in scenes])
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
