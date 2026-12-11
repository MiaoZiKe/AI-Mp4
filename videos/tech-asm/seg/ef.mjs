// 段 E＋F（s9–s12＋片尾卡 s13）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// ★ 骨架佔位：各站目前是 STATION() 方柱，段 E／F 做實際畫面時整個換掉（保留 SEG／PREFIX／NAMES 三個匯出）。
// 站別前綴：g＝s9 環繞式閘極＋記憶體深孔（x 1000）｜h＝s10 公司卡＋台灣據點（x 1100）｜i＝s11 懸念源瓶（x 1200）｜j＝s12 留言＋下一集（x 1300）｜備用 k、r、s、t（x 1400–1700）
// 新材質一律 ef 開頭。
import { STATION } from "../lib/kit.mjs";

export const SEG = "ef";
export const PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"];
export const NAMES = { g: "環繞式閘極＋記憶體深孔（s9）", h: "公司卡＋台灣據點（s10）", i: "懸念源瓶（s11）", j: "留言＋下一集（s12）" };

export function build() {
  STATION("g", 1000, "legoB"); STATION("h", 1100, "legoG"); STATION("i", 1200, "legoY"); STATION("j", 1300, "legoP");
}
