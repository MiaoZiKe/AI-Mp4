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
const TY = 128, GY = 328, BX = 64, SWX = 290, OX = 500, LX = 582, LB0 = 176, LB1 = 236, BP = 200, BN = 222;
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
  const a0 = on(f, t0, 10), flash = f >= tsw && f < tsw + 30 ? 0.5 + 0.5 * Math.sin(((f - tsw) / 30) * Math.PI * 4) : 0;
  const lcHi = f >= tl && f < tl + 40 ? 1 : 0, heat = f >= th ? ease((f - th) / 16) : 0, okA = on(f, tk, 8);
  // 上開關（橫畫 MOSFET，≈56×34）：x 190–246
  const topOn = ph === 0, botOn = ph === 1;
  // r4（美編必改 7）：開關符號放大約 1.4 倍（上開關 ≈80×46、下開關 ≈44×68）
  const hs = (<g>
    <path d={`M${BX},${TY} L182,${TY} L182,${TY - 18} M262,${TY - 18} L262,${TY} L${SWX},${TY}`} {...ln} />
    {topOn ? <path d={`M182,${TY - 18} L262,${TY - 18}`} stroke={AMBER} strokeWidth={9} strokeLinecap="round" /> : [182, 210, 238].map((x) => <path key={x} d={`M${x},${TY - 18} L${x + 20},${TY - 18}`} stroke={STEEL} strokeWidth={7} />)}
    <path d={`M184,${TY - 34} L260,${TY - 34} M222,${TY - 34} L222,${TY - 44}`} stroke={topOn ? AMBER : STEEL} strokeWidth={6} fill="none" />
    {flash > 0 ? <rect x={172} y={TY - 52} width={100} height={56} rx={8} fill="none" stroke={AMBER} strokeWidth={4} opacity={flash} /> : null}
  </g>);
  const ls = (<g>
    <path d={`M${SWX},${TY} L${SWX},206 M${SWX},274 L${SWX},${GY}`} {...ln} />
    <path d={`M${SWX},206 L${SWX + 18},206 M${SWX + 18},274 L${SWX},274`} {...ln} strokeWidth={3} />
    {botOn ? <path d={`M${SWX + 18},206 L${SWX + 18},274`} stroke={AMBER} strokeWidth={9} strokeLinecap="round" /> : [206, 230, 254].map((y) => <path key={y} d={`M${SWX + 18},${y} L${SWX + 18},${y + 16}`} stroke={STEEL} strokeWidth={7} />)}
    <path d={`M${SWX + 34},210 L${SWX + 34},270 M${SWX + 34},240 L${SWX + 44},240`} stroke={botOn ? AMBER : STEEL} strokeWidth={6} fill="none" />
    {flash > 0 ? <rect x={SWX - 10} y={196} width={64} height={88} rx={8} fill="none" stroke={AMBER} strokeWidth={4} opacity={flash} /> : null}
  </g>);
  // 電感：4 圈各 32px（340–468），lc 起亮
  let coil = `M${SWX},${TY} L350,${TY}`; for (let j = 0; j < 4; j++) coil += ` A16,16 0 0 1 ${382 + j * 32},${TY}`; coil += ` L${LX},${TY}`;
  const lcC = f >= tl ? AMBER : H.text;
  // 電感電流三角波（lc 起，電感上方 y 74–102）：上開關導通上升、下開關導通下降（一直 >0＝方向不變）
  const tri = (() => { if (f < tl) return null; let d = ""; for (let x = 354; x <= 474; x += 4) { const tt = f - (474 - x) / 3 - tm, u = ((tt % (2 * SLOT)) + 2 * SLOT) % (2 * SLOT), v = u < SLOT ? u / SLOT : 1 - (u - SLOT) / SLOT; d += `${x === 354 ? "M" : " L"}${x},${Math.round((100 - 24 * v) * 10) / 10}`; } return <path d={d} stroke={DAMBER} strokeWidth={5} fill="none" opacity={on(f, tl, 8)} />; })();
  // 電流小點：以切換點為起點量距離（共用段＝切換點→電感→處理器→接地，換相不跳），間距 44、每幀 4px
  const dots: React.ReactNode[] = [];
  if (live) {
    const path = [...COMMON, ...(topOn ? RET_A : RET_B).slice(1)], tot = segLen(path).reduce((a, b) => a + b, 0), off = ((f - tm) * 4) % 44;
    for (let d = off; d < tot; d += 44) { const [x, y] = along(path, d);
      if ((x === LX && y > LB0 - 8 && y < LB1 + 8) || (x === BX && y > BP - 4 && y < BN + 4) || (y === TY && x > 178 && x < 266) || (x === SWX && y > 202 && y < 278)) continue;   // 負載、電池、開關斷口內不畫點
      const inBox = x > 164 && x < 344 && y > 76 && y < 306;   // 晶片框淡橘底：點改深琥珀＋白描邊（對比）
      dots.push(<circle key={d} cx={x} cy={y} r={9} fill={inBox ? DAMBER : AMBER} stroke={inBox ? "#FFFFFF" : DARK} strokeWidth={inBox ? 3 : 2} />); }
  }
  // 右欄波形（x 656–936）：切換點方波、輸出直線
  const wx0 = 656, wx1 = 936, sq = (() => { if (!live) return null; let d = ""; for (let x = wx0; x <= wx1; x += 2) { const tt = f - (wx1 - x) / 6 - tm, hi = tt >= 0 && Math.floor(tt / SLOT) % 2 === 0; d += `${x === wx0 ? "M" : " L"}${x},${hi ? 112 : 150}`; } return <path d={d} stroke={AMBER} strokeWidth={7} fill="none" strokeLinejoin="round" opacity={on(f, tm, 8)} />; })();
  let wv = ""; for (let x = wx0; x <= wx1; x += 6) wv += `${x === wx0 ? "M" : " L"}${x},${Math.round((236 + 1.2 * Math.sin(((x - wx0) / 36) * 2 * Math.PI - (f - tl) * 0.5)) * 10) / 10}`;
  const outC = f >= tk ? GREEN : CBLUE;
  // 熱：晶片框淡橘＋右下 晶片→主機板→外殼
  const hx = [[650, "晶片", HEAT], [746, "主機板", "#2F7A4A"], [874, "外殼", STEEL]] as const, hm = (f - th) / 20;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}><g opacity={0.35 + 0.65 * a0} transform={`translate(0,${Math.round(12 * (1 - a0))})`}>
    {/* 晶片框（上下開關在晶片內）：熱起轉淡橘 */}
    <rect x={160} y={70} width={186} height={236} rx={12} fill={heat > 0 ? WARM : "none"} fillOpacity={heat} stroke={heat > 0.5 ? HEAT : STEEL} strokeWidth={3} strokeDasharray="12 8" />
    <text x={176} y={296} style={zh(32, heat > 0.5 ? HEAT : STEEL, 900)}>晶片內</text>
    {/* 電池：長板＝正、短板＝負 */}
    <path d={`M${BX},${BP} L${BX},${TY} M${BX},${BN} L${BX},${GY} L${LX},${GY}`} {...ln} />
    <path d={`M${BX - 30},${BP} L${BX + 30},${BP}`} stroke={H.text} strokeWidth={6} /><path d={`M${BX - 15},${BN} L${BX + 15},${BN}`} stroke={H.text} strokeWidth={11} />
    <text x={88} y={270} style={zh(32, H.text, 900)}>電池</text>
    <text x={102} y={200} style={zh(32, H.text, 900)}>＋</text>
    {/* 電流方向小箭頭（電池＋往上、進電感前往右）：靜幀也看得出方向 */}
    <path d={`M${BX - 10},166 L${BX},152 L${BX + 10},166`} stroke={DAMBER} strokeWidth={5} fill="none" strokeLinejoin="round" />
    <path d={`M318,${TY - 10} L332,${TY} L318,${TY + 10}`} stroke={DAMBER} strokeWidth={5} fill="none" strokeLinejoin="round" />
    {hs}{ls}
    <path d={coil} stroke={lcC} strokeWidth={lcHi ? 7 : 5} fill="none" strokeLinejoin="round" />
    <circle cx={SWX} cy={TY} r={7} fill={H.text} /><circle cx={OX} cy={TY} r={6} fill={H.text} /><circle cx={OX} cy={GY} r={6} fill={H.text} /><circle cx={SWX} cy={GY} r={6} fill={H.text} />
    {/* 輸出電容 */}
    <path d={`M${OX},${TY} L${OX},214 M${OX},228 L${OX},${GY}`} {...ln} strokeWidth={3} />
    <path d={`M${OX - 28},214 L${OX + 28},214 M${OX - 28},228 L${OX + 28},228`} stroke={f >= tl ? CBLUE : H.text} strokeWidth={lcHi ? 8 : 6} />
    {/* 負載：處理器 */}
    <path d={`M${LX},${TY} L${LX},${LB0} M${LX},${LB1} L${LX},${GY}`} {...ln} />
    <rect x={532} y={LB0} width={100} height={LB1 - LB0} rx={6} fill={NAVY} stroke={f >= tk ? GREEN : H.text} strokeWidth={4} />
    <text x={LX} y={LB0 + 42} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>處理器</text>
    {/* 接地符號 */}
    <path d={`M412,${GY + 6} L448,${GY + 6} M419,${GY + 13} L441,${GY + 13} M426,${GY + 20} L434,${GY + 20} M430,${GY} L430,${GY + 6}`} stroke={H.text} strokeWidth={3} />
    {/* 元件名 */}
    <text x={222} y={176} textAnchor="middle" style={zh(32, topOn ? DAMBER : H.text, 900)}>上開關</text>
    <text x={278} y={238} textAnchor="end" style={zh(32, botOn ? DAMBER : H.text, 900)}>下開關</text>
    <text x={414} y={176} textAnchor="middle" style={zh(32, f >= tl ? DAMBER : H.text, 900)}>電感</text>
    <text x={462} y={290} textAnchor="end" style={zh(32, f >= tl ? CBLUE : H.text, 900)}>電容</text>
    {tri}
    {/* 右欄 */}
    <line x1={638} y1={CT} x2={638} y2={Hh - 12} stroke={STEEL} strokeWidth={2} opacity={0.6} />
    <text x={wx0} y={98} style={zh(32, H.text, 900)} opacity={on(f, tm, 8)}>切換點：一開一關</text>
    {sq}
    <g opacity={on(f, tl, 8)}>
      <text x={wx0} y={208} style={zh(32, H.text, 900)}>輸出</text>
      <path d={wv} stroke={outC} strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
    <g opacity={okA}>
      <path d="M736,192 L748,204 L770,180" stroke={GREEN} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x={780} y={208} style={zh(32, GREEN, 900)}>剛好又穩住</text>
    </g>
    {heat > 0 ? <g opacity={heat}>
      {hx.map(([x, t, c]) => <text key={t} x={x} y={318} style={zh(32, c, 900)}>{t}</text>)}
      {[[718, 742], [846, 870]].map(([a, b], i) => <g key={i}>
        <path d={`M${a},306 L${b - 8},306`} stroke={HEAT} strokeWidth={5} /><path d={`M${b - 12},296 L${b},306 L${b - 12},316`} stroke={HEAT} strokeWidth={5} fill="none" />
        <circle cx={a + ((hm * 30 + i * 15) % (b - a - 10))} cy={306} r={5} fill={HEAT} />
      </g>)}
    </g> : null}
    {dots}
  </g></Sv></Card>);
};

export const CD: Record<string, React.FC<P>> = { "tpw-cd-xpl": Xpl, "tpw-cd-buck": Buck };
