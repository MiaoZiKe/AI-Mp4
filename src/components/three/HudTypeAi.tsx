// 2026/12/11 tech-type-ai：科技透明圈 IC 種類第 2 集「AI 為什麼用顯示卡晶片」的 2D 示意卡（overlay section 的 kind 以 "ta-" 開頭，Hud.tsx 轉過來）。
// ta-xpl：s6 爆炸圖零件表（見下方 Xpl）。ta-pwr：s7 多相降壓供電電路圖（見下方 Pwr）。ta-fib／ta-fit：s8 光纖剖面、量身訂做比喻。ta-co：s9 公司 LOGO 卡＋設計稿交棒。
// ta-mac：乘加單元電路圖（A、B 輸入→乘法器 ×→加法器 Σ→累加暫存器（D 正反器方框＋時脈三角）→回授到加法器；輸出到 C 格）。
// 符號全部用幾何畫（× 兩條線、Σ 折線、時脈三角），資料小點每拍前進一格（拍點由 genscript 給 t.b0…b15，與 3D 矩陣 C 格亮起同一幀）。字級 ≥32px。
import React from "react";
import { H } from "./hudSkin";
import { Card, Sv, on, CT, zh, BLUE, STEEL, DARK, NAVY, BPP, PAPER, Arr } from "./HudIcTp";
import { LogoSvg, logoW } from "./Brand";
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

// ta-pwr（D 段 s7）：多相降壓供電電路圖（全部幾何畫）：12V 電池（長板＋、短板−）→輸入匯流排→4 相並聯（每相：上開關 MOSFET（橫）→切換點→電感（4 個圈）；
// 切換點下方接下開關 MOSFET（直）＋接地）→輸出匯流排→輸出電容 3 顆並聯→晶片核心（負載）→接地回電池負極，迴路閉合。
// t.hot 起：4 相依序輪流導通（每相 SLOT 幀，同一時間只有 1 相的上開關接通＝琥珀實線，其他相虛線灰），電流小點沿「正極→上開關→電感→負載→接地→負極」前進；
// 晶片核心轉熱色。t.power 起：右上相位時序圖（4 條，每條錯開一格）＋輸出電壓平穩小波形＋「低電壓、大電流」。拍點與 3D 電感 4 組（rPh0…3）同一組公式。
const SLOT = 8, DAMBER = "#B86E00";
// D r1（視覺）：卡拉高到 380（y1016），元件放大：上開關 ≈56×34px、下開關 ≈30×52px、電感 4 圈各 32px、電池板 60px；波形線 7px；「低電壓、大電流」深琥珀；
//   非作用相的下開關畫成續流導通（淡琥珀），作用相的上開關實線琥珀。
const Pwr: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 380;
  const tt = (n: string) => (o as any).t?.[n]?.at as number | undefined;
  const t0 = tt("on") ?? 0, th = tt("hot") ?? 1e9, tp = tt("power") ?? 1e9;
  const live = f >= th, ph = live ? Math.floor((f - th) / SLOT) % 4 : -1;
  const RY = [0, 1, 2, 3].map((i) => CT + 42 + 54 * i), YB = CT + 302, BX = 104, VB = 170, SW = 310, OB = 540, RAIL = RY[2], LX = 836, BY0 = CT + 176, BY1 = CT + 280;
  const ln = { stroke: H.text, strokeWidth: 4, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const a0 = 0.35 + 0.65 * on(f, t0, 10), lb = on(f, th + 4, 8), lp = on(f, tp, 8), heat = live ? ease((f - th) / 14) : 0;
  const mix = (a: string, b: string, u: number) => { const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16)); return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * u)).join(",")})`; };
  const hs = (y: number, i: number) => { const onn = ph === i, c = onn ? AMBER : STEEL;
    return (<g key={`h${i}`}>
      <path d={`M${VB},${y} L208,${y} L208,${y - 14} M272,${y - 14} L272,${y} L${SW},${y}`} {...ln} />
      {onn ? <path d={`M208,${y - 14} L272,${y - 14}`} stroke={AMBER} strokeWidth={8} strokeLinecap="round" /> : [208, 231, 254].map((x) => <path key={x} d={`M${x},${y - 14} L${x + 18},${y - 14}`} stroke={c} strokeWidth={6} />)}
      <path d={`M212,${y - 26} L268,${y - 26} M240,${y - 26} L240,${y - 34}`} stroke={c} strokeWidth={5} fill="none" />
    </g>); };
  const lsw = (y: number, i: number) => { const fw = ph >= 0 && ph !== i, c = fw ? AMBER : STEEL;
    return (<g key={`l${i}`}>
      <path d={`M${SW},${y} L${SW},${y + 6} L${SW + 14},${y + 6} M${SW + 14},${y + 36} L${SW},${y + 36} L${SW},${y + 42}`} {...ln} strokeWidth={3} />
      <g opacity={fw ? 0.55 : 1}>{fw ? <path d={`M${SW + 14},${y + 6} L${SW + 14},${y + 36}`} stroke={c} strokeWidth={6} /> : [6, 17, 28].map((d) => <path key={d} d={`M${SW + 14},${y + d} L${SW + 14},${y + d + 8}`} stroke={c} strokeWidth={5} />)}</g>
      <path d={`M${SW + 24},${y + 9} L${SW + 24},${y + 33} M${SW + 24},${y + 21} L${SW + 32},${y + 21}`} stroke={STEEL} strokeWidth={4} fill="none" />
      <path d={`M${SW - 12},${y + 42} L${SW + 12},${y + 42} M${SW - 7},${y + 47} L${SW + 7},${y + 47} M${SW - 2},${y + 52} L${SW + 2},${y + 52}`} stroke={H.text} strokeWidth={3} />
    </g>); };
  const coil = (y: number, i: number) => { const c = ph === i ? AMBER : H.text; let d = `M${SW},${y} L352,${y}`; for (let j = 0; j < 4; j++) d += ` A16,16 0 0 1 ${384 + j * 32},${y}`; d += ` L${OB},${y}`;
    return <path key={`c${i}`} d={d} stroke={c} strokeWidth={ph === i ? 6 : 4} fill="none" strokeLinejoin="round" />; };
  // 電流小點：間距 54、每幀 4px；第 0–2 相的「匯流排長度」相同（108），第 3 相多 108＝2 個間距 → 換相時共用段的點不跳；穿過晶片核心方框內的點不畫（不壓字）
  const dots: React.ReactNode[] = [];
  if (live) {
    const y = RY[ph], path: [number, number][] = [[BX, BY0 + 30], [BX, RY[0]], [VB, RY[0]], [VB, y], [SW, y], [OB, y], [OB, RAIL], [LX, RAIL], [LX, YB], [BX, YB], [BX, BY0 + 52]];
    const segs = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1])), tot = segs.reduce((a, b) => a + b, 0), sp = 54, off = ((f - th) * 4) % sp;
    for (let d = off; d < tot; d += sp) { let r = d, i = 0; while (i < segs.length - 1 && r > segs[i]) { r -= segs[i]; i++; }
      const u = segs[i] ? r / segs[i] : 0, [x, yy] = lerp(path[i], path[i + 1], u); if (x === LX && yy > BY0 - 6 && yy < BY1 + 6) continue; dots.push(<circle key={d} cx={x} cy={yy} r={9} fill={AMBER} stroke={DARK} strokeWidth={2} />); }
  }
  // 相位時序圖（4 條，每條在自己那一格是高電位）＋游標；輸出電壓（平、只有很小的漣波）
  const TX0 = 564, TW = 140, cur = live ? ((f - th) % (SLOT * 4)) / (SLOT * 4) : 0;
  const tim = [0, 1, 2, 3].map((i) => { const y = CT + 28 + i * 28, x1 = TX0 + (TW / 4) * i, x2 = x1 + TW / 4;
    return <path key={i} d={`M${TX0},${y} L${x1},${y} L${x1},${y - 18} L${x2},${y - 18} L${x2},${y} L${TX0 + TW},${y}`} stroke={ph === i ? AMBER : STEEL} strokeWidth={ph === i ? 6 : 4} fill="none" />; });
  let wv = `M748,${CT + 44}`; for (let x = 748; x <= 936; x += 6) wv += ` L${x},${R1(CT + 44 + (live ? 2 * Math.sin(((x - 748) / 47) * 2 * Math.PI - (f - th) * 0.8) : 0))}`;
  const boxC = mix("#2E3A55", "#E5602B", heat);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}><g opacity={a0}>
    {/* 電池：長板＝正、短板＝負 */}
    <path d={`M${BX},${BY0 + 30} L${BX},${RY[0]} L${VB},${RY[0]} M${BX},${BY0 + 52} L${BX},${YB} L${LX},${YB}`} {...ln} />
    <path d={`M${BX - 30},${BY0 + 30} L${BX + 30},${BY0 + 30}`} stroke={H.text} strokeWidth={6} /><path d={`M${BX - 15},${BY0 + 52} L${BX + 15},${BY0 + 52}`} stroke={H.text} strokeWidth={11} />
    <text x={10} y={BY0 + 2} style={zh(32, H.text, 900)}>12V</text>
    <path d={`M${VB},${RY[0]} L${VB},${RY[3]}`} {...ln} />
    {RY.map((y, i) => <g key={i}>{hs(y, i)}{lsw(y, i)}{coil(y, i)}<circle cx={SW} cy={y} r={6} fill={H.text} /><circle cx={VB} cy={y} r={i ? 6 : 0} fill={H.text} /><circle cx={OB} cy={y} r={6} fill={H.text} /></g>)}
    <path d={`M${OB},${RY[0]} L${OB},${RY[3]} M${OB},${RAIL} L${LX},${RAIL} L${LX},${BY0}`} {...ln} />
    {[590, 634, 678].map((x) => <g key={x}><path d={`M${x},${RAIL} L${x},${CT + 222} M${x},${CT + 236} L${x},${YB}`} {...ln} strokeWidth={3} />
      <path d={`M${x - 18},${CT + 222} L${x + 18},${CT + 222} M${x - 18},${CT + 236} L${x + 18},${CT + 236}`} stroke={live ? "#3D8FE0" : H.text} strokeWidth={6} /><circle cx={x} cy={RAIL} r={5} fill={H.text} /><circle cx={x} cy={YB} r={5} fill={H.text} /></g>)}
    <text x={582} y={CT + 290} textAnchor="end" style={zh(32, H.text, 900)} opacity={lb}>電容</text>
    <rect x={744} y={BY0} width={184} height={BY1 - BY0} rx={6} fill={boxC} stroke={heat > 0.5 ? AMBER : H.text} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={762 + (i % 6) * 26} y={BY0 + 58 + Math.floor(i / 6) * 20} width={20} height={14} fill={heat > 0.5 ? "#FFD34D" : "#59606C"} opacity={0.85} />)}
    <text x={LX} y={BY0 + 40} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>晶片核心</text>
    <path d={`M${LX},${BY1} L${LX},${YB}`} {...ln} />
    <text x={226} y={CT + 290} textAnchor="middle" style={zh(32, H.text, 900)} opacity={lb}>上開關</text>
    <text x={352} y={CT + 290} textAnchor="middle" style={zh(32, H.text, 900)} opacity={lb}>下開關</text>
    <text x={464} y={CT + 290} textAnchor="middle" style={zh(32, H.text, 900)} opacity={lb}>電感</text>
    <g opacity={lp}>{tim}{live ? <path d={`M${TX0 + TW * cur},${CT + 2} L${TX0 + TW * cur},${CT + 118}`} stroke={H.text} strokeWidth={3} /> : null}
      <path d={wv} stroke="#3D8FE0" strokeWidth={7} fill="none" strokeLinecap="round" /><text x={718} y={CT + 104} style={zh(32, DAMBER, 900)}>低電壓、大電流</text></g>
    {dots}
  </g></Sv></Card>);
};
const R1 = (x: number) => Math.round(x * 10) / 10;

// ta-fib（E 段 s8 前段）：光纖縱剖面（外被＝橘、包層＝淡藍、纖芯＝最淺）＋右側橫剖面圓（三層同色）。
// 雷射（左，電→光）射出的光子（紅點＋拖尾）只在纖芯裡前進，碰到纖芯／包層界面全反射＝鋸齒，方向固定往右，不碰外被、不離開纖芯、不往回；
// 到接收端（右，光→電）接收端閃綠。下排名稱用細引線指到各層（字級 ≥32）。與 3D 站 x 同方向（A 櫃發→B 櫃收）。
const FJ = "#F2A33A", FCL = "#BFD8F2", FCO = "#EEFBFF", FRED = "#FF3B30", FGRN = "#2FBF71";
const Fib: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, t0 = ((o as any).t?.on?.at as number | undefined) ?? o.at;
  const X0 = 150, X1 = 700, Y = CT + 90, RC = 20;
  const zz: [number, number][] = [[X0, Y], [X0 + 55, Y + RC], [X0 + 165, Y - RC], [X0 + 275, Y + RC], [X0 + 385, Y - RC], [X0 + 495, Y + RC], [X1, Y]];
  const seg = zz.slice(1).map((p, i) => Math.hypot(p[0] - zz[i][0], p[1] - zz[i][1])), tot = seg.reduce((a, b) => a + b, 0);
  const at = (d: number): [number, number] => { let r = Math.max(0, Math.min(tot, d)), i = 0; while (i < seg.length - 1 && r > seg[i]) { r -= seg[i]; i++; } return lerp(zz[i], zz[i + 1], seg[i] ? r / seg[i] : 0); };
  const SP = 12, GAP = 190, run = (f - t0 + 40) * SP, ph: React.ReactNode[] = []; let hit = false;
  for (let d = run % GAP; d < tot; d += GAP) {
    const [x, y] = at(d), tr = [0, 10, 20, 30, 40].map((b) => at(d - b)).filter((_, i) => d - i * 10 >= 0);
    if (tot - d < 26) hit = true;
    ph.push(<g key={d}>{tr.length > 1 ? <polyline points={tr.map((p) => p.join(",")).join(" ")} fill="none" stroke={FRED} strokeWidth={6} strokeLinecap="round" opacity={0.55} /> : null}<circle cx={x} cy={y} r={9} fill={FRED} stroke="#FFFFFF" strokeWidth={2} /></g>);
  }
  const ld = (x: number, ty: number) => <g><line x1={x} y1={CT + 184} x2={x} y2={ty} stroke={DARK} strokeWidth={3} /><circle cx={x} cy={ty} r={5} fill={DARK} /></g>;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={X0} y={Y - 70} width={X1 - X0} height={140} fill={FJ} stroke={DARK} strokeWidth={2} />
    <rect x={X0} y={Y - 50} width={X1 - X0} height={100} fill={FCL} />
    <rect x={X0} y={Y - RC} width={X1 - X0} height={2 * RC} fill={FCO} />
    <line x1={X0} y1={Y - RC} x2={X1} y2={Y - RC} stroke="#7FA8D0" strokeWidth={2} /><line x1={X0} y1={Y + RC} x2={X1} y2={Y + RC} stroke="#7FA8D0" strokeWidth={2} />
    <polyline points={zz.map((p) => p.join(",")).join(" ")} fill="none" stroke={FRED} strokeWidth={2} strokeDasharray="6 6" opacity={0.35} />
    {zz.slice(1, -1).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="none" stroke={AMBER} strokeWidth={3} />)}
    {/* 雷射（電→光） */}
    <rect x={18} y={Y - 45} width={118} height={90} fill="#3A2228" stroke={FRED} strokeWidth={4} /><text x={77} y={Y + 12} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>雷射</text>
    <rect x={136} y={Y - 12} width={14} height={24} fill={FRED} />
    {/* 接收（光→電） */}
    <rect x={X1} y={Y - 12} width={14} height={24} fill={hit ? FGRN : STEEL} />
    <rect x={714} y={Y - 45} width={112} height={90} fill={hit ? FGRN : NAVY} stroke={hit ? FGRN : H.text} strokeWidth={4} /><text x={770} y={Y + 12} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>接收</text>
    {/* 橫剖面：外被／包層／纖芯 */}
    <circle cx={892} cy={Y} r={52} fill={FJ} stroke={DARK} strokeWidth={2} /><circle cx={892} cy={Y} r={36} fill={FCL} /><circle cx={892} cy={Y} r={14} fill={FCO} stroke="#7FA8D0" strokeWidth={2} />
    {ph}
    {ld(205, Y + 60)}{ld(315, Y + 38)}{ld(425, Y + 6)}{ld(645, Y + RC)}
    <text x={77} y={CT + 222} textAnchor="middle" style={zh(32, H.text, 900)}>電→光</text>
    <text x={205} y={CT + 222} textAnchor="middle" style={zh(32, H.text, 900)}>外被</text>
    <text x={315} y={CT + 222} textAnchor="middle" style={zh(32, H.text, 900)}>包層</text>
    <text x={425} y={CT + 222} textAnchor="middle" style={zh(32, H.text, 900)}>纖芯</text>
    <text x={645} y={CT + 222} textAnchor="middle" style={zh(32, H.text, 900)}>全反射</text>
    <text x={770} y={CT + 222} textAnchor="middle" style={zh(32, H.text, 900)}>光→電</text>
  </Sv></Card>);
};

// ta-fit（E 段 s8 後段）：「量身訂做」比喻。左：一大塊布＋琥珀虛線（身形）；t.cut 起剪刀沿虛線走一圈（16 幀，與 3D 剪掉同一拍），
// 剪完多餘的布往下滑開淡出，留下合身衣服（t.fit 亮框）；t.own 打勾。右：三行步驟依序亮（一大塊通用布料 → 剪掉用不到的 → 合身＝量身訂做）。
const Fit: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tt = (n: string) => (o as any).t?.[n]?.at as number | undefined;
  const t0 = tt("on") ?? o.at, tc = tt("cut") ?? 1e9, tf = tt("fit") ?? 1e9, to = tt("own") ?? 1e9;
  const cx = 220, y0 = CT + 34;
  const sh: [number, number][] = [[-22, 0], [-50, 0], [-110, 32], [-88, 78], [-60, 60], [-60, 182], [60, 182], [60, 60], [88, 78], [110, 32], [50, 0], [22, 0], [0, 16], [-22, 0]].map(([x, y]) => [cx + x, y0 + y]);
  const pd = "M" + sh.map((p) => p.join(",")).join(" L") + " Z";
  const seg = sh.slice(1).map((p, i) => Math.hypot(p[0] - sh[i][0], p[1] - sh[i][1])), tot = seg.reduce((a, b) => a + b, 0);
  const uc = Math.max(0, Math.min(1, (f - tc) / 16)), ux = Math.max(0, Math.min(1, (f - tc - 14) / 12)), fit = f >= tf;
  let r = uc * tot, i = 0; while (i < seg.length - 1 && r > seg[i]) { r -= seg[i]; i++; }
  const [sx, sy] = lerp(sh[i], sh[i + 1], seg[i] ? r / seg[i] : 0), ang = (Math.atan2(sh[i + 1][1] - sh[i][1], sh[i + 1][0] - sh[i][0]) * 180) / Math.PI;
  const done: string[] = []; { let rr = uc * tot; for (let j = 0; j < seg.length && rr > 0; j++) { const u = Math.min(1, rr / seg[j]), q = lerp(sh[j], sh[j + 1], u); done.push(`M${sh[j][0]},${sh[j][1]} L${q[0]},${q[1]}`); rr -= seg[j]; } }
  const FAB = "#C9D6EA", FABD = "#9FB3D3";
  const row = (n: number, t: string, a: number | undefined, e: number | undefined) => { if (a === undefined || f < a - 1) return null; const cur = f >= a && (e === undefined || f < e), y = CT + 62 + n * 76;
    return (<g key={n}>{cur ? <path d={`M452,${y - 26} L472,${y - 14} L452,${y - 2} Z`} fill={AMBER} /> : <circle cx={460} cy={y - 14} r={7} fill={STEEL} />}
      <text x={488} y={y} style={zh(34, cur ? DAMBER : H.text, 900)}>{t}</text>{cur ? <line x1={488} y1={y + 7} x2={488 + t.length * 34} y2={y + 7} stroke={AMBER} strokeWidth={4} /> : null}</g>); };
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {/* 多餘的布：布塊挖掉衣服形狀（evenodd），剪完往下滑開淡出 */}
    <g opacity={1 - ux} transform={`translate(0 ${Math.round(28 * ux)})`}>
      <path d={`M70,${CT + 14} L370,${CT + 14} L370,${CT + 228} L70,${CT + 228} Z ${pd}`} fillRule="evenodd" fill={FAB} stroke={FABD} strokeWidth={3} />
      {[110, 150, 190, 230, 270, 310, 350].map((x) => <line key={x} x1={x} y1={CT + 14} x2={x} y2={CT + 228} stroke={FABD} strokeWidth={2} opacity={0.45} />)}
    </g>
    {/* 合身的部分（衣服） */}
    <path d={pd} fill={fit ? "#9FC1EC" : FAB} stroke={fit ? AMBER : "none"} strokeWidth={fit ? 6 : 0} strokeLinejoin="round" />
    {!fit ? <path d={pd} fill="none" stroke={AMBER} strokeWidth={4} strokeDasharray="12 8" opacity={on(f, t0 + 4, 6)} /> : null}
    {!fit && done.length ? <path d={done.join(" ")} fill="none" stroke={DAMBER} strokeWidth={5} /> : null}
    {f >= tc && f < tc + 18 ? <g transform={`translate(${sx},${sy}) rotate(${ang})`}>
      <path d="M0,0 L30,-7 M0,0 L30,7" stroke={DARK} strokeWidth={4} strokeLinecap="round" /><circle cx={-12} cy={-9} r={8} fill="#FFFFFF" stroke={DARK} strokeWidth={4} /><circle cx={-12} cy={9} r={8} fill="#FFFFFF" stroke={DARK} strokeWidth={4} /><circle cx={0} cy={0} r={3} fill={DARK} /></g> : null}
    {f >= to ? <g transform={`translate(${cx + 70},${y0 + 150}) scale(${0.7 + 0.3 * on(f, to, 6)})`}><circle r={22} fill="#2FBF71" /><path d="M-10,0 L-3,8 L11,-9" fill="none" stroke="#FFFFFF" strokeWidth={5} /></g> : null}
    <line x1={420} y1={CT + 8} x2={420} y2={Hh - 14} stroke={STEEL} strokeWidth={2} opacity={0.6} />
    {row(0, "一大塊通用布料", t0, tc)}{row(1, "剪掉用不到的", tc, tf)}{row(2, "合身＝量身訂做", tf, undefined)}
  </Sv></Card>);
};

// ta-co（E 段 s9）：上排兩張公司 LOGO 卡（官方原檔、100% 不透明、不改色）：念到名字前 2 幀從右滑進來（6 幀，只位移不淡入），進來就亮（琥珀粗框＋微放大），亮到卡片收起；
// 未念到之前只有細灰虛線空位。下排「設計稿交棒」：客戶需求（t.req）→設計服務（t.h1，需求單滑過去、設計格一格格畫出）→設計稿交出（t.h2，藍圖滑過去、打勾）。不點名客戶。
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 380, tt = (n: string) => ((o as any).t?.[n]?.at as number | undefined) ?? 1e9;
  const tq = tt("req"), t1 = tt("h1"), t2 = tt("h2");
  const plate = (id: string, name: string, x: number, tc: number, lh: number) => {
    const w = 442, h = 110, y = CT + 8;
    if (f < tc) return <rect key={id} x={x} y={y} width={w} height={h} fill="none" stroke={STEEL} strokeWidth={2} strokeDasharray="10 8" />;
    const u = ease((f - tc) / 6), dx = Math.round(40 * (1 - u)), sc = 1 + 0.03 * u, lw = logoW(id, lh), cx = x + w / 2, cy = y + h / 2;
    return (<g key={id} transform={`translate(${dx} 0) translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={AMBER} strokeWidth={6} />
      <LogoSvg id={id} x={x + 26} y={y + (h - lh) / 2} h={lh} />
      <text x={x + 26 + lw + 24} y={y + h / 2 + 12} style={zh(34, "#1F2A3D", 900)}>{name}</text></g>);
  };
  const NX = [24, 351, 678], NW = 250, NY = CT + 140, NH = 150;
  const act = (i: number) => (i === 0 ? f >= tq && f < t1 : i === 1 ? f >= t1 && f < t2 : f >= t2);
  const node = (i: number, t: string) => (<g key={i}><rect x={NX[i]} y={NY} width={NW} height={NH} fill={act(i) ? "#FFF4DC" : "#FFFFFF"} stroke={act(i) ? AMBER : STEEL} strokeWidth={act(i) ? 5 : 2} />
    <text x={NX[i] + NW / 2} y={NY + 136} textAnchor="middle" style={zh(34, "#1F2A3D", 900)}>{t}</text></g>);
  const sheet = (x: number, y: number) => (<g><rect x={x} y={y} width={64} height={78} fill={PAPER} stroke={DARK} strokeWidth={3} />{[0, 1, 2, 3].map((j) => <line key={j} x1={x + 10} x2={x + 54 - (j % 2) * 14} y1={y + 16 + j * 15} y2={y + 16 + j * 15} stroke={STEEL} strokeWidth={4} />)}</g>);
  const nCell = Math.max(0, Math.min(12, Math.floor((f - t1) / 3)));
  const grid = (x: number, y: number, n: number) => (<g><rect x={x} y={y} width={112} height={82} fill={BPP} stroke={BLUE} strokeWidth={3} />
    {Array.from({ length: n }, (_, j) => <rect key={j} x={x + 8 + (j % 4) * 25} y={y + 8 + Math.floor(j / 4) * 23} width={21} height={19} fill="none" stroke={BLUE} strokeWidth={3} />)}</g>);
  const m1 = ease((f - t1) / 10), m2 = ease((f - t2) / 10);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {plate("guc", "創意電子", 24, tt("guc"), 54)}{plate("alchip", "世芯", 486, tt("alchip"), 80)}
    {node(0, "客戶需求")}{node(1, "設計服務")}{node(2, "設計稿交出")}
    <Arr x1={NW + 30} y={NY + 62} x2={NX[1] - 6} c={BLUE} w={6} /><Arr x1={NX[1] + NW + 6} y={NY + 62} x2={NX[2] - 6} c={BLUE} w={6} />
    {f < t1 ? sheet(NX[0] + 93, NY + 14) : f < t1 + 10 ? sheet(NX[0] + 93 + (NX[1] - NX[0]) * m1, NY + 14) : null}
    {f >= t1 && f < t2 ? grid(NX[1] + 69, NY + 12, nCell) : null}
    {f >= t2 ? grid(NX[1] + 69 + (NX[2] - NX[1]) * m2, NY + 12, 12) : null}
    {f >= t2 + 12 ? <g transform={`translate(${NX[2] + 214},${NY + 26})`}><circle r={18} fill="#2FBF71" /><path d="M-8,0 L-2,7 L9,-7" fill="none" stroke="#FFFFFF" strokeWidth={4} /></g> : null}
  </Sv></Card>);
};

// ta-volt（F 段 s10）：類比電壓表（幾何畫、不寫數字）＋負載三格＋問號。
//   每排機櫃點亮（t.r0／r1／r2）＝一次負載跳升：指針先往「低」掉（壓降）再阻尼回擺（負載暫態），負載越大持續抖動越兇；t.grab 同時搶電＝大掉一次＋三格急閃；t.volt 打上大問號（彈跳）。
const Volt: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tt = (n: string) => ((o as any).t?.[n]?.at as number | undefined) ?? 1e9;
  const ev: [number, number][] = [[tt("r0"), 1], [tt("r1"), 1.2], [tt("r2"), 1.4], [tt("grab"), 2.6]];
  const load = ev.slice(0, 3).reduce((a, [t]) => a + on(f, t, 8), 0) + 0.8 * on(f, tt("grab"), 6);
  let dev = 0;
  for (const [t, m] of ev) if (f >= t) { const u = f - t; dev -= m * 13 * Math.exp(-u / 14) * Math.cos(u * 0.42); }
  dev += load * (2.4 * Math.sin(f * 1.9) + 1.6 * Math.sin(f * 3.3 + 1.1) + 0.9 * Math.sin(f * 5.7 + 2.0));
  dev = Math.max(-62, Math.min(62, dev));
  const cx = 220, cy = Hh - 62, R = 148, th = ((90 - dev) * Math.PI) / 180;
  const P2 = (a: number, r: number): [number, number] => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
  const arc = (a0: number, a1: number, r: number) => { const [x0, y0] = P2(a0, r), [x1, y1] = P2(a1, r); return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`; };
  const [nx, ny] = P2(90 - dev, R - 26), q = on(f, tt("volt"), 6), qPop = 1 + 0.25 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - tt("volt")) / 10)));
  const seg = (i: number) => { const t = tt(`r${i}`), lit = f >= t, fl = f >= tt("grab") && f < tt("grab") + 20 && Math.floor(f / 2) % 2 === 0;
    return (<g key={i}><rect x={436} y={CT + 16 + i * 56} width={244} height={44} fill={lit ? (fl ? "#FFFFFF" : "#6FE3FF") : "#E8ECF2"} stroke={lit ? ABLUE : STEEL} strokeWidth={lit ? 4 : 2} />
      <text x={558} y={CT + 49 + i * 56} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>{["第一排", "第二排", "第三排"][i]}</text></g>); };
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <path d={arc(180, 0, R)} fill="none" stroke="#C9D2DE" strokeWidth={26} />
    <path d={arc(180, 128, R)} fill="none" stroke="#F08A6B" strokeWidth={26} /><path d={arc(52, 0, R)} fill="none" stroke="#F08A6B" strokeWidth={26} />
    <path d={arc(106, 74, R)} fill="none" stroke="#2FBF71" strokeWidth={26} />
    {Array.from({ length: 19 }, (_, i) => { const a = 180 - i * 10, [x0, y0] = P2(a, R - 16), [x1, y1] = P2(a, R + (i % 3 === 0 ? 22 : 14)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={DARK} strokeWidth={i % 3 === 0 ? 4 : 2} />; })}
    <text x={cx - R - 46} y={cy + 12} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>低</text>
    <text x={cx + R + 46} y={cy + 12} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>高</text>
    <text x={cx} y={cy + 50} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>電壓</text>
    <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#D9484D" strokeWidth={7} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={14} fill={DARK} />
    <text x={692} y={CT + 101} style={zh(32, "#1F2A3D", 900)}>負載</text>
    {[0, 1, 2].map(seg)}
    <rect x={436} y={CT + 186} width={34} height={22} fill="#2FBF71" /><text x={480} y={CT + 210} style={zh(32, "#1F2A3D", 900)}>綠區＝穩定</text>
    {q > 0 ? <g><circle cx={850} cy={CT + 116} r={Math.round(70 * q * qPop)} fill={AMBER} stroke={DARK} strokeWidth={5} />
      <text x={850} y={CT + 116 + Math.round(40 * q * qPop)} textAnchor="middle" style={zh(Math.round(108 * q * qPop), "#1F2A3D", 900)}>?</text></g> : null}
  </Sv></Card>);
};

// ta-chat（F 段 s11，照 IC-8 bu-chat）：留言框打字「AI晶片」（游標閃）→ 打完關鍵字彈跳 → t.send 送出（紙飛機亮、留言框滑一下）→「完整解說已傳給你」回覆（打勾）→ t.next「下一集：電源晶片」橫條 → t.mp 橫條彈跳。
const Chat: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tt = (n: string) => ((o as any).t?.[n]?.at as number | undefined) ?? 1e9;
  const KW = "AI晶片", t0 = tt("kw"), nT = Math.max(0, Math.min(KW.length, Math.ceil((f - t0 + 1) / 4))), typed = f >= t0 ? KW.slice(0, nT) : "", tDone = t0 + 4 * KW.length;
  const bounce = (t: number, d = 10, a = 0.28) => 1 + a * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - t) / d)));
  const kb = Math.max(bounce(tDone), bounce(tt("send"), 10, 0.18)), sd = on(f, tt("send"), 8), rp = on(f, tt("send") + 8, 8), nx = on(f, tt("next"), 8), mp = bounce(tt("mp"), 12, 0.1);
  const sx = Math.round(-24 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - tt("send")) / 8))));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g transform={`translate(${sx} 0)`}>
      <rect x={300} y={CT + 6} width={600} height={70} rx={30} fill={ABLUE} stroke={DARK} strokeWidth={3} />
      <text x={340} y={CT + 55} style={zh(40, "#FFFFFF", 900)}>留言</text>
      <g transform={`translate(440 ${CT + 41}) scale(${kb.toFixed(3)}) translate(-440 ${-(CT + 41)})`}>
        <rect x={436} y={CT + 14} width={250} height={54} rx={10} fill="#FFFFFF" opacity={typed ? 1 : 0.5} />
        <text x={450} y={CT + 56} style={zh(40, "#1F2A3D", 900)}>{typed}{f < tDone && Math.floor(f / 8) % 2 === 0 ? "▏" : ""}</text></g>
      <path d={`M820,${CT + 41} l40,-16 l-11,36 l-9,-13 z`} fill={sd > 0.3 ? AMBER : "#FFFFFF"} stroke={DARK} strokeWidth={2} />
    </g>
    <g opacity={rp} transform={`translate(0 ${Math.round(12 * (1 - rp))})`}>
      <rect x={40} y={CT + 86} width={560} height={64} rx={28} fill="#FFFFFF" stroke={DARK} strokeWidth={3} />
      <text x={74} y={CT + 131} style={zh(36, "#1F2A3D", 900)}>完整解說已傳給你</text>
      <circle cx={560} cy={CT + 118} r={18} fill="#2FBF71" /><path d={`M551,${CT + 118} l6,7 l12,-14`} fill="none" stroke="#FFFFFF" strokeWidth={4} /></g>
    <g opacity={nx} transform={`translate(476 ${CT + 190}) scale(${(mp * (0.85 + 0.15 * nx)).toFixed(3)}) translate(-476 ${-(CT + 190)})`}>
      <rect x={40} y={CT + 160} width={872} height={62} rx={18} fill={NAVY} stroke={DARK} strokeWidth={3} />
      <text x={476} y={CT + 204} textAnchor="middle" style={zh(40, "#FFFFFF", 900)}>下一集：電源晶片</text></g>
  </Sv></Card>);
};

export const TypeAiSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "ta-mac": Mac, "ta-xpl": Xpl, "ta-pwr": Pwr, "ta-fib": Fib, "ta-fit": Fit, "ta-co": Co, "ta-volt": Volt, "ta-chat": Chat };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
