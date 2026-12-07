"""python3 scripts/three/body-measure.py f.png [...]：量 3D 本體（PCB 綠或深藍灰）在 x64–1016 的上緣與下緣（該列佔 ≥10%）。
只看 y120–1096（頁首線以下、2D 卡以上）；空地板、淺色標籤、白底都不算。輸出 JSON：{file: [top, bottom]}（r6 審片的量法）。"""
import sys, json
from PIL import Image
def body(p, lid=True):
    r, g, b = p
    return (g > r + 40 and g > b + 15) or (max(p) < 120 and b >= r) or (lid and b - r >= 14 and max(p) < 225 and b > g)   # 綠板、深藍灰、晶片蓋的淺藍灰（空地板 b-r ≤ 2 不算；頁首區只算綠與深色，避免零星小零件）
def measure(f):
    im = Image.open(f).convert("RGB"); px = im.load(); top = bot = None
    ok = []
    for y in range(120, 1096, 2):
        x0 = 260 if y < 232 else 64   # 頁首左側的層級小標（深色字）不算
        n = sum(1 for x in range(x0, 1016, 4) if body(px[x, y], y >= 232))
        ok.append((y, n >= 0.10 * ((1016 - x0) / 4)))
    for i, (y, v) in enumerate(ok):   # 連續 6 列（12px）都達標才算本體上緣，避免一行字或細線
        if v and all(w for _, w in ok[i:i + 6]):
            top = y; break
    for i in range(len(ok) - 1, -1, -1):
        if ok[i][1] and all(w for _, w in ok[max(0, i - 5):i + 1]):
            bot = ok[i][0]; break
    return [top, bot]
# --gate[=292]：頁首下空白關卡（IC-8 r3–r6 連退四輪後寫成自動檢查）。3D 頂 > 門檻（頁首下空白太大）或 < 200（撞進頁首）的幀列出並結束碼 1；量不到本體的幀（片尾卡、全螢幕大字）略過。
gate = next((a for a in sys.argv[1:] if a.startswith("--gate")), None)
files = [a for a in sys.argv[1:] if not a.startswith("--")]
res = {f: measure(f) for f in files}
print(json.dumps(res))
if gate:
    lim = int(gate.split("=")[1]) if "=" in gate else 292
    bad = {f: v for f, v in res.items() if v[0] is not None and v[1] is not None and v[1] - v[0] > 300 and (v[0] > lim or v[0] < 200)}
    for f, v in bad.items(): print(f"✖ 頁首下空白：{f} 3D 頂 {v[0]}（合格 200–{lim}）", file=sys.stderr)
    print(f"{'✖' if bad else '✔'} 頁首下空白關卡：{len(files)} 幀、{len(bad)} 幀不合格", file=sys.stderr)
    sys.exit(1 if bad else 0)
