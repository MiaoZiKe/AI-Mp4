"""tech-ic-arch 腳本產生器：python3 videos/tech-ic-arch/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 上游系列第 3 集「畫藍圖：先分區，再用文字寫出電路，常用的買現成」。寫法照 tech-system-compare/genscript.py。
念稿單一來源：本資料夾 script.md（＝tw-rotation social/tc/queue/20270127_ic_arch/script.md，旁白一字不改）；分鏡：storyboard.md。
步調（Andy 12-05）：含停頓 4.20–4.45 字／秒（不准 atempo 放慢）、換幕 0.95 秒（TECH_HOLD 0.80＋headSec 0.15）、鏡頭 ≥1.5 秒、公司卡 ≥2.0 秒、轉場 15 幀、推鏡 ramp 12 幀。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-ic-arch → 再跑本檔（cue 來自 timeline.json）。不跑 shot-tune（鏡頭全部手調）。
2D 卡：src/components/three/HudIcArch.tsx（ia-*）。畫面不放外商名稱與 LOGO（USB 只用文字）；程式碼一律自己寫（示意）；4c 只用通用無字積木（法遵必改 2）。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-ic-arch"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.80"))
SPEED = float(os.environ.get("TECH_SPEED", "4.70"))
FOREIGN = set()   # 本片沒有外商卡
S = [
("s1", "hook", "規格定好了，晶片裡面要怎麼擺？先畫藍圖。",
 ["規格定好了", "晶片裡面", "要怎麼擺？", "先畫藍圖。"],
 ["The spec is set,", "so how is the chip", "laid out inside?", "Draw the blueprint first."],
 [("spec", "規格定好了", "hl"), ("chip", "晶片裡面", "hl"), ("how", "怎麼擺", "hl"), ("bp", "先畫藍圖", "hl")],
 ["架構設計", "藍圖"], [], 0.0),
("s2", "zone", "第一步分區：哪塊負責運算、哪塊存資料、哪塊對外傳東西。像建築師畫格局，廚房放哪，決定人要繞多遠；晶片分區，決定資料要走多遠。",
 ["第一步分區", "哪塊負責運算", "哪塊存資料", "哪塊對外傳東西", "像建築師畫格局", "廚房放哪", "決定人要繞多遠", "晶片分區", "決定資料要走多遠。"],
 ["Step one: split into zones:", "which block computes,", "which stores data,", "which talks to the outside.", "Like an architect drawing a floor plan,", "where the kitchen goes", "decides how far people walk;", "chip zoning", "decides how far data travels."],
 [("zone", "第一步分區", "hl"), ("comp", "負責運算", "hl"), ("mem", "存資料", "hl"), ("io", "對外傳", "hl"), ("arch", "建築師", "hl"), ("kit", "廚房放哪", "hl"), ("far", "繞多遠", "hl"), ("chipz", "晶片分區", "hl"), ("dist", "資料要走多遠", "hl")],
 ["分區", "格局"], ["劍橋大學 SoC 設計講義"], 0.15),
("s3", "rtl", "分好區，工程師用專門的程式語言，寫出每一塊什麼時候收資料、算完交給誰。像施工說明只寫「這裡一扇往外開的門」，不畫每根釘子；寫的是電路該做什麼，真正的線路之後由設計軟體轉出來。",
 ["分好區", "工程師用", "專門的程式語言", "寫出每一塊", "什麼時候收資料", "算完交給誰", "像施工說明", "只寫「這裡一扇", "往外開的門」", "不畫每根釘子", "寫的是電路", "該做什麼", "真正的線路", "之後由設計軟體", "轉出來。"],
 ["Once zoned,", "engineers use a", "dedicated programming language", "to write, for each block,", "when it takes in data", "and who gets the result.", "Like a construction note", "that only says \"a door here", "that opens outward\",", "not every nail;", "it says what the circuit does,", "what it should do;", "the real wiring", "is later produced by", "design software."],
 [("split", "分好區", "hl"), ("code", "程式語言", "hl"), ("recv", "收資料", "hl"), ("hand", "交給誰", "hl"), ("note", "像施工說明", "hl"), ("door", "一扇往外開的門", "hl"), ("nail", "不畫每根釘子", "hl"), ("real", "真正的線路", "hl"), ("soft", "設計軟體", "hl"), ("out", "轉出來", "hl")],
 ["RTL", "施工說明"], ["設計軟體業者說明、美國專利文件"], 0.15),
("s4", "ip", "不是每塊都自己寫。處理器核心、接USB這些很多晶片都要的區塊，可以付授權費買現成的。像樂高零件包，零件做好、接口對得上，拼上就能用；晶片買現成區塊，省下重寫和重驗的時間。",
 ["不是每塊", "都自己寫", "處理器核心", "接USB這些", "很多晶片", "都要的區塊", "可以付授權費", "買現成的", "像樂高零件包", "零件做好", "接口對得上", "拼上就能用", "晶片買現成區塊", "省下重寫", "和重驗的時間。"],
 ["Not every block", "is written in-house.", "A processor core,", "a USB interface,", "that many chips", "all need,", "can be licensed", "and bought ready-made.", "Like a parts kit:", "parts are built,", "interfaces match,", "snap on and it works;", "buying ready-made blocks", "saves rewriting", "and re-verifying time."],
 [("hole", "不是每塊", "hl"), ("core", "處理器核心", "hl"), ("usb", "USB", "hl"), ("fee", "授權費", "hl"), ("buy", "買現成的", "hl"), ("pack", "零件包", "hl"), ("fit", "接口對得上", "hl"), ("snap", "拼上就能用", "hl"), ("save", "省下重寫", "hl"), ("redo", "重驗", "hl")],
 ["矽智財（IP）", "現成區塊"], ["SemiWiki、Design & Reuse"], 0.15),
("s5", "decide", "要買哪幾塊，分區時就得決定，因為買來的接口是固定的，格局要配合它。",
 ["要買哪幾塊", "分區時就得決定", "因為買來的", "接口是固定的", "格局要配合它。"],
 ["Which blocks to buy", "must be decided when zoning,", "because bought-in interfaces", "are fixed,", "so the layout must fit them."],
 [("which", "要買哪幾塊", "hl"), ("when", "分區時", "hl"), ("fixed", "接口是固定的", "hl"), ("fit", "格局要配合它", "hl")],
 ["我們的整理"], ["設計軟體業者部落格、SemiWiki；我們的整理"], 0.15),
("s6", "tw", "台灣的晶心科賣處理器核心，力旺賣存加密金鑰、設定值的小記憶區塊。",
 ["台灣的晶心科", "賣處理器核心", "力旺賣存", "加密金鑰", "設定值的", "小記憶區塊。"],
 ["In Taiwan, Andes sells", "processor cores;", "eMemory sells", "encryption keys and", "settings stored in", "small memory blocks."],
 [("tw", "台灣的", "hl"), ("andes", "晶心科", "hl"), ("core", "處理器核心", "hl"), ("ememory", "力旺", "co"), ("key", "加密金鑰", "hl"), ("set", "設定值", "hl"), ("mem", "小記憶區塊", "hl")],
 ["晶心科", "力旺"], ["晶心科官網、SemiWiki；力旺官網、Design & Reuse"], 0.15),
("s7", "end", "藍圖寫完，還要確認有沒有寫錯。留言「電路藍圖」，我把完整解說傳給你。",
 ["藍圖寫完", "還要確認", "有沒有寫錯", "留言「電路藍圖」", "我把完整解說", "傳給你。"],
 ["The blueprint is written,", "but we still must check", "whether anything is wrong.", "Comment \"circuit blueprint\"", "and I'll send you", "the full explainer."],
 [("done", "藍圖寫完", "hl"), ("check", "確認", "hl"), ("wrong", "寫錯", "hl"), ("kw", "電路藍圖", "hl"), ("send", "完整解說", "hl")],
 ["電路藍圖"], [], 0.15),
]
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("USB", "U S B")   # 英文字母念法（script.md）；其餘依 tts-subst.json 逐條替換（lessons #122）
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "最高", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "矽", "量產", "義隆", "聯詠"]
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」]", "", z)) <= 11 or "USB" in z, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1].replace(" ", "") in "".join(zh).replace(" ", ""), (sid, c)
    for b in BAN: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    dur = round(head + nch / SPEED + HOLD_SEC, 2)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(z.replace("、", " ") for z in zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [dict({"id": a, "text": b}, **({"hl": True} if f == "hl" else {"co": True} if f == "co" else {})) for a, b, f in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": HOLD_SEC}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = HOLD_SEC
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
scenes[0]["props"]["hook"] = {"kicker": "IC 上游系列", "title": "晶片裡面怎麼擺？先畫藍圖", "size": 58, "top": 196}
scenes.append({"id": "s8", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["先分區・再寫電路", "買現成的區塊"], "comment": "電路藍圖", "logoAnim": "transparent"}}})

# ═════ 工具（照 S-05／S-06）═════
FAR = "s8:start+400"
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
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def arrive(lay, at, dur, rebound=0.06, **off):   # 從 off 位移處（片頭就在那裡）沿直線移到定位：緩起緩停＋到位時輕微回彈（3 幀）
    VIS.append(dict({"layer": lay, "at": T0, "until": at, "dur": dur}, **off))
    if rebound:
        k = {a: (rebound if v > 0 else -rebound) for a, v in off.items()}
        VIS.append(dict({"layer": lay, "at": at_off(at, dur - 1), "until": at_off(at, dur + 2), "dur": 3}, **k))
def leave(lay, at, dur, **off):   # 從定位沿直線移開（緩起緩停），之後停在那裡
    VIS.append(dict({"layer": lay, "at": at, "until": FAR, "dur": dur}, **off))
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, at=C, until=None, **kw): return sec(kind, at, until or nxt(sid), title, tag, t, cut=True, **kw)

I = INFO
A0, B0, C0, L0 = I["AX"], I["BX"], I["CX"], I["LX"]
# ── 站別時間窗（硬切）：A 晶片、B 格局對照、C 程式編輯牆、L 通用積木 ──
STA = {
 "a": [(T0, "s2:arch"), ("s4:start", "s4:pack"), ("s5:start", "s7:start")],
 "b": [("s2:arch", "s3:start")],
 "c": [("s3:start", "s4:start"), ("s7:start", FAR)],
 "l": [("s4:pack", "s5:start")],
}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))
P = {}
# ── s1：1a 裸晶片（銲墊環、細格線）斜上推近；1b 念到「先畫藍圖」浮出藍色描圖紙 ──
VIS.append(hid("aPaper", T0, "s1:bp", 8))
for z, c in (("aZ0", "comp"), ("aZ1", "mem"), ("aZ2", "io")): VIS.append(hid(z, T0, f"s2:{c}", 6))
VIS.append(hid("aOtp", T0, "s2:mem", 6)); VIS.append(hid("aSep", T0, "s2:zone", 8))
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", A0, 0.6, 92.0, 55, 1), shot("start", A0, 0.6, 66.0, 66, 80)],
 "overlay": [card("s1", "ia-hook", "晶片裡面怎麼擺？", "架構設計", {"bp": "bp"}, at="start")]}
# ── s2：2a 三區依序亮（運算青、存資料黃、對外傳輸紫靠邊緣）→ 2b 格局對照（B 站）→ 廚房移到門邊、運算區移近出口，路徑變短 ──
leave("bKit", "s2:kit", 28, dz=11.0); VIS.append(hid("bPHS", T0, "s2:kit+14", 4)); VIS.append(hid("bPHL", "s2:kit+14", FAR, 4))
leave("bCmp", "s2:chipz", 28, dz=4.0); VIS.append(hid("bPCS", T0, "s2:chipz+14", 4)); VIS.append(hid("bPCL", "s2:chipz+14", FAR, 4))
P["s2"] = {"zoom": [{"to": "zone", "at": "start-10", "dur": 1}],
 "shot": [shot("start", A0, 0.6, 62.0, 70, 1), shot("arch", B0 + 0.2, 0.0, 100.0, 80, 1)],
 "run": [run("bFlowHL", "arch", "s2:kit+14", 6), run("bFlowHS", "kit+14", "s3:start", 6), run("bFlowCL", "arch", "s2:chipz+14", 6), run("bFlowCS", "chipz+14", "s3:start", 6)],
 "labels": [lab("aZ0", "運算", "Compute", "blue", "comp", "s2:arch-9", xy=[200, 300]), lab("aZ1", "存資料", "Storage", "amber", "mem", "s2:arch-9", xy=[880, 300]), lab("aZ2", "對外傳輸", "I/O", "blue", "io-16", "s2:arch-9", xy=[540, 300]), lab("bKit", "廚房", "Kitchen", "amber", "arch+4", "s2:kit+20")],
 "overlay": [card("s2", "ia-zone", "第一步：分區", "架構", {"zone": "zone", "comp": "comp", "mem": "mem", "io": "io"}, until="s2:arch"),
             card("s2", "ia-plan", "格局＝資料要走多遠", "比喻", {"arch": "arch", "kit": "kit", "far": "far", "chipz": "chipz", "dist": "dist"}, at="s2:arch")]}
# ── s3：C 站：左運算區方塊（收→算→交）、右編輯視窗逐行打出（示意）；施工說明；程式→齒輪→邏輯閘（合成，示意）──
for i in range(14): VIS.append(hid(f"cL{i}", T0, at_off("s3:code", 5 * i), 3))
VIS.append(hid("cCur", "s3:hand+10", FAR, 2))
VIS.append(hid("cGear", T0, "s3:soft", 8))
for i in range(3): VIS.append(hid(f"cG{i}", T0, at_off("s3:out", 8 * i), 6))
VIS.append(hid("cWire", T0, "s3:out+26", 6)); VIS.append(hid("cMag", T0, "s7:check-4", 4))
leave("cMag", "s7:check", 90, dx=6.0, dy=-6.5)
P["s3"] = {"zoom": [{"to": "code", "at": CC, "dur": 1}],
 "shot": [shot("start", C0, 12.0, 86.0, 8, 1), shot("recv", C0 - 8.0, 13.2, 42.0, 8, 1), shot("note", C0, 12.0, 86.0, 8, 1), shot("real", C0 + 3.0, 8.0, 64.0, 8, 1)],
 "run": [run("cFlowData", "recv", "s3:note", 6), run("cGear", "soft", "s4:start", 6)],
 "labels": [lab("cWin", "RTL（暫存器傳輸層）", "RTL", "blue", "split+10", "s3:recv-6"), lab("cTile", "運算區", "Compute block", "amber", "recv", "s3:note-4")],
 "overlay": [card("s3", "ia-code", "寫電路：程式語言（示意）", "RTL", {"split": "split", "code": "code", "recv": "recv", "hand": "hand"}, until="s3:note"),
             card("s3", "ia-note", "施工說明＝電路說明", "比喻", {"note": "note", "door": "door", "nail": "nail"}, at="s3:note", until="s3:real"),
             card("s3", "ia-synth", "程式 → 線路（合成，示意）", "示意", {"real": "real", "soft": "soft", "out": "out"}, at="s3:real")]}
# ── s4：4a 晶片留兩個空格（虛線）→ 處理器核心、USB 落下扣進、接腳發光 → L 站：通用積木零件包（凸點對準）與接口對準卡入 → 時間條 ──
VIS.append(hid("aHole0", T0, "s4:hole", 6)); VIS.append(hid("aHole1", T0, "s4:hole", 6))
VIS.append(hid("aHole0", "s4:core+8", FAR, 4)); VIS.append(hid("aHole1", "s4:usb+8", FAR, 4))
VIS.append(hid("aKeep0", "s6:start", FAR, 1)); VIS.append(hid("aKeep1", "s6:start", FAR, 1))
VIS.append(hid("aIpCore", T0, "s4:core-2", 1)); VIS.append(hid("aIpUsb", T0, "s4:usb-2", 1))
arrive("aIpCore", "s4:core", 18, rebound=0.06, dy=9.0); arrive("aIpUsb", "s4:usb", 18, rebound=0.06, dy=9.0)
arrive("lBrick", "s4:pack+8", 24, rebound=0.05, dy=8.0); arrive("lIp", "s4:fit", 28, rebound=0.04, dy=9.0)
P["s4"] = {"zoom": [{"to": "buy", "at": CC, "dur": 1}],
 "shot": [shot("start", A0, 0.6, 62.0, 70, 1), shot("pack", L0, 0.5, 98.0, 70, 1)],
 "run": [run("aCoreLed", "core+16", "s4:pack", 6), run("aUsbLed", "usb+16", "s4:pack", 6), run("lPins", "fit+28", "s5:start", 6)],
 "labels": [lab("aIpC", "處理器核心", "Processor core", "blue", "core+14", "s4:pack-12", xy=[260, 300]), lab("aIpU", "USB", "USB", "amber", "usb+14", "s4:pack-12", xy=[860, 300])],
 "overlay": [card("s4", "ia-buy", "現成區塊＝矽智財（IP）", "IP", {"hole": "hole", "core": "core", "usb": "usb", "fee": "fee", "buy": "buy"}, until="s4:pack"),
             card("s4", "ia-pack", "零件包＝接口對得上", "比喻", {"pack": "pack", "fit": "fit", "snap": "snap"}, at="s4:pack", until="s4:save"),
             card("s4", "ia-time", "省下重寫和重驗（示意，非實際天數）", "示意", {"save": "save", "redo": "redo"}, at="s4:save")]}
# ── s5：接口固定的區塊放進格局，周圍格局線退讓、重畫（鉛筆分隔線與存資料區往右讓開）──
VIS.append({"layer": "aIpCore", "at": "s5:which", "until": "s5:which+16", "dur": 8, "dy": 2.6}); VIS.append({"layer": "aIpUsb", "at": "s5:when", "until": "s5:when+16", "dur": 8, "dy": 2.6})   # 5a：接口固定的區塊先抬起再放上去
VIS.append(hid("aKeep0", T0, "s5:fixed", 6)); VIS.append(hid("aKeep1", T0, "s5:fixed+14", 6))   # 念到「接口是固定的」：兩塊周圍浮出禁區虛線框
leave("aSep", "s5:fit", 26, dx=1.0); leave("aZ1", "s5:fit", 26, dx=1.0); leave("aOtp", "s5:fit", 26, dx=1.0); VIS.append(hid("aSepH", "s5:fit", "s5:fit+14", 4))   # 念到「格局要配合它」：邊線退讓、橫線擦掉重畫
P["s5"] = {"zoom": [{"to": "fix", "at": CC, "dur": 1}],
 "shot": [shot("start", A0, 0.6, 62.0, 70, 1)],
 "overlay": [card("s5", "ia-fix", "接口固定 → 格局配合", "我們的整理", {"which": "which", "when": "when", "fixed": "fixed", "fit": "fit"}, at="start")]}
# ── s6：公司卡（晶心科、力旺 LOGO 同卡跟讀）；整幕單一靜止鏡頭，晶片上處理器區塊、小記憶格依序亮起 ──
VIS.append(hid("aCoreG", T0, "s6:andes", 6)); VIS.append(hid("aOtpG", T0, "s6:ememory", 6)); VIS.append(hid("aCoreG", "s7:start", FAR, 1)); VIS.append(hid("aOtpG", "s7:start", FAR, 1))
leave("aOtpG", "s5:fit", 26, dx=1.0)
P["s6"] = {"zoom": [{"to": "co", "at": CC, "dur": 1}],
 "shot": [shot("start", A0, 0.6, 62.0, 70, 1)],
 "run": [run("aOtpLed", "ememory", "s7:start", 6), run("aCoreLed", "start", "s7:start", 6), run("aUsbLed", "start", "s7:start", 6)],
 "overlay": [card("s6", "ia-co", "台灣的矽智財公司", "公司", {"andes": "andes", "core": "core", "ememory": "ememory", "key": "key", "set": "set", "mem": "mem"}, at="start")]}
# ── s7：C 站：放大鏡掃過一行行程式（確認有沒有寫錯）；慢拉遠；留言「電路藍圖」──
P["s7"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot("start", C0 + 2.0, 12.0, 100.0, 8, 1)],
 "overlay": [card("s7", "ia-end", "寫完還要檢查", "留言", {"done": "done", "check": "check", "wrong": "wrong", "kw": "kw", "send": "send"}, at="start")]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
P["s1"]["shift"] = VIS
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "晶片裡面怎麼擺？", "CHIP FLOORPLAN", "5 m", "1 m"), lv("zone", "分區", "ZONING", "3 m", "1 m"), lv("code", "寫電路", "RTL", "3 m", "1 m"), lv("buy", "買現成區塊", "BUY IP", "3 m", "1 m"),
          lv("fix", "我們的整理", "OUR TAKE", "3 m", "1 m"), lv("co", "台灣公司", "TAIWAN", "3 m", "1 m"), lv("end", "電路藍圖", "CIRCUIT BLUEPRINT", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "IC 上游第 3 集：畫藍圖，先分區再寫電路、常用的買現成（科技透明圈）", "asOf": "2026/12/05", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "IC 上游系列主線第 3 集：開場用問句鉤子（#104 精神，不說前一集／上集）→ kicker 寫「IC 上游系列」。validate-three 開場三條（接上集、問號 4 秒內、kicker 接上集）若報錯照 storyboard.md 規則對照記錄、請上級裁定，不改念稿",
       "channel": {"name": "科技透明圈", "tag": "IC 上游：畫藍圖", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指（#96）；本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["晶片裡面", "怎麼擺？"], "sub": "先畫藍圖", "frame": 150}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)

bad = []
for s in scenes:
    t = s.get("tts") or ""
    for r in SUBST:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z]|[A-Z]{2}", t): bad.append((s["id"], "數字或英文（大寫字母要拆開念）"))
n = sum(len(re.sub(r"[，。？！、；：「」\s]", "", s.get("narration") or "")) for s in scenes)
nAI = sum(len(re.sub(r"[，。？！、；：「」\s]", "", (s.get("narration") or "").replace("AI", "A"))) for s in scenes)
nv = [s for s in scenes if s.get("narration")]
speech = n / SPEED; tails = (len(nv) - 1) * (HOLD_SEC + 0.15)
tot = sum(s["durationSec"] for s in scenes)
print(f"念稿字數 {n}（AI 算一字＝{nAI}）｜替身字問題 {bad}｜無聲估計片長 {tot:.1f} 秒（含片尾卡 3.2）｜說話估 {speech:.1f} 秒＋換幕 {len(nv) - 1}×{HOLD_SEC + 0.15:.2f}＝含停頓字速 {nAI / (nAI / SPEED + tails):.2f} 字／秒（目標 4.20–4.45）")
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
    # 鏡頭停留（v7）：相鄰兩個鏡頭關鍵格（含幕首、幕尾）≥1.5 秒；公司卡從念到起到幕尾或換卡 ≥2.0 秒（輝達 ≥2.5）；公司卡期間不得換鏡
    bad_shot, mins, minco = [], 99.0, 99.0
    for s in scenes:
        if not s.get("cues"): continue
        t = _tl[s["id"]]; end = t["startFrame"] + t["durationFrames"]
        keys = sorted({max(t["startFrame"], fr(s["id"], o["at"])) for o in s["props"].get("shot", [])} | {t["startFrame"]})
        segs = [(b - a) / 30 for a, b in zip(keys, keys[1:] + [end])]
        mins = min(mins, min(segs))
        for a, b in zip(keys, keys[1:] + [end]):
            if (b - a) < 45 and not (s["id"] == "s1" and a == t["startFrame"]): bad_shot.append((s["id"], "鏡頭", a, round((b - a) / 30, 2)))
        co = [c for c in s["cues"] if c.get("co")]
        ovb = sorted({fr(s["id"], o["at"]) for o in s["props"].get("overlay", [])} | {min(end, fr(s["id"], o["until"])) for o in s["props"].get("overlay", [])} | {end})
        for c in co:
            a = fr(s["id"], c["id"]); b2 = next(x for x in ovb if x > a)
            d = (b2 - a) / 30; minco = min(minco, d); need = 2.5 if c["id"] in FOREIGN else 2.0
            if d < need: bad_shot.append((s["id"], c["text"], "公司卡", round(d, 2), "<", need))
            inside = [k for k in keys if a < k < b2]
            if inside: bad_shot.append((s["id"], c["text"], "公司卡期間換鏡", inside))
    print(f"鏡頭最短 {mins:.2f} 秒；公司卡最短 {minco:.2f} 秒；不足：{bad_shot}")
    tl_end = max(x["startFrame"] + x["durationFrames"] for x in _tl.values())
    print(f"時間軸總長 {tl_end / 30:.2f} 秒")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
