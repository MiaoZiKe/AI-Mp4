"""段 C＋D（s4–s5）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：d（s4 手機爆炸）、e（s5 封裝爆炸）；f、p、q 備用。2D 卡 kind 一律 tpw-cd-*（src/components/three/power/CD.tsx）。

時間安排（第 1 抽配音時間軸 s4 493–664：pmic@508 valve@558 board@609；s5 649–899：sw@677 mhz@718 lc@764 ok@834；s6 起 884）：
  六點③（手機 3 組＋封裝 2 組各 ≥2 秒＋封裝拆開、組回各停 ≥1 秒）≈370 幀，s4 只有 171 幀，所以手機跨進 s5 約 28 幀、封裝放在 s5（「裡面的開關」＝晶粒功率開關區）。
  r4（CD-art／CD-mech 退件）：手機直立合體太瘦（寬 13%），而且「組回、停 ≥1 秒」在交辦裡屬於 (b) 封裝；手機改成拆開後直接切封裝（不在畫面上組回），省下的 40 幀給封裝合體停留。
  s4（一鏡慢推）：手機 start 起拆開（10 幀）→ 外殼組 start+4～+64 → 電池 +64～+124 → 主機板 +124～PSW（start+184）；念到「電源管理晶片」（pmic）起晶片閃＋標籤到 PSW。
       高亮＝原色＋橘描邊＋小發光，其他組降到 55% 不透明；零件表卡 tpw-cd-xpl 三欄表頭第 0 幀就在（灰），到該組才亮。
  s5（一鏡慢推）：PSW 切到封裝 → 拆開（10 幀）→ 上層（封膠＋晶粒）PSW+2～+64 → 底座（凸塊＋載板＋錫球）PSW+64～+124 → 組回（10 幀＋錯開 3 幀）→ 合體停到換幕（約 2.3 秒，不放組名）；
       2D 降壓電路卡 tpw-cd-buck 從 sw+4 淡入到換幕（電路圖在 ok 畫齊，之後只剩電流小點流動，停 ≥1.5 秒）。
  所有時間綁 s4:start／s5:start／s6:start 與 cue（配音後跟著走）。"""
import os, math
from kit import *

SEG = "cd"
PREFIX = ["d", "e", "f", "p", "q"]
ROWS = [
("s4", "pmic", "電源管理晶片就是那個減壓閥，就在手機主機板上。",
 ["電源管理晶片", "就是那個減壓閥", "就在手機主機板上。"],
 ["The power management chip", "is that pressure-reducing valve,", "right on the phone's main board."],
 [("pmic", "電源管理晶片", "hl"), ("valve", "減壓閥", "hl"), ("board", "主機板", "hl")],
 ["電源管理晶片", "主機板"], ["Analog Devices《MAX8588 High-Efficiency PMIC》"], 0.15, "減壓閥"),
("s5", "buck", "裡面的開關一秒切換上百萬次，再靠電感和電容，把電壓降到剛好又穩住。",
 ["裡面的開關", "一秒切換上百萬次", "再靠電感和電容", "把電壓降到剛好", "又穩住。"],
 ["Its switches inside", "flip over a million times a second;", "then an inductor and capacitor", "bring the voltage down just right", "and hold it steady."],
 [("sw", "開關", "hl"), ("mhz", "上百萬次", "hl"), ("lc", "電感和電容", "hl"), ("ok", "剛好又穩住", "hl")],
 ["開關", "電感", "電容"], ["TI《Buck Converter Design Basics》（2026）"], 0.15, "降壓電路"),
]

D_, E_ = INFO["D"], INFO["E"]
ev = lambda k, d: float(os.environ.get(k, d))
# v2（12-11 Andy「T-3 速度可以快點」：atempo 1.05＋念完停 0.7 秒）：s4 起到 s6 起只剩 356 幀（v1 391 幀），
#   手機 3 組＋組回停 1.0 秒＋封裝 2 組＋組回停 1.0 秒最少要 390 幀 → 有標籤的組（主機板、封裝上層、底座）維持 60 幀（標籤 ≥60 幀是關卡），
#   沒標籤的外殼組、電池組各 60→44 幀（1.47 秒），其餘照舊。v1 數字：PG1 +4、PG2 +64、PG3 +124、PRE +184、PSW +227。
PRE = "s4:start+150"     # 手機 3 組標完 → 組回（10 幀＋錯開 3 幀，約 13 幀）
PSW = "s4:start+193"     # 手機合體（PRE+13）停 30 幀＝1.0 秒後切封裝（r11 主控：組回後停 ≥1.0 秒）（r6 主控裁示：每個硬體都要組回）
# 註解寫在上一行（T-2 教訓：STA 同一行行尾註解會吃掉後面的站別）
STA = {"d": [("s4:start", PSW)], "e": [(PSW, "s6:start")], "f": []}

def xpl(I, lay, n):   # 沿厚度軸拆開 n 格：直立後厚度軸＝+z，斜擺 YAW 度後＝(sin, 0, cos)
    g = I["DG"] * n; t = math.radians(I["YAW"]); return {"dx": round(g * math.sin(t), 3), "dz": round(g * math.cos(t), 3)}
DIM = float(os.environ.get("CD_DIM", "0.55"))   # r4（美編必改 4）：高亮＝原色＋橘描邊＋小發光，其他組降到 55% 不透明

def groups(G, ALL):   # G＝[(動作, 描邊層, 本組層, 起, 迄)]：描邊只在本組時段出現；其他組的層同時段降透明
    rr = []
    for act, ols, lays, a, b in G:   # r5：r4 抽幀發光仍把零件染黃 → 不跑發光動作，只留原色＋描邊＋其他組降透明
        for ol in ols: VIS.append(hid(ol, T0, a, 1)); VIS.append(hid(ol, b, FAR, 1))
        for l in ALL:
            if l not in lays: VIS.append(hid(l, a, b, 4, 0.32 if (act == "dHiBatt" and l == "dBack") else DIM))   # r8：電池在背蓋正後方，電池組時背蓋再淡到 32%
    return rr

# ── s4 手機：拆開（10 幀）→3 組輪流亮（各 60 幀）→切封裝 ──
PG1, PG2, PG3 = "s4:start+2", "s4:start+46", "s4:start+90"   # v2：外殼 44、電池 44、主機板 60 幀
DV = []
for k, lay in enumerate(["dBack", "dBatt", "dBoard", "dScr"]):   # 以屏蔽罩為中心往前後拆開（每層晚 1 幀）
    DV.append(dict({"layer": lay, "at": f"s4:start+{k}", "until": at_off(PRE, 3 - k), "dur": 10}, **xpl(D_, lay, D_["DXP"][lay])))
VIS.extend(DV)
for ol, base in D_["OL"].items():   # 描邊層跟原層位移
    VIS.extend(dict(v, layer=ol) for v in DV if v["layer"] == base)
runs4 = groups([("dHiCase", ["dOlBack", "dOlScr"], ["dBack", "dScr"], PG1, PG2), ("dHiBatt", ["dOlBatt"], ["dBatt"], PG2, PG3),
                ("dHiBoard", ["dOlBoard", "dOlShield"], ["dBoard", "dShield"], PG3, PRE)], ["dBack", "dScr", "dBatt", "dBoard", "dShield"])
runs4.append(run("dPmicOn", "s4:pmic", PRE, ramp=6))   # 結構必改 4：念到「電源管理晶片」晶片就亮
XT = {"ga": PG1, "gb": PG2, "gc": PG3, "ge": at_off(PRE, 7)}

# ── s5 封裝：拆開→上層 60 幀→底座 60 幀→組回（10 幀）→合體停到換幕（≥2 秒）──
EG1, EG2, ERE = at_off(PSW, 2), at_off(PSW, 62), at_off(PSW, 122)   # r8：組回 8 幀＋錯開 3 幀，約 f840 合體（CD-art r2 E）
EV = []
for k, lay in enumerate(["eMold", "eDie", "eSub", "eBall"]):
    EV.append(dict({"layer": lay, "at": at_off(PSW, k), "until": at_off(ERE, 3 - k), "dur": 8}, **xpl(E_, lay, E_["EXP"][lay])))
VIS.extend(EV)
for ol, base in E_["OL"].items():
    VIS.extend(dict(v, layer=ol) for v in EV if v["layer"] == base)
runs5 = groups([("eHiTop", ["eOlMold", "eOlDie"], ["eMold", "eDie"], EG1, EG2), ("eHiBase", ["eOlBump", "eOlSub", "eOlBall"], ["eBump", "eSub", "eBall"], EG2, ERE)],
               ["eMold", "eDie", "eBump", "eSub", "eBall"])
runs5.append(run("eWarm", "s5:mhz+20", ERE, ramp=10))   # 開關切換→功率開關區微熱（與 2D 卡熱同一拍；組回後被封膠蓋住就停）
ON5 = at_off(PRE, 7)   # r10（CD-art r3）：零件表卡收起同幀（約 f684），降壓電路卡 8 幀淡入上滑接手，f690 不留空
BT = {"on": ON5, "sw": "s5:sw", "mhz": "s5:mhz", "heat": "s5:mhz+20", "lc": "s5:lc", "ok": "s5:ok-15"}   # v2：打勾 8 幀淡入，畫齊（ok−7）到換幕 ≥1.5 秒

DX, EX = D_["X"], E_["X"]
# r6 s4 第 2 鏡（pace 放寬 3 鏡／每鏡 ≥60 幀）：start+150 起鏡頭先停在拆開全景（每 2 幀一個同位置關鍵格＝同一鏡、不動），
#   到 PRE（組回開始）才慢推到主機板晶片位置（組回中心），合體後停到 PSW；這樣手機零件表卡還在時物件不壓卡。
D_B = (DX + ev("D_X1", 0.0), ev("D_Y1", -1.8), ev("D_D1", 74.0), ev("D_E1", 12))
P4 = 116   # 第 2 鏡起點＝PRE−34（v1 150）
PUSH4 = [shot(f"s4:start+{P4 + 2 * i}", *D_B, 2) for i in range(int(ev("D_PH", 14)))] + [shot(f"s4:start+{P4 + 2 * int(ev("D_PH", 14))}", DX + ev("D_PX", 0.0), ev("D_PY", 0.2), ev("D_PD", 55.0), ev("D_PE", 12), int(ev("D_PDUR", 22)))]
P = {}
P["s4"] = {"zoom": [{"to": "pmic", "at": C, "dur": 1}],
 "pace": {"maxShots": 3, "shotMin": 60},
 "shot": cut_drift("start", (DX + ev("D_X0", 0.0), ev("D_Y0", -1.8), ev("D_D0", 76.0), ev("D_E0", 10)), (DX + ev("D_X1", 0.0), ev("D_Y1", -1.8), ev("D_D1", 74.0), ev("D_E1", 12)), int(ev("D_DUR", 148))) + PUSH4,
 "run": runs4,
 "labels": [lab("dPmic", "電源管理晶片", "Power management chip", "amber", PG3, PRE, xy=[int(ev("D_LX", 330)), int(ev("D_LY", 930))])],
 "overlay": [card("s4", "tpw-cd-xpl", "手機爆炸圖：3 組", "示意", XT, at="s4:start", until=at_off(PRE, 7))]}
P["s5"] = {"zoom": [{"to": "buck", "at": C, "dur": 1}],
 "shot": cut_drift(PSW, (EX + ev("E_X0", 2.8), ev("E_Y0", 2.1), ev("E_D0", 48.0), ev("E_E0", 10)), (EX + ev("E_X1", 0.9), ev("E_Y1", 2.2), ev("E_D1", 35.5), ev("E_E1", 12)), int(ev("E_DUR", 205))),
 "run": runs5,
 "labels": [lab("eMold", "上層：封膠＋晶粒", "Top: mold and die", "amber", PSW, at_off(PSW, 60), xy=[int(ev("E_LX", 760)), 330]),
            lab("eSub", "凸塊＋載板＋錫球", "Bumps, substrate, balls", "amber", EG2, ERE, xy=[int(ev("E_LX2", 420)), 330])],
 "overlay": [card("s5", "tpw-cd-buck", "降壓電路圖", "示意", BT, at=ON5, until="s6:start+1", y=1032, h=364)]}
P["s5"]["overlay"][0]["cut"] = False   # 淡入（不硬切）
# r6：上層「橘＝功率開關、藍＝控制」改用圖例（中文字型、色塊取 3D 同一份色票），跟上層標籤同時段
P["s5"]["overlay"].append({"type": "legend", "at": EG1, "until": at_off(EG2, -2), "x": int(ev("E_LGX", 64)), "y": int(ev("E_LGY", 276)), "cols": 1, "colW": 240, "size": 40, "cut": True,
                           "items": [{"text": "功率開關", "swatch": "cdPswC"}, {"text": "控制", "swatch": "cdCtlC"}]})
