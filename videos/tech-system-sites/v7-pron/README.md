# S-06 組裝地點 v7 配音工作區
照 S-03（videos/tech-system-l6/v7-pron）做法：每抽 `full-takeN/raw.wav`（git add -f）＋`job.json`（送出的 tts 全文）。
- 12-05 起一支只抽一次（Andy）：本片只有第 1 抽；門檻 f0 中位 126–150 Hz、IQR ≥38、男聲；語速含停頓約 4.1 字/秒，偏慢用 atempo（≤1.10、不改音高）。
- 量測：ci/measure/sites-take1（tts-measure.yml）；有聲預覽：ci/voiced/sites-*（voiced-preview.yml）。
