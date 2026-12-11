#!/bin/bash
# 給 voiced-preview 用（ci-job.txt 第 3 行）：步調同 run-v2.sh；轉文字比稿只當參考（配音規範 v3 第 6 條、MCU 先例），不擋渲染，數值列給 Andy。
export TECH_HOLD=0.7 TECH_SPEED=4.83 TECH_RAMP=12 ALIGN_TRANS=15 ALIGN_SILENCE_MAX=0.85 ALIGN_GAP_MAX=0.85 PACE_PROFILE=v9q NODE_USE_ENV_PROXY=1
export ASR_GATE=off
