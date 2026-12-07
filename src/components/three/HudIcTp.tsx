// 2026/12/06 tech-ic-tapeout：IC 上游第 7 集「投片、光罩、多案共乘」的 2D 示意卡（overlay section 的 kind 以 "tp-" 開頭，Hud.tsx 轉過來）。
// 畫面不放公司名稱與 LOGO、不放金額；字級一律 ≥32px；元素之間留縫、不重疊。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import { LogoSvg, logoW } from "./Brand";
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

const COINC = "#E8B73A";
const Coins: React.FC<{ x: number; y: number; n: number; a: number; w?: number }> = ({ x, y, n, a, w = 54 }) => (<g opacity={a}>
  {Array.from({ length: n }, (_, i) => <rect key={i} x={x} y={y - (i + 1) * 12} width={w} height={11} rx={4} fill={COINC} stroke={DARK} strokeWidth={2} />)}</g>);
const Slide: React.FC<{ x: number; y: number; c: string; a: number }> = ({ x, y, c, a }) => (<g opacity={a}>
  <rect x={x} y={y} width={84} height={96} fill="#EAF4FC" stroke={DARK} strokeWidth={3} /><rect x={x + 12} y={y + 14} width={34} height={12} fill={c} /><rect x={x + 18} y={y + 40} width={46} height={12} fill={c} /><rect x={x + 54} y={y + 62} width={14} height={22} fill={c} /></g>);
const Factory: React.FC<{ x: number; y: number; a: number; lit?: boolean }> = ({ x, y, a, lit }) => (<g opacity={a}>
  <rect x={x} y={y + 40} width={160} height={100} fill="#C9D2DE" stroke={DARK} strokeWidth={3} /><rect x={x + 112} y={y} width={22} height={50} fill="#8E9BB0" stroke={DARK} strokeWidth={3} />
  {[0, 1, 2].map((i) => <rect key={i} x={x + 16 + i * 46} y={y + 66} width={32} height={30} fill={lit ? "#FFE9A8" : "#BCD9F2"} stroke={DARK} strokeWidth={2} />)}</g>);
const FileIc: React.FC<{ x: number; y: number; a: number; s?: number }> = ({ x, y, a, s = 1 }) => (<g opacity={a} transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}><rect x={x} y={y} width={90} height={110} fill={PAPER} stroke={DARK} strokeWidth={3} /><rect x={x + 26} y={y + 38} width={38} height={38} fill="#9FB0CE" stroke={DARK} strokeWidth={2} />
  {[0, 1, 2].map((i) => <line key={i} x1={x + 14} x2={x + 76} y1={y + 16 + i * 0} y2={y + 16} stroke={STEEL} strokeWidth={3} />)}</g>);

const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, b = on(f, T(o, "born")), m = grow(f, T(o, "money"), 40), y = on(f, T(o, "why"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(b)}><rect x={60} y={CT + 20} width={190} height={170} fill="none" stroke={BLUE} strokeWidth={5} strokeDasharray="14 9" /><text x={155} y={CT + 118} textAnchor="middle" style={zh(60, BLUE, 900)}>?</text></g>
    <Lbl x={155} y={CT + 246} t="還沒出生" a={b} anchor="middle" />
    <Arr x1={290} y={CT + 106} x2={400} c={STEEL} w={6} />
    {[0, 1, 2, 3, 4].map((i) => <Coins key={i} x={440 + i * 74} y={CT + 196} n={Math.max(1, Math.round((i + 1) * 1.1))} a={m > i * 0.2 ? 1 : 0.15} />)}
    <Lbl x={640} y={CT + 246} t="錢先花掉了" a={m} anchor="middle" />
    <Pill x={790} y={CT + 70} w={140} t="投片" a={y} px={36} />
  </Sv></Card>);
};
const Submit: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fl = on(f, T(o, "file")), gv = on(f, T(o, "give")), tp = on(f, T(o, "tape")), md = on(f, T(o, "mold")), mk = on(f, T(o, "mask"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <FileIc x={40} y={CT + 30} a={al(fl)} s={1.5} /><Lbl x={107} y={CT + 246} t="驗收過的檔案" a={fl} anchor="middle" px={32} />
    <Arr x1={190} y={CT + 85} x2={330} c={BLUE} w={6} />
    <Factory x={350} y={CT + 10} a={al(gv)} /><Lbl x={430} y={CT + 246} t="晶圓廠" a={gv} anchor="middle" />
    <Pill x={560} y={CT + 14} w={150} t="投片" a={tp} px={38} />
    <g opacity={al(md)}><rect x={560} y={CT + 110} width={150} height={80} fill="#EFE3CC" stroke={DARK} strokeWidth={3} /><rect x={590} y={CT + 128} width={90} height={44} fill="#C9B27A" stroke={DARK} strokeWidth={2} /></g>
    <Lbl x={635} y={CT + 246} t="開模（比喻）" a={md} anchor="middle" />
    <g opacity={al(mk)}><Slide x={760} y={CT + 40} c="#2F6FD6" a={1} /><Slide x={800} y={CT + 56} c="#D9484D" a={1} /></g>
    <Lbl x={850} y={CT + 246} t="先做光罩" a={mk} anchor="middle" />
  </Sv></Card>);
};
const Mask: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fm = on(f, T(o, "film")), on1 = grow(f, T(o, "one"), 40), mn = on(f, T(o, "many")), st = on(f, T(o, "set")), rd = on(f, T(o, "ready"));
  const cs = ["#2F6FD6", "#E8B21A", "#D9484D", "#1FA39A", "#8B7CFF", "#FF7A45"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {cs.map((c, i) => <Slide key={i} x={40 + i * 78} y={CT + 20 + i * 8} c={c} a={Math.min(1, Math.max(0, on1 * 4 - i * 0.6 + (mn > 0 ? 1 : 0)))} />)}
    <Lbl x={260} y={CT + 246} t="印刷用的底片，一層一片" a={fm} anchor="middle" />
    {st > 0.01 ? <rect x={30} y={CT + 6} width={560} height={160} fill="none" stroke={H.amber} strokeWidth={5} opacity={st} /> : null}
    <Pill x={640} y={CT + 20} w={290} t="很多層＝一整套" a={Math.max(mn, st)} px={36} />
    <Pill x={640} y={CT + 120} w={290} t="做好才能開工" a={rd} px={36} />
  </Sv></Card>);
};
const Cost: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sp = on(f, T(o, "spent")), co = on(f, T(o, "cost")), df = on(f, T(o, "diff")), es = on(f, T(o, "est"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(sp)}><rect x={50} y={CT + 20} width={150} height={150} fill="none" stroke={BLUE} strokeWidth={4} strokeDasharray="12 8" /><Coins x={92} y={CT + 160} n={6} a={1} /></g>
    <Lbl x={125} y={CT + 246} t="先花錢" a={sp} anchor="middle" />
    <g opacity={al(co)}><Slide x={270} y={CT + 40} c="#2F6FD6" a={1} /><text x={420} y={CT + 106} style={zh(64, H.text, 900)}>＝ ？</text></g>
    <Lbl x={350} y={CT + 246} t="光罩要多少錢" a={co} anchor="middle" />
    {[0, 1, 2].map((i) => <rect key={i} x={610 + i * 100} y={CT + 195 - [66, 36, 54][i]} width={70} height={[66, 36, 54][i]} fill={["#8B7CFF", "#2F6FD6", "#1FA39A"][i]} opacity={al(df)} stroke={DARK} strokeWidth={3} />)}
    <Lbl x={760} y={CT + 246} t="各家估計差很多" a={df} anchor="middle" px={32} />
    <Pill x={770} y={CT + 14} w={160} t="估計" a={es} px={36} />
  </Sv></Card>);
};
const Mpw: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sm = on(f, T(o, "small")), pl = on(f, T(o, "pool")), sh = on(f, T(o, "share")), mp = on(f, T(o, "mpw")), yr = on(f, T(o, "year"));
  const cs = ["#2F6FD6", "#E8B21A", "#D9484D", "#1FA39A"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(sm) * (sh > 0.5 ? 0.3 : 1)}><Coins x={50} y={CT + 200} n={11} a={1} w={66} /></g>
    <Lbl x={84} y={CT + 246} t="整套太貴" a={sm} anchor="middle" px={32} />
    <g opacity={al(pl)}><rect x={190} y={CT + 14} width={330} height={190} fill="#EAF4FC" stroke={DARK} strokeWidth={4} />
      {cs.map((c, i) => <rect key={i} x={210 + (i % 2) * 150} y={CT + 32 + Math.floor(i / 2) * 84} width={130} height={70} fill={c} stroke="#FFFFFF" strokeWidth={2} />)}</g>
    <Lbl x={355} y={CT + 246} t="同一套光罩" a={pl} anchor="middle" />
    <g opacity={al(sh)}>{cs.map((c, i) => <g key={i}><Coins x={570 + i * 72} y={CT + 150} n={2} a={1} w={50} /><rect x={570 + i * 72} y={CT + 160} width={50} height={14} fill={c} /></g>)}</g>
    <Lbl x={720} y={CT + 246} t="像共乘分攤車資" a={sh} anchor="middle" />
    <Pill x={540} y={CT + 14} w={270} t="多案共乘 MPW" a={mp} px={34} />
    <g><rect x={824} y={CT + 14} width={112} height={84} fill="#FFFFFF" stroke={yr > 0.5 ? H.amber : "#9AA3B2"} strokeWidth={yr > 0.5 ? 5 : 1.5} /><LogoSvg id="tsmc" x={824 + (112 - logoW("tsmc", 64)) / 2} y={CT + 24} h={64} /></g>
  </Sv></Card>);
};
const End: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sn = on(f, T(o, "sent")), wt = on(f, T(o, "wait")), kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <FileIc x={40} y={CT + 30} a={al(sn)} s={1.2} /><Arr x1={160} y={CT + 85} x2={250} c={BLUE} w={6} /><Factory x={260} y={CT + 10} a={al(sn)} lit />
    <Lbl x={200} y={CT + 246} t="檔案交出去" a={sn} anchor="middle" />
    <g opacity={al(wt)}>{[0, 1, 2].map((i) => <rect key={i} x={470 + i * 40} y={CT + 100} width={30} height={30} fill="#1D2433" stroke={DARK} strokeWidth={3} />)}<text x={490} y={CT + 86} style={zh(40, BLUE, 900)}>？</text></g>
    <Lbl x={530} y={CT + 246} t="等第一批晶片" a={wt} anchor="middle" px={32} />
    <g opacity={al(kw)}><rect x={650} y={CT + 14} width={286} height={130} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} /><text x={793} y={CT + 62} textAnchor="middle" style={zh(34, H.text, 900)}>留言</text><text x={793} y={CT + 112} textAnchor="middle" style={zh(34, H.text, 900)}>「投片」</text></g>
    <Lbl x={793} y={CT + 196} t="完整解說" a={sd} anchor="middle" px={32} />
  </Sv></Card>);
};
export const IcTpSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "tp-hook": Hook, "tp-submit": Submit, "tp-mask": Mask, "tp-cost": Cost, "tp-mpw": Mpw, "tp-end": End };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
export { Card, Sv, Lbl, Pill, Arr, Check, Factory, on, grow, al, T, CT, zh, BLUE, RED, GREEN, STEEL, DARK, NAVY, CORAL, BPP, CU, PAPER, SQ };
