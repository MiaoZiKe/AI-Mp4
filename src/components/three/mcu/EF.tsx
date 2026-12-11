// 2026/12/11 tech-type-mcu 段 E＋F（s7–s11）的 2D 卡（只准改本檔）。kind 一律 mc-ef-*，在下方 EF 表登記。共用小工具從 ./common 取。
// mc-ef-cmp（s7）：手機晶片 vs MCU。t.fast 起左欄「快／熱／要散熱」依序出現＋耗電曲線（高、上下跳）畫出；t.cheap 起右欄「慢／省電」；t.stby 起「待機很久」＋右邊耗電曲線（低、平，偶爾醒一下）畫出。不標任何數字。
// mc-ef-car（s8）：車窗／雨刷／座椅／引擎 四格，t.w1–w4 依序亮（同幀 3D 該處 MCU 亮）；不寫顆數。
// mc-ef-co（s9）：新唐公司卡（#146、第 40 條）：官方 LOGO（public/logos/nuvoton.png，582×76 原檔）100% 不透明、不改色；
//   t.nvt 前 2 幀從右滑入（6 幀，只位移不淡入）、琥珀框亮到卡片收起；未念到前只有灰色虛線空位。下排「台灣・新竹總部」「做：微控制器」（t.mcu 亮）。
//   註：Brand.tsx 的 nuvoton 尺寸還寫舊檔 960×119，本卡自己用原檔比例 582:76 算寬（不改 Brand.tsx）。
// mc-ef-q（s10）：洗衣機小螢幕 → 手機螢幕 → 紅綠藍子像素（t.scr／t.dots 依序出現），t.lit 子像素一起亮＋大問號彈跳。
// mc-ef-chat（s11，照 T-2 ta-chat）：留言框打「MCU」（每字 4 幀、游標閃）→打完彈跳→t.send 送出（紙飛機亮）→「完整解說已傳給你 ✓」→t.next「下一集：驅動晶片」橫條→t.drv 橫條彈跳。
import React from "react";
import { staticFile } from "remotion";
import { Card, Sv, on, CT, zh, DARK, NAVY, AMBER, TEAL, ABLUE, ease, type P } from "./common";

const STEEL = "#8E9BB0", TXT = "#1F2A3D", HOT = "#E8613C", OKG = "#2FBF71";
const tt = (o: any, n: string) => (o?.t?.[n]?.at as number | undefined) ?? 1e9;
const bounce = (f: number, t: number, d = 10, a = 0.25) => 1 + a * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - t) / d)));
const sc = (cx: number, cy: number, s: number) => `translate(${cx} ${cy}) scale(${s.toFixed(3)}) translate(${-cx} ${-cy})`;
const Pill: React.FC<{ x: number; y: number; w: number; t: string; c: string; a: number }> = ({ x, y, w, t, c, a }) => (a <= 0 ? null :
  <g opacity={a} transform={`translate(0 ${Math.round(10 * (1 - a))})`}><rect x={x} y={y} width={w} height={46} rx={23} fill="#FFFFFF" stroke={c} strokeWidth={4} />
    <text x={x + w / 2} y={y + 35} textAnchor="middle" style={zh(32, c, 900)}>{t}</text></g>);

// ── s7 手機晶片 vs MCU ──
const Cmp: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tf = tt(o, "fast"), tc = tt(o, "cheap"), ts = tt(o, "stby");
  const PY = CT + 108, PH = 112;
  // 耗電曲線（示意，無數字）：左＝高、上下跳；右＝低、平，偶爾醒一下（小尖峰）
  const curve = (x0: number, hiF: boolean, t0: number) => {
    const n = 40, u = ease((f - t0) / 30), m = Math.max(0, Math.round(n * u)), pts: string[] = [];
    for (let i = 0; i <= m; i++) {
      const x = x0 + 70 + (i / n) * (hiF ? 300 : 340);
      const y = hiF ? PY + 30 + 18 * Math.abs(Math.sin(i * 1.7)) + 10 * Math.sin(i * 0.6) : PY + PH - 22 - (i % 13 === 6 ? 26 : 0);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return m > 0 ? <polyline points={pts.join(" ")} fill="none" stroke={hiF ? HOT : TEAL} strokeWidth={6} strokeLinejoin="round" /> : null;
  };
  const panel = (x0: number, t0: number, cap: string, c: string) => (<g opacity={on(f, t0, 8)}>
    <rect x={x0} y={PY} width={436} height={PH} rx={12} fill="#F4F6F9" stroke={STEEL} strokeWidth={2} />
    <text x={x0 + 12} y={PY + 40} style={zh(32, STEEL, 800)}>耗</text><text x={x0 + 12} y={PY + 78} style={zh(32, STEEL, 800)}>電</text>
    <line x1={x0 + 60} y1={PY + 12} x2={x0 + 60} y2={PY + PH - 10} stroke={STEEL} strokeWidth={3} />
    <line x1={x0 + 60} y1={PY + PH - 10} x2={x0 + 424} y2={PY + PH - 10} stroke={STEEL} strokeWidth={3} />
    <text x={x0 + 424} y={cap === "高" ? PY + PH - 22 : PY + 44} textAnchor="end" style={zh(32, c, 900)}>{cap}</text>
  </g>);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={24} y={CT + 36} style={zh(36, TXT, 900)} opacity={on(f, tf - 20, 8)}>手機晶片</text>
    <text x={492} y={CT + 36} style={zh(36, TXT, 900)} opacity={on(f, tc - 4, 8)}>MCU</text>
    <Pill x={190} y={CT + 2} w={74} t="快" c={HOT} a={on(f, tf, 8)} /><Pill x={272} y={CT + 2} w={74} t="熱" c={HOT} a={on(f, tf + 8, 8)} />
    <Pill x={354} y={CT + 2} w={106} t="散熱" c={HOT} a={on(f, tf + 16, 8)} />
    <Pill x={590} y={CT + 2} w={74} t="慢" c={TEAL} a={on(f, tc, 8)} /><Pill x={672} y={CT + 2} w={106} t="省電" c={TEAL} a={on(f, tc + 8, 8)} />
    <Pill x={786} y={CT + 2} w={142} t="待機久" c={TEAL} a={on(f, ts, 8)} />
    <line x1={476} y1={CT + 104} x2={476} y2={Hh - 12} stroke={STEEL} strokeWidth={2} opacity={0.6} />
    {panel(24, tf, "高", HOT)}{curve(24, true, tf + 4)}
    {panel(492, tc, "低", TEAL)}{curve(492, false, ts)}
    <text x={W / 2} y={CT + 92} textAnchor="middle" style={zh(32, STEEL, 900)} opacity={on(f, tc, 8)}>vs</text>
  </Sv></Card>);
};

// ── s8 車上的 MCU（四格依序亮）──
const Chip: React.FC<{ x: number; y: number; lit: boolean }> = ({ x, y, lit }) => (<g>
  {[0, 1, 2, 3].map((i) => <g key={i}><rect x={x + 6 + i * 9} y={y - 6} width={4} height={6} fill={STEEL} /><rect x={x + 6 + i * 9} y={y + 40} width={4} height={6} fill={STEEL} />
    <rect x={x - 6} y={y + 6 + i * 9} width={6} height={4} fill={STEEL} /><rect x={x + 40} y={y + 6 + i * 9} width={6} height={4} fill={STEEL} /></g>)}
  <rect x={x} y={y} width={40} height={40} rx={3} fill={lit ? AMBER : "#2B2F36"} /><circle cx={x + 9} cy={y + 9} r={3} fill={lit ? "#FFFFFF" : STEEL} /></g>);
const Car: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 220, N = ["車窗", "雨刷", "座椅", "引擎"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {N.map((n, i) => { const t = tt(o, `w${i + 1}`), lit = f >= t, x = 24 + i * 230, y = CT + 12, s = lit ? bounce(f, t, 10, 0.08) : 1;
      return (<g key={n} transform={sc(x + 107, y + 60, s)}>
        <rect x={x} y={y} width={214} height={120} rx={14} fill={lit ? "#FFF4DC" : "#FFFFFF"} stroke={lit ? AMBER : STEEL} strokeWidth={lit ? 5 : 2} strokeDasharray={lit ? undefined : "10 8"} />
        <Chip x={x + 22} y={y + 40} lit={lit} />
        <text x={x + 140} y={y + 74} textAnchor="middle" style={zh(36, lit ? TXT : STEEL, 900)}>{n}</text></g>); })}
  </Sv></Card>);
};

// ── s9 新唐公司卡 ──
const NVT_W = 582, NVT_H = 76;
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tn = tt(o, "nvt") - 2, tm = tt(o, "mcu");
  const w = 640, h = 128, x = (W - w) / 2, y = CT + 10, lh = 66, lw = Math.round((lh * NVT_W) / NVT_H);
  const u = ease((f - tn) / 6), dx = Math.round(120 * (1 - u));
  const pill = (px: number, pw: number, t: string, lit: boolean) => (<g><rect x={px} y={CT + 162} width={pw} height={58} rx={29} fill={lit ? "#FFF4DC" : "#FFFFFF"} stroke={lit ? AMBER : STEEL} strokeWidth={lit ? 5 : 2} />
    <text x={px + pw / 2} y={CT + 203} textAnchor="middle" style={zh(34, TXT, 900)}>{t}</text></g>);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {f < tn ? <rect x={x} y={y} width={w} height={h} rx={14} fill="none" stroke={STEEL} strokeWidth={2} strokeDasharray="12 10" />
      : <g transform={`translate(${dx} 0)`}>
        <rect x={x} y={y} width={w} height={h} rx={14} fill="#FFFFFF" stroke={AMBER} strokeWidth={7} />
        <image href={staticFile("logos/nuvoton.png")} x={x + (w - lw) / 2} y={y + (h - lh) / 2} width={lw} height={lh} preserveAspectRatio="xMidYMid meet" /></g>}
    {f >= tn ? <g opacity={on(f, tn + 4, 8)}>{pill(118, 330, "台灣・新竹總部", false)}{pill(484, 350, "做：微控制器", f >= tm)}</g> : null}
  </Sv></Card>);
};

// ── s10 螢幕上的小點（懸念）──
const Q: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, t1 = tt(o, "scr"), t3 = tt(o, "dots"), t2 = Math.round((t1 + t3) / 2), tl = tt(o, "lit");
  const NX = [24, 270, 516], NW = 216, NY = CT + 6, NH = 150;
  const node = (i: number, t0: number, label: string, icon: React.ReactNode) => (<g opacity={on(f, t0, 8)} key={i}>
    <rect x={NX[i]} y={NY} width={NW} height={NH} rx={14} fill="#FFFFFF" stroke={f >= t0 && (i === 2 || f < [t2, t3, 1e9][i]) ? AMBER : STEEL} strokeWidth={f >= t0 && (i === 2 || f < [t2, t3, 1e9][i]) ? 5 : 2} />
    {icon}<text x={NX[i] + NW / 2} y={NY + NH + 46} textAnchor="middle" style={zh(32, TXT, 900)}>{label}</text></g>);
  const lit = f >= tl, g = lit ? 1 : 0.35;
  const cx = NX[2] + NW / 2;
  const qa = on(f, tl, 6), qs = bounce(f, tl, 12, 0.3);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {node(0, t1, "洗衣機小螢幕", <g><rect x={NX[0] + 38} y={NY + 40} width={140} height={70} rx={6} fill="#2B2F36" /><rect x={NX[0] + 48} y={NY + 50} width={120} height={50} fill="#7FE3A0" />
      {[0, 1, 2, 3].map((j) => <rect key={j} x={NX[0] + 58 + j * 28} y={NY + 58} width={16} height={34} fill="#2B2F36" opacity={0.75} />)}</g>)}
    {node(1, t2, "手機螢幕", <g><rect x={NX[1] + 78} y={NY + 18} width={60} height={116} rx={10} fill="#1D2433" /><rect x={NX[1] + 84} y={NY + 28} width={48} height={92} fill="#5B8DEF" />
      <rect x={NX[1] + 96} y={NY + 62} width={24} height={24} fill="none" stroke={AMBER} strokeWidth={4} /></g>)}
    {node(2, t3, "紅綠藍子像素", <g>{["#FF3B3B", "#2FE36A", "#3B7BFF"].map((c, j) => <rect key={j} x={cx - 54 + j * 38} y={NY + 26} width={30} height={100} rx={4} fill={c} opacity={g} />)}
      {lit ? ["#FF3B3B", "#2FE36A", "#3B7BFF"].map((c, j) => <line key={j} x1={cx - 39 + j * 38} y1={NY + 20} x2={cx - 39 + j * 38} y2={NY + 4} stroke={c} strokeWidth={5} />) : null}</g>)}
    {[0, 1].map((i) => <path key={i} d={`M${NX[i] + NW + 6},${NY + 75} l20,0 m-8,-10 l10,10 l-10,10`} stroke={STEEL} strokeWidth={4} fill="none" opacity={on(f, i ? t3 : t2, 8)} />)}
    {qa > 0 ? <g transform={sc(846, NY + 90, qs)} opacity={qa}><circle cx={846} cy={NY + 90} r={78} fill={AMBER} stroke={DARK} strokeWidth={5} />
      <text x={846} y={NY + 134} textAnchor="middle" style={zh(120, TXT, 900)}>?</text></g> : null}
  </Sv></Card>);
};

// ── s11 留言＋下一集（照 T-2 ta-chat）──
const Chat: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300;
  const KW = "MCU", t0 = tt(o, "kw"), nT = Math.max(0, Math.min(KW.length, Math.ceil((f - t0 + 1) / 4))), typed = f >= t0 ? KW.slice(0, nT) : "", tDone = t0 + 4 * KW.length;
  const kb = Math.max(bounce(f, tDone, 10, 0.28), bounce(f, tt(o, "send"), 10, 0.18)), sd = on(f, tt(o, "send"), 8), rp = on(f, tt(o, "send") + 8, 8), nx = on(f, tt(o, "next"), 8), mp = bounce(f, tt(o, "drv"), 12, 0.1);
  const sx = Math.round(-24 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - tt(o, "send")) / 8))));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g transform={`translate(${sx} 0)`}>
      <rect x={300} y={CT + 6} width={600} height={70} rx={30} fill={ABLUE} stroke={DARK} strokeWidth={3} />
      <text x={340} y={CT + 55} style={zh(40, "#FFFFFF", 900)}>留言</text>
      <g transform={sc(440, CT + 41, kb)}>
        <rect x={436} y={CT + 14} width={250} height={54} rx={10} fill="#FFFFFF" opacity={typed ? 1 : 0.5} />
        <text x={450} y={CT + 56} style={zh(40, TXT, 900)}>{typed}{f < tDone && Math.floor(f / 8) % 2 === 0 ? "▏" : ""}</text></g>
      <path d={`M820,${CT + 41} l40,-16 l-11,36 l-9,-13 z`} fill={sd > 0.3 ? AMBER : "#FFFFFF"} stroke={DARK} strokeWidth={2} />
    </g>
    <g opacity={rp} transform={`translate(0 ${Math.round(12 * (1 - rp))})`}>
      <rect x={40} y={CT + 86} width={560} height={64} rx={28} fill="#FFFFFF" stroke={DARK} strokeWidth={3} />
      <text x={74} y={CT + 131} style={zh(36, TXT, 900)}>完整解說已傳給你</text>
      <circle cx={560} cy={CT + 118} r={18} fill={OKG} /><path d={`M551,${CT + 118} l6,7 l12,-14`} fill="none" stroke="#FFFFFF" strokeWidth={4} /></g>
    <g opacity={nx} transform={sc(476, CT + 190, mp * (0.85 + 0.15 * nx))}>
      <rect x={40} y={CT + 160} width={872} height={62} rx={18} fill={NAVY} stroke={DARK} strokeWidth={3} />
      <text x={476} y={CT + 204} textAnchor="middle" style={zh(40, "#FFFFFF", 900)}>下一集：驅動晶片</text></g>
  </Sv></Card>);
};

export const EF: Record<string, React.FC<P>> = { "mc-ef-cmp": Cmp, "mc-ef-car": Car, "mc-ef-co": Co, "mc-ef-q": Q, "mc-ef-chat": Chat };
