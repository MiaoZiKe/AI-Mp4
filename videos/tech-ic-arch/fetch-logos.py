"""python3 videos/tech-ic-arch/fetch-logos.py <public/logos> <輸出 logos.json>：在 GitHub Actions 抓本片 LOGO 原檔（本機對 Wikimedia 會被 429 限流）。
規則（video_rules #4、lessons #116）：只用 Wikimedia Commons 或官網原檔，不重畫、不改色；Commons 取官方 960px PNG 轉檔。抓到就在 Brand.tsx 的 LOGOS 補一筆（已有就不動），來源寫進 logos.json。"""
import json, os, re, sys, struct, time, urllib.request, urllib.parse, urllib.error
OUT, J = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True); os.makedirs(os.path.dirname(J) or ".", exist_ok=True)
UA = {"User-Agent": "ai-mp4-logo-fetch/1.0 (GitHub Actions; educational video)"}
BROWSER = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", "Accept": "text/html,image/*,*/*"}
def get(u, raw=False, hdr=None):
    for i in range(7):   # Commons 429 限流：等久一點重試（5、10、20、40、60、60 秒）
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, headers=hdr or UA), timeout=40).read()
            return r if raw else r.decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or i == 6: raise
            time.sleep(min(60, 5 * 2 ** i))
def png_wh(b): return struct.unpack(">II", b[16:24])
def commons(title):
    q = urllib.parse.urlencode({"action": "query", "titles": title, "prop": "imageinfo", "iiprop": "url|size", "iiurlwidth": 960, "format": "json"})
    p = list(json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]["pages"].values())[0]
    return p["imageinfo"][0] if "imageinfo" in p else None
def wiki_logo_titles(host, page):
    try:
        q = urllib.parse.urlencode({"action": "query", "titles": page, "prop": "images", "imlimit": 50, "format": "json"})
        p = list(json.loads(get(f"https://{host}/w/api.php?" + q))["query"]["pages"].values())[0]
        return [x["title"] for x in p.get("images", []) if re.search(r"(?i)logo", x["title"])]
    except Exception:
        return []
def wikidata_logo(name):   # Wikidata 的 logo 屬性（P154）指到的 Commons 檔名；只用來找檔名，圖仍只從 Commons 抓
    out = []
    try:
        for lang in ("en", "zh"):
            q = urllib.parse.urlencode({"action": "wbsearchentities", "search": name, "language": lang, "format": "json", "limit": 3})
            for e in json.loads(get("https://www.wikidata.org/w/api.php?" + q)).get("search", []):
                q2 = urllib.parse.urlencode({"action": "wbgetentities", "ids": e["id"], "props": "claims", "format": "json"})
                cl = json.loads(get("https://www.wikidata.org/w/api.php?" + q2))["entities"][e["id"]]["claims"]
                for c in cl.get("P154", []): out.append("File:" + c["mainsnak"]["datavalue"]["value"])
            time.sleep(3)
    except Exception:
        pass
    return out
def search(q):
    qs = urllib.parse.urlencode({"action": "query", "list": "search", "srnamespace": 6, "srsearch": q, "srlimit": 8, "format": "json"})
    return [x["title"] for x in json.loads(get("https://commons.wikimedia.org/w/api.php?" + qs))["query"]["search"]]
WANT = [("andes", "晶心科 Andes Technology", ["File:Andes Technology logo.svg", "File:Andes Technology Corporation logo.svg", "File:AndesTech logo.svg"], ["Andes Technology logo", "Andes Technology", "Andestech logo"]),
        ("ememory", "力旺 eMemory Technology", ["File:EMemory logo.svg", "File:EMemory Technology logo.svg", "File:Ememory logo.svg"], ["eMemory logo", "eMemory Technology", "eMemory", "ememory logo svg"])]
SITES = {"andes": ["https://www.andestech.com/", "https://www.andestech.com/en/"], "ememory": ["https://www.ememory.com/", "https://www.ememory.com/zh-tw/", "https://www.ememory.com/en/", "https://www.ememory.com.tw/zh-tw/", "https://www.ememory.com.tw/", "https://en.wikipedia.org/wiki/EMemory"]}
res = {}
brand_p = os.path.join(os.path.dirname(__file__), "..", "..", "src", "components", "three", "Brand.tsx")
brand = open(brand_p).read()
for key, name, titles, qs in WANT:
    if re.search(rf"^\s*{key}: \{{ file:", brand, re.M) and any(os.path.exists(os.path.join(OUT, f"{key}.{e}")) for e in ("png", "svg")):
        res[key] = {"status": "已有"}; continue
    got = None
    try:
        cands = list(titles)
        if key == "ememory":
            cands += wikidata_logo("eMemory Technology") + wikidata_logo("力旺電子")
            for host, pg in (("zh.wikipedia.org", "力旺電子"), ("en.wikipedia.org", "EMemory"), ("en.wikipedia.org", "EMemory Technology")):
                cands += wiki_logo_titles(host, pg); time.sleep(3)
        for q in qs:
            cands += [t for t in search(q) if re.search(r"(?i)\.(svg|png)$", t) and (re.search(r"(?i)logo", t) or key == "ememory") and re.search(r"(?i)andes|ememory", t)]
        for t in cands:
            ii = commons(t)
            if not ii: continue
            b = get(ii["thumburl"], raw=True)
            if b[:8] != b"\x89PNG\r\n\x1a\n": continue
            open(os.path.join(OUT, f"{key}.png"), "wb").write(b); w, h = png_wh(b)
            got = {"file": f"logos/{key}.png", "w": w, "h": h, "source": f"https://commons.wikimedia.org/wiki/{t.replace(' ', '_')}（Commons 960px PNG 轉檔）", "title": t}; break
    except Exception as e:
        res.setdefault(key, {})["commonsError"] = repr(e)[:200]
    if not got:   # 官網原檔（Commons 沒有時）
        for base in SITES[key]:
            try:
                html = get(base, hdr=BROWSER)
                urls = re.findall(r"""(?:src|href|content)=["']([^"']*logo[^"']*\.(?:svg|png))["']""", html, re.I)
                res.setdefault(key, {})["siteCandidates"] = urls[:10]
                for u in urls:
                    u = urllib.parse.urljoin(base, u); b = get(u, raw=True, hdr=BROWSER)
                    if u.lower().endswith(".svg") and b.lstrip().startswith(b"<"):
                        sv = b.decode("utf-8", "replace"); m = re.search(r'viewBox="[\d.\-]+ [\d.\-]+ ([\d.]+) ([\d.]+)"', sv)
                        if not m: continue
                        open(os.path.join(OUT, f"{key}.svg"), "wb").write(b); got = {"file": f"logos/{key}.svg", "w": float(m.group(1)), "h": float(m.group(2)), "source": u + "（官網原檔 SVG）"}; break
                    if b[:8] == b"\x89PNG\r\n\x1a\n":
                        open(os.path.join(OUT, f"{key}.png"), "wb").write(b); w, h = png_wh(b); got = {"file": f"logos/{key}.png", "w": w, "h": h, "source": u + "（官網原檔 PNG）"}; break
                if got: break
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
