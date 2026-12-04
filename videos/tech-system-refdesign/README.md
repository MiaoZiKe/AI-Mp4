# tech-system-refdesign：參考設計——AI 伺服器的藍圖，輝達先畫好（科技透明圈 系統廠系列第 2 集）

- 念稿 `script.md`（取自 tw-rotation origin/main `social/tc/queue/20270117_system_refdesign/script.md`，旁白一字不改；262 字、7 幕拆 13 鏡＋片尾卡；比喻兩個：連鎖店公版店面設計圖、整套廚房設備；數字 2 個：八顆、一百多種）。留言關鍵字「參考設計」。
- 研究 `research.md`（s11「華碩、技嘉都有用這塊主板做的伺服器」：華碩 ESC NB8-E11＝HGX B200 8-GPU、技嘉 G894-SD3-AAX7＝HGX B300，各兩來源，**成立**）。素材 `assets.md`（輝達、華碩、技嘉 LOGO 皆 Commons 原檔，未改色未變形）。分鏡 `storyboard.md`（含 12-04 更正）。
- 產生：`python3 videos/tech-system-refdesign/genscript.py`（自動先跑 gen-model.mjs）→ `node scripts/three/silent-timeline.mjs tech-system-refdesign` → 再跑一次 genscript。2D 卡 `src/components/three/HudRefdesign.tsx`（ref-*，Hud.tsx 以前綴轉過去）。
- 站別（x 相隔 60，換幕硬切）：R 機房一櫃＋藍圖紙（s1–s2）｜T 連鎖店面（s3–s5，左右小店／大店）｜M 2U 機殼位置格＋選配＋縮圖牆（s6–s7）｜H 八顆晶片主板＋外圍（s8–s9）｜K 整套廚房（s10）｜V 兩台示意伺服器 10U／8U（s11，機身無字樣）｜L 機櫃第一層（s12–s13）。
- 鏡頭：y、d 由 rect-probe 調校（數值存 `shot_tune.json`，genscript 讀入；主素材框 y≈400–1035），x、elev 寫在 genscript.py。
- LOGO：輝達（s2、s6–s7、s8–s10 卡內）、華碩＋技嘉（s11 左右並排，對應左右兩台）；卡內只放 LOGO＋公司名，不放「無合作關係」聲明、不放查證日期。

## 六項檢查（無聲時間軸，2026/12/04）
| 檢查 | 結果 |
|---|---|
| validate（`node scripts/validate.mjs`，含 validate-three） | 0 error（179 warning：關鍵詞英文不在字幕、旁白字數提示等，與上游同類） |
| layout-check | 0 error、6 warning（主素材邊緣、IG 底部出處） |
| card-overlap | 0 error、0 warning（13 疊層、67 時間點） |
| kinematics | 0 error（本片無關節鏈） |
| flow | 0 error（2 條） |
| precheck（含抽幀） | 0 error、0 warning |
- s3a（s6）GPU／CPU／DPU 引線：三標籤左到右＝機殼內格左到右，每 0.5 秒抽 15 格人工看，引線不交叉、不壓字；程式 layout-check 1857 幀 0 筆重疊、card-overlap 0 筆。

## 雙審（**自審，待獨立複審**）
- 機構（元件擬真度／元件細節）：8／8 — `docs/reviews/2026-12-04-sysrefdesign-mech.md`
- 物理：8 — `docs/reviews/2026-12-04-sysrefdesign-physics.md`
- 本棒 session 沒有派子 agent 的工具，兩份都是製作者自審；交件前請主控派獨立 mechanical-engineer 與物理評審複審。

## 配音後人耳複聽風險詞
系統廠、處理器、施工、裝上（裝得上）、主板、這種、伺服器、出廠（script.md 列）；另加：輝達、華碩、技嘉、第一層、參考設計。tts 欄：AI→「A I」，其餘照 `scripts/three/tts-subst.json`（本片沒有命中替身字）。

## 已知問題
- 無聲時間軸下有 6 張標籤 <45 幀（s3 接口尺寸、s7 100 多種組合、s8 高速通道、s9 電源／散熱、s12 風扇／電源，因觸發詞在句尾）；配音對齊後再看，必要時把標籤提前。
- 換站為硬切（分鏡寫的「縮成方塊／穿越」轉場未做）；s7 四種組合切換偏瞬間；棧板、推車輪子不轉。
- 念稿幕 6 含「下一集」：12-04 上級更正為系統廠連續系列可保留，畫面標籤「下一集：第一層」照分鏡保留。
- 分鏡 Z3／Z4 的 y 值與引擎版面不同，已照引擎（section 卡 y1066–1396、字幕卡 y1452–1700）並記在 storyboard.md 12-04 更正。

## 下一棒
1. 主控派獨立雙審（機構含元件細節、物理）複審本版抽格 `out/tech-system-refdesign/review/`（本機產生，不進 git；重產：`node scripts/three/frames-dump.mjs tech-system-refdesign <資料夾> 120,250,530,800,960,1100,1255,1395,1490,1640`）。
2. 配音前重新 fetch 念稿（主控說法遵可能改句），有改就同步 genscript.py 的 S 與 script.md。
3. 配音（tts-gate-take）→ align → 再跑 genscript → 六項檢查 → subs → 渲染（頻道聊天室做）。
