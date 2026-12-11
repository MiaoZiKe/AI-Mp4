"""tech-asm 腳本產生器：python3 videos/tech-asm/genscript.py → script.json＋_tts.txt（自動先跑 gen-model.mjs 產 model.json）
科技透明圈 設備大廠-6「ASM 先藝科技：原子層沉積」。框架照 videos/tech-type-mcu（分段：seg/ab.py s1–s4、cd.py s5–s8、ef.py s9–s12＋片尾卡 s13）。
★ 主檔只負責：匯入三段 → 組裝 → 檢查 → 寫檔。三位製作不改本檔、不改 seg/kit.py；各改自己的段檔。
念稿單一來源：script.md（一字不改，主檔逐幕比對）。片尾兩版：環境變數 ASM_END=A（預設，預告下一集驅動晶片）｜B（不預告、邀留言），只換 s12 念稿與片尾卡。
步調（Andy 12-11 對 T-3／T-4 認可，同 tech-type-mcu v2）：整篇 atempo 1.05、每幕念完停 0.7 秒換幕（換幕後 0.15 秒開口）；
  無聲估算字速 TECH_SPEED（run-v2.sh 帶 4.83）＋TECH_HOLD（0.7）。"""
import json, re, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "tech-asm"
ASM_END = os.environ.get("ASM_END", "A").upper()
assert ASM_END in ("A", "B"), ("ASM_END 只能 A 或 B", ASM_END)
subprocess.run(["node", os.path.join(HERE, "gen-model.mjs")], check=True)
sys.path.insert(0, os.path.join(HERE, "seg"))
import kit
from kit import VIS, T0, FAR, END, MODEL, hid, ALL_LAYERS
HOLD_SEC = float(os.environ.get("TECH_HOLD", "1.0"))
SPEED = float(os.environ.get("TECH_SPEED", "4.60"))

# ── 匯入三段（順序＝段落順序）；同時記下每段加進 VIS 的範圍，越界檢查用 ──
SEGS = []
for name in ["ab", "cd", "ef"]:
    n0 = len(VIS); mod = __import__(name); SEGS.append((mod, n0, len(VIS)))
S = [r for m, _, _ in SEGS for r in m.ROWS]
assert [r[0] for r in S] == [f"s{i + 1}" for i in range(len(S))], ("幕號要從 s1 連號", [r[0] for r in S])
assert END == f"s{len(S) + 1}", ("片尾卡幕號", END, len(S))

# ── 越界檢查（不過就停）：各段只能動自己的幕、自己的前綴 ──
errs, seen_pre = [], {}
for m, a, b in SEGS:
    own_s = {r[0] for r in m.ROWS} | ({END} if hasattr(m, "END_SCENE") else set())
    ok = lambda i: any(re.match(rf"^{p}[A-Z0-9]", i) for p in m.PREFIX)
    for p in m.PREFIX:
        if p in seen_pre: errs.append(f"前綴 {p} 同時被 {seen_pre[p]}、{m.SEG} 使用")
        seen_pre[p] = m.SEG
    for sid, pr in m.P.items():
        if sid not in own_s: errs.append(f"[{m.SEG}] 改到別段的幕 {sid}")
        for r in pr.get("run", []):
            if not ok(r["id"]): errs.append(f"[{m.SEG}] {sid} 動作 {r['id']} 不是本段前綴")
        for l in pr.get("labels", []):
            if not ok(l["part"]): errs.append(f"[{m.SEG}] {sid} 標籤錨點 {l['part']} 不是本段前綴")
        for o in pr.get("overlay", []):
            if o.get("type") == "section" and not str(o.get("kind", "")).startswith(f"as-{m.SEG}-"): errs.append(f"[{m.SEG}] {sid} 2D 卡 kind {o.get('kind')} 要以 as-{m.SEG}- 開頭")
    for k in m.STA:
        if k not in m.PREFIX: errs.append(f"[{m.SEG}] STA 前綴 {k} 不是本段的")
    for v in VIS[a:b]:
        if not ok(v["layer"]): errs.append(f"[{m.SEG}] 位移／顯隱的層 {v['layer']} 不是本段前綴")
if errs: sys.exit("✖ genscript 越界檢查不過：\n  " + "\n  ".join(errs))

SUBST = json.load(open(os.path.join(HERE, "..", "..", "scripts", "three", "tts-subst.json")))["subst"]
# 英文縮寫拆字母念（念稿已寫 A S M；保險）
TTS_EXTRA = [("ASM", "A S M")]
def tts_of(nar):
    t = nar
    for a, b in TTS_EXTRA: t = t.replace(a, b)
    for r in SUBST: t = t.replace(r["from"], r["to"])
    return t
BAN = ["大廠", "龍頭", "最大", "冠軍", "第一名", "市占", "排名", "倍", "最省電", "更省電", "%", "％"]
scenes = []
for i, (sid, beat, nar, zh, en, cues, kws, src, head, _lv) in enumerate(S):
    assert len(zh) == len(en), (sid, len(zh), len(en))
    for z in zh: assert len(re.sub(r"[ ，。？；：「」、]", "", z)) <= 11, (sid, z)
    for z in zh[:-1]: assert len(re.sub(r"[ ，。？；：「」、]", "", z)) >= 3, ("字幕短語 <3 字", sid, z)
    assert re.sub(r"[ ，。？；：、「」]", "", "".join(zh)) == re.sub(r"[ ，。？；：、「」]", "", nar), ("字幕≠念稿", sid)
    for c in cues: assert c[1] in nar and c[1].replace(" ", "") in "".join(zh).replace(" ", ""), (sid, c)
    assert len({c[0] for c in cues}) == len(cues), ("cue id 重複", sid)
    for b in BAN: assert b not in nar and b not in "".join(zh), ("禁用字", sid, b)
    nch = len(re.sub(r"[，。？！、；：「」\s]", "", nar))
    dur = round(head + nch / SPEED + HOLD_SEC, 2)
    sc = {"id": sid, "beat": beat, "para": i + 1, "narration": nar, "tts": tts_of(nar),
          "subtitle": {"zh": "\n".join(z.replace("、", " ") for z in zh), "en": " | ".join(en)},
          "keywords": kws, "cues": [dict({"id": a, "text": b}, **({"hl": True} if "hl" in f.split("+") else {}), **({"co": True} if "co" in f.split("+") else {})) for a, b, f in cues],
          "component": "ThreeScene", "sources": src, "props": {}, "durationSec": dur, "holdSec": HOLD_SEC}
    if head > 0: sc["headSec"] = head
    if i < len(S) - 1: sc["pauseAfter"] = HOLD_SEC
    scenes.append(sc)
md = open(os.path.join(HERE, "script.md")).read()
for s in scenes: assert s["narration"] in md, ("念稿和 script.md 不一致", s["id"])
EF = SEGS[2][0]
for b in BAN + ["下一集", "接著看"]: assert all(b not in t for t in EF.TRAIL), ("片尾禁用字", b)
scenes.append(EF.END_SCENE)

# ── 站別時間窗：各段 STA 合併；某前綴的所有層在窗外隱藏（hid 漸變 1 幀）；空窗＝全片藏 ──
STA = {k: v for m, _, _ in SEGS for k, v in m.STA.items()}
for pre, wins in STA.items():
    for l in ALL_LAYERS:
        if re.match(rf"^{pre}[A-Z0-9]", l):
            if not wins: VIS.append(hid(l, T0, FAR, 1)); continue
            prev = T0
            for a_, b_ in wins:
                if a_ != T0: VIS.append(hid(l, prev, a_, 1))
                prev = b_
            if prev != FAR: VIS.append(hid(l, prev, FAR, 1))
P = {k: v for m, _, _ in SEGS for k, v in m.P.items()}
for sc in scenes:
    if sc["id"] in P: sc["props"].update(P[sc["id"]])
scenes[0]["props"]["shift"] = VIS
lv = lambda i, l: {"id": i, "label": l, "en": "", "field": "3 m", "ruler": "1 m", "art": "none", "readout": False, "note": ""}   # 左上小標只留中文（34px）
levels = [lv(r[1], r[9]) for r in S] + [lv("end", EF.END_LEVEL)]
levels[0]["handoff3D"] = True
series = {"episode": 6, "prev": {"title": "科磊 KLA", "mention": "上一集"}}
if ASM_END == "A": series["next"] = {"title": "驅動晶片"}
out = {"slug": SLUG, "title": "設備大廠-6：ASM 先藝科技，原子層沉積（科技透明圈）", "asOf": "2026/12/11", "stage": "three", "styleVersion": 3,
       "series": series, "end": ASM_END,
       "_開場": "設備五大（ASML、應用材料、科林、東京威力、科磊）之後第 6 間；s1 接「五大」且是問句、3 秒內念完（hook-gate）",
       "channel": {"name": "科技透明圈", "tag": "設備大廠：ASM", "slogan": "一支講透一件事"}, "hudSkin": "light", "sourceFollowsCaption": True,
       "voice": {"voiceName": "Iapetus", "model": "gemini-2.5-flash-preview-tts", "mode": "take", "profile": "tech-b", "_說明": "本檔只做無聲預覽，配音由上級處理，不送任何 TTS 請求；atempo 1.05、念完停 0.7 秒（pace v9q）"},
       "hud": {"levels": levels, "theme": "dark", "schematic": {"text": "", "zh": "示意圖，非實物比例"}, "maxLabels": 4, "smallPx": 30, "crosshair": False, "layout": "fill", "scanBand": 0.3, "scanLines": 0.3},
       "cover": {"title": ["還有誰", "主打原子層？"], "sub": "", "frame": 20}, "sample": False, "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "script.json"), "w"), ensure_ascii=False, indent=1)

bad = []
for s in scenes:
    t = s.get("tts") or ""
    for r in SUBST:
        if r["from"] in t: bad.append((s["id"], r["from"]))
    if re.search(r"[0-9a-z]|[A-Z]{2}", t): bad.append((s["id"], "數字或英文（大寫字母要拆開念）"))
n = sum(len(re.sub(r"[，。？！、；：「」\s]", "", s.get("narration") or "")) for s in scenes)
tot = sum(s["durationSec"] for s in scenes)
print(f"念稿字數 {n}｜替身字問題 {bad}｜無聲估計片長 {tot:.1f} 秒（原速 {SPEED} 字／秒、念完停 {HOLD_SEC} 秒、含片尾卡）")
FAIL = []
_tlp = os.path.join(HERE, "timeline.json")
if os.path.exists(_tlp):
    _tl = {x["id"]: x for x in json.load(open(_tlp))["scenes"]}
    def fr(sid, a):
        if ":" in a: sid, a = a.split(":")
        m = re.match(r"([A-Za-z0-9_]+?)([+-]\d+)*$", a); c = m.group(1); o = sum(int(x) for x in re.findall(r"[+-]\d+", a[len(c):])); t = _tl[sid]
        b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["voiceEndFrame"]}.get(c)   # engine 的 end＝念完那一幀（voiceEndFrame），不是幕尾
        return (b if b is not None else next(x["frame"] for x in t["cues"] if x["id"] == c)) + o
    short = [(sc["id"], l["text"], fr(sc["id"], l["until"]) - fr(sc["id"], l["at"])) for sc in scenes for l in sc["props"].get("labels", [])]
    S60 = [x for x in short if x[2] < 60]   # 12-11 Andy 步調：標籤實際播放 <60 幀（2.0 秒）＝error
    print("標籤 <60 幀：", S60, "  ✖" if S60 else ""); FAIL += S60
    for sc in scenes:
        if len(sc["props"].get("labels", [])) > 2: print("✖ 標籤 >2 張：", sc["id"]); FAIL.append((sc["id"], "每幕 >2 張"))
    longl = [(sc["id"], l["text"]) for sc in scenes for l in sc["props"].get("labels", []) if len(re.sub(r"[ ，。？；：、「」＋＝（）()]", "", l["text"])) > 8]
    print("標籤 >8 字：", longl, "  ✖" if longl else ""); FAIL += longl
    for sc in scenes:   # 同一幕標籤不得同時出現（一次一張）
        ls = sorted((fr(sc["id"], l["at"]), fr(sc["id"], l["until"]), l["text"]) for l in sc["props"].get("labels", []))
        for (a1, b1, t1), (a2, b2, t2) in zip(ls, ls[1:]):
            if a2 < b1: print("✖ 標籤重疊：", sc["id"], t1, t2); FAIL.append((sc["id"], "標籤重疊"))
    for sc in scenes:
        t = _tl[sc["id"]]; print(f"{sc['id']}：{t['startFrame']}–{t['startFrame'] + t['durationFrames']} 幀（{t['startFrame'] / 30:.2f}–{(t['startFrame'] + t['durationFrames']) / 30:.2f} 秒）cues " + " ".join(f"{c['id']}@{c['frame']}" for c in t["cues"]))
    # 公司卡（第 40 條）：念到公司名到卡片收起 ≥2.0 秒；卡片完整顯示 ≥1.2×家數＋1.5 秒（最少 3.5）；念完最後一家到換幕 ≥1.0 秒；卡片期間不換鏡（kind 以 -co 結尾）
    for sc in scenes:
        co = [c for c in sc["cues"] if c.get("co")]
        if not co: continue
        t = _tl[sc["id"]]; end = t["startFrame"] + t["durationFrames"]
        ovs = [o for o in sc["props"].get("overlay", []) if str(o.get("kind", "")).endswith("-co")]
        if not ovs: print(f"✖ 公司卡 {sc['id']}：有 co cue 但沒有 kind 以 -co 結尾的 2D 卡"); FAIL.append((sc["id"], "沒有公司卡")); continue
        ov = ovs[0]; oa, ob = fr(sc["id"], ov["at"]), fr(sc["id"], ov["until"])
        first, last = min(fr(sc["id"], c["id"]) for c in co), max(fr(sc["id"], c["id"]) for c in co)
        keys = [fr(sc["id"], o["at"]) for o in sc["props"].get("shot", [])]
        badk = [k for k in keys if first - 2 < k < ob]
        okc = (ob - oa) / 30 >= max(3.5, 1.2 * len(co) + 1.5) and all((ob - fr(sc["id"], c["id"])) / 30 >= 2.0 for c in co) and (end - last) / 30 >= 1.0 and not badk
        print(f"公司卡 {sc['id']}：卡片 {oa}–{ob}（{(ob - oa) / 30:.2f} 秒，需 ≥{max(3.5, 1.2 * len(co) + 1.5):.1f}）；" + "、".join(f"{c['text']} {fr(sc['id'], c['id'])}→{ob}（{(ob - fr(sc['id'], c['id'])) / 30:.2f} 秒）" for c in co)
              + f"；念完最後一家到換幕 {(end - last) / 30:.2f} 秒；卡片期間換鏡 {badk or '無'}" + ("" if okc else "  ✖"))
        if not okc: FAIL.append((sc["id"], "公司卡"))
    tl_end = max(x["startFrame"] + x["durationFrames"] for x in _tl.values())
    print(f"時間軸總長 {tl_end / 30:.2f} 秒")
open(os.path.join(HERE, "_tts.txt"), "w").write("\n\n".join(s["tts"] for s in scenes if s.get("tts")))
if FAIL: sys.exit(f"✖ genscript 檢查不過：{FAIL}")
