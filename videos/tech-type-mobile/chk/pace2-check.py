#!/usr/bin/env python3
"""步調停留關卡（12-11 Andy 判 T-2「步調過快、沒時間停留」，T-1 同步）：
  鏡頭：每一幕鏡頭（props.shot，at 相隔 ≤15 幀的視為同一鏡頭的就位＋起推）≤2 個；每個鏡頭從起點到下一個鏡頭（或幕尾）≥75 幀（2.5 秒）。
  標籤：每張 ≥60 幀（2.0 秒）；每幕 ≤2 張。
  用 timeline.json 的 cue 幀換算（換配音後重跑 post 即重新判）；不合格 exit 1。
用法：python3 videos/tech-type-mobile/chk/pace2-check.py [--slug tech-type-mobile]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
sc = json.load(open(os.path.join(V, "script.json"))); tl = {x["id"]: x for x in json.load(open(os.path.join(V, "timeline.json")))["scenes"]}
SHOT_F, LAB_F, LAB_N, SHOT_N = 75, 60, 2, 2
def fr(sid, a):
    if ":" in a: sid, a = a.split(":")
    m = re.match(r"([a-z0-9]+?)([+-]\d+)?$", a); c, o = m.group(1), int(m.group(2) or 0); t = tl[sid]
    b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["startFrame"] + t["durationFrames"]}.get(c)
    return (b if b is not None else next(x["frame"] for x in t["cues"] if x["id"] == c)) + o
err = []
for s in sc["scenes"]:
    sid = s["id"]; p = s.get("props") or {}
    if sid not in tl or s.get("silent"): continue
    t = tl[sid]
    ids = [x["id"] for x in sc["scenes"] if x["id"] in tl]; k = ids.index(sid)
    t = tl[sid]; end = tl[ids[k + 1]]["startFrame"] if k + 1 < len(ids) else t["startFrame"] + t["durationFrames"]   # 鏡頭算到下一幕畫面切入為止
    st = sorted(max(fr(sid, x["at"]), t["startFrame"]) for x in p.get("shot", []))
    shots = []
    for f in st:
        if shots and f - shots[-1] <= 15: continue   # 15 幀內的就位＋起推算同一個鏡頭
        shots.append(f)
    shots = [max(f, t["startFrame"]) for f in shots] or [t["startFrame"]]
    if shots[0] > t["startFrame"] + 3: shots = [t["startFrame"]] + shots
    if len(shots) > SHOT_N: err.append(f"{sid} 鏡頭 {len(shots)} 個 > {SHOT_N}（起點 {shots}）")
    # 最後一個鏡頭：下一幕若沒有自己的鏡頭（沿用同一個畫面），就延續到下一個換鏡為止
    k2 = k + 1
    while k2 < len(ids) and not next(x for x in sc["scenes"] if x["id"] == ids[k2]).get("props", {}).get("shot") and not next(x for x in sc["scenes"] if x["id"] == ids[k2]).get("silent"):
        end = tl[ids[k2 + 1]]["startFrame"] if k2 + 1 < len(ids) else tl[ids[k2]]["startFrame"] + tl[ids[k2]]["durationFrames"]; k2 += 1
    ends = shots[1:] + [end]
    for a, b in zip(shots, ends):
        if b - a < SHOT_F: err.append(f"{sid} 鏡頭 {a}–{b} 只有 {b - a} 幀 < {SHOT_F}")
    labs = p.get("labels", [])
    if len(labs) > LAB_N: err.append(f"{sid} 標籤 {len(labs)} 張 > {LAB_N}")
    for l in labs:
        d = fr(sid, l["until"]) - fr(sid, l["at"])
        if d < LAB_F: err.append(f"{sid}「{l['text']}」{d} 幀 < {LAB_F}")
# 換幕不得早於該幕旁白最後一字（12-11 視覺補驗：s7 還在念「上網」就切 s8）
ids_all = [x["id"] for x in sc["scenes"] if x["id"] in tl]
for a_, b_ in zip(ids_all, ids_all[1:]):
    ve = tl[a_].get("voiceEndFrame"); last = max((c for l in tl[a_].get("lines", []) for c in l.get("chars", [])), default=None)
    if ve is not None and tl[b_]["startFrame"] < (last if last is not None else ve): err.append(f"{b_} 畫面在 {tl[b_]['startFrame']} 換幕，早於 {a_} 旁白最後一字（{last}）")
for e in err: print("  ✖", e)
print("pace2-check：" + ("通過 ✓" if not err else f"{len(err)} 項不合格")); sys.exit(1 if err else 0)
