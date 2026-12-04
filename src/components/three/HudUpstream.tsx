// 2026/11/30 tech-upstream：上游總覽（系列 4 開頭）的 2D 示意卡（overlay `section` 的 kind 以 "up-" 開頭，Hud.tsx 的 HudSection 轉過來）。寫法照 HudTester.tsx。
//   up-hook 接前一集主機板→誰設計｜up-two 太複雜→分兩類（賣工具／賣晶片）｜up-eda 繪圖軟體↔設計軟體＋三家外商 LOGO｜up-ip 樂高↔矽智財＋力旺（文字名牌）｜
//   up-svc 統包↔設計服務（規格→量產）＋創意電子、世芯（文字名牌）｜up-prod 六種用途｜up-tw 聯發科、瑞昱、聯詠（Commons 原檔 LOGO）＋台灣旗｜up-next 片尾回顧（賣工具服務／賣晶片）；留言關鍵字（v6 12/04）。
// LOGO、國旗 100% 不透明（未輪到用細灰框）。畫面不放查證日期（lessons 101）。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { Flag, LogoSvg, logoW } from "./Brand";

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
const RED = "#E0472F", BLUE = "#2F7FE0", GREEN = "#2FA864", SI = "#5E6B82", GOLD = "#C9A24A", PCB = "#2F7A4A", YEL = "#F2B632", TEAL = "#1FA39A", PUR = "#7E5BD6";
const al = (a: number) => 0.35 + 0.65 * a;
const HI_TXT = "#C2441F";   // v7 卡內高亮跟讀：正在念的公司名字色（珊瑚深字，淺底對比 ≥4.5:1）
const Sep: React.FC<{ x: number }> = ({ x }) => <line x1={x} y1={CT + 4} x2={x} y2={316} stroke={H.lineSoft} strokeWidth={3} />;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={al(a)}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
const Cap: React.FC<{ x: number; y: number; t: string; a?: number }> = ({ x, y, t, a = 1 }) => <text x={x} y={y} textAnchor="middle" style={zh(22, H.text2, 800)} opacity={al(a)}>{t}</text>;
// 小圖示
const Chip: React.FC<{ x: number; y: number; c?: string; w?: number }> = ({ x, y, c = PCB, w = 40 }) => (<g>
  <rect x={x} y={y} width={w} height={10} fill={c} /><rect x={x + w * 0.2} y={y - 8} width={w * 0.6} height={8} fill="#B9C2CF" />
  {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={x + w * 0.15 + i * w * 0.23} cy={y + 13} r={3} fill="#C9CDD4" />)}</g>);
const Screen: React.FC<{ x: number; y: number; a: number; kind: "house" | "chip" }> = ({ x, y, a, kind }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={96} height={64} fill="#1D2433" stroke={SI} strokeWidth={2} /><rect x={x + 42} y={y + 64} width={12} height={12} fill={SI} /><rect x={x + 28} y={y + 76} width={40} height={6} fill={SI} />
  {kind === "house" ? <g stroke="#9CC6FF" strokeWidth={2.5} fill="none"><path d={`M${x + 26},${y + 32} L${x + 48},${y + 14} L${x + 70},${y + 32} Z`} /><rect x={x + 30} y={y + 32} width={36} height={22} /><rect x={x + 44} y={y + 40} width={8} height={14} /></g>
    : <g>{[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={x + 12 + i * 26} y={y + 12 + j * 22} width={20} height={16} fill="#3D8BFF" opacity={0.8} />))}</g>}
</g>);
const Brick: React.FC<{ x: number; y: number; w: number; c: string; a?: number }> = ({ x, y, w, c, a = 1 }) => (<g opacity={al(a)}>
  {Array.from({ length: Math.max(1, Math.round(w / 22)) }, (_, i) => <rect key={i} x={x + 5 + i * 22} y={y - 7} width={12} height={7} fill={c} />)}
  <rect x={x} y={y} width={w} height={26} fill={c} /></g>);
const FlagBox: React.FC<{ code: string; x: number; y: number; a: number }> = ({ code, x, y, a }) => (
  <g><rect x={x} y={y} width={62} height={44} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} /><Flag code={code} h={34} x={x + 5} y={y + 5} asSvg /></g>
);
const LogoPlate: React.FC<{ id: string; x: number; y: number; w: number; h: number; a: number; lh?: number }> = ({ id, x, y, w, h, a, lh = 30 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <LogoSvg id={id} x={x + (w - logoW(id, lh)) / 2} y={y + (h - lh) / 2} h={lh} /></g>
);
const NamePlate: React.FC<{ x: number; y: number; w: number; h: number; t: string; a: number; px?: number }> = ({ x, y, w, h, t, a, px = 30 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <text x={x + w / 2} y={y + h / 2 + px * 0.34} textAnchor="middle" style={zh(px, "#1F3A5F", 900)}>{t}</text></g>
);
const MiniBoard: React.FC<{ x: number; y: number; a: number; q?: number }> = ({ x, y, a, q = 0 }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={260} height={150} fill={PCB} /><rect x={x + 30} y={y + 30 - 6 * q} width={70} height={70} fill="#B9C2CF" stroke="#2B2F36" strokeWidth={2} />
  <rect x={x + 120} y={y + 40 - 6 * q} width={50} height={50} fill="#B9C2CF" stroke="#2B2F36" strokeWidth={2} />
  {[0, 1, 2, 3].map((i) => <rect key={i} x={x + 190 + i * 14} y={y + 20} width={8} height={110} fill="#22262E" />)}
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x + 14 + i * 22} y={y + 118} width={14} height={14} fill="#59606C" />)}
</g>);

// ── up-hook：晶片交給工廠之前，誰在設計？（Andy 11/30：總覽片獨立，不接前一集）──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pv = on(f, T(o, "prev")), fu = on(f, T(o, "full")), th = on(f, T(o, "these")), wh = on(f, T(o, "who"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <MiniBoard x={36} y={CT + 40} a={Math.max(pv, fu)} q={fu * (1 - wh)} />
    <g opacity={wh}><rect x={60} y={CT + 8} width={100} height={26} fill="none" stroke="#3D8BFF" strokeWidth={3} strokeDasharray="8 5" /><text x={180} y={CT + 30} style={zh(24, BLUE, 900)}>設計圖？</text></g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="每顆晶片" c={H.text2} a={pv} />
    <Row x={360} y={CT + 122} t="交給工廠之前" c={BLUE} a={Math.max(fu, th)} />
    <Row x={360} y={CT + 188} t="是誰在設計？" c={H.amber} a={wh} />
  </Sv></Card>);
};
// ── up-two：晶片太複雜，很少一家全包 → 分兩類：賣工具、賣晶片 ──
const Two: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, cp = on(f, T(o, "cplx")), aa = on(f, T(o, "all")), tw = on(f, T(o, "two")), to = on(f, T(o, "tool")), ch = on(f, T(o, "chip"));
  const tools = ["設計軟體", "矽智財", "設計服務"], chips = ["手機", "AI", "記憶體", "電源", "螢幕", "網路"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={30} y={CT + 40} style={zh(28, H.text, 900)} opacity={al(Math.max(cp, aa))}>晶片太複雜 → 很少一家全包，所以分兩類</text>
    <g opacity={al(Math.max(tw, to))}>
      <rect x={30} y={CT + 64} width={430} height={180} fill="#FFFFFF" stroke={to > 0.5 ? H.amber : H.lineSoft} strokeWidth={to > 0.5 ? 4 : 2} />
      <text x={50} y={CT + 104} style={zh(30, BLUE, 900)}>賣工具和服務</text>
      {tools.map((t, i) => <g key={t}><rect x={50 + i * 136} y={CT + 130} width={124} height={86} fill="#EEF3FA" stroke={SI} strokeWidth={1.5} /><text x={112 + i * 136} y={CT + 182} textAnchor="middle" style={zh(24, H.text, 900)}>{t}</text></g>)}
    </g>
    <g opacity={al(Math.max(tw, ch))}>
      <rect x={490} y={CT + 64} width={430} height={180} fill="#FFFFFF" stroke={ch > 0.5 ? H.amber : H.lineSoft} strokeWidth={ch > 0.5 ? 4 : 2} />
      <text x={510} y={CT + 104} style={zh(30, RED, 900)}>賣晶片</text>
      {chips.map((t, i) => <g key={t}><Chip x={516 + (i % 3) * 136} y={CT + 132 + Math.floor(i / 3) * 56} w={36} /><text x={562 + (i % 3) * 136} y={CT + 146 + Math.floor(i / 3) * 56} style={zh(22, H.text, 800)}>{t}</text></g>)}
    </g>
  </Sv></Card>);
};
// ── up-eda：建築師的繪圖軟體（房子先畫好再蓋）↔ 設計軟體（晶片先畫好、驗過）；多是外商：新思、益華（美國）、西門子（德國）──
const Eda: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ed = on(f, T(o, "eda")), ar = on(f, T(o, "arch")), ho = on(f, T(o, "house")), cs = on(f, T(o, "chipsw")), vf = on(f, T(o, "verify")), fo = on(f, T(o, "foreign"));
  const logos = [{ id: "synopsys", c: "US", n: "新思", q: "syn" }, { id: "cadence", c: "US", n: "益華", q: "cad" }, { id: "siemens", c: "DE", n: "西門子", q: "sie" }];
  // v7（12/04）：念稿念出三家 → 有 syn／cad／sie cue 時，念到哪家哪家亮橘框＋名字變色（只換框色與字色、不動位置，不會重疊）；沒有 cue（v6）照舊三家一起亮
  const per = logos.every((l) => (o as any).t?.[l.q]), ca = logos.map((l) => on(f, T(o, l.q)));
  const cur = (i: number) => (per ? ca[i] * (1 - (i < 2 ? ca[i + 1] : 0)) : fo);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Screen x={30} y={CT + 14} a={Math.max(ar, ho)} kind="house" /><text x={140} y={CT + 46} style={zh(24, H.text, 900)} opacity={al(Math.max(ar, ho))}>繪圖軟體</text>
    <text x={140} y={CT + 80} style={zh(22, H.text2, 800)} opacity={al(ho)}>房子先畫好再蓋</text>
    <Arr x1={316} y={CT + 56} x2={372} c={H.amber} />
    <Screen x={392} y={CT + 14} a={Math.max(ed, cs)} kind="chip" /><text x={502} y={CT + 46} style={zh(24, H.text, 900)} opacity={al(Math.max(ed, cs))}>設計軟體</text>
    <text x={502} y={CT + 80} style={zh(22, H.text2, 800)} opacity={al(cs)}>晶片先畫好</text>
    <g opacity={al(vf)}><circle cx={800} cy={CT + 48} r={26} fill={GREEN} /><path d={`M787,${CT + 48} L797,${CT + 59} L815,${CT + 37}`} stroke="#FFFFFF" strokeWidth={5} fill="none" /><text x={840} y={CT + 58} style={zh(26, GREEN, 900)}>驗過</text></g>
    <text x={30} y={CT + 150} style={zh(26, H.text, 900)} opacity={al(fo)}>多是外商：</text>
    {logos.map((l, i) => { const x = 170 + i * 256; return (<g key={l.id}>
      <FlagBox code={l.c} x={x} y={CT + 116} a={cur(i)} /><LogoPlate id={l.id} x={x + 70} y={CT + 112} w={170} h={52} a={cur(i)} lh={26} />
      <text x={x + 155} y={CT + 196} textAnchor="middle" style={zh(22, cur(i) > 0.5 ? HI_TXT : H.text2, cur(i) > 0.5 ? 900 : 800)} opacity={al(per ? Math.max(fo, ca[i]) : fo)}>{l.n}</text></g>); })}
    <text x={30} y={CT + 244} style={zh(22, H.text2, 700)}>示意；出處：工商時報、各公司官網</text>
  </Sv></Card>);
};
// ── up-ip：樂高積木（現成的拿來拼）↔ 矽智財（常用電路區塊，付費授權就能用）；台灣力旺：存金鑰、設定的記憶區塊 ──
const Ip: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ip = on(f, T(o, "ip")), lg = on(f, T(o, "lego")), sn = on(f, T(o, "snap")), bk = on(f, T(o, "blk")), fe = on(f, T(o, "fee")), em = on(f, T(o, "em")), ky = on(f, T(o, "key"));
  const drop = (_a: number) => 0;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(Math.max(lg, sn))}>
      <rect x={30} y={CT + 104} width={200} height={14} fill="#8E9BB0" />
      <g transform={`translate(0,${drop(sn)})`}><Brick x={36} y={CT + 78} w={88} c={BLUE} /></g><Brick x={132} y={CT + 78} w={66} c={YEL} />
      <text x={130} y={CT + 150} textAnchor="middle" style={zh(22, H.text2, 800)}>樂高：現成的拿來拼</text>
    </g>
    <Arr x1={246} y={CT + 96} x2={300} c={H.amber} />
    <g opacity={al(Math.max(ip, bk, fe))}>
      <rect x={316} y={CT + 20} width={250} height={140} fill="#5E6B82" />
      <rect x={326} y={CT + 30} width={110} height={60} fill="#8E9BB0" /><text x={381} y={CT + 68} textAnchor="middle" style={zh(20, "#FFFFFF", 800)}>自己設計</text>
      <rect x={446} y={CT + 30 + drop(bk)} width={110} height={60} fill={BLUE} /><text x={501} y={CT + 68 + drop(bk)} textAnchor="middle" style={zh(20, "#FFFFFF", 800)}>處理器</text>
      <rect x={326} y={CT + 98 + drop(bk)} width={150} height={52} fill={TEAL} /><text x={401} y={CT + 132 + drop(bk)} textAnchor="middle" style={zh(20, "#FFFFFF", 800)}>高速介面</text>
      <rect x={486} y={CT + 98 + drop(ky)} width={70} height={52} fill={YEL} stroke={ky > 0.5 ? RED : "none"} strokeWidth={3} />
      <text x={441} y={CT + 186} textAnchor="middle" style={zh(22, H.text2, 800)} opacity={al(fe)}>付授權費就能用</text>
    </g>
    <line x1={590} y1={CT + 10} x2={590} y2={CT + 200} stroke={H.lineSoft} strokeWidth={3} />
    <FlagBox code="TW" x={614} y={CT + 24} a={Math.max(em, ky)} /><NamePlate x={690} y={CT + 18} w={150} h={56} t="力旺" a={Math.max(em, ky)} px={32} />
    <text x={614} y={CT + 112} style={zh(24, H.text, 900)} opacity={al(ky)}>斷電也記得住的記憶區塊</text>
    <text x={614} y={CT + 150} style={zh(24, H.text, 900)} opacity={al(on(f, T(o, "pw")))}>用途：存密碼、設定</text>
    <text x={30} y={CT + 244} style={zh(22, H.text2, 700)}>公司說法；出處：Design &amp; Reuse、力旺法說報導</text>
  </Sv></Card>);
};
// ── up-svc：裝潢統包（屋主開需求→統包做到完工）↔ 設計服務（客戶開規格→做到量產）；創意電子、世芯：幫客戶做客製 AI 晶片（v6 12/04 刪禁用字）──
const Svc: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sv = on(f, T(o, "svc")), gc = on(f, T(o, "gc")), ow = on(f, T(o, "own")), dn = on(f, T(o, "done")), sp = on(f, T(o, "spec")), ms = on(f, T(o, "mass")), gu = on(f, T(o, "guc")), ac = on(f, T(o, "alc")), ai = on(f, T(o, "ai"));
  const steps = ["規格", "設計", "晶圓廠", "封測廠", "量產"], prog = Math.min(1, sp * 0.3 + on(f, T(o, "fab")) * 0.3 + ms * 0.4);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(Math.max(gc, ow, dn))}>
      <text x={30} y={CT + 40} style={zh(24, H.text2, 900)}>統包：</text>
      <rect x={110} y={CT + 14} width={130} height={40} fill="#FFFFFF" stroke={SI} strokeWidth={1.5} /><text x={175} y={CT + 42} textAnchor="middle" style={zh(22, H.text, 800)}>屋主開需求</text>
      <Arr x1={248} y={CT + 34} x2={300} c={SI} />
      <rect x={308} y={CT + 14} width={170} height={40} fill="#FFFFFF" stroke={dn > 0.5 ? H.amber : SI} strokeWidth={dn > 0.5 ? 3 : 1.5} /><text x={393} y={CT + 42} textAnchor="middle" style={zh(22, H.text, 800)}>統包做到完工</text>
    </g>
    <g opacity={al(Math.max(sv, sp, ms))}>
      <text x={30} y={CT + 104} style={zh(24, BLUE, 900)}>設計服務：</text>
      <text x={160} y={CT + 150} style={zh(20, H.text2, 800)}>晶圓、封測找工廠代工</text>
      {steps.map((t, i) => { const lit = prog * 5 > i + 0.2; return (<g key={t}>
        <rect x={160 + i * 64} y={CT + 78} width={60} height={40} fill={lit ? (i === 4 ? H.amber : BLUE) : "#FFFFFF"} stroke={SI} strokeWidth={1.5} />
        <text x={190 + i * 64} y={CT + 106} textAnchor="middle" style={zh(t.length > 2 ? 17 : 20, lit ? "#FFFFFF" : H.text, 900)}>{t}</text></g>); })}
    </g>
    <line x1={500} y1={CT + 10} x2={500} y2={CT + 200} stroke={H.lineSoft} strokeWidth={3} />
    {[{ n: "創意電子", a: gu }, { n: "世芯", a: ac }].map((r, i) => { const y = CT + 14 + i * 70; return (<g key={r.n}>
      <FlagBox code="TW" x={522} y={y + 6} a={r.a} /><NamePlate x={598} y={y} w={180} h={56} t={r.n} a={r.a} px={30} /></g>); })}
    <g opacity={al(ai)}><Chip x={800} y={CT + 70} c={PCB} w={110} /><text x={855} y={CT + 120} textAnchor="middle" style={zh(22, H.text, 900)}>AI 晶片</text></g>
    <text x={522} y={CT + 180} style={zh(24, H.text, 900)} opacity={al(ai)}>幫客戶做客製 AI 晶片</text>
    <text x={30} y={CT + 244} style={zh(22, H.text2, 700)}>公司說法、媒體報導；出處：台積電 OIP、Taiwan News</text>
  </Sv></Card>);
};
// ── up-prod：另一類賣晶片，照用途分：手機、AI、記憶體、電源、螢幕、網路 ──
const ProdIcon: React.FC<{ i: number; x: number; y: number }> = ({ i, x, y }) => {
  if (i === 0) return <g><rect x={x + 22} y={y} width={36} height={64} rx={6} fill="#22262E" /><rect x={x + 32} y={y + 14} width={16} height={16} fill={YEL} /></g>;
  if (i === 1) return <g><rect x={x} y={y + 18} width={80} height={40} fill={PCB} /><rect x={x + 26} y={y + 26} width={28} height={24} fill="#B9C2CF" />{[0, 1, 2, 3].map((j) => <rect key={j} x={x + 4 + j * 4} y={y + 2} width={2} height={16} fill={SI} />)}</g>;
  if (i === 2) return <g><rect x={x} y={y + 20} width={80} height={30} fill={PCB} />{[0, 1, 2, 3].map((j) => <rect key={j} x={x + 6 + j * 19} y={y + 26} width={14} height={18} fill="#22262E" />)}<rect x={x + 4} y={y + 50} width={72} height={6} fill={GOLD} /></g>;
  if (i === 3) return <g><rect x={x} y={y + 30} width={80} height={10} fill={PCB} />{[0, 1, 2].map((j) => <rect key={j} x={x + 8 + j * 24} y={y + 12} width={18} height={18} fill="#59606C" />)}</g>;
  if (i === 4) return <g><rect x={x + 4} y={y} width={72} height={44} fill="#1D2433" /><rect x={x + 8} y={y + 4} width={64} height={36} fill="#5B8DEF" />{[0, 1, 2].map((j) => <rect key={j} x={x + 10 + j * 22} y={y + 44} width={16} height={14} fill="#D99A2B" />)}</g>;
  return <g><rect x={x} y={y + 24} width={80} height={30} fill="#E2E8F0" stroke={SI} strokeWidth={1.5} />{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + 6 + j * 15} y={y + 40} width={10} height={8} fill="#2B2F36" />)}<line x1={x + 10} y1={y + 24} x2={x + 10} y2={y} stroke={SI} strokeWidth={3} /></g>;
};
const Prod: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, se = on(f, T(o, "sell")), sp = on(f, T(o, "spec"));
  const names = ["手機", "AI", "記憶體", "電源", "螢幕", "網路"], ids = ["ph", "ai", "mem", "pow", "disp", "net"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {names.map((n, i) => { const a = on(f, T(o, ids[i])), x = 30 + i * 150; return (<g key={n} opacity={al(Math.max(a, 0))}>
      <rect x={x} y={CT + 14} width={136} height={150} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
      <ProdIcon i={i} x={x + 28} y={CT + 30} /><text x={x + 68} y={CT + 146} textAnchor="middle" style={zh(26, H.text, 900)}>{n}</text></g>); })}
    <Row x={30} y={CT + 218} t="另一類賣晶片：各有專門的設計公司" c={RED} a={Math.max(se, sp)} />
  </Sv></Card>);
};
// ── up-tw：台灣的聯發科（手機主晶片）、瑞昱（網路晶片）、聯詠（螢幕驅動晶片）──
const Tw: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, tw = on(f, T(o, "tw"));
  const rows = [{ id: "mediatek", n: "聯發科", s: "手機主晶片", a: Math.max(on(f, T(o, "mt")), on(f, T(o, "soc"))), ic: 0, lh: 30 },
    { id: "realtek", n: "瑞昱", s: "網路晶片", a: Math.max(on(f, T(o, "rt")), on(f, T(o, "net"))), ic: 5, lh: 28 },
    { id: "novatek", n: "聯詠", s: "螢幕驅動晶片", a: Math.max(on(f, T(o, "nv")), on(f, T(o, "drv"))), ic: 4, lh: 32 }];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {rows.map((r, i) => { const y = CT + 8 + i * 80; return (<g key={r.id}>
      <FlagBox code="TW" x={24} y={y + 8} a={Math.max(tw, r.a)} />
      <LogoPlate id={r.id} x={100} y={y + 2} w={230} h={58} a={r.a} lh={r.lh} />
      <text x={354} y={y + 42} style={zh(30, H.text, 900)} opacity={al(r.a)}>{r.n}</text>
      <text x={470} y={y + 42} style={zh(28, H.text2, 800)} opacity={al(r.a)}>{r.s}</text>
      <g transform={`translate(800,${y}) scale(0.82)`} opacity={al(r.a)}><ProdIcon i={r.ic} x={0} y={0} /></g></g>); })}
  </Sv></Card>);
};
// ── up-next（v6 12/04 改）：上游是最後一支總覽，片尾回顧兩類與各環節；不放「下一集／接著看晶圓」；留言「設計公司」──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sm = on(f, T(o, "sum")), tw2 = on(f, T(o, "two")), tl = on(f, T(o, "tool")), sw = on(f, T(o, "sw")), ch = on(f, T(o, "chip")), us = on(f, T(o, "use")), tw = on(f, T(o, "tw")), kw = on(f, T(o, "kw"));
  const tools = ["設計軟體", "矽智財", "設計服務"], uses = ["手機", "螢幕", "硬碟", "伺服器", "記憶體"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={30} y={CT + 40} style={zh(24, H.text2, 900)} opacity={al(Math.max(sm, tw2))}>晶片設計分兩類</text>
    <g opacity={al(tl)}>
      <text x={30} y={CT + 92} style={zh(26, BLUE, 900)}>賣工具服務</text>
      {tools.map((t, i) => (<g key={t} opacity={al(i === 0 ? Math.max(tl, sw) : sw)}>
        <rect x={30 + i * 136} y={CT + 108} width={126} height={44} fill="#FFFFFF" stroke={BLUE} strokeWidth={2} />
        <text x={93 + i * 136} y={CT + 138} textAnchor="middle" style={zh(22, H.text, 900)}>{t}</text></g>))}
    </g>
    <line x1={448} y1={CT + 60} x2={448} y2={CT + 160} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={al(ch)}>
      <text x={470} y={CT + 92} style={zh(26, H.amber, 900)}>賣晶片（照用途分）</text>
      {uses.map((t, i) => (<g key={t} opacity={al(us)}>
        <rect x={470 + i * 92} y={CT + 108} width={84} height={44} fill={tw > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={H.amber} strokeWidth={2} />
        <text x={512 + i * 92} y={CT + 138} textAnchor="middle" style={zh(t.length > 2 ? 18 : 22, H.text, 900)}>{t}</text></g>))}
    </g>
    <Row x={30} y={CT + 200} t="台灣都有公司在做" c={H.text2} a={tw} />
    <Row x={470} y={CT + 200} t="留言「設計公司」拿資料" c={H.amber} a={kw} />
  </Sv></Card>);
};
// ── up-map：產品地圖（Andy 11/30：越完整越好）5×3 格；本幕念到的格亮橘框、其他格照樣清楚可讀；類比（致新）、USB（威鋒）只放小字 ──
const MAPC: { k: string; n: string; co: string }[] = [
  { k: "phone", n: "手機主晶片", co: "聯發科" }, { k: "net", n: "網通", co: "瑞昱" }, { k: "disp", n: "顯示驅動", co: "聯詠・奇景" }, { k: "touch", n: "觸控", co: "義隆" }, { k: "ssd", n: "SSD 控制", co: "群聯・慧榮" },
  { k: "bmc", n: "伺服器管理", co: "信驊" }, { k: "hs", n: "高速介面", co: "祥碩" }, { k: "pow", n: "電源管理", co: "立錡" }, { k: "mcu", n: "微控制器", co: "新唐" }, { k: "opt", n: "光學感測", co: "原相" },
  { k: "mem", n: "記憶體*", co: "南亞科・華邦電・旺宏" }, { k: "ai", n: "AI 客製（服務）", co: "創意・世芯" }, { k: "ip", n: "矽智財（工具）", co: "力旺" }, { k: "analog", n: "類比", co: "致新" }, { k: "usb", n: "USB 控制", co: "威鋒" },
];
const MapCard: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, hl: string[] = (o as any).hl ?? [];
  const svc = (kk: string) => kk === "ai" || kk === "ip";
  // v7（12/04）coCue＝{公司名: cue}：同一格多家時逐家跟讀，正在念的那家（最後一個已念到的 cue）換珊瑚字色，念過的深字、還沒念的淡字；只換字色，不動位置
  const coCue: Record<string, string> | undefined = (o as any).coCue;
  const curQ = coCue ? Object.values(coCue).filter((q) => on(f, T(o, q)) > 0.5).sort((a, b) => T(o, b) - T(o, a))[0] : undefined;   // 前面講過的工具和服務：灰底、不算賣晶片
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {MAPC.map((c, i) => { const x = 19 + (i % 5) * 184, y = CT + 4 + Math.floor(i / 5) * 77, on1 = hl.includes(c.k), a = on1 ? on(f, T(o, c.k)) : 0, lit = a > 0.5;
      const coA = on1 ? Math.max(...Object.keys((o as any).t ?? {}).filter((n) => !MAPC.some((m) => m.k === n)).map((n) => on(f, T(o, n))), 0) : 1;
      return (<g key={c.k}>
        <rect x={x} y={y} width={178} height={70} fill={lit ? "#FFF4DC" : svc(c.k) ? "#EEF1F5" : "#FFFFFF"} stroke={lit ? H.amber : H.lineSoft} strokeWidth={lit ? 4 : 1.5} />
        <text x={x + 10} y={y + 28} style={zh(c.n.length > 5 ? 20 : 22, H.text, 900)}>{c.n}</text>
        {on1 && coCue && c.co.split("・").some((n) => coCue[n]) ? (
          <text x={x + 10} y={y + 56} style={zh(c.co.length > 7 ? 15 : 18, H.text, 800)}>{c.co.split("・").map((n, j) => { const q = coCue[n], a2 = q ? on(f, T(o, q)) : 1, isCur = q !== undefined && q === curQ;
            return (<React.Fragment key={n}>{j > 0 ? <tspan fill={H.text2}>・</tspan> : null}<tspan fill={isCur ? HI_TXT : a2 > 0.5 ? H.text : H.text2} opacity={0.55 + 0.45 * a2}>{n}</tspan></React.Fragment>); })}</text>
        ) : <text x={x + 10} y={y + 56} style={zh(c.co.length > 7 ? 15 : 18, lit ? H.text : H.text2, 800)} opacity={on1 ? 0.55 + 0.45 * coA : 1}>{c.co}</text>}</g>); })}
    <text x={19} y={CT + 249} style={zh(18, H.text2, 700)}>＊記憶體三家自己設計也自己製造；灰底＝前面講過的工具和服務；類比、USB 片中未念</text>
  </Sv></Card>);
};

export const UpstreamSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "up-hook": Hook, "up-two": Two, "up-eda": Eda, "up-ip": Ip, "up-svc": Svc, "up-prod": Prod, "up-tw": Tw, "up-next": Next, "up-map": MapCard };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
