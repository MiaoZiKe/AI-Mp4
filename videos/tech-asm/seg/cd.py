"""段 C＋D（s5–s8）genscript 每幕設定（只准改本檔；工具從 kit import，不准改 kit.py／genscript.py）。
★ 骨架佔位：P 目前用 kit.placeholder()（方柱＋一張標題標籤＋佔位 2D 卡），段 C／D 做實際畫面時整段換掉；ROWS 念稿已照 script.md 定稿，不要改字。
本段前綴：d（s5，x 500）、e（s6，x 600）、f（s7，x 700）、p（s8，x 800）；備用 q（x 900）。2D 卡 kind 一律 as-cd-*（src/components/three/asm/CD.tsx）。
介面（和段 A／B）：s5 開頭到 s5:stick-2 是段 A／B 的反應腔（爆炸組回後停住＋A 氣體從噴淋頭層流噴下＝念「先噴第一種氣體」），
  本段 s5 的站別窗與第一鏡從 ABEND＝"s5:stick-2" 起；s5 左上小標（zoom）可以照常在 voice-3 換（畫面正在噴 A 氣體，標題相符）。"""
from kit import *

SEG = "cd"
PREFIX = ["d", "e", "f", "p", "q"]
ROWS = [
("s5", "pulseA", "先噴第一種氣體，分子黏上表面，位置佔滿了，就再也黏不上。",
 ["先噴第一種氣體", "分子黏上表面", "位置佔滿了", "就再也黏不上。"],
 ["First, the first gas is pulsed in;", "molecules stick to the surface;", "once every site is taken,", "no more can stick."],
 [("gasA", "第一種氣體", "hl"), ("stick", "黏上表面", "hl"), ("full", "佔滿", "hl"), ("stop", "黏不上", "hl")],
 ["自我限制", "前驅物"], ["Puurunen, J. Appl. Phys. 2005", "示意動畫"], 0.15, "A 脈衝"),
("s6", "purgeB", "接著用氮氣吹乾淨，再噴水氣，和表面反應，長出薄薄一層。",
 ["接著用氮氣吹乾淨", "再噴水氣", "和表面反應", "長出薄薄一層。"],
 ["Then nitrogen purges it clean,", "water vapor is pulsed in,", "reacts with the surface,", "and grows one thin layer."],
 [("purge", "氮氣", "hl"), ("gasB", "水氣", "hl"), ("react", "反應", "hl"), ("layer", "薄薄一層", "hl")],
 ["吹淨", "水氣"], ["Puurunen, J. Appl. Phys. 2005", "示意動畫"], 0.15, "吹淨＋B"),
("s7", "cycle", "再吹一次，算一個循環；要多厚，就重複幾遍。",
 ["再吹一次", "算一個循環", "要多厚", "就重複幾遍。"],
 ["Purge once more:", "that's one cycle;", "for more thickness,", "just repeat it."],
 [("purge2", "再吹一次", "hl"), ("cycle", "一個循環", "hl"), ("thick", "多厚", "hl"), ("rep", "重複", "hl")],
 ["循環", "閥門時序"], ["Puurunen, J. Appl. Phys. 2005", "示意動畫"], 0.15, "一個循環"),
("s8", "heatRf", "晶座底下靠電熱撐住溫度；有些步驟還會打開射頻，點亮電漿，低溫也能反應。",
 ["晶座底下靠電熱", "撐住溫度", "有些步驟還會打開射頻", "點亮電漿", "低溫也能反應。"],
 ["Electric heaters under the susceptor", "hold the temperature;", "some steps also switch on RF", "to light a plasma,", "so it reacts even at low temperature."],
 [("heat", "電熱", "hl"), ("rf", "射頻", "hl"), ("plasma", "電漿", "hl"), ("low", "低溫", "hl")],
 ["加熱", "電漿"], ["Jyväskylä 大學論文（電漿輔助原子層沉積）", "示意動畫"], 0.15, "加熱＋電漿"),
]

ABEND = "s5:stick-2"   # 段 A／B 的反應腔停到這一幀（見檔頭「介面」）
STA = {"d": [(ABEND, "s6:start")], "e": [("s6:start", "s7:start")], "f": [("s7:start", "s8:start")], "p": [("s8:start", "s9:start")]}
P = {
 "s5": placeholder("s5", "pulseA", "d", "A 脈衝（佔位）", "Pulse A", "s6"),
 "s6": placeholder("s6", "purgeB", "e", "吹淨＋B（佔位）", "Purge + B", "s7"),
 "s7": placeholder("s7", "cycle", "f", "一個循環（佔位）", "One cycle", "s8"),
 "s8": placeholder("s8", "heatRf", "p", "加熱＋電漿（佔位）", "Heat + plasma", "s9"),
}
# s5：段 A／B 的反應腔停到 ABEND，本段第一鏡與標籤從 ABEND 起
P["s5"]["shot"] = [shot(ABEND, INFO["D"]["X"], INFO["D"]["CY"] - 1.3, 41.5, 8, 1)]
P["s5"]["labels"][0]["at"] = at_off(ABEND, 2)
