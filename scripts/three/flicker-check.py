#!/usr/bin/env python3
"""靜止區域閃爍／抖動檢查（2026-12-06 Andy：「為何出現畫面抖動，加入以後檢查項目」；tech-andy-fixes 第 49 條）。
用法：python3 scripts/three/flicker-check.py <成片.mp4> [--slug=<slug>] [--json=輸出.json] [--th-flat=1.2] [--th-stripe=0.55]
量什麼：只看 3D 畫面區（y150–1040）裡「平坦區塊」（16×16 區塊內水平、垂直梯度都小：牆面、地板、背景）。
  F 平坦區塊幀差＝相鄰兩幀同一批平坦區塊的平均絕對差（灰階 0–255）。真正靜止或緩慢平移的平滑面應該接近 0；
      細橫紋（地板縫線、薄板）在鏡頭緩推時逐幀爬行、閃爍，F 就會升高。
    E 橫紋能量（判準）＝平坦區塊內沿垂直方向二階差的平均（細橫紋、摩爾紋的強度；乾淨的平滑面接近 0）。
  換幕、硬切那幾幀（F>10 及前後各 1 幀）不算。每幕輸出 F 的 95 百分位、E 的平均與 95 百分位；
  任一幕 E_mean > th-stripe（預設 1.6 灰階）→ 結束碼 3（片尾卡 s9 不查）。F 只列出供對照（物件合法移動也會讓 F 升高）。
和撕裂檢查（torn-check.py）的差別：torn-check 量的是「同一幀上下兩半來自不同時間（編碼或渲染撕裂）」，
  畫面逐幀都完整但細紋逐幀走動、閃爍，它量不到。本檢查量的是相鄰幀的內容變化，兩者互補。
只讀成片，不渲染。"""
import json, subprocess, sys, os
import numpy as np
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
mp4 = args[0]; TH_F = float(opt.get("th-flat", 1.0)); TH_E = float(opt.get("th-stripe", 1.6))
W, H0, H1 = 1080, 150, 1040; h = H1 - H0; B = 16
pr = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", mp4, "-vf", f"crop={W}:{h}:0:{H0},format=gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
def blocks(x):  # 平坦區塊遮罩與二階差橫紋能量（每區塊）
    gx = np.abs(np.diff(x, axis=1))[:h - 1, :].copy(); gy = np.abs(np.diff(x, axis=0))
    gx = gx[: (h - 1) // B * B, : (W - 1) // B * B].reshape((h - 1) // B, B, (W - 1) // B, B).mean(axis=(1, 3))
    gy = gy[: (h - 1) // B * B, : (W - 1) // B * B].reshape((h - 1) // B, B, (W - 1) // B, B).mean(axis=(1, 3))
    s2 = np.abs(x[2:] - 2 * x[1:-1] + x[:-2])[: (h - 2) // B * B, : (W - 2) // B * B].reshape((h - 2) // B, B, (W - 2) // B, B).mean(axis=(1, 3))
    n = min(gx.shape[0], s2.shape[0]); m = min(gx.shape[1], s2.shape[1])
    return (gx[:n, :m] < 2.5) & (gy[:n, :m] < 6.0), s2[:n, :m]
prev = None; Fs = []; Ss = []; i = 0
while True:
    buf = pr.stdout.read(W * h)
    if len(buf) < W * h: break
    x = np.frombuffer(buf, dtype=np.uint8).reshape(h, W).astype(np.float32)
    flat, s2 = blocks(x)
    if prev is not None:
        px, pflat, ps2 = prev; both = flat & pflat
        if both.sum() >= 40:
            d = np.abs(x - px)[: both.shape[0] * B, : both.shape[1] * B].reshape(both.shape[0], B, both.shape[1], B).mean(axis=(1, 3))
            Fs.append(float(d[both].mean())); Ss.append(float(s2[both].mean()))
        else: Fs.append(0.0); Ss.append(0.0)  # 平坦區塊太少（畫面被物件佔滿）不量
    prev = (x, flat, s2); i += 1
Fs = [0.0] + Fs; Ss = [0.0] + Ss
scenes = []
slug = opt.get("slug")
if slug and os.path.exists(f"videos/{slug}/timeline.json"):
    for s in json.load(open(f"videos/{slug}/timeline.json"))["scenes"]: scenes.append((s["id"], s["startFrame"], s["startFrame"] + s["durationFrames"]))
else: scenes = [("all", 0, i)]
rows = []; bad = []
for sid, a, b in scenes:
    cut = set()
    for k in range(a, min(b, len(Fs))):
        if Fs[k] > 10: cut.update((k - 1, k, k + 1))
    f = [Fs[k] for k in range(a, min(b, len(Fs))) if k not in cut and Ss[k] > 0]; s = [Ss[k] for k in range(a, min(b, len(Fs))) if k not in cut and Ss[k] > 0]
    if not f: continue
    r = {"scene": sid, "E_mean": round(float(np.mean(s)), 3), "E_max": round(max(s), 3), "F_p95": round(float(np.percentile(f, 95)), 3), "F_max": round(max(f), 3), "frames": len(f)}
    rows.append(r); print(f"{sid}: 平坦區塊橫紋能量 E 平均 {r['E_mean']} 最大 {r['E_max']}｜平坦區塊幀差 F p95 {r['F_p95']} 最大 {r['F_max']}（{len(f)} 幀）")
    if sid != "s9" and r["E_mean"] > TH_E: bad.append(sid)
res = {"perFrameE": [round(v, 2) for v in Ss], "perFrameF": [round(v, 2) for v in Fs], "frames": i, "thFlat": TH_F, "thStripe": TH_E, "scenes": rows, "bad": bad}
if opt.get("json"): json.dump(res, open(opt["json"], "w"), ensure_ascii=False, indent=1)
print(("✖ 閃爍／抖動超門檻：" + "、".join(bad)) if bad else f"✔ 閃爍檢查 {i} 幀：每幕 E_mean≤{TH_E}")
sys.exit(3 if bad else 0)
