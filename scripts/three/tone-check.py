#!/usr/bin/env python3
"""指定字聲調關卡（2026-12-04 Andy：「益隆」被念成「以隆」，whisper 與整篇 f0 中位都沒抓到）。
用法：.venv/bin/python -I scripts/three/tone-check.py <fa結果.json> <fa工作.json> [--clips=資料夾] [--json=輸出.json]
  fa 結果＝scripts/fa.py 的輸出（每字 start/end）；fa 工作＝送進 fa.py 的 [{id,file,text}]。
目標字、所在詞、要的聲調：讀 scripts/three/tts-subst.json 的 toneWatch（新增條目自動生效）。
結束碼：全部通過 0；任何「不過」「量不到」「FA 分數不足」「念稿有該詞卻沒對到字」→ 3（接進流程可擋）。
量法：目標字從字首到字尾＋30ms 逐 5ms 自相關估 f0，換成半音（相對該字前後 1.5 秒的中位）。
  四聲（益、意、亦…接隆／華）：字首 ≥ +2 半音且字內下降 ≥ 2 半音才算過。
  半上（第一種／第二種／第三種…的「種」等）：字首 ≤ −2 半音才算過（字首在中位附近再急降，聽起來像「重」）。
  頻譜重心（字首 50ms、1.5kHz 以上）：四聲不判；半上（種）要 ≤ 同工作內捲舌參考字（設、是）中位數 +1000 Hz，
  並且不得超過絕對上限 7000 Hz（沒有參考字時只用絕對上限；v6 捲舌正常 5.2–5.6 kHz、平舌約 8 kHz、take0 整體偏亮 6.6–7.1 kHz）。
  對齊分數 FA < 0.7 → 視同量不到（對齊不準時量到的可能不是目標字），一律算不過、送人耳。
--clips：把每個目標字所在句（前後到標點）切成短 wav 交人耳。校準見 videos/tech-upstream/plan-v7.md。"""
import json, os, sys, wave
import numpy as np

FA_MIN, CEN_MARGIN, CEN_ABS = 0.7, 1000, 7000
RETRO = set("設是")   # 捲舌參考字
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
fa = json.load(open(args[0])); jobs = {j["id"]: j for j in json.load(open(args[1]))}
WATCH = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "tts-subst.json")))["toneWatch"]

def load(p):
    w = wave.open(p); sr = w.getframerate(); ch = w.getnchannels()
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return (x.reshape(-1, ch).mean(1) if ch > 1 else x), sr

def track(x, sr, a, b):
    hop, win, o = int(sr * 0.005), int(sr * 0.03), []
    for i in range(max(0, int(a * sr)), min(len(x), int(b * sr)) - win, hop):
        f = x[i:i + win] - x[i:i + win].mean()
        if np.sqrt((f * f).mean()) < 0.008: o.append(np.nan); continue
        ac = np.correlate(f, f, "full")[win - 1:]; lo, hi = int(sr / 320), int(sr / 65); k = lo + np.argmax(ac[lo:hi])
        o.append(sr / k if ac[k] > 0.4 * ac[0] else np.nan)
    return np.array(o)

def save(p, x, sr):
    with wave.open(p, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())

def match(U, k):
    """第 k 字是否為 toneWatch 的目標字（且前後字湊成 in 裡的詞）；回傳 (聲調, 詞)"""
    for w in WATCH:
        for word in w["in"]:
            for p, ch in enumerate(word):
                if ch in w["chars"] and U[k]["ch"] == ch and k - p >= 0 and k - p + len(word) <= len(U) \
                        and "".join(u["ch"] for u in U[k - p:k - p + len(word)]) == word:
                    return w["tone"], word
    return None, None

rows = []
for r in fa:
    j = jobs[r["id"]]; x, sr = load(j["file"]); U = r["units"]; text = j["text"]
    refc = []
    for u in U:
        if u["ch"] in RETRO:
            s0 = x[int(u["start"] * sr):int((u["start"] + 0.05) * sr)]
            if len(s0) > 128:
                S0 = np.abs(np.fft.rfft(s0 * np.hanning(len(s0)))); f0 = np.fft.rfftfreq(len(s0), 1 / sr); m0 = f0 > 1500
                refc.append((S0[m0] * f0[m0]).sum() / (S0[m0].sum() + 1e-9))
    cen_max = min(float(np.median(refc)) + CEN_MARGIN, CEN_ABS) if refc else CEN_ABS
    print(f"  [{r['id']}] 捲舌參考字 {len(refc)} 個，重心上限 {int(cen_max)} Hz", file=sys.stderr)
    nrow0 = len(rows)
    for k, u in enumerate(U):
        c = u["ch"]; want, word = match(U, k)
        if want is None: continue
        prv = U[k - 1]["ch"] if k else ""; nxt = U[k + 1]["ch"] if k + 1 < len(U) else ""
        med = np.nanmedian(track(x, sr, u["start"] - 1.5, u["end"] + 1.5))
        v = track(x, sr, u["start"], u["end"] + 0.03); v = v[~np.isnan(v)]
        d = {"job": r["id"], "ctx": word, "want": want, "t": round(u["start"], 2), "fa": u["score"]}
        if len(v) >= 4:
            q = max(2, len(v) // 4); st = lambda f: float(12 * np.log2(f / med))
            d["on"] = round(st(np.median(v[:q])), 1); d["end"] = round(st(np.median(v[-q:])), 1); d["drop"] = round(d["on"] - d["end"], 1)
            d["pass"] = (d["on"] >= 2 and d["drop"] >= 2) if want == 4 else d["on"] <= -2
        else: d["pass"] = None
        if d["pass"] and u["score"] < FA_MIN: d["pass"] = None; d["why"] = f"FA {u['score']}<{FA_MIN}"
        s = x[int(u["start"] * sr):int((u["start"] + 0.05) * sr)]
        if len(s) > 128:
            S = np.abs(np.fft.rfft(s * np.hanning(len(s)))); fr = np.fft.rfftfreq(len(s), 1 / sr); m = fr > 1500
            d["centroid"] = int((S[m] * fr[m]).sum() / (S[m].sum() + 1e-9))
            if want == 3 and d["pass"] and d["centroid"] > cen_max: d["pass"] = False; d["why"] = f"重心 {d['centroid']}>{int(cen_max)}"
        if opt.get("clips"):
            a0, b0 = k, k
            while a0 > 0 and U[a0 - 1]["end"] > U[a0]["start"] - 0.25: a0 -= 1
            while b0 + 1 < len(U) and U[b0 + 1]["start"] < U[b0]["end"] + 0.25: b0 += 1
            os.makedirs(opt["clips"], exist_ok=True)
            fn = f'{opt["clips"]}/{r["id"]}-{prv}{c}{nxt}-{u["start"]:.1f}s.wav'
            save(fn, x[int(max(0, U[a0]["start"] - 0.15) * sr):int((U[b0]["end"] + 0.25) * sr)], sr); d["clip"] = fn
        rows.append(d)
    # 念稿有該詞、卻沒對到字（FA 缺字）→ 量不到
    for w in WATCH:
        for word in w["in"]:
            need = text.count(word); got = sum(1 for d in rows[nrow0:] if d["ctx"] == word)
            for _ in range(need - got): rows.append({"job": r["id"], "ctx": word, "want": w["tone"], "fa": None, "pass": None, "why": "未對到字"})
if opt.get("json"): json.dump(rows, open(opt["json"], "w"), ensure_ascii=False, indent=1)
for d in rows:
    print(f'{d["job"]:>14} {d["ctx"]} 要{d["want"]}聲 字首{d.get("on")} 降{d.get("drop")} 重心{d.get("centroid")} FA{d["fa"]} → {"過" if d["pass"] else "不過" if d["pass"] is False else "量不到"}{"（" + d["why"] + "）" if d.get("why") else ""}')
bad = [d for d in rows if d["pass"] is not True]
print(f"合計 {len(rows)} 處，過 {len(rows) - len(bad)}，不過/量不到 {len(bad)}")
sys.exit(3 if bad or not rows else 0)
