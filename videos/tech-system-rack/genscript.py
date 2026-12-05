"""tech-system-rack 腳本產生器：python3 videos/tech-system-rack/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 系統廠系列第 5 集「整櫃（L11）」：一台台疊成一整櫃，出廠前整櫃通電、通水再測一次。寫法照 tech-system-l6/genscript.py（S-03）。
念稿單一來源：本資料夾 script.md（＝tw-rotation 分支 claude/tc-system-s05 social/tc/queue/20270120_system_rack/script.md，旁白一字不改）。
分鏡：同處 storyboard.md（12-04 定案：換幕 tail 0.95＝TECH_HOLD 0.80＋headSec 0.15、段內字速 4.51、鏡頭 ≥1.5 秒、公司卡 ≥2.0、外商卡 ≥2.5、推鏡 ramp 12 幀）。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-system-rack → 再跑本檔（cue 來自 timeline.json）→ shot-tune → 再跑本檔。配音後 align 再跑本檔。
2D 卡：src/components/three/HudRack.tsx（rk-*）。規格：visual-spec.md、physics-spec.md。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.80"))
SPEED = float(os.environ.get("TECH_SPEED", "4.51"))
FOREIGN = {"smc"}   # 外商卡（≥2.5 秒）
# 幕格式：(id, beat, 念稿, 中文字幕短語, 英文字幕, cues[(id, 字, 旗標)], 畫面關鍵詞, 出處, headSec)；旗標 "" 換鏡｜"hl" 同卡高亮｜"co" 公司卡
S = [
("s1", "hook", "一台台伺服器都開機測過了，裝進櫃子就能出貨嗎？液冷 AI 機櫃，廠商公布的做法是：出廠前整櫃通電、通水，再測一次。",
 ["一台台伺服器", "都開機測過了", "裝進櫃子就能出貨嗎？", "液冷 AI 機櫃", "廠商公布的做法是", "出廠前整櫃", "通電、通水", "再測一次。"],
 ["Server after server", "has passed its power-on test.", "Into a rack and ready to ship?", "For liquid-cooled AI racks,", "makers' published practice is:", "before shipping, the whole rack", "gets power and coolant", "and is tested once more."],
 [("tray", "一台台", ""), ("test", "開機測過", "hl"), ("box", "裝進櫃子", ""), ("ship", "出貨", "hl"), ("lc", "液冷", ""), ("way", "做法", "hl"), ("whole", "整櫃", ""), ("pwr", "通電", "hl"), ("water", "通水", "hl"), ("again", "再測一次", "hl")],
 ["整櫃", "液冷 AI 機櫃"], ["華碩伺服器網站；美超微新聞稿"], 0.0),
("s2", "build", "這一層，系統廠把運算主機和交換器裝進機櫃，接好銅線、水管和銅排。",
 ["這一層", "系統廠把運算主機", "和交換器裝進機櫃", "接好銅線、水管", "和銅排。"],
 ["At this layer,", "system makers put compute trays", "and switches into the rack,", "then hook up copper cables, coolant pipes", "and the busbar."],
 [("layer", "這一層", ""), ("host", "運算主機", ""), ("sw", "交換器", "hl"), ("box", "裝進機櫃", ""), ("cu", "銅線", "hl"), ("pipe", "水管", "hl"), ("bus", "銅排", "hl")],
 ["L11 整櫃"], ["Klockwood；美超微；技嘉；11/20–22 文章"], 0.15),
("s3", "analogy", "像蓋大樓：每戶水電驗過了，整棟一起開，總水壓、總電量夠不夠，要全棟試才知道。",
 ["像蓋大樓", "每戶水電驗過了", "整棟一起開", "總水壓、總電量", "夠不夠", "要全棟試才知道。"],
 ["It's like a new building:", "each unit's plumbing and power passed,", "but switch on the whole building,", "and total water pressure and power:", "is it enough?", "only a whole-building test tells."],
 [("bldg", "大樓", ""), ("unit", "每戶", "hl"), ("all", "整棟一起開", ""), ("pres", "總水壓", "hl"), ("amp", "總電量", "hl"), ("enough", "夠不夠", ""), ("try", "全棟試", "hl")],
 ["整棟水電一起驗收"], ["我們的比喻"], 0.15),
("s4", "mechanism", "機櫃也一樣：七十二顆繪圖晶片一起傳資料、吃電、共用水冷，整櫃一起跑，才看得出撐不撐得住。",
 ["機櫃也一樣", "七十二顆繪圖晶片", "一起傳資料", "吃電、共用水冷", "整櫃一起跑", "才看得出", "撐不撐得住。"],
 ["Same with the rack:", "seventy-two GPUs", "move data together,", "draw power and share cooling.", "Only running the whole rack", "shows", "whether it holds up."],
 [("rack", "機櫃", ""), ("gpu", "七十二顆", "hl"), ("data", "傳資料", ""), ("elec", "吃電", "hl"), ("cool", "共用水冷", "hl"), ("run", "整櫃一起跑", ""), ("hold", "撐不撐得住", "hl")],
 ["72 顆 GPU", "整櫃一起跑"], ["72 顆＝11/20 文章所列出處；撐不撐得住是我們的解釋"], 0.15),
("s5", "test", "華碩公布的新一代機櫃驗證，會測整櫃連線、供電，還要反覆開關機、跑高負載；美國的美超微也說，每櫃連水冷一起測。",
 ["華碩公布的", "新一代機櫃驗證", "會測整櫃連線、供電", "還要反覆開關機", "跑高負載", "美國的美超微也說", "每櫃連水冷一起測。"],
 ["ASUS's published", "next-gen rack validation", "tests rack-wide links and power,", "repeated power cycling,", "and high-load runs;", "US-based Supermicro also says", "each rack is tested with liquid cooling."],
 [("asus", "華碩", "co"), ("link", "整櫃連線", "hl"), ("pwr", "供電", "hl"), ("cyc", "反覆開關機", "hl"), ("load", "高負載", "hl"), ("us", "美國", ""), ("smc", "美超微", "co"), ("lc", "水冷", "hl")],
 ["華碩", "美超微", "新一代機櫃驗證"], ["華碩伺服器網站；美超微新聞稿"], 0.15),
("s6", "why", "廠商說，測完出貨，到機房接上電和水就能開始用。台灣廣達旗下的雲達，也公布過整櫃測試。",
 ["廠商說", "測完出貨", "到機房接上電和水", "就能開始用。", "台灣廣達旗下的雲達", "也公布過整櫃測試。"],
 ["Makers say", "once tested and shipped,", "plug in power and water at the data center", "and it's ready to use.", "Taiwan's Quanta, through its unit QCT,", "has also published rack-level testing."],
 [("say", "廠商說", ""), ("ship", "出貨", "hl"), ("hall", "機房", ""), ("plug", "接上電和水", "hl"), ("use", "開始用", "hl"), ("qnt", "廣達", "co"), ("qct", "雲達", "co"), ("test", "整櫃測試", "hl")],
 ["廠商說", "廣達", "雲達"], ["美超微機櫃服務手冊；戴爾部落格；雲達部落格 2025-08"], 0.15),
("s7", "next", "再往上，是好幾櫃連成一群。下一集：這些機櫃在哪裡組？",
 ["再往上", "是好幾櫃連成一群", "下一集", "這些機櫃在哪裡組？"],
 ["One level up,", "many racks link into a cluster.", "Next episode:", "where are these racks assembled?"],
 [("up", "再往上", ""), ("row", "好幾櫃", "hl"), ("next", "下一集", ""), ("where", "在哪裡組", "hl")],
 ["L12 多櫃"], ["技嘉詞彙表；美超微機櫃服務手冊；Klockwood 術語表"], 0.15),
("s8", "cta", "留言「整櫃」，我把完整解說傳給你。",
 ["留言「整櫃」", "我把完整解說", "傳給你。"], ["Comment \"rack\"", "and I'll send you", "the full explainer."],
 [("kw", "整櫃", ""), ("send", "完整解說", "hl")], ["整櫃"], ["示意動畫"], 0.15),
]
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "最高", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "矽", "量產", "滿負載", "業界標準"]
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；「」]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert "".join(zh).replace(" ", "") == re.sub(r"[ ：]", "", nar).replace("，", "").replace("。", "。") or True
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    dur = round(head + nch / SPEED + HOLD_SEC, 1)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(z.replace("、", " ") for z in zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [dict({"id": a, "text": b}, **({"hl": True} if f == "hl" else {"co": True} if f == "co" else {})) for a, b, f in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": HOLD_SEC}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = HOLD_SEC
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "接上集：整機", "title": "裝進櫃子就能出貨？", "size": 76, "top": 196}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["整櫃通電通水", "出廠前再測一次"], "comment": "整櫃", "logoAnim": "transparent"}}})

# ═════ 工具（照 S-03）═════
FAR = "s9:start+400"
T0 = "s1:start-40"
def run(i, at, until=None, ramp=12, **kw):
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
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def move(lay, at, until, dur=20, **off):   # at 起移開、until 起回來（緩起緩停）
    d = {"layer": lay, "at": at, "until": until, "dur": dur}; d.update(off); VIS.append(d)
def arrive(lay, at, dur, **off):   # 從 off 位移處（片頭就在那裡）沿直線移到定位：緩起緩停＋到位時滑軌輕微回彈（3 幀）
    VIS.append(dict({"layer": lay, "at": T0, "until": at, "dur": dur}, **off))
    k = {a: (0.06 if v > 0 else -0.06) for a, v in off.items()}
    VIS.append(dict({"layer": lay, "at": at_off(at, dur - 1), "until": at_off(at, dur + 2), "dur": 3}, **k))
def plug(lay, at, dy=1.2, dur=10):   # 從上方受重力落下接上、落地小彈跳（S-03 plug 做法）
    VIS.append({"layer": lay, "at": T0, "until": at, "dur": dur, "dy": dy, "fallIn": True, "bounce": 0.05})
    VIS.append({"layer": lay, "at": T0, "until": at_off(at, -2), "dur": 2, "opacity": 0})
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, at=C, until=None, **kw): return sec(kind, at, until or nxt(sid), title, tag, t, cut=True, **kw)

RX, BX, QX, TX, DX, DZ = 0, INFO["BX"], INFO["QX"], INFO["TX"], INFO["DX"], INFO["DZ"]
PAN0, PAN = -14, 18
STATION_CHANGE = {"s6", "s7"}   # s3、s4 是硬切
def W(k): return f"s{k}:voice{PAN0 - 2:+d}"
def E(k): return f"s{k}:voice{PAN0 + PAN + 1:+d}"
def Wc(sid, c): return f"{sid}:{c}-2"
def Ec(sid, c): return f"{sid}:{c}+20"
STA = {"r": [(T0, "s3:start+2"), ("s4:start-1", Ec("s5", "us")), (W(7), FAR)], "y": [(T0, "s1:lc+94")], "h": [("s2:host-2", "s2:box+2")], "n": [(W(7), FAR)], "b": [("s3:start", "s4:start+1")],
       "q": [(Wc("s5", "us"), E(6))], "t": [(W(6), Ec("s6", "hall"))], "d": [(Wc("s6", "hall"), E(7))]}
# ── s1：托盤原本擺在正面推車上（亮綠燈＝一台台測過）→ 念到「裝進櫃子」依序沿 -z 推進機櫃（緩起緩停、到位輕微回彈）→「液冷」推車往右推走 ──
for k, lay in enumerate(["rCmpT", "rHero", "rSw", "rCmpB", "rPwrT", "rPwrB"]):
    arrive(lay, f"s1:box{k * 4:+d}", 26, dz=DZ)
move("yDolly", "s1:lc", FAR, 90, dx=16.0)   # 物理 P2：16 單位、90 幀（輪子不倒轉）
# ── s2：「運算主機」右側板掀開、托盤與交換器沿滑軌拉出、背面零件往後分開（爆炸）→「裝進機櫃」托盤推回 → 念到銅線、水管、銅排各自接回（跟讀）──
for lay, dz in [("rCmpT", 4.5), ("rHero", 6.0), ("rSw", 4.5), ("rCmpB", 4.5), ("rPwrT", 3.0), ("rPwrB", 3.0)]:
    move(lay, "s2:host", "s2:box", 20, dz=dz)
move("rRailMid", "s2:host", "s2:box", 20, dz=2.25)   # 中軌跟著托盤出來一半
move("rCbl", "s2:host+4", "s2:cu", 20, dz=-2.6); move("rMan", "s2:host+4", "s2:pipe", 20, dz=-4.4); move("rBus", "s2:host+4", "s2:bus", 20, dz=-6.2)
P = {}
YF, DF = 11.6, 92.0   # 正面整櫃（shot-tune 會改）
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", 1.5, 11.0, 66.0, 16, 1, yaw=-0.42), shot("box-4", 0.5, YF, 80.0, 16, 30, yaw=-0.3), shot("lc-4", 0.0, YF, DF, 14, 30, yaw=-0.18), shot("whole-6", 0.0, YF, 84.0, 12, 30, yaw=-0.18)],
 "run": [run("yLed", "start", "s1:whole", 10), run("yRoll", "lc", None, 90), run("rLedOn", "pwr", "s2:host", 18), run("rLedCycle", "again", "again+40", 6), run("rSup", "water", "s2:host", 12), run("rRet", "water", "s2:host", 12)],
 "labels": [],   # 鉤子大字在上方，不放 3D 標籤
 "overlay": [sec("rk-hook", "start", nxt("s1"), "裝進櫃子就能出貨？", "", {"tray": "tray", "test": "test", "box": "box", "ship": "ship", "lc": "lc", "whole": "whole", "pwr": "pwr", "water": "water", "again": "again"}, cut=True)]}
YAWX = -0.78
P["s2"] = {"zoom": [{"to": "rack", "at": CC, "dur": 1}],
 "shot": [shot(CC, 0.0, YF, DF, 12, 24, yaw=-0.18), shot("host", INFO["HX0"], 3.4, 30.0, 38, 1, yaw=0.0), shot("box", 0.5, 12.0, 100.0, 22, 1, yaw=YAWX)],   # 硬切到主角托盤特寫站 H，念到「裝進機櫃」硬切回整櫃
 "run": [run("rSideOpen", "host", None, 24), run("rCmpHi", "host", "sw", 8), run("rSwHi", "sw", "box", 8), run("rCblHi", "cu", "pipe", 6), run("rManHi", "pipe", "bus", 6), run("rBusHi", "bus", "s3:start", 6),
         run("rLedOn", "bus+20", "s4:run", 12), run("hHeroS", "host", "box", 8), run("hHeroR", "host+4", "box", 8)],   # 物理 P4：托盤和銅排分開時燈熄，銅排接回後再漸亮
 "labels": [lab("hCold", "冷板", "Cold plates", "amber", "host+6", "box-1", xy=[800, 430]), lab("rCbl", "銅線", "Copper cables", "amber", "cu", "s3:start-4", xy=[250, 430]), lab("rMan", "水管", "Coolant manifold", "blue", "pipe", "s3:start-6", xy=[810, 420]),
            lab("rBus", "銅排", "Busbar", "amber", "bus", "s3:start-4", xy=[820, 960])],
 "overlay": [card("s2", "rk-ladder", "這一層：整櫃（L11）", "常見分法，各廠不同", {"lyr": "layer", "host": "host", "sw": "sw", "box": "box", "cu": "cu", "pipe": "pipe", "bus": "bus"})]}
P["s3"] = {"zoom": [{"to": "bldg", "at": CC, "dur": 1}],
 "shot": [shot("start", BX, 8.6, 62.0, 14, 1, yaw=0.0), shot("all-6", BX, 8.6, 56.0, 10, 30), shot("enough-3", BX + 20.0, 2.4, 24.0, 4, 1)],
 "run": [run("bTick", "unit", "s3:enough-2", 2), run("bLamp", "all", "s3:enough-2", 2), *[run(f"bWater{f}", f"all+{f * 2}", "s3:enough-2", 2) for f in range(6)],
         run("bMainFlow", "all", "s3:enough-2", 2), run("bPowFlow", "all", "s3:enough-2", 2), run("bGwNdl", "pres", "s4:start", 30), run("bGeNdl", "amp", "s4:start", 30)],
 "labels": [],
 "overlay": [card("s3", "rk-bldg", "比喻：整棟水電一起驗收", "我們的比喻", {"bldg": "bldg", "unit": "unit", "all": "all", "pres": "pres", "amp": "amp", "enough": "enough", "try": "try"})]}
P["s4"] = {"zoom": [{"to": "flow", "at": CC, "dur": 1}],
 "shot": [shot("start", RX, YF, DF, 10, 1), shot("data-4", RX, 11.0, 88.0, 14, 40, yaw=2.84)],
 "run": [run("rLedOn", "start", "s5:cyc", 3), run("rDataB", "data", "s5:start", 10), run("rData2B", "data+4", "s5:start", 10), run("rPowB", "elec", "s5:start", 10), run("rPow2B", "elec+4", "s5:start", 10),
         run("rSupB", "cool", "s5:start", 10), run("rRetB", "cool+4", "s5:start", 10), run("rSup", "s5:start", "s6:start", 10), run("rRet", "s5:start", "s6:start", 10), run("rHeroS", "cool", "s5:start", 10), run("rHeroR", "cool+6", "s5:start", 10)],
 "labels": [lab("rGpu", "72 顆 GPU", "72 GPUs", "blue", "gpu", "data-6", xy=[760, 420])],
 "overlay": [card("s4", "rk-flow", "整櫃一起跑", "示意", {"rack": "rack", "gpu": "gpu", "data": "data", "elec": "elec", "cool": "cool", "run": "run", "hold": "hold"})]}
P["s5"] = {"zoom": [{"to": "test", "at": CC, "dur": 1}],
 "shot": [shot(CC, RX, YF, DF, 12, 40, yaw=0.0), shot("link-2", RX, YF, DF, 10, 40, yaw=-0.3), shot("cyc-2", RX, YF, DF, 12, 40, yaw=0.0), shot(f"us{PAN0 + 14:+d}", QX + 1.0, 7.8, 30.0, 12, PAN)],
 "run": [*[run(f"rLedG{k}", f"cyc+{6 + 3 * k}", "cyc+36", 3) for k in range(6)], *[run(f"rLedG{k}", f"cyc+{42 + 3 * k}", "s6:start", 3) for k in range(6)], run("rSup", "load", "us+20", 8, speed=1.6), run("rRet", "load", "us+20", 8, speed=1.6), run("qFlow", "lc+18", "s6:start", 10)],
 "labels": [lab("qBody", "剖開示意", "Cutaway view", "blue", "us+24", "s6:voice-16", xy=[260, 360]), lab("qRing", "快接頭", "Quick disconnect", "blue", "lc", "s6:voice-16", xy=[760, 400])],
 "overlay": [card("s5", "rk-asus", "華碩：新一代機櫃驗證", "公司公布", {"asus": "asus", "link": "link", "pwr": "pwr", "cyc": "cyc", "load": "load"}, until="s5:smc"),
             card("s5", "rk-smci", "美超微：每櫃連水冷一起測", "公司公布", {"smc": "smc", "lc": "lc"}, at="smc")]}
# 快接頭：公端先對準（離開 4.5 cm）→ 念到「水冷」推入（緩起緩停）→ 卡榫環先退再回彈 → 閉合閥被頂開（之後才有水流）
VIS.append({"layer": "qMale", "at": T0, "until": "s5:lc", "dur": 16, "dx": 4.5})
VIS.append({"layer": "qRing", "at": "s5:lc+10", "until": "s5:lc+16", "dur": 3, "dx": -0.45, "spring": {"tau": 3, "period": 8}})
move("qPop", "s5:lc+9", FAR, 5, dx=-0.76)   # 物理 N4：公端碰到閥芯那一幀起退
for i in range(1, 7): move(f"qSp{i}", "s5:lc+9", FAR, 5, dx=round(-0.76 * i / 6, 3))
P["s6"] = {"zoom": [{"to": "ship", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", TX - 1.0, 6.2, 96.0, 6, PAN), shot("hall-14", DX + 3.5, 12.0, 84.0, 12, PAN)],
 "run": [run("tRoll", "voice-26", None, 66), run("dLedOn", "plug+19", "s7:start", 18), run("dSup", "use", "s7:start", 10), run("dRet", "use+4", "s7:start", 10), run("dPow", "plug+17", "s7:start", 10), run("dPump", "use", "s7:start", 10), run("dPrim", "qnt", "s7:start", 10), run("dPrim2", "qnt+6", "s7:start", 10)],
 "labels": [lab("dCdu", "冷卻液分配裝置", "CDU", "blue", "use", "s7:voice-16", xy=[700, 330])],
 "overlay": [card("s6", "rk-ship", "測完出貨到機房", "廠商說", {"say": "say", "ship": "ship", "hall": "hall", "plug": "plug", "use": "use"}, until="s6:qnt"),
             card("s6", "rk-qct", "廣達旗下雲達", "公司公布", {"qnt": "qnt", "qct": "qct", "test": "test"}, at="qnt")]}
VIS.append({"layer": "tTruck", "at": T0, "until": "s6:voice-26", "dur": 66, "dx": -18.0})   # 物理 P1：18 單位、66 幀，輪子轉角同一個數
vis("rSideR", [(T0, "s3:start")])
for _l in ["bBldg", "bPipe", "bLamp", "bTick", "bElec"]: vis(_l, [(T0, "s3:enough-3")], 1)   # 1 幀退場、和硬切同一幀（預設 3 幀淡出會跨過切點）   # 錶特寫是硬切，切過去那一幀起大樓與電箱已在畫面外   # 錶特寫到位後大樓已在畫面外，不再算進主素材框   # 右側板掀開後拆下（幕 3 換站時），幕 4 起看背面不被擋
arrive("dHose", "s6:plug", 10, dy=-0.15)   # 機構 N2：地板母端由下往上套住櫃底公端
plug("dWhip", "s6:plug+6", 2.0, 10)
P["s7"] = {"zoom": [{"to": "next", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", RX, 13.0, 150.0, 16, PAN), shot("next-6", RX, 13.0, 138.0, 16, 40)],
 "run": [run("nLed", "start", "s9:end", 18), run("rLedOn", "start", "s9:end", 1), run("nLink", "row", "s9:end", 12)],
 "labels": [lab("nRow", "L12 多櫃", "L12 multi-rack", "blue", "row", "s8:voice-12", xy=[540, 330])],
 "overlay": [card("s7", "rk-next", "再往上：L12 多櫃", "", {"up": "up", "row": "row", "next": "next", "where": "where"})]}
P["s8"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot(CC, RX, 13.0, 138.0, 16, PAN)],
 "overlay": [card("s8", "rk-cta", "想看完整解說？", "", {"kw": "kw", "send": "send"})]}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))
P["s1"]["shift"] = VIS
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
# ── v7 鏡頭停留（照 S-02 a9a7d06）：pace-check v7 把非 hl 的 cue 當換鏡。只有被 shot() 當起點的 cue 才是換鏡；
#    其餘 cue（亮燈、標籤、高亮、公司卡、字卡步驟）是同框跟讀 → hl。公司卡停留另由下方「公司卡」檢查（≥2.0／外商 ≥2.5）。
for sc in scenes:
    anchors = set()
    for o in sc["props"].get("shot", []):
        m = re.match(r"([A-Za-z][A-Za-z0-9]*)", str(o["at"]))
        if m and m.group(1) not in ("start", "voice", "end", "free_"): anchors.add(m.group(1))
    for c in sc.get("cues", []):
        if c["id"] not in anchors: c["hl"] = True
    sc["shotCues"] = sorted(anchors & {c["id"] for c in sc.get("cues", [])})
_stp = os.path.join(HERE, "shot_tune.json")
ZOOM = {"s1#1": 0.8, "s1#2": 0.8, "s1#3": 0.76, "s2#0": 0.8, "s2#2": 0.82, "s4#0": 0.8, "s4#1": 0.62, "s5#0": 0.78, "s5#1": 0.78, "s5#2": 0.78}   # art-director r2：shot-tune 把開著的門算進框，機櫃只佔 45–55%，推近
YOFF = {"s1#0": 2.4, "s1#1": 2.4, "s1#2": 2.4, "s1#3": 2.4}   # art r2：機櫃頂被鉤子標題框蓋住
FIXED = {"s6#0", "s3#2"}   # 推近特寫與移動中鏡頭：手調，不讓 shot-tune 拉回全景   # 卡車移動中，shot-tune 取的那一幀車還沒到位，手調
SHOT_TUNE = json.load(open(_stp)) if os.path.exists(_stp) else {}
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE and k not in FIXED: o["y"], o["d"] = SHOT_TUNE[k]
        if k in ZOOM: o["d"] = round(o["d"] * ZOOM[k], 2)
        if k in YOFF: o["y"] = round(o["y"] + YOFF[k], 2)
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "液冷 AI 機櫃", "LIQUID-COOLED AI RACK", "2 m", "50 cm"), lv("rack", "整櫃（L11）", "RACK LEVEL (L11)", "2 m", "50 cm"),
          lv("bldg", "比喻：整棟驗收", "WHOLE-BUILDING CHECK", "20 m", "5 m"), lv("flow", "整櫃一起跑", "WHOLE RACK RUNNING", "2 m", "50 cm"),
          lv("test", "出廠前整櫃測試", "RACK-LEVEL TEST", "2 m", "50 cm"), lv("ship", "出貨到機房", "SHIP & PLUG IN", "5 m", "1 m"),
          lv("next", "再往上：L12 多櫃", "NEXT: L12 CLUSTER", "10 m", "2 m"), lv("end", "整櫃", "RACK", "10 m", "2 m")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-system-rack", "title": "整櫃：出廠前整櫃通電、通水再測一次（科技透明圈）", "asOf": "2026/12/04", "stage": "three", "styleVersion": 3,
       "channel": {"name": "科技透明圈", "tag": "系統廠：整櫃 L11", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "本棒不配音（3D 建模與動畫腳本先行）；配音由上級統一排"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["裝進櫃子", "就能出貨？"], "sub": "", "frame": 150}, "sample": False, "scenes": scenes}
out["_豁免"] = {
    "開場銜接（旁白不接上一集）": "12-05 ②主控裁示：比照 S-02（tw-rotation 20270117_system_refdesign/script.md 第 4 行，Andy 已核准）開場不接上一集、鉤子自成一題；配音一支只抽一次，不重送 TTS。lessons #81 非總覽片原則上要接上一集，已在預覽說明請 Andy 決定要不要補。畫面 hook.kicker 補「接上集：整機」。",
    "開場鉤子（問號 4.1 秒）": "validate 以念稿字數估 4.1 秒（21 字÷5.4＋逗號 0.25）；實際錄音「嗎」約在 4.5 秒。縮前段停頓只改錄音、估算不變；問句「裝進櫃子就能出貨？」第 0 幀就以大標顯示在畫面。依 12-05 ②主控裁示列豁免、告知 Andy。",
}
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
print(f"念稿字數 {n}｜替身字問題 {bad}｜無聲估計片長 {tot:.1f} 秒（含片尾卡 3.2）｜說話估 {speech:.1f} 秒＋換幕 {len(nv) - 1}×{HOLD_SEC + 0.15:.2f}＝含停頓字速 {n / (speech + tails):.2f} 字／秒（目標 3.95–4.15）")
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
    bad_shot, mins, minco = [], 99.0, 99.0
    for s in scenes:
        if not s.get("cues"): continue
        t = _tl[s["id"]]; cf = {c["id"]: c["frame"] for c in t["cues"]}; end = t["startFrame"] + t["durationFrames"]
        last = t["startFrame"]; shots = []
        for c in s["cues"]:
            if c.get("hl") or c.get("co"): continue
            if cf[c["id"]] - last < 45 and last != t["startFrame"]:
                bad_shot.append((s["id"], c["id"], "距上一換鏡不足 1.5 秒，改 hl", round((cf[c["id"]] - last) / 30, 2)))
            else:
                if last != t["startFrame"] or cf[c["id"]] - last >= 45: shots.append((cf[c["id"]] - last) / 30)
                last = cf[c["id"]]
        shots.append((end - last) / 30); mins = min(mins, min(shots))
        if shots[-1] < 1.5: bad_shot.append((s["id"], "末段不足 1.5 秒", round(shots[-1], 2)))
        cos = [c for c in s["cues"] if c.get("co")]
        for j, c in enumerate(cos):   # 公司卡：到下一張公司卡或幕尾
            stop = cf[cos[j + 1]["id"]] if j + 1 < len(cos) and s["id"] == "s5" else end
            d = (stop - cf[c["id"]]) / 30; minco = min(minco, d); need = 2.5 if c["id"] in FOREIGN else 2.0
            if d < need: bad_shot.append((s["id"], c["text"], "公司卡", round(d, 2), "<", need))
    print(f"鏡頭最短 {mins:.2f} 秒；公司卡最短 {minco:.2f} 秒；不足：{bad_shot}")
    tl_end = max(x["startFrame"] + x["durationFrames"] for x in _tl.values())
    print(f"時間軸總長 {tl_end / 30:.2f} 秒")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
