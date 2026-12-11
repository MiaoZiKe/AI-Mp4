# tech-type-power（T-3 電源管理晶片）交接

## C＋D 段（s4–s5）
- 分支 `claude/tech-type-power-cd`（從 e172b5f，配音第 1 抽時間軸 65.50 秒）；檔案 seg/cd.mjs、seg/cd.py、src/components/three/power/CD.tsx、objects.md（手機／封裝／降壓三列）。
- 時間（s4 493–664：pmic@508 valve@558 board@609；s5 649–899：sw@677 mhz@718 lc@764 ok@834；s6 起 884）：
  - 六點③要「手機 3 組＋封裝 2 組各 ≥2 秒＋拆開、組回各停 ≥1 秒」≈400 幀，s4 只有 171 幀，所以手機跨進 s5 約 30 幀、封裝放在 s5（「裡面的開關」＝晶粒功率開關區）。
  - s4 一鏡：手機 start 起拆開 → 外殼組 start+4～+64、電池 +64～+124、主機板 +124～+184（零件表卡 tpw-cd-xpl 同拍、3D 高亮＋描邊）→ +184 組回 → 合體停到 PSW＝s6:start−164（約 1.1 秒）；標籤「電源管理晶片」主機板組 60 幀。
  - s5 一鏡：PSW 切封裝 → 拆開 → 上層（封膠＋晶粒）PSW+4～+64 → 底座（凸塊＋載板＋錫球）PSW+64～s6:start−40 → 組回、合體停 1.0 秒到換幕；2 張標籤各 ≥60 幀。
  - 2D 卡 tpw-cd-buck（y1016 h380）s5:start+30 起：sw 開關閃框 → mhz 兩相交替（每相 12 幀、同時只開一個）＋電流小點（以切換點為起點，共用段換相不跳）＋切換點方波 → mhz+20 晶片框淡橘＋「晶片→主機板→外殼」熱往外（3D 功率開關區同拍微熱）→ lc 電感、電容亮＋電感電流三角波（升降不反向）＋輸出平穩線 → ok 轉綠打勾「剛好又穩住」，之後不加新元素（ok→換幕 50 幀≈1.7 秒）。
- 3D 做法：零件先平躺建模，再 STAND() 轉直立（厚度軸朝鏡頭）＋YAWST 斜擺 50°，以中間層為中心沿厚度軸往前後拆開（組回與拆開整體置中）。理由：--gap 規則要 3D 上緣 ≤y478，平躺的手機／封裝組回後太扁一定判空。
- 鏡位環境變數可試（預設即定案）：D_X0/Y0/D0/E0、D_X1…、D_DUR、E_X0…、E_DUR、D_YAW、E_YAW、D_DG、E_DG、D_LX、E_LX、E_LX2。餘裕很小（封裝下緣 ≈1007／卡上緣 1016、手機上緣 ≈420），改了要重跑 label-object-check 與 --gap。
- 關卡（本機，配音時間軸）：hook-gate 過、validate 0 error、layout-check 0 error（s4 1 鏡／2 張標籤以下、s5 1 鏡／2 張）、label-object-check 0／0／0、--gap 0 段、--pipes 0；card-overlap 看 Actions（0 error）。
- 抽幀：r1 run 48743366569（sha 2cb0fb2）→ out-preview/tech-type-power/cd/r1；r2 run 48743790800（sha 454815f）→ cd/r2；r3 run 48744314657（sha 4d66841，card-overlap 0）→ cd/r3（f740–880，晶粒功率開關區橘、控制區藍可見）。
- 待審疑點：①高亮用 glowAC（同 T-2），封膠高亮時會變奶油色；②手機直立斜擺後主體寬約 60%、高約 600px，偏瘦長；③手機用 PMIC 多為晶圓級封裝，本片照分鏡畫覆晶 BGA（objects.md 已註明）；④「上百萬次」畫面以每相 12 幀示意（不寫頻率數字）。
