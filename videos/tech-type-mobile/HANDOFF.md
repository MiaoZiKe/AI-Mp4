# tech-type-mobile（T-1 手機晶片）交接

- 製作室：②影片 T-1 製作室（12-11 開，opus）。上級②頻道主控 session_018gakVSuuzr7H1xUoGza1H8。
- 分支：ai-mp4 `claude/tech-type-mobile`（從 claude/tech-ic-massprod a477b13 開；main 無共同祖先不准併）。
- 規範：tw-rotation video_rules.md「12-11 Andy 六點」、lessons #161；本資料夾 storyboard_acceptance.md；段落 CHK 紀錄 chk/。
- 進度：
  - 12-11 念稿 script.md（258 字、0 數字、3 比喻）、六點分鏡驗收表完成；研調（semi-chain-analyst）、物件細節＋物理表（mechanical-engineer）進行中。
  - 12-11 建模／製作工程師：骨架（gen-model.mjs、genscript.py、run-v8.sh、shot_tune.json、assets.md、model.json、script.json、無聲時間軸）＋段落 A（s1）完成，自檢 chk/A-self.md、總覽 chk/A-sheet.jpg、抽幀 chk/A-frames/。等審；審過才做段落 B（s2–s3）。
  - 指令：`bash videos/tech-type-mobile/run-v8.sh gen`（產檔＋三關卡）；`bash videos/tech-type-mobile/run-v8.sh chk <段落> <幀,...>`（抽幀＋總覽）。手機站鏡頭可用環境變數 SX／SY／SD、標籤 LX／LY 試（預設值即定稿）。

