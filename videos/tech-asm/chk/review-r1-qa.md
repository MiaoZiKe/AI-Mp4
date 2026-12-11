# tech-asm 獨立品管 第 1 輪（reviewer，未參與製作；2026-12-11）

依據：tw-rotation `docs/marketing/channels/tc/video_rules.md`（★★ 12-11 總整理 15 條＋六點＋步調表）、`voice_rules.md` v3、本片 BRIEF.md。
材料：script.md／script.json／research.md／physics-spec.md／assets.md／storyboard_acceptance.md／chk/AB、CD、EF；抽幀 `out-preview/tech-asm/full/frames/`（sheet.png＋f0000、f0450、f1215、f1575 放大看）。

## 關卡實跑（工作目錄 ai-mp4，NODE_USE_ENV_PROXY=1）
| 關卡 | 結果 |
|---|---|
| hook-gate | 通過（s1「上一集五大，還有誰專做原子層？」、封面主句 8 字） |
| validate | 0 error／655 warning；值得看的：「相鄰畫面事件最長間隔 4.4 秒 > 4 秒」、「沒有 explode」（s4 爆炸用自訂 beat，判讀為誤報，但需製作室確認）、s7「閥門時序」s8「加熱」關鍵詞不在字幕、s8 旁白 31 字 > 26 |
| layout-check | 0 error／6 warning；步調：最短鏡頭 3.40 秒（s1）、最短標籤 2.07 秒（s7），每幕標籤 ≤2 |
| card-overlap | 0 error／1 warning（s9 用途卡內容距「示意」6px，貼下限） |
| label-object-check | 標籤壓件 0／引線穿件 0／物件被遮 0（12 張） |
| gap-pipes-check | 頁首空白 0 段；管路閉合 0 條不過 |
| 替身字 | 念稿無替身字表 subst 命中（無矽、光罩、上集、走完、桌子）；念稿英文只有「A S M」，未念 ALD／PECVD ✅ |
| 易念字（替身表沒涵蓋） | s5「第一種」→ 在 toneWatch「種」（12-04 Andy 指正過，像「重」）；s6「長出」（長 cháng／zhǎng 多音）、s7「重複」（重 chóng／zhòng 多音）→ 建議改稿避開 |

## 數字與公司說法查核
| 幕 | 念稿／畫面 | research 出處與狀態 | 判定 |
|---|---|---|---|
| s2 | 荷蘭、在台灣叫先藝科技 | #6【確】中期報告；#32 先藝【媒】technews／104 | ⚠️ 出處列寫「ASM International 年報」，但 research 明寫年報 2025 本文沒抓到；應改「ASM International 2026 中期報告」（或官網）＋科技新報 |
| s3、s5–s7 | 自我限制、每循環約 0.1 奈米（示意） | physics-spec S5 Puurunen, J. Appl. Phys. 2005（信心：中）；research.md 無此條 | ⚠️ 來源在 physics-spec 不在 research.md；請在 research.md 補一列（狀態【確】通則／【示】） |
| s4 | 反應腔結構 | physics-spec S9 ASM 美國專利 | ✅（型式示意） |
| s8 | 射頻 13.56 MHz、電漿 | physics-spec S7 Jyväskylä 大學論文 | ✅ |
| s9 | 環繞式閘極、記憶體深孔 | #25【廠】、#27【廠】 asm.com | ✅（畫面標「公司說法」） |
| s10 | 一半以上／>55%（公司說法，2025） | #15【廠】Q4 2025 投資人簡報＋technews 第二來源 | ✅ |
| s10 | 台灣據點林口、新竹、台中、台南、高雄 | #33【媒】科技新報、#34 asm.com 新聞 | ⚠️ 出處列寫「中央社、經濟日報」，research 標兩者只讀到搜尋摘要；應改為實際讀過的「ASM 官網新聞、科技新報」 |
| 全片 | ASM ≠ ASMPT | script.json 無 ASMPT；LOGO 為 Commons〈File:ASM_Logo.svg〉作者 ASM International N.V.（#44、#47 已避開材料學會同名標誌） | ✅ |
| LOGO | assets.md 記 ASM、五大 LOGO、荷蘭國旗來源 | — | ✅ |
| 出處字樣 | script.json 各幕 sources | 無 research.md／physics-spec 等內部檔名 | ✅（script.md 幕表 s9 出處欄寫「research」只在內部稿，未上畫面；建議順手改成正式名稱） |

## 15 條逐條
| # | 規範 | 判定 | 說明 |
|---|---|---|---|
| 1 | 原速 1.00、換幕停 1.0 秒 | ⚠️ 配音後 | BRIEF／script.md 定 atempo 1.05、停 0.7 秒；voice_rules v3 只記 T-3、T-4 個案，明寫「是否成為全系列預設等 Andy 看 v2 再定」。本片套用前需主控出示 Andy 對全系列的授權，否則照第 1 條 1.00／1.0 秒 |
| 2 | 金手指第三版說明句 | 配音後 | 未配音；voice-ack.md 尚不存在，配音前必寫 |
| 3 | 每錄一次就給整支有聲片、一次一抽 | 配音後 | — |
| 4 | 易念錯字改稿、「上」不念「喪」 | ⚠️ | 替身表無命中；但「第一種」「長出」「重複」建議改稿（見上）；「上一集」「上面」配音後逐字聽 |
| 5 | 不給單句音檔 | 配音後 | — |
| 6 | 步調 | ✅ | 鏡頭最短 3.40 秒、每幕 ≤2 鏡（s4 鏡頭由 s3 接續）；標籤最短 2.07 秒、每幕 ≤2 張；爆炸每組 60 幀；組回推完靜止 33 幀（1.1 秒）；配音後需重量（AB 疑點 3：組回停留 ≥30 幀會被 s4 變長吃掉） |
| 7 | 出處只寫正式名稱 | ✅（內容另有 s2、s10 不符，見上） | validate 0 error |
| 8 | 交件附精選文章網址＋對照表 | 交件類 | site/articles/tech/2027-02-07-tech-asm.json 與 index.json、dm_config 已有該 id ✅；對照表待交件 |
| 9 | 預覽在主控室直接播 | 交件類 | — |
| 10 | 渲染／抽幀走 Actions | ⚠️ | EF 段走 `ci/tech-asm-ef` 分支；交件要附 run 編號，目前 chk 未見 run 編號 |
| 11 | 多工分段 | ✅ | AB／CD／EF 三位建模平行 |
| 12 | 影片室 ≤3 | 不適用（主控管） | — |
| 13 | 核准只認 Andy | 不適用 | — |
| 14 | 每段獨立 CHK | ⚠️ | chk/AB、CD、EF 都是「製作自評」；未見 animation-director 審片＋reviewer 品管對每段的獨立紀錄（本檔為第一份獨立品管） |
| 15 | 輪播口徑 | 不適用（Reels） | — |

## 六點逐條
| # | 判定 | 說明 |
|---|---|---|
| ① 接上一篇＋3 秒鉤子 | ✅（秒數配音後量） | f0000 已有反應腔噴氣、大字「還有誰專做原子層？」、kicker「接上集：設備五大」、五大 LOGO＋第 6 格；問句 13 字估 2.8 秒，配音後必量到問號 ≤3.0 秒 |
| ② 結尾懸念＋下一篇 | ⚠️ | s11 懸念、s12 留言 CTA、片尾卡互動 ✅；A 版「下一集，看驅動晶片」取決於 Andy 是否續做 T-5（research #4 仍標「待主控」），交件前要定 A／B，A 題目須真實存在 |
| ③ 爆炸解析 | ✅ | s4 四組拆開→一次一組高亮（f0450 零件表只亮組①）→組回；validate「沒有 explode」為規則偵測不到自訂 beat，製作室需註明 |
| ④ 電路／氣路圖 | ✅ | s7 閥門時序、s8 加熱閉合電路（熱電偶回授）＋射頻產生器→匹配箱→上電極→電漿→接地（f1215）；s8 加熱電路元件約 130px 偏小（CD 疑點 1），手機上可讀性建議審片再看 |
| ⑤ 生動 | ⚠️ | 內容幕都有流動；但 validate 報相鄰事件最長間隔 4.4 秒 > 4 秒，需製作室指出是哪一段並補 cue（片尾卡除外可註明） |
| ⑥ 物理 | ✅ | 細粒子層流、單一前驅物在腔內、自我限制格點、電漿只在 B 步、加熱絲通電；源瓶加熱標「示意」；mechanical-engineer ≥8 分紀錄未見，待補 |

## 必改（配音前）
1. script.json s2 sources「ASM International 年報」→「ASM International 2026 中期報告」（或「ASM 官網」）＋「科技新報」（畫面 f0135–f0215 出處列）。
2. script.json s10 sources「中央社、經濟日報」→「ASM 官網新聞、科技新報」（畫面 f1530–f1699 出處列；research #33、#34 實讀來源）。
3. research.md 補 Puurunen 2005（J. Appl. Phys.）、Jyväskylä 大學論文、ASM 美國專利三列（目前只在 physics-spec），並標狀態。
4. 念稿 s5「第一種氣體」→建議「第一道氣體」（toneWatch「種」）；s6「長出」、s7「重複」改稿或列入配音後逐字聽。
5. 換幕速度：BRIEF 的 atempo 1.05／停 0.7 秒需主控出示 Andy 全系列授權，否則改回第 1 條 1.00／1.0 秒並重算時間軸。
6. 配音前寫 `videos/tech-asm/voice-ack.md`（voice_rules v3 逐條自查），目前不存在。
7. validate「事件間隔 4.4 秒」找出位置補 cue；s12 A／B 版與下一集題目交件前定版。
8. 每段補 animation-director＋mechanical-engineer 獨立審片紀錄（第 14 條、六點⑥ ≥8）。
