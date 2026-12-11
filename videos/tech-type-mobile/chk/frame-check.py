"""python3 videos/tech-type-mobile/chk/frame-check.py <抽幀資料夾> [--slug tech-type-mobile]：抽幀自動檢查（#153：B、C 兩段資料點太小、C 段空過場與裁邊被退）。
  ① 資料脈衝點直徑 <20px → error。以審查用的抽幀（540 寬）量：可見直徑≈投影直徑×0.29。投影直徑＝size×3 用引擎同一份投影算（chk/label-probe.mjs）；
     0.29 由 C 段第 1 輪 f575 校正：size 0.24 的點投影 52px，審查量到約 15px
  ② 大片空場：舞台區（y 330–1440）內和背景色（最多的顏色）差不到 18 的像素 >60% → error（主體太小或空過場）
  ③ 裁邊：主素材框（layout-check 同一份 modelRect）左緣 ≤0 或右緣 ≥1080 → error（主體貼齊左右邊被裁）
結束碼：有 error＝1。"""
import glob, json, os, re, subprocess, sys, tempfile
from PIL import Image
a = sys.argv[1:]; src = a[0]; slug = a[a.index("--slug") + 1] if "--slug" in a else "tech-type-mobile"
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, "..", "..", slug)
fs = sorted((int(re.search(r"f(\d+)\.(png|jpg)$", p).group(1)), p) for p in glob.glob(os.path.join(src, "f*.png")) + glob.glob(os.path.join(src, "f*.jpg")))
sc = json.load(open(os.path.join(D, "script.json"))); tl = {x["id"]: x for x in json.load(open(os.path.join(D, "timeline.json")))["scenes"]}
model = json.load(open(os.path.join(D, "model.json")))
def fr(own, spec):
    m = re.match(r"^(?:(s\d+):)?([a-z0-9]+?)([+-]\d+)?$", spec); sid, c, o = m.group(1) or own, m.group(2), int(m.group(3) or 0); t = tl[sid]
    b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t.get("voiceEndFrame"), "exit": t.get("exit")}.get(c)
    if b is None: b = next(x["frame"] for x in t["cues"] if x["id"] == c)
    return b + o
runs = []
for s in sc["scenes"]:
    for r in (s.get("props") or {}).get("run", []):
        d = model["actions"].get(r["id"], {})
        if d.get("type") == "flow" and d.get("shape", "dot") == "dot": runs.append((fr(s["id"], r["at"]), fr(s["id"], r["until"]) if r.get("until") else 10**6, r["id"]))
frames = [f for f, _ in fs]; flows = [[f, i] for f in frames for a0, u0, i in runs if a0 + 6 <= f < u0]
tf = tempfile.NamedTemporaryFile("w", suffix=".json", delete=False); json.dump({"frames": frames, "flows": flows}, tf); tf.close()
res = json.loads(subprocess.run(["node", os.path.join(HERE, "label-probe.mjs"), slug, tf.name], capture_output=True, text=True, check=True).stdout.strip().splitlines()[-1])
err = []
for f, i, raw in res["dots"]:
    px = round(raw * 0.29)
    if px < 20: err.append(f"f{f} 資料點 {i} 可見直徑約 {px}px（540 寬抽幀）< 20px")
for f, r in res["rects"]:
    if r and (r[0] <= 0 or r[2] >= 1080): err.append(f"f{f} 主體被裁到左右邊（主素材框 {r}）")
for f, p in fs:
    im = Image.open(p).convert("RGB"); w, h = im.size; k = h / 1920
    roi = im.crop((0, int(330 * k), w, int(1440 * k))).resize((216, 222)); px = list(roi.get_flattened_data()) if hasattr(roi, "get_flattened_data") else list(roi.getdata())
    q = {}; [q.__setitem__((c[0] // 8, c[1] // 8, c[2] // 8), q.get((c[0] // 8, c[1] // 8, c[2] // 8), 0) + 1) for c in px]
    bg = max(q, key=q.get); bc = [v * 8 + 4 for v in bg]
    near = sum(1 for c in px if abs(c[0] - bc[0]) + abs(c[1] - bc[1]) + abs(c[2] - bc[2]) < 18 * 3) / len(px)
    if near > 0.6: err.append(f"f{f} 大片空場：舞台區 {near:.0%} 是背景色")
print(f"frame-check {src}：{len(fs)} 張、資料點取樣 {len(res['dots'])} 次")
for e in err: print("  ✖", e)
print("frame-check：" + ("不通過" if err else "通過 ✓")); sys.exit(1 if err else 0)
