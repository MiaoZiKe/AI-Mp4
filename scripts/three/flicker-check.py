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

【2026-12-06 第二道：奇偶交替（A-B-A-B）檢查，IC-2「抖動依舊」的根因檢查】
  上面 E／F 只看「平坦區塊」，文字、細線、邊緣所在的區塊都被遮罩排除，所以量不到「字體粗細逐幀交替」這種抖動
  （IC-2 v2：3D 卡片上的字在粗體／細體間每幀切換，肉眼＝整排字閃爍抖動；E 0.23–0.9、F 全合格，但 osc 數高出 10 倍以上）。
  O 交替區塊數＝整張畫面（1080×1920）切成 40×40 區塊，某區塊同時滿足：|x(t)−x(t−1)|>1、|x(t−1)−x(t−2)|>1、而 |x(t)−x(t−2)|<前兩者的一半
  （＝這一幀像上上一幀、不像上一幀：A、B、A、B 交替）。真正的運動（鏡頭推近、物件移動）三項差都大，不會被算進來。
  每幕取 O 平均與最大；任一幕 O_mean > th-alt（預設 ALT_TH）→ 結束碼 4。--no-alt 可關掉（較慢，整張畫面逐幀讀）。
  結果同時列出交替最多的畫面區塊位置（y 帶），方便對回是哪個元件。
只讀成片，不渲染。"""
import json, subprocess, sys, os
import numpy as np
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
ALT_TH = 8.0  # 2026-12-06 加連續 4 幀與運動排除後，v2 s5 仍擋、v3 全過（見 docs 交件紀錄）
mp4 = args[0]; TH_ALT = float(opt.get("th-alt", ALT_TH)); TH_F = float(opt.get("th-flat", 1.0)); TH_E = float(opt.get("th-stripe", 1.6))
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
# ── 第二道：奇偶交替 ──
alt_bad = []
if "--no-alt" not in sys.argv:
    FW, FH, FB = 1080, 1920, 40
    pr2 = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", mp4, "-vf", "format=gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    blk = lambda a: a.reshape(FH // FB, FB, FW // FB, FB).mean(axis=(1, 3))
    h3 = []; O = []; ybands = {}; run = None; ALT_RUN = int(opt.get("alt-run", 4))
    while True:
        buf = pr2.stdout.read(FW * FH)
        if len(buf) < FW * FH: break
        h3.append(np.frombuffer(buf, dtype=np.uint8).reshape(FH, FW).astype(np.float32))
        if len(h3) > 3: h3.pop(0)
        if len(h3) < 3: O.append(0); continue
        d1 = blk(np.abs(h3[2] - h3[1])); d1b = blk(np.abs(h3[1] - h3[0])); d2 = blk(np.abs(h3[2] - h3[0]))
        osc = (d1 > 1.0) & (d1b > 1.0) & (d2 < 0.5 * np.minimum(d1, d1b))
        # 2026-12-06 誤報修正（IC-2 v3 片尾卡 s9）：合法的快速運動偶爾也有 A-B-A 的樣子，真正的逐幀閃爍會一直交替。
        # 同一區塊要「連續 ≥ALT_RUN（4）幀」都符合上式才算（run 計數）；另外相鄰幀差 < 隔一幀差（d1<d2 或 d1b<d2）＝像單向運動，不算。
        osc &= (d1 >= d2) & (d1b >= d2)
        run = np.where(osc, run + 1, 0) if run is not None else osc.astype(np.int32)
        osc = run >= ALT_RUN
        O.append(int(osc.sum()))
        for yy in np.argwhere(osc)[:, 0]: ybands[int(yy) * FB] = ybands.get(int(yy) * FB, 0) + 1
    arows = []
    for sid, a, b in scenes:
        v = O[a:b]
        if not v: continue
        r = {"scene": sid, "O_mean": round(float(np.mean(v)), 2), "O_max": int(max(v)), "frames_ge3": int(sum(1 for x in v if x >= 3)), "frames": len(v)}
        arows.append(r); print(f"{sid}: 奇偶交替區塊 O 平均 {r['O_mean']} 最大 {r['O_max']}｜≥3 區塊的幀 {r['frames_ge3']}/{r['frames']}")
        if r["O_mean"] > TH_ALT: alt_bad.append(sid)
    top = sorted(ybands.items(), key=lambda kv: -kv[1])[:6]
    print("交替最多的 y 帶（y 起點:累計區塊）：" + "、".join(f"{y}:{n}" for y, n in top))
    res["alt"] = {"th": TH_ALT, "scenes": arows, "bad": alt_bad, "perFrameO": O}
    if opt.get("json"): json.dump(res, open(opt["json"], "w"), ensure_ascii=False, indent=1)
    print(("✖ 奇偶交替（A-B-A-B 逐幀閃爍）超門檻：" + "、".join(alt_bad)) if alt_bad else f"✔ 奇偶交替檢查：每幕 O_mean≤{TH_ALT}")
sys.exit(3 if bad else (4 if alt_bad else 0))
