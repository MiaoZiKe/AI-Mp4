# IC-5 實體設計 交接（2026-12-06）
- 分支 claude/tech-ic-pd；有聲預覽在 ci/voiced/tech-ic-pd-p1（out-preview/tech-ic-pd-voiced-preview.mp4，48.00 秒，md5 fb81c70276c062ed643d659e34ce46a1）。已由主控傳 Andy、登記待核准。
- 配音共 2 次請求（take1 被 asr-gate 擋 s1，take2 為選定版：take/take2.orig.wav、take2.t108.wav，atempo 1.08）。不得再抽，除非 Andy 要求。
- 關卡：語速 4.58、起伏 7.36 半音、asr-gate 全過、O 過、layout 0 error。E 門檻依主控裁定不擋（同 IC-1、IC-3）。
- 修改流程：改 videos/tech-ic-pd/script.md＋genscript.py、HudIcPd.tsx、gen-model.mjs；無聲檢查 push 到 claude/tech-ic-pd 自動跑 icpd-check；有聲渲染改 ci/voiced/tech-ic-pd-p1（ci-job.txt 第 4 行留空＝完整渲染，不送 TTS）。
- 已知構圖小瑕疵：s1 藍圖紙疊在左緣被裁、s6 手繪稿左緣被裁。
- HTML 檢查摘要：videos/tech-ic-pd/check-summary.html。
