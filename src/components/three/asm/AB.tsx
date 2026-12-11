// 2026/12/11 tech-asm 段 A＋B（s1–s4）的 2D 卡（只准改本檔）。kind 一律 as-ab-*，在下方 AB 表登記。
// 共用小工具從 ./common 取（Card、Sv、on、CT、zh、tAt、色票）；不准改 common.tsx、HudTypeAsm.tsx。LOGO／國旗從 Brand.tsx（原檔、程式繪製，不改色）。
// as-ab-five（s1）：設備五大 LOGO 一列（ASML、應用材料、科林、東京威力、科磊）＋第六格問號（t.q＝念到「還有誰」起問號格琥珀亮、輕微彈跳）。第 0 幀就完整顯示。
// as-ab-name（s2）：ASM LOGO 原檔＋荷蘭國旗＋「台灣：先藝科技」（t.nl／t.asm／t.tw 依念到的詞點亮）。
// as-ab-trench（s3）：兩欄厚度條「一般鍍膜：口厚底薄 ✗」vs「原子層：處處一樣厚 ✓」（t.g 起長、t.l／t.r 各自亮）。
// as-ab-xpl（s3 尾～s5 開頭）：反應腔爆炸零件表 4 組（2×2；t.g1–g4 一次亮一組，琥珀三角＋琥珀字；舊的轉灰），t.join 起「組回」打勾。
import React from "react";
import { Card, Sv, on, CT, zh, DARK, AMBER, TEAL, tAt, ease, type P } from "./common";
import { LogoSvg, Flag, logoW, flagW } from "../Brand";

const STEEL = "#8E9BB0", TXT = "#2B2F36", RED = "#D9484D", ORG = "#D98A2B";
const fitLogo = (id: string, maxW: number, maxH: number) => { const w = logoW(id, maxH); return w > maxW ? (maxH * maxW) / w : maxH; };

const Five: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 216, q = tAt(o, "q") ?? 9e9;
  const L: [string, string][] = [["asml", "ASML"], ["amat", "應用材料"], ["lam", "科林"], ["tel", "東京威力"], ["kla", "科磊"]];
  const cw = (W - 24) / 6, y0 = CT + 4, bh = 74, x6 = 12 + 5 * cw;
  const hot = f >= q, sc = hot ? 1 + 0.08 * Math.sin(((f - q) / 20) * Math.PI * 2) * Math.max(0, 1 - (f - q) / 50) : 1;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {L.map(([id, nm], i) => { const x = 12 + i * cw, h = fitLogo(id, cw - 26, 50), w = logoW(id, h); return (<g key={id}>
      <rect x={x + 4} y={y0} width={cw - 8} height={bh} rx={10} fill="#FFFFFF" stroke="#D5DBE4" strokeWidth={2} />
      <LogoSvg id={id} x={x + (cw - w) / 2} y={y0 + (bh - h) / 2} h={h} />
      <text x={x + cw / 2} y={y0 + bh + 40} textAnchor="middle" style={zh(32, TXT, 800)}>{nm}</text>
    </g>); })}
    <g transform={`translate(${x6 + cw / 2} ${y0 + bh / 2}) scale(${sc}) translate(${-(x6 + cw / 2)} ${-(y0 + bh / 2)})`}>
      <rect x={x6 + 4} y={y0} width={cw - 8} height={bh} rx={10} fill={hot ? "#FFF4D6" : "#F4F6F9"} stroke={hot ? AMBER : STEEL} strokeWidth={hot ? 4 : 2} strokeDasharray={hot ? undefined : "10 8"} />
      <text x={x6 + cw / 2} y={y0 + 58} textAnchor="middle" style={zh(56, hot ? DAMB : STEEL, 900)}>？</text>
    </g>
    <text x={x6 + cw / 2} y={y0 + bh + 40} textAnchor="middle" style={zh(32, hot ? DAMB : STEEL, 900)}>第 6 間</text>
  </Sv></Card>);
};
const DAMB = "#B86E00";

const Name: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 216, nl = tAt(o, "nl") ?? 0, asm = tAt(o, "asm") ?? 0, tw = tAt(o, "tw") ?? 0;
  const y0 = CT + 6, lh = 80, lw = logoW("asm", lh), fx = 36 + lw + 44, fh = 50;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={Math.max(0.3, on(f, asm - 4, 8))}><LogoSvg id="asm" x={36} y={y0} h={lh} /></g>
    <text x={36} y={y0 + lh + 40} style={zh(32, STEEL, 800)}>ASM International</text>
    <g opacity={Math.max(0.3, on(f, nl - 2, 8))}>
      <Flag code="NL" h={fh} x={fx} y={y0 + 2} asSvg />
      <text x={fx + flagW("NL", fh) + 16} y={y0 + 40} style={zh(36, TXT, 900)}>荷蘭</text>
    </g>
    <g opacity={on(f, tw - 2, 8)}>
      <rect x={fx - 4} y={y0 + 70} width={W - fx - 26} height={58} rx={12} fill="#FFF4D6" stroke={AMBER} strokeWidth={3} />
      <text x={fx + 16} y={y0 + 111} style={zh(36, DARK, 900)}>在台灣：先藝科技</text>
    </g>
  </Sv></Card>);
};

const Trench: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 216, g = tAt(o, "g") ?? 0, l = tAt(o, "l") ?? 9e9, r = tAt(o, "r") ?? 9e9;
  const grow = ease((f - g) / 50), y0 = CT + 2;
  const col = (x: number, head: string, top: number, bot: number, good: boolean, a: number) => {
    const lit = f >= a, c = good ? TEAL : ORG;
    return (<g key={head}>
      <text x={x} y={y0 + 32} style={zh(34, lit ? DARK : STEEL, 900)}>{head}</text>
      {([["溝口", top], ["溝底", bot]] as [string, number][]).map(([t, v], i) => (<g key={t}>
        <text x={x} y={y0 + 80 + i * 46} style={zh(32, TXT, 800)}>{t}</text>
        <rect x={x + 76} y={y0 + 56 + i * 46} width={Math.max(4, v * 300 * grow)} height={30} rx={6} fill={c} opacity={lit ? 1 : 0.5} />
      </g>))}
      <g opacity={on(f, a, 8)}>
        {good ? <><circle cx={x + 400} cy={y0 + 20} r={20} fill={TEAL} /><path d={`M${x + 390},${y0 + 20} l7,8 l14,-16`} stroke="#fff" strokeWidth={5} fill="none" /></>
          : <><circle cx={x + 400} cy={y0 + 20} r={20} fill={RED} /><path d={`M${x + 392},${y0 + 12} l16,16 M${x + 408},${y0 + 12} l-16,16`} stroke="#fff" strokeWidth={5} /></>}
      </g>
    </g>);
  };
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {col(26, "一般鍍膜", 1, 0.15, false, l)}
    <line x1={W / 2} y1={CT + 4} x2={W / 2} y2={Hh - 14} stroke={STEEL} strokeWidth={2} opacity={0.5} />
    {col(W / 2 + 26, "原子層", 0.55, 0.55, true, r)}
  </Sv></Card>);
};

// 爆炸零件表（2×2）：一格＝編號＋組名（粗）＋副註；cur＝目前亮的組
const Grp: React.FC<{ x: number; y: number; n: string; head: string; sub: string; a?: number; e?: number; f: number }> = ({ x, y, n, head, sub, a, e, f }) => {
  if (a === undefined || f < a - 1) return null;
  const cur = f >= a && (e === undefined || f < e), hw = (head.length + 1) * 34;
  return (<g opacity={on(f, a, 6)}>
    {cur ? <path d={`M${x},${y - 24} L${x + 18},${y - 13} L${x},${y - 2} Z`} fill={AMBER} /> : <circle cx={x + 8} cy={y - 12} r={6} fill={STEEL} />}
    <text x={x + 26} y={y} style={zh(34, cur ? DAMB : TXT, 900)}>{n}{head}</text>
    <text x={x + 26 + hw + 14} y={y} style={zh(32, cur ? DARK : STEEL, 800)}>{sub}</text>
  </g>);
};
const Xpl: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 220, g = [tAt(o, "g1"), tAt(o, "g2"), tAt(o, "g3"), tAt(o, "g4"), tAt(o, "join")];
  const G: [string, string, string][] = [["①", "上蓋與噴淋頭", "射頻"], ["②", "反應空間晶座", "加熱"], ["③", "氣體源與閥", "毫秒閥"], ["④", "抽氣與真空", "幫浦"]];
  const j = g[4];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {G.map(([n, h, s], i) => <Grp key={i} x={14 + (i % 2) * 468} y={CT + 46 + Math.floor(i / 2) * 64} n={n} head={h} sub={s} a={g[i]} e={g[i + 1]} f={f} />)}
    <line x1={474} y1={CT + 8} x2={474} y2={Hh - 14} stroke={STEEL} strokeWidth={2} opacity={0.4} />
    {j !== undefined && f >= j ? (<g opacity={on(f, j, 8)}>
      <circle cx={W - 130} cy={34} r={20} fill={TEAL} /><path d={`M${W - 140},${34} l7,8 l14,-16`} stroke="#fff" strokeWidth={5} fill="none" />
      <text x={W - 160} y={46} textAnchor="end" style={zh(32, TEAL, 900)}>組回</text>
    </g>) : null}
  </Sv></Card>);
};

export const AB: Record<string, React.FC<P>> = { "as-ab-five": Five, "as-ab-name": Name, "as-ab-trench": Trench, "as-ab-xpl": Xpl };
