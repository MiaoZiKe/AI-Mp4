#!/bin/bash
# 科技片「音高關卡」配音（2026/11/24 Andy 聽出矽晶圓與光罩的旁白音色差很多）：
#   整篇配音一次 → 量原始錄音音高中位數（voice-measure.py 的 f0Median）→ 落在 120–135 Hz 才收下；
#   不合格就把這版存成 out/<slug>-take-reject-N.wav 再重配，最多共 3 次 TTS 請求；
#   3 次都不合格 → 停（12-11 Andy 判 T-2 旁白不合格後改：不准挑一抽硬交，結束碼 3，不產 out/<slug>-take.orig.wav）。
# 12-11 收件關卡（每抽都跑，任一不過＝reject 重抽）：
#   ① 音高 f0 中位 126–136 Hz（lessons #96 金手指）② 起伏 IQR ≥6.5 半音（#134）
#   ③ 轉文字比稿 asr-gate 全幕過（#140）④ voice-gate：捲舌念偏 ≤10%、ㄔ 重心中位 ≤6500 Hz（音色第 2 關一起判）
#   ③④ 要逐字時間軸：每抽配完先 align（ALIGN_PROVIDER=fa、ALIGN_SKIP_TRANSCRIBE=1，不呼叫其他 API）。每抽原始錄音（收或退）當下進 git。
# 收下（或選中）的原始錄音複製到 out/<slug>-take.orig.wav，接著用 make-tech.sh --take=out/<slug>-take.orig.wav。
# 每次結果寫進 videos/<slug>/tts-pitch.json。
# 用法：bash scripts/three/tts-pitch-take.sh <slug> [--max=3] [--pitch-min=110] [--pitch-max=150]
# 注意：tts-take.mjs 以「念稿＋音色＋提示」的雜湊快取原始錄音（public/audio/<slug>/.take-<hash>.raw.wav），
#       而 make-tech.sh 會把那個檔換成 atempo 後的版本 → 一律帶 --force 才會真的重新生成；舊檔先備份到 out/old-<slug>-take/。
set -u
# 2026-11-25：配音一次只送一支（flock out/.tts.lock），避免兩支同時配音撞到「每分鐘」額度；每分鐘額度 tts-take.mjs 會自動等待重送。
SLUG=${1:-}; shift || true
[ -z "$SLUG" ] && { echo "用法：bash scripts/three/tts-pitch-take.sh <slug> [--max=3]"; exit 2; }
MAX=3
PMIN=${TTS_PITCH_MIN:-110}; PMAX=${TTS_PITCH_MAX:-150}   # 12-11：音高窗可調（--pitch-min／--pitch-max 或環境變數 TTS_PITCH_MIN／TTS_PITCH_MAX）；預設 110–150（Andy 12-11 更正：不卡 126–136，以 IC-8 核准片 147.7 Hz 為參考），要更嚴的室自己帶參數
for a in "$@"; do case $a in --max=*) MAX=${a#*=};; --pitch-min=*) PMIN=${a#*=};; --pitch-max=*) PMAX=${a#*=};; *) echo "不認得的參數：$a"; exit 2;; esac; done
cd "$(dirname "$0")/../.."
LO=$PMIN; HI=$PMAX; IQRSEMI=6.5   # 12-11：音高窗見上方 PMIN／PMAX；#134 起伏 ≥6.5 半音。舊值：   # 2026-12-07 Andy 最後一次說明：男聲 110–150 Hz 都可以   # 2026-11-27 晚 Andy：「音高控制 115~135 先這樣」（封裝材料 117.6 Hz／起伏 38.8 OK）
V=videos/$SLUG; [ -f $V/script.json ] || { echo "找不到 $V/script.json"; exit 2; }
PJ=$V/tts-pitch.json
# 配音規範確認（2026/12/11 Andy：「以後配音前都需要看規範」）：videos/<slug>/voice-ack.md 要寫「已讀配音規範 vN」（N＝docs/channels/tech-voice-rules.md 的版本）＋9 條逐條自查，否則不送請求
RV=$(grep -m1 -oE '版本：v[0-9]+' docs/channels/tech-voice-rules.md | grep -oE '[0-9]+$')
ACK=$V/voice-ack.md
[ -n "$RV" ] || { echo "✖ 讀不到 docs/channels/tech-voice-rules.md 的版本號，不送 TTS"; exit 5; }
[ -f "$ACK" ] || { echo "✖ 沒有 $ACK（先讀 docs/channels/tech-voice-rules.md v$RV，寫「已讀配音規範 v$RV」＋逐條自查），不送 TTS"; exit 5; }
grep -q "已讀配音規範 v$RV" "$ACK" || { echo "✖ $ACK 沒寫「已讀配音規範 v$RV」（規範已更新到 v$RV），不送 TTS"; exit 5; }
NCHK=$(grep -cE '^\s*[-*]?\s*\[x\]\s*[1-9]' "$ACK"); [ "$NCHK" -ge 9 ] || { echo "✖ $ACK 逐條自查只有 $NCHK 條打勾（要 1–9 條都 [x]），不送 TTS"; exit 5; }
node scripts/three/tech-preflight.mjs "$SLUG" --stage=tts || { echo "✖ preflight 沒過，不送 TTS（照 docs/channels/tech-gate-card.md 補齊）"; exit 3; }
python3 scripts/three/tts-budget.py --need "$MAX" || { echo "✖ 額度不夠 $MAX 次請求，不開錄"; exit 4; }   # 12-11：開錄前就確認 $MAX 次都夠   # 11-25 印額度；12-07 改成不夠就擋
RAWREL=$(node scripts/tts-take.mjs "$SLUG" --hash) || exit 1
RAW=public/$RAWREL
BK=out/old-$SLUG-take; mkdir -p "$BK" out
[ -f "$RAW" ] && cp -n "$RAW" "$BK/$(basename "$RAW").$(date +%H%M%S)"

measure() { .venv/bin/python -I scripts/voice-measure.py "$1" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['f0Median'],d['f0IqrSemi'],d['f0Range1090Semi'])"; }   # f0 中位、IQR 半音、10–90% 半音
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
backup_take() { # file f0 [tag]
  local D=$V/take; mkdir -p "$D"
  local B="$D/take-$(date +%Y%m%d-%H%M%S)-f0$2${3:+-$3}.orig.wav"
  cp "$1" "$B" && git add -f "$B" "$PJ" 2>/dev/null
  git commit -q -m "$SLUG：配音原始錄音備份（f0 $2 Hz，額度珍貴，勿遺失）" -- "$B" "$PJ" 2>/dev/null \
    && for i in 1 2 3 4; do git push -q origin HEAD:"$(git rev-parse --abbrev-ref HEAD | grep -v '^HEAD$' || echo claude/$SLUG)" 2>/dev/null && { echo "✔ 原始錄音已備份並推送：$B"; return 0; }; sleep $((i*3)); done
  echo "⚠️ 原始錄音備份未推送成功，請手動 git push：$B"
}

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
  read F IQ R19 <<<"$(measure "$RAW")"; SEC=$(python3 -c "import wave;w=wave.open('$RAW');print(round(w.getnframes()/w.getframerate(),2))")
  WHY=""
  python3 -c "import sys;sys.exit(0 if $LO<=$F<=$HI else 1)" || WHY="$WHY f0 $F 不在 $LO–$HI；"
  python3 -c "import sys;sys.exit(0 if $IQ>=$IQRSEMI else 1)" || WHY="$WHY IQR $IQ <$IQRSEMI 半音；"
  # ③④ 逐字關卡：先 align（fa、不聽寫），再 asr-gate、voice-gate
  if ALIGN_PROVIDER=fa ALIGN_SKIP_TRANSCRIBE=1 npm run -s align "$SLUG" -- --force > out/$SLUG-pitch-align-$N.log 2>&1; then
    .venv/bin/python scripts/asr-gate.py "$SLUG" --json=out/$SLUG-asr-$N.json > out/$SLUG-asr-$N.log 2>&1; AG=$?
    ASR=$(python3 -c "import json,sys;d=json.load(open(sys.argv[1]));print('、'.join(f\"{r['scene']} {round(r['cer']*100)}%{'✖' if r.get('blocked') else ''}\" for r in d['scenes']))" out/$SLUG-asr-$N.json 2>/dev/null || echo "見 out/$SLUG-asr-$N.log")
    [ "$AG" = 0 ] || WHY="$WHY asr-gate 擋（$(grep -oE '^✖ 擋 s[0-9]+' out/$SLUG-asr-$N.log | sed 's/✖ 擋 //' | tr '\n' ' ')）；"
    VG=$(.venv/bin/python -I scripts/three/voice-gate.py "$SLUG" --raw "$RAW" --json 2>/dev/null | tail -1)
    CURL=$(python3 -c "import json,sys;r=json.loads(sys.argv[1]).get('retroflex',{});print(f\"{r.get('bad')}/{r.get('n')}（{r.get('badPct')}%）ㄔ{r.get('chMedian')}Hz\")" "$VG" 2>/dev/null)
    python3 -c "import json,sys;sys.exit(0 if json.loads(sys.argv[1])['pass'] else 1)" "$VG" 2>/dev/null \
      || WHY="$WHY voice-gate 不過（$(python3 -c "import json,sys;print('、'.join(json.loads(sys.argv[1])['fails']))" "$VG" 2>/dev/null)）；"
  else
    ASR="—"; CURL="—"; WHY="$WHY align 失敗（out/$SLUG-pitch-align-$N.log）；"
  fi
  NOTE="f0 $F Hz、IQR $IQ 半音、10–90% $R19 半音、捲舌 $CURL、asr $ASR"
  echo "  第 $N 抽：$NOTE"
  if [ -z "$WHY" ]; then
    cp "$RAW" out/$SLUG-take.orig.wav
    record "$N" "$F" "$SEC" 1 "out/$SLUG-take.orig.wav" "合格：$NOTE"
    close_run "out/$SLUG-take.orig.wav" "$F" "accepted"
    backup_take "out/$SLUG-take.orig.wav" "$F"
    echo "✔ 第 $N 次合格（${SEC}s）→ out/$SLUG-take.orig.wav"; exit 0
  fi
  REJ=out/$SLUG-take-reject-$N.wav; cp "$RAW" "$REJ"
  record "$N" "$F" "$SEC" 0 "$REJ" "不合格：$WHY｜$NOTE"
  backup_take "$REJ" "$F" "reject$N"
  echo "✖ 第 $N 次不合格（${SEC}s）：$WHY → $REJ"
done
python3 - "$PJ" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); r=d["runs"][-1]
if not r.get("closed"):
    r.update(closed=True,chosen=None,chosenF0=None,status="rejected-all"); json.dump(d,open(p,"w"),ensure_ascii=False,indent=1); open(p,"a").write("\n")
PY
git commit -q -m "$SLUG：配音 $MAX 抽都不合格（紀錄 tts-pitch.json）" -- "$PJ" 2>/dev/null && git push -q origin HEAD:"$(git rev-parse --abbrev-ref HEAD)" 2>/dev/null
echo "✖ $MAX 次都不合格，停止（不挑一抽硬交）；每抽數字見 $PJ"
exit 3
