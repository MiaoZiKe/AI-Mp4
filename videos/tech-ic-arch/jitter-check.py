"""python3 jitter-check.py <mp4> <storyboard.json> <輸出資料夾>：靜止區域抖動檢查（lessons #135）。
把成片逐幀轉灰階（1080x1920），在「同一鏡頭內本來就該靜止」的區塊算相鄰幀差（mad＝平均絕對差 0–255）、列均值最大差（rowflick，抓整畫面水平細線閃爍）、邊緣位移（列／欄均值剖面互相關＋拋物線內插，單位 px）。
區塊：標題列、字幕卡左右留白、出處列、頁尾左側、背景格線左緣；另量 3D 舞台帶的整列閃爍當參考（舞台內有運動，只看 rowflick／摩爾紋趨勢，不當門檻）。
換幕前後各 16 幀（卡片、出處列、字幕的合法變化）不計入，標題列／頁尾左側／背景格線全程都計。
門檻（以未被抓到問題的舊片 tech-icdist.v1 為底：靜止區在 H.264 下本來就有 mad 0.3 左右的壓縮雜訊、第 99 百分位約 1.3–1.5）：mad > 2.0、rowflick > 8、位移 > 0.5 px。3D 舞台硬切（舞台帶 mad > 10 的那一幀，前後各 3 幀）是設計的切鏡，不計。超門檻的秒數段抽格存到輸出資料夾。"""
import json, subprocess, sys, os
import numpy as np
mp4, sbp, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True)
W, H = 1080, 1920
sb = json.load(open(sbp)) if sbp != "-" else {"scenes": []}; starts = [s["startFrame"] for s in sb["scenes"]]
ROI = {"標題列（右側標籤，不含轉動的 LOGO）": (40, 120, 700, 1040, True), "字幕卡左留白": (1470, 1690, 70, 230, False), "字幕卡右留白": (1470, 1690, 850, 1010, False), "出處列": (1722, 1762, 60, 800, False),
       "頁尾左側": (1805, 1855, 60, 520, True), "背景格線左緣": (1520, 1850, 0, 40, True)}  # 12-06 接手室：原 1250 起會框到片頭推鏡時 3D 舞台地板下緣（幀 22～24 位移 3px 是地板平滑移動，非抖動；地板下緣最低約 1490），改從 1520 起
STAGE = (400, 1040, 0, 1080)
p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", mp4, "-vf", "format=gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE, bufsize=W * H * 4)
def shift(a, b):   # 一維剖面位移（b 相對 a），拋物線內插
    a = a - a.mean(); b = b - b.mean()
    if a.std() < 0.5 or b.std() < 0.5: return 0.0
    n = len(a); c = np.array([np.dot(a[max(0, k):n + min(0, k)], b[max(0, -k):n - max(0, k)]) for k in range(-3, 4)]); k = int(np.argmax(c))
    if 0 < k < 6 and (c[k - 1] - 2 * c[k] + c[k + 1]) != 0: k = k + 0.5 * (c[k - 1] - c[k + 1]) / (c[k - 1] - 2 * c[k] + c[k + 1])
    return k - 3
stage_mad = []; prev = None; f = 0; res = {n: [] for n in ROI}; stage_rf = []
while True:
    buf = p.stdout.read(W * H)
    if len(buf) < W * H: break
    g = np.frombuffer(buf, np.uint8).reshape(H, W).astype(np.float32)
    if prev is not None:
        for n, (y0, y1, x0, x1, always) in ROI.items():
            a, b = prev[y0:y1, x0:x1], g[y0:y1, x0:x1]
            mad = float(np.abs(b - a).mean()); rf = float(np.abs(b.mean(1) - a.mean(1)).max()); sh = max(abs(shift(a.mean(1), b.mean(1))), abs(shift(a.mean(0), b.mean(0))))
            res[n].append((f, mad, rf, sh))
        y0, y1, x0, x1 = STAGE; stage_rf.append((f, float(np.abs(g[y0:y1].mean(1) - prev[y0:y1].mean(1)).max()))); stage_mad.append((f, float(np.abs(g[y0:y1] - prev[y0:y1]).mean())))
    prev = g; f += 1
nf = f
CUT = set()
for fr_, v in stage_mad:
    if v > 10: CUT |= set(range(fr_ - 3, fr_ + 4))
def ok(fr, always):
    return fr not in CUT and (always or all(abs(fr - s) > 16 for s in starts))
lines = []; bad = {}
TH = (2.0, 8.0, 0.5)
for n, rows in res.items():
    always = ROI[n][4]; rr = [r for r in rows if ok(r[0], always)]
    mm = max(rr, key=lambda r: r[1]); mr = max(rr, key=lambda r: r[2]); ms = max(rr, key=lambda r: r[3])
    flag = [r[0] for r in rr if r[1] > TH[0] or r[2] > TH[1] or r[3] > TH[2]]
    bad[n] = flag
    lines.append(f"{n}｜計 {len(rr)} 幀｜最大 mad {mm[1]:.3f}（幀 {mm[0]}）｜最大 rowflick {mr[2]:.2f}（幀 {mr[0]}）｜最大位移 {ms[3]:.2f}px（幀 {ms[0]}）｜中位 mad {np.median([r[1] for r in rr]):.3f}、第 99 百分位 mad {np.percentile([r[1] for r in rr], 99):.3f}｜超門檻 {len(flag)} 幀")
sm = max(stage_rf, key=lambda r: r[1]); lines.append(f"3D 舞台帶（參考，內有運動）：最大 rowflick {sm[1]:.2f}（幀 {sm[0]}）；舞台硬切 {sum(1 for _, v in stage_mad if v > 10)} 處（不計入）")
open(out + "/jitter-report.txt", "w").write("\n".join(lines) + f"\n總幀數 {nf}；門檻 mad>{TH[0]}、rowflick>{TH[1]}、位移>{TH[2]}px\n"); print("\n".join(lines)); json.dump(bad, open(out + "/jitter-flags.json", "w"))
allbad = sorted({fr for v in bad.values() for fr in v})
if allbad:
    segs = []; s = e = allbad[0]
    for fr in allbad[1:]:
        if fr - e > 15: segs.append((s, e)); s = fr
        e = fr
    segs.append((s, e)); print("超門檻段（秒）：", [(round(a / 30, 2), round(b / 30, 2)) for a, b in segs])
    for a, b in segs[:12]:
        for fr in sorted({a, (a + b) // 2, b})[:3]:
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", mp4, "-vf", f"select=eq(n\\,{fr})", "-frames:v", "1", f"{out}/f{fr:05d}.png"])
