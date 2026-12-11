"""段 E＋F（s6–s10＋片尾卡 s11）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
本段前綴：g（s6）、h（s7）、i（s8）、j（s9）、k（s10＋片尾卡）；備用 r、s、t。2D 卡 kind 一律 tpw-ef-*（src/components/three/power/EF.tsx）。
s8 公司卡（第 40 條、#146）：cue rt 用 co＋hl；卡片 kind 必須以 -co 結尾（主檔公司卡檢查靠這個找卡）。"""
from kit import *

SEG = "ef"
PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"]
ROWS = [
("s6", "gate", "它還會配合處理器，誰在忙、誰在休息，把用不到的區塊斷電省電。",
 ["它還會配合處理器", "誰在忙、誰在休息", "把用不到的區塊", "斷電省電。"],
 ["It also works with the processor:", "who's busy, who's resting,", "and the unused blocks", "get cut off to save power."],
 [("cpu", "配合處理器", "hl"), ("busy", "誰在忙", "hl"), ("rest", "誰在休息", "hl"), ("unused", "用不到的區塊", "hl"), ("off", "斷電省電", "hl")],
 ["關掉", "省電"], ["示意動畫"], 0.15, "關掉區塊"),   # TODO 出處：段 E/F 製作依查證結果改正式名稱
("s7", "analog", "它處理連續變化的電壓，所以算類比晶片，不一定要最先進製程，更看設計經驗。",
 ["它處理連續變化的電壓", "所以算類比晶片", "不一定要最先進製程", "更看設計經驗。"],
 ["It handles smoothly changing voltages,", "so it counts as an analog chip;", "it doesn't always need the newest process,", "design experience matters more."],
 [("cont", "連續變化的電壓", "hl"), ("ana", "類比晶片", "hl"), ("node", "最先進製程", "hl"), ("exp", "設計經驗", "hl")],
 ["類比", "設計經驗"], ["示意動畫"], 0.15, "類比晶片"),
("s8", "tw", "台灣的立錡，就在做電源管理晶片。",
 ["台灣的立錡", "就在做電源管理晶片。"],
 ["Taiwan's Richtek", "makes power management chips."],
 [("rt", "立錡", "co+hl"), ("pm", "電源管理晶片", "hl")],
 ["立錡"], ["立錡官網", "媒體報導"], 0.15, "立錡"),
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

# 片尾卡（s11，silent）：沿用 T-2 定案參數（bubbleAt 52／typeStep 3＝第 94 幀「已傳給你 ✓」出現、noMark、replyCenter、headLogoFade）
TRAIL = ["減壓、開關、電感電容", "類比晶片靠設計經驗"]
END_SCENE = {"id": END, "beat": "end", "silent": True, "durationSec": 3.8, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [],
             "props": {"endCard": {"kicker": "下一集", "next": "微控制器", "trail": TRAIL, "comment": "電源晶片", "bubble": True, "bubbleAt": 52, "typeStep": 3, "noMark": True, "replyCenter": True, "headLogoFade": True, "logoAnim": "transparent"}}}
END_LEVEL = "電源晶片"

P = {}
P["s6"] = placeholder("s6", "gate", "g", "關掉用不到的", "Switch off idle blocks", "s7")
P["s7"] = placeholder("s7", "analog", "h", "類比晶片", "Analog chip", "s8")
# s8 公司卡：立錡官方 LOGO（念到才亮、≥2.5 秒，#146）。
# TODO-LOGO：LOGO 檔 public/logos/richtek.svg 或 .png 由另一位查證中；目前卡片畫虛線佔位框，檔案到位後在 power/EF.tsx 換成 LogoSvg（照 HudTypeAi.tsx Co 的寫法），本檔把 logo 欄位填正確副檔名。
P["s8"] = placeholder("s8", "tw", "i", "台灣的立錡", "Taiwan's Richtek", "s9",
                      overlay=[card("s8", "tpw-ef-co", "立錡：電源管理", "公司官網", {"rt": "rt-2"}, at="start+1", until="s9:start+1", logo="logos/richtek.svg")])
P["s9"] = placeholder("s9", "tease", "j", "誰在下指令？", "Who gives the orders?", "s10")
P["s10"] = placeholder("s10", "cta", "k", "下一集：微控制器", "Next: microcontrollers", "s11")
