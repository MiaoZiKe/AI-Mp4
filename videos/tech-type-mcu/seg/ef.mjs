// 段 E＋F（s7–s11＋片尾卡）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：g＝s7 不求快（x 1000）｜h＝s8 汽車透視（x 1100）｜i＝s9 公司（x 1200）｜j＝s10 螢幕像素（x 1300）｜k＝s11＋片尾卡（x 1400）
//   備用 r（x 1500）、s（x 1600）、t（x 1700）
// 新材質請用本段字首命名（例如 efCar）；gen-model.mjs 會擋「覆蓋既有材質／色票」。
import { STATION } from "../lib/kit.mjs";

export const SEG = "ef";
export const PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"];
export const NAMES = { g: "s7 不求快（佔位）", h: "s8 汽車（佔位）", i: "s9 公司（佔位）", j: "s10 螢幕像素（佔位）", k: "s11 留言＋片尾卡（佔位）" };

export function build() {
  STATION("g", 1000, "legoT");
  STATION("h", 1100, "legoP");
  STATION("i", 1200, "legoY");
  STATION("j", 1300, "legoG");
  STATION("k", 1400, "legoB");
}
