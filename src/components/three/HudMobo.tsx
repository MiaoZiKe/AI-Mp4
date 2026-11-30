// 2026/11/30 tech-mobo：AI 伺服器主機板（系列 3 第 13 集）的 2D 示意卡（overlay `section` 的 kind 以 "mobo-" 開頭，Hud.tsx 轉過來）。共用小零件照 HudCufoil.tsx。
//   mobo-hook 接上集（布和銅升級好 → 越疊越多層？）｜mobo-bld 蓋大樓：芯板＝樓層、膠片＝樓板｜mobo-via 鍍銅孔＝電梯井｜mobo-pin 接腳太多：一層擺不下｜
//   mobo-gnd 接地層＝隔音樓板｜mobo-count 層數對照（估算）｜mobo-back 背鑽：死巷挖掉｜mobo-co 台灣兩家｜mobo-next 下一集晶片設計公司＋留言。
// 公司 LOGO 原檔抓不到，用白底文字名牌＋國旗，100% 不透明。示意，不標溫度、阻抗數字。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { Flag } from "./Brand";

const zh = (px: number, color: string = H.text, w = 800): React.CSSProperties => ({ fontFamily: FONT_ZH, fontSize: px, fill: color, color, fontWeight: w, whiteSpace: "nowrap" });
const onC = (bg: string) => (bg === H.amber ? ((H as any).onAmber ?? H.onAccent) : H.onAccent);
type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const T = (o: Overlay3D, n: string) => ((o as any).t?.[n]?.at ?? o.at) as number;
const CT = CARD_CONTENT_TOP;
const Card: React.FC<{ o: Overlay3D; k: number; W: number; Hh: number; children: React.ReactNode }> = ({ o, k, W, Hh, children }) => (
  <div style={{ position: "absolute", left: o.x ?? L.X, top: o.y ?? 900, width: W, height: Hh, opacity: k, background: H.cardCompare, border: `2px solid ${H.lineSoft}`, boxSizing: "border-box", overflow: "hidden" }}>
    {o.title ? <div style={{ ...zh(CARD_HEAD.px, onC(H.line), 800), ...cardTitleBox(), background: H.line, zIndex: 2 }}>{o.title}</div> : null}
    {o.tag ? <div style={{ position: "absolute", right: 16, top: 14, ...zh(28, H.text2, 600), zIndex: 2 }}>{o.tag}</div> : null}
    {children}
  </div>
);
const on = (f: number, at: number, d = 10) => tween(f, at, d, EASE.enter);
const cl01 = (x: number) => Math.min(1, Math.max(0, x));
// 示意色（材料本身的顏色，不是頻道色票）
const RED = "#E0472F", OK = "#14A38B", BLUE = "#2F7FE0", CU = "#C77B3C", PP = "#E0A43A", PPD = "#B9822A", CORE = "#9C7A3C",
  PCB = "#1E6B4E", PCBD = "#16523B", PAD = "#E0B84E", SI = "#5E6B82", SIG = "#2FB8C8", BLD = "#D7DCE4", WIN = "#7FA6D9", HOLE = "#2A3142";
const Sep: React.FC<{ x: number; y2?: number }> = ({ x, y2 = 316 }) => <line x1={x} y1={CT + 4} x2={x} y2={y2} stroke={H.lineSoft} strokeWidth={3} />;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={0.35 + 0.65 * a}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Cap: React.FC<{ x: number; y: number; t: string; c?: string }> = ({ x, y, t, c = H.text2 }) => <text x={x} y={y} textAnchor="middle" style={zh(24, c, 800)}>{t}</text>;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const ArrV: React.FC<{ x: number; y1: number; y2: number; c: string; w?: number }> = ({ x, y1, y2, c, w = 4 }) => { const d = Math.sign(y2 - y1) || 1; return (
  <g><line x1={x} y1={y1} x2={x} y2={y2 - d * 8} stroke={c} strokeWidth={w} /><path d={`M${x},${y2} L${x - 8},${y2 - d * 14} L${x + 8},${y2 - d * 14} Z`} fill={c} /></g>); };
// 板子剖面：n 層（介電＋銅交錯）；hole＝孔中心 x（有就畫孔與孔壁鍍銅），plate 0–1
const Stack: React.FC<{ x: number; y: number; w: number; n: number; t?: number; hole?: number; plate?: number; stubFrom?: number; stub?: number }> = ({ x, y, w, n, t = 12, hole, plate = 0, stubFrom, stub = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => <g key={i}><rect x={x} y={y + i * t} width={w} height={t - 3} fill={i % 2 ? PP : CORE} /><rect x={x} y={y + i * t + t - 3} width={w} height={3} fill={CU} /></g>)}
    {hole !== undefined ? <g><rect x={hole - 8} y={y} width={16} height={n * t} fill={HOLE} />
      <rect x={hole - 8} y={y} width={4} height={(stubFrom !== undefined ? stubFrom * t : n * t)} fill={CU} opacity={plate} /><rect x={hole + 4} y={y} width={4} height={(stubFrom !== undefined ? stubFrom * t : n * t)} fill={CU} opacity={plate} />
      {stubFrom !== undefined ? <g opacity={plate * stub}><rect x={hole - 8} y={y + stubFrom * t} width={4} height={(n - stubFrom) * t} fill={CU} /><rect x={hole + 4} y={y + stubFrom * t} width={4} height={(n - stubFrom) * t} fill={CU} /></g> : null}</g> : null}
  </g>
);
const FlagBox: React.FC<{ code: string; x: number; y: number; a: number }> = ({ code, x, y, a }) => (
  <g><rect x={x} y={y} width={50} height={36} fill="none" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} /><Flag code={code} h={28} x={x + 4} y={y + 4} asSvg /></g>
);
const NamePlate: React.FC<{ x: number; y: number; w: number; h: number; t: string; a: number; px?: number }> = ({ x, y, w, h, t, a, px = 32 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <text x={x + w / 2} y={y + h / 2 + px * 0.34} textAnchor="middle" style={zh(px, "#1F3A5F", 900)}>{t}</text></g>
);
// 小電路板（綠漆＋走線＋銲墊＋過孔＋晶片）
const MiniPcb: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g><rect x={x} y={y} width={w} height={h} rx={4} fill={PCB} stroke={PCBD} strokeWidth={2} />
    {[0.22, 0.42, 0.62, 0.82].map((r, i) => <path key={i} d={`M${x + 8},${y + h * r} L${x + w * 0.45},${y + h * r} L${x + w * 0.58},${y + h * (r - 0.1)} L${x + w - 10},${y + h * (r - 0.1)}`} fill="none" stroke={PAD} strokeWidth={2.5} />)}
    {[0.22, 0.42, 0.62, 0.82].map((r, i) => <g key={`p${i}`}><circle cx={x + 8} cy={y + h * r} r={4} fill={PAD} /><circle cx={x + w - 10} cy={y + h * (r - 0.1)} r={4.5} fill={PAD} /><circle cx={x + w - 10} cy={y + h * (r - 0.1)} r={1.8} fill={PCBD} /></g>)}
    <rect x={x + w * 0.3} y={y + h * 0.04} width={w * 0.34} height={h * 0.13} fill={SI} /></g>
);
// 小樓：n 層樓（樓板＋窗），lift＝電梯井（0–1）
const Bld: React.FC<{ x: number; y: number; w: number; n: number; fh?: number; lift?: number; car?: number; shaft?: number }> = ({ x, y, w, n, fh = 34, lift = 0, car, shaft }) => (
  <g>{Array.from({ length: n }, (_, i) => { const fy = y - (i + 1) * fh; return (<g key={i}>
      <rect x={x} y={fy} width={w} height={fh - 6} fill={BLD} stroke={SI} strokeWidth={1.5} /><rect x={x - 4} y={fy + fh - 6} width={w + 8} height={6} fill={i % 2 ? PP : CORE} />
      {[0.18, 0.62].map((r) => <rect key={r} x={x + w * r} y={fy + 6} width={w * 0.2} height={fh - 18} fill={WIN} />)}</g>); })}
    {lift > 0 ? <g opacity={lift}><rect x={x + w * 0.42} y={y - n * fh} width={w * 0.16} height={(shaft ?? n) * fh} fill={HOLE} stroke={CU} strokeWidth={3} />
      {car !== undefined ? <rect x={x + w * 0.43} y={y - n * fh + car * (n * fh - 22)} width={w * 0.14} height={20} fill={SIG} /> : null}</g> : null}
  </g>
);

// ── mobo-hook：布和銅升級好 → 主機板越疊越多層？ ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, q = on(f, T(o, "q")), pv = on(f, T(o, "prev")), st = on(f, T(o, "stack"));
  const n = 4 + Math.round(14 * cl01((f - T(o, "q")) / 40));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * pv}><rect x={30} y={CT + 40} width={60} height={14} fill={CU} /><rect x={30} y={CT + 58} width={60} height={40} fill={PP} stroke={PPD} strokeWidth={1.5} /></g>
    <Cap x={60} y={CT + 128} t="布和銅" />
    <text x={108} y={CT + 80} style={zh(34, H.text2, 900)}>→</text>
    <g opacity={0.4 + 0.6 * Math.max(q, st)}><Stack x={150} y={CT + 222 - n * 10} w={150} n={n} t={10} /></g>
    <Cap x={225} y={CT + 252} t={`${n} 層？`} c={H.amber} />
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="主機板為什麼越疊越多層？" c={H.amber} a={q} />
    <Row x={360} y={CT + 128} t="前一集：布和銅升級好" c={CU} a={pv} />
    <Row x={360} y={CT + 200} t="這集：把它們疊起來" c={OK} a={st} />
  </Sv></Card>);
};
// ── mobo-bld：多層板像蓋大樓 ──
const BldC: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, b = on(f, T(o, "bld")), c = on(f, T(o, "core")), p = on(f, T(o, "pp")), pr = on(f, T(o, "press")), one = on(f, T(o, "one"));
  const nf = Math.max(1, Math.min(4, 1 + Math.floor((f - T(o, "bld")) / 6)));
  const gap = 10 * (1 - cl01((f - T(o, "press")) / 14));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * b}><Bld x={30} y={CT + 222} w={110} n={nf} fh={42} /></g>
    <Cap x={85} y={CT + 258} t="大樓" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const isC = i % 2 === 0, yy = CT + 210 - i * (22 + gap); return (<g key={i}>
      <rect x={176} y={yy} width={136} height={isC ? 18 : 12} fill={isC ? CORE : PP} opacity={isC ? 0.4 + 0.6 * c : 0.4 + 0.6 * p} />
      {isC ? <g opacity={0.4 + 0.6 * c}>{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={186 + j * 26} y={yy - 3} width={16} height={3} fill={CU} />)}</g> : null}</g>); })}
    <Cap x={244} y={CT + 258} t={one > 0.5 ? "黏成一塊" : "多層板"} c={one > 0.5 ? OK : H.text2} />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="多層板像蓋大樓" c={H.text2} a={b} />
    <Row x={360} y={CT + 104} t="芯板＝樓層，各有走線" c={CORE} a={c} />
    <Row x={360} y={CT + 160} t="膠片＝樓板，把各層隔開" c={PP} a={p} />
    <Row x={360} y={CT + 216} t="熱壓：黏成一整塊" c={OK} a={Math.max(pr, one)} />
  </Sv></Card>);
};
// ── mobo-via：鍍銅孔＝電梯井 ──
const Via: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, d = on(f, T(o, "drill")), pl = on(f, T(o, "plate")), li = on(f, T(o, "lift")), ri = on(f, T(o, "ride"));
  const car = cl01(((f - T(o, "ride")) % 50) / 40);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * Math.max(d, pl)}><Stack x={30} y={CT + 40} w={130} n={10} t={18} hole={95} plate={pl} /></g>
    <Cap x={95} y={CT + 250} t="鍍銅孔" c={CU} />
    <g opacity={0.35 + 0.65 * li}><Bld x={196} y={CT + 220} w={100} n={5} fh={36} lift={1} car={ri > 0.5 ? car : undefined} /></g>
    <Cap x={246} y={CT + 250} t="電梯井" />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="層和層怎麼連？" c={H.text2} a={d} />
    <Row x={360} y={CT + 104} t="鑽孔，孔壁鍍銅" c={CU} a={pl} />
    <Row x={360} y={CT + 160} t="像大樓的電梯井" c={BLUE} a={li} />
    <Row x={360} y={CT + 216} t="訊號搭電梯換樓層" c={SIG} a={ri} />
  </Sv></Card>);
};
// ── mobo-pin：接腳太多、一層擺不下 ──
const Pin: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pn = on(f, T(o, "pin")), ow = on(f, T(o, "own")), fu = on(f, T(o, "full")), mo = on(f, T(o, "more"));
  const N = 8, p = 22, x0 = 52, y0 = CT + 34, ringOf = (i: number, j: number) => Math.min(i, j, N - 1 - i, N - 1 - j);
  const lay = Math.min(4, Math.floor(cl01((f - T(o, "more")) / 36) * 4) + 1);
  const RC = [OK, BLUE, PP, RED];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {Array.from({ length: N * N }, (_, q) => { const i = q % N, j = Math.floor(q / N), r = ringOf(i, j);
      const routed = r === 0 ? ow : mo > 0.5 ? (r < lay ? 1 : 0) : 0, stuck = fu > 0.5 && routed < 0.5;
      return <circle key={q} cx={x0 + i * p} cy={y0 + j * p} r={7} fill={routed > 0.5 ? RC[r] : stuck ? "#FFFFFF" : PAD} stroke={stuck ? RED : PCBD} strokeWidth={stuck ? 2.5 : 1} opacity={0.4 + 0.6 * pn} />; })}
    <text x={30} y={CT + 222} style={zh(22, H.text2, 800)}>{mo > 0.5 ? `顏色＝第幾層拉出去（${lay} 層）` : fu > 0.5 ? "白圈＝這層拉不出去" : "每顆錫球＝一支接腳"}</text>
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="人工智慧晶片接腳太多" c={PAD} a={pn} />
    <Row x={360} y={CT + 104} t="每條訊號要自己的路" c={OK} a={ow} />
    <Row x={360} y={CT + 160} t="一層擺不下" c={RED} a={fu} />
    <Row x={360} y={CT + 216} t="只好多蓋幾層" c={BLUE} a={mo} />
  </Sv></Card>);
};
// ── mobo-gnd：接地層＝隔音樓板 ──
const Gnd: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fa = on(f, T(o, "fast")), g = on(f, T(o, "gnd")), wl = on(f, T(o, "wall")), bl = on(f, T(o, "block"));
  const amp = 14 * (1 - g), ph = f * 0.5;
  const wave = (y: number, a: number) => `M30,${y} ` + Array.from({ length: 29 }, (_, i) => `L${30 + (i + 1) * 10},${(y + a * Math.sin(ph + i * 1.3) * Math.sin(i * 0.37 + 1)).toFixed(1)}`).join(" ");
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={30} y={CT + 46} width={290} height={8} fill={CU} opacity={0.4 + 0.6 * fa} /><Cap x={175} y={CT + 36} t="快的訊號" />
    {g < 0.95 ? [0, 1, 2].map((r) => <path key={r} d={`M${100 + r * 70},${CT + 60} q 12,22 0,44`} fill="none" stroke={RED} strokeWidth={3} opacity={(1 - g) * 0.8} />) : null}
    <g opacity={g}><rect x={30 + 300 * (1 - g)} y={CT + 112} width={290} height={16} fill={CU} /><text x={175} y={CT + 158} textAnchor="middle" style={zh(22, CU, 900)}>接地層（整片銅）</text></g>
    <path d={wave(CT + 196, amp)} fill="none" stroke={g > 0.5 ? OK : RED} strokeWidth={4} /><Cap x={175} y={CT + 240} t={g > 0.5 ? "隔壁的訊號：平穩" : "隔壁的訊號：被吵到"} c={g > 0.5 ? OK : RED} />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="快的訊號會散出雜訊" c={H.text2} a={fa} />
    <Row x={360} y={CT + 104} t="中間夾整片銅：接地層" c={CU} a={g} />
    <Row x={360} y={CT + 160} t="像隔音樓板" c={BLUE} a={wl} />
    <Row x={360} y={CT + 216} t="擋住隔壁的雜訊" c={OK} a={bl} />
  </Sv></Card>);
};
// ── mobo-count：層數對照（估算） ──
const Count: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nm = on(f, T(o, "norm")), te = on(f, T(o, "ten")), ai = on(f, T(o, "ai")), ma = on(f, T(o, "many"));
  const nA = Math.round(14 * cl01((f - T(o, "norm")) / 24)), nB = Math.round(24 * cl01((f - T(o, "ai")) / 30));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * nm}>{Array.from({ length: nA }, (_, i) => <rect key={i} x={40} y={CT + 222 - i * 8} width={110} height={6} fill={i % 2 ? PP : CU} />)}</g>
    <Cap x={95} y={CT + 258} t="一般" />
    <g opacity={0.4 + 0.6 * ai}>{Array.from({ length: nB }, (_, i) => <rect key={i} x={190} y={CT + 222 - i * 8} width={110} height={6} fill={i % 2 ? PP : CU} />)}</g>
    <Cap x={245} y={CT + 258} t="加速器" c={H.amber} />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="人工智慧加速器底板" c={BLUE} a={ai} />
    <Row x={360} y={CT + 104} t="比一般伺服器板" c={H.text2} a={nm} />
    <Row x={360} y={CT + 160} t="多出一截" c={CU} a={te} />
    <Row x={360} y={CT + 216} t="常見二十多層（估算）" c={H.amber} a={ma} />
  </Sv></Card>);
};
// ── mobo-back：背鑽 ──
const Back: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, lg = on(f, T(o, "long")), dd = on(f, T(o, "dead")), bo = on(f, T(o, "bounce")), bk = on(f, T(o, "back"));
  const stub = 1 - cl01((f - T(o, "back")) / 30), by = CT + 36 + 12 * 14 - 100 * cl01((f - T(o, "back")) / 30);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * lg}><Stack x={30} y={CT + 36} w={180} n={14} t={14} hole={110} plate={1} stubFrom={5} stub={stub} /></g>
    <path d={`M30,${CT + 33} L104,${CT + 33} L104,${CT + 36 + 5 * 14} L210,${CT + 36 + 5 * 14}`} fill="none" stroke={SIG} strokeWidth={4} opacity={lg} />
    <g opacity={Math.max(dd, bo) * stub}><ArrV x={116} y1={CT + 36 + 5 * 14} y2={CT + 36 + 13 * 14} c={RED} w={3} /><ArrV x={126} y1={CT + 36 + 13 * 14} y2={CT + 36 + 6 * 14} c={RED} w={3} /></g>
    <g opacity={bk * (stub > 0.02 ? 1 : 0.5)}><rect x={100} y={by} width={20} height={40} fill="#A9B5C7" /><path d={`M100,${by} L110,${by - 12} L120,${by} Z`} fill="#A9B5C7" /></g>
    <text x={230} y={CT + 120} style={zh(22, RED, 900)} opacity={dd * stub}>死巷</text>
    <text x={226} y={CT + 222} style={zh(22, OK, 900)} opacity={bk}>挖掉</text>
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="電梯井太長，訊號只到中間" c={SIG} a={lg} />
    <Row x={360} y={CT + 104} t="多的那段像死巷" c={RED} a={dd} />
    <Row x={360} y={CT + 160} t="訊號會彈回來" c={RED} a={bo} />
    <Row x={360} y={CT + 216} t="從背面鑽掉（背鑽）" c={OK} a={bk} />
  </Sv></Card>);
};
// ── mobo-co：台灣兩家（念到的順序；不排名） ──
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 392, a1 = on(f, T(o, "gce")), a2 = on(f, T(o, "zdt")), th = on(f, T(o, "th"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <FlagBox code="TW" x={30} y={CT + 40} a={a1} /><NamePlate x={98} y={CT + 34} w={240} h={52} t="金像電" a={a1} />
    <text x={360} y={CT + 72} style={zh(30, H.text2, 800)} opacity={0.4 + 0.6 * a1}>伺服器與交換器的高層數板</text>
    <FlagBox code="TW" x={30} y={CT + 150} a={a2} /><NamePlate x={98} y={CT + 144} w={240} h={52} t="臻鼎" a={a2} />
    <text x={360} y={CT + 182} style={zh(30, H.text2, 800)} opacity={0.4 + 0.6 * a2}>高層數板，在泰國蓋廠擴產</text>
    <FlagBox code="TH" x={360} y={CT + 214} a={th} /><text x={424} y={CT + 242} style={zh(26, H.text2, 800)} opacity={0.4 + 0.6 * th}>泰國新廠（公司說法）</text>
  </Sv></Card>);
};
// ── mobo-next：板子做好 → 下一集晶片設計公司＋留言 ──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, dn = on(f, T(o, "done")), nx = on(f, T(o, "next")), de = on(f, T(o, "des")), tw = on(f, T(o, "tw")), kw = on(f, T(o, "kw"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * dn}><MiniPcb x={30} y={CT + 40} w={130} h={100} /></g><Cap x={95} y={CT + 172} t="主機板" />
    <g opacity={0.4 + 0.6 * de}><rect x={196} y={CT + 40} width={110} height={100} fill={SI} stroke={H.text2} strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={206 + (i % 3) * 32} y={CT + 50 + Math.floor(i / 3) * 34} width={26} height={28} fill={i < 3 ? BLUE : OK} />)}
      <rect x={206} y={CT + 120} width={90} height={12} fill={PP} /></g><Cap x={251} y={CT + 172} t="晶片設計" />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="板子做好，晶片才有地方放" c={OK} a={dn} />
    <Row x={360} y={CT + 104} t="下一集開新系列" c={H.text2} a={nx} />
    <Row x={360} y={CT + 160} t="晶片設計公司有哪幾類" c={BLUE} a={Math.max(de, tw)} />
    <Row x={360} y={CT + 216} t="留言「主機板」拿資料" c={H.amber} a={kw} />
  </Sv></Card>);
};

export const MoboSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "mobo-hook": Hook, "mobo-bld": BldC, "mobo-via": Via, "mobo-pin": Pin, "mobo-gnd": Gnd, "mobo-count": Count, "mobo-back": Back, "mobo-co": Co, "mobo-next": Next };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
