// 2026/12/11 tech-type-mcu 段 E＋F（s7–s11）的 2D 卡（只准改本檔）。kind 一律 mc-ef-*，在下方 EF 表登記。共用小工具從 ./common 取。
// mc-ef-cmp（s7）：手機晶片 vs MCU。t.fast 起左欄「快／熱／要散熱」依序出現＋耗電曲線（高、上下跳）畫出；t.cheap 起右欄「慢／省電」；t.stby 起「待機很久」＋右邊耗電曲線（低、平，偶爾醒一下）畫出。不標任何數字。
// mc-ef-cmp 另有（CHK r1）：待機電路符號（電池→穩壓→MCU→回負極，電流點順時針、MCU 休眠／喚醒交替）、零件表「小板拆開」組一 晶片＋石英震盪器／組二 電路板＋接腳排（t.g1／g2／join）。
// mc-ef-car（s8）：分層示意：左車子輪廓＋四處位置、右四層斜錯開板（車門：車窗／雨刷／座椅／引擎艙），t.w1–w4 依序亮（同幀 3D 該處 MCU 亮）；不寫顆數。
// mc-ef-co（s9）：新唐公司卡（#146、第 40 條）：官方 LOGO（public/logos/nuvoton.png，582×76 原檔）100% 不透明、不改色；
//   t.nvt 前 2 幀從右滑入（6 幀，只位移不淡入）、琥珀框亮到卡片收起；未念到前只有灰色虛線空位。下排「台灣・新竹總部」「做：微控制器」（t.mcu 亮）。
//   註：Brand.tsx 的 nuvoton 尺寸 12-11 CHK r1 已改成新檔 582×76，本卡寬度同一比例。
// mc-ef-q（s10）：洗衣機小螢幕 → 手機螢幕 → 紅綠藍子像素（t.scr／t.dots 依序出現），t.lit 子像素一起亮＋大問號彈跳；零件表「像素拆開」組一 玻璃蓋＋RGB 子像素／組二 TFT 驅動層＋背板。
// mc-ef-chat（s11，照 T-2 ta-chat）：留言框打「MCU」（每字 4 幀、游標閃）→打完彈跳→t.send 送出（紙飛機亮）→「完整解說已傳給你 ✓」→t.next「下一集：驅動晶片」橫條→t.drv 橫條彈跳。
import React from "react";
import { staticFile } from "remotion";
import { Card, Sv, on, CT, zh, DARK, NAVY, AMBER, TEAL, ABLUE, DAMBER, ease, type P } from "./common";

const STEEL = "#8E9BB0", TXT = "#1F2A3D", HOT = "#E8613C", OKG = "#2FBF71";
const tt = (o: any, n: string) => (o?.t?.[n]?.at as number | undefined) ?? 1e9;
const bounce = (f: number, t: number, d = 10, a = 0.25) => 1 + a * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - t) / d)));
const sc = (cx: number, cy: number, s: number) => `translate(${cx} ${cy}) scale(${s.toFixed(3)}) translate(${-cx} ${-cy})`;
const Pill: React.FC<{ x: number; y: number; w: number; t: string; c: string; a: number }> = ({ x, y, w, t, c, a }) => (a <= 0 ? null :
  <g opacity={a} transform={`translate(0 ${Math.round(10 * (1 - a))})`}><rect x={x} y={y} width={w} height={46} rx={23} fill="#FFFFFF" stroke={c} strokeWidth={4} />
    <text x={x + w / 2} y={y + 35} textAnchor="middle" style={zh(32, c, 900)}>{t}</text></g>);

// ── 零件表一列（CHK r1 爆炸補強）：列名＋組一／組二（目前亮的組＝琥珀三角＋深琥珀字，其餘灰點）＋組回打勾（青色圓勾）；t.g1／g2／join ──
const Parts: React.FC<{ o: any; f: number; y: number; head: string; g: [string, string]; W: number }> = ({ o, f, y, head, g, W }) => {
  const t1 = tt(o, "g1"), t2 = tt(o, "g2"), tj = tt(o, "join");
  const col = (x: number, txt: string, a: number, e: number) => {
    if (f < a - 1) return <text x={x + 28} y={y} style={zh(32, "#C3CAD4", 800)}>{txt}</text>;
    const cur = f >= a && f < e;
    return (<g opacity={on(f, a, 6)}>{cur ? <path d={`M${x},${y - 24} L${x + 18},${y - 13} L${x},${y - 2} Z`} fill={AMBER} /> : <circle cx={x + 8} cy={y - 12} r={6} fill={STEEL} />}
      <text x={x + 28} y={y} style={zh(32, cur ? DAMBER : TXT, 900)}>{txt}</text></g>);
  };
  return (<g>
    <line x1={24} y1={y - 46} x2={W - 24} y2={y - 46} stroke={STEEL} strokeWidth={2} opacity={0.5} />
    <text x={24} y={y} style={zh(32, STEEL, 900)}>{head}</text>
    {col(170, g[0], t1, t2)}{col(530, g[1], t2, tj)}
    {f >= tj ? <g opacity={on(f, tj, 8)}><circle cx={W - 46} cy={y - 12} r={18} fill={TEAL} /><path d={`M${W - 55},${y - 12} l6,7 l12,-14`} stroke="#fff" strokeWidth={4} fill="none" />
      </g> : null}
  </g>);
};

// ── s7 手機晶片 vs MCU ──
const Cmp: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 364, tf = tt(o, "fast"), tc = tt(o, "cheap"), ts = tt(o, "stby");
  const PY = CT + 58, PH = 112;
  // 耗電曲線（示意，無數字）：手機＝高、上下跳（紅）；MCU＝低、平，偶爾醒一下（青）；兩條畫在同一格好比較
  const curve = (hiF: boolean, t0: number) => {
    const n = 36, u = ease((f - t0) / 30), m = Math.max(0, Math.round(n * u)), pts: string[] = [];
    for (let i = 0; i <= m; i++) {
      const x = 24 + 70 + (i / n) * 230;
      const y = hiF ? PY + 22 + 16 * Math.abs(Math.sin(i * 1.7)) + 8 * Math.sin(i * 0.6) : PY + PH - 20 - (i % 12 === 6 ? 22 : 0);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return m > 0 ? <polyline points={pts.join(" ")} fill="none" stroke={hiF ? HOT : TEAL} strokeWidth={6} strokeLinejoin="round" /> : null;
  };
  // 待機電路（符號）：電池（長板＝正極在上）→ 穩壓 → MCU → 回到電池負極；電流點順時針（正極出、負極回）；MCU 休眠／喚醒交替
  const cx0 = 520, cx1 = 900, wt = PY + 30, wb = PY + 110, ca = on(f, ts, 8);
  const loop: [number, number][] = [[cx0, PY + 52], [cx0, wt], [cx1, wt], [cx1, wb], [cx0, wb], [cx0, PY + 66]];
  const segL = loop.slice(1).map((q, i) => Math.hypot(q[0] - loop[i][0], q[1] - loop[i][1])), tot = segL.reduce((a, b) => a + b, 0);
  const at = (u: number): [number, number] => { let d = u * tot, i = 0; while (i < segL.length - 1 && d > segL[i]) { d -= segL[i]; i++; } const p0 = loop[i], p1 = loop[i + 1], r = Math.min(1, d / segL[i]); return [p0[0] + (p1[0] - p0[0]) * r, p0[1] + (p1[1] - p0[1]) * r]; };
  const awake = f >= ts && Math.floor((f - ts) / 36) % 2 === 1, sp = awake ? 0.018 : 0.006, nd = awake ? 4 : 2;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={24} y={CT + 36} style={zh(36, TXT, 900)}>手機晶片</text>
    <text x={492} y={CT + 36} style={zh(36, TXT, 900)}>MCU</text>
    <Pill x={190} y={CT + 2} w={74} t="快" c={HOT} a={on(f, tf, 8)} /><Pill x={272} y={CT + 2} w={74} t="熱" c={HOT} a={on(f, tf + 8, 8)} />
    <Pill x={354} y={CT + 2} w={106} t="散熱" c={HOT} a={on(f, tf + 16, 8)} />
    <Pill x={590} y={CT + 2} w={74} t="慢" c={TEAL} a={on(f, tc, 8)} /><Pill x={672} y={CT + 2} w={106} t="省電" c={TEAL} a={on(f, tc + 8, 8)} />
    <Pill x={786} y={CT + 2} w={142} t="待機久" c={TEAL} a={on(f, ts, 8)} />
    {/* 左：耗電比較格（骨架從卡片一出現就在） */}
    <rect x={24} y={PY} width={436} height={PH} rx={12} fill="#F4F6F9" stroke={STEEL} strokeWidth={2} />
    <text x={36} y={PY + 46} style={zh(32, STEEL, 800)}>耗</text><text x={36} y={PY + 84} style={zh(32, STEEL, 800)}>電</text>
    <line x1={84} y1={PY + 12} x2={84} y2={PY + PH - 10} stroke={STEEL} strokeWidth={3} /><line x1={84} y1={PY + PH - 10} x2={330} y2={PY + PH - 10} stroke={STEEL} strokeWidth={3} />
    {curve(true, tf + 4)}{curve(false, ts)}
    <g opacity={on(f, tf + 4, 8)}><rect x={344} y={PY + 22} width={22} height={8} fill={HOT} /><text x={372} y={PY + 40} style={zh(32, HOT, 900)}>手機</text></g>
    <g opacity={on(f, ts, 8)}><rect x={344} y={PY + 76} width={22} height={8} fill={TEAL} /><text x={372} y={PY + 94} style={zh(32, TEAL, 900)}>MCU</text></g>
    {/* 右：待機電路符號 */}
    <g opacity={ca}>
      <polyline points={loop.map((q) => q.join(",")).join(" ")} fill="none" stroke={DARK} strokeWidth={3} />
      <line x1={cx0 - 26} y1={PY + 52} x2={cx0 + 26} y2={PY + 52} stroke={DARK} strokeWidth={5} /><line x1={cx0 - 14} y1={PY + 66} x2={cx0 + 14} y2={PY + 66} stroke={DARK} strokeWidth={8} />
      <rect x={590} y={PY + 8} width={96} height={46} rx={6} fill="#FFFFFF" stroke={DARK} strokeWidth={3} /><text x={638} y={PY + 44} textAnchor="middle" style={zh(32, TXT, 900)}>穩壓</text>
      <rect x={746} y={PY + 8} width={100} height={46} rx={4} fill={awake ? AMBER : "#2B2F36"} />
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={756 + i * 22} y={PY + 2} width={6} height={6} fill={STEEL} /><rect x={756 + i * 22} y={PY + 54} width={6} height={6} fill={STEEL} /></g>)}
      <text x={796} y={PY + 44} textAnchor="middle" style={zh(32, awake ? TXT : "#FFFFFF", 900)}>MCU</text>
      <text x={796} y={PY + 90} textAnchor="middle" style={zh(32, awake ? DAMBER : STEEL, 900)}>{awake ? "喚醒" : "休眠"}</text>
      {Array.from({ length: nd }, (_, i) => { const [x, y] = at((((f - ts) * sp + i / nd) % 1 + 1) % 1); if (Math.abs(y - wt) < 1 && ((x > 580 && x < 696) || (x > 736 && x < 856))) return null; return <circle key={i} cx={x} cy={y} r={7} fill={awake ? AMBER : "#6FE3A0"} stroke={DARK} strokeWidth={2} />; })}
    </g>
    <Parts o={o} f={f} y={CT + 236} head="小板拆開" g={["晶片＋石英震盪器", "電路板＋接腳排"]} W={W} />
  </Sv></Card>);
};

// ── s8 車上的 MCU（四格依序亮）──
const Chip: React.FC<{ x: number; y: number; lit: boolean }> = ({ x, y, lit }) => (<g>
  {[0, 1, 2, 3].map((i) => <g key={i}><rect x={x + 6 + i * 9} y={y - 6} width={4} height={6} fill={STEEL} /><rect x={x + 6 + i * 9} y={y + 40} width={4} height={6} fill={STEEL} />
    <rect x={x - 6} y={y + 6 + i * 9} width={6} height={4} fill={STEEL} /><rect x={x + 40} y={y + 6 + i * 9} width={6} height={4} fill={STEEL} /></g>)}
  <rect x={x} y={y} width={40} height={40} rx={3} fill={lit ? AMBER : "#2B2F36"} /><circle cx={x + 9} cy={y + 9} r={3} fill={lit ? "#FFFFFF" : STEEL} /></g>);
const Car: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 364, N = ["車門：車窗", "雨刷", "座椅", "引擎艙"];
  // 左：車子側面輪廓（示意）＋四處 MCU 位置；右：四層「分層示意」板（斜錯開＝拆開），每層一顆 MCU，t.w1–w4 依序亮（同幀 3D 亮）
  const sx = (u: number) => 30 + (u + 5.7) * 25, sy = (v: number) => CT + 250 - v * 38;
  const prof = [[-5.5, 0.75], [5.5, 0.75], [5.65, 1.6], [5.3, 2.25], [3.1, 2.5], [1.6, 3.75], [-2.7, 3.8], [-4.7, 2.7], [-5.6, 2.5], [-5.5, 0.75]];
  const spot: [number, number][] = [[0.45, 1.4], [3.5, 2.2], [-1.0, 1.1], [5.2, 1.6]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <polyline points={prof.map(([u, v]) => `${sx(u).toFixed(1)},${sy(v).toFixed(1)}`).join(" ")} fill="#EEF3F9" stroke={STEEL} strokeWidth={3} />
    {[-3.6, 3.6].map((u) => <circle key={u} cx={sx(u)} cy={sy(0.78)} r={18} fill="#2B2F36" />)}
    {N.map((n, i) => { const t = tt(o, `w${i + 1}`), lit = f >= t, y = CT + 6 + i * 72, x = 400 + i * 18, s2 = lit ? bounce(f, t, 10, 0.06) : 1, [u, v] = spot[i];
      return (<g key={n}>
        <line x1={sx(u)} y1={sy(v)} x2={x} y2={y + 30} stroke={lit ? AMBER : STEEL} strokeWidth={lit ? 3 : 2} strokeDasharray="6 6" />
        <circle cx={sx(u)} cy={sy(v)} r={8} fill={lit ? AMBER : "#2B2F36"} />
        <g transform={sc(x + 240, y + 30, s2)}>
          <path d={`M${x + 16},${y} L${x + 500},${y} L${x + 484},${y + 60} L${x},${y + 60} Z`} fill={lit ? "#FFF4DC" : "#FFFFFF"} stroke={lit ? AMBER : STEEL} strokeWidth={lit ? 5 : 2} strokeDasharray={lit ? undefined : "10 8"} />
          <g transform={`translate(${x + 30} ${y + 12}) scale(0.8)`}><Chip x={0} y={0} lit={lit} /></g>
          <text x={x + 100} y={y + 43} style={zh(34, lit ? TXT : STEEL, 900)}>{n}</text>
          <text x={x + 470} y={y + 43} textAnchor="end" style={zh(32, lit ? DAMBER : "#C3CAD4", 900)}>MCU</text></g>
      </g>); })}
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
  const W = o.w ?? 952, Hh = o.h ?? 364, t1 = tt(o, "scr"), t3 = tt(o, "dots"), t2 = Math.round((t1 + t3) / 2), tl = tt(o, "lit");
  const NX = [24, 270, 516], NW = 216, NY = CT + 4, NH = 104;
  const node = (i: number, t0: number, label: string, icon: React.ReactNode) => (<g opacity={on(f, t0, 8)} key={i}>
    <rect x={NX[i]} y={NY} width={NW} height={NH} rx={14} fill="#FFFFFF" stroke={f >= t0 && (i === 2 || f < [t2, t3, 1e9][i]) ? AMBER : STEEL} strokeWidth={f >= t0 && (i === 2 || f < [t2, t3, 1e9][i]) ? 5 : 2} />
    {icon}<text x={NX[i] + NW / 2} y={NY + NH + 40} textAnchor="middle" style={zh(32, TXT, 900)}>{label}</text></g>);
  const lit = f >= tl, g = lit ? 1 : 0.35;
  const cx = NX[2] + NW / 2;
  const qa = on(f, tl, 6), qs = bounce(f, tl, 12, 0.3);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {node(0, t1, "洗衣機小螢幕", <g><rect x={NX[0] + 38} y={NY + 17} width={140} height={70} rx={6} fill="#2B2F36" /><rect x={NX[0] + 48} y={NY + 27} width={120} height={50} fill="#7FE3A0" />
      {[0, 1, 2, 3].map((j) => <rect key={j} x={NX[0] + 58 + j * 28} y={NY + 35} width={16} height={34} fill="#2B2F36" opacity={0.75} />)}</g>)}
    {node(1, t2, "手機螢幕", <g><rect x={NX[1] + 83} y={NY + 8} width={50} height={88} rx={8} fill="#1D2433" /><rect x={NX[1] + 88} y={NY + 16} width={40} height={70} fill="#5B8DEF" />
      <rect x={NX[1] + 97} y={NY + 40} width={22} height={22} fill="none" stroke={AMBER} strokeWidth={4} /></g>)}
    {node(2, t3, "紅綠藍子像素", <g>{["#FF3B3B", "#2FE36A", "#3B7BFF"].map((c, j) => <rect key={j} x={cx - 54 + j * 38} y={NY + 22} width={30} height={70} rx={4} fill={c} opacity={g} />)}
      {lit ? ["#FF3B3B", "#2FE36A", "#3B7BFF"].map((c, j) => <line key={j} x1={cx - 39 + j * 38} y1={NY + 16} x2={cx - 39 + j * 38} y2={NY + 2} stroke={c} strokeWidth={5} />) : null}</g>)}
    {[0, 1].map((i) => <path key={i} d={`M${NX[i] + NW + 6},${NY + 52} l20,0 m-8,-10 l10,10 l-10,10`} stroke={STEEL} strokeWidth={4} fill="none" opacity={on(f, i ? t3 : t2, 8)} />)}
    {qa > 0 ? <g transform={sc(846, NY + 70, qs)} opacity={qa}><circle cx={846} cy={NY + 70} r={66} fill={AMBER} stroke={DARK} strokeWidth={5} />
      <text x={846} y={NY + 108} textAnchor="middle" style={zh(100, TXT, 900)}>?</text></g> : null}
    <Parts o={o} f={f} y={CT + 236} head="像素拆開" g={["玻璃蓋＋RGB 子像素", "TFT 驅動層＋背板"]} W={W} />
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
