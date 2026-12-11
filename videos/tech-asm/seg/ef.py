"""段 E＋F（s9–s12＋片尾卡 s13）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
★ 骨架佔位：P 目前用 kit.placeholder()，段 E／F 做實際畫面時整段換掉；ROWS 念稿已照 script.md 定稿，不要改字。
本段前綴：g（s9，x 1000）、h（s10，x 1100）、i（s11，x 1200）、j（s12，x 1300）；備用 k、r、s、t（x 1400–1700）。2D 卡 kind 一律 as-ef-*（src/components/three/asm/EF.tsx）；
  s10 公司卡 kind 要以 -co 結尾（genscript 第 40 條：念到 A S M 到卡片收起 ≥2.0 秒、卡片 ≥3.5 秒、念完到換幕 ≥1.0 秒、卡片期間不換鏡），
  卡上寫「單片式原子層沉積 市占 >55%（公司說法，2025）」，出處「ASM 2025 年第四季投資人簡報」。
片尾兩版（環境變數 ASM_END=A|B，genscript 讀）：A＝預告下一集「驅動晶片」；B＝不預告、邀留言。只換 s12 念稿（兩版都在 script.md）與片尾卡。"""
import os
from kit import *

SEG = "ef"
PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"]
ASM_END = os.environ.get("ASM_END", "A").upper()
S12 = {
 "A": ("s12", "cta", "留言「A S M」，我把完整解說傳給你。氣體的答案先留著，下一集，看驅動晶片。",
  ["留言「ASM」", "我把完整解說傳給你。", "氣體的答案先留著", "下一集", "看驅動晶片。"],
  ["Comment \"ASM\",", "and I'll send you the full explainer.", "The gas answer can wait;", "next episode:", "driver chips."],
  [("kw", "A S M", "hl"), ("send", "完整解說", "hl"), ("next", "下一集", "hl"), ("drv", "驅動晶片", "hl")],
  ["ASM", "驅動晶片"], [], 0.15, "ASM"),
 "B": ("s12", "cta", "留言「A S M」，我把完整解說傳給你；想看這些氣體從哪來，也留言告訴我。",
  ["留言「ASM」", "我把完整解說傳給你", "想看這些氣體從哪來", "也留言告訴我。"],
  ["Comment \"ASM\",", "and I'll send you the full explainer;", "want to know where these gases come from?", "Tell me in the comments."],
  [("kw", "A S M", "hl"), ("send", "完整解說", "hl"), ("ask", "從哪來", "hl"), ("tell", "留言告訴我", "hl")],
  ["ASM", "氣體"], [], 0.15, "ASM"),
}[ASM_END]
ROWS = [
("s9", "use", "最新的環繞式閘極、記憶體的深孔，都靠這樣一層一層疊。",
 ["最新的環繞式閘極", "記憶體的深孔", "都靠這樣一層一層疊。"],
 ["The newest gate-all-around transistors", "and deep holes in memory", "are all built up layer by layer like this."],
 [("gaa", "環繞式閘極", "hl"), ("hole", "深孔", "hl"), ("stack", "一層一層", "hl")],
 ["環繞式閘極", "深孔"], ["ASM International 年報", "示意動畫"], 0.15, "用途"),
("s10", "company", "A S M 說，單片式原子層沉積，它拿下一半以上，在台灣也有好幾個據點。",
 ["ASM 說", "單片式原子層沉積", "它拿下一半以上", "在台灣也有好幾個據點。"],
 ["ASM says", "in single-wafer ALD", "it holds more than half,", "and it has several sites in Taiwan."],
 [("asm", "A S M", "hl+co"), ("ald", "單片式", "hl"), ("half", "一半以上", "hl"), ("tw", "台灣", "hl")],
 ["公司說法", "台灣據點"], ["ASM 2025 年第四季投資人簡報", "中央社、經濟日報"], 0.15, "公司說法"),
("s11", "tease", "可是噴進去的那些氣體，又是誰做的？",
 ["可是噴進去的那些氣體", "又是誰做的？"],
 ["But the gases sprayed in—", "who makes those?"],
 [("gas", "氣體", "hl"), ("who", "誰做的", "hl")],
 ["氣體", "懸念"], [], 0.15, "懸念"),
S12,
]

STA = {"g": [("s9:start", "s10:start")], "h": [("s10:start", "s11:start")], "i": [("s11:start", "s12:start")], "j": [("s12:start", FAR)]}
P = {
 "s9": placeholder("s9", "use", "g", "用途（佔位）", "Uses", "s10"),
 "s10": placeholder("s10", "company", "h", "公司說法（佔位）", "Company", "s11", label=False,
                    overlay=[card("s10", "as-ef-co", "ASM 先藝科技", "公司說法", {"asm": "asm"}, at="start+2", until="s11:start")]),
 "s11": placeholder("s11", "tease", "i", "懸念（佔位）", "Tease", "s12"),
 "s12": placeholder("s12", "cta", "j", "留言＋下一集（佔位）", "CTA", "s13"),
}
TRAIL = ["原子層沉積", "一層一層精準控厚"]
_end = {"kicker": "下一集", "next": "驅動晶片", "trail": TRAIL, "comment": "ASM", "bubble": True, "bubbleAt": 46, "typeStep": 2, "noMark": True, "replyCenter": True, "headLogoFade": True, "logoAnim": "transparent"}
if ASM_END == "B": _end = {k: v for k, v in _end.items() if k not in ("kicker", "next")}
END_SCENE = {"id": END, "beat": "end", "silent": True, "durationSec": 4.4, "subtitle": {"zh": "", "en": ""}, "keywords": [], "cues": [], "component": "ThreeScene", "sources": [], "props": {"endCard": _end}}
END_LEVEL = "ASM"
