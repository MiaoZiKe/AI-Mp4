// 段 A＋B（s1–s4）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：a＝單片 ALD 反應腔機台（x 0；s1 鉤子、s2 外觀銘板、s4 爆炸四組）｜b＝深溝剖面（x 100；s3）｜c＝（x 200，備用）｜備用 n、o（x 300、400）
import { STATION } from "../lib/kit.mjs";

export const SEG = "ab";
export const PREFIX = ["a", "b", "c", "n", "o"];
export const NAMES = { a: "反應腔機台（s1、s2、s4）", b: "深溝剖面（s3）" };

export function build() { STATION("a", 0, "legoB"); STATION("b", 100, "legoG"); }
