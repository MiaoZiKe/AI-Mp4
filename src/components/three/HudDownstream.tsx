// 2026/11/30 tech-downstream：下游總覽（系列 3 開頭）的 2D 示意卡（overlay `section` 的 kind 以 "dsn-" 開頭，Hud.tsx 的 HudSection 轉過來）。寫法照 HudTester.tsx。
//   dsn-hook 接前一集＋下游路線圖（切割→封裝→測試→通路→主機板）｜dsn-why 蛋糕裝盒↔晶片要包好｜dsn-cut 磨薄→沿格線切｜dsn-pkg 打線／覆晶／扇出／先進封裝｜
//   dsn-sub 轉接頭↔載板（細接點放寬給主機板）｜dsn-test 體檢↔測試（壞的挑掉）｜dsn-dist 批發商↔通路→焊到主機板｜
//   dsn-co1 日月光投控、力成｜dsn-co2 欣興、南電、景碩＋京元電子｜dsn-co3 大聯大、文曄｜dsn-next 下一集晶圓切割與薄化＋留言關鍵字。
// 官方 LOGO 原檔抓不到 → 白底深色字名牌；台灣國旗 Brand.tsx 程式繪製，100% 不透明（未輪到用細灰框）。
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
const RED = "#E0472F", BLUE = "#2F7FE0", GREEN = "#2FA864", SI = "#5E6B82", GOLD = "#C9A24A", PCB = "#2F7A4A", SM = "#2E6B47", LID = "#B9C2CF", KRAFT = "#C9A66B", CREAM = "#F6E7C8";
const Sep: React.FC<{ x: number }> = ({ x }) => <line x1={x} y1={CT + 4} x2={x} y2={316} stroke={H.lineSoft} strokeWidth={3} />;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={0.35 + 0.65 * a}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
const Pkg: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 40 }) => (<g>
  <rect x={x} y={y} width={w} height={10} fill={SM} /><rect x={x + w * 0.2} y={y - 8} width={w * 0.6} height={8} fill={LID} />
  {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={x + w * 0.15 + i * w * 0.23} cy={y + 13} r={3} fill="#C9CDD4" />)}</g>);
const Die: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 30 }) => (<g><rect x={x} y={y} width={w} height={w * 0.7} fill="#3B4658" />
  {Array.from({ length: 3 }, (_, i) => <line key={i} x1={x + 4} y1={y + 5 + i * w * 0.2} x2={x + w - 4} y2={y + 5 + i * w * 0.2} stroke="#8D9BB5" strokeWidth={1.5} />)}</g>);
// 五關小圖示
const IcCut: React.FC<{ x: number; y: number }> = ({ x, y }) => (<g><circle cx={x + 30} cy={y + 32} r={26} fill="#5E6B82" />
  {[-12, 0, 12].map((d) => <line key={d} x1={x + 30 + d} y1={y + 8} x2={x + 30 + d} y2={y + 56} stroke="#C9D2DE" strokeWidth={2} />)}
  {[-12, 0, 12].map((d) => <line key={`h${d}`} x1={x + 6} y1={y + 32 + d} x2={x + 54} y2={y + 32 + d} stroke="#C9D2DE" strokeWidth={2} />)}</g>);
const IcPkg: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x + 4},${y + 28}) scale(1.3)`}><Pkg x={0} y={0} /></g>;
const IcTest: React.FC<{ x: number; y: number }> = ({ x, y }) => (<g><rect x={x + 8} y={y} width={44} height={60} fill="#E2E8F0" stroke={SI} strokeWidth={2} /><rect x={x + 14} y={y + 8} width={32} height={18} fill={BLUE} />
  {[0, 1, 2].map((i) => <rect key={i} x={x + 14} y={y + 34 + i * 8} width={32} height={4} fill={SI} />)}</g>);
const IcBox: React.FC<{ x: number; y: number }> = ({ x, y }) => (<g><rect x={x + 6} y={y + 16} width={48} height={42} fill={KRAFT} /><rect x={x + 6} y={y + 30} width={48} height={6} fill={RED} /><rect x={x + 14} y={y} width={32} height={16} fill={KRAFT} opacity={0.85} /></g>);
const IcBoard: React.FC<{ x: number; y: number }> = ({ x, y }) => (<g><rect x={x} y={y + 24} width={60} height={30} fill={PCB} />
  {[0, 1, 2].map((i) => <line key={i} x1={x + 4} y1={y + 32 + i * 8} x2={x + 56} y2={y + 32 + i * 8} stroke={GOLD} strokeWidth={1.5} />)}<g transform={`translate(${x + 14},${y + 10})`}><Pkg x={0} y={0} w={32} /></g></g>);
const ICONS = [IcCut, IcPkg, IcTest, IcBox, IcBoard];
const NAMES = ["切割", "封裝", "測試", "通路", "主機板"];

// ── dsn-hook：前一集要切晶圓 → 切完就能用嗎？→ 還不行 → 下游路線圖 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pv = on(f, T(o, "prev")), us = on(f, T(o, "use")), no = on(f, T(o, "no")), dn = on(f, T(o, "down"), 30);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {ICONS.map((Ic, i) => { const x = 30 + i * 182, a = Math.min(1, Math.max(0, dn * 5 - i)); return (<g key={i}>
      <rect x={x - 22} y={CT + 6} width={104} height={136} fill="none" stroke={H.amber} strokeWidth={4} opacity={a * (1 - Math.min(1, Math.max(0, dn * 5 - i - 1)))} />
      <Ic x={x} y={CT + 20} /><text x={x + 30} y={CT + 118} textAnchor="middle" style={zh(28, H.text, 900)}>{NAMES[i]}</text>
      {i < 4 ? <Arr x1={x + 84} y={CT + 52} x2={x + 162} c={H.amber} /> : null}</g>); })}
    <Row x={30} y={CT + 190} t="前一集：晶圓要切開" c={H.text2} a={pv} />
    <Row x={420} y={CT + 190} t="切完就能用嗎？還不行" c={RED} a={Math.max(us, no)} />
    <text x={30} y={CT + 240} style={zh(26, H.text2, 800)} opacity={0.4 + 0.6 * dn}>下游：晶片做好之後的每一關（示意）</text>
  </Sv></Card>);
};
// ── dsn-why：晶片又小又脆 ↔ 雞蛋殼薄易碎、要裝蛋盒才帶得走 → 晶片也得包好 ──
const Why: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ti = on(f, T(o, "tiny")), fr = on(f, T(o, "frag")), eg = on(f, T(o, "egg")), bx = on(f, T(o, "box"), 16), pk = on(f, T(o, "pack"), 16);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.35 + 0.65 * Math.max(eg, bx)}>
      <path d={`M24,${CT + 96} L170,${CT + 96} L160,${CT + 132} L34,${CT + 132} Z`} fill="#D9C7A0" stroke={KRAFT} strokeWidth={2} opacity={bx} />
      {[0, 1, 2, 3].map((i) => <g key={i}><ellipse cx={46 + i * 34} cy={CT + 84 + (1 - bx) * -10} rx={14} ry={18} fill="#FFF7EA" stroke="#C9A66B" strokeWidth={2} />
        {i === 1 ? <path d={`M${74},${CT + 72} l6,8 l-5,6 l7,7`} stroke={RED} strokeWidth={2.5} fill="none" opacity={(1 - bx) * eg} /> : null}</g>)}
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={30 + i * 34} y1={CT + 100} x2={30 + i * 34} y2={CT + 128} stroke={KRAFT} strokeWidth={2} opacity={bx} />)}
      <text x={97} y={CT + 168} textAnchor="middle" style={zh(24, H.text2, 800)}>雞蛋要裝蛋盒</text>
    </g>
    <g opacity={0.35 + 0.65 * Math.max(ti, fr, pk)}>
      <g opacity={1 - pk}><Die x={214} y={CT + 80} w={40} />
        <path d={`M218,${CT + 82} l10,10 l-6,8 l12,8`} stroke={RED} strokeWidth={3} fill="none" opacity={fr} /></g>
      <g opacity={pk}><g transform={`translate(196,${CT + 92}) scale(1.9)`}><Pkg x={0} y={0} /></g></g>
      <text x={252} y={CT + 168} textAnchor="middle" style={zh(24, H.text2, 800)}>{pk > 0.5 ? "包好的晶片" : "裸晶片"}</text>
    </g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="晶片又小又脆" c={RED} a={Math.max(ti, fr)} />
    <Row x={360} y={CT + 122} t="雞蛋：殼薄易碎，要裝盒才帶得走" c={H.text2} a={Math.max(eg, bx)} px={28} />
    <Row x={360} y={CT + 188} t="晶片：也得先包好" c={H.amber} a={pk} />
  </Sv></Card>);
};
// ── dsn-cut：厚晶圓 → 磨薄 → 沿格線切成一顆顆 ──
const Cut: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ct = on(f, T(o, "cut")), th = on(f, T(o, "thin"), 20), gr = on(f, T(o, "grid"), 14), dc = on(f, T(o, "dice"), 24);
  const t = 40 - 26 * th, gap = 6 * dc;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.35 + 0.65 * Math.max(ct, th)}>
      <rect x={30} y={CT + 120 - t} width={270} height={t} fill="#5E6B82" />
      <rect x={30} y={CT + 120} width={270} height={8} fill="#BFD3F2" />
      <text x={165} y={CT + 160} textAnchor="middle" style={zh(24, H.text2, 800)}>{th > 0.5 ? "磨薄後" : "晶圓（側面）"}</text>
    </g>
    <g opacity={0.35 + 0.65 * Math.max(gr, dc)}>
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={30 + i * 45 + (i - 2.5) * gap} y={CT + 186} width={40} height={18} fill="#5E6B82" />)}
      {Array.from({ length: 5 }, (_, i) => <line key={i} x1={73 + i * 45} y1={CT + 176} x2={73 + i * 45} y2={CT + 214} stroke={H.amber} strokeWidth={3} strokeDasharray="5 4" opacity={gr * (1 - dc)} />)}
      <text x={165} y={CT + 240} textAnchor="middle" style={zh(24, H.text2, 800)}>沿格線切開</text>
    </g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="第一關：切割" c={BLUE} a={ct} />
    <Row x={360} y={CT + 122} t="先把晶圓磨薄" c={H.text2} a={th} />
    <Row x={360} y={CT + 188} t="再沿格線切成一顆顆" c={H.amber} a={Math.max(gr, dc)} />
  </Sv></Card>);
};
// ── dsn-pkg：接線、包好；四種接法依序亮 ──
const PkgC: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pk = on(f, T(o, "pkg")), wi = on(f, T(o, "wire")), se = on(f, T(o, "seal")), wb = on(f, T(o, "wb")), fc = on(f, T(o, "fc")), fo = on(f, T(o, "fo")), ad = on(f, T(o, "adv"));
  const box = (x: number, a: number, name: string, draw: React.ReactNode) => (<g opacity={0.3 + 0.7 * a}>
    <rect x={x} y={CT + 104} width={212} height={124} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    {draw}<text x={x + 106} y={CT + 218} textAnchor="middle" style={zh(28, H.text, 900)}>{name}</text></g>);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Row x={30} y={CT + 56} t="第二關：封裝" c={BLUE} a={pk} />
    <Row x={360} y={CT + 56} t="替晶片接線、包好" c={H.amber} a={Math.max(wi, se)} />
    {box(24, wb, "打線", (<g><rect x={54} y={CT + 160} width={150} height={10} fill={GOLD} /><rect x={104} y={CT + 136} width={50} height={24} fill="#3B4658" />
      <path d={`M108,${CT + 138} Q86,${CT + 116} 66,${CT + 160}`} stroke={GOLD} strokeWidth={2.5} fill="none" /><path d={`M150,${CT + 138} Q172,${CT + 116} 192,${CT + 160}`} stroke={GOLD} strokeWidth={2.5} fill="none" /></g>))}
    {box(254, fc, "覆晶", (<g><rect x={284} y={CT + 164} width={150} height={10} fill={SM} /><rect x={324} y={CT + 132} width={70} height={22} fill="#3B4658" />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={330 + i * 11.6} cy={CT + 159} r={4} fill="#C9CDD4" />)}</g>))}
    {box(484, fo, "扇出", (<g><rect x={514} y={CT + 150} width={150} height={14} fill="#8D97A8" /><rect x={564} y={CT + 128} width={50} height={22} fill="#3B4658" />
      {[-1, 1].map((d) => <path key={d} d={`M${589 + d * 20},${CT + 152} L${589 + d * 66},${CT + 160}`} stroke={GOLD} strokeWidth={2.5} />)}
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={524 + i * 26} cy={CT + 169} r={4} fill="#C9CDD4" />)}</g>))}
    {box(714, ad, "先進封裝", (<g><rect x={734} y={CT + 164} width={172} height={10} fill={SM} /><rect x={744} y={CT + 150} width={152} height={12} fill="#8D97A8" />
      <rect x={754} y={CT + 128} width={60} height={22} fill="#3B4658" />{[0, 1].map((i) => <rect key={i} x={826 + i * 32} y={CT + 124} width={24} height={26} fill="#5D6A80" />)}</g>))}
  </Sv></Card>);
};
// ── dsn-sub：轉接頭（細插頭 ↔ 粗插孔）↔ 載板把細接點放寬給主機板 ──
const Sub: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sb = on(f, T(o, "sub")), ap = on(f, T(o, "adp")), tw = on(f, T(o, "two")), fi = on(f, T(o, "fine")), wd = on(f, T(o, "wide"), 20), mb = on(f, T(o, "mb"));
  const top = Array.from({ length: 8 }, (_, i) => 120 + i * 13), bot = Array.from({ length: 8 }, (_, i) => 50 + i * 33);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.35 + 0.65 * Math.max(ap, tw)}>
      <rect x={40} y={CT + 30} width={60} height={30} fill="#FFFFFF" stroke={SI} strokeWidth={2} />{[0, 1].map((i) => <rect key={i} x={56 + i * 20} y={CT + 14} width={6} height={16} fill={GOLD} />)}
      <rect x={100} y={CT + 26} width={70} height={38} fill="#E2E8F0" stroke={SI} strokeWidth={2} />
      <rect x={170} y={CT + 20} width={60} height={50} fill="#FFFFFF" stroke={SI} strokeWidth={2} />{[0, 1].map((i) => <circle key={i} cx={188 + i * 24} cy={CT + 45} r={7} fill={H.text} />)}
      <text x={135} y={CT + 96} textAnchor="middle" style={zh(22, H.text2, 800)}>轉接頭</text>
    </g>
    <g opacity={0.35 + 0.65 * Math.max(sb, fi, wd, mb)}>
      <rect x={130} y={CT + 116} width={110} height={18} fill="#3B4658" />
      {top.map((x, i) => <circle key={i} cx={x + 4} cy={CT + 140} r={3} fill="#C9CDD4" opacity={0.4 + 0.6 * fi} />)}
      <rect x={30} y={CT + 146} width={290} height={40} fill="#EFE4C8" stroke="#C9C08A" strokeWidth={2} />
      {top.map((x, i) => <path key={i} d={`M${x + 4},${CT + 146} L${x + 4 + (bot[i] - x) * wd},${CT + 184}`} stroke="#C8743A" strokeWidth={2} />)}
      {bot.map((x, i) => <circle key={i} cx={x + 4} cy={CT + 194} r={8} fill="#C9CDD4" opacity={0.4 + 0.6 * wd} />)}
      <rect x={20} y={CT + 204} width={310} height={16} fill={PCB} opacity={0.4 + 0.6 * mb} />
      <text x={175} y={CT + 246} textAnchor="middle" style={zh(22, H.text2, 800)}>晶片｜載板｜主機板（示意）</text>
    </g>
    <Sep x={350} />
    <Row x={376} y={CT + 56} t="很多封裝底下墊著載板" c={BLUE} a={sb} />
    <Row x={376} y={CT + 122} t="轉接頭：粗細兩頭接起來" c={H.text2} a={Math.max(ap, tw)} />
    <Row x={376} y={CT + 188} t="載板：細接點放寬給主機板" c={H.amber} a={Math.max(fi, wd, mb)} px={28} />
  </Sv></Card>);
};
// ── dsn-test：體檢清單一項項打勾，不合格不放行 ↔ 晶片測試，壞的挑掉 ──
const Test: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ts = on(f, T(o, "test")), ch = on(f, T(o, "check")), it = on(f, T(o, "item"), 30), fl = on(f, T(o, "fail")), cp = on(f, T(o, "chip")), bd = on(f, T(o, "bad"), 16);
  const items = ["血壓", "視力", "血糖", "心跳"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.35 + 0.65 * Math.max(ch, it, fl)}>
      <rect x={30} y={CT + 10} width={150} height={150} fill="#FFFFFF" stroke={SI} strokeWidth={2} />
      {items.map((t, i) => { const a = Math.min(1, Math.max(0, it * 4 - i)); const bad = i === 2; return (<g key={t}>
        <text x={44} y={CT + 46 + i * 34} style={zh(22, H.text, 800)}>{t}</text>
        <text x={150} y={CT + 46 + i * 34} textAnchor="middle" style={zh(26, bad ? RED : GREEN, 900)} opacity={a}>{bad ? "✗" : "✓"}</text></g>); })}
      <text x={105} y={CT + 186} textAnchor="middle" style={zh(22, H.text2, 800)}>體檢</text>
    </g>
    <g opacity={0.35 + 0.65 * Math.max(ts, cp, bd)}>
      {[0, 1, 2].map((i) => { const bad = i === 1; return (<g key={i} transform={`translate(${200 - (bad ? 24 * bd : 0)},${CT + 30 + i * 48})`}>
        <Pkg x={0} y={0} w={44} /><text x={84} y={14} style={zh(24, bad ? RED : GREEN, 900)} opacity={cp}>{bad ? "✗" : "✓"}</text></g>); })}
      <text x={240} y={CT + 214} textAnchor="middle" style={zh(22, H.text2, 800)}>晶片測試</text>
    </g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="第三關：測試" c={BLUE} a={ts} />
    <Row x={360} y={CT + 122} t="體檢：不合格不放行" c={H.text2} a={Math.max(ch, fl)} />
    <Row x={360} y={CT + 188} t="晶片也是：壞的挑掉" c={H.amber} a={Math.max(cp, bd)} />
  </Sv></Card>);
};
// ── dsn-dist：批發商整批買、拆小量賣 ↔ 通路把晶片分給工廠 → 最後焊到主機板 ──
const Dist: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ds = on(f, T(o, "dist")), wh = on(f, T(o, "whole")), bk = on(f, T(o, "bulk")), sm = on(f, T(o, "small"), 20), fb = on(f, T(o, "fab"), 20), ls = on(f, T(o, "last")), sd = on(f, T(o, "solder"), 16);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={0.35 + 0.65 * Math.max(wh, bk, sm, fb)}>
      <rect x={30} y={CT + 40} width={90} height={80} fill={KRAFT} /><rect x={30} y={CT + 72} width={90} height={8} fill={RED} />
      <text x={75} y={CT + 146} textAnchor="middle" style={zh(22, H.text2, 800)}>整批</text>
      {[0, 1, 2].map((i) => { const u = Math.min(1, Math.max(0, sm * 3 - i)); const v = fb; return (<g key={i} transform={`translate(${140 + 60 * u + 40 * v},${CT + 30 + i * 36})`} opacity={0.3 + 0.7 * u}>
        <rect x={0} y={0} width={34} height={26} fill={KRAFT} /><rect x={0} y={10} width={34} height={4} fill={RED} /></g>); })}
      <text x={240} y={CT + 146} textAnchor="middle" style={zh(22, H.text2, 800)}>拆小量 → 工廠</text>
    </g>
    <g opacity={0.35 + 0.65 * Math.max(ls, sd)}>
      <rect x={40} y={CT + 214} width={260} height={22} fill={PCB} />{[0, 1, 2, 3].map((i) => <line key={i} x1={50} y1={CT + 219 + i * 4.5} x2={290} y2={CT + 219 + i * 4.5} stroke={GOLD} strokeWidth={1} />)}
      <g transform={`translate(150,${CT + 170 + 28 * sd})`}><Pkg x={0} y={0} w={44} /></g>
    </g>
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="第四關：通路" c={BLUE} a={ds} />
    <Row x={360} y={CT + 122} t="批發商：整批買、拆小量賣" c={H.text2} a={Math.max(wh, bk, sm)} />
    <Row x={360} y={CT + 188} t="把晶片分給工廠" c={H.amber} a={fb} />
    <Row x={360} y={CT + 246} t="最後：焊到主機板" c={GREEN} a={Math.max(ls, sd)} px={28} />
  </Sv></Card>);
};
const NamePlate: React.FC<{ x: number; y: number; w: number; h: number; t: string; a: number; px?: number }> = ({ x, y, w, h, t, a, px = 30 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <text x={x + w / 2} y={y + h / 2 + px * 0.34} textAnchor="middle" style={zh(px, "#1F3A5F", 900)}>{t}</text></g>
);
const FlagBox: React.FC<{ x: number; y: number; a: number; h?: number }> = ({ x, y, a, h = 44 }) => (
  <g><rect x={x} y={y} width={h * 1.41} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} /><Flag code="TW" h={h - 10} x={x + 5} y={y + 5} asSvg /></g>
);
type CoRow = { name: string; role: string; at: string };
const CoRows: React.FC<P & { rows: CoRow[]; foot: string }> = ({ o, f, k, rows, foot }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, n = rows.length, gap = n > 4 ? 42 : n > 3 ? 58 : n > 2 ? 62 : 84, ph = n > 4 ? 38 : n > 3 ? 48 : n > 2 ? 52 : 58, px = n > 4 ? 28 : 30, fh = n > 4 ? 32 : 44;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {rows.map((r, i) => { const a = on(f, T(o, r.at)), y = CT + 14 + i * gap; return (<g key={r.name}>
      <FlagBox x={24} y={y + (ph - fh) / 2} a={a} h={fh} />
      <NamePlate x={104} y={y} w={230} h={ph} t={r.name} a={a} px={px} />
      <text x={n > 4 ? 400 : 358} y={y + ph / 2 + px * 0.34} style={zh(px - 1, H.text, 900)} opacity={0.4 + 0.6 * a}>{r.role}</text></g>); })}
    {n <= 3 && foot ? <text x={24} y={Hh - 18} style={zh(22, H.text2, 700)}>{foot}</text> : null}
  </Sv></Card>);
};
const Co1: React.FC<P> = (p) => <CoRows {...p} rows={[{ name: "日月光投控", role: "封裝：打線、覆晶到先進封裝", at: "ase" }, { name: "力成", role: "記憶體封測起家，也做扇出", at: "pti" }]} foot="公司說法、媒體報導（日月光官網、工商時報、TechNews）" />;
const Co2: React.FC<P> = (p) => <CoRows {...p} rows={[{ name: "欣興", role: "載板", at: "uni" }, { name: "南電", role: "載板", at: "nya" }, { name: "景碩", role: "載板", at: "kin" }, { name: "京元電子", role: "測試：專門測晶片", at: "kyec" }]} foot="公司說法、媒體報導（TrendForce、經濟日報、中央社）" />;
// v2（11/30 頻道負責人：0:55 畫面晚 1.1 秒才換到通路）：s10 一開口就換到通路站；為了第 40 條（s9 四家要顯示 ≥6.3 秒），通路卡保留 s9 四家（已念到＝亮）再加大聯大、文曄
const Co3: React.FC<P> = (p) => <CoRows {...p} rows={[{ name: "欣興", role: "載板", at: "uni" }, { name: "南電", role: "載板", at: "nya" }, { name: "景碩", role: "載板", at: "kin" }, { name: "京元電子", role: "測試：專門測晶片", at: "kyec" }, { name: "大聯大", role: "通路：代理很多原廠", at: "wpg" }, { name: "文曄", role: "通路：代理很多原廠", at: "wt" }]} foot="" />;
// ── dsn-next：一片晶圓怎麼切？→ 下一集晶圓切割與薄化；留言「下游」──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, hw = on(f, T(o, "how")), nx = on(f, T(o, "next")), dc = on(f, T(o, "dice")), kw = on(f, T(o, "kw"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {ICONS.map((Ic, i) => <g key={i} transform={`translate(${24 + (i % 3) * 100},${CT + 20 + Math.floor(i / 3) * 110}) scale(0.8)`} opacity={i === 0 ? 1 : 0.35}><Ic x={0} y={0} /></g>)}
    <rect x={18} y={CT + 12} width={70} height={66} fill="none" stroke={H.amber} strokeWidth={4} opacity={Math.max(hw, dc)} />
    <Sep x={334} />
    <Row x={360} y={CT + 56} t="一片晶圓怎麼切？" c={RED} a={hw} />
    <Row x={360} y={CT + 122} t="下一集：晶圓切割與薄化" c={BLUE} a={Math.max(nx, dc)} />
    <Row x={360} y={CT + 188} t="留言「下游」拿資料" c={H.amber} a={kw} />
  </Sv></Card>);
};

export const DownstreamSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "dsn-hook": Hook, "dsn-why": Why, "dsn-cut": Cut, "dsn-pkg": PkgC, "dsn-sub": Sub, "dsn-test": Test, "dsn-dist": Dist, "dsn-co1": Co1, "dsn-co2": Co2, "dsn-co3": Co3, "dsn-next": Next };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
