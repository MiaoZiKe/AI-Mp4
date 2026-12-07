#!/usr/bin/env python3
"""配音額度計數（2026-11-25 Andy：「這不是剛剛確認還有」）。
Gemini 每日額度在太平洋時間午夜（台北 16:00，夏令 15:00）重置；從 videos/*/tts-requests.json 數這一輪已送幾次。
用法：python3 scripts/three/tts-budget.py [--limit 15]　→ 印「這一輪已用 N 次（成功 a、被擋 b），估計還剩 M 次」
上限原本 15（11/24–25 推算），12/07 依 docs/tts-usage.md 實測改 10；--need 1 給「整支稿一次請求」用，額度不夠整支就擋下。上限 15 是 11/24–25 實測推算（官方文件沒寫 TTS 預覽模型免費版的每日次數），被擋過就以被擋前的累計為準。"""
import json, glob, sys
from datetime import datetime, timezone, timedelta
from zoneinfo import ZoneInfo
lim = int(sys.argv[sys.argv.index("--limit") + 1]) if "--limit" in sys.argv else 10   # 2026-12-07：實測約 10 次成功就 429（docs/tts-usage.md），改用 10
need = int(sys.argv[sys.argv.index("--need") + 1]) if "--need" in sys.argv else 0   # --need N：這次要送 N 次；已用＋N 超過上限就結束碼 4（不准開錄）
pt = ZoneInfo("America/Los_Angeles"); now = datetime.now(pt)
start = now.replace(hour=0, minute=0, second=0, microsecond=0)
ok = bad = 0
for f in glob.glob("videos/*/tts-requests.json"):
    try: rows = json.load(open(f))
    except Exception: continue
    for r in rows:
        try: t = datetime.fromisoformat(str(r["at"]).replace("Z", "+00:00"))
        except Exception: continue
        if t >= start: ok += r.get("status") == 200; bad += r.get("status") == 429
used = ok + bad
tp = lambda d: d.astimezone(ZoneInfo("Asia/Taipei")).strftime("%m/%d %H:%M")
print(f"這一輪（台北 {tp(start)} 起）已送 {used} 次（成功 {ok}、被擋 {bad}）；下次重置 台北 {tp(start + timedelta(days=1))}。⚠ 上限不明：11/25 10:26 回「每日額度用完」，10:42 又成功，次數不能當剩餘額度")
# 2026-12-07 實測：本輪（12/06 16:00 起）約送 10 次後即 429「每日額度用完」，12/07 16:00 重置。
if need:
    left = lim - used
    if left < need:
        print(f"✖ 額度不夠：這一輪已用 {used} 次、估上限 {lim}，剩 {left} 次 < 這次要的 {need} 次 → 不開錄（整支稿要一次錄完，不准錄一半）。等台北 {tp(start + timedelta(days=1))} 重置")
        sys.exit(4)
    print(f"✔ 額度檢查：剩約 {left} 次 ≥ 這次要的 {need} 次")
