#!/usr/bin/env python3
"""指定字聲調關卡（2026-12-04 Andy：「益隆」被念成「以隆」，whisper 與整篇 f0 中位都沒抓到）。
用法：.venv/bin/python -I scripts/three/tone-check.py <fa結果.json> <fa工作.json> [--clips=資料夾] [--json=輸出.json]
  fa 結果＝scripts/fa.py 的輸出（每字 start/end）；fa 工作＝送進 fa.py 的 [{id,file,text}]。
量法：目標字從字首到字尾＋30ms 逐 5ms 自相關估 f0，換成半音（相對該字前後 1.5 秒的中位）。
  四聲（益、意、亦…接隆／華）：字首 ≥ +2 半音且字內下降 ≥ 2 半音才算過。
  半上（第一種／第二種／第三種…的「種」等）：字首 ≤ −2 半音才算過（字首在中位附近再急降，聽起來像「重」）。
  另印字首 50ms、1.5kHz 以上頻譜重心（捲舌 ≈5 kHz、平舌 ≈8 kHz，同一 take 內比較）。
--clips：把每個目標字所在句（前後到標點）切成短 wav 交人耳。校準見 videos/tech-upstream/plan-v7.md。"""
import json, os, sys, wave
import numpy as np

T4 = set("益意亦毅溢義以")   # 「以」是三聲對照組（應判不過）
T3 = set("種腫總款")
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
fa = json.load(open(args[0])); jobs = {j["id"]: j for j in json.load(open(args[1]))}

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

rows = []
for r in fa:
    j = jobs[r["id"]]; x, sr = load(j["file"]); U = r["units"]; text = j["text"]
    for k, u in enumerate(U):
        c = u["ch"]; nxt = U[k + 1]["ch"] if k + 1 < len(U) else ""; prv = U[k - 1]["ch"] if k else ""
        if c in T4 and nxt in "隆華": want = 4
        elif c in T3 and prv in "一二三": want = 3
        elif c == "項" and prv in "一二三": want = 4
        else: continue
        med = np.nanmedian(track(x, sr, u["start"] - 1.5, u["end"] + 1.5))
        v = track(x, sr, u["start"], u["end"] + 0.03); v = v[~np.isnan(v)]
        d = {"job": r["id"], "ctx": prv + c + nxt, "want": want, "t": round(u["start"], 2), "fa": u["score"]}
        if len(v) >= 4:
            q = max(2, len(v) // 4); st = lambda f: float(12 * np.log2(f / med))
            d["on"] = round(st(np.median(v[:q])), 1); d["end"] = round(st(np.median(v[-q:])), 1); d["drop"] = round(d["on"] - d["end"], 1)
            d["pass"] = (d["on"] >= 2 and d["drop"] >= 2) if want == 4 else d["on"] <= -2
        else: d["pass"] = None
        s = x[int(u["start"] * sr):int((u["start"] + 0.05) * sr)]
        if len(s) > 128:
            S = np.abs(np.fft.rfft(s * np.hanning(len(s)))); fr = np.fft.rfftfreq(len(s), 1 / sr); m = fr > 1500
            d["centroid"] = int((S[m] * fr[m]).sum() / (S[m].sum() + 1e-9))
        if opt.get("clips"):
            a0, b0 = k, k
            while a0 > 0 and U[a0 - 1]["end"] > U[a0]["start"] - 0.25: a0 -= 1
            while b0 + 1 < len(U) and U[b0 + 1]["start"] < U[b0]["end"] + 0.25: b0 += 1
            os.makedirs(opt["clips"], exist_ok=True)
            fn = f'{opt["clips"]}/{r["id"]}-{prv}{c}{nxt}-{u["start"]:.1f}s.wav'
            save(fn, x[int(max(0, U[a0]["start"] - 0.15) * sr):int((U[b0]["end"] + 0.25) * sr)], sr); d["clip"] = fn
        rows.append(d)
if opt.get("json"): json.dump(rows, open(opt["json"], "w"), ensure_ascii=False, indent=1)
for d in rows:
    print(f'{d["job"]:>14} {d["ctx"]} 要{d["want"]}聲 字首{d.get("on")} 降{d.get("drop")} 重心{d.get("centroid")} FA{d["fa"]} → {"過" if d["pass"] else "不過" if d["pass"] is False else "量不到"}')
