#!/usr/bin/env python3
"""語速關卡（tech-andy-fixes 第 47 條）：含停頓字/秒、念完到換幕、幕間停頓、atempo 都要落在「Andy 已接受片」的範圍。
用法：python3 scripts/three/pace-check.py <slug> [--atempo=1.0]    不合格 exit 3。只讀 storyboard.json／script.json。"""
import json, re, sys
LIM = {"cps": (4.10, 4.45), "tail": (0.30, 0.80), "atempo_max": 1.12}  # 基準 9 支：含停頓 4.11–4.56（中位 4.36）、念完到換幕 0.23–0.47、幕間 0.57–0.80、atempo 1.00–1.23（金手指上限 1.12）
# v7 規格（plan-v7.md 3.2）：--profile=v7 → 含停頓 3.95–4.15、tail 0.85–1.00（12-04 乙案；原 1.10–1.30）、atempo ≤1.05，另查畫面內鏡頭停留（鏡頭 ≥1.5 秒、公司卡 ≥2.0 秒）
PROFILE = next((a.split("=")[1] for a in sys.argv[2:] if a.startswith("--profile=")), "v6")
if PROFILE == "v7": LIM = {"cps": (4.20, 4.45), "tail": (0.85, 1.00), "atempo_max": 1.10}  # 12-05 Andy（第 48 條）：語速可以快點，cps 3.95–4.15 → 4.20–4.45、atempo 上限 1.10、不准放慢；  # 12-04 乙案：tail 1.10–1.30 → 0.85–1.00（第 39 條換幕也 ≤1 秒）
SHOT_MIN, SHOT_MIN_CO = 1.5, 2.0
slug = sys.argv[1]; at = float(next((a.split("=")[1] for a in sys.argv[2:] if a.startswith("--atempo=")), 1.0))
V = f"videos/{slug}/"; sb = json.load(open(V + "storyboard.json")); sc = json.load(open(V + "script.json")); fps = sb.get("fps", 30)
S = [s for s in sb["scenes"] if s.get("voice")]
chars = sum(len(re.sub(r"[，。？！、；：\s]", "", s.get("narration") or "")) for s in sc["scenes"])
span = (S[-1]["voice"]["endFrame"] - S[0]["voice"]["startFrame"]) / fps; cps = chars / span
tails = [(S[i + 1]["voice"]["startFrame"] - S[i]["voice"]["endFrame"]) / fps for i in range(len(S) - 1)]
fails = []
if not LIM["cps"][0] <= cps <= LIM["cps"][1]: fails.append(f"含停頓 {cps:.2f} 字/秒不在 {LIM['cps'][0]}–{LIM['cps'][1]}")
bad = [round(t, 2) for t in tails if not LIM["tail"][0] - 1e-6 <= t <= LIM["tail"][1] + 1e-6]
if bad: fails.append(f"念完到下一幕開口不在 {LIM['tail'][0]}–{LIM['tail'][1]} 秒：{bad}")
if at > LIM["atempo_max"]: fails.append(f"atempo {at} >{LIM['atempo_max']}")
if PROFILE == "v7" and at < 1.0: fails.append(f"atempo {at} <1.0（第 48 條：不准用 atempo 放慢）")
if PROFILE == "v7":
    # 鏡頭＝cue 間距；cue 若 hl=true（同框高亮跟讀）不算換鏡；co=true 為公司卡。末段＝最後一個換鏡 cue 到幕尾（下一幕開口前 0 幀起算，含本幕 holdSec）
    short = []; nshot = 0
    for s0 in sb["scenes"]:
        # hl／co／minSec 以 script.json 為準（舊 storyboard 沒帶旗標也能量；新版 align／subs 會帶）
        fl = {c["id"]: c for c in next((x for x in sc["scenes"] if x["id"] == s0["id"]), {}).get("cues", [])}
        cs = [{**fl.get(c["id"], {}), **c} for c in s0.get("cues", []) if c.get("sceneFrame") is not None]
        # 12-05 ②主控裁示：與 genscript 鏡頭檢查同口徑——
        #  ① 幕首到第一個換鏡 cue 不足 1.5 秒＝同機位（轉場進來後第一個動作），與該 cue 合併計算，不單獨算一段；
        #  ② co 公司卡不打斷換鏡序列，另量「卡出現到幕尾」≥ minSec 或 2.0 秒（外商 2.5 用 minSec 指定）；
        #  ③ 其後兩個換鏡 cue 相距不足 1.5 秒仍算不足（該改 hl 或挪錨點）。
        end = s0["durationFrames"] / fps; last = 0.0; ts = []; head = True
        for c in [c for c in cs if not c.get("hl") and not c.get("co")]:
            t = c["sceneFrame"] / fps
            if head and t < SHOT_MIN: last = t; head = False; continue   # ①
            ln = t - last
            if ln < SHOT_MIN - 1e-6 and not head: short.append(f"{s0['id']}@{last:.2f}={ln:.2f}<{SHOT_MIN}")
            ts.append(last); last = t; head = False
        ts.append(last)
        if end - last < SHOT_MIN - 1e-6: short.append(f"{s0['id']}@{last:.2f}={end - last:.2f}<{SHOT_MIN}（末段）")
        for c in [c for c in cs if c.get("co")]:   # ②
            t = c["sceneFrame"] / fps; need = c.get("minSec") or SHOT_MIN_CO
            if end - t < need - 1e-6: short.append(f"{s0['id']}@{t:.2f}={end - t:.2f}<{need}（公司卡到幕尾）")
        nshot += len(ts)
    print(f"  鏡頭（非 hl／co 的 cue＋幕首，幕首 <1.5 秒併入）共 {nshot} 段")
    if short: fails.append(f"鏡頭停留不足（一般 ≥{SHOT_MIN}、公司卡 ≥{SHOT_MIN_CO} 秒）{len(short)} 處：{short[:12]}")
print(("✔" if not fails else "✖") + f" 語速 {slug}：含停頓 {cps:.2f} 字/秒；念完到換幕 {min(tails):.2f}–{max(tails):.2f} 秒（中位 {sorted(tails)[len(tails)//2]:.2f}）；atempo {at}", *fails, sep="\n  " if fails else "")
sys.exit(3 if fails else 0)
