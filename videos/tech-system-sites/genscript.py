"""tech-system-sites 腳本產生器：python3 videos/tech-system-sites/genscript.py → script.json（自動先跑 gen-map.py＋gen-model.mjs 產 model.json）
系統廠系列第 6 集「組裝地點：台灣、墨西哥、德州」。寫法照 tech-system-l6/genscript.py（S-03，獨立機構 8.3／物理 8.2）。
念稿：本資料夾 script.md（tw-rotation claude/tc-system-s06 a2e215f1，旁白一字不改；有新版時同步本檔 S 與 script.md）。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-system-sites → 再跑一次本檔（cue 來自 timeline.json）。配音後 align 再跑一次本檔。
2D 卡：src/components/three/HudSites.tsx（sites-*）。動畫腳本：plan.md。地圖：gen-map.py（Natural Earth）。
步調（12-04 Andy 定）：換幕停頓 0.95 秒（上限 1.0）＝hold 0.80＋下一幕 headSec 0.15；段內字速 SPEED 估 4.64 字／秒（script.md 口徑）。
鏡頭：cue 旗標 hl＝同卡高亮跟讀（不換鏡）、co＝公司卡（換卡、可換鏡）；本檔結尾以 timeline.json 驗「換鏡 ≥1.5 秒、公司卡 ≥2.0 秒、輝達卡 ≥2.5 秒」，
公司卡期間單一靜止鏡頭（tech-review-deductions：flipchip 公司卡換鏡扣分）→ 每張公司卡從出現到下一張卡（或幕尾）之間不排鏡頭關鍵格。
規則：#101 無查證日期框；#116 LOGO（Commons 原檔）；#121 無合作聲明、示意越像越好；#122 tts 逐條套 tts-subst.json、禁用字；#123 外商只有輝達、輝達卡 ≥2.5 秒。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-system-sites"
if os.path.exists("/tmp/claude-0/s/016336053166/scratchpad/geo/ne_50m_land.geojson") or not os.path.exists(os.path.join(HERE, "map-parts.json")):
    subprocess.run(["python3", os.path.join(HERE, "gen-map.py")], check=True)
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
MAP = json.load(open(os.path.join(HERE, "map-parts.json")))["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.80"))   # Andy 12-04：換幕 tail 0.95（上限 1.0）＝hold 0.80＋head 0.15
SPEED = float(os.environ.get("TECH_SPEED", "4.64"))
# 幕格式：(id, beat, 念稿, 中文字幕短語, 英文字幕, cues[(id, 字, 旗標[, 第幾次出現])], 畫面關鍵詞, 出處, headSec)
S = [
("s1", "hook", "台灣做的 AI 伺服器，都在台灣組好嗎？其實組裝線已分到台灣、墨西哥、德州等地。",
 ["台灣做的 AI 伺服器", "都在台灣組好嗎？", "其實組裝線", "已分到台灣", "墨西哥 德州等地。"],
 ["Taiwan-made AI servers—", "are they all assembled in Taiwan?", "Actually, assembly lines", "are now split across Taiwan,", "Mexico, Texas and more."],
 [("q", "組好嗎", "hl"), ("line", "組裝線", ""), ("mx", "墨西哥", ""), ("tx", "德州", "hl")], ["台灣", "墨西哥", "德州"], ["見幕 3～5"], 0.0),
("s2", "analogy", "像餐廳在不同城市開分店：新菜先在本店試做，配方定了各地照著做，每家負責的菜不一定一樣。",
 ["像餐廳在不同城市", "開分店", "新菜先在本店試做", "配方定了", "各地照著做", "每家負責的菜", "不一定一樣。"],
 ["Like a restaurant opening", "branches in different cities:", "new dishes are tried at the main shop;", "once the recipe is set,", "every branch follows it,", "but what each branch serves", "isn't always the same."],
 [("shop", "開分店", "hl"), ("new", "本店試做", "hl"), ("recipe", "配方", ""), ("each", "各地", "hl"), ("diff", "每家負責", ""), ("dish", "不一定一樣", "hl")], ["分店", "本店試做"], ["我們的比喻"], 0.15),
("s3", "taiwan", "伺服器也是這樣：緯創說新產品先在台灣導入試做；輝達也說新機櫃的零組件在台灣匯集。",
 ["伺服器也是這樣", "緯創說新產品", "先在台灣導入試做", "輝達也說", "新機櫃的零組件", "在台灣匯集。"],
 ["Servers work the same way:", "Wistron says new products", "are first trial-built in Taiwan;", "NVIDIA also says", "parts for its new racks", "come together in Taiwan."],
 [("wis", "緯創", "co"), ("npi", "導入試做", "hl"), ("nv", "輝達", "co"), ("parts", "零組件", "hl"), ("hub", "匯集", "hl")], ["緯創", "輝達", "台灣"],
 ["緯創高層受訪（聯合報 9647485）", "輝達部落格：新一代機櫃元件在台灣多個廠區匯集"], 0.15),
("s4", "mexico", "墨西哥這站，鴻海在瓜達拉哈拉一帶，組裝輝達的整櫃伺服器。",
 ["墨西哥這站", "鴻海在瓜達拉哈拉一帶", "組裝輝達的", "整櫃伺服器。"],
 ["In Mexico,", "Foxconn, around Guadalajara,", "assembles NVIDIA's", "full-rack servers."],
 [("mx", "墨西哥", "hl"), ("fox", "鴻海", "co"), ("gdl", "瓜達拉哈拉", "hl"), ("asm", "組裝", ""), ("nv", "輝達", "co"), ("rack", "整櫃", "hl")], ["鴻海", "墨西哥", "輝達"],
 ["路透 2024-10", "Expansión 2025-04-07", "輝達 GB200 NVL72 產品頁"], 0.15),
("s5", "texas", "德州這站，輝達二〇二五年宣布與鴻海、緯創在德州設廠；緯創沃斯堡新廠二〇二六年七月開幕，做輝達運算模組。",
 ["德州這站", "輝達二〇二五年宣布", "與鴻海 緯創在德州設廠", "緯創沃斯堡新廠", "二〇二六年七月開幕", "做輝達運算模組。"],
 ["In Texas,", "NVIDIA announced in 2025", "plants with Foxconn and Wistron;", "Wistron's new Fort Worth plant", "opened in July 2026,", "making NVIDIA compute modules."],
 [("tx", "德州", "hl"), ("nv", "輝達", "co"), ("y25", "二〇二五年宣布", "hl"), ("fox", "鴻海", "hl"), ("wis", "緯創", "hl"), ("set", "設廠", "hl"),
  ("wis2", "緯創沃斯堡", "co"), ("fw", "沃斯堡", "hl"), ("open", "七月", "hl"), ("nv2", "開幕", "co"), ("nvsay", "做輝達", "hl"), ("mod", "運算模組", "hl")], ["輝達", "鴻海", "緯創", "沃斯堡"],
 ["輝達部落格 2025-04-14", "輝達部落格〈Built in Fort Worth〉2026-07", "中央社 Focus Taiwan 2026-07-22"], 0.15),
("s6", "reason", "為什麼去美國？緯創董事長說：台灣土地電力有限、真正的市場在美國，還有美墨關稅風險。",
 ["為什麼去美國？", "緯創董事長說", "台灣土地電力有限", "真正的市場在美國", "還有美墨關稅風險。"],
 ["Why the U.S.?", "Wistron's chairman says:", "Taiwan's land and power are limited,", "the real market is in the U.S.,", "and there's U.S.–Mexico tariff risk."],
 [("why", "為什麼", ""), ("wis", "緯創", "co"), ("land", "土地電力", "hl"), ("mkt", "市場在美國", "hl"), ("tariff", "關稅", "hl")], ["緯創", "關稅"],
 ["商業週刊 3022037", "數位時代 91589", "中央社 2025-08-27"], 0.15),
("s7", "you", "所以看到系統廠新聞，留意海外廠開了沒、做哪一層。下一集：組筆電和組一櫃伺服器，差在哪。",
 ["所以看到系統廠新聞", "留意海外廠", "開了沒 做哪一層。", "下一集", "組筆電和", "組一櫃伺服器", "差在哪。"],
 ["So when you see system-maker news,", "check the overseas plants:", "open yet? which layer?", "Next episode:", "building a laptop vs.", "building a full server rack—", "what's the difference?"],
 [("news", "系統廠新聞", "hl"), ("open", "開了沒", "hl"), ("layer", "做哪一層", "hl"), ("next", "下一集", ""), ("nb", "筆電", "hl"), ("rack", "一櫃伺服器", ""), ("diff", "差在哪", "hl")],
 ["開了沒", "做哪一層"], ["我們的整理"], 0.15),
("s8", "cta", "留言「組裝地點」，我把完整解說傳給你。",
 ["留言「組裝地點」", "我把完整解說", "傳給你。"], ["Comment \"assembly sites\"", "and I'll send you", "the full explainer."],
 [("kw", "組裝地點", ""), ("send", "完整解說", "hl")], ["組裝地點"], ["示意動畫"], 0.15),
]
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I").replace("〇", "零")   # script.md 讀音表：〇念「零」，字幕維持〇
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "最高", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "達拉斯", "放量", "產能"]
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；「」]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    dur = round(head + nch / SPEED + HOLD_SEC, 2)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [dict({"id": c[0], "text": c[1]}, **({"hl": True} if c[2] == "hl" else {"co": True} if c[2] == "co" else {}), **({"occurrence": c[3]} if len(c) > 3 else {})) for c in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": HOLD_SEC}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = HOLD_SEC
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"].replace(" AI ", "AI").replace(" ", "") in md.replace(" ", ""), ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "組裝地點", "title": "AI 伺服器都在台灣組？", "size": 76, "top": 196}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["台灣・墨西哥・德州", "各地做的層不一定一樣"], "comment": "組裝地點", "logoAnim": "transparent"}}})

# ═════ 工具（照 S-03）═════
FAR = "s9:start+400"
T0 = "s1:start-40"
def run(i, at, until=None, ramp=12, **kw):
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
def hid(lay, a, b, dur=1, o=0): return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
def sec(kind, at, until, title, tag, t=None, y=1066, h=330, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
VIS = []
def has(lay): return lay in ALL_LAYERS
def vis(lay, wins, dur=1):
    assert has(lay), lay
    prev = T0
    for a, b in wins:
        if a != T0: VIS.append(hid(lay, prev, a, dur))
        prev = b
    if prev != FAR: VIS.append(hid(lay, prev, FAR, dur))
def never(*lays):
    for l in lays:
        if has(l): VIS.append(hid(l, T0, FAR, 1))
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def move(lay, at, dur=20, **off):
    """零件建在終點：開場到 at 之前停在偏移位置（全程不透明），at 起 dur 幀緩動回到終點（加減速）"""
    if has(lay): VIS.append(dict({"layer": lay, "at": T0, "until": at, "dur": dur}, **off))
def appear(lay, at, until=FAR):   # 原地出現（淡入 6 幀）：只用在「升起／亮起」這類示意，不用在有質量的物體移動
    if has(lay): vis(lay, [(at, until)], 6)
def throw(lay, at, dur, h, **off):   # 拋物弧：從建模位置沿弧線移到 +off（配方卡飛到分店）
    if has(lay): VIS.append(dict({"layer": lay, "at": at, "until": FAR, "dur": dur, "throw": h, "fallIn": False}, **off))
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"

G = MAP; I = INFO
DX, KX, PX, AX, FX, CX, EX = (I.get(k, d) for k, d in (("DX", 0), ("KX", 60), ("PX", 120), ("AX", 180), ("FX", 240), ("CX", 300), ("EX", 360)))
TW, MX, US, TXC, PAC = G["twC"], G["mxC"], G["usC"], G["txC"], G["pacC"]
# ── 站別時間窗（硬切：站與站相隔 60 以上，不平移經過別站）──
STA = {
 "d": [(T0, "s1:line")],
 "g": [("s1:line", "s2:start"), ("s3:start", "s3:wis"), ("s4:start", "s4:asm"), ("s5:start", "s5:wis2"), ("s6:start", "s7:next")],
 "k": [("s2:start", "s3:start")],
 "p": [("s3:wis", "s4:start")],
 "a": [("s4:asm", "s5:start")],
 "f": [("s5:wis2", "s5:nv2")],
 "c": [("s5:nv2", "s6:start")],
 "e": [("s7:next", FAR)],
}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l): vis(l, wins, 1)
# 地圖上的動態圖層：念到才出現（弧線往前長、圖釘、匯集、棋子、虛線）
ARC = 8
def arc_grow(name, at, step=2):
    for s in range(ARC):
        lay = f"gArc{name}{s}"
        if has(lay):
            # 先把地圖站預設的時間窗拿掉，改成「念到後依序出現、到 s7:next 一起收」
            VIS[:] = [v for v in VIS if v.get("layer") != lay]
            vis(lay, [(at_off(at, s * step), "s2:start"), ("s4:start", "s4:asm"), ("s5:start", "s5:wis2"), ("s6:start", "s7:next")])
arc_grow("Mx", "s1:mx", 2); arc_grow("Tx", "s1:tx", 2)
def gwin(lay, start):   # 地圖站的層：從 start 起才出現（之後跟著地圖站時間窗）
    if not has(lay): return
    VIS[:] = [v for v in VIS if v.get("layer") != lay]
    wins = []
    for a, b in STA["g"]:
        wins.append((a, b))
    # 第一次出現前藏起來
    VIS.append(hid(lay, T0, start, 6))
    vis(lay, wins)
gwin("gPinGdl", "s1:mx"); gwin("gPinFw", "s1:tx"); gwin("gPinHou", "s5:fox"); gwin("gHub", "s3:start"); gwin("gTok", "s6:land"); gwin("gDash", "s6:tariff")
move("gTok", "s6:land", 14, dy=-1.6)   # 棋子從海面下升起（示意）

# ═════ 各幕 ═════
P = {}
# 鏡頭初值（rect-probe 調校後存 shot_tune.json 覆蓋 y、d）
SH = {
 "d": (DX, 11.0, 95.0, 12), "twMap": (TW[0], 0.0, 24.0, 62), "pac": (PAC[0], 0.0, 300.0, 70), "k": (KX, 4.0, 72.0, 20), "kBr": (KX + 6, 4.0, 60.0, 18),
 "p": (PX, 8.0, 64.0, 30), "pHub": (PX, 6.0, 80.0, 40), "mxMap": (MX[0], 0.0, 70.0, 58), "a": (AX, 11.0, 90.0, 14), "txMap": (TXC[0], 0.0, 95.0, 58),
 "f": (FX, 3.0, 130.0, 24), "c": (CX, 0.0, 85.0, 55), "e": (EX - 4, 8.0, 50.0, 18), "eWide": (EX, 10.0, 100.0, 14),
}
SH.update({k: tuple(v) for k, v in I.get("SHOTS", {}).items()})
def S_(key, at, dur=1): x, y, d, e = SH[key]; return shot(at, x, y, d, e, dur)
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}], "shift": VIS,
 "shot": [S_("d", "start-30"), S_("twMap", "line"), S_("pac", "mx", 30)],
 "run": [r for r in [run("dWhl", "start", "s1:line", 1) if "dWhl" in MODEL["actions"] else None, run("gTwHi", "line", "s2:start", 6), run("gPinTwHi", "line", "s2:start", 6),
         run("gArcMxFlow", "mx+16", "s2:start", 6), run("gArcTxFlow", "tx+16", "s2:start", 6)] if r],
 "labels": [lab("gPinTw", "台灣", "Taiwan", "teal", "line+4", "end", xy=[330, 960], flag="TW"),
            lab("gPinGdl", "墨西哥", "Mexico", "amber", "mx+8", "end", xy=[600, 960], flag="MX"), lab("gPinFw", "德州", "Texas", "blue", "tx", "end", xy=[860, 960], flag="US")],
 "overlay": [sec("sites-hook", "start", nxt("s1"), "AI 伺服器都在台灣組？", "", {"q": "q", "line": "line", "mx": "mx", "tx": "tx"}, cut=True)]}
if has("dMove"): move("dMove", "s1:start+20", 70, dz=-8.0)   # 叉車把棧板從捲門內推到月台（加減速 70 幀）
P["s2"] = {"zoom": [{"to": "recipe", "at": CC, "dur": 1}],
 "shot": [S_("k", "start"), S_("kBr", "diff", 24)],
 "run": [r for r in [run("kSteam", "start", "s3:start", 6) if "kSteam" in MODEL["actions"] else None] if r],
 "labels": [],
 "overlay": [sec("sites-recipe", C, nxt("s2"), "比喻：餐廳開分店", "", {"shop": "shop", "new": "new", "recipe": "recipe", "each": "each", "diff": "diff"}, cut=True)]}
KW = I.get("kWin", [[KX + 4, 2, -2], [KX + 9, 2, -2], [KX + 14, 2, -2]]); KC = I.get("kCard0", [KX - 8, 3.5, 1])
for j in range(3):
    lay = f"kCard{j + 1}"
    if has(lay): appear(lay, "s2:recipe+2"); throw(lay, f"s2:recipe+{8 + j * 5}", 22, 3.0 + j, dx=round(KW[j][0] - KC[0], 2), dy=round(KW[j][1] - KC[1], 2), dz=round(KW[j][2] - KC[2], 2))
for j in range(3):
    move(f"kDish{j + 1}", f"s2:diff+{6 + j * 8}", 16, dz=-1.2)   # 分店出菜窗：菜從窗內往外滑出（加減速）
P["s3"] = {"zoom": [{"to": "tw", "at": CC, "dur": 1}],
 "shot": [S_("twMap", "start"), S_("p", "wis"), S_("pHub", "nv")],
 "run": [r for r in [run("gHubHi", "start", "s3:wis", 6), *[run(f"gHubFlow{k}", "start", "s3:wis", 6) for k in range(4)]] if r],
 "labels": [lab(a, t, e, "blue", "parts+4", "end", xy=xy) for a, t, e, xy in [("pCase", "機殼", "Chassis", [200, 330]), ("pTray", "托盤", "Tray", [420, 330]), ("pCold", "冷板", "Cold plate", [640, 330]), ("pPsu", "電源", "Power", [860, 330])] if a in MODEL["anchors"]],
 "overlay": [sec("sites-tw", C, nxt("s3"), "台灣：新產品導入、量產據點", "", {"wis": "wis", "npi": "npi", "nv": "nv", "parts": "parts", "hub": "hub"}, cut=True)]}
for k, part in enumerate(["pCase", "pTray", "pCold", "pPsu"]):
    d = (I.get("P_CART_OFF") or {}).get(part, {"dx": [-30, 30, -30, 30][k]})
    move(part, f"s3:nv+{6 + k * 6}", 34, **d)   # 四台推車從畫面外推進中央組裝區（加減速；輪子轉角見 gen-model WHEEL_ACT）
P["s4"] = {"zoom": [{"to": "mx", "at": CC, "dur": 1}],
 "shot": [S_("mxMap", "start"), S_("a", "asm")],
 "run": [r for r in [run("gMxHi", "start", "s4:asm", 6), run("gPinGdlHi", "start", "s4:asm", 6)] if r],
 "labels": [lab("gPinGdl", "瓜達拉哈拉一帶", "Guadalajara area", "amber", "start+6", "s4:asm", xy=[540, 960], flag="MX")] + ([lab("aRack", "整櫃", "Full rack", "amber", "rack", "end", xy=[860, 330])] if "aRack" in MODEL["anchors"] else []),
 "overlay": [sec("sites-mxa", C, "s4:asm", "墨西哥這站", "", {"fox": "fox", "gdl": "gdl"}, cut=True),
             sec("sites-mx", "s4:asm", nxt("s4"), "墨西哥：組整櫃", "", {"fox": "asm", "gdl": "asm", "asm": "asm", "nv": "nv", "rack": "rack"}, cut=True)]}
for k, lay in enumerate([l for l in ("aTrayBot", "aTrayMid", "aTrayTop") if has(l)]):
    move(lay, f"s4:asm+{10 + k * 10}", 18, dz=float(I.get("A_TRAY_DZ", 9.0)))   # 托盤沿滑軌推入（只沿 −z）
P["s5"] = {"zoom": [{"to": "tx", "at": CC, "dur": 1}],
 "shot": [S_("txMap", "start"), S_("f", "wis2"), S_("c", "nv2")],
 "run": [r for r in [run("gTxHi", "start", "s5:wis2", 6), run("gPinFwHi", "wis", "s5:wis2", 6), run("gPinHouHi", "fox", "s5:wis2", 6),
         run("cGpuHi", "mod", "s6:start", 8) if "cGpuHi" in MODEL["actions"] else None, run("cCpuHi", "mod+10", "s6:start", 8) if "cCpuHi" in MODEL["actions"] else None] if r],
 "labels": [lab("gPinHou", "休士頓", "Houston", "blue", "fox+4", "s5:wis2", xy=[700, 960], flag="US"), lab("gPinFw", "德州", "Texas", "blue", "tx+4", "s5:wis2", xy=[330, 960], flag="US")]
           + [lab(a, t, e, "blue", "mod+4", "end", xy=xy) for a, t, e, xy in [("cGpu", "繪圖晶片", "GPU", [300, 330]), ("cCpu", "處理器", "CPU", [800, 330])] if a in MODEL["anchors"]],
 "overlay": [sec("sites-tx", C, "s5:wis2", "德州：輝達宣布設廠", "", {"nv": "nv", "y25": "y25", "fox": "fox", "wis": "wis", "set": "set"}, cut=True),
             sec("sites-fw", "s5:wis2", "s5:nv2", "德州：緯創沃斯堡新廠", "", {"wis": "wis2", "fw": "fw", "open": "open"}, cut=True),
             sec("sites-mod", "s5:nv2", nxt("s5"), "德州：做運算模組", "", {"nv": "nvsay", "mod": "mod"}, cut=True)]}
P["s6"] = {"zoom": [{"to": "why", "at": CC, "dur": 1}],
 "shot": [S_("pac", "start")],
 "run": [r for r in [run("gTwHi", "land", "s7:start", 6), run("gUsHi", "mkt", "s7:start", 6), run("gDashHi", "tariff", "s7:start", 6)] if r],
 "labels": [],
 "overlay": [sec("sites-why", C, nxt("s6"), "為什麼去美國？", "限緯創", {"why": "why", "wis": "wis", "land": "land", "mkt": "mkt", "tariff": "tariff"}, cut=True)]}
P["s7"] = {"zoom": [{"to": "you", "at": CC, "dur": 1}],
 "shot": [S_("pac", "start"), S_("e", "next"), S_("eWide", "rack", 30)],
 "run": [r for r in [run("gPinTwHi", "open", "s7:next", 6), run("gPinGdlHi", "open", "s7:next", 6), run("gPinFwHi", "open", "s7:next", 6)] if r],
 "labels": [lab("gPinTw", "開了沒／做哪一層", "Open? Which layer?", "teal", "news+10", "s7:next", xy=[250, 960], flag="TW"),
            lab("gPinGdl", "開了沒／做哪一層", "Open? Which layer?", "amber", "news+25", "s7:next", xy=[760, 960], flag="MX"),
            lab("gPinFw", "開了沒／做哪一層", "Open? Which layer?", "blue", "news+40", "s7:next", xy=[780, 330], flag="US")],
 "overlay": [sec("sites-news", C, "s7:next", "看新聞留意兩件事", "", {"news": "news", "open": "open", "layer": "layer"}, cut=True),
             sec("sites-next", "s7:next", nxt("s7"), "下一集", "", {"next": "next", "nb": "nb", "rack": "rack", "diff": "diff"}, cut=True)]}
if has("eTray"): VIS.append({"layer": "eTray", "at": "s7:rack+6", "until": FAR, "dur": 18, "dz": float(I.get("E_TRAY_DZ", 6.0))})   # 托盤沿滑軌抽出一層（加減速）
P["s8"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [S_("eWide", "start", 1)],
 "overlay": [sec("sites-cta", C, nxt("s8"), "想看完整解說？", "", {"kw": "kw", "send": "send"}, cut=True)]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:start-2"
_stp = os.path.join(HERE, "shot_tune.json")
SHOT_TUNE = json.load(open(_stp)) if os.path.exists(_stp) else {}
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE: o["y"], o["d"] = SHOT_TUNE[k]
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "AI 伺服器組裝地點", "WHERE AI SERVERS ARE BUILT", "5000 km", "1000 km"), lv("recipe", "比喻：餐廳開分店", "RESTAURANT BRANCHES", "10 m", "2 m"),
          lv("tw", "台灣：新產品導入", "TAIWAN: NEW PRODUCT INTRO", "5 m", "1 m"), lv("mx", "墨西哥：整櫃組裝", "MEXICO: RACK ASSEMBLY", "3 m", "1 m"),
          lv("tx", "德州：設廠與運算模組", "TEXAS: PLANTS & MODULES", "500 km", "100 km"), lv("why", "為什麼去美國", "WHY THE U.S.", "5000 km", "1000 km"),
          lv("you", "看新聞留意兩件事", "WHAT TO WATCH", "3 m", "1 m"), lv("end", "組裝地點", "ASSEMBLY SITES", "3 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "AI 伺服器都在台灣組？台灣、墨西哥、德州（組裝地點）（科技透明圈）", "asOf": "2026/12/04", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "系統廠系列第 6 集：念稿開場不接上一集（自成一題的問句鉤子，#104）→ kicker 不寫「接上集」",
       "channel": {"name": "科技透明圈", "tag": "系統廠：組裝地點", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指（#96）；本棒不配音（系統廠配音聊天室負責），時間軸先依字數估，配音到後 align 對齊"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["AI 伺服器", "都在台灣組？"], "sub": "台灣・墨西哥・德州", "frame": 40}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
for s in scenes:
    t = s.get("tts") or ""
    for r in SUBST:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z〇]|[A-Z]{2}", t): bad.append((s["id"], "數字、〇或英文（大寫字母要拆開念）"))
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
    # 鏡頭停留（v7）：相鄰兩個鏡頭關鍵格（含幕首、幕尾）≥1.5 秒；公司卡從念到起到下一張公司卡或幕尾 ≥2.0 秒（輝達 ≥2.5）；公司卡期間不得換鏡
    bad_shot, mins, minco = [], 99.0, 99.0
    for s in scenes:
        if not s.get("cues"): continue
        t = _tl[s["id"]]; end = t["startFrame"] + t["durationFrames"]
        keys = sorted({max(t["startFrame"], fr(s["id"], o["at"])) for o in s["props"].get("shot", [])} | {t["startFrame"]})
        segs = [(b - a) / 30 for a, b in zip(keys, keys[1:] + [end])]
        mins = min(mins, min(segs))
        for a, b in zip(keys, keys[1:] + [end]):
            if (b - a) < 45: bad_shot.append((s["id"], "鏡頭", a, round((b - a) / 30, 2)))
        co = [c for c in s["cues"] if c.get("co")]
        bnd = sorted({fr(s["id"], c["id"]) for c in co} | {fr(s["id"], o["at"]) for o in s["props"].get("overlay", [])} | {min(end, fr(s["id"], o["until"])) for o in s["props"].get("overlay", [])} | {end})
        for j, c in enumerate(co):
            a = fr(s["id"], c["id"]); b = fr(s["id"], co[j + 1]["id"]) if j + 1 < len(co) else end
            d = (b - a) / 30; minco = min(minco, d); need = 2.5 if c["id"] in ("nv", "nv2") else 2.0   # nv2：換到運算模組卡（輝達 LOGO）在「開幕」那一幀，比念到「輝達」早約 0.4 秒
            if d < need: bad_shot.append((s["id"], c["text"], "公司卡", round(d, 2), "<", need))
            b2 = next(x for x in bnd if x > a)   # 這家公司亮著的那一段（到下一家、換卡或幕尾）
            inside = [k for k in keys if a < k < b2]
            if inside: bad_shot.append((s["id"], c["text"], "公司卡期間換鏡", inside))
    print(f"鏡頭最短 {mins:.2f} 秒；公司卡最短 {minco:.2f} 秒；不足：{bad_shot}")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
