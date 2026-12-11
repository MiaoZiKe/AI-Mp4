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
      if (f < a - 1) return null;
      const cur = f >= a && f < e, col = cur ? DAMBER : H.text;
      return (<g key={key} opacity={on(f, a, 6)}>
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
const TY = 128, GY = 340, BX = 64, SWX = 290, OX = 500, LX = 570, LB0 = 176, LB1 = 236, BP = 200, BN = 222;
type Pt = [number, number];
const COMMON: Pt[] = [[SWX, TY], [LX, TY], [LX, GY]];
const RET_A: Pt[] = [[LX, GY], [BX, GY], [BX, BN], [BX, BP], [BX, TY], [SWX, TY]];   // 上開關導通：接地→電池－…電池＋→上開關→切換點
const RET_B: Pt[] = [[LX, GY], [SWX, GY], [SWX, TY]];                                  // 下開關導通：接地→下開關→切換點（續流）
const segLen = (pts: Pt[]) => pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
const along = (pts: Pt[], d: number): Pt => { const L = segLen(pts); let r = d, i = 0; while (i < L.length - 1 && r > L[i]) { r -= L[i]; i++; } const u = L[i] ? Math.min(1, r / L[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };
const Buck: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 380;
  const t0 = tAt(o, "on") ?? 0, tsw = Math.max(tAt(o, "sw") ?? 1e9, t0 + 6), tm = tAt(o, "mhz") ?? 1e9, th = tAt(o, "heat") ?? 1e9, tl = tAt(o, "lc") ?? 1e9, tk = tAt(o, "ok") ?? 1e9;
  const live = f >= tm, ph = live ? Math.floor((f - tm) / SLOT) % 2 : -1;   // 0＝上開關導通、1＝下開關導通（同時只開一個）
  const ln = { stroke: H.text, strokeWidth: 4, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const a0 = on(f, t0, 10), flash = f >= tsw && f < tsw + 30 ? 0.5 + 0.5 * Math.sin(((f - tsw) / 30) * Math.PI * 4) : 0;
  const lcHi = f >= tl && f < tl + 40 ? 1 : 0, heat = f >= th ? ease((f - th) / 16) : 0, okA = on(f, tk, 8);
  // 上開關（橫畫 MOSFET，≈56×34）：x 190–246
  const topOn = ph === 0, botOn = ph === 1;
  const hs = (<g>
    <path d={`M${BX},${TY} L190,${TY} L190,${TY - 14} M246,${TY - 14} L246,${TY} L${SWX},${TY}`} {...ln} />
    {topOn ? <path d={`M190,${TY - 14} L246,${TY - 14}`} stroke={AMBER} strokeWidth={8} strokeLinecap="round" /> : [190, 210, 230].map((x) => <path key={x} d={`M${x},${TY - 14} L${x + 14},${TY - 14}`} stroke={STEEL} strokeWidth={6} />)}
    <path d={`M192,${TY - 28} L244,${TY - 28} M218,${TY - 28} L218,${TY - 36}`} stroke={topOn ? AMBER : STEEL} strokeWidth={5} fill="none" />
    {flash > 0 ? <rect x={180} y={TY - 44} width={76} height={44} rx={8} fill="none" stroke={AMBER} strokeWidth={4} opacity={flash} /> : null}
  </g>);
  // 下開關（直畫 MOSFET，≈30×52）：切換點往下到接地，y 214–266
  const ls = (<g>
    <path d={`M${SWX},${TY} L${SWX},214 M${SWX},266 L${SWX},${GY}`} {...ln} />
    <path d={`M${SWX},214 L${SWX + 14},214 M${SWX + 14},266 L${SWX},266`} {...ln} strokeWidth={3} />
    {botOn ? <path d={`M${SWX + 14},214 L${SWX + 14},266`} stroke={AMBER} strokeWidth={8} strokeLinecap="round" /> : [214, 232, 250].map((y) => <path key={y} d={`M${SWX + 14},${y} L${SWX + 14},${y + 12}`} stroke={STEEL} strokeWidth={6} />)}
    <path d={`M${SWX + 26},218 L${SWX + 26},262 M${SWX + 26},240 L${SWX + 34},240`} stroke={botOn ? AMBER : STEEL} strokeWidth={5} fill="none" />
    {flash > 0 ? <rect x={SWX - 8} y={204} width={50} height={72} rx={8} fill="none" stroke={AMBER} strokeWidth={4} opacity={flash} /> : null}
  </g>);
  // 電感：4 圈各 32px（340–468），lc 起亮
  let coil = `M${SWX},${TY} L340,${TY}`; for (let j = 0; j < 4; j++) coil += ` A16,16 0 0 1 ${372 + j * 32},${TY}`; coil += ` L${LX},${TY}`;
  const lcC = f >= tl ? AMBER : H.text;
  // 電感電流三角波（lc 起，電感上方 y 74–102）：上開關導通上升、下開關導通下降（一直 >0＝方向不變）
  const tri = (() => { if (f < tl) return null; let d = ""; for (let x = 344; x <= 464; x += 4) { const tt = f - (464 - x) / 3 - tm, u = ((tt % (2 * SLOT)) + 2 * SLOT) % (2 * SLOT), v = u < SLOT ? u / SLOT : 1 - (u - SLOT) / SLOT; d += `${x === 344 ? "M" : " L"}${x},${Math.round((100 - 24 * v) * 10) / 10}`; } return <path d={d} stroke={DAMBER} strokeWidth={5} fill="none" opacity={on(f, tl, 8)} />; })();
  // 電流小點：以切換點為起點量距離（共用段＝切換點→電感→處理器→接地，換相不跳），間距 44、每幀 4px
  const dots: React.ReactNode[] = [];
  if (live) {
    const path = [...COMMON, ...(topOn ? RET_A : RET_B).slice(1)], tot = segLen(path).reduce((a, b) => a + b, 0), off = ((f - tm) * 4) % 44;
    for (let d = off; d < tot; d += 44) { const [x, y] = along(path, d);
      if ((x === LX && y > LB0 - 8 && y < LB1 + 8) || (x === BX && y > BP - 4 && y < BN + 4)) continue;
      dots.push(<circle key={d} cx={x} cy={y} r={9} fill={AMBER} stroke={DARK} strokeWidth={2} />); }
  }
  // 右欄波形（x 656–936）：切換點方波、輸出直線
  const wx0 = 656, wx1 = 936, sq = (() => { if (!live) return null; let d = ""; for (let x = wx0; x <= wx1; x += 2) { const tt = f - (wx1 - x) / 6 - tm, hi = tt >= 0 && Math.floor(tt / SLOT) % 2 === 0; d += `${x === wx0 ? "M" : " L"}${x},${hi ? 112 : 150}`; } return <path d={d} stroke={AMBER} strokeWidth={7} fill="none" strokeLinejoin="round" opacity={on(f, tm, 8)} />; })();
  let wv = ""; for (let x = wx0; x <= wx1; x += 6) wv += `${x === wx0 ? "M" : " L"}${x},${Math.round((236 + 1.2 * Math.sin(((x - wx0) / 36) * 2 * Math.PI - (f - tl) * 0.5)) * 10) / 10}`;
  const outC = f >= tk ? GREEN : CBLUE;
  // 熱：晶片框淡橘＋右下 晶片→主機板→外殼
  const hx = [[650, "晶片", HEAT], [746, "主機板", "#2F7A4A"], [874, "外殼", STEEL]] as const, hm = (f - th) / 20;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}><g opacity={0.35 + 0.65 * a0}>
    {/* 晶片框（上下開關在晶片內）：熱起轉淡橘 */}
    <rect x={164} y={76} width={170} height={230} rx={12} fill={heat > 0 ? WARM : "none"} fillOpacity={heat} stroke={heat > 0.5 ? HEAT : STEEL} strokeWidth={3} strokeDasharray="12 8" />
    <text x={176} y={296} style={zh(32, heat > 0.5 ? HEAT : STEEL, 900)}>晶片內</text>
    {/* 電池：長板＝正、短板＝負 */}
    <path d={`M${BX},${BP} L${BX},${TY} M${BX},${BN} L${BX},${GY} L${LX},${GY}`} {...ln} />
    <path d={`M${BX - 30},${BP} L${BX + 30},${BP}`} stroke={H.text} strokeWidth={6} /><path d={`M${BX - 15},${BN} L${BX + 15},${BN}`} stroke={H.text} strokeWidth={11} />
    <text x={88} y={270} style={zh(32, H.text, 900)}>電池</text>
    {hs}{ls}
    <path d={coil} stroke={lcC} strokeWidth={lcHi ? 7 : 5} fill="none" strokeLinejoin="round" />
    <circle cx={SWX} cy={TY} r={7} fill={H.text} /><circle cx={OX} cy={TY} r={6} fill={H.text} /><circle cx={OX} cy={GY} r={6} fill={H.text} /><circle cx={SWX} cy={GY} r={6} fill={H.text} />
    {/* 輸出電容 */}
    <path d={`M${OX},${TY} L${OX},214 M${OX},228 L${OX},${GY}`} {...ln} strokeWidth={3} />
    <path d={`M${OX - 20},214 L${OX + 20},214 M${OX - 20},228 L${OX + 20},228`} stroke={f >= tl ? CBLUE : H.text} strokeWidth={lcHi ? 8 : 6} />
    {/* 負載：處理器 */}
    <path d={`M${LX},${TY} L${LX},${LB0} M${LX},${LB1} L${LX},${GY}`} {...ln} />
    <rect x={516} y={LB0} width={108} height={LB1 - LB0} rx={6} fill={NAVY} stroke={f >= tk ? GREEN : H.text} strokeWidth={4} />
    <text x={LX} y={LB0 + 42} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>處理器</text>
    {/* 接地符號 */}
    <path d={`M412,${GY + 8} L448,${GY + 8} M419,${GY + 16} L441,${GY + 16} M426,${GY + 24} L434,${GY + 24} M430,${GY} L430,${GY + 8}`} stroke={H.text} strokeWidth={3} />
    {/* 元件名 */}
    <text x={218} y={176} textAnchor="middle" style={zh(32, topOn ? DAMBER : H.text, 900)}>上開關</text>
    <text x={278} y={250} textAnchor="end" style={zh(32, botOn ? DAMBER : H.text, 900)}>下開關</text>
    <text x={404} y={176} textAnchor="middle" style={zh(32, f >= tl ? DAMBER : H.text, 900)}>電感</text>
    <text x={474} y={290} textAnchor="end" style={zh(32, f >= tl ? CBLUE : H.text, 900)}>電容</text>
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
      {hx.map(([x, t, c]) => <text key={t} x={x} y={334} style={zh(32, c, 900)}>{t}</text>)}
      {[[718, 742], [846, 870]].map(([a, b], i) => <g key={i}>
        <path d={`M${a},322 L${b - 8},322`} stroke={HEAT} strokeWidth={5} /><path d={`M${b - 12},312 L${b},322 L${b - 12},332`} stroke={HEAT} strokeWidth={5} fill="none" />
        <circle cx={a + ((hm * 30 + i * 15) % (b - a - 10))} cy={322} r={5} fill={HEAT} />
      </g>)}
    </g> : null}
    {dots}
  </g></Sv></Card>);
};

export const CD: Record<string, React.FC<P>> = { "tpw-cd-xpl": Xpl, "tpw-cd-buck": Buck };
