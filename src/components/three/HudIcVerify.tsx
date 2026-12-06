// 2026/12/06 tech-ic-verify：IC 上游系列第 4 集「反覆檢查：驗證」的 2D 示意卡（overlay `section` 的 kind 以 "iv-" 開頭，Hud.tsx 轉過來）。寫法照 HudIcArch.tsx。
//   iv-hook 晶片設計最花時間的是檢查｜iv-sim 輸入 → 藍圖 → 輸出對答案（示意）｜iv-proof 稿紙三校＋改錯成本階梯（示意，非實際金額）｜
//   iv-mask 做好才發現錯 → 舊光罩作廢 → 換新光罩 → 再跑一輪｜iv-ratio 檢查占工時：最高約七成，非平均｜iv-eda 設計軟體（模擬、找錯、對答案＋三家公司 LOGO 依念稿順序亮起）｜
//   iv-end 確認沒錯 → 藍圖排成電路＋留言「晶片校對」。
// 公司只在 iv-eda 出現（新思、益華、西門子，官方 LOGO 原檔，Brand.tsx；不重畫、不改色、不淡化）；成本只用長條高低表示；字級一律 ≥32px（zh() 下限）。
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
const BLUE = "#2F7FE0", RED = "#D9484D", GREEN = "#2FBF71", STEEL = "#8E9BB0", DARK = "#2B2F36", NAVY = "#2E3A55", CORAL = "#E8613C", PAPER = "#FFFDF7", BPP = "#DCEBFF", CU = "#E39A5C";
const SQ = ["#2F6FD6", "#E8B21A", "#D9484D", "#1FA39A"];
const al = (a: number) => 0.55 + 0.45 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
const Box: React.FC<{ x: number; y: number; w: number; h?: number; t: string; a: number; c?: string; px?: number }> = ({ x, y, w, h = 60, t, a, c = H.amber, px = 32 }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h} fill={a > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={a > 0.5 ? c : STEEL} strokeWidth={a > 0.5 ? 4 : 2} />
  <text x={x + w / 2} y={y + h / 2 + Math.max(px, 32) * 0.36} textAnchor="middle" style={zh(px, H.text, 900)}>{t}</text></g>);
const Check: React.FC<{ x: number; y: number; a: number; s?: number }> = ({ x, y, a, s = 1 }) => (a > 0.01 ? <g opacity={a} transform={`translate(${x},${y}) scale(${s * (0.7 + 0.3 * a)})`}><circle r={20} fill={GREEN} /><path d="M-9,1 L-3,8 L10,-7" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g> : null);
const Cross: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (a > 0.01 ? <g opacity={a} transform={`translate(${x},${y})`}><circle r={20} fill={RED} /><path d="M-7,-7 L7,7 M7,-7 L-7,7" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" /></g> : null);
// 晶片小圖：基板、晶粒、銲墊環、細格線；bp＝藍圖描圖紙（虛線框）
const ChipIcon: React.FC<{ x: number; y: number; s: number; bp?: number }> = ({ x, y, s, bp = 0 }) => {
  const n = 10, pads: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) { const u = 22 + ((s - 44) / n) * (i + 0.5); pads.push(<rect key={`t${i}`} x={u - 3} y={14} width={6} height={6} fill="#D8B04A" />, <rect key={`b${i}`} x={u - 3} y={s - 20} width={6} height={6} fill="#D8B04A" />, <rect key={`l${i}`} x={14} y={u - 3} width={6} height={6} fill="#D8B04A" />, <rect key={`r${i}`} x={s - 20} y={u - 3} width={6} height={6} fill="#D8B04A" />); }
  return (<g transform={`translate(${x},${y})`}>
    <rect width={s} height={s} fill="#2F7A4A" stroke={DARK} strokeWidth={3} /><rect x={8} y={8} width={s - 16} height={s - 16} fill="#9FB0CE" stroke={DARK} strokeWidth={2} />{pads}
    {Array.from({ length: 4 }, (_, i) => <g key={i}><line x1={30} x2={s - 30} y1={30 + i * ((s - 60) / 3)} y2={30 + i * ((s - 60) / 3)} stroke="#56637C" strokeWidth={0.8} /><line y1={30} y2={s - 30} x1={30 + i * ((s - 60) / 3)} x2={30 + i * ((s - 60) / 3)} stroke="#56637C" strokeWidth={0.8} /></g>)}
    {bp > 0 ? <g opacity={bp}><rect x={26} y={26} width={s - 52} height={s - 52} fill={BPP} opacity={0.7} /><path d={`M${s * 0.25},${s * 0.35} H${s * 0.7} V${s * 0.65} M${s * 0.3},${s * 0.6} H${s * 0.5}`} fill="none" stroke={BLUE} strokeWidth={3} /><rect x={2} y={2} width={s - 4} height={s - 4} fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="8 5" /></g> : null}</g>);
};
// 光罩小圖：淡青石英板、鉻框、電路圖案虛線、銲墊
const MaskIcon: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (<g transform={`translate(${x},${y})`}>
  <rect width={w} height={h} fill="#CFE9F2" stroke="#3B4250" strokeWidth={5} />
  {[0.3, 0.5, 0.7].map((u, i) => <line key={`h${i}`} x1={w * 0.18} x2={w * 0.82} y1={h * u} y2={h * u} stroke="#3B4250" strokeWidth={3} strokeDasharray="10 6" />)}
  {[0.35, 0.65].map((u, i) => <line key={`v${i}`} y1={h * 0.2} y2={h * 0.8} x1={w * u} x2={w * u} stroke="#3B4250" strokeWidth={3} strokeDasharray="10 6" />)}
  {[0.2, 0.4, 0.6, 0.8].flatMap((v) => [0.08, 0.88].map((u) => <rect key={`${u}${v}`} x={w * u} y={h * v - 5} width={10} height={10} fill="#D8B04A" />))}</g>);

// ── iv-hook：晶片設計最花時間的是檢查 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ch = on(f, T(o, "chip")), ms = on(f, T(o, "most")), dr = on(f, T(o, "draw")), ck = grow(f, T(o, "check"), 18);
  const mx = 70 + ck * 90, my = CT + 60 + ck * 70;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(ch)}><ChipIcon x={36} y={CT + 14} s={200} bp={ch} /></g>
    {ck > 0.01 ? <g opacity={ck} transform={`translate(${mx},${my})`}><circle r={40} fill="#FFFFFF" opacity={0.3} stroke={NAVY} strokeWidth={7} /><line x1={28} y1={28} x2={62} y2={62} stroke={NAVY} strokeWidth={10} strokeLinecap="round" /></g> : null}
    <text x={290} y={CT + 46} style={zh(34, H.text2, 800)} opacity={al(ms)}>最花時間的是？</text>
    <g opacity={al(dr)}><rect x={290} y={CT + 76} width={260} height={92} fill="#FFFFFF" stroke={STEEL} strokeWidth={2} /><text x={420} y={CT + 136} textAnchor="middle" style={zh(44, H.text2, 900)}>畫藍圖</text>
      <Cross x={548} y={CT + 78} a={dr} /></g>
    <g opacity={al(ck)}><rect x={590} y={CT + 76} width={320} height={92} fill={ck > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={ck > 0.5 ? H.amber : STEEL} strokeWidth={ck > 0.5 ? 5 : 2} />
      <text x={750} y={CT + 138} textAnchor="middle" style={zh(52, H.text, 900)}>檢查</text></g>
    <text x={290} y={CT + 230} style={zh(32, H.text, 900)} opacity={al(ck)}>驗證＝確認設計沒有寫錯</text>
  </Sv></Card>);
};
// ── iv-sim：輸入 → 藍圖 → 輸出對答案（示意）──
const Sim: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bp = on(f, T(o, "bp")), en = on(f, T(o, "eng")), sm = on(f, T(o, "sim")), ip = on(f, T(o, "input")), rt = on(f, T(o, "right"));
  const run = f >= T(o, "sim") ? ((f - T(o, "sim")) % 40) / 40 : 0;
  const ck = (j: number) => (j === 2 ? on(f, T(o, "right") + 4) : on(f, T(o, "input") + j * 8));
  const out = ["#2F6FD6", "#E8B21A", f >= T(o, "right") + 4 ? "#D9484D" : "#1FA39A", "#1FA39A"], ans = ["#2F6FD6", "#E8B21A", "#D9484D", "#1FA39A"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(sm)}>{SQ.map((c, i) => <rect key={i} x={40} y={CT + 12 + i * 50} width={40} height={40} fill={c} stroke={DARK} strokeWidth={2} />)}
      {sm > 0.5 ? <rect x={96 + run * 90} y={CT + 92} width={30} height={30} fill={SQ[Math.floor((f - T(o, "sim")) / 40) % 4]} stroke={DARK} strokeWidth={2} opacity={Math.min(1, (1 - run) * 4)} /> : null}
      <text x={60} y={CT + 246} textAnchor="middle" style={zh(32, H.text, 900)}>輸入</text></g>
    <Arr x1={130} y={CT + 108} x2={222} c={BLUE} />
    <g opacity={al(Math.max(bp, en))}><rect x={232} y={CT + 12} width={200} height={190} fill={BPP} stroke={BLUE} strokeWidth={4} strokeDasharray="10 6" />
      <path d="M262,110 H400 M300,70 V170 M300,140 H380 V90" transform={`translate(0,${CT - 40})`} fill="none" stroke={BLUE} strokeWidth={4} />
      <text x={332} y={CT + 246} textAnchor="middle" style={zh(32, H.text, 900)}>藍圖</text></g>
    <Arr x1={442} y={CT + 108} x2={500} c={BLUE} />
    <g opacity={al(ip)}>
      <text x={512} y={CT + 52} style={zh(32, H.text, 900)}>輸出</text><text x={512} y={CT + 118} style={zh(32, H.text, 900)}>答案</text>
      {out.map((c, j) => <rect key={`o${j}`} x={600 + j * 76} y={CT + 16} width={50} height={46} fill={c} stroke={DARK} strokeWidth={2} />)}
      {ans.map((c, j) => <rect key={`a${j}`} x={600 + j * 76} y={CT + 82} width={50} height={46} fill={c} stroke={DARK} strokeWidth={2} />)}
      {[0, 1, 2, 3].map((j) => (j === 2 && f < T(o, "right") + 4 ? <Cross key={j} x={625 + j * 76} y={CT + 160} a={on(f, T(o, "input") + 16)} /> : <Check key={j} x={625 + j * 76} y={CT + 160} a={ck(j)} />))}
    </g>
    <text x={512} y={CT + 246} style={zh(32, H.text, 900)} opacity={al(rt)}>不管輸入什麼，結果都對</text>
  </Sv></Card>);
};
// ── iv-proof：稿紙三校＋改錯成本階梯（示意，非實際金額）──
const Proof: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bk = on(f, T(o, "book")), st = on(f, T(o, "start")), lt = on(f, T(o, "late")), cs = on(f, T(o, "cost"));
  const sh = [on(f, T(o, "p1")), on(f, T(o, "p2")), on(f, T(o, "p3"))];
  const bars: [number, number, string][] = [[grow(f, T(o, "late"), 20), 50, STEEL], [grow(f, T(o, "late") + 12, 20), 100, "#5F6B80"], [grow(f, T(o, "cost"), 20), 160, CORAL]];
  const nm = ["一校", "二校", "三校"], errs = [3, 2, 1];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {sh.map((a, i) => (<g key={i} opacity={i === 0 ? Math.max(al(bk) * 0.6, a) : al(a) * (0.3 + 0.7 * a)} transform={`translate(${30 + i * 124},${CT + 10})`}>
      <rect width={112} height={196} fill={PAPER} stroke={a > 0.5 ? H.amber : DARK} strokeWidth={a > 0.5 ? 4 : 2} />
      <text x={56} y={42} textAnchor="middle" style={zh(32, H.text, 900)}>{nm[i]}</text>
      {Array.from({ length: 6 }, (_, r) => <line key={r} x1={14} x2={50 + ((r * 41 + i * 13) % 48)} y1={74 + r * 20} y2={74 + r * 20} stroke="#9AA6B8" strokeWidth={3} />)}
      {Array.from({ length: errs[i] }, (_, e) => <ellipse key={e} cx={34 + e * 26} cy={94 + e * 34} rx={14} ry={10} fill="none" stroke={RED} strokeWidth={3} />)}</g>))}
    <text x={30} y={CT + 246} style={zh(32, H.text, 900)} opacity={al(st)}>寫完只是開始</text>
    <text x={420} y={CT + 34} style={zh(32, H.text2, 800)} opacity={al(lt)}>示意，非實際金額</text>
    <text x={420} y={CT + 84} style={zh(32, H.text, 900)} opacity={al(cs)}>越晚越貴</text>
    <line x1={430} y1={CT + 210} x2={900} y2={CT + 210} stroke={DARK} strokeWidth={3} opacity={al(lt)} />
    {bars.map(([g, h, c], i) => (<g key={i}><rect x={600 + i * 110 - 50} y={CT + 210 - h * g} width={90} height={h * g} fill={c} stroke={i === 2 && cs > 0.5 ? H.amber : DARK} strokeWidth={i === 2 && cs > 0.5 ? 5 : 2} />
      <text x={600 + i * 110 - 5} y={CT + 248} textAnchor="middle" style={zh(32, H.text, 900)} opacity={al(g)}>{nm[i]}</text></g>))}
  </Sv></Card>);
};
// ── iv-mask：做好才發現錯 → 舊光罩作廢 → 換新光罩 → 再跑一輪 ──
const Mask: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, hs = on(f, T(o, "harsh")), fd = on(f, T(o, "found")), mk = on(f, T(o, "mask")), tp = grow(f, T(o, "tmpl"), 24), ag = on(f, T(o, "again")), mn = on(f, T(o, "money"));
  const spin = f >= T(o, "again") ? (f - T(o, "again")) * 6 : 0;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(hs)}><ChipIcon x={50} y={CT + 14} s={150} />
      {fd > 0.01 ? <g opacity={fd}><circle cx={168} cy={CT + 44} r={24} fill="none" stroke={RED} strokeWidth={6} /><circle cx={168} cy={CT + 44} r={7} fill={RED} /></g> : null}
      <text x={125} y={CT + 204} textAnchor="middle" style={zh(32, H.text, 900)} opacity={al(fd)}>做好才發現錯</text></g>
    <Arr x1={232} y={CT + 90} x2={272} c={BLUE} />
    <g opacity={al(mk)}><MaskIcon x={286} y={CT + 20} w={190} h={140} />
      {mk > 0.01 ? <path d={`M296,${CT + 30} L466,${CT + 150} M466,${CT + 30} L296,${CT + 150}`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={mk} /> : null}
      <text x={381} y={CT + 204} textAnchor="middle" style={zh(32, H.text, 900)}>舊光罩作廢</text></g>
    <Arr x1={490} y={CT + 90} x2={530} c={BLUE} />
    <g opacity={al(tp)}><g transform={`translate(${(1 - tp) * 120},0)`} opacity={tp}><MaskIcon x={544} y={CT + 20} w={190} h={140} /></g>
      <text x={639} y={CT + 204} textAnchor="middle" style={zh(32, H.text, 900)}>換新光罩</text></g>
    <g opacity={al(ag)}><g transform={`translate(848,${CT + 90}) rotate(${spin})`}><path d="M0,-52 A52,52 0 1 1 -45,26" fill="none" stroke={BLUE} strokeWidth={9} /><path d="M-58,14 L-45,40 L-26,18 Z" fill={BLUE} /></g>
      <text x={848} y={CT + 204} textAnchor="middle" style={zh(32, H.text, 900)}>再跑一輪</text></g>
    <text x={30} y={CT + 250} style={zh(32, H.text, 900)} opacity={al(tp)}>光罩＝印電路圖案的模板</text>
    <text x={560} y={CT + 250} style={zh(32, CORAL, 900)} opacity={al(mn)}>賠：時間＋大筆費用</text>
  </Sv></Card>);
};
// ── iv-ratio：檢查占工時，最高約七成，非平均 ──
const Ratio: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sv = on(f, T(o, "survey")), sh = on(f, T(o, "share")), sev = grow(f, T(o, "seven"), 26), tm = on(f, T(o, "team")), ms = on(f, T(o, "most"));
  const X0 = 30, BW = 892, dx = X0 + BW * 0.3, cw = (X0 + BW - dx) * sev, glow = ms > 0 ? 3 + 3 * (0.5 + 0.5 * Math.sin((f - T(o, "most")) / 4)) : 0;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={30} y={CT + 42} style={zh(32, H.text2, 800)} opacity={al(sv)}>業界調查</text>
    <text x={190} y={CT + 42} style={zh(32, H.text, 900)} opacity={al(sh)}>檢查占的工時</text>
    <g opacity={al(sev)}><rect x={584} y={CT + 6} width={338} height={50} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} /><text x={753} y={CT + 43} textAnchor="middle" style={zh(32, H.text, 900)}>最高約七成，非平均</text></g>
    <rect x={X0} y={CT + 78} width={BW} height={96} fill="#E6EAF0" stroke={DARK} strokeWidth={2} />
    <rect x={X0} y={CT + 78} width={BW * 0.3} height={96} fill="#A9B5C7" stroke={DARK} strokeWidth={2} />
    <text x={X0 + BW * 0.15} y={CT + 138} textAnchor="middle" style={zh(36, H.text, 900)}>設計</text>
    {cw > 1 ? <rect x={dx} y={CT + 78} width={cw} height={96} fill={NAVY} stroke={ms > 0 ? H.amber : DARK} strokeWidth={ms > 0 ? glow : 2} /> : null}
    <text x={dx + (X0 + BW - dx) / 2} y={CT + 140} textAnchor="middle" style={zh(40, "#FFFFFF", 900)} opacity={sev > 0.9 ? 1 : 0}>檢查　最高約七成</text>
    <text x={30} y={CT + 236} style={zh(32, H.text2, 800)} opacity={al(tm)}>設計團隊的時間</text>
    <g opacity={al(ms)}><rect x={300} y={CT + 196} width={360} height={56} fill={ms > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={ms > 0.5 ? H.amber : STEEL} strokeWidth={ms > 0.5 ? 4 : 2} />
      <text x={480} y={CT + 236} textAnchor="middle" style={zh(34, H.text, 900)}>大半花在找錯</text></g>
  </Sv></Card>);
};
const LogoPlate: React.FC<{ id: string; x: number; y: number; w: number; h: number; a: number; lh?: number }> = ({ id, x, y, w, h, a, lh = 52 }) => {
  const lw0 = logoW(id, lh), sc = Math.min(1, (w - 20) / lw0, (h - 8) / lh), lw = lw0 * sc, hh = lh * sc;
  return (<g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : "#9AA3B2"} strokeWidth={a > 0.5 ? 5 : 1.5} />
    <LogoSvg id={id} x={x + (w - lw) / 2} y={y + (h - hh) / 2} h={hh} /></g>);
};
// ── iv-eda：設計軟體（模擬、找錯、對答案；三家公司 LOGO 依念稿順序亮起）──
const Eda: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fd = on(f, T(o, "find")), sf = on(f, T(o, "soft")), sl = on(f, T(o, "sell"));
  const blk: [string, number][] = [["模擬", on(f, T(o, "soft"))], ["找錯", Math.max(fd, on(f, T(o, "soft") + 8))], ["對答案", on(f, T(o, "soft") + 16)]];
  const co = [on(f, T(o, "syn")), on(f, T(o, "cad")), on(f, T(o, "sie"))];
  const wave = Array.from({ length: 28 }, (_, i) => `${i ? "L" : "M"}${52 + i * 13},${CT + 196 + 16 * Math.sin(i * 0.8 + f / 6)}`).join(" ");
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(sf)}><rect x={30} y={CT + 6} width={400} height={240} fill="#1D2433" stroke={DARK} strokeWidth={3} /><rect x={30} y={CT + 6} width={400} height={30} fill="#3E4A60" />
      {[0, 1, 2].map((i) => <circle key={i} cx={50 + i * 20} cy={CT + 21} r={6} fill={["#E5484D", "#F2B632", "#2FBF71"][i]} />)}
      {blk.map(([t, a], i) => (<g key={t}><rect x={40 + i * 122} y={CT + 56} width={114} height={90} fill={a > 0.5 ? "#2F6FD6" : "#3E4A60"} stroke={a > 0.5 ? H.amber : STEEL} strokeWidth={a > 0.5 ? 4 : 2} />
        <text x={97 + i * 122} y={CT + 112} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>{t}</text></g>))}
      <path d={wave} fill="none" stroke="#4FD8F0" strokeWidth={3} /></g>
    <text x={450} y={CT + 46} style={zh(34, H.text, 900)} opacity={al(fd)}>找錯也用設計軟體</text>
    {(["synopsys", "cadence", "siemens"] as const).map((id, i) => <LogoPlate key={id} id={id} x={450 + i * 162} y={CT + 76} w={150} h={110} a={co[i]} />)}
    <text x={450} y={CT + 236} style={zh(32, H.text, 900)} opacity={al(sl)}>有公司專門在賣</text>
  </Sv></Card>);
};
// ── iv-end：確認沒錯 → 藍圖排成電路＋留言「晶片校對」──
const End: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, okA = on(f, T(o, "ok")), ly = grow(f, T(o, "lay"), 20), rl = on(f, T(o, "real")), kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {Array.from({ length: 6 }, (_, i) => { const g = on(f, T(o, "ok") + i * 6); return <circle key={i} cx={52 + i * 38} cy={CT + 30} r={14} fill={g > 0.5 ? GREEN : "#C9CFD8"} stroke={DARK} strokeWidth={2} />; })}
    <text x={290} y={CT + 42} style={zh(32, H.text, 900)} opacity={al(okA)}>確認沒錯</text>
    <g opacity={al(ly)}><rect x={30} y={CT + 70} width={170} height={176} fill={BPP} stroke={BLUE} strokeWidth={3} strokeDasharray="9 6" />
      <path d={`M50,${CT + 100} H180 M80,${CT + 100} V${CT + 190} M80,${CT + 150} H160 V${CT + 120}`} fill="none" stroke={BLUE} strokeWidth={4} />
      <text x={115} y={CT + 236} textAnchor="middle" style={zh(32, H.text, 900)}>藍圖</text></g>
    <Arr x1={208} y={CT + 150} x2={256} c={BLUE} />
    <g opacity={al(rl)}><rect x={264} y={CT + 70} width={176} height={176} fill="#1D2433" stroke={DARK} strokeWidth={3} />
      <path d={`M284,${CT + 100} H420 M314,${CT + 100} V${CT + 190} M314,${CT + 150} H400 V${CT + 120}`} fill="none" stroke={CU} strokeWidth={7} />
      <text x={352} y={CT + 236} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>電路</text></g>
    <g opacity={al(kw)}><rect x={480} y={CT + 60} width={440} height={100} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} /><text x={700} y={CT + 126} textAnchor="middle" style={zh(46, H.text, 900)}>留言「晶片校對」</text></g>
    <text x={480} y={CT + 236} style={zh(32, H.text, 900)} opacity={al(sd)}>完整解說傳給你</text>
  </Sv></Card>);
};
export const IcVerifySection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "iv-hook": Hook, "iv-sim": Sim, "iv-proof": Proof, "iv-mask": Mask, "iv-ratio": Ratio, "iv-eda": Eda, "iv-end": End };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
