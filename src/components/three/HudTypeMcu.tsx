// 2026/12/11 tech-type-mcu：科技透明圈 IC 種類第 4 集「微控制器 MCU」的 2D 示意卡（overlay section 的 kind 以 "mc-" 開頭，Hud.tsx 轉過來）。
// ★ 本檔只負責組裝：三段各自的卡片在 mcu/AB.tsx（s1–s3）、mcu/CD.tsx（s4–s6）、mcu/EF.tsx（s7–s11），共用小工具 mcu/common.tsx。
// kind 撞名時後登記的段蓋前面，所以各段 kind 一律 mc-<段>-*。
import React from "react";
import type { P } from "./mcu/common";
import { AB } from "./mcu/AB";
import { CD } from "./mcu/CD";
import { EF } from "./mcu/EF";

const M: Record<string, React.FC<P>> = { ...AB, ...CD, ...EF };
export const TypeMcuSection: React.FC<P> = (p) => {
  const C2 = M[String((p.o as any).kind)]; return C2 ? <C2 {...p} /> : null;
};
