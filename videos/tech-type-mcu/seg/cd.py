"""段 C＋D（s4–s6）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：d（s4 管家＋按鍵）、e（s5 讀水位感測器）、f（s6 進水閥＋馬達）；備用 p、q。2D 卡 kind 一律 mc-cd-*（src/components/three/mcu/CD.tsx）。
查證（objects.md、research.md #3a–#3c）：水位感測器畫壓力式＋導氣管（不畫浮球）；進水閥＝交流線圈：MCU 腳→光耦合→TRIAC→線圈跨 L／N；
  馬達：PWM→閘極驅動→逆變橋→三相馬達＋電流回授，MCU 不直接推馬達。
接口：段 A／B 的 MCU（站 c）停到 s4:start+40；本段 s4 站別窗與第一鏡從 s4:start+40 起。

時間設計（12-11 Andy 步調：鏡頭 ≥75 幀、同幕 ≤2 鏡、標籤一次一張 ≥60 幀、每幕 ≤2 張、≤8 字、關鍵畫面停 ≥1.5 秒；動畫一律綁 cue）：
  s4 管家（一鏡，start+40 切入後慢推）：管家拿步驟表、操作面板；press 前 3 幀快洗鍵被按下（鍵帽＋導電橡膠往內 0.2）→接點亮
     →訊號點沿排線流進 MCU 輸入腳（腳亮、MCU 閃）→步驟表第一列亮＋打勾。標籤「照表操課的管家」。
  s5 讀感測（一鏡慢推，電路圖）：進水從上方落下、水位 6 階上升（每階 20 幀）、氣室的水被擠高、導氣管裡白色箭頭往感測器（空氣被壓縮）；
     sense 起膜片亮→類比訊號點（黃）沿訊號線進 MCU 接腳→ADC（橘）亮→數位箭頭（青）沿匯流排→運算核心（藍）閃。
     標籤「壓力式水位」（start+4 起）→「ADC 轉數位」（sense 起）。2D 卡 mc-cd-sns：水位↑→空氣被壓縮→壓力感測器→ADC→核心，依拍點亮。
  s6 控制（一鏡慢推＋仰角拉高，電路圖；整張電路都在畫面裡，水管全程看得到）：valve 前 MCU 腳→光耦合 LED 亮→TRIAC 閘極→L／N 迴路電流點閉合、線圈亮、活塞吸起→水往下流進桶；
     （同一鏡慢慢拉高仰角）motor 起 PWM→閘極驅動→逆變橋開關輪流亮→三相電流→定子，滾筒＋外轉子轉，電流回授（綠）回 MCU；
     計時器指針從 valve 起轉一圈，到 STOP（stop+18）指回紅點、錶盤紅閃：全部動作一起停（流動點慢下來停住、滾筒 40 幀減速、活塞落回、水停；錶盤紅閃到換幕）。
     標籤「TRIAC 開閥」（start+4）→「逆變橋轉馬達」（start+86）。2D 卡 mc-cd-drv：兩條控制鏈＋「時間到 全停」，依拍點亮。"""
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
D1 = cam("CD_D1", (D_["X"], 3.0, 27.0, 14))
D2 = cam("CD_D2", (D_["X"], 3.0, 26.0, 14))
E1 = cam("CD_E1", (E_["X"] - 0.3, 6.05, 30.0, 10))
E2 = cam("CD_E2", (E_["X"] - 0.3, 6.05, 29.0, 10))
F1 = cam("CD_F1", (F_["X"] + 0.7, 6.15, 46.5, 10))
F2 = cam("CD_F2", (F_["X"] + 0.8, 6.45, 47.5, 16))

# 計時器一圈＝valve→STOP（有 timeline 就照實際幀數算轉速，配音後跟著走）
STOP = "s6:stop+18"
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
# ═════ s4 管家：start+40 切入（接段 A／B 的 MCU 組回停留）→ 慢推；press 按下快洗鍵 → 訊號進 MCU 接腳 ═════
PR = "s4:press"
VIS.append({"layer": "dBtn", "at": at_off(PR, -3), "until": at_off(PR, 8), "dur": 3, "dz": -0.2})
pop("dTick", at_off(PR, 26), 6)
P["s4"] = {"zoom": [{"to": "butler", "at": "start+40", "dur": 1}],
 "shot": cut_drift("start+40", D1, D2, 80),
 "run": [run("dBreath", "start+40", "s5:start", ramp=6), run("dLcdBlink", "start+40", "s5:start", ramp=4),
         run("dPadHi", at_off(PR, -1), "s5:start", ramp=3), run("dSig", PR, "s5:start", ramp=4),
         run("dPinHi", at_off(PR, 14), "s5:start", ramp=3),
         run("dRow0Hi", at_off(PR, 20), "s5:start", ramp=4)],
 "labels": [lab("dButler", "照表操課的管家", "A butler who sticks to the list", "amber", "start+42", "s5:start", xy=[540, 330])],
 "overlay": []}

# ═════ s5 讀感測：水位 6 階上升（進水往下落）、氣室空氣被壓縮→導氣管→壓力感測器→訊號→ADC→核心 ═════
NLV = E_["LV"]
LVT = [f"s5:start+{2 + 20 * i}" for i in range(NLV)]
for i in range(NLV):
    pop(f"eW{i}", LVT[i], 6)
    if i < NLV - 1: gone(f"eW{i}", at_off(LVT[i + 1], 6), 1)
SN = "s5:sense"
P["s5"] = {"zoom": [{"to": "sense", "at": "start+2", "dur": 1}],
 "shot": cut_drift("start", E1, E2, 120),
 "run": [run("eWaterPipe", "start", "s6:start", ramp=4), run("eAirPipe", "start+16", "s6:start", ramp=8),
         run("eDiaHi", SN, "s6:start", ramp=4), run("eSig", at_off(SN, 2), "s6:start", ramp=4),
         run("eAdcHi", at_off(SN, 16), "s6:start", ramp=4), run("eDig", at_off(SN, 20), "s6:start", ramp=4),
         run("eCoreHi", at_off(SN, 32), "s6:start", ramp=4)],
 "labels": [lab("eSens", "壓力式水位", "Pressure-type level sensing", "amber", "start+4", at_off(SN, -2), xy=[540, 330]),
            lab("eAdc", "ADC 轉數位", "ADC: analog to digital", "amber", SN, "s6:start", xy=[540, 330])],
 "overlay": [card("s5", "mc-cd-sns", "讀水位：電路圖", "示意", {"lv": "s5:start+2", "air": "s5:start+16", "sens": SN, "adc": at_off(SN, 16), "core": at_off(SN, 32)},
                  at="start+2", until="s6:start", y=1216, h=180)]}

# ═════ s6 控制：鏡一 閥（光耦合→TRIAC→線圈、L／N 閉合、活塞吸起、水往下流）→ 鏡二 馬達（PWM→閘極驅動→逆變橋→三相→馬達＋回授）→ 計時器到點全停 ═════
VA, MO = "s6:valve", "s6:motor"
VIS.append({"layer": "fPlg", "at": at_off(VA, 2), "until": STOP, "dur": 5, "dy": 0.3})
P["s6"] = {"zoom": [{"to": "drive", "at": "start+2", "dur": 1}],
 "shot": cut_drift("start", F1, F2, 168),
 "run": [run("fGate", at_off(VA, -14), STOP, ramp=4), run("fLedHi", at_off(VA, -8), STOP, ramp=3), run("fLight", at_off(VA, -8), STOP, ramp=3),
         run("fGate2", at_off(VA, -6), STOP, ramp=3),
         run("fLFlow", VA, STOP, ramp=6), run("fCFlow", VA, STOP, ramp=6), run("fNFlow", VA, STOP, ramp=6), run("fCoilHi", at_off(VA, 1), STOP, ramp=4),
         run("fInPipe", at_off(VA, 6), STOP, ramp=6), run("fFallPipe", at_off(VA, 10), STOP, ramp=6),
         run("fTimer", VA, STOP, ramp=1, speed=TSPEED),
         run("fPwm", at_off(MO, -8), STOP, ramp=4), run("fGdHi", at_off(MO, -4), STOP, ramp=3),
         run("fGH", at_off(MO, -4), STOP, ramp=4), run("fGL", at_off(MO, -4), STOP, ramp=4),
         run("fSwA", MO, STOP, ramp=4), run("fSwB", MO, STOP, ramp=4),
         run("fPhF0", at_off(MO, 2), STOP, ramp=6), run("fPhF1", at_off(MO, 2), STOP, ramp=6), run("fPhF2", at_off(MO, 2), STOP, ramp=6),
         run("fSpin", at_off(MO, 4), STOP, ramp=40), run("fFb", at_off(MO, 12), STOP, ramp=6),
         run("fStopHi", STOP, "s7:start", ramp=3)],
 "labels": [lab("fTriac", "TRIAC 開閥", "TRIAC opens the valve", "amber", "start+4", "start+82", xy=[540, 330]),
            lab("fBridge", "逆變橋轉馬達", "Inverter bridge drives the motor", "amber", "start+86", "s7:start", xy=[540, 330])],
 "overlay": [card("s6", "mc-cd-drv", "控制輸出：電路圖", "示意", {"gate": at_off(VA, -14), "valve": VA, "pwm": at_off(MO, -8), "motor": MO, "stop": STOP, "strict": "s6:strict"},
                  at="start+2", until="s7:start", y=1216, h=180)]}
