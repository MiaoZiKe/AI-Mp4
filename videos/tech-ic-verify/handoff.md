# IC-4 交接：公司與 LOGO 清單（2026-12-06 夜，Andy 12-07 核准但要求「公司需要附上 LOGO」）

## 狀態
- 成片：ci/voiced/tech-ic-verify-p2（commit 5adb293）out-preview/tech-ic-verify-voiced-preview.mp4，52.133 秒，md5 44f6f357bbab68d8adfafec1c4ec8f15；封面 PNG 在本分支 out-preview/tech-ic-verify-cover.png。
- 配音只送 1 次請求，原始 take 在本分支 videos/tech-ic-verify/take/take2.orig.wav（t110＝atempo 1.10 版）。補 LOGO 只改畫面，不用重配音。
- 已知：語速含停頓 4.47 字/秒（門檻 4.55–4.85）；音高中位 119.4 Hz，兩項 Andy 核准時未提，照實列。

## 念到或出現的公司（成片時間軸）
| 幕 | 念稿 | 公司 | 念到時間（秒） | 畫面現況 |
|---|---|---|---|---|
| s6（34.50–39.23 秒） | 找錯用的也是設計軟體，新思、益華、西門子都有在賣。 | 新思 Synopsys | 36.57 | 沒有 LOGO、沒有名稱 |
| s6 | 同上 | 益華 Cadence | 36.97 | 同上 |
| s6 | 同上 | 西門子 Siemens | 37.33 | 同上 |
- 其他幕沒有公司名。s5 的調查來源 SemiAnalysis 只在出處清單，不念、不上片。
- 台灣公司：無。

## LOGO 建議
- LOGO 檔與登記表已存在：src/components/three/Brand.tsx 的 LOGOS 有 synopsys、cadence、siemens（官方 Commons 原檔 PNG 在 public/logos/，各檔 source 欄有網址）。照規範不重畫、不改色、2D 卡上不用透明度。
- 位置：s6 的 2D 卡（HudIcVerify.tsx 的 iv-* 卡，s6 對應的「找錯也靠設計軟體」卡）加一排三個 LOGO，依念稿順序由左到右（新思、益華、西門子），各在對應 cue 時亮起：syn@1097、cad@1109、sie@1120（絕對幀，30fps）。未輪到的用細灰框，不淡化 LOGO 本身（規範）。
- genscript.py 第 16 行 FOREIGN 目前為空；若要用「外商公司卡」機制，把 s6 對應卡 id 放進 FOREIGN（卡片時間下限會由 2.0 升到 2.5 秒；s6 現在只有 4.73 秒，要注意不要壓到其他卡）。
- 要同步改：script.md 第 6 幕畫面標籤（現在寫「無公司名」）、頭部說明「畫面不放任何公司名稱與 LOGO」、videos/tech-ic-verify/assets.md 記三個 LOGO 來源、research.md。
- 改完要重跑：genscript、silent-timeline、validate、layout-check、card-overlap（LOGO 不能壓字、壓線），再用現有 take 重出有聲預覽（ci/voiced 分支 ci-job.txt 指向 take2.t110.wav，不送 TTS）。
- 注意：hook-gate 只檢查 s1 與封面，補 LOGO 不影響。

## 12-07 補 LOGO 完成（claude/tech-ic-verify-logo → ci/voiced/tech-ic-verify-p3）
- 新成片 ci/voiced/tech-ic-verify-p3 c8fe937 `out-preview/tech-ic-verify-voiced-preview.mp4`：52.133 秒，md5 9a56ee7b8158f38cb50853dbe4d2c0b3；音軌封包 md5 與 p2 相同（ea8285fb…），沒重配音。
- 真實時間軸 LOGO 亮起：新思約 39.7 秒、益華約 40.2 秒、西門子約 40.8 秒（本檔上方「念到時間」表是靜音估計，與有聲成片差約 3 秒）。截圖 videos/tech-ic-verify/logo-frames/。
- 關卡：hook-gate 過；奇偶交替 O 全幕 0.0；E 平均 2.6–3.1（依裁定不擋，workflow 因 E 結束碼 1，成片已提交）；卡片重疊 0 error 0 warning；版面 0 error；轉文字比稿 7 幕全過；語速 4.47（同 p2，Andy 核准時已知）。
