"""tech-asm 爆炸時序自動檢查（審片 r1、r2 連兩輪退「s4／s5 時序對不上」→ 依規範寫成程式擋）。
用法：python3 videos/tech-asm/explode-sync-check.py   （讀 timeline.json＋seg/ab.py 的時間錨點；配音後重跑；Actions tech-checks 自動跑 *-check.py）
檢查：①組回到位（R＋JOIN）≤ s5:gasA ②每組標名 ≥60 幀 ③拆開到位後到組①亮 ≥30 幀 ④組回到位後停留到剖切轉場（SW）≥30 幀 ⑤切回反應腔不早於 s3 念完。不過就結束碼 1。"""
import json, os, re, sys, io, contextlib
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "seg"))
with contextlib.redirect_stdout(io.StringIO()):
    import ab
tl = {x["id"]: x for x in json.load(open(os.path.join(HERE, "timeline.json")))["scenes"]}
def fr(a):
    sid, a = a.split(":")
    m = re.match(r"([A-Za-z0-9]+?)([+-]\d+)*$", a); c = m.group(1); o = sum(int(x) for x in re.findall(r"[+-]\d+", a[len(c):])); t = tl[sid]
    b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["voiceEndFrame"]}.get(c)
    return (b if b is not None else next(x["frame"] for x in t["cues"] if x["id"] == c)) + o
G = [fr(g) for g in ab.G]; R = G[4]; X0, XC, SW = fr(ab.X0), fr(ab.XC), fr(ab.SW)
gasA, s3end = fr("s5:gasA"), fr("s3:end")
done, joined = X0 + ab.SPLIT, R + ab.JOIN
checks = [
 ("① 組回到位 ≤ s5:gasA", joined <= gasA, f"組回到位 {joined}、gasA {gasA}"),
 ("② 每組標名 ≥60 幀", all(G[k + 1] - G[k] >= 60 for k in range(4)), "各組 " + "／".join(str(G[k + 1] - G[k]) for k in range(4)) + " 幀"),
 ("③ 拆開到位→組① ≥30 幀", G[0] - done >= 30, f"拆開到位 {done}、組① {G[0]}（{G[0] - done} 幀）"),
 ("④ 組回停留 ≥30 幀", SW - joined >= 30, f"組回到位 {joined}→轉場 {SW}（{SW - joined} 幀）"),
 ("⑤ 切回反應腔不早於 s3 念完", XC >= s3end, f"s3 念完 {s3end}、切鏡 {XC}"),
]
bad = 0
for name, ok, msg in checks:
    print(("✔ " if ok else "✖ ") + name + "：" + msg); bad += not ok
print(f"組起點 {G[:4]}、念稿 cue top／heat／src／vac＝" + "／".join(str(fr(f"s4:{c}")) for c in ("top", "heat", "src", "vac")))
sys.exit(1 if bad else 0)
