#!/bin/bash
# tech-type-mcu v2（12-11 Andy「T-4 MCU 也需要快點」，主控轉）：不重配、用同一抽（videos/tech-type-mcu/take/take-20261211-093108-f0137.9-reject1.orig.wav），
#   整篇 atempo 1.05（ffmpeg atempo，不移調）、每幕念完停 0.7 秒（原 1.0）＋換幕後 0.15 秒開口；pace 用 v9q（念完到下一幕開口 0.70–0.95 秒）。
#   步調下限照舊（layout-check「步調」：鏡頭 ≥75 幀、標籤 ≥60 幀、每幕 ≤2 張）。v1 的 run-v8.sh 不動。本腳本不送 TTS 請求、不渲染（渲染走 Actions render-chunks）。
# 用法：bash videos/tech-type-mcu/run-v2.sh post    # genscript → make-tech --dry（換配音＋atempo 1.05＋resplit＋align＋validate＋layout＋pace v9q）→ genscript → validate／layout-check
#       bash videos/tech-type-mcu/run-v2.sh pace
set -eu
cd "$(dirname "$0")/../.."
export TECH_HOLD=0.7 TECH_SPEED=4.83 TECH_RAMP=12 ALIGN_TRANS=15 ALIGN_SILENCE_MAX=0.85 ALIGN_GAP_MAX=0.85 PACE_PROFILE=v9q NODE_USE_ENV_PROXY=1
SLUG=tech-type-mcu; TAKE=videos/$SLUG/take/take-20261211-093108-f0137.9-reject1.orig.wav; AT=1.05
case "${1:-}" in
  post)
    python3 videos/$SLUG/genscript.py
    bash scripts/three/make-tech.sh $SLUG --dry --ver=v2 --take=$TAKE --atempo=$AT
    python3 videos/$SLUG/genscript.py
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG ;;
  pace)
    python3 scripts/three/pace-check.py $SLUG --profile=v9q --atempo=$AT ;;
  *) echo "用法：bash videos/$SLUG/run-v2.sh post|pace"; exit 2 ;;
esac
