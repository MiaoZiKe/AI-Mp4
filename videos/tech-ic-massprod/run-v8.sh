#!/bin/bash
# tech-ic-massprod（IC-9 放行量產、設計服務統包）v8 實跑指令（從 IC-8 run-v8.sh 複製；12-06 #134）：把 plan-v7.md 3.2／3.5 的步調環境變數一次帶齊。本腳本不送任何 TTS 請求、不渲染。
# 用法：
#   bash videos/tech-ic-massprod/run-v8.sh gen                     # 配音前：產 script.json（念稿、hl／co 旗標、hold 0.80、ramp 12）
#   bash videos/tech-ic-massprod/run-v8.sh post [--take=<wav>] [--atempo=1.0]
#                                                               # 配音後（抽選定、tone-check 過、人耳過）：make-tech --dry（resplit→align→validate→layout-check→pace v7）
#                                                               # → 依新時間軸重跑 genscript（公司卡延長依 timeline）→ 再 validate／layout-check
#   bash videos/tech-ic-massprod/run-v8.sh pace                    # 只跑語速＋鏡頭關卡
# 數值出處：plan-v7.md 3.2（換幕停頓 tail 0.95 秒＝hold 0.80＋headSec 0.15（12-04 乙案，第 39 條換幕也 ≤1 秒）；SILENCE_MAX 1.0、GAP_MAX 1.0）、3.5（轉場 15 幀、推鏡 12 幀）。
set -eu
cd "$(dirname "$0")/../.."
export TECH_HOLD=0.55        # 12-06 #134：換幕只留 0.6–0.8 秒 → hold 0.55＋headSec 0.15＝0.70
export TECH_RAMP=12          # genscript 推鏡／動作 ramp 幀數（v6＝6）
export ALIGN_TRANS=15        # align 轉場幀數（其他片預設 10）
export ALIGN_SILENCE_MAX=0.8 # 換幕無聲上限 0.8（#134）
export ALIGN_GAP_MAX=0.8     # 原始錄音換幕間隔上限 0.8（不大於 tail 上限）
export PACE_PROFILE=v8       # #134 新語速門檻
SLUG=tech-ic-massprod
case "${1:-}" in
  gen)
    python3 videos/$SLUG/genscript.py ;;
  silent)   # 配音前：無聲時間軸（SPEED 5.2、HOLD 0.55 估算）→ 重跑 genscript → 關卡
    python3 videos/$SLUG/genscript.py
    node scripts/three/silent-timeline.mjs $SLUG
    python3 videos/$SLUG/genscript.py
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG
    node scripts/hook-gate.mjs $SLUG
    node scripts/three/motion-check.mjs $SLUG --scenes "${MC_SCENES:-s1,s2,s3,s4,s5,s6,s7,s8,s9,s10}"
    node scripts/three/overlap-report.mjs $SLUG   # 逐幀重疊報表 chk/overlap-report.md（標籤×零件／標籤×標籤／標籤×頁首段名／2D 卡×2D 卡／字幕×卡片）
    python3 scripts/three/vis-check.py $SLUG --render ;;   # 空氣／光／電漿可見度（540 寬抽幀量像素與對比；規格 videos/$SLUG/vis-check.json；lessons #153）   # 機台靜止只換標籤／標籤壓零件（lessons #153）；段落做到哪就把幕加進 MC_SCENES（全片做完改 s1,…,s9）
  post)
    shift
    python3 videos/$SLUG/genscript.py
    bash scripts/three/make-tech.sh $SLUG --dry --ver=v7 "$@"   # 內含 pace-check --profile=v8（PACE_PROFILE）；不過就停，這一抽不用
    python3 videos/$SLUG/genscript.py                            # 公司卡延長（第 40 條）依新 timeline 重算（不動 cue 時間，語速結果不變）
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG
    node scripts/three/overlap-report.mjs $SLUG ;;
  pace)
    python3 scripts/three/pace-check.py $SLUG --profile=v8 ;;
  *) echo "用法：bash videos/$SLUG/run-v8.sh gen|silent|post|pace"; exit 2 ;;
esac
