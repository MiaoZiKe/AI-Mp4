"""段 C＋D（s4–s6）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：d（s4 管家＋按鍵）、e（s5 讀水位感測器）、f（s6 進水閥＋馬達）；備用 p、q。2D 卡 kind 一律 mc-cd-*（src/components/three/mcu/CD.tsx）。
查證（objects.md、research.md #3a–#3c）：水位感測器畫壓力式＋導氣管（不畫浮球）；進水閥＝交流線圈：MCU 腳→光耦合→TRIAC→線圈跨 L／N；
  馬達：PWM→閘極驅動→逆變橋→三相馬達＋電流回授，MCU 不直接推馬達。
接口：段 A／B 的 MCU（站 c）停到 s4:start+40；本段 s4 站別窗與第一鏡從 s4:start+40 起。

時間設計（12-11 Andy 步調：鏡頭 ≥75 幀、同幕 ≤2 鏡、標籤一次一張 ≥60 幀、每幕 ≤2 張、≤8 字、關鍵畫面停 ≥1.5 秒；動畫一律綁 cue）；
CHK r1（chk/CD.md）一次修完：
  s4 管家（一鏡，start+40 切入慢推）：切入就有列游標一格一格往下掃（照表看一遍）；press−3 快洗鍵按下→接點亮→訊號沿排線進 MCU 輸入腳
     →MCU 沿訊號線（MCU→步驟表）把第一格打勾、游標停在第二格。2D 卡 mc-cd-btn：快洗鍵→輸入腳→MCU＋步驟 1／4。標籤「照表操課的管家」。
  s5 讀感測（閥還沒開，不准有水進來）：桶底靜止低水位、導氣管箭頭少而慢（壓力小）→壓力感測器→類比訊號→ADC→核心＝讀到「水位低」。
     2D 卡 mc-cd-sns：水位低→氣壓小→壓力感測器→ADC→核心（步驟 2／4）。
  s6 控制（兩鏡錯開）：鏡一（start，72 幀推近閥路）valve 前 MCU 腳→光耦合 LED→TRIAC 閘極→交流 L／N 迴路閉合、線圈亮、活塞吸起
     →水由進水管經閥口往下落進桶、水位逐階上升（每 8 幀一階）→VCLOSE（valve+46）水位到了閥關；motor 起（鏡一內）滾筒開始轉、卡片下排 PWM→馬達亮、步驟 4／4，馬達路電流同時在跑（電流點停、活塞落回、水停）；
     鏡二（SH2＝start+76）閥路收起、馬達路出現：PWM→閘極驅動→逆變橋開關輪流亮→三相電流→定子，滾筒（motor 起已在轉）＋外轉子轉、馬達路電流已在跑（stop 前後減速停住），
     綠色電流回授回 MCU；計時器 valve→STOP（stop+12）轉一圈、錶盤紅閃：全部停（滾筒 36 幀減速），之後鏡頭緩推收束到換幕。
     標籤「TRIAC 開閥」（鏡一）→「逆變橋轉馬達」（鏡二，指馬達）。2D 卡 mc-cd-drv：兩條鏈依拍點亮＋電流回授＋「時間到 全停」。"""
import json
from kit import *

SEG = "cd"
PREFIX = ["d", "e", "f", "p", "q"]
ROWS = [
("s4", "butler", "它像照表操課的管家：你按下快洗，",
 ["它像照表操課的管家", "你按下快洗，"],
 ["It's like a butler who follows the schedule:", "you press Quick Wash,"],
 [("butler", "管家", "hl"), ("press", "按下快洗", "hl")],
 ["管家", "按鍵"], ["示意動畫"], 0.15, "照表操課"),
("s5", "sense", "它就照寫好的步驟，先讀水位感測器，",
 ["它就照寫好的步驟", "先讀水位感測器，"],
 ["and it follows the written steps,", "first reading the water level sensor,"],
 [("step", "寫好的步驟", "hl"), ("sense", "水位感測器", "hl")],
 ["感測器", "步驟"], ["NXP 應用文件 AN1668", "示意動畫"], 0.15, "讀感測器"),
("s6", "drive", "再打開進水閥、轉動馬達，時間到就停，一步也不亂改。",
 ["再打開進水閥", "轉動馬達", "時間到就停", "一步也不亂改。"],
 ["then opens the inlet valve,", "turns the motor,", "and stops when time is up,", "never changing a single step."],
 [("valve", "進水閥", "hl"), ("motor", "轉動馬達", "hl"), ("stop", "時間到就停", "hl"), ("strict", "一步也不亂改", "hl")],
 ["進水閥", "馬達"], ["TI、NXP、Toshiba 技術文件", "示意動畫"], 0.15, "控制輸出"),
]

# 站別時間窗（d 從 s4:start+40 起，前 40 幀是段 A／B 的 MCU 組回停留）
STA = {"d": [("s4:start+40", "s5:start")], "e": [("s5:start", "s6:start")], "f": [("s6:start", "s7:start")]}
D_, E_, F_ = INFO["D"], INFO["E"], INFO["F"]

# 鏡位（x, y, d, 仰角）；可用環境變數試（"x,y,d,仰角"），預設即定案
def cam(env, dflt):
    v = os.environ.get(env)
    return tuple(float(x) for x in v.split(",")) if v else dflt
D1 = cam("CD_D1", (D_["X"], 3.25, 25.0, 14))
D2 = cam("CD_D2", (D_["X"], 3.25, 24.0, 14))
E1 = cam("CD_E1", (E_["X"] - 0.3, 5.3, 25.3, 10))
E2 = cam("CD_E2", (E_["X"] - 0.3, 5.3, 24.6, 10))
F1 = cam("CD_F1", (F_["X"] + 0.05, 7.25, 30.5, 10))
F1b = cam("CD_F1b", (F_["X"] + 0.05, 7.25, 29.2, 10))
F2 = cam("CD_F2", (F_["X"] + 0.2, 3.6, 36.5, 14))
F2b = cam("CD_F2b", (F_["X"] + 0.2, 3.6, 35.0, 14))

# 計時器一圈＝valve→STOP（有 timeline 就照實際幀數算轉速，配音後跟著走）
STOP = "s6:stop+12"      # 到點全停：綁 stop cue（stop～stop+15 內）；之後滾筒 36 幀減速＋鏡頭緩推收束
SH2 = "s6:start+76"      # 鏡二（馬達路）切入
VCLOSE = "s6:valve+46"   # 水位到了：閥關（TRIAC 停、活塞落回、水停）
def _fr(a):
    p = os.path.join(HERE, "timeline.json")
    if not os.path.exists(p): return None
    tl = {x["id"]: x for x in json.load(open(p))["scenes"]}
    sid, rest = a.split(":"); m = re.match(r"([a-z0-9]+?)([+-]\d+)?$", rest); t = tl.get(sid)
    if not t: return None
    b = {"start": t["startFrame"], "voice": t["voiceStartFrame"], "end": t["voiceEndFrame"]}.get(m.group(1))
    if b is None: b = next((c["frame"] for c in t["cues"] if c["id"] == m.group(1)), None)
    return None if b is None else b + int(m.group(2) or 0)
_a, _b = _fr("s6:valve"), _fr(STOP)
TSPEED = round(30.0 / max(30, (_b - _a)), 4) if _a is not None and _b is not None else 0.5

P = {}
# ═════ s4 管家：start+40 切入 → 慢推；切入就有列游標一格一格往下掃（照表）；press 按下快洗鍵 → 訊號進 MCU 輸入腳 → MCU 沿訊號線把步驟表第一格打勾、游標停在下一格 ═════
PR = "s4:press"
VIS.append({"layer": "dBtn", "at": at_off(PR, -3), "until": at_off(PR, 8), "dur": 3, "dz": -0.2})
pop("dTick", at_off(PR, 34), 6)
SC = [f"s4:start+{42 + 8 * i}" for i in range(5)]   # 游標：第 1→2→3→4 格各 8 幀（照表看一遍），按鍵後第 1 格打勾、游標停在第 2 格
P["s4"] = {"zoom": [{"to": "butler", "at": "start+40", "dur": 1}],
 "shot": cut_drift("start+40", D1, D2, 80),
 "run": [run("dBreath", "start+40", "s5:start", ramp=6), run("dLcdBlink", "start+40", "s5:start", ramp=4),
         run("dRow0Hi", SC[0], SC[1], ramp=2), run("dRow1Hi", SC[1], SC[2], ramp=2), run("dRow2Hi", SC[2], SC[3], ramp=2), run("dRow3Hi", SC[3], SC[4], ramp=2),
         run("dPadHi", at_off(PR, -1), "s5:start", ramp=3), run("dSig", PR, "s5:start", ramp=4),
         run("dPinHi", at_off(PR, 14), "s5:start", ramp=3), run("dLink", at_off(PR, 18), "s5:start", ramp=4),
         run("dRow1Hi", at_off(PR, 36), "s5:start", ramp=4)],
 "labels": [lab("dButler", "照表操課的管家", "A butler who sticks to the list", "amber", "start+42", "s5:start", xy=[540, 330])],
 "overlay": [card("s4", "mc-cd-btn", "按鍵輸入：照表第一步", "示意", {"scan": "s4:start+42", "press": PR, "pin": at_off(PR, 14), "tick": at_off(PR, 34)},
                  at="start+42", until="s5:start", y=1216, h=180)]}

# ═════ s5 讀感測（閥還沒開）：桶底靜止低水位 → 氣室空氣幾乎沒被壓縮（導氣管箭頭少而慢）→ 壓力感測器 → 類比訊號 → ADC → 核心：讀到「水位低」═════
SN = "s5:sense"
P["s5"] = {"zoom": [{"to": "sense", "at": "start+2", "dur": 1}],
 "shot": cut_drift("start", E1, E2, 120),
 "run": [run("eAirPipe", "start+8", "s6:start", ramp=8),
         run("eDiaHi", SN, "s6:start", ramp=4), run("eSig", at_off(SN, 2), "s6:start", ramp=4),
         run("eAdcHi", at_off(SN, 16), "s6:start", ramp=4), run("eDig", at_off(SN, 20), "s6:start", ramp=4),
         run("eCoreHi", at_off(SN, 32), "s6:start", ramp=4)],
 "labels": [lab("eSens", "壓力式水位", "Pressure-type level sensing", "amber", "start+4", at_off(SN, -16), xy=[540, 330]),
            lab("eAdc", "ADC 轉數位", "ADC: analog to digital", "amber", at_off(SN, -14), "s6:start", xy=[540, 330])],
 "overlay": [card("s5", "mc-cd-sns", "讀水位：電路圖", "示意", {"lv": "s5:start+2", "air": "s5:start+8", "sens": SN, "adc": at_off(SN, 16), "core": at_off(SN, 32)},
                  at="start+2", until="s6:start", y=1216, h=180)]}

# 註：flow 光點不受層隱藏影響，馬達路（fDrv）的光點從鏡二 SH2 才開跑（滿速進場），到 STOP 起 24 幀慢下來停住；卡片與滾筒照 motor cue。
# ═════ s6 控制（兩鏡錯開）：鏡一 閥路推近（光耦合→TRIAC→交流線圈 L／N、活塞吸起、水往下落、水位逐階上升、水位到了閥關）
#      → 鏡二 馬達路（PWM→閘極驅動→逆變橋→三相→馬達轉＋電流回授）→ 計時器到點全停 → 緩推收束 ═════
VA, MO = "s6:valve", "s6:motor"
VIS.append({"layer": "fPlg", "at": at_off(VA, 2), "until": VCLOSE, "dur": 5, "dy": 0.3})
pop("fWtr", at_off(VA, 4), 2); gone("fWtr", at_off(VCLOSE, 3), 1)
LVF = [at_off(VA, 12 + 8 * i) for i in range(F_["LV"])]
for i in range(F_["LV"]):
    if i: pop(f"fW{i}", LVF[i], 4)
    if i < F_["LV"] - 1: gone(f"fW{i}", at_off(LVF[i + 1], 4), 1)
swap("fValve", SH2, FAR, 1); swap("fPlg", SH2, FAR, 1)          # 鏡二：閥路收起（視覺錯開）
pop("fDrv", SH2, 1); pop("fMot", SH2, 1)                          # 鏡二：馬達路出現
P["s6"] = {"zoom": [{"to": "drive", "at": "start+2", "dur": 1}],
 "shot": cut_drift("start", F1, F1b, 72) + cut_drift(SH2, F2, F2b, 94),
 "run": [run("fGate", at_off(VA, -14), VCLOSE, ramp=4), run("fLedHi", at_off(VA, -8), VCLOSE, ramp=3), run("fOptoHi", at_off(VA, -8), VCLOSE, ramp=3),
         run("fLight", at_off(VA, -8), VCLOSE, ramp=3), run("fGate2", at_off(VA, -6), VCLOSE, ramp=3),
         run("fLFlow", VA, VCLOSE, ramp=6), run("fCFlow", VA, VCLOSE, ramp=6), run("fNFlow", VA, VCLOSE, ramp=6), run("fCoilHi", at_off(VA, 1), VCLOSE, ramp=4),
         run("fInPipe", at_off(VA, 6), VCLOSE, ramp=4), run("fFallPipe", at_off(VA, 10), VCLOSE, ramp=4),
         run("fTimer", VA, STOP, ramp=1, speed=TSPEED),
         run("fSpin", MO, STOP, ramp=36),
         run("fPwm", SH2, STOP, ramp=24), run("fGdHi", at_off(MO, -4), STOP, ramp=3),
         run("fGH", SH2, STOP, ramp=24), run("fGL", SH2, STOP, ramp=24),
         run("fSwA", at_off(MO, -2), STOP, ramp=4), run("fSwB", at_off(MO, -2), STOP, ramp=4),
         run("fPhF0", SH2, STOP, ramp=24), run("fPhF1", SH2, STOP, ramp=24), run("fPhF2", SH2, STOP, ramp=24),
         run("fFb", SH2, STOP, ramp=24), run("fFbHi", at_off(MO, 8), STOP, ramp=6),
         run("fStopHi", STOP, "s7:start", ramp=3)],
 "labels": [lab("fTriac", "TRIAC 開閥", "TRIAC opens the valve", "amber", "start+4", at_off(SH2, -2), xy=[540, 330]),
            lab("fMotor", "逆變橋轉馬達", "Inverter bridge drives the motor", "amber", at_off(SH2, 2), "s7:start", xy=[620, 330])],
 "overlay": [card("s6", "mc-cd-drv", "控制輸出：電路圖", "示意", {"gate": at_off(VA, -14), "valve": VA, "close": VCLOSE, "pwm": at_off(MO, -6), "motor": MO, "fb": at_off(MO, 8), "stop": STOP, "strict": "s6:strict"},
                  at="start+2", until="s7:start", y=1216, h=180)]}
