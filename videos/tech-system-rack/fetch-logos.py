"""python3 videos/tech-system-rack/fetch-logos.py <public/logos> <輸出 logos.json>：在 GitHub Actions 抓本片 LOGO 原檔（本機對 Wikimedia 會被 429 限流）。
規則（video_rules #4、lessons #116）：只用 Wikimedia Commons 或官網原檔，不重畫、不改色；Commons 取官方 960px PNG 轉檔。抓到就在 Brand.tsx 的 LOGOS 補一筆（已有就不動），來源寫進 logos.json。"""
import json, os, re, sys, struct, urllib.request, urllib.parse
OUT, J = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True); os.makedirs(os.path.dirname(J) or ".", exist_ok=True)
UA = {"User-Agent": "ai-mp4-logo-fetch/1.0 (GitHub Actions; educational video)"}
def get(u, raw=False):
    r = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
    return r if raw else r.decode("utf-8", "replace")
def png_wh(b): return struct.unpack(">II", b[16:24])
def commons(title):
    q = urllib.parse.urlencode({"action": "query", "titles": title, "prop": "imageinfo", "iiprop": "url|size", "iiurlwidth": 960, "format": "json"})
    p = list(json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]["pages"].values())[0]
    return p["imageinfo"][0] if "imageinfo" in p else None
def search(q):
    qs = urllib.parse.urlencode({"action": "query", "list": "search", "srnamespace": 6, "srsearch": q, "srlimit": 8, "format": "json"})
    return [x["title"] for x in json.loads(get("https://commons.wikimedia.org/w/api.php?" + qs))["query"]["search"]]
WANT = [("supermicro", "美超微 Supermicro", ["File:Super Micro Computer Logo.svg"], ["Supermicro logo"]),
        ("quanta", "廣達 Quanta Computer", ["File:Quanta Computer logo.svg"], ["Quanta Computer logo"]),
        ("qct", "雲達 QCT（Quanta Cloud Technology）", [], ["QCT logo Quanta Cloud Technology", "Quanta Cloud Technology logo"])]
res = {}
brand_p = os.path.join(os.path.dirname(__file__), "..", "..", "src", "components", "three", "Brand.tsx")
brand = open(brand_p).read()
for key, name, titles, qs in WANT:
    if re.search(rf"^\s*{key}: \{{ file:", brand, re.M) and any(os.path.exists(os.path.join(OUT, f"{key}.{e}")) for e in ("png", "svg")):
        res[key] = {"status": "已有"}; continue
    got = None
    try:
        cands = list(titles)
        for q in qs:
            cands += [t for t in search(q) if re.search(r"(?i)\.(svg|png)$", t) and re.search(r"(?i)logo|QCT|Quanta", t)]
        for t in cands:
            ii = commons(t)
            if not ii: continue
            b = get(ii["thumburl"], raw=True)
            if b[:8] != b"\x89PNG\r\n\x1a\n": continue
            open(os.path.join(OUT, f"{key}.png"), "wb").write(b); w, h = png_wh(b)
            got = {"file": f"logos/{key}.png", "w": w, "h": h, "source": f"https://commons.wikimedia.org/wiki/{t.replace(' ', '_')}（Commons 960px PNG 轉檔）", "title": t}; break
    except Exception as e:
        res.setdefault(key, {})["commonsError"] = repr(e)[:200]
    if not got and key == "qct":   # 官網原檔
        try:
            html = get("https://www.qct.io/")
            urls = re.findall(r"""(?:src|href)=["']([^"']*logo[^"']*\.(?:svg|png))["']""", html, re.I)
            for u in urls:
                u = urllib.parse.urljoin("https://www.qct.io/", u); b = get(u, raw=True)
                if u.lower().endswith(".svg") and b.lstrip().startswith(b"<"):
                    s = b.decode("utf-8", "replace"); m = re.search(r'viewBox="[\d.\-]+ [\d.\-]+ ([\d.]+) ([\d.]+)"', s)
                    if not m: continue
                    open(os.path.join(OUT, "qct.svg"), "wb").write(b); got = {"file": "logos/qct.svg", "w": float(m.group(1)), "h": float(m.group(2)), "source": u + "（官網原檔 SVG）"}; break
                if b[:8] == b"\x89PNG\r\n\x1a\n":
                    open(os.path.join(OUT, "qct.png"), "wb").write(b); w, h = png_wh(b); got = {"file": "logos/qct.png", "w": w, "h": h, "source": u + "（官網原檔 PNG）"}; break
            res.setdefault(key, {})["siteCandidates"] = urls[:10]
        except Exception as e:
            res.setdefault(key, {})["siteError"] = repr(e)[:200]
    if got:
        res.setdefault(key, {}).update(got)
        line = f'  {key}: {{ file: "{got["file"]}", w: {got["w"]}, h: {got["h"]}, name: "{name}", source: "{got["source"]}" }},\n'
        if not re.search(rf"^\s*{key}: \{{ file:", brand, re.M):
            i = brand.index("  asus: { file:"); j = brand.index("\n", i) + 1; brand = brand[:j] + line + brand[j:]
    else:
        res.setdefault(key, {})["status"] = "沒抓到（卡片改寫公司中文名）"
open(brand_p, "w").write(brand)
json.dump(res, open(J, "w"), ensure_ascii=False, indent=1); print(json.dumps(res, ensure_ascii=False, indent=1))
