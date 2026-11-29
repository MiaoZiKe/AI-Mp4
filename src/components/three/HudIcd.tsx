// 2026/11/29 tech-icdist：IC 通路（系列 3）的 2D 示意卡（overlay `section` 的 kind 以 "icd-" 開頭，Hud.tsx 的 HudSection 轉過來）。寫法照 HudCcl.tsx。
//   icd-hook 接前一集（最終測試→怎麼送到工廠？）｜icd-oem 原廠只接大客戶｜icd-split 果菜批發商＝整批進貨拆小量｜icd-stock 便利商店後場＝備貨分批送｜
//   icd-fae 家電師傅到府＝應用工程師｜icd-term 朋友墊錢＝帳期｜icd-cash 卡在倉庫與帳款的錢｜icd-co 台灣兩家通路商｜icd-next 下一集銅箔基板＋留言關鍵字。
// 公司官方 LOGO 原檔抓不到（官網與 Wikimedia Commons 在此環境都連不到），用白底深色文字名牌（不仿商標）＋國旗，100% 不透明；不放股票代號、不排名。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { Flag } from "./Brand";

const zh = (px: number, color: string = H.text, w = 800): React.CSSProperties => ({ fontFamily: FONT_ZH, fontSize: px, fill: color, color, fontWeight: w, whiteSpace: "nowrap" });
const onC = (bg: string) => (bg === H.amber ? ((H as any).onAmber ?? H.onAccent) : H.onAccent);
type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const T = (o: Overlay3D, n: string) => ((o as any).t?.[n]?.at ?? o.at) as number;
const CT = CARD_CONTENT_TOP;
const Card: React.FC<{ o: Overlay3D; k: number; W: number; Hh: number; children: React.ReactNode }> = ({ o, k, W, Hh, children }) => (
  <div style={{ position: "absolute", left: o.x ?? L.X, top: o.y ?? 900, width: W, height: Hh, opacity: k, background: H.cardCompare, border: `2px solid ${H.lineSoft}`, boxSizing: "border-box", overflow: "hidden" }}>
    {o.title ? <div style={{ ...zh(CARD_HEAD.px, onC(H.line), 800), ...cardTitleBox(), background: H.line, zIndex: 2 }}>{o.title}</div> : null}
    {o.tag ? <div style={{ position: "absolute", right: 16, top: 14, ...zh(28, H.text2, 600), zIndex: 2 }}>{o.tag}</div> : null}
    {children}
  </div>
);
const on = (f: number, at: number, d = 10) => tween(f, at, d, EASE.enter);
const cl01 = (x: number) => Math.min(1, Math.max(0, x));
// 示意色（物件本身的顏色，不是頻道色票）：紙箱、晶片、綠漆電路板、硬幣、建築、車
const BOX = "#C49A63", BOXD = "#A07B48", TAPE = "#E3CFA0", CHIP = "#3C4456", PIN = "#B8BEC8", PCB = "#1E6B4E", PCBD = "#16523B", PAD = "#E0B84E",
  COIN = "#E5B83A", COIND = "#B8902A", BLD = "#C9D3E0", BLDD = "#8E9BB0", WIN = "#7FB2E5", RED = "#E0472F", OK = "#14A38B", BLUE = "#2F7FE0",
  ORANGE = "#F08A24", CRATE = "#B07A45", SHELF = "#E5793A", CU = "#C77B3C", PP = "#E0A43A", VAN = "#14A38B";
const Sep: React.FC<{ x: number; y2?: number }> = ({ x, y2 = 316 }) => <line x1={x} y1={CT + 4} x2={x} y2={y2} stroke={H.lineSoft} strokeWidth={3} />;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={0.35 + 0.65 * a}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Cap: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <text x={x} y={y} textAnchor="middle" style={zh(26, H.text2, 800)}>{t}</text>;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
// 小零件
const Carton: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={BOX} stroke={BOXD} strokeWidth={1.5} /><rect x={x + w / 2 - 4} y={y} width={8} height={h * 0.4} fill={TAPE} />
    <rect x={x + w * 0.12} y={y + h * 0.55} width={w * 0.34} height={h * 0.28} fill="#FFFFFF" /></g>
);
const Chip: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g>{Array.from({ length: 4 }, (_, i) => <g key={i}><rect x={x + s * (0.18 + i * 0.2)} y={y - s * 0.12} width={s * 0.08} height={s * 0.12} fill={PIN} /><rect x={x + s * (0.18 + i * 0.2)} y={y + s} width={s * 0.08} height={s * 0.12} fill={PIN} />
    <rect x={x - s * 0.12} y={y + s * (0.18 + i * 0.2)} width={s * 0.12} height={s * 0.08} fill={PIN} /><rect x={x + s} y={y + s * (0.18 + i * 0.2)} width={s * 0.12} height={s * 0.08} fill={PIN} /></g>)}
    <rect x={x} y={y} width={s} height={s} fill={CHIP} /><circle cx={x + s * 0.22} cy={y + s * 0.22} r={s * 0.07} fill="#F4F6FA" /></g>
);
const Bld: React.FC<{ x: number; y: number; w: number; h: number; nx?: number }> = ({ x, y, w, h, nx = 3 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={BLD} stroke={BLDD} strokeWidth={1.5} /><rect x={x - 3} y={y - 6} width={w + 6} height={6} fill={BLDD} />
    {Array.from({ length: nx }, (_, i) => <rect key={i} x={x + (w / nx) * i + w / nx * 0.2} y={y + h * 0.18} width={w / nx * 0.6} height={h * 0.22} fill={WIN} />)}
    <rect x={x + w * 0.38} y={y + h * 0.58} width={w * 0.24} height={h * 0.42} fill={BLDD} /></g>
);
const Truck: React.FC<{ x: number; y: number; s: number; c?: string; load?: boolean }> = ({ x, y, s, c = BLUE, load = true }) => (
  <g>{load ? <rect x={x} y={y} width={s * 0.7} height={s * 0.42} fill="#F3F5F8" stroke={BLDD} strokeWidth={1.5} /> : null}
    <rect x={x + s * 0.7} y={y + s * 0.12} width={s * 0.28} height={s * 0.3} fill={c} /><rect x={x + s * 0.82} y={y + s * 0.15} width={s * 0.13} height={s * 0.11} fill={WIN} />
    <circle cx={x + s * 0.18} cy={y + s * 0.47} r={s * 0.07} fill="#2B2F36" /><circle cx={x + s * 0.84} cy={y + s * 0.47} r={s * 0.07} fill="#2B2F36" /></g>
);
const Coins: React.FC<{ x: number; y: number; n: number; r?: number }> = ({ x, y, n, r = 16 }) => (
  <g>{Array.from({ length: n }, (_, i) => <g key={i}><rect x={x - r} y={y - (i + 1) * 7} width={r * 2} height={7} fill={COIN} stroke={COIND} strokeWidth={1} /></g>)}<ellipse cx={x} cy={y - n * 7} rx={r} ry={4} fill={COIN} stroke={COIND} strokeWidth={1} /></g>
);
const FlagBox: React.FC<{ code: string; x: number; y: number; a: number }> = ({ code, x, y, a }) => (
  <g><rect x={x} y={y} width={50} height={36} fill="none" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} /><Flag code={code} h={28} x={x + 4} y={y + 4} asSvg /></g>
);
const NamePlate: React.FC<{ x: number; y: number; w: number; h: number; t: string; a: number; px?: number }> = ({ x, y, w, h, t, a, px = 32 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <text x={x + w / 2} y={y + h / 2 + px * 0.34} textAnchor="middle" style={zh(px, "#1F3A5F", 900)}>{t}</text></g>
);
const MiniPcb: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g><rect x={x} y={y} width={w} height={h} rx={4} fill={PCB} stroke={PCBD} strokeWidth={2} />
    {[0.22, 0.42, 0.62, 0.82].map((r, i) => <path key={i} d={`M${x + 8},${y + h * r} L${x + w * 0.45},${y + h * r} L${x + w * 0.58},${y + h * (r - 0.1)} L${x + w - 10},${y + h * (r - 0.1)}`} fill="none" stroke={PAD} strokeWidth={2.5} />)}
    {[0.22, 0.42, 0.62, 0.82].map((r, i) => <g key={`p${i}`}><circle cx={x + 8} cy={y + h * r} r={4} fill={PAD} /><circle cx={x + w - 10} cy={y + h * (r - 0.1)} r={4.5} fill={PAD} /><circle cx={x + w - 10} cy={y + h * (r - 0.1)} r={1.8} fill={PCBD} /></g>)}</g>
);

// ── icd-hook：測完的晶片（托盤）→ 怎麼送到工廠？ ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, q = on(f, T(o, "q")), pv = on(f, T(o, "prev")), la = on(f, T(o, "last")), di = on(f, T(o, "dist"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * Math.max(la, q)}><rect x={26} y={CT + 52} width={118} height={84} fill="#2B2F36" />
      {Array.from({ length: 6 }, (_, i) => <Chip key={i} x={36 + (i % 3) * 36} y={CT + 62 + Math.floor(i / 3) * 38} s={26} />)}</g>
    <Cap x={86} y={CT + 172} t="測過的晶片" />
    <Arr x1={150} y={CT + 94} x2={196} c={H.text2} />
    {q * (1 - di) < 0.05 ? <g opacity={0.4 + 0.6 * Math.max(q, di)}><Bld x={204} y={CT + 52} w={104} h={84} /></g> : null}
    <g opacity={q * (1 - di)}><circle cx={256} cy={CT + 94} r={34} fill="#FFFFFF" stroke={RED} strokeWidth={3} /><text x={256} y={CT + 112} textAnchor="middle" style={zh(48, RED, 900)}>？</text></g>
    <Cap x={256} y={CT + 172} t="組裝廠" />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="測完的晶片怎麼送到工廠？" c={BLUE} a={q} />
    <Row x={360} y={CT + 108} t="前一集：最終測試" c={H.text2} a={pv} />
    <Row x={360} y={CT + 168} t="晶片過了出貨前最後一關" c={OK} a={la} />
    <Row x={360} y={CT + 228} t="這集：IC 通路" c={H.amber} a={di} />
  </Sv></Card>);
};
// ── icd-oem：原廠 → 大客戶（整車）；小工廠只要幾百顆 ──
const Oem: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, oe = on(f, T(o, "oem")), bg = on(f, T(o, "big")), sm = on(f, T(o, "small")), fw = on(f, T(o, "few")), hw = on(f, T(o, "how"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * oe}><Bld x={24} y={CT + 36} w={86} h={86} /></g><Cap x={67} y={CT + 150} t="原廠" />
    <g opacity={0.4 + 0.6 * bg}><Truck x={118} y={CT + 70} s={90} /><Bld x={222} y={CT + 30} w={92} h={92} nx={4} /></g><Cap x={268} y={CT + 150} t="大客戶" />
    <g opacity={0.4 + 0.6 * sm}><Bld x={120} y={CT + 172} w={66} h={50} nx={2} /></g><Cap x={153} y={CT + 250} t="小工廠" />
    <g opacity={hw}><circle cx={246} cy={CT + 200} r={26} fill="#FFFFFF" stroke={RED} strokeWidth={3} /><text x={246} y={CT + 214} textAnchor="middle" style={zh(36, RED, 900)}>？</text></g>
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="原廠：通常只接大客戶" c={BLUE} a={oe} />
    <Row x={360} y={CT + 108} t="大客戶：整車大單" c={H.text2} a={bg} />
    <Row x={360} y={CT + 168} t="小工廠：一次只要幾百顆" c={H.amber} a={Math.max(sm, fw)} />
    <Row x={360} y={CT + 228} t="怎麼辦？" c={RED} a={hw} />
  </Sv></Card>);
};
// ── icd-split：果菜批發商（整車→小箱）＝通路商（整批進貨→拆小量） ──
const Split: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fr = on(f, T(o, "fruit")), tr = on(f, T(o, "truck")), sm = on(f, T(o, "small")), bu = on(f, T(o, "bulk")), sp = on(f, T(o, "split"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * Math.max(fr, tr)}><Truck x={20} y={CT + 30} s={96} c={OK} />
      {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={36 + i * 13} cy={CT + 26} r={6} fill={ORANGE} />)}</g>
    <Arr x1={124} y={CT + 56} x2={160} c={H.text2} />
    <g opacity={0.4 + 0.6 * sm}>{[0, 1, 2].map((i) => <g key={i}><rect x={168 + i * 52} y={CT + 46} width={44} height={30} fill={CRATE} />
      {[0, 1, 2].map((j) => <circle key={j} cx={176 + i * 52 + j * 14} cy={CT + 42} r={6} fill={ORANGE} />)}</g>)}</g>
    <Cap x={168} y={CT + 116} t="批發：整車→小箱" />
    <g opacity={0.4 + 0.6 * bu}><Carton x={22} y={CT + 134} w={52} h={38} /><Carton x={22} y={CT + 172} w={52} h={38} /><Carton x={76} y={CT + 172} w={52} h={38} /></g>
    <Arr x1={136} y={CT + 184} x2={172} c={H.text2} />
    <g opacity={0.4 + 0.6 * sp}>{[0, 1, 2, 3].map((i) => <Carton key={i} x={180 + i * 34} y={CT + 182} w={28} h={28} />)}</g>
    <Cap x={168} y={CT + 248} t="通路：整批→小量" />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="像果菜批發商" c={OK} a={fr} />
    <Row x={360} y={CT + 108} t="整車買進，分小箱賣小店" c={H.text2} a={Math.max(tr, sm)} />
    <Row x={360} y={CT + 168} t="通路商也跟原廠整批進貨" c={BLUE} a={bu} />
    <Row x={360} y={CT + 228} t="再拆成小量賣給工廠" c={H.amber} a={sp} />
  </Sv></Card>);
};
// ── icd-stock：便利商店後場（架子空了立刻補）＝通路倉庫備貨、分批送 ──
const Stock: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, st = on(f, T(o, "store")), em = on(f, T(o, "empty")), fi = on(f, T(o, "fill")), sh = on(f, T(o, "short")), ba = on(f, T(o, "batch"));
  const full = em > 0.5 && fi < 0.5 ? 0 : 1;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * st}>{[0, 1, 2].map((r) => <g key={r}><rect x={24} y={CT + 70 + r * 50} width={120} height={6} fill={SHELF} />
      {[0, 1, 2].map((c) => <Carton key={c} x={30 + c * 38} y={CT + 38 + r * 50} w={32} h={32} />)}</g>)}
      <rect x={20} y={CT + 30} width={6} height={156} fill={BLDD} /><rect x={142} y={CT + 30} width={6} height={156} fill={BLDD} /></g>
    <Cap x={84} y={CT + 220} t="倉庫（後場）" />
    <Arr x1={154} y={CT + 110} x2={192} c={H.text2} />
    <g opacity={0.4 + 0.6 * Math.max(em, sh)}><rect x={200} y={CT + 130} width={110} height={6} fill={SHELF} /><rect x={200} y={CT + 186} width={110} height={6} fill={SHELF} />
      <rect x={198} y={CT + 80} width={5} height={112} fill={BLDD} /><rect x={307} y={CT + 80} width={5} height={112} fill={BLDD} />
      <g opacity={full * (0.5 + 0.5 * Math.max(fi, 1 - em))}><Carton x={212} y={CT + 98} w={36} h={32} /><Carton x={262} y={CT + 98} w={36} h={32} /></g>
      <g opacity={ba > 0.5 || em < 0.5 ? 1 : 0}><Carton x={212} y={CT + 154} w={36} h={32} /><Carton x={262} y={CT + 154} w={36} h={32} /></g></g>
    <Cap x={255} y={CT + 220} t="產線料架" />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="像便利商店後場" c={OK} a={st} />
    <Row x={360} y={CT + 108} t="架子空了立刻補" c={H.text2} a={Math.max(em, fi)} />
    <Row x={360} y={CT + 168} t="通路倉庫先備貨" c={BLUE} a={sh} />
    <Row x={360} y={CT + 228} t="工廠缺料就分批送去" c={H.amber} a={ba} />
  </Sv></Card>);
};
// ── icd-fae：家電師傅到府教你裝機＝應用工程師幫研發把晶片接進電路 ──
const Fae: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fa = on(f, T(o, "fae")), te = on(f, T(o, "tech")), se = on(f, T(o, "setup")), rd = on(f, T(o, "rd")), wi = on(f, T(o, "wire"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * Math.max(te, se)}><Truck x={20} y={CT + 40} s={100} c={VAN} load={false} /><rect x={20} y={CT + 52} width={70} height={30} fill={VAN} />
      <g transform={`translate(146,${CT + 40})`}><rect x={0} y={0} width={70} height={48} rx={6} fill="#F3F5F8" stroke={BLDD} strokeWidth={2} /><rect x={8} y={8} width={54} height={30} fill={WIN} /><rect x={22} y={48} width={26} height={8} fill={BLDD} /></g></g>
    <Cap x={120} y={CT + 128} t="到府教你裝機" />
    <g opacity={0.4 + 0.6 * Math.max(rd, wi)}><MiniPcb x={40} y={CT + 146} w={200} h={76} /><Chip x={126} y={CT + 162} s={34} /></g>
    {wi > 0 ? [0.22, 0.42].map((r, i) => <circle key={i} cx={48 + (70 * cl01(((f - T(o, "wire")) / 30 + i * 0.3) % 1))} cy={CT + 146 + 76 * r} r={6} fill="#2FD3E0" />) : null}
    <Cap x={140} y={CT + 252} t="晶片接進電路" />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="另外派應用工程師" c={BLUE} a={fa} />
    <Row x={360} y={CT + 108} t="像家電師傅到府教你裝機" c={OK} a={Math.max(te, se)} />
    <Row x={360} y={CT + 168} t="幫工廠研發把晶片" c={H.text2} a={rd} />
    <Row x={360} y={CT + 228} t="接進電路，讓訊號通" c={H.amber} a={wi} />
  </Sv></Card>);
};
// ── icd-term：帳期：貨先到、錢晚點付（時間軸）＝朋友先幫你墊錢 ──
const Term: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, te = on(f, T(o, "term")), bu = on(f, T(o, "buy")), la = on(f, T(o, "later")), fr = on(f, T(o, "friend")), ea = on(f, T(o, "ease"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <line x1={30} y1={CT + 150} x2={310} y2={CT + 150} stroke={H.text2} strokeWidth={3} />
    {[30, 100, 170, 240, 310].map((x, i) => <line key={i} x1={x} y1={CT + 142} x2={x} y2={CT + 158} stroke={H.text2} strokeWidth={3} />)}
    <g opacity={0.4 + 0.6 * bu}><Carton x={40} y={CT + 70} w={56} h={46} /></g><Cap x={68} y={CT + 196} t="先到貨" />
    <g opacity={0.3 + 0.7 * la}><Coins x={276} y={CT + 128} n={6} /></g><Cap x={276} y={CT + 196} t="晚點付" />
    <g opacity={te}><path d={`M100,${CT + 112} Q170,${CT + 60} 240,${CT + 112}`} fill="none" stroke={H.amber} strokeWidth={4} strokeDasharray="10 8" /><text x={170} y={CT + 132} textAnchor="middle" style={zh(26, H.amber, 900)}>帳期</text></g>
    <g opacity={0.4 + 0.6 * fr}><Coins x={50} y={CT + 252} n={3} r={14} /><Arr x1={74} y={CT + 236} x2={120} c={COIND} /><text x={130} y={CT + 246} style={zh(26, H.text2, 800)}>朋友先墊</text></g>
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="帳期＝晚點才付款" c={H.amber} a={te} />
    <Row x={360} y={CT + 108} t="通路商先跟原廠買下貨" c={BLUE} a={bu} />
    <Row x={360} y={CT + 168} t="工廠晚一段時間才付" c={H.text2} a={la} />
    <Row x={360} y={CT + 228} t="像朋友先墊錢，手頭鬆" c={OK} a={Math.max(fr, ea)} />
  </Sv></Card>);
};
// ── icd-cash：生意越大 → 倉庫裡的貨、還沒收的帳款都變多（長條示意，不是實際金額） ──
const Cash: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, co = on(f, T(o, "cost")), gr = on(f, T(o, "grow"), 30), wh = on(f, T(o, "wh")), ar = on(f, T(o, "ar")), mo = on(f, T(o, "more"), 20);
  const g = 0.35 + 0.65 * Math.max(gr, mo);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <line x1={30} y1={CT + 206} x2={310} y2={CT + 206} stroke={H.text2} strokeWidth={3} />
    <rect x={60} y={CT + 204 - 160 * g} width={80} height={160 * g} fill={BOX} opacity={0.4 + 0.6 * Math.max(co, wh)} />
    <rect x={200} y={CT + 204 - 140 * g} width={80} height={140 * g} fill={BLUE} opacity={0.4 + 0.6 * Math.max(co, ar)} />
    <Cap x={100} y={CT + 244} t="倉庫的貨" /><Cap x={240} y={CT + 244} t="未收帳款" />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="囤貨、墊錢都要本錢" c={H.text2} a={co} />
    <Row x={360} y={CT + 108} t="生意越做越大" c={BLUE} a={gr} />
    <Row x={360} y={CT + 168} t="卡在倉庫和帳款的錢" c={H.amber} a={Math.max(wh, ar)} />
    <Row x={360} y={CT + 228} t="也跟著越多" c={RED} a={mo} />
  </Sv></Card>);
};
// ── icd-co：台灣兩家 IC 通路商（念到的順序：大聯大、文曄；不排名、不放代號） ──
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, a1 = on(f, T(o, "wpg")), a2 = on(f, T(o, "wt")), ag = on(f, T(o, "agent"));
  const rows: [string, string, string, number][] = [["TW", "大聯大", "旗下世平、品佳、詮鼎、友尚", a1], ["TW", "文曄", "電子零組件通路商", a2]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {rows.map(([c, n, s, a], i) => <g key={n}><FlagBox code={c} x={30} y={CT + 40 + i * 96} a={a} /><NamePlate x={98} y={CT + 34 + i * 96} w={220} h={50} t={n} a={a} />
      <text x={340} y={CT + 70 + i * 96} style={zh(30, H.text2, 800)} opacity={0.4 + 0.6 * a}>{s}</text></g>)}
    <Row x={30} y={CT + 250} t="都是代理很多原廠的通路商" c={H.amber} a={ag} />
  </Sv></Card>);
};
// ── icd-next：晶片送進工廠 → 焊到主機板 → 主機板是什麼做的？下一集銅箔基板；留言關鍵字 ──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, i0 = on(f, T(o, "in")), so = on(f, T(o, "solder")), q = on(f, T(o, "q")), nx = on(f, T(o, "next")), kw = on(f, T(o, "kw"));
  const dy = 40 * (1 - so);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.4 + 0.6 * Math.max(i0, so)}><MiniPcb x={30} y={CT + 70} w={180} h={110} /><Chip x={150} y={CT + 92 - dy} s={44} /></g>
    <Cap x={120} y={CT + 214} t="焊到主機板" />
    <g opacity={0.4 + 0.6 * Math.max(q, nx)}><rect x={236} y={CT + 86} width={76} height={10} fill={CU} /><rect x={236} y={CT + 96} width={76} height={26} fill={PP} />
      <rect x={236} y={CT + 122} width={76} height={10} fill={CU} /><rect x={236} y={CT + 132} width={76} height={26} fill={PP} /><rect x={236} y={CT + 158} width={76} height={10} fill={CU} /></g>
    <Cap x={274} y={CT + 214} t="板子裡面" />
    <Sep x={334} />
    <Row x={360} y={CT + 48} t="晶片送進工廠→焊到主機板" c={H.text2} a={Math.max(i0, so)} />
    <Row x={360} y={CT + 108} t="主機板是什麼做的？" c={BLUE} a={q} />
    <Row x={360} y={CT + 168} t="下一集：銅箔基板" c={OK} a={nx} />
    <Row x={360} y={CT + 228} t="留言「通路」拿資料" c={H.amber} a={kw} />
  </Sv></Card>);
};

export const IcdSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "icd-hook": Hook, "icd-oem": Oem, "icd-split": Split, "icd-stock": Stock, "icd-fae": Fae, "icd-term": Term, "icd-cash": Cash, "icd-co": Co, "icd-next": Next };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
