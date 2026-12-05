#!/usr/bin/env python3
"""靜止區域閃爍／抖動檢查（2026-12-06 Andy：「為何出現畫面抖動，加入以後檢查項目」；tech-andy-fixes 第 49 條）。
用法：python3 scripts/three/flicker-check.py <成片.mp4> [--slug=<slug>] [--json=輸出.json] [--th-flat=1.2] [--th-stripe=0.55]
量什麼：只看 3D 畫面區（y150–1040）裡「平坦區塊」（16×16 區塊內水平、垂直梯度都小：牆面、地板、背景）。
  F 平坦區塊幀差＝相鄰兩幀同一批平坦區塊的平均絕對差（灰階 0–255）。真正靜止或緩慢平移的平滑面應該接近 0；
      細橫紋（地板縫線、薄板）在鏡頭緩推時逐幀爬行、閃爍，F 就會升高。
  J 邊緣抖動＝畫面裡橫向長線（軌道、地板縫、桌邊、書緣）逐幀追蹤其垂直位置，取位置的二階差（鏡頭緩推＝平滑＝接近 0；無抗鋸齒的細線逐幀跳 1 格、爬行＝大）。
  E 橫紋能量（只列出、不判）＝平坦區塊內沿垂直方向二階差的平均（細橫紋、摩爾紋的強度；乾淨的平滑面接近 0）。
  換幕、硬切那幾幀（F>10 及前後各 1 幀）不算。每幕輸出 F 的 95 百分位、E 的平均與 95 百分位；
  任一幕 J_mean（邊緣抖動平均）> th-jitter（預設 1.5 px）→ 結束碼 3（片尾卡 s9 不查）。F、E 只列出供對照（物件合法移動也會讓 F 升高）。
和撕裂檢查（torn-check.py）的差別：torn-check 量的是「同一幀上下兩半來自不同時間（編碼或渲染撕裂）」，
  畫面逐幀都完整但細紋逐幀走動、閃爍，它量不到。本檢查量的是相鄰幀的內容變化，兩者互補。
只讀成片，不渲染。"""
import json, subprocess, sys, os
import numpy as np
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
mp4 = args[0]; TH_F = float(opt.get("th-flat", 1.0)); TH_J = float(opt.get("th-jitter", 1.5))
W, H0, H1 = 1080, 150, 1040; h = H1 - H0; B = 16
pr = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", mp4, "-vf", f"crop={W}:{h}:0:{H0},format=gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
def blocks(x):  # 平坦區塊遮罩與二階差橫紋能量（每區塊）
    gx = np.abs(np.diff(x, axis=1))[:h - 1, :].copy(); gy = np.abs(np.diff(x, axis=0))
    gx = gx[: (h - 1) // B * B, : (W - 1) // B * B].reshape((h - 1) // B, B, (W - 1) // B, B).mean(axis=(1, 3))
    gy = gy[: (h - 1) // B * B, : (W - 1) // B * B].reshape((h - 1) // B, B, (W - 1) // B, B).mean(axis=(1, 3))
    s2 = np.abs(x[2:] - 2 * x[1:-1] + x[:-2])[: (h - 2) // B * B, : (W - 2) // B * B].reshape((h - 2) // B, B, (W - 2) // B, B).mean(axis=(1, 3))
    n = min(gx.shape[0], s2.shape[0]); m = min(gx.shape[1], s2.shape[1])
    return (gx[:n, :m] < 2.5) & (gy[:n, :m] < 6.0), s2[:n, :m]
prev = None; Fs = []; Ss = []; Js = []; i = 0; tracks = []  # tracks: [(y_t-2, y_t-1)]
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
    g = (x[1:] - x[:-1]).mean(axis=1); ag = np.abs(g); pk = [y for y in range(2, h - 3) if ag[y] > 6.0 and ag[y] >= ag[y - 1] and ag[y] >= ag[y + 1] and ag[y] > ag[y - 2] * 0.999]
    cur = []
    for y in pk:
        w = ag[y - 2:y + 3]; cur.append((float((np.arange(y - 2, y + 3) * w).sum() / w.sum()), float(ag[y])))
    jit = []; nt = []
    for yc, amp in cur:
        best = None
        for (y2, y1) in tracks:
            if y1 is not None and abs(yc - y1) < 2.5 and (best is None or abs(yc - y1) < abs(yc - best[1])): best = (y2, y1)
        if best is not None and best[0] is not None: jit.append(abs(yc - 2 * best[1] + best[0]))
        nt.append((best[1] if best else None, yc))
    tracks = nt; Js.append(max(jit) if jit else 0.0)
    prev = (x, flat, s2); i += 1
Fs = [0.0] + Fs; Ss = [0.0] + Ss; Js = Js[1:] and [0.0] + Js[1:] or Js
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
    j = [Js[k] for k in range(a, min(b, len(Js))) if k not in cut and Js[k] > 0] or [0.0]
    r = {"scene": sid, "F_p95": round(float(np.percentile(f, 95)), 3), "F_mean": round(float(np.mean(f)), 3), "J_p95": round(float(np.percentile(j, 95)), 3), "J_mean": round(float(np.mean(j)), 3), "J_max": round(max(j), 3), "E_mean": round(float(np.mean(s)), 3), "frames": len(f)}
    rows.append(r); print(f"{sid}: 平坦區塊幀差 p95 {r['F_p95']} 平均 {r['F_mean']}｜邊緣抖動 p95 {r['J_p95']} 平均 {r['J_mean']} 最大 {r['J_max']}｜橫紋能量均 {r['E_mean']}（{len(f)} 幀）")
    if sid != "s9" and r["J_mean"] > TH_J: bad.append(sid)
res = {"perFrameJ": [round(v, 2) for v in Js], "perFrameF": [round(v, 2) for v in Fs], "frames": i, "thFlat": TH_F, "thJitter": TH_J, "scenes": rows, "bad": bad}
if opt.get("json"): json.dump(res, open(opt["json"], "w"), ensure_ascii=False, indent=1)
print(("✖ 閃爍／抖動超門檻：" + "、".join(bad)) if bad else f"✔ 閃爍檢查 {i} 幀：每幕 J_mean≤{TH_J}px")
sys.exit(3 if bad else 0)
