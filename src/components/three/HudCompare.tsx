// 2026/12/04 tech-system-compare：系統廠系列第 7 集（最後一支）「筆電 vs AI 伺服器」的 2D 示意卡（overlay `section` 的 kind 以 "vs-" 開頭，Hud.tsx 轉過來）。寫法照 HudRack.tsx。
//   vs-hook 一台筆電 vs 一整櫃 AI 伺服器｜vs-recipe 配方＝設計圖、ODM 設計＋組裝一起包、型號定好照著大量做｜vs-garment 同一版型→一次裁好幾萬件→尺寸固定→挑一件就走｜
//   vs-co3 廣達、仁寶 LOGO＋2025 年筆電出貨長條（中央社報導）＋「比喻講的是產品類型，不是公司」｜vs-suit 基本版型→照身材修改｜vs-nv 輝達 LOGO＋參考設計（MGX）讓系統廠選用｜
//   vs-fit 預算／供電／散熱設計／機構 四支量身尺｜vs-ship 一台一台 vs 整櫃出貨（L11，常見分法）｜vs-sum 我們的整理：同一款×很多台 vs 每一櫃×量身｜
//   vs-recap 分工→藍圖→三層組裝→組裝地點 收合成「系統廠」（不放集數、不放下一集）｜vs-cta 留言「訂製西裝」。
// LOGO 只用官網或 Wikimedia Commons 原檔（Brand.tsx LOGOS），100% 不透明；原檔還沒進 public/logos 時，該格只寫公司中文名（不重畫 LOGO）。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { LOGOS, LogoSvg, logoW } from "./Brand";

const zh = (px: number, color: string = H.text, w = 800): React.CSSProperties => ({ fontFamily: FONT_ZH, fontSize: px, fill: color, color, fontWeight: w, whiteSpace: "nowrap" });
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
const BLUE = "#2F7FE0", RED = "#D9484D", YEL = "#E8B21A", GREEN = "#2FBF71", STEEL = "#8E9BB0", DARK = "#2B2F36", NAVY = "#2E3A55", BP = "#1F4FA8";
const al = (a: number) => 0.55 + 0.45 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
const LogoPlate: React.FC<{ id: string; name: string; x: number; y: number; w: number; h: number; a: number; lh?: number }> = ({ id, name, x, y, w, h, a, lh = 52 }) => {
  const has = !!LOGOS[id], lw0 = has ? logoW(id, lh) : 0, sc = has ? Math.min(1, (w - 24) / lw0, (h - 8) / lh) : 1, lw = lw0 * sc, hh = lh * sc;
  return (<g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : "#9AA3B2"} strokeWidth={a > 0.5 ? 4 : 1.5} />
    {has ? <LogoSvg id={id} x={x + (w - lw) / 2} y={y + (h - hh) / 2} h={hh} /> : <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" style={zh(36, H.text, 900)}>{name}</text>}</g>);
};
const Chip: React.FC<{ x: number; y: number; w: number; h?: number; t: string; a: number; c?: string; px?: number }> = ({ x, y, w, h = 60, t, a, c = H.amber, px = 30 }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h} fill={a > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={a > 0.5 ? c : STEEL} strokeWidth={a > 0.5 ? 4 : 2} />
  <text x={x + w / 2} y={y + h / 2 + px * 0.36} textAnchor="middle" style={zh(px, H.text, 900)}>{t}</text></g>);
// ── 小圖示 ──
const Laptop: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#9AA3B0" }) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={6} y={0} width={60} height={38} rx={3} fill={DARK} /><rect x={10} y={4} width={52} height={30} fill="#4F86E8" />
  <path d="M0,42 L72,42 L66,48 L6,48 Z" fill={c} /><rect x={2} y={38} width={68} height={5} fill={c} /></g>);
const Rack: React.FC<{ x: number; y: number; s?: number; v?: number; pw?: number; hose?: boolean; door?: boolean }> = ({ x, y, s = 1, pw = 0, hose = false, door = false }) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={0} y={20} width={60} height={160} fill="#4A5466" stroke={DARK} strokeWidth={3} />
  {Array.from({ length: 13 }, (_, i) => <rect key={i} x={6} y={30 + i * 11} width={48} height={7} fill={i >= 5 && i <= 7 ? "#1D2433" : "#2F3642"} />)}
  {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={48} cy={33.5 + i * 11} r={2} fill={GREEN} />)}
  {pw > 0 ? <rect x={0} y={20 - pw * 9} width={60} height={pw * 9} fill="#E2E8F0" stroke={DARK} strokeWidth={2} /> : null}
  {hose ? <g><rect x={12} y={-40} width={8} height={60 - pw * 9} fill={BLUE} /><rect x={40} y={-40} width={8} height={60 - pw * 9} fill={RED} /></g> : null}
  {door ? <rect x={-3} y={18} width={66} height={164} fill="none" stroke={STEEL} strokeWidth={5} strokeDasharray="6 4" /> : null}</g>);
const Shirt: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#EAF0F7" }) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M18,0 L30,6 L42,0 L60,10 L54,26 L48,22 L48,64 L12,64 L12,22 L6,26 L0,10 Z" fill={c} stroke={DARK} strokeWidth={2.5} strokeLinejoin="round" />
  <path d="M24,2 L30,12 L36,2" fill="none" stroke={DARK} strokeWidth={2} /><line x1={30} y1={12} x2={30} y2={62} stroke={STEEL} strokeWidth={1.5} /></g>);
const Suit: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M16,0 L32,8 L48,0 L66,10 L62,70 L54,70 L52,26 L50,80 L14,80 L12,26 L10,70 L2,70 L-2,10 Z" fill={NAVY} stroke={DARK} strokeWidth={2.5} strokeLinejoin="round" />
  <path d="M22,2 L32,40 L42,2" fill="#FFFFFF" stroke={DARK} strokeWidth={1.5} /><path d="M22,2 L28,36 L20,24 Z M42,2 L36,36 L44,24 Z" fill="#3D4B6B" />
  <circle cx={32} cy={50} r={2.5} fill="#E8E2D4" /><circle cx={32} cy={62} r={2.5} fill="#E8E2D4" /></g>);
const Tape: React.FC<{ x: number; y: number; w: number; a: number }> = ({ x, y, w, a }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w * Math.max(0.15, a)} height={14} fill="#F2C94C" stroke={DARK} strokeWidth={1.5} />
  {Array.from({ length: Math.floor((w * Math.max(0.15, a)) / 10) }, (_, i) => <line key={i} x1={x + 5 + i * 10} x2={x + 5 + i * 10} y1={y} y2={y + (i % 5 ? 5 : 9)} stroke={DARK} strokeWidth={1.5} />)}</g>);
const Blueprint: React.FC<{ x: number; y: number; w: number; h: number; a: number }> = ({ x, y, w, h, a }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h * Math.max(0.12, a)} fill={BP} stroke={DARK} strokeWidth={2} />
  {a > 0.6 ? <g stroke="#EAF2FF" strokeWidth={2} fill="none"><rect x={x + 12} y={y + 12} width={w - 24} height={h - 30} />
    <rect x={x + 22} y={y + 22} width={(w - 24) * 0.32} height={(h - 30) * 0.45} strokeDasharray="5 3" /><rect x={x + w - 22 - (w - 24) * 0.32} y={y + 22} width={(w - 24) * 0.32} height={(h - 30) * 0.45} strokeDasharray="5 3" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={x + 22 + i * ((w - 44) / 6)} y={y + h - 34} width={(w - 44) / 6 - 6} height={8} />)}
    <line x1={x + 12} y1={y + h - 10} x2={x + w - 12} y2={y + h - 10} /></g> : null}</g>);
const Box: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={al(a)}>
  <rect x={x} y={y + 14} width={60} height={44} fill="#C9A66B" stroke={DARK} strokeWidth={2} /><path d={`M${x},${y + 14} L${x + 10},${y} L${x + 50},${y} L${x + 60},${y + 14}`} fill="#A8844F" stroke={DARK} strokeWidth={2} />
  <rect x={x + 26} y={y + 14} width={8} height={44} fill="#E8C23A" /></g>);

// ── cmp-hook：一台筆電 vs 一整櫃 AI 伺服器 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nb = on(f, T(o, "nb")), rk = on(f, T(o, "rack")), df = on(f, T(o, "diff"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(nb)}><Laptop x={60} y={CT + 70} s={2.2} /><text x={140} y={CT + 220} textAnchor="middle" style={zh(34, H.text, 900)}>一台筆電</text></g>
    <g opacity={al(df)}><circle cx={W / 2} cy={CT + 110} r={56} fill={df > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={df > 0.5 ? H.amber : STEEL} strokeWidth={4} />
      <text x={W / 2} y={CT + 136} textAnchor="middle" style={zh(76, H.text, 900)}>?</text><text x={W / 2} y={CT + 220} textAnchor="middle" style={zh(30, H.text2, 800)}>組法差在哪</text></g>
    <g opacity={al(rk)}><Rack x={W - 210} y={CT - 10} s={1.05} /><text x={W - 30} y={CT + 220} textAnchor="end" style={zh(34, H.text, 900)}>一整櫃 AI 伺服器</text></g>
  </Sv></Card>);
};
// ── cmp-recipe：配方＝設計圖｜ODM：設計＋組裝一起包｜型號定好 → 照著大量做 ──
const Recipe: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, rc = on(f, T(o, "recipe")), nb = on(f, T(o, "nb")), ds = on(f, T(o, "design")), md = on(f, T(o, "model")), ms = on(f, T(o, "mass"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(rc)}><rect x={30} y={CT + 20} width={110} height={130} fill="#FFF8E8" stroke={DARK} strokeWidth={2.5} /><rect x={42} y={CT + 32} width={86} height={14} fill="#6B4A2B" />
      <ellipse cx={66} cy={CT + 78} rx={20} ry={11} fill="#C8843E" />{[0, 1, 2].map((i) => <rect key={i} x={92} y={CT + 70 + i * 16} width={38} height={6} fill="#6B4A2B" />)}
      <text x={85} y={CT + 196} textAnchor="middle" style={zh(30, H.text, 900)}>配方</text></g>
    <text x={168} y={CT + 100} textAnchor="middle" style={zh(44, H.text, 900)} opacity={al(nb)}>＝</text>
    <g opacity={al(nb)}><Blueprint x={196} y={CT + 20} w={130} h={130} a={nb} /><text x={261} y={CT + 196} textAnchor="middle" style={zh(30, H.text, 900)}>設計圖</text></g>
    <g opacity={al(ds)}><rect x={360} y={CT + 14} width={250} height={150} fill="none" stroke={ds > 0.5 ? H.amber : STEEL} strokeWidth={ds > 0.5 ? 5 : 2} strokeDasharray={ds > 0.5 ? undefined : "10 6"} />
      <Chip x={370} y={CT + 32} w={90} t="設計" a={ds} /><text x={485} y={CT + 74} textAnchor="middle" style={zh(30, H.text, 900)}>＋</text><Chip x={510} y={CT + 32} w={90} t="組裝" a={ds} />
      <text x={485} y={CT + 140} textAnchor="middle" style={zh(28, H.text2, 800)}>工廠一起包</text>
      <text x={485} y={CT + 204} textAnchor="middle" style={zh(28, H.text, 900)}>ODM 原廠設計製造</text></g>
    <g opacity={al(md)}><text x={640} y={CT + 40} style={zh(30, H.text, 900)}>型號定好</text>
      {Array.from({ length: 4 }, (_, i) => <g key={i} opacity={i === 0 ? 1 : ms}><Laptop x={640 + i * 70} y={CT + 70} s={0.85} /></g>)}
      <Arr x1={640} y={CT + 148} x2={910} c={BLUE} /><text x={640} y={CT + 204} style={zh(30, H.text, 900)} opacity={al(ms)}>照著大量做</text></g>
  </Sv></Card>);
};
// ── cmp-garment：同一版型 → 一次裁好幾萬件 → 尺寸固定 → 挑一件就走 ──
const Garment: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pt = on(f, T(o, "pattern")), ct = on(f, T(o, "cut")), sz = on(f, T(o, "size")), pk = on(f, T(o, "pick"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(pt)}><Shirt x={40} y={CT + 30} s={1.6} c="#F4EFE2" /><text x={88} y={CT + 196} textAnchor="middle" style={zh(30, H.text, 900)}>同一版型</text></g>
    <Arr x1={160} y={CT + 85} x2={210} c={BLUE} />
    <g opacity={al(ct)}>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={228 + i * 3} y={CT + 40 + i * 12} width={150} height={9} fill={i % 2 ? "#7DA7D9" : "#6E98CC"} stroke={DARK} strokeWidth={1} />)}
      <line x1={300} y1={CT + 26} x2={300} y2={CT + 140} stroke={RED} strokeWidth={4} strokeDasharray="8 5" /><text x={310} y={CT + 196} textAnchor="middle" style={zh(30, H.text, 900)}>一次裁好幾萬件</text></g>
    <Arr x1={410} y={CT + 85} x2={460} c={BLUE} />
    <g opacity={al(sz)}>{Array.from({ length: 4 }, (_, i) => <Shirt key={i} x={476 + i * 70} y={CT + 40} s={1.0} />)}<text x={610} y={CT + 196} textAnchor="middle" style={zh(30, H.text, 900)}>尺寸固定</text></g>
    <g opacity={al(pk)}><rect x={772} y={CT + 26} width={150} height={130} fill={pk > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={pk > 0.5 ? H.amber : STEEL} strokeWidth={pk > 0.5 ? 4 : 2} />
      <Shirt x={816} y={CT + 46 - 14 * pk} s={1.0} /><text x={847} y={CT + 196} textAnchor="middle" style={zh(30, H.text, 900)}>挑一件就走</text></g>
  </Sv></Card>);
};
// ── cmp-co3：廣達、仁寶（同卡、念到哪家亮哪家）＋2025 年筆電出貨長條 ──
const Co3: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, qn = on(f, T(o, "qnt")), cp = on(f, T(o, "cmp")), g = grow(f, T(o, "cmp") + 8, 26);
  const BW = 420, rows: [string, string, number, string, number][] = [["quanta", "廣達", 4650, "4,650 萬台", qn], ["compal", "仁寶", 2800, "2,800 萬台", cp]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={30} y={CT + 34} style={zh(30, H.text, 900)}>2025 年筆電出貨（中央社報導）</text>
    {rows.map(([id, name, v, t, a], i) => { const y = CT + 54 + i * 84; return (<g key={id}>
      <LogoPlate id={id} name={name} x={30} y={y - 4} w={250} h={78} a={a} lh={id === "quanta" ? 110 : 44} />
      <rect x={300} y={y + 18} width={BW} height={34} fill="#EEF1F5" />
      <rect x={300} y={y + 18} width={(BW * v * g) / 4650} height={34} fill={i ? "#5B8DEF" : "#2F6FD6"} />
      <text x={300 + BW + 16} y={y + 46} style={zh(32, H.text, 900)} opacity={g > 0.6 ? 1 : 0}>{t}</text></g>); })}
    <text x={30} y={CT + 252} style={zh(26, H.text2, 700)}>比喻講的是產品類型，不是公司</text>
  </Sv></Card>);
};
// ── cmp-suit：訂製西裝＝AI 伺服器：基本版型 → 照身材修改 ──
const SuitC: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ai = on(f, T(o, "ai")), st = on(f, T(o, "suit")), bs = on(f, T(o, "base")), ft = grow(f, T(o, "fit"), 20);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(st)}><Suit x={60} y={CT + 30} s={1.5} /><text x={110} y={CT + 196} textAnchor="middle" style={zh(30, H.text, 900)}>訂製西裝</text></g>
    <text x={230} y={CT + 110} textAnchor="middle" style={zh(44, H.text, 900)} opacity={al(ai)}>＝</text>
    <g opacity={al(ai)}><Rack x={268} y={CT - 20} s={0.95} /><text x={296} y={CT + 196} textAnchor="middle" style={zh(30, H.text, 900)}>AI 伺服器</text></g>
    <line x1={400} y1={CT + 4} x2={400} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={al(bs)}><Chip x={430} y={CT + 30} w={210} t="基本版型" a={bs} c={BLUE} /><text x={535} y={CT + 130} textAnchor="middle" style={zh(28, H.text2, 800)}>先有一套</text></g>
    <Arr x1={652} y={CT + 60} x2={700} c={BLUE} />
    <g opacity={al(ft)}><Chip x={712} y={CT + 30} w={210} t="照身材修改" a={ft} /><Tape x={712} y={CT + 112} w={210} a={ft} /></g>
  </Sv></Card>);
};
// ── cmp-nv：輝達（外商卡）＋參考設計（MGX）讓系統廠選用 ──
const Nv: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nv = on(f, T(o, "nv")), dr = grow(f, T(o, "draw"), 22), rf = on(f, T(o, "ref")), pk = on(f, T(o, "pick"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="nvidia" name="輝達" x={30} y={CT + 20} w={300} h={90} a={nv} lh={60} />
    <text x={180} y={CT + 160} textAnchor="middle" style={zh(30, H.text, 900)}>以輝達為例</text>
    <Blueprint x={370} y={CT + 14} w={230} h={150} a={dr} />
    <text x={485} y={CT + 210} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(rf)}>參考設計（MGX）</text>
    <Arr x1={616} y={CT + 90} x2={666} c={BLUE} />
    <g opacity={al(pk)}>{[0, 1, 2].map((i) => <rect key={i} x={684 + i * 82} y={CT + 40} width={70} height={100} fill={i === 1 && pk > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={i === 1 && pk > 0.5 ? H.amber : STEEL} strokeWidth={i === 1 && pk > 0.5 ? 4 : 2} />)}
      {[0, 1, 2].map((i) => <rect key={i} x={694 + i * 82} y={CT + 52} width={50} height={8 + i * 10} fill={BP} />)}
      <text x={807} y={CT + 196} textAnchor="middle" style={zh(30, H.text, 900)}>讓系統廠選用</text></g>
  </Sv></Card>);
};
// ── cmp-fit：系統廠再配合每家客戶：預算／供電／散熱設計／機構（念到哪支亮哪支，亮了留到幕尾）──
const Fit: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, it: [string, string, string][] = [["budget", "預算", "#2FBF71"], ["pwr", "供電", "#E8B21A"], ["cool", "散熱設計", "#2F7FE0"], ["mech", "機構", "#8B6CD9"]], ad = on(f, T(o, "adj"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={30} y={CT + 36} style={zh(30, H.text2, 800)}>每家客戶的需求不同，四支尺一起量（色條＝左邊尺頂色牌）</text>
    {it.map(([id, t, c], i) => { const a = on(f, T(o, id)); return (<g key={id}>
      <Chip x={30 + i * 226} y={CT + 64} w={206} h={70} t={t} a={a} px={34} c={c} /><rect x={30 + i * 226} y={CT + 64} width={14} height={70} fill={c} />
      <Tape x={30 + i * 226} y={CT + 150} w={206} a={a} /></g>); })}
    <text x={30} y={CT + 232} style={zh(30, H.text, 900)} opacity={al(ad)}>系統廠照需求調整，每櫃不一樣</text>
  </Sv></Card>);
};
// ── cmp-ship：筆電一台一台出貨｜AI 伺服器有的做到整櫃出貨（L11，常見分法）──
const Ship: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nb = on(f, T(o, "nb")), one = on(f, T(o, "one")), ai = on(f, T(o, "ai")), rk = on(f, T(o, "rack"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(nb)}><text x={30} y={CT + 36} style={zh(30, H.text, 900)}>筆電</text>
      {[0, 1, 2, 3].map((i) => <Box key={i} x={30 + i * 84} y={CT + 60} a={i === 0 ? Math.max(nb, one) : one} />)}
      <text x={30} y={CT + 172} style={zh(32, H.text, 900)} opacity={al(one)}>一台一台出貨</text></g>
    <line x1={420} y1={CT + 4} x2={420} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={al(ai)}><text x={450} y={CT + 36} style={zh(30, H.text, 900)}>AI 伺服器（有的）</text>
      <Rack x={460} y={CT + 40} s={0.72} /><rect x={452} y={CT + 172} width={60} height={10} fill="#B98A55" />
      <g opacity={al(rk)}><Chip x={560} y={CT + 70} w={210} t="整櫃出貨" a={rk} /><text x={560} y={CT + 172} style={zh(26, H.text2, 700)}>L11，常見分法</text></g></g>
  </Sv></Card>);
};
// ── cmp-sum：我們的整理（角標全程）：同一款×很多台｜每一櫃×量身（念到「每一櫃」三櫃分化）──
const Sum: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nb = on(f, T(o, "nb")), sm = on(f, T(o, "same")), mn = on(f, T(o, "many")), ai = on(f, T(o, "ai")), ea = grow(f, T(o, "each"), 26), ft = on(f, T(o, "fit"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(nb)}><text x={30} y={CT + 36} style={zh(30, H.text, 900)}>筆電拚</text>
      {Array.from({ length: 8 }, (_, i) => <g key={i} opacity={i < 2 ? 1 : mn}><Laptop x={30 + (i % 4) * 84} y={CT + 56 + Math.floor(i / 4) * 62} s={0.9} /></g>)}
      <Chip x={30} y={CT + 186} w={330} h={56} t="同一款 × 很多台" a={Math.max(sm, mn)} c={BLUE} /></g>
    <line x1={420} y1={CT + 4} x2={420} y2={CT + 246} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={al(ai)}><text x={720} y={CT + 36} style={zh(30, H.text, 900)}>AI 伺服器拚</text>
      <Rack x={460} y={CT + 70} s={0.6} pw={ea > 0.5 ? 2 : 0} /><Rack x={545} y={CT + 70} s={0.6} hose={ea > 0.5} /><Rack x={630} y={CT + 70} s={0.6} door={ea > 0.5} />
      <Chip x={720} y={CT + 70} w={200} h={56} t="每一櫃 × 量身" a={Math.max(ea, ft)} /><text x={720} y={CT + 160} style={zh(26, H.text2, 700)} opacity={al(ft)}>合客戶身材</text></g>
  </Sv></Card>);
};
// ── cmp-recap：分工→藍圖→三層組裝→組裝地點，收合成「系統廠這一段」（不放集數、不放下一集）──
const Recap: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, de = on(f, T(o, "design")), ly = on(f, T(o, "lay")), si = on(f, T(o, "site")), sy = grow(f, T(o, "sys"), 24), dn = on(f, T(o, "done"));
  const st: [string, number][] = [["分工", de], ["藍圖", de], ["三層組裝", ly], ["組裝地點", si]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {st.map(([t, a], i) => (<g key={t}><Chip x={30 + i * 228} y={CT + 30} w={196} h={70} t={t} a={a} c={BLUE} px={32} />{i < 3 ? <Arr x1={228 + i * 228} y={CT + 65} x2={256 + i * 228} c={BLUE} w={3} /> : null}</g>))}
    <g opacity={sy}><path d={`M40,${CT + 118} L40,${CT + 136} L896,${CT + 136} L896,${CT + 118}`} fill="none" stroke={H.amber} strokeWidth={5} />
      <line x1={468} y1={CT + 136} x2={468} y2={CT + 158} stroke={H.amber} strokeWidth={5} />
      <rect x={338} y={CT + 158} width={260} height={64} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} />
      <text x={468} y={CT + 202} textAnchor="middle" style={zh(34, H.text, 900)}>系統廠這一段</text></g>
    <g opacity={dn}><circle cx={650} cy={CT + 190} r={24} fill={GREEN} /><path d={`M638,${CT + 190} L647,${CT + 200} L663,${CT + 180}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
      <text x={688} y={CT + 202} style={zh(32, H.text, 900)}>走完了</text></g>
  </Sv></Card>);
};
// ── cmp-cta：留言「訂製西裝」──
const Cta: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)}><rect x={30} y={CT + 40} width={560} height={120} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} />
      <text x={310} y={CT + 120} textAnchor="middle" style={zh(56, H.text, 900)}>留言「訂製西裝」</text></g>
    <g opacity={al(sd)}>{[0, 1, 2, 3].map((i) => <line key={i} x1={640} y1={CT + 50 + i * 30} x2={640 + 260 - (i % 2) * 70} y2={CT + 50 + i * 30} stroke={H.text2} strokeWidth={6} strokeDasharray="14 10" />)}
      <text x={640} y={CT + 196} style={zh(30, H.text, 900)}>完整解說傳給你</text></g>
  </Sv></Card>);
};

export const CompareSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "vs-hook": Hook, "vs-recipe": Recipe, "vs-garment": Garment, "vs-co3": Co3, "vs-suit": SuitC, "vs-nv": Nv, "vs-fit": Fit, "vs-ship": Ship, "vs-sum": Sum, "vs-recap": Recap, "vs-cta": Cta };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
void YEL;
