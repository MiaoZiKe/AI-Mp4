#!/bin/bash
# tech-type-ai（T-2 AI 為什麼用顯示卡晶片）v8（12-06 #134）實跑指令：把 plan-v7.md 3.2／3.5 的步調環境變數一次帶齊。本腳本不送任何 TTS 請求、不渲染。
# 用法：
#   bash videos/tech-type-ai/run-v8.sh gen                     # 配音前：產 script.json（念稿、hl／co 旗標、hold 0.80、ramp 12）
#   bash videos/tech-type-ai/run-v8.sh post [--take=<wav>]     # atempo 固定 1.12（沒給就自動帶；給別的值 pace v9 會擋）
#                                                               # 配音後（抽選定、tone-check 過、人耳過）：make-tech --dry（resplit→align→validate→layout-check→pace v7）
#                                                               # → 依新時間軸重跑 genscript（公司卡延長依 timeline）→ 再 validate／layout-check
#   bash videos/tech-type-ai/run-v8.sh pace                    # 只跑語速＋鏡頭關卡
# 數值出處：plan-v7.md 3.2（換幕停頓 tail 0.95 秒＝hold 0.80＋headSec 0.15（12-04 乙案，第 39 條換幕也 ≤1 秒）；SILENCE_MAX 1.0、GAP_MAX 1.0）、3.5（轉場 15 幀、推鏡 12 幀）。
set -eu
cd "$(dirname "$0")/../.."
export TECH_HOLD=0.55        # 12-06 #134：換幕只留 0.6–0.8 秒 → hold 0.55＋headSec 0.15＝0.70
export TECH_RAMP=12          # genscript 推鏡／動作 ramp 幀數（v6＝6）
export ALIGN_TRANS=15        # align 轉場幀數（其他片預設 10）
export ALIGN_SILENCE_MAX=0.8 # 換幕無聲上限 0.8（#134）
export ALIGN_GAP_MAX=0.8     # 原始錄音換幕間隔上限 0.8（不大於 tail 上限）
export PACE_PROFILE=v9       # 12-11 Andy（旁白不合格＋步調過快）：atempo 固定 1.12、字速只記錄、鏡頭 ≥75 幀／標籤 ≥60 幀（v8 作廢）
SLUG=tech-type-ai
case "${1:-}" in
  gen)
    python3 videos/$SLUG/genscript.py ;;
  post)
    shift
    case " $* " in *" --atempo="*) ;; *) set -- "$@" --atempo=1.12 ;; esac
    python3 videos/$SLUG/genscript.py
    bash scripts/three/make-tech.sh $SLUG --dry --ver=v7 "$@"   # 內含 pace-check --profile=v9（PACE_PROFILE）；不過就停，這一抽不用
    python3 videos/$SLUG/genscript.py                            # 公司卡延長（第 40 條）依新 timeline 重算（不動 cue 時間，語速結果不變）
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG ;;
  pace)
    python3 scripts/three/pace-check.py $SLUG --profile=v9 --atempo=1.12 ;;
  *) echo "用法：bash videos/$SLUG/run-v8.sh gen|post|pace"; exit 2 ;;
esac
