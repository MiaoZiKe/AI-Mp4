// 2026/12/11 tech-asm 段 C＋D（s5–s8）的 2D 卡（只准改本檔）。kind 一律 as-cd-*，在下方 CD 表登記。共用小工具從 ./common 取，不准改 common.tsx、HudTypeAsm.tsx。
// 拍點全部由 seg/cd.py 依 cue 傳進來（t.<名字>.at＝絕對幀），卡片和 3D 用同一份時間，配音後跟著走。
// as-cd-pulse（s5）：A 閥開→黏上表面→位置佔滿→多的被抽走＋表面格點計數 n／12（f0→f1 一格一格亮，和 3D 放大鏡同拍）。
// as-cd-purge（s6）：氮氣吹淨→水氣進來→表面反應→長出一層＋「腔內氣體」殘餘 A／吹淨／B 一次只亮一格（A、B 不同時）。
// as-cd-cycle（s7）：閥門時序圖（A 閥／吹淨閥／B 閥 三列 × 四步：A→吹淨→B→吹淨），游標照 c0a..c0b（第一圈最後一步）、c1a..c4b（快轉）走；
//   右側「第 N 圈」計數、「約 0.1 奈米／循環」、膜厚約 N×0.1 奈米；下方「示意：相對時間，非實際秒數」。
// as-cd-circ（s8）：加熱鏈 電源→溫控器→加熱絲＋熱電偶回授；射頻鏈 射頻產生器→匹配箱→上電極→電漿→接地；「13.56 MHz 交流・電漿只在 B 步」；low 起「低溫也能反應」。
import React from "react";
import { Card, Sv, on, CT, zh, DARK, AMBER, TEAL, tAt, type P } from "./common";

const STEEL = "#8E9BB0", RED = "#D9484D", GREEN = "#2FBF71", ORANGE = "#F08A24", CYAN = "#22C3D6", PURGE = "#8FA9CC";
const cw = (t: string) => [...t].reduce((a, ch) => a + (/[A-Za-z0-9.↑ ]/.test(ch) ? 21 : 34), 0);
// 一格（膠囊）：還沒到＝淡灰框；目前＝琥珀底；走過＝青框
const Pill: React.FC<{ x: number; y: number; t: string; a?: number; e?: number; f: number; h: number; c?: string }> = ({ x, y, t, a, e, f, h, c = AMBER }) => {
  const w = cw(t) + 28, cur = a !== undefined && f >= a && (e === undefined || f < e), done = a !== undefined && e !== undefined && f >= e;
  const k = a === undefined ? 0 : on(f, a, 6);
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={12} fill={cur ? c : "#FFFFFF"} fillOpacity={cur ? 0.35 + 0.65 * k : 1} stroke={cur ? c : done ? TEAL : STEEL} strokeWidth={cur || done ? 4 : 2} />
    <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" style={zh(32, cur || done ? DARK : STEEL, 900)}>{t}</text>
  </g>);
};
const Ar: React.FC<{ x: number; y: number; lit: boolean }> = ({ x, y, lit }) => (
  <g><line x1={x} y1={y} x2={x + 20} y2={y} stroke={lit ? TEAL : STEEL} strokeWidth={4} /><path d={`M${x + 30},${y} L${x + 18},${y - 8} L${x + 18},${y + 8} Z`} fill={lit ? TEAL : STEEL} /></g>);
const Chain: React.FC<{ x: number; y: number; items: string[]; beats: (number | undefined)[]; end?: number; f: number; h: number }> = ({ x, y, items, beats, end, f, h }) => {
  let cx = x; const out: React.ReactNode[] = [];
  items.forEach((t, i) => {
    const a = beats[i], e = i < items.length - 1 ? beats[i + 1] : end;
    out.push(<Pill key={`p${i}`} x={cx} y={y} t={t} a={a} e={e} f={f} h={h} />);
    cx += cw(t) + 28;
    if (i < items.length - 1) { out.push(<Ar key={`a${i}`} x={cx + 4} y={y + h / 2} lit={e !== undefined && f >= e} />); cx += 38; }
  });
  return <>{out}</>;
};
const add = (x: number | undefined, d: number) => (x === undefined ? undefined : x + d);
const lin = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));

// as-cd-pulse（s5）
const Pulse: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 180, op = tAt(o, "open"), st = tAt(o, "stick"), f0 = tAt(o, "f0") ?? 0, f1 = tAt(o, "f1") ?? 1, fu = tAt(o, "full"), sp = tAt(o, "stop");
  const NS = 12, n = f < f0 ? 0 : Math.min(NS, 1 + Math.floor((NS - 1) * lin(f, f0, f1) + 1e-6)), y2 = CT + 62, full = n >= NS;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chain x={18} y={CT + 2} items={["A 閥開", "黏上表面", "位置佔滿", "多的被抽走"]} beats={[op, st, fu, sp]} f={f} h={48} />
    <text x={18} y={y2 + 36} style={zh(32, DARK, 900)}>表面位置</text>
    {Array.from({ length: NS }, (_, i) => (
      <rect key={i} x={170 + i * 44} y={y2 + 8} width={34} height={30} rx={5} fill={i < n ? ORANGE : "#FFFFFF"} stroke={i < n ? "#8A4A10" : STEEL} strokeWidth={2} />))}
    <text x={720} y={y2 + 36} style={zh(32, full ? RED : DARK, 900)}>{`${n}／${NS}`}</text>
    {full ? <text x={872} y={y2 + 36} style={zh(32, RED, 900)} opacity={on(f, fu ?? f, 6)}>滿</text> : null}
  </Sv></Card>);
};

// as-cd-purge（s6）
const Purge: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 180, pu = tAt(o, "purge"), rs = tAt(o, "res"), pe = tAt(o, "pgEnd"), gb = tAt(o, "gasB"), re = tAt(o, "react"), ly = tAt(o, "lay");
  const y2 = CT + 62, inA = f < (rs ?? 0), inP = pu !== undefined && f >= pu && f < (pe ?? 9e9), inB = gb !== undefined && f >= gb;
  const Tag: React.FC<{ x: number; t: string; lit: boolean; c: string }> = ({ x, t, lit, c }) => {
    const w = cw(t) + 28;
    return (<g><rect x={x} y={y2 + 2} width={w} height={44} rx={10} fill={lit ? c : "#FFFFFF"} fillOpacity={lit ? 0.85 : 1} stroke={lit ? c : STEEL} strokeWidth={lit ? 4 : 2} />
      <text x={x + w / 2} y={y2 + 36} textAnchor="middle" style={zh(32, lit ? DARK : STEEL, 900)}>{t}</text></g>);
  };
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chain x={18} y={CT + 2} items={["氮氣吹淨", "水氣進來", "表面反應", "長出一層"]} beats={[pu, gb, re, ly]} f={f} h={48} />
    <text x={18} y={y2 + 36} style={zh(32, DARK, 900)}>腔內</text>
    <Tag x={100} t="殘餘 A" lit={inA} c={ORANGE} />
    <Tag x={262} t="吹淨" lit={inP} c={PURGE} />
    <Tag x={370} t="B 水氣" lit={inB} c={CYAN} />
    <text x={540} y={y2 + 36} style={zh(32, STEEL, 800)}>A、B 不會同時在腔內</text>
  </Sv></Card>);
};

// as-cd-cycle（s7）：閥門時序圖
const Cycle: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300;
  const cyc: [number, number, boolean][] = [];   // [起, 迄, 是否第一圈最後一步]
  const c0a = tAt(o, "c0a"), c0b = tAt(o, "c0b");
  if (c0a !== undefined && c0b !== undefined) cyc.push([c0a, c0b, true]);
  for (let i = 1; i < 9; i++) { const a = tAt(o, `c${i}a`), b = tAt(o, `c${i}b`); if (a !== undefined && b !== undefined) cyc.push([a, b, false]); }
  // 目前第幾圈、游標在一圈裡的位置（0–1）
  let idx = 0, u = 0;
  for (let i = 0; i < cyc.length; i++) { const [a, b, last] = cyc[i]; if (f >= a) { idx = i; u = last ? 0.75 + 0.25 * lin(f, a, b) : lin(f, a, b); } }
  const done = cyc.filter(([, b]) => f >= b).length, N = Math.min(cyc.length, idx + 1);
  const X0 = 150, CWd = 110, rows = [{ t: "A 閥", c: ORANGE, hi: [0] }, { t: "吹淨", c: PURGE, hi: [1, 3] }, { t: "B 閥", c: CYAN, hi: [2] }], RY = CT + 46, RH = 40;
  const step = Math.min(3, Math.floor(u * 4)), heads = ["A", "吹淨", "B", "吹淨"], cx = X0 + u * CWd * 4;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {heads.map((h, j) => (<text key={j} x={X0 + j * CWd + CWd / 2} y={CT + 34} textAnchor="middle" style={zh(32, j === step ? DARK : STEEL, 900)}>{h}</text>))}
    {rows.map((r, i) => {
      const y = RY + i * (RH + 6);
      return (<g key={r.t}>
        <text x={18} y={y + RH / 2 + 12} style={zh(32, DARK, 900)}>{r.t}</text>
        <line x1={X0} y1={y + RH - 4} x2={X0 + 4 * CWd} y2={y + RH - 4} stroke={STEEL} strokeWidth={3} />
        {r.hi.map((j) => <rect key={j} x={X0 + j * CWd + 6} y={y + 4} width={CWd - 12} height={RH - 8} rx={4} fill={r.c} opacity={j === step ? 1 : 0.45} />)}
      </g>);
    })}
    {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={X0 + j * CWd} y1={RY} x2={X0 + j * CWd} y2={RY + 3 * (RH + 6)} stroke={STEEL} strokeWidth={1.5} strokeDasharray="5 5" />)}
    <line x1={cx} y1={RY - 2} x2={cx} y2={RY + 3 * (RH + 6) + 2} stroke={RED} strokeWidth={5} />
    <text x={18} y={Hh - 16} style={zh(32, STEEL, 800)}>示意：相對時間，非實際秒數</text>
    <line x1={X0 + 4 * CWd + 24} y1={CT + 6} x2={X0 + 4 * CWd + 24} y2={Hh - 60} stroke={STEEL} strokeWidth={2} opacity={0.5} />
    <text x={634} y={CT + 52} style={zh(48, DARK, 900)}>{`第 ${N} 圈`}</text>
    <text x={634} y={CT + 112} style={zh(32, DARK, 900)}>約 0.1 奈米／循環</text>
    <text x={634} y={CT + 162} style={zh(32, done ? TEAL : STEEL, 900)}>{done ? `膜厚約 ${(done * 0.1).toFixed(1)} 奈米` : "膜厚：長第 1 層"}</text>
  </Sv></Card>);
};

// as-cd-circ（s8）
const Circ: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 240, he = tAt(o, "heat"), tc = tAt(o, "tc"), rf = tAt(o, "rf"), mt = tAt(o, "match"), pl = tAt(o, "plasma"), lo = tAt(o, "low");
  const y1 = CT + 2, y2 = CT + 60, y3 = CT + 118, h = 48;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chain x={18} y={y1} items={["電源", "溫控器", "加熱絲"]} beats={[he, add(he, 4), add(he, 8)]} end={add(he, 40)} f={f} h={h} />
    {tc !== undefined ? (<g opacity={0.35 + 0.65 * on(f, tc, 8)}>
      <path d={`M${486},${y1 + h / 2} l14,-9 l0,18 Z`} fill={GREEN} />
      <rect x={504} y={y1} width={cw("熱電偶回授") + 28} height={h} rx={12} fill="#FFFFFF" stroke={f >= tc ? GREEN : STEEL} strokeWidth={f >= tc ? 4 : 2} />
      <text x={504 + (cw("熱電偶回授") + 28) / 2} y={y1 + h / 2 + 12} textAnchor="middle" style={zh(32, f >= tc ? DARK : STEEL, 900)}>熱電偶回授</text>
    </g>) : null}
    <Chain x={18} y={y2} items={["射頻產生器", "匹配箱", "上電極", "電漿", "接地"]} beats={[rf, mt, add(mt, 3), pl, add(pl, 3)]} f={f} h={h} />
    <text x={18} y={y3 + 36} style={zh(32, rf !== undefined && f >= rf ? DARK : STEEL, 900)}>～ 13.56 MHz 交流・電漿只在 B 步</text>
    {lo !== undefined && f >= lo ? (<g opacity={on(f, lo, 6)}>
      <rect x={640} y={y3} width={cw("低溫也能反應") + 28} height={h} rx={12} fill={AMBER} stroke={AMBER} strokeWidth={4} />
      <text x={640 + (cw("低溫也能反應") + 28) / 2} y={y3 + h / 2 + 12} textAnchor="middle" style={zh(32, DARK, 900)}>低溫也能反應</text>
    </g>) : null}
  </Sv></Card>);
};

export const CD: Record<string, React.FC<P>> = { "as-cd-pulse": Pulse, "as-cd-purge": Purge, "as-cd-cycle": Cycle, "as-cd-circ": Circ };
