// 2026/12/04 tech-system-l10：系統廠系列第 4 集（S-04）「零件裝好就能送機房嗎？先開機全部測一遍（L10 整機）」的 2D 示意卡
// （overlay `section` 的 kind 以 "l10-" 開頭，Hud.tsx 轉過來）。寫法照 HudL6.tsx。
//   l10-hook 裝好→機房？還不行→工廠開機、全部測｜l10-layer L6 準系統→L10 整機→L11 整櫃（常見分法，各廠不同）｜l10-parts 依訂單裝上五項零件｜
//   l10-house 比喻：交屋前通電、開關插座試一遍｜l10-test 開機驗證…燒機壓力測試＋負載曲線＋四格（不顯示時數）｜l10-fork 單台出貨／送去下一層｜
//   l10-next 下一集：第三層整櫃｜l10-cta 留言「開機測試」。
// 本集畫面不放任何公司名、LOGO、品牌字；L6／L10／L11 只當畫面標籤（#92，不念）；不放查證日期（#101）；計時器只有指針、不顯示數字（storyboard 交件關卡）。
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
    {o.tag ? <div style={{ position: "absolute", right: 16, top: 14, ...zh(28, H.text2, 600), zIndex: 2 }}>{o.tag}</div> : null}
    {children}
  </div>
);
const on = (f: number, at: number, d = 10) => tween(f, at, d, EASE.enter);
const BLUE = "#2F7FE0", STEEL = "#8E9BB0", DARK = "#2B2F36", OK = "#2FBF71", HOT = "#E5602B", KRAFT = "#C9A66B";
const al = (a: number) => 0.35 + 0.65 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y1: number; x2: number; y2: number; c: string; w?: number; a?: number }> = ({ x1, y1, x2, y2, c, w = 4, a = 1 }) => {
  const L2 = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L2, uy = (y2 - y1) / L2, bx = x2 - ux * 14, by = y2 - uy * 14;
  return (<g opacity={a}><line x1={x1} y1={y1} x2={bx} y2={by} stroke={c} strokeWidth={w} /><path d={`M${x2},${y2} L${bx - uy * 8},${by + ux * 8} L${bx + uy * 8},${by - ux * 8} Z`} fill={c} /></g>);
};
// 項目方塊：on＝念到（高亮）、done＝已完成（實線）、否則虛線
const Chip: React.FC<{ x: number; y: number; w: number; h: number; t: string; a: number; done?: boolean; px?: number; c?: string }> = ({ x, y, w, h, t, a, done = true, px = 28, c }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h} fill={a > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={c ?? (a > 0.5 ? H.amber : done ? STEEL : BLUE)} strokeWidth={a > 0.5 ? 4 : 2} strokeDasharray={done ? undefined : "10 6"} />
  <text x={x + w / 2} y={y + h / 2 + px * 0.35} textAnchor="middle" style={zh(px, H.text, 900)}>{t}</text></g>);
// 勾勾（念到時描出來）
const Tick: React.FC<{ x: number; y: number; s?: number; a: number; c?: string }> = ({ x, y, s = 22, a, c = OK }) => (
  <path d={`M${x - s * 0.5},${y} L${x - s * 0.1},${y + s * 0.4} L${x + s * 0.6},${y - s * 0.45}`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
    pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - a} />);
// 2U 伺服器正面小圖
const Srv: React.FC<{ x: number; y: number; w?: number; lit?: number }> = ({ x, y, w = 150, lit = 0 }) => (<g>
  <rect x={x} y={y} width={w} height={w * 0.2} fill={DARK} />
  {Array.from({ length: 10 }, (_, i) => <rect key={i} x={x + 8 + i * (w - 40) / 10} y={y + 5} width={(w - 40) / 10 - 3} height={w * 0.2 - 10} fill="#D9DEE6" />)}
  <circle cx={x + w - 14} cy={y + w * 0.1} r={5} fill={lit > 0.5 ? OK : "#8E9BB0"} />
</g>);
const Rack: React.FC<{ x: number; y: number; n: number; lit?: number; h?: number }> = ({ x, y, n, lit = 0, h = 200 }) => (<g>
  <rect x={x} y={y} width={120} height={h} fill="none" stroke={DARK} strokeWidth={5} />
  {Array.from({ length: n }, (_, i) => <g key={i}><rect x={x + 10} y={y + h - 14 - (i + 1) * 22} width={100} height={18} fill={DARK} /><circle cx={x + 100} cy={y + h - 5 - (i + 1) * 22} r={4} fill={lit > 0.5 ? OK : "#8E9BB0"} /></g>)}
</g>);

// ── l10-hook：處理器、記憶體都裝進去了 → 能直接送機房嗎？還不行 → 工廠開機、全部測一遍 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, cp = on(f, T(o, "cpu")), mm = on(f, T(o, "mem")), rm = on(f, T(o, "room")), no = on(f, T(o, "no")), fc = on(f, T(o, "fac")), ts = on(f, T(o, "test"), 18);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={30} y={CT + 20} w={130} h={64} t="處理器" a={cp} px={26} /><Chip x={172} y={CT + 20} w={130} h={64} t="記憶體" a={mm} px={26} />
    <text x={30} y={CT + 130} style={zh(28, H.text2, 800)} opacity={al(Math.max(cp, mm))}>都裝進去了</text>
    <Arr x1={316} y1={CT + 52} x2={376} y2={CT + 52} c={BLUE} a={al(rm)} />
    <g opacity={al(rm)}><rect x={388} y={CT + 14} width={170} height={76} fill="#FFFFFF" stroke={rm > 0.5 && no < 0.5 ? H.amber : no > 0.5 ? "#E5484D" : STEEL} strokeWidth={3} />
      <text x={473} y={CT + 64} textAnchor="middle" style={zh(32, no > 0.5 ? H.text2 : H.text, 900)}>送機房？</text></g>
    <g opacity={no}><circle cx={584} cy={CT + 52} r={19} fill="#E5484D" /><line x1={575} y1={CT + 43} x2={593} y2={CT + 61} stroke="#FFFFFF" strokeWidth={5} /><line x1={593} y1={CT + 43} x2={575} y2={CT + 61} stroke="#FFFFFF" strokeWidth={5} /></g>
    <text x={388} y={CT + 130} style={zh(30, "#C2441F", 900)} opacity={no}>還不行</text>
    <line x1={612} y1={CT + 4} x2={612} y2={CT + 250} stroke={H.lineSoft} strokeWidth={3} />
    <text x={640} y={CT + 40} style={zh(28, H.text2, 800)} opacity={al(fc)}>先在工廠</text>
    <Chip x={640} y={CT + 60} w={270} h={70} t="開機" a={fc} px={32} />
    <Chip x={640} y={CT + 150} w={270} h={70} t="全部測一遍" a={ts} px={32} />
    <Tick x={880} y={CT + 185} a={ts} />
    <g opacity={al(Math.max(cp, mm))}><Srv x={30} y={CT + 170} w={272} lit={fc} /></g>
  </Sv></Card>);
};
// ── l10-layer：常見分法裡的第二層（L10 整機）；準系統→能自己運作的一台 ──
const Layer: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, cm = on(f, T(o, "common")), l2 = on(f, T(o, "l2")), cs = on(f, T(o, "case")), br = on(f, T(o, "bare")), sf = on(f, T(o, "self"));
  const step = (i: number, t1: string, t2: string, a: number, hi: boolean) => {
    const x = 30 + i * 196, y = CT + 150 - i * 50;
    return (<g key={i} opacity={al(a)}><rect x={x} y={y} width={180} height={CT + 246 - y} fill={hi ? "#FFF4DC" : "#FFFFFF"} stroke={hi ? H.amber : STEEL} strokeWidth={hi ? 4 : 2} />
      <text x={x + 90} y={y + 36} textAnchor="middle" style={zh(28, H.text, 900)}>{t1}</text><text x={x + 90} y={y + 68} textAnchor="middle" style={zh(24, H.text2, 800)}>{t2}</text></g>);
  };
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {step(0, "L6", "準系統", Math.max(cm, cs), cs > 0.5 && sf < 0.5)}
    {step(1, "L10", "整機", Math.max(cm, l2), l2 > 0.5)}
    {step(2, "L11", "整櫃", cm, false)}
    <text x={30} y={CT + 32} style={zh(26, H.text2, 800)} opacity={al(cm)}>業界常見的分法</text>
    <line x1={624} y1={CT + 4} x2={624} y2={CT + 250} stroke={H.lineSoft} strokeWidth={3} />
    <Chip x={652} y={CT + 16} w={270} h={64} t="準系統" a={br} px={30} />
    <text x={652} y={CT + 112} style={zh(22, H.text2, 800)} opacity={al(Math.max(cs, br))}>機殼 主機板 電源 風扇</text>
    <Arr x1={787} y1={CT + 124} x2={787} y2={CT + 160} c={BLUE} a={al(sf)} />
    <Chip x={652} y={CT + 170} w={270} h={70} t="能自己運作的一台" a={sf} px={28} />
  </Sv></Card>);
};
// ── l10-parts：依訂單裝上五項（念到哪亮哪）──
const PARTS: [string, string][] = [["cpu", "處理器"], ["gpu", "繪圖晶片"], ["mem", "記憶體"], ["ssd", "硬碟"], ["nic", "網路卡"]];
const PartIcon: React.FC<{ id: string; x: number; y: number }> = ({ id, x, y }) => {
  if (id === "cpu") return <g><rect x={x - 26} y={y - 20} width={52} height={40} fill="#3E4A60" /><rect x={x - 16} y={y - 12} width={32} height={24} fill="#C8CED8" /></g>;
  if (id === "gpu") return <g><rect x={x - 40} y={y - 16} width={80} height={32} fill="#24324C" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={x - 34 + i * 10} y={y - 12} width={5} height={24} fill="#C8CED8" />)}</g>;
  if (id === "mem") return <g><rect x={x - 40} y={y - 10} width={80} height={20} fill="#2F7A4A" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x - 34 + i * 14} y={y - 6} width={10} height={10} fill="#1C2430" />)}<rect x={x - 36} y={y + 7} width={72} height={4} fill="#C9A24A" /></g>;
  if (id === "ssd") return <g><rect x={x - 18} y={y - 24} width={36} height={48} fill="#D9DEE6" stroke="#3E4A60" strokeWidth={3} /><rect x={x - 10} y={y + 12} width={20} height={6} fill="#3E4A60" /></g>;
  return <g><rect x={x - 36} y={y - 14} width={72} height={28} fill="#2F7A4A" /><rect x={x + 22} y={y - 18} width={16} height={36} fill="#8E9BB0" /><rect x={x - 30} y={y + 14} width={40} height={4} fill="#C9A24A" /></g>;
};
const Parts: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, od = on(f, T(o, "order"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(od)}><rect x={30} y={CT + 20} width={150} height={96} fill="#FFFFFF" stroke={od > 0.5 ? H.amber : STEEL} strokeWidth={3} />
      {[0, 1, 2].map((i) => <line key={i} x1={48} y1={CT + 46 + i * 22} x2={162 - (i % 2) * 30} y2={CT + 46 + i * 22} stroke={H.text2} strokeWidth={5} />)}
      <text x={105} y={CT + 160} textAnchor="middle" style={zh(30, H.text, 900)}>依訂單</text></g>
    <Arr x1={190} y1={CT + 68} x2={226} y2={CT + 68} c={BLUE} a={al(od)} />
    {PARTS.map(([id, t], i) => { const a = on(f, T(o, id)), x = 240 + i * 140; const cur = a > 0.5 && (i === PARTS.length - 1 || on(f, T(o, PARTS[i + 1][0])) < 0.5);
      return (<g key={id} opacity={al(a)}><rect x={x} y={CT + 12} width={128} height={226} fill={cur ? "#FFF4DC" : "#FFFFFF"} stroke={cur ? H.amber : a > 0.5 ? STEEL : BLUE} strokeWidth={cur ? 4 : 2} strokeDasharray={a > 0.5 ? undefined : "10 6"} />
        <PartIcon id={id} x={x + 64} y={CT + 80} /><text x={x + 64} y={CT + 168} textAnchor="middle" style={zh(t.length > 3 ? 26 : 28, H.text, 900)}>{t}</text><Tick x={x + 64} y={CT + 208} a={on(f, T(o, id) + 8, 10)} /></g>); })}
  </Sv></Card>);
};
// ── l10-house：交屋前：家具搬進去 → 通電 → 開關、插座都試一遍；擺進去不代表能用、試過才知道 ──
const House: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, hs = on(f, T(o, "house")), fu = on(f, T(o, "furn")), pw = on(f, T(o, "power")), sw = on(f, T(o, "sw")), sk = on(f, T(o, "sock")), us = on(f, T(o, "use")), kn = on(f, T(o, "know"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(hs)}><path d={`M30,${CT + 100} L140,${CT + 24} L250,${CT + 100} V${CT + 236} H30 Z`} fill="#F7F1E6" stroke={DARK} strokeWidth={4} />
      <rect x={110} y={CT + 160} width={60} height={76} fill="none" stroke={DARK} strokeWidth={3} />
      <circle cx={140} cy={CT + 96} r={14} fill={sw > 0.5 ? "#F2B632" : "#D9DEE6"} stroke={DARK} strokeWidth={2} /></g>
    <Chip x={280} y={CT + 14} w={196} h={60} t="家具搬進去" a={fu} px={26} />
    <Arr x1={480} y1={CT + 44} x2={512} y2={CT + 44} c={BLUE} a={al(pw)} />
    <Chip x={518} y={CT + 14} w={150} h={60} t="先通電" a={pw} px={26} />
    <Arr x1={672} y1={CT + 44} x2={704} y2={CT + 44} c={BLUE} a={al(sw)} />
    <g opacity={al(Math.max(sw, sk))}><rect x={710} y={CT + 14} width={212} height={60} fill={sk > 0.5 && us < 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={sk > 0.5 && us < 0.5 ? H.amber : STEEL} strokeWidth={3} />
      <text x={724} y={CT + 54} style={zh(26, H.text, 900)}>開關</text><Tick x={796} y={CT + 44} s={18} a={sw} />
      <text x={822} y={CT + 54} style={zh(26, H.text, 900)}>插座</text><Tick x={894} y={CT + 44} s={18} a={sk} /></g>
    <g opacity={al(us)}><rect x={280} y={CT + 120} width={300} height={110} fill="#FFFFFF" stroke={us > 0.5 && kn < 0.5 ? H.amber : STEEL} strokeWidth={3} />
      <text x={430} y={CT + 166} textAnchor="middle" style={zh(28, H.text, 900)}>擺進去</text><text x={430} y={CT + 208} textAnchor="middle" style={zh(28, "#C2441F", 900)}>不代表能用</text></g>
    <Arr x1={590} y1={CT + 175} x2={640} y2={CT + 175} c={BLUE} a={al(kn)} />
    <g opacity={al(kn)}><rect x={650} y={CT + 120} width={272} height={110} fill={kn > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={kn > 0.5 ? H.amber : STEEL} strokeWidth={kn > 0.5 ? 4 : 2} />
      <text x={770} y={CT + 188} textAnchor="middle" style={zh(32, H.text, 900)}>試過才知道</text><Tick x={898} y={CT + 176} s={18} a={on(f, T(o, "know") + 6, 10)} /></g>
  </Sv></Card>);
};
// ── l10-test：左＝五項測試（念到打勾）；右＝負載曲線拉滿＋走動的計時器（無數字）＋四格撐不撐得住 ──
const Test: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, a = (n: string, d = 10) => on(f, T(o, n), d);
  const rows: [string, number, number][] = [["開機驗證", a("boot"), a("parts")], ["零件偵測", a("parts"), a("fw")], ["韌體版本", a("fw"), a("net")], ["網路、儲存測試", Math.max(a("net"), a("disk")), a("burn")], ["燒機、壓力測試", a("burn"), a("hold", 20)]];
  const bn = a("burn"), cur = Math.max(0, Math.min(1, (f - T(o, "burn")) / Math.max(30, T(o, "hold") - T(o, "burn"))));
  const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40; if (u > cur) return null; const v = Math.min(1, u * 5) * (0.92 + 0.05 * Math.sin(u * 37)); return `${560 + u * 220},${CT + 120 - v * 90}`; }).filter(Boolean).join(" ");
  const ang = (f - T(o, "burn")) * 6;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {rows.map(([t, on1, done], i) => { const y = CT + 16 + i * 48, hi = on1 > 0.5 && done < 0.5; return (<g key={i} opacity={al(on1)}>
      <rect x={30} y={y} width={470} height={40} fill={hi ? "#FFF4DC" : "#FFFFFF"} stroke={hi ? H.amber : STEEL} strokeWidth={hi ? 4 : 1.5} />
      <rect x={44} y={y + 8} width={24} height={24} fill="#FFFFFF" stroke={DARK} strokeWidth={2} /><Tick x={56} y={y + 20} s={18} a={done} />
      <text x={84} y={y + 30} style={zh(26, H.text, 900)}>{t}</text></g>); })}
    <line x1={520} y1={CT + 4} x2={520} y2={CT + 250} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={al(bn)}>
      <rect x={548} y={CT + 16} width={250} height={116} fill="#FFFFFF" stroke={STEEL} strokeWidth={1.5} />
      <line x1={560} y1={CT + 30} x2={780} y2={CT + 30} stroke={HOT} strokeWidth={2} strokeDasharray="8 6" />
      {pts ? <polyline points={pts} fill="none" stroke={HOT} strokeWidth={4} /> : null}
      <text x={560} y={CT + 156} style={zh(22, H.text2, 800)}>負載與溫度拉滿</text>
      <circle cx={870} cy={CT + 70} r={46} fill="#FFFFFF" stroke={DARK} strokeWidth={4} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const t2 = (i * 30 * Math.PI) / 180; return <line key={i} x1={870 + Math.sin(t2) * 38} y1={CT + 70 - Math.cos(t2) * 38} x2={870 + Math.sin(t2) * 44} y2={CT + 70 - Math.cos(t2) * 44} stroke={DARK} strokeWidth={2} />; })}
      <line x1={870} y1={CT + 70} x2={870 + Math.sin((ang * Math.PI) / 180) * 32} y2={CT + 70 - Math.cos((ang * Math.PI) / 180) * 32} stroke={HOT} strokeWidth={4} strokeLinecap="round" />
      <line x1={870} y1={CT + 70} x2={870 + Math.sin((ang * Math.PI) / 2160) * 22} y2={CT + 70 - Math.cos((ang * Math.PI) / 2160) * 22} stroke={DARK} strokeWidth={5} strokeLinecap="round" />
      <text x={870} y={CT + 156} textAnchor="middle" style={zh(22, H.text2, 800)}>長時間</text></g>
    {([["cpu", "處理器"], ["gpu", "繪圖晶片"], ["mem", "記憶體"], ["psu", "電源"]] as [string, string][]).map(([id, t], i) => { const ai = a(id), ok = a("hold", 14);
      return (<g key={id} opacity={al(ai)}><rect x={548 + i * 94} y={CT + 176} width={86} height={64} fill={ok > 0.5 ? "#E2F0E7" : ai > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={ok > 0.5 ? OK : ai > 0.5 ? H.amber : STEEL} strokeWidth={ai > 0.5 ? 4 : 2} />
        <text x={591 + i * 94} y={CT + 216} textAnchor="middle" style={zh(t.length > 3 ? 19 : 22, H.text, 900)}>{t}</text></g>); })}
  </Sv></Card>);
};
// ── l10-fork：測完的一台 → 單獨出貨／送去下一層（L11 整櫃）──
const Fork: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, dn = on(f, T(o, "done")), sh = on(f, T(o, "ship")), nx = on(f, T(o, "next"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(dn)}><Srv x={30} y={CT + 104} w={200} lit={1} /><text x={130} y={CT + 186} textAnchor="middle" style={zh(28, H.text, 900)}>測完的這一台</text><Tick x={214} y={CT + 90} a={dn} /></g>
    <Arr x1={250} y1={CT + 124} x2={420} y2={CT + 56} c={BLUE} a={al(sh)} w={5} />
    <Arr x1={250} y1={CT + 124} x2={420} y2={CT + 192} c={BLUE} a={al(nx)} w={5} />
    <g opacity={al(sh)}><rect x={436} y={CT + 14} width={486} height={92} fill={sh > 0.5 && nx < 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={sh > 0.5 && nx < 0.5 ? H.amber : STEEL} strokeWidth={3} />
      <rect x={456} y={CT + 32} width={80} height={56} fill={KRAFT} stroke="#8E6638" strokeWidth={3} /><line x1={496} y1={CT + 32} x2={496} y2={CT + 88} stroke="#F3F5F8" strokeWidth={8} />
      <text x={560} y={CT + 72} style={zh(32, H.text, 900)}>單獨出貨</text></g>
    <g opacity={al(nx)}><rect x={436} y={CT + 146} width={486} height={92} fill={nx > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={nx > 0.5 ? H.amber : STEEL} strokeWidth={3} />
      <rect x={462} y={CT + 156} width={56} height={72} fill="none" stroke={DARK} strokeWidth={4} />{[0, 1, 2].map((i) => <rect key={i} x={468} y={CT + 206 - i * 20} width={44} height={14} fill={DARK} />)}
      <text x={540} y={CT + 204} style={zh(32, H.text, 900)}>送去下一層</text><text x={740} y={CT + 204} style={zh(26, H.text2, 800)}>L11 整櫃</text></g>
  </Sv></Card>);
};
// ── l10-next：下一集，第三層：一台台疊成一整櫃，出廠前整櫃一起測 ──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nx = on(f, T(o, "nx")), st = on(f, T(o, "stack")), ts = on(f, T(o, "test"));
  const n = Math.max(0, Math.min(8, Math.floor((f - T(o, "nx")) / 6)));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={30} y={CT + 16} w={180} h={64} t="第二層" a={nx} px={28} />
    <Arr x1={216} y1={CT + 48} x2={262} y2={CT + 48} c={BLUE} a={al(nx)} />
    <Chip x={270} y={CT + 16} w={250} h={64} t="第三層 整櫃" a={Math.max(nx, st)} px={28} />
    <text x={30} y={CT + 140} style={zh(30, H.text, 900)} opacity={al(st)}>一台台疊成一整櫃</text>
    <text x={30} y={CT + 196} style={zh(30, "#C2441F", 900)} opacity={al(ts)}>出廠前整櫃一起測</text>
    <g opacity={al(nx)}><Rack x={720} y={CT + 30} n={n} lit={ts} h={206} /></g>
  </Sv></Card>);
};
// ── l10-cta：留言「開機測試」 ──
const Cta: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)}><path d={`M40,${CT + 16} h560 a16,16 0 0 1 16,16 v120 a16,16 0 0 1 -16,16 h-470 l-34,34 v-34 h-56 a16,16 0 0 1 -16,-16 v-120 a16,16 0 0 1 16,-16 Z`} fill="#FFFFFF" stroke={H.amber} strokeWidth={4} />
      <text x={328} y={CT + 112} textAnchor="middle" style={zh(52, H.text, 900)}>留言「開機測試」</text></g>
    <g opacity={al(sd)}>{[0, 1, 2, 3].map((i) => <line key={i} x1={660} y1={CT + 40 + i * 36} x2={660 + 240 - (i % 2) * 60} y2={CT + 40 + i * 36} stroke={H.text2} strokeWidth={6} strokeDasharray="14 10" />)}
      <text x={660} y={CT + 200} style={zh(26, H.text, 900)}>完整解說傳給你</text></g>
  </Sv></Card>);
};

export const L10Section: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "l10-hook": Hook, "l10-layer": Layer, "l10-parts": Parts, "l10-house": House, "l10-test": Test, "l10-fork": Fork, "l10-next": Next, "l10-cta": Cta };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
