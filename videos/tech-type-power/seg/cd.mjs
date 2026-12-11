// 段 C＋D（s4–s5）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：d＝s4 手機爆炸圖（x 500）｜e＝s4 電源管理晶片封裝爆炸圖（x 600）｜f＝s5 降壓電路（x 700）｜備用 p（x 800）、q（x 900）
// 新材質請用本段字首命名（例如 cdInd、cdCap）；gen-model.mjs 會擋「覆蓋既有材質／色票」。
// 目前是骨架佔位（方柱＋頂塊）；實際畫面照 storyboard_acceptance.md s4–s5 做。
import { STATION } from "../lib/kit.mjs";

export const SEG = "cd";
export const PREFIX = ["d", "e", "f", "p", "q"];
export const NAMES = { d: "s4 手機爆炸（佔位）", e: "s4 封裝爆炸（佔位，尚未用）", f: "s5 降壓電路（佔位）" };

export function build() {
  STATION("d", 500, "legoY");
  STATION("e", 600, "legoG");
  STATION("f", 700, "legoB");
}
