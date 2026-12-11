#!/bin/bash
# tech-asm 實跑指令（照 tech-type-mcu run-v2.sh）：整篇 atempo 1.05（不移調）、每幕念完停 0.7 秒＋換幕後 0.15 秒開口；pace v9q。
#   步調下限：layout-check「步調」（鏡頭 ≥75 幀、標籤 ≥60 幀、每幕 ≤2 張）。本腳本不送 TTS 請求、不渲染（渲染走 Actions render-chunks）。
# 用法：bash videos/tech-asm/run-v2.sh silent             # 無聲時間軸：genscript → silent-timeline → genscript（片尾版本用 ASM_END=A|B）
#       bash videos/tech-asm/run-v2.sh post --take=<wav>  # 配音後：make-tech --dry（換配音＋atempo 1.05＋resplit＋align＋validate＋layout＋pace v9q）→ genscript → validate／layout-check
#       bash videos/tech-asm/run-v2.sh pace
set -eu
cd "$(dirname "$0")/../.."
export TECH_HOLD=0.7 TECH_SPEED=4.83 TECH_RAMP=12 ALIGN_TRANS=15 ALIGN_SILENCE_MAX=0.85 ALIGN_GAP_MAX=0.85 PACE_PROFILE=v9q NODE_USE_ENV_PROXY=1
SLUG=tech-asm; AT=1.05
case "${1:-}" in
  silent)
    python3 videos/$SLUG/genscript.py
    node scripts/three/silent-timeline.mjs $SLUG
    python3 videos/$SLUG/genscript.py ;;
  post)
    shift
    python3 videos/$SLUG/genscript.py
    bash scripts/three/make-tech.sh $SLUG --dry --ver=v1 --atempo=$AT "$@"
    python3 videos/$SLUG/genscript.py
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG ;;
  pace)
    python3 scripts/three/pace-check.py $SLUG --profile=v9q --atempo=$AT ;;
  *) echo "用法：bash videos/$SLUG/run-v2.sh silent|post|pace"; exit 2 ;;
esac
