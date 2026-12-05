#!/usr/bin/env python3
"""f0 中位／IQR／頻譜重心量測（12-04 驗證：v5 117.6／51.5／1353、v6 118.8／51.4／1651 與基準完全一致）。
f0：voice-measure.py 同法（40ms 窗、hop 10ms、能量 > 峰值−35dB 的窗、自相關 60–400Hz）。
重心：40ms 漢寧窗、hop 20ms、frame RMS > −35 dBFS 的窗，每窗振幅頻譜重心取中位數。
用法：python3 measure.py <wav>..."""
import sys, wave, numpy as np
def load(p):
    w = wave.open(p); sr = w.getframerate(); ch = w.getnchannels()
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    return (x.reshape(-1, ch).mean(1) if ch > 1 else x), sr
def f0stats(x, sr):
    win, hop = int(sr * .04), int(sr * .01); fr = [x[i:i + win] for i in range(0, len(x) - win, hop)]
    db = np.array([20 * np.log10(np.sqrt(np.mean(f * f) + 1e-12) + 1e-9) for f in fr]); lo, hi = int(sr / 400), int(sr / 60); o = []
    for f, k in zip(fr, db > db.max() - 35):
        if not k: continue
        g = f - f.mean(); ac = np.correlate(g, g, "full")[win - 1:]
        if ac[0] <= 0: continue
        ac = ac / ac[0]; seg = ac[lo:hi]; kk = int(np.argmax(seg))
        c = [i for i in range(1, len(seg) - 1) if seg[i] >= .9 * seg[kk] and seg[i] >= seg[i - 1] and seg[i] >= seg[i + 1]]
        if c: kk = c[0]
        if seg[kk] > .5: o.append(sr / (lo + kk))
    o = np.array(o); return round(float(np.median(o)), 1), round(float(np.percentile(o, 75) - np.percentile(o, 25)), 1), len(o)
def centroid(x, sr):
    win, hop = int(sr * .04), int(sr * .02); fq = np.fft.rfftfreq(win, 1 / sr); hw = np.hanning(win); c = []
    for i in range(0, len(x) - win, hop):
        f = x[i:i + win]
        if 20 * np.log10(np.sqrt(np.mean(f * f) + 1e-12)) <= -35: continue
        S = np.abs(np.fft.rfft(f * hw)); c.append((S * fq).sum() / (S.sum() + 1e-12))
    return round(float(np.median(c)))
for p in sys.argv[1:]:
    x, sr = load(p); m, q, n = f0stats(x, sr); print(p, "f0中位", m, "IQR", q, "重心", centroid(x, sr), "有聲窗", n)
