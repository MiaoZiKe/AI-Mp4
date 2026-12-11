// 2026/12/11 tech-type-power：科技透明圈 IC 種類第 3 集「電源管理晶片」的 2D 示意卡（overlay section 的 kind 以 "tpw-" 開頭，Hud.tsx 轉過來）。
// ★ 本檔只負責組裝：三段各自的卡片在 power/AB.tsx（s1–s3）、power/CD.tsx（s4–s5）、power/EF.tsx（s6–s10），共用小工具 power/common.tsx。
// 前綴用 tpw-（tp- 已被 tech-ic-tapeout HudIcTp、pw- 已被 tech-800v HudPower 用掉）。kind 撞名時後登記的段蓋前面，所以各段 kind 一律 tpw-<段>-*。
import React from "react";
import type { P } from "./power/common";
import { AB } from "./power/AB";
import { CD } from "./power/CD";
import { EF } from "./power/EF";

const M: Record<string, React.FC<P>> = { ...AB, ...CD, ...EF };
export const TypePowerSection: React.FC<P> = (p) => {
  const C2 = M[String((p.o as any).kind)]; return C2 ? <C2 {...p} /> : null;
};
