// 2026/12/11 tech-type-mobile：IC 種類第 1 集（T-1）「手機晶片」的 2D 示意卡（overlay section 的 kind 以 "tm-" 開頭，Hud.tsx 轉過來）。
// 不放公司名稱與 LOGO、不放數字；字級 ≥32px；元素之間留縫、不重疊。
import React from "react";
import { H } from "./hudSkin";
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
  const W = o.w ?? 952, Hh = o.h ?? 255, g = on(f, T(o, "game")), so = on(f, T(o, "social")), b = on(f, T(o, "boss")), a = on(f, T(o, "aide"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(b)}>
      <rect x={40} y={CT + 70} width={300} height={22} fill={b > 0.5 ? "#C9A77C" : STEEL} stroke={DARK} strokeWidth={3} />
      <rect x={60} y={CT + 92} width={14} height={60} fill={DARK} /><rect x={306} y={CT + 92} width={14} height={60} fill={DARK} />
      <rect x={150} y={CT + 22} width={70} height={46} fill={g > 0.5 ? RED : "#FFFFFF"} stroke={DARK} strokeWidth={3} />
      <text x={360} y={CT + 64} style={zh(34, b > 0.5 ? RED : H.text, 900)}>大事找主管</text>
      <text x={360} y={CT + 110} style={zh(32, STEEL, 800)}>＝大核心</text>
    </g>
    <line x1={600} y1={CT + 10} x2={600} y2={Hh - 12} stroke={STEEL} strokeWidth={2} />
    <g opacity={al(a)}>
      <rect x={630} y={CT + 80} width={150} height={18} fill={a > 0.5 ? "#C9A77C" : STEEL} stroke={DARK} strokeWidth={3} />
      <rect x={642} y={CT + 98} width={12} height={50} fill={DARK} /><rect x={756} y={CT + 98} width={12} height={50} fill={DARK} />
      <rect x={690} y={CT + 46} width={34} height={32} fill={so > 0.5 ? CYAN : "#FFFFFF"} stroke={DARK} strokeWidth={3} />
      <text x={796} y={CT + 64} style={zh(34, a > 0.5 ? "#1C8FA8" : H.text, 900)}>雜事</text>
      <text x={796} y={CT + 104} style={zh(34, a > 0.5 ? "#1C8FA8" : H.text, 900)}>給助理</text>
      <text x={796} y={CT + 150} style={zh(32, STEEL, 800)}>＝小核心</text>
    </g>
  </Sv></Card>);
};
const tween01 = (f: number, a: number, d: number) => Math.max(0, Math.min(1, (f - a) / d));
export const TypeMobileSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "tm-office": Office, "tm-shelf": Shelf, "tm-boss": Boss };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
