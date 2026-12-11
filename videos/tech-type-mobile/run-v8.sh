#!/bin/bash
# tech-type-mobile（T-1 手機晶片）v8 實跑指令：步調環境變數一次帶齊（照 tech-ic-bringup/run-v8.sh）。本腳本不送任何 TTS 請求、不渲染。
# 用法：
#   bash videos/tech-type-mobile/run-v8.sh gen      # 配音前：產 model.json、script.json、無聲時間軸，跑 validate／layout-check／card-overlap
#   bash videos/tech-type-mobile/run-v8.sh post [--take=<wav>] [--atempo=1.0]
#                                                  # 配音後（抽選定、tone-check 過、人耳過）：make-tech --dry → 依新時間軸重跑 genscript → validate／layout-check
#   bash videos/tech-type-mobile/run-v8.sh pace     # 只跑語速＋鏡頭關卡
#   bash videos/tech-type-mobile/run-v8.sh chk <段落> <幀,幀,...>   # 段落 CHK 抽幀＋總覽圖（out/chk/<段落>、chk/<段落>-sheet.jpg）
# 整片渲染一律丟 GitHub Actions，不在本機渲染。
set -eu
cd "$(dirname "$0")/../.."
export NODE_USE_ENV_PROXY=1
export TECH_HOLD=0.55        # 換幕停頓 hold 0.55＋headSec 0.15＝0.70（#134）
export TECH_RAMP=12          # 推鏡／動作 ramp 幀數
export ALIGN_TRANS=15        # align 轉場幀數
export ALIGN_SILENCE_MAX=1.0 # 換幕無聲上限：#134 是 0.8；12-11 主控決定 s8 例外放寬到 1.0（公司卡 tech-andy-fixes 第 40 條＋#146「念完 ≥1 秒才換幕」優先，同時符合第 39 條旁白間無聲 ≤1.0）。
                             # 其他幕不受影響：換幕間隔＝原始錄音間隔（上限 ALIGN_GAP_MAX 0.8）或 holdSec 0.55＋headSec 0.15＝0.70，都 <0.8；只有 s8 的 holdSec 0.85 會到 1.0
export ALIGN_GAP_MAX=0.8
export PACE_PROFILE=v8
SLUG=tech-type-mobile
case "${1:-}" in
  gen)
    python3 videos/$SLUG/genscript.py
    node scripts/three/silent-timeline.mjs $SLUG
    python3 videos/$SLUG/genscript.py
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG
    node scripts/three/card-overlap.mjs $SLUG ;;
  post)
    shift
    python3 videos/$SLUG/genscript.py
    bash scripts/three/make-tech.sh $SLUG --dry --ver=v7 "$@"
    python3 videos/$SLUG/genscript.py
    npm run validate $SLUG
    node scripts/three/layout-check.mjs $SLUG ;;
  pace)
    python3 scripts/three/pace-check.py $SLUG --profile=v8 ;;
  chk)
    seg="$2"; frames="$3"
    rm -rf out/chk/$seg && node scripts/three/frames-dump.mjs $SLUG out/chk/$seg "$frames"
    python3 videos/$SLUG/chk/sheet.py out/chk/$seg videos/$SLUG/chk/$seg-sheet.jpg ;;
  *) echo "用法：bash videos/$SLUG/run-v8.sh gen|post|pace|chk"; exit 2 ;;
esac
