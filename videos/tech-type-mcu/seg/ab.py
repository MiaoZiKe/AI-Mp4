"""段 A＋B（s1–s3）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
ROWS：念稿列（念稿一字不改照 script.md；字幕短語、英文、cue、關鍵詞、出處、headSec、左上小標）。
STA：本段站別的時間窗（前綴→[(出現, 消失)…]），主檔依此自動顯隱該前綴所有層。
P：每幕 props（zoom／shot／run／labels／overlay，外加 s1 的 hook）。
本段前綴：a（洗衣機）、b（控制板特寫）、c（MCU）；備用 n、o。2D 卡 kind 一律 mc-ab-*（src/components/three/mcu/AB.tsx）。

時間設計（12-11 Andy 步調、lessons #164；旁白原速、念完停 1.0 秒）：
  s1 第 0 幀＝洗衣機正面（面板、按鍵、小螢幕、門）＋封面大字；電源線電流點（火線進、中性線回）第 0 幀就在流；
  E0＝s1:start+45（1.5 秒完整停住後）起洗衣機沿軸拆開，分 3 組各 60 幀（2.0 秒）亮＋2D 零件表標名：
    組一 外殼＋前門（E0）→ 組二 滾筒＋馬達（E0+60）→ 組三 控制板（E0+120，鏡頭同時推向控制板上的 MCU）
  E0+180 組回（8 幀）→ 完整停 30 幀（1.0 秒）→ MC（＝s3:start-24）切到控制板特寫，MCU 拆開：
    MC+4 起沿 +y 拆開（12 幀）→ 晶粒 3 組各 60 幀：運算核心 → 記憶體（快閃＋SRAM）→ 周邊與接腳（GPIO、ADC、計時器；焊墊、金線、外接腳一起亮）
    → MC+184 組回（10 幀）→ 完整停到 s4:start+40（≥1.5 秒；跨進 s4 開頭 1.33 秒，段 C 的 s4 第一鏡從 s4:start+40 起）
  s2／s3 念稿很短（4.2／6.4 秒），三組×2 秒＋拆開／組回停留放不進單幕，所以洗衣機從 s1 後段開始、MCU 從 s2 尾開始（鏡頭跨幕，步調檢查以鏡頭起點所在幕計）。"""
from kit import *

SEG = "ab"
PREFIX = ["a", "b", "c", "n", "o"]
ROWS = [
("s1", "hook", "上一集電分好了，誰叫洗衣機動？",
 ["上一集電分好了", "誰叫洗衣機動？"],
 ["Last time, the power got sorted out.", "So who makes the washer move?"],
 [("prev", "上一集", "hl"), ("who", "誰叫", "hl"), ("wash", "洗衣機", "hl")],
 ["洗衣機", "指令"], [], 0.0, "誰下指令？"),
("s2", "mcu", "是一顆微控制器，家電裡的小電腦。",
 ["是一顆微控制器", "家電裡的小電腦。"],
 ["It's a microcontroller,", "the little computer inside appliances."],
 [("mcu", "微控制器", "hl"), ("pc", "小電腦", "hl")],
 ["微控制器", "小電腦"], ["TI、Toshiba 技術文件", "示意動畫"], 0.15, "洗衣機拆開"),
("s3", "soc", "它把運算、記憶和輸入輸出，做在同一顆晶片上，便宜又省電。",
 ["它把運算、記憶", "和輸入輸出", "做在同一顆晶片上", "便宜又省電。"],
 ["It puts computing, memory", "and input/output", "on one single chip,", "cheap and low-power."],
 [("calc", "運算", "hl"), ("mem", "記憶", "hl"), ("io", "輸入輸出", "hl"), ("one", "同一顆晶片", "hl"), ("save", "便宜又省電", "hl")],
 ["運算", "記憶", "輸入輸出"], ["Microchip、ST 技術文件", "示意動畫"], 0.15, "MCU 拆開"),
]

# 時間錨點（綁幕首；配音後跟著走）
E0 = "s1:start+45"
MC = "s3:calc-2"    # r2：MCU 切入＝「運算」前 2 幀（比 r1 提早 8 幀；洗衣機上蓋 G2+60 最後蓋好後停 30 幀，上蓋再早蓋會頁首空白）；拆開 10 幀
CEND = "s4:start+40"
R = "s3:io+62"       # MCU 組回（＝第三組「輸入輸出」亮滿 62 幀）
A_, B_, C_ = INFO["A"], INFO["B"], INFO["C"]

# 站別時間窗：a 片頭→MC；b、c MC→s4:start+40
STA = {"a": [(T0, MC)], "b": [(MC, CEND)], "c": [(MC, CEND)]}

# 鏡位（x, y, d, 仰角）；可用環境變數試，預設即定案
def cam(env, dflt):
    v = os.environ.get(env)
    return tuple(float(x) for x in v.split(",")) if v else dflt
HOOK = cam("AB_HOOK", (A_["X"] + 0.5, A_["CY"] - 1.05, 44.0, 12))
WIDE = cam("AB_WIDE", (A_["X"] + 0.2, A_["CY"] + 0.3, 61.0, 18))
PUSH = cam("AB_PUSH", (A_["X"] - 0.2, A_["CY"] + 0.9, 33.0, 24))
MCU0 = cam("AB_MCU0", (C_["X"], C_["CY"] + 1.8, 39.0, 40))
MCU1 = cam("AB_MCU1", (C_["X"], C_["CY"] + 1.9, 38.8, 40))
MCU2 = cam("AB_MCU2", (C_["X"], C_["CY"] - 0.3, 20.0, 40))
# 「停住的鏡頭」：從 at 起每 2 幀一個不動的切鏡關鍵格（layout-check 量法：切鏡後 3 幀內的關鍵格算同一鏡），最後接一段推鏡；
#   用途：鏡頭先完全不動，等到某一拍才開始推（同一鏡，不算換鏡）
def hold(at, n, c): return [shot(at_off(at, k), *c, 1) for k in range(0, n + 1, 2)]

P = {}
# ═════ s1 鉤子：第 0 幀洗衣機＋封面大字；1.5 秒後拆開（組一 外殼＋前門）═════
# 洗衣機拆開：全部層 E0 起分開（每層晚 1 幀、8 幀到位）；r2：組三（控制板）亮到第 42 幀就組回（8 幀；上蓋晚 10 幀最後蓋上，頁首不空到推近），控制板高亮與零件表照樣亮滿 60 幀，組回後停 ≥30 幀到 MC
G = [at_off(E0, 2 + 60 * k) for k in range(4)]
for i, (lay, v) in enumerate(A_["EXP"].items()):
    VIS.append({"layer": lay, "at": at_off(E0, i), "until": at_off(G[2], 52 if lay == "aTop" else 42), "dur": 8, "dx": v[0], "dy": v[1], "dz": v[2]})
P["s1"] = {"zoom": [{"to": "hook", "at": "start-30", "dur": 1}],
 "shot": hold("start-30", 74, HOOK) + [shot(at_off(E0, 0), *WIDE, 8)],
 "run": [run("aFlowL", "start-30", MC, ramp=1), run("aFlowN", "start-30", MC, ramp=1), run("aLcdBlink", "start-30", MC, ramp=1),
         run("aHiShell", G[0], G[1], ramp=4), run("aHiDrum", G[1], G[2], ramp=4), run("aHiBoard", G[2], G[3], ramp=4), run("aMcuGlow", at_off(G[2], 30), MC, ramp=6)],
 "labels": [],
 "hook": {"kicker": "接上集：電源晶片", "title": "誰叫洗衣機動？", "size": 96, "top": 150},
 "overlay": [card("s1", "mc-ab-wsh", "洗衣機爆炸圖", "示意", {"g1": G[0], "g2": G[1], "g3": G[2], "join": G[3], "end": MC}, at=at_off(E0, 2), until=at_off(G[3], 1), y=1176, h=220)]}

# ═════ s2 小電腦：組二、組三（鏡頭推向控制板上的 MCU）→ 組回停 1 秒 → MC 切到控制板特寫 ═════
# 鏡頭：G3 起「停住」（每 2 幀一個不動的切鏡關鍵格＝同一鏡，layout-check 量法），拆開期間 3D 全在 2D 卡上方；
#   組回那一幀（G3+60＋1）起 34 幀推近控制板（卡片已收），組回後完整停在推近的畫面到 MC
HOLDCAM = hold(G[2], 60, WIDE)
P["s2"] = {"zoom": [{"to": "mcu", "at": "start+2", "dur": 1}],
 "pace": {"maxShots": 3, "shotMin": 60},
 "shot": HOLDCAM + [shot(at_off(G[3], 1), *PUSH, 6)] + hold(MC, 70, MCU1) + [shot(at_off(R, -k), *MCU1, 1) for k in range(70, 0, -2)] + [shot(at_off(R, 1), *MCU2, 10)],
 "run": [],
 "labels": [lab("aWasher", "指令來自控制板", "Orders come from the control board", "amber", at_off(G[2], 11), at_off(MC, -2), xy=[540, 330])],
 "overlay": []}

# ═════ s3 三合一：MCU（LQFP）爆炸 → 晶粒三組 → 組回停 ≥1.5 秒 ═════
for lay, dy in C_["EXP"].items():
    VIS.append({"layer": lay, "at": at_off(MC, 0), "until": R, "dur": 10, "dy": dy * float(os.environ.get("AB_CK", "1.0"))})
# CHK r1：三組高亮對齊觸發詞（運算／記憶／輸入輸出），亮了就留著（各自深色）到組回 R＝「輸入輸出」+62（最後一組也 ≥2 秒）
H = [at_off(MC, 2), "s3:mem", "s3:io", R]
P["s3"] = {"zoom": [{"to": "soc", "at": MC, "dur": 1}],
 "shot": [],
 "run": [run("cHiWire", at_off(MC, 8), R, ramp=4), run("cHiCore", H[0], R, ramp=4), run("cHiMem", H[1], R, ramp=4), run("cHiIo", H[2], R, ramp=4), run("cBusFlow", at_off(R, 12), CEND, ramp=6)],
 "labels": [lab("cMcu", "三合一：一顆晶片", "Three in one chip", "amber", at_off(R, 1), "s4:start", xy=[540, 330])],
 "overlay": [card("s3", "mc-ab-mcu", "MCU 爆炸圖", "示意", {"x": at_off(MC, 0), "h1": H[0], "h2": H[1], "h3": H[2], "join": H[3]}, at=at_off(MC, 2), until=at_off(H[3], 1), y=1136, h=260)]}
