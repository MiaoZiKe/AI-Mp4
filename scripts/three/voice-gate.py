#!/usr/bin/env python3
"""科技片配音新關卡（2026/11/30 頻道②音訊診斷 audio_diag_20261130.md 第六節）：
  音色：95% 能量截止 ≥4500 Hz、頻譜重心 ≥700 Hz、4–8 kHz 能量 ≥3.5%（量整條錄音的有聲段）
  捲舌：timeline.json 逐字時間，ㄓㄔㄕㄖ 開頭字取 [start-0.01, start+0.14] 秒，STFT 512／hop 128，2.5–11.5 kHz，
        只用能量 >峰值 30% 的幀算重心；≥6.9 kHz 算念偏；念偏比例 ≤10%、風險詞不念偏、ㄔ 中位數 ≤6.5 kHz。
用法：.venv/bin/python -I scripts/three/voice-gate.py timbre <wav>
      .venv/bin/python -I scripts/three/voice-gate.py retroflex <slug>      （讀 timeline.json 與 public/audio/<slug>/ 各幕音檔）
輸出 JSON，最後一行 PASS／FAIL。"""
import json, sys, wave, os
import numpy as np
RISK = set("產廠成種專主找拆")
def load(p):
    w = wave.open(p); sr = w.getframerate(); n = w.getnframes(); ch = w.getnchannels(); sw = w.getsampwidth()
    a = np.frombuffer(w.readframes(n), dtype={2: np.int16, 4: np.int32}[sw]).astype(np.float64)
    if ch > 1: a = a.reshape(-1, ch).mean(1)
    return a / (2 ** (8 * sw - 1)), sr
def timbre(p):
    a, sr = load(p); N, H = 2048, 512
    fr = np.lib.stride_tricks.sliding_window_view(a, N)[::H] * np.hanning(N)
    S = np.abs(np.fft.rfft(fr, axis=1)) ** 2; f = np.fft.rfftfreq(N, 1 / sr)
    e = S.sum(1); S = S[e > e.max() * 1e-3]
    P = S.sum(0); c = np.cumsum(P) / P.sum()
    roll = float(f[np.searchsorted(c, 0.95)]); cen = float((P * f).sum() / P.sum()); hi = float(P[(f >= 4000) & (f < 8000)].sum() / P.sum() * 100)
    ok = roll >= 4500 and cen >= 700 and hi >= 3.5
    return {"rolloff95": round(roll), "centroid": round(cen), "pct4to8k": round(hi, 2), "pass": ok}
def retroflex(slug):
    from pypinyin import pinyin, Style
    t = json.load(open(f"videos/{slug}/timeline.json")); out = []
    for sc in t["scenes"]:
        if not sc.get("words") or not sc.get("audio"): continue
        a, sr = load(os.path.join("public", sc["audio"]))
        for w in sc["words"]:
            ch = w["text"]
            if len(ch) != 1 or not ("一" <= ch <= "鿿"): continue
            ini = pinyin(ch, style=Style.INITIALS, strict=False)[0][0]
            if ini not in ("zh", "ch", "sh", "r"): continue
            s0 = max(0, int((w["start"] - 0.01) * sr)); seg = a[s0:s0 + int(0.15 * sr)]
            if len(seg) < 512: continue
            fr = np.lib.stride_tricks.sliding_window_view(seg, 512)[::128] * np.hanning(512)
            S = np.abs(np.fft.rfft(fr, axis=1)) ** 2; f = np.fft.rfftfreq(512, 1 / sr); m = (f >= 2500) & (f <= 11500)
            e = S[:, m].sum(1); S2 = S[e > e.max() * 0.3][:, m]
            cen = float((S2 * f[m]).sum() / S2.sum())
            out.append({"ch": ch, "ini": ini, "t": round(sc["audioFrame"] / 30 + w["start"], 2), "cen": round(cen)})
    bad = [x for x in out if x["cen"] >= 6900]; chs = [x["cen"] for x in out if x["ini"] == "ch"]
    chm = float(np.median(chs)) if chs else 0; ratio = len(bad) / max(1, len(out)); riskbad = [x for x in bad if x["ch"] in RISK]
    ok = ratio <= 0.10 and not riskbad and chm <= 6500
    return {"n": len(out), "bad": len(bad), "ratio": round(ratio, 3), "chMedian": round(chm), "badList": [f'{x["ch"]}{x["t"]}s({x["cen"]})' for x in bad], "riskBad": [f'{x["ch"]}{x["t"]}s' for x in riskbad], "pass": ok}
if __name__ == "__main__":
    r = timbre(sys.argv[2]) if sys.argv[1] == "timbre" else retroflex(sys.argv[2])
    print(json.dumps(r, ensure_ascii=False)); print("PASS" if r["pass"] else "FAIL")
