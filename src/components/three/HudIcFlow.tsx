// 2026/12/05 tech-ic-flow：IC 上游系列第 1 集「一顆晶片從想法到大量生產，要過哪幾關？」的 2D 示意卡（overlay `section` 的 kind 以 "icf-" 開頭，Hud.tsx 轉過來）。寫法照 HudCompare.tsx。
//   icf-hook 封面問句＋三顆晶片＋一條路｜icf-house 蓋房子＝晶片設計、營造廠＝晶圓廠、前幾關都在電腦裡｜icf-design ①規格書 ②畫藍圖（RTL）③反覆檢查（驗證）｜
//   icf-layout ④排電路（擺放、繞線）⑤總驗收（簽核）｜icf-mask ⑥交件・做光罩（投片）、光罩＝底片、改光罩＝花時間也花錢｜icf-bring ⑦點亮・改版 ⑧大量生產｜
//   icf-co1 設計服務：創意電子、世芯（罩住④～⑧）｜icf-co2 電路授權：力旺（指向②藍圖）｜icf-recap 八關總覽條（①規格書再亮一次）｜icf-cta 留言「晶片流程」。
// 公司名只有創意電子、世芯、力旺三家；Commons 與官網都沒有原檔（tech-upstream assets.md 同結論）→ 白底深色字文字名牌，不仿商標、不重畫 LOGO。不畫人、不放英文句子（RTL 只放標籤）。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";

const zh = (px: number, color: string = H.text, w = 800): React.CSSProperties => ({ fontFamily: FONT_ZH, fontSize: px, fill: color, color, fontWeight: w, whiteSpace: "nowrap" });
const onC = (bg: string) => (bg === H.amber ? ((H as any).onAmber ?? H.onAccent) : H.onAccent);
type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const T = (o: Overlay3D, n: string) => ((o as any).t?.[n]?.at ?? o.at) as number;
const CT = CARD_CONTENT_TOP;
const Card: React.FC<{ o: Overlay3D; k: number; W: number; Hh: number; children: React.ReactNode }> = ({ o, k, W, Hh, children }) => (
  <div style={{ position: "absolute", left: o.x ?? 64, top: o.y ?? 1066, width: W, height: Hh, opacity: k, background: H.cardCompare, border: `2px solid ${H.lineSoft}`, boxSizing: "border-box", overflow: "hidden" }}>
    {o.title ? <div style={{ ...zh(CARD_HEAD.px, onC(H.line), 800), ...cardTitleBox(), background: H.line, zIndex: 2 }}>{o.title}</div> : null}
    {o.tag ? <div style={{ position: "absolute", right: 0, top: 0, padding: "8px 16px", ...zh(30, onC(H.amber), 900), background: H.amber, zIndex: 2 }}>{o.tag}</div> : null}
    {children}
  </div>
);
const on = (f: number, at: number, d = 10) => tween(f, at, d, EASE.enter);
const grow = (f: number, at: number, d = 24) => tween(f, at, d, EASE.move);
const BLUE = "#2F7FE0", RED = "#D9484D", GREEN = "#2FBF71", STEEL = "#8E9BB0", DARK = "#2B2F36", NAVY = "#2E3A55", BP = "#1F4FA8", COPPER = "#C8743A";
const al = (a: number) => 0.55 + 0.45 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
const Plate: React.FC<{ name: string; x: number; y: number; w: number; h: number; a: number; px?: number }> = ({ name, x, y, w, h, a, px = 40 }) => (<g>
  <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : "#9AA3B2"} strokeWidth={a > 0.5 ? 5 : 1.5} />
  <text x={x + w / 2} y={y + h / 2 + px * 0.36} textAnchor="middle" style={zh(px, H.text, 900)}>{name}</text></g>);
// 關卡小牌：圓圈號碼＋名稱；亮起＝琥珀粗框
const Gate: React.FC<{ n: number; name: string; x: number; y: number; w: number; h?: number; a: number; px?: number; hi?: boolean }> = ({ n, name, x, y, w, h = 62, a, px = 28, hi = false }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h} fill={a > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={hi ? RED : a > 0.5 ? H.amber : STEEL} strokeWidth={hi ? 6 : a > 0.5 ? 4 : 2} />
  <circle cx={x + 30} cy={y + h / 2} r={25} fill={a > 0.5 ? H.amber : STEEL} /><text x={x + 30} y={y + h / 2 + 9} textAnchor="middle" style={zh(26, "#FFFFFF", 900)}>{n}</text>
  <text x={x + 64} y={y + h / 2 + px * 0.36} style={zh(px, H.text, 900)}>{name}</text></g>);
const GATES = ["規格書", "畫藍圖", "反覆檢查", "排電路", "總驗收", "交件做光罩", "點亮改版", "大量生產"];
// ── 小圖示 ──
const ChipIc: React.FC<{ x: number; y: number; w: number; h: number; pins?: number; c?: string }> = ({ x, y, w, h, pins = 5, c = "#4A5466" }) => (<g>
  {Array.from({ length: pins }, (_, i) => <g key={i}><rect x={x + 8 + (i * (w - 16)) / pins} y={y - 7} width={6} height={9} fill="#C8B070" /><rect x={x + 8 + (i * (w - 16)) / pins} y={y + h - 2} width={6} height={9} fill="#C8B070" /></g>)}
  <rect x={x} y={y} width={w} height={h} rx={4} fill={c} stroke={DARK} strokeWidth={2.5} /><rect x={x + w * 0.22} y={y + h * 0.22} width={w * 0.56} height={h * 0.56} fill="#2F3642" /></g>);
const HouseIc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M0,40 L45,2 L90,40 Z" fill="#C9704A" stroke={DARK} strokeWidth={2.5} strokeLinejoin="round" /><rect x={10} y={40} width={70} height={46} fill="#F1E6CF" stroke={DARK} strokeWidth={2.5} />
  <rect x={36} y={56} width={18} height={30} fill="#8E6638" /><rect x={16} y={50} width={14} height={14} fill="#9FC4E8" /><rect x={60} y={50} width={14} height={14} fill="#9FC4E8" /></g>);
const CraneIc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={44} y={6} width={8} height={80} fill="#F2B632" stroke={DARK} strokeWidth={2} /><rect x={0} y={2} width={96} height={7} fill="#F2B632" stroke={DARK} strokeWidth={2} />
  <line x1={14} y1={9} x2={14} y2={46} stroke={DARK} strokeWidth={2} /><rect x={8} y={46} width={12} height={9} fill={RED} /><rect x={76} y={9} width={14} height={11} fill="#8E9BB0" /></g>);
const FabIc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={0} y={30} width={96} height={56} fill="#E9EEF4" stroke={DARK} strokeWidth={2.5} /><rect x={12} y={14} width={20} height={16} fill="#B9C2CF" stroke={DARK} strokeWidth={2} /><rect x={44} y={14} width={20} height={16} fill="#B9C2CF" stroke={DARK} strokeWidth={2} />
  {[0, 1, 2, 3].map((i) => <rect key={i} x={10 + i * 22} y={48} width={14} height={14} fill="#9FC4E8" />)}<rect x={38} y={66} width={20} height={20} fill="#8E9BB0" /></g>);
const MonitorIc: React.FC<{ x: number; y: number; s?: number; a?: number }> = ({ x, y, s = 1, a = 1 }) => (<g transform={`translate(${x},${y}) scale(${s})`} opacity={al(a)}>
  <rect x={0} y={0} width={72} height={48} rx={3} fill={DARK} /><rect x={5} y={5} width={62} height={38} fill={BP} />
  <rect x={12} y={12} width={48} height={24} fill="none" stroke="#EAF2FF" strokeWidth={2} /><line x1={36} y1={12} x2={36} y2={36} stroke="#EAF2FF" strokeWidth={2} />
  <rect x={30} y={48} width={12} height={8} fill="#8E9BB0" /><rect x={20} y={56} width={32} height={5} fill="#8E9BB0" /></g>);
const Wafer: React.FC<{ cx: number; cy: number; r: number; bad?: boolean }> = ({ cx, cy, r, bad = false }) => (<g>
  <circle cx={cx} cy={cy} r={r} fill="#5E6B82" stroke={DARK} strokeWidth={2.5} />
  {Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => { const dx = (i - 2) * (r * 0.4), dy = (j - 2) * (r * 0.4); return Math.hypot(dx, dy) < r * 0.78 ? <rect key={`${i}${j}`} x={cx + dx - r * 0.15} y={cy + dy - r * 0.15} width={r * 0.3} height={r * 0.3} fill="#8D9BB5" /> : null; }))}
  {bad ? <rect x={cx + r * 0.2} y={cy - r * 0.55} width={r * 0.4} height={r * 0.4} fill="none" stroke={RED} strokeWidth={4} /> : null}</g>);
const Clock: React.FC<{ x: number; y: number; r?: number; a?: number }> = ({ x, y, r = 30, a = 1 }) => (<g opacity={al(a)}>
  <circle cx={x} cy={y} r={r} fill="#F7F8FA" stroke={DARK} strokeWidth={4} /><line x1={x} y1={y} x2={x} y2={y - r * 0.6} stroke={DARK} strokeWidth={4} /><line x1={x} y1={y} x2={x + r * 0.45} y2={y + r * 0.2} stroke={RED} strokeWidth={4} /></g>);
const Coin: React.FC<{ x: number; y: number; r?: number; a?: number }> = ({ x, y, r = 28, a = 1 }) => (<g opacity={al(a)}>
  <circle cx={x} cy={y} r={r} fill="#E8B21A" stroke={DARK} strokeWidth={4} /><circle cx={x} cy={y} r={r * 0.62} fill="none" stroke="#B88A10" strokeWidth={3} /></g>);
const Tick: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = GREEN }) => <path d={`M${x},${y} L${x + 9 * s},${y + 10 * s} L${x + 26 * s},${y - 12 * s}`} fill="none" stroke={c} strokeWidth={6 * s} strokeLinecap="round" strokeLinejoin="round" />;

// ── icf-hook：一顆晶片，要過哪幾關？（三顆晶片走上同一條路；大量生產＝一排複製）──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ph = on(f, T(o, "phone")), sv = on(f, T(o, "srv")), dp = on(f, T(o, "disp")), ms = on(f, T(o, "mass")), gt = on(f, T(o, "gates")), rd = grow(f, T(o, "road"), 30);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(ph)}><ChipIc x={50} y={CT + 22} w={74} h={74} /><text x={87} y={CT + 150} textAnchor="middle" style={zh(30, H.text, 900)}>手機</text></g>
    <g opacity={al(sv)}><ChipIc x={196} y={CT + 6} w={110} h={110} pins={7} c="#3A4150" /><text x={251} y={CT + 150} textAnchor="middle" style={zh(30, H.text, 900)}>AI 伺服器</text></g>
    <g opacity={al(dp)}><ChipIc x={380} y={CT + 46} w={160} h={36} pins={9} c="#5C6676" /><text x={460} y={CT + 150} textAnchor="middle" style={zh(30, H.text, 900)}>螢幕</text></g>
    <g opacity={al(ms)}><text x={690} y={CT + 36} style={zh(30, H.text, 900)}>大量生產</text>{[0, 1, 2, 3].map((i) => <ChipIc key={i} x={690 + i * 56} y={CT + 56} w={38} h={38} pins={3} />)}</g>
    <g opacity={al(gt)}><circle cx={812} cy={CT + 152} r={40} fill={gt > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={gt > 0.5 ? H.amber : STEEL} strokeWidth={4} /><text x={812} y={CT + 176} textAnchor="middle" style={zh(64, H.text, 900)}>?</text></g>
    <g><line x1={40} y1={CT + 214} x2={40 + 872 * rd} y2={CT + 214} stroke={BLUE} strokeWidth={6} strokeDasharray="22 12" />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={74 + i * 108} cy={CT + 214} r={11} fill={rd > (i + 0.5) / 8 ? H.amber : "#FFFFFF"} stroke={STEEL} strokeWidth={2.5} opacity={al(rd)} />)}</g>
  </Sv></Card>);
};
// ── icf-house：蓋房子＝晶片設計｜營造廠＝晶圓廠｜前幾關都在電腦裡做完，才交給晶圓廠 ──
const House: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, hs = on(f, T(o, "house")), bd = on(f, T(o, "build")), ch = on(f, T(o, "chip")), fb = on(f, T(o, "fab"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(hs)}><HouseIc x={40} y={CT + 6} s={1.0} /><text x={85} y={CT + 130} textAnchor="middle" style={zh(30, H.text, 900)}>蓋房子</text>
      <text x={215} y={CT + 64} textAnchor="middle" style={zh(44, H.text, 900)}>＝</text><ChipIc x={262} y={CT + 22} w={74} h={74} /><text x={299} y={CT + 130} textAnchor="middle" style={zh(30, H.text, 900)}>晶片設計</text></g>
    <g opacity={al(bd)}><CraneIc x={500} y={CT + 6} s={1.0} /><text x={548} y={CT + 130} textAnchor="middle" style={zh(30, H.text, 900)}>營造廠</text>
      <text x={676} y={CT + 64} textAnchor="middle" style={zh(44, H.text, 900)}>＝</text><FabIc x={724} y={CT + 6} s={1.0} /><text x={772} y={CT + 130} textAnchor="middle" style={zh(30, H.text, 900)}>晶圓廠</text></g>
    <line x1={30} y1={CT + 150} x2={W - 30} y2={CT + 150} stroke={H.lineSoft} strokeWidth={2} opacity={al(ch)} />
    <g opacity={al(ch)}><MonitorIc x={40} y={CT + 170} s={0.95} a={ch} /><text x={128} y={CT + 214} style={zh(30, H.text, 900)}>前幾關都在電腦裡做完</text></g>
    <g opacity={al(fb)}><Arr x1={440} y={CT + 198} x2={560} c={BLUE} /><FabIc x={580} y={CT + 160} s={0.7} /><text x={668} y={CT + 214} style={zh(30, H.text, 900)}>才交給晶圓廠</text></g>
  </Sv></Card>);
};
// ── icf-design：① 規格書 ② 畫藍圖（RTL）③ 反覆檢查（驗證）──
const Design: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, th = on(f, T(o, "think")), bp = on(f, T(o, "bp")), ck = on(f, T(o, "chk")), sm = on(f, T(o, "sim")), cw = 290, gp = 18, x0 = 22;
  const cell = (i: number, a: number, n: number, name: string, sub: string, hi: number) => { const x = x0 + i * (cw + gp), y = CT + 10; return (<g key={n} opacity={al(a)}>
    <rect x={x} y={y} width={cw} height={196} fill={a > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={a > 0.5 ? H.amber : STEEL} strokeWidth={a > 0.5 ? 5 : 2} />
    <circle cx={x + 32} cy={y + 38} r={24} fill={a > 0.5 ? H.amber : STEEL} /><text x={x + 32} y={y + 47} textAnchor="middle" style={zh(26, "#FFFFFF", 900)}>{n}</text>
    <text x={x + 62} y={y + 48} style={zh(26, H.text, 900)}>{name}</text><text x={x + 20} y={y + 100} style={zh(26, H.text2, 800)}>{sub}</text>
    {n === 1 ? <g>{[0, 1, 2, 3].map((r) => <g key={r}><rect x={x + 20} y={y + 122 + r * 16} width={80} height={11} fill="#EEF1F5" /><rect x={x + 108} y={y + 122 + r * 16} width={(150 * Math.min(1, hi * 4 - r)) > 0 ? 150 * Math.max(0, Math.min(1, hi * 4 - r)) : 0} height={11} fill={["#F2C94C", BLUE, GREEN, "#E8743B"][r]} /></g>)}</g> : null}
    {n === 2 ? <g><rect x={x + 20} y={y + 122} width={120} height={64} fill={BP} /><rect x={x + 26} y={y + 128} width={52} height={52} fill="none" stroke="#EAF2FF" strokeWidth={2} /><rect x={x + 82} y={y + 128} width={52} height={24} fill="none" stroke="#EAF2FF" strokeWidth={2} /><rect x={x + 82} y={y + 156} width={52} height={24} fill="none" stroke="#EAF2FF" strokeWidth={2} />
      {[0, 1, 2, 3].map((r) => <rect key={r} x={x + 156} y={y + 128 + r * 16} width={60 + ((r * 37) % 50)} height={9} fill={["#7FE3E8", "#FFD34D", "#9CC6FF", "#7FE3E8"][r]} opacity={Math.min(1, hi * 5 - r)} />)}</g> : null}
    {n === 3 ? <g><polyline points={`${x + 20},${y + 170} ${x + 20},${y + 138} ${x + 70},${y + 138} ${x + 70},${y + 170} ${x + 130},${y + 170} ${x + 130},${y + 138} ${x + 190},${y + 138} ${x + 190},${y + 170} ${x + 260},${y + 170}`} fill="none" stroke={BLUE} strokeWidth={4} />
      <rect x={x + 108} y={y + 126} width={96} height={56} fill="none" stroke={hi > 0.5 ? GREEN : RED} strokeWidth={5} /></g> : null}
    </g>); };
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {cell(0, th, 1, "規格書", "想清楚要做什麼", grow(f, T(o, "think"), 40))}{cell(1, bp, 2, "畫藍圖（RTL）", "用專門的語言寫電路", grow(f, T(o, "bp"), 50))}{cell(2, ck, 3, "反覆檢查（驗證）", "模擬有沒有畫錯", sm)}
  </Sv></Card>);
};
// ── icf-layout：④ 排電路（擺放、繞線）⑤ 總驗收（簽核）──
const Layout: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ly = on(f, T(o, "lay")), pl = grow(f, T(o, "place"), 36), wr = grow(f, T(o, "wire"), 36), ac = on(f, T(o, "acc")), pa = on(f, T(o, "pass"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(ly)}><rect x={22} y={CT + 10} width={440} height={210} fill={ly > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={ly > 0.5 ? H.amber : STEEL} strokeWidth={ly > 0.5 ? 5 : 2} />
      <circle cx={56} cy={CT + 46} r={24} fill={H.amber} /><text x={56} y={CT + 56} textAnchor="middle" style={zh(30, "#FFFFFF", 900)}>4</text><text x={92} y={CT + 56} style={zh(30, H.text, 900)}>排電路</text>
      <text x={42} y={CT + 100} style={zh(26, H.text2, 800)}>擺放元件、繞線</text>
      <rect x={250} y={CT + 26} width={196} height={176} fill="#2F7A4A" stroke={DARK} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={262 + (i % 4) * 44} y={CT + 40 + Math.floor(i / 4) * 24 - (1 - Math.min(1, pl * 12 - i)) * 14} width={36} height={16} fill={["#2F6FD6", "#1FA39A", "#7E5BD6", "#F2B632"][Math.floor(i / 3)]} opacity={Math.max(0, Math.min(1, pl * 12 - i))} />)}
      {[0, 1, 2].map((i) => <line key={i} x1={262} y1={CT + 120 + i * 24} x2={262 + (60 + i * 50) * wr} y2={CT + 120 + i * 24} stroke={COPPER} strokeWidth={5} />)}
      {[0, 1, 2].map((i) => <line key={i} x1={300 + i * 44} y1={CT + 112} x2={300 + i * 44} y2={CT + 112 + 74 * wr} stroke="#E39A5C" strokeWidth={4} />)}</g>
    <g opacity={al(ac)}><rect x={490} y={CT + 10} width={440} height={210} fill={ac > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={ac > 0.5 ? H.amber : STEEL} strokeWidth={ac > 0.5 ? 5 : 2} />
      <circle cx={524} cy={CT + 46} r={24} fill={H.amber} /><text x={524} y={CT + 56} textAnchor="middle" style={zh(30, "#FFFFFF", 900)}>5</text><text x={560} y={CT + 56} style={zh(30, H.text, 900)}>總驗收</text>
      <text x={510} y={CT + 100} style={zh(26, H.text2, 800)}>簽核，全過才交件</text>
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={758} y={CT + 26 + i * 34} width={26} height={26} fill="#FFFFFF" stroke={DARK} strokeWidth={2.5} /><rect x={794} y={CT + 35 + i * 34} width={100} height={9} fill="#D5DBE3" />
        {ac * 5 - i > 0.2 ? <Tick x={762} y={CT + 40 + i * 34} s={0.7} /> : null}</g>)}
      <g opacity={pa}><rect x={520} y={CT + 130} width={170} height={64} fill={GREEN} /><text x={605} y={CT + 176} textAnchor="middle" style={zh(40, "#FFFFFF", 900)}>全過</text></g></g>
  </Sv></Card>);
};
// ── icf-mask：⑥ 交件・做光罩（投片）｜光罩＝底片｜改光罩＝花時間也花錢 ──
const Mask: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sb = on(f, T(o, "sub")), mk = on(f, T(o, "mask")), fl = on(f, T(o, "film")), rd = on(f, T(o, "redo")), cs = on(f, T(o, "cost")), lp = grow(f, T(o, "loop"), 30);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(sb)}><rect x={22} y={CT + 10} width={300} height={210} fill={sb > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={sb > 0.5 ? H.amber : STEEL} strokeWidth={sb > 0.5 ? 5 : 2} />
      <circle cx={54} cy={CT + 44} r={22} fill={H.amber} /><text x={54} y={CT + 54} textAnchor="middle" style={zh(28, "#FFFFFF", 900)}>6</text><text x={88} y={CT + 54} style={zh(30, H.text, 900)}>交件做光罩</text>
      <text x={42} y={CT + 96} style={zh(26, H.text2, 800)}>（投片）</text>
      <rect x={44} y={CT + 124} width={70} height={52} fill="#C9A66B" stroke={DARK} strokeWidth={2.5} /><Arr x1={124} y={CT + 150} x2={176} c={BLUE} />
      {[0, 1, 2].map((i) => <rect key={i} x={190 + i * 8} y={CT + 150 - i * 14 - (1 - Math.min(1, mk * 3 - i)) * 14} width={96} height={44} fill="#DDEFF3" stroke={DARK} strokeWidth={2} opacity={Math.max(0, Math.min(1, mk * 3 - i))} />)}</g>
    <g opacity={al(fl)}><rect x={340} y={CT + 10} width={290} height={210} fill={fl > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={fl > 0.5 ? H.amber : STEEL} strokeWidth={fl > 0.5 ? 5 : 2} />
      <rect x={362} y={CT + 40} width={92} height={88} fill="#DDEFF3" stroke={DARK} strokeWidth={2.5} /><text x={408} y={CT + 164} textAnchor="middle" style={zh(30, H.text, 900)}>光罩</text>
      <text x={485} y={CT + 94} textAnchor="middle" style={zh(40, H.text, 900)}>＝</text>
      <rect x={516} y={CT + 40} width={92} height={88} fill="#FFFFFF" stroke={DARK} strokeWidth={2.5} /><line x1={528} y1={CT + 60} x2={596} y2={CT + 60} stroke={DARK} strokeWidth={4} /><line x1={528} y1={CT + 80} x2={580} y2={CT + 80} stroke={DARK} strokeWidth={4} /><line x1={528} y1={CT + 100} x2={590} y2={CT + 108} stroke={RED} strokeWidth={5} />
      <text x={562} y={CT + 164} textAnchor="middle" style={zh(30, H.text, 900)}>底片</text></g>
    <g opacity={al(rd)}><rect x={648} y={CT + 10} width={282} height={210} fill={rd > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={rd > 0.5 ? H.amber : STEEL} strokeWidth={rd > 0.5 ? 5 : 2} />
      <text x={668} y={CT + 56} style={zh(30, H.text, 900)}>改光罩</text><text x={668} y={CT + 96} style={zh(30, H.text, 900)}>再跑一輪</text>
      <path d={`M${850},${CT + 40} A30,30 0 1 1 ${820},${CT + 40}`} fill="none" stroke={BLUE} strokeWidth={5} strokeDasharray={`${Math.round(150 * lp)} 200`} />
      <Clock x={700} y={CT + 160} r={30} a={cs} /><Coin x={790} y={CT + 160} r={28} a={cs} /><text x={856} y={CT + 172} style={zh(28, H.text, 900)} opacity={al(cs)}>花錢</text></g>
  </Sv></Card>);
};
// ── icf-bring：⑦ 點亮・改版｜⑧ 大量生產 ──
const Bring: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bk = on(f, T(o, "back")), pw = on(f, T(o, "pwr")), fd = on(f, T(o, "find")), rv = grow(f, T(o, "rev"), 20), ps = on(f, T(o, "pass")), ms = grow(f, T(o, "mass"), 30);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(bk)}><rect x={22} y={CT + 10} width={540} height={210} fill={pw > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={pw > 0.5 ? H.amber : STEEL} strokeWidth={pw > 0.5 ? 5 : 2} />
      <circle cx={54} cy={CT + 44} r={22} fill={H.amber} /><text x={54} y={CT + 54} textAnchor="middle" style={zh(28, "#FFFFFF", 900)}>7</text><text x={88} y={CT + 54} style={zh(30, H.text, 900)}>點亮・改版</text>
      <rect x={42} y={CT + 90} width={150} height={96} fill="#2F7A4A" stroke={DARK} strokeWidth={2.5} /><rect x={80} y={CT + 112} width={50} height={50} fill="#4A5466" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={152 + (i % 2) * 18} cy={CT + 112 + Math.floor(i / 2) * 18} r={6} fill={pw > 0.5 ? GREEN : "#B9C2CF"} />)}
      <g opacity={al(fd)}><circle cx={250} cy={CT + 134} r={34} fill="none" stroke={DARK} strokeWidth={6} /><line x1={274} y1={CT + 158} x2={300} y2={CT + 184} stroke={DARK} strokeWidth={8} /><circle cx={250} cy={CT + 134} r={8} fill={RED} /></g>
      <rect x={350} y={CT + 104} width={80} height={60} fill={rv > 0.5 ? "#EAF2FF" : "#FFFFFF"} stroke={DARK} strokeWidth={3} /><text x={390} y={CT + 146} textAnchor="middle" style={zh(34, H.text, 900)}>{rv > 0.5 ? "A1" : "A0"}</text>
      <Arr x1={440} y={CT + 134} x2={480} c={BLUE} /><text x={500} y={CT + 146} style={zh(26, H.text2, 800)} opacity={al(rv)}>改版</text></g>
    <g opacity={al(ps)}><rect x={580} y={CT + 10} width={350} height={210} fill={ms > 0.1 ? "#FFF4DC" : "#FFFFFF"} stroke={ms > 0.1 ? H.amber : STEEL} strokeWidth={ms > 0.1 ? 5 : 2} />
      <circle cx={612} cy={CT + 44} r={22} fill={H.amber} /><text x={612} y={CT + 54} textAnchor="middle" style={zh(28, "#FFFFFF", 900)}>8</text><text x={646} y={CT + 54} style={zh(30, H.text, 900)}>大量生產</text>
      {[0, 1, 2, 3].map((i) => <g key={i} opacity={Math.max(0, Math.min(1, ms * 5 - i))}><Wafer cx={680 + i * 62} cy={CT + 140} r={26} /></g>)}
      <Tick x={858} y={CT + 188} s={1.1} /></g>
  </Sv></Card>);
};
// ── icf-co1：設計服務：創意電子、世芯（罩住④～⑧）──
const Co1: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, a1 = on(f, T(o, "guc")), a2 = on(f, T(o, "alc")), br = grow(f, T(o, "lay"), 30);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Plate name="創意電子" x={22} y={CT + 6} w={430} h={92} a={a1} /><Plate name="世芯" x={480} y={CT + 6} w={430} h={92} a={a2} />
    {Array.from({ length: 8 }, (_, i) => { const cx = 74 + i * 112, inr = i >= 3; return (<g key={i}><circle cx={cx} cy={CT + 140} r={24} fill={inr && br > 0.3 ? "#FFF4DC" : "#FFFFFF"} stroke={inr && br > 0.3 ? H.amber : STEEL} strokeWidth={inr && br > 0.3 ? 5 : 2.5} /><text x={cx} y={CT + 150} textAnchor="middle" style={zh(28, H.text, 900)}>{i + 1}</text></g>); })}
    <g opacity={br}><path d={`M406,${CT + 178} L406,${CT + 194} L854,${CT + 194} L854,${CT + 178}`} fill="none" stroke={H.amber} strokeWidth={5} /><line x1={630} y1={CT + 194} x2={630} y2={CT + 208} stroke={H.amber} strokeWidth={5} />
      <text x={630} y={CT + 242} textAnchor="middle" style={zh(28, H.text, 900)}>排電路到大量生產（4～8）</text></g>
  </Sv></Card>);
};
// ── icf-co2：電路授權：力旺（現成的記憶體電路區塊拼進②藍圖）──
const Co2: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, a1 = on(f, T(o, "ip")), rd = grow(f, T(o, "ready"), 30), me = on(f, T(o, "mem"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Plate name="力旺" x={22} y={CT + 20} w={330} h={110} a={a1} px={46} />
    <Arr x1={366} y={CT + 75} x2={470} c={BLUE} />
    <g opacity={al(a1)}><rect x={486} y={CT + 6} width={440} height={170} fill={BP} stroke={DARK} strokeWidth={2.5} />
      <circle cx={520} cy={CT + 36} r={20} fill={H.amber} /><text x={520} y={CT + 45} textAnchor="middle" style={zh(26, "#FFFFFF", 900)}>2</text><text x={552} y={CT + 46} style={zh(28, "#FFFFFF", 900)}>畫藍圖</text>
      {[0, 1, 2].map((i) => <rect key={i} x={510 + i * 140} y={CT + 70} width={116} height={86} fill="none" stroke="#EAF2FF" strokeWidth={2.5} strokeDasharray="8 5" />)}
      {[0, 1, 2].map((i) => <rect key={i} x={514 + i * 140} y={CT + 74 + (1 - Math.max(0, Math.min(1, rd * 3 - i))) * -40} width={108} height={78} fill={["#2F6FD6", "#1FA39A", "#7E5BD6"][i]} opacity={Math.max(0, Math.min(1, rd * 3 - i))} />)}</g>
    <text x={486} y={CT + 222} style={zh(28, H.text, 900)} opacity={al(me)}>現成的記憶體電路區塊</text>
  </Sv></Card>);
};
// ── icf-recap：八關總覽條（念到才一關關亮起；念到規格書①再亮一次）──
const Recap: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, e8 = T(o, "eight"), one = on(f, T(o, "one")), sp = on(f, T(o, "spec")), cw = 214, gp = 12, x0 = 22;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {GATES.map((g, i) => <Gate key={g} n={i + 1} name={g} x={x0 + (i % 4) * (cw + gp)} y={CT + 6 + Math.floor(i / 4) * 80} w={cw} h={66} a={on(f, e8 + i * 4, 8)} px={28} hi={i === 0 && sp > 0.5} />)}
    <g opacity={al(one)}><text x={30} y={CT + 214} style={zh(32, H.text, 900)}>一集拆一關</text></g>
    <g opacity={al(sp)}><Arr x1={300} y={CT + 202} x2={420} c={RED} /><text x={440} y={CT + 214} style={zh(32, H.text, 900)}>先從規格書開始</text></g>
  </Sv></Card>);
};
// ── icf-cta：留言「晶片流程」──
const Cta: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)}><rect x={30} y={CT + 40} width={560} height={120} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} /><text x={310} y={CT + 120} textAnchor="middle" style={zh(56, H.text, 900)}>留言「晶片流程」</text></g>
    <g opacity={al(sd)}>{[0, 1, 2, 3].map((i) => <line key={i} x1={640} y1={CT + 50 + i * 30} x2={640 + 260 - (i % 2) * 70} y2={CT + 50 + i * 30} stroke={H.text2} strokeWidth={6} strokeDasharray="14 10" />)}
      <text x={640} y={CT + 196} style={zh(30, H.text, 900)}>完整解說傳給你</text></g>
  </Sv></Card>);
};

export const IcFlowSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "icf-hook": Hook, "icf-house": House, "icf-design": Design, "icf-layout": Layout, "icf-mask": Mask, "icf-bring": Bring, "icf-co1": Co1, "icf-co2": Co2, "icf-recap": Recap, "icf-cta": Cta };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
void NAVY;
