"""tech-icdist 腳本產生器：python3 videos/tech-icdist/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
IC 通路（科技透明圈 系列 3；前一集 3-15 最終測試；下一集 3-11 銅箔基板，順序依 industry_map_order.md）。念稿定稿於 script.md（念稿「文葉」＝字幕「文曄」）。
2D 卡：src/components/three/HudIcd.tsx（icd-*）。構造：physics-spec.md；模組清單：visual-spec.md。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
SRC1 = "TechNews、數位時代報導；示意動畫"
S = [
("s1", "hook", "測完的晶片，怎麼送到工廠？前一集晶片過了最後一關。這集看晶片通路。",
 ["測完的晶片", "怎麼送到工廠？", "前一集晶片", "過了最後一關", "這集看晶片通路"], ["Tested chips:", "how do they reach the factory?", "Last episode, the chips", "passed the final check.", "This time: IC distribution."],
 [("q", "怎麼送到工廠"), ("prev", "前一集"), ("last", "最後一關"), ("dist", "晶片通路")], ["測完", "工廠", "晶片通路"], ["示意動畫"]),
("s2", "mechanism", "原廠通常只接大客戶。小工廠一次只要幾百顆，怎麼辦？",
 ["原廠通常", "只接大客戶", "小工廠一次", "只要幾百顆", "怎麼辦？"], ["Chipmakers usually", "serve only big customers.", "A small factory", "needs just a few hundred.", "What then?"],
 [("oem", "原廠"), ("big", "大客戶"), ("small", "小工廠"), ("few", "幾百顆"), ("how", "怎麼辦")], ["原廠", "大客戶", "幾百顆"], ["TechNews、數位時代報導；示意動畫"]),
("s3", "mechanism", "靠通路商。它像果菜批發商，整車買進、分小箱賣小店；通路商也整批進貨，拆小量賣工廠。",
 ["靠通路商", "它像果菜批發商", "整車買進", "分小箱賣小店", "通路商也整批進貨", "拆小量賣工廠"], ["Distributors step in.", "Like a produce wholesaler,", "they buy by the truckload", "and sell small boxes to shops;", "distributors buy in bulk too,", "and split it for factories."],
 [("dist", "靠通路商"), ("fruit", "果菜批發商"), ("truck", "整車買進"), ("small", "分小箱"), ("bulk", "整批進貨"), ("split", "拆小量")], ["通路商", "批發商", "拆小量"], ["數位時代、TechNews 報導；示意動畫"]),
("s4", "mechanism", "它還先備貨，像便利商店後場，架子空了立刻補；工廠缺料，倉庫就分批送去。",
 ["它還先備貨", "像便利商店後場", "架子空了立刻補", "工廠缺料", "倉庫就分批送去"], ["They also stock up ahead,", "like a store's back room:", "empty shelf, refill at once;", "when a factory runs short,", "the warehouse ships in batches."],
 [("stock", "先備貨"), ("store", "便利商店後場"), ("empty", "架子空了"), ("fill", "立刻補"), ("short", "工廠缺料"), ("batch", "分批送去")], ["備貨", "後場", "分批"], ["數位時代、electronicsforu 報導；示意動畫"]),
("s5", "mechanism", "另外派應用工程師，像家電師傅到府教你裝機；他們幫研發把晶片接進電路。",
 ["另外派應用工程師", "像家電師傅到府", "教你裝機", "他們幫研發", "把晶片接進電路"], ["They also send application engineers,", "like an appliance tech at your door", "showing you the setup;", "they help R&D teams", "wire the chip into the circuit."],
 [("fae", "應用工程師"), ("tech", "家電師傅"), ("setup", "教你裝機"), ("rd", "幫研發"), ("wire", "接進電路")], ["應用工程師", "到府", "接進電路"], ["TechNews、Altium 技術文章；示意動畫"]),
("s6", "mechanism", "還有帳期。通路商先買下貨，工廠晚點付款，像朋友先幫你墊錢，手頭就鬆。",
 ["還有帳期", "通路商先買下貨", "工廠晚點付款", "像朋友先幫你墊錢", "手頭就鬆"], ["Then there are payment terms.", "The distributor buys the goods first;", "the factory pays later,", "like a friend covering for you,", "so cash is less tight."],
 [("term", "帳期"), ("buy", "先買下貨"), ("later", "晚點付款"), ("friend", "墊錢"), ("ease", "手頭就鬆")], ["帳期", "晚點付款", "墊錢"], ["electronicsforu、Design News 文章；示意動畫"]),
("s7", "twist", "但囤貨墊錢都要本錢，生意越大，卡在倉庫和帳款的錢越多。",
 ["但囤貨墊錢", "都要本錢", "生意越大", "卡在倉庫和帳款的", "錢越多"], ["But stock and credit", "both take capital.", "The bigger the business,", "the more cash is tied up", "in stock and receivables."],
 [("cost", "本錢"), ("grow", "生意越大"), ("wh", "倉庫"), ("ar", "帳款"), ("more", "錢越多")], ["本錢", "倉庫", "帳款"], ["財報狗現金流量分析；示意動畫，不是實際金額"]),
("s8", "payoff", "台灣有大聯大、文曄，都是代理很多原廠的通路商。",
 ["台灣有大聯大 文曄", "都是代理", "很多原廠的通路商"], ["In Taiwan: WPG and WT Microelectronics,", "both representing", "many chipmakers."],
 [("tw", "台灣"), ("wpg", "大聯大"), ("wt", "文曄"), ("agent", "代理很多原廠")], ["大聯大", "文曄", "通路商"], ["TechNews、經濟日報報導、文曄官網；截至 2026/11/29"]),
("s9", "cta", "晶片送進工廠，接著就要焊到主機板。主機板是什麼做的？下一集看銅箔基板。留言通路，拿完整資料。",
 ["晶片送進工廠", "接著就要焊到主機板", "主機板是什麼做的？", "下一集看銅箔基板", "留言通路", "拿完整資料"],
 ["Chips reach the factory,", "then get soldered onto the board.", "What is a motherboard made of?", "Next: copper-clad laminate.", "Comment \"distribution\"", "for the full notes."],
 [("in", "送進工廠"), ("solder", "焊到主機板"), ("q", "什麼做的"), ("next", "下一集"), ("kw", "留言通路")], ["主機板", "銅箔基板", "通路"], ["示意動畫"]),
]
def TTS(t):
    for a, b in [("上一集", "前一集"), ("量測", "測量"), ("矽", "細"), ("文曄", "文葉")]:
        t = t.replace(a, b)
    return t
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？、；]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？、；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？、；]", "", "".join(zh)) == re.sub(r"[ ，。？、；]", "", nar), (sid, "字幕和念稿不同")
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    nch = len(re.sub(r"[，。？！、；：\s]", "", nar))
    head = 0.0 if sid == "s1" else 0.3
    hold = 0.4   # 念完 0.4 秒換幕＋下一幕開口前 0.3 秒＝換幕無聲約 0.7 秒（交辦 0.6～0.8）
    dur = round(head + nch / 5.2 + 0.2 + hold, 1)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": TTS(nar),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [{"id": a, "text": b} for a, b in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = hold
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read().split("---")[0].split("\n\n")[1:]
paras = [p.strip() for p in md if p.strip()]
assert [s["tts"] for s in scenes] == paras, ("念稿與 script.md 不同", [s["tts"] for s in scenes], paras)
scenes[0]["props"]["hook"] = {"kicker": "接上集：最終測試", "title": "測完的晶片怎麼送到工廠？", "size": 72, "top": 236}
scenes.append({"id": "s10", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"next": "銅箔基板", "trail": ["IC 通路：整批進貨→備貨→分批送"], "comment": "通路", "logoAnim": "transparent"}}})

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
def drop(lay, at, dy=1.6, dur=12, bounce=0.06, frm=None):
    """從上方受重力落下（之前不顯示）"""
    assert lay in LAYERS, lay
    VIS.append({"layer": lay, "at": frm or T0, "until": at, "dur": dur, "dy": dy, "fallIn": True, "bounce": bounce, "opacity": 0})
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, **kw):
    return sec(kind, C, nxt(sid), title, tag, t, cut=True, **kw)

# ── 站 Q：托盤從分選機出料口滑出（測過了）；箭頭往遠處工廠 ──
VIS.append(mv("qTray", T0, "s1:voice+8", 20, dx=-2.6))
# ── 站 A：原廠大樓旁的大貨車整車開往大廠；小工廠門前黃燈閃 ──
VIS.append(mv("aTruck", "s2:big-6", FAR, 40, dx=5.2))
# ── 站 B：大棧板（整車）落下 → 大箱一箱箱拆掉、小箱一個個落在輸送帶 → 三台小車開走 ──
for k, l in enumerate(INFO["BPN"]): drop(l, f"s3:truck-{14 - 2 * (k % 4)}", dy=1.4, dur=10, bounce=0.04)
for k, l in enumerate(reversed(INFO["BPN"])): VIS.append(hid(l, f"s3:split+{6 + 4 * k}", FAR, 6))
for k, l in enumerate(INFO["BS"]):   # 小箱都從輸送帶左端落下，再隨滾輪往右滑到自己的位置（速度一致：每 1.5 單位約 9 幀）
    t = 2 + 6 * k
    drop(l, f"s3:small+{t}", dy=0.9, dur=8, bounce=0.03)
    if k: VIS.append(mv(l, T0, f"s3:small+{t + 8}", 9 * k, dx=round(-1.5 * k, 3)))
vis("bCrate", [("s3:fruit-4", FAR)], 6)
VIS.append(mv("bVans", "s3:split+16", FAR, 40, dx=5.0))
# ── 站 C：產線旁料架原本滿 → 念到「架子空了」清空 → 「立刻補」第一批落下 → 「分批送去」第二批；搬運車往產線推 ──
# 搬運車兩趟：第一趟「架子空了」出發、到料架旁把車上兩箱搬到下層（立刻補）；回倉庫再載一批，「分批送去」第二趟補上層
CXs = INFO["CX"]
for k, l in enumerate(INFO["CB"]):
    at = "s4:fill+8" if k < 2 else "s4:batch+6"
    shelf_x = CXs + 5.7 + (k % 2) * 1.6; cart_x = CXs - 2.5 + 3.4 + (k % 2) * 1.0
    VIS.append(hid(l, f"s4:empty+{2 * k}", at, 6))
    VIS.append(mv(l, f"s4:empty+{2 * k + 8}", at, 12, dx=round(cart_x - shelf_x, 3), dy=(0.17 if k < 2 else -0.83)))
for l in ["cCart", "cLoad"]:
    VIS.append(mv(l, "s4:empty+2", "s4:short", 22, dx=3.4)); VIS.append(mv(l, "s4:batch-22", FAR, 22, dx=3.4))
VIS.append(hid("cLoad", "s4:fill+8", "s4:short+14", 4)); VIS.append(hid("cLoad", "s4:batch+6", FAR, 4))
# ── 站 D：晶片落進開發板插座（念到「幫研發」）；之後訊號沿走線跑 ──
drop("dChip", "s5:rd+4", dy=1.0, dur=10, bounce=0.03)
# ── 站 E：月曆一頁頁翻（工廠晚點才付） ──
for k, l in enumerate(reversed(INFO["EPG"])): vis(l, [(T0, f"s6:later+{6 + 7 * k}")], 3)
# ── 站 F：箱子、單據、硬幣越疊越多 ──
for k, l in enumerate(INFO["FB"]):
    if k >= 3: drop(l, f"s7:grow+{(k - 3) * 5}" if k < 6 else f"s7:wh+{(k - 6) * 5}", dy=1.2, dur=10, bounce=0.04)
for k, l in enumerate(INFO["FP"]):
    if k >= 2: drop(l, f"s7:ar{(k - 2) * 4 - 4:+d}", dy=0.9, dur=8, bounce=0.03)
for k, l in enumerate(INFO["FC"]): drop(l, f"s7:more+{3 * k}", dy=1.0, dur=8, bounce=0.04)
# ── 站 V：兩座展示台，念到公司名才落下 ──
drop("vP0", "s8:wpg-2", dy=1.2, dur=10, bounce=0.04); drop("vP1", "s8:wt-2", dy=1.2, dur=10, bounce=0.04)
# ── 站 N：晶片落到主機板銲墊（念到「焊到主機板」），板邊夾層念到「什麼做的」才亮出 ──
drop("nChip", "s9:solder+2", dy=1.2, dur=10, bounce=0.02)
vis("nEdge", [("s9:q-4", FAR)], 8)

# ═════ 各幕（看向 x, y, 距離, 仰角）═════
QV = (INFO["QX"] + 1.4, 1.4, 36, 26)
AV = (INFO["AX"], 2.0, 46, 22)
BV = (INFO["BX"] + 1.3, 1.0, 54, 30)
CV = (INFO["CX"] + 0.9, 2.2, 47, 18)
DV = (INFO["DX"] - 0.3, 1.2, 20, 36)
DV2 = (INFO["DX"] - 0.4, 1.35, 9, 46)
EV = (INFO["EX"], 2.0, 52, 22)
FV = (INFO["FX"] - 0.4, 1.6, 30, 20)
VV = (INFO["VX"], 1.3, 27, 20)
NV = (INFO["NX"] - 3.6, 0.0, 31, 32)
def S_(at, v, dur=30, yaw=None): return shot(at, v[0], v[1], v[2], v[3], dur, yaw)
P = {}
P["s1"] = {"shot": [S_("start-30", QV, 1, yaw=0.0)], "shift": VIS,
 "run": [run("qLamp", "start-30", "s2:start", 4), run("qGo", "q", "s2:start", 6)],
 "labels": [lab("qTrayA", "測過的晶片排在托盤", "Tested chips in a tray", "amber", "last-6", "last+39"),
            lab("qFabA", "要送到組裝廠", "Bound for the factory", "blue", "q", "q+45")],
 "overlay": [sec("icd-hook", "start", nxt("s1"), "系列 3・IC 通路", "示意", {"q": "q", "prev": "prev", "last": "last", "dist": "dist"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "oem", "at": CC, "dur": 1}],
 "shot": [S_(CC, AV, 1)],
 "run": [run("aWait", "small", "s3:start", 6)],
 "labels": [lab("aFabA", "晶片原廠", "Chipmaker", "blue", "oem", "oem+45"),
            lab("aBigA", "大客戶：整車大單", "Big customer: bulk orders", "amber", "big+4", "big+49"),
            lab("aSmallA", "小工廠：只要幾百顆", "Small factory: a few hundred", "amber", "few-4", "few+41")],
 "overlay": [card("s2", "icd-oem", "原廠通常只接大客戶", "示意", {"oem": "oem", "big": "big", "small": "small", "few": "few", "how": "how"})]}
P["s3"] = {"zoom": [{"to": "split", "at": CC, "dur": 1}],
 "shot": [S_(CC, BV, 1)],
 "run": [run(f"bRS{i}", "start-10", "s4:start", 8) for i in range(12)] + [run("bFlow", "small", "s4:start", 6)],
 "labels": [lab("bPalA", "整批進貨（整車）", "Bulk in", "blue", "truck", "truck+45"),
            lab("bConvA", "拆成小量", "Split into small lots", "amber", "split-4", "split+41"),
            lab("bCrateA", "批發商：整車進、小箱賣", "Wholesaler: truckload in, boxes out", "amber", "fruit+2", "truck-6")],
 "overlay": [card("s3", "icd-split", "通路商：像果菜批發商", "示意", {"fruit": "fruit", "truck": "truck", "small": "small", "bulk": "bulk", "split": "split"})]}
P["s4"] = {"zoom": [{"to": "stock", "at": CC, "dur": 1}],
 "shot": [S_(CC, CV, 1)],
 "run": [run("cGo", "short", "s5:start", 6)],
 "labels": [lab("cRackA", "通路倉庫先備貨", "Distributor stocks ahead", "blue", "stock", "stock+45"),
            lab("cShelfA", "產線料架：空了就分批補", "Line shelf: refilled in batches", "amber", "empty", "end")],
 "overlay": [card("s4", "icd-stock", "備貨：像便利商店後場", "示意", {"store": "store", "empty": "empty", "fill": "fill", "short": "short", "batch": "batch"})]}
P["s5"] = {"zoom": [{"to": "fae", "at": CC, "dur": 1}],
 "shot": [S_(CC, DV, 1)],
 "run": [run("dScr", "start-10", "s6:start", 6), run("dSig", "wire", "s6:start", 4)],
 "labels": [lab("dToolA", "應用工程師帶工具到府", "Application engineer on site", "blue", "fae", "fae+45"),
            lab("dChipA", "晶片裝進開發板", "Chip onto the dev board", "amber", "rd+4", "wire-2"),
            lab("dBoardA", "接進電路，訊號通了", "Wired in, signal runs", "blue", "wire", "end")],
 "overlay": [card("s5", "icd-fae", "應用工程師：像家電師傅到府", "示意", {"fae": "fae", "tech": "tech", "setup": "setup", "rd": "rd", "wire": "wire"})]}
P["s6"] = {"zoom": [{"to": "term", "at": CC, "dur": 1}],
 "shot": [S_(CC, EV, 1)],
 "run": [run("eGood", "buy-4", "s7:start", 6), run("ePayD", "buy+14", "s7:start", 6), run("ePayF", "friend", "s7:start", 6)],
 "labels": [lab("eOA", "原廠", "Chipmaker", "blue", "term", "buy-2"), lab("eDA", "通路商先買下貨", "Distributor buys first", "blue", "buy", "buy+45"),
            lab("eFA", "工廠晚點才付", "Factory pays later", "amber", "later", "later+45")],
 "overlay": [card("s6", "icd-term", "帳期：像朋友先幫你墊錢", "示意（不標天數）", {"term": "term", "buy": "buy", "later": "later", "friend": "friend", "ease": "ease"})]}
P["s7"] = {"zoom": [{"to": "cash", "at": CC, "dur": 1}],
 "shot": [S_(CC, FV, 1)],
 "labels": [lab("fBoxA", "倉庫裡的貨", "Cash in inventory", "amber", "wh-2", "wh+43"),
            lab("fBillA", "還沒收的帳款", "Cash in receivables", "blue", "ar-2", "ar+43")],
 "overlay": [card("s7", "icd-cash", "生意越大，卡住的錢越多", "示意，不是實際金額", {"cost": "cost", "grow": "grow", "wh": "wh", "ar": "ar", "more": "more"})]}
_tl = {x["id"]: x for x in json.load(open(os.path.join(HERE, "timeline.json")))["scenes"]} if os.path.exists(os.path.join(HERE, "timeline.json")) else {}
if "s8" in _tl and "s9" in _tl:
    _c0, _c1 = _tl["s8"]["voiceStartFrame"] - 3, _tl["s9"]["voiceStartFrame"] - 3
    CO_N = max(0, 117 - (_c1 - _c0), (_tl["s8"]["voiceEndFrame"] + 30) - _c1)
else:
    CO_N = 0
EXT, EXTC = f"voice{CO_N - 3:+d}", f"voice{CO_N - 4:+d}"
CO = ("icd-co", "IC 通路商（台灣）", "媒體報導；截至 2026/11/29")
P["s8"] = {"zoom": [{"to": "co", "at": CC, "dur": 1}],
 "shot": [S_(CC, VV, 1)],
 "labels": [lab("vA0", "代理多家原廠（示意）", "Many chipmakers", "amber", "agent-6", "agent+39")],
 "overlay": [sec(CO[0], C, nxt("s8"), CO[1], CO[2], {"wpg": "wpg", "wt": "wt", "agent": "agent"}, cut=True)]}
P["s9"] = {"zoom": [{"to": "next", "at": EXTC, "dur": 1}],
 "shot": [S_(EXTC, NV, 1)],
 "run": [run("nSig", "solder+16", "s10:start", 4)],
 "labels": [lab("nChipA", "晶片焊到主機板", "Soldered onto the board", "blue", "solder", "solder+45"),
            lab("nEdgeA", "板子裡：銅箔＋膠片", "Inside: copper + prepreg", "amber", "q", "q+45")],
 "overlay": ([sec(CO[0], C, EXT, CO[1], CO[2], {"wpg": "s8:wpg", "wt": "s8:wt", "agent": "s8:agent"}, cut=True)] if CO_N else []) + [sec("icd-next", EXT, "s10:start", "下一集：銅箔基板", "留言「通路」", {"in": "in", "solder": "solder", "q": "q", "next": "next", "kw": "kw"}, cut=True)]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])

lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": "查證截至 2026/11/29", "noteAlways": True}
levels = [lv("start", "測完出貨（示意）", "TESTED, READY TO SHIP", "5 m", "1 m"), lv("oem", "原廠與客戶（示意）", "CHIPMAKER & CUSTOMERS", "50 m", "10 m"),
          lv("split", "通路商拆小量（示意）", "BREAK BULK", "10 m", "1 m"), lv("stock", "倉庫備貨（示意）", "STOCKING", "10 m", "1 m"),
          lv("fae", "應用工程師（示意）", "APPLICATION ENGINEER", "1 m", "10 cm"), lv("term", "帳期（示意）", "PAYMENT TERMS", "50 m", "10 m"),
          lv("cash", "卡住的錢（示意）", "WORKING CAPITAL", "5 m", "1 m"), lv("co", "IC 通路商", "DISTRIBUTORS", "5 m", "1 m"), lv("next", "主機板（下一集）", "NEXT", "50 cm", "5 cm")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-icdist", "prevEpisode": "最終測試", "title": "IC 通路（科技透明圈）", "asOf": "2026/11/29", "styleVersion": 3, "stage": "three",
       "channel": {"name": "科技透明圈", "tag": "晶片往下游", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意，非特定公司實景"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["IC 通路", "晶片怎麼送到工廠"], "sub": "整批進貨→備貨→分批送", "frame": 40}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
for s in scenes:
    t = s.get("tts") or ""
    if "上" in t: bad.append((s["id"], "念稿有上"))
    if re.search(r"[0-9A-Za-z]", t): bad.append((s["id"], "數字或英文"))
    for w in ["量測", "矽", "文曄"]:
        if w in t: bad.append((s["id"], w))
n = sum(len(re.sub(r"[，。？！、；：\s]", "", s.get("tts") or "")) for s in scenes)
tot = sum(s["durationSec"] for s in scenes)
print("念稿字數", n, "問題", bad, "無聲估計片長", round(tot, 1), "秒；各幕", [s["durationSec"] for s in scenes])
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
