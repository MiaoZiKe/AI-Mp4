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
 ["電源管理晶片", "主機板"], ["Analog Devices《MAX8588》產品頁", "示意動畫"], 0.15, "減壓閥"),
("s5", "buck", "裡面的開關一秒切換上百萬次，再靠電感和電容，把電壓降到剛好又穩住。",
 ["裡面的開關", "一秒切換上百萬次", "再靠電感和電容", "把電壓降到剛好", "又穩住。"],
 ["Its switches inside", "flip over a million times a second;", "then an inductor and capacitor", "bring the voltage down just right", "and hold it steady."],
 [("sw", "開關", "hl"), ("mhz", "上百萬次", "hl"), ("lc", "電感和電容", "hl"), ("ok", "剛好又穩住", "hl")],
 ["開關", "電感", "電容"], ["TI《SLUP432》《SLVAED3》", "示意動畫"], 0.15, "降壓電路"),
]

D_, E_ = INFO["D"], INFO["E"]
ev = lambda k, d: float(os.environ.get(k, d))
PSW = "s4:start+184"     # 手機→封裝切換（手機 3 組各 60 幀後直接切；r4 起手機不在畫面上組回，見檔頭）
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
            if l not in lays: VIS.append(hid(l, a, b, 4, DIM))
    return rr

# ── s4 手機：拆開（10 幀）→3 組輪流亮（各 60 幀）→切封裝 ──
PG1, PG2, PG3 = "s4:start+4", "s4:start+64", "s4:start+124"
DV = []
for k, lay in enumerate(["dBack", "dBatt", "dBoard", "dScr"]):   # 以屏蔽罩為中心往前後拆開（每層晚 1 幀）
    DV.append(dict({"layer": lay, "at": f"s4:start+{k}", "until": FAR, "dur": 10}, **xpl(D_, lay, D_["DXP"][lay])))
VIS.extend(DV)
for ol, base in D_["OL"].items():   # 描邊層跟原層位移
    VIS.extend(dict(v, layer=ol) for v in DV if v["layer"] == base)
runs4 = groups([("dHiCase", ["dOlBack", "dOlScr"], ["dBack", "dScr"], PG1, PG2), ("dHiBatt", ["dOlBatt"], ["dBatt"], PG2, PG3),
                ("dHiBoard", ["dOlBoard", "dOlShield"], ["dBoard", "dShield"], PG3, PSW)], ["dBack", "dScr", "dBatt", "dBoard", "dShield"])
runs4.append(run("dPmicOn", "s4:pmic", PSW, ramp=6))   # 結構必改 4：念到「電源管理晶片」晶片就亮
XT = {"ga": PG1, "gb": PG2, "gc": PG3, "ge": PSW}

# ── s5 封裝：拆開→上層 60 幀→底座 60 幀→組回（10 幀）→合體停到換幕（≥2 秒）──
EG1, EG2, ERE = at_off(PSW, 2), at_off(PSW, 64), at_off(PSW, 124)
EV = []
for k, lay in enumerate(["eMold", "eDie", "eSub", "eBall"]):
    EV.append(dict({"layer": lay, "at": at_off(PSW, k), "until": at_off(ERE, 3 - k), "dur": 10}, **xpl(E_, lay, E_["EXP"][lay])))
VIS.extend(EV)
for ol, base in E_["OL"].items():
    VIS.extend(dict(v, layer=ol) for v in EV if v["layer"] == base)
runs5 = groups([("eHiTop", ["eOlMold", "eOlDie"], ["eMold", "eDie"], EG1, EG2), ("eHiBase", ["eOlBump", "eOlSub", "eOlBall"], ["eBump", "eSub", "eBall"], EG2, ERE)],
               ["eMold", "eDie", "eBump", "eSub", "eBall"])
runs5.append(run("eWarm", "s5:mhz+20", ERE, ramp=10))   # 開關切換→功率開關區微熱（與 2D 卡熱同一拍；組回後被封膠蓋住就停）
ON5 = "s5:sw+4"   # 美編必改 7：卡比「裡面的開關」晚 4 幀、淡入上滑
BT = {"on": ON5, "sw": "s5:sw", "mhz": "s5:mhz", "heat": "s5:mhz+20", "lc": "s5:lc", "ok": "s5:ok"}

DX, EX = D_["X"], E_["X"]
P = {}
P["s4"] = {"zoom": [{"to": "pmic", "at": C, "dur": 1}],
 "shot": cut_drift("start", (DX + ev("D_X0", 0.3), ev("D_Y0", 5.85), ev("D_D0", 72.0), ev("D_E0", 10)), (DX + ev("D_X1", 0.3), ev("D_Y1", 5.85), ev("D_D1", 70.0), ev("D_E1", 12)), int(ev("D_DUR", 220))),
 "run": runs4,
 "labels": [lab("dPmic", "電源管理晶片", "Power management chip", "amber", "s4:pmic", PSW, xy=[int(ev("D_LX", 470)), 330])],
 "overlay": [card("s4", "tpw-cd-xpl", "手機爆炸圖：3 組", "示意", XT, at="s4:start", until=PSW)]}
P["s5"] = {"zoom": [{"to": "buck", "at": C, "dur": 1}],
 "shot": cut_drift(PSW, (EX + ev("E_X0", 2.8), ev("E_Y0", 2.45), ev("E_D0", 44.5), ev("E_E0", 10)), (EX + ev("E_X1", 0.9), ev("E_Y1", 2.4), ev("E_D1", 37.5), ev("E_E1", 12)), int(ev("E_DUR", 205))),
 "run": runs5,
 "labels": [lab("eMold", "上層：封膠＋晶粒", "橘＝功率開關、藍＝控制", "amber", EG1, at_off(EG2, -2), xy=[int(ev("E_LX", 760)), 330]),
            lab("eSub", "凸塊＋載板＋錫球", "Bumps, substrate, balls", "amber", EG2, ERE, xy=[int(ev("E_LX2", 420)), 330])],
 "overlay": [card("s5", "tpw-cd-buck", "降壓電路圖", "示意", BT, at=ON5, until="s6:start+1", y=1032, h=364)]}
P["s5"]["overlay"][0]["cut"] = False   # 淡入（不硬切）
