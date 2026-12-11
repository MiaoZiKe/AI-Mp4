// 2026/12/11 tech-asm 段 EF 的 2D 卡（只准改本檔）。kind 一律 as-ef-*，在下方 EF 表登記。
// ★ 骨架佔位：目前登記的卡都畫 Placeholder（標題＋拍點圓點）；段 EF 做實際卡片時換掉。共用小工具從 ./common 取，不准改 common.tsx、HudTypeAsm.tsx。
import React from "react";
import { Placeholder, type P } from "./common";

const Ph: React.FC<P> = (p) => <Placeholder {...p} label={String((p.o as any).title ?? "")} beats={Object.keys((p.o as any).t ?? {})} />;
export const EF: Record<string, React.FC<P>> = { "as-ef-co": Ph };
