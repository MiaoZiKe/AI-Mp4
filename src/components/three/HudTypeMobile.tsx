// 2026/12/11 tech-type-mobile：IC 種類第 1 集（T-1）「手機晶片」的 2D 示意卡（overlay section 的 kind 以 "tm-" 開頭，Hud.tsx 轉過來）。
// 不放公司名稱與 LOGO、不放數字；字級 ≥32px；元素之間留縫、不重疊。
import React from "react";
import { H } from "./hudSkin";
import { Card, Sv, Lbl, Pill, on, al, T, CT, zh, BLUE, RED, GREEN, STEEL, DARK, NAVY } from "./HudIcTp";
import type { Model3D, Overlay3D, State3D } from "./engine";

type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const GOLD = "#E8B73A", CYAN = "#3FC6E0";
// 小桌子圖示（桌面＋兩支腳＋一台螢幕），亮起時桌面變色
const Desk: React.FC<{ x: number; y: number; a: number; c: string }> = ({ x, y, a, c }) => (<g>
  <rect x={x} y={y + 20} width={64} height={10} fill={a > 0.5 ? c : STEEL} stroke={DARK} strokeWidth={2} />
  <rect x={x + 6} y={y + 30} width={6} height={18} fill={DARK} /><rect x={x + 52} y={y + 30} width={6} height={18} fill={DARK} />
  <rect x={x + 20} y={y} width={26} height={18} fill={a > 0.5 ? c : "#C9D2DE"} stroke={DARK} strokeWidth={2} /></g>);
// s3 辦公室：左＝三個座位對應晶粒分區；右＝晶片內短路徑 vs 板上長走線
const Office: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, a = on(f, T(o, "acct")), b = on(f, T(o, "art")), c = on(f, T(o, "op")), n = on(f, T(o, "near")), q = on(f, T(o, "fast"));
  const rows: [string, string, number, string][] = [["會計", "CPU", a, RED], ["美編", "GPU／ISP", b, BLUE], ["總機", "數據機", c, GREEN]];
  const t0 = T(o, "near"), u = (p: number) => (((f - t0) / p) % 1 + 1) % 1;
  const xs = 560, xl = 560, ys = CT + 60, yl = CT + 150;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {rows.map(([z, e, v, col], i) => (<g key={i} opacity={al(v)}>
      <Desk x={28} y={CT + 14 + i * 74} a={v} c={col} />
      <text x={110} y={CT + 52 + i * 74} style={zh(34, H.text, 900)}>{z}</text>
      <text x={196} y={CT + 52 + i * 74} style={zh(34, STEEL, 900)}>→</text>
      <text x={244} y={CT + 52 + i * 74} style={zh(34, v > 0.5 ? col : H.text, 900)}>{e}</text>
    </g>))}
    <line x1={500} y1={CT + 10} x2={500} y2={Hh - 14} stroke={STEEL} strokeWidth={2} />
    <g opacity={al(n)}>
      <Lbl x={520} y={ys - 14} t="晶片內：短" a={n} px={32} />
      <line x1={xs} y1={ys + 22} x2={xs + 120} y2={ys + 22} stroke={NAVY} strokeWidth={6} />
      <rect x={xs - 22} y={ys + 10} width={22} height={24} fill={RED} stroke={DARK} strokeWidth={2} /><rect x={xs + 120} y={ys + 10} width={22} height={24} fill={BLUE} stroke={DARK} strokeWidth={2} />
      {n > 0.5 ? <circle cx={xs + 120 * u(12)} cy={ys + 22} r={9} fill={CYAN} stroke={DARK} strokeWidth={2} /> : null}
      <Lbl x={520} y={yl - 14} t="板上分開：長" a={n} px={32} />
      <line x1={xl} y1={yl + 22} x2={xl + 330} y2={yl + 22} stroke={GOLD} strokeWidth={6} />
      <rect x={xl - 22} y={yl + 10} width={22} height={24} fill={RED} stroke={DARK} strokeWidth={2} /><rect x={xl + 330} y={yl + 10} width={22} height={24} fill={BLUE} stroke={DARK} strokeWidth={2} />
      {n > 0.5 ? <circle cx={xl + 330 * u(60)} cy={yl + 22} r={9} fill={CYAN} stroke={DARK} strokeWidth={2} /> : null}
    </g>
    <Pill x={760} y={CT + 70} w={170} t="快又省電" a={q} px={32} />
  </Sv></Card>);
};
export const TypeMobileSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "tm-office": Office };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
