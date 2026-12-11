"""段 C＋D（s4–s5）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：d（s4 手機爆炸）、e（s5 封裝爆炸）；f、p、q 備用。2D 卡 kind 一律 tpw-cd-*（src/components/three/power/CD.tsx）。

時間安排（第 1 抽配音時間軸 s4 493–664：pmic@508 valve@558 board@609；s5 649–899：sw@677 mhz@718 lc@764 ok@834；s6 起 884）：
  六點③要「手機 3 組各 ≥2 秒＋封裝 2 組各 ≥2 秒＋拆開、組回各停 ≥1 秒」＝至少 400 幀，s4 只有 172 幀放不下，所以：
  s4（一鏡慢推）：手機 start 起拆開（10 幀）→ 外殼組 start+4～+64 → 電池 +64～+124 → 主機板 +124～+184（跨進 s5 約 30 幀）
       → start+184 起組回（10 幀）→ 實心合體停到 PSW（約 1 秒）；手機零件表卡 tpw-cd-xpl 跟同一組時間；標籤「電源管理晶片」主機板組起到 PSW。
  s5（一鏡慢推）：PSW＝s6:start−164 切到封裝放大 → 拆開（10 幀）→ 上層（封膠＋晶粒）PSW+4～+64 → 底座（凸塊＋載板＋錫球）PSW+64～s6:start−40
       → s6:start−40 組回、合體停 ≥1 秒到換幕；2D 降壓電路卡 tpw-cd-buck 從 s5:start+30 到換幕（電路圖在 ok 前畫齊，之後只剩電流小點流動，停 ≥1.5 秒）。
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
 ["電源管理晶片", "主機板"], ["Analog Devices 產品文件", "示意動畫"], 0.15, "減壓閥"),
("s5", "buck", "裡面的開關一秒切換上百萬次，再靠電感和電容，把電壓降到剛好又穩住。",
 ["裡面的開關", "一秒切換上百萬次", "再靠電感和電容", "把電壓降到剛好", "又穩住。"],
 ["Its switches inside", "flip over a million times a second;", "then an inductor and capacitor", "bring the voltage down just right", "and hold it steady."],
 [("sw", "開關", "hl"), ("mhz", "上百萬次", "hl"), ("lc", "電感和電容", "hl"), ("ok", "剛好又穩住", "hl")],
 ["開關", "電感", "電容"], ["TI 技術文件", "示意動畫"], 0.15, "降壓電路"),
]

D_, E_ = INFO["D"], INFO["E"]
ev = lambda k, d: float(os.environ.get(k, d))
PSW = "s6:start-164"     # 手機→封裝切換（往回算：封裝 2 組各 60 幀＋拆開／組回＋合體停 1 秒）
# 註解寫在上一行（T-2 教訓：STA 同一行行尾註解會吃掉後面的站別）
STA = {"d": [("s4:start", PSW)], "e": [(PSW, "s6:start")], "f": []}

def xpl(I, lay, n):   # 沿厚度軸拆開 n 格：直立後厚度軸＝+z，斜擺 YAW 度後＝(sin, 0, cos)
    g = I["DG"] * n; t = math.radians(I["YAW"]); return {"dx": round(g * math.sin(t), 3), "dz": round(g * math.cos(t), 3)}

# ── s4 手機：拆開→3 組輪流亮（各 60 幀）→組回（10 幀）→合體停到 PSW ──
PG1, PG2, PG3, PRE = "s4:start+4", "s4:start+64", "s4:start+124", "s4:start+184"
DV = []
for k, lay in enumerate(["dBack", "dBatt", "dBoard", "dScr"]):   # 以屏蔽罩為中心往前後拆開（每層晚 1 幀），組回反序
    DV.append(dict({"layer": lay, "at": f"s4:start+{k}", "until": at_off(PRE, 3 - k), "dur": 10}, **xpl(D_, lay, D_["DXP"][lay])))
VIS.extend(DV)
for ol, base in D_["OL"].items():   # 描邊層跟原層位移
    VIS.extend(dict(v, layer=ol) for v in DV if v["layer"] == base)
DG = [("dHiCase", ["dOlBack", "dOlScr"], PG1, PG2), ("dHiBatt", ["dOlBatt"], PG2, PG3), ("dHiBoard", ["dOlBoard", "dOlShield"], PG3, PRE)]
runs4 = []
for act, ols, a, b in DG:
    runs4.append(run(act, a, b, ramp=4))
    for ol in ols: VIS.append(hid(ol, T0, a, 1)); VIS.append(hid(ol, b, FAR, 1))
runs4.append(run("dPmicOn", PG3, PRE, ramp=6))
XT = {"ga": PG1, "gb": PG2, "gc": PG3, "ge": PRE}

# ── s5 封裝：拆開→2 組（各 60 幀）→組回（10 幀）→合體停 ≥1 秒到換幕 ──
EG1, EG2, ERE = at_off(PSW, 4), at_off(PSW, 64), "s6:start-40"
EV = []
for k, lay in enumerate(["eMold", "eDie", "eSub", "eBall"]):
    EV.append(dict({"layer": lay, "at": at_off(PSW, k), "until": at_off(ERE, 3 - k), "dur": 10}, **xpl(E_, lay, E_["EXP"][lay])))
VIS.extend(EV)
for ol, base in E_["OL"].items():
    VIS.extend(dict(v, layer=ol) for v in EV if v["layer"] == base)
EGs = [("eHiTop", ["eOlMold", "eOlDie"], EG1, EG2), ("eHiBase", ["eOlBump", "eOlSub", "eOlBall"], EG2, ERE)]
runs5 = []
for act, ols, a, b in EGs:
    runs5.append(run(act, a, b, ramp=4))
    for ol in ols: VIS.append(hid(ol, T0, a, 1)); VIS.append(hid(ol, b, FAR, 1))
runs5.append(run("eWarm", "s5:mhz+20", "s6:start", ramp=10))   # 開關切換→功率開關區微熱（與 2D 卡熱同一拍）
ON5 = "s5:start+30"
BT = {"on": ON5, "sw": "s5:sw", "mhz": "s5:mhz", "heat": "s5:mhz+20", "lc": "s5:lc", "ok": "s5:ok"}

DX, EX = D_["X"], E_["X"]
P = {}
P["s4"] = {"zoom": [{"to": "pmic", "at": C, "dur": 1}],
 "shot": cut_drift("start", (DX + ev("D_X0", 0.3), ev("D_Y0", 5.1), ev("D_D0", 78.0), ev("D_E0", 10)), (DX + ev("D_X1", 0.3), ev("D_Y1", 5.1), ev("D_D1", 77.0), ev("D_E1", 12)), int(ev("D_DUR", 220))),
 "run": runs4,
 "labels": [lab("dPmic", "電源管理晶片", "Power management chip", "amber", PG3, PRE, xy=[int(ev("D_LX", 470)), 330])],
 "overlay": [card("s4", "tpw-cd-xpl", "手機爆炸圖：3 組", "示意", XT, at="s4:start", until=at_off(PRE, 2))]}
P["s5"] = {"zoom": [{"to": "buck", "at": C, "dur": 1}],
 "shot": cut_drift(PSW, (EX + ev("E_X0", 2.2), ev("E_Y0", 2.6), ev("E_D0", 44.0), ev("E_E0", 10)), (EX + ev("E_X1", 1.2), ev("E_Y1", 2.55), ev("E_D1", 42.0), ev("E_E1", 12)), int(ev("E_DUR", 160))),
 "run": runs5,
 "labels": [lab("eMold", "上層：封膠＋晶粒", "Top: mold and die", "amber", EG1, EG2, xy=[int(ev("E_LX", 760)), 330]),
            lab("eSub", "底座：凸塊＋載板＋錫球", "Base: bumps, substrate, balls", "amber", at_off(EG2, 2), "s6:start", xy=[int(ev("E_LX2", 420)), 330])],
 "overlay": [card("s5", "tpw-cd-buck", "降壓電路：開關輪流、電感電容穩壓", "示意", BT, at=ON5, until="s6:start+1", y=1016, h=380)]}
