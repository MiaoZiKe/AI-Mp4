"""python3 scripts/three/body-measure.py f.png [...]：量 3D 本體（PCB 綠或深藍灰）在 x64–1016 的上緣與下緣（該列佔 ≥10%）。
只看 y120–1096（頁首線以下、2D 卡以上）；空地板、淺色標籤、白底都不算。輸出 JSON：{file: [top, bottom]}（r6 審片的量法）。"""
import sys, json
from PIL import Image
def body(p):
    r, g, b = p
    return (g > r + 40 and g > b + 15) or (max(p) < 120 and b >= r)
def measure(f):
    im = Image.open(f).convert("RGB"); px = im.load(); top = bot = None
    ok = []
    for y in range(120, 1096, 2):
        x0 = 260 if y < 232 else 64   # 頁首左側的層級小標（深色字）不算
        n = sum(1 for x in range(x0, 1016, 4) if body(px[x, y]))
        ok.append((y, n >= 0.10 * ((1016 - x0) / 4)))
    for i, (y, v) in enumerate(ok):   # 連續 6 列（12px）都達標才算本體上緣，避免一行字或細線
        if v and all(w for _, w in ok[i:i + 6]):
            top = y; break
    for i in range(len(ok) - 1, -1, -1):
        if ok[i][1] and all(w for _, w in ok[max(0, i - 5):i + 1]):
            bot = ok[i][0]; break
    return [top, bot]
print(json.dumps({f: measure(f) for f in sys.argv[1:]}))
