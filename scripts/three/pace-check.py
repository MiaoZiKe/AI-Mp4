#!/usr/bin/env python3
"""語速關卡（tech-andy-fixes 第 47 條）：含停頓字/秒、念完到換幕、幕間停頓、atempo 都要落在「Andy 已接受片」的範圍。
用法：python3 scripts/three/pace-check.py <slug> [--atempo=1.0]    不合格 exit 3。只讀 storyboard.json／script.json。"""
import json, re, sys
LIM = {"cps": (4.10, 4.45), "tail": (0.30, 0.80), "atempo_max": 1.12}  # 基準 9 支：含停頓 4.11–4.56（中位 4.36）、念完到換幕 0.23–0.47、幕間 0.57–0.80、atempo 1.00–1.23（金手指上限 1.12）
slug = sys.argv[1]; at = float(next((a.split("=")[1] for a in sys.argv[2:] if a.startswith("--atempo=")), 1.0))
V = f"videos/{slug}/"; sb = json.load(open(V + "storyboard.json")); sc = json.load(open(V + "script.json")); fps = sb.get("fps", 30)
S = [s for s in sb["scenes"] if s.get("voice")]
chars = sum(len(re.sub(r"[，。？！、；：\s]", "", s.get("narration") or "")) for s in sc["scenes"])
span = (S[-1]["voice"]["endFrame"] - S[0]["voice"]["startFrame"]) / fps; cps = chars / span
tails = [(S[i + 1]["voice"]["startFrame"] - S[i]["voice"]["endFrame"]) / fps for i in range(len(S) - 1)]
fails = []
if not LIM["cps"][0] <= cps <= LIM["cps"][1]: fails.append(f"含停頓 {cps:.2f} 字/秒不在 {LIM['cps'][0]}–{LIM['cps'][1]}")
bad = [round(t, 2) for t in tails if not LIM["tail"][0] <= t <= LIM["tail"][1]]
if bad: fails.append(f"念完到下一幕開口不在 {LIM['tail'][0]}–{LIM['tail'][1]} 秒：{bad}")
if at > LIM["atempo_max"]: fails.append(f"atempo {at} >{LIM['atempo_max']}")
print(("✔" if not fails else "✖") + f" 語速 {slug}：含停頓 {cps:.2f} 字/秒；念完到換幕 {min(tails):.2f}–{max(tails):.2f} 秒（中位 {sorted(tails)[len(tails)//2]:.2f}）；atempo {at}", *fails, sep="\n  " if fails else "")
sys.exit(3 if fails else 0)
