"""python3 videos/tech-system-compare/contact-sheet.py <下載資料夾> <輸出資料夾>：把 compare-frames-* 的抽格（f0000.png…）每 12 張拼一張總表（4×3，每格標幀號與秒數）。"""
import glob, os, re, sys
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
fs = sorted({os.path.basename(p): p for p in glob.glob(os.path.join(src, "compare-frames-*", "frames", "f*.png"))}.items())
N, C = 12, 4
for i in range(0, len(fs), N):
    grp = fs[i:i + N]; ims = [Image.open(p).convert("RGB") for _, p in grp]; w, h = ims[0].size; s = 0.5
    tw, th = int(w * s), int(h * s); R = (len(ims) + C - 1) // C
    sheet = Image.new("RGB", (C * tw, R * (th + 28)), "white"); d = ImageDraw.Draw(sheet)
    for k, ((n, _), im) in enumerate(zip(grp, ims)):
        x, y = (k % C) * tw, (k // C) * (th + 28); sheet.paste(im.resize((tw, th)), (x, y + 28))
        fr = int(re.findall(r"\d+", n)[0]); d.text((x + 6, y + 6), f"f{fr}  {fr / 30:.1f}s", fill="black")
    sheet.save(os.path.join(out, f"sheet{i // N:02d}.jpg"), quality=80)
print(len(fs), "frames")
