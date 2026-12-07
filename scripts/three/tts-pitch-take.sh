#!/bin/bash
# 科技片「音高關卡」配音（2026/11/24 Andy 聽出矽晶圓與光罩的旁白音色差很多）：
#   整篇配音一次 → 量原始錄音音高中位數（voice-measure.py 的 f0Median）→ 落在 120–135 Hz 才收下；
#   不合格就把這版存成 out/<slug>-take-reject-N.wav 再重配，最多共 3 次 TTS 請求；
#   3 次都不合格 → 選最接近基準 121.5 Hz 的那版，輸出標 ⚠️。
# 收下（或選中）的原始錄音複製到 out/<slug>-take.orig.wav，接著用 make-tech.sh --take=out/<slug>-take.orig.wav。
# 每次結果寫進 videos/<slug>/tts-pitch.json。
# 用法：bash scripts/three/tts-pitch-take.sh <slug> [--max=3]
# 注意：tts-take.mjs 以「念稿＋音色＋提示」的雜湊快取原始錄音（public/audio/<slug>/.take-<hash>.raw.wav），
#       而 make-tech.sh 會把那個檔換成 atempo 後的版本 → 一律帶 --force 才會真的重新生成；舊檔先備份到 out/old-<slug>-take/。
set -u
# 2026-11-25：配音一次只送一支（flock out/.tts.lock），避免兩支同時配音撞到「每分鐘」額度；每分鐘額度 tts-take.mjs 會自動等待重送。
SLUG=${1:-}; shift || true
[ -z "$SLUG" ] && { echo "用法：bash scripts/three/tts-pitch-take.sh <slug> [--max=3]"; exit 2; }
MAX=3
for a in "$@"; do case $a in --max=*) MAX=${a#*=};; *) echo "不認得的參數：$a"; exit 2;; esac; done
cd "$(dirname "$0")/../.."
LO=110; HI=150; BASE=130; IQRMIN=38   # 2026-12-07 Andy 最後一次說明：男聲 110–150 Hz 都可以   # 2026-11-27 晚 Andy：「音高控制 115~135 先這樣」（封裝材料 117.6 Hz／起伏 38.8 OK）
V=videos/$SLUG; [ -f $V/script.json ] || { echo "找不到 $V/script.json"; exit 2; }
PJ=$V/tts-pitch.json
node scripts/three/tech-preflight.mjs "$SLUG" --stage=tts || { echo "✖ preflight 沒過，不送 TTS（照 docs/channels/tech-gate-card.md 補齊）"; exit 3; }
python3 scripts/three/tts-budget.py --need 1 || { echo "✖ 額度不夠整支稿一次請求，不開錄"; exit 4; }   # 11-25 印額度；12-07 改成不夠就擋
RAWREL=$(node scripts/tts-take.mjs "$SLUG" --hash) || exit 1
RAW=public/$RAWREL
BK=out/old-$SLUG-take; mkdir -p "$BK" out
[ -f "$RAW" ] && cp -n "$RAW" "$BK/$(basename "$RAW").$(date +%H%M%S)"

f0() { .venv/bin/python -I scripts/voice-measure.py "$1" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['f0Median'] if d.get('f0Iqr',99)>=$IQRMIN else -d['f0Median'])"; }   # 起伏太小（平板）回傳負值＝不合格
record() { # n f0 sec accepted file note
  python3 - "$PJ" "$@" <<'PY'
import json,os,sys,datetime
p,n,f0,sec,acc,file,note=sys.argv[1:8]
d=json.load(open(p)) if os.path.exists(p) else {"rule":"f0Median 120–135 Hz 才收下（基準 121.5 Hz＝光罩-1／光罩-2 實測），最多 3 次請求","runs":[]}
if n=="1" or not d["runs"] or d["runs"][-1].get("closed"): d["runs"].append({"startedAt":datetime.datetime.now(datetime.timezone.utc).isoformat(),"attempts":[]})
r=d["runs"][-1]
r["attempts"].append({"n":int(n),"at":datetime.datetime.now(datetime.timezone.utc).isoformat(),"f0Median":float(f0) if f0 else None,"sec":float(sec) if sec else None,"accepted":acc=="1","file":file,"note":note})
json.dump(d,open(p,"w"),ensure_ascii=False,indent=1); open(p,"a").write("\n")
PY
}
close_run() { # chosenFile f0 status
  python3 - "$PJ" "$@" <<'PY'
import json,sys
p,f,f0,st=sys.argv[1:5]
d=json.load(open(p)); r=d["runs"][-1]; r.update(closed=True,chosen=f,chosenF0=float(f0),status=st)
json.dump(d,open(p,"w"),ensure_ascii=False,indent=1); open(p,"a").write("\n")
PY
}

# 2026-12-07 IC-8：新配音原檔隨環境重建消失、額度又用完而無法渲染 → 收下（或選中）的原始錄音一律立刻備份進 git 並推上去。
backup_take() { # file f0
  local D=$V/take; mkdir -p "$D"
  local B="$D/take-$(date +%Y%m%d-%H%M%S)-f0$2.orig.wav"
  cp "$1" "$B" && git add -f "$B" "$PJ" 2>/dev/null
  git commit -q -m "$SLUG：配音原始錄音備份（f0 $2 Hz，額度珍貴，勿遺失）" -- "$B" "$PJ" 2>/dev/null \
    && for i in 1 2 3 4; do git push -q origin HEAD:"$(git rev-parse --abbrev-ref HEAD | grep -v '^HEAD$' || echo claude/$SLUG)" 2>/dev/null && { echo "✔ 原始錄音已備份並推送：$B"; return 0; }; sleep $((i*3)); done
  echo "⚠️ 原始錄音備份未推送成功，請手動 git push：$B"
}

BEST=""; BESTF=""; BESTD=999
for N in $(seq 1 "$MAX"); do
  echo "▶ 第 $N 次配音（TTS 請求 1 次）：$(TZ=Asia/Taipei date '+%H:%M:%S')"
  [ "$N" -gt 1 ] && { python3 scripts/three/tts-budget.py --need 1 || { echo "✖ 第 $N 次前額度不夠，停止（已收的錄音保留）"; break; }; }
  if ! PITCH_GATE=1 TTS_NO_RETRY=1 NODE_USE_ENV_PROXY=1 flock out/.tts.lock node scripts/tts-take.mjs "$SLUG" --force > out/$SLUG-pitch-take-$N.log 2>&1; then
    tail -5 out/$SLUG-pitch-take-$N.log
    # 已生成原始錄音但後段（對齊）失敗時仍可量；沒有音檔就停
    if ! grep -q "^✔ public/" out/$SLUG-pitch-take-$N.log; then
      record "$N" "" "" 0 "" "請求失敗：$(grep -m1 '✖' out/$SLUG-pitch-take-$N.log)"
      echo "✖ 第 $N 次請求失敗，停止（不重試、不換帳號）"; break
    fi
  fi
  F=$(f0 "$RAW"); SEC=$(python3 -c "import wave;w=wave.open('$RAW');print(round(w.getnframes()/w.getframerate(),2))")
  D=$(python3 -c "print(abs($F-$BASE))")
  if python3 -c "import sys;sys.exit(0 if $LO<=$F<=$HI else 1)"; then
    cp "$RAW" out/$SLUG-take.orig.wav
    record "$N" "$F" "$SEC" 1 "out/$SLUG-take.orig.wav" "合格"
    close_run "out/$SLUG-take.orig.wav" "$F" "accepted"
    backup_take "out/$SLUG-take.orig.wav" "$F"
    echo "✔ 第 $N 次 f0Median $F Hz（${SEC}s）合格 → out/$SLUG-take.orig.wav"; exit 0
  fi
  REJ=out/$SLUG-take-reject-$N.wav; cp "$RAW" "$REJ"
  record "$N" "$F" "$SEC" 0 "$REJ" "超出 $LO–$HI Hz"
  echo "✖ 第 $N 次 f0Median $F Hz（${SEC}s）不合格 → $REJ"
  if python3 -c "import sys;sys.exit(0 if $D<$BESTD else 1)"; then BEST=$REJ; BESTF=$F; BESTD=$D; fi
done
[ -z "$BEST" ] && { echo "✖ 沒有任何可用的錄音"; exit 1; }
cp "$BEST" out/$SLUG-take.orig.wav
close_run "$BEST" "$BESTF" "fallback-closest"
backup_take "out/$SLUG-take.orig.wav" "$BESTF"
echo "⚠️ $MAX 次都不在 $LO–$HI Hz，選最接近 $BASE Hz 的 $BEST（$BESTF Hz）→ out/$SLUG-take.orig.wav；make-tech.sh 需加 --allow-pitch"
exit 3
