// 2026/12/11 tech-ic-massprod：IC 上游第 9 集「放行量產、設計服務統包」的 2D 示意卡（overlay section 的 kind 以 "mp-" 開頭，Hud.tsx 轉過來）。
// 只有 s7 公司卡放官方 LOGO（Brand.tsx：guc、alchip；念到才亮外框，LOGO 全程不透明、不淡化）；不放台積電、不放良率／奈米／持股數字；字級 ≥32px。
import React from "react";
import { H } from "./hudSkin";
import { Card, Sv as Sv0, Lbl, Pill, Arr, Check, Factory, on, grow, al, T, CT, zh, BLUE, RED, GREEN, STEEL, DARK, NAVY, PAPER } from "./HudIcTp";
import { LogoSvg, logoW } from "./Brand";
import type { Model3D, Overlay3D, State3D } from "./engine";

// 卡片 300px：內容區（CT 以下）等比縮到原設計 330px 的高度裡（同 HudIcBu）
const BASE_H = 330;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => {
  const s = Math.min(1, (Hh - CT) / (BASE_H - CT)), cx = W / 2;
  return <Sv0 W={W} Hh={Hh}><g transform={`translate(${cx} ${CT}) scale(${s}) translate(${-cx} ${-CT})`}>{children}</g></Sv0>;
};
type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const GOLD = "#E8B73A", VIO = "#8E6BFF", SI = "#56627A";
const Chip: React.FC<{ x: number; y: number; w?: number; a?: number; txt?: boolean }> = ({ x, y, w = 90, a = 1, txt = true }) => (<g opacity={a}>
  <rect x={x} y={y} width={w} height={w} fill={NAVY} stroke={DARK} strokeWidth={3} />
  {[0, 1, 2, 3].map((i) => <g key={i}><rect x={x + 14 + i * ((w - 36) / 3)} y={y - 12} width={8} height={12} fill={GOLD} /><rect x={x + 14 + i * ((w - 36) / 3)} y={y + w} width={8} height={12} fill={GOLD} /></g>)}
  {txt ? <text x={x + w / 2} y={y + w / 2 + 14} textAnchor="middle" style={zh(40, "#FFFFFF", 900)}>A1</text> : <circle cx={x + 10} cy={y + 10} r={4} fill="#FFFFFF" />}</g>);
// 晶圓：圓＋晶粒格（n 一列），lit＝已印格數（由左上往右下）
const Wafer: React.FC<{ cx: number; cy: number; r: number; a?: number; lit?: number; grid?: number }> = ({ cx, cy, r, a = 1, lit = 0, grid = 1 }) => {
  const st = r / 4, cells: [number, number][] = [];
  for (let j = -4; j < 4; j++) for (let i = -4; i < 4; i++) { const x = (i + 0.5) * st, y = (j + 0.5) * st; if (Math.hypot(Math.abs(x) + st / 2, Math.abs(y) + st / 2) <= r * 0.98) cells.push([x, y]); }
  return (<g opacity={a}><circle cx={cx} cy={cy} r={r} fill={SI} stroke={DARK} strokeWidth={3} />
    {cells.map(([x, y], i) => <rect key={i} x={cx + x - st * 0.42} y={cy + y - st * 0.42} width={st * 0.84} height={st * 0.84} fill={i < lit ? VIO : "#8796B4"} opacity={i < cells.length * grid ? 1 : 0} />)}
    <rect x={cx - 5} y={cy + r - 8} width={10} height={10} fill={DARK} /></g>);
};
const Doc: React.FC<{ x: number; y: number; a?: number; s?: number }> = ({ x, y, a = 1, s = 1 }) => (<g opacity={a} transform={`translate(${x},${y}) scale(${s})`}>
  <rect width={70} height={88} fill={PAPER} stroke={DARK} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <line key={i} x1={12} x2={58} y1={18 + i * 15} y2={18 + i * 15} stroke={STEEL} strokeWidth={3} />)}
  <circle cx={50} cy={72} r={10} fill="none" stroke="#D9482B" strokeWidth={4} /></g>);
const Mask: React.FC<{ x: number; y: number; a?: number }> = ({ x, y, a = 1 }) => (<g opacity={a}>
  <rect x={x} y={y} width={110} height={110} fill="#DDEFF3" stroke={DARK} strokeWidth={3} /><rect x={x + 14} y={y + 14} width={82} height={82} fill="none" stroke="#3B4250" strokeWidth={5} />
  <path d={`M${x + 28},${y + 40} H${x + 82} M${x + 28},${y + 58} H${x + 70} M${x + 28},${y + 76} H${x + 86} M${x + 55},${y + 26} V${y + 90}`} stroke="#3B4250" strokeWidth={6} /></g>);

const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pv = on(f, T(o, "prev")), ps = on(f, T(o, "pass")), ms = grow(f, T(o, "mass"), 30);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={90} y={CT + 40} w={120} a={al(pv)} /><Check x={226} y={CT + 40} a={ps} />
    <Lbl x={150} y={CT + 246} t="上一集：過關" a={pv} anchor="middle" />
    <Arr x1={300} y={CT + 100} x2={420} c={STEEL} w={6} />
    <Wafer cx={540} cy={CT + 105} r={100} a={al(ps)} grid={0.25 + 0.75 * ms} />
    <Lbl x={540} y={CT + 246} t="一片上面滿滿晶片" a={ms} anchor="middle" />
    <Pill x={690} y={CT + 70} w={230} t="大量生產？" a={ms} px={38} />
  </Sv></Card>);
};
const Print: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, od = on(f, T(o, "order")), fly = grow(f, T(o, "order"), 26), mk = on(f, T(o, "mask")), bt = on(f, T(o, "batch")), pp = on(f, T(o, "paper")), fm = on(f, T(o, "film"));
  const nb = Math.min(3, Math.floor(Math.max(0, f - T(o, "batch")) / 12) + (bt > 0.01 ? 1 : 0));
  const roll = (f * 9) % 360, sheet = ((f - T(o, "paper")) / 18) % 1;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {/* ① 下單：晶片公司 → 訂單飛到 → 晶圓廠 */}
    <g opacity={0.55 + 0.45 * od}><rect x={30} y={CT + 70} width={90} height={110} fill="#E9F1FF" stroke={DARK} strokeWidth={3} /><Chip x={50} y={CT + 104} w={50} txt={false} /></g>
    <Lbl x={75} y={CT + 246} t="晶片公司" a={od} anchor="middle" />
    <Doc x={130 + 120 * fly} y={CT + 30 - 20 * Math.sin(Math.PI * fly)} a={od > 0.01 ? 1 : 0.35} s={0.8} />
    <Factory x={210} y={CT + 50} a={0.55 + 0.45 * od} lit={fly > 0.98} />
    <Lbl x={290} y={CT + 246} t="晶圓廠" a={od} anchor="middle" />
    {/* ② 同一套光罩 → ③ 一批接一批印在晶圓上 */}
    <Mask x={410} y={CT + 40} a={al(mk)} />
    <Lbl x={465} y={CT + 246} t="同一套光罩" a={mk} anchor="middle" />
    <Arr x1={530} y={CT + 95} x2={580} c={VIO} w={6} />
    {[0, 1, 2].map((i) => <Wafer key={i} cx={640 + i * 14} cy={CT + 120 - i * 26} r={52} a={i < nb ? 1 : 0.18} lit={i < nb ? 40 : 0} />)}
    <Lbl x={668} y={CT + 246} t="一批接一批" a={bt} anchor="middle" />
    {/* ④ 像印報紙：兩支滾筒、同一張底片一直印出紙 */}
    <g opacity={al(pp)}>
      {[0, 1].map((i) => <g key={i} transform={`translate(${800},${CT + 52 + i * 70}) rotate(${i ? -roll : roll})`}><circle r={30} fill={STEEL} stroke={DARK} strokeWidth={3} /><line x1={-26} x2={26} y1={0} y2={0} stroke={DARK} strokeWidth={4} /></g>)}
      {pp > 0.5 ? [0, 1].map((i) => { const u = (sheet + i * 0.5) % 1; return <g key={i} opacity={u < 0.85 ? 1 : (1 - u) / 0.15}><rect x={840 + u * 60} y={CT + 70} width={52} height={36} fill={PAPER} stroke={DARK} strokeWidth={2} /><line x1={846 + u * 60} x2={884 + u * 60} y1={CT + 82} y2={CT + 82} stroke={DARK} strokeWidth={3} /><line x1={846 + u * 60} x2={878 + u * 60} y1={CT + 94} y2={CT + 94} stroke={DARK} strokeWidth={3} /></g>; }) : null}
    </g>
    <Lbl x={850} y={CT + 246} t="像印報紙" a={pp} anchor="middle" />
    <Pill x={746} y={CT + 150} w={200} t="同一張底片" a={fm} px={32} />
  </Sv></Card>);
};
// s7 公司卡：兩家官方 LOGO（全程不透明），念到才亮外框；下方「投片 → 量產」進度條一路走完
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, g = f >= T(o, "guc") ? 1 : 0, a2 = f >= T(o, "alc") ? 1 : 0, tp = on(f, T(o, "tape")), mp = grow(f, T(o, "tape"), Math.max(30, T(o, "mp") - T(o, "tape") + 24));
  const cur = f >= T(o, "tape") ? "" : f >= T(o, "alc") ? "alchip" : f >= T(o, "guc") ? "guc" : "";   // 念到哪家強調哪家（外框＋底色），另一家底色淡；LOGO 本身念到才出現、出現後全程 100% 不透明、不改色
  const box = (x: number, id: string, lit: number, nm: string, note: string, lh: number) => (<g key={id}>
    <rect x={x} y={CT + 14} width={300} height={120} fill={cur && cur !== id ? "#EEF1F5" : "#FFFFFF"} stroke={cur === id ? H.amber : "#9AA3B2"} strokeWidth={cur === id ? 6 : 1.5} />
    {lit > 0 ? <rect x={x + 14} y={CT + 26} width={272} height={96} fill="#FFFFFF" /> : null}
    {lit > 0 ? <LogoSvg id={id} x={x + (300 - logoW(id, lh)) / 2} y={CT + 74 - lh / 2} h={lh} /> : null}
    <text x={x + 150} y={CT + 178} textAnchor="middle" style={zh(34, H.text, 900)} opacity={al(lit)}>{nm}</text>
    <text x={x + 150} y={CT + 216} textAnchor="middle" style={zh(22, H.text, 700)} opacity={al(lit)}>{note}</text></g>);
  const steps = ["投片", "試產", "量產"], bx = 716, bw = 196;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {box(30, "guc", g, "創意電子", "一站式晶片開發", 64)}{box(350, "alchip", a2, "世芯", "晶片設計與量產服務", 90)}
    <g opacity={al(tp)}>
      {steps.map((t, i) => <text key={t} x={bx + i * (bw / 2)} y={CT + 44} textAnchor="middle" style={zh(32, H.text, 900)}>{t}</text>)}
      <rect x={bx} y={CT + 112} width={bw} height={16} fill="#E2E8F0" stroke={DARK} strokeWidth={2} /><rect x={bx} y={CT + 112} width={bw * mp} height={16} fill={BLUE} />
      {steps.map((t, i) => <circle key={t} cx={bx + i * (bw / 2)} cy={CT + 120} r={18} fill={mp >= i / 2 - 0.001 && tp > 0.5 ? GREEN : "#C9D2DE"} stroke={DARK} strokeWidth={3} />)}
    </g>
    <Lbl x={bx + bw / 2} y={CT + 246} t="替客戶一路管到量產" a={tp} anchor="middle" />
  </Sv></Card>);
};
// s5／s6：晶片九關流程長條（對 IC-2～IC-9 各集）。s5：念「走完全程」小點跑完九關；「規格」「藍圖」前兩關亮客戶藍、後段灰
const STG = ["規格", "藍圖", "驗證", "排電路", "驗收", "投片", "點亮除錯", "量產"], STG_EP = [2, 3, 4, 5, 6, 7, 8, 9];   // 八關＝IC-2～IC-9（量產是最後一關；出貨在 s4 已講）
const SGX = (i: number) => 14 + i * 117, SGW = 108, SGH = 76, SGY = CT + 46;
const Stage: React.FC<{ i: number; lit: number; c: string; x?: number; y?: number; sc?: number; op?: number }> = ({ i, lit, c, x = SGX(i), y = SGY, sc = 1, op = 1 }) => (
  <g opacity={op} transform={`translate(${x + SGW / 2},${y + SGH / 2}) scale(${sc}) translate(${-(x + SGW / 2)},${-(y + SGH / 2)})`}>
    <rect x={x} y={y} width={SGW} height={SGH} rx={10} fill={lit > 0.5 ? c : "#E2E8F0"} stroke={lit > 0.5 ? DARK : "#9AA3B2"} strokeWidth={lit > 0.5 ? 3 : 2} />
    {(STG[i].length > 3 ? [STG[i].slice(0, 2), STG[i].slice(2)] : [STG[i]]).map((t, j, a) => <text key={j} x={x + SGW / 2} y={y + (a.length > 1 ? 34 + j * 32 : 48)} textAnchor="middle" style={zh(28, lit > 0.5 ? "#FFFFFF" : H.text, 900)}>{t}</text>)}</g>);
const Flow: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nt = on(f, T(o, "not")), run_ = grow(f, T(o, "all"), 36), ra = on(f, T(o, "all")) * (1 - on(f, T(o, "spec"), 8)), s0 = on(f, T(o, "spec")), s1 = on(f, T(o, "blue"));
  const rx = SGX(0) + SGW / 2 + (SGX(7) - SGX(0)) * run_;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <line x1={SGX(0) + 20} x2={SGX(7) + SGW - 20} y1={SGY + SGH / 2} y2={SGY + SGH / 2} stroke="#9AA3B2" strokeWidth={4} />
    {STG.map((_, i) => <Stage key={i} i={i} lit={i === 0 ? s0 : i === 1 ? s1 : 0} c={BLUE} />)}
    {STG.map((_, i) => <text key={`e${i}`} x={SGX(i) + SGW / 2} y={SGY + SGH + 30} textAnchor="middle" style={zh(22, H.text, 700)} opacity={al(nt)}>{`${i + 1}.IC${STG_EP[i]}`}</text>)}
    {ra > 0.02 ? <g opacity={ra}><line x1={SGX(0) + SGW / 2} x2={rx} y1={SGY + 128} y2={SGY + 128} stroke={H.amber} strokeWidth={6} /><circle cx={rx} cy={SGY + 128} r={12} fill={H.amber} stroke={DARK} strokeWidth={2} /></g> : null}
    <g opacity={s0}><path d={`M${SGX(0)},${SGY + 150} L${SGX(0)},${SGY + 160} L${SGX(1) + SGW},${SGY + 160} L${SGX(1) + SGW},${SGY + 150}`} fill="none" stroke={BLUE} strokeWidth={4} /></g>
    <Lbl x={SGX(0)} y={CT + 252} t="前段：客戶自己做" a={s0} c={BLUE} />
    <Lbl x={SGX(5)} y={CT + 252} t="後段：交給誰？" a={s1} c={STEEL} />
  </Sv></Card>);
};
// s6：後段七關依念到的詞一個個收進紙箱 →「整包」封箱、蓋「統包」章 →「設計服務公司」整箱交棒 →「統包」房子小卡（屋主只開需求、統包顧到交屋）
const Turn: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, tL = T(o, "layout"), tT = T(o, "tape"), tP = T(o, "pack"), tS = T(o, "svc"), hs = on(f, T(o, "turn"));
  const when = [0, 0, -1, tL, tL + 8, tT, tT + 8, tT + 16];   // 驗證（i=2）不收：接手起點依客戶而定
  const BX = 230, BY = CT + 176, BW = 170, slide = grow(f, tS, 12), bx = BX + 180 * slide, bo = 1 - on(f, tS + 4, 6);
  const shut = on(f, tP, 6), stp = on(f, tP + 8, 6), sv = on(f, tS - 6), lit = on(f, tL);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <line x1={SGX(0) + 20} x2={SGX(7) + SGW - 20} y1={SGY + SGH / 2} y2={SGY + SGH / 2} stroke="#9AA3B2" strokeWidth={4} />
    {STG.map((_, i) => { if (i < 2) return <Stage key={i} i={i} lit={1} c={BLUE} />; if (i === 2) return <Stage key={i} i={i} lit={0} c={STEEL} />;
      const g = grow(f, when[i], 14); if (g >= 0.999) return null;
      const tx = SGX(i) + (bx + BW / 2 - SGW / 2 - SGX(i)) * g, ty = SGY + (BY + 4 - SGY) * g;
      return <Stage key={i} i={i} lit={lit} c={H.amber} x={tx} y={ty} sc={1 - 0.55 * g} />; })}
    <text x={14} y={CT + 30} textAnchor="start" style={zh(22, H.text, 700)} opacity={al(lit)}>接手起點依客戶而定（示意）</text>
    <g opacity={al(1)}><rect x={20} y={CT + 176} width={170} height={70} rx={10} fill="#E9F1FF" stroke={BLUE} strokeWidth={3} />
      <text x={105} y={CT + 220} textAnchor="middle" style={zh(26, BLUE, 900)}>客戶</text></g>
    <g opacity={bo}>
      <rect x={bx} y={BY} width={BW} height={70} fill="#C8965A" stroke={DARK} strokeWidth={3} />
      {shut < 0.5 ? <g stroke={DARK} strokeWidth={3} fill="#D9AE76"><path d={`M${bx},${BY} L${bx - 30},${BY - 26} L${bx + 50},${BY - 26} L${bx + 70},${BY} Z`} /><path d={`M${bx + BW},${BY} L${bx + BW + 30},${BY - 26} L${bx + BW - 50},${BY - 26} L${bx + BW - 70},${BY} Z`} /></g>
        : <rect x={bx} y={BY - 10} width={BW} height={12} fill="#9C6B36" stroke={DARK} strokeWidth={2} />}
      {stp > 0.02 ? <g transform={`translate(${bx + BW / 2},${BY + 36}) rotate(-10) scale(${1.6 - 0.6 * stp})`} opacity={stp}><rect x={-56} y={-24} width={112} height={48} rx={8} fill="none" stroke={RED} strokeWidth={5} />
        <text x={0} y={13} textAnchor="middle" style={zh(32, RED, 900)}>統包</text></g> : null}
    </g>
    <g opacity={sv}><rect x={500} y={CT + 160} width={170} height={100} rx={10} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} />
      <text x={585} y={CT + 202} textAnchor="middle" style={zh(24, H.text, 900)}>設計服務</text><text x={585} y={CT + 238} textAnchor="middle" style={zh(24, H.text, 900)}>公司</text></g>
    <g opacity={hs}><rect x={676} y={CT + 150} width={270} height={110} rx={12} fill="#FFFFFF" stroke={H.amber} strokeWidth={4} />
      <path d={`M686,${CT + 200} L710,${CT + 176} L734,${CT + 200} Z`} fill={RED} stroke={DARK} strokeWidth={2} /><rect x={692} y={CT + 200} width={36} height={34} fill="#F6E7C8" stroke={DARK} strokeWidth={2} />
      <text x={744} y={CT + 196} textAnchor="start" style={zh(24, H.text, 800)}>屋主開需求</text><text x={744} y={CT + 236} textAnchor="start" style={zh(24, H.text, 800)}>統包顧到交屋</text></g>
  </Sv></Card>);
};
// s8：每種晶片做的事都不一樣（手機、汽車、AI 伺服器三種晶片）→「手機裡那顆」框起來 →「憑什麼」大問號彈跳
const Q: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, d = on(f, T(o, "diff")), ph = on(f, T(o, "phone")), wy = on(f, T(o, "why"));
  const bq = wy > 0.01 ? 1 + 0.15 * Math.max(0, Math.sin(((f - T(o, "why")) / 24) * Math.PI * 2)) * Math.exp(-(f - T(o, "why")) / 50) : 1;
  const chip = (cx: number, nm: string, hl: number) => (<g key={nm} opacity={al(d)}>
    {hl > 0.02 ? <rect x={cx - 110} y={CT + 6} width={220} height={208} rx={14} fill="#FFF4DC" stroke={H.amber} strokeWidth={5} opacity={hl} /> : null}
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={cx - 36 + i * 22} y={CT + 26} width={8} height={14} fill={GOLD} /><rect x={cx - 36 + i * 22} y={CT + 130} width={8} height={14} fill={GOLD} /></g>)}
    <rect x={cx - 50} y={CT + 40} width={100} height={90} rx={6} fill={NAVY} stroke={DARK} strokeWidth={3} /><rect x={cx - 26} y={CT + 62} width={52} height={46} fill={hl > 0.5 ? H.amber : "#56627A"} />
    <text x={cx} y={CT + 192} textAnchor="middle" style={zh(30, H.text, 900)}>{nm}</text></g>);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {chip(160, "手機", ph)}{chip(476, "汽車", 0)}{chip(792, "AI 伺服器", 0)}
    {wy > 0.01 ? <text x={322} y={CT + 140} textAnchor="middle" style={zh(84, H.amber, 900)} opacity={wy} transform={`translate(322,${CT + 110}) scale(${bq}) translate(-322,${-(CT + 110)})`}>？</text> : null}
    <Lbl x={476} y={CT + 252} t="每種晶片做的事都不一樣" a={d} anchor="middle" />
  </Sv></Card>);
};
const Chat: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw")), sd = on(f, T(o, "send")), nx = on(f, T(o, "next")), br = on(f, T(o, "brain"));
  const bounce = kw > 0.01 ? 1 + 0.08 * Math.max(0, Math.sin(((f - T(o, "kw")) / 30) * Math.PI * 2)) * Math.exp(-(f - T(o, "kw")) / 60) : 1;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)} transform={`translate(190,${CT + 90}) scale(${bounce}) translate(-190,${-(CT + 90)})`}>
      <rect x={40} y={CT + 20} width={300} height={140} rx={24} fill="#FFF4DC" stroke={H.amber} strokeWidth={5} /><path d={`M90,${CT + 160} L80,${CT + 200} L130,${CT + 160} Z`} fill="#FFF4DC" stroke={H.amber} strokeWidth={5} />
      <text x={190} y={CT + 112} textAnchor="middle" style={zh(52, H.text, 900)}>「統包」</text></g>
    <Lbl x={190} y={CT + 246} t="留言關鍵字" a={kw} anchor="middle" />
    <Doc x={400} y={CT + 40} a={al(sd)} s={1.4} /><Lbl x={450} y={CT + 246} t="完整解說" a={sd} anchor="middle" />
    <g opacity={al(nx)}><rect x={640} y={CT + 6} width={110} height={196} rx={18} fill={NAVY} stroke={DARK} strokeWidth={4} /><rect x={652} y={CT + 26} width={86} height={150} fill="#1D2433" />
      <rect x={673} y={CT + 78} width={44} height={44} fill={br > 0.5 ? GOLD : STEEL} stroke="#FFFFFF" strokeWidth={2} /><text x={790} y={CT + 120} style={zh(76, H.amber, 900)} opacity={al(br)}>？</text></g>
    <Lbl x={760} y={CT + 246} t="下一集：手機的大腦" a={nx} anchor="middle" />
  </Sv></Card>);
};
// s3：左＝射頻電路簡圖（射頻電源 → 匹配器 → 線圈（電感符號）→ 電漿 → 下電極 → 接地 → 回電源，閉合迴路，電流點沿同一方向跑）；
//     中＝產線迴圈（曝光→蝕刻→清洗，點沿迴圈跑，計數燈一趟亮一顆）；右＝光／電漿／水，念到才亮
// r3：射頻簡圖往左放寬（電源旁標「射頻電源 RF generator」）；中間＝抽氣泵小圖示（Vacuum pump）＋計數燈；右＝光／電漿／水
const Fab: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, et = on(f, T(o, "etch")), tr = on(f, T(o, "trip")), li = on(f, T(o, "light")), pl = on(f, T(o, "plasma")), wa = on(f, T(o, "water"));
  // 閉合迴路＝電源上端 → 匹配器 → 線圈 → 上電極 ⋯（穿過電漿：只畫虛線＋離子點，兩板間沒有導線）⋯ 下電極 → 接地 → 電源下端
  const EX = 418;   // r3 建議：電漿框右移，「RF generator」與電漿框多留空
  const A_: [number, number][] = [[70, CT + 92], [70, CT + 30], [EX, CT + 30], [EX, CT + 66]];
  const C_: [number, number][] = [[EX, CT + 168], [EX, CT + 196], [70, CT + 196], [70, CT + 148]];
  const len = (pp: [number, number][]) => pp.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pp[i][0], p[1] - pp[i][1]), 0);
  const along = (pp: [number, number][], u: number): [number, number] => { let d = u * len(pp); for (let i = 1; i < pp.length; i++) { const L = Math.hypot(pp[i][0] - pp[i - 1][0], pp[i][1] - pp[i - 1][1]); if (d <= L) { const q = d / L; return [pp[i - 1][0] + (pp[i][0] - pp[i - 1][0]) * q, pp[i - 1][1] + (pp[i][1] - pp[i - 1][1]) * q]; } d -= L; } return pp[pp.length - 1]; };
  const LA = len(A_), LB = 94, LC = len(C_), TOT = LA + LB + LC;
  const ph = (f * 0.012) % 1, rf = on(f, T(o, "etch") - 40);
  const dot = (u: number) => { const d = (((u % 1) + 1) % 1) * TOT; if (d < LA) return { p: along(A_, d / LA), ion: false }; if (d < LA + LB) return { p: [EX, CT + 72 + (d - LA)] as [number, number], ion: true }; return { p: along(C_, (d - LA - LB) / LC), ion: false }; };
  const cnt = Math.max(0, Math.min(6, Math.floor((f - T(o, "expo") + 30) / 22)));
  const rot = (f * 9) % 360, PV = "#9B6BFF";
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(et)}>
      <polyline points={A_.map((p) => p.join(",")).join(" ")} fill="none" stroke={DARK} strokeWidth={4} />
      <polyline points={C_.map((p) => p.join(",")).join(" ")} fill="none" stroke={DARK} strokeWidth={4} />
      <circle cx={70} cy={CT + 120} r={28} fill="#FFFFFF" stroke={DARK} strokeWidth={4} /><path d={`M53,${CT + 120} q8,-15 17,0 t17,0`} fill="none" stroke={DARK} strokeWidth={4} />
      <rect x={200} y={CT + 18} width={64} height={24} fill="#FFFFFF" stroke={DARK} strokeWidth={3} /><path d={`M208,${CT + 36} l10,-12 l10,12 l10,-12 l10,12 l10,-12`} fill="none" stroke={DARK} strokeWidth={2} />
      <path d={`M300,${CT + 30} ${[0, 1, 2, 3].map(() => `a10,10 0 0 1 20,0`).join(" ")}`} fill="#FFFFFF" stroke={GOLD} strokeWidth={5} />
      <rect x={344} y={CT + 70} width={148} height={98} fill={PV} opacity={0.15 + 0.3 * pl} />
      <line x1={352} x2={484} y1={CT + 68} y2={CT + 68} stroke={GOLD} strokeWidth={6} /><line x1={352} x2={484} y1={CT + 168} y2={CT + 168} stroke={DARK} strokeWidth={6} />
      <line x1={EX} x2={EX} y1={CT + 74} y2={CT + 162} stroke={PV} strokeWidth={3} strokeDasharray="6 6" />
      <g stroke={DARK} strokeWidth={4}><line x1={70} x2={70} y1={CT + 196} y2={CT + 206} /><line x1={52} x2={88} y1={CT + 206} y2={CT + 206} /><line x1={58} x2={82} y1={CT + 214} y2={CT + 214} /><line x1={64} x2={76} y1={CT + 222} y2={CT + 222} /></g>
      {rf > 0.5 ? [0, 0.2, 0.4, 0.6, 0.8].map((d, i) => { const q = dot(ph + d); return <circle key={i} cx={q.p[0]} cy={q.p[1]} r={q.ion ? 6 : 8} fill={q.ion ? PV : H.amber} stroke={DARK} strokeWidth={2} />; }) : null}
    </g>
    <text x={232} y={CT + 80} textAnchor="middle" style={zh(32, H.text, 900)} opacity={al(et)}>匹配器</text>
    <text x={110} y={CT + 122} textAnchor="start" style={zh(32, H.text, 900)} opacity={al(et)}>射頻電源</text>
    <text x={110} y={CT + 160} textAnchor="start" style={zh(32, STEEL, 800)} opacity={al(et)}>RF generator</text>
    <text x={376} y={CT + 126} textAnchor="middle" style={zh(32, PV, 900)} opacity={al(et)}>電漿</text>
    <text x={20} y={CT + 252} textAnchor="start" style={zh(32, STEEL, 800)} opacity={al(et)}>示意：實際為高頻交流</text>
    {/* 抽氣泵小圖示（3D 不另放名牌） */}
    <g opacity={al(et)}><circle cx={540} cy={CT + 56} r={34} fill="#FFFFFF" stroke={DARK} strokeWidth={4} />
      <g transform={`translate(540,${CT + 56}) rotate(${rot})`}>{[0, 120, 240].map((a) => <path key={a} d="M0,0 L24,-8 L24,8 Z" fill={STEEL} transform={`rotate(${a})`} />)}</g></g>
    <text x={600} y={CT + 56} textAnchor="start" style={zh(32, H.text, 900)} opacity={al(et)}>抽氣泵</text>
    <text x={500} y={CT + 128} textAnchor="start" style={zh(32, STEEL, 800)} opacity={al(et)}>Vacuum pump</text>
    {/* 來回跑很多趟：計數燈 */}
    <g opacity={al(tr)}>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={520 + i * 32} cy={CT + 190} r={11} fill={i < cnt ? GREEN : "#C9D2DE"} stroke={DARK} strokeWidth={2} />)}</g>
    <Lbl x={600} y={CT + 252} t="來回跑很多趟" a={tr} anchor="middle" />
    <Pill x={750} y={CT + 6} w={180} t="光" a={li} px={36} />
    <Pill x={750} y={CT + 82} w={180} t="電漿" a={pl} px={36} />
    <Pill x={750} y={CT + 158} w={180} t="水" a={wa} px={36} />
  </Sv></Card>);
};
// s4：切割→封裝（一句帶過）
const Dice: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, d = on(f, T(o, "dice")), cut = grow(f, T(o, "dice"), 20), pk = on(f, T(o, "pkg")), sep = grow(f, T(o, "dice") + 12, 18);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Wafer cx={140} cy={CT + 105} r={95} a={1} />
    {[-2, -1, 0, 1, 2].map((i) => <g key={i} opacity={cut}><line x1={140 + i * 24 - 2} x2={140 + i * 24 - 2} y1={CT + 10} y2={CT + 200} stroke={RED} strokeWidth={3} /><line x1={45} x2={235} y1={CT + 105 + i * 24 - 2} y2={CT + 105 + i * 24 - 2} stroke={RED} strokeWidth={3} /></g>)}
    <Lbl x={140} y={CT + 246} t="切割" a={d} anchor="middle" />
    <Arr x1={260} y={CT + 105} x2={340} c={STEEL} w={6} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={360 + (i % 2) * (60 + 20 * sep)} y={CT + 50 + Math.floor(i / 2) * (60 + 20 * sep)} width={52} height={52} fill="#8796B4" stroke={DARK} strokeWidth={2} opacity={al(d)} />)}
    <Lbl x={430} y={CT + 246} t="一顆顆晶粒" a={d} anchor="middle" />
    <Arr x1={540} y={CT + 105} x2={620} c={STEEL} w={6} />
    {/* 封裝成一顆（側視）：黑色封膠＋綠色基板＋底部一排錫球（與 IC-8 A1 同款球腳封裝） */}
    <g opacity={al(pk)}><rect x={650} y={CT + 62} width={130} height={56} fill={NAVY} stroke={DARK} strokeWidth={3} />
      <rect x={642} y={CT + 118} width={146} height={16} fill="#2F7A4A" stroke={DARK} strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={658 + i * 19} cy={CT + 144} r={8} fill="#C9CED6" stroke={DARK} strokeWidth={2} />)}
      <circle cx={666} cy={CT + 78} r={6} fill="#FFFFFF" /></g>
    <Lbl x={715} y={CT + 246} t="封裝成一顆" a={pk} anchor="middle" />
  </Sv></Card>);
};
// s4：測試電路圖（電源→探針→焊墊→晶片內部負載→接地→回電源）。探針碰到焊墊（touch）前斷開、不流；碰到後電流點同方向流、量測表指針擺到綠區、綠勾（ok）。右邊：燈泡點一下比喻
const Test: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ts = on(f, T(o, "test")), tc = T(o, "touch"), cl = grow(f, tc, 8), live = f >= tc + 2, okk = on(f, T(o, "ok")), bl = on(f, T(o, "bulb"));
  const gapY = 26 * (1 - cl);   // 探針與焊墊之間的空隙
  const L_: [number, number][] = [[80, CT + 70], [80, CT + 26], [300, CT + 26], [300, CT + 70]];          // 電源正極 → 探針
  const R_: [number, number][] = [[300, CT + 150], [300, CT + 200], [80, CT + 200], [80, CT + 140]];       // 晶片負載 → 接地 → 電源負極
  const len = (pp: [number, number][]) => pp.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pp[i][0], p[1] - pp[i][1]), 0);
  const along = (pp: [number, number][], u: number): [number, number] => { let d = u * len(pp); for (let i = 1; i < pp.length; i++) { const L = Math.hypot(pp[i][0] - pp[i - 1][0], pp[i][1] - pp[i - 1][1]); if (d <= L) { const q = d / L; return [pp[i - 1][0] + (pp[i][0] - pp[i - 1][0]) * q, pp[i - 1][1] + (pp[i][1] - pp[i - 1][1]) * q]; } d -= L; } return pp[pp.length - 1]; };
  const PATH = [...L_, [300, CT + 104] as [number, number], ...R_.slice(0)];
  const ph = ((f - tc) * 0.012) % 1, ang = -60 + 80 * grow(f, tc + 2, 14);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(ts)}>
      <polyline points={L_.map((p) => p.join(",")).join(" ")} fill="none" stroke={RED} strokeWidth={4} />
      <polyline points={R_.map((p) => p.join(",")).join(" ")} fill="none" stroke={DARK} strokeWidth={4} />
      {/* 電源（長短兩槓：長＝正極） */}
      <line x1={58} x2={102} y1={CT + 96} y2={CT + 96} stroke={DARK} strokeWidth={5} /><line x1={68} x2={92} y1={CT + 112} y2={CT + 112} stroke={DARK} strokeWidth={5} />
      <line x1={80} x2={80} y1={CT + 70} y2={CT + 96} stroke={RED} strokeWidth={4} /><line x1={80} x2={80} y1={CT + 112} y2={CT + 140} stroke={DARK} strokeWidth={4} />
      {/* 探針（往下的尖）＋焊墊＋晶片內部負載（鋸齒＝電阻） */}
      <path d={`M292,${CT + 70} L308,${CT + 70} L300,${CT + 84 - gapY * 0} Z`} fill={GOLD} stroke={DARK} strokeWidth={2} transform={`translate(0,${-gapY})`} />
      <rect x={286} y={CT + 86} width={28} height={8} fill={GOLD} stroke={DARK} strokeWidth={2} />
      <rect x={230} y={CT + 94} width={140} height={56} fill="#E9F1FF" stroke={STEEL} strokeWidth={2} />
      <path d={`M300,${CT + 94} l0,6 l-8,5 l16,10 l-16,10 l16,10 l-8,5 l0,4`} fill="none" stroke={DARK} strokeWidth={3} />
      <line x1={300} x2={300} y1={CT + 144} y2={CT + 150} stroke={DARK} strokeWidth={3} />
      <g stroke={DARK} strokeWidth={4}><line x1={290} x2={290} y1={CT + 200} y2={CT + 210} /><line x1={272} x2={308} y1={CT + 210} y2={CT + 210} /><line x1={278} x2={302} y1={CT + 218} y2={CT + 218} /><line x1={284} x2={296} y1={CT + 226} y2={CT + 226} /></g>
      {live ? [0, 0.2, 0.4, 0.6, 0.8].map((d, i) => { const [qx, qy] = along(PATH, ((ph + d) % 1 + 1) % 1); return <circle key={i} cx={qx} cy={qy} r={8} fill={H.amber} stroke={DARK} strokeWidth={2} />; }) : null}
    </g>
    <text x={110} y={CT + 116} textAnchor="start" style={zh(32, H.text, 900)} opacity={al(ts)}>電源</text>
    <text x={380} y={CT + 78} textAnchor="start" style={zh(32, H.text, 900)} opacity={al(ts)}>探針</text>
    <text x={380} y={CT + 140} textAnchor="start" style={zh(32, H.text, 900)} opacity={al(ts)}>晶片</text>
    <Lbl x={30} y={CT + 252} t={live ? "碰到焊墊：通了" : "還沒碰到：不通"} a={ts} anchor="start" />
    {/* 流程小字：3D 畫的是切割前的晶圓針測；封裝後還有成品測試 */}
    <text x={400} y={CT + 30} textAnchor="start" style={zh(20, H.text, 700)} opacity={al(ts)}>晶圓切割前先測、封裝後再測</text>
    {/* 量測表 */}
    <g opacity={al(ts)}><path d={`M500,${CT + 150} A70,70 0 0 1 640,${CT + 150}`} fill="#FFFFFF" stroke={DARK} strokeWidth={4} />
      <path d={`M601,${CT + 96} A70,70 0 0 1 640,${CT + 150}`} fill="none" stroke={GREEN} strokeWidth={8} />
      <line x1={570} y1={CT + 150} x2={570 + 58 * Math.sin((ang * Math.PI) / 180)} y2={CT + 150 - 58 * Math.cos((ang * Math.PI) / 180)} stroke={RED} strokeWidth={5} />
      <circle cx={570} cy={CT + 150} r={7} fill={DARK} /></g>
    <Check x={570} y={CT + 196} a={okk} />
    <Lbl x={570} y={CT + 252} t="量測合格" a={okk} anchor="middle" />
    {/* 燈泡點一下 */}
    <g opacity={al(bl)}><circle cx={850} cy={CT + 80} r={46} fill={bl > 0.5 && live ? "#FFE58A" : "#FFFFFF"} stroke={DARK} strokeWidth={4} />
      {bl > 0.5 && live ? [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((a) => <line key={a} x1={850 + 56 * Math.cos((a * Math.PI) / 180)} y1={CT + 80 + 56 * Math.sin((a * Math.PI) / 180)} x2={850 + 70 * Math.cos((a * Math.PI) / 180)} y2={CT + 80 + 70 * Math.sin((a * Math.PI) / 180)} stroke={GOLD} strokeWidth={5} />) : null}
      <rect x={828} y={CT + 126} width={44} height={36} fill={STEEL} stroke={DARK} strokeWidth={3} /></g>
    <Lbl x={850} y={CT + 252} t="燈泡點一下" a={bl} anchor="middle" />
  </Sv></Card>);
};
export const IcMpSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind ?? "");
  const M: Record<string, React.FC<P>> = { "mp-hook": Hook, "mp-print": Print, "mp-fab": Fab, "mp-dice": Dice, "mp-test": Test, "mp-co": Co, "mp-chat": Chat, "mp-flow": Flow, "mp-turn": Turn, "mp-q": Q };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
