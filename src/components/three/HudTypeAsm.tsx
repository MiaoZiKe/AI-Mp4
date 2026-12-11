// 2026/12/11 tech-asm：科技透明圈 設備大廠-6「ASM 先藝科技：原子層沉積」的 2D 示意卡（overlay section 的 kind 以 "as-" 開頭，Hud.tsx 轉過來）。
// ★ 本檔只負責組裝：三段各自的卡片在 asm/AB.tsx（s1–s4）、asm/CD.tsx（s5–s8）、asm/EF.tsx（s9–s12）；共用小工具 asm/common.tsx。
// kind 撞名時後登記的段蓋前面，所以各段 kind 一律 as-<段>-*。
import React from "react";
import type { P } from "./asm/common";
import { AB } from "./asm/AB";
import { CD } from "./asm/CD";
import { EF } from "./asm/EF";

const M: Record<string, React.FC<P>> = { ...AB, ...CD, ...EF };
export const TypeAsmSection: React.FC<P> = (p) => {
  const C2 = M[String((p.o as any).kind)]; return C2 ? <C2 {...p} /> : null;
};
