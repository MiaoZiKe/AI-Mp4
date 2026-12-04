# 系統廠 S-01／S-02 渲染聊天室交接（2026-12-04）

上級：新② session_018gakVRHWTYdD9RxnbBLDL7（回報用 send_message）。流程照 tw-rotation 分支 claude/tc-upstream-v6 的 docs/marketing/channels/tc/handoff_20261204_render.md。

## 分支（AI-Mp4，皆從 claude/tech-upstream-v6 88abeb9 起分）
- S-01 tech-system-overview：claude/tech-system-overview，工作樹 /home/user/ai-mp4-s01（node_modules、.venv 在這）
- S-02 tech-system-refdesign：claude/tech-system-refdesign，工作樹 /home/user/ai-mp4-s02（node_modules、.venv 連到 s01）

## 已定案（上級裁示）
- 照放官方 LOGO（#116）；畫面不放「無合作關係」聲明；外觀越像越好但不畫蘋果外觀；S-02 機身不印華碩／技嘉字樣。
- 系統廠是連續系列：片尾預告保留（S-01 幕 7「下一集：AI 伺服器的標準藍圖」、S-02 幕 6「下一集：第一層」），禁用字清單不含「下一集」。
- S-02 s5「華碩、技嘉都有用這塊主板做的伺服器」：產品頁查不到就停該句回報，不自改念稿。

## 進度
- 分鏡：S-01 2af2b03、S-02 4835aa5 ✅
- S-01 建模：30296b0、267c736，六項 0 error；建模者自評不算，獨立機構／物理覆核進行中（docs/reviews/2026-12-04-sysoverview-*-indep.md）
- S-01 配音：tts-gate-take.sh --max=3 已跑（結果 videos/tech-system-overview/tts-gate.json、out/tech-system-overview-take.orig.wav）
- S-02 建模：進行中；念稿 main 有 1 行新改動，配音前要取新版

## 12-04 11:07 更新
- 獨立評審四份都未過：S-01 機構 7.4／7.2、物理 6.8；S-02 機構 7.6／7.8、物理 6.5（紀錄各分支 docs/reviews/*-indep.md）。
- S-02 配音第 2 抽全過（3dda138），修必改的建模已派出（套配音→修→六項→抽格 out/fix-r2/），完成後送同批評審複審。
- S-01 配音關卡在跑；跑完派建模修四份必改。
- ⚠️ 上級轉 Andy 退件上游 v6 四點同樣適用：讀音（多音字、公司名先試配候選短句）、「種」字列複聽、步調與換鏡都要放慢（不再以 4.1–4.45 字/秒為準）、外商要念出名字。**暫停正式渲染**；等 tw-rotation docs/marketing/channels/tc/ 的 plan-v7.md 與新 lessons（上級轉來），出兩集配音前規劃（目標字速、每幕秒數、讀音候選清單）給上級審過再重配。S-02 已過那抽保留。

## 下一步
配音收下 → make-tech.sh --take（atempo 依原始字速，4.10–4.45 內用 1.0）→ genscript → subs → 六項檢查 → push-render-assets.sh → 觸發 render-chunks（gh api workflow_dispatch）→ 從 renders/series2 取 mp4 → torn-check／silencedetect／響度 → art-director 每 0.5 秒全幀審 → 回報上級。

## 12-04 11:35 交接（本聊天室到 25 萬 token 上限，收尾）
- S-01 修正版 0788d7f（無聲時間軸，六項 0 error）；S-02 修正版 0f4478e（已套舊步調配音 1944 幀，六項 0 error）。
- 兩集修正版已送原獨立評審複審，紀錄會寫在各分支 docs/reviews/2026-12-04-sys*-indep-r2.md（未 commit，接手者請收進 git 並看分數）。
- 接手順序：①看 r2 分數，未過再修 ②等上級轉 plan-v7.md 與新 lessons，出兩集配音前規劃（目標字速、每幕秒數、讀音候選含「種」字與公司名、外商念名）交上級審 ③審過重配→對齊→六項→push-render-assets→render-chunks→art-director 每 0.5 秒全幀審。正式渲染在 ②審過前一律暫停。
- 本容器：工作樹 /home/user/ai-mp4-s01、-s02；.venv（CPU torch）在 s01；新容器要重建。
