"""tech-system-sites 地圖台（站 G）：python3 videos/tech-system-sites/gen-map.py <Natural Earth 資料夾> → 寫 map-parts.json（gen-model.mjs 合併進 model.json）。
資料：Natural Earth 1:50m（公有領域）ne_50m_land（陸地、不含國界）、ne_50m_admin_0_countries（台灣、墨西哥、美國外框）、ne_50m_admin_1_states_provinces（德州）。
投影：以太平洋為中心的等距圓柱（經度 0–360，中心 190E、緯度 25N；u＝(經度−190)×cos25°×S，v＝(緯度−25)×S，S＝0.5 單位／度），
地圖平躺在 y＝0 的海面板上（poly 用 rot [-90,0,0]，v 朝 −z＝北方遠離鏡頭）。只上色台灣、墨西哥、美國本土（德州另一塊），其他陸地淡灰、不畫國界（分鏡：不畫國界爭議區）。
城市點：台灣（只寫台灣，點在本島中部 120.9E 23.7N）、瓜達拉哈拉 20.67N 103.35W、休士頓 29.76N 95.37W、沃斯堡 32.75N 97.33W。"""
import json, math, os, sys
NE = sys.argv[1] if len(sys.argv) > 1 else "/tmp/claude-0/s/016336053166/scratchpad/geo"
HERE = os.path.dirname(os.path.abspath(__file__))
GX, S, LON0, LAT0 = -300.0, 0.5, 190.0, 25.0
COS = math.cos(math.radians(25))
BOX = (96.0, 292.0, -4.0, 54.0)   # 經度 96E–68W、緯度 4S–54N
R3 = lambda x: round(x, 3)
def L360(lon): return lon + 360 if lon < 0 else lon
def uv(lon, lat): return ((L360(lon) - LON0) * COS * S, (lat - LAT0) * S)
def W(lon, lat):   # 世界座標（地圖面上）
    u, v = uv(lon, lat); return [R3(GX + u), 0, R3(-v)]

def clip(poly, x0, x1, y0, y1):   # Sutherland–Hodgman，矩形裁切（經度已轉 0–360）
    def cut(pts, inside, inter):
        out = []
        for i in range(len(pts)):
            a, b = pts[i - 1], pts[i]
            if inside(b):
                if not inside(a): out.append(inter(a, b))
                out.append(b)
            elif inside(a): out.append(inter(a, b))
        return out
    def ix(x): return lambda a, b: (x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]))
    def iy(y): return lambda a, b: (a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y)
    p = poly
    for ins, it in ((lambda q: q[0] >= x0, ix(x0)), (lambda q: q[0] <= x1, ix(x1)), (lambda q: q[1] >= y0, iy(y0)), (lambda q: q[1] <= y1, iy(y1))):
        if not p: break
        p = cut(p, ins, it)
    return p
def dp(pts, eps):   # Douglas–Peucker（度）
    if len(pts) < 4: return pts
    a, b = pts[0], pts[-1]; dx, dy = b[0] - a[0], b[1] - a[1]; n = math.hypot(dx, dy) or 1e-9
    dmax, k = 0, 0
    for i in range(1, len(pts) - 1):
        d = abs(dy * pts[i][0] - dx * pts[i][1] + b[0] * a[1] - b[1] * a[0]) / n
        if d > dmax: dmax, k = d, i
    if dmax > eps: return dp(pts[:k + 1], eps)[:-1] + dp(pts[k:], eps)
    return [a, b]
def area(p): return 0.5 * sum(p[i - 1][0] * p[i][1] - p[i][0] * p[i - 1][1] for i in range(len(p)))
def rings(geom):
    t, c = geom["type"], geom["coordinates"]
    polys = [c] if t == "Polygon" else c
    for pg in polys: yield pg[0]   # 只取外框（湖泊洞不畫）
def prep1(r, eps, minA):
    r = clip(r, *BOX)
    if len(r) < 3 or abs(area(r)) < minA: return None
    k = max(range(len(r)), key=lambda i: (r[i][0] - r[0][0]) ** 2 + (r[i][1] - r[0][1]) ** 2)   # 閉合環：從最遠點切兩半各自簡化
    r = dp(r[:k + 1], eps)[:-1] + dp(r[k:] + [r[0]], eps)[:-1]
    if len(r) < 3: return None
    if area(r) < 0: r = r[::-1]
    return r
def preps(ring, eps, minA):
    """r2（機構複審：陸地蓋滿海面成條狀）：歐亞大陸環同時有負經度（歐洲、非洲）與正經度，整環轉 0–360 會橫跨接縫、把海面填滿。
    改成分兩次裁切：原經度裁 96–180（亞洲側）、整環＋360 裁 180–292（美洲側），各自是乾淨的多邊形。"""
    out = []
    for r in ([(x, y) for x, y in ring], [(x + 360, y) for x, y in ring]):
        q = prep1(r, eps, minA)
        if q: out.append(q)
    return out
def prep(ring, eps, minA):
    q = preps(ring, eps, minA); return max(q, key=lambda r: abs(area(r))) if q else None
def load(fn): return json.load(open(os.path.join(NE, fn)))["features"]

palette = {"gSea": "#7FB0D8", "gSeaEdge": "#9FBFD6", "gLand": "#EEF0F3", "gLandSide": "#C3CAD4", "gTw": "#1FB5A3", "gMx": "#E59A3A", "gUs": "#7F93D9", "gTx": "#4D63C6",
           "gPinTw": "#E0245E", "gPinMx": "#E0245E", "gPinUs": "#E0245E", "gPinRing": "#FFFFFF", "gArc": "#FF4FA3", "gDash": "#FFD54A", "gGrid": "#AFC6D8", "gFrame": "#5C6B80", "gWood": "#8A6A4A",
           "gTok": "#F3F5F8", "gTokR": "#5E6B82", "gTower": "#7D8CA6", "gFlow": "#22C2B0"}
M = lambda kind, color, **o: dict(kind=kind, color=color, **o)
materials = {
    "gSea": M("std", "gSea", rough=0.35, metal=0.05, env=0.3), "gSeaEdge": M("std", "gSeaEdge", rough=0.5, metal=0.1),
    "gLand": M("std", "gLand", rough=0.7, metal=0.0), "gTwM": M("std", "gLand", rough=0.7, metal=0.0), "gMxM": M("std", "gLand", rough=0.7, metal=0.0),
    "gUsM": M("std", "gLand", rough=0.7, metal=0.0), "gTxM": M("std", "gLand", rough=0.7, metal=0.0),
    "gPinTw": M("std", "gPinTw", rough=0.3, metal=0.2, env=0.5), "gPinMx": M("std", "gPinMx", rough=0.3, metal=0.2, env=0.5), "gPinUs": M("std", "gPinUs", rough=0.3, metal=0.2, env=0.5),
    "gPinStem": M("std", "gFrame", rough=0.3, metal=0.8, env=0.5), "gPinRing": M("std", "gPinRing", emissive="gPinRing", ei=0.6, rough=0.4, metal=0),
    "gArc": M("std", "gArc", emissive="gArc", ei=0.6, rough=0.4, metal=0), "gDash": M("std", "gDash", emissive="gDash", ei=0.5, rough=0.4, metal=0),
    "gFlow": M("std", "gFlow", emissive="gFlow", ei=0.7, rough=0.4, metal=0),
    "gGrid": M("std", "gGrid", rough=0.6, metal=0, opacity=0.55), "gFrame": M("std", "gFrame", rough=0.4, metal=0.6, env=0.4), "gWood": M("std", "gWood", rough=0.7, metal=0),
    "gTok": M("std", "gTok", rough=0.5, metal=0.05, env=0.2), "gTokR": M("std", "gTokR", rough=0.5, metal=0.3, env=0.3), "gTower": M("std", "gTower", rough=0.4, metal=0.8, env=0.4),
}
parts, layers, anchors, actions = [], [], {}, {}
def P(**o): parts.append(o); return o
def LAY(i, outline): layers.append({"id": i, "z": 0, "k": 0, "outline": outline, **({"bg": True} if i in ("gSea", "gLand", "gDim", "gTw", "gMx", "gUs", "gTx", "gUsHi", "gOutUs", "gMxHi", "gOutMx") else {})})
TOP = 0.0   # 海面板上緣 y
# 海面板：深度 1.2 的台子＋外框木邊＋經緯格線
u0, v0 = uv(BOX[0], BOX[2]); u1, v1 = uv(BOX[1] - 360, BOX[3])
LAY("gSea", [R3(u1 - u0), 1.4, GX + (u0 + u1) / 2, -0.6])
P(id="gSeaBox", layer="gSea", shape="box", size=[R3(u1 - u0), 1.2, R3(v1 - v0)], pos=[R3(GX + (u0 + u1) / 2), -0.6, R3(-(v0 + v1) / 2)], mat="gSea")
for k, (a, b, c, d) in enumerate([(u0, u1, v0 - 0.4, v0), (u0, u1, v1, v1 + 0.4)]):
    P(id=f"gRimZ{k}", layer="gSea", shape="box", size=[R3(b - a + 0.8), 1.5, 0.4], pos=[R3(GX + (a + b) / 2), -0.55, R3(-(c + d) / 2)], mat="gWood")
for k, x in enumerate([u0 - 0.2, u1 + 0.2]):
    P(id=f"gRimX{k}", layer="gSea", shape="box", size=[0.4, 1.5, R3(v1 - v0 + 0.8)], pos=[R3(GX + x), -0.55, R3(-(v0 + v1) / 2)], mat="gWood")
for lat in range(0, 55, 10):   # 緯線（細淺線，貼海面）
    a, b = uv(BOX[0], lat); P(id=f"gLat{lat}", layer="gSea", shape="box", size=[R3(u1 - u0), 0.02, 0.06], pos=[R3(GX + (u0 + u1) / 2), 0.011, R3(-b)], mat="gGrid")
for lon in range(100, 291, 15):
    a, _ = uv(lon if lon <= 180 else lon - 360, 0); P(id=f"gLon{lon}", layer="gSea", shape="box", size=[0.06, 0.02, R3(v1 - v0)], pos=[R3(GX + a), 0.011, R3(-(v0 + v1) / 2)], mat="gGrid")

def polypart(pid, layer, ring, h, mat, y0=TOP):
    pts = [uv(x if x <= 180 else x - 360, y) for x, y in ring]
    cu = (min(p[0] for p in pts) + max(p[0] for p in pts)) / 2; cv = (min(p[1] for p in pts) + max(p[1] for p in pts)) / 2
    loc = [[R3(p[0] - cu), R3(p[1] - cv)] for p in pts]
    w = max(p[0] for p in pts) - min(p[0] for p in pts); d = max(p[1] for p in pts) - min(p[1] for p in pts)
    P(id=pid, layer=layer, shape="poly", pts=loc, size=[R3(w), R3(d), h], rot=[-90, 0, 0], pos=[R3(GX + cu), R3(y0), R3(-cv)], mat=mat)

# 陸地（不含國界）：淡灰、高 0.12
LAY("gLand", [R3(u1 - u0), 0.3, GX + (u0 + u1) / 2, 0.1])
n = 0
for f in load("ne_50m_land.geojson") if os.path.exists(os.path.join(NE, "ne_50m_land.geojson")) else []:
    for ring in rings(f["geometry"]):
        for r in preps(ring, 0.07, 0.6): polypart(f"gLand{n}", "gLand", r, 0.12, "gLand"); n += 1
C = {f["properties"]["ADMIN"]: f for f in load("countries.geojson")}
def biggest(name, k=1, eps=0.06):
    rs = sorted((prep(r, eps, 0.02) for r in rings(C[name]["geometry"])), key=lambda r: -abs(area(r)) if r else 0)
    return [r for r in rs if r][:k]
tw = biggest("Taiwan", eps=0.012)[0]; mx = biggest("Mexico", 2); us = biggest("United States of America")[0]
TX = [f for f in load("states.geojson") if f["properties"].get("name") == "Texas"][0]
tx = sorted((prep(r, 0.06, 0.02) for r in rings(TX["geometry"])), key=lambda r: -abs(area(r)) if r else 0)[0]
LAY("gTw", [2.2, 0.5, R3(GX + uv(121, 23.7)[0]), 0.25]); polypart("gTwLand", "gTw", tw, 0.13, "gTwM", y0=0.004)
LAY("gMx", [16, 0.5, R3(GX + uv(-102, 23)[0]), 0.25])
for k, r in enumerate(mx): polypart(f"gMxLand{k}", "gMx", r, 0.13, "gMxM", y0=0.004)
LAY("gUs", [26, 0.5, R3(GX + uv(-98, 38)[0]), 0.25]); polypart("gUsLand", "gUs", us, 0.13, "gUsM", y0=0.004)
LAY("gTx", [6, 0.6, R3(GX + uv(-99, 31)[0]), 0.3]); polypart("gTxLand", "gTx", tx, 0.13, "gTxM", y0=0.008)

# 城市圖釘：細桿＋圓頭＋底座圓片
PINS = {"Tw": (120.9, 23.7, "gPinTw"), "Gdl": (-103.35, 20.67, "gPinMx"), "Hou": (-95.37, 29.76, "gPinUs"), "Fw": (-97.33, 32.75, "gPinUs")}
for k, (lon, lat, mat) in PINS.items():
    x, _, z = W(lon, lat); lay = f"gPin{k}"; LAY(lay, [0.8, 2.2, x, 1.1])
    PS = 0.45 if k == "Tw" else 1.0   # 台灣只在近景出現（鏡頭距離約城市級的一半），圖釘等比縮小，不蓋住島
    P(id=f"{lay}Base", layer=lay, shape="cyl", size=[R3(0.26 * PS), 0.05], rot=[90, 0, 0], pos=[x, 0.42, z], mat=mat)
    P(id=f"{lay}Ring", layer=lay, shape="tube", size=[R3(0.75 * PS), R3(0.6 * PS), 0.03], rot=[90, 0, 0], pos=[x, 0.44, z], mat="gPinRing")
    P(id=f"{lay}Stem", layer=lay, shape="cyl", size=[R3(0.05 * PS), R3(1.1 * PS)], rot=[90, 0, 0], pos=[x, R3(0.42 + 0.55 * PS), z], mat="gPinStem")
    P(id=f"{lay}Head", layer=lay, shape="sphere", size=[R3(0.3 * PS)], pos=[x, R3(0.42 + 1.18 * PS), z], mat=mat)
    anchors[lay] = {"layer": lay, "p": [x, R3(0.42 + 1.48 * PS), z], "dx": 0, "dy": -100}
    actions[f"{lay}Hi"] = {"type": "pulse", "_說明": "圖釘念到時亮", "parts": [f"{lay}Head", f"{lay}Base", f"{lay}Ring"], "color": "gArc", "glow": 1.3, "freq": 1.2, "halo": 0.6}

# 弧線：台灣→瓜達拉哈拉、台灣→沃斯堡；拋物弧（中段抬高 7），每段一串小球，分 8 段各一層（genscript 依序顯示＝弧線往前長）
def arc(name, a, b, hmax, nseg=8, per=7):
    (x0, _, z0), (x1, _, z1) = W(*a), W(*b); pts = []
    N = nseg * per
    for i in range(N + 1):
        t = i / N; pts.append([R3(x0 + (x1 - x0) * t), R3(0.6 + 4 * hmax * t * (1 - t)), R3(z0 + (z1 - z0) * t)])
    for s in range(nseg):
        lay = f"gArc{name}{s}"; seg = pts[s * per:(s + 1) * per + 1]
        LAY(lay, [R3(abs(seg[-1][0] - seg[0][0]) + 0.6), 1, R3((seg[0][0] + seg[-1][0]) / 2), R3(seg[0][1])])
        P(id=f"{lay}D", layer=lay, shape="sphere", size=[0.2], pos=[0, 0, 0], at=seg, mat="gArc")
    return pts
TW = (120.9, 23.7)
arcMx = arc("Mx", TW, (-103.35, 20.67), 7.0); arcTx = arc("Tx", TW, (-97.33, 32.75), 8.0)
actions["gArcMxFlow"] = {"type": "flow", "_說明": "台灣→墨西哥弧線上光點前進（示意）", "layer": "gArcMx7", "path": arcMx[::7], "n": 5, "size": 0.32, "shape": "sphere", "color": "gArc", "speed": 0.35, "free": True}
actions["gArcTxFlow"] = {"type": "flow", "_說明": "台灣→德州弧線上光點前進（示意）", "layer": "gArcTx7", "path": arcTx[::7], "n": 5, "size": 0.32, "shape": "sphere", "color": "gArc", "speed": 0.35, "free": True}

# 台灣島內四點→一點匯集（輝達說法：機櫃零組件在台灣多個廠區匯集；不標廠名、點是示意位置）
HUB = (120.75, 23.9)
SRC = [(121.45, 25.0), (120.25, 22.75), (120.55, 24.6), (121.2, 22.9)]
LAY("gHub", [2.2, 0.8, R3(W(*HUB)[0]), 0.6])
hx, _, hz = W(*HUB)
P(id="gHubC", layer="gHub", shape="cyl", size=[0.12, 0.08], rot=[90, 0, 0], pos=[hx, 0.42, hz], mat="gFlow")
for k, s in enumerate(SRC):
    sx, _, sz = W(*s)
    P(id=f"gHubS{k}", layer="gHub", shape="cyl", size=[0.07, 0.06], rot=[90, 0, 0], pos=[sx, 0.41, sz], mat="gFlow")
    m = 6; P(id=f"gHubL{k}", layer="gHub", shape="sphere", size=[0.03], pos=[0, 0, 0], at=[[R3(sx + (hx - sx) * i / m), 0.43, R3(sz + (hz - sz) * i / m)] for i in range(1, m)], mat="gFlow")
    actions[f"gHubFlow{k}"] = {"type": "flow", "layer": "gHub", "path": [[sx, 0.45, sz], [hx, 0.45, hz]], "n": 2, "size": 0.05, "shape": "sphere", "color": "gFlow", "speed": 0.6}
actions["gHubHi"] = {"type": "pulse", "parts": ["gHubC"], "color": "gFlow", "glow": 1.4, "freq": 1.0, "halo": 0.8}

# 墨西哥—美國虛線（美墨關稅；只連這兩點，不連其他地點）：瓜達拉哈拉→休士頓
LAY("gDash", [6, 0.8, R3(W(-99.4, 25.2)[0]), 0.6])
(ax, _, az), (bx, _, bz) = W(-103.35, 20.67), W(-95.37, 29.76)
dash = [[R3(ax + (bx - ax) * t), 0.62, R3(az + (bz - az) * t)] for t in [i / 14 for i in range(1, 14, 2)]]
ang = math.degrees(math.atan2(-(bz - az), bx - ax))
P(id="gDashSeg", layer="gDash", shape="box", size=[0.42, 0.08, 0.1], rot=[0, R3(ang), 0], pos=[0, 0, 0], at=dash, mat="gDash")
actions["gDashHi"] = {"type": "pulse", "parts": ["gDashSeg"], "color": "gDash", "glow": 1.4, "freq": 1.2, "halo": 0.6}
anchors["gDash"] = {"layer": "gDash", "p": [R3((ax + bx) / 2), 0.7, R3((az + bz) / 2)], "dx": 80, "dy": -60}

# 台灣東側海面「棋子」：小廠房（鋸齒屋頂、門、窗帶）＋輸電塔（四腳、橫擔、絕緣子），念到「土地電力有限」從海面下升起（genscript shift dy）；r2 放大 2.2 倍（機構必改 2）
TK = W(122.35, 22.2); tx0, _, tz0 = TK; SC = 0.5
def tk(v): return R3(v * SC)
LAY("gTok", [tk(2.4), tk(1.6), R3(tx0 + tk(0.4)), tk(0.8)])
P(id="gTokBase", layer="gTok", shape="box", size=[tk(2.4), tk(0.08), tk(1.4)], pos=[R3(tx0 + tk(0.4)), tk(0.04), tz0], mat="gTokR")
P(id="gTokBody", layer="gTok", shape="box", size=[tk(1.2), tk(0.55), tk(0.8)], pos=[tx0, tk(0.36), tz0], mat="gTok")
P(id="gTokSaw", layer="gTok", shape="box", size=[tk(0.4), tk(0.2), tk(0.8)], rot=[0, 0, -25], pos=[0, tk(0.7), tz0], at=[[R3(tx0 - tk(0.4)), 0, 0], [tx0, 0, 0], [R3(tx0 + tk(0.4)), 0, 0]], mat="gTokR")
P(id="gTokDoor", layer="gTok", shape="box", size=[tk(0.3), tk(0.3), 0.02], pos=[R3(tx0 + tk(0.25)), tk(0.23), R3(tz0 + tk(0.41))], mat="gTokR")
P(id="gTokWin", layer="gTok", shape="box", size=[tk(0.5), tk(0.06), 0.02], pos=[R3(tx0 - tk(0.25)), tk(0.45), R3(tz0 + tk(0.41))], mat="gFrame")
twx = R3(tx0 + tk(1.25))
for k, (dx, dz) in enumerate([(-0.18, -0.18), (0.18, -0.18), (-0.18, 0.18), (0.18, 0.18)]):
    P(id=f"gTowLeg{k}", layer="gTok", shape="box", size=[tk(0.05), tk(1.3), tk(0.05)], rot=[R3(dz * 25), 0, R3(-dx * 25)], pos=[R3(twx + tk(dx * 0.6)), tk(0.7), R3(tz0 + tk(dz * 0.6))], mat="gTower")
P(id="gTowArm", layer="gTok", shape="box", size=[tk(0.9), tk(0.05), tk(0.05)], pos=[twx, tk(1.2), tz0], at=[[0, 0, 0], [0, tk(0.22), 0]], mat="gTower")
P(id="gTowIns", layer="gTok", shape="cyl", size=[tk(0.03), tk(0.12)], rot=[90, 0, 0], pos=[0, tk(1.12), tz0], at=[[R3(twx - tk(0.4)), 0, 0], [R3(twx + tk(0.4)), 0, 0], [R3(twx - tk(0.4)), tk(0.22), 0], [R3(twx + tk(0.4)), tk(0.22), 0]], mat="gFrame")
# 美墨免稅協議（念到「免稅協議」）：虛線中點立一張文件（白紙＋灰字線＋紅色斜裂線＝不穩；立架支撐）
anchors["gTok"] = {"layer": "gTok", "p": [R3(tx0 + tk(0.4)), tk(1.4), tz0], "dx": 60, "dy": -80}
dmx, dmz = W(-93.0, 24.2)[0], W(-93.0, 24.2)[2]
DS = 2.5   # r2 機構必改 2：文件圖示 ≥120px
LAY("gDoc", [1.4 * DS, 1.8 * DS, dmx, 0.9 * DS])
P(id="gDocLeg", layer="gDoc", shape="box", size=[0.08 * DS, 0.9 * DS, 0.08 * DS], pos=[dmx, 0.45 * DS, R3(dmz - 0.25 * DS)], mat="gFrame")
P(id="gDocFoot", layer="gDoc", shape="box", size=[0.7 * DS, 0.04 * DS, 0.5 * DS], pos=[dmx, 0.02 * DS, dmz], mat="gFrame")
P(id="gDocSheet", layer="gDoc", shape="box", size=[1.1 * DS, 1.4 * DS, 0.05], rot=[-12, 0, 0], pos=[dmx, 1.05 * DS, dmz], mat="gTok")
P(id="gDocLine", layer="gDoc", shape="box", size=[0.8 * DS, 0.05 * DS, 0.02], rot=[-12, 0, 0], pos=[0, 0, 0], at=[[dmx, R3((1.45 - i * 0.16) * DS), R3(dmz + (0.05 + i * 0.034) * DS)] for i in range(5)], mat="gTokR")
P(id="gDocCrack", layer="gDoc", shape="box", size=[1.3 * DS, 0.07 * DS, 0.02], rot=[-12, 0, 38], pos=[dmx, 1.05 * DS, R3(dmz + 0.1 * DS)], mat="gArc")
anchors["gDoc"] = {"layer": "gDoc", "p": [dmx, 1.8 * DS, dmz], "dx": 60, "dy": -80}
anchors["gUsPin"] = {"layer": "gUs", "p": W(-98, 39), "dx": 0, "dy": -100}
anchors["gTxLbl"] = {"layer": "gTx", "p": W(-100.5, 31.5), "dx": 0, "dy": -100}
anchors.update({"gTw": {"layer": "gTw", "p": W(121, 24.6), "dx": 0, "dy": -100}, "gMx": {"layer": "gMx", "p": W(-102, 24), "dx": 0, "dy": -100}, "gUs": {"layer": "gUs", "p": W(-98, 40), "dx": 0, "dy": -100}})
for a in anchors.values(): a["p"][1] = a["p"][1] or 0.5

# ── r3（Andy 12-04 退件：地圖看不清楚、不知道在哪）：念到的地方「高亮＋輪廓＋其他壓暗」──
# 壓暗板：整張地圖上方一層半透明深藍（y 0.17），念到的國家／州由 genscript 往上抬 0.3 穿出壓暗板＝亮；輪廓線同時出現
palette.update({"gDimC": "#1B2A44", "gOutTw": "#00C2A8", "gOutMx": "#FF8A00", "gOutUs": "#3D6BFF", "gOutTx": "#FF3D8B"})
materials.update({"gDim": M("std", "gDimC", rough=1, metal=0, opacity=0.42),
                  **{f"gOut{k}": M("std", f"gOut{k}", emissive=f"gOut{k}", ei=0.9, rough=0.4, metal=0) for k in ("Tw", "Mx", "Us", "Tx")},
                  "gTwHiM": M("std", "gTw", rough=0.5, metal=0.05, env=0.2), "gMxHiM": M("std", "gMx", rough=0.5, metal=0.05, env=0.2),
                  "gUsHiM": M("std", "gUs", rough=0.5, metal=0.05, env=0.2), "gTxHiM": M("std", "gTx", rough=0.5, metal=0.05, env=0.2)})
LAY("gDim", [R3(u1 - u0), 0.05, GX + (u0 + u1) / 2, 0.17])
P(id="gDimPlate", layer="gDim", shape="box", size=[R3(u1 - u0), 0.02, R3(v1 - v0)], pos=[R3(GX + (u0 + u1) / 2), 0.17, R3(-(v0 + v1) / 2)], mat="gDim")
def outline(key, ring, eps, w=0.12):
    k0 = max(range(len(ring)), key=lambda i: (ring[i][0] - ring[0][0]) ** 2 + (ring[i][1] - ring[0][1]) ** 2)
    r = dp(ring[:k0 + 1], eps)[:-1] + dp(ring[k0:] + [ring[0]], eps)[:-1]
    pts = [uv(x if x <= 180 else x - 360, y) for x, y in r]
    lay = f"gOut{key}"; xs = [p[0] for p in pts]; zs = [p[1] for p in pts]
    LAY(lay, [R3(max(xs) - min(xs)), 0.1, R3(GX + (max(xs) + min(xs)) / 2), 0.45])
    for i in range(len(pts)):
        (a0, b0), (a1, b1) = pts[i - 1], pts[i]
        L = math.hypot(a1 - a0, b1 - b0)
        if L < 1e-3: continue
        ang = math.degrees(math.atan2(b1 - b0, a1 - a0))
        P(id=f"{lay}S{i}", layer=lay, shape="box", size=[R3(L + w), 0.06, w], rot=[0, R3(ang), 0], pos=[R3(GX + (a0 + a1) / 2), 0.46, R3(-(b0 + b1) / 2)], mat=lay)
# 高亮用的「上色版」國家（藏在原位下方，念到時跟灰色版一起抬起並換成上色版）
def colored(key, rings_, layer_mat):
    lay = f"g{key}Hi"; LAY(lay, [4, 0.3, GX, 0.2])
    for k, r in enumerate(rings_): polypart(f"{lay}{k}", lay, r, 0.13, layer_mat, y0=0.3)
colored("Tw", [tw], "gTwHiM"); colored("Mx", mx, "gMxHiM"); colored("Us", [us], "gUsHiM"); colored("Tx", [tx], "gTxHiM")
outline("Tw", tw, 0.01, 0.07); outline("Mx", mx[0], 0.12); outline("Us", us, 0.2); outline("Tx", tx, 0.06)

info = {"GX": GX, "S": S, "pins": {k: W(lon, lat) for k, (lon, lat, _) in PINS.items()}, "twC": W(121, 23.7), "mxC": W(-102, 23.5), "usC": W(-97, 37), "txC": W(-99, 31.3),
        "pacC": [R3(GX + (uv(121, 25)[0] + uv(-97, 25)[0]) / 2), 0, R3(-uv(121, 27)[1])], "tok": [tx0, 0, tz0], "mxus": [R3((ax + bx) / 2), 0, R3((az + bz) / 2)]}
json.dump({"palette": palette, "materials": materials, "layers": layers, "parts": parts, "anchors": anchors, "actions": actions, "info": info}, open(os.path.join(HERE, "map-parts.json"), "w"), ensure_ascii=False)
print(f"map-parts.json：{len(parts)} 零件、{len(layers)} 層、陸地塊 {n}；台灣 {len(tw)} 點、墨西哥 {[len(r) for r in mx]}、美國 {len(us)}、德州 {len(tx)}")
