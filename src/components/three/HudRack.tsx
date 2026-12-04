// 2026/12/04 tech-system-rack：系統廠系列第 5 集「整櫃（L11）」的 2D 示意卡（overlay `section` 的 kind 以 "rk-" 開頭，Hud.tsx 轉過來）。寫法照 HudL6.tsx。
//   rk-hook 一台台測過→裝進櫃子就能出貨？→出廠前整櫃通電、通水再測｜rk-ladder 分層階梯 L6→L10→L11（高亮）→L12（灰）＋銅線、水管、銅排跟讀｜
//   rk-bldg 每戶驗過→整棟一起開→總水壓、總電量表針（不標數值）｜rk-flow 資料、電、水三色＋72 顆 GPU＋整櫃一起跑（讀數穩住、不標數值）｜
//   rk-asus 華碩 LOGO＋測試清單逐項打勾｜rk-smci 美超微 LOGO＋美國國旗＋每櫃連水冷一起測｜rk-ship 出廠到機房五格（廠商說）｜rk-qct 廣達＋雲達 LOGO＋台灣國旗｜
//   rk-next L12 多櫃＋下一集：在哪裡組？（地圖淡入、不標地名）｜rk-cta 留言「整櫃」。
// 畫面不加數字（只有「72 顆 GPU」與分層代號 L6／L10／L11／L12）；不顯示測試時數、壓力、溫度數值；輝達名稱與 LOGO 不出現。
// LOGO 只用官網或 Wikimedia Commons 原檔（Brand.tsx LOGOS）；原檔還沒進 public/logos 時，該格只寫公司中文名（不重畫 LOGO）。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { LOGOS, LogoSvg, logoW, Flag, flagW } from "./Brand";

const zh = (px: number, color: string = H.text, w = 800): React.CSSProperties => ({ fontFamily: FONT_ZH, fontSize: px, fill: color, color, fontWeight: w, whiteSpace: "nowrap" });
const onC = (bg: string) => (bg === H.amber ? ((H as any).onAmber ?? H.onAccent) : H.onAccent);
type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const T = (o: Overlay3D, n: string) => ((o as any).t?.[n]?.at ?? o.at) as number;
const CT = CARD_CONTENT_TOP;
const Card: React.FC<{ o: Overlay3D; k: number; W: number; Hh: number; children: React.ReactNode }> = ({ o, k, W, Hh, children }) => (
  <div style={{ position: "absolute", left: o.x ?? L.X, top: o.y ?? 900, width: W, height: Hh, opacity: k, background: H.cardCompare, border: `2px solid ${H.lineSoft}`, boxSizing: "border-box", overflow: "hidden" }}>
    {o.title ? <div style={{ ...zh(CARD_HEAD.px, onC(H.line), 800), ...cardTitleBox(), background: H.line, zIndex: 2 }}>{o.title}</div> : null}
    {o.tag ? <div style={{ position: "absolute", right: 16, top: 14, ...zh(30, H.text2, 600), zIndex: 2 }}>{o.tag}</div> : null}
    {children}
  </div>
);
const on = (f: number, at: number, d = 10) => tween(f, at, d, EASE.enter);
const BLUE = "#2F7FE0", RED = "#D9484D", YEL = "#E8B21A", CYAN = "#22B8D8", GREEN = "#2FBF71", STEEL = "#8E9BB0", DARK = "#2B2F36", CU = "#C8743A";
const al = (a: number) => 0.55 + 0.45 * a;   // art-director r2：未輪到的灰字對比提高
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={al(a)}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
// LOGO 板：念到才亮（a>0.5 才放 LOGO，不做半透明 LOGO）；原檔還沒進 LOGOS 時寫公司名
const LogoPlate: React.FC<{ id: string; name: string; x: number; y: number; w: number; h: number; a: number; lh?: number }> = ({ id, name, x, y, w, h, a, lh = 52 }) => {
  const has = !!LOGOS[id], lw0 = has ? logoW(id, lh) : 0, lw = Math.min(lw0, w - 40), hh = has && lw < lw0 ? (lh * lw) / lw0 : lh;
  // LOGO 永遠 100% 不透明（Andy 規則：2D 卡不准把 LOGO／國旗變淡）；未輪到只用細灰框、輪到換琥珀粗框
  return (<g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : "#9AA3B2"} strokeWidth={a > 0.5 ? 4 : 1.5} />
    {has ? <LogoSvg id={id} x={x + (w - lw) / 2} y={y + (h - hh) / 2} h={hh} /> : <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" style={zh(36, H.text, 900)}>{name}</text>}</g>);
};
const Chip: React.FC<{ x: number; y: number; w: number; h?: number; t: string; a: number; c?: string; done?: boolean; px?: number }> = ({ x, y, w, h = 60, t, a, c = H.amber, done = true, px = 30 }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h} fill={a > 0.5 && done ? "#FFF4DC" : "#FFFFFF"} stroke={a > 0.5 ? c : STEEL} strokeWidth={a > 0.5 ? 4 : 2} strokeDasharray={done ? undefined : "10 6"} />
  <text x={x + w / 2} y={y + h / 2 + px * 0.36} textAnchor="middle" style={zh(px, H.text, 900)}>{t}</text></g>);
const Check: React.FC<{ x: number; y: number; a: number; s?: number }> = ({ x, y, a, s = 34 }) => (<g>
  <rect x={x} y={y} width={s} height={s} fill="#FFFFFF" stroke={a > 0.5 ? GREEN : STEEL} strokeWidth={3} />
  {a > 0.02 ? <path d={`M${x + s * 0.18},${y + s * 0.52} L${x + s * 0.42},${y + s * 0.76} L${x + s * 0.84},${y + s * 0.22}`} fill="none" stroke={GREEN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - a)} /> : null}</g>);
// 托盤小圖示（側看：一片扁長方＋綠燈）
const Tray: React.FC<{ x: number; y: number; a: number; w?: number }> = ({ x, y, a, w = 110 }) => (<g>
  <rect x={x} y={y} width={w} height={22} fill="#3A4150" stroke={DARK} strokeWidth={2} /><circle cx={x + 14} cy={y + 11} r={5} fill={a > 0.5 ? GREEN : "#59606C"} />
  {a > 0.5 ? <circle cx={x + 14} cy={y + 11} r={10} fill={GREEN} opacity={0.25} /> : null}</g>);
// 指針錶（只動、不標數值）：u＝0→1 指針由左下轉到右上，最後穩住
const Gauge: React.FC<{ cx: number; cy: number; r: number; u: number; c: string }> = ({ cx, cy, r, u, c }) => {
  const a = (-225 + 200 * u) * (Math.PI / 180);
  return (<g><circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={DARK} strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => { const t = (-225 + i * 25) * (Math.PI / 180); return <line key={i} x1={cx + Math.cos(t) * r * 0.72} y1={cy + Math.sin(t) * r * 0.72} x2={cx + Math.cos(t) * r * 0.9} y2={cy + Math.sin(t) * r * 0.9} stroke={DARK} strokeWidth={2} />; })}
    <path d={`M${cx + Math.cos(-45 * Math.PI / 180) * r * 0.8},${cy + Math.sin(-45 * Math.PI / 180) * r * 0.8} A${r * 0.8},${r * 0.8} 0 0 1 ${cx + Math.cos(-5 * Math.PI / 180) * r * 0.8},${cy + Math.sin(-5 * Math.PI / 180) * r * 0.8}`} fill="none" stroke={GREEN} strokeWidth={6} />
    <line x1={cx} y1={cy} x2={cx + Math.cos(a) * r * 0.78} y2={cy + Math.sin(a) * r * 0.78} stroke={c} strokeWidth={5} strokeLinecap="round" /><circle cx={cx} cy={cy} r={6} fill={DARK} /></g>);
};
const rise = (f: number, at: number, d = 30) => tween(f, at, d, EASE.move);

// ── rk-hook：一台台測過 → 裝進櫃子就能出貨？→ 液冷 AI 機櫃：出廠前整櫃通電、通水，再測一次 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, tr = on(f, T(o, "tray")), ts = on(f, T(o, "test")), bx = on(f, T(o, "box")), sh = on(f, T(o, "ship")), lc = on(f, T(o, "lc")),
    wh = on(f, T(o, "whole")), pw = on(f, T(o, "pwr")), wa = on(f, T(o, "water")), ag = on(f, T(o, "again"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(tr)}>{[0, 1, 2].map((i) => <Tray key={i} x={30} y={CT + 20 + i * 36} a={ts} />)}</g>
    <text x={30} y={CT + 166} style={zh(30, H.text, 900)} opacity={al(ts)}>一台台測過</text>
    <Arr x1={154} y={CT + 70} x2={206} c={BLUE} />
    <g opacity={al(bx)}><rect x={214} y={CT + 6} width={96} height={150} fill="none" stroke={DARK} strokeWidth={4} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={222} y={CT + 16 + i * 23} width={80} height={14} fill={bx > 0.5 ? "#3A4150" : "none"} stroke={STEEL} strokeWidth={1.5} />)}</g>
    <text x={214} y={CT + 200} style={zh(30, H.text, 900)} opacity={al(sh)}>就能出貨？</text>
    <line x1={372} y1={CT + 4} x2={372} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <text x={404} y={CT + 40} style={zh(32, H.text, 900)} opacity={al(lc)}>液冷 AI 機櫃</text>
    <text x={404} y={CT + 88} style={zh(30, H.text2, 800)} opacity={al(wh)}>出廠前整櫃</text>
    <Chip x={404} y={CT + 112} w={150} t="通電" a={pw} c={YEL} /><Chip x={572} y={CT + 112} w={150} t="通水" a={wa} c={BLUE} /><Chip x={740} y={CT + 112} w={180} t="再測一次" a={ag} c={GREEN} />
    <text x={404} y={CT + 214} style={zh(30, H.text2, 700)} opacity={al(lc)}>廠商公布的做法</text>
  </Sv></Card>);
};
// ── rk-ladder：分層階梯（常見分法，各廠不同）＋接好銅線、水管、銅排 ──
const Ladder: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ly = on(f, T(o, "layer")), ho = on(f, T(o, "host")), sw = on(f, T(o, "sw")), bx = on(f, T(o, "box")), cu = on(f, T(o, "cu")), pp = on(f, T(o, "pipe")), bs = on(f, T(o, "bus"));
  const steps = [["L6", "準系統"], ["L10", "整機"], ["L11", "整櫃"], ["L12", "多櫃"]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {steps.map(([c, n], i) => { const x = 24 + i * 120, y = CT + 150 - i * 46, hi = i === 2, gray = i === 3;
      return (<g key={c} opacity={gray ? 0.45 : al(ly)}><rect x={x} y={y} width={114} height={70 + i * 46} fill={hi && ly > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={hi && ly > 0.5 ? H.amber : STEEL} strokeWidth={hi ? 4 : 2} strokeDasharray={gray ? "10 6" : undefined} />
        <text x={x + 57} y={y + 34} textAnchor="middle" style={zh(30, H.text, 900)}>{c}</text><text x={x + 57} y={y + 66} textAnchor="middle" style={zh(30, hi ? H.text : H.text2, 800)}>{n}</text></g>); })}
    <line x1={514} y1={CT + 4} x2={514} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <Chip x={540} y={CT + 10} w={180} t="運算主機" a={ho} /><Chip x={736} y={CT + 10} w={180} t="交換器" a={sw} />
    <text x={540} y={CT + 116} style={zh(30, H.text2, 800)} opacity={al(bx)}>裝進機櫃，接好</text>
    <Chip x={540} y={CT + 140} w={120} t="銅線" a={cu} c={CU} /><Chip x={672} y={CT + 140} w={120} t="水管" a={pp} c={BLUE} /><Chip x={804} y={CT + 140} w={120} t="銅排" a={bs} c={CU} />
  </Sv></Card>);
};
// ── rk-bldg：大樓比喻 ──
const Bldg: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bd = on(f, T(o, "bldg")), un = on(f, T(o, "unit")), all = on(f, T(o, "all")), pr = rise(f, T(o, "pres")), am = rise(f, T(o, "amp")), tr = on(f, T(o, "try"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(bd)}><rect x={30} y={CT + 10} width={210} height={200} fill="#F2EEE6" stroke={DARK} strokeWidth={4} />
      {Array.from({ length: 9 }, (_, i) => { const x = 44 + (i % 3) * 64, y = CT + 22 + Math.floor(i / 3) * 62;
        return <g key={i}><rect x={x} y={y} width={52} height={48} fill={all > 0.5 ? "#FFF1C2" : "#FFFFFF"} stroke={STEEL} strokeWidth={2} />{un > 0.02 ? <path d={`M${x + 12},${y + 26} l10,10 l18,-22`} fill="none" stroke={GREEN} strokeWidth={5} opacity={un} /> : null}</g>; })}</g>
    <Row x={270} y={CT + 40} t="每戶驗過" c={GREEN} a={un} />
    <Row x={270} y={CT + 92} t="整棟一起開" c={H.amber} a={all} />
    <Row x={270} y={CT + 196} t="全棟試才知道" c={BLUE} a={tr} />
    <g opacity={al(Math.max(pr, 0.001) > 0.01 ? 1 : 0)}><Gauge cx={610} cy={CT + 100} r={70} u={pr} c={RED} /><text x={610} y={CT + 206} textAnchor="middle" style={zh(30, H.text, 900)}>總水壓</text></g>
    <g opacity={al(am > 0.01 ? 1 : 0)}><Gauge cx={820} cy={CT + 100} r={70} u={am} c={RED} /><text x={820} y={CT + 206} textAnchor="middle" style={zh(30, H.text, 900)}>總電量</text></g>
  </Sv></Card>);
};
// ── rk-flow：三色流動（資料、電、水）＋72 顆 GPU＋整櫃一起跑（三條讀數升到穩定區、不標數值）──
const Flow: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, gp = on(f, T(o, "gpu")), da = on(f, T(o, "data")), el = on(f, T(o, "elec")), co = on(f, T(o, "cool")), ru = rise(f, T(o, "run"), 36), ho = on(f, T(o, "hold"));
  const dash = (c: string, a: number, y: number, t: string, c2?: string) => (<g opacity={al(a)}><line x1={30} y1={y} x2={150} y2={y} stroke={c} strokeWidth={8} strokeDasharray="18 10" strokeDashoffset={-f * 2} />
    {c2 ? <line x1={30} y1={y + 14} x2={150} y2={y + 14} stroke={c2} strokeWidth={8} strokeDasharray="18 10" strokeDashoffset={f * 2} /> : null}<text x={170} y={y + 11} style={zh(30, H.text, 900)}>{t}</text></g>);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(gp)}><rect x={30} y={CT + 6} width={250} height={56} fill="#FFFFFF" stroke={gp > 0.5 ? H.amber : STEEL} strokeWidth={gp > 0.5 ? 4 : 2} /><text x={155} y={CT + 46} textAnchor="middle" style={zh(34, H.text, 900)}>72 顆 GPU</text></g>
    {dash(CYAN, da, CT + 96, "資料")}{dash(YEL, el, CT + 142, "電")}{dash(BLUE, co, CT + 188, "水（供水／回水）", RED)}
    <line x1={500} y1={CT + 4} x2={500} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <text x={530} y={CT + 40} style={zh(32, H.text, 900)} opacity={al(ru > 0.01 ? 1 : 0)}>整櫃一起跑</text>
    {[["連線", CYAN], ["供電", YEL], ["水冷", BLUE]].map(([t, c], i) => { const y = CT + 70 + i * 50, v = ru * (0.78 + 0.03 * Math.sin(f / 9 + i) * ho);
      return (<g key={t} opacity={al(ru > 0.01 ? 1 : 0)}><text x={530} y={y + 30} style={zh(30, H.text, 800)}>{t}</text><rect x={620} y={y + 6} width={290} height={28} fill="#FFFFFF" stroke={STEEL} strokeWidth={2} />
        <rect x={620 + 290 * 0.62} y={y + 6} width={290 * 0.3} height={28} fill={GREEN} opacity={0.18} /><rect x={622} y={y + 8} width={286 * v} height={24} fill={c} /></g>); })}
  </Sv></Card>);
};
// ── rk-asus：華碩 LOGO＋測試清單（念到哪項勾哪項） ──
const Asus: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, as = on(f, T(o, "asus")), items: [string, string][] = [["link", "整櫃連線"], ["pwr", "供電"], ["cyc", "反覆開關機"], ["load", "高負載"]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="asus" name="華碩" x={24} y={CT + 20} w={300} h={110} a={as} lh={52} />
    <text x={174} y={CT + 176} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(as)}>華碩</text>
    {items.map(([id, t], i) => { const a = on(f, T(o, id), 8), x = 370 + (i % 2) * 290, y = CT + 26 + Math.floor(i / 2) * 92;
      return (<g key={id} opacity={al(a)}><Check x={x} y={y} a={a} s={40} /><text x={x + 56} y={y + 32} style={zh(32, H.text, 900)}>{t}</text></g>); })}
    <text x={370} y={CT + 214} style={zh(30, H.text2, 700)}>新一代機櫃驗證</text>
  </Sv></Card>);
};
// ── rk-smci：美超微 LOGO＋美國國旗＋每櫃連水冷一起測（接上後流量條動起來、不標數值） ──
const Smci: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sm = on(f, T(o, "smc")), lc = on(f, T(o, "lc")), fl = rise(f, T(o, "lc") + 18, 24);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="supermicro" name="美超微" x={24} y={CT + 14} w={320} h={124} a={sm} lh={110} />
    <g><Flag code="US" h={44} x={24} y={CT + 152} asSvg /><text x={24 + flagW("US", 44) + 16} y={CT + 184} style={zh(30, H.text, 900)}>美國・美超微</text></g>
    <line x1={380} y1={CT + 4} x2={380} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <Row x={410} y={CT + 50} t="每櫃連水冷一起測" c={BLUE} a={lc} px={34} />
    <g opacity={al(lc)}><text x={410} y={CT + 118} style={zh(30, H.text2, 800)}>水流</text>
      <rect x={490} y={CT + 92} width={420} height={32} fill="#FFFFFF" stroke={STEEL} strokeWidth={2} /><rect x={492} y={CT + 94} width={416 * fl * 0.8} height={28} fill={BLUE} />
      {fl > 0.05 ? Array.from({ length: 6 }, (_, i) => <circle key={i} cx={500 + (((f * 4 + i * 70) % 400) * fl * 0.8)} cy={CT + 108} r={5} fill="#FFFFFF" opacity={0.8} />) : null}</g>
    <text x={410} y={CT + 190} style={zh(30, H.text2, 700)} opacity={al(lc)}>快接頭接上才通水，拔開不滴水</text>
  </Sv></Card>);
};
// ── rk-ship：出廠到機房五格（廠商說） ──
const Ship: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, st: [string, string][] = [["say", "整櫃測完"], ["ship", "上卡車"], ["hall", "進機房"], ["plug", "接電、接水"], ["use", "亮燈開始用"]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {st.map(([id, t], i) => { const a = on(f, T(o, id)), x = 24 + i * 184, w = 160;
      return (<g key={id}><Chip x={x} y={CT + 40} w={w} h={90} t={t} a={a} c={i === 4 ? GREEN : H.amber} px={t.length > 4 ? 28 : 30} />{i < 4 ? <g opacity={al(a)}><Arr x1={x + w + 2} y={CT + 85} x2={x + 182} c={BLUE} w={3} /></g> : null}</g>); })}
    <text x={24} y={CT + 196} style={zh(30, H.text2, 800)} opacity={al(on(f, T(o, "say")))}>廠商說：接上電和水就能用</text>
    {/* 櫃底接水放大（art-director r2：主素材不推近，在卡片裡演快接頭由下往上套上、卡上、通水） */}
    {(() => { const u = rise(f, T(o, "plug"), 10), wet = rise(f, T(o, "plug") + 12, 12), x0 = 600, y0 = CT + 150; if (on(f, T(o, "plug")) < 0.02) return null;
      return (<g><rect x={x0} y={y0} width={330} height={74} fill="#FFFFFF" stroke={H.lineSoft} strokeWidth={2} />
        <rect x={x0 + 20} y={y0 + 10} width={70} height={24} fill="#C9CED6" stroke={DARK} strokeWidth={2} />
        <rect x={x0 + 20 + 90 - 60 * u} y={y0 + 8} width={84} height={28} fill="#8E9BB0" stroke={DARK} strokeWidth={2} /><rect x={x0 + 20 + 90 - 60 * u + 8} y={y0 + 8} width={12} height={28} fill={BLUE} />
        {wet > 0.02 ? Array.from({ length: 3 }, (_, i) => <circle key={i} cx={x0 + 30 + ((f * 4 + i * 50) % 140) * wet} cy={y0 + 22} r={5} fill={BLUE} />) : null}
        <text x={x0 + 200} y={y0 + 32} style={zh(30, H.text, 900)}>{u > 0.9 ? "卡上通水" : "套上"}</text>
        <text x={x0 + 20} y={y0 + 66} style={zh(30, H.text2, 700)}>櫃底快接頭（放大）</text></g>); })()}
  </Sv></Card>);
};
// ── rk-qct：廣達＋雲達 LOGO 同卡＋台灣國旗（念到哪家亮哪家） ──
const Qct: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, qn = on(f, T(o, "qnt")), qc = on(f, T(o, "qct")), ts = on(f, T(o, "test"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="quanta" name="廣達" x={24} y={CT + 14} w={280} h={100} a={qn} lh={92} />
    <text x={164} y={CT + 150} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(qn)}>廣達</text>
    <Arr x1={316} y={CT + 64} x2={366} c={BLUE} />
    <LogoPlate id="qct" name="雲達" x={378} y={CT + 14} w={280} h={100} a={qc} lh={50} />
    <text x={518} y={CT + 150} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(qc)}>旗下雲達</text>
    <g><Flag code="TW" h={60} x={700} y={CT + 30} asSvg /><text x={700} y={CT + 130} style={zh(30, H.text, 900)}>台灣</text></g>
    <Row x={24} y={CT + 204} t="也公布過整櫃測試" c={GREEN} a={ts} />
  </Sv></Card>);
};
// ── rk-next：L12 多櫃→下一集：在哪裡組？（地圖淡入、不標地名） ──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, up = on(f, T(o, "up")), rw = on(f, T(o, "row")), nx = on(f, T(o, "next")), wh = Math.max(0.35 * on(f, T(o, "next"), 20), on(f, T(o, "where"), 20));   // 地圖念到「下一集」先淡淡出現
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(up)}>{Array.from({ length: 5 }, (_, i) => <rect key={i} x={30 + i * 58} y={CT + 30} width={48} height={110} fill={rw > 0.5 || i === 2 ? "#3A4150" : "#FFFFFF"} stroke={i === 2 ? H.amber : STEEL} strokeWidth={i === 2 ? 4 : 2} />)}
      <line x1={54} y1={CT + 18} x2={286} y2={CT + 18} stroke={rw > 0.5 ? CYAN : STEEL} strokeWidth={5} /></g>
    <text x={30} y={CT + 186} style={zh(30, H.text, 900)} opacity={al(rw)}>L12 多櫃連成一群</text>
    <line x1={380} y1={CT + 4} x2={380} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <text x={410} y={CT + 40} style={zh(32, H.text, 900)} opacity={al(nx)}>下一集：在哪裡組？</text>
    <g opacity={wh * 0.9}>{Array.from({ length: 7 * 14 }, (_, i) => { const c = i % 14, r = Math.floor(i / 14), x = 420 + c * 34, y = CT + 74 + r * 22;
        const land = (c > 1 && c < 6 && r > 0 && r < 6) || (c > 7 && c < 12 && r < 5) || (c === 12 && r > 3); return land ? <circle key={i} cx={x} cy={y} r={7} fill={STEEL} /> : null; })}
      <circle cx={420 + 9 * 34} cy={CT + 96} r={22} fill={H.amber} /><path d={`M${420 + 9 * 34 - 12},${CT + 112} L${420 + 9 * 34},${CT + 134} L${420 + 9 * 34 + 12},${CT + 112} Z`} fill={H.amber} /><circle cx={420 + 9 * 34} cy={CT + 96} r={8} fill="#FFFFFF" /></g>
  </Sv></Card>);
};
// ── rk-qd：幕 6 櫃底接水放大框（art-director r2：主素材不推近，改在空牆放大演快接頭）：地板母端由下往上套住櫃底公端、卡上、開始通水 ──
const Qd: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 316, Hh = o.h ?? 330, u = rise(f, T(o, "plug"), 10), wet = rise(f, T(o, "plug") + 12, 12), cx = W / 2, top = CT + 10;
  const fy = top + 120 - 34 * u;   // 母端上緣
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={cx - 26} y={top} width={52} height={86} fill="#C9CED6" stroke={DARK} strokeWidth={2} /><rect x={cx - 18} y={top + 86} width={36} height={30} fill="#E3E7EC" stroke={DARK} strokeWidth={2} />
    <line x1={16} y1={top + 120} x2={W - 16} y2={top + 120} stroke={STEEL} strokeWidth={4} strokeDasharray="12 8" />
    <g><rect x={cx - 30} y={fy} width={60} height={70} fill="#8E9BB0" stroke={DARK} strokeWidth={2} /><rect x={cx - 34} y={fy + 4} width={68} height={12} fill={BLUE} /></g>
    {wet > 0.02 ? Array.from({ length: 4 }, (_, i) => <circle key={i} cx={cx} cy={top + 190 - ((f * 3 + i * 40) % 170) * wet} r={6} fill={BLUE} opacity={0.85} />) : null}
    <text x={cx} y={CT + 236} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(u)}>{u > 0.9 ? "卡上，開始通水" : "由下往上套上"}</text>
  </Sv></Card>);
};
// ── rk-cta：留言「整櫃」 ──
const Cta: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)}><path d={`M40,${CT + 16} h560 a16,16 0 0 1 16,16 v120 a16,16 0 0 1 -16,16 h-470 l-34,34 v-34 h-56 a16,16 0 0 1 -16,-16 v-120 a16,16 0 0 1 16,-16 Z`} fill="#FFFFFF" stroke={H.amber} strokeWidth={4} />
      <text x={328} y={CT + 112} textAnchor="middle" style={zh(56, H.text, 900)}>留言「整櫃」</text></g>
    <g opacity={al(sd)}>{[0, 1, 2, 3].map((i) => <line key={i} x1={660} y1={CT + 40 + i * 36} x2={660 + 240 - (i % 2) * 60} y2={CT + 40 + i * 36} stroke={H.text2} strokeWidth={6} strokeDasharray="14 10" />)}
      <text x={660} y={CT + 200} style={zh(30, H.text, 900)}>完整解說傳給你</text></g>
  </Sv></Card>);
};

export const RackSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "rk-hook": Hook, "rk-ladder": Ladder, "rk-bldg": Bldg, "rk-flow": Flow, "rk-asus": Asus, "rk-smci": Smci, "rk-ship": Ship, "rk-qct": Qct, "rk-next": Next, "rk-cta": Cta, "rk-qd": Qd };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
