// 2026/12/11 tech-type-mcu 段 A＋B（s1–s3）的 2D 卡（只准改本檔）。kind 一律 mc-ab-*，在下方 AB 表登記。
// 共用小工具從 ./common 取（Card、Sv、on、CT、zh、tAt、色票）；不准改 common.tsx、HudTypeMcu.tsx。
// mc-ab-wsh（s1 尾～s2）：洗衣機爆炸圖零件表，3 組（外殼＋前門／滾筒＋馬達／控制板）。t.g1–g3＝每組亮起（同幀 3D 該組高亮），名字出現後留到卡片收起；
//   同時只亮一組（琥珀三角＋底線），t.join 起「組回」打勾。
// mc-ab-mcu（s2 尾～s4 開頭）：MCU 爆炸圖。上排封裝 5 層（t.x 拆開時依序出現）；下排晶粒 3 組（運算核心／記憶體：快閃＋SRAM／周邊與接腳：GPIO、ADC、計時器），
//   t.h1–h3 依序亮（同幀 3D 該組高亮），t.join 起「組回」打勾。
import React from "react";
import { Card, Sv, on, CT, zh, DARK, AMBER, TEAL, tAt, type P } from "./common";

const STEEL = "#8E9BB0", TXT = "#2B2F36";
const Tri: React.FC<{ x: number; y: number }> = ({ x, y }) => <path d={`M${x},${y - 24} L${x + 18},${y - 13} L${x},${y - 2} Z`} fill={AMBER} />;
const Dot: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x + 8} cy={y - 12} r={6} fill={STEEL} />;
const Done: React.FC<{ o: any; f: number; W: number; Hh: number }> = ({ o, f, W, Hh }) => {
  const j = tAt(o, "join"); if (j === undefined || f < j) return null;
  return (<g opacity={on(f, j, 8)}>
    <circle cx={W - 130} cy={34} r={20} fill={TEAL} /><path d={`M${W - 140},${34} l7,8 l14,-16`} stroke="#fff" strokeWidth={5} fill="none" />
    <text x={W - 160} y={46} textAnchor="end" style={zh(32, TEAL, 900)}>組回</text>
  </g>);
};

// 一欄：組名（粗）＋細項；cur＝目前亮的組
const Col: React.FC<{ x: number; head: string; sub: string[]; a?: number; e?: number; f: number }> = ({ x, head, sub, a, e, f }) => {
  if (a === undefined || f < a - 1) return null;
  const cur = f >= a && (e === undefined || f < e), y0 = CT + 40;
  return (<g opacity={on(f, a, 6)}>
    {cur ? <Tri x={x} y={y0} /> : <Dot x={x} y={y0} />}
    <text x={x + 28} y={y0} style={zh(34, cur ? AMBER : TXT, 900)}>{head}</text>
    {cur ? <line x1={x + 28} y1={y0 + 6} x2={x + 28 + head.length * 33} y2={y0 + 6} stroke={AMBER} strokeWidth={3} /> : null}
    {sub.map((s, i) => <text key={i} x={x + 28} y={y0 + 46 + i * 42} style={zh(32, cur ? DARK : STEEL, 800)}>{s}</text>)}
  </g>);
};

const Wsh: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 220, g = [tAt(o, "g1"), tAt(o, "g2"), tAt(o, "g3"), tAt(o, "join")];
  const G: [string, string[]][] = [["外殼＋前門", ["側板、上蓋", "門、面板"]], ["滾筒＋馬達", ["外桶、滾筒", "直驅馬達"]], ["控制板", ["MCU 在這", "按鍵排線"]]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {G.map(([h, s], i) => <Col key={i} x={24 + i * 312} head={h} sub={s} a={g[i]} e={g[i + 1]} f={f} />)}
    {[316, 628].map((x) => <line key={x} x1={x} y1={CT + 4} x2={x} y2={Hh - 14} stroke={STEEL} strokeWidth={2} opacity={0.5} />)}
    <Done o={o} f={f} W={W} Hh={Hh} />
  </Sv></Card>);
};

const Mcu: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 220, x0 = tAt(o, "x") ?? 0, h = [tAt(o, "h1"), tAt(o, "h2"), tAt(o, "h3"), tAt(o, "join")];
  const L5 = ["上塑封", "晶粒", "金線", "導線架", "下塑封"];
  const G: [string, string[]][] = [["運算核心", ["CPU"]], ["記憶體", ["快閃＋SRAM"]], ["周邊與接腳", ["GPIO、ADC、計時器"]]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {/* 封裝 5 層：拆開時由上到下依序出現（每層晚 2 幀） */}
    {L5.map((t, i) => { const a = x0 + 2 * i, xx = 24 + i * 150; return (<g key={t} opacity={on(f, a, 6)}>
      <rect x={xx} y={CT + 2} width={136} height={44} rx={10} fill="#EEF2F7" stroke={STEEL} strokeWidth={2} />
      <text x={xx + 68} y={CT + 36} textAnchor="middle" style={zh(32, TXT, 800)}>{t}</text>
      {i < 4 ? <path d={`M${xx + 140},${CT + 24} l8,0`} stroke={STEEL} strokeWidth={3} /> : null}
    </g>); })}
    <g transform="translate(0 66)">
      {G.map(([hd, s], i) => <Col key={i} x={24 + i * 270} head={hd} sub={s} a={h[i]} e={h[i + 1]} f={f} />)}
    </g>
    <Done o={o} f={f} W={W} Hh={Hh} />
  </Sv></Card>);
};

export const AB: Record<string, React.FC<P>> = { "mc-ab-wsh": Wsh, "mc-ab-mcu": Mcu };
