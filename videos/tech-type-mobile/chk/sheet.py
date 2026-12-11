"""python3 videos/tech-type-mobile/chk/sheet.py <抽幀資料夾> <輸出 jpg> [標註 JSON]：把 f*.png 拼成一張總覽（5 欄、寬 ≤1600），每格標幀號、秒數與事件。"""
import glob, json, os, re, sys
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]
note = json.loads(sys.argv[3]) if len(sys.argv) > 3 else {}
fs = sorted(glob.glob(os.path.join(src, "f*.png")))
C = 5; tw = 1600 // C; th = int(tw * 1920 / 1080); cap = 44
try: font = ImageFont.truetype("/usr/share/fonts/opentype/unifont/unifont.otf", 20)
except Exception: font = ImageFont.load_default()
R = (len(fs) + C - 1) // C
sheet = Image.new("RGB", (C * tw, R * (th + cap)), "white"); d = ImageDraw.Draw(sheet)
for k, p in enumerate(fs):
    n = int(re.search(r"f(\d+)", p).group(1)); x, y = (k % C) * tw, (k // C) * (th + cap)
    sheet.paste(Image.open(p).convert("RGB").resize((tw, th)), (x, y + cap))
    d.text((x + 6, y + 2), f"第 {n} 幀｜{n / 30:.2f} 秒", fill="black", font=font)
    d.text((x + 6, y + 22), note.get(str(n), ""), fill="#C0392B", font=font)
sheet.save(out, quality=82); print(out, sheet.size)
