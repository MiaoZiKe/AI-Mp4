// 段 C＋D（s5–s8）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// ★ 骨架佔位：各站目前是 STATION() 方柱，段 C／D 做實際畫面時整個換掉（保留 SEG／PREFIX／NAMES 三個匯出）。
// 站別前綴（層 id＝前綴小寫字母＋大寫開頭）：d＝s5 A 脈衝自我限制（x 500）｜e＝s6 吹淨＋B（x 600）｜f＝s7 閥門時序循環（x 700）｜p＝s8 加熱與射頻電路（x 800）｜備用 q（x 900）
// 新材質一律 cd 開頭；gen-model.mjs 會擋「覆蓋既有材質／色票」。
import { STATION } from "../lib/kit.mjs";

export const SEG = "cd";
export const PREFIX = ["d", "e", "f", "p", "q"];
export const NAMES = { d: "A 脈衝自我限制（s5）", e: "吹淨＋B（s6）", f: "閥門時序循環（s7）", p: "加熱與射頻電路（s8）" };

export function build() {
  STATION("d", 500, "legoY"); STATION("e", 600, "legoG"); STATION("f", 700, "legoB"); STATION("p", 800, "legoP");
}
