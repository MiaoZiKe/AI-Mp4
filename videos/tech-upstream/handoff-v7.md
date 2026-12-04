# 上游總覽 v7 重配 聊天室交接（2026-12-04，session_018gakVSR3R7tx8fQqyijuSw）

上級：②主對話 session_018gakVTjKYJQPQXVGG4Uvzy（回報用 send_message）。

## 已拍板／核准
- 「義隆」維持替身「益隆」；「種」三句照原稿「第一種／第二種／第三種」。
- Andy 已授權自行調整「聲音怪怪的」；Andy：「有額度就配音，沒額度先做其他 Reels」。
- 今日額度（台北 16:00 重置後）：上游 6 次（試聽樣本 1＋整支 ≤5），系統廠 1 次（等上游同步參數後才送）。

## 已完成
- AI-Mp4 分支 claude/tech-upstream-v7（從 190b73f）；.venv 已建、對齊模型已下載；tone-check 對 v6 驗通（益隆不過，與 Andy 一致）。
- 基準實量（40 毫秒窗、能量 > −35 dBFS）：v5 f0 117.6／IQR 51.5／重心 1353 Hz；v6 118.8／51.4／1651 Hz。量測腳本放暫存區 cent.py，基準音檔取自 renders/series2。
- 試配與正式差異：音色、模型、提示詞相同；試配稿是候選字輪念、短檔硬切無淡入淡出無 loudnorm。

## 進行中
- 子 agent：genscript hl／co、s3 外商句與外商卡、TECH_HOLD／ALIGN_TRANS／TECH_RAMP、run-v7.sh（本地 commit）。
- 子 agent：系統廠 S-03 配音前準備，分支 claude/tech-system-l6、工作樹 /home/user/ai-mp4-s03。

## 待辦
1. 16:07 起：s7 整句試聽樣本 1 次 → 正式後處理（loudnorm＋20 毫秒淡入淡出）→ 量 f0／IQR／重心 → 決定是否拿掉「語速稍快」→ 同步系統廠第二棒 session_018gakVUDQjeqbCX7fFzd1h8。
2. 整支 ≤5 抽，每抽 tone-check（exit 3 棄抽）＋ --clips 剪益隆／益華／三個種短檔交上級轉 Andy；點頭才 --ear-pass。
3. render-chunks → art-director 每 0.5 秒逐幀審 → 換 tw-rotation queue 20270117_upstream mp4／cover（分支 claude/tc-upstream-v6）。status draft、排程 2027-01-23 18:00 不改。

## 12-04 13:20 更新
- v7 畫面與步調完成：ad3dd87；偏離四點已核准並記 plan-v7 第 6 節（8c8cf96）。審片時另寫「換鏡／轉場是否明顯放慢」並抽 3 處對照 v6。
- 系統廠 S-03 配音前準備：AI-Mp4 claude/tech-system-l6（03205e0），工作樹 /home/user/ai-mp4-s03。上級：念稿方向可以；配音排明天以後；tw-rotation 端先不做。
- S-03 複審三項：查證已回（準系統定義成立／中；輝達句部分成立／中，建議改「像技嘉的部分機型…還會把輝達的繪圖晶片基板一起裝好」；「技嘉官網也這樣分」改「技嘉官網也有準系統這個產品分類」；原頁被白名單擋只看摘要）。法遵、機構＋物理複審進行中，完成後彙整一則回報上級。
- 試聽樣本完成後要同步參數給系統廠第二棒 session_018gakVUDQjeqbCX7fFzd1h8（約 16:30）。

## 12-04 17:35 第二棒（session_018gakVTaXhk89kMVnRvFm41）交接備用
- 上級：②主對話第五棒 session_018gakVQsiycWdcDpfuEs3vt。系統廠第三棒 session_018gakVSb7eMWCS5gnTf2UaP（已收試聽參數，等整支第 1 抽字速）；S-03 文案（tw-rotation）session_018gakVVY3CFGuTyKe8o42pQ（等 S-03 全文）。
- 已完成：試聽樣本 d4732de（v7-pron/sample-s7/，TTS 用 1 次，上游今日剩 5）；tw-rotation claude/tc-upstream-v6 d14f8e1（weekday 改六）；S-03 3D 六項＋次要 d95473d。
- 等 Andy：①「益隆」耳聽（點頭才整支 ≤5 抽，每抽 tone-check＋短檔，--ear-pass 要 Andy）；②S-03 s4／s5 選 A（技嘉官網句／出貨前裝好）或 B（法遵版「通常會先做基本測試…各家切法不同」／「有些機型規格就搭載」）。s1「一台」、s6「可以等買方決定」已定。
- 進行中：S-03 機構＋物理 r2 獨立複審（寫 docs/reviews/2026-12-04-l6-*-indep-r2.md）；影片規範自查。
- 待辦：整支配音→render-chunks→art-director 每 0.5 秒審（含換鏡放慢、抽 3 處對照 v6）→換 queue 20270117_upstream mp4／cover（claude/tc-upstream-v6），status draft、排程 2027-01-23 18:00 不改。S-03 配音排明天以後。

## 12-04 18:25 第二棒收尾
- Andy 親口：S-03 選 B 版；「益隆可以，開始配整支」（指試聽樣本）；旁白間無聲維持 1 秒。
- 上級第五棒裁定：音高門檻 #96 金手指 126–136（tw-rotation main 8fbc845）；S-03 開場改接 S-02、拿掉 seriesFirst；複審門檻 9.0。
- 整支：第 1 抽 47749f8 棄（f0 112.3、益低起）；第 2 抽 8b32fc2 棄（f0 121.5、益低起快升再降、FA 0.669）。上游今日用 3／6，剩 3。
- 無聲 1 秒依 ai-mp4 docs/channels/tech-andy-fixes.md 第 39 條含換幕（holdSec）→ 建議 TECH_HOLD 0.80（tail 0.95）、ALIGN_GAP_MAX 1.0、pace-check v7 tail 0.85–1.00，字速 3.95–4.15 不變（需純說話 ≥103.1 秒；太快備案 atempo 0.97 需改門檻）。未改關卡。
- 待裁定：①f0 126–136 兩抽都達不到（樣本單句 142.9）→ 調提示詞或區間；②益隆兩抽都低起 → 評估換替身字（如「意隆」）或逐幕補配 s7；之後再抽。
- S-03：繪圖師在改 B 版念稿＋開場接 S-02＋r2 輕微項＋physics-spec／visual-spec＋hold，改完送 r3（9.0）。
- 子聊天室：系統廠第三棒 session_018gakVSb7eMWCS5gnTf2UaP（等 tail 數值與第 1 合格抽字速）；S-03 文案 session_018gakVVY3CFGuTyKe8o42pQ（等 S-03 全文）。
