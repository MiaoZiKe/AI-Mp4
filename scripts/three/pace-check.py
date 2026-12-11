#!/usr/bin/env python3
"""語速關卡（tech-andy-fixes 第 47 條）：含停頓字/秒、念完到換幕、幕間停頓、atempo 都要落在「Andy 已接受片」的範圍。
用法：python3 scripts/three/pace-check.py <slug> [--atempo=1.0]    不合格 exit 3。只讀 storyboard.json／script.json。"""
import json, re, sys
LIM = {"cps": (4.10, 4.45), "tail": (0.30, 0.80), "atempo_max": 1.12}  # 基準 9 支：含停頓 4.11–4.56（中位 4.36）、念完到換幕 0.23–0.47、幕間 0.57–0.80、atempo 1.00–1.23（金手指上限 1.12）
# v7 規格（plan-v7.md 3.2）：--profile=v7 → 含停頓 3.95–4.15、tail 0.85–1.00（12-04 乙案；原 1.10–1.30）、atempo ≤1.05，另查畫面內鏡頭停留（鏡頭 ≥1.5 秒、公司卡 ≥2.0 秒）
PROFILE = next((a.split("=")[1] for a in sys.argv[2:] if a.startswith("--profile=")), "v6")
if PROFILE == "v7": LIM = {"cps": (4.20, 4.45), "tail": (0.85, 1.00), "atempo_max": 1.10}  # 12-05 Andy（第 48 條）：語速可以快點，cps 3.95–4.15 → 4.20–4.45、atempo 上限 1.10、不准放慢；  # 12-04 乙案：tail 1.10–1.30 → 0.85–1.00（第 39 條換幕也 ≤1 秒）
if PROFILE == "v8": LIM = {"cps": (4.55, 4.85), "tail": (0.60, 0.80), "atempo_max": 1.18}  # 12-06 tw-rotation lessons #134 第 4 點：含停頓 4.55–4.85、換幕只留 0.6–0.8 秒、整篇加速上限 1.18（不准放慢）；鏡頭停留檢查同 v7
# v9（12-11 Andy：旁白不合格＋步調過快；tw-rotation video_rules.md「12-11 Andy：旁白不合格＋步調過快」）：atempo ≤1.12（不准 <1.0）；
#   含停頓字速只記錄不擋（不為了字速改 atempo）；換幕 tail 同 v8；另跑 layout-check「步調」（鏡頭 ≥75 幀、每幕 ≤2 鏡、標籤 ≥60 幀、每幕 ≤2 張），不看 asOf、warning 也算不過
if PROFILE == "v9": LIM = {"cps": (0.0, 99.0), "tail": (0.60, 0.80), "atempo_max": 1.12}   # 12-11 主控更正：atempo ≤1.12（原「固定 1.12±0.01」）
# v9p（12-11 Andy 新規，主控轉；T-3 tech-type-power 起）：配音原速 atempo 1.00（上限 1.12 保留、不准 <1.0）、每幕念完停 1.0 秒再換幕＋下一幕 headSec 0.15 開口
#   → 念完到下一幕開口 1.00–1.20 秒；字速只記錄；其餘（鏡頭停留、layout-check「步調」）同 v9
if PROFILE == "v9p": LIM = {"cps": (0.0, 99.0), "tail": (1.00, 1.20), "atempo_max": 1.12}
# v9q（12-11 Andy 看 T-3 v1：「T-3 速度可以快點」，主控轉）：同一抽錄音整篇 atempo 1.05（只變速不移調）、念完停 0.7 秒再換幕＋下一幕 headSec 0.15 開口
#   → 念完到下一幕開口 0.65–0.85 秒；atempo 固定 1.05（±0.01）；其餘（字速只記錄、鏡頭停留、layout-check「步調」）同 v9。v9p（原速、停 1.0 秒）保留可切回
if PROFILE == "v9q": LIM = {"cps": (0.0, 99.0), "tail": (0.65, 0.85), "atempo_max": 1.12, "atempo_fix": (1.04, 1.06)}
SHOT_MIN, SHOT_MIN_CO = 1.5, 2.0
slug = sys.argv[1]; at = float(next((a.split("=")[1] for a in sys.argv[2:] if a.startswith("--atempo=")), 1.0))
V = f"videos/{slug}/"; sb = json.load(open(V + "storyboard.json")); sc = json.load(open(V + "script.json")); fps = sb.get("fps", 30)
S = [s for s in sb["scenes"] if s.get("voice")]
chars = sum(len(re.sub(r"[，。？！、；：\s]", "", s.get("narration") or "")) for s in sc["scenes"])
span = (S[-1]["voice"]["endFrame"] - S[0]["voice"]["startFrame"]) / fps; cps = chars / span
tails = [(S[i + 1]["voice"]["startFrame"] - S[i]["voice"]["endFrame"]) / fps for i in range(len(S) - 1)]
fails = []
if PROFILE in ("v9", "v9p", "v9q"): print(f"  （{PROFILE} 只記錄）含停頓 {cps:.2f} 字/秒")
if "atempo_fix" in LIM and not LIM["atempo_fix"][0] - 1e-9 <= at <= LIM["atempo_fix"][1] + 1e-9: fails.append(f"atempo {at} 不是固定 {(LIM['atempo_fix'][0] + LIM['atempo_fix'][1]) / 2:.2f}（±0.01）")
if not LIM["cps"][0] <= cps <= LIM["cps"][1]: fails.append(f"含停頓 {cps:.2f} 字/秒不在 {LIM['cps'][0]}–{LIM['cps'][1]}")
bad = [round(t, 2) for t in tails if not LIM["tail"][0] - 1e-6 <= t <= LIM["tail"][1] + 1e-6]
if bad: fails.append(f"念完到下一幕開口不在 {LIM['tail'][0]}–{LIM['tail'][1]} 秒：{bad}")
if at > LIM["atempo_max"]: fails.append(f"atempo {at} >{LIM['atempo_max']}")
if PROFILE in ("v7", "v8", "v9", "v9p", "v9q") and at < 1.0: fails.append(f"atempo {at} <1.0（第 48 條：不准用 atempo 放慢）")
if PROFILE in ("v7", "v8", "v9", "v9p", "v9q"):
    # 鏡頭＝cue 間距；cue 若 hl=true（同框高亮跟讀）不算換鏡；co=true 為公司卡。末段＝最後一個換鏡 cue 到幕尾（下一幕開口前 0 幀起算，含本幕 holdSec）
    short = []; nshot = 0
    for s0 in sb["scenes"]:
        # hl／co／minSec 以 script.json 為準（舊 storyboard 沒帶旗標也能量；新版 align／subs 會帶）
        fl = {c["id"]: c for c in next((x for x in sc["scenes"] if x["id"] == s0["id"]), {}).get("cues", [])}
        cs = [{**fl.get(c["id"], {}), **c} for c in s0.get("cues", []) if c.get("sceneFrame") is not None]
        shots = [c for c in cs if not c.get("hl")]
        ts = [0.0] + [c["sceneFrame"] / fps for c in shots]; end = s0["durationFrames"] / fps
        need = [SHOT_MIN] + [c.get("minSec") or (SHOT_MIN_CO if c.get("co") else SHOT_MIN) for c in shots]
        for i, t in enumerate(ts):
            ln = (ts[i + 1] if i + 1 < len(ts) else end) - t
            if ln < need[i] - 1e-6: short.append(f"{s0['id']}@{t:.2f}={ln:.2f}<{need[i]}")
        nshot += len(ts)
    print(f"  鏡頭（非 hl 的 cue＋幕首）共 {nshot} 段")
    if short: fails.append(f"鏡頭停留不足（一般 ≥{SHOT_MIN}、公司卡 ≥{SHOT_MIN_CO} 秒）{len(short)} 處：{short[:12]}")
if PROFILE in ("v9", "v9p", "v9q"):
    import subprocess
    r = subprocess.run(["node", "scripts/three/layout-check.mjs", slug, "--json"], capture_output=True, text=True)
    try: lc = json.loads(r.stdout.strip().splitlines()[-1])
    except Exception: lc = None
    if lc is None and "ERR_MODULE_NOT_FOUND" in (r.stderr or "") + (r.stdout or ""):
        print("  ⚠ 步調：這個環境沒裝 node_modules，layout-check 跑不了（tech-checks 的 meta job）→ 以同一 run 的 gates（layout-check「步調」）為準")
    elif lc is None: fails.append(f"layout-check 跑不出結果（{(r.stderr or r.stdout)[-200:]}）")
    else:
        pc = [i["msg"] for i in lc["issues"] if i["kind"] == "步調"]
        if pc: fails.append(f"步調（鏡頭 ≥75 幀、每幕 ≤2 鏡、標籤 ≥60 幀、每幕 ≤2 張）{len(pc)} 處：{pc[:8]}")
        else: print("  步調：" + "；".join(f"{k} {v['shots']}鏡/{v['shotMin'] / 30:.2f}秒 {v['labels']}標/{v['labelMin'] / 30:.2f}秒" for k, v in lc["stats"].get("pace", {}).items() if v["shots"] or v["labels"]))
print(("✔" if not fails else "✖") + f" 語速 {slug}：含停頓 {cps:.2f} 字/秒；念完到換幕 {min(tails):.2f}–{max(tails):.2f} 秒（中位 {sorted(tails)[len(tails)//2]:.2f}）；atempo {at}", *fails, sep="\n  " if fails else "")
sys.exit(3 if fails else 0)
