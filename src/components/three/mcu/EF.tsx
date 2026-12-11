// 2026/12/11 tech-type-mcu 段 E＋F（s7–s11）的 2D 卡（只准改本檔）。kind 一律 mc-ef-*，在下方 EF 表登記。
// mc-ef-co：s9 新唐公司卡（#146：官方 LOGO、念到才亮、≥2.5 秒、100% 不透明不改色）。
//   目前畫虛線佔位框＋「新唐」字；段 E／F 換成 public/logos/nuvoton.png（照 HudTypeAi.tsx 的 Co：LogoSvg／logoW from "../Brand"）。
import React from "react";
import { Card, Sv, on, CT, zh, DARK, AMBER, tAt, ease, type P } from "./common";

const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, t0 = tAt(o, "nvt") ?? 0, lit = on(f, t0, 6), sx = (1 - ease((f - t0) / 6)) * 120;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={W / 2 - 220} y={CT + 30} width={440} height={170} rx={16} fill="none" stroke="#9AA3B0" strokeWidth={3} strokeDasharray="12 10" />
    <g opacity={lit} transform={`translate(${sx} 0)`}>
      <rect x={W / 2 - 220} y={CT + 30} width={440} height={170} rx={16} fill="#FFFFFF" stroke={AMBER} strokeWidth={8} />
      <text x={W / 2} y={CT + 106} textAnchor="middle" style={zh(48, DARK, 900)}>新唐</text>
      <text x={W / 2} y={CT + 162} textAnchor="middle" style={zh(32, "#9AA3B0", 700)}>LOGO 佔位</text>
    </g>
  </Sv></Card>);
};

export const EF: Record<string, React.FC<P>> = { "mc-ef-co": Co };
