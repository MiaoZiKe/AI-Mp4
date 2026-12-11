"""python3 videos/tech-type-power/contact-sheet.py <抽幀資料夾> <輸出 png> [欄數=4] [縮放=0.5]：把 f0000.png… 拼成一張總覽（每格標幀號與秒數）。"""
import glob, os, re, sys
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]
C = int(sys.argv[3]) if len(sys.argv) > 3 else 4
S = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
fs = sorted(glob.glob(os.path.join(src, "f*.png")))
ims = [Image.open(p).convert("RGB") for p in fs]
w, h = ims[0].size; tw, th = int(w * S), int(h * S); R = (len(ims) + C - 1) // C
try: font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
except Exception: font = ImageFont.load_default()
sheet = Image.new("RGB", (C * tw, R * (th + 30)), "white"); d = ImageDraw.Draw(sheet)
for k, (p, im) in enumerate(zip(fs, ims)):
    x, y = (k % C) * tw, (k // C) * (th + 30); sheet.paste(im.resize((tw, th)), (x, y + 30))
    fr = int(re.findall(r"\d+", os.path.basename(p))[0]); d.text((x + 6, y + 4), f"f{fr}  {fr / 30:.2f}s", fill="black", font=font)
sheet.save(out); print(len(fs), "幀 →", out)
