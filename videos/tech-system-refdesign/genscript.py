"""tech-system-refdesign 腳本產生器：python3 videos/tech-system-refdesign/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
系統廠系列第 2 集「參考設計」：輝達先畫好參考藍圖（模組化參考設計、八顆繪圖晶片主板），系統廠照圖選配、包外圍。寫法照 tech-upstream/genscript.py。
念稿：tw-rotation social/tc/queue/20270117_system_refdesign/script.md（旁白一字不改；本資料夾 script.md 為取用當下的副本）。
產生：python3 videos/tech-system-refdesign/genscript.py → node scripts/three/silent-timeline.mjs tech-system-refdesign → 再跑一次本檔（cue 來自 timeline.json）。配音後 align 再跑一次本檔。
2D 卡：src/components/three/HudRefdesign.tsx（ref-*）。來源：research.md。分鏡：storyboard.md（s1–s13 對應分鏡 s1a…s7，s14 片尾卡）。
Andy 規則：第 38 條不加運作音效；第 39 條旁白間無聲 ≤1 秒；第 40 條公司卡 ≥1.2 秒×家數＋1.5、念完最後一家後 ≥1 秒才換幕；第 47 條 HOLD 0.35；
lessons 101 畫面不放查證日期；#116 LOGO 照放（Commons 原檔）；12-04 新② 機身不印華碩、技嘉字樣、畫面不放「無合作關係」聲明；s6 預告照念稿保留「下一集」。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
S = [
("s1", "hook", "一櫃用輝達晶片的 AI 伺服器，系統廠想怎麼做就怎麼做嗎？",
 ["一櫃用輝達晶片的", "AI 伺服器", "系統廠想怎麼做", "就怎麼做嗎？"], ["A rack of AI servers", "built on NVIDIA chips:", "can system makers build them", "any way they like?"],
 [("rack", "一櫃"), ("nv", "輝達"), ("ai", "伺服器"), ("free", "想怎麼做")], ["機櫃", "AI 伺服器"], ["示意動畫"], 0.0),
("s2", "hook", "其實輝達先畫好了一套參考藍圖，讓系統廠選用。",
 ["其實輝達先畫好了", "一套參考藍圖", "讓系統廠選用。"], ["Actually, NVIDIA first drew", "a reference blueprint", "for system makers to adopt."],
 [("nv", "輝達"), ("print", "參考藍圖"), ("pick", "選用")], ["參考藍圖"], ["輝達 Computex 2023 新聞稿"], 0.15),
("s3", "analogy", "像連鎖店的公版店面設計圖：先標好設備放哪、接口多大，",
 ["像連鎖店的", "公版店面設計圖", "先標好設備放哪", "接口多大"], ["Like a chain store's", "standard floor plan:", "it marks where equipment goes", "and how big the hookups are,"],
 [("chain", "連鎖店"), ("plan", "設計圖"), ("pos", "設備放哪"), ("port", "接口多大")], ["公版店面設計圖"], ["示意動畫"], 0.15),
("s4", "analogy", "照圖施工，設備一送到就裝得上；",
 ["照圖施工", "設備一送到", "就裝得上；"], ["build to the plan,", "and once equipment arrives", "it fits right in;"],
 [("build", "照圖施工"), ("arrive", "一送到"), ("fit", "裝得上")], ["照圖施工"], ["示意動畫"], 0.0),
("s5", "analogy", "店面大小，各店自己選。",
 ["店面大小", "各店自己選。"], ["the store size", "each shop picks itself."],
 [("size", "店面大小"), ("own", "自己選")], ["店面大小"], ["示意動畫"], 0.0),
("s6", "mechanism", "輝達的模組化參考設計也是這樣：先定好機殼裡，繪圖晶片、處理器、網路晶片放哪、怎麼接，",
 ["輝達的模組化參考設計", "也是這樣", "先定好機殼裡", "繪圖晶片 處理器", "網路晶片放哪", "怎麼接"],
 ["NVIDIA's modular reference design", "works the same way:", "it first sets, inside the chassis,", "where GPUs and CPUs", "and networking chips go", "and how they connect,"],
 [("mgx", "模組化參考設計"), ("case", "機殼"), ("gpu", "繪圖晶片"), ("cpu", "處理器"), ("dpu", "網路晶片"), ("how", "怎麼接")], ["模組化參考設計", "GPU", "CPU", "DPU"], ["輝達 MGX 產品頁"], 0.15),
("s7", "mechanism", "系統廠再挑要搭哪幾樣。輝達說能組出一百多款。",
 ["系統廠再挑", "要搭哪幾樣", "輝達說", "能組出一百多款。"], ["Then system makers choose", "which ones to combine.", "NVIDIA says", "over 100 combinations are possible."],
 [("pick", "再挑"), ("mix", "哪幾樣"), ("nv", "輝達說"), ("many", "一百多款")], ["選配", "100 多種組合"], ["輝達 MGX 產品頁、2023 新聞稿"], 0.0),
("s8", "mechanism", "另一套做法：常見的是輝達把八顆繪圖晶片裝在同一塊主板上、用高速通道連好，",
 ["另一套做法", "常見的是輝達把", "八顆繪圖晶片", "裝在同一塊主板上", "用高速通道連好"], ["Another approach:", "commonly, NVIDIA puts", "eight GPUs", "on a single baseboard,", "linked by high-speed connections,"],
 [("other", "另一套做法"), ("nv", "輝達"), ("eight", "八顆"), ("board", "同一塊主板"), ("link", "高速通道")], ["HGX", "8 顆 GPU", "NVLink"], ["輝達 HGX 產品頁"], 0.15),
("s9", "mechanism", "系統廠負責機殼、電源和散熱，",
 ["系統廠負責", "機殼 電源和散熱"], ["while system makers handle", "the chassis, power and cooling,"],
 [("case", "機殼"), ("psu", "電源"), ("cool", "散熱")], ["機殼", "電源", "散熱"], ["輝達 HGX 產品頁、Network World"], 0.0),
("s10", "analogy", "就像整套廚房設備先組好送來，店家只管裝潢水電。",
 ["就像整套廚房設備", "先組好送來", "店家只管", "裝潢水電。"], ["like a full kitchen set", "delivered pre-assembled,", "so the shop only handles", "decor, water and power."],
 [("kit", "整套廚房"), ("pre", "組好送來"), ("shop", "店家"), ("deco", "裝潢水電")], ["整套廚房"], ["示意動畫"], 0.0),
("s11", "example", "台灣的華碩、技嘉，都有用這塊主板做的伺服器。",
 ["台灣的華碩 技嘉", "都有用這塊主板", "做的伺服器。"], ["In Taiwan, ASUS and GIGABYTE", "both have servers built", "on this baseboard."],
 [("tw", "台灣"), ("asus", "華碩"), ("gb", "技嘉"), ("board", "這塊主板"), ("srv", "伺服器")], ["華碩", "技嘉"], ["華碩伺服器官網、技嘉新聞稿"], 0.15),
("s12", "next", "下一集，照圖裝第一層：機殼、電源和風扇。",
 ["下一集", "照圖裝第一層", "機殼 電源和風扇。"], ["Next episode:", "building the first layer to plan:", "chassis, power and fans."],
 [("next", "下一集"), ("l1", "第一層"), ("case", "機殼"), ("psu", "電源"), ("fan", "風扇")], ["第一層", "機殼", "電源", "風扇"], ["示意動畫"], 0.15),
("s13", "cta", "留言「參考設計」，我把完整解說傳給你。",
 ["留言「參考設計」", "我把完整解說", "傳給你。"], ["Comment \"reference design\"", "and I'll send you", "the full explainer."],
 [("kw", "參考設計"), ("send", "完整解說")], ["參考設計"], ["示意動畫"], 0.15),
]
# v7（照 tech-upstream run-v7.sh）：TECH_HOLD 幕間停頓（預設 0.35＝舊版；v7 乙案 0.80，tail≈0.95）、TECH_RAMP 動作／推鏡 ramp（預設 6；v7 12）
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.35"))
RAMP = int(os.environ.get("TECH_RAMP", "6"))
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["下一支", "前一集", "上集", "大廠", "龍頭", "最大", "第一名", "市占", "排名"]   # 12-04 新②：本集「下一集」不在禁用清單（s12 預告照念稿）
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；「」]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    hold = HOLD_SEC   # v6＝0.35；v7 TECH_HOLD=0.80（12-04 乙案）
    dur = round(0.2 + head + nch / 5.2 + hold, 1)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [{"id": a, "text": b} for a, b in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = hold
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "參考設計", "title": "AI 伺服器能自由設計嗎？", "size": 76, "top": 272}
scenes.append({"id": "s14", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["參考藍圖", "照圖選配"], "comment": "參考設計", "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-upstream）═════
FAR = "s14:start+400"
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
def slide(lay, at, dur=20, **off):
    """從 off（dx／dz）滑進定位：到 at 之前藏起並停在偏移處（畫面外），at 起滑入。
    12-04 r2（物理必改 1）：位移和透明度拆開——只在起點（畫面外）用 2 幀淡入，滑動全程不透明"""
    vis(lay, [(f"{at}-2" if not re.search(r"[+-]\d+$", at) else at, FAR)], 1)
    d = {"layer": lay, "at": T0, "until": at, "dur": dur}; d.update(off); VIS.append(d)
    VIS.append({"layer": lay, "at": T0, "until": at, "dur": 2, "opacity": 0})
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def plug(lay, outs, dy=0.45, dur=9):
    """12-04 r2（物理必改 5）：模組插拔——outs＝不在插槽裡的區間 [(a, b)]：a 起 9 幀往上抽出、到頂才隱藏；b 前 2 幀在插槽上方出現，b 起受重力垂直落進插槽（小回彈）"""
    for a, b in outs:
        VIS.append({"layer": lay, "at": a, "until": b, "dur": dur, "dy": dy, "fallIn": True, "bounce": 0.05})
        VIS.append({"layer": lay, "at": a if a == T0 else at_off(a, dur - 1), "until": at_off(b, -2), "dur": 2, "opacity": 0})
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
EXTN = {"s3": ext_frames("s2", 1, "nv", 2), "s12": ext_frames("s11", 2, "gb", 2)}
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
# 12-04 r2：滑入起點偏移（起點要在畫面外；數值由 PER=1 rect-probe 量過）
RPDX, SDX, LDX, HDX, HDZ, LDZ = 30.0, 20.0, 23.0, 22.0, 30.0, 30.0   # 12-04 r4：LDZ 5→30，托盤起點在畫面下緣外（rect-probe：f1675 上緣 y1992＞1920）
RX, TX, MX, GX, VX, LX, KX, SMX, LGX = X["RX"], X["TX"], X["MX"], X["HX"], X["VX"], X["LX"], X["KX"], X["SMX"], X["LGX"]
# ── 站 R（s1–s2）：念到「想怎麼做」三台伺服器各自抽出不同長度；s2 藍圖紙從右側滑進攤開、機櫃退後變淡；念到「選用」藍圖上出現三個小勾 ──
for lay, dz, k in (("rSv1", 1.6, 0), ("rSv2", 3.0, 1), ("rSv3", 0.9, 2)):
    VIS.append(mv(lay, f"s1:free{k * 5 - 4:+d}", "s3:voice+6", 14, dz=dz))
slide("rPrint", "s2:nv", 24, dx=RPDX)
for lay in ("rRack", "rSv0", "rSv1", "rSv2", "rSv3", "rNet"):
    VIS.append(mv(lay, "s2:nv", "s3:voice+6", 20, dz=-3.0))
    VIS.append(hid(lay, "s2:print", "s3:voice+6", 16, 0.5))
drop("rPrintOk", "s2:pick-2", 0.6, 10, 0.04)
# ── 站 T（s3–s5）：地板虛線框念到「設備放哪」亮起；s4 三件設備各自從門口推進定位；s5 左右兩間小店、大店落下 ──
vis("tFrame", [("s3:pos-6", FAR)], 2)
# 12-04 r2（物理必改 1、2）：三台推車從店門外（畫面外）推進，全程不透明；輪子照推進距離÷半徑轉（同一段緩動，CART_D 由 gen-model 定）
TEQ_AT = {"tEqC": "s4:build-12", "tEqF": "s4:build+12", "tEqO": "s4:arrive-2"}; TDUR = 40
for lay, a in TEQ_AT.items(): slide(lay, a, TDUR, dx=float(INFO["CART_D"][lay]))   # 推車從側門外橫向推進（起點在畫面外），推完再留在位置格上
# 12-04 r2（物理必改 3）：小店、大店從畫面左右兩側沿地面水平滑進（不再從天而降）
slide("tSmall", "s5:size-14", 20, dx=-SDX); slide("tLarge", "s5:size-10", 20, dx=LDX)   # 12-04 r3（物理 r2 建議 1）：小店 size+6、大店 size+10 到位，尺寸牌到位後才出（見 P["s5"] labels，各留 ≥45 幀）
# ── 站 M（s6–s7）：s6 只有空位置格（念到哪種就亮哪種格）；s7 四種組合輪播（4 顆＋處理器｜2 顆＋處理器＋網路晶片｜1 顆＋處理器＋網路晶片｜全裝），念到一百多款後方湧出縮圖牆 ──
# 12-04 r2（機構必改 5、物理必改 5）：s6 念到哪種就把實體模組垂直插進格（繪圖晶片 4 片依序、處理器、網路晶片）；
# s7 選配：①4 顆＋處理器（網路晶片抽出）②2 顆＋處理器＋網路晶片（先抽出 2 片，再插網路晶片）③1 顆＋處理器＋網路晶片 ④念到一百多款全部插回；前一組退完才進下一組
for k in range(4): plug(f"mG{k}", [(T0, f"s6:gpu{3 * k:+d}")] + ([("s7:nv-6", "s7:many-4")] if k == 1 else [("s7:mix-6", f"s7:many{3 * (k - 2):+d}")] if k >= 2 else []))
plug("mCpu", [(T0, "s6:cpu")])
plug("mDpu", [(T0, "s6:dpu"), ("s7:pick-4", "s7:mix+10")])
# 縮圖牆：立在機殼後方地面，原地淡入（不移動、不落下）
VIS.append({"layer": "mWall", "at": T0, "until": "s7:nv+14", "dur": 10, "opacity": 0})   # 鏡頭快拉遠到定位才淡入
VIS.append(hid("mWall", "s8:voice-17", FAR, 4, 0))   # 換站平移前先收掉（不跟著平移拉進頁首）
# ── 站 H（s8–s9）：念到「八顆」八顆晶片依序亮起（左到右、後排到前排）；念到「高速通道」走線亮起；s9 機殼框、電源、風扇牆依序裝上 ──
# 12-04 r2（物理必改 6、機構必改 2）：主板一開始就在機殼底盤上；左、右側板與後板從畫面外水平合攏；電源從後方插入；風扇模組由上往下扣進風扇框
# 順序：左側板→後板（沿後緣從左側滑進）→電源（右側還開著，從右側推進後方電源艙，念到「電源」時到位）→右側板最後合上
slide("hCaseL", "s9:case-12", 18, dx=-HDX); slide("hCaseB", "s9:case-6", 20, dx=-40.0)
slide("hPsu", "s9:psu-20", 20, dx=40.0); slide("hCaseR", "s9:psu+2", 18, dx=HDX)
plug("hFan", [(T0, "s9:psu+4")], dy=1.6, dur=10)
# ── 站 K（s10）：整套廚房推車送入；念到「裝潢水電」牆面裝潢板落下、水電管線接上 ──
KAT, KDUR = "s10:kit-14", 36
slide("kKit", KAT, KDUR, dx=float(INFO["CART_D"]["kKit"]))   # 從右側送貨門外（畫面外）沿後牆根推進
drop("kDecor", "s10:deco-6", 2.0, 14); vis("kConn", [("s10:deco+8", FAR)], 3)
# ── 站 L（s12–s13）：上層暗掉；第一層虛線輪廓先亮，念到機殼、電源、風扇依序變實體 ──
VIS.append(hid("lUp", "s12:voice+6", FAR, 12, 0.22))
# 12-04 r2（物理重疊 3）：推近第一層前，上層樓與整座高櫃淡出，換成只到第一層上方的矮櫃段（不伸進頁首與標籤帶）
VIS.append(hid("lUp", "s12:l1-14", FAR, 12, 0.0)); VIS.append({"layer": "lBase", "at": T0, "until": "s12:l1-14", "dur": 12, "opacity": 0})
# 托盤沿滑軌從前方（畫面外）推進機櫃、電源從後方插入、風扇模組由上往下扣進
# 12-04 r4（物理 r3 必改 1：f1675 托盤在畫面中央半透明浮現）：起點改到畫面下緣外（LDZ 30），沿滑軌方向往機櫃推進，
# 2 幀淡入發生在畫面外。推進途中由同形複本 lCaseIn（背景層）代演，正本 lCase／lPsu 同步移動但隱藏，
# 到位那一幀（case+16）原地交棒：複本演到 case+16、正本 case+17 起出現，沒有重疊也沒有空格
slide("lCaseIn", "s12:case-4", 20, dz=LDZ); VIS.append(hid("lCaseIn", "s12:case+16", FAR, 1, 0))
for lay in ("lCase", "lPsu"):   # 電源出廠裝在托盤裡，跟托盤一起推入
    vis(lay, [("s12:case+16", FAR)], 1)
    VIS.append({"layer": lay, "at": T0, "until": "s12:case-4", "dur": 20, "dz": LDZ})
plug("lFan", [(T0, "s12:psu+4")], dy=1.0, dur=10)

# 12-04 r2（物理必改 7）：換站不再硬切——鏡頭從上一站平移到下一站（voice-14 起 18 幀緩動，站間相隔 60、途中不經過別站），
# 平移期間兩站都在；新站 voice-16 出現、舊站 voice+5（平移結束後、已在畫面外）才藏
PAN0, PAN = -14, 18
STATION_CHANGE = {"s3", "s6", "s8", "s10", "s11", "s12"}
def W(k): return f"s{k}:voice{PAN0 - 2:+d}"
def E(k): return f"s{k}:voice{PAN0 + PAN + 1:+d}"
STA = {"r": [(T0, E(3))], "t": [(W(3), E(6))], "m": [(W(6), E(8))], "h": [(W(8), E(10))], "k": [(W(10), E(11))],
       "v": [(W(11), E(12))], "l": [(W(12), FAR)]}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))

# ═════ 各幕 ═════
P = {}
P["s1"] = {"zoom": [{"to": "rack", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", RX, 11.0, 70, 42, 1, yaw=0.0), shot("start", RX, 10.5, 56, 14, 75), shot("free-8", RX + 1.0, 10.0, 50, 10, 30)],
 "shift": VIS,
 "run": [run("rLed", "start-30", "s3:start", 6), run("rFanSpin", "start-30", "s3:start", 6)],
 "labels": [],
 "overlay": [sec("ref-hook", "start", nxt("s1"), "AI 伺服器", "", {"rack": "rack", "nv": "nv", "free": "free"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "rack", "at": CC, "dur": 1}],
 "shot": [shot(CC, RX, 10.5, 50, 8, PAN), shot("print-4", RX, 10.4, 60, 6, 30)],
 "run": [run("rPrintGlow", "print", "s3:start", 6)],
 "labels": [lab("rPrint", "參考藍圖", "Reference blueprint", "blue", "print-2", "end", xy=[540, 330])],
 "overlay": [card("s2", "ref-print", "參考藍圖", "輝達說法", {"nv": "nv", "print": "print", "pick": "pick"})]}
P["s3"] = {"zoom": [{"to": "shop", "at": SC("s3"), "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", TX, 3.5, 34, 40, PAN), shot("plan-6", TX, 3.8, 30, 26, 30), shot("port-6", TX + 2.0, 2.6, 22, 14, 24)],
 "run": [run("tFrameGlow", "pos", "s6:start", 4), run("tSockGlow", "port", "s6:start", 4)],
 "labels": [lab("tPlan", "設備位置", "Equipment spots", "blue", "pos-2", "end", xy=[300, 330]), lab("tSock", "接口尺寸", "Hookup sizes", "amber", "port-10", "end", xy=[780, 330])],
 "overlay": [card("s3", "ref-shop", "比喻：公版店面設計圖", "", {"plan": "plan", "pos": "pos", "port": "port"}, step=1)]}
P["s4"] = {"zoom": [{"to": "shop", "at": CC, "dur": 1}],
 "run": [run(f"{lay}Whl", a, "s14:end", TDUR) for lay, a in TEQ_AT.items()],
 "shot": [shot(CC, TX, 3.2, 32, 24, PAN)],   # v7 停留：本幕 3.5 秒只留一鏡（原 fit 再推一次）
 "labels": [lab("tShop", "照圖施工", "Build to plan", "blue", "build", "end", xy=[540, 330])],
 "overlay": [card("s4", "ref-shop", "比喻：公版店面設計圖", "", {"plan": "build", "pos": "build", "port": "build", "build": "build", "fit": "fit"}, step=2)]}
P["s5"] = {"zoom": [{"to": "shop", "at": CC, "dur": 1}],
 "shot": [shot(CC, TX + 5.0, 3.8, 66, 34, PAN)],   # v7 停留：本幕 2.7 秒只留一鏡（三間店全景），原 size／own 兩次換鏡拿掉
 "labels": [lab("tSmall", "小店", "Small", "blue", "size+7", "end", xy=[220, 330]), lab("tShop", "中店", "Medium", "blue", "size", "end", xy=[540, 330]), lab("tLarge", "大店", "Large", "amber", "size+11", "end", xy=[860, 330])],
 "overlay": [card("s5", "ref-shop", "比喻：公版店面設計圖", "", {"plan": "size", "pos": "size", "port": "size", "build": "size", "fit": "size", "size": "size", "own": "own"}, step=3)]}
P["s6"] = {"zoom": [{"to": "mgx", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", MX, 1.5, 54, 52, PAN), shot("case-6", MX, 1.2, 50, 50, 30)],
 "run": [run("mGpuHi", "gpu", "cpu"), run("mCpuHi", "cpu", "dpu"), run("mDpuHi", "dpu", "how"), run("mGridGlow", "how", "s7:start"), run("mTraceFlow", "how", "s8:start"), run("mFanSpin", "start", "s8:start")],
 "labels": [lab("mGpu", "繪圖晶片", "GPU", "blue", "gpu-2", "end", xy=[230, 330]), lab("mCpu", "處理器", "CPU", "blue", "cpu-2", "end", xy=[500, 330]), lab("mDpu", "網路晶片", "DPU", "amber", "dpu-2", "end", xy=[880, 330])],
 "overlay": [card("s6", "ref-mgx", "模組化參考設計（MGX）", "輝達說法", {"nv": "mgx", "case": "case", "gpu": "gpu", "cpu": "cpu", "dpu": "dpu", "how": "how"}, step=1)]}
P["s7"] = {"zoom": [{"to": "mgx", "at": CC, "dur": 1}],
 "shot": [shot(CC, MX, 1.2, 50, 50, PAN), shot("nv", MX, 9.0, 78, 30, 28)],
 "labels": [lab("mWall", "100 多種組合（輝達說法）", "100+ combinations (per NVIDIA)", "amber", "nv+28", "end", xy=[540, 296])],
 "overlay": [card("s7", "ref-mgx", "模組化參考設計（MGX）", "輝達說法", {"nv": "pick", "gpu": "pick", "cpu": "pick", "dpu": "pick", "how": "pick", "pick": "pick", "mix": "mix", "many": "many"}, step=2)]}
P["s8"] = {"zoom": [{"to": "hgx", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", GX, 1.5, 62, 48, PAN), shot("eight-8", GX, 1.5, 56, 56, 30)],
 "run": [run(f"hGpu{k}", f"eight{k * 7 - 2:+d}", "s10:start", 4) for k in range(8)] + [run("hLinkGlow", "link", "s10:start", 6), run("hLinkFlow", "link", "s10:start", 6)],
 "labels": [lab("hGpu", "八顆晶片主板", "HGX: 8 GPUs on one board", "blue", "eight-2", "end", xy=[330, 330]), lab("hLink", "高速通道", "NVLink", "amber", "link-2", "end", xy=[790, 330])],
 "overlay": [card("s8", "ref-hgx", "八顆晶片主板（HGX）", "輝達說法", {"nv": "nv", "eight": "eight", "board": "board", "link": "link"}, step=1)]}
P["s9"] = {"zoom": [{"to": "hgx", "at": CC, "dur": 1}],
 "shot": [shot(CC, GX, 2.0, 68, 46, PAN)],   # v7 停留：開幕就拉遠（原 case-16），後板滑入前已到位   # 12-04 r3：拉遠提前在後板滑到位前完成，後板上緣不會從「機殼」標籤後面經過
 "run": [run("hFanSpin", "psu+6", "s10:start", 6)],
 "labels": [lab("hCase", "機殼", "Chassis", "blue", "case", "end", xy=[220, 330]), lab("hPsu", "電源", "Power", "blue", "psu-6", "end", xy=[540, 330]), lab("hFan", "散熱", "Cooling", "amber", "psu+6", "end", xy=[860, 330])],
 "overlay": [card("s9", "ref-hgx", "八顆晶片主板（HGX）", "輝達說法", {"nv": "start", "eight": "start", "board": "start", "link": "start", "case": "case", "psu": "psu", "cool": "cool"}, step=2)]}
P["s10"] = {"zoom": [{"to": "kit", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", KX, 3.0, 32, 24, PAN), shot("deco-8", KX, 4.0, 30, 14, 30)],
 "run": [run("kConnGlow", "deco+8", "s11:start", 4), run("kKitWhl", KAT, "s14:end", KDUR)],
 "labels": [lab("kKit", "整套廚房先組好", "Kitchen set, pre-assembled", "blue", "kit", "end", xy=[540, 330])],
 "overlay": [card("s10", "ref-hgx", "比喻：整套廚房設備", "", {"nv": "start", "eight": "start", "board": "start", "link": "start", "case": "start", "psu": "start", "cool": "start", "kit": "kit", "deco": "deco"}, step=3)]}
P["s11"] = {"zoom": [{"to": "tw", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", VX, 3.0, 20, 14, PAN), shot("board-12", VX, 3.4, 20, 34, 24)],   # 12-04 r2：念到「這塊主板」鏡頭抬高，透過半透明上蓋看到內部亮起的八顆晶片主板
 "run": [run("vLedL", "asus", "s12:start", 4), run("vLedR", "gb", "s12:start", 4), run("vInL", "board", "s12:start", 6), run("vInR", "board", "s12:start", 6), run("vFanSpin", "start", "s12:start", 6)],
 "labels": [],
 "overlay": [card("s11", "ref-tw", "台灣的例子", "公司官網", {"tw": "tw", "asus": "asus", "gb": "gb", "board": "board"})]}
# 12-04 r4：托盤改從畫面下緣外推進，「機殼」標籤延到 case+10（托盤已進到字卡上方）才出，引線不再往下穿過字卡指到畫面外
P["s12"] = {"zoom": [{"to": "l1", "at": SC("s12"), "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", LX, 10.0, 52, 18, PAN), shot("l1-6", LX, 2.8, 30, 32, 24)],
 "run": [run("lOutGlow", "start", "case", 4), run("lCaseHi", "case", "s14:end", 4), run("lPsuHi", "psu-6", "s14:end", 4), run("lFanSpin", "psu+6", "s14:end", 6)],
 "labels": [lab("lCase", "機殼", "Chassis", "blue", "case+10", "end", xy=[220, 330]), lab("lFan", "風扇", "Fans", "amber", "psu+6", "end", xy=[540, 330]), lab("lPsu", "電源", "Power", "blue", "psu-6", "end", xy=[860, 330])],
 "overlay": [card("s12", "ref-next", "下一集：第一層", "", {"next": "next", "l1": "l1", "case": "case", "psu": "psu", "fan": "fan"})]}
P["s13"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot(CC, LX, 2.8, 30, 32, PAN)],
 "overlay": [card("s13", "ref-cta", "想看完整解說？", "", {"kw": "kw", "send": "send"})]}
for sid in EXTN:
    if EXTN[sid]: P[sid]["overlay"] = carry(sid) + P[sid]["overlay"]
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):   # 標籤留到本幕結束（下一幕開頭前 1 幀），不跨幕（precheck S5）；下一幕換站時在平移前收掉
        if l["until"] == "end": l["until"] = f"{nid}:voice{PAN0 - 2:+d}" if nid in STATION_CHANGE else f"{nid}:voice-12"

# ── v7 鏡頭停留（pace-check v7：非 hl 的 cue 視為換鏡，一般 ≥1.5 秒、公司卡 ≥2.0 秒）──
# 只有被 shot() 當起點的 cue 才是換鏡；其餘 cue（標籤、高亮、模組插拔、字卡步驟）是同框跟讀 → hl=True。s11「華碩」那一鏡＝公司卡（co）。
CO_CUES = {("s11", "asus")}
for sc in scenes:
    anchors = set()
    for o in sc["props"].get("shot", []):
        m = re.match(r"([A-Za-z][A-Za-z0-9]*)", str(o["at"]))
        if m and m.group(1) not in ("start", "voice", "end", "free_"): anchors.add(m.group(1))
    for c in sc.get("cues", []):
        if c["id"] not in anchors: c["hl"] = True
        if (sc["id"], c["id"]) in CO_CUES: c["co"] = True
    sc["shotCues"] = sorted(anchors & {c["id"] for c in sc.get("cues", [])})

# ── 鏡頭高度與距離：由 rect-probe 調校（主素材框落在 y≈380–1060），數值見 README ──
_stp = os.path.join(HERE, "shot_tune.json")
SHOT_TUNE = json.load(open(_stp)) if os.path.exists(_stp) else {}
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE: o["y"], o["d"] = SHOT_TUNE[k]
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("rack", "AI 伺服器機櫃", "AI SERVER RACK", "2 m", "50 cm"), lv("shop", "比喻：連鎖店面", "CHAIN STORE", "5 m", "1 m"),
          lv("mgx", "模組化參考設計", "MODULAR DESIGN", "50 cm", "10 cm"), lv("hgx", "八顆晶片主板", "8-GPU BASEBOARD", "50 cm", "10 cm"),
          lv("kit", "比喻：整套廚房", "KITCHEN SET", "3 m", "1 m"), lv("tw", "台灣的例子", "TAIWAN EXAMPLES", "1 m", "20 cm"),
          lv("l1", "下一集：第一層", "NEXT: LAYER 1", "2 m", "50 cm"), lv("end", "參考設計", "REFERENCE DESIGN", "2 m", "50 cm")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-system-refdesign", "title": "參考設計：AI 伺服器的藍圖，輝達先畫好（科技透明圈）", "asOf": "2026/12/04", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "系統廠系列第 2 集：念稿開場不接上一集（script.md：系統廠總覽才剛講分工，本集鉤子自成一題）→ kicker 不寫「接上集」",
       "channel": {"name": "科技透明圈", "tag": "系統廠：參考設計", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指第三版（tech-andy-fixes 第 34 條）；第 43 條 API 配音由 tts-gate-take.sh（本棒不配音）"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["AI 伺服器", "誰先畫藍圖"], "sub": "參考設計・選配・主板", "frame": 40}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
for s in scenes:
    t = s.get("tts") or ""
    for r in SUBST:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z]|[A-Z]{2}", t): bad.append((s["id"], "數字或英文（大寫字母要拆開念）"))
n = sum(len(re.sub(r"[，。？！、；：「」\s]", "", s.get("narration") or "")) for s in scenes)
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
