#!/bin/bash
# tech-type-power（T-3 電源管理晶片）實跑指令：步調環境變數一次帶齊。本腳本不送任何 TTS 請求、不渲染。
# 兩組設定（RUN_PROFILE 切換，預設 v2）：
#   v1：12-11 Andy 新規（主控轉，取代 T-2 加速設定）：配音原速 atempo 1.00、每幕念完停 1.0 秒再換幕（換幕後 0.15 秒開口）。
#       pace v9p＝v9（atempo ≤1.12 上限保留、不准 <1.0、字速只記錄、layout-check「步調」）＋念完到下一幕開口 1.00–1.20 秒。
#   v2：12-11 Andy 看 v1：「T-3 速度可以快點」→ 同一抽原始錄音整篇 atempo 1.05（只變速不移調）、念完停 0.7 秒（換幕後 0.15 秒開口）。
#       pace v9q＝v9 規則＋念完到下一幕開口 0.65–0.85 秒＋atempo 固定 1.05。
#   切回 v1：RUN_PROFILE=v1 bash videos/tech-type-power/run-v8.sh post
# 用法：
#   bash videos/tech-type-power/run-v8.sh gen                     # 產 script.json（holdSec 依設定；時間軸是配音版，不要跑 silent）
#   bash videos/tech-type-power/run-v8.sh silent                  # 無聲時間軸：genscript → silent-timeline → genscript（配音後不要跑）
#   bash videos/tech-type-power/run-v8.sh post [--take=<wav>]     # 配音後：make-tech --dry（--take 沒給自動帶同一抽原始錄音、--atempo 沒給自動帶設定值）→ 依新時間軸重跑 genscript → validate／layout-check
#   bash videos/tech-type-power/run-v8.sh pace                    # 只跑語速＋鏡頭關卡
set -eu
cd "$(dirname "$0")/../.."
RUN_PROFILE=${RUN_PROFILE:-v2}
TAKE_WAV=videos/tech-type-power/take/take-20261211-080351-f0136.4.orig.wav   # 第 1 抽原始錄音（md5 9fbca76ea57dc6f411280ad40598e2f2），v1／v2 共用
case "$RUN_PROFILE" in
  v1)
    export TECH_HOLD=1.0          # 念完停 1.0 秒再換幕
    export ALIGN_SILENCE_MAX=1.15 # 換幕無聲上限＝念完停 1.0＋開口前 0.15
    export ALIGN_GAP_MAX=1.15     # 原始錄音換幕間隔上限（同上）
    export PACE_PROFILE=v9p
    ATEMPO=1.00 ;;
  v2)
    export TECH_HOLD=0.7          # 念完停 0.7 秒再換幕
    export ALIGN_SILENCE_MAX=0.83 # 換幕無聲上限＝念完停 0.7＋開口前 0.15，減 0.02 抵幀取整（0.85 時量到 0.87）
    export ALIGN_GAP_MAX=0.83     # 原始錄音換幕間隔上限（同上）
    export PACE_PROFILE=v9q
    ATEMPO=1.05 ;;
  *) echo "RUN_PROFILE 只能是 v1 或 v2"; exit 2 ;;
esac
export TECH_SPEED=4.60       # 原速字速（T-2 v4 人聲段 5.16 字／秒 ÷ atempo 1.12 反推），只用在無聲估算
export TECH_RAMP=12          # genscript 推鏡／動作 ramp 幀數
export ALIGN_TRANS=15        # align 轉場幀數
echo "▶ run-v8.sh 設定 $RUN_PROFILE：atempo $ATEMPO、念完停 $TECH_HOLD 秒、換幕無聲上限 $ALIGN_SILENCE_MAX、pace $PACE_PROFILE"
export NODE_USE_ENV_PROXY=1
SLUG=tech-type-power
case "${1:-}" in
  gen)
    python3 videos/$SLUG/genscript.py ;;
  silent)
    python3 videos/$SLUG/genscript.py
    node scripts/three/silent-timeline.mjs $SLUG
    python3 videos/$SLUG/genscript.py ;;
  post)
    shift
    case " $* " in *" --atempo="*) ;; *) set -- "$@" --atempo=$ATEMPO ;; esac
    case " $* " in *" --take="*) ;; *) set -- "$@" --take=$TAKE_WAV ;; esac   # atempo 只在有 --take 時才會重做 raw.wav
    python3 videos/$SLUG/genscript.py
    bash scripts/three/make-tech.sh $SLUG --dry --ver=v7 "$@"   # 內含 pace-check --profile=$PACE_PROFILE；不過就停
    python3 videos/$SLUG/genscript.py                            # 公司卡（第 40 條）依新 timeline 重算
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG ;;
  pace)
    python3 scripts/three/pace-check.py $SLUG --profile=$PACE_PROFILE --atempo=$ATEMPO ;;
  *) echo "用法：bash videos/$SLUG/run-v8.sh gen|silent|post|pace"; exit 2 ;;
esac
