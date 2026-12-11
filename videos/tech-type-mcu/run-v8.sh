#!/bin/bash
# tech-type-mcu（T-4 微控制器 MCU）實跑指令：步調環境變數一次帶齊。本腳本不送任何 TTS 請求、不渲染。
# 12-11 Andy 新規（主控轉，取代 T-2 加速設定；lessons #164，同 T-3）：配音一律原速 atempo 1.00、每幕念完停 1.0 秒再換幕（換幕後 0.15 秒開口）。
#   pace 用 v9p＝v9（atempo ≤1.12 上限保留、不准 <1.0、字速只記錄、layout-check「步調」）＋念完到下一幕開口 1.00–1.20 秒。
# 用法：
#   bash videos/tech-type-mcu/run-v8.sh gen                     # 配音前：產 script.json（原速字速 4.60、念完停 1.0 秒）
#   bash videos/tech-type-mcu/run-v8.sh silent                  # 無聲時間軸：genscript → silent-timeline → genscript
#   bash videos/tech-type-mcu/run-v8.sh post [--take=<wav>]     # 配音後：make-tech --dry（atempo 沒給自動帶 1.00）→ 依新時間軸重跑 genscript → validate／layout-check
#   bash videos/tech-type-mcu/run-v8.sh pace                    # 只跑語速＋鏡頭關卡（atempo 1.00）
set -eu
cd "$(dirname "$0")/../.."
export TECH_HOLD=1.0         # 念完停 1.0 秒再換幕
export TECH_SPEED=4.60       # 原速字速（T-2 v4 人聲段 5.16 字／秒 ÷ atempo 1.12 反推），只用在無聲估算
export TECH_RAMP=12          # genscript 推鏡／動作 ramp 幀數
export ALIGN_TRANS=15        # align 轉場幀數
export ALIGN_SILENCE_MAX=1.15 # 換幕無聲上限＝念完停 1.0＋開口前 0.15
export ALIGN_GAP_MAX=1.15    # 原始錄音換幕間隔上限（同上）
export PACE_PROFILE=v9p      # 見檔頭
export NODE_USE_ENV_PROXY=1
SLUG=tech-type-mcu
case "${1:-}" in
  gen)
    python3 videos/$SLUG/genscript.py ;;
  silent)
    python3 videos/$SLUG/genscript.py
    node scripts/three/silent-timeline.mjs $SLUG
    python3 videos/$SLUG/genscript.py ;;
  post)
    shift
    case " $* " in *" --atempo="*) ;; *) set -- "$@" --atempo=1.00 ;; esac
    python3 videos/$SLUG/genscript.py
    bash scripts/three/make-tech.sh $SLUG --dry --ver=v7 "$@"   # 內含 pace-check --profile=v9p（PACE_PROFILE）；不過就停
    python3 videos/$SLUG/genscript.py                            # 公司卡（第 40 條）依新 timeline 重算
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG ;;
  pace)
    python3 scripts/three/pace-check.py $SLUG --profile=v9p --atempo=1.00 ;;
  *) echo "用法：bash videos/$SLUG/run-v8.sh gen|silent|post|pace"; exit 2 ;;
esac
