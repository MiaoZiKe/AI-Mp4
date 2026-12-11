from kit import *
SEG = "ab"
PREFIX = ["a", "b", "c", "n", "o"]
ROWS = [
("s1", "hook", "上一集電源把電分好了，那洗衣機是誰在下指令？",
 ["上一集電源把電分好了", "那洗衣機是誰在下指令？"],
 ["Last time, the power got sorted out.", "So who gives the washing machine its orders?"],
 [("prev", "上一集", "hl"), ("wash", "洗衣機", "hl"), ("who", "誰在下指令", "hl")],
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
STA = {"a": [(T0, "s2:start")], "b": [("s2:start", "s3:start")], "c": [("s3:start", "s4:start")]}
P = {}
P["s1"] = placeholder("s1", "hook", "a", "", "", "s2", label=False)
P["s1"]["zoom"] = [{"to": "hook", "at": "start-30", "dur": 1}]
P["s1"]["shot"] = [shot("start-30", INFO["A"]["X"], INFO["A"]["CY"] - 1.3, 41.5, 8, 1)]
P["s1"]["hook"] = {"kicker": "接上集：電源晶片", "title": "洗衣機是誰在下指令？", "size": 84, "top": 150}
P["s2"] = placeholder("s2", "mcu", "b", "洗衣機", "Washer", "s3")
P["s2"]["zoom"] = [{"to": "mcu", "at": "start+2", "dur": 1}]
P["s2"]["labels"][0]["at"] = "start+10"
P["s3"] = placeholder("s3", "soc", "c", "MCU", "MCU", "s4")
