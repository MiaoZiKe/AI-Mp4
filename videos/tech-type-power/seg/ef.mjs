// 段 E＋F（s6–s10＋片尾卡）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：g＝s6 晶粒分區（x 1000）｜h＝s7 類比 vs 數位（x 1100）｜i＝s8 公司（x 1200）｜j＝s9 洗衣機（x 1300）｜k＝s10＋片尾卡（x 1400）
//   備用 r（x 1500）、s（x 1600）、t（x 1700）
// 新材質請用本段字首命名（例如 efWash）；gen-model.mjs 會擋「覆蓋既有材質／色票」。
// 目前是骨架佔位（方柱＋頂塊）；實際畫面照 storyboard_acceptance.md s6–s10 做。
import { STATION } from "../lib/kit.mjs";

export const SEG = "ef";
export const PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"];
export const NAMES = { g: "s6 晶粒分區（佔位）", h: "s7 類比（佔位）", i: "s8 公司（佔位）", j: "s9 洗衣機（佔位）", k: "s10 留言＋片尾卡（佔位）" };

export function build() {
  STATION("g", 1000, "legoT");
  STATION("h", 1100, "legoP");
  STATION("i", 1200, "legoY");
  STATION("j", 1300, "legoG");
  STATION("k", 1400, "legoB");
}
