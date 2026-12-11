"""python3 videos/tech-type-mobile/chk/label-check.py [slug]：標籤自動檢查（#153：A 段兩位審查都點到「兩張標籤同時出現、蓋到右下示意註記」→ 寫成關卡）。
讀 videos/<slug>/script.json 各幕 props.labels 與 timeline.json（cue 幀號），檢查：
  1. 同一時刻 >1 張標籤（一次一張；含引擎退場淡出 6 幀）→ error
  2. 標籤顯示 <1.5 秒（45 幀）→ error
  3. 標籤框與右下「示意圖」註記、字幕卡相交 → error（框＝xy 為中心，寬高照 hudLayout.labelSize 的估法；沒給 xy 的只警告「位置由版面自動決定」）
  4.（B 段第 1 輪退件後加）標籤顯示期間每 6 幀用 3D 投影量一次（chk/label-probe.mjs，引擎同一份 stateAt／projectPoint）：
     目標零件（錨點所在層）要在畫面內、不透明度 ≥0.5、沒在移動（拆開／組回中）、錨點（引線端點）要落在舞台內（y 330–1440）與該層投影框內、
     從錨點往鏡頭的射線不能先打到別層（不透明度 ≥0.35 的層）→ 任一不符就 error
結束碼：有 error＝1。時間解析與引擎（engine.ts at()）一致：start／voice／end（＝念完）／exit／cue id，可帶 ±幀、可寫「sN:」指定別幕。"""
import json, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
slug = sys.argv[1] if len(sys.argv) > 1 else "tech-type-mobile"
D = os.path.join(ROOT, "videos", slug)
sc = json.load(open(os.path.join(D, "script.json")))
tl = {x["id"]: x for x in json.load(open(os.path.join(D, "timeline.json")))["scenes"]}
MIN_F = 45
NOTE = (870, 1350, 1050, 1440)      # 右下「示意圖，非實物比例」註記（1080×1920 實測：f81 抽幀）
SUB = (64, 1450, 1016, 1700)        # 字幕卡
def fr(own, spec):
    m = re.match(r"^(?:(s\d+):)?([a-z0-9]+?)([+-]\d+)?$", spec)
    sid, c, o = m.group(1) or own, m.group(2), int(m.group(3) or 0); t = tl[sid]
    b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t.get("voiceEndFrame"), "exit": t.get("exit")}.get(c)
    if b is None: b = next(x["frame"] for x in t["cues"] if x["id"] == c)
    return b + o
def tw(t, px, sp=0.04):
    return sum((1 if re.match(r"[⺀-￿]", ch) else 0.3 if ch == " " else 0.6) * px + sp * px for ch in t)
def box(l):
    w = max(tw(l["text"], 52), tw(l.get("en", ""), 28, 0.06)) + 50; h = 52 * 1.25 + (28 * 1.3 if l.get("en") else 0) + 22
    x, y = l["xy"]; return (x - w / 2, y - h / 2, x + w / 2, y + h / 2)
hit = lambda a, b: a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]
labs, err, warn = [], [], []
for s in sc["scenes"]:
    for l in (s.get("props") or {}).get("labels", []):
        a, u = fr(s["id"], l["at"]), fr(s["id"], l["until"]); labs.append((s["id"], l, a, u))
        if u - a < MIN_F: err.append(f"{s['id']}「{l['text']}」顯示 {u - a} 幀（{(u - a) / 30:.2f} 秒）< 1.5 秒")
        if "xy" in l:
            r = box(l)
            if hit(r, NOTE): err.append(f"{s['id']}「{l['text']}」框 {tuple(round(v) for v in r)} 蓋到右下示意註記")
            if hit(r, SUB): err.append(f"{s['id']}「{l['text']}」框 {tuple(round(v) for v in r)} 壓到字幕卡")
        else: warn.append(f"{s['id']}「{l['text']}」沒給 xy（位置由版面自動決定，請看抽幀）")
import subprocess, tempfile
reqs = [{"part": l["part"], "frames": list(range(a, u + 1, 6)) + ([u] if (u - a) % 6 else [])} for _, l, a, u in labs]
tf = tempfile.NamedTemporaryFile("w", suffix=".json", delete=False); json.dump(reqs, tf); tf.close()
res = json.loads(subprocess.run(["node", os.path.join(os.path.dirname(os.path.abspath(__file__)), "label-probe.mjs"), slug, tf.name], capture_output=True, text=True, check=True).stdout.strip().splitlines()[-1])
for (sid, l, a, u), rows in zip(labs, res):
    bad = {}
    for r in rows:
        x0, y0, x1, y1 = r["rect"]; why = []
        if not (0 <= r["x"] <= 1080 and 330 <= r["y"] <= 1440): why.append(f"引線端點 ({r['x']},{r['y']}) 在舞台外")
        if not (x0 - 4 <= r["x"] <= x1 + 4 and y0 - 4 <= r["y"] <= y1 + 4): why.append("引線端點不在目標零件投影框內")
        if r["opacity"] < 0.5: why.append(f"目標零件半透明／隱藏（{r['opacity']:.2f}）")
        if r["moving"]: why.append("目標零件正在移動（拆開／組回中）")
        if r["occ"]: why.append("被 " + "、".join(r["occ"]) + " 擋住")
        for w in why: bad.setdefault(w, []).append(r["f"])
    for w, fs_ in bad.items(): err.append(f"{sid}「{l['text']}」（錨點 {l['part']}）{w}：第 {fs_[0]}–{fs_[-1]} 幀（{len(fs_)} 次取樣）")
labs.sort(key=lambda x: x[2])
for i, (sa, la, a1, u1) in enumerate(labs):
    for sb, lb, a2, u2 in labs[i + 1:]:
        if a2 < u1 + 6: err.append(f"{sa}「{la['text']}」({a1}–{u1}) 與 {sb}「{lb['text']}」({a2}–{u2}) 同時出現（一次一張）")
print(f"label-check {slug}：{len(labs)} 張標籤")
for sid, l, a, u in labs: print(f"  {sid} {a:>5}–{u:<5} {(u - a) / 30:4.2f} 秒  {l['text']}")
for w in warn: print("  ⚠", w)
for e in err: print("  ✖", e)
print("label-check：" + ("不通過" if err else "通過 ✓")); sys.exit(1 if err else 0)
