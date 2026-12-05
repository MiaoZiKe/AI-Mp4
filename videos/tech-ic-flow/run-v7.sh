#!/bin/bash
# tech-ic-flow v7 實跑指令：把 plan.md 3.2／3.5 的步調環境變數一次帶齊。本腳本不送任何 TTS 請求、不渲染。
# 用法：
#   bash videos/tech-ic-flow/run-v7.sh gen                     # 配音前：產 script.json（念稿、hl／co 旗標、hold 0.80、ramp 12）
#   bash videos/tech-ic-flow/run-v7.sh post [--take=<wav>] [--atempo=1.0]
#                                                               # 配音後（抽選定、tone-check 過、人耳過）：make-tech --dry（resplit→align→validate→layout-check→pace v7）
#                                                               # → 依新時間軸重跑 genscript（公司卡延長依 timeline）→ 再 validate／layout-check
#   bash videos/tech-ic-flow/run-v7.sh pace                    # 只跑語速＋鏡頭關卡
# 數值出處：plan.md 3.2（換幕停頓 tail 0.95 秒＝hold 0.80＋headSec 0.15（12-04 乙案，第 39 條換幕也 ≤1 秒）；SILENCE_MAX 1.0、GAP_MAX 1.0）、3.5（轉場 15 幀、推鏡 12 幀）。
set -eu
cd "$(dirname "$0")/../.."
export TECH_HOLD=0.80        # genscript 幕間 hold（v6＝0.35；12-04 上級裁定乙：換幕也 ≤1 秒，tail ≈0.95）
export TECH_RAMP=12          # genscript 推鏡／動作 ramp 幀數（v6＝6）
export TECH_SPEED=4.75       # 12-05 Andy 新規：含停頓 4.20–4.45 字/秒（genscript 估 4.33）；pace-check v7 已改，atempo 上限 1.10、不准放慢
export ALIGN_TRANS=15        # align 轉場幀數（其他片預設 10）
export ALIGN_SILENCE_MAX=1.0 # align 旁白間最長無聲（12-04 Andy：維持 1 秒）
export ALIGN_GAP_MAX=1.0     # align 原始錄音間隔上限（預設 0.8；不得大於 tail；12-04 乙案 1.0）
export PACE_PROFILE=v7       # make-tech 的語速關卡改用 v7 門檻
SLUG=tech-ic-flow
case "${1:-}" in
  gen)
    python3 videos/$SLUG/genscript.py ;;
  post)
    shift
    python3 videos/$SLUG/genscript.py
    bash scripts/three/make-tech.sh $SLUG --dry --ver=v7 "$@"   # 內含 pace-check --profile=v7（PACE_PROFILE）；不過就停，這一抽不用
    python3 videos/$SLUG/genscript.py                            # 公司卡延長（第 40 條）依新 timeline 重算（不動 cue 時間，語速結果不變）
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG ;;
  pace)
    python3 scripts/three/pace-check.py $SLUG --profile=v7 ;;
  *) echo "用法：bash videos/$SLUG/run-v7.sh gen|post|pace"; exit 2 ;;
esac
