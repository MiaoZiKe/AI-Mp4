"""段 E＋F（s7–s11＋片尾卡 s12）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：g（s7 不求快）、h（s8 汽車）、i（s9 公司）、j（s10 螢幕像素懸念）、k（s11＋片尾卡）；備用 r、s、t。2D 卡 kind 一律 mc-ef-*（src/components/three/mcu/EF.tsx）。
s9 公司卡（第 40 條、#146）：cue nvt 用 co＋hl；卡片 kind 必須以 -co 結尾（主檔公司卡檢查靠這個找卡）；LOGO 用 public/logos/nuvoton.png（官方原檔）。"""
from kit import *

SEG = "ef"
PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"]
ROWS = [
("s7", "slow", "它不求跑得快，要的是便宜、穩定、待機很久，",
 ["它不求跑得快", "要的是便宜", "穩定、待機很久，"],
 ["It doesn't need to be fast;", "what it needs is to be cheap,", "stable, and on standby for a long time,"],
 [("fast", "跑得快", "hl"), ("cheap", "便宜", "hl"), ("stby", "待機很久", "hl")],
 ["便宜", "省電"], ["示意動畫"], 0.15, "不求快"),
("s8", "car", "所以一輛車裡，常常不只一顆。",
 ["所以一輛車裡", "常常不只一顆。"],
 ["So inside a car,", "there's often more than one."],
 [("car", "一輛車", "hl"), ("many", "不只一顆", "hl")],
 ["汽車"], ["示意動畫"], 0.15, "一輛車"),
("s9", "tw", "台灣的新唐，就在做微控制器。",
 ["台灣的新唐", "就在做微控制器。"],
 ["Taiwan's Nuvoton", "makes microcontrollers."],
 [("nvt", "新唐", "co+hl"), ("mcu", "微控制器", "hl")],
 ["新唐"], ["新唐官網"], 0.15, "新唐"),
("s10", "tease", "可是螢幕上那麼多小點，又是誰叫它們一起亮？",
 ["可是螢幕上那麼多小點", "又是誰叫它們一起亮？"],
 ["But all those tiny dots on a screen,", "who tells them to light up together?"],
 [("scr", "螢幕", "hl"), ("dots", "小點", "hl"), ("lit", "一起亮", "hl")],
 ["螢幕", "像素"], ["示意動畫"], 0.15, "誰叫它亮？"),
("s11", "cta", "留言「MCU」，我把完整解說傳給你。下一集，看驅動晶片。",
 ["留言「MCU」", "我把完整解說傳給你。", "下一集", "看驅動晶片。"],
 ["Comment \"MCU\"", "and I'll send the full explainer.", "Next episode:", "driver chips."],
 [("kw", "MCU", "hl"), ("send", "完整解說", "hl"), ("next", "下一集", "hl"), ("drv", "驅動晶片", "hl")],
 ["MCU", "驅動晶片"], [], 0.15, "MCU"),
]

STA = {"g": [("s7:start", "s8:start")], "h": [("s8:start", "s9:start")], "i": [("s9:start", "s10:start")], "j": [("s10:start", "s11:start")], "k": [("s11:start", FAR)]}

# 片尾卡（s12，silent）：沿用 T-2 定案參數（bubbleAt 52／typeStep 3、noMark、replyCenter、headLogoFade）
TRAIL = ["運算、記憶、輸入輸出", "照步驟控制家電"]
END_SCENE = {"id": END, "beat": "end", "silent": True, "durationSec": 3.8, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
             "props": {"endCard": {"kicker": "下一集", "next": "驅動晶片", "trail": TRAIL, "comment": "MCU", "bubble": True, "bubbleAt": 52, "typeStep": 3, "noMark": True, "replyCenter": True, "headLogoFade": True, "logoAnim": "transparent"}}}
END_LEVEL = "MCU"

P = {}
P["s7"] = placeholder("s7", "slow", "g", "不求快，求省電", "Not fast, but frugal", "s8")
P["s8"] = placeholder("s8", "car", "h", "一輛車不只一顆", "More than one per car", "s9")
# s9 公司卡：新唐官方 LOGO（念到才亮、≥2.5 秒，#146）；佔位卡目前畫虛線框＋字，段 E／F 換成 LogoSvg（照 HudTypeAi.tsx Co）
P["s9"] = placeholder("s9", "tw", "i", "台灣的新唐", "Taiwan's Nuvoton", "s10",
                      overlay=[card("s9", "mc-ef-co", "新唐：微控制器", "公司官網", {"nvt": "nvt-2"}, at="start+1", until="s10:start+1", logo="logos/nuvoton.png")])
P["s10"] = placeholder("s10", "tease", "j", "誰叫它們一起亮？", "Who lights them up?", "s11")
P["s11"] = placeholder("s11", "cta", "k", "下一集：驅動晶片", "Next: driver chips", "s12")
