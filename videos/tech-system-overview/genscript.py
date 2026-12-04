"""tech-system-overview 腳本產生器：python3 videos/tech-system-overview/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
S-01 系統廠總覽（科技透明圈 下游系統廠系列第 1 集）。念稿＝tw-rotation social/tc/queue/20270116_system_overview/script.md（8 幕、262 字，旁白一字不改；本資料夾 script.md 為副本）。
分鏡：storyboard.md。寫法照 tech-upstream/genscript.py（tts 一律套 scripts/three/tts-subst.json 的 tts_of()）。
產生：python3 videos/tech-system-overview/genscript.py → node scripts/three/silent-timeline.mjs tech-system-overview → 再跑一次本檔（cue 來自 timeline.json）。配音後 align 再跑一次本檔。
2D 卡：src/components/three/HudSystem.tsx（sys-*）。
Andy 規則：第 38 條不加運作音效；第 39 條旁白間無聲 ≤1 秒；第 40 條公司卡 ≥1.2 秒×家數＋1.5、念完最後一家後 ≥1 秒才換幕、卡片期間鏡頭不動；lessons 101 畫面不放查證日期；
Andy 12-04：LOGO 照放官方原檔、不放無合作關係聲明、不放比比、英文縮寫只上畫面標籤不進 tts；幕 7 字卡「下一集：AI 伺服器的標準藍圖」（上級 12-04 更正：系統廠為連續系列，片尾預告 S-02）。
念稿含「上」（幕 4「你貼上招牌就能賣」）：旁白一字不改，不擋；配音後人耳複聽（README 風險詞）。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
ASOF = "2026/12/04"
SRC_ODM = "口袋證券學堂、uptogo（ODM、OEM 說明）"
S = [
("s1", "hook", "你的手機、筆電印的是品牌，但組起來的，可能是另一家公司。晶片做好後，是誰把它變成產品？",
 ["你的手機 筆電", "印的是品牌", "但組起來的", "可能是另一家公司", "晶片做好後", "是誰把它變成產品？"],
 ["Your phone and laptop", "carry a brand name,", "but the one who assembled it", "may be another company.", "Once a chip is made,", "who turns it into a product?"],
 [("phone", "手機"), ("brand", "品牌"), ("asm", "組起來"), ("other", "另一家公司"), ("chip", "晶片做好"), ("who", "變成產品")], ["品牌", "另一家公司", "產品"], [SRC_ODM + "；示意，非特定機型"], 0.0),
("s2", "mechanism", "這一關叫系統廠：把晶片、電路板、電池、外殼，組成一台能用的機器。",
 ["這一關叫系統廠", "把晶片 電路板", "電池 外殼", "組成一台能用的機器"], ["This step is the system assembler:", "chips and circuit boards,", "batteries and casings", "become a working machine."],
 [("sys", "系統廠"), ("chip", "晶片"), ("pcb", "電路板"), ("bat", "電池"), ("case", "外殼"), ("mach", "能用的機器")], ["系統廠", "電路板", "組成"], [SRC_ODM + "；示意"], 0.15),
("s3", "mechanism", "分工差在設計圖誰畫。用麵包店來想，設計圖就是配方。",
 ["分工差在", "設計圖誰畫", "用麵包店來想", "設計圖就是配方"], ["The split comes down to", "who draws the design.", "Think of a bakery:", "the design is the recipe."],
 [("draw", "設計圖誰畫"), ("bake", "麵包店"), ("eq", "就是配方")], ["設計圖", "麵包店", "配方"], ["我們的比喻（示意）"], 0.15),
("s4", "mechanism", "第一類，工廠連配方都幫你寫好、烤好，你貼上招牌就能賣；換成筆電，品牌開需求，工廠從設計到組好全包。廣達、仁寶都替筆電品牌做過這類設計代工。",
 ["第一類", "工廠連配方", "都幫你寫好 烤好", "你貼上招牌就能賣", "換成筆電", "品牌開需求", "工廠從設計", "到組好全包", "廣達 仁寶", "都替筆電品牌", "做過這類設計代工"],
 ["Type one:", "the factory even", "writes the recipe and bakes it;", "you just put up your sign and sell.", "For laptops,", "the brand states its needs,", "the factory handles everything", "from design to assembly.", "Quanta and Compal", "have both done this kind of", "design manufacturing for laptop brands."],
 [("one", "第一類"), ("write", "寫好"), ("baked", "烤好"), ("sign", "招牌"), ("nb", "換成筆電"), ("req", "開需求"), ("des", "從設計"), ("full", "全包"), ("qt", "廣達"), ("cp", "仁寶"), ("odm", "設計代工")],
 ["配方", "設計加製造", "廣達"], ["口袋證券學堂、uptogo、數位時代（林百里報導）"], 0.15),
("s5", "mechanism", "第二類，配方是品牌自己的，工廠照著烤；換成手機，品牌自己設計，工廠照圖組裝。鴻海這類大量組裝電子產品的工廠，常被叫做電子製造服務。",
 ["第二類", "配方是品牌自己的", "工廠照著烤", "換成手機", "品牌自己設計", "工廠照圖組裝", "鴻海這類", "大量組裝電子產品的工廠", "常被叫做電子製造服務"],
 ["Type two:", "the recipe belongs to the brand,", "the factory just bakes it.", "For phones,", "the brand designs it,", "the factory assembles to the drawing.", "Factories like Foxconn", "that assemble electronics at scale", "are often called EMS."],
 [("two", "第二類"), ("own", "品牌自己的"), ("bake", "照著烤"), ("ph", "換成手機"), ("des", "自己設計"), ("asm", "照圖組裝"), ("fx", "鴻海"), ("mass", "大量組裝"), ("ems", "電子製造服務")],
 ["照圖組裝", "鴻海", "電子製造服務"], ["uptogo（OEM、EMS 差異）、口袋證券學堂、聯合新聞網"], 0.15),
("s6", "payoff", "自己畫圖、自己掛招牌賣的，叫自有品牌。",
 ["自己畫圖", "自己掛招牌賣的", "叫自有品牌"], ["Those who draw their own design", "and sell under their own sign", "are called own brands."],
 [("draw", "畫圖"), ("sign", "掛招牌"), ("obm", "自有品牌")], ["自有品牌"], ["uptogo、阿里巴巴賣家部落格（OEM／ODM／OBM 差異）"], 0.15),
("s7", "payoff", "AI 伺服器也這樣分工。接下來，就用一櫃 AI 伺服器，從設計圖看到出廠。",
 ["AI 伺服器", "也這樣分工", "接下來", "就用一櫃 AI 伺服器", "從設計圖", "看到出廠"], ["AI servers", "split the work the same way.", "Next,", "we'll follow one rack of AI servers", "from the design", "all the way out the factory door."],
 [("ai", "伺服器"), ("same", "這樣分工"), ("next", "接下來"), ("rack", "一櫃"), ("bp", "從設計圖"), ("ship", "出廠")], ["AI 伺服器", "分工", "出廠"], ["口袋證券學堂（台灣 AI 伺服器供應鏈）"], 0.15),
("s8", "cta", "留言「系統廠」，我把完整解說傳給你。",
 ["留言「系統廠」", "我把完整解說傳給你"], ["Comment \"system assembler\"", "and I'll send you the full notes."],
 [("kw", "系統廠"), ("send", "傳給你")], ["留言", "系統廠"], ["示意"], 0.15),
]
# v7（照 tech-upstream／tech-system-refdesign）：TECH_HOLD 幕間停頓（預設 0.35＝舊版；v7 乙案 0.80，tail≈0.95）、TECH_RAMP 動作／推鏡 ramp（預設 6；v7 12）
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.35"))
RAMP = int(os.environ.get("TECH_RAMP", "6"))
# v7 逐幕鏡頭表：cue 只在換主體時換鏡；hl＝併入同一張卡的高亮跟讀（不換鏡）；co＝公司卡（鏡頭停留要 ≥2.0 秒）。沒列到的 cue＝一般換鏡。
#   依 take3（Andy 12-04 通過）的 timeline 實測：每段鏡頭（非 hl 的 cue 到下一個非 hl 的 cue／幕尾）≥1.5 秒、公司卡 ≥2.0 秒；幕首到第一個換鏡 cue 也要 ≥1.5 秒。
#   s4 公司卡只讓廣達（qt）換鏡、仁寶（cp）同卡高亮；s5 鴻海（fx）為公司卡。
CUE_FLAGS = {
 "s1": {"phone": "hl", "brand": "hl", "asm": "hl", "chip": "hl", "who": "hl"},
 "s2": {"sys": "hl", "pcb": "hl", "bat": "hl", "mach": "hl"},
 "s3": {"draw": "hl", "eq": "hl"},
 "s4": {"one": "hl", "write": "hl", "sign": "hl", "req": "hl", "full": "hl", "qt": "co", "cp": "hl", "odm": "hl"},
 "s5": {"two": "hl", "own": "hl", "bake": "hl", "des": "hl", "asm": "hl", "fx": "co", "mass": "hl", "ems": "hl"},
 "s6": {"draw": "hl", "obm": "hl"},
 "s7": {"ai": "hl", "same": "hl", "rack": "hl", "ship": "hl"},
 "s8": {"kw": "hl", "send": "hl"},
}
def cue_obj(sid, a, b):
    d = {"id": a, "text": b}; fl = CUE_FLAGS.get(sid, {}).get(a)
    if fl == "hl": d["hl"] = True
    if fl == "co": d["co"] = True
    return d
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BANNED = ["下一支", "前一集", "上集", "大廠", "龍頭", "最大", "第一名", "冠軍", "市占", "排名"]   # 上級 12-04 更正：本集拿掉「下一集」（幕 7 字卡預告 S-02）
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？「」]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？「」]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    for b in BANNED: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    assert set(CUE_FLAGS.get(sid, {})) <= {c[0] for c in cues}, ("CUE_FLAGS 有不存在的 cue", sid)
    assert not re.search(r"ODM|OEM|EMS|OBM", nar), ("英文縮寫不進旁白", sid)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    hold = HOLD_SEC   # v6＝0.35（第 47 條）；v7 TECH_HOLD=0.80（12-04 乙案，tail≈0.95）
    dur = round(0.2 + head + nch / 4.6 + hold, 1)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [cue_obj(sid, a, b) for a, b in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = hold
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "系統廠總覽", "title": "誰把它組成產品？", "size": 110, "top": 272}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["系統廠總覽", "設計加製造｜照圖組裝｜自有品牌"], "comment": "系統廠", "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-upstream）═════
FAR = "s9:start+400"
T0 = "s1:start-40"
def run(i, at, until=None, ramp=6, **kw):
    d = {"id": i, "at": at, "ramp": max(1, round(ramp * RAMP / 6))}   # TECH_RAMP 等比放大
    if until: d["until"] = until
    d.update(kw); return d
def lab(part, text, en, color, at, until, xy=None, **kw):
    d = {"part": part, "text": text, "en": en, "color": color, "at": at, "until": until, "cut": True}
    if xy: d["xy"] = xy
    d.update(kw); return d
YAW = [0.0]
def shot(at, x, y, d, elev, dur=30, yaw=None):
    if dur > 1: dur = max(dur, RAMP)   # 推鏡最短 TECH_RAMP 幀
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
DONE = set()
def vis(lay, wins, dur=3):
    assert lay in ALL_LAYERS, lay
    DONE.add(lay)
    prev = T0
    for a, b in wins:
        if a != T0: VIS.append(hid(lay, prev, a, dur))
        prev = b
    if prev != FAR: VIS.append(hid(lay, prev, FAR, dur))
def fall(lay, at, dy=3.0, dur=14, bounce=0.05):   # 從上方落下（重力），出現前看不到
    VIS.append({"layer": lay, "at": T0, "until": at, "dur": dur, "dy": dy, "fallIn": True, "bounce": bounce, "opacity": 0})
def rise(lay, at, dur=12):   # 名牌立牌原地淡入（不從地板下升起，避免穿過地面）
    VIS.append({"layer": lay, "at": T0, "until": at, "dur": dur, "opacity": 0})
def drop(lay, at, end, dy=3.0, dur=14, bounce=0.05):
    vis(lay, [(at, end)], 1); fall(lay, at, dy, dur, bounce)
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def W(k): return f"s{k}:voice-6"
def card(sid, kind, at, until, title, tag, t=None, **kw):
    return sec(kind, at if ":" in at else f"{sid}:{at}", until if ":" in until else f"{sid}:{until}", title, tag, t, cut=True, **kw)

X = INFO
H0, SX, KX, JX, LX, MX, OX, RX = X["H0"], X["SX"], X["KX"], X["JX"], X["LX"], X["MX"], X["OX"], X["RX"]
# 12-04 r2 換站：各站在世界座標相鄰（H｜S｜K｜L｜J｜M｜O｜R 由左到右），換站＝鏡頭往右滑推 TR 幀；新站在滑推開始就淡入、舊站到最後 6 幀才淡出（兩站同時在畫面 ≥12 幀）
TR = 18
def off(a, k):
    m = re.match(r"(s\d+:[a-z0-9]+?)([+-]\d+)?$", a); return f"{m.group(1)}{int(m.group(2) or 0) + k:+d}"
T_HS, T_SK, T_KL, T_LJ, T_JM, T_MO, T_OR = "s2:start+0", "s3:start+0", "s4:nb-6", "s5:start+0", "s5:ph-6", "s6:start+0", "s7:start+0"
def out(t): return off(t, TR - 6)
HT, ST, KT, LB, MB, OT, RB, RH = X["HT"], X["ST"], X["KT"], X["LB"], X["MB"], X["OT"], X["RB"], X["RH"]

# ── 站 H（s1）：手機背蓋與筆電鍵盤面掀開，露出內部與工廠色（藍）名牌座；晶片浮起 ──
vis("hLapLit", [("s1:start+27", out(T_HS))])
VIS.append(mv("hPhCover", "s1:other-4", FAR, 16, dz=1.2, dy=0.5, opacity=0.18)); VIS.append(mv("hPhBadge", "s1:other-4", FAR, 16, dz=1.2, dy=0.5, opacity=0.18))
VIS.append(mv("hLapTop", "s1:other", FAR, 18, dy=1.8, opacity=0.15)); VIS.append(mv("hLapBadge", "s1:other", FAR, 18, dy=1.8, opacity=0.15))
VIS.append(mv("hChip", "s1:chip-2", FAR, 20, dy=0.9))
for l in ["hPhone", "hPhCover", "hPhIn", "hPhBadge", "hPhFac"]: vis(l, [(T0, "s1:chip-10")], 8)   # 晶片特寫前手機淡出（鏡頭推近筆電）
# ── 站 S（s2）：招牌落下；主機板→晶片→電池→鍵盤面＋螢幕依序落下；螢幕亮起 ──
SO = out(T_SK)
drop("sSign", "s2:sys-8", SO, 2.0, 14)
drop("sPcb", "s2:sys+6", SO, 2.0, 12); drop("sChip", "s2:chip-6", SO, 2.0, 12); drop("sBat", "s2:bat-6", SO, 2.0, 12)
drop("sDeck", "s2:case-6", SO, 1.2, 12); vis("sLit", [("s2:mach-2", SO)])   # 12-04 r2：螢幕上蓋併入鍵盤面那一層，一起落下
# ── 站 K（s3、s4 前半、s5 前半）──
KO = out(T_KL)
KWIN = [(T_SK, KO)]
vis("kBp", [(T_SK, W(4))]); vis("kEq", [("s3:eq-4", W(4))])
vis("kRecO", [("s3:bake+4", W(4))]); fall("kRecO", "s3:bake+4", 1.5, 12)
vis("kBread", [("s3:bake+8", W(4)), ("s4:baked-4", KO)])
vis("kRecB", [(W(4), KO)]); vis("kArmF", [(W(4), KO)]); vis("kArmC", [(W(4), KO)])
for i in range(4):
    a = f"s4:one+{i * 15}"; b = f"s4:one+{i * 15 + 13}"; dz = round(-0.27 + 0.22 * i, 3)
    VIS.append(mv("kArmF", a, b, 4, dz=dz)); VIS.append(mv("kArmC", a, b, 4, dz=dz)); VIS.append(mv("kArmC", f"s4:one+{i * 15 + 3}", f"s4:one+{i * 15 + 11}", 6, dx=1.0))
    vis(f"kInk{i}", [(f"s4:one+{i * 15 + 10}", KO)], 2)
vis("kPen", []); vis("kBread2", [])
vis("kSign", [("s4:sign-6", KO)]); fall("kSign", "s4:sign-6", 1.6, 12, 0.04)
VIS.append({"layer": "kSign", "at": "s4:sign+6", "until": "s4:sign+8", "dur": 2, "dx": 0.14, "spring": {"tau": 9, "period": 16}})   # 掛上後左右微晃兩下停住
# ── 站 J（s5 前半，麵包店複本）：品牌配方卡、品牌筆架、麵包、招牌 ──
JO = out(T_JM)
JWIN = [(T_LJ, JO)]
for l in ["jBp", "jEq", "jRecB", "jArmF", "jArmC", "jBread", "jInk0", "jInk1", "jInk2", "jInk3"]: vis(l, [])
vis("jRecO", [(T_LJ, JO)]); vis("jSign", [(T_LJ, JO)])
vis("jPen", [("s5:own-4", JO)]); fall("jPen", "s5:own-4", 1.5, 12)
vis("jBread2", [("s5:bake-2", JO)])
# ── 站 L（s4 後半）──
LO = out(T_LJ)
LWIN = [(T_KL, LO)]
VIS.append(mv("lReq", "s4:req+4", FAR, 26, dx=4.0))
drop("lBp", "s4:des-6", LO, 2.0, 12)
drop("lAsm1", "s4:des+6", LO, 1.5, 10); drop("lAsm2", "s4:des+16", LO, 1.5, 10); drop("lAsm3", "s4:des+26", LO, 1.5, 10)
drop("lLap", "s4:full-8", LO, 1.5, 10); drop("lLit", "s4:full-8", LO, 1.5, 10); drop("lBadge", "s4:full+2", LO, 1.0, 10)
vis("lSignQ", [("s4:qt-8", LO)]); rise("lSignQ", "s4:qt-8"); vis("lSignC", [("s4:cp-8", LO)]); rise("lSignC", "s4:cp-8")
def press(lay, at, n=8):   # 組裝站工作頭：零件落定後下壓再抬起（夾取／鎖附）
    VIS.append(mv(lay, at, off(at, n), 5, dy=-0.45))
for k, c in ((1, "s4:des+16"), (1, "s4:des+26"), (1, "s4:des+36"), (2, "s4:full+12")): press(f"lHd{k}", c)
# ── 站 M（s5 後半）──
MO_ = out(T_MO)
MWIN = [(T_JM, MO_)]
drop("mBp", "s5:des-6", MO_, 2.0, 12)
# 12-04 r2：同一台機身逐站累積——①主機板 →②中框到位→螢幕貼上 →③翻面機身到位→背蓋蓋上 →④裝箱（每一步都等前一件落定）
drop("mBoard", "s5:asm-10", MO_, 1.2, 10); drop("mBody2", "s5:asm-2", MO_, 1.2, 10); drop("mScreen", "s5:asm+10", MO_, 1.2, 10)
drop("mBody3", "s5:asm+18", MO_, 1.2, 10); drop("mBack", "s5:asm+30", MO_, 1.2, 10); drop("mBox", "s5:asm+42", MO_, 1.2, 10)
for k, c in ((1, "s5:asm+2"), (2, "s5:asm+22"), (3, "s5:asm+42")): press(f"mHd{k}", c)
vis("mSignF", [("s5:fx-8", MO_)]); rise("mSignF", "s5:fx-8")
# ── 站 O（s6）──
OO = out(T_OR)
OWIN = [(T_MO, OO)]
drop("oLoaf", "s6:draw+16", OO, 1.0, 10); drop("oSign", "s6:sign-6", OO, 1.6, 12, 0.04)
VIS.append({"layer": "oSign", "at": "s6:sign+6", "until": "s6:sign+8", "dur": 2, "dx": 0.12, "spring": {"tau": 9, "period": 16}})
# ── 站 R（s7、s8、片尾）──
RWIN = [(off(T_OR, 9), FAR)]
vis("rBp", [("s7:bp-12", FAR)]); VIS.append({"layer": "rBp", "at": T0, "until": "s7:bp-12", "dur": 30, "dy": 5.0, "opacity": 0})
vis("rJack", [("s7:ship-16", FAR)]); VIS.append({"layer": "rJack", "at": T0, "until": "s7:ship-16", "dur": 22, "dx": 9.0, "opacity": 0})
STA = {"h": [(T0, out(T_HS))], "s": [(T_HS, SO)], "k": KWIN, "j": JWIN, "l": LWIN, "m": MWIN, "o": OWIN, "r": RWIN}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if l in DONE or not re.match(rf"^{pre}[A-Z]", l): continue
        vis(l, wins, 6)   # 12-04 r2：換站淡入淡出 6 幀（搭配滑推，兩站重疊）

# ═════ 各幕 ═════
P = {}
P["s1"] = {"zoom": [{"to": "show", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", H0 - 0.6, HT + 0.8, 30, 40, 1, yaw=0.0), shot("start+15", H0 - 0.6, HT + 0.8, 26, 26, 90), shot("other-12", H0 - 0.6, HT + 0.7, 18, 22, 24), shot("chip-8", H0 + 1.0, HT + 0.4, 10, 34, 24)],
 "shift": VIS,
 "run": [run("hLitGlow", "start+27", "s2:start", 6), run("hChipGlow", "chip", "s2:start", 6)],
 "labels": [],
 "overlay": [card("s1", "sys-hook", "start", nxt("s1"), "系統廠總覽", "示意，非特定機型", {"phone": "phone", "brand": "brand", "other": "other", "who": "who"})]}
P["s2"] = {"zoom": [{"to": "bench", "at": "start-8", "dur": 1}],
 "shot": [shot("start", SX, ST + 0.6, 14, 56, TR), shot("sys", SX, ST + 0.6, 14, 56, 18), shot("case-16", SX, ST + 0.9, 16, 22, 24)],
 "run": [run("sLitGlow", "mach-2", "s3:start", 6)],
 "labels": [lab("sChip", "晶片", "Chip", "blue", "chip+2", "case-8", xy=[220, 640]), lab("sPcb", "電路板", "Circuit board", "blue", "pcb", "case-12", xy=[860, 560]),
            lab("sDeck", "外殼", "Casing", "blue", "case+4", "end", xy=[920, 930])],
 "overlay": [card("s2", "sys-sys", C, nxt("s2"), "系統廠＝把零件組成一台機器", "示意", {"sys": "sys", "chip": "chip", "pcb": "pcb", "bat": "bat", "case": "case", "mach": "mach"})]}
P["s3"] = {"zoom": [{"to": "bakery", "at": CC, "dur": 1}],
 "shot": [shot("start", KX - 2.6, KT + 0.6, 12, 40, TR), shot("bake-6", KX - 0.4, KT + 1.6, 26, 26, 24), shot("eq-6", KX - 0.7, KT + 1.0, 16, 30, 24)],
 "run": [run("kEqGlow", "eq", "s4:start", 6)],
 "labels": [lab("kBp", "設計圖", "Design", "blue", "draw", "bake-8", xy=[300, 440]), lab("kRecO", "配方", "Recipe", "amber", "bake+10", "end", xy=[820, 420])],
 "overlay": [card("s3", "sys-eq", C, nxt("s3"), "設計圖＝配方", "我們的比喻（示意）", {"draw": "draw", "bake": "bake", "eq": "eq"})]}
P["s4"] = {"zoom": [{"to": "bakery", "at": CC, "dur": 1}, {"to": "line", "at": "nb-6", "dur": 1}],
 "shot": [shot("start", KX - 0.6, KT + 0.8, 16, 36, 18), shot("baked-6", KX + 1.0, KT + 1.2, 26, 24, 20), shot("sign-16", KX - 3.0, 5.0, 26, 14, 18),
          shot("nb-6", LX - 4.0, LB + 1.2, 40, 26, TR), shot("des-4", LX, LB + 2.0, 46, 22, 30)],
 "run": [run("kOvenGlow", "write", "nb", 6), run("lBelt", "nb-6", "s5:start", 6), run("lRoll", "nb-6", "s5:start", 6), run("lLitGlow", "full-8", "s5:start", 6)],
 "labels": [lab("kRecB", "工廠寫配方", "Factory's recipe", "blue", "write-10", "sign-12", xy=[300, 440]), lab("kSign", "品牌掛招牌", "Brand's sign", "amber", "sign+8", "nb-8", xy=[780, 440]),
            lab("lReq", "品牌開需求", "Brand's needs", "amber", "req", "qt-10", xy=[300, 440]), lab("lBp", "工廠做設計", "Factory designs", "blue", "des", "qt-10", xy=[780, 440])],
 "overlay": [card("s4", "sys-one", C, "nb-6", "第一類：工廠連配方都寫好", "我們的比喻（示意）", {"write": "write", "baked": "baked", "sign": "sign"}),
             card("s4", "sys-flow", "nb-6", "qt-26", "品牌開需求→工廠全包", "示意", {"req": "req", "des": "des", "asm": "full-14", "full": "full"},
                  steps=[{"t": "需求", "who": "b", "cue": "req"}, {"t": "設計", "who": "f", "cue": "des"}, {"t": "組裝", "who": "f", "cue": "asm"}], bracket=[1, 2, "full"]),
             card("s4", "sys-co", "qt-24", nxt("s4"), "設計代工", "公司說法、媒體報導", {"qt": "qt", "cp": "cp"}, big="設計加製造", tags=["ODM 原廠設計製造"],
                  cos=[{"id": "quanta", "n": "廣達", "cue": "qt"}, {"id": "compal", "n": "仁寶", "cue": "cp"}])]}
P["s5"] = {"zoom": [{"to": "bakery", "at": CC, "dur": 1}, {"to": "line", "at": "ph-6", "dur": 1}],
 "shot": [shot("start", JX + 1.6, KT + 1.2, 22, 26, TR), shot("ph-6", MX - 1.0, MB + 1.6, 30, 30, TR), shot("des+4", MX - 0.5, MB + 2.0, 30, 30, 24)],
 "run": [run("jOvenGlow", "bake-6", "ph", 6), run("mBelt", "ph-6", "s6:start", 6), run("mRoll", "ph-6", "s6:start", 6)],
 "labels": [lab("jRecO", "品牌寫配方", "Brand's own recipe", "amber", "own", "ph-8", xy=[820, 420]), lab("mBp", "品牌的設計圖", "Brand's design", "amber", "des", "end", xy=[260, 420]),
            lab("mBack", "工廠照圖組裝", "Factory assembles", "blue", "asm", "end", xy=[780, 960])],
 "overlay": [card("s5", "sys-two", C, "ph-6", "第二類：配方是品牌的", "我們的比喻（示意）", {"own": "own", "bake": "bake"}),
             card("s5", "sys-flow", "ph-6", "fx-26", "品牌自己設計→工廠照圖組裝", "示意", {"des": "des", "asm": "asm", "box": "asm+42"},
                  steps=[{"t": "設計", "who": "b", "cue": "des"}, {"t": "照圖組裝", "who": "f", "cue": "asm"}, {"t": "裝箱", "who": "f", "cue": "box"}]),
             card("s5", "sys-co", "fx-24", nxt("s5"), "電子製造服務", "公司說法、媒體報導", {"fx": "fx"}, big="照圖組裝", tags=["EMS 電子製造服務", "OEM 代工生產"],
                  cos=[{"id": "foxconn", "n": "鴻海", "cue": "fx"}])]}
P["s6"] = {"zoom": [{"to": "shop", "at": CC, "dur": 1}],
 "shot": [shot("start", OX - 1.5, 4.0, 34, 22, TR), shot("sign-14", OX - 0.5, 5.0, 30, 14, 24)],
 "run": [run("oOvenGlow", "draw+6", "s7:start", 6)],
 "labels": [],
 "overlay": [card("s6", "sys-obm", C, nxt("s6"), "自己畫圖、自己掛招牌", "示意", {"draw": "draw", "sign": "sign", "obm": "obm"})]}
P["s7"] = {"zoom": [{"to": "rack", "at": CC, "dur": 1}],
 "shot": [shot("start", RX, RB + RH / 2, 70, 16, TR), shot("rack-6", RX, RB + RH / 2, 56, 14, 30), shot("bp-10", RX - 1.5, RB + 11, 46, 24, 24), shot("ship-26", RX + 1.5, RB + RH / 2, 62, 16, 18)],
 "run": [run("rLed", "same", "s8:start", 8), run("rPw", "same", FAR, 8)],
 "labels": [lab("rBp", "設計圖", "Design", "blue", "bp+14", "end", xy=[260, 420]), lab("rPal", "出廠", "Shipping out", "blue", "ship-4", "end", xy=[860, 640])],
 "overlay": [card("s7", "sys-next", C, nxt("s7"), "下一集：AI 伺服器的標準藍圖", "示意", {"ai": "ai", "same": "same", "bp": "bp", "ship": "ship"})]}
P["s8"] = {"zoom": [{"to": "rack", "at": CC, "dur": 1}],
 "shot": [shot("start", RX + 1.5, RB + RH / 2, 62, 16, 18), shot("kw", RX + 1.5, RB + RH / 2, 72, 16, 60)],
 "run": [run("rLedSlow", "start", FAR, 8)],
 "labels": [],
 "overlay": [card("s8", "sys-cta", C, "end", "留言拿完整解說", "", {"kw": "kw", "send": "send"})]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])

# ── 鏡頭高度與距離：由 rect-probe 調校（主素材框落在 y≈380–1060），數值見 README ──
SHOT_R2 = {"s2#0": [SX - 0.3, 3.0, 13], "s2#1": [SX - 0.3, 3.0, 13], "s2#2": [SX, 3.6, 25], "s5#1": [MX - 0.4, 3.6, 50], "s5#2": [MX - 0.4, 3.6, 50], "s7#1": [RX, 7.9, 84]}   # 12-04 r2 重調（s2 主機板近景、s5 加寬的手機線、s7 機櫃近一點看托盤面板）
SHOT_TUNE = {"s1#0": [0.15, 2.99, 25.65], "s1#1": [0.13, 2.76, 25.31], "s1#2": [0.13, 2.7, 25.28], "s1#3": [1.8, 2.9, 25.04], "s2#0": [40, 3.9, 27], "s2#1": [40, 3.6, 25], "s2#2": [40, 3.6, 25], "s3#0": [77.4, 1.66, 13.38], "s3#1": [80.57, 2.48, 33.64], "s3#2": [80.58, 2.35, 33.67], "s4#0": [79.4, 3.47, 14.87], "s4#1": [81.6, 2.93, 26.79], "s4#2": [79.93, 4.33, 37.26], "s4#3": [115.19, 3.78, 32.6], "s4#4": [120.42, 3.79, 40.67], "s5#0": [79.83, 4.75, 37.43], "s5#1": [159.54, 3.4, 40.81], "s5#2": [159.54, 3.4, 40.81], "s6#0": [199.79, 1.98, 45.71], "s6#1": [199.76, 2.58, 45.29], "s7#0": [236.68, 7.93, 102.99], "s7#1": [236.68, 7.92, 102.7], "s7#2": [236.71, 7.97, 102.88], "s7#3": [237.15, 7.93, 103.02], "s8#0": [237.15, 7.93, 103.02], "s8#1": [237.15, 7.93, 102.92]}
# 12-04 r2：站位改成相鄰，調校值的 x 以「舊站中心」換算到新站（s5#0 換到麵包店複本 J）；s2、s5 改了鏡頭格，另列
OLD = {"s1": 0, "s2": 40, "s3": 80, "s4": 80, "s5": 80, "s6": 200, "s7": 240, "s8": 240}
NEW = {"s1": H0, "s2": SX, "s3": KX, "s4": KX, "s5": JX, "s6": OX, "s7": RX, "s8": RX}
SHOT_TUNE.update({"s4#3": [115.19, 3.78, 32.6], "s4#4": [120.42, 3.79, 40.67]})
for k in list(SHOT_TUNE):
    sid, i = k.split("#"); x, y, d = SHOT_TUNE[k]
    if sid == "s4" and i in ("3", "4"): x = x - 120 + LX
    else: x = x - OLD[sid] + NEW[sid]
    SHOT_TUNE[k] = [round(x, 2), y, d]
SHOT_TUNE.update(SHOT_R2)
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE: o["x"], o["y"], o["d"] = SHOT_TUNE[k]
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("show", "手機、筆電（示意）", "PHONE & LAPTOP", "30 cm", "5 cm"), lv("bench", "系統廠工作台（示意）", "SYSTEM ASSEMBLY", "30 cm", "5 cm"),
          lv("bakery", "麵包店（我們的比喻）", "BAKERY ANALOGY", "1 m", "20 cm"), lv("line", "組裝線（示意）", "ASSEMBLY LINE", "3 m", "50 cm"),
          lv("shop", "自有品牌（示意）", "OWN BRAND", "1 m", "20 cm"), lv("rack", "AI 伺服器機櫃（示意）", "AI SERVER RACK", "2 m", "50 cm")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-system-overview", "seriesFirst": True, "_開場豁免": "S-01 是系統廠系列第 1 集（總覽片，lessons #103／#104）：獨立開場、全片不出現「前一集／上集」；仍保留 3 秒內問句鉤子。片尾幕 7 字卡預告 S-02（上級 12-04 更正）。",
       "title": "系統廠總覽：誰把晶片組成產品（科技透明圈）", "asOf": ASOF, "styleVersion": 3, "stage": "three",
       "channel": {"name": "科技透明圈", "tag": "下游：系統廠", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指第三版（tech-andy-fixes 第 34 條）；第 43 條 API 配音由 tts-gate-take.sh"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意，非特定廠牌實機"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["誰把晶片", "組成產品？"], "sub": "設計加製造・照圖組裝・自有品牌", "frame": 40}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
for s in scenes:
    t = s.get("tts") or ""
    for r in SUBST:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z]|[A-Z]{2}", t): bad.append((s["id"], "數字或英文（大寫字母要拆開念）"))
# 畫面字卡禁用字掃描（卡片標題、大字、標籤、3D 標籤、片尾卡）
txt = json.dumps([[s["props"].get("overlay", []), s["props"].get("labels", []), s["props"].get("hook"), s["props"].get("endCard")] for s in scenes], ensure_ascii=False)
txt += open(os.path.join(HERE, "..", "..", "src", "components", "three", "HudSystem.tsx")).read().split("export const SystemSection")[0].split("import { LogoSvg")[1]
for b in BANNED:
    if b in txt: bad.append(("畫面禁用字", b))
n = sum(len(re.sub(r"[，。？！、；：「」\s]", "", s.get("narration") or "")) for s in scenes)
tot = sum(s["durationSec"] for s in scenes)
print("念稿字數", n, "問題", bad, "無聲估計片長", round(tot, 1), "秒")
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
    # 第 40 條：公司卡全亮秒數（扣進場 10 幀）、念完最後一家到換幕
    for sid, need, last in (("s4", 1.2 * 2 + 1.5, "cp"), ("s5", max(3.5, 1.2 + 1.5), "fx")):
        co = next(o for o in P[sid]["overlay"] if o["kind"] == "sys-co")
        full = (fr(sid, co["until"]) - fr(sid, co["at"]) - 10) / 30; tail = (fr(sid, "end") - fr(sid, last)) / 30
        print(f"公司卡 {sid}：全亮 {full:.2f} 秒（需 ≥{need:.1f}）、念完最後一家到幕尾 {tail:.2f} 秒（需 ≥1.0）", "OK" if full >= need and tail >= 1.0 else "不足")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
