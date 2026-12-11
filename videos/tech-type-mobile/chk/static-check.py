"""python3 videos/tech-type-mobile/chk/static-check.py <抽幀資料夾> [--from N] [--to N] [--max 1.5] [--thr 0.6]
# 12-11 步調新規（Andy：停留優先、事件可少）：預設 --max 由 1.5 改 2.5 秒，與鏡頭 ≥2.5 秒一致
靜止關卡（#153：同一項連兩輪被退→寫成自動檢查）：對抽幀（f<幀>.png，建議每 3–5 幀一張）算相鄰幀差，
只看主素材區（y 330–1440，不含頁首與字幕卡），平均絕對差 > thr（0–255 灰階）算「有變化」；
內容幀之間連續 > max 秒沒有任何一次有變化 → 報錯（結束碼 1）。抽幀間隔本身 > max 秒也報錯（抽得太疏判不準）。"""
import glob, os, re, sys
from PIL import Image, ImageChops, ImageStat
a = sys.argv[1:]
src = a[0]
opt = lambda k, d: float(a[a.index(k) + 1]) if k in a else d
f0, f1, MAX, THR = opt("--from", 0), opt("--to", 1e9), opt("--max", 2.5), opt("--thr", 0.6)
fs = sorted((int(re.search(r"f(\d+)", p).group(1)), p) for p in glob.glob(os.path.join(src, "f*.png")) + glob.glob(os.path.join(src, "f*.jpg")))
fs = [x for x in fs if f0 <= x[0] <= f1]
if len(fs) < 2: print("static-check：抽幀不足 2 張"); sys.exit(2)
def roi(p):
    im = Image.open(p).convert("L"); w, h = im.size; k = h / 1920
    return im.crop((0, int(330 * k), w, int(1440 * k))).resize((270, 278))
err, last = [], fs[0][0]
prev = roi(fs[0][1])
print(f"static-check {src}：{len(fs)} 張（第 {fs[0][0]}–{fs[-1][0]} 幀），門檻：差 >{THR}、靜止 ≤{MAX} 秒")
for (na, _), (nb, pb) in zip(fs, fs[1:]):
    cur = roi(pb); d = ImageStat.Stat(ImageChops.difference(prev, cur)).mean[0]; prev = cur
    if (nb - na) / 30 > MAX: err.append(f"抽幀間隔 f{na}→f{nb} = {(nb - na) / 30:.2f} 秒 > {MAX}（抽密一點再判）")
    mark = "變化" if d > THR else "靜止"
    print(f"  f{na:>4}→f{nb:>4}  差 {d:5.2f}  {mark}")
    if d > THR:
        if (nb - last) / 30 > MAX: err.append(f"f{last}→f{nb} 之間 {(nb - last) / 30:.2f} 秒沒有明顯變化")
        last = nb
if (fs[-1][0] - last) / 30 > MAX: err.append(f"f{last}→f{fs[-1][0]}（段尾）{(fs[-1][0] - last) / 30:.2f} 秒沒有明顯變化")
if err: [print("  ✖", e) for e in err]; print("static-check：不通過"); sys.exit(1)
print("static-check：通過 ✓")
