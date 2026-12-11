"""段 C＋D（s4–s5）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：d（s4 手機爆炸）、e（s4 封裝爆炸）、f（s5 降壓電路）；備用 p、q。2D 卡 kind 一律 tpw-cd-*（src/components/three/power/CD.tsx）。"""
from kit import *

SEG = "cd"
PREFIX = ["d", "e", "f", "p", "q"]
ROWS = [
("s4", "pmic", "電源管理晶片就是那個減壓閥，就在手機主機板上。",
 ["電源管理晶片", "就是那個減壓閥", "就在手機主機板上。"],
 ["The power management chip", "is that pressure-reducing valve,", "right on the phone's main board."],
 [("pmic", "電源管理晶片", "hl"), ("valve", "減壓閥", "hl"), ("board", "主機板", "hl")],
 ["電源管理晶片", "主機板"], ["示意動畫"], 0.15, "減壓閥"),   # TODO 出處：段 C/D 製作依查證結果改正式名稱
("s5", "buck", "裡面的開關一秒切換上百萬次，再靠電感和電容，把電壓降到剛好又穩住。",
 ["裡面的開關", "一秒切換上百萬次", "再靠電感和電容", "把電壓降到剛好", "又穩住。"],
 ["Its switches inside", "flip over a million times a second;", "then an inductor and capacitor", "bring the voltage down just right", "and hold it steady."],
 [("sw", "開關", "hl"), ("mhz", "上百萬次", "hl"), ("lc", "電感和電容", "hl"), ("ok", "剛好又穩住", "hl")],
 ["開關", "電感", "電容"], ["示意動畫"], 0.15, "降壓電路"),
]

# s4 前段手機爆炸（站 d）、後段封裝爆炸（站 e）：骨架先整幕用 d，e 先藏（製作時改窗，例如 d 到 "s4:valve"、e 從 "s4:valve"）
STA = {"d": [("s4:start", "s5:start")], "e": [], "f": [("s5:start", "s6:start")]}

P = {}
P["s4"] = placeholder("s4", "pmic", "d", "減壓閥＝晶片", "Valve = the chip", "s5")
P["s5"] = placeholder("s5", "buck", "f", "降壓電路", "Buck converter", "s6",
                      overlay=[card("s5", "tpw-cd-ph", "段 C／D 佔位卡", "示意", {"on": "start", "sw": "sw", "lc": "lc"}, at="start", until="s6:start+1")])
