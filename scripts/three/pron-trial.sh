#!/bin/bash
# 讀音候選試配（2026-12-04 Andy 退 tech-upstream v6：益隆念成以隆、種不標準）。
# 用法：bash scripts/three/pron-trial.sh [slug=tech-upstream]   → 花 2 次 TTS 請求（每份候選稿 1 次，兩份順序相反＝每個候選 2 抽）
# 流程：tts-take.mjs --audition（正式模型與音色、同一份導演筆記）→ fa.py 逐字對齊 → tone-check.py 量聲調、切短 wav 到 renders/v7-pron/
# 429 每日額度就停（不換模型頂替：別的模型的讀音不代表正式模型）。
set -u
SLUG=${1:-tech-upstream}; cd "$(dirname "$0")/../.."
C=videos/$SLUG/v7-pron; O=out/v7-pron; mkdir -p $O renders/v7-pron
python3 scripts/three/tts-budget.py || true
for r in 1 2; do
  [ -f $O/v7pron-r$r.wav ] || NODE_USE_ENV_PROXY=1 node scripts/tts-take.mjs "$SLUG" --audition=v7pron-r$r --script=$C/cand-r$r.json --out=$O || { echo "⚠️ 第 $r 份試配失敗（多半是額度）"; exit 1; }
done
python3 - "$C" "$O" <<'PY'
import json,sys
C,O=sys.argv[1:]
J=[]
for r in (1,2):
    s=json.load(open(f'{C}/cand-r{r}.json'))
    J.append({'id':f'r{r}','file':f'{O}/v7pron-r{r}.wav','text':''.join(x['tts'] for x in s['scenes'])})
json.dump(J,open(f'{O}/trialjobs.json','w'),ensure_ascii=False)
PY
.venv/bin/python -I scripts/fa.py < $O/trialjobs.json > $O/trialfa.json
.venv/bin/python -I scripts/three/tone-check.py $O/trialfa.json $O/trialjobs.json --clips=renders/v7-pron/trial --json=$O/trialtone.json 2>/dev/null
