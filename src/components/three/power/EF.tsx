// 2026/12/11 tech-type-power 段 E＋F（s6–s10）的 2D 卡（只准改本檔）。kind 一律 tpw-ef-*，在下方 EF 表登記。
// tpw-ef-co：s8 立錡公司卡（#146：官方 LOGO、念到才亮、≥2.5 秒、100% 不透明不改色）。
//   TODO-LOGO：public/logos/richtek.svg 或 .png 由另一位查證中；檔案到位前畫虛線佔位框＋「立錡」字。到位後照 HudTypeAi.tsx 的 Co（LogoSvg／logoW from "../Brand"）換掉，
//   genscript seg/ef.py 的 logo 欄位填正確檔名（目前 logos/richtek.svg）。
import React from "react";
import { Card, Sv, on, CT, zh, DARK, AMBER, tAt, ease, type P } from "./common";

const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, rt = tAt(o, "rt") ?? 0, lit = on(f, rt, 6), sx = (1 - ease((f - rt) / 6)) * 120;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={W / 2 - 220} y={CT + 30} width={440} height={170} rx={16} fill="none" stroke="#9AA3B0" strokeWidth={3} strokeDasharray="12 10" />
    <g opacity={lit} transform={`translate(${sx} 0)`}>
      <rect x={W / 2 - 220} y={CT + 30} width={440} height={170} rx={16} fill="#FFFFFF" stroke={AMBER} strokeWidth={8} />
      <text x={W / 2} y={CT + 106} textAnchor="middle" style={zh(48, DARK, 900)}>立錡</text>
      <text x={W / 2} y={CT + 162} textAnchor="middle" style={zh(32, "#9AA3B0", 700)}>LOGO 佔位</text>
    </g>
  </Sv></Card>);
};

export const EF: Record<string, React.FC<P>> = { "tpw-ef-co": Co };
