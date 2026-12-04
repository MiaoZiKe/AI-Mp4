// 2026/12/04 tech-system-overview：S-01 系統廠總覽（科技透明圈 下游系統廠系列第 1 集）的 2D 示意卡（overlay `section` 的 kind 以 "sys-" 開頭，Hud.tsx 的 HudSection 轉過來）。寫法照 HudUpstream.tsx。
//   sys-hook 品牌貼標↔組起來的工廠｜sys-sys 系統廠＝把零件組成一台機器（晶片、電路板、電池、外殼四圖示）｜sys-eq 設計圖＝配方｜sys-one 第一種：工廠連配方都寫好｜
//   sys-flow 三格流程（需求／設計／組裝，橘＝品牌、藍＝工廠）｜sys-co 公司卡（廣達、仁寶、鴻海 Commons 原檔 LOGO；ODM／EMS／OEM 只放標籤不念）｜sys-two 第二種：配方是品牌的｜
//   sys-obm 自有品牌｜sys-next 下一集：AI 伺服器的標準藍圖（上級 12-04 更正，系統廠為連續系列）｜sys-cta 留言「系統廠」。
// 色彩語意全片固定：品牌＝橘、工廠＝藍。LOGO 100% 不透明、不改色不變形；不放「合作」字樣、不放無合作關係聲明、不放查證日期（lessons 101、Andy 12-04）。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { LogoSvg, logoW } from "./Brand";

const zh = (px: number, color: string = H.text, w = 800): React.CSSProperties => ({ fontFamily: FONT_ZH, fontSize: px, fill: color, color, fontWeight: w, whiteSpace: "nowrap" });
const onC = (bg: string) => (bg === H.amber ? ((H as any).onAmber ?? H.onAccent) : H.onAccent);
type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const T = (o: Overlay3D, n: string) => ((o as any).t?.[n]?.at ?? o.at) as number;
const CT = CARD_CONTENT_TOP;
void CARD_HEAD;
const Card: React.FC<{ o: Overlay3D; k: number; W: number; Hh: number; children: React.ReactNode }> = ({ o, k, W, Hh, children }) => (
  <div style={{ position: "absolute", left: o.x ?? L.X, top: o.y ?? 900, width: W, height: Hh, opacity: k, background: H.cardCompare, border: `2px solid ${H.lineSoft}`, boxSizing: "border-box", overflow: "hidden" }}>
    {o.title ? <div style={{ ...zh(CARD_HEAD.px, onC(H.line), 800), ...cardTitleBox(), background: H.line, zIndex: 2 }}>{o.title}</div> : null}
    {o.tag ? <div style={{ position: "absolute", right: 16, top: 14, ...zh(28, H.text2, 600), zIndex: 2 }}>{o.tag}</div> : null}
    {children}
  </div>
);
const on = (f: number, at: number, d = 10) => tween(f, at, d, EASE.enter);
const OR = "#E8862B", ORD = "#B9651A", BL = "#2F7FE0", BLD = "#1F5CB0", PCB = "#2F7A4A", SI = "#5E6B82", GR = "#8E9BB0";
const al = (a: number) => 0.35 + 0.65 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Sep: React.FC<{ x: number }> = ({ x }) => <line x1={x} y1={CT + 4} x2={x} y2={316} stroke={H.lineSoft} strokeWidth={3} />;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={al(a)}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
// ── 小圖示（示意，非特定機型）──
const IcChip: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={al(a)}>
  <rect x={x} y={y + 8} width={64} height={48} fill={PCB} /><rect x={x + 12} y={y} width={40} height={40} fill="#B9C2CF" stroke="#2B2F36" strokeWidth={2} />
  {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={x + 8 + i * 9.6} cy={y + 60} r={3} fill="#C9CDD4" />)}</g>);
const IcBoard: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={72} height={56} fill={PCB} /><path d={`M${x + 8},${y + 12} H${x + 40} V${y + 30} H${x + 64}`} stroke="#D8B04A" strokeWidth={3} fill="none" />
  <path d={`M${x + 8},${y + 44} H${x + 30} V${y + 36} H${x + 64}`} stroke="#D8B04A" strokeWidth={3} fill="none" />{[0, 1, 2].map((i) => <circle key={i} cx={x + 16 + i * 20} cy={y + 24} r={3} fill="#D8B04A" />)}</g>);
const IcBatt: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={al(a)}>
  <rect x={x} y={y + 10} width={64} height={38} fill="#3C4250" /><line x1={x + 21} y1={y + 10} x2={x + 21} y2={y + 48} stroke={GR} strokeWidth={2} /><line x1={x + 42} y1={y + 10} x2={x + 42} y2={y + 48} stroke={GR} strokeWidth={2} />
  <line x1={x + 64} y1={y + 24} x2={x + 74} y2={y + 24} stroke="#E5484D" strokeWidth={3} /><line x1={x + 64} y1={y + 34} x2={x + 74} y2={y + 34} stroke="#1A1D22" strokeWidth={3} /></g>);
const IcCase: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={al(a)}>
  <path d={`M${x + 6},${y + 34} L${x + 66},${y + 34} L${x + 72},${y + 50} L${x},${y + 50} Z`} fill="#C8CED8" stroke={SI} strokeWidth={2} />
  <rect x={x + 10} y={y} width={52} height={32} fill="#C8CED8" stroke={SI} strokeWidth={2} /></g>);
const IcLaptop: React.FC<{ x: number; y: number; a: number; lit?: number; badge?: number }> = ({ x, y, a, lit = 0, badge = 0 }) => (<g opacity={al(a)}>
  <rect x={x + 10} y={y} width={84} height={54} fill="#1D2433" stroke={SI} strokeWidth={3} /><rect x={x + 16} y={y + 6} width={72} height={42} fill="#5B8DEF" opacity={0.15 + 0.85 * lit} />
  <path d={`M${x},${y + 58} L${x + 104},${y + 58} L${x + 96},${y + 70} L${x + 8},${y + 70} Z`} fill="#C8CED8" stroke={SI} strokeWidth={2} />
  <rect x={x + 18} y={y + 61} width={22} height={6} fill={OR} opacity={badge} /></g>);
const IcPhone: React.FC<{ x: number; y: number; a: number; badge?: number }> = ({ x, y, a, badge = 0 }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={40} height={78} rx={7} fill="#3A4458" stroke={SI} strokeWidth={2} /><rect x={x + 5} y={y + 6} width={10} height={28} rx={5} fill="#1D2433" />
  {[0, 1, 2].map((i) => <circle key={i} cx={x + 10} cy={y + 11 + i * 9} r={3} fill="#0E1116" />)}<rect x={x + 10} y={y + 52} width={20} height={9} rx={2} fill={OR} opacity={badge} /></g>);
const IcPaper: React.FC<{ x: number; y: number; a: number; c: string; kind?: "bp" | "recipe" | "req" }> = ({ x, y, a, c, kind = "recipe" }) => (<g opacity={al(a)}>
  {kind === "bp" ? (<g><rect x={x} y={y} width={76} height={58} fill="#2D5DB5" /><rect x={x + 12} y={y + 10} width={52} height={24} fill="none" stroke="#EAF2FF" strokeWidth={2} />
    <path d={`M${x + 8},${y + 46} L${x + 68},${y + 46} L${x + 62},${y + 38} L${x + 14},${y + 38} Z`} fill="none" stroke="#EAF2FF" strokeWidth={2} /></g>)
    : (<g><rect x={x} y={y} width={58} height={74} fill="#FFFDF7" stroke={GR} strokeWidth={2} /><rect x={x} y={y} width={58} height={14} fill={c} />
      {[0, 1, 2, 3].map((i) => <g key={i}>{kind === "req" ? <rect x={x + 6} y={y + 22 + i * 12} width={7} height={7} fill={c} /> : null}<line x1={x + (kind === "req" ? 18 : 6)} y1={y + 26 + i * 12} x2={x + 52} y2={y + 26 + i * 12} stroke={GR} strokeWidth={2} /></g>)}</g>)}</g>);
const IcBread: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={al(a)}>
  <path d={`M${x},${y + 50} L${x},${y + 22} Q${x},${y} ${x + 30},${y} Q${x + 60},${y} ${x + 60},${y + 22} L${x + 60},${y + 50} Z`} fill="#B8743A" />
  <path d={`M${x + 12},${y + 14} Q${x + 30},${y + 6} ${x + 48},${y + 14}`} stroke="#EED3A0" strokeWidth={3} fill="none" /></g>);
const IcSign: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={al(a)}>
  <line x1={x + 12} y1={y} x2={x + 12} y2={y + 14} stroke={GR} strokeWidth={2} /><line x1={x + 60} y1={y} x2={x + 60} y2={y + 14} stroke={GR} strokeWidth={2} />
  <rect x={x} y={y + 14} width={72} height={34} fill={OR} stroke={ORD} strokeWidth={3} /></g>);
const IcRack: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={70} height={170} fill="#1C2027" />{Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={x + 6} y={y + 8 + i * 20} width={58} height={16} fill="#2A303A" /><circle cx={x + 56} cy={y + 16 + i * 20} r={2.5} fill="#2FBF71" /></g>)}</g>);
const Who: React.FC<{ x: number; y: number; c: string; t: string; a: number }> = ({ x, y, c, t, a }) => (
  <g opacity={al(a)}><rect x={x} y={y} width={18} height={18} fill={c} /><text x={x + 26} y={y + 16} style={zh(22, H.text2, 800)}>{t}</text></g>);
const Step: React.FC<{ x: number; y: number; w: number; t: string; c: string; a: number; lit?: boolean }> = ({ x, y, w, t, c, a, lit }) => (
  <g opacity={al(a)}><rect x={x} y={y} width={w} height={64} fill={c} stroke={lit ? H.amber : "none"} strokeWidth={lit ? 4 : 0} /><text x={x + w / 2} y={y + 42} textAnchor="middle" style={zh(30, "#FFFFFF", 900)}>{t}</text></g>);
const Tag: React.FC<{ x: number; y: number; w: number; t: string; a: number }> = ({ x, y, w, t, a }) => (
  <g opacity={al(a)}><rect x={x} y={y} width={w} height={40} rx={20} fill="#FFFFFF" stroke={SI} strokeWidth={2} /><text x={x + w / 2} y={y + 28} textAnchor="middle" style={zh(22, H.text, 800)}>{t}</text></g>);
const LogoPlate: React.FC<{ id: string; x: number; y: number; w: number; h: number; a: number; lh?: number }> = ({ id, x, y, w, h, a, lh = 44 }) => (
  <g opacity={a}><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <LogoSvg id={id} x={x + (w - logoW(id, lh)) / 2} y={y + (h - lh) / 2} h={lh} /></g>
);

// ── sys-hook：手機、筆電印的是品牌，但組起來的可能是另一家公司 → 誰把它組成產品？──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ph = on(f, T(o, "phone")), br = on(f, T(o, "brand")), ot = on(f, T(o, "other")), wh = on(f, T(o, "who"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <IcPhone x={40} y={CT + 40} a={ph} badge={br} /><IcLaptop x={104} y={CT + 48} a={ph} badge={br} />
    <Who x={40} y={CT + 150} c={OR} t="品牌" a={br} /><Who x={130} y={CT + 150} c={BL} t="組裝的工廠" a={ot} />
    <Sep x={300} />
    <Row x={326} y={CT + 56} t="印的是品牌" c={OR} a={br} />
    <Row x={326} y={CT + 122} t="組起來的可能是另一家" c={BL} a={ot} />
    <Row x={326} y={CT + 196} t="誰把它組成產品？" c={H.amber} a={wh} px={40} />
  </Sv></Card>);
};
// ── sys-sys：系統廠＝把晶片、電路板、電池、外殼組成一台機器 ──
const Sys: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sy = on(f, T(o, "sys")), mc = on(f, T(o, "mach"));
  const it = [{ n: "chip", t: "晶片", C: IcChip }, { n: "pcb", t: "電路板", C: IcBoard }, { n: "bat", t: "電池", C: IcBatt }, { n: "case", t: "外殼", C: IcCase }];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={40} y={CT + 104} style={zh(76, H.text, 900)} opacity={al(sy)}>系統廠</text>
    <text x={44} y={CT + 160} style={zh(24, H.text2, 800)} opacity={al(sy)}>把零件組成一台能用的機器</text>
    <Sep x={350} />
    {it.map((q, i) => { const a = on(f, T(o, q.n)); const x = 372 + i * 112; return (<g key={q.n}><q.C x={x} y={CT + 10} a={a} /><text x={x + 36} y={CT + 110} textAnchor="middle" style={zh(24, H.text, 900)} opacity={al(a)}>{q.t}</text></g>); })}
    <Arr x1={380} y={CT + 186} x2={520} c={mc > 0.5 ? H.amber : GR} />
    <IcLaptop x={540} y={CT + 146} a={mc} lit={mc} />
    <text x={672} y={CT + 196} style={zh(26, H.text, 900)} opacity={al(mc)}>組好、能開機</text>
  </Sv></Card>);
};
// ── sys-eq：設計圖＝配方（我們的比喻）──
const Eq: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, dr = on(f, T(o, "draw")), bk = on(f, T(o, "bake")), eq = on(f, T(o, "eq"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <IcPaper x={120} y={CT + 40} a={dr} c={BL} kind="bp" /><text x={158} y={CT + 150} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(dr)}>設計圖</text>
    <text x={150} y={CT + 196} textAnchor="middle" style={zh(22, H.text2, 800)} opacity={al(dr)}>決定產品長怎樣</text>
    <text x={476} y={CT + 130} textAnchor="middle" style={zh(110, H.amber, 900)} opacity={eq}>＝</text>
    <IcPaper x={740} y={CT + 32} a={Math.max(bk, eq)} c={GR} /><IcBread x={810} y={CT + 56} a={bk} />
    <text x={800} y={CT + 150} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(Math.max(bk, eq))}>配方</text>
    <text x={800} y={CT + 196} textAnchor="middle" style={zh(22, H.text2, 800)} opacity={al(Math.max(bk, eq))}>決定麵包長怎樣</text>
  </Sv></Card>);
};
// ── sys-one：第一種，工廠連配方都寫好、烤好，你貼上招牌就能賣 ──
const One: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, wr = on(f, T(o, "write")), bk = on(f, T(o, "baked")), sg = on(f, T(o, "sign"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <IcPaper x={40} y={CT + 30} a={wr} c={BL} /><IcBread x={130} y={CT + 52} a={bk} /><IcSign x={214} y={CT + 40} a={sg} />
    <Who x={40} y={CT + 150} c={BL} t="工廠" a={wr} /><Who x={130} y={CT + 150} c={OR} t="品牌" a={sg} />
    <Sep x={316} />
    <Row x={342} y={CT + 70} t="工廠：寫配方、烤好" c={BL} a={Math.max(wr, bk)} />
    <Row x={342} y={CT + 150} t="你：貼上招牌就能賣" c={OR} a={sg} />
  </Sv></Card>);
};
// ── sys-two：第二種，配方是品牌自己的，工廠照著烤 ──
const Two: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ow = on(f, T(o, "own")), bk = on(f, T(o, "bake"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <IcPaper x={40} y={CT + 30} a={ow} c={OR} /><Arr x1={108} y={CT + 66} x2={150} c={GR} /><IcBread x={162} y={CT + 46} a={bk} />
    <Who x={40} y={CT + 150} c={OR} t="品牌" a={ow} /><Who x={150} y={CT + 150} c={BL} t="工廠" a={bk} />
    <Sep x={316} />
    <Row x={342} y={CT + 70} t="品牌：自己寫配方" c={OR} a={ow} />
    <Row x={342} y={CT + 150} t="工廠：照著烤" c={BL} a={bk} />
  </Sv></Card>);
};
// ── sys-flow：三格流程（顏色＝誰做；hl 指定的格被框起來）──
const Flow: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, st: { t: string; who: "b" | "f"; cue: string }[] = (o as any).steps ?? [], br = (o as any).bracket as [number, number, string] | undefined;
  const sw = 236, gap = 74, x0 = 40;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {st.map((s, i) => { const a = on(f, T(o, s.cue)), x = x0 + i * (sw + gap); return (<g key={i}>
      <Step x={x} y={CT + 90} w={sw} t={s.t} c={s.who === "b" ? OR : BL} a={a} lit={a > 0.5 && i === st.length - 1} />
      <text x={x + sw / 2} y={CT + 196} textAnchor="middle" style={zh(24, H.text2, 800)} opacity={al(a)}>{s.who === "b" ? "品牌" : "工廠"}</text>
      {i < st.length - 1 ? <Arr x1={x + sw + 10} y={CT + 122} x2={x + sw + gap - 10} c={GR} /> : null}</g>); })}
    {br ? (() => { const a = on(f, T(o, br[2])), xa = x0 + br[0] * (sw + gap), xb = x0 + br[1] * (sw + gap) + sw; return (<g opacity={a}>
      <path d={`M${xa},${CT + 76} V${CT + 50} H${xb} V${CT + 76}`} stroke={BLD} strokeWidth={4} fill="none" />
      <rect x={(xa + xb) / 2 - 60} y={CT + 14} width={120} height={36} fill={H.cardCompare} /><text x={(xa + xb) / 2} y={CT + 42} textAnchor="middle" style={zh(28, BLD, 900)}>工廠全包</text></g>); })() : null}
    <Who x={40} y={CT + 220} c={OR} t="品牌做" a={1} /><Who x={180} y={CT + 220} c={BL} t="工廠做" a={1} />
  </Sv></Card>);
};
// ── sys-co：公司卡（大字分類＋英文縮寫標籤［不念］＋官方 LOGO 原檔）──
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, big: string = (o as any).big ?? "", tags: string[] = (o as any).tags ?? [], cos: { id: string; n: string; cue: string }[] = (o as any).cos ?? [];
  const lw = cos.length > 1 ? 400 : 520, lx0 = cos.length > 1 ? (W - (lw * 2 + 72)) / 2 : (W - lw) / 2;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={40} y={CT + 58} style={zh(52, H.text, 900)}>{big}</text>
    {tags.map((t, i) => <Tag key={t} x={W - 40 - (tags.length - i) * 260 + 20} y={CT + 22} w={240} t={t} a={1} />)}
    {cos.map((c, i) => { const a = on(f, T(o, c.cue), 8), x = lx0 + i * (lw + 72); return (<g key={c.id}>
      <LogoPlate id={c.id} x={x} y={CT + 92} w={lw} h={112} a={a} lh={c.id === "quanta" ? 72 : c.id === "foxconn" ? 40 : 52} />
      <text x={x + lw / 2} y={CT + 246} textAnchor="middle" style={zh(30, H.text, 900)} opacity={a}>{c.n}</text></g>); })}
  </Sv></Card>);
};
// ── sys-obm：自有品牌＝自己畫圖、自己烤、自己掛招牌（全橘＝同一家）──
const Obm: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, dr = on(f, T(o, "draw")), sg = on(f, T(o, "sign")), ob = on(f, T(o, "obm"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={40} y={CT + 96} style={zh(72, H.text, 900)} opacity={al(ob)}>自有品牌</text>
    <Tag x={44} y={CT + 130} w={240} t="OBM 自有品牌" a={ob} />
    <Sep x={340} />
    <IcPaper x={380} y={CT + 40} a={dr} c={OR} /><Arr x1={448} y={CT + 76} x2={496} c={GR} /><IcBread x={508} y={CT + 52} a={Math.max(dr, sg)} /><Arr x1={578} y={CT + 76} x2={626} c={GR} /><IcSign x={640} y={CT + 46} a={sg} />
    <text x={380} y={CT + 160} style={zh(26, H.text, 900)} opacity={al(dr)}>畫圖</text><text x={512} y={CT + 160} style={zh(26, H.text, 900)} opacity={al(Math.max(dr, sg))}>製造</text><text x={640} y={CT + 160} style={zh(26, H.text, 900)} opacity={al(sg)}>掛招牌</text>
    <Who x={380} y={CT + 196} c={OR} t="同一家全包" a={Math.max(sg, ob)} />
  </Sv></Card>);
};
// ── sys-next：下一集：AI 伺服器的標準藍圖（AI 伺服器也這樣分工；設計圖→組裝→出廠）──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ai = on(f, T(o, "ai")), sm = on(f, T(o, "same")), bp = on(f, T(o, "bp")), sh = on(f, T(o, "ship"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <IcRack x={56} y={CT + 12} a={ai} />
    <Sep x={180} />
    <Row x={206} y={CT + 56} t="AI 伺服器也這樣分工" c={H.amber} a={Math.max(ai, sm)} />
    <IcPaper x={214} y={CT + 92} a={bp} c={BL} kind="bp" /><text x={252} y={CT + 192} textAnchor="middle" style={zh(24, H.text, 900)} opacity={al(bp)}>設計圖</text>
    <Arr x1={304} y={CT + 122} x2={384} c={GR} />
    <g opacity={al(sh)}><rect x={400} y={CT + 96} width={150} height={56} fill={BL} /><text x={475} y={CT + 134} textAnchor="middle" style={zh(28, "#FFFFFF", 900)}>組裝</text></g>
    <Arr x1={560} y={CT + 122} x2={640} c={GR} />
    <g opacity={al(sh)}><rect x={656} y={CT + 96} width={150} height={56} fill={BLD} /><text x={731} y={CT + 134} textAnchor="middle" style={zh(28, "#FFFFFF", 900)}>出廠</text></g>
    <text x={206} y={CT + 240} style={zh(24, H.text2, 800)} opacity={al(sh)}>一櫃 AI 伺服器，從設計圖看到出廠</text>
  </Sv></Card>);
};
// ── sys-cta：留言「系統廠」（12-04 r2：卡內小字改列三種分工，不再與字幕同一句重複）──
const Cta: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={W / 2} y={CT + 112} textAnchor="middle" style={zh(80, H.text, 900)} opacity={al(kw)}>留言「系統廠」</text>
    <text x={W / 2} y={CT + 190} textAnchor="middle" style={zh(34, H.text2, 800)} opacity={al(sd)}>設計加製造｜照圖組裝｜自有品牌</text>
  </Sv></Card>);
};

export const SystemSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "sys-hook": Hook, "sys-sys": Sys, "sys-eq": Eq, "sys-one": One, "sys-two": Two, "sys-flow": Flow, "sys-co": Co, "sys-obm": Obm, "sys-next": Next, "sys-cta": Cta };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
