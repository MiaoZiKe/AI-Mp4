"""videos/tech-asm/seg/kit.py（照 tech-type-mcu 原樣；只改片尾卡幕號 s13）：genscript 共用工具（★ 三位製作都不准改本檔；要新工具寫在自己的段檔）。
照 T-2 videos/tech-type-ai/genscript.py「工具」段原樣搬來：run／lab／shot／cut_drift／hid／sec／card／arrive／move／pop／gone／swap／at_off。
時間字串一律「幕:基準±幀」，基準＝start（幕首）、voice（開口）、end（念完那一幀）或該幕 cue id（例如 "s5:mhz+4"）；
同幕內可省略幕名（"start+2"、"mhz-6"）。配音後 cue 幀會跟著念稿走，所以動畫一律綁 cue，不寫死幀號。"""
import json, os, re
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL = json.load(open(os.path.join(HERE, "model.json")))
INFO = MODEL["info"]
ALL_LAYERS = [l["id"] for l in MODEL["layers"]]
END = "s13"                 # 片尾卡（silent）：本片念稿 12 幕（s12＝留言＋下一集），片尾卡 s13
FAR = f"{END}:start+400"    # 「到片尾」
T0 = "s1:start-40"          # 「片頭之前」
C = "voice-3"               # 每幕左上小標（zoom）預設換在開口前 3 幀
VIS = []                    # 全片位移／顯隱（各段 append；主檔最後寫進 s1 props.shift）

def at_off(at, n):
    m = re.match(r"^(.*?)([+-]\d+)?$", at); return f"{m.group(1)}{int(m.group(2) or 0) + n:+d}"
def nxt(sid): return f"s{int(sid[1:]) + 1}:voice-3"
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
# 12-11 Andy 步調：一幕 ≤2 鏡、每鏡 ≥2.5 秒；切鏡（dur 1）＋2 幀後接一段長慢推＝同一鏡（layout-check「步調」量法）
def cut_drift(at, a, b, dur):
    return [shot(at, *a, 1), shot(at_off(at, 2), *b, dur)]
def hid(lay, a, b, dur=1, o=0):
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    return {"layer": lay, "at": a, "until": b, "opacity": o, "dur": dur}
def sec(kind, at, until, title, tag, t=None, y=1066, h=330, **kw):
    d = {"type": "section", "kind": kind, "at": at, "until": until, "x": 64, "y": y, "w": 952, "h": h, "avoid": False, "title": title, "tag": tag}
    if t is not None: d["t"] = {k: {"at": v} for k, v in t.items()}
    d.update(kw); return d
def card(sid, kind, title, tag, t=None, at=C, until=None, **kw):
    """2D 卡（overlay section）：kind 一律 as-<段>-<名>（例如 as-ab-xpl），由 src/components/three/asm/<段>.tsx 畫；t＝{名字: 時間字串} 傳給卡片當拍點。"""
    return sec(kind, at, until or nxt(sid), title, tag, t, cut=True, **{"y": 1096, "h": 300, **kw})
def arrive(lay, at, dur, rebound=0.06, **off):   # 片頭就在 off 位移處，沿直線移到定位（緩起緩停＋輕微回彈）
    assert lay in ALL_LAYERS, ("沒有這一層", lay)
    VIS.append(dict({"layer": lay, "at": T0, "until": at, "dur": dur}, **off))
    if rebound:
        k = {a: (rebound if v > 0 else -rebound) for a, v in off.items()}
        VIS.append(dict({"layer": lay, "at": at_off(at, dur - 1), "until": at_off(at, dur + 2), "dur": 3}, **k))
def move(lay, at, dur, **off): VIS.append(dict({"layer": lay, "at": at, "until": FAR, "dur": dur}, **off))   # 累加位移（停在新位置）
def pop(lay, at, dur=6): VIS.append(hid(lay, T0, at, dur))      # 到 at 才出現
def gone(lay, at, dur=1): VIS.append(hid(lay, at, FAR, dur))    # at 起消失
def swap(lay, at, until, dur=1): VIS.append(hid(lay, at, until, dur))   # at～until 隱藏

def placeholder(sid, beat, pre, title, en, nxt_sid, d=41.5, elev=8, dy=-1.3, label=True, overlay=None):
    """骨架佔位：整幕一鏡對準站 <pre>（方柱＋頂塊）、柱子脈衝亮、一張標題標籤（琥珀、≥60 幀）。各段做實際畫面時整段換掉。"""
    I = INFO[pre.upper()]
    p = {"zoom": [{"to": beat, "at": C, "dur": 1}],
         "shot": [shot("start", I["X"], I["CY"] + dy, d, elev, 1)],
         "run": [run(f"{pre}Glow", "start", f"{nxt_sid}:start", ramp=6)],
         "labels": [lab(f"{pre}Box", title, en, "amber", "start+2", f"{nxt_sid}:start", xy=[540, 330])] if label else [],
         "overlay": overlay or []}
    return p
