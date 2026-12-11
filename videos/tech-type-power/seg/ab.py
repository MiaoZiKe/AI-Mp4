"""段 A＋B（s1–s3）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
ROWS：念稿列（念稿一字不改照 script.md；字幕短語、英文、cue、關鍵詞、出處、headSec、左上小標）。
STA：本段站別的時間窗（前綴→[(出現, 消失)…]），主檔依此自動顯隱該前綴所有層。
P：每幕 props（zoom／shot／run／labels／overlay，外加 s1 的 hook）。
本段前綴：a（s1）、b（s2）、c（s3）；備用 n、o。2D 卡 kind 一律 tpw-ab-*（src/components/three/power/AB.tsx）。"""
from kit import *

SEG = "ab"
PREFIX = ["a", "b", "c", "n", "o"]
ROWS = [
("s1", "hook", "上一集晶片搶電，電壓怎麼穩住？",
 ["上一集晶片搶電", "電壓怎麼穩住？"],
 ["Last time, chips fought for power.", "How does the voltage stay steady?"],
 [("prev", "上一集", "hl"), ("grab", "晶片搶電", "hl"), ("volt", "電壓怎麼穩住", "hl")],
 ["電壓", "穩住"], [], 0.0, "電壓？"),
("s2", "rails", "手機電池只給一種電壓，處理器、螢幕、相機要的卻都不一樣。",
 ["手機電池只給一種電壓", "處理器、螢幕、相機", "要的卻都不一樣。"],
 ["A phone battery gives one voltage,", "but the processor, screen and camera", "each need a different one."],
 [("batt", "手機電池", "hl"), ("one", "一種電壓", "hl"), ("cpu", "處理器", "hl"), ("diff", "都不一樣", "hl")],
 ["電壓", "電池"], ["示意動畫"], 0.15, "多種電壓"),   # TODO 出處：段 A/B 製作依查證結果改正式名稱（validate 擋 .md／research／TODO）
("s3", "water", "像大樓的水：水塔水壓很大，送進每一戶前要先減壓。",
 ["像大樓的水：", "水塔水壓很大", "送進每一戶前", "要先減壓。"],
 ["Like water in a building:", "the tank's pressure is high,", "so before it reaches each home,", "it has to be reduced."],
 [("bld", "大樓的水", "hl"), ("tank", "水塔水壓很大", "hl"), ("home", "每一戶", "hl"), ("down", "要先減壓", "hl")],
 ["水塔", "減壓"], ["示意動畫"], 0.15, "水塔減壓"),
]

STA = {"a": [(T0, "s2:start")], "b": [("s2:start", "s3:start")], "c": [("s3:start", "s4:start")]}

P = {}
# ═════ s1 開場（佔位）：第 0 幀主視覺＋大字（hook）；左上小標在片頭前就換好 ═════
P["s1"] = placeholder("s1", "hook", "a", "", "", "s2", label=False)   # s1 有 hook 大字，不另放標籤
P["s1"]["zoom"] = [{"to": "hook", "at": "start-30", "dur": 1}]
P["s1"]["shot"] = [shot("start-30", INFO["A"]["X"], INFO["A"]["CY"] - 1.3, 41.5, 8, 1)]
P["s1"]["hook"] = {"kicker": "接上集：AI 晶片", "title": "電壓怎麼穩住？", "size": 96, "top": 150}
# ═════ s2 多種電壓（佔位）＋2D 卡佔位 tpw-ab-ph ═════
P["s2"] = placeholder("s2", "rails", "b", "多種電壓", "Many voltages", "s3",
                      overlay=[card("s2", "tpw-ab-ph", "段 A／B 佔位卡", "示意", {"on": "start", "batt": "batt", "diff": "diff"}, at="start", until="s3:start+1")])
P["s2"]["zoom"] = [{"to": "rails", "at": "start+2", "dur": 1}]   # 鉤子大字在轉場中先退（hookOut＝本 zoom）
P["s2"]["labels"][0]["at"] = "start+10"   # 鉤子大字淡出要到 start+9，標籤晚一點出（layout-check 擋重疊）
# ═════ s3 水塔（佔位）═════
P["s3"] = placeholder("s3", "water", "c", "水塔減壓", "Water tank, pressure down", "s4")
