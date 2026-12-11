"""python3 scripts/three/vis-check.py <slug> [--dir <抽幀資料夾>] [--render]
2026/12/11 IC-9 段落 3 連兩輪被退「空氣、光看不清」（lessons #153 重複退件預防）寫成自動檢查：在 540 寬抽幀上量指定現象的可見度。
規格放 videos/<slug>/vis-check.json：
  {"checks": [{"name": "光錐", "at": "s3:start+110", "hue": [245, 295], "minSat": 0.25, "region": [x0, y0, x1, y1],
               "minBox": [40, 60], "minContrast": 3.0},
              {"name": "下吹氣流", "at": "s3:start+20", "hue": [175, 205], "minSat": 0.45, "region": [...], "lanes": [[x0, x1, 5], ...], "minContrast": 3.0},
              {"name": "電漿", "at": "s3:start+160", "hue": [245, 295], "minSat": 0.25, "region": [...], "minArea": 2500}]}
  at＝幕與提示詞（照 timeline.json 換成幀號，配音後自動跟著走）；region／lanes 是 540×960 畫面座標。
  量法：顏色落在 hue 區間、飽和度 ≥minSat 的像素＝該現象。
    minBox：最大連通塊外框寬×高下限；minArea：像素數下限；lanes：每段 x 範圍裡「該色像素佔該欄 ≥25% 高度」的欄聚成幾條線，下限 N；
    minContrast：該色像素平均色 vs 區域內其他像素中位數的 WCAG 對比 ≥ 門檻。
--render：先用 frames-dump 以 0.5 倍（540 寬）渲染需要的幀到 out/chk/vis/；--dir：直接量現成抽幀（檔名 f%04d.png，540 寬；1080 寬會自動縮）。
有不合格→結束碼 1。"""
import sys, os, json, re, subprocess
import numpy as np
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
args = sys.argv[1:]
slug = args[0]
di = args.index("--dir") + 1 if "--dir" in args else 0
spec = json.load(open(os.path.join(ROOT, "videos", slug, "vis-check.json")))
tl = json.load(open(os.path.join(ROOT, "videos", slug, "timeline.json")))
sc = {s["id"]: s for s in tl["scenes"]}
def frame(at):
    sid, a = at.split(":"); m = re.match(r"([a-z0-9]+?)([+-]\d+)?$", a); c, o = m.group(1), int(m.group(2) or 0); t = sc[sid]
    b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["startFrame"] + t["durationFrames"]}.get(c)
    return (b if b is not None else next(x["frame"] for x in t["cues"] if x["id"] == c)) + o
for c in spec["checks"]:
    c["f"] = int(c["frame"]) if "frame" in c and di else frame(c["at"])
d = args[di] if di else os.path.join(ROOT, "out", "chk", "vis")
if "--render" in args:
    fr = sorted({c["f"] for c in spec["checks"]})
    os.makedirs(d, exist_ok=True)
    for f in fr:
        p = os.path.join(d, f"f{f:04d}.png")
        if os.path.exists(p): os.remove(p)
    subprocess.run(["node", os.path.join(ROOT, "scripts/three/frames-dump.mjs"), slug, d, ",".join(map(str, fr)), "--scale", "0.5"], check=True, cwd=ROOT, stdout=subprocess.DEVNULL)
def lum(rgb):
    c = np.asarray(rgb, float) / 255.0; c = np.where(c <= 0.03928, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]
def hsv(a):
    a = a.astype(float) / 255.0; mx = a.max(-1); mn = a.min(-1); dl = mx - mn + 1e-9
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, (g - b) / dl % 6, np.where(mx == g, (b - r) / dl + 2, (r - g) / dl + 4)) * 60
    s = np.where(mx > 0, dl / (mx + 1e-9), 0); return h, s, mx
bad = 0
for c in spec["checks"]:
    p = os.path.join(d, f"f{c['f']:04d}.png")
    if not os.path.exists(p): print(f"✖ {c['name']}：找不到 {p}（先 --render 或給 --dir）"); bad += 1; continue
    im = Image.open(p).convert("RGB")
    if im.width != 540: im = im.resize((540, 960))
    x0, y0, x1, y1 = c["region"]; a = np.asarray(im)[y0:y1, x0:x1]
    h, s, v = hsv(a); h0, h1 = c["hue"]
    m = (h >= h0) & (h <= h1) & (s >= c.get("minSat", 0.25)) & (v >= c.get("minVal", 0.15))
    msg, ok = [], True
    area = int(m.sum())
    if "minArea" in c:
        ok &= area >= c["minArea"]; msg.append(f"像素 {area}（下限 {c['minArea']}）")
    if "minBox" in c:
        from collections import deque
        seen = np.zeros_like(m); best = (0, 0, 0)
        ys, xs = np.nonzero(m)
        for sy, sx in zip(ys, xs):
            if seen[sy, sx]: continue
            q = deque([(sy, sx)]); seen[sy, sx] = True; ya = yb = sy; xa = xb = sx; n = 0
            while q:
                yy, xx = q.popleft(); n += 1; ya, yb, xa, xb = min(ya, yy), max(yb, yy), min(xa, xx), max(xb, xx)
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
                    ny, nx = yy + dy, xx + dx
                    if 0 <= ny < m.shape[0] and 0 <= nx < m.shape[1] and m[ny, nx] and not seen[ny, nx]: seen[ny, nx] = True; q.append((ny, nx))
            if n > best[0]: best = (n, xb - xa + 1, yb - ya + 1)
        bw, bh = c["minBox"]; ok &= best[1] >= bw and best[2] >= bh; msg.append(f"最大塊 {best[1]}×{best[2]}px（下限 {bw}×{bh}）")
    if "lanes" in c:
        col = m.mean(0) >= 0.25
        for lx0, lx1, need in c["lanes"]:
            seg = col[lx0 - x0:lx1 - x0]; n = int(np.sum(seg[1:] & ~seg[:-1]) + (1 if len(seg) and seg[0] else 0))
            ok &= n >= need; msg.append(f"x{lx0}–{lx1} 線 {n} 條（下限 {need}）")
    if "minContrast" in c and area > 0:
        fg = a[m].mean(0); bgp = a[~m]; bg = np.median(bgp, 0) if len(bgp) else np.array([255, 255, 255])
        L1, L2 = sorted([float(lum(fg)), float(lum(bg))], reverse=True); cr = (L1 + 0.05) / (L2 + 0.05)
        ok &= cr >= c["minContrast"]; msg.append(f"對比 {cr:.2f}:1（下限 {c['minContrast']}）")
    elif "minContrast" in c: ok = False; msg.append("找不到該色像素")
    print(f"{'✔' if ok else '✖'} {c['name']}（第 {c['f']} 幀）：" + "、".join(msg)); bad += 0 if ok else 1
print(f"{'✖' if bad else '✔'} 可見度檢查 {slug}：{bad} 項不合格")
sys.exit(1 if bad else 0)
