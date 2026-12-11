// 2026/12/11 tech-type-power 段 A＋B（s1–s3）的 2D 卡（只准改本檔）。kind 一律 tpw-ab-*，在下方 AB 表登記。
// 共用小工具從 ./common 取（Card、Sv、on、CT、zh、tAt、色票）；不准改 common.tsx、HudTypePower.tsx。
import React from "react";
import { Placeholder, type P } from "./common";

// tpw-ab-ph：骨架佔位（s2）；做實際卡片（例如 s2 電池分路圖）時換成新 kind 並刪掉這張
const Ph: React.FC<P> = (p) => <Placeholder {...p} label="段 A／B：卡片佔位" beats={["on", "batt", "diff"]} />;

export const AB: Record<string, React.FC<P>> = { "tpw-ab-ph": Ph };
