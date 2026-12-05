// 2026/12/05 tech-ic-spec：IC 上游第 2 集「晶片的規格書」的 2D 示意卡（overlay `section` 的 kind 以 "sp-" 開頭，Hud.tsx 轉過來）。寫法照 HudCompare.tsx。
//   sp-hook 畫電路✕→寫規格書｜sp-fields 功能／速度／耗電／成本四欄｜sp-menu 辦桌單（幾桌／預算／不吃辣）｜sp-rule 辦桌單＝規格書，後面每一關照做｜
//   sp-budget 預算固定：菜多→料換便宜｜sp-ppa 速度↑→面積↑、耗電↑（PPA 只放標籤）｜sp-trade 取捨｜sp-need 客戶需求＋市場需求→規格書｜
//   sp-late 規格寫錯→後面白做｜sp-cost 越晚發現越貴（示意）｜sp-stamp 定案章→藍圖｜sp-cta 留言「規格書」。全片無公司名、無 LOGO。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";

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
const BLUE = "#2F7FE0", RED = "#D9484D", GREEN = "#2FBF71", STEEL = "#8E9BB0", DARK = "#2B2F36", BOOK = "#2F5FA8";
const GRAY = "#4A5568";
const al = (a: number) => 0.55 + 0.45 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
const Chip: React.FC<{ x: number; y: number; w: number; h?: number; t: string; a: number; c?: string; px?: number }> = ({ x, y, w, h = 60, t, a, c = H.amber, px = 30 }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h} fill={a > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={a > 0.5 ? c : STEEL} strokeWidth={a > 0.5 ? 4 : 2} />
  <text x={x + w / 2} y={y + h / 2 + px * 0.36} textAnchor="middle" style={zh(px, H.text, 900)}>{t}</text></g>);
const Doc: React.FC<{ x: number; y: number; w?: number; h?: number; a?: number }> = ({ x, y, w = 90, h = 120, a = 1 }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h} fill={BOOK} stroke={DARK} strokeWidth={2.5} /><rect x={x + 10} y={y + 14} width={w - 20} height={12} fill="#EAF2FF" />
  {[0, 1, 2].map((i) => <rect key={i} x={x + 10} y={y + 44 + i * 20} width={w - 20 - i * 12} height={6} fill="#9CC6FF" />)}<rect x={x + w} y={y + 16} width={10} height={22} fill="#F2B632" /><rect x={x + w} y={y + 52} width={10} height={22} fill="#4FA3E8" /></g>);
const Cross: React.FC<{ cx: number; cy: number; r?: number; a: number }> = ({ cx, cy, r = 26, a }) => (<g opacity={a}><circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={RED} strokeWidth={4} />
  <line x1={cx - r * 0.5} y1={cy - r * 0.5} x2={cx + r * 0.5} y2={cy + r * 0.5} stroke={RED} strokeWidth={6} /><line x1={cx + r * 0.5} y1={cy - r * 0.5} x2={cx - r * 0.5} y2={cy + r * 0.5} stroke={RED} strokeWidth={6} /></g>);
const Tick: React.FC<{ cx: number; cy: number; r?: number; a: number }> = ({ cx, cy, r = 26, a }) => (<g opacity={a}><circle cx={cx} cy={cy} r={r} fill={GREEN} /><path d={`M${cx - r * 0.5},${cy} L${cx - r * 0.1},${cy + r * 0.4} L${cx + r * 0.55},${cy - r * 0.4}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" /></g>);
const TX = (x: number, y: number, t: string, px = 30, a = 1, c: string = H.text, anchor: "start" | "middle" | "end" = "start") => <text x={x} y={y} textAnchor={anchor} style={zh(px, c, 900)} opacity={al(a)}>{t}</text>;
const WH = (o: Overlay3D) => [o.w ?? 952, o.h ?? 330] as const;

const Hook: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), dr = on(f, T(o, "draw")), dc = on(f, T(o, "doc")), sp = on(f, T(o, "spec"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={30} y={CT + 30} w={250} h={80} t="畫電路" a={dr} c={RED} px={40} /><Cross cx={326} cy={CT + 70} a={dr > 0.5 ? 1 : 0.3} />
    {TX(30, CT + 160, "不是先畫電路", 30, dr, GRAY)}
    <Arr x1={380} y={CT + 70} x2={450} c={BLUE} />
    <Doc x={470} y={CT + 10} a={dc} />{TX(470, CT + 176, "先寫一份文件", 30, dc)}
    <Chip x={620} y={CT + 30} w={300} h={80} t="規格書" a={sp} px={44} /></Sv></Card>); };
const Fields: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o); const it: [string, string][] = [["what", "功能"], ["fast", "速度"], ["pwr", "耗電"], ["cost", "成本"]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>{it.map(([id, t], i) => { const a = on(f, T(o, id)), x = 30 + i * 232;
    return (<g key={id}><rect x={x} y={CT + 10} width={212} height={150} fill={a > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={a > 0.5 ? H.amber : STEEL} strokeWidth={a > 0.5 ? 4 : 2} opacity={al(a)} />
      {i === 0 ? <g opacity={al(a)}>{[0, 1, 2].map((j) => <g key={j}><rect x={x + 30} y={CT + 30 + j * 36} width={22} height={22} fill="#FFFFFF" stroke={DARK} strokeWidth={2.5} /><rect x={x + 64} y={CT + 37 + j * 36} width={110 - j * 20} height={8} fill={DARK} />{a > 0.5 ? <path d={`M${x + 34},${CT + 42 + j * 36} L${x + 40},${CT + 48 + j * 36} L${x + 50},${CT + 34 + j * 36}`} fill="none" stroke={GREEN} strokeWidth={4} /> : null}</g>)}</g> : null}
      {i === 1 ? <g opacity={al(a)}><path d={`M${x + 36},${CT + 130} A70,70 0 0 1 ${x + 176},${CT + 130}`} fill="none" stroke={DARK} strokeWidth={6} /><line x1={x + 106} y1={CT + 130} x2={x + 106 + 52 * a} y2={CT + 130 - 52 * a * 0.9 - 14} stroke={RED} strokeWidth={5} /><circle cx={x + 106} cy={CT + 130} r={8} fill={DARK} /></g> : null}
      {i === 2 ? <g opacity={al(a)}><rect x={x + 34} y={CT + 50} width={130} height={70} fill="#FFFFFF" stroke={DARK} strokeWidth={4} /><rect x={x + 164} y={CT + 70} width={10} height={30} fill={DARK} />{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + 42 + j * 24} y={CT + 58} width={18} height={54} fill={j < 1 + Math.round(4 * a) ? GREEN : "#E5E9EF"} />)}</g> : null}
      {i === 3 ? <g opacity={al(a)}><path d={`M${x + 50},${CT + 40} L${x + 160},${CT + 40} L${x + 176},${CT + 80} L${x + 160},${CT + 124} L${x + 50},${CT + 124} Z`} fill="#F2B632" stroke={DARK} strokeWidth={3} /><circle cx={x + 66} cy={CT + 82} r={7} fill="#FFFFFF" />{TX(x + 118, CT + 96, a > 0.5 ? "＄" : "?", 44, a, DARK, "middle")}</g> : null}
      <Chip x={x} y={CT + 176} w={212} h={60} t={t} a={a} px={34} /></g>); })}</Sv></Card>); };
const Menu: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), c1 = on(f, T(o, "count")), c2 = on(f, T(o, "budget")), c3 = on(f, T(o, "chili")), ck = on(f, T(o, "cook")), by = on(f, T(o, "buy"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(c1)}><rect x={30} y={CT + 10} width={280} height={130} fill="#FFFFFF" stroke={c1 > 0.5 ? H.amber : STEEL} strokeWidth={c1 > 0.5 ? 4 : 2} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={74 + i * 56} cy={CT + 54} r={20} fill="#C8372D" />)}{TX(170, CT + 118, "幾桌", 34, c1, H.text, "middle")}</g>
    <g opacity={al(c2)}><rect x={336} y={CT + 10} width={280} height={130} fill="#FFFFFF" stroke={c2 > 0.5 ? H.amber : STEEL} strokeWidth={c2 > 0.5 ? 4 : 2} /><circle cx={476} cy={CT + 54} r={26} fill="#E3B93C" stroke={DARK} strokeWidth={3} />{TX(476, CT + 118, "預算", 34, c2, H.text, "middle")}</g>
    <g opacity={al(c3)}><rect x={642} y={CT + 10} width={280} height={130} fill="#FFFFFF" stroke={c3 > 0.5 ? H.amber : STEEL} strokeWidth={c3 > 0.5 ? 4 : 2} /><ellipse cx={782} cy={CT + 54} rx={34} ry={14} fill="#D2301F" /><Cross cx={782} cy={CT + 54} r={22} a={c3 > 0.5 ? 1 : 0.4} />{TX(782, CT + 118, "不吃辣", 34, c3, H.text, "middle")}</g>
    <Chip x={30} y={CT + 166} w={420} h={64} t="廚師照單子" a={ck} px={34} /><Arr x1={462} y={CT + 198} x2={520} c={BLUE} /><Chip x={532} y={CT + 166} w={390} h={64} t="買什麼菜、備多少" a={by} px={34} /></Sv></Card>); };
const Rule: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), ch = on(f, T(o, "chip")), gt = on(f, T(o, "gate")), sp = on(f, T(o, "spec"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={30} y={CT + 6} w={270} h={64} t="辦桌單" a={ch} px={34} />{TX(340, CT + 50, "＝", 44, ch, H.text, "middle")}<Chip x={380} y={CT + 6} w={270} h={64} t="規格書" a={ch} px={34} />
    {[0, 1, 2, 3, 4].map((i) => { const lit = gt > 0.5 && f > T(o, "gate") + 6 + i * 12; return (<g key={i} opacity={al(gt)}><rect x={30 + i * 186} y={CT + 100} width={160} height={70} fill={lit ? "#E8F8EE" : "#FFFFFF"} stroke={lit ? GREEN : STEEL} strokeWidth={lit ? 4 : 2} />
      <circle cx={110 + i * 186} cy={CT + 120} r={10} fill={lit ? GREEN : "#C9CFD8"} />{TX(110 + i * 186, CT + 164, `第 ${i + 1} 關`, 28, gt, GRAY, "middle")}</g>); })}
    {TX(30, CT + 230, "後面每一關，都照規格書做", 32, sp)}</Sv></Card>); };
const Budget: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), pl = on(f, T(o, "pull")), fx = on(f, T(o, "fixed")), ds = on(f, T(o, "dish")), ch = on(f, T(o, "cheap"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={30} y={CT + 10} w={300} h={64} t="預算固定" a={fx} px={36} />{TX(380, CT + 54, "兩件事互相拉扯", 32, pl, GRAY)}
    <Chip x={30} y={CT + 110} w={400} h={70} t="多上幾道菜　↑" a={ds} px={36} /><Arr x1={444} y={CT + 145} x2={520} c={RED} /><Chip x={532} y={CT + 110} w={390} h={70} t="料換便宜　↓" a={ch} px={36} c={RED} />
    {TX(30, CT + 232, "比喻：辦桌", 28, 1, GRAY)}</Sv></Card>); };
const Ppa: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o); const it: [string, string, string][] = [["fast", "速度 ↑", "#E5484D"], ["area", "面積 ↑", "#2FBF71"], ["power", "耗電 ↑", "#E8B21A"]], mr = on(f, T(o, "more"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>{it.map(([id, t, c], i) => { const a = on(f, T(o, id)), g = grow(f, T(o, id) + 4, 24), x = 30 + i * 304;
    return (<g key={id}><Chip x={x} y={CT + 6} w={280} h={64} t={t} a={a} px={36} c={c} /><rect x={x} y={CT + 100} width={280} height={26} fill="#EEF1F5" opacity={al(a)} /><rect x={x} y={CT + 100} width={280 * (0.35 + 0.6 * g)} height={26} fill={c} opacity={al(a)} /></g>); })}
    {TX(30, CT + 190, "塞更多電路", 32, mr)}{TX(300, CT + 190, "→ 面積變大、也更耗電", 32, mr)}{TX(30, CT + 236, "PPA：效能、功耗、面積", 28, 1, GRAY)}</Sv></Card>); };
const Trade: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), sp = on(f, T(o, "spec")), tr = on(f, T(o, "trade")), g = grow(f, T(o, "trade"), 24);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {[0, 1, 2].map((i) => <g key={i} opacity={al(sp)}><rect x={80 + i * 120} y={CT + 10} width={14} height={150} fill="#D5DBE3" stroke={DARK} strokeWidth={2} /><rect x={66 + i * 120} y={CT + 100 - 40 * g + (i === 1 ? 10 : 0)} width={42} height={22} fill={["#E5484D", "#2FBF71", "#E8B21A"][i]} stroke={DARK} strokeWidth={2} /></g>)}
    {TX(80, CT + 196, "速度　面積　耗電", 28, sp, GRAY)}
    <Chip x={470} y={CT + 30} w={450} h={90} t="寫規格　＝　取捨" a={tr} px={46} />{TX(470, CT + 176, "找到三者的平衡點，寫定數值", 30, tr)}</Sv></Card>); };
const Need: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), cd = on(f, T(o, "cond")), cu = on(f, T(o, "cust")), mk = on(f, T(o, "mkt")), nd = on(f, T(o, "need"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={30} y={CT + 10} w={330} h={74} t="客戶的需求" a={cu} px={38} c={BLUE} /><Chip x={30} y={CT + 106} w={330} h={74} t="市場的需求" a={mk} px={38} />
    <Arr x1={376} y={CT + 47} x2={560} c={BLUE} /><Arr x1={376} y={CT + 143} x2={560} c={H.amber} />
    <Doc x={600} y={CT + 26} a={nd} />{TX(730, CT + 100, "規格書", 40, nd)}
    {TX(30, CT + 232, "這些條件，通常不是工程師自己想的", 30, cd, GRAY)}</Sv></Card>); };
const Late: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), wr = on(f, T(o, "wrong")), ws = on(f, T(o, "waste")), md = on(f, T(o, "made"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={30} y={CT + 10} w={260} h={74} t="規格寫錯" a={wr} px={38} c={RED} /><Arr x1={302} y={CT + 47} x2={366} c={RED} /><Chip x={378} y={CT + 10} w={260} h={74} t="後面的工作" a={ws} px={36} /><Arr x1={650} y={CT + 47} x2={714} c={RED} /><Chip x={726} y={CT + 10} w={196} h={74} t="可能白做" a={ws} px={34} c={RED} />
    {TX(30, CT + 150, "晶片做出來才發現", 38, md)}{TX(30, CT + 214, "就更難挽回", 32, md, GRAY)}</Sv></Card>); };
const Cost: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), mk = on(f, T(o, "mask")), ag = on(f, T(o, "again")), tm = on(f, T(o, "time")), tw = on(f, T(o, "twice")); const bars: [string, number, number][] = [["規格", 40, 0.2], ["設計", 90, 0.5], ["晶片", 170, 1]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {bars.map(([t, h, u], i) => { const g = grow(f, T(o, "mask") - 20 + i * 8, 24); return (<g key={t}><rect x={40 + i * 150} y={CT + 196 - h * g} width={110} height={h * g} fill={["#2FBF71", "#E8B21A", "#E5484D"][i]} />{TX(95 + i * 150, CT + 232, t, 28, 1, GRAY, "middle")}</g>); })}
    {TX(40, CT + 24, "發現得越晚，成本越高", 28, 1, GRAY)}
    <Chip x={520} y={CT + 20} w={400} h={70} t="光罩往往得再做一次" a={Math.max(mk, ag)} px={32} c={RED} />
    <Chip x={520} y={CT + 116} w={400} h={70} t="時間和錢都再花一遍" a={Math.max(tm, tw)} px={32} c={RED} />{TX(520, CT + 232, "只重做其中幾片光罩", 30, ag, RED)}</Sv></Card>); };
const Stamp: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), dc = on(f, T(o, "doc")), ag = on(f, T(o, "argue")), pl = on(f, T(o, "plan"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Doc x={50} y={CT + 10} a={dc} />
    <g opacity={al(ag)}><rect x={190} y={CT + 30} width={130} height={56} fill="#FFFFFF" stroke={RED} strokeWidth={5} />{TX(255, CT + 68, "定案", 36, ag, RED, "middle")}</g>
    {TX(30, CT + 176, "先吵清楚", 36, ag)}<Arr x1={340} y={CT + 58} x2={460} c={BLUE} />
    <rect x={480} y={CT + 20} width={220} height={120} fill="#1F4FA8" stroke={DARK} strokeWidth={2.5} opacity={al(pl)} /><g stroke="#EAF2FF" strokeWidth={2} fill="none" opacity={al(pl)}><rect x={496} y={CT + 36} width={188} height={88} />{[0, 1, 2].map((i) => <line key={i} x1={506} y1={CT + 60 + i * 24} x2={674} y2={CT + 60 + i * 24} />)}</g>
    {TX(480, CT + 176, "才輪到畫藍圖", 36, pl)}</Sv></Card>); };
const Cta: React.FC<P> = ({ o, f, k }) => { const [W, Hh] = WH(o), kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)}><rect x={30} y={CT + 40} width={560} height={120} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} />{TX(310, CT + 120, "留言「規格書」", 56, kw, H.text, "middle")}</g>
    <g opacity={al(sd)}>{[0, 1, 2, 3].map((i) => <line key={i} x1={640} y1={CT + 50 + i * 30} x2={640 + 260 - (i % 2) * 70} y2={CT + 50 + i * 30} stroke={GRAY} strokeWidth={6} strokeDasharray="14 10" />)}{TX(640, CT + 196, "完整解說傳給你", 30, sd)}</g></Sv></Card>); };

export const IcSpecSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "sp-hook": Hook, "sp-fields": Fields, "sp-menu": Menu, "sp-rule": Rule, "sp-budget": Budget, "sp-ppa": Ppa, "sp-trade": Trade, "sp-need": Need, "sp-late": Late, "sp-cost": Cost, "sp-stamp": Stamp, "sp-cta": Cta };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
