"""tech-system-l6 腳本產生器：python3 videos/tech-system-l6/genscript.py → script.json（自動先跑 gen-model.mjs 產 model.json）
系統廠系列第 3 集「第一層：準系統（L6）」：機殼、電源、風扇、主板先裝好，處理器和記憶體留給下一層。寫法照 tech-system-refdesign/genscript.py（S-02）。
念稿：本資料夾 script.md（旁白一字不改；主控另有 tw-rotation social/tc/queue 版時，配音前以該版為準並同步本檔 S 與 script.md）。
產生：python3 videos/tech-system-l6/genscript.py → node scripts/three/silent-timeline.mjs tech-system-l6 → 再跑一次本檔（cue 來自 timeline.json）。配音後 align 再跑一次本檔。
2D 卡：src/components/three/HudL6.tsx（l6-*）。來源：plan.md。
步調（v7，lessons 123 第 4 點）：換幕停頓 0.95 秒＝hold 0.80＋下一幕 headSec 0.15（12-04 乙案：第 39 條換幕也 ≤1 秒；環境變數 TECH_HOLD 可改）；段內字速 SPEED 估 4.6 字／秒（S-01 4.65、S-02 4.56 實測）；
鏡頭：cue 加 hl＝同卡高亮跟讀（不換鏡）、co＝公司卡；本檔結尾以 timeline.json 驗「換鏡 ≥1.5 秒、公司卡 ≥2.0 秒、外商卡 ≥2.5 秒」。
Andy 規則：第 38 條不加運作音效；#116 LOGO 照放（Commons 原檔）；#121 不加無合作關係聲明、示意動畫越像越好；#122 tts 逐條套 tts-subst.json；
lessons 123：外商念名、替身字量聲調、步調放慢；12-04 S-02 r4 建議：「電源」「風扇」牌不早於念到的那一幀、「機殼」引線不貼左立柱。"""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
HOLD_SEC = float(os.environ.get("TECH_HOLD", "0.80"))
SPEED = float(os.environ.get("TECH_SPEED", "4.6"))
# 幕格式：(id, beat, 念稿, 中文字幕短語, 英文字幕, cues[(id, 字, 旗標)], 畫面關鍵詞, 出處, headSec)；旗標 "" 換鏡｜"hl" 同卡高亮｜"co" 公司卡
S = [
("s1", "hook", "上集說，輝達先畫好藍圖，系統廠照圖選配。AI 伺服器出廠前，最先裝進去的，是處理器嗎？其實不是，先裝的是機殼、電源和風扇。",
 ["上集說輝達先畫好藍圖", "系統廠照圖選配。", "AI 伺服器出廠前", "最先裝進去的", "是處理器嗎？", "其實不是", "先裝的是", "機殼 電源和風扇。"],
 ["Last episode: NVIDIA drew the blueprint,", "system makers build to it.", "Before an AI server leaves the factory,", "is the first part installed", "the processor?", "Actually, no.", "What goes in first is", "the chassis, power and fans."],
 [("prev", "上集", "hl"), ("cpu", "處理器", ""), ("no", "其實不是", "hl"), ("case", "機殼", ""), ("psu", "電源", "hl"), ("fan", "風扇", "hl")], ["準系統", "AI 伺服器"], ["S-02 參考設計；準系統通則"], 0.0),
("s2", "analogy", "像蓋毛胚屋：格局和水電先做好，家具還沒搬進來，要住人還早。",
 ["像蓋毛胚屋", "格局和水電先做好", "家具還沒搬進來", "要住人還早。"],
 ["Like building a bare-shell house:", "layout and plumbing done first,", "furniture not moved in yet,", "not livable yet."],
 [("house", "毛胚屋", ""), ("plan", "格局", "hl"), ("pipe", "水電", "hl"), ("furn", "家具", ""), ("early", "要住人還早", "hl")], ["毛胚屋"], ["我們的比喻"], 0.15),
("s3", "mechanism", "伺服器的第一層也是這樣：機殼、電源、風扇和主板都裝好，處理器和記憶體還沒裝。",
 ["伺服器的第一層", "也是這樣", "機殼 電源 風扇", "和主板都裝好", "處理器和記憶體", "還沒裝。"],
 ["A server's first layer", "works the same way:", "chassis, power, fans", "and the board are all in,", "the processor and memory", "are not yet installed."],
 [("first", "第一層", "hl"), ("case", "機殼", ""), ("psu", "電源", "hl"), ("fan", "風扇", "hl"), ("board", "主板", ""), ("cpu", "處理器", "hl"), ("mem", "記憶體", "hl")], ["第一層", "準系統"], ["技嘉官網 server manufacturing levels"], 0.15),
("s4", "definition", "這一層叫準系統，裝好通常會先做基本測試。不過這是常見分法，各家切法不同，叫法也不一定一樣。",
 ["這一層叫準系統", "裝好通常會先做基本測試", "不過這是常見分法", "各家切法不同", "叫法也不一定一樣。"],
 ["This layer is called a barebone,", "and is usually given a basic test once built.", "But this is a common way to split it;", "each maker cuts it differently,", "and names it differently too."],
 [("name", "準系統", ""), ("test", "基本測試", ""), ("common", "常見分法", "hl"), ("diff", "各家切法不同", "hl"), ("alias", "叫法", "hl")], ["準系統", "常見分法"], ["準系統通則、永豐金證券文章（基本測試句信心低）"], 0.15),
("s5", "example", "有些 AI 伺服器機型，規格就搭載輝達的繪圖晶片基板。",
 ["有些 AI 伺服器機型", "規格就搭載輝達的", "繪圖晶片基板。"],
 ["Some AI server models", "ship with NVIDIA's", "GPU baseboard as standard."],
 [("some", "有些", ""), ("nv", "規格", "co"), ("gpu", "繪圖晶片基板", "")], ["輝達", "繪圖晶片基板"], ["輝達 HGX 說明（查不到準系統層級裝基板的出處，信心低）"], 0.15),
("s6", "reason", "為什麼先停在這？處理器和記憶體的規格，可以等買方決定，先不裝才好改。",
 ["為什麼先停在這？", "處理器和記憶體的規格", "可以等買方決定", "先不裝才好改。"],
 ["Why stop here?", "The processor and memory specs", "can be left to the buyer,", "so leaving them out keeps changes easy."],
 [("why", "為什麼", ""), ("spec", "規格", ""), ("cust", "買方", "hl"), ("keep", "先不裝", "")], ["先不裝", "買方決定"], ["推論（我們的整理）"], 0.15),
("s7", "next", "下一集，第二層：把處理器和記憶體裝進去，變成開機就能用的整台。",
 ["下一集", "第二層", "把處理器和記憶體", "裝進去", "變成開機就能用的整台。"],
 ["Next episode:", "the second layer:", "install the processor and memory,", "turning it into", "a server that boots and works."],
 [("next", "下一集", ""), ("l2", "第二層", "hl"), ("load", "裝進去", ""), ("boot", "開機", "hl")], ["第二層"], ["技嘉官網（可獨立運作的完整伺服器）"], 0.15),
("s8", "cta", "留言「準系統」，我把完整解說傳給你。",
 ["留言「準系統」", "我把完整解說", "傳給你。"], ["Comment \"barebone\"", "and I'll send you", "the full explainer."],
 [("kw", "準系統", ""), ("send", "完整解說", "hl")], ["準系統"], ["示意動畫"], 0.15),
]
SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
def tts_of(nar):
    t = nar.replace("AI", "A I")
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "最高", "冠軍", "主要是", "專做", "接著看", "前一集", "上集", "下一支", "下一步", "第一名", "市占", "排名", "雲端", "合作關係", "種", "上"]   # 「下一集」本系列允許（片尾預告第二層）
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；「」]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    for c in cues: assert c[1] in nar and c[1] in "".join(zh).replace(" ", ""), (sid, c)
    _n, _z = (nar.replace("上集", ""), "".join(zh).replace("上集", "")) if sid == "s1" else (nar, "".join(zh))   # 12-04 上級裁定：S-03 開場接上集，只 s1 允許「上集」
    for b in BAN:
        if sid == "s1" and b == "上集": continue
        assert b not in _n and b not in _z, ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    dur = round(head + nch / SPEED + HOLD_SEC, 1)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [dict({"id": a, "text": b}, **({"hl": True} if f == "hl" else {"co": True} if f == "co" else {})) for a, b, f in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": HOLD_SEC}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = HOLD_SEC
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
_ALL = "".join(s["narration"] for s in scenes)
_STRIP = re.sub(r"第[一二三四五六七八九十]|下一集|這一層", "", _ALL)   # 序數（第一層、第二層）、下一集、這一層不算數量數字（S-02 同口徑：只數八顆、一百多種這類）
NUMS = re.findall(r"[零〇一二兩三四五六七八九十百千萬\d]", _STRIP)
print("念稿數字出現處：", [(m.group(), _ALL[max(0, m.start() - 3):m.end() + 2]) for m in re.finditer(r"[零〇一二兩三四五六七八九十百千萬\d]", _ALL)])
assert len(NUMS) <= 2, ("數字超過 2 個", NUMS)
scenes[0]["props"]["hook"] = {"kicker": "接上集：參考設計", "title": "AI 伺服器先裝什麼？", "size": 76, "top": 196}
scenes.append({"id": "s9", "beat": "end", "silent": True, "durationSec": 3.2, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
               "props": {"endCard": {"trail": ["機殼電源風扇", "第一層裝好"], "comment": "準系統", "logoAnim": "transparent"}}})

# ═════ 工具（照 S-02）═════
FAR = "s9:start+400"
T0 = "s1:start-40"
def run(i, at, until=None, ramp=12, **kw):   # v7：推鏡 ramp 6→12 幀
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
def plug(lay, outs, dy=0.45, dur=9):
    for a, b in outs:
        VIS.append({"layer": lay, "at": a, "until": b, "dur": dur, "dy": dy, "fallIn": True, "bounce": 0.05})
        VIS.append({"layer": lay, "at": a if a == T0 else at_off(a, dur - 1), "until": at_off(b, -2), "dur": 2, "opacity": 0})
C = "voice-3"
CC = "voice-4"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
def card(sid, kind, title, tag, t=None, **kw): return sec(kind, C, nxt(sid), title, tag, t, cut=True, **kw)

X = INFO
TX, GX, LX = X["TX"], X["HX"], X["LX"]
HDX, HDZ = 22.0, 30.0
# ── 站別：H（s1）→T（s2）→H（s3–s6）→L（s7–s8）；R、M、K、V 整支不用 ──
PAN0, PAN = -14, 18
STATION_CHANGE = {"s2", "s3", "s7"}
def W(k): return f"s{k}:voice{PAN0 - 2:+d}"
def E(k): return f"s{k}:voice{PAN0 + PAN + 1:+d}"
STA = {"r": [], "m": [], "k": [], "v": [], "t": [(W(2), E(3))], "h": [(T0, E(2)), (W(3), E(7))], "l": [(W(7), FAR)]}
# 站 T：毛胚屋。家具推車（設備、小店、大店、設計圖）整支不出現——「家具還沒搬進來」
never("tEqC", "tEqF", "tEqO", "tSmall", "tLarge", "tPlan")
# 站 H：s1 只有主板在底盤上（機殼面板、電源、風扇還沒裝）；s3 念到機殼、電源、風扇依序合攏（S-02 s9 的做法，時間點換成本幕 cue）
slide("hCaseL", "s3:case-12", 18, dx=-HDX); slide("hCaseB", "s3:case-6", 20, dx=-40.0)   # r2：右側板改從上方落下（原本從右側橫掃過待裝區，物理複審必改 2）
slide("hPsu", "s3:psu-20", 20, dx=40.0); slide("hCaseR", "s3:psu+2", 20, dy=12.0)
plug("hFan", [(T0, "s3:fan+2")], dy=1.6, dur=10)
plug("hPwr", [(T0, "s3:psu+26")], dy=1.5, dur=9)   # 電源就位後，兩條電纜從上方落下插進主板後緣供電座
# 12-04 第三棒（上級：s3 念「處理器和記憶體還沒裝」時主板上不能已有散熱器）：s1–s4 主板只剩空座（hGSock），
# 八顆繪圖晶片模組（含鰭片散熱器）與四顆交換晶片在 s5 念到「繪圖晶片基板」時依序落下裝上；處理器、記憶體仍在待裝區不裝
for _k in range(8): plug(f"hG{_k}", [(T0, f"s5:gpu{-6 + _k * 2:+d}")], dy=3.0, dur=10)
plug("hSw", [(T0, "s5:gpu+10")], dy=2.0, dur=10)
# 待裝區（處理器、記憶體）：s1 念到處理器才出現在畫面（先放著）；s3 虛線框亮；全片沒有把它們裝進去的動作
# 站 L（s7）：機櫃第一層已是裝好的準系統，不再演推入；暗掉的上層留作第二層
vis("lNext", [("s7:l2+30", FAR)], 3)   # 虛線位念到「第二層」才出現（正面鏡位不透過前面板看到）
never("lBase", "lCaseIn", "lOut", "lPsu")   # r3：s7 第一層不放前置電源（s1–s6 的機殼電源在後，兩邊一致）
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
HY, HD = -5.22, 124.52   # S-02 s8／s9 在站 H 的 rect-probe 調校值（主素材框 y≈400–1035），本片沿用，rect-probe 重量見 README
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}], "shift": VIS,
 "shot": [shot("start-30", GX + 7, HY, HD, 56, 1, yaw=0.0), shot("cpu-6", GX + 8, HY, 80, 50, 26), shot("case-6", GX, HY, HD, 56, 26)],
 "run": [run("hWaitGlow", "cpu", "case", 6)],
 "labels": [],   # 鉤子大字在 y272，標籤帶 y330 會疊到大字（layout-check 抓到過），本幕不放 3D 標籤，處理器由 2D 卡與 hWaitGlow 亮虛線框帶出
 "overlay": [sec("l6-hook", "start", nxt("s1"), "AI 伺服器先裝什麼？", "", {"cpu": "cpu", "no": "no", "case": "case", "psu": "psu", "fan": "fan"}, cut=True)]}
P["s2"] = {"zoom": [{"to": "house", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", TX, 1.33, 64.95, 40, PAN), shot("plan-6", TX, 1.64, 57.63, 26, 30), shot("pipe-6", TX + 2.0, 2.0, 33.15, 14, 24)],
 "run": [run("tFrameGlow", "plan", "s3:start", 4), run("tSockGlow", "pipe", "s3:start", 4)],
 "labels": [lab("tSock", "水電", "Plumbing & power", "amber", "pipe", "end", xy=[780, 330])],
 "overlay": [card("s2", "l6-shell", "比喻：毛胚屋", "", {"house": "house", "plan": "plan", "pipe": "pipe", "furn": "furn"})]}
P["s3"] = {"zoom": [{"to": "bare", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", GX + 6, HY, HD, 56, PAN), shot("case-16", GX + 4, -4.41, 154.27, 46, 24), shot("cpu-8", GX + 8, HY, 100, 52, 24)],
 "run": [run("hFanSpin", "fan+6", "s5:start", 12), run("hWaitGlow", "cpu", "s4:start", 6)],
 # 12-04 S-02 r4 建議：牌不早於念到的那一幀（at 直接用 cue）；「機殼」錨點用機殼上緣（hCase 在 gen-model 錨在左側板上緣 z=-4），xy 往右拉開、避免引線貼左立柱
 "labels": [lab("hCaseTop", "機殼", "Chassis", "blue", "case+4", "end", xy=[230, 330]), lab("hPsu", "電源", "Power", "blue", "psu", "end", xy=[540, 330]), lab("hFan", "風扇", "Fans", "amber", "fan", "end", xy=[900, 1000])],
 "overlay": [card("s3", "l6-bare", "準系統（第一層）", "示意", {"first": "first", "case": "case", "psu": "psu", "fan": "fan", "board": "board", "cpu": "cpu", "mem": "mem"})]}
P["s4"] = {"zoom": [{"to": "name", "at": CC, "dur": 1}],
 "shot": [shot(CC, GX + 4, HY, HD, 56, PAN), shot("test-8", GX + 4, -4.41, 154.27, 46, 30)],
 "run": [run("hFanSpin", "start", "s5:start", 12)],
 "labels": [],
 "overlay": [card("s4", "l6-name", "這一層叫準系統", "常見分法，各家不同", {"name": "name", "test": "test", "common": "common", "diff": "diff", "alias": "alias"})]}
P["s5"] = {"zoom": [{"to": "hgx", "at": CC, "dur": 1}],
 "shot": [shot(CC, GX, HY, HD, 56, PAN), shot("gpu-8", GX - 5.2, -3.88, 112.71, 48, 26)],
 "run": [run(f"hGpu{k}", "gpu+22", "s6:start", 8) for k in range(8)] + [run("hFanSpin", "start", "s6:start", 12)],
 "labels": [lab("hGpu", "繪圖晶片基板", "GPU baseboard", "blue", "gpu", "end", xy=[765, 288])],
 "overlay": [card("s5", "l6-hgx", "有些 AI 伺服器機型", "輝達 HGX", {"some": "some", "nv": "nv", "gpu": "gpu"})]}
P["s6"] = {"zoom": [{"to": "why", "at": CC, "dur": 1}],
 "shot": [shot(CC, GX + 20, HY, 100, 52, PAN), shot("keep-6", GX + 21, HY, 80, 50, 30)],
 "run": [run("hWaitGlow", "spec", "s7:start", 6)],
 "labels": [lab("hWaitCpu", "處理器", "Processor", "blue", "spec", "end", xy=[885, 700]), lab("hWaitMem", "記憶體", "Memory", "blue", "spec", "end", xy=[885, 900])],
 "overlay": [card("s6", "l6-why", "為什麼先停在這", "我們的整理", {"why": "why", "spec": "spec", "cust": "cust", "keep": "keep"})]}
P["s7"] = {"zoom": [{"to": "next", "at": CC, "dur": 1}],
 "shot": [shot(f"voice{PAN0:+d}", LX, 7.42, 110.1, 18, PAN), shot("l2-6", LX, 4.6, 76.0, 55, 30)],
 "run": [run("lFanSpin", "start", "s9:end", 12)],
 "labels": [],   # 機櫃又高又窄、引線會整條穿過機櫃正面，第一層只靠 2D 卡標示
 "overlay": [card("s7", "l6-next", "下一集：第二層", "", {"next": "next", "l2": "l2", "load": "load", "boot": "boot"})]}
P["s8"] = {"zoom": [{"to": "end", "at": CC, "dur": 1}],
 "shot": [shot(CC, LX, 4.6, 76.0, 55, PAN)],
 "overlay": [card("s8", "l6-cta", "想看完整解說？", "", {"kw": "kw", "send": "send"})]}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
    nid = f"s{int(sc['id'][1:]) + 1}"
    for l in sc["props"].get("labels", []):
        if l["until"] == "end": l["until"] = f"{nid}:voice{PAN0 - 2:+d}" if nid in STATION_CHANGE else f"{nid}:voice-12"
# ── 鏡頭高度與距離：由 rect-probe 調校（主素材框落在 y≈395–1040），數值存 shot_tune.json（調校腳本見 README）──
_stp = os.path.join(HERE, "shot_tune.json")
SHOT_TUNE = json.load(open(_stp)) if os.path.exists(_stp) else {}
for sc in scenes:
    for i, o in enumerate(sc["props"].get("shot", [])):
        k = f"{sc['id']}#{i}"
        if k in SHOT_TUNE: o["y"], o["d"] = SHOT_TUNE[k]
lv = lambda i, l, e, f, r: {"id": i, "label": l, "en": e, "field": f, "ruler": r, "art": "none", "readout": False, "note": ""}
levels = [lv("hook", "AI 伺服器準系統", "AI SERVER BAREBONE", "50 cm", "10 cm"), lv("house", "比喻：毛胚屋", "BARE-SHELL HOUSE", "5 m", "1 m"),
          lv("bare", "準系統（第一層）", "BAREBONE LAYER", "50 cm", "10 cm"), lv("name", "這一層叫準系統", "BAREBONE", "50 cm", "10 cm"),
          lv("hgx", "AI 伺服器的準系統", "AI SERVER BAREBONE", "50 cm", "10 cm"), lv("why", "為什麼先停在這", "WHY STOP HERE", "50 cm", "10 cm"),
          lv("next", "下一集：第二層", "NEXT: LAYER 2", "2 m", "50 cm"), lv("end", "準系統", "BAREBONE", "2 m", "50 cm")]
levels[0]["handoff3D"] = True
out = {"slug": "tech-system-l6", "title": "第一層：先把機殼、電源、風扇裝好（準系統）（科技透明圈）", "asOf": "2026/12/04", "stage": "three", "styleVersion": 3,
       "channel": {"name": "科技透明圈", "tag": "系統廠：第一層準系統", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b",
                 "_說明": "旁白金手指第三版；本棒不配音（配音前規劃）；v7 流程見 plan.md"},
       "hud": {"crosshair": False, "levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意動畫"}, "maxLabels": 4, "smallPx": 30, "layout": "fill", "scanBand": 0.3},
       "cover": {"title": ["AI 伺服器", "先裝什麼"], "sub": "準系統・第一層・機殼電源風扇", "frame": 40}, "sample": False, "scenes": scenes}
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
    # 鏡頭停留檢查（v7）：非 hl cue 才換鏡；第一段從幕首、末段到幕尾；公司卡 ≥2.0 秒、外商卡 ≥2.5 秒
    bad_shot, mins, minco = [], 99.0, 99.0
    for s in scenes:
        if not s.get("cues"): continue
        t = _tl[s["id"]]; cf = {c["id"]: c["frame"] for c in t["cues"]}; end = t["startFrame"] + t["durationFrames"]
        last = t["startFrame"]; shots = []
        for c in s["cues"]:   # 貪婪：與上一個換鏡相距 <1.5 秒的非 hl cue，應改成 hl（同卡高亮）
            if c.get("hl") or c.get("co"): continue
            if cf[c["id"]] - last < 45 and last != t["startFrame"] or (last == t["startFrame"] and cf[c["id"]] - last < 15 and False):
                bad_shot.append((s["id"], c["id"], "距上一換鏡不足 1.5 秒，改 hl", round((cf[c["id"]] - last) / 30, 2)))
            else:
                if last != t["startFrame"] or cf[c["id"]] - last >= 45: shots.append((cf[c["id"]] - last) / 30)
                last = cf[c["id"]]
        shots.append((end - last) / 30); mins = min(mins, min(shots))
        if shots[-1] < 1.5: bad_shot.append((s["id"], "末段不足 1.5 秒", round(shots[-1], 2)))
        for c in s["cues"]:
            if c.get("co"):
                d = (end - cf[c["id"]]) / 30; minco = min(minco, d); need = 2.5 if c["id"] == "nv" else 2.0
                if d < need: bad_shot.append((s["id"], c["text"], "公司卡", round(d, 2), "<", need))
    print(f"鏡頭最短 {mins:.2f} 秒；公司卡最短 {minco:.2f} 秒；不足：{bad_shot}")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
