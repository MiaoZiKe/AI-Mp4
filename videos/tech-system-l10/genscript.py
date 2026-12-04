"""tech-system-l10 腳本產生器：python3 videos/tech-system-l10/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
系統廠系列第 4 集（S-04）「零件裝進去，就能直接送機房嗎？先開機全部測一遍（L10 整機）」。寫法照 tech-system-l6/genscript.py（S-03，已過獨立機構 8.3／物理 8.2）。
念稿：本資料夾 script.md（逐字複製自 tw-rotation claude/tc-system-s04 social/tc/queue/20270119_system_l10/script.md；旁白一字不改）。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-system-l10 → 再跑一次本檔（cue 來自 timeline.json）→ node scripts/three/shot-tune.mjs tech-system-l10 → 再跑一次本檔。
配音到後：align 產實測 timeline.json，再跑一次本檔與 shot-tune（鏡頭、標籤、動作全綁 cue id，不綁秒數）。
2D 卡：src/components/three/HudL10.tsx（l10-*）。來源：research.md；規劃：plan.md。
步調（v7，lessons 123 第 4 點；storyboard.md）：換幕 0.95 秒＝hold 0.80＋下一幕 headSec 0.15（12-04 乙案，上限 1.0）；段內字速 SPEED 估 4.6 字／秒。
鏡頭：cue 加 hl＝同卡高亮跟讀（不換鏡）；本集無公司卡。結尾以 timeline.json 驗「換鏡 ≥1.5 秒」。
規則：#92 L6／L10／L11 只放畫面標籤不念；#97 比喻三段（s4→s5）；#101 不放查證日期框；#121 示意越像越好、不加無合作關係聲明；#122 tts 逐條套 tts-subst.json；
#123 不用「種」、外商念名（本集 0 家公司、畫面 0 個公司名）；storyboard 交件關卡：幕 5 計時器不顯示時數；#87 物理：推車輪子照位移÷半徑轉、零件從畫面外落下或推入（不憑空出現）。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.80"))   # 12-04 乙案：換幕 tail 0.95（hold 0.80＋head 0.15），上限 1.0
SPEED = float(os.environ.get("TECH_SPEED", "4.6"))   # S-01 4.65、S-02 4.56、S-03 實測同口徑
# 幕格式：(id, beat, 念稿, 中文字幕短語, 英文字幕, cues[(id, 字, 旗標)], 畫面關鍵詞, 出處, headSec)；旗標 "" 換鏡｜"hl" 同卡高亮
S = [
("s1", "hook", "一台 AI 伺服器，處理器、記憶體都裝進去了，能直接送機房嗎？還不行，通常得先在工廠開機，全部測一遍。",
 ["一台 AI 伺服器", "處理器 記憶體", "都裝進去了", "能直接送機房嗎？", "還不行", "通常得先在工廠開機", "全部測一遍。"],
 ["An AI server,", "processor and memory", "all installed:", "can it go straight to the data center?", "Not yet.", "It usually boots up at the factory first", "and gets fully tested."],
 [("cpu", "處理器", "hl"), ("mem", "記憶體", "hl"), ("room", "機房", ""), ("no", "還不行", "hl"), ("fac", "工廠", ""), ("test", "全部測一遍", "hl")], ["開機測試", "AI 伺服器"], ["伺服器廠官網術語頁「伺服器製造層級」"], 0.0),
("s2", "definition", "業界常見的分法裡，這是我們講的第二層：把裝好機殼、主機板、電源和風扇的準系統，裝成能自己運作的一台伺服器。",
 ["業界常見的分法裡", "這是我們講的第二層", "把裝好機殼 主機板", "電源和風扇的準系統", "裝成能自己運作的", "一台伺服器。"],
 ["In a common way of splitting the layers,", "this is what we call layer two:", "take the barebone with chassis, board,", "power and fans installed,", "and build it into a server", "that runs on its own."],
 [("common", "常見的分法", ""), ("l2", "第二層", "hl"), ("case", "機殼", ""), ("bare", "準系統", "hl"), ("self", "自己運作", "")], ["第二層", "準系統"], ["伺服器廠與整合商的分層說明（各廠定義不同）"], 0.15),
("s3", "install", "這一層通常依訂單，裝上處理器、繪圖晶片、記憶體、硬碟和網路卡。",
 ["這一層通常依訂單", "裝上處理器", "繪圖晶片 記憶體", "硬碟和網路卡。"],
 ["Per the order, this layer usually", "adds the processor,", "GPUs, memory,", "drives and network cards."],
 [("order", "依訂單", ""), ("cpu", "處理器", "hl"), ("gpu", "繪圖晶片", "hl"), ("mem", "記憶體", "hl"), ("ssd", "硬碟", "hl"), ("nic", "網路卡", "hl")], ["處理器", "繪圖晶片", "記憶體"], ["伺服器廠官網術語頁（L10 典型作業）"], 0.15),
("s4", "analogy", "就像新房子交屋前，家具搬進去，建商先通電，每個開關、插座都試一遍：擺進去不代表能用，試過才知道。",
 ["就像新房子交屋前", "家具搬進去", "建商先通電", "每個開關 插座", "都試一遍", "擺進去不代表能用", "試過才知道。"],
 ["Like a new house before handover:", "the furniture goes in,", "the builder turns on the power,", "every switch and outlet", "gets tried once.", "Being in place doesn't mean it works;", "you only know once it's tested."],
 [("house", "新房子", ""), ("furn", "家具", "hl"), ("power", "通電", ""), ("sw", "開關", "hl"), ("sock", "插座", "hl"), ("use", "不代表能用", ""), ("know", "試過才知道", "hl")], ["交屋", "通電"], ["我們的比喻"], 0.15),
("s5", "test", "伺服器也一樣：先開機，確認零件都認得到、韌體版本對不對、網路和硬碟能不能用；再長時間全力跑，看處理器、繪圖晶片、記憶體和電源撐不撐得住。",
 ["伺服器也一樣", "先開機", "確認零件都認得到", "韌體版本對不對", "網路和硬碟能不能用", "再長時間全力跑", "看處理器 繪圖晶片", "記憶體和電源", "撐不撐得住。"],
 ["Servers are the same:", "boot it first,", "check every part is detected,", "the firmware version is right,", "and network and drives work;", "then run it flat out for a long time", "to see if the processor, GPUs,", "memory and power", "can hold up."],
 [("boot", "開機", ""), ("parts", "零件", "hl"), ("fw", "韌體版本", ""), ("net", "網路", "hl"), ("disk", "硬碟", "hl"), ("burn", "全力跑", ""), ("cpu", "處理器", "hl"), ("gpu", "繪圖晶片", "hl"), ("mem", "記憶體", "hl"), ("psu", "電源", "hl"), ("hold", "撐不撐得住", "hl")], ["開機驗證", "燒機"], ["伺服器廠官網術語頁（L10 測試項目）"], 0.15),
("s6", "ship", "測完的這一台，可以單獨出貨，或送去下一層。",
 ["測完的這一台", "可以單獨出貨", "或送去下一層。"],
 ["Once tested, this server", "can ship on its own,", "or move on to the next layer."],
 [("done", "測完", ""), ("ship", "單獨出貨", "hl"), ("next", "下一層", "hl")], ["單台出貨"], ["伺服器廠官網術語頁（L10 可單獨出貨或進入 L11）"], 0.15),
("s7", "next", "下一集，把一台台疊成一整櫃，出廠前整櫃一起測。",
 ["下一集", "把一台台疊成一整櫃", "出廠前整櫃一起測。"],
 ["Next episode:", "stacking servers into a full rack", "and testing the whole rack before it ships."],
 [("nx", "下一集", ""), ("stack", "一整櫃", "hl"), ("test", "一起測", "hl")], ["整櫃"], ["伺服器廠官網術語頁（L11 整櫃整合）"], 0.15),
("s8", "cta", "留言「開機測試」，我把完整解說傳給你。",
 ["留言「開機測試」", "我把完整解說", "傳給你。"], ["Comment \"boot test\"", "and I'll send you", "the full explainer."],
 [("kw", "開機測試", ""), ("send", "完整解說", "hl")], ["開機測試"], ["示意動畫"], 0.15),
]
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
# 「下一集」本系列允許（片尾預告第三層）。「上」：念稿單一來源有「裝上」，念稿不改，改列讀音風險（人耳，plan.md 第 4 節）
BAN = ["大廠", "龍頭", "最大", "最高", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "上一集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "業界標準"]
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；「」]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    dur = round(head + nch / SPEED + HOLD_SEC, 1)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [dict({"id": a, "text": b}, **({"hl": True} if f == "hl" else {})) for a, b, f in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": HOLD_SEC}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = HOLD_SEC
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
_ALL = "".join(s["narration"] for s in scenes)
# 序數（第二層）、「下一集、這一層、下一層」與「一台、一遍、一樣、一起、一台台、一整櫃」這類量詞片語、「零件」不算數量數字
_STRIP = re.sub(r"第[一二三四五六七八九十]|下一集|這一層|下一層|一台台|一整櫃|一台|一樣|一遍|一起|零件", "", _ALL)
NUMS = re.findall(r"[零〇一二兩三四五六七八九十百千萬\d]", _STRIP)
print("念稿數字出現處：", [(m.group(), _ALL[max(0, m.start() - 3):m.end() + 2]) for m in re.finditer(r"[零〇一二兩三四五六七八九十百千萬\d]", _ALL)])
assert len(NUMS) == 0, ("念稿出現數量數字", NUMS)
scenes[0]["props"]["hook"] = {"kicker": "整機測試", "title": "裝好就能送機房？", "size": 76, "top": 196}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["零件裝進去", "開機全部測一遍"], "comment": "開機測試", "logoAnim": "transparent"}}})

# ═════ 工具（照 S-03）═════
FAR = "s9:start+400"
T0 = "s1:start-40"
def run(i, at, until=None, ramp=12, **kw):   # v7：推鏡 ramp 12 幀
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
def never(*lays):
    for l in lays: assert l in ALL_LAYERS, l; VIS.append(hid(l, T0, FAR, 1))
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def slide(lay, at, dur=20, **off):
    """起點在畫面外，只在畫面外用 2 幀淡入，移動全程不透明（S-02 r2 物理必改 1）"""
    vis(lay, [(at_off(at, -2), FAR)], 1)
    d = {"layer": lay, "at": T0, "until": at, "dur": dur}; d.update(off); VIS.append(d)
    VIS.append({"layer": lay, "at": T0, "until": at, "dur": 2, "opacity": 0})
def away(lay, a, b, dur=10, **off):
    """a～b 之間零件不在（移到畫面外 off 處並隱藏），b 起從畫面外以 dur 幀移回原位（落下用 fallIn）；a 的時候所在站已不在畫面，看不到離開"""
    d = {"layer": lay, "at": a, "until": b, "dur": dur}; d.update(off); VIS.append(d)
    VIS.append({"layer": lay, "at": a, "until": at_off(b, -2), "dur": 2, "opacity": 0})
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, **kw): return sec(kind, C, nxt(sid), title, tag, t, cut=True, **kw)

X = INFO
MX, RX, BX, QX, BBX, BRX, BOXX = X["MX"], X["RX"], X["BX"], X["QX"], X["BBX"], X["BRX"], X["BOXX"]
PAN0, PAN = -14, 18
# ── 站別：s1 M（裝好）→R（機房）→B（工廠測試台）；s2–s3 M；s4 Q（新房子）；s5–s8 B。T、H、V、L、K 整支不用 ──
STATION_CHANGE = {"s2", "s4", "s5"}
def W(k): return f"s{k}:voice{PAN0 - 2:+d}"
def E(k): return f"s{k}:voice{PAN0 + PAN + 1:+d}"
STA = {"t": [], "h": [], "v": [], "l": [], "k": [],
       "m": [(T0, "s1:room+5"), (W(2), E(4))],
       "r": [("s1:room-16", "s1:fac+5")],
       "b": [("s1:fac-16", E(2)), (W(5), FAR)],
       "q": [(W(4), E(5))]}
never("mWall", "rPrint", "rPrintOk")
# 站 M：s1 是「裝好」的樣子；離開後（機殼已不在畫面）零件拿掉，s3 念到才裝：處理器、繪圖晶片、記憶體、網路卡從上方畫面外落下插入，硬碟抽取盒從前方畫面外推入
GAP = "s1:room+8"
# 機構 r3 必改 1：零件改從機殼前方（畫面下緣、2D 卡後面）送進來——先沿前後方向移到插槽正上方，再垂直放下插入（不從畫面上方掉落、不經過左上頻道標誌與場景標籤）
def bring(lay, at, dz=24.0, lift=4.8, mv=14, dn=9):   # lift：零件底面要高過前面板與風扇牆上緣（機殼高 4.4）才不會穿過去
    """at＝開始移動的 cue；a～at 前零件在前方畫面外（隱藏、非主素材層）；at 起 mv 幀移到插槽上方 lift 高、再 dn 幀放下"""
    VIS.append({"layer": lay, "at": GAP, "until": at, "dur": mv, "dz": dz})
    VIS.append({"layer": lay, "at": GAP, "until": at_off(at, mv), "dur": dn, "dy": lift})
    VIS.append({"layer": lay, "at": GAP, "until": at_off(at, -2), "dur": 2, "opacity": 0})
bring("mCpu", "s3:cpu-6")
for k, lay in enumerate(["mG0", "mG1", "mG2", "mG3"]): bring(lay, f"s3:gpu{k * 3 - 6:+d}")
bring("mMem", "s3:mem-6")
away("mSsd", GAP, "s3:ssd", 14, dz=26.0)
bring("mDpu", "s3:nic-8", lift=5.0, mv=12, dn=8)   # 網路卡直立較高，抬高一點再插；落定在 nic+12
vis("mGrid", [(W(2), "s3:nic+14")], 3)
# 機構 r2 必改 2：裝完零件蓋上上蓋——s1 開蓋（看得到內部），s3 念完網路卡後從上方放下、再往前推 2.5 到卡榫
# 機構 r3 必改 2：網路卡在 nic+12 插定之後才蓋上蓋（nic+14 起放下、nic+23 起往前推到卡榫，nic+31 完成，早於換場 s4:voice-14）
# 物理 r3 必改 3：上蓋從右側畫面外送進來、全程不透明：nic+4 起橫移到機殼上方、nic+14 起放下、nic+23 起往前推到卡榫
VIS.append({"layer": "mLid", "at": T0, "until": "s3:nic+4", "dur": 10, "dx": 45.0})   # 物理 r4：改從右側畫面外橫移進來（從前方進來時近鏡頭、第一幀就在畫面中段）
VIS.append({"layer": "mLid", "at": T0, "until": "s3:nic+14", "dur": 9, "dy": 1.5})
VIS.append({"layer": "mLid", "at": T0, "until": "s3:nic+1", "dur": 1, "opacity": 0})
VIS.append({"layer": "mLid", "at": T0, "until": "s3:nic+23", "dur": 8, "dz": -2.5})   # 位置格：s2 起看得到（準系統上的空位），全部裝完後淡掉
# 站 R：推車從左側畫面外推向機櫃，停在機櫃前（s1「能直接送機房嗎？」）；輪子照推進距離÷半徑轉
RDUR = 34
slide("rCart", "s1:room-10", RDUR, dx=float(X["CART_D"]["rCart"]))
# 站 Q：沙發、冰箱各在推車上，念到家具從右牆門洞外推進來
QA = {"qSofa": "s4:furn-14", "qFrg": "s4:furn+4"}; QDUR = 36
for lay, a in QA.items(): slide(lay, a, QDUR, dx=float(X["CART_D"][lay]))
# 站 B：燒機機櫃 8 台（s7 一台台從前方畫面外推入）；s1–s6 機櫃是空的（下一層）
BR_AT = [f"s7:nx{6 + 6 * k:+d}" for k in range(8)]
for k in range(8): slide(f"bR{k}", BR_AT[k], 20, dz=32.0)   # 起點在畫面下緣外
# 機櫃（x＋30）只在 s7 起出現（之前在畫面外、隱藏）；紙箱只在 s6 出現（s5 近景與 s7 機櫃鏡頭都拍不到，換鏡時在畫面外才顯示／隱藏）
vis("bRack", [("s7:start-2", FAR)], 1)
slide("bBox", "s6:start", 30, dx=float(X["CART_D"]["bBox"]))   # 紙箱在推車上，s6 一開始從左側畫面外推進來
VIS.append(hid("bBox", "s7:voice+6", FAR, 1))
# 機構複審 r1 必改 2：測完那台拔線（線落到檯面）→ 吊起並往前拉 → 平移到紙箱上方 → 放進泡棉之間 → 上蓋闔上。位移量由 gen-model 的位置算（三段相加）
BSX = X["BOXX"] - (X["BBX"] - 0.6); BSZ = X["BOXSZ"] - 3.3; BSY = X["BOXY"] - X["BTY"]; LIFT_H = 2.4
VIS.append({"layer": "bCbl", "at": "s6:done", "until": FAR, "dur": 10, "dy": -0.28, "fallOut": True, "bounce": 0.0})
VIS.append({"layer": "bSrv", "at": "s6:done+8", "until": FAR, "dur": 14, "dy": LIFT_H, "dz": BSZ})   # 先吊起並往前拉（避開後方螢幕）
VIS.append({"layer": "bSrv", "at": "s6:done+22", "until": FAR, "dur": 20, "dx": BSX})
VIS.append({"layer": "bSrv", "at": "s6:done+42", "until": FAR, "dur": 16, "dy": BSY - LIFT_H})
VIS.append(hid("bSrv", "s7:voice+6", FAR, 1))
# 吊具：s6 念到「測完」前從畫面上方降下到伺服器（吊帶兜住），之後與伺服器同一段移動，放進箱子後升回畫面外
VIS.append({"layer": "bHoist", "at": T0, "until": "s6:done-4", "dur": 12, "dy": 20.0})
VIS.append({"layer": "bHoist", "at": "s6:done+8", "until": FAR, "dur": 14, "dy": LIFT_H, "dz": BSZ})
VIS.append({"layer": "bHoist", "at": "s6:done+22", "until": FAR, "dur": 20, "dx": BSX})
VIS.append({"layer": "bHoist", "at": "s6:done+42", "until": FAR, "dur": 16, "dy": BSY - LIFT_H})
VIS.append({"layer": "bHoist", "at": "s6:done+62", "until": FAR, "dur": 14, "dy": 22.0})
VIS.append(hid("bHoist", "s7:voice+6", FAR, 1))
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))

# ═════ 各幕（鏡頭 y、d 由 shot-tune 解到主素材框 y≈395–1040，存 shot_tune.json）═════
P = {}
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}, {"to": "room", "at": "room-14", "dur": 1}, {"to": "fac", "at": "fac-14", "dur": 1}], "shift": VIS,
 "shot": [shot("start-30", MX, 1.2, 60, 54, 1, yaw=0.0), shot("start", MX + 0.6, 1.2, 60, 50, 130), shot("room-14", RX - 3.4, -2.0, 70, 22, PAN), shot("fac-14", BBX - 1.4, 9.0, 32, 16, PAN)],
 "run": [run("mCpuIn", "cpu", "room", 6), run("mMemIn", "mem", "room", 6), run("rLed", "room-14", "s1:fac+5", 6), run("rFanSpin", "room-14", "s1:fac+5", 12), run("rCartWhl", "room-10", "s1:fac+5", RDUR),
         run("bPwr", "fac+10", E(2), 4), run("bStrip", "fac-14", E(2), 4), run("bSsd", "test", E(2), 4), run("bSsd2", "test+3", E(2), 4), run("bNic", "test+6", E(2), 4), run("bNic2", "test+8", E(2), 4)],
 "labels": [],   # 鉤子大字在 y272，標籤帶 y330 會疊到大字（S-03 layout-check 抓到過），本幕不放 3D 標籤
 "overlay": [sec("l10-hook", "start", nxt("s1"), "裝好就能送機房？", "", {"cpu": "cpu", "mem": "mem", "room": "room", "no": "no", "fac": "fac", "test": "test"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "layer", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", MX, 1.2, 60, 54, PAN), shot("case-6", MX, 1.2, 56, 50, 30), shot("self-6", MX + 1.0, 1.2, 56, 58, 30)],
 "run": [run("mBareHi", "case", "bare+20", 6), run("mGridGlow", "bare", "s3:order", 6)],
 "labels": [lab("mGpu", "待裝零件的空位", "Empty slots for parts", "amber", "bare", "end", xy=[300, 330])],
 "overlay": [card("s2", "l10-layer", "這一層：第二層", "常見分法，各廠不同", {"common": "common", "l2": "l2", "case": "case", "bare": "bare", "self": "self"})]}
P["s3"] = {"zoom": [{"to": "install", "at": CC, "dur": 1}],
 "shot": [shot(CC, MX + 1.0, 1.2, 54, 50, PAN), shot("ssd-14", MX, -6.0, 120, 34, 14)],   # v7 停留：「依訂單」離幕首 1.47 秒，拿掉這次再推，開幕直接到該框位   # 慢推（同一主體）；念到硬碟前抬低視角看前面板（機構 r1 必改 6，硬碟抽取盒從前方推入要看得見）
 "run": [run("mCpuHi", "cpu", "gpu", 4), run("mGpuHi", "gpu", "mem", 4), run("mDpuHi", "nic", "s4:start", 4)],
 "labels": [],   # 五個零件念得很密（每個 <1.5 秒），3D 標籤會違反「標籤亮 ≥1.5 秒、一次一張」；改由 2D 卡逐項高亮＋零件落下插入本身帶出
 "overlay": [card("s3", "l10-parts", "依訂單裝上", "示意", {"order": "order", "cpu": "cpu", "gpu": "gpu", "mem": "mem", "ssd": "ssd", "nic": "nic"})]}
P["s4"] = {"zoom": [{"to": "house", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", QX, 4.0, 40, 16, PAN), shot("power-6", QX - 3.4, 4.0, 26, 10, 30), shot("use-6", QX, 4.0, 40, 16, 30)],
 "run": [run("qSofaWhl", QA["qSofa"], "s5:start", QDUR), run("qFrgWhl", QA["qFrg"], "s5:start", QDUR),
         run("qMain", "power", "s5:start", 8), run("qMainL", "power+8", "s5:start", 4),
         run("qSwK", "sw-4", "sock", 4), run("qBulb", "sw+4", "s5:start", 6), run("qSk", "sock", "s5:start", 4), run("qFlr", "sock+6", "s5:start", 6)],
 "labels": [],
 "overlay": [card("s4", "l10-house", "比喻：新房子交屋前", "我們的比喻", {"house": "house", "furn": "furn", "power": "power", "sw": "sw", "sock": "sock", "use": "use", "know": "know"})]}
P["s5"] = {"zoom": [{"to": "test", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", BBX - 1.2, 9.0, 31, 16, PAN), shot("fw-6", BBX - 2.6, 9.5, 30, 12, 30), shot("burn-6", BBX - 1.0, 9.1, 30, 20, 30)],
 "run": [run("bStrip", "start", FAR, 4), run("bPwr", "boot", "s6:done-2", 4), run("bRow0", "parts", FAR, 4), run("bRow1", "fw", FAR, 4),
         run("bNic", "net", "s6:done-2", 4), run("bSwLed", "net", "s6:done-2", 4), run("bNic2", "net+4", "s6:done-2", 4), run("bSsd", "disk", "s6:done-2", 4), run("bSsd2", "disk+3", "s6:done-2", 4), run("bRow2", "disk+4", FAR, 4), run("bBar", "burn", "hold", 8), run("bRow3", "hold", FAR, 4), run("bRow4", "hold+6", FAR, 4)],
 "labels": [lab("bSrvA", "受測的伺服器", "Server under test", "blue", "boot", "fw-14", xy=[300, 330])],
 "overlay": [card("s5", "l10-test", "開機，全部測一遍", "示意", {"boot": "boot", "parts": "parts", "fw": "fw", "net": "net", "disk": "disk", "burn": "burn", "cpu": "cpu", "gpu": "gpu", "mem": "mem", "psu": "psu", "hold": "hold"})]}
P["s6"] = {"zoom": [{"to": "ship", "at": CC, "dur": 1}],
 "shot": [shot("start", BX - 13.0, 8.0, 70, 22, 22)],
 "run": [run("bBoxWhl", "start", "s7:voice+6", 30)] + [run(f"bFlap{s}Cl", f"done{78 + 5 * k:+d}", FAR, 14) for k, s in enumerate(["F", "B", "L", "R"])],   # 前後（內層）先闔、左右（外層）壓在上面
 "labels": [],
 "overlay": [card("s6", "l10-fork", "測完去哪", "", {"done": "done", "ship": "ship", "next": "next"})]}
P["s7"] = {"zoom": [{"to": "next", "at": CC, "dur": 1}],
 "shot": [shot(CC, BRX, 10.5, 46, 10, PAN)],
 "run": [run("bRPwr", "test", FAR, 4), run("bRAct", "test+8", FAR, 4)],   # 鏡頭從測試台平移到右側機櫃
 "labels": [],
 "overlay": [card("s7", "l10-next", "下一集：第三層 整櫃", "", {"nx": "nx", "stack": "stack", "test": "test"})]}
P["s8"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot(CC, BRX - 2.0, 10.5, 50, 12, 30)],
 "overlay": [card("s8", "l10-cta", "想看完整解說？", "", {"kw": "kw", "send": "send"})]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice{PAN0 - 2:+d}" if nid in STATION_CHANGE else f"{nid}:voice-12"
# ── v7 鏡頭停留（pace-check v7：非 hl 的 cue 視為換鏡，≥1.5 秒）：照 S-02 a9a7d06，只有被 shot() 當起點的 cue 才是換鏡，其餘 cue 一律 hl（同框跟讀）──
for sc in scenes:
    anchors = set()
    for o in sc["props"].get("shot", []):
        m = re.match(r"([A-Za-z][A-Za-z0-9]*)", str(o["at"]))
        if m and m.group(1) not in ("start", "voice", "end"): anchors.add(m.group(1))
    for c in sc.get("cues", []):
        if c["id"] in anchors: c.pop("hl", None)
        else: c["hl"] = True
_stp = os.path.join(HERE, "shot_tune.json")
SHOT_TUNE = json.load(open(_stp)) if os.path.exists(_stp) else {}
# 手調（rect-probe 會把整座測試機櫃算進主素材，工作台與螢幕被縮太小）：這幾鏡的 y、d 以 genscript 內數值為準
NOTUNE = {"s1#1", "s1#3", "s5#0", "s5#1", "s5#2", "s3#1"}   # s3#1＝硬碟前視角（原 s3#2，v7 停留拿掉「依訂單」再推後順位前移）   # s1#3、s5：rect-probe 只顧上下，左右會裁到伺服器與螢幕，改手調   # s1#1＝第 0 幀起的慢推鏡（由 s1#0 的調校值推近 14%，見下）
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE and k not in NOTUNE: o["y"], o["d"] = SHOT_TUNE[k]
    if sc["id"] == "s1" and "s1#0" in SHOT_TUNE: sc["props"]["shot"][1]["y"], sc["props"]["shot"][1]["d"] = SHOT_TUNE["s1#0"][0], round(SHOT_TUNE["s1#0"][1] * 0.86, 2)
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "整機（第二層）", "FULL SERVER", "50 cm", "10 cm"), lv("room", "機房", "DATA CENTER", "2 m", "50 cm"), lv("fac", "工廠測試區", "FACTORY TEST", "2 m", "50 cm"),
          lv("layer", "準系統→整機", "BAREBONE TO SERVER", "50 cm", "10 cm"), lv("install", "依訂單裝零件", "INSTALL PARTS", "50 cm", "10 cm"),
          lv("house", "比喻：交屋前", "BEFORE HANDOVER", "5 m", "1 m"), lv("test", "開機測試", "BOOT TEST", "2 m", "50 cm"),
          lv("ship", "測完去哪", "AFTER TESTING", "5 m", "1 m"), lv("next", "下一集：整櫃", "NEXT: FULL RACK", "2 m", "50 cm"), lv("end", "整櫃一起測", "FULL RACK TEST", "2 m", "50 cm")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-system-l10", "title": "零件裝好就能送機房嗎？先開機全部測一遍（L10 整機）（科技透明圈）", "asOf": "2026/12/04", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "系統廠系列第 4 集：念稿開場用獨立問句鉤子、不寫上一集（tw-rotation script.md，#104 精神：每集單看也懂）→ kicker 不寫「接上集」",
       "channel": {"name": "科技透明圈", "tag": "系統廠：第二層整機", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指（#96）；本棒不配音，配音由系統廠配音聊天室負責；到後 align 再跑本檔"},
       "hud": {"crosshair": False, "levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["裝好就能", "送機房？"], "sub": "", "frame": 40}, "sample": False, "scenes": scenes}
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
    bad_shot, mins = [], 99.0
    for s in scenes:
        if not s.get("cues"): continue
        t = _tl[s["id"]]; cf = {c["id"]: c["frame"] for c in t["cues"]}; end = t["startFrame"] + t["durationFrames"]
        last = t["startFrame"]; shots = []
        for c in s["cues"]:   # 與上一個換鏡相距 <1.5 秒的非 hl cue，應改成 hl（同卡高亮）
            if c.get("hl"): continue
            if cf[c["id"]] - last < 45 and last != t["startFrame"]:
                bad_shot.append((s["id"], c["id"], "距上一換鏡不足 1.5 秒，改 hl", round((cf[c["id"]] - last) / 30, 2)))
            else:
                if last != t["startFrame"] or cf[c["id"]] - last >= 45: shots.append((cf[c["id"]] - last) / 30)
                last = cf[c["id"]]
        shots.append((end - last) / 30); mins = min(mins, min(shots))
        if shots[-1] < 1.5: bad_shot.append((s["id"], "末段不足 1.5 秒", round(shots[-1], 2)))
    print(f"鏡頭最短 {mins:.2f} 秒；不足：{bad_shot}")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
