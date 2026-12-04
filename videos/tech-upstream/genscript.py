"""tech-upstream 腳本產生器：python3 videos/tech-upstream/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
上游總覽（晶片設計公司有哪幾類、台灣各家做什麼）。Andy 11/30：開場獨立、不接前一集；片尾銜接晶圓代工流程（tech-waferflow）。
v6（Andy 12/04）：發文順序中游→下游→上游，上游是最後一支總覽 → 片尾改回顧整個上游，不再導向晶圓／下一集；s5 刪禁用字「雲端大廠」；tts 替身字一律套 scripts/three/tts-subst.json（v5 只寫死三條，漏了義隆→益隆）。念稿定稿於 script.md。
v7（Andy 12/04 退 v6：外商要念出來、步調太快）：s3 加「像新思、益華、西門子」；cue 加 hl（同卡高亮跟讀、不換鏡）／co（公司卡）旗標；步調 TECH_HOLD=1.05、TECH_RAMP=12，整套指令見 run-v7.sh（plan-v7.md）。
產生：python3 videos/tech-upstream/genscript.py → node scripts/three/silent-timeline.mjs tech-upstream → 再跑一次本檔（cue 來自 timeline.json）。配音後 align 再跑一次本檔。
2D 卡：src/components/three/HudUpstream.tsx（up-*）。來源：research.md。寫法照 tech-tester/genscript.py。
Andy 規則：第 38 條不加運作音效；第 39 條旁白間無聲 ≤1 秒；第 40 條公司卡 ≥1.2 秒×家數＋1.5、念完最後一家後 ≥1 秒才換幕；第 14、21 條念稿不用「上」；lessons 101 畫面不放查證日期。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
ASOF = "2026/11/30"
S = [
("s1", "hook", "晶片交給工廠之前，誰在設計？",
 ["晶片交給工廠之前", "誰在設計？"], ["Before a chip reaches the factory,", "who designs it?"],
 [("prev", "晶片"), ("full", "工廠"), ("who", "誰在設計")], ["主機板", "晶片", "設計"], ["示意，非特定機型"], 0.0),
("s2", "mechanism", "晶片太複雜，很少一家全包，所以分兩類，賣工具服務，和賣晶片。",
 ["晶片太複雜", "很少一家全包", "所以分兩類", "賣工具服務", "和賣晶片"], ["Chips are too complex", "for one company to do it all,", "so there are two kinds:", "those selling tools and services,", "and those selling chips."],
 [("cplx", "太複雜"), ("all", "全包"), ("two", "兩類"), ("tool", "賣工具服務"), ("chip", "賣晶片")], ["兩類", "工具", "晶片"], ["數位時代（ASIC 設計服務說明）；示意"], 0.15),
("s3", "mechanism", "第一種是設計軟體，像建築師的繪圖軟體，房子先畫好再蓋；晶片也先在軟體裡畫好、驗過，這類軟體多是外商，像新思、益華、西門子。",
 ["第一種是設計軟體", "像建築師的繪圖軟體", "房子先畫好再蓋", "晶片也先在軟體裡", "畫好 驗過", "這類軟體多是外商", "像新思 益華 西門子"],
 ["First: design software,", "like an architect's drafting software:", "a house is drawn before it's built.", "Chips, too, are first", "drawn and verified in software.", "This software is mostly foreign:", "Synopsys, Cadence, Siemens."],
 [("eda", "設計軟體"), ("arch", "建築師"), ("house", "房子"), ("chipsw", "晶片也先"), ("verify", "驗過"), ("foreign", "外商"), ("syn", "新思"), ("cad", "益華"), ("sie", "西門子")], ["設計軟體", "繪圖軟體", "外商"], ["工商時報、Synopsys／Siemens 官網"], 0.15),
("s4", "mechanism", "第二種是矽智財，像樂高積木，現成的拿來拼；常用電路，付費就能用。台灣的力旺，做斷電也記得住的區塊，存密碼、設定。",
 ["第二種是矽智財", "像樂高積木", "現成的拿來拼", "常用電路", "付費就能用", "台灣的力旺", "做斷電也記得住的區塊", "存密碼 設定"],
 ["Two: silicon IP,", "like Lego bricks—", "ready-made, just snap them in.", "Common circuits", "can be licensed for a fee.", "Taiwan's eMemory", "makes memory blocks that keep data without power,", "for keys and settings."],
 [("ip", "矽智財"), ("lego", "樂高"), ("snap", "拿來拼"), ("blk", "常用電路"), ("fee", "付費"), ("em", "力旺"), ("key", "斷電"), ("pw", "存密碼")], ["矽智財", "樂高", "力旺"], ["Design & Reuse、力旺法說報導"], 0.15),
("s5", "mechanism", "第三種是設計服務，像裝潢統包，屋主開需求，統包做到完工。客戶開規格，它找工廠顧到出貨。創意電子和世芯，幫客戶做客製 AI 晶片。",
 ["第三種是設計服務", "像裝潢統包", "屋主開需求", "統包做到完工", "客戶開規格", "它找工廠", "顧到出貨", "創意電子和世芯", "幫客戶做", "客製 AI 晶片"],
 ["Third: design services,", "like a renovation contractor:", "the owner states the needs,", "the contractor finishes the job.", "The customer gives a spec;", "they line up the factories", "and see it through to delivery.", "GUC and Alchip", "build custom AI chips", "for their customers."],
 [("svc", "設計服務"), ("gc", "統包"), ("own", "屋主"), ("done", "完工"), ("spec", "開規格"), ("fab", "找工廠"), ("mass", "出貨"), ("guc", "創意電子"), ("alc", "世芯"), ("ai", "AI")], ["設計服務", "統包", "AI 晶片"], ["台積電 OIP、Taiwan News、數位時代"], 0.15),
("s6", "payoff", "另一類賣晶片。手機的大腦是主晶片，聯發科在做；連網路靠網通晶片，瑞昱在做。",
 ["另一類賣晶片", "手機的大腦是主晶片", "聯發科在做", "連網路靠網通晶片", "瑞昱在做"], ["The other kind sells chips.", "A phone's brain is its main chip—", "MediaTek makes those;", "networking chips get you online—", "Realtek makes those."],
 [("sell", "賣晶片"), ("ph", "手機"), ("mt", "聯發科"), ("net", "網通"), ("rt", "瑞昱")], ["賣晶片", "聯發科", "瑞昱"], ["聯發科官網、數位時代、Wikipedia"], 0.15),
("s7", "payoff", "螢幕每個點亮多少，靠驅動晶片，聯詠、奇景在做；觸控晶片判斷手指在哪，義隆在做。",
 ["螢幕每個點亮多少", "靠驅動晶片", "聯詠 奇景在做", "觸控晶片", "判斷手指在哪", "義隆在做"], ["How bright each pixel glows", "is set by driver chips—", "Novatek and Himax make those;", "touch chips", "find where your finger is—", "Elan makes those."],
 [("disp", "驅動晶片"), ("nv", "聯詠"), ("hx", "奇景"), ("touch", "觸控"), ("fing", "手指"), ("el", "哪")], ["驅動晶片", "觸控", "聯詠"], ["聯合報、SEC 20-F、優分析、數位時代"], 0.15),
("s8", "payoff", "固態硬碟的控制晶片，像倉庫管理員，決定資料放哪格，群聯、慧榮在做。",
 ["固態硬碟的控制晶片", "像倉庫管理員", "決定資料放哪格", "群聯 慧榮在做"], ["An SSD's controller chip", "is like a warehouse keeper,", "deciding which slot data goes in—", "Phison and Silicon Motion make those."],
 [("ssd", "固態硬碟"), ("wh", "倉庫"), ("slot", "放哪格"), ("ph", "群聯"), ("sm", "慧榮")], ["SSD", "倉庫管理員", "群聯"], ["T 客邦、SEC 20-F、旺得富"], 0.15),
("s9", "payoff", "伺服器的管理晶片，像大樓管理員，遠端顧溫度和開關機，信驊在做。",
 ["伺服器的管理晶片", "像大樓管理員", "遠端顧溫度", "和開關機", "信驊在做"], ["A server's management chip", "is like a building manager,", "watching temperature remotely", "and switching it on and off—", "ASPEED makes those."],
 [("bmc", "管理晶片"), ("bld", "大樓"), ("temp", "溫度"), ("pw", "開關機"), ("as", "信驊")], ["BMC", "大樓管理員", "信驊"], ["iThome、T 客邦"], 0.15),
("s10", "payoff", "高速介面晶片把一條通道分給好幾個裝置，祥碩在做；電源管理晶片像配電箱，把電分成各零件要的電壓，立錡在做。",
 ["高速介面晶片", "把一條通道", "分給好幾個裝置", "祥碩在做", "電源管理晶片", "像配電箱", "把電分成", "各零件要的電壓", "立錡在做"], ["High-speed interface chips", "split one link", "across several devices—", "ASMedia makes those;", "power-management chips", "work like a fuse box,", "dividing incoming power", "into the voltage each part needs—", "Richtek makes those."],
 [("hs", "高速介面"), ("far", "一條通道"), ("am", "祥碩"), ("pmic", "電源管理"), ("box", "配電箱"), ("volt", "電壓"), ("rk", "立錡")], ["高速介面", "電源管理", "配電箱"], ["工商時報、Wikipedia、立錡官網、WPG"], 0.15),
("s11", "payoff", "家電裡的小電腦叫微控制器，新唐在做；滑鼠的光學感測，原相在做。",
 ["家電裡的小電腦", "叫微控制器", "新唐在做", "滑鼠的光學感測", "原相在做"], ["The little computer inside appliances", "is called a microcontroller—", "Nuvoton makes those;", "the optical sensor in a mouse—", "PixArt makes those."],
 [("mcu", "微控制器"), ("nu", "新唐"), ("opt", "光學感測"), ("px", "原相")], ["微控制器", "光學感測", "新唐"], ["DIGITIMES、聯合報、天下雜誌、優分析"], 0.15),
("s12", "payoff", "記憶體比較特別，南亞科、華邦電、旺宏自己設計，也自己有工廠。",
 ["記憶體比較特別", "南亞科 華邦電 旺宏", "自己設計", "也自己有工廠"], ["Memory is different:", "Nanya, Winbond and Macronix", "design their own chips", "and also run their own fabs."],
 [("mem", "記憶體"), ("na", "南亞科"), ("wb", "華邦電"), ("mx", "旺宏"), ("fab", "自己有工廠")], ["記憶體", "南亞科", "自己有工廠"], ["數位時代、Taipei Times、口袋學堂"], 0.15),
("s13", "cta", "整理一下，晶片設計分兩類：賣工具服務的，有設計軟體、矽智財、設計服務；賣晶片的，照用途分，從手機、螢幕到伺服器、記憶體，台灣都有公司在做。留言 設計公司，拿資料。",
 ["整理一下", "晶片設計分兩類", "賣工具服務的", "有設計軟體", "矽智財 設計服務", "賣晶片的 照用途分", "從手機 螢幕", "到伺服器 記憶體", "台灣都有公司在做", "留言「設計公司」", "拿資料"],
 ["To sum up,", "chip design comes in two kinds:", "tools and services—", "design software,", "silicon IP, design services;", "and chips, sorted by use,", "from phones and screens", "to servers and memory—", "Taiwan has companies in each.", "Comment \"design company\"", "for the notes."],
 [("sum", "整理一下"), ("two", "兩類"), ("tool", "賣工具服務"), ("sw", "設計軟體"), ("chip", "賣晶片"), ("use", "照用途分"), ("tw", "台灣都有公司"), ("kw", "留言")], ["兩類", "工具服務", "賣晶片"], ["示意"], 0.15),
]
# 幕間停頓（holdSec／pauseAfter）：環境變數 TECH_HOLD 可設，預設 0.35＝v6 行為（重跑 v6 不變）；v7 設 0.80（12-04 乙案；實際換幕停頓 tail ＝ hold ＋下一幕 headSec 0.15 ＝ 0.95 秒，見 plan-v7.md 3.2）
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.35"))
# 推鏡／動作 ramp：環境變數 TECH_RAMP（預設 6＝v6 不變）；v7 設 12（plan-v7.md 3.5）。
#   run() 的 ramp（發光、動作進出場）依 TECH_RAMP/6 等比放大；鏡頭 shot 的推移（dur>1 那種）最短不低於 TECH_RAMP 幀。
RAMP = int(os.environ.get("TECH_RAMP", "6"))
# v7 逐幕鏡頭表（plan-v7.md 3.4）：cue 只在換主體時換鏡；hl＝併入同一張卡的高亮跟讀（不換鏡、不刪畫面）；co＝公司卡；minSec＝該鏡最短停留（外商卡 2.5）
# 沒列到的 cue＝一般換鏡。s2 偏離 plan：plan 在「全包」換鏡、「兩類」高亮，但 3D 鏡頭實際在 two-8 從主機板移到招牌站 → 改「兩類」換鏡、「全包」「賣工具服務」高亮（plan-v7.md 第 5 節）
CUE_FLAGS = {
 "s1": {"prev": "hl", "full": "hl"},
 "s2": {"cplx": "hl", "all": "hl", "tool": "hl", "chip": "hl"},
 "s3": {"eda": "hl", "foreign": "co", "syn": "hl", "cad": "hl", "sie": "hl"},
 "s4": {"ip": "hl", "snap": "hl", "fee": "hl", "em": "co", "key": "hl"},
 "s5": {"svc": "hl", "own": "hl", "spec": "hl", "mass": "hl", "guc": "co", "alc": "hl"},
 "s6": {"sell": "hl", "ph": "co", "mt": "hl", "net": "co", "rt": "hl"},
 "s7": {"disp": "co", "nv": "hl", "hx": "hl", "fing": "hl", "el": "co"},
 "s8": {"ssd": "hl", "slot": "co", "ph": "hl", "sm": "hl"},
 "s9": {"bmc": "hl", "temp": "co", "pw": "hl", "as": "hl"},
 "s10": {"hs": "hl", "am": "co", "pmic": "hl", "volt": "co", "rk": "hl"},
 "s11": {"mcu": "co", "nu": "hl", "opt": "co", "px": "hl"},
 "s12": {"mem": "hl", "na": "co", "wb": "hl", "mx": "hl"},
 "s13": {"sum": "hl", "tool": "hl", "use": "hl"},
}
CUE_MIN = {("s3", "foreign"): 2.5}
# 12-05 正式片前修鏡頭停留（pace-check v7 不足 2 處）：停留＝幕尾減 cue 起點，幕尾由配音決定、不能延，只能把 cue 起點前移到念前一點。
#   s7 el（義隆公司卡，要 ≥2.0）：錨點「義隆」6.74→「哪」（手指在哪）約 −0.33 秒 → 停留約 2.07；前一鏡 touch 約 1.60（≥1.5）。公司卡 3D 標誌落下動畫約 0.5 秒，落定時正好念到義隆。
#   s12 fab（工廠鏡頭，要 ≥1.5）：錨點「工廠」→「自己有工廠」約 −0.43 秒 → 停留約 1.70。
def cue_obj(sid, a, b):
    d = {"id": a, "text": b}; fl = CUE_FLAGS.get(sid, {}).get(a)
    if fl == "hl": d["hl"] = True
    if fl == "co": d["co"] = True
    if (sid, a) in CUE_MIN: d["minSec"] = CUE_MIN[(sid, a)]
    return d
# 念稿替身字：一律讀 scripts/three/tts-subst.json 全表套用（v6 12/04：v5 寫死三條、漏了義隆→益隆）；字幕、narration 維持原字
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    assert "上" not in nar, ("念稿不用「上」", sid)
    for z in zh: assert len(re.sub(r"[ ，。？「」]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    assert set(CUE_FLAGS.get(sid, {})) <= {c[0] for c in cues}, ("CUE_FLAGS 有不存在的 cue", sid)
    nch = len(re.sub(r"[，。？！、；：\s]", "", nar))
    hold = HOLD_SEC   # v6＝0.35（第 47 條，tail 0.47–0.50）；v7 用 TECH_HOLD=1.05（tail 1.2）。實測換幕停頓 tail ＝ hold ＋下一幕 headSec(0.15)
    dur = round(0.2 + head + nch / 5.2 + hold, 1)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [cue_obj(sid, a, b) for a, b in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = hold
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "上游總覽", "title": "晶片誰設計的？", "size": 120, "top": 272}
scenes.append({"id": "s14", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["賣工具服務", "賣晶片"], "comment": "設計公司", "logoAnim": "transparent"}}})   # v6：上游是最後一支總覽，片尾卡不放「下一支」

# ═════ 工具（照 tech-tester）═════
FAR = "s14:start+400"
T0 = "s1:start-40"
def run(i, at, until=None, ramp=6, **kw):
    d = {"id": i, "at": at, "ramp": max(1, round(ramp * RAMP / 6))}   # TECH_RAMP 等比放大（預設 6＝不變）
    if until: d["until"] = until
    d.update(kw); return d
def lab(part, text, en, color, at, until, xy=None, **kw):
    d = {"part": part, "text": text, "en": en, "color": color, "at": at, "until": until, "cut": True}
    if xy: d["xy"] = xy
    d.update(kw); return d
YAW = [0.0]
def shot(at, x, y, d, elev, dur=30, yaw=None):
    if dur > 1: dur = max(dur, RAMP)   # 推鏡最短 TECH_RAMP 幀（v6 的 cue 推鏡最短 8 幀 >6，預設不變）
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
def vis(lay, wins, dur=3):
    assert lay in ALL_LAYERS, lay
    prev = T0
    for a, b in wins:
        if a != T0: VIS.append(hid(lay, prev, a, dur))
        prev = b
    if prev != FAR: VIS.append(hid(lay, prev, FAR, dur))
def drop(lay, at, dy=6.0, dur=16, bounce=0.06):
    vis(lay, [(at, FAR)], 1)
    VIS.append({"layer": lay, "at": T0, "until": at, "dur": dur, "dy": dy, "fallIn": True, "bounce": bounce, "opacity": 0})
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"

# ── 第 40 條：公司卡延長（依 timeline.json 自動算）──
_tlp = os.path.join(HERE, "timeline.json")
_tl = {x["id"]: x for x in json.load(open(_tlp))["scenes"]} if os.path.exists(_tlp) else {}
def ext_frames(sid, n, last_cue, name_len):
    nx = f"s{int(sid[1:]) + 1}"
    if sid not in _tl or nx not in _tl: return 0
    c0, c1 = _tl[sid]["voiceStartFrame"] - 3, _tl[nx]["voiceStartFrame"] - 3
    lc = next((c["frame"] for c in _tl[sid]["cues"] if c["id"] == last_cue), c0)
    need = round(max(3.5, 1.2 * n + 1.5) * 30) + 6
    return max(0, need - (c1 - c0), (lc + name_len * 6 + 30 + 3) - c1)
EXTN = {"s6": ext_frames("s5", 2, "alc", 2)}
def SA(sid):
    n = EXTN.get(sid, 0); return f"voice{n - 3:+d}" if n else C
def SC(sid):
    n = EXTN.get(sid, 0); return f"voice{n - 4:+d}" if n else CC
def ENDV(sid):
    nx = f"s{int(sid[1:]) + 1}"; n = EXTN.get(nx, 0); return f"{nx}:voice{n - 1:+d}" if n else f"{nx}:voice-1"
def card(sid, kind, title, tag, t=None, **kw):
    return sec(kind, SA(sid), nxt(sid), title, tag, t, cut=True, **kw)
def carry(sid):
    if not EXTN.get(sid): return []
    pv = f"s{int(sid[1:]) - 1}"; o = json.loads(json.dumps(next(x for x in P[pv]["overlay"] if x.get("type") == "section")))
    o["at"], o["until"] = C, SA(sid)
    if "t" in o: o["t"] = {k: {"at": (v["at"] if ":" in v["at"] else f"{pv}:{v['at']}")} for k, v in o["t"].items()}
    return [o]

X = INFO
BX, SX, EX, IX, DX, PX, NX, BY = X["BX"], X["SX"], X["EX"], X["IX"], X["DX"], X["PX"], X["NX"], X["BY"]
# ── 站 B（s1、s2 前半）：念到「塞滿晶片」各顆晶片依序跳起再落回；念到「誰設計」加速器正上方浮出藍色設計圖 ──
for k, lay in enumerate(["bAcc", "bCpu", "bMem", "bPwr", "bNet"]):
    VIS.append(mv(lay, f"s1:full{k * 4 - 2:+d}", f"s1:full{k * 4 + 14:+d}", 8, dy=0.9))
drop("bPrint", "s1:who-6", 1.6, 18, 0.04)
# 太複雜：所有晶片一起再跳一次
for k, lay in enumerate(["bAcc", "bCpu", "bMem", "bPwr", "bNet", "bBmc", "bSlot"]):
    VIS.append(mv(lay, f"s2:cplx{k * 2:+d}", f"s2:all{k * 2:+d}", 8, dy=0.7))
# ── 站 S（s2 後半）：兩塊招牌先落下，賣工具台、賣晶片台念到才落下 ──
drop("sSigns", "s2:two-6", 1.6, 14); drop("sTool", "s2:tool-8", 1.6, 14); drop("sChip", "s2:chip-8", 1.6, 14)
# ── 站 E（s3）：房子線框→晶片版圖→掃描條掃過→牆面三家 LOGO ──
drop("eHolo1", "s3:house-6", 1.6, 16); drop("eHolo2", "s3:chipsw-6", 1.6, 16)
vis("eScan", [("s3:verify-14", "s4:start")], 2)
VIS.append(mv("eScan", "s3:verify-12", FAR, 36, dx=4.2))
drop("eLogos", "s3:foreign-8", 1.6, 14)
# ── 站 I（s4）：積木依序落下拼入（處理器核心、高速介面、記憶體控制、安全記憶區塊），力旺名牌＋國旗 ──
drop("iCpu", "s4:lego-2", 1.6, 16, 0.08); drop("iIo", "s4:snap", 1.6, 16, 0.08); drop("iMc", "s4:blk", 1.6, 16, 0.08); drop("iSec", "s4:em-8", 1.6, 16, 0.08)
drop("iCo", "s4:em-2", 1.6, 14); drop("ifEm", "s4:em+4", 1.6, 14)
# ── 站 D（s5）：輸送線五站依序出現（統包＝一路做到完）；AI 晶片＋兩家名牌＋國旗 ──
for lay, cue in (("dSpec", "gc"), ("dLay", "own"), ("dWafer", "done"), ("dPkg", "spec"), ("dBox", "mass")):
    drop(lay, f"s5:{cue}-4", 2.0, 12)
drop("dAi", "s5:guc-10", 1.6, 16); drop("dCoG", "s5:guc-2", 1.6, 14); drop("dfG", "s5:guc+2", 1.6, 14); drop("dCoA", "s5:alc-2", 1.6, 14); drop("dfA", "s5:alc+2", 1.6, 14)
# ── 站 P（s6–s7）：六座展示台一開始就在；s7 念到公司才落下 LOGO 與國旗 ──
COB = [("pCoMt", "s6:mt"), ("pCoRt", "s6:rt"), ("pCoNv", "s7:nv"), ("pCoHx", "s7:hx"), ("pCoEl", "s7:el"), ("pCoPh", "s8:ph"), ("pCoSm", "s8:sm"),
       ("pCoAs", "s9:as"), ("pCoAm", "s10:am"), ("pCoRk", "s10:rk"), ("pCoNu", "s11:nu"), ("pCoPx", "s11:px"), ("pCoNa", "s12:na"), ("pCoWb", "s12:wb"), ("pCoMx", "s12:mx")]
for lay, cue in COB: drop(lay, f"{cue}-6", 1.6, 14)
# ── 站 N（s8）：規格書→版圖→光罩→工廠依序出現；投片招牌 ──
# v6（12/04）：片尾不再導向晶圓代工，站 N（規格→版圖→光罩→工廠、「晶圓代工｜下一步」招牌）整段不出現；s13 留在產品展示台拉遠回顧

def W(k): return f"s{k}:voice-6"
def E(k): return f"s{k}:voice-1"
STA = {"b": [(T0, "s2:two-6")], "s": [("s2:two-8", E(3))], "e": [(W(3), E(4))], "i": [(W(4), E(5))], "d": [(W(5), ENDV("s5"))],
       "p": [(W(6) if not EXTN.get("s6") else f"s6:voice{EXTN['s6'] - 1:+d}", FAR)], "n": []}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l) or re.match(rf"^{pre}f[A-Z]", l):
            prev = T0
            if not wins: VIS.append(hid(l, T0, FAR, 1)); continue
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))

# ═════ 各幕 ═════
PXS, DST = X["PXS"], X["DST"]
P = {}
P["s1"] = {"zoom": [{"to": "board", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", BX - 0.5, -2.2, 52, 40, 1, yaw=0.0), shot("start", BX - 0.5, -2.6, 48, 36, 60), shot("who-10", BX - 3.0, -1.0, 40, 30, 24)],
 "shift": VIS,
 "run": [run("bTraffic", "start-30", "s2:two-6", 8), run("bTraffic2", "start-30", "s2:two-6", 8), run("bPrintGlow", "who", "s2:two-6", 6)],
 "labels": [],
 "overlay": [sec("up-hook", "start", nxt("s1"), "上游總覽", "示意，非特定機型", {"prev": "prev", "full": "full", "these": "full", "who": "who"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "board", "at": "start-8", "dur": 1}, {"to": "map", "at": "two-8", "dur": 1}],
 "shot": [shot(CC, BX, -2.0, 56, 46, 1), shot("two-8", SX, -0.8, 48, 16, 1)],
 "labels": [lab("bAcc", "AI 加速器", "AI accelerator", "blue", "cplx", "two-10", xy=[260, 330]), lab("sTool", "賣工具服務", "Tools & services", "blue", "two", "chip-16", xy=[260, 330]), lab("sChip", "賣晶片", "Chips", "amber", "chip-16", "end", xy=[820, 330])],
 "overlay": [card("s2", "up-two", "設計分兩類", "示意", {"cplx": "cplx", "all": "all", "two": "two", "tool": "tool", "chip": "chip"})]}
P["s3"] = {"zoom": [{"to": "eda", "at": CC, "dur": 1}],
 "shot": [shot(CC, EX, 0.3, 40, 14, 1), shot("chipsw-8", EX + 1.0, -0.8, 38, 22, 24), shot("foreign-10", EX, 2.2, 44, 8, 24)],
 "labels": [lab("eMonA", "繪圖軟體", "Drafting software", "blue", "arch", "house", xy=[260, 330]), lab("eHolo1", "房子設計圖", "House plan", "blue", "house+2", "chipsw+2", xy=[260, 330]),
            lab("eHolo2", "晶片版圖", "Chip layout", "amber", "chipsw+8", "foreign-24", xy=[820, 330]), lab("eLogos", "外商", "Foreign vendors", "blue", "foreign-20", "end", xy=[540, 330])],
 "run": [run("eTyping", "start", "s4:start", 4), run("eSig", "chipsw+6", "s4:start", 6), run("eOk", "verify+6", "s4:start", 4)],
 "overlay": [card("s3", "up-eda", "設計軟體：先畫好、驗過", "示意", {"eda": "eda", "arch": "arch", "house": "house", "chipsw": "chipsw", "verify": "verify", "foreign": "foreign", "syn": "syn", "cad": "cad", "sie": "sie"})]}
P["s4"] = {"zoom": [{"to": "ip", "at": CC, "dur": 1}],
 "shot": [shot(CC, IX - 1.5, -3.5, 38, 40, 1), shot("em-10", IX + 4.5, -1.2, 30, 24, 24)],
 "labels": [lab("iBin", "現成積木", "Ready-made", "blue", "lego+4", "snap+20", xy=[260, 330]), lab("iIo", "高速介面", "I/O block", "blue", "snap+26", "em-12", xy=[820, 330]),
            lab("iSec", "斷電記憶區塊", "Non-volatile memory", "amber", "key-4", "end", xy=[290, 330])],
 "run": [run("iSlotGlow", "start", "lego+10", 4), run("iSecGlow", "key-4", "s5:start", 4)],
 "overlay": [card("s4", "up-ip", "矽智財：現成的電路區塊", "公司說法", {"ip": "ip", "lego": "lego", "snap": "snap", "blk": "blk", "fee": "fee", "em": "em", "key": "key", "pw": "pw"})]}
P["s5"] = {"zoom": [{"to": "svc", "at": CC, "dur": 1}],
 "shot": [shot(CC, DX, -2.0, 44, 22, 1), shot("guc-2", DX, 0.5, 40, 10, 24)],
 "labels": [lab("dSpec", "規格", "Spec", "blue", "gc", "done", xy=[260, 330]), lab("dWafer", "晶圓廠代工", "Foundry makes wafers", "blue", "done+2", "spec+16", xy=[540, 330]), lab("dBox", "封測後出貨", "Packaged, shipped", "amber", "spec+18", "guc-4", xy=[820, 330]), lab("dAi", "客製 AI 晶片", "Custom AI chip", "amber", "ai-14", "end", xy=[540, 330])],
 "run": [run("dBelt", "start", "s6:start", 6), run("dRoll", "start", "s6:start", 6)] + [run(f"dLamp{i}", f"{c}", "s6:start", 4) for i, c in enumerate(["gc", "own", "done", "spec", "mass"])],
 "overlay": [card("s5", "up-svc", "設計服務：從規格做到量產", "公司說法、媒體報導", {"svc": "svc", "gc": "gc", "own": "own", "done": "done", "spec": "spec", "fab": "fab", "mass": "mass", "guc": "guc", "alc": "alc", "ai": "ai"})]}
COLX = X["COLX"]
CO_CUE = {"s6": {"聯發科": "mt", "瑞昱": "rt"}, "s7": {"聯詠": "nv", "奇景": "hx", "義隆": "el"}, "s8": {"群聯": "ph", "慧榮": "sm"}, "s9": {"信驊": "as"},
          "s10": {"祥碩": "am", "立錡": "rk"}, "s11": {"新唐": "nu", "原相": "px"}, "s12": {"南亞科": "na", "華邦電": "wb", "旺宏": "mx"}}
def mapcard(sid, title, t, hl):
    # coCue：卡內公司名逐家跟讀高亮（HudUpstream MapCard；念到哪家哪家變色，只換字色不改位置，不會造成重疊）
    return card(sid, "up-map", title, "公司官網、媒體報導", t, hl=hl, coCue=CO_CUE[sid])
def colshot(c, at, d=30, elev=26, dur=24): return shot(at, COLX[c], 1.0, d, elev, dur)
P["s6"] = {"zoom": [{"to": "prod", "at": SC("s6"), "dur": 1}],
 "shot": [shot(SC("s6"), PX, 2.0, 70, 30, 1), colshot(0, "ph-6")],
 "run": [run("pPhGlow", "ph", "s7:start", 4), run("pNetGlow", "net", "s7:start", 4), run("pNetPkt", "net", "s7:start", 6), run("pNetPkt2", "net+8", "s7:start", 6)],
 "overlay": [mapcard("s6", "賣晶片：照用途分", {"sell": "sell", "phone": "ph", "net": "net", "mt": "mt", "rt": "rt"}, ["phone", "net"])]}
P["s7"] = {"zoom": [{"to": "prod", "at": CC, "dur": 1}],
 "shot": [colshot(1, CC, dur=1), colshot(1, "touch-4", 32, 34)],
 "run": [run("pDispGlow", "disp", "s8:start", 4), run("pDispScan", "disp", "s8:start", 6), run("pTouchGlow", "touch", "s8:start", 4)],
 "overlay": [mapcard("s7", "顯示驅動、觸控", {"disp": "disp", "touch": "touch", "nv": "nv", "hx": "hx", "el": "el"}, ["disp", "touch"])]}
P["s8"] = {"zoom": [{"to": "prod", "at": CC, "dur": 1}],
 "shot": [colshot(2, CC, dur=1)],
 "run": [run("pSsdGlow", "ssd", "s9:start", 4), run("pSsdData", "slot", "s9:start", 6)],
 "overlay": [mapcard("s8", "SSD 控制晶片", {"ssd": "ssd", "ph": "ph", "sm": "sm"}, ["ssd"])]}
P["s9"] = {"zoom": [{"to": "prod", "at": CC, "dur": 1}],
 "shot": [colshot(2, CC, 30, 34, 1)],
 "run": [run("pBmcGlow", "bmc", "s10:start", 4), run("pBmcNet", "temp", "s10:start", 6)],
 "overlay": [mapcard("s9", "伺服器管理晶片", {"bmc": "bmc", "as": "as"}, ["bmc"])]}
P["s10"] = {"zoom": [{"to": "prod", "at": CC, "dur": 1}],
 "shot": [colshot(3, CC, dur=1), shot("far-4", COLX[3], 1.0, 30, 30, 18), shot("am", COLX[3], 1.0, 44, 26, 18), shot("box", COLX[3], 1.0, 30, 34, 18), shot("volt", COLX[3], 1.0, 44, 26, 18)],   # v7：plan 3.4 換鏡在「電壓」；原 rk+24（8 幀）落在立錡高亮段裡，移到 volt，拉遠時立錡 LOGO 落下看得到
 "run": [run("pHsGlow", "hs", "s11:start", 4), run("pHsSig", "far", "s11:start", 6), run("pHsSig2", "far+12", "s11:start", 6), run("pPowGlow", "pmic", "s11:start", 4), run("pPowFlow", "box", "s11:start", 6), run("pPowOut", "box+20", "s11:start", 6)],
 "overlay": [mapcard("s10", "高速介面、電源管理", {"hs": "hs", "pow": "pmic", "am": "am", "rk": "rk"}, ["hs", "pow"])]}
P["s11"] = {"zoom": [{"to": "prod", "at": CC, "dur": 1}],
 "shot": [colshot(4, CC, dur=1)],
 "run": [run("pMcuGlow", "mcu", "s12:start", 4), run("pOptGlow", "opt", "s12:start", 4)],
 "overlay": [mapcard("s11", "微控制器、光學感測", {"mcu": "mcu", "opt": "opt", "nu": "nu", "px": "px"}, ["mcu", "opt"])]}
P["s12"] = {"zoom": [{"to": "prod", "at": CC, "dur": 1}],
 "shot": [colshot(5, CC, dur=1), shot("fab-8", PX, 2.0, 70, 30, 30)],
 "run": [run("pMemGlow", "mem", "s13:start", 4)],
 "overlay": [mapcard("s12", "記憶體：自己設計也自己製造", {"mem": "mem", "na": "na", "wb": "wb", "mx": "mx"}, ["mem"])]}
P["s13"] = {"zoom": [{"to": "prod", "at": CC, "dur": 1}],
 "shot": [shot(CC, PX, 2.0, 70, 30, 1), shot("chip-8", PX, 2.0, 70, 30, 30)],
 "run": [run("pPhGlow", "chip", "s14:start", 4), run("pDispGlow", "use", "s14:start", 4), run("pBmcGlow", "tw-20", "s14:start", 4), run("pMemGlow", "tw-20", "s14:start", 4)],
 "overlay": [card("s13", "up-next", "整理：上游兩類", "示意", {"sum": "sum", "two": "two", "tool": "tool", "sw": "sw", "chip": "chip", "use": "use", "tw": "tw", "kw": "kw"})]}
for sid in EXTN:
    if EXTN[sid]: P[sid]["overlay"] = carry(sid) + P[sid]["overlay"]
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])

# ── 鏡頭高度與距離：由 rect-probe 調校（主素材框落在 y≈380–1060，中央一半不碰頁首讀數與下方示意卡），數值見 README ──
SHOT_TUNE = {"s1#0": [-2.28, 79.09], "s1#1": [-1.44, 73.0], "s1#2": [-0.56, 52.28], "s2#0": [-2.48, 74.06], "s2#1": [3.0, 64], "s3#0": [3.48, 52.9], "s3#1": [3.74, 50.46], "s3#2": [3.36, 50.6], "s4#0": [-1.4, 50.26], "s4#1": [1.24, 39.81], "s5#0": [1.24, 50.6], "s5#1": [3.31, 52.9], "s8#1": [1.8, 60], "s6#0": [-0.33, 92.57], "s6#1": [0.75, 48], "s7#0": [0.75, 48], "s7#1": [1.67, 48], "s8#0": [2.39, 48], "s9#0": [2.33, 48], "s10#0": [2.39, 48], "s11#0": [1.36, 48], "s12#0": [1.12, 48], "s12#1": [1.69, 80.5], "s13#0": [1.69, 80.5], "s13#1": [1.69, 80.5]}
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE: o["y"], o["d"] = SHOT_TUNE[k]
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("board", "晶片從哪來（示意）", "WHERE CHIPS COME FROM", "30 cm", "5 cm"), lv("map", "上游分兩類（示意）", "TWO KINDS", "1 m", "20 cm"),
          lv("eda", "設計軟體（示意）", "EDA", "1 m", "20 cm"), lv("ip", "矽智財（示意）", "SILICON IP", "10 mm", "2 mm"),
          lv("svc", "設計服務（示意）", "DESIGN SERVICE", "5 m", "1 m"), lv("prod", "產品地圖（示意）", "PRODUCT MAP", "1 m", "20 cm"), lv("next", "上游回顧（示意）", "RECAP", "1 m", "20 cm")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-upstream", "seriesFirst": True, "_開場豁免": "Andy 2026/11/30：總覽片「上游需要獨立，不用說明上集提到這類言論，直接說明整個流程」→ 不接前一集、kicker 不寫「接上集」（validate-three 開場銜接檢查以 seriesFirst 豁免；仍保留 3 秒內問句鉤子）", "title": "上游總覽：晶片設計公司有哪幾類（科技透明圈）", "asOf": ASOF, "styleVersion": 3, "stage": "three",
       "channel": {"name": "科技透明圈", "tag": "上游：晶片設計", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指第三版（tech-andy-fixes 第 34 條）；第 43 條 API 配音由 tts-pitch-take.sh"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意，非特定廠牌實機"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["晶片設計", "有哪幾類"], "sub": "工具・服務・產品", "frame": 40}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
subst = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
for s in scenes:
    t = s.get("tts") or ""
    for r in subst:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z]|[A-Z]{2}", t): bad.append((s["id"], "數字或英文（大寫字母要拆開念）"))
n = sum(len(re.sub(r"[，。？！、；：\s]", "", s.get("narration") or "")) for s in scenes)
tot = sum(s["durationSec"] for s in scenes)
print("念稿字數", n, "問題", bad, "無聲估計片長", round(tot, 1), "秒；公司卡延長", EXTN)
if _tl:
    def fr(sid, a):
        if ":" in a: sid, a = a.split(":")
        m = re.match(r"([a-z0-9]+?)([+-]\d+)?$", a); c, o = m.group(1), int(m.group(2) or 0); t = _tl[sid]
        b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["startFrame"] + t["durationFrames"]}.get(c)
        return (b if b is not None else next(x["frame"] for x in t["cues"] if x["id"] == c)) + o
    short = [(sc["id"], l["text"], fr(sc["id"], l["until"]) - fr(sc["id"], l["at"])) for sc in scenes for l in sc["props"].get("labels", [])]
    print("標籤 <45 幀：", [x for x in short if x[2] < 45])
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
