// 2026/12/11 tech-type-ai：科技透明圈 IC 種類第 2 集「AI 為什麼用顯示卡晶片」的 2D 示意卡（overlay section 的 kind 以 "ta-" 開頭，Hud.tsx 轉過來）。
// ta-xpl：s6 爆炸圖零件表（見下方 Xpl）。
// ta-mac：乘加單元電路圖（A、B 輸入→乘法器 ×→加法器 Σ→累加暫存器（D 正反器方框＋時脈三角）→回授到加法器；輸出到 C 格）。
// 符號全部用幾何畫（× 兩條線、Σ 折線、時脈三角），資料小點每拍前進一格（拍點由 genscript 給 t.b0…b15，與 3D 矩陣 C 格亮起同一幀）。字級 ≥32px。
import React from "react";
import { H } from "./hudSkin";
import { Card, Sv, on, CT, zh, BLUE, STEEL, DARK, NAVY } from "./HudIcTp";
import type { Model3D, Overlay3D, State3D } from "./engine";

type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const AMBER = "#F2B632", TEAL = "#1FA39A", ABLUE = "#3D7BD9";
const lerp = (a: [number, number], b: [number, number], u: number): [number, number] => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

const Mac: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, Y = CT + 120, JX = 760;
  // CHK r1：一格 C＝A 一列×B 一行＝4 次乘加：拍 b → 第 b/4 格的第 b%4 次；第 4 拍做完才寫入 C 格（t.w0…w15），暫存器歸零
  const ts = (n: string) => { const out: number[] = []; for (let i = 0; i < 99; i++) { const v = (o as any).t?.[`${n}${i}`]?.at; if (v === undefined) break; out.push(v); } return out; };
  const tb = ts("b"), tw = ts("w");
  let b = -1; for (let i = 0; i < tb.length; i++) if (f >= tb[i]) b = i;
  const per = b >= 0 && b + 1 < tb.length ? tb[b + 1] - tb[b] : 12, ph = b >= 0 ? f - tb[b] : 0, u = Math.min(1, ph / Math.max(1, per));
  const kk = b >= 0 ? b % 4 : -1, cell = b >= 0 ? Math.floor(b / 4) : -1;
  let nw = 0; for (const t of tw) if (f >= t) nw++;
  const lastW = nw > 0 ? tw[nw - 1] : -99, wu = ease((f - lastW) / 6);
  const PA: [number, number] = [90, CT + 60], PB: [number, number] = [90, CT + 180], MT: [number, number] = [200, CT + 84], MB: [number, number] = [200, CT + 156];
  const seg = (a: number, z: number) => ease((u - a) / (z - a));
  const writing = nw > 0 && f - lastW < 6;
  const acc = b < 0 || writing ? 0 : kk + (u > 0.85 ? 1 : 0);
  const lit = (a: number, z: number) => (b >= 0 && u >= a && u < z ? 1 : 0);
  const c0 = on(f, (tb[0] ?? 0) - 6, 8), lm = on(f, (tb[0] ?? 0) + 4), la = on(f, (tb[1] ?? 0) + 2), lc = on(f, (tb[2] ?? 0) + 2), lf = on(f, (tb[3] ?? 0) + 2);
  const dots: React.ReactNode[] = [];
  if (b >= 0 && !writing) {
    if (u < 0.35) { const q = seg(0, 0.35); dots.push(<circle key="a" cx={lerp(PA, MT, q)[0]} cy={lerp(PA, MT, q)[1]} r={11} fill={ABLUE} stroke={DARK} strokeWidth={3} />, <circle key="b" cx={lerp(PB, MB, q)[0]} cy={lerp(PB, MB, q)[1]} r={11} fill={TEAL} stroke={DARK} strokeWidth={3} />); }
    else if (u < 0.6) { const [x, y] = lerp([236, Y], [364, Y], seg(0.35, 0.6)); dots.push(<circle key="m" cx={x} cy={y} r={12} fill={AMBER} stroke={DARK} strokeWidth={3} />); }
    else if (u < 0.85) { const [x, y] = lerp([436, Y], [540, Y], seg(0.6, 0.85)); dots.push(<circle key="s" cx={x} cy={y} r={12} fill={AMBER} stroke={DARK} strokeWidth={3} />); }
    if (kk > 0 && u < 0.6) { // 上一拍累加的值從 Q 經回授線回到加法器
      const fb: [number, number][] = [[JX, Y], [JX, CT + 16], [400, CT + 16], [400, Y - 36]], q = seg(0, 0.6) * 3, sg = Math.min(2, Math.floor(q));
      const [fx, fy] = lerp(fb[sg], fb[sg + 1], Math.min(1, q - sg)); dots.push(<circle key="fb" cx={fx} cy={fy} r={9} fill={AMBER} stroke={DARK} strokeWidth={2} />);
    }
  }
  if (writing) { const ci = nw - 1, tx = 794 + (ci % 4) * 32 + 14, ty = CT + 56 + Math.floor(ci / 4) * 32 + 14; const [x, y] = lerp([JX, Y], [tx, ty], wu); dots.push(<circle key="w" cx={x} cy={y} r={12} fill={AMBER} stroke={DARK} strokeWidth={3} />); }
  // 時脈：方波向左捲動，每一拍上升緣對到暫存器的時脈三角
  const wave: string[] = []; const x0 = 680, x1 = 900, sp = 44, off = (u * sp * 2) % (sp * 2);
  for (let x = x0 - sp * 2 + off; x < x1; x += sp * 2) { const a = Math.max(x0, x), m2 = Math.min(x1, Math.max(x0, x + sp)), e = Math.min(x1, x + sp * 2);
    if (m2 > a) wave.push(`M${a},${CT + 228} L${m2},${CT + 228}`); if (x + sp >= x0 && x + sp <= x1) wave.push(`M${x + sp},${CT + 228} L${x + sp},${CT + 200}`);
    if (e > m2) wave.push(`M${m2},${CT + 200} L${e},${CT + 200}`); if (x + sp * 2 >= x0 && x + sp * 2 <= x1) wave.push(`M${x + sp * 2},${CT + 200} L${x + sp * 2},${CT + 228}`); }
  const clk = b >= 0 ? 1 - ease(ph / 6) : 0;
  const ln = { stroke: H.text, strokeWidth: 5, fill: "none" } as const;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}><g opacity={0.35 + 0.65 * c0}>
    <rect x={30} y={CT + 40} width={60} height={40} fill={ABLUE} stroke={DARK} strokeWidth={3} /><rect x={30} y={CT + 160} width={60} height={40} fill={TEAL} stroke={DARK} strokeWidth={3} />
    <path d={`M90,${CT + 60} L200,${CT + 60} L200,${CT + 84} M90,${CT + 180} L200,${CT + 180} L200,${CT + 156}`} {...ln} />
    <circle cx={200} cy={Y} r={36} fill={NAVY} stroke={lit(0.3, 0.6) ? AMBER : H.text} strokeWidth={5} />
    <path d={`M184,${Y - 16} L216,${Y + 16} M216,${Y - 16} L184,${Y + 16}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
    <path d={`M236,${Y} L364,${Y}`} {...ln} />
    <circle cx={400} cy={Y} r={36} fill={NAVY} stroke={lit(0.55, 0.85) ? AMBER : H.text} strokeWidth={5} />
    <path d={`M414,${Y - 18} L386,${Y - 18} L402,${Y} L386,${Y + 18} L414,${Y + 18}`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinejoin="round" />
    <path d={`M436,${Y} L540,${Y}`} {...ln} /><path d={`M528,${Y - 9} L540,${Y} L528,${Y + 9}`} {...ln} />
    <rect x={540} y={CT + 58} width={180} height={120} fill={NAVY} stroke={lit(0.85, 1.01) ? AMBER : H.text} strokeWidth={5} />
    <text x={630} y={CT + 98} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>累加</text>
    <text x={630} y={CT + 136} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>暫存器</text>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={552 + i * 13} y={CT + 150} width={10} height={16} fill={i < acc ? AMBER : "#59606C"} />)}
    <path d={`M612,${CT + 178} L648,${CT + 178} L630,${CT + 156} Z`} fill={clk > 0.2 ? AMBER : STEEL} stroke={DARK} strokeWidth={2} />
    <path d={`M630,${CT + 178} L630,${CT + 214} L680,${CT + 214}`} {...ln} strokeWidth={4} />
    <path d={wave.join(" ")} stroke={BLUE} strokeWidth={4} fill="none" />
    <text x={600} y={CT + 218} textAnchor="end" style={zh(32, H.text, 900)} opacity={lf}>時脈</text>
    <path d={`M720,${Y} L790,${Y} M${JX},${Y} L${JX},${CT + 16} L400,${CT + 16} L400,${Y - 36}`} {...ln} />
    <circle cx={JX} cy={Y} r={8} fill={H.text} />
    <path d={`M391,${Y - 48} L400,${Y - 36} L409,${Y - 48}`} {...ln} />
    <text x={470} y={CT + 52} textAnchor="start" style={zh(32, AMBER, 900)} opacity={lc}>回授</text>
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={794 + (i % 4) * 32} y={CT + 56 + Math.floor(i / 4) * 32} width={28} height={28} fill={i < nw && !(writing && i === nw - 1 && wu < 1) ? AMBER : "#59606C"} stroke={i === cell && !writing ? AMBER : DARK} strokeWidth={i === cell && !writing ? 3 : 2} />)}
    <text x={200} y={CT + 218} textAnchor="middle" style={zh(32, H.text, 900)} opacity={lm}>乘法器</text>
    <text x={400} y={CT + 218} textAnchor="middle" style={zh(32, H.text, 900)} opacity={la}>加法器</text>
    {dots}
  </g></Sv></Card>);
};

// ta-xpl（C 段 s6，C r1 改）：爆炸圖零件表，9 件分 3 組（三欄）：組一 加速卡、組二 封裝上層、組三 底座。
// 一組出現時整組名字一起出現（t.ga／gb／gc），留到本幕結束；組內逐件亮（t.a0…、t.a0e…＝亮起／熄滅，與 3D 該件描邊＋亮光同幀），同一時間只亮一件。
// 組二欄下方在資料開始流動時（t.leg）補圖例「青＝讀、橘＝寫」。
const XG: [string, string, string[]][] = [["a", "組一　加速卡", ["散熱組", "封裝模組", "電路板＋供電", "背板"]], ["b", "組二　封裝上層", ["運算晶粒", "HBM 疊層"]], ["c", "組三　底座", ["矽中介層", "載板", "錫球"]]];
const Xpl: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300;
  const tt = (n: string) => (o as any).t?.[n]?.at as number | undefined;
  const row = (i: number) => CT + 32 + 36 * i;
  const cols = XG.map(([key, head, items], c) => {
    const g = tt(`g${key}`), x = 24 + c * 316; if (g === undefined || f < g - 1) return null;
    return (<g key={key} opacity={on(f, g, 6)}>
      <text x={x} y={row(0)} style={zh(32, BLUE, 900)}>{head}</text>
      {items.map((t, i) => { const a = tt(`${key}${i}`), e = tt(`${key}${i}e`); const cur = a !== undefined && f >= a && (e === undefined || f < e), y = row(i + 1);
        return (<g key={i}>
          {cur ? <path d={`M${x},${y - 24} L${x + 18},${y - 13} L${x},${y - 2} Z`} fill={AMBER} /> : <circle cx={x + 8} cy={y - 12} r={6} fill={STEEL} />}
          <text x={x + 30} y={y} style={zh(32, cur ? AMBER : H.text, 900)}>{t}</text>
          {cur ? <line x1={x + 30} y1={y + 5} x2={x + 30 + t.length * 30} y2={y + 5} stroke={AMBER} strokeWidth={3} /> : null}
        </g>); })}
    </g>);
  });
  const lg = tt("leg"), la = lg !== undefined ? on(f, lg, 8) : 0;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {cols}
    {[316, 632].map((x) => <line key={x} x1={x} y1={CT} x2={x} y2={Hh - 12} stroke={STEEL} strokeWidth={2} opacity={0.6} />)}
    {la > 0 ? <g opacity={la}>
      <circle cx={348} cy={row(3) - 12} r={10} fill="#5FE3FF" stroke={DARK} strokeWidth={3} /><text x={370} y={row(3)} style={zh(32, H.text, 900)}>青＝讀</text>
      <circle cx={348} cy={row(4) - 12} r={10} fill="#FFC24D" stroke={DARK} strokeWidth={3} /><text x={370} y={row(4)} style={zh(32, H.text, 900)}>橘＝寫</text>
    </g> : null}
  </Sv></Card>);
};

export const TypeAiSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "ta-mac": Mac, "ta-xpl": Xpl };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
