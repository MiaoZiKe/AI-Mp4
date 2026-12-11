"""python3 videos/tech-type-mobile/chk/frame-check.py <抽幀資料夾> [--slug tech-type-mobile]：抽幀自動檢查（#153：B、C 兩段資料點太小、C 段空過場與裁邊被退）。
  ① 資料脈衝點直徑 <20px → error。以審查用的抽幀（540 寬）量：可見直徑≈投影直徑×0.29。投影直徑＝size×3 用引擎同一份投影算（chk/label-probe.mjs）；
     0.29 由 C 段第 1 輪 f575 校正：size 0.24 的點投影 52px，審查量到約 15px
  ② 大片空場：舞台區（y 330–1440）內和背景色（最多的顏色）差不到 18 的像素 >60% → error（主體太小或空過場）
  ③ 裁邊：主素材框（layout-check 同一份 modelRect）左緣 ≤0 或右緣 ≥1080 → error（主體貼齊左右邊被裁）
  ④（D 段退件後加）移動中的小元素（任務方塊、飛行圖示等，正在位移的層）：投影框短邊換算到 540 寬抽幀 <20px → error
  ⑥（E 段退件後加，C／D／E 連三段「主體太小、上方大片空白」）：舞台區 y 330–1250 裡主體外框（大張 2D 圖卡期間用圖卡外框；
     F 段退件後改成只量有內容的零件，排除 model.layers[].shell 標記的外殼／底板層與背景層）
     上緣離舞台頂 >25%（230px）或面積 <45% 舞台 → error
  ⑦（F 段退件後加）外殼層（model.layers[].shell）裡面：內縮 8% 後，最多的單一顏色（外殼背板色）佔 >55% → error（外殼大半是空的，內容只擠在一角）
  ⑧（F 段連兩輪被退後加）動態元素（波前最外圈、資料點、移動中的層）的投影外框：超出左右安全邊距（x<64 或 >1016）、
     進到標題列（y<310），或碰到左下／右下角框（x<130 或 >950 且 y 1360–1440）→ error
  ⑤（D 段退件後加）晶粒上的流動終點：任務方塊路徑（model info.D.PATH）與 dDie 層的 flow 路徑，
     終點要落在某個區塊（dDie 裡 id 以 Base 結尾的零件）上；任務方塊的終點區塊在這一幕要有 pulse 讓它亮起；
     路徑中段不能穿過起點區塊、終點區塊、共用快取（SLC）以外的區塊 → error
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
wruns = []
for s_ in sc["scenes"]:
    for r in (s_.get("props") or {}).get("run", []):
        if model["actions"].get(r["id"], {}).get("type") == "wave": wruns.append((fr(s_["id"], r["at"]), fr(s_["id"], r["until"]) if r.get("until") else 10**6, r["id"]))
waves = [[f, i] for f in frames for a0, u0, i in wruns if a0 + 6 <= f < u0]
tf = tempfile.NamedTemporaryFile("w", suffix=".json", delete=False); json.dump({"frames": frames, "flows": flows, "waves": waves}, tf); tf.close()
res = json.loads(subprocess.run(["node", os.path.join(HERE, "label-probe.mjs"), slug, tf.name], capture_output=True, text=True, check=True).stdout.strip().splitlines()[-1])
err = []
for f, i, raw in res["dots"]:
    px = round(raw * 0.29)
    if px < 20: err.append(f"f{f} 資料點 {i} 可見直徑約 {px}px（540 寬抽幀）< 20px")
for f, r in res["rects"]:
    if r and (r[0] <= 0 or r[2] >= 1080): err.append(f"f{f} 主體被裁到左右邊（主素材框 {r}）")
for f, lst in res.get("moving", []):
    for lid, w, h in lst:
        if min(w, h) * 0.5 < 20 and max(w, h) < 900: err.append(f"f{f} 移動中的 {lid} 只有約 {round(min(w, h) * 0.5)}px（540 寬抽幀）< 20px")
# ⑧ 動態元素超出安全邊距
def outside(x0, y0, x1, y1):
    why = []
    if x0 < 64 or x1 > 1016: why.append("超出左右安全邊距")
    if y0 < 310: why.append("進到標題列")
    if (x0 < 130 or x1 > 950) and y1 > 1360 and y0 < 1440: why.append("碰到下方角框")
    return why
for f, wid, x0, y0, x1, y1 in res.get("wavebox", []):
    w = outside(x0, y0, x1, y1)
    if w: err.append(f"f{f} 波前 {wid} 最外圈 ({x0},{y0},{x1},{y1}) " + "、".join(w))
# ⑤ 流動終點／穿越檢查（晶粒站）
zones = {q["id"][:-4]: (q["pos"][0] - q["size"][0] / 2, q["pos"][0] + q["size"][0] / 2, q["pos"][2] - q["size"][2] / 2, q["pos"][2] + q["size"][2] / 2) for q in model["parts"] if q["layer"] == "dDie" and q["id"].endswith("Base")}
DXm = model["info"]["D"]["X"]
def zone_at(x, z):
    for k_, (x0, x1, z0, z1) in zones.items():
        if x0 <= x <= x1 and z0 <= z <= z1: return k_
    return None
lit_by_scene = {}
for s in sc["scenes"]:
    for r in (s.get("props") or {}).get("run", []):
        d = model["actions"].get(r["id"], {})
        if d.get("type") == "pulse": lit_by_scene.setdefault(s["id"], set()).update(d.get("parts", []))
paths = [(k_, [(DXm + x, z) for x, z in v]) for k_, v in model["info"]["D"].get("PATH", {}).items()]
paths += [(k_, [(p[0], p[2]) for p in d["path"]]) for k_, d in model["actions"].items() if d.get("type") == "flow" and d.get("layer") == "dDie" and all(isinstance(p, list) for p in d["path"])]
used = {r["id"]: s["id"] for s in sc["scenes"] for r in (s.get("props") or {}).get("run", [])}
for s in sc["scenes"]:
    for v in (s.get("props") or {}).get("shift", []):
        if v.get("layer") in model["info"]["D"].get("PATH", {}) and ("dx" in v or "dz" in v): used.setdefault(v["layer"], v["at"].split(":")[0] if ":" in v["at"] else s["id"])
for k_, pts in paths:
    if k_ not in used: continue
    sid = used[k_]; z0n, z1n = zone_at(*pts[0]), zone_at(*pts[-1])
    if not z1n: err.append(f"{k_} 終點 ({pts[-1][0] - DXm:.2f},{pts[-1][1]:.2f}) 不在任何區塊上")
    elif k_ in model["info"]["D"].get("PATH", {}) and not any(pid.startswith(z1n) for pid in lit_by_scene.get(sid, set())): err.append(f"{k_} 終點在 {z1n}，但 {sid} 沒有讓它亮起")
    for (xa, za), (xb, zb) in zip(pts, pts[1:]):
        L = max(abs(xb - xa), abs(zb - za)); n = max(2, int(L / 0.1))
        for t in range(1, n):
            x, z = xa + (xb - xa) * t / n, za + (zb - za) * t / n; zn = zone_at(x, z)
            if zn and zn not in (z0n, z1n, "dSlc"): err.append(f"{k_} 路徑穿過 {zn}（約 x {x - DXm:.1f}, z {z:.1f}）"); break
        else: continue
        break
# 大張 2D 圖卡（section，面積 ≥ 舞台 40%）出現期間，內容就是那張卡（電路圖這類白底線稿），② 空場不判；①③④⑤ 照判
bigcards = []
for s_ in sc["scenes"]:
    for o in (s_.get("props") or {}).get("overlay", []):
        if o.get("type") == "section" and o.get("w", 0) * o.get("h", 0) >= 0.4 * 1080 * 1110:
            bigcards.append((fr(s_["id"], o["at"]), fr(s_["id"], o["until"])))
ST0, ST1 = 330, 1250
cardrect = {}
for s_ in sc["scenes"]:
    for o in (s_.get("props") or {}).get("overlay", []):
        if o.get("type") == "section" and o.get("w", 0) * o.get("h", 0) >= 0.4 * 1080 * 1110:
            cardrect[(fr(s_["id"], o["at"]), fr(s_["id"], o["until"]))] = [o["x"], o["y"], o["x"] + o["w"], o["y"] + o["h"]]
for f, r in res.get("crects", res["rects"]):   # ⑥ 用「有內容的零件」外框（排除 shell／背景層）
    cr = next((v for (a0, u0), v in cardrect.items() if a0 <= f < u0), None)
    r = cr or r
    if not r: continue
    x0, y0, x1, y1 = max(0, r[0]), max(ST0, r[1]), min(1080, r[2]), min(ST1, r[3])
    if y1 <= y0: err.append(f"f{f} 舞台區沒有主體"); continue
    top = (y0 - ST0) / (ST1 - ST0); area = (x1 - x0) * (y1 - y0) / (1080 * (ST1 - ST0))
    if top > 0.25: err.append(f"f{f} 主體上緣離舞台頂 {top:.0%}（>25%，上方大片空白）")
    if area < 0.45: err.append(f"f{f} 主體只佔舞台 {area:.0%}（<45%）")
shells = dict((f, lst) for f, lst in res.get("shells", []))
for f, p in fs:
    for lid, x0, y0, x1, y1 in shells.get(f, []):
        if x0 < 0 or x1 > 1080 or y1 < 330 or y0 > 1440: continue   # 外殼不在畫面裡（鏡頭在別站）就不判
        im = Image.open(p).convert("RGB"); k = im.size[1] / 1920; dx, dy = (x1 - x0) * 0.08, (y1 - y0) * 0.08
        box = tuple(int(v * k) for v in (x0 + dx, y0 + dy, x1 - dx, y1 - dy))
        if box[2] - box[0] < 8 or box[3] - box[1] < 8: continue
        px = list(im.crop(box).resize((120, 120)).getdata()); q = {}
        for c in px: kk = (c[0] // 8, c[1] // 8, c[2] // 8); q[kk] = q.get(kk, 0) + 1
        share = max(q.values()) / len(px)
        if share > 0.55: err.append(f"f{f} 外殼 {lid} 裡 {share:.0%} 是同一個顏色（大半是空的）")
for f, p in fs:
    if any(a0 <= f < u0 for a0, u0 in bigcards): continue   # section 用 cut 進場（瞬間出現），進場那一幀就算
    im = Image.open(p).convert("RGB"); w, h = im.size; k = h / 1920
    roi = im.crop((0, int(330 * k), w, int(1440 * k))).resize((216, 222)); px = list(roi.get_flattened_data()) if hasattr(roi, "get_flattened_data") else list(roi.getdata())
    q = {}; [q.__setitem__((c[0] // 8, c[1] // 8, c[2] // 8), q.get((c[0] // 8, c[1] // 8, c[2] // 8), 0) + 1) for c in px]
    bg = max(q, key=q.get); bc = [v * 8 + 4 for v in bg]
    near = sum(1 for c in px if abs(c[0] - bc[0]) + abs(c[1] - bc[1]) + abs(c[2] - bc[2]) < 18 * 3) / len(px)
    if near > 0.6: err.append(f"f{f} 大片空場：舞台區 {near:.0%} 是背景色")
print(f"frame-check {src}：{len(fs)} 張、資料點取樣 {len(res['dots'])} 次")
for e in err: print("  ✖", e)
print("frame-check：" + ("不通過" if err else "通過 ✓")); sys.exit(1 if err else 0)
