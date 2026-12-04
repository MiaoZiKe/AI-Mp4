# S-03 準系統 v7 配音工作區
每抽放 `full-takeN/raw.wav`（git add -f）＋`job.json`（id／file／text＝送出的 tts 全文）。
- 量測：開 `ci/measure/l6-takeN` 分支，ci-job.txt 一行 `videos/tech-system-l6/v7-pron/full-takeN` → tts-measure.yml。
- 有聲預覽（合格抽）：開 `ci/voiced/l6-takeN`，ci-job.txt 三行：`tech-system-l6`／`videos/tech-system-l6/v7-pron/full-takeN/raw.wav`／`videos/tech-system-l6/run-v7.sh` → voiced-preview.yml。
- 門檻：f0 中位 126–136 Hz、IQR ≥38；差 ≤5% 不重抽，做 A/B 給 Andy 聽。每抽記 docs/tts-ledger.md。
