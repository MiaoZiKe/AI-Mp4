// 2026/12/06 tech-ic-pd：IC 上游系列第 5 集「把藍圖排成電路圖：擺位置、拉線（實體設計）」的 2D 示意卡（overlay `section` 的 kind 以 "ip-" 開頭，Hud.tsx 轉過來）。寫法照 HudIcVerify.tsx。
//   ip-hook 文字藍圖→電路圖｜ip-parts 文字→標準小元件→擺位置、拉線｜ip-city 都市規劃（地、房子、路）｜ip-trade 線太長遲到、太擠發燙｜ip-loop 反覆調整、越大越久｜ip-eda 手畫劃掉、設計軟體｜ip-end 排好→總驗收＋留言「晶片排線」。
// 畫面不放公司名稱與 LOGO、不放數字；字級一律 ≥32px（zh() 下限）；元素之間留縫、不重疊。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";

const zh = (px: number, color: string = H.text, w = 800): React.CSSProperties => ({ fontFamily: FONT_ZH, fontSize: Math.max(px, 32), fill: color, color, fontWeight: w, whiteSpace: "nowrap" });
const onC = (bg: string) => (bg === H.amber ? ((H as any).onAmber ?? H.onAccent) : H.onAccent);
type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const T = (o: Overlay3D, n: string) => ((o as any).t?.[n]?.at ?? o.at) as number;
const CT = CARD_CONTENT_TOP;
const Card: React.FC<{ o: Overlay3D; k: number; W: number; Hh: number; children: React.ReactNode }> = ({ o, k, W, Hh, children }) => (
  <div style={{ position: "absolute", left: o.x ?? L.X, top: o.y ?? 900, width: W, height: Hh, opacity: k, background: H.cardCompare, border: `2px solid ${H.lineSoft}`, boxSizing: "border-box", overflow: "hidden" }}>
    {o.title ? <div style={{ ...zh(CARD_HEAD.px, onC(H.line), 800), ...cardTitleBox(), background: H.line, zIndex: 2 }}>{o.title}</div> : null}
    {o.tag ? <div style={{ position: "absolute", right: 0, top: 0, padding: "8px 16px", ...zh(30, onC(H.amber), 900), background: H.amber, zIndex: 2 }}>{o.tag}</div> : null}
    {children}
  </div>
);
const on = (f: number, at: number, d = 10) => tween(f, at, d, EASE.enter);
const grow = (f: number, at: number, d = 24) => tween(f, at, d, EASE.move);
const BLUE = "#2F7FE0", RED = "#D9484D", GREEN = "#2FBF71", STEEL = "#8E9BB0", DARK = "#2B2F36", NAVY = "#2E3A55", CORAL = "#E8613C", BPP = "#DCEBFF", CU = "#E39A5C", PAPER = "#FFFDF7";
const SQ = ["#2F6FD6", "#E8B21A", "#D9484D", "#1FA39A"];
const al = (a: number) => 0.55 + 0.45 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => (
  <g><line x1={x1} y1={y} x2={x2 - 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - 14},${y - 8} L${x2 - 14},${y + 8} Z`} fill={c} /></g>);
const Lbl: React.FC<{ x: number; y: number; t: string; a: number; px?: number; c?: string; anchor?: "start" | "middle" }> = ({ x, y, t, a, px = 32, c = H.text, anchor = "start" }) => <text x={x} y={y} textAnchor={anchor} style={zh(px, c, 900)} opacity={al(a)}>{t}</text>;
const Pill: React.FC<{ x: number; y: number; w: number; t: string; a: number; px?: number }> = ({ x, y, w, t, a, px = 34 }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={62} fill={a > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={a > 0.5 ? H.amber : STEEL} strokeWidth={a > 0.5 ? 4 : 2} />
  <text x={x + w / 2} y={y + 44} textAnchor="middle" style={zh(px, H.text, 900)}>{t}</text></g>);
const Check: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (a > 0.01 ? <g opacity={a} transform={`translate(${x},${y}) scale(${0.7 + 0.3 * a})`}><circle r={20} fill={GREEN} /><path d="M-9,0 L-3,7 L10,-8" fill="none" stroke="#FFFFFF" strokeWidth={5} /></g> : null);
// 文字稿小圖：藍底紙＋文字行
const TextSheet: React.FC<{ x: number; y: number; w: number; h: number; a?: number }> = ({ x, y, w, h, a = 1 }) => (<g transform={`translate(${x},${y})`} opacity={a}>
  <rect width={w} height={h} fill={BPP} stroke={BLUE} strokeWidth={3} strokeDasharray="9 6" />
  {Array.from({ length: Math.floor((h - 24) / 22) }, (_, r) => <line key={r} x1={14} x2={14 + (w - 28) * (0.45 + 0.5 * (((r * 37) % 11) / 11))} y1={22 + r * 22} y2={22 + r * 22} stroke={BLUE} strokeWidth={4} />)}</g>);
// 電路圖小圖：深底、銅線、小元件
const Circuit: React.FC<{ x: number; y: number; w: number; h: number; a?: number }> = ({ x, y, w, h, a = 1 }) => (<g transform={`translate(${x},${y})`} opacity={a}>
  <rect width={w} height={h} fill="#1D2433" stroke={DARK} strokeWidth={3} />
  <path d={`M16,${h * 0.28} H${w - 16} M${w * 0.3},${h * 0.28} V${h - 20} M${w * 0.3},${h * 0.62} H${w * 0.78} V${h * 0.38}`} fill="none" stroke={CU} strokeWidth={5} />
  {[[0.5, 0.12], [0.6, 0.72], [0.12, 0.7]].map(([u, v], i) => <rect key={i} x={w * u} y={h * v} width={w * 0.14} height={h * 0.14} fill={SQ[i]} stroke="#FFFFFF" strokeWidth={1.5} />)}</g>);

// ── ip-hook：文字藍圖 → 電路圖 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bp = on(f, T(o, "bp")), tx = on(f, T(o, "text")), hw = grow(f, T(o, "how"), 20);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <TextSheet x={40} y={CT + 12} w={260} h={190} a={al(bp)} /><Lbl x={170} y={CT + 246} t="文字藍圖" a={tx} anchor="middle" />
    <Arr x1={320} y={CT + 106} x2={480} c={BLUE} w={6} />
    <text x={400} y={CT + 80} textAnchor="middle" style={zh(60, H.amber, 900)} opacity={al(hw)}>？</text>
    <Circuit x={500} y={CT + 12} w={260} h={190} a={al(hw)} /><Lbl x={630} y={CT + 246} t="電路圖" a={hw} anchor="middle" />
    <Pill x={790} y={CT + 70} w={140} t="實體設計" a={hw} px={32} />
  </Sv></Card>);
};
// ── ip-parts：文字 → 標準小元件 → 擺位置、拉線 ──
const Parts: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sf = on(f, T(o, "soft")), ce = grow(f, T(o, "cell"), 24), pl = on(f, T(o, "place")), wr = on(f, T(o, "wire"));
  const cells = Array.from({ length: 12 }, (_, i) => ({ c: SQ[(i * 5) % 4], x: 330 + (i % 4) * 56, y: CT + 20 + Math.floor(i / 4) * 56, a: Math.min(1, Math.max(0, ce * 12 - i)) }));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <TextSheet x={30} y={CT + 12} w={210} h={170} a={al(sf)} /><Lbl x={135} y={CT + 226} t="文字" a={sf} anchor="middle" />
    <Arr x1={250} y={CT + 96} x2={310} c={BLUE} />
    {cells.map((c, i) => <rect key={i} x={c.x} y={c.y} width={44} height={44} fill={c.c} stroke={DARK} strokeWidth={2} opacity={c.a} />)}
    <Lbl x={440} y={CT + 226} t="標準小元件" a={ce} anchor="middle" />
    <Pill x={620} y={CT + 14} w={310} t="擺在哪裡" a={pl} />
    <Pill x={620} y={CT + 100} w={310} t="線怎麼拉" a={wr} />
    <Lbl x={775} y={CT + 226} t="都由軟體決定" a={wr} px={32} anchor="middle" />
  </Sv></Card>);
};
// ── ip-city：都市規劃（地、房子、路）──
const City: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ct = on(f, T(o, "city")), ld = on(f, T(o, "land")), hs = grow(f, T(o, "house"), 40), rd = grow(f, T(o, "road"), 24);
  const hx = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={40} y={CT + 10} width={420} height={216} fill="#DDE6D0" stroke={DARK} strokeWidth={3} opacity={al(ld)} />
    {hx.map(([c, r], i) => <rect key={i} x={64 + c * 98} y={CT + 30 + r * 100} width={72} height={64} fill={SQ[i % 4]} stroke={DARK} strokeWidth={2} opacity={Math.min(1, Math.max(0, hs * 9 - i))} />)}
    <g opacity={rd}><line x1={52} x2={448} y1={CT + 110} y2={CT + 110} stroke="#5F6B80" strokeWidth={8} strokeDasharray="14 8" /></g>
    <Lbl x={250} y={CT + 246} t="一小塊地" a={ld} anchor="middle" />
    <Pill x={520} y={CT + 16} w={400} t="像都市規劃" a={ct} />
    <Pill x={520} y={CT + 100} w={400} t="房子：塞進去" a={hs} />
    <Pill x={520} y={CT + 184} w={400} t="道路：拉好" a={rd} />
  </Sv></Card>);
};
// ── ip-trade：線太長遲到、太擠發燙 ──
const Trade: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, lr = on(f, T(o, "longroad")), lt = on(f, T(o, "late")), wi = on(f, T(o, "wire")), ck = on(f, T(o, "clk")), cr = on(f, T(o, "crowd")), ho = on(f, T(o, "hot")), cp = on(f, T(o, "chip")), bn = on(f, T(o, "burn"));
  const run = lr > 0 ? Math.min(1, (f - T(o, "longroad")) / 70) : 0;
  const pulse = 0.5 + 0.5 * Math.sin(f / 4);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(lr)}><path d={`M40,${CT + 40} H220 V${CT + 130} H60 V${CT + 190} H420`} fill="none" stroke="#5F6B80" strokeWidth={8} />
      <rect x={30 + run * 140} y={CT + 22} width={32} height={32} fill={BLUE} stroke={DARK} strokeWidth={2} opacity={run < 0.99 ? 1 : 0} /></g>
    <circle cx={440} cy={CT + 190} r={22} fill={lt > 0.5 ? RED : "#C9CFD8"} stroke={DARK} strokeWidth={2} opacity={al(lt)} />
    <Lbl x={30} y={CT + 244} t="線太長：訊號遲到" a={Math.max(wi, ck)} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={560 + (i % 2) * 70 + (1 - cr) * (i % 2 ? 60 : -60)} y={CT + 20 + Math.floor(i / 2) * 70} width={60} height={60} fill={cp > 0.5 ? "#F0803C" : SQ[i]} stroke={DARK} strokeWidth={2} opacity={al(cr)} />)}
    {ho > 0.01 ? <circle cx={625} cy={CT + 85} r={95 + 8 * pulse} fill={RED} opacity={0.22 * ho} /> : null}
    <Lbl x={560} y={CT + 244} t="元件太擠：發燙" a={Math.max(bn, cp)} />
  </Sv></Card>);
};
// ── ip-loop：反覆調整、晶片越大調得越久 ──
const Loop: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, tu = on(f, T(o, "tune")), mv = on(f, T(o, "move")), bg = grow(f, T(o, "big"), 20), lg = on(f, T(o, "long"));
  const spin = f >= T(o, "tune") ? (f - T(o, "tune")) * 6 : 0;
  const rounds = (n: number, x0: number, y: number, a: number) => Array.from({ length: n }, (_, i) => <circle key={i} cx={x0 + i * 38} cy={y} r={13} fill={a * 8 > i ? BLUE : "#C9CFD8"} stroke={DARK} strokeWidth={2} />);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(tu)}><g transform={`translate(110,${CT + 100}) rotate(${spin})`}><path d="M0,-58 A58,58 0 1 1 -50,29" fill="none" stroke={BLUE} strokeWidth={10} /><path d="M-64,16 L-50,46 L-28,20 Z" fill={BLUE} /></g></g>
    <Lbl x={110} y={CT + 226} t="反覆調整" a={tu} anchor="middle" />
    <rect x={250} y={CT + 40} width={150} height={130} fill="#9FB0CE" stroke={DARK} strokeWidth={3} opacity={al(mv)} />
    {[0, 1, 2].map((i) => <rect key={i} x={266 + i * 40 + (mv > 0 ? 6 * Math.sin((f + i * 7) / 5) : 0)} y={CT + 60 + (i % 2) * 50} width={30} height={30} fill={SQ[i]} stroke={DARK} strokeWidth={2} opacity={al(mv)} />)}
    <Lbl x={325} y={CT + 226} t="小晶片" a={mv} anchor="middle" />
    <rect x={440} y={CT + 14} width={160 + 120 * bg} height={170} fill="#9FB0CE" stroke={DARK} strokeWidth={3} opacity={al(bg)} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={456 + (i % 4) * 66} y={CT + 30 + Math.floor(i / 4) * 70} width={32} height={32} fill={SQ[i % 4]} stroke={DARK} strokeWidth={2} opacity={bg > 0.9 ? 1 : 0} />)}
    <Lbl x={520} y={CT + 226} t="大晶片" a={bg} anchor="middle" />
    <g opacity={al(lg)}>{rounds(2, 700, CT + 60, 1)}{rounds(8, 700, CT + 120, lg)}</g>
    <Lbl x={700} y={CT + 226} t="調得越久" a={lg} />
  </Sv></Card>);
};
// ── ip-eda：手畫劃掉、設計軟體 ──
const Eda: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, hd = on(f, T(o, "hand")), sf = on(f, T(o, "soft")), py = on(f, T(o, "pay"));
  const wave = Array.from({ length: 24 }, (_, i) => `${i ? "L" : "M"}${540 + i * 15},${CT + 190 + 14 * Math.sin(i * 0.7 + f / 6)}`).join(" ");
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(hd)}><rect x={40} y={CT + 14} width={250} height={180} fill={PAPER} stroke={DARK} strokeWidth={3} />
      <path d={`M70,${CT + 150} L110,${CT + 70} L150,${CT + 140} L200,${CT + 60} L250,${CT + 120}`} fill="none" stroke="#6B7384" strokeWidth={5} />
      {hd > 0.5 ? <path d={`M50,${CT + 24} L280,${CT + 184} M280,${CT + 24} L50,${CT + 184}`} stroke={RED} strokeWidth={9} strokeLinecap="round" /> : null}
      <Lbl x={165} y={CT + 236} t="沒辦法手畫" a={hd} anchor="middle" /></g>
    <g opacity={al(sf)}><rect x={340} y={CT + 6} width={290} height={186} fill="#1D2433" stroke={DARK} strokeWidth={3} /><rect x={340} y={CT + 6} width={290} height={30} fill="#3E4A60" />
      {[0, 1, 2].map((i) => <circle key={i} cx={360 + i * 20} cy={CT + 21} r={6} fill={["#E5484D", "#F2B632", "#2FBF71"][i]} />)}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={360 + (i % 2) * 130} y={CT + 56 + Math.floor(i / 2) * 64} width={110} height={44} fill={SQ[i]} stroke="#FFFFFF" strokeWidth={1.5} />)}
      <Lbl x={485} y={CT + 242} t="設計軟體算" a={sf} anchor="middle" /></g>
    <Pill x={680} y={CT + 70} w={250} t="要花錢買" a={py} />
    <Lbl x={805} y={CT + 168} t="大多如此" a={py} px={32} anchor="middle" />
  </Sv></Card>);
};
// ── ip-end：排好 → 總驗收＋留言「晶片排線」──
const End: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, dn = on(f, T(o, "done")), ck = on(f, T(o, "check")), kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Circuit x={30} y={CT + 14} w={230} h={170} a={al(dn)} /><Lbl x={145} y={CT + 226} t="排好了" a={dn} anchor="middle" />
    <Arr x1={272} y={CT + 100} x2={330} c={BLUE} />
    <g opacity={al(ck)}>{[0, 1, 2].map((i) => <g key={i}><rect x={344} y={CT + 14 + i * 56} width={46} height={46} fill="#FFFFFF" stroke={DARK} strokeWidth={3} /><Check x={367} y={CT + 37 + i * 56} a={i === 2 ? 0 : ck} /></g>)}
      <rect x={410} y={CT + 14} width={190} height={162} fill="none" /></g>
    <Lbl x={380} y={CT + 226} t="總驗收" a={ck} anchor="middle" />
    <g opacity={al(kw)}><rect x={430} y={CT + 14} width={490} height={100} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} /><text x={675} y={CT + 80} textAnchor="middle" style={zh(46, H.text, 900)}>留言「晶片排線」</text></g>
    <Lbl x={430} y={CT + 166} t="完整解說傳給你" a={sd} />
  </Sv></Card>);
};
export const IcPdSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "ip-hook": Hook, "ip-parts": Parts, "ip-city": City, "ip-trade": Trade, "ip-loop": Loop, "ip-eda": Eda, "ip-end": End };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
