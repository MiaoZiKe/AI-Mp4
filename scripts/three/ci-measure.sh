#!/bin/bash
# GitHub Actions 量測（12-04 Andy：「能給 Github Action 就放上去做，避免浪費 Token」）。不送 TTS、不用金鑰。
# 用法：bash scripts/three/ci-measure.sh <工作資料夾>
#   工作資料夾放 job.json：[{"id","file"(相對 repo 根目錄的原始 wav),"text"(念稿)}]
#   每支：兩段式 loudnorm（I=-16 TP=-1.5 LRA=11）→ 48k mono → 20ms 淡入淡出（＝正式後處理）
#         → f0 中位／IQR／重心（voice-measure3.py，與 sample-s7 同法）→ fa.py 逐字對齊 → tone-check（toneWatch）＋切短 wav
#   結果寫 <工作資料夾>/result/：post-*.wav、measure.txt、fa.json、tone.json、tone.log、clips/
set -u
D=$1; R=$D/result; mkdir -p $R/clips
python3 - "$D" "$R" <<'PY' > $R/post.sh
import json,sys
D,R=sys.argv[1:]
for j in json.load(open(f'{D}/job.json')):
    print(f'pp "{j["file"]}" "{R}/post-{j["id"]}.wav"')
PY
pp() { # 兩段式 loudnorm
  M=$(ffmpeg -hide_banner -i "$1" -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
  g() { echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
  DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
  ffmpeg -v error -y -i "$1" -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000,afade=t=in:d=0.02,afade=t=out:st=$(python3 -c "print($DUR-0.02)"):d=0.02" -ac 1 -ar 48000 "$2"
}
. $R/post.sh
python3 - "$D" "$R" <<'PY'
import json,sys
D,R=sys.argv[1:]
J=json.load(open(f'{D}/job.json'))
json.dump([{**j,'file':f'{R}/post-{j["id"]}.wav'} for j in J],open(f'{R}/jobs.json','w'),ensure_ascii=False)
PY
python3 -I scripts/three/voice-measure3.py $R/post-*.wav | tee $R/measure.txt
python3 -I scripts/fa.py < $R/jobs.json > $R/fa.json
python3 -I scripts/three/tone-check.py $R/fa.json $R/jobs.json --clips=$R/clips --json=$R/tone.json 2>&1 | tee $R/tone.log
echo "tone-check exit ${PIPESTATUS[0]}" | tee -a $R/tone.log
exit 0
