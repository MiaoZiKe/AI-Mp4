# tech-ic-massprod（IC-9）交接

- 製作室：②影片 IC-9 製作室 session_018gakVR3QdcxtvP9Rqndpye（12-11 開，opus）。上級②頻道主控。
- 分支：ai-mp4 `claude/tech-ic-massprod`（從 claude/tech-ic-bringup ed7111f＝含 28fd7afa 開；main 無共同祖先不准併）。
- 規範：tw-rotation video_rules.md「12-11 Andy 六點」、lessons #161；本資料夾 storyboard_acceptance.md；段落 CHK 紀錄 chk/。
- 進度：
  - 12-11 念稿 script.md（255 字、0 數字、3 比喻）、分鏡驗收表完成；研調派 semi-chain-analyst 進行中。
  - 12-11 3D 製作（段落 1＋2，待 CHK）：從 IC-8 複製 gen-model.mjs／genscript.py／run-v8.sh 改寫（slug、series 第 9 集、endCard「統包」、hook「接上集：改版過關／怎麼大量生產？」、BAN 照 IC-8 加台積電／良率／奈米／持股）；新站 k（x600 鉤子：A1 晶片＋綠燈＋直立整片晶圓）、l（x660 曝光機：光源、光罩台＋光罩、投影鏡組、晶圓台、半透明機架、左右晶圓盒、送片叉、光錐四段內亮外淡）；2D 卡 `src/components/three/HudIcMp.tsx`（mp-hook／mp-print／mp-co（guc、alchip LOGO）／mp-chat，Hud.tsx 已接）；objects.md 8 列。
  - 時間軸＝無聲估算（`bash videos/tech-ic-massprod/run-v8.sh silent`：SPEED 5.2、HOLD 0.55，片長 57.4 秒）。關卡：validate 0 error、layout-check 0 error、hook-gate 通過、body-measure --gate 25 幀 0 不合格、tech-preflight(tts) 通過。
  - 抽幀：`chk/frames-seg12/`（540 寬，f0000–f0105 每 0.5 秒＝s1；f0109–f0343 每 1 秒＝s2；f0141／0187／0233／0279＝四張拆解標籤；f0334＝光錐亮＋已曝光格；f0395／0410／0425＝s3 開頭換片（A 片送出、B 片送入）；overview.png 總覽）。
  - 已知：s2 念稿只有約 7.8 秒，拆解四張標籤各 1.5 秒佔掉 6 秒，組回後 s2 只剩約 1 秒在曝光，換片（送入送出）落在 s3 開頭（s3 第一句正是「要曝光」）；s3–s9 只有鏡頭＋s7／s9 卡，段落 3 起重做。
