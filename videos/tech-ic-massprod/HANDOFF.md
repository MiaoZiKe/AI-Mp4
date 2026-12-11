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
  - 12-11 段落 1＋2（34e7c9e）CHK 第 1 輪：animation-director 6.8 不過、reviewer 不過、mechanical-engineer 不過（④ 6 分）；紀錄 chk/seg12_*.md。必改：s2 拆解段靜止約 5 秒→零件被點名時要動、每 1.5 秒一事件；光路拆開時就要有、鏡組內收斂、錐外衰減；換片提前到 s2 內；英文 Reticle stage + mask；標籤不壓件；晶圓不頂標題框；機台暗描邊；片頭補過關門；送片叉看得見（M6）、晶圓盒加寬 ≥cx±3.4 且開口（M5）、光罩圖案在底面（M1）、光源電纜不懸空（M2）。修完重審。
  - 製作子 agent（同室背景）負責改；審查三方：animation-director、reviewer、mechanical-engineer。
  - 12-11 段落 1＋2 r2（CHK 第 1 輪三方不過後重做）：s2 拆開時就有細線光路＋光點；點到的零件在動（光源燈閃、光罩台掃描、透鏡逐片亮）；組回、A 片三格曝光、換片（頂升針→送片叉→A 片送出、B 片送入，各 1.0 秒）都在 s2 內；機架改兩支後柱＋懸臂托板；晶圓盒加寬開口；光罩圖案與護膜到底面；電纜拆層；暗描邊；英文 Reticle stage + mask；片頭加 IC-8 過關門；s1 拉遠構圖下移。
  - 新自動檢查 `scripts/three/motion-check.mjs`（機台靜止 >1.5 秒、標籤壓零件），已掛進 run-v8.sh silent（`MC_SCENES`，預設 s1,s2）；用 34e7c9e 版本驗證：s2 靜止 5.8 秒、「光罩台＋光罩」壓光罩台導軌都會擋。
  - r2 抽幀改用共用 Actions（tech-checks.yml run 48702970926＝#19，分支 ci/frames/tech-ic-massprod-19），四關卡全過；540 寬放大量頁首下空白 28 幀 0 不合格；成品 `chk/frames-seg12-r2/`（28 張＋overview.png）。motion-check（新）目前不在 Actions 內，本機跑 0 error。
  - 12-11 段落 1＋2 第 2 輪（b074883，Actions tech-checks run 48702970926）：animation-director 8.2 過、mechanical-engineer ①9②9③9④8 過、reviewer 過 → 段落 1＋2 通過。順手改（不擋）：s3 開頭 160px 空白、晶圓台標籤引線過長、組回後光束偏淡、換片動作放大且兩片錯開 0.3 秒。配音後：s1 ≤3 秒、時間軸綁旁白時間戳、重跑 validate／layout／motion-check。
  - 下一步：段落 3（s3 產線物理：蝕刻腔爆炸＋電漿＋射頻簡圖、清洗甩水、FFU 下吹氣流）。
  - 12-11 段落 3（s3）：新站 m 蝕刻腔（x682：底座＋抽氣泵、靜電吸盤＋晶圓、半透明腔體、上蓋＝石英窗＋三圈射頻線圈＋外罩、射頻電源＋同軸電纜（爆炸時拉長）；電漿＝輝光＋六群抖動發光粒子＋離子筆直往下）、n 清洗站（x694：旋轉吸盤＋晶圓、超純水受重力落下、螺旋薄膜、邊緣甩出水滴、集液杯）、o 天花板 FFU（走道下吹平行等速、穿孔高架地板、右側回風道往上回天花板）、空中軌道迴圈（後方上空，4 台搬運車前軌往右／後軌往左）＋計數小燈；2D 卡 mp-fab（射頻電路閉合迴路＋電流點、產線迴圈＋計數燈、光／電漿／水依提示詞亮）。拆解只拆蝕刻腔：兩張標籤「上蓋＋射頻線圈」「腔體＋靜電吸盤」（四件合兩張，s3 只有約 6 秒）。motion-check 預設改 s1,s2,s3。
  - 段落 1＋2 r2 建議已順手改：s3 開頭補 mp-fab 卡（不再空 160px）、晶圓台標籤錨點改前角（引線不穿後柱）、光束加亮＋外圈更淡＋托板更透、換片 B 片晚 0.3 秒出發（先取後放）。
