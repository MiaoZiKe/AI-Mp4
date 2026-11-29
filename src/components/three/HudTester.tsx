// 2026/11/29 tech-tester：測試的三種機器（系列 3）的 2D 示意卡（overlay `section` 的 kind 以 "tester-" 開頭，Hud.tsx 的 HudSection 轉過來）。寫法照 HudGlass.tsx。
//   tester-hook 接前一集＋三種機器｜tester-ate 驗血機↔測試機（送訊號、看回應、判壞）｜tester-socket 插座↔測試座（彈簧針只負責接通）｜
//   tester-hand 郵局分信↔分選機（看成績分盤）｜tester-heat 溫度一飄就不準→邊測邊控溫｜tester-co 愛德萬測試、泰瑞達（Commons 原檔 LOGO）＋國旗、超過八成（分析估計）｜
//   tester-tw 穎崴、鴻勁（官網被擋 → 白底文字名牌）＋台灣旗｜tester-next 三種合作 → 出貨前最後一關：最終測試；留言關鍵字。
// LOGO、國旗 100% 不透明（未輪到用細灰框）。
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
const RED = "#E0472F", BLUE = "#2F7FE0", GREEN = "#2FA864", SI = "#5E6B82", GOLD = "#C9A24A", PCB = "#2F7A4A", COLD = "#3B8FE0", HOT = "#E5602B", BLOOD = "#B8322A";
const Sep: React.FC<{ x: number }> = ({ x }) => <line x1={x} y1={CT + 4} x2={x} y2={316} stroke={H.lineSoft} strokeWidth={3} />;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={0.35 + 0.65 * a}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
// 小圖示：測試機（機櫃＋螢幕）、測試座（座體＋針）、分選機（機身＋吸嘴）、晶片
const IcTester: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={0.35 + 0.65 * a}>
  <rect x={x} y={y} width={56} height={84} fill="#E2E8F0" stroke={SI} strokeWidth={2} /><rect x={x + 8} y={y + 10} width={40} height={24} fill={BLUE} />
  {[0, 1, 2, 3].map((i) => <rect key={i} x={x + 8} y={y + 44 + i * 9} width={40} height={4} fill={SI} />)}</g>);
const IcSocket: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={0.35 + 0.65 * a}>
  <rect x={x} y={y + 40} width={72} height={34} fill="#3A4150" /><rect x={x - 8} y={y + 74} width={88} height={10} fill={PCB} />
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x + 8 + i * 13} y={y + 28} width={5} height={46} fill={GOLD} />)}</g>);
const IcHandler: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (<g opacity={0.35 + 0.65 * a}>
  <rect x={x} y={y + 30} width={84} height={54} fill="#E2E8F0" stroke={SI} strokeWidth={2} /><rect x={x + 10} y={y + 40} width={40} height={24} fill="#BFD3F2" />
  <rect x={x + 60} y={y} width={8} height={40} fill={SI} /><path d={`M${x + 56},${y + 40} L${x + 72},${y + 40} L${x + 68},${y + 48} L${x + 60},${y + 48} Z`} fill="#2B2F36" /></g>);
const Chip: React.FC<{ x: number; y: number; c?: string; w?: number }> = ({ x, y, c = "#2E6B47", w = 40 }) => (<g>
  <rect x={x} y={y} width={w} height={10} fill={c} /><rect x={x + w * 0.2} y={y - 8} width={w * 0.6} height={8} fill="#B9C2CF" />
  {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={x + w * 0.15 + i * w * 0.23} cy={y + 13} r={3} fill="#C9CDD4" />)}</g>);

// ── tester-hook：前一集說封好要先測 → 誰來測？→ 三種機器 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pv = on(f, T(o, "prev")), ts = on(f, T(o, "test")), wh = on(f, T(o, "who")), th = on(f, T(o, "three"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <IcTester x={22} y={CT + 46} a={th} /><IcSocket x={116} y={CT + 46} a={th} /><IcHandler x={214} y={CT + 46} a={th} />
    <text x={160} y={CT + 30} textAnchor="middle" style={zh(40, RED, 900)} opacity={wh * (1 - th)}>？</text>
    <text x={50} y={CT + 170} textAnchor="middle" style={zh(24, H.text2, 800)}>測試機</text><text x={152} y={CT + 170} textAnchor="middle" style={zh(24, H.text2, 800)}>測試座</text><text x={256} y={CT + 170} textAnchor="middle" style={zh(24, H.text2, 800)}>分選機</text>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="前一集：晶片封好要先測" c={H.text2} a={Math.max(pv, ts)} />
    <Row x={360} y={CT + 122} t="那誰來測？" c={BLUE} a={wh} />
    <Row x={360} y={CT + 188} t="答案：三種機器" c={H.amber} a={th} />
  </Sv></Card>);
};
// ── tester-ate：驗血機（一管血 → 很多數值，一項超標）↔ 測試機（送訊號 → 回應不對 → 判壞）──
const Ate: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, at = on(f, T(o, "ate")), bl = on(f, T(o, "blood")), mn = on(f, T(o, "many"), 16), sg = on(f, T(o, "sig")), vt = on(f, T(o, "volt")), bd = on(f, T(o, "bad"), 8);
  const vals = [0.5, 0.7, 0.4, 0.95, 0.6];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.35 + 0.65 * Math.max(bl, mn)}>
      <rect x={30} y={CT + 14} width={22} height={70} rx={10} fill="#FFFFFF" stroke={SI} strokeWidth={2} /><rect x={32} y={CT + 44} width={18} height={38} rx={8} fill={BLOOD} />
      {vals.map((v, i) => (<g key={i} opacity={mn}><rect x={76 + i * 44} y={CT + 84 - 60 * v} width={28} height={60 * v} fill={i === 3 ? RED : H.text2} /></g>))}
      <line x1={70} y1={CT + 36} x2={290} y2={CT + 36} stroke={RED} strokeWidth={2} strokeDasharray="6 4" opacity={mn} />
    </g>
    <g opacity={0.35 + 0.65 * Math.max(sg, vt)}>
      <Chip x={140} y={CT + 150} />
      <Arr x1={30} y={CT + 138} x2={130} c={GOLD} /><Arr x1={190} y={CT + 166} x2={290} c={"#4FD8F0"} />
      <path d={`M200,${CT + 200} l12,0 l0,-14 l14,0 l0,14 l14,0 l0,-${6 + 10 * (1 - vt)} l14,0 l0,${6 + 10 * (1 - vt)} l12,0`} stroke={vt > 0.5 ? RED : "#4FD8F0"} strokeWidth={3} fill="none" />
    </g>
    <g opacity={bd} transform={`rotate(-8 90 ${CT + 214})`}><rect x={30} y={CT + 192} width={120} height={46} fill="none" stroke={RED} strokeWidth={5} /><text x={90} y={CT + 226} textAnchor="middle" style={zh(30, RED, 900)}>判壞</text></g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="驗血機：一管血驗很多項" c={H.text2} a={Math.max(bl, mn)} />
    <Row x={360} y={CT + 122} t="測試機：送訊號進晶片" c={BLUE} a={Math.max(at, sg)} />
    <Row x={360} y={CT + 188} t="回來的電壓不對 → 判壞" c={RED} a={Math.max(vt, bd)} />
  </Sv></Card>);
};
// ── tester-socket：插座（自己不發電，只接通）↔ 測試座（彈簧針頂住錫球，只讓訊號通過）──
const Sock: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sk = on(f, T(o, "sock")), pn = on(f, T(o, "pin")), bl = on(f, T(o, "ball"), 14), pl = on(f, T(o, "plug")), np = on(f, T(o, "nopow")), cn = on(f, T(o, "conn")), ps = on(f, T(o, "pass"));
  const press = 10 * bl, dot = ((f % 30) / 30);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.35 + 0.65 * Math.max(sk, pn)}>
      <rect x={30} y={CT + 100} width={170} height={70} fill="#3A4150" opacity={0.35} stroke="#3A4150" strokeWidth={2} />
      <rect x={20} y={CT + 170} width={190} height={14} fill={PCB} />
      {[0, 1, 2, 3].map((i) => { const x = 52 + i * 40; return (<g key={i}>
        <rect x={x - 7} y={CT + 110} width={14} height={60} fill="none" stroke={GOLD} strokeWidth={2} />
        <path d={`M${x},${CT + 116 + press * 0.4} ${Array.from({ length: 6 }, (_, j) => `L${x + (j % 2 ? 5 : -5)},${CT + 118 + press * 0.4 + j * (8 - press * 0.08)}`).join(" ")}`} stroke="#A9B5C7" strokeWidth={2} fill="none" />
        <rect x={x - 3} y={CT + 86 + press} width={6} height={26 - press * 0.4} fill={GOLD} />
        <circle cx={x} cy={CT + 78 + press} r={9} fill="#C9CDD4" />
        {cn > 0.5 ? <circle cx={x} cy={CT + 170 - 90 * dot} r={4} fill="#F2C94C" /> : null}</g>); })}
      <rect x={34} y={CT + 52 + press} width={160} height={18} fill="#2E6B47" />
    </g>
    <g opacity={0.35 + 0.65 * Math.max(pl, np)} transform={`translate(236,${CT + 30})`}>
      <rect x={0} y={0} width={80} height={110} rx={12} fill="#FFFFFF" stroke={SI} strokeWidth={2} />
      <rect x={24} y={30} width={8} height={26} rx={3} fill={H.text} /><rect x={48} y={30} width={8} height={26} rx={3} fill={H.text} /><circle cx={40} cy={80} r={8} fill={H.text} />
      <text x={40} y={142} textAnchor="middle" style={zh(24, H.text2, 800)}>插座</text>
    </g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="彈簧針頂住晶片的錫球" c={BLUE} a={Math.max(pn, bl)} />
    <Row x={360} y={CT + 122} t="插座：不發電，只管接通" c={H.text2} a={Math.max(pl, np, cn)} />
    <Row x={360} y={CT + 188} t="測試座：只讓訊號通過" c={H.amber} a={ps} />
  </Sv></Card>);
};
// ── tester-hand：郵局看地址丟格子 ↔ 分選機看成績分盤 ──
const Hand: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, hd = on(f, T(o, "hand")), pk = on(f, T(o, "pick")), dn = on(f, T(o, "done")), bn = on(f, T(o, "bin"), 16), ml = on(f, T(o, "mail")), ad = on(f, T(o, "addr"), 16), gr = on(f, T(o, "grade"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.35 + 0.65 * Math.max(ml, ad)}>
      {[0, 1, 2].map((i) => <rect key={i} x={40 + i * 86} y={CT + 70} width={70} height={46} fill="none" stroke={SI} strokeWidth={2} />)}
      {["北", "中", "南"].map((t, i) => <text key={t} x={75 + i * 86} y={CT + 104} textAnchor="middle" style={zh(22, H.text2, 800)}>{t}</text>)}
      <g transform={`translate(${70 + 90 * ad},${CT + 14 + 20 * ad})`}><rect x={0} y={0} width={44} height={30} fill="#FFFFFF" stroke={SI} strokeWidth={2} /><path d="M0,0 L22,16 L44,0" stroke={SI} strokeWidth={2} fill="none" /></g>
    </g>
    <g opacity={0.35 + 0.65 * Math.max(hd, pk, dn, bn, gr)}>
      <rect x={40} y={CT + 196} width={110} height={40} fill="none" stroke={GREEN} strokeWidth={4} /><text x={95} y={CT + 226} textAnchor="middle" style={zh(24, GREEN, 900)}>好</text>
      <rect x={180} y={CT + 196} width={110} height={40} fill="none" stroke={RED} strokeWidth={4} /><text x={235} y={CT + 226} textAnchor="middle" style={zh(24, RED, 900)}>壞</text>
      <g transform={`translate(${150 - 80 * bn},${CT + 160 + 20 * bn})`}><Chip x={0} y={0} w={34} /></g>
    </g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="把晶片夾進測試座、壓住" c={BLUE} a={Math.max(hd, pk)} />
    <Row x={360} y={CT + 122} t="郵局：看地址丟格子" c={H.text2} a={Math.max(ml, ad)} />
    <Row x={360} y={CT + 188} t="分選機：看成績分盤" c={H.amber} a={Math.max(bn, gr)} />
  </Sv></Card>);
};
// ── tester-heat：AI 晶片又大又熱 → 溫度一飄結果不準 → 邊測邊控溫（溫度線從亂飄到貼住設定值）──
const Heat: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ai = on(f, T(o, "ai")), ht = on(f, T(o, "hot")), dr = on(f, T(o, "drift"), 14), wr = on(f, T(o, "wrong")), ct = on(f, T(o, "ctrl"), 20);
  const y0 = CT + 120, amp = 34 * dr * (1 - 0.85 * ct);
  const pts = Array.from({ length: 27 }, (_, i) => { const x = 30 + i * 10; const y = y0 - amp * Math.sin(i * 0.9 + f / 6) * (0.6 + 0.4 * Math.sin(i * 0.37)); return `${x},${y.toFixed(1)}`; }).join(" ");
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <line x1={30} y1={y0} x2={300} y2={y0} stroke={GREEN} strokeWidth={3} strokeDasharray="8 6" />
    <text x={30} y={CT + 30} style={zh(22, GREEN, 800)}>虛線＝設定溫度</text>
    <polyline points={pts} stroke={ct > 0.5 ? COLD : HOT} strokeWidth={4} fill="none" opacity={0.4 + 0.6 * Math.max(ht, dr)} />
    <g opacity={0.35 + 0.65 * Math.max(ai, ht)}><Chip x={40} y={CT + 196} w={60} c="#2E6B47" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${54 + i * 16},${CT + 184} q6,-10 0,-20 q-6,-10 0,-20`} stroke={HOT} strokeWidth={3} fill="none" opacity={ht} />)}</g>
    <g opacity={ct}><rect x={150} y={CT + 186} width={140} height={44} fill={COLD} /><text x={220} y={CT + 216} textAnchor="middle" style={zh(24, "#FFFFFF", 900)}>控溫壓頭</text></g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="AI 晶片又大又熱" c={HOT} a={Math.max(ai, ht)} />
    <Row x={360} y={CT + 122} t="溫度一飄，結果就不準" c={RED} a={Math.max(dr, wr)} />
    <Row x={360} y={CT + 188} t="分選機：邊測邊控溫" c={BLUE} a={ct} />
  </Sv></Card>);
};
const LogoPlate: React.FC<{ id: string; x: number; y: number; w: number; h: number; a: number; lh: number }> = ({ id, x, y, w, h, a, lh }) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <LogoSvg id={id} x={x + (w - logoW(id, lh)) / 2} y={y + (h - lh) / 2} h={lh} /></g>
);
const NamePlate: React.FC<{ x: number; y: number; w: number; h: number; t: string; a: number; px?: number }> = ({ x, y, w, h, t, a, px = 30 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <text x={x + w / 2} y={y + h / 2 + px * 0.34} textAnchor="middle" style={zh(px, "#1F3A5F", 900)}>{t}</text></g>
);
const FlagBox: React.FC<{ code: string; x: number; y: number; a: number }> = ({ code, x, y, a }) => (
  <g><rect x={x} y={y} width={62} height={44} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} /><Flag code={code} h={34} x={x + 5} y={y + 5} asSvg /></g>
);
// ── tester-co：愛德萬測試（日本）、泰瑞達（美國）；兩家合計超過八成（分析估計）──
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, jp = on(f, T(o, "jp")), ad = on(f, T(o, "adv")), us = on(f, T(o, "us")), te = on(f, T(o, "ter")), es = on(f, T(o, "est")), sh = on(f, T(o, "share"), 20);
  const rows = [{ c: "JP", id: "advantest", name: "愛德萬測試", s: "日本：測試機", a: Math.max(jp, ad), lh: 24 }, { c: "US", id: "teradyne", name: "泰瑞達", s: "美國：測試機", a: Math.max(us, te), lh: 26 }];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {rows.map((r, i) => { const y = CT + 14 + i * 74; return (<g key={r.id}>
      <FlagBox code={r.c} x={24} y={y + 4} a={r.a} />
      <LogoPlate id={r.id} x={104} y={y} w={230} h={54} a={r.a} lh={r.lh} />
      <text x={354} y={y + 38} style={zh(30, H.text, 900)} opacity={0.4 + 0.6 * r.a}>{r.name}</text>
      <text x={560} y={y + 38} style={zh(28, H.text2, 800)} opacity={0.4 + 0.6 * r.a}>{r.s}</text></g>); })}
    <g opacity={0.35 + 0.65 * Math.max(es, sh)}>
      <rect x={24} y={CT + 172} width={600} height={34} fill="#E2E8F0" /><rect x={24} y={CT + 172} width={600 * 0.8 * sh} height={34} fill={BLUE} />
      <line x1={24 + 480} y1={CT + 164} x2={24 + 480} y2={CT + 214} stroke={RED} strokeWidth={4} />
      <text x={650} y={CT + 200} style={zh(30, H.text, 900)}>兩家合計超過八成</text>
      <text x={24} y={CT + 246} style={zh(24, H.text2, 700)}>分析估計（2023 約八成、2025 約九成，來源算法不同）</text>
    </g>
  </Sv></Card>);
};
// ── tester-tw：穎崴（測試座）、鴻勁（分選機＋控溫）；台灣旗 ──
const Tw: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, tw = on(f, T(o, "tw")), wi = on(f, T(o, "win")), ws = on(f, T(o, "wsk")), ho = on(f, T(o, "hon")), ct = on(f, T(o, "ctrl")), ai = on(f, T(o, "ai"));
  const rows = [{ name: "穎崴", s: "測試座（含探針卡）", a: Math.max(wi, ws), ic: 0 }, { name: "鴻勁", s: "分選機＋控溫設備", a: Math.max(ho, ct), ic: 1 }];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {rows.map((r, i) => { const y = CT + 14 + i * 84; return (<g key={r.name}>
      <FlagBox code="TW" x={24} y={y + 6} a={Math.max(tw, r.a)} />
      <NamePlate x={104} y={y} w={170} h={58} t={r.name} a={r.a} px={32} />
      <text x={300} y={y + 40} style={zh(30, H.text, 900)} opacity={0.4 + 0.6 * r.a}>{r.s}</text>
      <g transform={`translate(760,${y - 26}) scale(0.8)`}>{r.ic === 0 ? <IcSocket x={0} y={0} a={r.a} /> : <IcHandler x={0} y={0} a={r.a} />}</g></g>); })}
    <text x={24} y={CT + 220} style={zh(30, H.amber, 900)} opacity={0.35 + 0.65 * ai}>AI 晶片測試都用得到</text>
    <text x={24} y={CT + 248} style={zh(22, H.text2, 700)}>公司說法、媒體報導（數位時代、科技新報）</text>
  </Sv></Card>);
};
// ── tester-next：三種合作 → 知道哪顆能出貨 → 出貨前還有一關：最終測試；留言「測試機」──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, tm = on(f, T(o, "team")), sp = on(f, T(o, "ship")), gt = on(f, T(o, "gate")), nx = on(f, T(o, "next")), fi = on(f, T(o, "final")), kw = on(f, T(o, "kw"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g transform="scale(0.8)"><IcTester x={30} y={CT + 40} a={tm} /><IcSocket x={120} y={CT + 40} a={tm} /><IcHandler x={226} y={CT + 40} a={tm} /></g>
    <g opacity={0.35 + 0.65 * Math.max(sp, gt)}><rect x={40} y={CT + 170} width={110} height={60} fill="#C9A66B" stroke="#8A6B3A" strokeWidth={2} /><text x={95} y={CT + 208} textAnchor="middle" style={zh(24, "#3A2A10", 900)}>出貨</text>
      <rect x={196} y={CT + 160} width={14} height={80} fill={RED} opacity={gt} /><text x={250} y={CT + 208} textAnchor="middle" style={zh(24, RED, 900)} opacity={gt}>一關</text></g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="三種合作：知道哪顆能出貨" c={BLUE} a={Math.max(tm, sp)} />
    <Row x={360} y={CT + 122} t="下一集：最終測試" c={RED} a={Math.max(gt, nx, fi)} />
    <Row x={360} y={CT + 188} t="留言「測試機」拿資料" c={H.amber} a={kw} />
  </Sv></Card>);
};

export const TesterSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "tester-hook": Hook, "tester-ate": Ate, "tester-socket": Sock, "tester-hand": Hand, "tester-heat": Heat, "tester-co": Co, "tester-tw": Tw, "tester-next": Next };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
