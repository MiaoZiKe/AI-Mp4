// 2026/12/06 tech-ic-signoff：IC 上游系列第 6 集「交件前最後驗收：驗屋，順便預留體檢孔（簽核、可測試設計）」的 2D 示意卡（overlay `section` 的 kind 以 "so-" 開頭，Hud.tsx 轉過來）。寫法照 HudIcPd.tsx。
//   so-hook 電路圖→驗收章｜so-four 四格驗收單｜so-house 驗屋打勾、一項沒過不能交件｜so-hatch 牆上檢修孔＝晶片測試電路｜so-where 測試電路放哪一關各家不同｜so-end 全綠→簽名→交給晶圓廠＋留言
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

// ── so-hook：電路圖 → 驗收章 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ci = on(f, T(o, "circuit")), no = on(f, T(o, "no")), ck = on(f, T(o, "check"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Circuit x={40} y={CT + 12} w={260} h={190} a={al(ci)} /><Lbl x={170} y={CT + 246} t="排好的電路圖" a={ci} anchor="middle" />
    <Arr x1={320} y={CT + 106} x2={460} c={STEEL} w={6} />
    <g opacity={al(no)}><circle cx={400} cy={CT + 50} r={24} fill={RED} /><path d={`M390,${CT + 40} L410,${CT + 60} M410,${CT + 40} L390,${CT + 60}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" /></g>
    <Lbl x={400} y={CT + 246} t="還不行" a={no} anchor="middle" />
    <g opacity={al(ck)}><rect x={480} y={CT + 12} width={300} height={190} fill="#FFFFFF" stroke={DARK} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={504 + (i % 2) * 130} y={CT + 34 + Math.floor(i / 2) * 78} width={108} height={58} fill="none" stroke={STEEL} strokeWidth={3} strokeDasharray="8 5" />)}</g>
    <Lbl x={630} y={CT + 246} t="最後一關驗收" a={ck} anchor="middle" />
    <Pill x={800} y={CT + 70} w={130} t="簽核" a={ck} px={36} />
  </Sv></Card>);
};
// ── so-four：簽核四項 ──
const Four: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, a1 = on(f, T(o, "time")), a2 = on(f, T(o, "power")), a3 = on(f, T(o, "space")), a4 = on(f, T(o, "match")), a0 = on(f, T(o, "sign"));
  const items = [["訊號不遲到", a1], ["耗電沒超標", a2], ["線距夠遠", a3], ["對得上藍圖", a4]] as const;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {items.map(([t, a], i) => (<g key={i}><rect x={40 + (i % 2) * 450} y={CT + 6 + Math.floor(i / 2) * 100} width={420} height={84} fill={a > 0.5 ? "#EAF7EF" : "#FFFFFF"} stroke={a > 0.5 ? GREEN : STEEL} strokeWidth={a > 0.5 ? 4 : 2} opacity={al(a)} />
      <text x={64 + (i % 2) * 450} y={CT + 60 + Math.floor(i / 2) * 100} style={zh(40, H.text, 900)} opacity={al(a)}>{t}</text>
      <Check x={410 + (i % 2) * 450} y={CT + 48 + Math.floor(i / 2) * 100} a={a} /></g>))}
    <Pill x={290} y={CT + 214} w={380} t="四項都過才簽核" a={a0} px={36} />
  </Sv></Card>);
};
// ── so-house：驗屋打勾，一項沒過不能交件 ──
const House: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, hs = on(f, T(o, "house")), ck = grow(f, T(o, "tick"), 36), fl = on(f, T(o, "fail")), sg = on(f, T(o, "sign"));
  const rows = ["水電", "門窗", "牆面"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(hs)}><rect x={50} y={CT + 70} width={200} height={130} fill="#F1E6D2" stroke={DARK} strokeWidth={3} /><path d={`M36,${CT + 74} L150,${CT + 8} L264,${CT + 74} Z`} fill={CORAL} stroke={DARK} strokeWidth={3} />
      <rect x={130} y={CT + 130} width={42} height={70} fill="#8A6A3C" stroke={DARK} strokeWidth={2} /><rect x={70} y={CT + 100} width={36} height={36} fill="#BCD9F2" stroke={DARK} strokeWidth={2} /><rect x={196} y={CT + 100} width={36} height={36} fill="#BCD9F2" stroke={DARK} strokeWidth={2} /></g>
    <Lbl x={150} y={CT + 246} t="交屋前驗屋" a={hs} anchor="middle" />
    <g opacity={al(hs)}><rect x={310} y={CT + 6} width={330} height={218} fill="#FFFFFF" stroke={DARK} strokeWidth={3} />
      {rows.map((r, i) => { const a = Math.min(1, Math.max(0, ck * 3 - i)); return (<g key={i}><text x={334} y={CT + 62 + i * 62} style={zh(38, H.text, 900)}>{r}</text><Check x={590} y={CT + 48 + i * 62} a={a} /></g>); })}</g>
    <g opacity={al(fl)}><circle cx={750} cy={CT + 70} r={36} fill={RED} /><path d={`M734,${CT + 54} L766,${CT + 86} M766,${CT + 54} L734,${CT + 86}`} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" /></g>
    <Lbl x={750} y={CT + 160} t="一項沒過" a={fl} anchor="middle" /><Lbl x={750} y={CT + 206} t="不能交件" a={fl} anchor="middle" c={RED} />
    <Pill x={800} y={CT + 20} w={130} t="簽名" a={sg} px={34} />
  </Sv></Card>);
};
// ── so-hatch：牆上檢修孔＝晶片測試電路 ──
const Hatch: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, wl = on(f, T(o, "wall")), op = grow(f, T(o, "hatch"), 24), ch = on(f, T(o, "chip")), ts = on(f, T(o, "test"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={40} y={CT + 10} width={330} height={200} fill="#F1E6D2" stroke={DARK} strokeWidth={3} opacity={al(wl)} />
    <g opacity={al(wl)}><rect x={150} y={CT + 56} width={110} height={100} fill={op > 0.5 ? "#2B2F36" : "#E2D3B6"} stroke={DARK} strokeWidth={3} />
      {op > 0.5 ? <path d={`M170,${CT + 80} H240 M170,${CT + 106} H240 M170,${CT + 132} H240`} stroke={CU} strokeWidth={6} /> : null}
      {[[158, 64], [246, 64], [158, 144], [246, 144]].map(([x, y], i) => <circle key={i} cx={x} cy={CT + y} r={5} fill={STEEL} />)}</g>
    <Lbl x={205} y={CT + 246} t="牆上的檢修孔" a={wl} anchor="middle" />
    <Arr x1={390} y={CT + 106} x2={470} c={STEEL} w={5} />
    <g opacity={al(ch)}><rect x={490} y={CT + 10} width={260} height={200} fill="#1D2433" stroke={DARK} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={520 + i * 38} y={CT + 140} width={28} height={28} fill="#F5B83D" stroke="#FFFFFF" strokeWidth={1.5} />)}
      <rect x={530} y={CT + 40} width={80} height={60} fill="#2F6FD6" stroke="#FFFFFF" strokeWidth={1.5} /><rect x={630} y={CT + 40} width={80} height={60} fill="#1FA39A" stroke="#FFFFFF" strokeWidth={1.5} /></g>
    <Lbl x={620} y={CT + 246} t="先留測試用的電路" a={ch} anchor="middle" />
    <g opacity={al(ts)}><circle cx={850} cy={CT + 150} r={26} fill={GREEN} /><path d={`M850,${CT + 126} V${CT + 60}`} stroke={STEEL} strokeWidth={6} /><path d={`M752,${CT + 154} H824`} stroke={BLUE} strokeWidth={5} strokeDasharray="10 7" /></g>
    <Lbl x={850} y={CT + 246} t="做好後從這查" a={ts} anchor="middle" />
  </Sv></Card>);
};
// ── so-where：測試電路放在哪一關，各家不同（三個位置同等重量）──
const Where: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fl = on(f, T(o, "flow")), p1 = on(f, T(o, "early")), p2 = on(f, T(o, "mid")), p3 = on(f, T(o, "late")), df = on(f, T(o, "differ"));
  const xs = [70, 330, 590];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(fl)}>{[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 232} y={CT + 110} width={200} height={70} fill={SQ[i]} stroke={DARK} strokeWidth={3} />)}</g>
    {[p1, p2, p3].map((a, i) => <g key={i} opacity={a > 0.01 ? 1 : 0}><rect x={xs[i] + 40} y={CT + 20} width={100} height={60} fill="#F5B83D" stroke={DARK} strokeWidth={3} /><path d={`M${xs[i] + 90},${CT + 80} V${CT + 108}`} stroke={DARK} strokeWidth={4} /></g>)}
    <Lbl x={476} y={CT + 246} t="放在哪一關，各家做法不同" a={df} anchor="middle" px={36} />
  </Sv></Card>);
};
// ── so-end：全綠 → 簽名 → 交給晶圓廠＋留言「晶片驗收」──
const End: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ck = grow(f, T(o, "pass"), 30), sg = on(f, T(o, "give")), kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g>{[0, 1, 2, 3].map((i) => { const a = Math.min(1, Math.max(0, ck * 5 - i)); return (<g key={i}><rect x={40 + (i % 2) * 120} y={CT + 12 + Math.floor(i / 2) * 90} width={100} height={74} fill={a > 0.5 ? "#EAF7EF" : "#FFFFFF"} stroke={a > 0.5 ? GREEN : STEEL} strokeWidth={3} /><Check x={90 + (i % 2) * 120} y={CT + 49 + Math.floor(i / 2) * 90} a={a} /></g>); })}</g>
    <Lbl x={140} y={CT + 226} t="驗收全過" a={ck} anchor="middle" />
    <Arr x1={300} y={CT + 100} x2={400} c={BLUE} w={6} />
    <g opacity={al(sg)}><rect x={420} y={CT + 40} width={110} height={130} fill={PAPER} stroke={DARK} strokeWidth={3} /><rect x={560} y={CT + 70} width={150} height={100} fill="#9FB0CE" stroke={DARK} strokeWidth={3} /><rect x={650} y={CT + 30} width={26} height={44} fill="#9FB0CE" stroke={DARK} strokeWidth={3} /></g>
    <Lbl x={565} y={CT + 226} t="交給晶圓廠" a={sg} anchor="middle" />
    <g opacity={al(kw)}><rect x={722} y={CT + 14} width={214} height={130} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} /><text x={829} y={CT + 62} textAnchor="middle" style={zh(34, H.text, 900)}>留言</text><text x={829} y={CT + 112} textAnchor="middle" style={zh(34, H.text, 900)}>「晶片驗收」</text></g>
    <Lbl x={829} y={CT + 196} t="完整解說" a={sd} anchor="middle" px={32} />
  </Sv></Card>);
};
export const IcSoSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "so-hook": Hook, "so-four": Four, "so-house": House, "so-hatch": Hatch, "so-where": Where, "so-end": End };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
