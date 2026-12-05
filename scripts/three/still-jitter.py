#!/usr/bin/env python3
"""靜止區域抖動檢查（#135，2026-12-05）：python3 scripts/three/still-jitter.py <成片.mp4> [--json=輸出.json] [--thr=0.8]
對同一鏡頭內「應該靜止」的區塊（上帶頻道名、下帶頻道名與標語；背景網格與掃描帶會動，所以只數強邊跳動）算相鄰幀差：
每幀數區塊內相鄰幀亮度差 >40 的像素數，印出最大值與超標幀數（超過 --thr 像素視為抖動）。和 torn-check.py（撕裂幀）分開：撕裂看整幀橫向斷裂，本檢查看靜止區塊有沒有跳動。
結束碼：超標幀數 >0 → 1。"""
import subprocess, sys, json
import numpy as np
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
mp4 = args[0]; thr = float(opt.get("thr", 20))   # 單幀內相鄰幀差 >40 的像素數門檻（字邊跳動會一次有幾十到幾百個像素）
W, H = 1080, 1920
REG = {"上帶頻道名（科技透明圈）": (25, 85, 30, 460), "下帶頻道名與標語": (1840, 1895, 30, 520)}
p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", mp4, "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE)
prev = None; res = {k: [] for k in REG}; n = 0
while True:
    b = p.stdout.read(W * H)
    if len(b) < W * H: break
    f = np.frombuffer(b, np.uint8).reshape(H, W).astype(np.int16)
    if prev is not None:
        for k, (y0, y1, x0, x1) in REG.items():
            d = np.abs(f[y0:y1, x0:x1] - prev[y0:y1, x0:x1]); res[k].append(float((d > 40).sum()))
    prev = f; n += 1
out = {"frames": n, "thr": thr, "regions": {}}
bad = 0
for k, v in res.items():
    a = np.array(v); nb = int((a > thr).sum()); bad += nb
    out["regions"][k] = {"max": round(float(a.max()), 2), "over": nb, "overFrames": [int(i) + 1 for i in np.where(a > thr)[0][:20]]}
    print(f"{k}：相鄰幀強邊跳動像素數 最大 {a.max():.0f}，超標（>{thr:.0f} 像素）{nb} 幀，共 {len(a)} 組")
if "json" in opt: json.dump(out, open(opt["json"], "w"), ensure_ascii=False, indent=1)
sys.exit(1 if bad else 0)
