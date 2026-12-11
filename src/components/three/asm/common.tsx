// 2026/12/11 tech-asm（設備大廠-6 ASM）2D 卡共用小工具（照 mcu/common.tsx；★ 三位製作都不准改本檔；新工具寫在自己的段檔 AB／CD／EF.tsx（asm/））。
// 卡片外框、SVG 畫布、淡入、字型沿用 HudIcTp（T-2 HudTypeAi 同一套）；拍點從 genscript 傳的 t.<名字>.at 取（tAt）。
import React from "react";
import type { Model3D, Overlay3D, State3D } from "../engine";
import { Card, Sv, on, CT, zh, DARK, NAVY } from "../HudIcTp";
export { Card, Sv, on, CT, zh, DARK, NAVY };
export type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
export const AMBER = "#F2B632", TEAL = "#1FA39A", ABLUE = "#3D7BD9", DAMBER = "#B86E00";
export const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
// genscript card(..., t={"sw": "sw"}) → 卡片裡 tAt(o, "sw") 取得絕對幀；沒給回傳 undefined
export const tAt = (o: Overlay3D, n: string): number | undefined => (o as any).t?.[n]?.at;
// 骨架佔位卡：標題＋一條隨拍點長出的進度條＋拍點圓點（證明拍點有接上）；各段做實際卡片時整個換掉
export const Placeholder: React.FC<P & { label: string; beats: string[] }> = ({ o, f, k, label, beats }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, t0 = tAt(o, beats[0]) ?? 0;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={40} y={CT + 30} width={W - 80} height={Hh - CT - 70} rx={14} fill="none" stroke={DARK} strokeWidth={3} strokeDasharray="14 10" />
    <text x={W / 2} y={CT + 96} textAnchor="middle" style={zh(40, DARK, 900)}>{label}</text>
    <rect x={80} y={CT + 140} width={(W - 160) * ease((f - t0) / 90)} height={18} rx={9} fill={AMBER} />
    {beats.map((b, i) => { const at = tAt(o, b) ?? 9e9; return <circle key={b} cx={80 + ((W - 160) * (i + 0.5)) / beats.length} cy={CT + 190} r={14} fill={f >= at ? TEAL : "none"} stroke={DARK} strokeWidth={3} opacity={on(f, t0, 8)} />; })}
  </Sv></Card>);
};
