// 2026/12/11 tech-type-mcu 段 C＋D（s4–s6）的 2D 卡（只准改本檔）。kind 一律 mc-cd-*，在下方 CD 表登記。
// 共用小工具從 ./common 取（Card、Sv、on、CT、zh、tAt、色票）；不准改 common.tsx、HudTypeMcu.tsx。
import React from "react";
import { Placeholder, type P } from "./common";

// mc-cd-ph：骨架佔位（s5）；做實際卡片（例如 s5 感測器→ADC 電路圖、s6 光耦合→TRIAC→閥線圈）時換成新 kind 並刪掉這張
const Ph: React.FC<P> = (p) => <Placeholder {...p} label="段 C／D：卡片佔位" beats={["on", "step", "sense"]} />;

export const CD: Record<string, React.FC<P>> = { "mc-cd-ph": Ph };
