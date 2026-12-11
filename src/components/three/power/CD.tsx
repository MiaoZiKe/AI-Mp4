// 2026/12/11 tech-type-power 段 C＋D（s4–s5）的 2D 卡（只准改本檔）。kind 一律 tpw-cd-*，在下方 CD 表登記。
// tpw-cd-xpl（s4）：手機爆炸圖零件表，3 組（外殼組／電池／主機板）；一組一欄，到該組時整欄出現並亮琥珀（與 3D 同一組同幀亮＋描邊），之後留著轉灰。
// tpw-cd-buck（s5）：同步降壓（buck）電路圖，全部幾何畫、字級 ≥32px，元件尺寸照 T-2 ta-pwr（上開關約 56×34、下開關約 30×52、電感圈 32px、波形線 7px）：
//   電池＋→上開關→切換點→電感→輸出（電容並聯＋負載「處理器」）→接地→電池－；下開關由接地接到切換點；上下開關畫在虛線框「晶片內」。
//   t.mhz 起兩相交替（每相 12 幀，同一時間只開一個）：上開關導通相 電流 電池＋→上開關→電感→處理器→接地→電池－；
//   下開關導通相 電感續流 接地→下開關→電感→處理器→接地（電感電流方向始終朝負載）。電流小點以切換點為起點量距離，共用段換相不跳。
//   右欄：切換點方波（t.mhz）、t.lc 起電感旁電流三角波（上開關導通上升、下開關導通下降、方向不變）＋輸出平穩直線（小漣波）、t.ok 輸出轉綠＋打勾「剛好又穩住」。
//   熱（t.heat）：開關切換少量損耗→晶片框轉淡橘（微熱）；右下「晶片→主機板→外殼」熱往外散（箭頭由熱往冷）。
//   電路圖在 t.ok 畫齊，之後只剩電流小點與波形捲動，不再加新元素（停 ≥1.5 秒到換幕）。
import React from "react";
import { H } from "../hudSkin";
import { STEEL, BLUE } from "../HudIcTp";
import { Card, Sv, on, CT, zh, DARK, NAVY, AMBER, DAMBER, tAt, ease, type P } from "./common";

const GREEN = "#2FBF71", WARM = "#FFE1C2", HEAT = "#E5602B", CBLUE = "#3D8FE0";

// ── tpw-cd-xpl：手機爆炸圖零件表 ──
const XG: [string, string, string[]][] = [["a", "外殼組", ["背蓋", "中框＋螢幕"]], ["b", "電池", ["鋰電池", "排線接頭"]], ["c", "主機板", ["屏蔽罩", "處理器", "電源管理晶片", "電感＋電容"]]];
const Xpl: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, row = (i: number) => CT + 34 + 44 * i;
  const ge = tAt(o, "ge") ?? 1e9, st = XG.map(([key]) => tAt(o, `g${key}`) ?? 1e9);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {XG.map(([key, head, items], c) => {
      const a = st[c], e = c + 1 < st.length ? st[c + 1] : ge, x = 24 + c * 312;
      // r4（美編必改 6）：三欄表頭第 0 幀就在（灰框灰字），到該組才出零件並亮
      if (f < a) return (<g key={key}><rect x={x - 8} y={row(0) - 34} width={head.length * 34 + 36} height={44} rx={8} fill="none" stroke={STEEL} strokeWidth={3} strokeDasharray="8 6" />
        <text x={x + 10} y={row(0)} style={zh(32, STEEL, 900)}>{head}</text></g>);
      const cur = f >= a && f < e, col = cur ? DAMBER : H.text;
      return (<g key={key}>
        <rect x={x - 8} y={row(0) - 34} width={head.length * 34 + 36} height={44} rx={8} fill={cur ? AMBER : "none"} stroke={cur ? AMBER : STEEL} strokeWidth={3} />
        <text x={x + 10} y={row(0)} style={zh(32, cur ? DARK : H.text, 900)}>{head}</text>
        {items.map((t, i) => { const y = row(i + 1);
          return (<g key={i}>
            {cur ? <path d={`M${x},${y - 24} L${x + 18},${y - 13} L${x},${y - 2} Z`} fill={AMBER} /> : <circle cx={x + 8} cy={y - 12} r={6} fill={STEEL} />}
            <text x={x + 30} y={y} style={zh(32, col, 900)}>{t}</text>
          </g>); })}
      </g>);
    })}
    {[312, 624].map((x) => <line key={x} x1={x} y1={CT} x2={x} y2={Hh - 12} stroke={STEEL} strokeWidth={2} opacity={0.6} />)}
  </Sv></Card>);
};

// ── tpw-cd-buck：同步降壓電路圖 ──
const SLOT = 12;   // 每相 12 幀（示意；實際一秒上百萬次）
const TY = 128, GY = 328, BX = 64, SWX = 300, OX = 516, LX = 600, LB0 = 176, LB1 = 236, BP = 200, BN = 222;
type Pt = [number, number];
const COMMON: Pt[] = [[SWX, TY], [LX, TY], [LX, GY]];
const RET_A: Pt[] = [[LX, GY], [BX, GY], [BX, BN], [BX, BP], [BX, TY], [SWX, TY]];   // 上開關導通：接地→電池－…電池＋→上開關→切換點
const RET_B: Pt[] = [[LX, GY], [SWX, GY], [SWX, TY]];                                  // 下開關導通：接地→下開關→切換點（續流）
const segLen = (pts: Pt[]) => pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
const along = (pts: Pt[], d: number): Pt => { const L = segLen(pts); let r = d, i = 0; while (i < L.length - 1 && r > L[i]) { r -= L[i]; i++; } const u = L[i] ? Math.min(1, r / L[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };
const Buck: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 364;
  const t0 = tAt(o, "on") ?? 0, tsw = Math.max(tAt(o, "sw") ?? 1e9, t0 + 6), tm = tAt(o, "mhz") ?? 1e9, th = tAt(o, "heat") ?? 1e9, tl = tAt(o, "lc") ?? 1e9, tk = tAt(o, "ok") ?? 1e9;
  const live = f >= tm, ph = live ? Math.floor((f - tm) / SLOT) % 2 : -1;   // 0＝上開關導通、1＝下開關導通（同時只開一個）
  const ln = { stroke: H.text, strokeWidth: 4, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const a0 = on(f, t0, 8), flash = f >= tsw && f < tsw + 30 ? 0.5 + 0.5 * Math.sin(((f - tsw) / 30) * Math.PI * 4) : 0;
  const lcHi = f >= tl && f < tl + 40 ? 1 : 0, heat = f >= th ? ease((f - th) / 16) : 0, okA = on(f, tk, 8);
  // 上開關（橫畫 MOSFET，≈56×34）：x 190–246
  const topOn = ph === 0, botOn = ph === 1;
  // r4（美編必改 7）：開關符號放大約 1.4 倍（上開關 ≈80×46、下開關 ≈44×68）
  // r8（CD-art r2 D）：再放大約 1.3 倍（上開關 ≈104×52、下開關 ≈56×88）
  const hs = (<g>
    <path d={`M${BX},${TY} L176,${TY} L176,${TY - 22} M280,${TY - 22} L280,${TY} L${SWX},${TY}`} {...ln} />
    {topOn ? <path d={`M176,${TY - 22} L280,${TY - 22}`} stroke={AMBER} strokeWidth={11} strokeLinecap="round" /> : [176, 212, 248].map((x) => <path key={x} d={`M${x},${TY - 22} L${x + 26},${TY - 22}`} stroke={STEEL} strokeWidth={9} />)}
    <path d={`M178,${TY - 42} L278,${TY - 42} M228,${TY - 42} L228,${TY - 52}`} stroke={topOn ? AMBER : STEEL} strokeWidth={7} fill="none" />
    {flash > 0 ? <rect x={166} y={TY - 60} width={124} height={68} rx={8} fill="none" stroke={AMBER} strokeWidth={4} opacity={flash} /> : null}
  </g>);
  const ls = (<g>
    <path d={`M${SWX},${TY} L${SWX},196 M${SWX},284 L${SWX},${GY}`} {...ln} />
    <path d={`M${SWX},196 L${SWX + 22},196 M${SWX + 22},284 L${SWX},284`} {...ln} strokeWidth={3} />
    {botOn ? <path d={`M${SWX + 22},196 L${SWX + 22},284`} stroke={AMBER} strokeWidth={11} strokeLinecap="round" /> : [196, 228, 260].map((y) => <path key={y} d={`M${SWX + 22},${y} L${SWX + 22},${y + 22}`} stroke={STEEL} strokeWidth={9} />)}
    <path d={`M${SWX + 42},200 L${SWX + 42},280 M${SWX + 42},240 L${SWX + 54},240`} stroke={botOn ? AMBER : STEEL} strokeWidth={7} fill="none" />
    {flash > 0 ? <rect x={SWX - 10} y={186} width={72} height={108} rx={8} fill="none" stroke={AMBER} strokeWidth={4} opacity={flash} /> : null}
  </g>);
  // 電感：4 圈各 32px（340–468），lc 起亮
  let coil = `M${SWX},${TY} L368,${TY}`; for (let j = 0; j < 4; j++) coil += ` A16,16 0 0 1 ${400 + j * 32},${TY}`; coil += ` L${LX},${TY}`;
  const lcC = f >= tl ? AMBER : H.text;
  // 電感電流三角波（lc 起，電感上方 y 74–102）：上開關導通上升、下開關導通下降（一直 >0＝方向不變）
  const tri = (() => { if (f < tl) return null; let d = ""; for (let x = 372; x <= 492; x += 4) { const tt = f - (492 - x) / 3 - tm, u = ((tt % (2 * SLOT)) + 2 * SLOT) % (2 * SLOT), v = u < SLOT ? u / SLOT : 1 - (u - SLOT) / SLOT; d += `${x === 372 ? "M" : " L"}${x},${Math.round((100 - 24 * v) * 10) / 10}`; } return <path d={d} stroke={DAMBER} strokeWidth={5} fill="none" opacity={on(f, tl, 8)} />; })();
  // 電流小點：以切換點為起點量距離（共用段＝切換點→電感→處理器→接地，換相不跳），間距 44、每幀 4px
  const dots: React.ReactNode[] = [];
  if (live) {
    const path = [...COMMON, ...(topOn ? RET_A : RET_B).slice(1)], tot = segLen(path).reduce((a, b) => a + b, 0), off = ((f - tm) * 4) % 44;
    for (let d = off; d < tot; d += 44) { const [x, y] = along(path, d);
      if ((x === LX && y > LB0 - 8 && y < LB1 + 8) || (x === BX && y > BP - 4 && y < BN + 4) || (y === TY && x > 172 && x < 284) || (x === SWX && y > 192 && y < 288)) continue;   // 負載、電池、開關斷口內不畫點
      const inBox = x > 160 && x < 364 && y > 70 && y < 306;   // 晶片框淡橘底：點改深琥珀＋白描邊（對比）
      dots.push(<circle key={d} cx={x} cy={y} r={9} fill={inBox ? DAMBER : AMBER} stroke={inBox ? "#FFFFFF" : DARK} strokeWidth={inBox ? 3 : 2} />); }
  }
  // 右欄波形（x 656–936）：切換點方波、輸出直線
  const wx0 = 670, wx1 = 940, sq = (() => { if (!live) return null; let d = ""; for (let x = wx0; x <= wx1; x += 2) { const tt = f - (wx1 - x) / 6 - tm, hi = tt >= 0 && Math.floor(tt / SLOT) % 2 === 0; d += `${x === wx0 ? "M" : " L"}${x},${hi ? 112 : 150}`; } return <path d={d} stroke={AMBER} strokeWidth={7} fill="none" strokeLinejoin="round" opacity={on(f, tm, 8)} />; })();
  let wv = ""; for (let x = wx0; x <= wx1; x += 6) wv += `${x === wx0 ? "M" : " L"}${x},${Math.round((236 + 1.2 * Math.sin(((x - wx0) / 36) * 2 * Math.PI - (f - tl) * 0.5)) * 10) / 10}`;
  const outC = f >= tk ? GREEN : CBLUE;
  // 熱：晶片框淡橘＋右下 晶片→主機板→外殼
  
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}><g opacity={a0} transform={`translate(0,${Math.round(12 * (1 - a0))})`}>
    {/* 晶片框（上下開關在晶片內）：熱起轉淡橘 */}
    <rect x={160} y={70} width={204} height={236} rx={12} fill={heat > 0 ? WARM : "none"} fillOpacity={heat} stroke={heat > 0.5 ? HEAT : STEEL} strokeWidth={3} strokeDasharray="12 8" />
    <text x={176} y={296} style={zh(32, heat > 0.5 ? HEAT : STEEL, 900)}>晶片內</text>
    {/* 電池：長板＝正、短板＝負 */}
    <path d={`M${BX},${BP} L${BX},${TY} M${BX},${BN} L${BX},${GY} L${LX},${GY}`} {...ln} />
    <path d={`M${BX - 30},${BP} L${BX + 30},${BP}`} stroke={H.text} strokeWidth={6} /><path d={`M${BX - 15},${BN} L${BX + 15},${BN}`} stroke={H.text} strokeWidth={11} />
    <text x={88} y={270} style={zh(32, H.text, 900)}>電池</text>
    <text x={102} y={200} style={zh(32, H.text, 900)}>＋</text>
    {/* 電流方向小箭頭（電池＋往上、進電感前往右）：靜幀也看得出方向 */}
    <path d={`M${BX - 10},166 L${BX},152 L${BX + 10},166`} stroke={DAMBER} strokeWidth={5} fill="none" strokeLinejoin="round" />
    <path d={`M332,${TY - 10} L346,${TY} L332,${TY + 10}`} stroke={DAMBER} strokeWidth={5} fill="none" strokeLinejoin="round" />
    {hs}{ls}
    <path d={coil} stroke={lcC} strokeWidth={lcHi ? 7 : 5} fill="none" strokeLinejoin="round" />
    <circle cx={SWX} cy={TY} r={7} fill={H.text} /><circle cx={OX} cy={TY} r={6} fill={H.text} /><circle cx={OX} cy={GY} r={6} fill={H.text} /><circle cx={SWX} cy={GY} r={6} fill={H.text} />
    {/* 輸出電容 */}
    <path d={`M${OX},${TY} L${OX},212 M${OX},230 L${OX},${GY}`} {...ln} strokeWidth={3} />
    <path d={`M${OX - 32},212 L${OX + 32},212 M${OX - 32},230 L${OX + 32},230`} stroke={f >= tl ? CBLUE : H.text} strokeWidth={lcHi ? 8 : 6} />
    {/* 負載：處理器 */}
    <path d={`M${LX},${TY} L${LX},${LB0} M${LX},${LB1} L${LX},${GY}`} {...ln} />
    <rect x={548} y={LB0} width={104} height={LB1 - LB0} rx={6} fill={NAVY} stroke={f >= tk ? GREEN : H.text} strokeWidth={4} />
    <text x={LX} y={LB0 + 42} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>處理器</text>
    {/* 接地符號 */}
    <path d={`M422,${GY + 6} L458,${GY + 6} M429,${GY + 13} L451,${GY + 13} M436,${GY + 20} L444,${GY + 20} M440,${GY} L440,${GY + 6}`} stroke={H.text} strokeWidth={3} />
    {/* 元件名 */}
    <text x={228} y={176} textAnchor="middle" style={zh(32, topOn ? DAMBER : H.text, 900)}>上開關</text>
    <text x={288} y={238} textAnchor="end" style={zh(32, botOn ? DAMBER : H.text, 900)}>下開關</text>
    <text x={432} y={176} textAnchor="middle" style={zh(32, f >= tl ? DAMBER : H.text, 900)}>電感</text>
    <text x={474} y={290} textAnchor="end" style={zh(32, f >= tl ? CBLUE : H.text, 900)}>電容</text>
    {tri}
    {/* 右欄 */}
    <line x1={660} y1={CT} x2={660} y2={Hh - 12} stroke={STEEL} strokeWidth={2} opacity={0.6} />
    <text x={wx0} y={98} style={zh(32, H.text, 900)} opacity={on(f, tm, 8)}>切換點：一開一關</text>
    {sq}
    <g opacity={on(f, tl, 8)}>
      <text x={wx0} y={208} style={zh(32, H.text, 900)}>輸出</text>
      <path d={wv} stroke={outC} strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
    <g opacity={okA}>
      <path d="M742,192 L754,204 L776,180" stroke={GREEN} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x={782} y={208} style={zh(32, GREEN, 900)}>剛好又穩住</text>
    </g>
    {/* r8：熱改兩行純文字（箭頭用字元，不和字疊）：晶片微熱 →主機板→外殼（由熱往冷） */}
    {heat > 0 ? <g opacity={heat}>
      <text x={wx0} y={300} style={zh(32, HEAT, 900)}>晶片微熱</text>
      <text x={wx0} y={344}><tspan style={zh(32, HEAT, 900)}>→</tspan><tspan style={zh(32, "#2F7A4A", 900)}>主機板</tspan><tspan style={zh(32, HEAT, 900)}>→</tspan><tspan style={zh(32, STEEL, 900)}>外殼</tspan></text>
    </g> : null}
    {dots}
  </g></Sv></Card>);
};

export const CD: Record<string, React.FC<P>> = { "tpw-cd-xpl": Xpl, "tpw-cd-buck": Buck };
