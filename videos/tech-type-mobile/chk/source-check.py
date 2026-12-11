#!/usr/bin/env python3
"""畫面字串檢查（12-11 主控：T-2 成片出處列出現內部檔名）：script.json 裡會上畫面的字串（出處、字幕、標籤、卡片、片尾卡…，鍵名以 _ 開頭的註記除外）
含「.md」「.json」「.py」「.mjs」、路徑（videos/、scripts/、public/、含 / 的檔案路徑）或內部檔名（research、physics、objects、storyboard、assets）就判 error（exit 1）。
用法：python3 videos/tech-type-mobile/chk/source-check.py"""
import json, os, re, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sc = json.load(open(os.path.join(V, "script.json")))
BAD = re.compile(r"\.(md|json|py|mjs|ts|tsx)\b|videos/|scripts/|public/|\b(research|physics|objects|storyboard|assets|genscript|gen-model)\b|[A-Za-z0-9_-]+/[A-Za-z0-9_.-]+\.[a-z]{2,4}")
SKIP = {"voice", "audio", "file", "logo", "logoAnim", "kind", "type", "swatch", "part", "layer", "id", "to", "at", "until", "color", "beat", "component", "model", "slug", "hudSkin", "theme", "layout", "transition", "half"}
err = []
def walk(o, path):
    if isinstance(o, dict):
        for k, v in o.items():
            if k.startswith("_") or k in SKIP: continue
            walk(v, f"{path}.{k}")
    elif isinstance(o, list):
        for i, v in enumerate(o): walk(v, f"{path}[{i}]")
    elif isinstance(o, str) and BAD.search(o): err.append(f"{path}：「{o[:60]}」")
walk(sc, "script")
for e in err: print("  ✖", e)
print("source-check：" + ("通過 ✓" if not err else f"{len(err)} 項含內部檔名或路徑")); sys.exit(1 if err else 0)
