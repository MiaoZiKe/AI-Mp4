#!/bin/bash
# T-3 自訂關卡（Actions tech-checks 會自動跑 videos/<slug>/*-check.*）：label-object-check 的 --gap（頁首空白）與 --pipes（管路閉合可見）。
# label-object-check.mjs 本身（標籤壓件／引線穿件／物件被遮）由 tech-checks 另外直接跑。用法：bash videos/tech-type-power/gap-pipes-check.sh [slug]
set -u
cd "$(dirname "$0")/../.."
S=${1:-tech-type-power}; rc=0
node videos/tech-type-power/label-object-check.mjs $S --gap || rc=1
node videos/tech-type-power/label-object-check.mjs $S --pipes || rc=1
exit $rc
