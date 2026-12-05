"""tech-system-sites 腳本產生器：python3 videos/tech-system-sites/genscript.py → script.json（自動先跑 gen-map.py＋gen-model.mjs 產 model.json）
系統廠系列第 6 集「組裝地點：台灣、墨西哥、德州」。寫法照 tech-system-l6/genscript.py（S-03，獨立機構 8.3／物理 8.2）。
念稿：本資料夾 script.md（tw-rotation claude/tc-system-s06 a2e215f1，旁白一字不改；有新版時同步本檔 S 與 script.md）。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-system-sites → 再跑一次本檔（cue 來自 timeline.json）。配音後 align 再跑一次本檔。
2D 卡：src/components/three/HudSites.tsx（sites-*）。動畫腳本：plan.md。地圖：gen-map.py（Natural Earth）。
步調（12-04 Andy 定）：換幕停頓 0.95 秒（上限 1.0）＝hold 0.80＋下一幕 headSec 0.15；段內字速 SPEED 估 4.64 字／秒（script.md 口徑）。
鏡頭：cue 旗標 hl＝同卡高亮跟讀（不換鏡）、co＝公司卡（換卡、可換鏡）；本檔結尾以 timeline.json 驗「換鏡 ≥1.5 秒、公司卡 ≥2.0 秒、輝達卡 ≥2.5 秒」，
12-05 配音後（S-06 第 1 抽）：cue 旗標以「實際有沒有換鏡」為準——hlco＝公司卡但不換鏡（pace-check 視同 hl、本檔仍以公司卡驗停留）；s4 輝達 LOGO 提前到「組裝」亮（換鏡與換卡同幀，照 S-03 s5 錨「規格」前例，停留 ≥2.5 秒）；s6「市場在美國」實際換鏡改非 hl；標籤 until "end" 改到下一幕轉場開始前（start-6，含淡出 5 幀），避免轉場 15 幀內標籤與引線蓋到下一幕。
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
("s2", "analogy", "像餐廳在不同城市開分店：新菜在本店定案，各地照著配方做，每家負責的菜不一定一樣。",
 ["像餐廳在不同城市", "開分店", "新菜在本店定案", "各地照著配方做", "每家負責的菜", "不一定一樣。"],
 ["Like a restaurant opening", "branches in different cities:", "new dishes are finalized at the main shop,", "every branch follows the recipe,", "but what each branch serves", "isn't always the same."],
 [("shop", "開分店", "hl"), ("new", "本店定案", "hl"), ("each", "各地", ""), ("recipe", "配方", "hl"), ("diff", "每家負責", ""), ("dish", "不一定一樣", "hl")], ["分店", "本店定案"], ["我們的比喻"], 0.15),
("s3", "taiwan", "緯創總經理說，台灣仍是最主要的量產與新產品導入據點；輝達說，機櫃零件在台灣匯集。",
 ["緯創總經理說", "台灣仍是最主要的", "量產與新產品導入據點", "輝達說", "機櫃零件在台灣匯集。"],
 ["Wistron's president says", "Taiwan is still the main base", "for mass production and new product introduction;", "NVIDIA says", "rack parts come together in Taiwan."],
 [("wis", "緯創", "hlco"), ("tw", "台灣", "hl"), ("npi", "新產品導入", "hl"), ("nv", "輝達", "co"), ("parts", "機櫃零件", "hl"), ("hub", "匯集", "hl")], ["緯創", "輝達", "台灣"],
 ["聯合報、工商時報（緯創總經理）", "輝達部落格"], 0.15),
("s4", "mexico", "墨西哥這站，鴻海在瓜達拉哈拉一帶，組裝輝達的整櫃伺服器。",
 ["墨西哥這站", "鴻海在瓜達拉哈拉一帶", "組裝輝達的", "整櫃伺服器。"],
 ["In Mexico,", "Foxconn, around Guadalajara,", "assembles NVIDIA's", "full-rack servers."],
 [("mx", "墨西哥", "hl"), ("fox", "鴻海", "co"), ("gdl", "瓜達拉哈拉", "hl"), ("asm", "組裝", "co"), ("nv", "輝達", "hl"), ("rack", "整櫃", "hl")], ["鴻海", "墨西哥", "輝達"],
 ["路透 2024-10", "Expansión 2025-04"], 0.15),
("s5", "texas", "德州這站，輝達二〇二五年宣布與鴻海、緯創在德州設廠；緯創沃斯堡新廠二〇二六年七月開幕，做輝達運算模組。",
 ["德州這站", "輝達二〇二五年宣布", "與鴻海 緯創在德州設廠", "緯創沃斯堡新廠", "二〇二六年七月開幕", "做輝達運算模組。"],
 ["In Texas,", "NVIDIA announced in 2025", "plants with Foxconn and Wistron;", "Wistron's new Fort Worth plant", "opened in July 2026,", "making NVIDIA compute modules."],
 [("tx", "德州", "hl"), ("nv", "輝達", "hlco"), ("y25", "二〇二五年宣布", "hl"), ("fox", "鴻海", "hl"), ("wis", "緯創", "hl"), ("set", "設廠", "hl"),
  ("wis2", "緯創沃斯堡", "co"), ("fw", "沃斯堡", "hl"), ("open", "七月", "hl"), ("nv2", "開幕", "co"), ("nvsay", "做輝達", "hl"), ("mod", "運算模組", "hl")], ["輝達", "鴻海", "緯創", "沃斯堡"],
 ["輝達部落格 2025-04、2026-07", "中央社 2026-07"], 0.15),
("s6", "reason", "為什麼去美國？緯創董事長提到三點：台灣土地電力有限、市場在美國、美墨免稅協議不穩。",
 ["為什麼去美國？", "緯創董事長提到三點", "台灣土地電力有限", "市場在美國", "美墨免稅協議不穩。"],
 ["Why the U.S.?", "Wistron's chairman cited three points:", "Taiwan's land and power are limited,", "the market is in the U.S.,", "and the U.S.–Mexico duty-free deal is unstable."],
 [("why", "為什麼", "hl"), ("wis", "緯創", "hlco"), ("land", "土地電力", "hl"), ("mkt", "市場在美國", ""), ("tariff", "免稅協議", "hl")], ["緯創", "免稅協議"],
 ["商業週刊", "數位時代", "中央社 2025-08"], 0.15),
("s7", "you", "所以看到系統廠新聞，留意海外廠開了沒、做哪一層。下一集：組筆電和組一櫃伺服器，差在哪。",
 ["所以看到系統廠新聞", "留意海外廠", "開了沒 做哪一層。", "下一集", "組筆電和", "組一櫃伺服器", "差在哪。"],
 ["So when you see system-maker news,", "check the overseas plants:", "open yet? which layer?", "Next episode:", "building a laptop vs.", "building a full server rack—", "what's the difference?"],
 [("news", "系統廠新聞", "hl"), ("open", "開了沒", "hl"), ("layer", "做哪一層", "hl"), ("next", "下一集", ""), ("nb", "筆電", "hl"), ("rack", "一櫃伺服器", ""), ("diff", "差在哪", "hl")],
 ["開了沒", "做哪一層"], ["我們的整理"], 0.15),
("s8", "cta", "留言「組裝地點」，我把完整解說傳給你。",
 ["留言「組裝地點」", "我把完整解說", "傳給你。"], ["Comment \"assembly sites\"", "and I'll send you", "the full explainer."],
 [("kw", "組裝地點", "hl"), ("send", "完整解說", "hl")], ["組裝地點"], ["示意動畫"], 0.15),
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
          "keywords": kws, "cues": [dict({"id": c[0], "text": c[1]}, **({"hl": True} if c[2] == "hl" else {"co": True} if c[2] == "co" else {"hl": True, "coCard": True} if c[2] == "hlco" else {}), **({"occurrence": c[3]} if len(c) > 3 else {})) for c in cues],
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
 "g": [("s1:line", "s2:start"), ("s4:start", "s4:asm"), ("s5:start", "s5:wis2"), ("s6:start", "s7:next")],
 "k": [("s2:start", "s3:start")],
 "p": [("s3:start", "s4:start")],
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
            vis(lay, [(at_off(at, s * step), "s2:start"), ("s7:start", "s7:next")])   # s6 推近棋子與美墨時不放弧線（近景光點過大）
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
HI_W = {   # Andy 12-04 退件：念到哪亮哪、維持到換幕（地圖站時間窗內）
 "Tw": [("s1:line", "s2:start"), ("s6:start", "s6:mkt")],
 "Mx": [("s1:mx", "s2:start"), ("s4:start", "s4:asm"), ("s6:tariff", "s7:start"), ("s7:start", "s7:next")],
 "Tx": [("s1:tx", "s2:start"), ("s5:start", "s5:wis2"), ("s7:start", "s7:next")],
 "Us": [("s6:mkt", "s7:start")],
}
for k, wins in HI_W.items():
    for lay in (f"g{k}Hi", f"gOut{k}"):
        if has(lay):
            VIS[:] = [v for v in VIS if v.get("layer") != lay]
            vis(lay, wins, 4)
PIN_W = {   # art-director r2 必改 A：沒念到的定位點不出現，念到的才出現（高對比紅＋白色脈衝圈）
 "gPinTw": [("s1:line", "s2:start"), ("s6:start", "s6:mkt")],
 "gPinGdl": [("s1:mx", "s2:start"), ("s4:start", "s4:asm"), ("s6:tariff", "s7:start"), ("s7:start", "s7:next")],
 "gPinFw": [("s1:tx", "s2:start"), ("s5:wis-5", "s5:wis2"), ("s7:start", "s7:next")],
 "gPinHou": [("s5:fox", "s5:wis2")],
}
for _l, _w in PIN_W.items():
    if has(_l):
        VIS[:] = [v for v in VIS if v.get("layer") != _l]
        VIS.append(hid(_l, T0, _w[0][0], 1))
        vis(_l, _w, 4)
for _l, _a in (("gTok", "s6:land"), ("gDash", "s6:tariff"), ("gDoc", "s6:tariff")):   # 只在幕 6 出現
    if has(_l):
        VIS[:] = [v for v in VIS if v.get("layer") != _l]
        vis(_l, [(_a, "s7:start")], 6)
never("gHub")
move("gTok", "s6:land", 14, dy=-1.6)   # 棋子從海面下升起（示意）

# ═════ 各幕 ═════
P = {}
# 鏡頭初值（rect-probe 調校後存 shot_tune.json 覆蓋 y、d）
SH = {
 "d": (DX, 3.0, 165.0, 8), "twMap": (TW[0], 0.0, 16.0, 62), "tok": (round(TW[0] + 0.3, 2), -1.2, 13.0, 58), "mxtx": (round((G["pins"]["Gdl"][0] + G["pins"]["Fw"][0]) / 2, 2), 1.5, 62.0, 52), "mxus": (G["mxus"][0], 3.0, 60.0, 52), "pac": (PAC[0], 0.0, 300.0, 70), "k": (I["kWok"][0] + 6, 3.0, 46.0, 20), "kBr": (I["kWin"][1]["x"], 3.0, 78.0, 16),
 "p": (PX + 1.5, -1.0, 92.0, 46), "pHub": (PX + 0.5, -8.0, 112.0, 59), "mxMap": (G["pins"]["Gdl"][0], -1.5, 26.0, 56), "a": (AX, 9.0, 120.0, 24), "txMap": (round((G["pins"]["Fw"][0] + G["pins"]["Hou"][0]) / 2, 2), 0.0, 26.0, 56),
 "f": (FX, 3.0, 130.0, 24), "c": (CX, 0.0, 85.0, 55), "e": (EX - 4, 8.0, 50.0, 18), "eWide": (EX, 10.0, 100.0, 14),
}
_lp = MODEL["anchors"].get("eLaptop", {}).get("p", [EX + 6, 8, 0])
SH["e"] = (_lp[0] - 2, _lp[1] - 2, 70.0, 22); SH["eWide"] = ((I["E_RACK"]["cx"] + _lp[0]) / 2, 11.0, 100.0, 12)
SH.update({k: tuple(v) for k, v in I.get("SHOTS", {}).items()})
def S_(key, at, dur=1): x, y, d, e = SH[key]; return shot(at, x, y, d, e, dur)
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}], "shift": VIS,
 "shot": [S_("d", "start-30"), S_("twMap", "line"), S_("mxtx", "mx")],
 "run": [r for r in [run("dWhl", "start+20", "s2:start", 70), run("dWhlR", "start+20", "s2:start", 70), run("dLed", "start", "s1:line", 6), run("dBeacon", "start", "s1:line", 6), run("gPinTwHi", "line", "s2:start", 6),
         run("gArcMxFlow", "mx+16", "s2:start", 6), run("gArcTxFlow", "tx+16", "s2:start", 6)] if r],
 "labels": [lab("gPinTw", "台灣", "Taiwan", "mint", "line", "s1:mx", xy=[300, 900], flag="TW"),
            lab("gPinGdl", "墨西哥", "Mexico", "amber", "mx+4", "end", xy=[800, 960], flag="MX"), lab("gPinFw", "美國・德州", "Texas, U.S.", "blue", "tx-2", "end", xy=[300, 540], flag="US")],
 "overlay": [sec("sites-hook", "start", nxt("s1"), "AI 伺服器都在台灣組？", "", {"q": "q", "line": "line", "mx": "mx", "tx": "tx"}, cut=True)]}
DM = I.get("D", {}).get("move", 8)
if has("dMove"): VIS.append({"layer": "dMove", "at": "s1:start+20", "until": FAR, "dur": 70, "dx": I["D"].get("dx", 0), "dz": I["D"].get("dz", DM)})   # 叉車＋棧板＋機櫃整組沿車頭方向（30°）斜出門，加減速 70 幀
P["s2"] = {"zoom": [{"to": "recipe", "at": "start-10", "dur": 1}],   # 鉤子大字在換到廚房前收掉
 "shot": [S_("k", "start"), S_("kBr", "each")],
 "run": [run("kSteamUp", "start", "s3:start", 6), run("kSteamUp2", "start", "s3:start", 6), run("kSteamPuff", "start", "s3:start", 6), run("kFlameHi", "start", "s3:start", 6), run("kBowlSteam", "each+80", "s3:start", 8)],
 "labels": [],
 "overlay": [sec("sites-recipe", C, "s3:start", "比喻：餐廳開分店", "", {"shop": "shop", "new": "new", "recipe": "each", "each": "each", "diff": "diff"}, cut=True)]}
KW = I["kWin"]; KC = I["kCard"]
def _h(w, k, d): return w.get(k, d)
for j in range(3):   # 配方卡複本：念到「各地」從本店出單機沿拋物弧飛到三間分店窗旁的卡架（落定）
    lay = f"kCard{j + 1}"; w = KW[j]; t0 = 8 + j * 6
    if has(lay):
        appear(lay, "s2:each+2")
        throw(lay, f"s2:each+{t0}", 24, 3.0 + j, dx=round(_h(w, "holdX", w["x"]) - KC["x"], 2), dy=round(_h(w, "holdY", w["y"] + 0.9) - KC["y"], 2), dz=round(_h(w, "holdZ", w["z"] + 0.3) - KC["z"], 2))
    dl = f"kDish{j + 1}"
    if has(dl):   # 卡片到了（t0＋24）才出菜：窗內藏著→往 +z 滑到窗台（加減速 16 幀）
        VIS.append(hid(dl, T0, f"s2:each+{t0 + 26}"))
        VIS.append({"layer": dl, "at": f"s2:each+{t0 + 28}", "until": FAR, "dur": 16, "dz": I.get("K_DISH_DZ", 1.3)})
# s3 標籤：推車到位後才出（nv＋k×4＋34 幀到位）
P["s3"] = {"zoom": [{"to": "tw", "at": CC, "dur": 1}],
 "shot": [S_("p", "start"), S_("pHub", "nv")],
 "labels": [lab(a, t, e, "blue", f"nv+{dt}", "end", xy=xy) for a, t, e, xy, dt in [("pCase", "機殼", "Chassis", [190, 560], 35), ("pTray", "托盤", "Tray", [890, 560], 39), ("pCold", "冷板", "Cold plate", [200, 900], 43), ("pPsu", "電源", "Power", [890, 900], 47)] if a in MODEL["anchors"]],
 "overlay": [sec("sites-tw", C, nxt("s3"), "台灣：量產與新產品導入主力", "", {"wis": "wis", "npi": "npi", "nv": "nv", "parts": "parts", "hub": "hub"}, cut=True)]}
PRUN = []
for k, part in enumerate(["pCase", "pTray", "pCold", "pPsu"]):   # 四台推車從畫面外推進中央組裝區（加減速 34 幀；輪子轉角＝位移÷輪半徑，gen-model WHEEL_ACT）
    cd = I["P_CART_D"][part]; at = f"s3:nv+{k * 4}"
    VIS.append(hid(part, T0, at_off(at, -1)))   # 推進前在畫面外，先藏起來（不影響畫面）
    VIS.append({"layer": part, "at": at, "until": FAR, "dur": 34, ("dx" if cd["axis"] == "x" else "dz"): cd["d"]})
    PRUN.append(run(f"pWhl{part[1:]}", at, "s4:start", 34))
P["s3"]["run"] = PRUN + [run("pChecks", "npi", "s4:start", 8)]
P["s4"] = {"zoom": [{"to": "mx", "at": CC, "dur": 1}],
 "shot": [S_("mxMap", "start"), S_("a", "asm")],
 "run": [run("gPinGdlHi", "start", "s4:asm", 6), run("aLed", "asm", "s5:start", 6)],
 "labels": [lab("gPinGdl", "墨西哥・瓜達拉哈拉一帶", "Guadalajara area, Mexico", "amber", "start+6", "s4:asm-5", xy=[560, 1000], flag="MX")] + ([lab("aRack", "整櫃", "Full rack", "amber", "rack", "end", xy=[860, 330])] if "aRack" in MODEL["anchors"] else []),
 "overlay": [sec("sites-mxa", C, "s4:asm", "墨西哥這站", "", {"fox": "fox", "gdl": "gdl"}, cut=True),
             sec("sites-mx", "s4:asm", nxt("s4"), "墨西哥：組整櫃", "", {"fox": "asm", "gdl": "asm", "asm": "asm", "nv": "asm", "rack": "rack"}, cut=True)]}
if has("aPush"):
    pv = I.get("A_PUSH_VEC", [0, 6])
    move("aPush", "s4:asm+12", 24, dx=pv[0], dz=pv[1])   # 托盤建在插入終點；開場到 asm+12 停在推車上，之後沿滑軌（機櫃法線）推入，加減速
P["s5"] = {"zoom": [{"to": "tx", "at": CC, "dur": 1}],
 "shot": [S_("txMap", "start"), S_("f", "wis2"), S_("c", "nv2")],
 "run": [r for r in [run("gPinFwHi", "wis", "s5:wis2", 6), run("gPinHouHi", "fox", "s5:wis2", 6),
         run("cGpuHi", "mod", "s6:start", 8) if "cGpuHi" in MODEL["actions"] else None, run("cCpuHi", "mod+10", "s6:start", 8) if "cCpuHi" in MODEL["actions"] else None] if r],
 "labels": [lab("gTxLbl", "美國・德州", "Texas, U.S.", "blue", "start+4", "s5:fox+2", xy=[300, 1000], flag="US"), lab("gPinHou", "休士頓", "Houston, Texas", "blue", "fox", "s5:wis2-6", xy=[800, 1000], flag="US"), lab("gPinFw", "沃斯堡", "Fort Worth, Texas", "blue", "wis-5", "s5:wis2-6", xy=[300, 1000], flag="US")] + [lab(a, t, e, "blue", at, "end", xy=xy) for a, t, e, xy, at in [("cGpu", "繪圖晶片", "GPU", [260, 330], "mod-4"), ("cCpu", "處理器", "CPU", [820, 330], "mod-2")] if a in MODEL["anchors"]],
 "overlay": [sec("sites-tx", C, "s5:wis2", "德州：輝達宣布設廠", "", {"nv": "nv", "y25": "y25", "fox": "fox", "wis": "wis", "set": "set"}, cut=True),
             sec("sites-fw", "s5:wis2", "s5:nv2", "德州：緯創沃斯堡新廠", "", {"wis": "wis2", "fw": "fw", "open": "open"}, cut=True),
             sec("sites-mod", "s5:nv2", nxt("s5"), "德州：做運算模組", "", {"nv": "nvsay", "mod": "mod"}, cut=True)]}
P["s6"] = {"zoom": [{"to": "why", "at": CC, "dur": 1}],
 "shot": [S_("tok", "start"), S_("mxus", "mkt")],   # 機構 r3：念到「市場在美國」當下切到美國
 "run": [run("gDashHi", "tariff", "s7:start", 6)],
 "labels": [lab("gPinTw", "台灣", "Taiwan", "mint", "start+6", "s6:mkt-3", xy=[240, 420], flag="TW"), lab("gUsPin", "美國", "U.S.", "blue", "mkt+2", "end", xy=[850, 760], flag="US"), lab("gPinGdl", "墨西哥", "Mexico", "amber", "tariff", "end", xy=[800, 960], flag="MX")],
 "overlay": [sec("sites-why", C, "s6:land", "緯創董事長提到三點", "限緯創", {"why": "why", "wis": "wis", "land": "land", "mkt": "mkt", "tariff": "tariff"}, cut=True),
             sec("sites-why", "s6:land", nxt("s6"), "緯創董事長提到三點", "限緯創", {"why": "land", "wis": "land", "land": "land", "mkt": "mkt", "tariff": "tariff"}, cut=True, noLogo=True)]}   # 鏡頭開始移動後，卡片不再放 LOGO（公司卡期間單一靜止鏡頭）
P["s7"] = {"zoom": [{"to": "you", "at": CC, "dur": 1}],
 "shot": [S_("mxtx", "start"), S_("e", "next"), S_("eWide", "rack", 30)],
 "run": [r for r in [run("gPinTwHi", "open", "s7:next", 6), run("gPinGdlHi", "open", "s7:next", 6), run("gPinFwHi", "open", "s7:next", 6)] if r],
 "labels": [lab("gPinGdl", "墨西哥・開了沒？", "Mexico", "amber", "news+6", "s7:next-6", xy=[780, 1000], flag="MX"),
            lab("gPinFw", "德州・開了沒？", "Texas", "blue", "news+14", "s7:next-6", xy=[330, 430], flag="US")],
 "overlay": [sec("sites-news", C, "s7:next", "看新聞留意兩件事", "", {"news": "news", "open": "open", "lay": "layer"}, cut=True),
             sec("sites-next", "s7:next", nxt("s7"), "下一集", "", {"next": "next", "nb": "nb", "rack": "rack", "diff": "diff"}, cut=True)]}
if has("eTray"): VIS.append({"layer": "eTray", "at": "s7:rack+34", "until": FAR, "dur": 20, "dz": float(I.get("E_PULL", 6.0))})   # 托盤沿滑軌抽出一層（加減速）
P["s7"]["run"].append(run("eLed", "next", "s9:end", 6))
P["s8"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [S_("eWide", "start", 1)],
 "overlay": [sec("sites-cta", C, nxt("s8"), "想看完整解說？", "", {"kw": "kw", "send": "send"}, cut=True)]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:start-6"   # s6 地圖標籤留到換幕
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
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3, "crosshair": False},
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
        co = [c for c in s["cues"] if c.get("co") or c.get("coCard")]
        bnd = sorted({fr(s["id"], c["id"]) for c in co} | {fr(s["id"], o["at"]) for o in s["props"].get("overlay", [])} | {min(end, fr(s["id"], o["until"])) for o in s["props"].get("overlay", [])} | {end})
        for j, c in enumerate(co):
            a = fr(s["id"], c["id"]); b = fr(s["id"], co[j + 1]["id"]) if j + 1 < len(co) else end
            d = (b - a) / 30; minco = min(minco, d); need = 2.5 if c["id"] in ("nv", "nv2") or (s["id"], c["id"]) == ("s4", "asm") else 2.0   # nv2：換到運算模組卡（輝達 LOGO）在「開幕」那一幀，比念到「輝達」早約 0.4 秒
            if d < need: bad_shot.append((s["id"], c["text"], "公司卡", round(d, 2), "<", need))
            b2 = next(x for x in bnd if x > a)   # 這家公司亮著的那一段（到下一家、換卡或幕尾）
            inside = [k for k in keys if a < k < b2]
            if inside: bad_shot.append((s["id"], c["text"], "公司卡期間換鏡", inside))
    print(f"鏡頭最短 {mins:.2f} 秒；公司卡最短 {minco:.2f} 秒；不足：{bad_shot}")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
