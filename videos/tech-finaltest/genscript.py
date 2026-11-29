"""tech-finaltest 腳本產生器：python3 videos/tech-finaltest/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
最終測試（併老化測試）：出貨前最後一關（科技透明圈 系列 3 第 15 集；前一集 3-14 測試的三種機器；下一集 IC 通路）。念稿定稿於 script.md（tts 版，矽→細）。
cue 來自 timeline.json，配音後重跑本檔即可。2D 卡：src/components/three/HudFinal.tsx（ft-*）。構造與物理：physics-spec.md；畫面規格：visual-spec.md。
規範：Andy 第 27 條（念稿 ≤260 字）、第 28 條＋lessons 97（≥3 個比喻、三段式）、第 29 條（爆炸步驟全做完）、第 32 條（出處列只放真實來源）、第 39 條（無聲 ≤1.0 秒）、第 40 條（公司卡）。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
# (id, beat, 旁白（字幕原文）, 中文字幕行, 英文字幕行, cues[(id,文字)], keywords, sources, 無聲幕長, 開口前秒, 念完後秒)
S = [
("s1", "hook", "機器都齊了，晶片要過哪幾關？前一集，看了測試機、測試座和分選機。",
 ["機器都齊了", "晶片要過哪幾關？", "前一集", "看了測試機", "測試座和分選機"], ["The machines are all here.", "Which tests must a chip pass?", "Last episode,", "we saw the tester,", "the socket and the handler."],
 [("q", "哪幾關"), ("prev", "前一集"), ("tst", "測試機"), ("sk", "測試座"), ("hd", "分選機")], ["哪幾關", "測試機", "分選機"], ["示意動畫，不是量測"], 0, 0.0, 0.5),
("s2", "mechanism", "封好的晶片，再考一次，叫最終測試。像新車出廠先路試，晶片也要通電，功能都跑一遍。",
 ["封好的晶片", "再考一次", "叫最終測試", "像新車出廠先路試", "晶片也要通電", "功能都跑一遍"], ["A packaged chip", "takes one more exam:", "the final test.", "Like a new car's road test,", "the chip is powered up", "and every function gets run."],
 [("pkg", "封好"), ("exam", "再考一次"), ("ft", "最終測試"), ("car", "路試"), ("pwr", "通電"), ("fn", "功能都跑")], ["最終測試", "路試", "通電"], ["鴻勁說法（數位時代）；Amkor 測試服務頁；示意動畫"], 0, 0.2, 0.5),
("s3", "mechanism", "有的晶片用沒多久就壞，所以要老化測試，高溫加電壓，連跑好幾小時。",
 ["有的晶片", "用沒多久就壞", "所以要老化測試", "高溫加電壓", "連跑好幾小時"], ["Some chips", "fail soon after use,", "so there's burn-in:", "heat plus extra voltage,", "running for hours."],
 [("fail", "就壞"), ("bi", "老化測試"), ("heat", "高溫"), ("volt", "電壓"), ("hrs", "好幾小時")], ["老化測試", "高溫", "電壓"], ["JEDEC JESD22-A108；Winbond 品質報告"], 0, 0.2, 0.4),
("s4", "mechanism", "老化板一格格插座，蓋子一壓，錫球就碰到底下的彈簧針。",
 ["老化板", "一格格插座", "蓋子一壓", "錫球就碰到", "底下的彈簧針"], ["A burn-in board", "has rows of sockets.", "Press the lid,", "and the solder balls touch", "the spring pins below."],
 [("board", "老化板"), ("sock", "插座"), ("lid", "蓋子"), ("ball", "錫球"), ("pin", "彈簧針")], ["老化板", "錫球", "彈簧針"], ["USPTO 9082644（老化板測試座）；示意動畫，不是量測"], 0, 0.3, 0.6),
("s5", "twist", "像新鞋先穿著走一段，會脫膠的很快就脫；體質弱的晶片，也在爐裡先壞掉。",
 ["像新鞋先穿著走一段", "會脫膠的很快就脫", "體質弱的晶片", "也在爐裡先壞掉"], ["Like breaking in new shoes:", "bad glue gives way fast.", "Weak chips", "fail early in the oven, too."],
 [("shoe", "新鞋"), ("glue", "脫膠"), ("weak", "體質弱"), ("early", "先壞掉")], ["新鞋", "脫膠", "先壞掉"], ["JESD22-A108（早夭失效）；Keysight 5989-5560"], 0, 0.1, 0.5),
("s6", "payoff", "最後分等級，像水果照大小分箱；晶片照速度分，快的賣高價，壞的挑掉。",
 ["最後分等級", "像水果照大小分箱", "晶片照速度分", "快的賣高價", "壞的挑掉"], ["Finally, grading:", "like fruit boxed by size,", "chips are sorted by speed;", "fast ones sell higher,", "bad ones are pulled out."],
 [("grade", "分等級"), ("fruit", "水果"), ("speed", "速度"), ("fast", "高價"), ("bad", "挑掉")], ["分等級", "速度", "挑掉"], ["鴻勁說法（數位時代）；示意動畫"], 0, 0.2, 0.5),
("s7", "payoff", "台灣有京元電子，專門幫人測晶片；據報導，不少 AI 晶片在這測。還有欣銓、矽格，也以測試為主。",
 ["台灣有京元電子", "專門幫人測晶片", "據報導", "不少 AI 晶片在這測", "還有欣銓、矽格", "也以測試為主"], ["Taiwan has KYEC,", "which tests chips for others.", "Reportedly,", "many AI chips are tested here.", "There are also Ardentec and Sigurd,", "both mainly in testing."],
 [("tw", "台灣"), ("ky", "京元電子"), ("rep", "據報導"), ("ai", "AI"), ("ar", "欣銓"), ("sg", "矽格"), ("only", "以測試為主")], ["京元電子", "欣銓", "矽格"], ["自由時報、Digitimes（客戶報導）；鉅亨網（公司資料）"], 0, 0.2, 0.5),
("s8", "twist", "AI 晶片越大越燙，據報導，測一顆要花好幾倍時間。",
 ["AI 晶片越大越燙", "據報導", "測一顆要花", "好幾倍時間"], ["AI chips get bigger and hotter;", "reportedly,", "testing one takes", "several times longer."],
 [("big", "越大"), ("hot", "越燙"), ("rep", "據報導"), ("x", "好幾倍")], ["越大", "越燙", "好幾倍"], ["Tom's Hardware 轉述 FT（愛德萬執行長）；示意動畫"], 0, 0.2, 0.5),
("s9", "cta", "測完的好晶片，怎麼送到工廠？下一集，看 IC 通路。留言最終測試，拿完整資料。",
 ["測完的好晶片", "怎麼送到工廠？", "下一集", "看 IC 通路", "留言最終測試", "拿完整資料"], ["Good chips, once tested:", "how do they reach factories?", "Next episode:", "IC distribution.", "Comment \"final test\"", "for the full notes."],
 [("good", "好晶片"), ("fac", "工廠"), ("ep", "下一集"), ("ic", "IC 通路"), ("kw", "留言最終測試")], ["好晶片", "工廠", "IC 通路"], ["TI SZZA021、Micron CSN-16（出貨包裝）；示意動畫"], 0, 0.2, 0.7),
]
def TTS(t): return t.replace("矽", "細")
def em(z): return sum(0.55 if re.match(r"[A-Za-z0-9 ]", c) else 1 for c in re.sub(r"[，。？]", "", z))
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, dur, head, tail) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert em(z) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？、]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh), (sid, c)
    nch = len(re.sub(r"[，。？！、；：\s]", "", nar)); hold = tail
    dur = max(4.5, round(head + nch / 5.2 + hold + 0.2, 1)); hold = round(dur - head - nch / 5.2 - 0.2, 2) if dur == 4.5 else hold
    assert dur <= (10.5 if beat in ("cta", "payoff") else 10) and hold <= 1.0, (sid, dur, hold)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": TTS(nar),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [{"id": a, "text": b} for a, b in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": hold}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = hold
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read().split("---")[0].split("\n\n")[1:]
paras = [p.strip() for p in md if p.strip()]
assert [s["tts"] for s in scenes] == paras, ("念稿不一致", [s["tts"] for s in scenes], paras)
scenes[0]["props"]["hook"] = {"kicker": "接上集：測試的三種機器", "title": "晶片要過哪幾關？", "size": 108, "top": 236}
scenes.append({"id": "s10", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"next": "IC 通路", "trail": ["測完的晶片怎麼送到工廠"], "comment": "最終測試", "logoAnim": "transparent"}}})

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
    assert lay in LAYERS, lay
    prev = T0
    for a, b in wins:
        if a != T0: VIS.append(hid(lay, prev, a, dur))
        prev = b
    if prev != FAR: VIS.append(hid(lay, prev, FAR, dur))
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, **kw): return sec(kind, C, nxt(sid), title, tag, t, cut=True, **kw)

# ── 站 A：取放頭搬一顆晶片：進料托盤 → 測試座（s2，壓著測到 s6）→ 第一級托盤（s6）──
DX1 = round(0 - INFO["PICK0"][0], 3); DX2 = round(INFO["DROP"][0] - INFO["PICK0"][0], 3); DN = 1.6; DNF = round(DN + INFO["PF"] - INFO["DECK"] - 0.08, 3)   # 不良品盒底比托盤凹槽低
P1, P2, P3, P4 = "s2:pkg-2", "s2:pkg+12", "s2:pkg+22", "s2:pkg+48"      # 下去吸 → 吸起 → 橫移到測試座 → 放進測試座（壓著）
Q1, Q3, Q4, Q5 = "s6:voice-10", "s6:voice+4", "s6:bad-6", "s6:bad+10"  # 吸起 → 橫移到第一級托盤 → 放下 → 放開、抬起
VIS += [mv("pick", P1, P2, 10, dy=-DN), mv("pick", P4, Q1, 12, dy=-DN), mv("pick", Q4, Q5, 12, dy=-DNF),
        mv("pick", P3, Q3, 22, dx=DX1), mv("pick", Q3, FAR, 22, dx=DX2)]
VIS += [mv("carry", P2, P4, 10, dy=DN), mv("carry", Q1, FAR, 12, dy=DN), mv("carry", Q4, FAR, 12, dy=-DNF),
        mv("carry", P3, Q3, 22, dx=DX1), mv("carry", Q3, FAR, 22, dx=DX2)]
# ── 站 B：老化爐：s3 開門 → 老化板推進去 → 關門 → 加熱、熱風循環；s5 再開門、那片拉出來，兩格燈轉紅 ──
VIS += [mv(l, T0, "s3:fail-4", 22, dz=8.0) for l in ("bibOut", "bibBad")] + [mv(l, "s5:shoe+2", FAR, 26, dz=8.0) for l in ("bibOut", "bibBad")]
vis("bibBad", [("s3:hrs+6", FAR)])   # 在爐裡跑的時候就壞（s3 念「好幾小時」），s5 拉出來時已經是紅的
# ── 站 C：老化插座爆炸分解（s4）：開口前沿 y 軸拆開（壓蓋 → 晶片 → 插座本體，彈簧針留在板子上）→ 逐件標名 → 「蓋子一壓」反序組回 → 壓住、通電 ──
VIS += [mv("cLid", "s4:start+0", "s4:lid+6", 8, dy=5.6), mv("cChip", "s4:start+4", "s4:lid+0", 8, dy=3.3)] + [mv(l, "s4:start+8", "s4:lid-4", 8, dy=1.5) for l in ("cBody", "cFront")]
VIS += [mv("cPins", "s4:lid+14", "s5:start", 6, dy=-0.07)]   # 壓下：彈簧針被壓縮一點，針頭剛好頂住錫球
VIS += [hid("cFront", "s4:lid+4", "s5:start", 6, 0.18)]   # 組回壓下後前牆剖開（半透明），看得到錫球壓在彈簧針上
# ── 站 G：AI 晶片：溫控頭往下壓到晶片頂 ──
VIS += [mv("gHead", "s8:rep-6", FAR, 18, dy=-2.0)]

# ═════ 各幕 ═════
P = {}
P["s1"] = {"shot": [shot("start-30", 0.0, 3.2, 74, 24, 1, yaw=0.0), shot("start", 0.0, 3.2, 74, 24, 1), shot("start+2", 0.0, 3.4, 66, 26, 130)],
 "shift": VIS,
 "run": [run("pickShuttle", "start-30", "s2:pkg-14", 6), run("siteTest", "start-30", "s2:pkg-14", 6), run("testerLed", "start-30", FAR, 6), run("towerG", "start-30", FAR, 6)],
 "labels": [lab("tester", "測試機", "Tester", "blue", "tst", "s2:start-4", xy=[880, 530]),
            lab("socket", "測試座", "Socket", "amber", "sk", "s2:start-4", xy=[720, 990]),
            lab("handler", "分選機的取放頭", "Handler pick head", "blue", "hd", "s2:start-4", xy=[300, 1000])],
 "overlay": [sec("ft-hook", "start", nxt("s1"), "系列 3・第 15 集", "示意，非特定機型", {"q": "q", "prev": "prev", "tst": "tst", "sk": "sk", "hd": "hd"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "cell", "at": "start-14", "dur": 1}],
 "shot": [shot(C, -3.0, 3.2, 32, 38, 1), shot("exam+10", -1.5, 3.2, 27, 40, 40)],
 "run": [run("siteTest", "pkg+50", "s3:start", 6), run("sigUp", "pwr", "s3:start", 6), run("sigBack", "pwr+10", "s3:start", 6)],
 "labels": [lab("inTray", "待測晶片（進料托盤）", "Chips to test", "blue", "pkg", "pkg+45", xy=[360, 311]),
            lab("socket", "壓進測試座", "Pressed into socket", "amber", "pkg+46", "car+10"),
            lab("tester", "測試機送訊號、判讀", "Tester drives & checks", "blue", "pwr-2", "s3:voice-8")],
 "overlay": [card("s2", "ft-car", "最終測試＝出廠前路試", "示意", {"pkg": "pkg", "exam": "exam", "ft": "ft", "car": "car", "pwr": "pwr", "fn": "fn"})]}
P["s3"] = {"zoom": [{"to": "oven", "at": CC, "dur": 1}],
 "shot": [shot(CC, 40.2, 4.0, 62, 16, 1), shot("bi", 40.2, 4.2, 54, 16, 50), shot("heat-4", 39.4, 4.6, 44, 18, 40)],
 "run": [run("doorOpen", "start-8", "start-7", 20), run("doorClose", "fail+24", "fail+25", 22),
         run("heatGlow", "heat", "s4:start", 8), run("fanSpin", "heat", "s4:start", 10), run("fanSpin2", "heat", "s4:start", 10), run("hotAir", "heat+6", "s4:start", 6), run("bibLedAll", "volt", "s4:start", 6)],
 "labels": [lab("bib", "老化板（從推車推進爐裡）", "Burn-in board", "blue", "voice-2", "fail+20"),
            lab("heater", "加熱管發熱＋熱風循環", "Heaters & hot air", "amber", "heat", "s4:start-2", xy=[400, 1000])],
 "overlay": [card("s3", "ft-burn", "老化測試：高溫加電壓", "JEDEC JESD22-A108", {"fail": "fail", "bi": "bi", "heat": "heat", "volt": "volt", "hrs": "hrs"})]}
P["s4"] = {"zoom": [{"to": "sock", "at": CC, "dur": 1}],
 "shot": [shot(CC, INFO["CX"], 4.4, 52, 16, 1), shot("lid+10", INFO["CX"], 1.8, 26, 12, 30)],
 "run": [run("cPress", "lid+14", "s5:start", 6), run("cSig", "ball", "s5:start", 6), run("cSig2", "ball+4", "s5:start", 6)],
 "labels": [lab("cLid", "壓蓋（散熱鰭片）", "Lid with heat sink", "blue", "voice+5", "voice+50", xy=[740, 340]),
            lab("cBody", "插座本體", "Socket body", "amber", "voice+17", "voice+62", xy=[260, 640]),
            lab("cPins", "彈簧針", "Spring pins", "blue", "voice+29", "voice+74", xy=[860, 660]),
            lab("contact", "錫球壓在彈簧針（剖開示意）", "Balls on spring pins (cutaway)", "amber", "ball-8", "s5:start-2", xy=[540, 340])],
 "overlay": [card("s4", "ft-sock", "老化插座剖面", "示意，不是量測", {"board": "board", "sock": "sock", "lid": "lid", "ball": "ball", "pin": "pin"})]}
P["s5"] = {"zoom": [{"to": "oven", "at": CC, "dur": 1}],
 "shot": [shot(CC, 39.0, 3.0, 64, 26, 1), shot("glue", 38.6, 3.0, 54, 32, 40)],
 "run": [run("doorOpen2", "start-8", "start-7", 18), run("bibLedAll", "start", "s6:start", 6), run("badBlink", "shoe", "s6:start", 6)],
 "labels": [lab("bad", "體質弱：在爐裡先壞掉", "Weak ones fail early", "amber", "weak", "s6:voice-8", xy=[380, 990])],
 "overlay": [card("s5", "ft-shoe", "像新鞋先穿一段路", "可靠度浴缸曲線（示意）", {"shoe": "shoe", "glue": "glue", "weak": "weak", "early": "early"})]}
P["s6"] = {"zoom": [{"to": "cell", "at": CC, "dur": 1}],
 "shot": [shot(CC, 3.4, 3.4, 36, 40, 1), shot("speed-20", 6.4, 3.4, 34, 46, 50)],
 "run": [],
 "labels": [lab("bin1", "第一級：跑得快", "Bin 1: fastest", "blue", "speed", "bad-22"),
            lab("fail", "不良品盒", "Reject bin", "amber", "bad-20", "s7:voice-8")],
 "overlay": [card("s6", "ft-bin", "像水果照大小分箱", "示意", {"grade": "grade", "fruit": "fruit", "speed": "speed", "fast": "fast", "bad": "bad"})]}
P["s7"] = {"zoom": [{"to": "map", "at": CC, "dur": 1}],
 "shot": [shot(CC, INFO["TX"] + 0.6, -0.4, 62, 58, 1)],   # 第 40 條：公司卡亮著時鏡頭不動
 "run": [run("kyPin", "ky-4", "s8:start", 8), run("arPin", "ar-4", "s8:start", 8), run("sgPin", "sg-4", "s8:start", 8)],
 "labels": [lab("kyFab", "京元電子", "KYEC", "amber", "ky", "s8:voice-12", flag="TW", xy=[300, 960]),
            lab("arFab", "欣銓", "Ardentec", "blue", "ar", "s8:voice-12", flag="TW", xy=[800, 330]),
            lab("sgFab", "矽格", "Sigurd", "blue", "sg", "s8:voice-12", flag="TW", xy=[820, 960])],
 "overlay": [card("s7", "ft-co", "台灣專業測試廠", "媒體報導；公司資料", {"tw": "tw", "ky": "ky", "rep": "rep", "ai": "ai", "ar": "ar", "sg": "sg", "only": "only"})]}
P["s8"] = {"zoom": [{"to": "ai", "at": CC, "dur": 1}],
 "shot": [shot(CC, INFO["GX"] - 0.6, 1.6, 36, 30, 1), shot("hot", INFO["GX"] - 0.8, 1.8, 32, 32, 50)],
 "run": [run("gHotGlow", "hot", "s9:start", 8), run("gCool", "rep+14", "s9:start", 6), run("gCoolOut", "rep+20", "s9:start", 6), run("gHLed", "rep", "s9:start", 6)],
 "labels": [lab("gPkg", "AI 晶片＋HBM", "AI chip with HBM", "blue", "big-4", "big+42"),
            lab("gHead", "溫控頭壓下、帶走熱", "Thermal head", "amber", "rep+14", "s9:voice-8")],
 "overlay": [card("s8", "ft-ai", "AI 晶片：測更久", "媒體報導（FT 轉述）", {"big": "big", "hot": "hot", "rep": "rep", "x": "x"})]}
P["s9"] = {"zoom": [{"to": "ship", "at": CC, "dur": 1}],
 "shot": [shot(CC, INFO["EX"] - 3.0, 1.4, 44, 28, 1), shot("fac-6", INFO["EX"] + 3.0, 1.5, 44, 26, 60), shot("ic", INFO["EX"] + 8.0, 1.8, 54, 24, 70)],
 "run": [run("ship", "fac", FAR, 6)],
 "labels": [lab("eTrays", "托盤包裝", "Trays", "blue", "good-4", "good+42"),
            lab("eReel", "捲帶包裝", "Tape & reel", "blue", "good+48", "ep-2"),
            lab("eTruck", "下一集：IC 通路", "Next: IC distribution", "amber", "ep", "kw+40")],
 "overlay": [sec("ft-next", C, "s10:start", "接下來", "下一集預告", {"good": "good", "fac": "fac", "ep": "ep", "ic": "ic", "kw": "kw"}, cut=True)]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])

lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}   # 2026/11/29 Andy：查證日期框拿掉（日期留在 research.md）
levels = [lv("cell", "最終測試站（示意）", "FINAL TEST CELL", "2 m", "10 cm"), lv("oven", "老化爐（示意）", "BURN-IN OVEN", "1.5 m", "10 cm"),
          lv("sock", "老化插座放大（示意）", "BURN-IN SOCKET", "5 cm", "1 cm"), lv("map", "專業測試廠（示意位置）", "TEST HOUSES", "60000 m", "10000 m"),
          lv("ai", "AI 晶片測試（示意）", "AI CHIP TEST", "10 cm", "1 cm"), lv("ship", "出貨包裝（示意）", "PACK & SHIP", "3 m", "50 cm")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-finaltest", "prevEpisode": "3-14：測試的三種機器", "title": "最終測試：出貨前最後一關（科技透明圈）", "asOf": "2026/11/29", "styleVersion": 3, "stage": "three",
       "channel": {"name": "科技透明圈", "tag": "封測與下游", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指：依 docs/prompts/tech-旁白金手指.md"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意，非特定廠牌實機"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["最終測試", "出貨前最後一關"], "sub": "晶片要過哪幾關？", "frame": 40}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)
bad = []
subst = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
for s in scenes:
    t = s.get("tts") or ""
    for r in subst:
        if r["from"] in t and not (r["from"] == "上集" and "上一集" in t): bad.append((s["id"], r["from"]))
    if "上" in t: bad.append((s["id"], "念稿有上"))
    if re.search(r"[0-9]", t): bad.append((s["id"], "數字"))
    for w in ["量測", "上一集"]:
        if w in (s.get("narration") or "") + s["subtitle"]["zh"]: bad.append((s["id"], w))
n = sum(len(re.sub(r"[，。？！、；：\s]", "", s.get("tts") or "")) for s in scenes)
tot = sum(s["durationSec"] for s in scenes)
print("念稿字數", n, "問題", bad, "無聲估計片長", round(tot, 1), "秒；各幕", [s["durationSec"] for s in scenes], "hold", [s.get("holdSec") for s in scenes])
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
