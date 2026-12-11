"""段 A＋B（s1–s4）genscript 每幕設定（骨架佔位版；段 A／B 實作時整段換掉）。"""
from kit import *

SEG = "ab"
PREFIX = ["a", "b", "c", "n", "o"]
ROWS = [
("s1", "hook", "上一集五大，還有誰專做原子層？",
 ["上一集五大", "還有誰專做原子層？"],
 ["Last time: the Big Five.", "Who else specializes in atomic layers?"],
 [("prev", "上一集", "hl"), ("five", "五大", "hl"), ("who", "還有誰", "hl"), ("ald", "原子層", "hl")],
 ["五大", "原子層"], [], 0.0, "還有誰？"),
("s2", "company", "荷蘭的 A S M，在台灣叫先藝科技。",
 ["荷蘭的 ASM", "在台灣叫先藝科技。"],
 ["The Netherlands' ASM,", "known in Taiwan as ASM Taiwan."],
 [("nl", "荷蘭", "hl"), ("asm", "A S M", "hl"), ("tw", "先藝科技", "hl")],
 ["ASM", "先藝科技"], ["ASM International 年報", "示意動畫"], 0.15, "ASM 先藝"),
("s3", "why", "晶片越做越小，有些膜只能薄到幾個原子，連深溝的角落都要一樣厚。",
 ["晶片越做越小", "有些膜只能薄到幾個原子", "連深溝的角落", "都要一樣厚。"],
 ["Chips keep shrinking;", "some films are only a few atoms thick,", "and even the corners of deep trenches", "must be equally thick."],
 [("small", "越做越小", "hl"), ("atom", "幾個原子", "hl"), ("trench", "深溝", "hl"), ("same", "一樣厚", "hl")],
 ["原子層", "深溝"], ["Puurunen, J. Appl. Phys. 2005", "示意動畫"], 0.15, "深溝保形"),
("s4", "explode", "打開它的反應腔：上面噴氣，下面加熱，旁邊是氣瓶和快速閥，後面一直抽真空。",
 ["打開它的反應腔", "上面噴氣", "下面加熱", "旁邊是氣瓶和快速閥", "後面一直抽真空。"],
 ["Open up its reaction chamber:", "gas sprays from above,", "heat comes from below,", "gas bottles and fast valves sit beside it,", "and a vacuum pumps from behind."],
 [("open", "打開", "hl"), ("top", "上面噴氣", "hl"), ("heat", "下面加熱", "hl"), ("src", "氣瓶", "hl"), ("vac", "抽真空", "hl")],
 ["反應腔", "爆炸圖"], ["美國專利商標局 ALD 反應腔專利", "示意動畫"], 0.15, "反應腔拆開"),
]
STA = {"a": [(T0, "s3:start"), ("s4:start", "s5:stick-2")], "b": [("s3:start", "s4:start")]}
P = {
 "s1": placeholder("s1", "hook", "a", "反應腔（佔位）", "Chamber", "s2", label=False),
 "s2": placeholder("s2", "company", "a", "ASM 銘板（佔位）", "ASM plate", "s3"),
 "s3": placeholder("s3", "why", "b", "深溝剖面（佔位）", "Trench", "s4"),
 "s4": placeholder("s4", "explode", "a", "反應腔爆炸（佔位）", "Explode", "s5"),
}
P["s4"]["labels"][0]["until"] = "s5:start"
P["s1"]["hook"] = {"kicker": "接上集：設備五大", "title": "還有誰專做原子層？", "size": 96, "top": 150}
P["s2"]["labels"][0]["at"] = "start+10"
