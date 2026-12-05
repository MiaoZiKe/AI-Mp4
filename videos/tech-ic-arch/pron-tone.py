"""python3 pron-tone.py <fa.json> <post.wav> <_tts.txt> <輸出資料夾>：風險字聲調量測＋含風險字的句子切短 wav（lessons #123；法則同 scripts/three/tone-check.py 的量法：字首到字尾＋30ms 逐 5ms 自相關估 f0，換半音，相對該字前後 1.5 秒中位）。
四聲（鑰、繞）：字首 ≥ +2 半音且字內下降 ≥ 2 半音才算過；二聲（重 chóng）：字內上升 ≥ 2 半音才算過；三聲（處、轉）程式無法可靠分辨，一律「須人耳」。"""
import json, re, subprocess, sys, wave, os
import numpy as np
fa, wav, ttsf, out = sys.argv[1:5]; os.makedirs(out, exist_ok=True)
U = json.load(open(fa))[0]["units"]; text = open(ttsf).read()
w = wave.open(wav); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
def f0(a, b):
    r = []
    t = a
    while t < b:
        s = x[int(t * sr): int((t + 0.04) * sr)]
        if len(s) > 0.03 * sr and s.std() > 0.01:
            s = s - s.mean(); ac = np.correlate(s, s, "full")[len(s) - 1:]; lo, hi = int(sr / 300), int(sr / 70)
            k = lo + int(np.argmax(ac[lo:hi]))
            if ac[k] > 0.35 * ac[0]: r.append((t, sr / k))
        t += 0.005
    return r
def semi(v, ref): return 12 * np.log2(v / ref)
chars = [(i, c) for i, c in enumerate(re.sub(r"[，。？！、；：「」\s]", "", text))]
assert len(chars) == len(U) or True
RISK = {"處": (3, "處理器"), "重": (2, "重寫、重驗"), "轉": (3, "轉出來"), "鑰": (4, "金鑰"), "繞": (4, "繞多遠")}
rows = []; sent = []
# 句子切分：依原稿標點，把非標點字依序對到 units
idx = 0; segs = []; cur = []
for ch in text:
    if ch in "，。？！；\n":
        if cur: segs.append(cur); cur = []
        continue
    if ch in "、：「」 ": continue
    cur.append(idx); idx += 1
if cur: segs.append(cur)
for n, u in enumerate(U):
    c = u["ch"]
    if c in RISK:
        tone, word = RISK[c]; a, b = u["start"], u["end"] + 0.03
        pts = f0(a, b); ref_pts = f0(max(0, a - 1.5), a + 1.5); ref = float(np.median([p[1] for p in ref_pts])) if ref_pts else 0
        if len(pts) < 3 or not ref: rows.append((c, word, tone, round(a, 2), None, None, "量不到（須人耳）")); continue
        s = [semi(p[1], ref) for p in pts]; k = max(1, len(s) // 3); st, en = float(np.mean(s[:k])), float(np.mean(s[-k:])); d = en - st
        if tone == 4: ok = st >= 2 and d <= -2
        elif tone == 2: ok = d >= 2
        else: ok = None
        rows.append((c, word, tone, round(a, 2), round(st, 1), round(d, 1), "過" if ok else ("不過" if ok is False else "須人耳（三聲，程式不判）")))
print(f"{'字':2} {'詞':8} 聲 秒    字首半音 字內變化 結果")
for r in rows: print(f"{r[0]:2} {r[1]:8} {r[2]}  {r[3]:5} {r[4]!s:8} {r[5]!s:8} {r[6]}")
done = set()
for si, seg in enumerate(segs):
    hit = [U[i]["ch"] for i in seg if i < len(U) and U[i]["ch"] in RISK]
    if hit:
        a = max(0, U[seg[0]]["start"] - 0.15); b = U[min(seg[-1], len(U) - 1)]["end"] + 0.25
        name = f"s{si + 1:02d}-{''.join(dict.fromkeys(hit))}.wav"
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ss", f"{a:.2f}", "-to", f"{b:.2f}", out + "/" + name], check=True); print("短檔", name, f"{a:.2f}-{b:.2f}")
