# S-05 整櫃（L11）3D 建模與動畫腳本規劃（2026-12-04，3D 建模聊天室）
狀態：**3D 建模＋動畫腳本＋無聲時間軸，不等配音**；渲染、量測、重疊檢查丟 GitHub Actions（`.github/workflows/rack-check.yml`，push 本片檔案自動跑）。
依據：tw-rotation `claude/tc-system-s05`：`docs/marketing/channels/tc/handoff_20261204_s05_3d.md`、`social/tc/queue/20270120_system_rack/`（storyboard.md、visual_spec.md、script.md）。範例：本 repo `claude/tech-system-l6`。

## 步調（storyboard.md 12-04 定案）
TECH_HOLD 0.80＋headSec 0.15＝換幕 tail 0.95；段內字速 4.51；265 字 → 含停頓 4.05 字／秒（genscript 驗算）。推鏡 ramp 12 幀、換站 18 幀。

## 鏡頭與 cue（換鏡只在非 hl cue；hl＝同卡高亮；co＝公司卡）
| 幕 | 站 | 換鏡 cue | 3D 動作 | 2D 卡 |
|---|---|---|---|---|
| 1 | R | 一台台（推車上托盤亮綠燈）｜裝進櫃子（托盤依序推進機櫃）｜液冷（推車推走、整櫃全景＝封面問句）｜整櫃（燈號漸亮、通水流動） | yLed、arrive×6、yDolly＋yRoll、rLedOn、rSup／rRet | rk-hook |
| 2 | R | 這一層（正面）｜運算主機（右側板掀開＋爆炸，鏡頭轉右前 45 度）｜裝進機櫃（托盤推回）；銅線／水管／銅排 hl 各自接回＋高亮＋標籤 | rSideOpen、move×9、rCmpHi／rSwHi／rCblHi／rManHi／rBusHi | rk-ladder |
| 3 | B | 大樓｜整棟一起開（燈、水龍頭、總管流動）｜總水壓（推近錶） | bTick、bLamp、bWater0–5、bMainFlow、bPowFlow、bGwNdl、bGeNdl | rk-bldg |
| 4 | R | 機櫃（正面、72 顆 GPU 標籤）｜傳資料（繞到背面正視）｜整櫃一起跑 | rData×2、rPow×2、rSup／rRet、rHeroS／R | rk-flow |
| 5 | R→Q | 華碩 co（轉回正面）｜美國（平移到快接頭特寫）；美超微 co；水冷 hl（插入） | rLedCycle（反覆開關機）、高負載水流加速、qMale／qRing／qPop、qFlow | rk-asus → rk-smci |
| 6 | T→D | 廠商說（卡車進場）｜機房（平移到機房）；接上電和水 hl（軟管、電源線落下接上） | tTruck＋tRoll、dHose／dWhip plug、dLedOn、dSup／dRet／dPow、dPump | rk-ship → rk-qct |
| 7 | R | 再往上（拉遠、鄰櫃一排＋頂部線槽）｜下一集 | nLed、nLink | rk-next |
| 8 | R | 留言（同鏡） | — | rk-cta |

## 與分鏡的差異（請上級裁定）
1. 幕 2 爆炸改在「運算主機」開始（storyboard 寫第 2 鏡約 13.0～15.5 秒，與念稿字序相符）；「裝進機櫃」托盤推回、「銅線、水管、銅排」各自接回跟讀。三張標籤念到才出現（不早於念到那一幀），但「銅排」念完到換站只剩約 1 秒，**單張 ≥1.5 秒做不到**（除非提早亮牌，違反 S-02 r4 建議）。目前標籤留到下一幕平移中段。
2. 幕 1「托盤推進空機櫃」：托盤先擺在機櫃正面的高架推車上（片頭就在，避免憑空出現），念到「裝進櫃子」依序推入。
3. 幕 4 背面正視（偏航 180 度）：三色路徑在畫面上不交疊（銅排 x 0、銅線束 ±0.4／±1.2、水管 ±2.15）。

## 待做
- Actions 結果（抽格、layout-check、card-overlap、kinematics）→ 修正 → art-director（外觀）與 mechanical-engineer（結構）複審，各 ≥9 分才定案。
- 配音後：align → genscript → 重跑 rack-check；pace-check `--profile=v7`。
