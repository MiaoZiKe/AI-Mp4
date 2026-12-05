// 2026/12/05 tech-ic-arch：IC 上游系列第 3 集「畫藍圖」的 2D 示意卡（overlay `section` 的 kind 以 "ia-" 開頭，Hud.tsx 轉過來）。寫法照 HudCompare.tsx。
//   ia-hook 晶片裡面怎麼擺？｜ia-zone 分區（運算／存資料／對外傳輸）｜ia-plan 住宅格局 vs 晶片分區（動線＝資料路徑）｜ia-code 寫電路（程式碼示意）＋收→算→交｜
//   ia-note 施工說明（一扇往外開的門、不畫每根釘子）｜ia-synth 程式→設計軟體→邏輯閘（合成，示意）｜ia-buy 現成區塊＝矽智財（處理器核心、USB 只用文字）｜
//   ia-pack 零件包比喻（通用無字積木）｜ia-time 省下重寫和重驗（示意）｜ia-fix 接口固定→格局配合（我們的整理）｜ia-co 晶心科、力旺（LOGO 只用官網或 Commons 原檔）｜ia-end 檢查＋留言。
// 畫面不放外商名稱與 LOGO；示意程式碼一律自己寫；積木不畫任何品牌樣式。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { LOGOS, LogoSvg, logoW } from "./Brand";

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
const CY = "#27B6C9", YL = "#EDB92C", PU = "#8B6CD9", INK = "#2B3A55";
const MONO: React.CSSProperties = { fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, whiteSpace: "pre" };
// 晶片小圖：基板、晶粒、銲墊環；zones＝三區顯示程度（0～1）
const ChipIcon: React.FC<{ x: number; y: number; s: number; z?: [number, number, number]; paper?: number }> = ({ x, y, s, z = [0, 0, 0], paper = 0 }) => {
  const n = 12, pads: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) { const u = 22 + ((s - 44) / n) * (i + 0.5); pads.push(<rect key={`t${i}`} x={u - 3} y={14} width={6} height={6} fill="#D8B04A" />, <rect key={`b${i}`} x={u - 3} y={s - 20} width={6} height={6} fill="#D8B04A" />, <rect key={`l${i}`} x={14} y={u - 3} width={6} height={6} fill="#D8B04A" />, <rect key={`r${i}`} x={s - 20} y={u - 3} width={6} height={6} fill="#D8B04A" />); }
  return (<g transform={`translate(${x},${y})`}>
    <rect width={s} height={s} fill="#2F7A4A" stroke={DARK} strokeWidth={3} /><rect x={8} y={8} width={s - 16} height={s - 16} fill="#9FB0CE" stroke={DARK} strokeWidth={2} />{pads}
    {Array.from({ length: 5 }, (_, i) => <g key={i}><line x1={30} x2={s - 30} y1={30 + i * ((s - 60) / 4)} y2={30 + i * ((s - 60) / 4)} stroke="#56637C" strokeWidth={0.8} /><line y1={30} y2={s - 30} x1={30 + i * ((s - 60) / 4)} x2={30 + i * ((s - 60) / 4)} stroke="#56637C" strokeWidth={0.8} /></g>)}
    <rect x={32} y={32} width={(s - 64) * 0.5} height={(s - 64) * 0.5} fill={CY} opacity={z[0]} /><rect x={32 + (s - 64) * 0.55} y={32} width={(s - 64) * 0.45} height={(s - 64) * 0.5} fill={YL} opacity={z[1]} />
    <rect x={32} y={32 + (s - 64) * 0.6} width={s - 64} height={(s - 64) * 0.4} fill={PU} opacity={z[2]} />
    {paper > 0 ? <rect x={2} y={2} width={s - 4} height={s - 4} fill="none" stroke="#2F6FD6" strokeWidth={3} strokeDasharray="8 5" opacity={paper} /> : null}</g>);
};
const Brick: React.FC<{ x: number; y: number; w: number; c: string; a?: number }> = ({ x, y, w, c, a = 1 }) => (<g opacity={a}><rect x={x} y={y} width={w} height={34} fill={c} stroke={DARK} strokeWidth={2} />
  {Array.from({ length: Math.round(w / 26) }, (_, i) => <rect key={i} x={x + 8 + i * 26} y={y - 8} width={16} height={8} fill={c} stroke={DARK} strokeWidth={1.5} />)}</g>);

// ── ia-hook：晶片裡面怎麼擺？先畫藍圖（架構設計）──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bp = on(f, T(o, "bp"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <ChipIcon x={60} y={CT + 14} s={200} paper={bp} />
    <text x={330} y={CT + 130} style={zh(110, H.text, 900)}>？</text>
    <g opacity={al(bp)}><Chip x={520} y={CT + 40} w={380} h={80} t="先畫藍圖" a={bp} px={44} /><text x={710} y={CT + 176} textAnchor="middle" style={zh(34, H.text2, 800)}>架構設計：分區、擺放位置</text></g>
  </Sv></Card>);
};
// ── ia-zone：分區 ──
const Zone: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, zn = on(f, T(o, "zone")), a: [number, number, number] = [on(f, T(o, "comp")), on(f, T(o, "mem")), on(f, T(o, "io"))];
  const it: [string, string, string][] = [["運算", "哪塊負責算", CY], ["存資料", "哪塊負責存", YL], ["對外傳輸", "哪塊對外傳東西", PU]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <ChipIcon x={40} y={CT + 6} s={216} z={a} paper={zn} />
    {it.map(([t, d, c], i) => (<g key={t}><Chip x={330} y={CT + 6 + i * 78} w={300} h={64} t={t} a={a[i]} c={c} px={34} /><rect x={330} y={CT + 6 + i * 78} width={14} height={64} fill={c} />
      <text x={656} y={CT + 48 + i * 78} style={zh(30, H.text2, 800)} opacity={al(a[i])}>{d}</text></g>))}
  </Sv></Card>);
};
// ── ia-plan：住宅格局 vs 晶片分區 ──
const Plan: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ar = on(f, T(o, "arch")), kt = grow(f, T(o, "kit"), 26), ch = grow(f, T(o, "chipz"), 26);
  const ky = CT + 8 + kt * 100, cy = CT + 8 + ch * 52, yb = CT + 204, cap = CT + 240;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(ar)}>
      <rect x={30} y={CT + 4} width={250} height={200} fill="#FFF8E8" stroke={DARK} strokeWidth={3} /><rect x={92} y={yb - 4} width={50} height={8} fill="#FFF8E8" />
      <rect x={42} y={ky} width={86} height={62} fill="#E2D6BE" stroke={DARK} strokeWidth={2} /><text x={85} y={ky + 38} textAnchor="middle" style={zh(26, H.text, 900)}>廚房</text>
      <rect x={170} y={CT + 16} width={92} height={40} fill="#7DA7D9" stroke={DARK} strokeWidth={2} />
      {ky + 62 < CT + 176 ? <line x1={85} y1={ky + 64} x2={85} y2={CT + 176} stroke={H.amber} strokeWidth={5} strokeDasharray="10 7" /> : null}
      <line x1={85} y1={CT + 176} x2={117} y2={CT + 176} stroke={H.amber} strokeWidth={5} strokeDasharray="10 7" /><line x1={117} y1={CT + 176} x2={117} y2={yb - 6} stroke={H.amber} strokeWidth={5} strokeDasharray="10 7" />
      <text x={155} y={cap} textAnchor="middle" style={zh(28, H.text, 900)}>廚房 → 門口</text></g>
    <text x={316} y={CT + 110} textAnchor="middle" style={zh(40, H.text, 900)} opacity={al(ar)}>＝</text>
    <g opacity={al(ar)}>
      <rect x={350} y={CT + 4} width={250} height={200} fill="#9FB0CE" stroke={DARK} strokeWidth={3} />
      <rect x={364} y={cy} width={130} height={62} fill={CY} /><text x={429} y={cy + 38} textAnchor="middle" style={zh(26, H.text, 900)}>運算</text>
      <rect x={516} y={CT + 16} width={70} height={100} fill={YL} /><rect x={364} y={CT + 148} width={222} height={50} fill={PU} /><text x={475} y={CT + 184} textAnchor="middle" style={zh(24, H.text, 900)}>對外傳輸</text>
      {cy + 62 < CT + 150 ? <line x1={429} y1={cy + 64} x2={429} y2={CT + 146} stroke={H.amber} strokeWidth={5} strokeDasharray="10 7" /> : null}
      <text x={475} y={cap} textAnchor="middle" style={zh(28, H.text, 900)}>運算 → 對外</text></g>
    <g opacity={al(ch)}><rect x={640} y={CT + 4} width={282} height={200} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} />
      <text x={781} y={CT + 62} textAnchor="middle" style={zh(34, H.text, 900)}>分區決定</text><text x={781} y={CT + 114} textAnchor="middle" style={zh(40, H.text, 900)}>資料要走多遠</text>
      <text x={781} y={CT + 170} textAnchor="middle" style={zh(26, H.text2, 700)}>虛線越短走越近</text></g>
  </Sv></Card>);
};
// ── ia-code：寫電路（示意程式碼）＋收→算→交 ──
const CODE = ["// 示意，非真實程式", "module core_unit (", "  input  [7:0] data_in,", "  output [7:0] result", ");", "  always @(posedge clk) begin", "    if (data_valid)", "      result <= compute(data_in);"];
const CodeC: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, t0 = T(o, "split"), n = Math.max(0, Math.min(CODE.length, Math.floor((f - t0) / 9) + 1)), rc = on(f, T(o, "recv")), hd = on(f, T(o, "hand")), cd = on(f, T(o, "code"));
  const mv = tween(f, T(o, "recv"), 40, EASE.move) * 0.5 + tween(f, T(o, "hand"), 40, EASE.move) * 0.5;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={26} y={CT + 2} width={470} height={236} fill="#1D2433" stroke={DARK} strokeWidth={3} /><rect x={26} y={CT + 2} width={470} height={26} fill="#3E4A60" />
    {[0, 1, 2].map((i) => <circle key={i} cx={44 + i * 18} cy={CT + 15} r={5} fill={["#E5484D", "#F2B632", "#2FBF71"][i]} />)}
    {CODE.slice(0, n).map((c, i) => <text key={i} x={38} y={CT + 54 + i * 22} style={{ ...MONO, fontSize: 20, fill: i === 0 ? "#FFC857" : i % 3 === 1 ? "#4FD8F0" : "#EAF2FF" }}>{c}</text>)}
    <Chip x={520} y={CT + 2} w={400} h={52} t="RTL（暫存器傳輸層）" a={cd} c={BLUE} px={28} />
    {[["收", 530, rc], ["算", 668, Math.max(rc, hd)], ["交", 806, hd]].map(([t, x, a]) => (<g key={String(t)}><rect x={x as number} y={CT + 100} width={100} height={84} fill={(a as number) > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={(a as number) > 0.5 ? H.amber : STEEL} strokeWidth={(a as number) > 0.5 ? 4 : 2} /><text x={(x as number) + 50} y={CT + 158} textAnchor="middle" style={zh(48, H.text, 900)}>{t as string}</text></g>))}
    <Arr x1={634} y={CT + 142} x2={662} c={BLUE} w={3} /><Arr x1={772} y={CT + 142} x2={800} c={BLUE} w={3} />
    <rect x={540 + mv * 276} y={CT + 80} width={22} height={14} fill={H.amber} stroke={DARK} strokeWidth={2} opacity={al(rc)} />
    <text x={720} y={CT + 226} textAnchor="middle" style={zh(28, H.text2, 800)} opacity={al(rc)}>什麼時候收資料、算完交給誰</text>
  </Sv></Card>);
};
// ── ia-note：施工說明 ──
const Note: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nt = on(f, T(o, "note")), dr = grow(f, T(o, "door"), 24), nl = on(f, T(o, "nail"));
  const ang = dr * 62;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(nt)}><rect x={30} y={CT + 2} width={500} height={238} fill="#FFF8E8" stroke={DARK} strokeWidth={3} />
      <text x={50} y={CT + 46} style={zh(34, H.text, 900)}>施工說明</text><text x={50} y={CT + 92} style={zh(30, H.text, 900)}>這裡一扇往外開的門</text>
      <g transform={`translate(420,${CT + 112})`}><rect x={0} y={0} width={70} height={104} fill="none" stroke={DARK} strokeWidth={4} />
        <g transform={`rotate(${-ang} 0 104)`} opacity={dr > 0 ? 1 : 0}><rect x={0} y={0} width={70} height={104} fill="#C8843E" stroke={DARK} strokeWidth={3} /><circle cx={58} cy={56} r={4} fill="#FFD34D" /></g>
        <path d={`M0,104 Q${70 * dr},${104 - 20 * dr} ${70 * dr},104`} fill="none" stroke={H.amber} strokeWidth={3} strokeDasharray="6 4" /></g>
      <text x={50} y={CT + 150} style={zh(26, H.text2, 700)}>只寫「做什麼」</text><text x={50} y={CT + 192} style={zh(26, H.text2, 700)}>線路由軟體轉出</text></g>
    <g opacity={al(nl)}><rect x={580} y={CT + 2} width={340} height={238} fill="#FFFFFF" stroke={STEEL} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, i) => <g key={i} opacity={1 - 0.55 * nl}><rect x={604 + (i % 6) * 48} y={CT + 40 + Math.floor(i / 6) * 50} width={6} height={30} fill="#8E9BB0" /><circle cx={607 + (i % 6) * 48} cy={CT + 38 + Math.floor(i / 6) * 50} r={7} fill="#8E9BB0" /></g>)}
      <line x1={600} y1={CT + 30} x2={900} y2={CT + 130} stroke={RED} strokeWidth={8} /><line x1={900} y1={CT + 30} x2={600} y2={CT + 130} stroke={RED} strokeWidth={8} />
      <text x={750} y={CT + 196} textAnchor="middle" style={zh(32, H.text, 900)}>不畫每根釘子</text></g>
  </Sv></Card>);
};
// ── ia-synth：程式 → 設計軟體 → 邏輯閘 ──
const Synth: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, rl = on(f, T(o, "real")), sf = on(f, T(o, "soft")), ou = grow(f, T(o, "out"), 30), rot = (f - T(o, "soft")) * 4;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(rl)}><rect x={30} y={CT + 6} width={230} height={170} fill="#1D2433" stroke={DARK} strokeWidth={3} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={46 + (i % 3) * 14} y={CT + 22 + i * 21} width={60 + ((i * 37) % 110)} height={9} fill={["#4FD8F0", "#FFC857", "#EAF2FF", "#6FE3A0"][i % 4]} />)}
      <text x={145} y={CT + 214} textAnchor="middle" style={zh(30, H.text, 900)}>程式（示意）</text></g>
    <Arr x1={274} y={CT + 90} x2={330} c={BLUE} />
    <g opacity={al(sf)}><g transform={`translate(430,${CT + 90}) rotate(${rot})`}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-9} y={-62} width={18} height={20} fill="#8E9BB0" stroke={DARK} strokeWidth={1.5} transform={`rotate(${i * 45})`} />)}
      <circle r={48} fill="#A9B5C7" stroke={DARK} strokeWidth={3} /><circle r={16} fill="#3E4A60" /></g><text x={430} y={CT + 214} textAnchor="middle" style={zh(30, H.text, 900)}>設計軟體</text></g>
    <Arr x1={510} y={CT + 90} x2={566} c={BLUE} />
    <g opacity={al(ou)}>{[0, 1, 2].map((i) => (<g key={i} opacity={Math.min(1, ou * 3 - i * 0.6 + 0.3)} transform={`translate(${590 + i * 118},${CT + 50})`}><rect x={0} y={0} width={56} height={70} fill="#CFE3F5" stroke={DARK} strokeWidth={2.5} /><path d="M56,0 A35,35 0 0 1 56,70" fill="#CFE3F5" stroke={DARK} strokeWidth={2.5} />
      <line x1={-14} y1={20} x2={0} y2={20} stroke={BLUE} strokeWidth={4} /><line x1={-14} y1={50} x2={0} y2={50} stroke={BLUE} strokeWidth={4} /><line x1={91} y1={35} x2={106} y2={35} stroke={BLUE} strokeWidth={4} /></g>))}
      <text x={760} y={CT + 214} textAnchor="middle" style={zh(30, H.text, 900)}>邏輯閘與連線（合成）</text></g>
  </Sv></Card>);
};
// ── ia-buy：現成區塊＝矽智財（IP）──
const Buy: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ho = on(f, T(o, "hole")), co = grow(f, T(o, "core"), 18), us = grow(f, T(o, "usb"), 18), fe = on(f, T(o, "fee")), bu = on(f, T(o, "buy"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(ho)}><rect x={30} y={CT + 6} width={400} height={230} fill="#9FB0CE" stroke={DARK} strokeWidth={3} />
      <rect x={52} y={CT + 28} width={170} height={96} fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="10 6" /><rect x={250} y={CT + 150} width={160} height={70} fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="10 6" />
      <rect x={52} y={CT + 28 - (1 - co) * 70} width={170} height={96} fill={INK} opacity={co} stroke={H.amber} strokeWidth={3} /><text x={137} y={CT + 84 - (1 - co) * 70} textAnchor="middle" style={zh(30, "#FFFFFF", 900)} opacity={co}>處理器核心</text>
      <rect x={250} y={CT + 150 - (1 - us) * 70} width={160} height={70} fill={INK} opacity={us} stroke={H.amber} strokeWidth={3} /><text x={330} y={CT + 196 - (1 - us) * 70} textAnchor="middle" style={zh(34, "#FFFFFF", 900)} opacity={us}>USB</text></g>
    <g opacity={al(Math.max(co, us))}><Chip x={470} y={CT + 6} w={440} h={68} t="現成區塊＝矽智財（IP）" a={Math.max(co, us)} c={BLUE} px={34} /></g>
    <g opacity={al(fe)}><rect x={470} y={CT + 100} width={210} height={64} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} /><text x={575} y={CT + 144} textAnchor="middle" style={zh(32, H.text, 900)}>付授權費</text></g>
    <Arr x1={690} y={CT + 132} x2={740} c={BLUE} />
    <g opacity={al(bu)}><rect x={750} y={CT + 100} width={160} height={64} fill="#FFFFFF" stroke={H.amber} strokeWidth={4} /><text x={830} y={CT + 144} textAnchor="middle" style={zh(32, H.text, 900)}>買現成</text></g>
    <text x={470} y={CT + 220} style={zh(26, H.text2, 700)} opacity={al(fe)}>很多晶片都要的區塊</text>
  </Sv></Card>);
};
// ── ia-pack：零件包（通用無字積木）──
const Pack: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pk = on(f, T(o, "pack")), ft = grow(f, T(o, "fit"), 24), sn = on(f, T(o, "snap"));
  const dy = (1 - ft) * -60;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(pk)}><rect x={30} y={CT + 150} width={400} height={30} fill="#8E9BB0" stroke={DARK} strokeWidth={2} />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={44 + i * 27} y={CT + 142} width={16} height={8} fill="#8E9BB0" stroke={DARK} strokeWidth={1.5} />)}
      <Brick x={44} y={CT + 108} w={108} c="#2F6FD6" /><Brick x={44 + 160} y={CT + 74 + dy * 0.0 + 34 + dy * 0} w={108} c="#1FA39A" a={0} />
      <Brick x={204} y={CT + 108 + dy} w={108} c="#1FA39A" />
      <Brick x={60} y={CT + 214} w={80} c="#E8B21A" /><Brick x={160} y={CT + 214} w={80} c="#D9484D" /><text x={300} y={CT + 244} style={zh(26, H.text2, 700)}>零件包</text></g>
    <g opacity={al(ft)}><rect x={470} y={CT + 6} width={240} height={164} fill="#2F7A4A" stroke={DARK} strokeWidth={3} /><rect x={510} y={CT + 30} width={120} height={116} fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="10 6" />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={490} y={CT + 44 + i * 20} width={22} height={12} fill="#2B2F36" />)}
      <g transform={`translate(${(1 - ft) * 250},0)`}><rect x={520} y={CT + 38} width={100} height={100} fill={INK} stroke={H.amber} strokeWidth={3} />{Array.from({ length: 5 }, (_, i) => <rect key={i} x={500} y={CT + 44 + i * 20} width={22} height={12} fill={ft > 0.95 ? "#FFD34D" : "#D8B04A"} />)}</g></g>
    <text x={470} y={CT + 216} style={zh(30, H.text, 900)} opacity={al(ft)}>接口對得上</text><text x={690} y={CT + 216} style={zh(30, H.text, 900)} opacity={al(sn)}>拼上就能用</text>
  </Sv></Card>);
};
// ── ia-time：省下重寫和重驗（示意）──
const Time: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sv = grow(f, T(o, "save"), 30), rd = on(f, T(o, "redo"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={30} y={CT + 40} style={zh(30, H.text, 900)}>自己寫</text>
    <rect x={190} y={CT + 6} width={420 * sv} height={46} fill="#7DA7D9" stroke={DARK} strokeWidth={2} /><rect x={190 + 420 * sv} y={CT + 6} width={150 * sv} height={46} fill="#E8B21A" stroke={DARK} strokeWidth={2} /><rect x={190 + 570 * sv} y={CT + 6} width={150 * rd} height={46} fill="#D9484D" stroke={DARK} strokeWidth={2} />
    <text x={400} y={CT + 38} textAnchor="middle" style={zh(26, H.text, 900)} opacity={sv > 0.8 ? 1 : 0}>寫</text><text x={190 + 495 * sv} y={CT + 38} textAnchor="middle" style={zh(26, H.text, 900)} opacity={sv > 0.9 ? 1 : 0}>重寫</text><text x={190 + 645 * rd + 0} y={CT + 38} textAnchor="middle" style={zh(26, H.text, 900)} opacity={rd > 0.9 ? 1 : 0}>重驗</text>
    <text x={30} y={CT + 120} style={zh(30, H.text, 900)}>買現成</text><rect x={190} y={CT + 86} width={150 * sv} height={46} fill="#2FBF71" stroke={DARK} strokeWidth={2} /><text x={265} y={CT + 118} textAnchor="middle" style={zh(26, H.text, 900)} opacity={sv > 0.8 ? 1 : 0}>拼上</text>
    <rect x={350} y={CT + 86} width={500 * rd} height={46} fill="none" stroke={H.amber} strokeWidth={4} strokeDasharray="10 6" /><text x={600} y={CT + 118} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(rd)}>省下的時間</text>
    <text x={30} y={CT + 196} style={zh(26, H.text2, 700)}>示意，非實際天數</text>
  </Sv></Card>);
};
// ── ia-fix：接口固定 → 格局配合（我們的整理）──
const Fix: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, wh = on(f, T(o, "which")), wn = on(f, T(o, "when")), fx = on(f, T(o, "fixed")), ft = grow(f, T(o, "fit"), 26);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(wh)}><rect x={30} y={CT + 6} width={330} height={226} fill="#9FB0CE" stroke={DARK} strokeWidth={3} />
      <rect x={52} y={CT + 28} width={120} height={110} fill={INK} stroke={H.amber} strokeWidth={3} />{Array.from({ length: 4 }, (_, i) => <rect key={i} x={172} y={CT + 40 + i * 24} width={16} height={12} fill="#FFD34D" />)}
      <line x1={196 + ft * 30} y1={CT + 14} x2={196 + ft * 30} y2={CT + 224} stroke="#3B4558" strokeWidth={4} /><rect x={210 + ft * 30} y={CT + 28} width={110 - ft * 30} height={110} fill={YL} /><rect x={52} y={CT + 156} width={268} height={56} fill={PU} />
      <text x={112} y={CT + 92} textAnchor="middle" style={zh(26, "#FFFFFF", 900)}>買來的</text></g>
    <g opacity={al(wn)}><Chip x={400} y={CT + 6} w={500} h={62} t="要買哪幾塊：分區時決定" a={wn} px={32} /></g>
    <g opacity={al(fx)}><Chip x={400} y={CT + 84} w={500} h={62} t="買來的接口是固定的" a={fx} c={BLUE} px={32} /></g>
    <g opacity={al(ft)}><Chip x={400} y={CT + 162} w={500} h={62} t="格局要配合它" a={ft} px={32} /></g>
  </Sv></Card>);
};
// ── ia-co：晶心科、力旺（同卡、念到哪家亮哪家）──
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, an = on(f, T(o, "andes")), cr = on(f, T(o, "core")), em = on(f, T(o, "ememory")), ke = on(f, T(o, "key")), se = on(f, T(o, "set")), me = on(f, T(o, "mem"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="andes" name="晶心科" x={30} y={CT + 6} w={420} h={92} a={an} lh={60} />
    <Chip x={30} y={CT + 116} w={420} h={64} t="處理器核心" a={cr} c={BLUE} px={34} />
    <LogoPlate id="ememory" name="力旺" x={500} y={CT + 6} w={420} h={92} a={em} lh={60} />
    {(() => { const a2 = Math.max(ke, se, me); return (<g opacity={al(a2)}><rect x={500} y={CT + 116} width={420} height={92} fill={a2 > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={a2 > 0.5 ? BLUE : STEEL} strokeWidth={a2 > 0.5 ? 4 : 2} />
      <text x={710} y={CT + 156} textAnchor="middle" style={zh(32, H.text, 900)}>存金鑰、設定值</text><text x={710} y={CT + 194} textAnchor="middle" style={zh(32, H.text, 900)}>的小記憶區塊</text></g>); })()}
    <text x={30} y={CT + 226} style={zh(24, H.text2, 700)} opacity={al(an)}>台灣公司賣現成區塊（矽智財）</text>
  </Sv></Card>);
};
// ── ia-end：放大鏡檢查＋留言「電路藍圖」──
const End: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, dn = on(f, T(o, "done")), ck = grow(f, T(o, "check"), 40), wr = on(f, T(o, "wrong")), kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(dn)}><rect x={30} y={CT + 6} width={330} height={190} fill="#1D2433" stroke={DARK} strokeWidth={3} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={48 + (i % 3) * 12} y={CT + 24 + i * 23} width={80 + ((i * 41) % 170)} height={9} fill={["#4FD8F0", "#FFC857", "#EAF2FF", "#6FE3A0"][i % 4]} />)}
      <g transform={`translate(${70 + ck * 150},${CT + 56 + ck * 60})`}><circle r={44} fill="#FFFFFF" opacity={0.18} stroke="#CFE3F5" strokeWidth={8} /><line x1={32} y1={32} x2={74} y2={74} stroke="#CFE3F5" strokeWidth={10} strokeLinecap="round" /></g></g>
    <text x={190} y={CT + 246} textAnchor="middle" style={zh(28, H.text, 900)} opacity={al(wr)}>確認有沒有寫錯</text>
    <g opacity={al(kw)}><rect x={400} y={CT + 30} width={520} height={100} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} /><text x={660} y={CT + 94} textAnchor="middle" style={zh(48, H.text, 900)}>留言「電路藍圖」</text></g>
    <g opacity={al(sd)}><text x={400} y={CT + 190} style={zh(30, H.text, 900)}>完整解說傳給你</text></g>
  </Sv></Card>);
};
export const IcArchSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "ia-hook": Hook, "ia-zone": Zone, "ia-plan": Plan, "ia-code": CodeC, "ia-note": Note, "ia-synth": Synth, "ia-buy": Buy, "ia-pack": Pack, "ia-time": Time, "ia-fix": Fix, "ia-co": Co, "ia-end": End };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
void YEL; void GREEN;
