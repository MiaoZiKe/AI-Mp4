#!/usr/bin/env python3
"""科技片配音新關卡（tw-rotation docs/marketing/channels/tc/audio_diag_20261130.md 第六節，頻道②負責人 2026/11/30 轉達）：
  2 音色：95% 能量截止頻率 ≥4500 Hz、頻譜重心 ≥700 Hz、4–8 kHz 能量佔比 ≥3.5%（量原始錄音的說話幀）
  3 捲舌：用 timeline.json 逐字時間（lines[].chars，幀）在 public/audio/<slug>/voice.wav 上取每個 ㄓㄔㄕㄖ 聲母字
          [start−0.01, start+0.14] 秒，STFT 512／hop 128，2.5–11.5 kHz、只用能量 >峰值 30% 的幀算摩擦重心；
          重心 ≥6.9 kHz＝念偏；念偏比例 ≤10%、風險詞（產廠成種專主找拆出整長）不得念偏、ㄔ 聲母重心中位數 ≤6.5 kHz。
用法：.venv/bin/python -I scripts/three/voice-gate.py <slug> [--raw <原始錄音.wav>] [--json]
  沒給 --raw 就只量捲舌（需要先 align）；結束碼 0＝全過、1＝有不過。音高（第 1 關）照舊由 voice-measure.py／tts-pitch-take.sh 量。"""
import json, os, re, sys, wave
import numpy as np
from pypinyin import pinyin, Style

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
args = sys.argv[1:]
slug = args[0]
raw = args[args.index("--raw") + 1] if "--raw" in args else None
RISK = set("產廠成種專主找拆出整長")

def load(path):
    with wave.open(path) as w:
        sr, n, ch, sw = w.getframerate(), w.getnframes(), w.getnchannels(), w.getsampwidth()
        x = np.frombuffer(w.readframes(n), dtype={2: np.int16, 4: np.int32}[sw]).astype(np.float64)
    if ch > 1: x = x.reshape(-1, ch).mean(1)
    return x / (2 ** (8 * sw - 1)), sr

def stft(x, n=512, hop=128):
    if len(x) < n: x = np.pad(x, (0, n - len(x)))
    win = np.hanning(n); fr = [x[i:i + n] * win for i in range(0, len(x) - n + 1, hop)]
    return np.abs(np.fft.rfft(np.array(fr), axis=1)) ** 2

out = {"slug": slug, "pass": True, "fails": []}
# ── 2 音色 ──
if raw:
    x, sr = load(raw)
    P = stft(x, 2048, 512); f = np.fft.rfftfreq(2048, 1 / sr)
    e = P.sum(1); sp = P[e > np.percentile(e, 60)]          # 說話幀（能量前 40%）
    S = sp.sum(0); c = np.cumsum(S) / S.sum()
    roll = float(f[np.searchsorted(c, 0.95)]); cen = float((S * f).sum() / S.sum()); hb = float(S[(f >= 4000) & (f < 8000)].sum() / S.sum() * 100)
    out["timbre"] = {"rolloff95": round(roll), "centroid": round(cen), "band4_8k_pct": round(hb, 2)}
    for ok, why in ((roll >= 4500, f"95% 截止 {roll:.0f} Hz <4500"), (cen >= 700, f"重心 {cen:.0f} Hz <700"), (hb >= 3.5, f"4–8 kHz {hb:.2f}% <3.5%")):
        if not ok: out["fails"].append("音色：" + why)
# ── 3 捲舌 ──
tl = json.load(open(os.path.join(ROOT, "videos", slug, "timeline.json")))
vw = os.path.join(ROOT, "public", "audio", slug, "voice.wav")
if os.path.exists(vw) and any(s.get("audio") for s in tl["scenes"]):
    x, sr = load(vw); fps = tl.get("fps", 30)
    rows = []
    for s in tl["scenes"]:
        for ln in s.get("lines", []):
            cj = [ch for ch in ln["text"] if re.match(r"[一-鿿]", ch)]
            if len(cj) != len(ln.get("chars", [])): continue
            for ch, fr in zip(cj, ln["chars"]):
                ini = pinyin(ch, style=Style.INITIALS, strict=False)[0][0]
                if ini not in ("zh", "ch", "sh", "r"): continue
                t0 = fr / fps; a, b = int(max(0, t0 - 0.01) * sr), int((t0 + 0.14) * sr)
                Q = stft(x[a:b]); fq = np.fft.rfftfreq(512, 1 / sr); band = (fq >= 2500) & (fq <= 11500)
                Qb = Q[:, band]; ee = Qb.sum(1)
                if ee.max() <= 0: continue
                Qb = Qb[ee > 0.3 * ee.max()]; cen = float((Qb.sum(0) * fq[band]).sum() / Qb.sum())
                rows.append({"scene": s["id"], "ch": ch, "ini": ini, "t": round(t0, 2), "cen": round(cen)})
    bad = [r for r in rows if r["cen"] >= 6900]
    chm = float(np.median([r["cen"] for r in rows if r["ini"] == "ch"])) if any(r["ini"] == "ch" for r in rows) else 0
    rb = [r for r in bad if r["ch"] in RISK]
    out["retroflex"] = {"n": len(rows), "bad": len(bad), "badPct": round(100 * len(bad) / max(1, len(rows)), 1), "chMedian": round(chm), "riskBad": rb, "badList": bad}
    if len(bad) / max(1, len(rows)) > 0.10: out["fails"].append(f"捲舌念偏 {len(bad)}/{len(rows)} >10%")
    if rb: out["fails"].append("風險詞念偏：" + "、".join(f"{r['scene']} {r['ch']}@{r['t']}s" for r in rb))
    if chm > 6500: out["fails"].append(f"ㄔ 重心中位數 {chm:.0f} Hz >6500")
else:
    out["retroflex"] = None; out["fails"].append("捲舌：沒有對齊後的 voice.wav／timeline（先 align）")
out["pass"] = not out["fails"]
if "--json" in args: print(json.dumps(out, ensure_ascii=False))
else:
    print(json.dumps({k: v for k, v in out.items() if k != "retroflex"}, ensure_ascii=False))
    if out.get("retroflex"): r = out["retroflex"]; print(f"捲舌：{r['bad']}/{r['n']} 念偏（{r['badPct']}%）、ㄔ 中位數 {r['chMedian']} Hz、風險詞念偏 {len(r['riskBad'])}")
sys.exit(0 if out["pass"] else 1)
