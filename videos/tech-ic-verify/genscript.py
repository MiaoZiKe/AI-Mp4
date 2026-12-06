"""tech-ic-verify 腳本產生器：python3 videos/tech-ic-verify/genscript.py → script.json＋_tts.txt（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 IC 上游系列第 4 集「反覆檢查：設計最花時間的一關（驗證）」。寫法照 tech-ic-arch/genscript.py。
念稿單一來源：本資料夾 script.md 的表格（7 幕，旁白一字不改）；字幕分段、英文副字幕、cue 在本檔。
步調（v8，12-06 #134）：含停頓 4.55–4.85 字／秒、換幕 0.70 秒（TECH_HOLD 0.55＋headSec 0.15）、鏡頭 ≥1.5 秒、轉場 15 幀、推鏡 ramp 12 幀。
  段內字速 TECH_SPEED：PACE_PROFILE=v8 時預設 5.20（v8 的含停頓目標換算回段內字速；4.70 算出來只有約 4.3 字／秒，達不到 v8），其他預設 4.70。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-ic-verify → 再跑本檔（cue 來自 timeline.json）。不跑 shot-tune（鏡頭全部手調）。
2D 卡：src/components/three/HudIcVerify.tsx（iv-*）。s6 的 iv-eda 卡放新思、益華、西門子官方 LOGO（Andy 12-07，依念稿 cue syn／cad／sie 亮起）；示意圖案自己畫；占比卡寫「最高約七成，非平均」。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-ic-verify"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.55"))
SPEED = float(os.environ.get("TECH_SPEED", "5.20" if os.environ.get("PACE_PROFILE", "v8") == "v8" else "4.70"))
FOREIGN = set()   # 沒有 co 公司卡機制；三家 LOGO 在 s6 的 iv-eda 卡內依 cue 亮起
S = [
("s1", "hook", "設計一顆晶片，最花時間的是什麼？答案不是畫，是檢查。",
 ["設計一顆晶片", "最花時間的", "是什麼？", "答案不是畫", "是檢查。"],
 ["Designing a chip,", "what takes the most time?", "The answer isn't", "the drawing,", "it's the checking."],
 [("chip", "設計一顆晶片", "hl"), ("most", "最花時間", "hl"), ("draw", "不是畫", "hl"), ("check", "是檢查", "hl")],
 ["驗證", "檢查"], [], 0.0),
("s2", "sim", "藍圖寫完，工程師要在電腦裡模擬很多狀況，確認不管輸入什麼，結果都是對的。",
 ["藍圖寫完", "工程師要在電腦裡", "模擬很多狀況", "確認不管輸入什麼", "結果都是對的。"],
 ["Once the blueprint is written,", "engineers, on a computer,", "simulate many situations", "to confirm that whatever goes in,", "the result is right."],
 [("bp", "藍圖寫完", "hl"), ("eng", "工程師", "hl"), ("sim", "模擬很多狀況", "hl"), ("input", "不管輸入什麼", "hl"), ("right", "結果都是對的", "hl")],
 ["模擬", "驗證"], ["半導體產業分析電子報、設計軟體業者驗證部落格"], 0.15),
("s3", "proof", "像出書前校對，寫完只是開始。一校二校三校，錯字抓得越晚，改起來越貴。",
 ["像出書前校對", "寫完只是開始", "一校二校三校", "錯字抓得越晚", "改起來越貴。"],
 ["Like proofreading before a book is printed,", "finishing the draft is only the start.", "First, second, third proofs:", "the later a typo is caught,", "the more it costs to fix."],
 [("book", "出書前校對", "hl"), ("start", "只是開始", "hl"), ("p1", "一校", "hl"), ("p2", "二校", "hl"), ("p3", "三校", "hl"), ("late", "抓得越晚", "hl"), ("cost", "越貴", "hl")],
 ["校對", "比喻"], ["示意動畫，不是量測"], 0.15),
("s4", "mask", "晶片更狠。做出來才發現錯，就得重做光罩，也就是印電路圖案的模板。再跑一輪，賠上的是時間和大筆費用。",
 ["晶片更狠", "做出來才發現錯", "就得重做光罩", "也就是", "印電路圖案的模板", "再跑一輪", "賠上的是", "時間和大筆費用。"],
 ["Chips are harsher.", "Find a mistake only after it's made,", "and the photomask must be redone,", "that is,", "the template that prints the circuit pattern.", "Run it all again,", "and what you lose is", "time and a lot of money."],
 [("harsh", "晶片更狠", "hl"), ("found", "才發現錯", "hl"), ("mask", "重做光罩", "hl"), ("tmpl", "印電路圖案的模板", "hl"), ("again", "再跑一輪", "hl"), ("money", "大筆費用", "hl")],
 ["光罩", "重跑"], ["WikiChip（晶片重做條目）、半導體產業分析電子報"], 0.15),
("s5", "ratio", "所以業界調查顯示，檢查占的工時，最高可達七成。也就是設計團隊的時間，大半花在找錯。",
 ["所以業界調查顯示", "檢查占的工時", "最高可達七成", "也就是", "設計團隊的時間", "大半花在找錯。"],
 ["So industry surveys show", "checking's share of work hours", "can reach up to seventy percent.", "In other words,", "of a design team's time,", "most goes into finding errors."],
 [("survey", "業界調查", "hl"), ("share", "檢查占的工時", "hl"), ("seven", "七成", "hl"), ("team", "設計團隊", "hl"), ("most", "大半花在找錯", "hl")],
 ["最高約七成", "非平均"], ["產業分析電子報 2026/5、設計軟體業者部落格"], 0.15),
("s6", "eda", "找錯用的也是設計軟體，新思、益華、西門子都有在賣。",
 ["找錯用的", "也是設計軟體", "新思、益華", "西門子", "都有在賣。"],
 ["What finds the errors", "is design software too;", "Synopsys, Cadence,", "Siemens", "all sell it."],
 [("find", "找錯用的", "hl"), ("soft", "設計軟體", "hl"), ("syn", "新思", "hl"), ("cad", "益華", "hl"), ("sie", "西門子", "hl"), ("sell", "都有在賣", "hl")],
 ["設計軟體"], ["各家設計軟體官網產品頁"], 0.15),
("s7", "end", "確認沒錯，藍圖才能排成真正的電路。留言「晶片校對」，我把完整解說傳給你。",
 ["確認沒錯", "藍圖才能排成", "真正的電路", "留言「晶片校對」", "我把完整解說", "傳給你。"],
 ["Once it's confirmed correct,", "the blueprint can be laid out", "as a real circuit.", "Comment \"chip proofreading\"", "and I'll send you", "the full explainer."],
 [("ok", "確認沒錯", "hl"), ("lay", "排成", "hl"), ("real", "真正的電路", "hl"), ("kw", "晶片校對", "hl"), ("send", "完整解說", "hl")],
 ["晶片校對"], [], 0.15),
]
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar   # 依 tts-subst.json 逐條替換（光罩 → 光照，lessons #122）
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "矽", "量產", "義隆", "聯詠"]   # 「最高」本片不禁（念稿明定「最高可達七成」）
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」、]", "", z)) <= 11, (sid, z)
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
scenes[0]["props"]["hook"] = {"kicker": "IC 上游系列", "title": "設計晶片最花時間的是？", "size": 56, "top": 196}
TRAIL = ["電腦裡模擬很多輸入", "錯越早抓越省"]
for b in BAN + ["下一集", "下一步", "接著看"]: assert all(b not in t for t in TRAIL), ("片尾禁用字", b)
scenes.append({"id": "s8", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": TRAIL, "comment": "晶片校對", "logoAnim": "transparent"}}})

# ═════ 工具（照 tech-ic-arch）═════
FAR = "s8:start+400"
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
def hid(lay, a, b, dur=1, o=0):
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
def sec(kind, at, until, title, tag, t=None, y=1066, h=330, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
VIS = []
def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def arrive(lay, at, dur, rebound=0.06, **off):   # 從 off 位移處（片頭就在那裡）沿直線移到定位：緩起緩停＋到位時輕微回彈（3 幀）
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    VIS.append(dict({"layer": lay, "at": T0, "until": at, "dur": dur}, **off))
    if rebound:
        k = {a: (rebound if v > 0 else -rebound) for a, v in off.items()}
        VIS.append(dict({"layer": lay, "at": at_off(at, dur - 1), "until": at_off(at, dur + 2), "dur": 3}, **k))
def leave(lay, at, dur, **off):   # 從定位沿直線移開（緩起緩停），之後停在那裡
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    VIS.append(dict({"layer": lay, "at": at, "until": FAR, "dur": dur}, **off))
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, at=C, until=None, **kw): return sec(kind, at, until or nxt(sid), title, tag, t, cut=True, **kw)

I = INFO
A0, TX, PX, MX = I["AX"], I["TX"], I["PX"], I["MX"]
# ── 站別時間窗（硬切）：A 晶片、T 測試台、P 校對、M 光罩 ──
STA = {
 "a": [(T0, "s2:start"), ("s5:start", "s6:start"), ("s7:start", FAR)],
 "t": [("s2:start", "s3:start"), ("s6:start", "s7:start")],
 "p": [("s3:start", "s4:start")],
 "m": [("s4:start", "s5:start")],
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
# ── s1：晶片斜上由遠推近；念到「設計一顆晶片」藍色描圖紙從晶片上浮出，念到「不是畫」紙上的藍色線稿出現 ──
VIS.append(hid("aPaper", T0, "s1:chip", 8)); arrive("aPaper", "s1:chip", 22, rebound=0.03, dy=-0.5)
VIS.append(hid("aBpL", T0, "s1:draw", 8)); arrive("aBpL", "s1:chip", 22, rebound=0.03, dy=-0.5)
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", A0, 0.6, 92.0, 55, 1), shot("start", A0, 0.6, 66.0, 66, 80)],
 "overlay": [card("s1", "iv-hook", "晶片設計最花時間的是？", "驗證", {"chip": "chip", "most": "most", "draw": "draw", "check": "check"}, at="start")]}
# ── s2：T 站測試台：彩色測資沿輸送帶流進藍圖晶片 → 輸出沿纜線送到檢查板 → 燈一盞盞轉綠，第四盞先閃紅（找到錯）再修好轉綠 ──
G = ["s2:input", "s2:input+8", "s2:input+16", "s2:right+8", "s2:right+16", "s2:right+24"]
for i, a in enumerate(G): VIS.append(hid(f"tG{i}", T0, a, 3))
VIS.append(hid("tR3", T0, "s2:input+24", 2)); VIS.append(hid("tR3", "s2:right+6", FAR, 2))
VIS.append(hid("tBad3", "s2:right+6", FAR, 3)); VIS.append(hid("tFix3", T0, "s2:right+6", 3))
VIS.append(hid("tSoft", T0, "s6:soft", 6)); arrive("tSoft", "s6:soft", 20, rebound=0.05, dy=2.5)
P["s2"] = {"zoom": [{"to": "sim", "at": CC, "dur": 1}],
 "shot": [shot("start", TX + 0.5, 1.5, 86.0, 42, 1), shot("input", TX + 7.0, 4.2, 62.0, 18, 24)],
 "run": [run("tBelt", "sim", "s3:start"), run("tInA", "sim", "s3:start"), run("tInC", "sim", "s3:start"), run("tInD", "sim", "s3:start"),
         run("tOut", "input-10", "s3:start"), run("tGreen", "input", "s3:start"), run("tRed", "input+24", "s2:right+6", 4)],
 "labels": [lab("tConv", "測試資料", "Test inputs", "amber", "sim", "s2:input+8"),
            lab("tBoard", "輸出對答案", "Check output", "blue", "input", "s2:end-3")],
 "overlay": [card("s2", "iv-sim", "電腦裡模擬：輸入 → 藍圖 → 對答案", "示意", {"bp": "bp", "eng": "eng", "sim": "sim", "input": "input", "right": "right"})]}
# ── s3：P 站：一校、二校、三校稿紙依序落到桌上（紅圈錯字越來越少）；念到「抓得越晚」改錯成本長條由矮到高升起，第三根最高、發亮 ──
for k, c in enumerate(["book", "p2", "p3"]):
    VIS.append(hid(f"pP{k}", T0, f"s3:{c}", 6)); arrive(f"pP{k}", f"s3:{c}", 16, rebound=0.03, dy=2.5)
for k, (c, h) in enumerate(zip(["late", "late+12", "cost"], [b[1] for b in I["P"]["BARS"]])):
    VIS.append(hid(f"pB{k}", T0, f"s3:{c}", 1)); arrive(f"pB{k}", f"s3:{c}", 20, rebound=0.04, dy=-(h + 0.6))
P["s3"] = {"zoom": [{"to": "proof", "at": CC, "dur": 1}],
 "shot": [shot("start", PX - 1.0, 1.0, 62.0, 58, 1), shot("late", PX + 0.5, 2.0, 74.0, 42, 24)],
 "run": [run("pCost", "cost+12", "s4:start", 6)],
 "labels": [lab("pBase", "改錯成本（示意）", "Cost to fix", "amber", "late", "s3:end-3")],
 "overlay": [card("s3", "iv-proof", "出書前校對：越晚抓越貴", "比喻", {"book": "book", "start": "start", "p1": "p1", "p2": "p2", "p3": "p3", "late": "late", "cost": "cost"})]}
# ── s4：M 站：托盤上做好的晶片角落閃出紅色缺陷記號 → 光罩板打紅叉、往左移走 → 新光罩從右側滑入 → 桌面循環箭頭跑一圈（再跑一輪）──
VIS.append(hid("mDef", T0, "s4:found", 4))
VIS.append(hid("mX", T0, "s4:mask", 4)); leave("mX", "s4:mask+14", 26, dx=-26.0); leave("mOld", "s4:mask+14", 26, dx=-26.0)
VIS.append(hid("mX", "s4:mask+40", FAR, 2)); VIS.append(hid("mOld", "s4:mask+40", FAR, 2))
VIS.append(hid("mNew", T0, "s4:tmpl-2", 1)); arrive("mNew", "s4:tmpl", 28, rebound=0.05, dx=24.0)
VIS.append(hid("mLoop", T0, "s4:again", 6))
P["s4"] = {"zoom": [{"to": "mask", "at": CC, "dur": 1}],
 "shot": [shot("start", MX, 3.6, 72.0, 26, 1), shot("again", MX, 2.0, 78.0, 48, 24)],
 "run": [run("mDefBlink", "found", "s5:start", 4), run("mLoopF", "again", "s5:start", 6)],
 "labels": [lab("mDef", "做好才發現錯", "Defect", "amber", "found", "s4:tmpl-4"), lab("mNew", "新光罩（電路模板）", "New photomask", "blue", "tmpl+12", "s4:end-3")],
 "overlay": [card("s4", "iv-mask", "做出來才發現錯：光罩重做、再跑一輪", "示意", {"harsh": "harsh", "found": "found", "mask": "mask", "tmpl": "tmpl", "again": "again", "money": "money"})]}
# ── s5：回 A 站俯視藍圖；放大鏡從左上掃到右下（大半時間花在找錯）；占比長條卡為主角 ──
VIS.append(hid("aMag", T0, "s5:share", 6)); VIS.append(hid("aMag", "s6:start", FAR, 1)); leave("aMag", "s5:team", 66, dx=6.5, dz=4.5)
P["s5"] = {"zoom": [{"to": "ratio", "at": CC, "dur": 1}],
 "shot": [shot("start", A0, 0.6, 62.0, 78, 1)],
 "overlay": [card("s5", "iv-ratio", "檢查占工時：最高約七成", "業界調查", {"survey": "survey", "share": "share", "seven": "seven", "team": "team", "most": "most"}, at="start")]}
# ── s6：回 T 站：測試台旁浮出設計軟體視窗（無字無標誌），齒輪轉動，測資照常流進藍圖、燈全綠；整幕單一鏡頭 ──
P["s6"] = {"zoom": [{"to": "eda", "at": CC, "dur": 1}],
 "shot": [shot("start", TX - 1.0, 5.0, 68.0, 24, 1)],
 "run": [run("tSoftGear", "soft", "s7:start", 6), run("tBelt", "start", "s7:start"), run("tInA", "start", "s7:start"), run("tInC", "start", "s7:start"), run("tInD", "start", "s7:start"),
         run("tOut", "start", "s7:start"), run("tGreen", "start", "s7:start")],
 "labels": [lab("tSoft", "設計軟體（示意）", "Design software", "blue", "soft", "s6:end-3")],
 "overlay": [card("s6", "iv-eda", "找錯也靠設計軟體", "設計軟體", {"find": "find", "soft": "soft", "syn": "syn", "cad": "cad", "sie": "sie", "sell": "sell"})]}
# ── s7：A 站：狀態燈一盞盞轉綠（確認沒錯）→ 描圖紙與藍色線稿淡去、同位置長出發光的實際走線與元件列，訊號沿走線跑（藍圖 → 電路，示意）──
for i in range(6): VIS.append(hid(f"aLG{i}", T0, f"s7:ok+{6 * i}", 3))
VIS.append(hid("aPaper", "s7:lay", FAR, 14)); VIS.append(hid("aBpL", "s7:lay+4", FAR, 14)); VIS.append(hid("aWire", T0, "s7:lay+6", 14))
P["s7"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot("start", A0, 0.6, 66.0, 66, 1)],
 "run": [run("aLampOk", "ok", "s8:start+90", 6), run("aWireGlow", "real", "s8:start+90", 8), run("aSig0", "real", "s8:start+90", 8), run("aSig1", "real+10", "s8:start+90", 8)],
 "labels": [lab("aWire", "實際走線（示意）", "Real wiring", "blue", "real", "s7:end-3")],
 "overlay": [card("s7", "iv-end", "確認沒錯，藍圖才排成電路", "留言", {"ok": "ok", "lay": "lay", "real": "real", "kw": "kw", "send": "send"}, at="start")]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "最花時間的是？", "VERIFICATION", "5 m", "1 m"), lv("sim", "模擬", "SIMULATION", "3 m", "1 m"), lv("proof", "校對比喻", "PROOFREADING", "3 m", "1 m"), lv("mask", "光罩重做", "RESPIN", "3 m", "1 m"),
          lv("ratio", "工時占比", "EFFORT SHARE", "3 m", "1 m"), lv("eda", "設計軟體", "EDA", "3 m", "1 m"), lv("end", "晶片校對", "CHIP CHECK", "5 m", "1 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "IC 上游第 4 集：反覆檢查，設計最花時間的一關（科技透明圈）", "asOf": "2026/12/06", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "IC 上游系列主線第 4 集：開場用鉤子大字（#104 精神，不說前一集／上集）→ kicker 寫「IC 上游系列」。validate-three 開場三條（接上集、問號 4 秒內、kicker 接上集）若報錯照 IC-3 記錄、請上級裁定，不改念稿",
       "channel": {"name": "科技透明圈", "tag": "IC 上游：反覆檢查", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指（#96）；本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["晶片設計", "最費時的是？"], "sub": "", "frame": 110}, "sample": False, "scenes": scenes}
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
print(f"念稿字數 {n}｜替身字問題 {bad}｜無聲估計片長 {tot:.1f} 秒（含片尾卡 3.2）｜說話估 {speech:.1f} 秒（段內 {SPEED:.2f} 字／秒）＋換幕 {len(nv) - 1}×{HOLD_SEC + 0.15:.2f}＝含停頓字速 {cps:.2f} 字／秒（v8 目標 4.55–4.85）{'' if 4.55 <= cps <= 4.85 else '  ✖ 不在範圍'}")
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
    # 鏡頭停留：相鄰兩個鏡頭關鍵格（含幕首、幕尾）≥1.5 秒；公司卡從念到起到幕尾或換卡 ≥2.0 秒；公司卡期間不得換鏡（本片無公司卡）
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
    print(f"鏡頭最短 {mins:.2f} 秒；不足：{bad_shot}")
    tl_end = max(x["startFrame"] + x["durationFrames"] for x in _tl.values())
    print(f"時間軸總長 {tl_end / 30:.2f} 秒")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
