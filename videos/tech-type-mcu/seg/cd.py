"""段 C＋D（s4–s6）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：d（s4 管家＋按鍵）、e（s5 讀水位感測器）、f（s6 進水閥＋馬達）；備用 p、q。2D 卡 kind 一律 mc-cd-*（src/components/three/mcu/CD.tsx）。
查證（objects.md、research.md）：水位感測器畫壓力式＋導氣管（不畫浮球）；進水閥＝交流線圈：MCU 腳→光耦合→TRIAC→線圈跨 L／N；
  馬達：PWM→閘極驅動→逆變橋→三相馬達＋電流回授，MCU 不直接推馬達。
接口：段 A／B 的 MCU（站 c，組好、在控制板站 b 上）停到 s4:start+30（組回後停 ≥1.5 秒跨進 s4 開頭），本段 s4 第一鏡請在 s4:start+30 之後；
  站 b（控制板，x 100）與站 c（MCU，x 100）可沿用（例：按鍵訊號進 MCU 接腳），要用就在本檔 STA 另開窗——但 b／c 前綴屬段 A／B，本段只准用自己的前綴建新東西。"""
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
 ["感測器", "步驟"], ["示意動畫"], 0.15, "讀感測器"),
("s6", "drive", "再打開進水閥、轉動馬達，時間到就停，一步也不亂改。",
 ["再打開進水閥", "轉動馬達", "時間到就停", "一步也不亂改。"],
 ["then opens the inlet valve,", "turns the motor,", "and stops when time is up,", "never changing a single step."],
 [("valve", "進水閥", "hl"), ("motor", "轉動馬達", "hl"), ("stop", "時間到就停", "hl"), ("strict", "一步也不亂改", "hl")],
 ["進水閥", "馬達"], ["示意動畫"], 0.15, "控制輸出"),
]

# 站別時間窗（d 從 s4:start+30 起，前 30 幀是段 A／B 的 MCU 組回停留）
STA = {"d": [("s4:start+30", "s5:start")], "e": [("s5:start", "s6:start")], "f": [("s6:start", "s7:start")]}

P = {}
P["s4"] = placeholder("s4", "butler", "d", "照表操課的管家", "A butler with a schedule", "s5")
# 佔位鏡頭從 start+30 起（接段 A／B 的 MCU 組回停留）
P["s4"]["shot"] = [shot("start+30", INFO["D"]["X"], INFO["D"]["CY"] - 1.3, 41.5, 8, 1)]
P["s4"]["labels"][0]["at"] = "start+32"
P["s5"] = placeholder("s5", "sense", "e", "水位感測器", "Water level sensor", "s6",
                      overlay=[card("s5", "mc-cd-ph", "段 C／D 佔位卡", "示意", {"on": "start", "step": "step", "sense": "sense"}, at="start", until="s6:start+1")])
P["s6"] = placeholder("s6", "drive", "f", "進水閥＋馬達", "Valve and motor", "s7")
