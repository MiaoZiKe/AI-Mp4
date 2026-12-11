// 段 C＋D（s4–s6）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：d＝s4 管家＋按鍵（x 500）｜e＝s5 壓力式水位感測器（x 600）｜f＝s6 進水閥＋馬達驅動（x 700）｜備用 p（x 800）、q（x 900）
// 新材質請用本段字首命名（例如 cdValve）；gen-model.mjs 會擋「覆蓋既有材質／色票」。
// 目前是骨架佔位（方柱＋頂塊）；實際畫面照 storyboard_acceptance.md s4–s6、objects.md 做。
import { STATION } from "../lib/kit.mjs";

export const SEG = "cd";
export const PREFIX = ["d", "e", "f", "p", "q"];
export const NAMES = { d: "s4 管家（佔位）", e: "s5 水位感測器（佔位）", f: "s6 進水閥＋馬達（佔位）" };

export function build() {
  STATION("d", 500, "legoY");
  STATION("e", 600, "legoG");
  STATION("f", 700, "legoB");
}
