// 段 A＋B（s1–s3）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴（層 id＝前綴小寫字母＋大寫開頭，例如 aBox、bPhone）：
//   a＝s1 開場（x 0）｜b＝s2 多種電壓（x 100）｜c＝s3 水塔（x 200）｜備用 n（x 300）、o（x 400）
// 新材質請用本段字首命名（例如 abWater、abPipe），避免和別段撞名；gen-model.mjs 會擋「覆蓋既有材質／色票」。
// 目前是骨架佔位（方柱＋頂塊）；實際畫面照 storyboard_acceptance.md s1–s3 做，做完把 STATION(...) 換掉。
import { STATION } from "../lib/kit.mjs";

export const SEG = "ab";
export const PREFIX = ["a", "b", "c", "n", "o"];
export const NAMES = { a: "s1 開場（佔位）", b: "s2 多種電壓（佔位）", c: "s3 水塔（佔位）" };

export function build() {
  STATION("a", 0, "legoB");
  STATION("b", 100, "legoT");
  STATION("c", 200, "legoP");
}
