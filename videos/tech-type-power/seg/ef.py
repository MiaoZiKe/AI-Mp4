"""段 E＋F（s6–s10＋片尾卡 s11）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：g（s6）、h（s7）、i（s8）、j（s9）、k（s10＋片尾卡）；備用 r、s、t。2D 卡 kind 一律 tpw-ef-*（src/components/three/power/EF.tsx）。
s8 公司卡（第 40 條、#146）：cue rt 用 co＋hl；卡片 kind 必須以 -co 結尾（主檔公司卡檢查靠這個找卡）。"""
from kit import *
import os

SEG = "ef"
PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"]
ROWS = [
("s6", "gate", "它還會配合處理器，誰在忙、誰在休息，把用不到的區塊斷電省電。",
 ["它還會配合處理器", "誰在忙、誰在休息", "把用不到的區塊", "斷電省電。"],
 ["It also works with the processor:", "who's busy, who's resting,", "and the unused blocks", "get cut off to save power."],
 [("cpu", "配合處理器", "hl"), ("busy", "誰在忙", "hl"), ("rest", "誰在休息", "hl"), ("unused", "用不到的區塊", "hl"), ("off", "斷電省電", "hl")],
 ["斷電", "省電"], ["Analog Devices《MAX8588 PMIC》"], 0.15, "關掉區塊"),
("s7", "analog", "它處理連續變化的電壓，所以算類比晶片，不一定要最先進製程，更看設計經驗。",
 ["它處理連續變化的電壓", "所以算類比晶片", "不一定要最先進製程", "更看設計經驗。"],
 ["It handles smoothly changing voltages,", "so it counts as an analog chip;", "it doesn't always need the newest process,", "design experience matters more."],
 [("cont", "連續變化的電壓", "hl"), ("ana", "類比晶片", "hl"), ("node", "最先進製程", "hl"), ("exp", "設計經驗", "hl")],
 ["類比", "設計經驗"], ["科技新報《數位類比一家親》"], 0.15, "類比晶片"),
("s8", "tw", "台灣的立錡，就在做電源管理晶片。",
 ["台灣的立錡", "就在做電源管理晶片。"],
 ["Taiwan's Richtek", "makes power management chips."],
 [("rt", "立錡", "co+hl"), ("pm", "電源管理晶片", "hl")],
 ["立錡"], ["立錡科技《Company Profile》"], 0.15, "立錡"),
("s9", "tease", "可是電分好了，洗衣機什麼時候進水、什麼時候轉，又是誰在下指令？",
 ["可是電分好了", "洗衣機什麼時候進水", "什麼時候轉", "又是誰在下指令？"],
 ["But once the power is split,", "when does the washer fill with water,", "when does it spin,", "and who gives the orders?"],
 [("split", "電分好了", "hl"), ("wash", "洗衣機", "hl"), ("spin", "什麼時候轉", "hl"), ("who", "誰在下指令", "hl")],
 ["洗衣機", "指令"], ["示意動畫"], 0.15, "誰下指令？"),
("s10", "cta", "留言「電源晶片」，我把完整解說傳給你。下一集，看微控制器。",
 ["留言「電源晶片」", "我把完整解說傳給你。", "下一集", "看微控制器。"],
 ["Comment \"power chip\"", "and I'll send the full explainer.", "Next episode:", "microcontrollers."],
 [("kw", "電源晶片", "hl"), ("send", "完整解說", "hl"), ("next", "下一集", "hl"), ("mcu", "微控制器", "hl")],
 ["電源晶片", "微控制器"], [], 0.15, "電源晶片"),
]

STA = {"g": [("s6:start", "s7:start")], "h": [("s7:start", "s8:start")], "i": [("s8:start", "s9:start")], "j": [("s9:start", "s10:start")], "k": [("s10:start", FAR)]}

# 片尾卡（s11，silent）：r1 審查（回覆完成後停 ≥2 秒）→ bubbleAt 10／typeStep 3＝第 52 幀回覆完整、停到 114＝2.07 秒；noMark、replyCenter、headLogoFade 照 T-2
TRAIL = ["減壓、開關、電感電容", "類比晶片靠設計經驗"]
END_SCENE = {"id": END, "beat": "end", "silent": True, "durationSec": 3.8, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
             "props": {"endCard": {"kicker": "下一集", "next": "微控制器", "trail": TRAIL, "comment": "電源晶片", "bubble": True, "bubbleAt": 10, "typeStep": 3, "noMark": True, "replyCenter": True, "headLogoFade": True, "logoAnim": "transparent"}}}
END_LEVEL = "電源晶片"

P = {}
G_, H_, I_, J_, K_ = INFO["G"], INFO["H"], INFO["I"], INFO["J"], INFO["K"]
def env(k, d): return float(os.environ.get(k, d))
# ═════ s6 晶粒分區（cpu「配合處理器」、busy「誰在忙」、rest「誰在休息」、unused「用不到的區塊」、off「斷電省電」）═════
#   一鏡慢推。電源管理晶片送一條電源軌；處理器→電源管理晶片的指示（青點）cpu 起；busy 起大核心、繪圖急閃（忙）；小核心、相機影像、數據機柔和亮（休息）；
#   unused 起相機影像、數據機描邊（琥珀）；off 起這兩區的「晶片內電源開關」刀片掀開（8 幀）＋轉紅，電流點同一拍停（ramp 3）、區塊蓋暗。
GS = (G_["X"] + env("GX0", "0"), env("GY0", "-3.3"), env("GD0", "56"), int(env("GE0", "60"))); GS1 = (GS[0] + 0.3, GS[1] + 0.1, GS[2] - 1.6, GS[3] + 1)
runs6 = [run("gPmOn", "start-2", "s7:start", ramp=4), run("gSig", "cpu-2", "s7:start", ramp=4), run("gBigRet", "start-2", "s7:start", ramp=3), run("gGpuRet", "start-2", "s7:start", ramp=3)]
for n in ["Big", "Gpu", "Lit"]: runs6.append(run(f"g{n}Cur", "start-2", "s7:start", ramp=3))
for n in ["Isp", "Mod"]: runs6 += [run(f"g{n}Cur", "start-2", "off+2", ramp=3), run(f"g{n}Hot", "start-2", "off+2", ramp=4), run(f"g{n}Open", "off", "s7:start+4", ramp=8), run(f"g{n}Red", "off+6", "s7:start", ramp=4), run(f"g{n}Cmd", "unused", "off+2", ramp=3)]
runs6 += [run("gBigHot", "busy-2", "s7:start", ramp=4), run("gGpuHot", "busy", "s7:start", ramp=4), run("gLitHot", "rest-2", "s7:start", ramp=4)]
for n in ["Isp", "Mod"]: pop(f"gOl{n}", "s6:unused", 4); gone(f"gOl{n}", "s6:off+12", 4); pop(f"gDim{n}", "s6:off+6", 8)
P["s6"] = {"zoom": [{"to": "gate", "at": C, "dur": 1}],
 "shot": cut_drift("start", GS, GS1, 170),
 "run": runs6,
 "labels": [lab("gBig", "忙：大核心、繪圖", "Busy: big cores, graphics", "amber", "cpu+4", "unused-6", xy=[540, 330]),
            lab("gSwMod", "晶片內電源開關", "On-chip power switch", "amber", "unused-4", "s7:start", xy=[540, 330])],
 "overlay": [card("s6", "tpw-ef-gate", "晶粒分區：忙、閒、斷電", "示意", {"cpu": "cpu", "busy": "busy", "rest": "rest", "unused": "unused", "off": "off"}, at="start", until="s7:start+1")]}

# ═════ s7 類比（cont「連續變化的電壓」、ana「類比晶片」、node「最先進製程」、exp「設計經驗」）═════
#   3D：電源管理晶片掀蓋（功率開關陣列＋控制區），後上方一條平滑行進的電壓曲線（cont 起）；exp−38 起設計稿 4 層一層層從右邊滑進來、疊在晶粒上方（每 5 幀一層，exp−15 前疊好）；曲線 exp−20 收起。
#   2D 卡 tpw-ef-ana：左「數位：只有 0／1」方波、右「類比：連續變化」平滑曲線；node 起左下「追最先進製程」、右下「不一定要」；exp 起右下換成「設計經驗」＋疊層圖示。
HS = (H_["X"], env("HY0", "-0.3"), env("HD0", "44"), int(env("HE0", "34"))); HS1 = (HS[0] + 0.2, HS[1] + 0.1, HS[2] - 1.5, HS[3] + 2)
for k in range(4):
    at = f"s7:exp{-49 + 5 * k:+d}"   # v2：−38→−49（標籤「設計經驗層層疊」要放滿 60 幀）
    pop(f"hLay{k}", at, 4); arrive(f"hLay{k}", at, 12, rebound=0, dx=3.0)
# 曲線（示波器底板）exp−20 收起：設計稿接手，「設計經驗」標籤引線不穿底板
gone("hWave", "s7:exp-31", 6); pop("hPost", "s7:exp-51", 6)   # v2：exp−20／−40 → −31／−51
P["s7"] = {"zoom": [{"to": "analog", "at": C, "dur": 1}],
 "shot": cut_drift("start", HS, HS1, 240),
 "run": [run("hPwrOn", "start-2", "s8:start", ramp=4), run("hCurve", "start-2", "exp-31", ramp=6)],
 "labels": [lab("hWave", "連續變化＝類比", "Continuous change = analog", "amber", "cont", "exp-31", xy=[540, 330]),
            lab("hLay3", "設計經驗層層疊", "Layers of design experience", "amber", "exp-29", "s8:start+1", xy=[540, 330])],
 "overlay": [card("s7", "tpw-ef-ana", "數位 0／1 vs 類比連續", "示意", {"cont": "cont", "ana": "ana", "node": "node", "exp": "exp"}, at="start", until="s8:start+1")]}

# ═════ s8 公司卡（rt「立錡」co＋hl、pm「電源管理晶片」）：全幕一鏡不換（第 40 條）═════
#   3D：手機主機板，電源管理晶片亮（琥珀描邊 pm 起），電流點分三路到處理器、記憶體、相機排線座。
#   2D 卡 tpw-ef-co：立錡官方 LOGO（public/logos/richtek.svg 官網向量原檔，不改色、100% 不透明），rt 前 2 幀從右滑進（6 幀只位移）＝亮（琥珀粗框＋微放大 3%），亮到卡片收起。不放股票代號。
IS = (I_["X"], env("IY0", "-3.4"), env("ID0", "52"), int(env("IE0", "56"))); IS1 = (IS[0] + 0.2, IS[1] + 0.1, IS[2] - 1.0, IS[3] + 1)
pop("iPmOl", "s8:pm", 4)
P["s8"] = {"zoom": [{"to": "tw", "at": C, "dur": 1}],
 "shot": cut_drift("start", IS, IS1, 124),
 "run": [run("iPmOn", "start-2", "s9:start", ramp=4)] + [run(a, "start-2", "s9:start", ramp=3) for a in ["iToSoc", "iToMem", "iToCam", "iRet"]],
 # r1 審查：LOGO 卡亮時不要同時有 3D 標籤 → 本幕不放標籤（處理器／記憶體／相機座晶片面印 CPU／RAM／CAM，屬材質）
 "labels": [],
 "overlay": [card("s8", "tpw-ef-co", "立錡：電源管理晶片", "公司官網", {"rt": "rt-2", "pm": "pm"}, at="start+1", until="s9:start+5", logo="logos/richtek.svg")]}

# ═════ s9 懸念（split「電分好了」、wash「洗衣機」、spin「什麼時候轉」、who「誰在下指令」）═════
#   3D：洗衣機剖面（正面、右側、頂板半透明）。split 起市電兩條線閃（交流不標方向）、電源燈亮（綠）；spin−32 起前板與滾筒往前滑出（爆炸）露出皮帶與馬達；spin−28 起進水閥、皮帶＋馬達描邊（馬達、滾筒不轉）。
#   2D 卡 tpw-ef-who：電源 已到 ✓／進水閥 待命／馬達 待命（暫停符號），who 起大問號彈出（完整後到換幕停 ≥1.5 秒）。
JS = (J_["X"] + 0.6, env("JY0", "3.0"), env("JD0", "51"), int(env("JE0", "22"))); JS1 = (J_["X"] + 0.4, JS[1] + 0.15, JS[2] - 1.6, JS[3] + 2)
pop("jOlValve", "s9:wash-23", 4); pop("jOlMotor", "s9:wash-23", 4); gone("jOlMotor", "s9:spin-26", 4)   # v2：wash−9／spin−12 → −23／−26
# r1 爆炸（③）：拆、標、組回，前板＋門、滾筒沿滾筒軸（斜擺後＝世界方向 (−0.574, 0, 0.819)）往前滑出，露出後方皮帶輪、皮帶、馬達；同一鏡、不換鏡
JAX = (-0.574, 0.819); JEX = env("JEX", "2.6"); JFX = env("JFX", "3.4")
# v2（atempo 1.05＋停 0.7 秒，s9 變短）：拆開 wash−23、組回 spin−26、問號 who−19（拆開停 1.03、組好停 1.03、問號彈完到換幕 1.53 秒）；公司卡 s8 收到 s9:start+5（≥3.5 秒），s9 卡 start+4 接手
# 終審（拆開、組回各停 ≥1 秒）：wash−9 起 16 幀拆開 → 停 1.1 秒（標「進水閥皮帶馬達」）→ spin−12 起 16 幀組回 → 組好停 1.0 秒 → who−8 問號彈出，彈完到換幕 1.5 秒不加新元素
for lay, k in [("jDrum", JEX), ("jFrontL", JFX)]:
    move(lay, "s9:wash-23", 16, dx=round(JAX[0] * k, 3), dz=round(JAX[1] * k, 3))
    move(lay, "s9:spin-26", 16, dx=round(-JAX[0] * k, 3), dz=round(-JAX[1] * k, 3))
P["s9"] = {"zoom": [{"to": "tease", "at": C, "dur": 1}],
 "shot": cut_drift("start", JS, JS1, 205),
 "run": [run("jWire", "split-8", "s10:start", ramp=4), run("jLedOn", "split", "s10:start", ramp=4)],
 # 終審：拆開提早到 wash−9 後，「電已送到」放不滿 60 幀 → 拿掉（2D 卡第一列「電源 已到 ✓」＋電源燈綠已交代）
 "labels": [lab("jMotor", "進水閥皮帶馬達", "Valve, belt, motor: standby", "amber", "wash-23", "spin-10", xy=[345, 330])],
 "overlay": [card("s9", "tpw-ef-who", "電到了，誰下指令？", "示意", {"split": "split", "wash": "wash", "spin": "spin", "who": "who-19"}, at="start+4", until="s10:start+1")]}

# ═════ s10 CTA（kw、send、next、mcu）：控制板上電源晶片已分好電（電流點到微控制器、繼電器），next 起微控制器描邊＋閃＝下一集 ═════
KS = (K_["X"], env("KY0", "-2.8"), env("KD0", "53"), int(env("KE0", "56"))); KS1 = (KS[0] + 0.3, KS[1] + 0.1, KS[2] - 1.4, KS[3] + 1)
pop("kMcuOl", "s10:next", 4)
P["s10"] = {"zoom": [{"to": "cta", "at": C, "dur": 1}],
 "shot": cut_drift("start", KS, KS1, 180),
 "run": [run("kPmOn", "start-2", FAR, ramp=4), run("kToMcu", "start-2", FAR, ramp=3), run("kToRly", "next", FAR, ramp=3), run("kRet", "start-2", FAR, ramp=3), run("kMcuQ", "next", FAR, ramp=4)],
 "labels": [lab("kPmic", "電源晶片：分好電", "Power chip: power split", "amber", "start+2", "next-4", xy=[540, 330]),
            lab("kMcu", "下一集：微控制器", "Next: microcontrollers", "amber", "next-2", "s11:start", xy=[540, 330])],
 "overlay": [card("s10", "tpw-ef-chat", "留言「電源晶片」", "下一集", {"kw": "kw", "send": "send", "next": "next", "mp": "mcu"}, at="start")]}
