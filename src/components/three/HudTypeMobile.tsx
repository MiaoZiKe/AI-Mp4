// 2026/12/11 tech-type-mobile：IC 種類第 1 集（T-1）「手機晶片」的 2D 示意卡（overlay section 的 kind 以 "tm-" 開頭，Hud.tsx 轉過來）。
// 不放數字；字級 ≥32px（tm-note 小字註記 26px）；元素之間留縫、不重疊。公司名稱與 LOGO 只出現在 s8 的 tm-mtk 公司卡（官方原檔，不重畫、不改色、100% 不透明）。
import React from "react";
import { H } from "./hudSkin";
import { Logo, Flag } from "./Brand";
import { FONT_ZH } from "../../theme";
import { Card, Sv, Lbl, Pill, on, al, T, CT, zh, BLUE, RED, GREEN, STEEL, DARK, NAVY } from "./HudIcTp";
import type { Model3D, Overlay3D, State3D } from "./engine";

type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const GOLD = "#E8B73A", CYAN = "#3FC6E0";
// 小桌子圖示（桌面＋兩支腳＋一台螢幕），亮起時桌面變色
const Desk: React.FC<{ x: number; y: number; a: number; c: string }> = ({ x, y, a, c }) => (<g>
  <rect x={x} y={y + 20} width={64} height={10} fill={a > 0.5 ? c : STEEL} stroke={DARK} strokeWidth={2} />
  <rect x={x + 6} y={y + 30} width={6} height={18} fill={DARK} /><rect x={x + 52} y={y + 30} width={6} height={18} fill={DARK} />
  <rect x={x + 20} y={y} width={26} height={18} fill={a > 0.5 ? c : "#C9D2DE"} stroke={DARK} strokeWidth={2} /></g>);
// s3 辦公室（卡高 255）：左＝三個座位對應晶粒分區；右＝晶片內短路徑 vs 板上長走線（點 20px 白框）＋其他區塊色塊（小核、NPU、快取）
const Office: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 255, a = on(f, T(o, "acct")), b = on(f, T(o, "art")), c = on(f, T(o, "op")), n = on(f, T(o, "near")), q = on(f, T(o, "fast"));
  const rows: [string, string, number, string][] = [["會計", "CPU", a, RED], ["美編", "GPU／ISP", b, BLUE], ["總機", "數據機", c, GREEN]];
  const t0 = T(o, "near"), u = (p: number) => (((f - t0) / p) % 1 + 1) % 1, RS = 58;
  const xs = 560, ys = CT + 28, yl = CT + 92;
  const dot = (x: number, y: number) => <circle cx={x} cy={y} r={10} fill={CYAN} stroke="#FFFFFF" strokeWidth={3} />;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {rows.map(([z, e, v, col], i) => (<g key={i} opacity={al(v)}>
      <Desk x={28} y={CT + 4 + i * RS} a={v} c={col} />
      <text x={110} y={CT + 40 + i * RS} style={zh(32, H.text, 900)}>{z}</text>
      <text x={190} y={CT + 40 + i * RS} style={zh(32, STEEL, 900)}>→</text>
      <text x={236} y={CT + 40 + i * RS} style={zh(32, v > 0.5 ? col : H.text, 900)}>{e}</text>
    </g>))}
    <line x1={490} y1={CT + 6} x2={490} y2={Hh - 10} stroke={STEEL} strokeWidth={2} />
    <g opacity={al(n)}>
      <text x={506} y={ys + 12} style={zh(32, H.text, 900)}>內</text>
      <line x1={xs} y1={ys} x2={xs + 110} y2={ys} stroke={NAVY} strokeWidth={8} />
      {n > 0.5 ? dot(xs + 110 * u(12), ys) : null}
      <text x={xs + 130} y={ys + 12} style={zh(32, H.text, 900)}>短</text>
      <text x={506} y={yl + 12} style={zh(32, H.text, 900)}>板</text>
      <line x1={xs} y1={yl} x2={xs + 300} y2={yl} stroke={GOLD} strokeWidth={8} />
      {n > 0.5 ? dot(xs + 300 * u(60), yl) : null}
      <text x={xs + 318} y={yl + 12} style={zh(32, H.text, 900)}>長</text>
    </g>
    {([["小核", "#E39AB0"], ["NPU", "#6A5A9C"], ["快取", "#7A8496"]] as [string, string][]).map(([t, cc], i) => (<g key={t}>
      <rect x={506 + i * 140} y={CT + 132} width={26} height={26} fill={cc} stroke={DARK} strokeWidth={2} />
      <text x={540 + i * 140} y={CT + 156} style={zh(32, H.text, 800)}>{t}</text></g>))}
    <Pill x={770} y={CT + 2} w={160} t="快又省電" a={q} px={32} />
  </Sv></Card>);
};
// s4 書架：桌子（主晶片）＋書架（記憶體）從上方落下疊在桌上；念到「書架」時書架亮起、書本與桌面之間有往返的小點（拿書、放書）
const Shelf: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 255, m = on(f, T(o, "mem")), st = tween01(f, T(o, "stack") - 7, 7), sh = on(f, T(o, "shelf"));
  const dy = (1 - st) * -40, t0 = T(o, "shelf"), u = (((f - t0) / 24) % 1 + 1) % 1;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(m)} transform={`translate(0 ${dy.toFixed(1)})`}>
      <rect x={90} y={CT + 46} width={300} height={66} fill={sh > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={sh > 0.5 ? H.amber : DARK} strokeWidth={4} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={108 + i * 46} y={CT + 54} width={30} height={50} fill={[BLUE, RED, GREEN, GOLD, STEEL, NAVY][i]} stroke={DARK} strokeWidth={2} />)}
    </g>
    <rect x={60} y={CT + 116} width={360} height={20} fill="#C9A77C" stroke={DARK} strokeWidth={3} />
    <rect x={78} y={CT + 136} width={14} height={44} fill={DARK} /><rect x={388} y={CT + 136} width={14} height={44} fill={DARK} />
    {sh > 0.5 ? <circle cx={170 + 140 * u} cy={CT + 126} r={9} fill={CYAN} stroke="#FFFFFF" strokeWidth={3} /> : null}
    <text x={470} y={CT + 44} style={zh(34, H.text, 900)} opacity={al(m)}>書架＝記憶體</text>
    <text x={470} y={CT + 94} style={zh(34, H.text, 900)}>桌子＝主晶片</text>
    <Pill x={470} y={CT + 116} w={300} t="疊上去，拿書不用跑" a={sh} px={32} />
  </Sv></Card>);
};
// s5 主管／助理：左＝主管大桌（遊戲任務紅方塊），右＝助理小桌（社群任務青方塊）；念到「大事找主管」「雜事給助理」才亮
const Boss: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 210, g = on(f, T(o, "game")), so = on(f, T(o, "social")), b = on(f, T(o, "boss")), a = on(f, T(o, "aide"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(b)}>
      <rect x={30} y={CT + 70} width={250} height={18} fill={b > 0.5 ? "#C9A77C" : STEEL} stroke={DARK} strokeWidth={3} />
      <rect x={46} y={CT + 88} width={12} height={44} fill={DARK} /><rect x={252} y={CT + 88} width={12} height={44} fill={DARK} />
      <rect x={120} y={CT + 26} width={64} height={42} fill={g > 0.5 ? RED : "#FFFFFF"} stroke={DARK} strokeWidth={3} />
      <text x={296} y={CT + 46} style={zh(34, b > 0.5 ? RED : H.text, 900)}>大事找主管</text>
      <text x={296} y={CT + 96} style={zh(32, STEEL, 800)}>＝大核心</text>
    </g>
    <line x1={500} y1={CT + 8} x2={500} y2={Hh - 10} stroke={STEEL} strokeWidth={2} />
    <g opacity={al(a)}>
      <rect x={520} y={CT + 78} width={140} height={16} fill={a > 0.5 ? "#C9A77C" : STEEL} stroke={DARK} strokeWidth={3} />
      <rect x={532} y={CT + 94} width={10} height={38} fill={DARK} /><rect x={638} y={CT + 94} width={10} height={38} fill={DARK} />
      <rect x={574} y={CT + 44} width={32} height={30} fill={so > 0.5 ? CYAN : "#FFFFFF"} stroke={DARK} strokeWidth={3} />
      <text x={676} y={CT + 46} style={zh(34, a > 0.5 ? "#1C8FA8" : H.text, 900)}>雜事給助理</text>
      <text x={676} y={CT + 96} style={zh(32, STEEL, 800)}>＝小核心</text>
    </g>
  </Sv></Card>);
};
// s6 電路圖（佔滿舞台）：電池 → PMIC 降壓（上下兩開關交替、電感、輸出電容）→ 四路開關 → 負載 → 接地回負極。
// 念到「只給工作中的那一塊」只有大核那一路閉合，電流點沿閉合迴路流；其他三路斷開不流。上下兩開關永遠只有一個導通。
const Circuit: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 780, Y = CT + 10, a = on(f, T(o, "in")), sp = on(f, T(o, "split")), lo = on(f, T(o, "low")), wk = on(f, T(o, "work")), nf = on(f, T(o, "nf"));
  const ph = Math.floor((f - T(o, "in")) / 6) % 2 === 0;   // 降壓開關：上管導通（true）／下管導通（false），交替
  const SWC = (x1: number, y1: number, x2: number, y2: number, closed: boolean, c = DARK) => { const ang = closed ? 0 : -28, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), r = (Math.atan2(dy, dx) * 180) / Math.PI;
    return <g><circle cx={x1} cy={y1} r={6} fill={c} /><circle cx={x2} cy={y2} r={6} fill="#FFFFFF" stroke={c} strokeWidth={3} />
      <line x1={x1} y1={y1} x2={x1 + L + (closed ? 4 : 0)} y2={y1} stroke={c} strokeWidth={5} transform={`rotate(${r + ang} ${x1} ${y1})`} />
      {closed ? <rect x={x2 - 5} y={y2 - 9} width={10} height={9} fill={c} transform={`rotate(${r} ${x2} ${y2})`} /> : null}</g>; };
  const wire = (pts: number[][], c = DARK, w = 5, op = 1) => <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={c} strokeWidth={w} opacity={op} strokeLinejoin="round" />;
  const BR = [["大核", 150, RED], ["小核", 270, CYAN], ["GPU", 390, BLUE], ["數據機", 510, GREEN]] as [string, number, string][];
  const loop = [[90, Y + 290], [90, Y + 120], [450, Y + 120], [560, Y + 120], [560, Y + 150], [700, Y + 150], [860, Y + 150], [900, Y + 150], [900, Y + 640], [90, Y + 640], [90, Y + 330]];
  const segL = loop.slice(1).map((p, i) => Math.hypot(p[0] - loop[i][0], p[1] - loop[i][1])), tot = segL.reduce((x, y) => x + y, 0);
  const at = (u: number) => { let d = (((u % 1) + 1) % 1) * tot; for (let i = 0; i < segL.length; i++) { if (d <= segL[i]) { const q = d / segL[i]; return [loop[i][0] + (loop[i + 1][0] - loop[i][0]) * q, loop[i][1] + (loop[i + 1][1] - loop[i][1]) * q]; } d -= segL[i]; } return loop[0]; };
  const t0 = T(o, "work"), flowing = wk > 0.5;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {/* 電池（長線＝正極） */}
    <g opacity={al(a)}><line x1={60} y1={Y + 290} x2={120} y2={Y + 290} stroke={DARK} strokeWidth={6} /><line x1={74} y1={Y + 330} x2={106} y2={Y + 330} stroke={DARK} strokeWidth={10} />
      <text x={130} y={Y + 300} style={zh(36, RED, 900)}>＋</text><text x={130} y={Y + 350} style={zh(36, DARK, 900)}>－</text>
      <text x={118} y={Y + 410} style={zh(32, H.text, 900)}>電池</text>
      {wire([[90, Y + 290], [90, Y + 120], [220, Y + 120]])}{wire([[90, Y + 330], [90, Y + 640]])}</g>
    {/* PMIC 降壓：上開關 S1、下開關 S2（交替）、電感、輸出電容 */}
    <g opacity={al(a)}>
      <rect x={200} y={Y + 40} width={290} height={480} fill="none" stroke={STEEL} strokeWidth={3} strokeDasharray="10 8" />
      <text x={212} y={Y + 30} style={zh(32, H.text, 900)}>PMIC 降壓（實際多組，各出一路）</text>
      {SWC(240, Y + 120, 290, Y + 120, ph)}{wire([[300, Y + 120], [330, Y + 120]])}
      {wire([[330, Y + 120], [330, Y + 330]])}{SWC(330, Y + 340, 330, Y + 390, !ph)}{wire([[330, Y + 400], [330, Y + 640]])}
      <path d={`M330 ${Y + 120} ${[0, 1, 2, 3].map((j) => `a 15 15 0 0 1 30 0`).join(" ")}`} fill="none" stroke={DARK} strokeWidth={5} />
      {wire([[450, Y + 120], [470, Y + 120]])}{wire([[450, Y + 120], [450, Y + 300]])}
      <line x1={420} y1={Y + 300} x2={480} y2={Y + 300} stroke={DARK} strokeWidth={6} /><line x1={420} y1={Y + 318} x2={480} y2={Y + 318} stroke={DARK} strokeWidth={6} />{wire([[450, Y + 318], [450, Y + 640]])}
      <text x={236} y={Y + 180} style={zh(32, "#3E4757", 900)}>開關</text><text x={350} y={Y + 100} style={zh(32, "#3E4757", 900)}>電感</text><text x={492} y={Y + 330} style={zh(32, "#3E4757", 900)}>電容</text>
      
    </g>
    <g opacity={al(lo)}><rect x={505} y={Y + 46} width={150} height={44} fill="#FFF4DC" stroke={H.amber} strokeWidth={3} /><text x={517} y={Y + 80} style={zh(32, H.text, 900)}>電壓變低</text></g>
    {/* 四路：開關 → 負載 → 接地 */}
    <g opacity={al(sp)}>{wire([[470, Y + 120], [560, Y + 120], [560, Y + 510]])}
      {BR.map(([n, y, c], i) => (<g key={n}>
        {wire([[560, Y + y], [600, Y + y]])}{SWC(600, Y + y, 660, Y + y, i === 0 && wk > 0.5, i === 0 && wk > 0.5 ? RED : DARK)}{wire([[660, Y + y], [700, Y + y]])}
        <rect x={700} y={Y + y - 30} width={160} height={100} fill={i === 0 && wk > 0.5 ? "#FFE1E1" : "#FFFFFF"} stroke={c} strokeWidth={4} />
        <text x={780} y={Y + y + 63} textAnchor="middle" style={zh(32, H.text, 900)}>{n}</text>
        {wire([[860, Y + y], [900, Y + y]])}</g>))}
      {wire([[900, Y + 150], [900, Y + 640], [90, Y + 640]])}
      {[0, 1, 2].map((j) => <line key={j} x1={480 + j * 10} y1={Y + 660 + j * 12} x2={540 - j * 10} y2={Y + 660 + j * 12} stroke={DARK} strokeWidth={5} />)}{wire([[510, Y + 640], [510, Y + 660]])}
      <text x={120} y={Y + 712} style={zh(32, H.text, 800)}>接地，回到負極</text></g>
    <g opacity={al(nf)}><text x={560} y={Y + 712} style={zh(32, STEEL, 900)}>其他三路斷開：不流</text></g>
    {/* 電流點：閉合迴路才流（正極 → 降壓 → 閉合那路 → 負載 → 接地 → 負極） */}
    {flowing ? [0, 1, 2, 3, 4, 5, 6, 7].map((j) => { const [x, y] = at((f - t0) / 90 + j / 8); return <circle key={j} cx={x} cy={y} r={24} fill={GOLD} stroke="#FFFFFF" strokeWidth={5} />; }) : null}
    {flowing ? <g><rect x={670} y={Y + 46} width={270} height={46} fill="#FFF4DC" stroke={H.amber} strokeWidth={3} /><text x={684} y={Y + 81} style={zh(32, H.text, 900)}>平均電流（示意）</text></g> : null}
  </Sv></Card>);
};
// s7 小字註記（沒有卡片底）：o.lines 每行一列，字級 o.px（預設 26），靠左
const Note: React.FC<P> = ({ o, k }) => {
  const px = (o as any).px ?? 26, lines = ((o as any).lines ?? []) as string[];
  return (<div style={{ position: "absolute", left: o.x, top: o.y, width: o.w, height: o.h, opacity: k, padding: "2px 6px", boxSizing: "border-box" }}>
    {lines.map((t, i) => <div key={i} style={{ fontFamily: FONT_ZH, fontSize: px, lineHeight: `${Math.round(px * 1.25)}px`, fontWeight: 700, color: H.text2, whiteSpace: "nowrap" }}>{t}</div>)}
  </div>);
};
// s8 公司卡：國旗＋官方 LOGO（Commons 原檔 SVG，100% 不透明，不跟著淡入）＋中文名；下一行一句業務說明（出處：公司官網），不寫市占、排名
const Mtk: React.FC<P> = ({ o, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 230;
  return (<Card o={o} k={k} W={W} Hh={Hh}>
    <div style={{ position: "absolute", left: 28, top: CT + 14, display: "flex", alignItems: "center", gap: 24 }}>
      <Flag code="TW" h={48} /><Logo id="mediatekSvg" h={72} /><span style={{ ...zh(40, H.text, 900) }}>聯發科</span>
    </div>
    <div style={{ position: "absolute", left: 28, top: CT + 104, ...zh(34, H.text, 900) }}>{(o as any).biz ?? "IC 設計：設計手機主晶片（公司官網）"}</div>
  </Card>);
};
const tween01 = (f: number, a: number, d: number) => Math.max(0, Math.min(1, (f - a) / d));
export const TypeMobileSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "tm-office": Office, "tm-shelf": Shelf, "tm-boss": Boss, "tm-circuit": Circuit, "tm-note": Note, "tm-mtk": Mtk };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
