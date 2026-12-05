"""tech-system-compare 腳本產生器：python3 videos/tech-system-compare/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 系統廠系列第 7 集（最後一支）「組一台筆電和組一櫃 AI 伺服器，差在哪？」。寫法照 tech-system-rack/genscript.py（S-05）與 tech-system-sites（S-06）。
念稿單一來源：本資料夾 script.md（＝tw-rotation 分支 claude/tc-system-s07 social/tc/queue/20270122_system_compare/script.md，旁白一字不改）。
分鏡：同處 storyboard.md（12-04 定案：換幕 tail 0.95＝TECH_HOLD 0.80＋headSec 0.15、段內字速 4.50、鏡頭 ≥1.5 秒、公司卡 ≥2.0、外商卡（輝達）≥2.5、推鏡 ramp 12 幀）。
產生：python3 genscript.py → node scripts/three/silent-timeline.mjs tech-system-compare → 再跑本檔（cue 來自 timeline.json）→ shot-tune → 再跑本檔。配音後 align 再跑本檔。
2D 卡：src/components/three/HudCompare.tsx（vs-*）。動畫腳本：plan.md。
系列最後一支（#122③）：不導向下一集；片尾回顧整段＋留言關鍵字「訂製西裝」；畫面與念稿都不得出現「下一集／下一支」。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-system-compare"
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.80"))
SPEED = float(os.environ.get("TECH_SPEED", "4.50"))
FOREIGN = {"nv"}   # 外商卡（輝達 ≥2.5 秒）
# 幕格式：(id, beat, 念稿, 中文字幕短語, 英文字幕, cues[(id, 字, 旗標)], 畫面關鍵詞, 出處, headSec)；旗標 "" 一般｜"hl" 同卡高亮｜"co" 公司卡
S = [
("s1", "hook", "同樣是系統廠組出來的，一台筆電和一整櫃 AI 伺服器，到底差在哪？",
 ["同樣是系統廠", "組出來的", "一台筆電", "和一整櫃 AI 伺服器", "到底差在哪？"],
 ["Both are built by system makers:", "assembled the same way?", "a single laptop", "and a full rack of AI servers—", "what's actually different?"],
 [("same", "同樣是", ""), ("sys", "系統廠", "hl"), ("nb", "一台筆電", ""), ("rack", "一整櫃", ""), ("diff", "差在哪", "hl")],
 ["筆電", "AI 伺服器"], ["聯合新聞網 9277817（英業達：筆電與 L11 機櫃）"], 0.0),
("s2", "recall", "還記得麵包店的配方嗎？筆電常是工廠連設計都包下，型號定好，產線就照著大量做。",
 ["還記得麵包店的", "配方嗎？", "筆電常是工廠", "連設計都包下", "型號定好", "產線就照著", "大量做。"],
 ["Remember the bakery's", "recipe?", "For laptops, the factory often", "handles the design too.", "Once the model is set,", "the line follows it", "in huge volumes."],
 [("bread", "麵包店", "hl"), ("recipe", "配方", "hl"), ("nb", "筆電常是", ""), ("design", "連設計都包下", "hl"), ("model", "型號定好", ""), ("mass", "大量做", "hl")],
 ["配方＝設計圖", "ODM"], ["口袋證券學堂〈ODM概念股是什麼〉"], 0.15),
("s3", "garment", "筆電像成衣：同一個版型一次裁好幾萬件，尺寸固定，挑一件就走。所以比的是量，廣達、仁寶一年都出貨幾千萬台筆電。",
 ["筆電像成衣", "同一個版型", "一次裁好幾萬件", "尺寸固定", "挑一件就走。", "所以比的是量", "廣達 仁寶", "一年都出貨", "幾千萬台筆電。"],
 ["Laptops are like ready-to-wear:", "one pattern,", "tens of thousands cut at once,", "fixed sizes,", "grab one and go.", "So it's a volume game:", "Quanta and Compal", "each ship", "tens of millions of laptops a year."],
 [("garment", "成衣", "hl"), ("pattern", "同一個版型", "hl"), ("cut", "一次裁", "hl"), ("size", "尺寸固定", ""), ("pick", "挑一件", "hl"), ("qty", "比的是量", ""), ("qnt", "廣達", "co"), ("cmp", "仁寶", "hl"), ("ship", "幾千萬台", "hl")],
 ["成衣＝筆電", "廣達", "仁寶"], ["中央社 2026-01-08（廣達）、2026-01-09（仁寶）"], 0.15),
("s4", "suit", "AI 伺服器比較像訂製西裝：先有一套基本版型，再照身材修改。以輝達為例，先畫好參考設計讓系統廠選用，系統廠再配合每家客戶的預算、供電、散熱設計與機構需求調整。",
 ["AI 伺服器", "比較像訂製西裝", "先有一套基本版型", "再照身材修改。", "以輝達為例", "先畫好參考設計", "讓系統廠選用", "系統廠再配合", "每家客戶的預算", "供電 散熱設計", "與機構需求調整。"],
 ["AI servers", "are more like a tailored suit:", "start from a base pattern,", "then alter it to fit.", "Take NVIDIA:", "it draws a reference design", "for system makers to pick from;", "system makers then adapt to", "each customer's budget,", "power, thermal design", "and mechanical needs."],
 [("ai", "AI 伺服器", ""), ("suit", "訂製西裝", "hl"), ("base", "基本版型", "hl"), ("fit", "照身材", "hl"), ("nv", "輝達", "co"), ("draw", "先畫好", "hl"), ("ref", "參考設計", "hl"),
  ("pick", "選用", "hl"), ("sys", "系統廠再配合", ""), ("budget", "預算", "hl"), ("pwr", "供電", "hl"), ("cool", "散熱設計", "hl"), ("mech", "機構", "hl"), ("adj", "調整", "hl")],
 ["訂製西裝＝AI 伺服器", "輝達", "參考設計"], ["輝達新聞稿 2023-05-29（MGX）"], 0.15),
("s5", "ship", "交貨也不一樣：筆電一台一台出貨，AI 伺服器有的做到整櫃出貨。",
 ["交貨也不一樣", "筆電一台一台出貨", "AI 伺服器", "有的做到整櫃出貨。"],
 ["Delivery differs too:", "laptops ship one by one,", "while some AI servers", "ship as a whole rack."],
 [("deliver", "交貨", ""), ("nb", "筆電", ""), ("one", "一台一台", "hl"), ("ai", "AI 伺服器", ""), ("rack", "整櫃出貨", "hl")],
 ["一台一台", "整櫃出貨"], ["聯合新聞網 9277817（整櫃出貨的 L11 規格）"], 0.15),
("s6", "ours", "我們的整理：筆電拚同一款做很多台，AI 伺服器拚每一櫃都合客戶身材。",
 ["我們的整理", "筆電拚同一款", "做很多台", "AI 伺服器拚", "每一櫃都合", "客戶身材。"],
 ["Our take:", "laptops win by making one model", "in huge numbers;", "AI servers win by making", "every rack fit", "the customer."],
 [("ours", "我們的整理", ""), ("nb", "筆電拚", "hl"), ("same", "同一款", "hl"), ("many", "很多台", "hl"), ("ai", "AI 伺服器拚", "hl"), ("each", "每一櫃", "hl"), ("fit", "合客戶身材", "hl")],
 ["我們的整理"], ["我們的整理（推論，依幕 3～5 出處）"], 0.15),
("s7", "recap", "從設計圖、一層層組裝，到工廠蓋在哪，系統廠這一段就走完了。",
 ["從設計圖", "一層層組裝", "到工廠蓋在哪", "系統廠這一段", "就走完了。"],
 ["From the blueprint,", "to layer-by-layer assembly,", "to where the plants are built—", "that's the system-maker stretch,", "all covered."],
 [("design", "設計圖", "hl"), ("layer", "一層層", "hl"), ("site", "工廠蓋在哪", "hl"), ("sys", "系統廠這一段", ""), ("done", "走完了", "hl")],
 ["系統廠"], ["本系列 S-01～S-06"], 0.15),
("s8", "cta", "留言「訂製西裝」，我把完整解說傳給你。",
 ["留言「訂製西裝」", "我把完整解說", "傳給你。"], ["Comment \"tailored suit\"", "and I'll send you", "the full explainer."],
 [("kw", "訂製西裝", ""), ("send", "完整解說", "hl")], ["訂製西裝"], ["示意動畫"], 0.15),
]
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "最高", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "矽", "量產", "義隆", "聯詠"]
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」]", "", z)) <= 11 or "AI" in z, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", "") or c[1].replace(" ", "") in "".join(zh).replace(" ", ""), (sid, c)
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
scenes[0]["props"]["hook"] = {"kicker": "系統廠收尾", "title": "筆電和 AI 伺服器，組法差在哪？", "size": 58, "top": 196}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["筆電拚量・伺服器量身", "系統廠篇完"], "comment": "訂製西裝", "logoAnim": "transparent"}}})

# ═════ 工具（照 S-05／S-06）═════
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
H0, BX, TX, SX, GX, RX, PX, CX = (I[k] for k in ("HX", "BX", "TX", "SX", "GX", "RX", "PX", "CX"))
# ── 站別時間窗（硬切：站與站相隔 60，不平移經過別站）──
STA = {
 "h": [(T0, "s2:start"), ("s2:model", "s3:start"), ("s3:qty", "s4:start")],
 "tS": [("s3:start", "s3:size")], "tR": [("s3:size", "s3:qty")], "pL": [("s5:start", "s5:ai")], "pS": [("s5:ai", "s6:start"), ("s7:site", "s8:start")],
 "b": [("s2:start", "s2:model")],
 "t": [("s3:start", "s3:qty")],   # tShop（背景）整段；裁布組與成衣架分時（硬切同幀）
 "s": [("s4:start", "s4:nv"), ("s8:start", FAR)],   # 美術 r1：幕 8 留言「訂製西裝」回到西裝人台
 "g": [("s4:nv", "s4:sys")],
 "r": [("s4:sys", "s5:start"), ("s7:start", "s7:site")],   # 美術 r2：幕 7 回顧先看「藍圖框疊在一層層托盤上」的機櫃（設計圖＋一層層），念到「工廠蓋在哪」切出貨月台
 "p": [("s5:start", "s6:start"), ("s7:site", "s8:start")],
 "c": [("s6:start", "s7:start")],
}
SUB = {"tS": ["tTable", "tStack", "tPiece", "tKnife"], "tR": ["tRail", "tPick", "tFork"], "pL": ["pLine", "pLap0", "pLap1", "pLap2", "pArm0", "pArm1", "pArm2"], "pS": ["pShip"]}
SUBL = {l for v in SUB.values() for l in v}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if (l in SUB.get(pre, [])) or (pre not in SUB and l not in SUBL and re.match(rf"^{pre}[A-Z0-9]", l)):
            prev = T0
            for a, b in wins:
                if a != T0: VIS.append(hid(l, prev, a, 1))
                prev = b
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))

P = {}
HH = I["H_HERO"]
GT_ = I["G"]["GT"]
# ── s1：筆電沿輸送帶進來、念到「一台筆電」停定（輕推鏡）；念到「一整櫃」拉遠，整櫃坐在推車上從右邊推進來（加速、停下輕晃）──
for _l in ("hLaps", "hRow"): arrive(_l, "s1:nb-40", 40, rebound=0, dx=-4.4)   # 物理 r1：念到「一台筆電」剛好停定，滾筒同起同停
arrive("hRack", "s1:rack+2", 70, rebound=0, dx=I["H_PUSH"])   # 物理 r1：推 70 幀（峰速降低），停下不反彈，改機櫃慣性微傾
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": [shot("start-30", HH[0] - 2.0, 8.0, 30.0, 16, 1), shot("start", HH[0] - 1.0, 8.2, 25.0, 16, 70), shot("rack", H0 + 6.5, 12.0, 118.0, 10)],
 "run": [run("hRoll", "nb-40", "s1:nb-20", 20), run("hDollyRoll", T0, "s1:rack+2", 70), run("hTip", "rack+72", "s1:rack+75", 1), run("hLed", "start", "s2:start", 6)],
 "labels": [lab("hLap", "一台筆電", "One laptop", "blue", "nb+4", "rack+36"), lab("hRack", "一整櫃 AI 伺服器", "A full AI server rack", "amber", "rack+40", "end")],
 "overlay": [card("s1", "vs-hook", "一台 vs 一整櫃", "", {"nb": "nb", "rack": "rack", "diff": "diff"}, at="start")]}
# ── s2：配方卡（正面配方）→ 念到「筆電常是」翻成筆電設計圖 → 念到「型號定好」切回產線，同型號筆電一台接一台往前走 ──
for _l in ("hLaps", "hRow"): leave(_l, "s2:model+6", 80, dx=4.4)
P["s2"] = {"zoom": [{"to": "recipe", "at": "start-10", "dur": 1}],
 "shot": [shot("start", BX + 6.5, 11.6, 16.0, 6, 1), shot("model", H0 - 8.0, 9.4, 26.0, 22, 1)],
 "run": [run("bFlip", "nb", None, 22), run("hRoll2", "model+6", "s2:model+46", 40)],
 "labels": [lab("bCard", "配方＝設計圖", "Recipe = design", "amber", "recipe", "s2:model-4"), lab("hLine", "同一型號", "Same model", "blue", "model+20", "end")],
 "overlay": [card("s2", "vs-recipe", "回扣：麵包店的配方", "", {"bread": "bread", "recipe": "recipe", "nb": "nb", "design": "design", "model": "model", "mass": "mass"})]}
# ── s3：裁布（刀落下、布疊受壓、刀沿切線推過、衣片分開）→ 成衣架（同尺寸一排，取走一件、旁邊衣架擺動）→ 切回產線（公司卡期間單一靜止鏡頭）──
T = I["T"]
VIS.append({"layer": "tKnife", "at": "s3:cut-6", "until": FAR, "dur": 30, "dz": I["T_KNIFE_DZ"]})   # 機構 r1：裁布機站在桌上，念到「一次裁」沿切線推過整疊布（緩起緩停）
leave("tPiece", "s3:cut+28", 16, dx=1.4)
VIS.append(hid("tFork", T0, "s3:pick-1", 1))
arrive("tFork", "s3:pick", 9, rebound=0, dx=9, dy=-11.6, dz=11.6)   # 物理 r4 建議：起點更遠（叉頭從畫面外伸入），pick+9 勾到衣架鉤   # 機構 r2：衣叉念到「挑一件」前 0.3 秒才從右前方畫面外伸進來，桿尾一直在畫面外
for _l in ("tPick", "tFork"):   # 衣叉勾起衣架（先抬離橫桿、再往前拿走）
    VIS.append({"layer": _l, "at": "s3:pick+9", "until": FAR, "dur": 10, "dy": 1.2})   # 勾到之後才上提
    VIS.append({"layer": _l, "at": "s3:pick+19", "until": FAR, "dur": 26, "dz": 16})
P["s3"] = {"zoom": [{"to": "garment", "at": CC, "dur": 1}],
 "shot": [shot("start", TX - 10.0, 8.6, 24.0, 24, 1), shot("size", TX + 12.0, 12.0, 46.0, 8, 1), shot("qty", H0 - 6.0, 9.4, 26.0, 22, 1)],
 "run": [run("tSway", "pick+21", "s3:pick+25", 1)],
 "labels": [lab("tStack", "同一張紙樣", "One pattern", "amber", "pattern", "s3:size-4"), lab("tRail", "同尺寸成衣", "Same size", "blue", "size+8", "s3:qty-4")],
 "overlay": [card("s3", "vs-garment", "成衣＝筆電", "", {"garment": "garment", "pattern": "pattern", "cut": "cut", "size": "size", "pick": "pick"}, until="s3:qty"),
             card("s3", "vs-co3", "比的是量", "", {"qty": "qty", "qnt": "qnt", "cmp": "cmp", "ship": "ship"}, at="s3:qty")]}
# ── s4：人台與基本版型西裝（念到「照身材」捲尺量肩寬、再量袖長）→ 輝達卡：藍圖翻下展開（單一靜止鏡頭）→ 量身機櫃：四支量身尺依序亮，機櫃換上對應配置 ──
# 捲尺從開場就搭在肩上與袖上（不懸空、不平移）；念到「照身材」亮起量肩寬、接著亮袖長
leave("rBlank", "s4:pwr", 8, dz=2.5); leave("rBlank", "s4:pwr+8", 18, dx=-34)   # 物理 r2：盲板先往前抽離櫃框，再往左側平移出畫面
arrive("rPwrX", "s4:pwr+22", 20, rebound=0.06, dz=-6.0)   # 物理 r3：電源層原本藏在櫃內後段（被盲板擋住、看不到），盲板拆下後沿滑軌往前推到定位，不再懸在櫃前   # 兩層電源層沿滑軌推入
arrive("rHose", "s4:cool", 20, rebound=0.03, dy=0.9)   # 美術 r2：粗管從上方分歧管垂下，念到「散熱設計」往下套上櫃頂快接頭（緩起緩停＋小回彈）
VIS.append(hid("rBp", T0, "s4:sys+6", 6))
# 幕 7 前半鏡（美術 r3）：念到「設計圖」藍圖框＋色底疊上；念到「一層層」藍圖淡出、托盤由下往上三段亮青光；這一鏡藏量身尺
VIS.append(hid("rBp", "s5:start", "s7:design", 1)); VIS.append(hid("rBp", "s7:layer", FAR, 8))
for i in range(3):
    VIS.append(hid(f"rLay{i}", T0, at_off("s7:layer", i * 6), 6))
for l in ALL_LAYERS:
    if l.startswith("rRul"): VIS.append(hid(l, "s7:start-1", FAR, 1))
for i, c in enumerate(("budget", "pwr", "cool", "mech")): VIS.append({"layer": f"rRul{i}L", "at": f"s4:{c}", "until": f"s4:{c}+7", "dur": 6, "dy": 0.5})
for i, c in enumerate(("draw", "draw+8", "ref")): VIS.append(hid(f"gDraw{i + 1}", T0, "s4:" + c, 6))   # 外框（gDraw0）一開始就在；念到「先畫好」其餘白線分批畫出   # 念到「先畫好」白線分批畫出
P["s4"] = {"zoom": [{"to": "suit", "at": CC, "dur": 1}, {"to": "fit", "at": "sys", "dur": 1}],
 "shot": [shot("start", SX + 0.5, 12.0, 32.0, 8, 1), shot("nv", GX, GT_ - 4.0, 50.0, 52, 1), shot("sys", RX - 2.5, 15.0, 64.0, 10, 1)],
 "run": [run("sTapeHi", "fit", "s4:nv", 6), run("sTape2Hi", "fit+14", "s4:nv", 6), run("rLed", "sys", "s5:start", 6), run("rRulHi0", "budget", "s5:start", 6), run("rRulHi1", "pwr", "s5:start", 6), run("rPwrXLed", "pwr+44", "s5:start", 6),
         run("rRulHi2", "cool", "s5:start", 6), run("rFlowS", "cool+20", "s5:start", 10), run("rFlowR", "cool+20", "s5:start", 10), run("rRulHi3", "mech", "s5:start", 6), run("rDoorSwing", T0, "s4:mech", 26)],
 "labels": [lab("sSuit", "基本版型", "Base pattern", "blue", "base", "s4:nv-2"),
            lab("gChip", "參考設計", "Reference design", "blue", "ref", "s4:sys-4")],
 "overlay": [card("s4", "vs-suit", "訂製西裝＝AI 伺服器", "", {"ai": "ai", "suit": "suit", "base": "base", "fit": "fit"}, until="s4:nv"),
             card("s4", "vs-nv", "以輝達為例", "", {"nv": "nv", "draw": "draw", "ref": "ref", "pick": "pick"}, at="s4:nv", until="s4:sys"),
             card("s4", "vs-fit", "系統廠再配合每家客戶", "", {"sys": "sys", "budget": "budget", "pwr": "pwr", "cool": "cool", "mech": "mech", "adj": "adj"}, at="s4:sys")]}
# ── s5：筆電一台台落入紙箱（到底減速）→ 整櫃包膜在棧板上，拖板車起步往右拉（加減速、停下輕晃）──
PB = I["P"]
for k in range(3):   # 物理 r1：吸盤臂夾著筆電從上方放進箱（到底減速），放開後吸盤往上收回畫面外
    a0 = at_off("s5:nb", k * 12 - 16)
    arrive(f"pLap{k}", a0, 16, rebound=0, dy=3.6)
    arrive(f"pArm{k}", a0, 16, rebound=0, dy=3.6)
    leave(f"pArm{k}", at_off("s5:nb", k * 12 + 4), 14, dy=3.6)
VIS.append({"layer": "pShip", "at": "s5:rack", "until": FAR, "dur": 60, "dx": 8})
VIS.append({"layer": "pShip", "at": "s5:rack+58", "until": "s5:rack+61", "dur": 3, "dx": 0.15})
P["s5"] = {"zoom": [{"to": "ship", "at": CC, "dur": 1}],
 "shot": [shot("start", PX - 8.0, 6.4, 30.0, 65, 1), shot("ai", PX + 20.0, 12.0, 96.0, 10, 1)],
 "run": [run("pRoll", "rack", None, 60), run("pRoll2", "rack", None, 60)],
 "labels": [lab("pShip", "整櫃出貨", "Whole rack", "amber", "ai+10", "end")],
 "overlay": [card("s5", "vs-ship", "交貨也不一樣", "", {"deliver": "deliver", "nb": "nb", "one": "one", "ai": "ai", "rack": "rack"})]}
# ── s6：對照（整幕單一靜止鏡頭）：左同款筆電一片；念到「每一櫃」右邊三櫃分化（電源櫃推上、粗管落下接上、前門關上）──
CI = I["C"]
leave("cBlank0", "s6:each", 8, dz=2.5); leave("cBlank0", "s6:each+8", 20, dx=-44)
arrive("cVar0", "s6:each+22", 20, rebound=0.06, dz=-6.0)
arrive("cVar1", "s6:each+4", 20, rebound=0.03, dy=0.9)
P["s6"] = {"zoom": [{"to": "ours", "at": CC, "dur": 1}],
 "shot": [shot("start", CX + 2.0, 8.8, 122.0, 8, 1)],
 "run": [run("cLed", "start", "s9:end", 6), run("cDoorSwing", T0, "s6:each+20", 26), run("cFlow", "each+24", "s9:end", 10), run("cFlowR", "each+24", "s9:end", 10)],
 "labels": [],
 "overlay": [card("s6", "vs-sum", "我們的整理", "我們的整理", {"nb": "nb", "same": "same", "many": "many", "ai": "ai", "each": "each", "fit": "fit"}, at="start")]}
# ── s7、s8：同一個對照場景慢慢拉遠；回顧條（不放集數、不放下一集）、留言關鍵字 ──
# ── s7：回顧（依 cue 帶過）：藍圖（設計圖）→ 念到「工廠蓋在哪」切到出貨月台；不放集數、不放下一集 ──
P["s7"] = {"zoom": [{"to": "recap", "at": CC, "dur": 1}],
 "shot": [shot("start", RX - 2.5, 15.0, 64.0, 10, 1), shot("site", PX + 26.0, 12.0, 80.0, 10, 1)],
 "overlay": [card("s7", "vs-recap", "系統廠這一段", "", {"design": "design", "lay": "layer", "site": "site", "sys": "sys", "done": "done"})]}
# ── s8：回到訂製西裝人台，留言「訂製西裝」──
P["s8"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot("start", SX + 0.5, 12.0, 32.0, 8, 1)],
 "run": [run("sTapeHi", "start", "s9:end", 6)],
 "overlay": [card("s8", "vs-cta", "想看完整解說？", "", {"kw": "kw", "send": "send"})]}
P["s1"]["shift"] = VIS
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice-12"
_stp = os.path.join(HERE, "shot_tune.json")
FIXED = {"s1#0", "s1#1", "s4#1", "s6#0"}   # 藍圖要連桌子一起入鏡、對照全景要容下三櫃：手調   # 開場推鏡（筆電從左邊進來要在畫面內）、片尾慢拉遠：手調   # 特寫、俯視藍圖、對照全景：手調
SHOT_TUNE = json.load(open(_stp)) if os.path.exists(_stp) else {}
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE and k not in FIXED: o["y"], o["d"] = SHOT_TUNE[k]
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "筆電 vs AI 伺服器", "LAPTOP VS AI SERVER", "5 m", "1 m"), lv("recipe", "回扣：配方＝設計圖", "RECIPE = DESIGN", "2 m", "50 cm"),
          lv("garment", "比喻：成衣", "READY-TO-WEAR", "3 m", "1 m"), lv("suit", "比喻：訂製西裝", "TAILORED SUIT", "3 m", "1 m"),
          lv("fit", "量身調整", "FIT TO CUSTOMER", "3 m", "1 m"), lv("ship", "交貨：一台 vs 整櫃", "SHIPPING", "5 m", "1 m"), lv("ours", "我們的整理", "OUR TAKE", "8 m", "2 m"),
          lv("recap", "系統廠篇回顧", "SERIES RECAP", "8 m", "2 m"), lv("end", "訂製西裝", "TAILORED SUIT", "8 m", "2 m")]
levels[0]["handoff3D"] = True
out = {"slug": SLUG, "title": "組一台筆電和組一櫃 AI 伺服器，差在哪？（系統廠收尾）（科技透明圈）", "asOf": "2026/12/04", "stage": "three", "styleVersion": 3, "seriesFirst": True,
       "_開場豁免": "系統廠系列第 7 集：開場用問句鉤子，幕 2 以「麵包店的配方」回扣（不說上集，#103／#104／#122）→ kicker 寫「系統廠收尾」。validate-three 開場三條（接上集、問號 4 秒內、kicker 接上集）照 storyboard.md 2.4 節記錄、請上級裁定，不改念稿",
       "channel": {"name": "科技透明圈", "tag": "系統廠：筆電 vs 伺服器", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "旁白金手指（#96）；時間軸先依字數估，配音到後 align 對齊"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["筆電 vs", "AI 伺服器"], "sub": "組法差在哪？", "frame": 150}, "sample": False, "scenes": scenes}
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
print(f"念稿字數 {n}（AI 算一字＝{nAI}）｜替身字問題 {bad}｜無聲估計片長 {tot:.1f} 秒（含片尾卡 3.2）｜說話估 {speech:.1f} 秒＋換幕 {len(nv) - 1}×{HOLD_SEC + 0.15:.2f}＝含停頓字速 {nAI / (nAI / SPEED + tails):.2f} 字／秒（目標 3.95–4.15）")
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
