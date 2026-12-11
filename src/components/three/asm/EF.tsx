// 2026/12/11 tech-asm 段 E＋F（s9–s12）的 2D 卡（只准改本檔）。kind 一律 as-ef-*，在下方 EF 表登記。共用小工具從 ./common 取（不改 common.tsx、HudTypeAsm.tsx）。
// as-ef-use（s9）：左＝環繞式閘極剖面小圖（三片通道，t.gaa 起膜一圈一圈包上去，最多 5 圈）、右＝記憶體深孔小圖（t.hole 起口、壁、底同時長一層，最多 5 層）；
//   t.stack 起下排「一層一層」＋三個量尺（口／壁／底）一樣長打勾＝處處一樣厚。不寫數字。
// as-ef-co（s10）：公司卡（第 40 條、#146）：ASM 官方 LOGO（public/logos/asm.svg，Commons 原檔，Brand.tsx 已登記，不改色不變淡）
//   t.asm 前 2 幀從右滑入（6 幀，只位移不淡入）＋荷蘭國旗（Brand.tsx FLAGS 程式繪製）；t.ald「單片式原子層沉積」亮；t.half「市占 >55%」亮＋「（公司說法，2025）」；
//   右邊台灣地圖（Brand.tsx twPath 真實輪廓），t.tw 起據點林口→新竹→台中→台南→高雄每 6 幀亮一個，標「台灣據點：ASM 官網新聞、科技新報」。出處（卡片右上）＝ASM 2025 投資人日簡報（公司自行估計）（12-12 r1 更正）。
// as-ef-q2（A 版 s11，12-12 主控核准）：晶片做好了（t.chip）→ 螢幕上的小點一列列亮（t.dots）→ 大問號「誰叫它們亮？」虛線指向面板底邊小晶片（t.who）。
// as-ef-q（B 版 s11）：源瓶（加熱保溫套）→保溫管路（橙色細粒子一路流）→反應腔；t.gas「噴進去的氣體」亮、t.who 源瓶上方大問號彈出＋「誰做的？」。
// as-ef-chat（s12，照 MCU mc-ef-chat）：留言框打「ASM」（每字 4 幀、游標閃）→打完彈跳→t.send 送出（紙飛機亮）→「完整解說已傳給你 ✓」；
//   A 版（有 t.next）：t.next「下一集：驅動晶片」橫條、t.drv 彈跳；B 版（有 t.ask）：t.ask「想看氣體從哪來？」橫條、t.tell 彈跳＋「留言告訴我」。
import React from "react";
import { Card, Sv, on, CT, zh, DARK, NAVY, AMBER, TEAL, ABLUE, DAMBER, ease, type P } from "./common";
import { LogoSvg, Flag, twPath, twPt, logoW } from "../Brand";

const STEEL = "#8E9BB0", TXT = "#1F2A3D", OKG = "#2FBF71", SI = "#7D8CA6", FA = "#F2B632", FB = "#FFD98A", GAS = "#FF9F43", JACK = "#D9482E";
const tt = (o: any, n: string) => (o?.t?.[n]?.at as number | undefined) ?? 1e9;
const bounce = (f: number, t: number, d = 10, a = 0.25) => 1 + a * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - t) / d)));
const sc = (cx: number, cy: number, s: number) => `translate(${cx} ${cy}) scale(${s.toFixed(3)}) translate(${-cx} ${-cy})`;
const Pill: React.FC<{ x: number; y: number; w: number; t: string; lit: boolean; px?: number }> = ({ x, y, w, t, lit, px = 32 }) => (<g>
  <rect x={x} y={y} width={w} height={52} rx={26} fill={lit ? "#FFF4DC" : "#FFFFFF"} stroke={lit ? AMBER : STEEL} strokeWidth={lit ? 5 : 2} />
  <text x={x + w / 2} y={y + 37} textAnchor="middle" style={zh(px, lit ? TXT : STEEL, 900)}>{t}</text></g>);
const Tick: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (a <= 0 ? null : <g opacity={a}><circle cx={x} cy={y} r={16} fill={OKG} /><path d={`M${x - 8},${y} l5,6 l11,-12`} fill="none" stroke="#FFFFFF" strokeWidth={4} /></g>);

// ── s9 用途：環繞式閘極＋記憶體深孔 ──
const Use: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tg = tt(o, "gaa"), th = tt(o, "hole"), ts = tt(o, "stack");
  const nG = Math.max(0, Math.min(5, Math.floor((f - tg - 2) / 7) + 1)), nH = Math.max(0, Math.min(5, Math.floor((f - th - 2) / 7) + 1));
  const lt = 5;   // 每層 5px
  // 左：環繞式閘極（中心 x 230）
  const gx = 140, chY = [CT + 26, CT + 76, CT + 126], cw = 150, ch = 18, lg = 3;
  const ring = (i: number, y: number) => <rect key={`${i}-${y}`} x={gx - cw / 2 - (i + 0.5) * lg} y={y - (i + 0.5) * lg} width={cw + (2 * i + 1) * lg} height={ch + (2 * i + 1) * lg} rx={2 + i * lg}
    fill="none" stroke={i % 2 ? FB : FA} strokeWidth={lg} />;
  // 右：深孔（孔中心 x 700，孔寬 70，上緣 CT+30，底 CT+178）
  const hx = 770, hw = 70, top = CT + 24, bot = CT + 160, rh = (bot - top) / 6;
  const liner = (i: number) => { const a = i * lt + lt / 2; return <path key={i} d={`M${hx - 150},${top - a} L${hx - hw / 2 + a},${top - a} L${hx - hw / 2 + a},${bot - a} L${hx + hw / 2 - a},${bot - a} L${hx + hw / 2 - a},${top - a} L${hx + 150},${top - a}`}
    fill="none" stroke={i % 2 ? FB : FA} strokeWidth={lt} strokeLinejoin="miter" />; };
  const sa = on(f, ts, 8);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {/* 左：GAA 小圖 */}
    <rect x={gx - 120} y={CT + 166} width={240} height={20} fill={SI} />
    {chY.map((y) => Array.from({ length: nG }, (_, i) => ring(i, y)))}
    {chY.map((y) => <rect key={y} x={gx - cw / 2} y={y} width={cw} height={ch} fill={SI} />)}
    <text x={gx + 128} y={CT + 70} style={zh(32, TXT, 900)}>環繞式</text><text x={gx + 128} y={CT + 108} style={zh(32, TXT, 900)}>閘極</text>
    <text x={gx + 128} y={CT + 146} style={zh(28, nG > 0 ? DAMBER : STEEL, 900)}>四面包住</text>
    {/* 右：深孔小圖（孔壁＝氧化／氮化交錯） */}
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={hx - 150} y={top + i * rh} width={150 - hw / 2} height={rh} fill={i % 2 ? "#C9D1DC" : "#F1F4F8"} />
      <rect x={hx + hw / 2} y={top + i * rh} width={150 - hw / 2} height={rh} fill={i % 2 ? "#C9D1DC" : "#F1F4F8"} /></g>)}
    <rect x={hx - 150} y={bot} width={300} height={20} fill={SI} />
    <rect x={hx - 150} y={top} width={300} height={bot - top + 20} fill="none" stroke={STEEL} strokeWidth={2} />
    {Array.from({ length: nH }, (_, i) => liner(i))}
    <text x={hx - 300} y={CT + 70} style={zh(32, TXT, 900)}>記憶體</text><text x={hx - 300} y={CT + 108} style={zh(32, TXT, 900)}>深孔</text>
    <text x={hx - 300} y={CT + 146} style={zh(28, nH > 0 ? DAMBER : STEEL, 900)}>處處同厚</text>
    {/* 下排：一層一層＋口／壁／底量尺一樣長 */}
    <g opacity={sa}>
      <rect x={24} y={CT + 190} width={W - 48} height={36} rx={18} fill="#FFF4DC" stroke={AMBER} strokeWidth={3} />
      <text x={48} y={CT + 219} style={zh(28, TXT, 900)}>一層一層疊</text>
      {["口", "壁", "底"].map((t, i) => { const x0 = 330 + i * 200, a = on(f, ts + 6 + 6 * i, 6); return (<g key={t} opacity={0.4 + 0.6 * a}>
        <text x={x0} y={CT + 219} style={zh(28, TXT, 900)}>{t}</text>
        <line x1={x0 + 40} y1={CT + 208} x2={x0 + 40 + 70 * a} y2={CT + 208} stroke={DAMBER} strokeWidth={8} />
        <Tick x={x0 + 140} y={CT + 208} a={on(f, ts + 12 + 6 * i, 6)} /></g>); })}
    </g>
  </Sv></Card>);
};

// ── s10 公司卡：LOGO＋荷蘭國旗＋市占（公司說法）＋台灣據點 ──
const SITES: [string, number, number, number][] = [   // 名、經度、緯度、標籤 y 偏移
  ["林口", 121.38, 25.08, 52], ["新竹", 121.0, 24.83, 100], ["台中", 120.65, 24.15, 148], ["台南", 120.27, 23.1, 206], ["高雄", 120.3, 22.63, 254]];
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 364, ta = tt(o, "asm") - 2, tl = tt(o, "ald"), th = tt(o, "half"), tw = tt(o, "tw");
  const lx = 24, ly = CT + 8, lw = 330, lh = 112, gh = 70, gw = logoW("asm", gh);
  const u = ease((f - ta) / 6), dx = Math.round(120 * (1 - u));
  // 台灣地圖：左上 (ox, oy)、每度 k px（緯度 25.3→21.9 共 3.4 度）
  const ox = 640, oy = CT + 4, kk = 80;
  const halfLit = f >= th;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {f < ta ? <rect x={lx} y={ly} width={lw} height={lh} rx={14} fill="none" stroke={STEEL} strokeWidth={2} strokeDasharray="12 10" />
      : <g transform={`translate(${dx} 0)`}>
        <rect x={lx} y={ly} width={lw} height={lh} rx={14} fill="#FFFFFF" stroke={AMBER} strokeWidth={7} />
        <LogoSvg id="asm" x={lx + (lw - gw) / 2} y={ly + (lh - gh) / 2} h={gh} /></g>}
    {f >= ta ? <g opacity={on(f, ta + 4, 8)}><Flag code="NL" h={56} x={378} y={ly + 10} asSvg /><text x={378} y={ly + 104} style={zh(30, TXT, 900)}>荷蘭</text></g> : null}
    <Pill x={24} y={CT + 126} w={330} t="單片式原子層沉積" lit={f >= tl} />
    <g opacity={0.35 + 0.65 * on(f, th, 8)} transform={sc(190, CT + 216, halfLit ? bounce(f, th, 12, 0.08) : 1)}>
      <text x={24} y={CT + 232} style={zh(46, halfLit ? DAMBER : STEEL, 900)}>市占 &gt;55%</text>
    </g>
    <text x={274} y={CT + 232} style={zh(30, halfLit ? TXT : STEEL, 900)}>（公司說法，2025）</text>
    {/* 台灣據點 */}
    <path d={twPath(ox, oy, kk)} fill="#E7F3EC" stroke={TEAL} strokeWidth={3} strokeLinejoin="round" opacity={0.5 + 0.5 * on(f, tw - 4, 8)} />
    {SITES.map(([n, lon, lat, dy], i) => {
      const [px, py] = twPt(lon, lat, ox, oy, kk), t0 = tw + 6 * i, lit = f >= t0, ly2 = CT + dy, s = lit ? bounce(f, t0, 10, 0.4) : 1;
      return (<g key={n}>
        <line x1={px} y1={py} x2={790} y2={ly2 - 10} stroke={lit ? AMBER : "#C3CAD4"} strokeWidth={2} />
        <circle cx={px} cy={py} r={9 * s} fill={lit ? AMBER : "#C3CAD4"} stroke={DARK} strokeWidth={2} />
        <text x={798} y={ly2} style={zh(30, lit ? TXT : "#C3CAD4", 900)}>{n}</text></g>);
    })}
    <text x={24} y={CT + 278} style={zh(26, STEEL, 800)} opacity={on(f, tw, 8)}>台灣據點：ASM 官網新聞、科技新報</text>
  </Sv></Card>);
};

// ── s11 懸念：源瓶 → 保溫管路 → 反應腔；大問號 ──
const Q: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tg = tt(o, "gas"), tw = tt(o, "who");
  const bx = 120, by = CT + 34, bw = 110, bh = 126, py = CT + 24, cx0 = 640, cw = 200;
  const path: [number, number][] = [[bx + bw / 2 + 25, by], [bx + bw / 2 + 25, py], [cx0 + 60, py], [cx0 + 60, CT + 60]];
  const seg = path.slice(1).map((q, i) => Math.hypot(q[0] - path[i][0], q[1] - path[i][1])), tot = seg.reduce((a, b) => a + b, 0);
  const at = (uu: number): [number, number] => { let d = uu * tot, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const p0 = path[i], p1 = path[i + 1], r = Math.min(1, d / seg[i]); return [p0[0] + (p1[0] - p0[0]) * r, p0[1] + (p1[1] - p0[1]) * r]; };
  const gl = f >= tg, qa = on(f, tw, 6), qs = bounce(f, tw, 12, 0.3);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {/* 源瓶＋加熱保溫套（帶狀） */}
    <rect x={bx} y={by} width={bw} height={bh} rx={18} fill="#E9EEF4" stroke={STEEL} strokeWidth={3} />
    <rect x={bx + 6} y={by + 64} width={bw - 12} height={bh - 70} rx={10} fill="#9FD3F0" opacity={0.7} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={bx - 6} y={by + 12 + i * 28} width={bw + 12} height={16} rx={5} fill={JACK} />)}
    <rect x={bx + bw / 2 - 40} y={by - 22} width={80} height={22} fill={STEEL} />
    <text x={bx + bw / 2} y={by + bh + 34} textAnchor="middle" style={zh(28, TXT, 900)}>源瓶（保溫套）</text>
    {/* 管路＋細粒子 */}
    <polyline points={path.map((q) => q.join(",")).join(" ")} fill="none" stroke={gl ? GAS : "#C3CAD4"} strokeWidth={gl ? 14 : 12} strokeLinejoin="round" opacity={0.55} />
    {Array.from({ length: 14 }, (_, i) => { const [x, y] = at((((f * 0.012 + i / 14) % 1) + 1) % 1); return <circle key={i} cx={x} cy={y} r={5} fill={GAS} stroke={DARK} strokeWidth={1.5} />; })}
    {/* 反應腔 */}
    <rect x={cx0} y={CT + 60} width={cw} height={100} rx={10} fill="#F3F5F8" stroke={DARK} strokeWidth={3} />
    <rect x={cx0 + 30} y={CT + 128} width={cw - 60} height={12} fill={SI} />
    <text x={cx0 + cw / 2} y={CT + 194} textAnchor="middle" style={zh(28, TXT, 900)}>反應腔</text>
    <g opacity={on(f, tg, 8)}><rect x={300} y={CT + 70} width={300} height={52} rx={26} fill="#FFF4DC" stroke={AMBER} strokeWidth={4} />
      <text x={450} y={CT + 107} textAnchor="middle" style={zh(32, TXT, 900)}>噴進去的氣體</text></g>
    {qa > 0 ? <g opacity={qa}>
      <g transform={sc(560, CT + 168, qs)}><circle cx={560} cy={CT + 168} r={44} fill={AMBER} stroke={DARK} strokeWidth={4} />
        <text x={560} y={CT + 196} textAnchor="middle" style={zh(76, TXT, 900)}>?</text></g>
      <text x={300} y={CT + 186} style={zh(36, DAMBER, 900)}>誰做的？</text></g> : null}
  </Sv></Card>);
};

// ── A 版 s11 懸念（12-12 主控核准）：晶片做好了 → 螢幕上的小點（一列列亮）→ 大問號「誰叫它們亮？」指向面板底邊的小晶片 ──
const Q2: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tc = tt(o, "chip"), td = tt(o, "dots"), tw = tt(o, "who");
  const NY = CT + 8, NH = 132;
  // 左：晶圓（一格格晶片亮）
  const wx = 120, wy = NY + NH / 2, wa = on(f, tc - 2, 8);
  // 中：螢幕 6×4 像素，dots 起一列一列亮（每列 6 幀），dots+48 全亮
  const sx = 330, sw = 300, sy = NY, sh = 116;
  const rowLit = (r: number) => f >= td + 48 || (f >= td && Math.floor((f - td) / 6) % 4 === r);
  const qa = on(f, tw, 6), qs = bounce(f, tw, 12, 0.3);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <circle cx={wx} cy={wy} r={58} fill="#C9D1DC" stroke={STEEL} strokeWidth={3} />
    {[-1, 0, 1].map((i) => [-1, 0, 1].map((j) => <rect key={`${i}${j}`} x={wx + i * 32 - 13} y={wy + j * 32 - 13} width={26} height={26} fill={f >= tc - 2 ? FA : "#E9EEF4"} opacity={0.4 + 0.6 * wa} />))}
    <text x={wx} y={NY + NH + 40} textAnchor="middle" style={zh(30, f >= tc ? TXT : STEEL, 900)}>晶片做好了</text>
    <path d={`M${wx + 74},${wy} l40,0 m-12,-12 l12,12 l-12,12`} stroke={STEEL} strokeWidth={4} fill="none" opacity={on(f, td - 4, 8)} />
    <rect x={sx} y={sy} width={sw} height={sh} rx={8} fill="#1D2433" stroke={DARK} strokeWidth={3} />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => ["#FF3B3B", "#2FE36A", "#3B7BFF"].map((col, kk) =>
      <rect key={`${r}${c}${kk}`} x={sx + 18 + c * 46 + kk * 12} y={sy + 10 + r * 26} width={9} height={18} fill={col} opacity={rowLit(r) ? 1 : 0.22} />)))}
    {/* 面板底邊的小晶片（驅動晶片，名字留到下一集） */}
    <rect x={sx + sw / 2 - 34} y={sy + sh} width={68} height={14} fill="#E8B84A" />
    <rect x={sx + sw / 2 - 26} y={sy + sh + 2} width={52} height={10} fill={f >= tw && Math.floor((f - tw) / 8) % 2 === 0 ? AMBER : DARK} />
    <text x={sx + sw / 2} y={NY + NH + 40} textAnchor="middle" style={zh(30, f >= td ? TXT : STEEL, 900)}>螢幕上的小點</text>
    {qa > 0 ? <g opacity={qa}>
      <path d={`M${sx + sw / 2 + 40},${sy + sh + 8} Q${sx + sw + 60},${sy + sh + 20} ${sx + sw + 104},${NY + 96}`} stroke={DAMBER} strokeWidth={4} fill="none" strokeDasharray="8 6" />
      <g transform={sc(780, NY + 56, qs)}><circle cx={780} cy={NY + 56} r={52} fill={AMBER} stroke={DARK} strokeWidth={4} />
        <text x={780} y={NY + 88} textAnchor="middle" style={zh(84, TXT, 900)}>?</text></g>
      <text x={780} y={NY + NH + 40} textAnchor="middle" style={zh(32, DAMBER, 900)}>誰叫它們亮？</text></g> : null}
  </Sv></Card>);
};

// ── s12 留言＋下一集（A）／邀留言（B）（照 MCU mc-ef-chat）──
const Chat: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, isB = (o as any).t?.ask !== undefined;
  const KW = "ASM", t0 = tt(o, "kw"), nT = Math.max(0, Math.min(KW.length, Math.ceil((f - t0 + 1) / 4))), typed = f >= t0 ? KW.slice(0, nT) : "", tDone = t0 + 4 * KW.length;
  const tS = tt(o, "send"), tN = isB ? tt(o, "ask") : tt(o, "next"), tD = isB ? tt(o, "tell") : tt(o, "drv");
  const kb = Math.max(bounce(f, tDone, 10, 0.28), bounce(f, tS, 10, 0.18)), sd = on(f, tS, 8), rp = on(f, tS + 8, 8), nx = on(f, tN, 8), mp = bounce(f, tD, 12, 0.1);
  const sx = Math.round(-24 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - tS) / 8))));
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
      <rect x={40} y={CT + 160} width={872} height={62} rx={18} fill={isB ? TEAL : NAVY} stroke={DARK} strokeWidth={3} />
      <text x={476} y={CT + 204} textAnchor="middle" style={zh(40, "#FFFFFF", 900)}>{isB ? "想看氣體從哪來？留言告訴我" : "下一集：驅動晶片"}</text></g>
  </Sv></Card>);
};

export const EF: Record<string, React.FC<P>> = { "as-ef-use": Use, "as-ef-co": Co, "as-ef-q": Q, "as-ef-q2": Q2, "as-ef-chat": Chat };
