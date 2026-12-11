"""tech-type-mobile 腳本產生器：python3 videos/tech-type-mobile/genscript.py → script.json＋_tts.txt（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 種類系列第 1 集（T-1）「手機晶片」。寫法照 tech-ic-bringup/genscript.py（IC-8）。
念稿單一來源：script.md（一字不改）。步調 v8。s8 聯發科卡附官方 LOGO（Wikimedia Commons 原檔，見 assets.md）。
分段製作（storyboard_acceptance.md）：A=s1｜B=s2–s3｜C=s4｜D=s5｜E=s6｜F=s7｜G=s8｜H=s9–s10＋片尾卡。
目前狀態：骨架（全部幕的念稿、時間、HUD 層級）＋段落 A（s1）完成；B–H 的場景先佔位（鏡頭停在手機站，沒有卡片與動作），送審過了才逐段做。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-type-mobile"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.55"))
SPEED = float(os.environ.get("TECH_SPEED", "5.20" if os.environ.get("PACE_PROFILE", "v8") == "v8" else "4.70"))
FOREIGN = set()   # 本片公司卡只有聯發科（本土）
# (id, beat, 念稿, 字幕短語, 英文, cues, 關鍵字, 出處, headSec)；cue 旗標 hl＝字幕高亮、co＝公司卡（念到才亮 LOGO）
S = [
("s1", "hook", "上一集流程走完，手機那顆憑什麼管全部？",
 ["上一集流程走完", "手機那顆", "憑什麼管全部？"],
 ["Last episode, the whole process was done.", "That chip in your phone,", "how does it run everything?"],
 [("prev", "上一集", "hl"), ("done", "流程走完", "hl"), ("phone", "手機那顆", "hl"), ("all", "管全部", "hl")],
 ["上一集", "手機"], [], 0.0),
("s2", "soc", "手機裡的運算、畫面、上網、拍照，多半擠在同一顆主晶片上。",
 ["手機裡的運算、畫面", "上網、拍照", "多半擠在", "同一顆主晶片上。"],
 ["Computing and display in your phone,", "internet and camera,", "are mostly squeezed", "onto one main chip."],
 [("calc", "運算", "hl"), ("screen", "畫面", "hl"), ("net", "上網", "hl"), ("cam", "拍照", "hl"), ("one", "同一顆主晶片", "hl")],
 ["主晶片", "拍照"], ["聯發科、Arm 官網", "示意動畫"], 0.15),
("s3", "office", "像把整間辦公室塞進一張桌子，會計、美編、總機各坐一角，文件不用跑遠，快又省電。",
 ["像把整間辦公室", "塞進一張桌子", "會計、美編、總機", "各坐一角", "文件不用跑遠", "快又省電。"],
 ["Like squeezing a whole office", "onto one desk:", "accounting, design, reception", "each take a corner,", "files don't travel far,", "fast and power-saving."],
 [("office", "整間辦公室", "hl"), ("desk", "一張桌子", "hl"), ("acct", "會計", "hl"), ("art", "美編", "hl"), ("op", "總機", "hl"), ("near", "不用跑遠", "hl"), ("fast", "快又省電", "hl")],
 ["辦公室", "省電"], ["示意圖，非實際佈局"], 0.15),
("s4", "shelf", "記憶體另做一顆，常常直接疊在主晶片上，像桌上加一層書架。",
 ["記憶體另做一顆", "常常直接疊在", "主晶片上", "像桌上加一層書架。"],
 ["Memory is made as a separate chip,", "often stacked right on", "top of the main chip,", "like a shelf on the desk."],
 [("mem", "記憶體", "hl"), ("stack", "直接疊在", "hl"), ("shelf", "加一層書架", "hl")],
 ["記憶體", "書架"], ["台積電 InFO 官網、專利", "示意動畫"], 0.15),
("s5", "cores", "電池小，核心就分大小。打遊戲給大核心，滑社群給小核心，像大事找主管、雜事給助理。",
 ["電池小", "核心就分大小。", "打遊戲給大核心", "滑社群給小核心", "像大事找主管", "雜事給助理。"],
 ["The battery is small,", "so cores come big and small.", "Gaming goes to big cores,", "scrolling goes to small cores,", "big jobs to the boss,", "chores to the assistant."],
 [("batt", "電池小", "hl"), ("size", "分大小", "hl"), ("game", "打遊戲", "hl"), ("big", "給大核心", "hl"), ("social", "滑社群", "hl"), ("small", "給小核心", "hl"), ("boss", "大事找主管", "hl"), ("aide", "雜事給助理", "hl")],
 ["大核心", "小核心"], ["Arm 官網", "示意動畫"], 0.15),
("s6", "power", "電從電池進來，分成好幾路，盡量只給工作中的那一塊；重活太久會發燙，手機就把晶片降速。",
 ["電從電池進來", "分成好幾路", "盡量只給", "工作中的那一塊；", "重活太久會發燙", "手機就把晶片降速。"],
 ["Power comes in from the battery,", "splits into several rails,", "and goes, as much as possible,", "only to the block that's working;", "heavy work for too long gets hot,", "so the phone slows the chip down."],
 [("in", "電池進來", "hl"), ("split", "分成好幾路", "hl"), ("work", "工作中的那一塊", "hl"), ("hot", "發燙", "hl"), ("slow", "降速", "hl")],
 ["電池", "降速"], ["降壓電路通識", "示意動畫"], 0.15),
("s7", "modem", "還有一塊專門跟基地台講話，把資料變成電波，才能打電話、上網。",
 ["還有一塊", "專門跟基地台講話", "把資料變成電波", "才能打電話、上網。"],
 ["There's one more block", "that talks to the cell tower,", "turning data into radio waves,", "so you can call and go online."],
 [("modem", "還有一塊", "hl"), ("bs", "基地台", "hl"), ("wave", "變成電波", "hl"), ("call", "打電話", "hl"), ("net", "上網", "hl")],
 ["基地台", "電波"], ["傳播通識、專利", "示意動畫"], 0.15),
("s8", "mtk", "台灣的聯發科，就在設計這種手機主晶片。",
 ["台灣的聯發科", "就在設計", "這種手機主晶片。"],
 ["Taiwan's MediaTek", "designs exactly", "this kind of phone chip."],
 [("mtk", "聯發科", "hl"), ("design", "設計", "hl"), ("chip", "手機主晶片", "hl")],
 ["聯發科", "主晶片"], ["聯發科官網"], 0.15),
("s9", "gpu", "可是要訓練大型 AI，這顆扛不住。AI 為什麼要用顯示卡？",
 ["可是要訓練大型 AI", "這顆扛不住。", "AI 為什麼", "要用顯示卡？"],
 ["But to train large AI,", "this chip can't handle it.", "Why does AI", "use graphics cards?"],
 [("train", "訓練大型", "hl"), ("cant", "扛不住", "hl"), ("why", "為什麼", "hl"), ("gpu", "顯示卡", "hl")],
 ["AI", "顯示卡"], ["示意動畫"], 0.15),
("s10", "cta", "留言「手機晶片」，我把完整解說傳給你。下一集，看 AI 晶片。",
 ["留言「手機晶片」", "我把完整解說傳給你。", "下一集", "看 AI 晶片。"],
 ["Comment \"phone chip\"", "and I'll send the full explainer.", "Next episode:", "AI chips."],
 [("kw", "手機晶片", "hl"), ("send", "完整解說", "hl"), ("next", "下一集", "hl"), ("ai", "AI 晶片", "hl")],
 ["手機晶片", "AI 晶片"], [], 0.15),
]
HOLD = {"s8": 0.85}   # s8 LOGO 念完 ≥1 秒才換幕（#146）：0.85＋s9 headSec 0.15＝念完到 s9 開口 1.0 秒（需 ALIGN_SILENCE_MAX=1.0，見 run-v8.sh）   # s9 照預設 0.55（念完到換幕 ≤0.8；主控 12-11）

SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")   # 大寫字母拆開念
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一支", "下一步", "第一名", "市占", "排名", "奈米", "跑分", "股價"]
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」、]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1].replace(" ", "") in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    hold = HOLD.get(sid, HOLD_SEC)
    dur = round(head + nch / SPEED + hold, 2)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(z.replace("、", " ") for z in zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [dict({"id": a, "text": b}, **({"hl": True} if f == "hl" else {"co": True} if f == "co" else {})) for a, b, f in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = HOLD_SEC
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
# 封面主句（≤16 字、提問句、無小字）；分兩行「一顆晶片憑什麼／管整支手機？」（hook.title 的 \n 換行，12-11 引擎加的）
scenes[0]["props"]["hook"] = {"kicker": "接上集：晶片量產", "title": "一顆晶片憑什麼\n管整支手機？", "size": 120, "top": 150}
TRAIL = ["主晶片、記憶體、大小核", "供電、發燙降速、電波"]
for b in BAN + ["下一集", "下一步", "接著看"]: assert all(b not in t for t in TRAIL), ("片尾禁用字", b)
next(x for x in scenes if x["id"] == "s9")["transition"] = "cut"   # 12-11 全片審片：s8→s9 在 s9 開口那幀硬切，公司卡留到切點前一幀（align.mjs 的 transition: "cut"）
scenes.append({"id": "s11", "beat": "end", "silent": True, "durationSec": 3.6, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"kicker": "下一集", "next": "AI 晶片", "trail": TRAIL, "comment": "手機晶片", "bubble": True, "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-ic-bringup）═════
FAR = "s11:start+400"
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
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
def hid(lay, a, b, dur=1, o=0):
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
VIS = []
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def move(lay, at, until, dur, **off):   # [at, until] 期間位移 off（緩起緩停，dur 幀進出）
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    VIS.append(dict({"layer": lay, "at": at, "until": until, "dur": dur}, **off))
def sec(kind, at, until, title, tag, t=None, y=1096, h=300, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag, "cut": True}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
C = "voice-3"
CC = "voice-4"
P = {}
AX = INFO["A"]["X"]

# ═════ 段落 A：s1 鉤子（接上集＋3 秒抓目光）═════
# 第 0 幀：剖開的手機（背蓋連同內側石墨片、線圈已拿掉）、屏蔽罩上蓋已在往上往後飛離（f0 就在動，f22 前淡出完）；主晶片外框發光脈動（上層記憶體保持深色，看得出疊層）。
# 念到「流程走完」標主晶片（1.5 秒）、「手機那顆」亮環往外擴＋圖例；資料點（青）分四條走線錯開 9 幀出發，到螢幕接頭／相機接頭／射頻收發器／UFS 時終點亮起；
# +14 幀起電（金）從電池排線→電池接頭→PMIC→主晶片；主晶片標籤收掉後才標「PMIC（示意）」（一次一張）。第 2、3 輪（12-11 審查 A-art／A-mech）。
for lay_ in ("aBack", "aCoil"): VIS.append(hid(lay_, T0, "s2:start-2", 8))   # s2 爆炸時才在拉開的高度淡入
move("aShLid", T0, "s2:start", 1, dy=2.2, dz=-2.4)              # 起始：已抬離框、退到後方（不擋主晶片）
move("aShLid", "s1:start-6", "s2:start", 22, dy=3.0, dz=-2.2)   # 第 0 幀前 6 幀就開始往上往後飛
VIS.append(hid("aShLid", "s1:start+6", "s3:office+16", 16))    # 到 s3 組回時才淡入蓋上          # f6–f22 淡出
LX, LY = int(os.environ.get("LX", "300")), int(os.environ.get("LY", "1345"))
PX, PY = int(os.environ.get("PX", "300")), int(os.environ.get("PY", "1345"))
GX, GY = int(os.environ.get("GX", "70")), int(os.environ.get("GY", "570"))
SX, SY, SD = float(os.environ.get("SX", "0")), float(os.environ.get("SY", "1.6")), float(os.environ.get("SD", "42.7"))
SIG = [("aSigDisp", "aHitDisp"), ("aSigCam", "aHitCam"), ("aSigRf", "aHitRf"), ("aSigUfs", "aHitUfs")]
TRAVEL = 21   # 走線一趟約 21 幀（rate 1.4）
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", AX + SX, SY, SD, 58, 1), shot("prev", AX + SX + 0.6, SY, SD, 60, 100)],
 "run": [run("aSocGlow", "start-30", "s2:start"), run("aSocWave", "phone", "s2:start", 10)]
        + [run(a_, f"all-{TRAVEL - 9 * k}" if TRAVEL - 9 * k > 0 else f"all+{9 * k - TRAVEL}", "s2:start", 6) for k, (a_, _) in enumerate(SIG)]
        + [run(h_, f"all+{9 * k}", "s2:start", 4) for k, (_, h_) in enumerate(SIG)]
        + [run("aPowBatt", "phone+14", "s2:start", 6), run("aPowPmic", "phone+24", "s2:start", 6), run("aHitPmic", "phone+32", "s2:start", 4)],
 "labels": [lab("aSoc", "主晶片（示意）", "SoC + memory on top", "amber", "done-3", "s2:start-3", xy=[LX, LY])],   # 12-11 全片審片：s1 只標主晶片（PMIC 留給 s6 電路圖）
 "overlay": [{"type": "legend", "at": "phone", "until": "s2:start-6", "avoid": False, "x": GX, "y": GY, "cols": 1, "colW": 110, "size": 30,
              "items": [{"text": "資料", "swatch": "sigC"}, {"text": "電", "swatch": "powC"}]}]}

# ═════ 段落 B：s2 整合（整機沿 Y 爆炸＋四功能飛進主晶片）、s3 辦公室（晶粒分區＝座位、短路徑 vs 長走線）═════
EXP = INFO["A"]["EXP"]; ICON = INFO["A"]["ICON"]
ASM = "s3:start+55"        # 組回的時間（「螢幕模組」標名收掉後才組回；組回期間不標名）
# 爆炸：s2 一開始各層沿 Y（厚度方向）拉開 24 幀；背蓋與線圈石墨片在拉開的高度淡入；念到「整間辦公室」組回 26 幀（屏蔽罩上蓋組回時淡入蓋上）
for lay_, (dy_, dz_) in EXP.items():
    if dy_ == 0: continue
    if lay_ in ("aBack", "aCoil"): move(lay_, T0, ASM, 26, dy=dy_, dz=dz_)
    else: move(lay_, "s2:start", ASM, 14, dy=dy_, dz=dz_)   # 鉤子大字在 s1 尾就退場，s2 一開始就拉開（14 幀緩起緩停）
move("aCam", "s2:start", ASM, 14, dx=2.2)   # 相機模組往右拉開，不跟電池疊在一起
# 背蓋標完名後轉半透明（透視），露出下面同層並排的電池與主機板；組回時恢復
for lay_ in ("aBack", "aCoil"): VIS.append(hid(lay_, "s2:start+52", ASM, 8, o=0.12 if lay_ == "aBack" else 0.06))   # 背蓋標完名淡到 12%
# 四個功能圖示：s2 開頭在主機板兩側淡入，念到各自的詞就沿直線飛進主晶片（14 幀緩起緩停），到了淡出
ICUE = {"iCalc": "calc", "iScreen": "screen", "iNet": "net", "iCam": "cam"}
for lay_ in ICUE: VIS.append(hid(lay_, T0, "s2:start+6", 8))
for lay_, c_ in ICUE.items():
    dx_, dy_, dz_ = ICON[lay_]
    move(lay_, f"s2:{c_}", FAR, 14, dx=dx_, dy=dy_, dz=dz_)
    VIS.append(hid(lay_, f"s2:{c_}+12", FAR, 5))
LBX, LB1, LB2, LB3, LB4, LDY = [int(v) for v in os.environ.get("LBS", "200 700 980 1180 1250 1060").split()]
BX_, BY_, BD_ = float(os.environ.get("BX2", "0")), float(os.environ.get("BY2", "2.6")), float(os.environ.get("BD2", "50"))
P["s2"] = {"zoom": [{"to": "soc", "at": "start-10", "dur": 1}],   # 鉤子大字在 s1 念完後（第 105 幀）就退場，爆炸一開場就看得清楚
 "shot": [shot("start", AX + BX_, BY_, BD_, 38, 20), shot("net-6", AX + BX_, 2.0, BD_ * 0.85, 46, 30), shot("one+8", AX + BX_, BY_, BD_ * 0.82, 38, 30)],
 "run": [run("aSocGlow", "start", "s3:desk"), run("aSocWave", "one", "s3:start", 10)]
        + [run(h_, f"{c_}+14", "s3:start", 4) for h_, c_ in [("aHitDisp", "screen"), ("aHitCam", "cam"), ("aHitRf", "net"), ("aHitUfs", "calc")]],
 "labels": [lab("aBack", "背蓋", "Back cover", "amber", "start+4", "start+49", xy=[LBX, LB1]),
            lab("aBoard", "主機板＋電池", "Board + battery", "amber", "start+55", "start+100", xy=[LBX + 52, LB3]),
            lab("aFrame", "中框", "Mid-frame", "amber", "start+106", "s3:start+4", xy=[LBX, LB3])],
 "overlay": []}
DXS, DYS, DDS = float(os.environ.get("DX3", "0")), float(os.environ.get("DY3", "-4.6")), float(os.environ.get("DD3", "62"))
DIE = INFO["D"]["X"]
P["s3"] = {"zoom": [{"to": "office", "at": CC, "dur": 1}],
 "shot": [shot("start", AX + BX_, BY_, BD_ * 0.82, 38, 1), shot("desk+12", DIE + DXS, DYS, DDS, 68, 14), shot("near", DIE + DXS, DYS, DDS * 0.94, 70, 60)],
 "run": [run("dLitCpu", "acct", "s4:start"), run("dLitArt", "art", "s4:start"), run("dLitMdm", "op", "s4:start")]
        + [run(f"dHop{k}", f"near+{3 * (k - 1)}", "s4:start", 6) for k in range(1, 6)],
 "labels": [lab("aScreen", "螢幕模組", "Display module", "amber", "start+10", "start+55", xy=[LBX + 30, LB4]),
            lab("dDie", "晶粒分區（示意）", "Die floor plan", "amber", "acct-2", "acct+43", xy=[540, LDY - 20]),
            lab("dSlc", "共用快取（示意）", "Shared cache", "amber", "near-4", "near+41", xy=[540, LDY - 20])],
 "overlay": [sec("tm-office", "acct-10", "s4:start", "辦公室＝晶粒分區", "示意", y=1141, h=255, t={"acct": "acct", "art": "art", "op": "op", "near": "near", "fast": "fast"})]}

# ═════ 段落 C：s4 書架（SoC 封裝剖面 → PoP 爆炸、逐件標名 → 念到「疊在」時正好疊合 → 讀寫資料一拍一拍）═════
PXS = INFO["P"]["X"]; PEXP = INFO["P"]["EXP"]
for lay_, dy_ in PEXP.items(): move(lay_, T0, "s4:stack-7", 7, dy=dy_)   # 片頭就拆開；念到「疊在」前 7 幀落下（緩起緩停）、念到時剛好疊合   # 片頭就拆開；念到「疊在」前 22 幀開始落下、念到時剛好疊合
CY, CD, CE = float(os.environ.get("CY4", "4.0")), float(os.environ.get("CD4", "49")), float(os.environ.get("CE4", "16"))
RW = [run("pDramGlow", "mem", "stack", 6), run("pMcGlow", "stack+8", "s5:start", 4), run("pDramGlow", "shelf", "s5:start", 6)]   # 念到「書架」記憶體晶粒再亮（拿書）
for k_ in range(8):   # 讀寫交替，每拍 12 幀（跟時脈同步，一拍一拍）
    a_ = 545 - 537 + k_ * 12
    RW.append(run("pRead" if k_ % 2 == 0 else "pWrite", f"stack+{a_}", f"stack+{a_ + 12}", 2))
LC1, LC2, LC3 = [int(v) for v in os.environ.get("LCS", "1060 1060 420").split()]
CY2, CK2 = float(os.environ.get("CY24", "1.45")), float(os.environ.get("CK24", "0.87"))
P["s4"] = {"zoom": [{"to": "shelf", "at": CC, "dur": 1}],
 "shot": [shot("start-2", PXS, CY, CD, CE, 1), shot("stack-11", PXS, CY2, CD * CK2, CE + 6, 12)],   # s4 一開場直接切到 PoP 站（不留空過場）
 "run": RW,
 "labels": [lab("pDram", "記憶體封裝＋邊緣錫球", "Memory package + edge balls", "amber", "start", "stack-11", xy=[540, LC3]),
            lab("pSoc", "主晶片封裝（剖面）", "SoC package, cut view", "amber", "stack-5", "stack+40", xy=[620, LC1]),
            lab("pBump", "凸塊＋填膠（示意）", "Bumps + underfill", "amber", "stack+46", "stack+91", xy=[540, LC1])],
 "overlay": [{"type": "legend", "at": "stack+8", "until": "s5:start-2", "avoid": False, "x": 70, "y": 360, "cols": 2, "colW": 110, "size": 30, "items": [{"text": "讀", "swatch": "readC"}, {"text": "寫", "swatch": "writeC"}]},
             sec("tm-shelf", "mem", "s5:start", "書架＝記憶體疊在主晶片上", "比喻", y=1141, h=255, t={"mem": "mem", "stack": "stack", "shelf": "shelf"})]}

# ═════ 段落 D：s5 大小核（遊戲任務→大核亮紅＋熱點；社群任務→小核亮青、大核熄燈；電池電量條大核降得快、小核降得慢；主管／助理卡）═════
DIEX = INFO["D"]["X"]; TK = INFO["D"]["TASK"]
NEWD = ["dTaskG", "dTaskS", "dHot", "dBigDim", "dPad", "dSwipe", "dBatt", "dGrey"] + [f"dBat{k}" for k in range(5)]
APPEAR = {"dGrey": "s5:start+2", "dBatt": "s5:batt-3", "dPad": "s5:game-4", "dSwipe": "s5:social-4", "dTaskG": "s5:game", "dTaskS": "s5:social", "dHot": "s5:big+2", "dBigDim": "s5:social+12"}
for k in range(5): APPEAR[f"dBat{k}"] = "s5:batt-3"
for lay_ in NEWD: VIS.append(hid(lay_, T0, APPEAR[lay_], 6))
def path_moves(lay_, at0, segs, step=8):   # segs＝[[dz, dx], …]，一段一段加上去（位移相加）
    for j, (dz_, dx_) in enumerate(segs):
        off = {k_: v_ for k_, v_ in (("dz", dz_), ("dx", dx_)) if v_}
        move(lay_, at_off(at0, j * step), FAR, step, **off)
path_moves("dTaskG", "s5:game+4", TK["G"]); VIS.append(hid("dTaskG", "s5:big+2", FAR, 6))        # 遊戲任務：左邊緣→通道→大核中央（16 幀）
path_moves("dTaskS", "s5:social", TK["S"], 4); VIS.append(hid("dTaskS", "s5:social+17", FAR, 4))    # 社群任務：右邊緣→通道→共用快取→上方匯流排→小核（5 幀一段，念到「給小核心」時到）
for lay_ in ("dHot",): VIS.append(hid(lay_, "s5:social+12", FAR, 10))                            # 大核熄燈，熱點退掉
# 電池：大核工作時一下掉兩格，小核工作時很久才掉一格（不標數字）
for k_, at_ in [(0, "s5:big+8"), (1, "s5:big+24"), (2, "s5:aide+20")]: VIS.append(hid(f"dBat{k_}", at_, FAR, 6))
DY5, DD5, DE5 = float(os.environ.get("DY5", "-2.8")), float(os.environ.get("DD5", "56")), float(os.environ.get("DE5", "44"))
LD5 = int(os.environ.get("LD5", "1010"))
P["s5"] = {"zoom": [{"to": "cores", "at": CC, "dur": 1}],
 "shot": [shot("start-2", DIEX, DY5, DD5, DE5, 1), shot("game", DIEX, DY5, DD5 * 0.97, DE5, 60), shot("aide-10", DIEX, DY5, DD5 * 0.95, DE5, 50)],
 "run": [run("dBigHot", "big", "social+12", 6), run("dHotPulse", "big+2", "social+12", 4), run("dLitOn", "small", "s6:start", 6), run("dSwipeFlow", "social", "s6:start", 4),
         run("dTrailG", "game+4", "big+2", 4), run("dTrailS", "social", "social+17", 4), run("dSwScroll", "aide+6", "s6:start", 4)]
        + [run("dBattWarn", a_, at_off(a_, 12), 2) for a_ in ("big+8", "big+24", "aide+20")],
 "labels": [lab("dBig", "大核叢集（示意）", "Big cores: few, large", "amber", "size", "size+45", xy=[540, LD5]),
            lab("dLit", "小核叢集（示意）", "Little cores: many, small", "amber", "social+44", "social+89", xy=[540, LD5]),
            lab("dBatt", "電池（示意）", "Battery", "amber", "size+51", "size+96", xy=[260, 1110])],
 "overlay": [sec("tm-boss", "game", "s6:start-3", "大事找主管，雜事給助理", "比喻", y=1186, h=210, t={"game": "game", "social": "social", "boss": "boss", "aide": "aide"})]}

# ═════ 段落 E：s6 供電與發熱（前半電路圖卡佔滿舞台；後半散熱堆疊剖面：熱由主晶片往外、均溫板工質循環、機殼外熱空氣上升、溫度條上升、念到「降速」時脈錶指針下降）═════
# 第 2 輪：散熱剖面提前到念到「工作中的那一塊」後 36 幀切入（先標「主晶片（熱源）」），念到「發燙」才開始熱擴散；熱色改成正面貼片（深紅→橘→黃，不透明 0.8）
HXS = INFO["H"]["X"]
CUT6 = "work+36"
for k_ in range(6): VIS.append(hid(f"hT{k_}", T0, f"s6:hot+{k_ * 6}", 4))
for k_, a_ in [(5, "s6:slow+14"), (4, "s6:slow+22")]: VIS.append(hid(f"hT{k_}", a_, FAR, 6))   # 降速後熱圖略退
HEAT_AT = [("hHeat0", "hot-6"), ("hHeat1", "hot+4"), ("hHeat2", "hot+8"), ("hHeat3", "hot+12"), ("hHeat4", "hot+18"), ("hHeat5", "hot+24")]
for lay_, a_ in HEAT_AT: VIS.append(hid(lay_, T0, f"s6:{a_}", 8))
for lay_, a_ in [("hHeat5", "slow+12"), ("hHeat4", "slow+18")]: VIS.append(hid(lay_, f"s6:{a_}", FAR, 10))   # 降速後外層先退
LE6, LG6 = [int(v) for v in os.environ.get("LE6S", "1180 1260").split()]
EY, ED, EE = float(os.environ.get("EY6", "4.4")), float(os.environ.get("ED6", "46")), float(os.environ.get("EE6", "8"))
P["s6"] = {"zoom": [{"to": "power", "at": CC, "dur": 1}],
 "shot": [shot("start-2", HXS + 70, 2.0, 30, 10, 1), shot("work+35", HXS, EY, ED, EE, 1), shot("slow-4", HXS, EY - 0.3, ED, EE + 3, 40)],
 "run": [run("hHotSoc", "hot-6", "slow-8", 6), run("hWarmSoc", "slow-8", "s7:start", 10), run("hHotTim", "hot+4", "slow+2", 6), run("hHotSh", "hot+8", "slow+2", 6),
         run("hHotVc", "hot+12", "slow+2", 6), run("hHotFr", "hot+18", "slow", 8), run("hHotCase", "hot+24", "slow", 8),
         run("hVapL", "hot+12", "s7:start", 6), run("hVapR", "hot+12", "s7:start", 6), run("hLiqL", "hot+18", "s7:start", 6), run("hLiqR", "hot+18", "s7:start", 6),
         run("hNeedleDown", "slow-8", None, 14)] + [run(f"hAir{k_}", f"hot+{28 + 3 * k_}", "s7:start", 8) for k_ in range(5)],   # 12-11 全片審片：指針到位與降溫在 s7 淡入前停 ≥0.3 秒
 "labels": [lab("hVc", "主晶片熱→均溫板（示意）", "Chip heat into vapor chamber", "amber", "work+36", "s7:start-3", xy=[540, LE6])],   # 配音後 s6 示意卡收掉到換幕只剩 86 幀，兩張各 ≥1.5 秒放不下 → 併成一張
 "overlay": [sec("tm-circuit", "start-2", CUT6, "電從電池進來，分成好幾路", "示意電路圖", y=330, h=800,
                 t={"in": "in", "split": "split", "low": "split+22", "work": "work", "nf": "work+20"}),
             {"type": "legend", "at": "hot+14", "until": "s7:start-5", "avoid": False, "x": 70, "y": LG6, "cols": 3, "colW": 150, "size": 30,
              "items": [{"text": "熱源", "swatch": "h0"}, {"text": "蒸氣", "swatch": "vapC"}, {"text": "液體", "swatch": "liqC2"}]}]}

# ═════ 段落 F：s7 數據機（方塊電路圖：數據機→射頻收發器→功率放大器→天線，念到才亮；電波同心圓直線往外、越遠越淡；基地台接收燈亮、回傳一道波；通話、上網圖示念到才亮）═════
WXS = INFO["W"]["X"]
for lay_, a_ in [("wIcCall", "s7:call-2"), ("wIcNet", "s7:net-2")]: VIS.append(hid(lay_, T0, a_, 6))
FX7, FY7, FD7 = float(os.environ.get("FX7", "-1.5")), float(os.environ.get("FY7", "5.6")), float(os.environ.get("FD7", "38"))
LF7 = int(os.environ.get("LF7", "1335"))
P["s7"] = {"zoom": [{"to": "modem", "at": CC, "dur": 1}],
 "shot": [shot("start-2", WXS + FX7, FY7, FD7, 6, 1), shot("wave", WXS + FX7, FY7 + 0.3, FD7, 8, 60)],
 "run": [run("wLampOn", "bs", "bs+20", 4), run("wLitMdm", "modem", "s8:start", 6), run("wData", "modem+6", "s8:start", 6), run("wLitRf", "modem+27", "s8:start", 6), run("wLitPa", "modem+57", "s8:start", 6),
         run("wLitAnt", "wave", "s8:start", 6), run("wWave", "wave", "s8:start", 6), run("wLampOn", "wave+26", "s8:start", 4), run("wBack", "wave+30", "s8:start", 6),
         run("wIcons", "call", "s8:start", 6), run("wIconNet", "net", "s8:start", 6)],
 "labels": [lab("wMdm", "數據機（示意）", "Modem (baseband)", "amber", "modem-4", "modem+41", xy=[280, LF7]),
            lab("wRf", "射頻＋功率放大", "RF + power amp", "amber", "modem+47", "modem+92", xy=[300, LF7]),
            lab("wAnt", "天線（示意）", "Antenna", "amber", "modem+98", "s8:start-3", xy=[700, 470])],
 "overlay": [{"type": "legend", "at": "wave+30", "until": "s8:start-2", "avoid": False, "x": 418, "y": LF7 - 10, "cols": 2, "colW": 280, "size": 30, "cut": True,
              "items": [{"text": "上傳（手機→塔）", "swatch": "upC2"}, {"text": "下傳（塔→手機）", "swatch": "downC2"}]},
             sec("tm-note", "modem", "s8:start-2", "", "", x=262, y=316, w=430, h=82, lines=["虛線框：多數整合在主晶片內，", "此處獨立畫出（示意）"], px=28),   # 12-11 全片審片：與 s3 一致
             # G 前加註（F 第 3 輪結構審查）：電波其實四面擴散，畫面只畫朝塔的一段
             sec("tm-note", "wave+30", "s8:start-2", "", "", x=72, y=LF7 - 31, w=270, h=112, lines=["手機電波四面擴散，", "此處只畫朝塔的", "一段（示意）"], px=28)]}

# ═════ 段落 G：s8 聯發科（主晶片抬在主機板上方慢慢轉半圈展示；念到「聯發科」公司卡（國旗＋官方 LOGO＋業務一句）才亮、念完 ≥1 秒才收；念到「設計」晶片表面浮現佈局線條（示意）；念到「手機主晶片」降回主機板焊墊位置、閃一下）═════
MXS = INFO["M"]["X"]; LIFT = INFO["M"]["LIFT"]
for lay_ in ("mChip", "mLay"): move(lay_, "s8:chip-4", FAR, 14, dy=-LIFT)   # 念到「手機主晶片」前 4 幀開始降回焊墊（14 幀）
VIS.append(hid("mLay", T0, "s8:design-2", 10))                              # 佈局線條：念到「設計」才浮現
VIS.append(hid("mHalo", T0, "s8:chip+10", 3)); VIS.append(hid("mHalo", "s8:chip+30", FAR, 6))   # 落定後外框閃一下
GX8, GY8, GD8, GE8 = float(os.environ.get("GX8", "0")), float(os.environ.get("GY8", "-1.12")), float(os.environ.get("GD8", "22")), int(os.environ.get("GE8", "50"))
P["s8"] = {"zoom": [{"to": "mtk", "at": CC, "dur": 1}],
 "shot": [shot("start-2", MXS + GX8, GY8 + 1.2, GD8, GE8, 1), shot("start", MXS + GX8, GY8 + 1.0, GD8 * 0.94, GE8, 60), shot("chip-6", MXS + GX8, GY8, GD8 * 1.04, GE8 + 4, 24)],
 "run": [run("mSpin", "start", "chip-8", ramp=12), run("mFlash", "chip+10", "chip+24", ramp=4)],
 "labels": [],
 "overlay": [{"type": "stamp", "style": "tag", "text": "電路佈局線條（示意，非實際分區）", "at": "design", "until": "s9:start-2", "x": 600, "y": 362, "size": 32, "color": "amber", "cut": True, "avoid": False},   # 晶片會降回主機板（零件在動），不用 3D 標籤
             sec("tm-mtk", "mtk-2", "s9:start", "台灣的聯發科", "公司官網", y=1146, h=250, biz="IC 設計：設計手機主晶片（公司官網）")]}

# ═════ 段落 H：s9 懸念（手機主晶片過熱爆表→時脈降→顯示卡剪影亮起＋問號）、s10 留言（泡泡打字→送出→愛心→翻成下一集卡）、s11 片尾卡 ═════
# s9：前段顯示卡淡淡的（18%）；念到「為什麼」切到全景、右側是深色剪影，念到「顯示卡」才亮起（全不透明＋燈條＋風扇起轉）；念到「訓練大型」溫度計 6 格每 3 幀衝一格、頂端爆表閃紅、熱圈由內往外 6 幀一圈、熱紋往外擴；
#     念到「扛不住」時脈錶指針轉到慢的那側（14 幀）、晶片抖 18 幀。不寫數字、不出現品牌。
HHX = INFO["HH"]["X"]
VIS.append(hid("tmHGpu", T0, "s9:why", 1, o=0.18))       # 前段（只拍主晶片那欄）顯示卡淡淡的在右邊緣
VIS.append(hid("tmHGSil", T0, "s9:why", 1))                # 切到全景時深色剪影出現（蓋住顯示卡正面）
VIS.append(hid("tmHGSil", "s9:gpu-4", FAR, 8))             # 念到「顯示卡」剪影淡出＝顯示卡亮起（燈條亮、風扇起轉）
for k_ in range(6): VIS.append(hid(f"tmHS{k_}", T0, f"s9:train+{3 * k_}", 3))
VIS.append(hid("tmHBoom", T0, "s9:train+18", 3))
for k_ in range(3): VIS.append(hid(f"tmHHeat{k_}", T0, f"s9:train+{4 + 6 * k_}", 6))
for lay_ in ("tmHBoom", "tmHHeat2", "tmHHeat1"): VIS.append(hid(lay_, "s10:start+6", FAR, 16))   # s10 起慢慢退燒（外圈先退）
ZX9, ZY9, ZD9 = float(os.environ.get("ZX9", "-2.7")), float(os.environ.get("ZY9", "5.3")), float(os.environ.get("ZD9", "32"))
HX9, HY9, HD9, HE9 = float(os.environ.get("HX9", "-0.3")), float(os.environ.get("HY9", "5.6")), float(os.environ.get("HD9", "48")), int(os.environ.get("HE9", "4"))
P["s9"] = {"zoom": [{"to": "gpu", "at": CC, "dur": 1}],
 "shot": [shot("start-2", HHX + ZX9, ZY9, ZD9, HE9, 1), shot("start", HHX + ZX9, ZY9, ZD9 * 0.96, HE9, 90),   # 前段只拍手機主晶片這一欄（填滿舞台）
          shot("why", HHX + HX9, HY9, HD9, HE9, 1), shot("why+1", HHX + HX9, HY9, HD9 * 0.95, HE9, 60)],   # 念到「為什麼」切到全景（手機主晶片＋右側顯示卡剪影），再慢慢推近；換幕後才由 s10 的鏡頭把主體移到舞台上半
 "run": [run("tmHChipHot", "train+2", "s10:start+20", 6), run("tmHRipple", "train+6", "s10:start+10", 8), run("tmHFlash", "train+18", "s10:start", 4),
         run("tmHNeedle", "cant", None, 14), run("tmHShake", "cant", "cant+18", 4), run("tmHFan", "gpu", None, 10), run("tmHGLit", "gpu", None, 6)],
 "labels": [lab("tmHChip", "主晶片（示意）", "Phone main chip", "amber", "start", "start+45", xy=[800, 1000]),
            lab("tmHGauge", "時脈（示意）", "Clock speed", "amber", "cant-6", "cant+39", xy=[810, 520]),
            lab("tmHGpu", "顯示卡（示意）", "Graphics card", "amber", "why+12", "s10:start+17", xy=[330, 395])],   # 主控 12-11：s9 念完停留壓回 0.8 秒，標名提早到「為什麼」出現（全景切入、剪影入鏡）以保 ≥1.5 秒
 "overlay": [sec("tm-q", "why+1", "s10:start-5", "", "", x=430, y=1150, w=220, h=220)]}
# s10：鏡頭慢慢推近顯示卡（風扇繼續轉），下方留言卡：念到「手機晶片」泡泡彈出、逐字打字＋游標、打完關鍵字彈跳；念到「完整解說」按送出（紙飛機飛出）＋愛心彈出＋「已傳送」回覆；
#      念到「下一集」整張卡往上翻、翻出「下一集：AI 晶片」卡，念到「AI 晶片」那幾個字彈一下。
CTA_T = {"kw": "kw", "send": "send", "next": "next", "ai": "ai"}
P["s10"] = {"zoom": [{"to": "cta", "at": CC, "dur": 1}],
 "shot": [shot("start+22", HHX + HX9 + 0.4, HY9 - 3.1, HD9 * 0.97, HE9, 120)],   # 12-11：等 s9「顯示卡（示意）」標名收掉（s10:start+6）才開始上移推近；s9 模型下緣約 y 1050，留言卡 y 1100 起，不重疊   # 接 s9 換幕前那一格，整幕慢慢推近顯示卡
 "run": [],
 "labels": [],
 "overlay": [sec("tm-cta", "start-4", "next+5", "留言關鍵字，拿完整解說", "互動", y=1100, h=290, t=CTA_T, half="comment"),   # 前半：留言卡（念到「下一集」往上翻走）
             sec("tm-cta", "next+5", "s11:start+6", "下一集", "預告", y=1100, h=290, t=CTA_T, half="next")]}   # 後半：下一集卡翻進來（同一位置）
scenes[-1]["props"]["endCard"].update({"at": "s10:ai+27", "commentTail": "完整解說", "replyAlign": "center"})   # 回覆置中（H 審查建議）；at 用 cue（ai+27＝s10 念完 1648 後 8 幀）：make-tech／render-chunks 混片尾音只認 <幕>:<cue>±N，不認 end   # 片尾卡提早到念完後 8 幀開始：留言打字（4 字）→送出→回覆都在片尾卡裡跑完

_tp = os.path.join(HERE, "shot_tune.json"); TUNE = json.load(open(_tp)) if os.path.exists(_tp) else {}
for sid_, v_ in P.items():
    for i_, sh_ in enumerate(v_.get("shot", [])):
        t_ = TUNE.get(f"{sid_}#{i_}")
        if t_: sh_["y"], sh_["d"] = t_[0], t_[1]
# s1 慢推：第 2 個鏡頭＝第 1 個鏡頭的位置推近 7%（100 幀緩推，鉤子期間畫面不靜止）
P["s1"]["shot"][1].update(y=P["s1"]["shot"][0]["y"], d=round(P["s1"]["shot"][0]["d"] * 0.93, 3))
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "手機晶片", "PHONE SoC", "16 cm", "1 cm"), lv("soc", "整合", "ALL-IN-ONE", "16 cm", "1 cm"), lv("office", "分區", "FLOOR PLAN", "1 cm", "1 mm"),
          lv("shelf", "疊記憶體", "PoP", "2 cm", "1 mm"), lv("cores", "大小核", "BIG.LITTLE", "1 cm", "1 mm"), lv("power", "供電", "POWER", "8 cm", "1 cm"),
          lv("modem", "數據機", "MODEM", "16 cm", "1 cm"), lv("mtk", "聯發科", "MEDIATEK", "16 cm", "1 cm"), lv("gpu", "顯示卡", "GPU", "30 cm", "1 cm"), lv("cta", "手機晶片", "NEXT", "16 cm", "1 cm"),
          lv("end", "手機晶片", "PHONE SoC", "16 cm", "1 cm")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "IC 種類第 1 集：手機晶片（科技透明圈）", "asOf": "2026/12/11", "stage": "three", "styleVersion": 3,
       "series": {"episode": 1, "prev": {"title": "晶片量產", "mention": "上一集"}, "next": {"title": "AI 晶片"}},
       "_開場": "Andy 12-11 六點：s1 接上一集（IC-9 晶片量產），第一句是提問；第 0 幀剖開的手機＋主晶片發光＋封面大字",
       "channel": {"name": "科技透明圈", "tag": "IC 種類：手機晶片", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指（#96）；本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意圖，非實物比例"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0, "scanLines": 0},
       "cover": {"title": ["一顆晶片憑什麼", "管整支手機？"], "sub": "", "frame": 0}, "sample": False, "scenes": scenes}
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
print(f"念稿字數 {n}｜替身字問題 {bad}｜無聲估計片長 {tot:.1f} 秒（含片尾卡 3.6）｜說話估 {speech:.1f} 秒（段內 {SPEED:.2f} 字／秒）＋換幕 {len(nv) - 1}×{HOLD_SEC + 0.15:.2f}＝含停頓字速 {cps:.2f} 字／秒（v8 目標 4.55–4.85）{'' if 4.55 <= cps <= 4.85 else '  ✖ 不在範圍'}")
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
    print("s1 cue 幀：", {c["id"]: c["frame"] for c in _tl["s1"]["cues"]}, "｜s1 長", _tl["s1"]["durationFrames"], "幀")
    tl_end = max(x["startFrame"] + x["durationFrames"] for x in _tl.values())
    print(f"時間軸總長 {tl_end / 30:.2f} 秒")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
