#!/bin/bash
# 科技片新配音關卡（tw-rotation docs/marketing/channels/tc/audio_diag_20261130.md 第六節，2026/11/30）：
#   每抽一次＝TTS 整篇 1 次請求 → 對齊（make-tech.sh --dry，atempo 1.0）→ 量
#   ① 音高 f0 中位 115–135 Hz、IQR ≥38（voice-measure.py）② 音色 95% 截止 ≥4500、重心 ≥700、4–8 kHz ≥3.5%
#   ③ 捲舌念偏 ≤10%、風險詞不得偏、ㄔ 中位數 ≤6.5 kHz（voice-gate.py）④ 原始含停頓字/秒（之後 atempo ≤1.12 補到 ≥4.3）
#   全過就收；最多抽 3 次，都不過選「不過項最少、捲舌念偏最低」那版並標 ⚠️。不准後製救（不移調、不等化）。
# 用法：bash scripts/three/tts-gate-take.sh <slug> [--max=3]；結果寫 videos/<slug>/tts-gate.json，收下的原始錄音 out/<slug>-take.orig.wav
set -u
echo "✖ tts-gate-take.sh 已停用（12-11 Andy：旁白不合格）：它靠 make-tech --allow-pitch 對齊、音高門檻是舊的 115–135。配音唯一一條路：bash scripts/three/tts-pitch-take.sh <slug>"; exit 2
backup_take() { # 2026-12-07：收下的錄音立刻備份進 git（環境重建會清掉 out/）
  local D=videos/$SLUG/take; mkdir -p "$D"; local B="$D/take-$(date +%Y%m%d-%H%M%S).orig.wav"
  cp "$1" "$B" && git add -f "$B" && git commit -q -m "$SLUG：配音原始錄音備份" -- "$B" \
    && for i in 1 2 3 4; do git push -q origin HEAD:"$(git rev-parse --abbrev-ref HEAD)" 2>/dev/null && { echo "✔ 已備份並推送：$B"; return 0; }; sleep $((i*3)); done
  echo "⚠️ 備份未推送，請手動 git push：$B"
}
SLUG=${1:-}; shift || true; MAX=3
for a in "$@"; do case $a in --max=*) MAX=${a#*=};; *) echo "不認得的參數：$a"; exit 2;; esac; done
cd "$(dirname "$0")/../.."
V=videos/$SLUG; GJ=$V/tts-gate.json; mkdir -p out
[ -f "$GJ" ] || echo "[]" > "$GJ"
for N in $(seq 1 "$MAX"); do
  echo "▶ 第 $N 抽（TTS 1 次請求）：$(TZ=Asia/Taipei date +%H:%M:%S)"
  if ! TTS_NO_RETRY=1 NODE_USE_ENV_PROXY=1 flock out/.tts.lock node scripts/tts-take.mjs "$SLUG" --force > out/$SLUG-gate-take-$N.log 2>&1; then
    echo "✖ TTS 失敗（log out/$SLUG-gate-take-$N.log）"; tail -3 out/$SLUG-gate-take-$N.log; exit 1; fi
  RAW=public/$(node scripts/tts-take.mjs "$SLUG" --hash 2>/dev/null); ORIG=${RAW%.raw.wav}.raw.orig.wav
  SRC=$RAW; [ -f "$ORIG" ] && [ "$ORIG" -nt "$RAW" ] && SRC=$ORIG
  cp "$SRC" out/$SLUG-gate-take-$N.wav
  bash scripts/three/make-tech.sh "$SLUG" --take=out/$SLUG-gate-take-$N.wav --atempo=1.0 --dry --allow-pitch > out/$SLUG-gate-make-$N.log 2>&1 || { echo "✖ 對齊失敗"; tail -5 out/$SLUG-gate-make-$N.log; exit 1; }
  P=$(.venv/bin/python -I scripts/voice-measure.py out/$SLUG-gate-take-$N.wav)
  G=$(.venv/bin/python -I scripts/three/voice-gate.py "$SLUG" --raw out/$SLUG-gate-take-$N.wav --json)
  python3 - "$GJ" "$N" "$P" "$G" "$SLUG" <<'PY'
import json, re, sys
gj, n, p, g, slug = sys.argv[1], int(sys.argv[2]), json.loads(sys.argv[3]), json.loads(sys.argv[4]), sys.argv[5]
sb = json.load(open(f"videos/{slug}/storyboard.json")); sc = json.load(open(f"videos/{slug}/script.json"))
v = [s for s in sb["scenes"] if s.get("voice")]; span = (v[-1]["voice"]["endFrame"] - v[0]["voice"]["startFrame"]) / sb.get("fps", 30)
chars = sum(len(re.sub(r"[，。？！、；：\s]", "", s.get("narration") or "")) for s in sc["scenes"])
rate = chars / span; at = max(1.0, round(4.35 / rate, 3))
fails = list(g["fails"])
if not (115 <= p["f0Median"] <= 135): fails.append(f"音高 {p['f0Median']} Hz 不在 115–135")
if p.get("f0Iqr", 0) < 38: fails.append(f"起伏 IQR {p.get('f0Iqr')} <38")
if at > 1.12: fails.append(f"語速：原始含停頓 {rate:.2f} 字/秒，要 atempo {at} >1.12 才到 4.3")
rec = {"n": n, "f0": p["f0Median"], "iqr": p.get("f0Iqr"), "timbre": g.get("timbre"), "retroflex": {k: (g.get("retroflex") or {}).get(k) for k in ("n", "bad", "badPct", "chMedian")},
       "riskBad": [f"{r['scene']} {r['ch']}@{r['t']}" for r in (g.get("retroflex") or {}).get("riskBad", [])], "rawRate": round(rate, 2), "atempo": min(at, 1.12), "fails": fails, "pass": not fails}
J = json.load(open(gj)); J.append(rec); json.dump(J, open(gj, "w"), ensure_ascii=False, indent=1)
print(("✔ 全過" if rec["pass"] else "✖ 不過：" + "；".join(fails)), json.dumps({k: rec[k] for k in ("f0", "iqr", "timbre", "retroflex", "rawRate", "atempo")}, ensure_ascii=False))
sys.exit(0 if rec["pass"] else 3)
PY
  RC=$?
  if [ $RC = 0 ]; then cp out/$SLUG-gate-take-$N.wav out/$SLUG-take.orig.wav; backup_take out/$SLUG-take.orig.wav; echo "✔ 收下第 $N 抽 → out/$SLUG-take.orig.wav"; exit 0; fi
done
BEST=$(python3 - "$GJ" "$MAX" <<'PY'
import json, sys
J = json.load(open(sys.argv[1]))[-int(sys.argv[2]):]
b = min(J, key=lambda r: (len(r["fails"]), r["retroflex"].get("badPct") or 99)); print(b["n"])
PY
)
cp out/$SLUG-gate-take-$BEST.wav out/$SLUG-take.orig.wav; backup_take out/$SLUG-take.orig.wav
echo "⚠️ $MAX 抽都不全過，選第 $BEST 抽（不過項最少）→ out/$SLUG-take.orig.wav；不准後製救，回報時標 ⚠️"
exit 4
