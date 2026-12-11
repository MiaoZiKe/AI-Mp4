// 2026/12/11 tech-type-power 段 A＋B（s1–s3）的 2D 卡（只准改本檔）。kind 一律 tpw-ab-*，在下方 AB 表登記。
// 共用小工具從 ./common 取（Card、Sv、on、CT、zh、tAt、色票）；不准改 common.tsx、HudTypePower.tsx。
// tpw-ab-volt（s1）：接 T-2 片尾 ta-volt 同一個類比電壓表（幾何畫、不寫數字：低／高、綠區＝穩定）。第 0 幀指針就在抖（三排加速卡已在跑），
//   t.grab 同時搶電＝指針往「低」大掉再阻尼回擺、負載格急閃；t.volt 打上問號（彈跳）。
// tpw-ab-rails（s2）：各路電壓高低對照柱（見下方 Rails）。
// tpw-ab-prv（s3）：減壓閥放大圖。水管由左往右（水往下游走，不回流）：減壓前壓力表（t.hi 指針升到紅區＝高）→ 減壓閥 → 減壓後壓力表（t.lo 升到綠區＝低、穩）→ 水龍頭穩定出水；
//   t.down 閥亮＋「減壓」箭頭。字級一律 ≥32px，元素不重疊。
import React from "react";
import { Card, Sv, on, CT, zh, DARK, AMBER, ABLUE, tAt, type P } from "./common";

const STEEL = "#8E9BB0", GREEN = "#2FBF71", RED = "#E5484D", WATER = "#3D8BFF";
const tt = (o: P["o"], n: string) => tAt(o, n) ?? 1e9;
// 半圓錶面：中心 (cx,cy)、半徑 R，角度 180（左＝低）→ 0（右＝高）
const Dial: React.FC<{ cx: number; cy: number; R: number; a: number; zones: [number, number, string][]; w?: number; lo?: string; hi?: string; ticks?: boolean }> = ({ cx, cy, R, a, zones, w = 20, lo, hi, ticks = true }) => {
  const P2 = (d: number, r: number): [number, number] => [cx + r * Math.cos((d * Math.PI) / 180), cy - r * Math.sin((d * Math.PI) / 180)];
  const arc = (a0: number, a1: number, r: number) => { const [x0, y0] = P2(a0, r), [x1, y1] = P2(a1, r); return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`; };
  const [nx, ny] = P2(a, R - 18);
  return (<g>
    <path d={arc(180, 0, R)} fill="none" stroke="#C9D2DE" strokeWidth={w} />
    {zones.map(([a0, a1, c], i) => <path key={i} d={arc(a0, a1, R)} fill="none" stroke={c} strokeWidth={w} />)}
    {ticks ? Array.from({ length: 13 }, (_, i) => { const d = 180 - i * 15, [x0, y0] = P2(d, R - w / 2 - 4), [x1, y1] = P2(d, R + w / 2 + (i % 3 === 0 ? 10 : 4)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={DARK} strokeWidth={i % 3 === 0 ? 4 : 2} />; }) : null}
    {lo ? <text x={cx - R - 8} y={cy + 40} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>{lo}</text> : null}
    {hi ? <text x={cx + R + 8} y={cy + 40} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>{hi}</text> : null}
    <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#D9484D" strokeWidth={7} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={12} fill={DARK} />
  </g>);
};

const Volt: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tg = tt(o, "grab");
  // 三排加速卡一直在跑（負載 3）；grab 再加一次大負載（同時搶電）
  const load = 3 + 0.8 * on(f, tg, 6);
  let dev = 0;
  if (f >= tg) { const u = f - tg; dev -= 2.6 * 13 * Math.exp(-u / 14) * Math.cos(u * 0.42); }
  dev += load * (2.4 * Math.sin(f * 1.9) + 1.6 * Math.sin(f * 3.3 + 1.1) + 0.9 * Math.sin(f * 5.7 + 2.0));
  dev = Math.max(-62, Math.min(62, dev));
  const q = on(f, tt(o, "volt"), 6), qPop = 1 + 0.25 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - tt(o, "volt")) / 10)));
  const cx = 220, cy = Hh - 66, R = 148;
  const seg = (i: number) => { const fl = f >= tg + 2 * i && f < tg + 22 && Math.floor(f / 2) % 2 === 0;
    return (<g key={i}><rect x={436} y={CT + 16 + i * 56} width={244} height={44} fill={fl ? "#FFFFFF" : "#6FE3FF"} stroke={ABLUE} strokeWidth={4} />
      <text x={558} y={CT + 49 + i * 56} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>{["第一排", "第二排", "第三排"][i]}</text></g>); };
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Dial cx={cx} cy={cy} R={R} a={90 - dev} w={26} zones={[[180, 128, "#F08A6B"], [52, 0, "#F08A6B"], [106, 74, GREEN]]} lo="低" hi="高" />
    <text x={cx} y={cy + 50} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>電壓</text>
    <text x={692} y={CT + 101} style={zh(32, "#1F2A3D", 900)}>負載</text>
    {[0, 1, 2].map(seg)}
    <rect x={436} y={CT + 186} width={34} height={22} fill={GREEN} /><text x={480} y={CT + 210} style={zh(32, "#1F2A3D", 900)}>綠區＝穩定</text>
    {q > 0 ? <g><circle cx={850} cy={CT + 116} r={Math.round(70 * q * qPop)} fill={AMBER} stroke={DARK} strokeWidth={5} />
      <text x={850} y={CT + 116 + Math.round(40 * q * qPop)} textAnchor="middle" style={zh(Math.round(108 * q * qPop), "#1F2A3D", 900)}>?</text></g> : null}
  </Sv></Card>);
};

// tpw-ab-rails（s2）：各路電壓高低對照（無數字）。柱高＝電壓、柱寬＝電流（與 3D 電壓帶同一套比例）：電池（一種電壓）→ 經電源管理晶片分成
//   處理器（最低、最粗）、螢幕（略高於電池：常由電池升壓）、相機（中），依 t.batt／cpu／scr／cam 長出（與 3D 同一拍）。
const Rails: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, BY = Hh - 52;
  const cols: [string, string, number, number, number][] = [["電池", "batt", 120, 150, 70], ["處理器", "cpu", 470, 36, 112], ["螢幕", "scr", 660, 166, 44], ["相機", "cam", 830, 78, 30]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <line x1={40} y1={BY} x2={W - 40} y2={BY} stroke={DARK} strokeWidth={3} />
    <text x={186} y={CT + 40} style={zh(32, "#1F2A3D", 900)} opacity={on(f, tt(o, "batt"), 10)}>高＝電壓高　粗＝電流大</text>
    {/* AB r2：開頭先有電池柱空位（虛線框＋柱名），念到電池才長柱；圖例與電池柱同時出現 */}
    <rect x={120 - 35} y={BY - 150} width={70} height={150} fill="none" stroke={STEEL} strokeWidth={3} strokeDasharray="10 8" opacity={1 - on(f, tt(o, "batt"), 12)} />
    {f < tt(o, "batt") ? <text x={120} y={Hh - 16} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>電池</text> : null}
    {cols.map(([name, key, cx, h, w]) => { const g = on(f, tt(o, key), 12), hh = Math.round(h * g);
      if (f < tt(o, key)) return null;   // AB r1 視覺審：還沒念到的柱，柱名也不先畫
      return (<g key={key}>
        <rect x={cx - w / 2} y={BY - hh} width={w} height={hh} fill={AMBER} opacity={0.75} />
        <rect x={cx - w / 2} y={BY - hh - 6} width={w} height={6} fill="#FFB020" />
        <text x={cx} y={Hh - 16} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>{name}</text></g>); })}
    {/* 電池 → 電源管理晶片 → 三路 */}
    <g opacity={on(f, tt(o, "batt") + 10, 10)}>
      <rect x={232} y={BY - 70} width={110} height={56} rx={8} fill="#30343C" stroke={DARK} strokeWidth={3} />
      <text x={287} y={BY - 31} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>晶片</text>
      <path d={`M170,${BY - 42} L224,${BY - 42}`} stroke={STEEL} strokeWidth={5} /><path d={`M232,${BY - 42} l-12,-8 l0,16 z`} fill={STEEL} />
      <path d={`M342,${BY - 42} L398,${BY - 42}`} stroke={STEEL} strokeWidth={5} /><path d={`M406,${BY - 42} l-12,-8 l0,16 z`} fill={STEEL} />
    </g>
  </Sv></Card>);
};

const Prv: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, th = tt(o, "hi"), tl = tt(o, "lo"), td = tt(o, "down");
  // 指針：0＝沒水（指最左）；減壓前升到紅區（高）、減壓後升到綠區（低）；阻尼一次收斂，之後靜止＝穩
  const damp = (t0: number) => { if (f < t0) return 0; const u = f - t0; return 1 - Math.exp(-u / 6) * Math.cos(u * 0.35); };
  const aHi = 180 - 158 * damp(th), aLo = 180 - 32 * damp(tl);
  const PY = CT + 150, wOn = f >= th, flowA = on(f, tl, 8), dn = on(f, td, 6), dPop = 1 + 0.05 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - td) / 10)));
  const dots = (x0: number, x1: number, a: number, sp = 46) => wOn ? Array.from({ length: Math.ceil((x1 - x0) / sp) }, (_, i) => { const x = x0 + ((i * sp + f * 5) % (x1 - x0)); return <circle key={i} cx={x} cy={PY} r={8} fill="#FFFFFF" opacity={a} />; }) : null;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {/* 水管（左→右），管內水（淺藍）＋水點往右流 */}
    <rect x={30} y={PY - 18} width={700} height={36} rx={6} fill={wOn ? WATER : "#DDE6F2"} stroke={DARK} strokeWidth={3} />
    {dots(40, 360, 0.95)}{dots(500, 720, flowA)}
    {/* 減壓閥本體 */}
    <g transform={`translate(430 ${PY}) scale(${dPop.toFixed(3)}) translate(-430 ${-PY})`}>
      <rect x={376} y={PY - 32} width={108} height={64} rx={10} fill={dn > 0.5 ? "#F2C94C" : "#C9A24A"} stroke={dn > 0.5 ? AMBER : DARK} strokeWidth={dn > 0.5 ? 6 : 3} />
      <rect x={404} y={PY - 60} width={52} height={28} rx={6} fill="#C9A24A" stroke={DARK} strokeWidth={3} />
    </g>
    <text x={430} y={Hh - 16} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>減壓閥</text>
    {/* 兩顆壓力表（表在管上方，短管接頭） */}
    <line x1={200} y1={PY - 18} x2={200} y2={PY - 34} stroke={DARK} strokeWidth={6} />
    <line x1={620} y1={PY - 18} x2={620} y2={PY - 34} stroke={DARK} strokeWidth={6} />
    <Dial cx={200} cy={PY - 40} R={70} a={aHi} w={16} ticks={false} zones={[[180, 120, GREEN], [50, 0, RED]]} />
    <Dial cx={620} cy={PY - 40} R={70} a={aLo} w={16} ticks={false} zones={[[180, 120, GREEN], [50, 0, RED]]} />
    <text x={200} y={Hh - 16} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>減壓前：高</text>
    <text x={620} y={Hh - 16} textAnchor="middle" style={zh(32, "#1F2A3D", 900)}>減壓後：低</text>
    {/* 減壓箭頭（down） */}
    <g opacity={dn}><path d={`M300,${CT + 6} L540,${CT + 6}`} stroke={AMBER} strokeWidth={8} /><path d={`M556,${CT + 6} l-22,-14 l0,28 z`} fill={AMBER} />
      <text x={420} y={CT + 52} textAnchor="middle" style={zh(34, DAMBER_TXT, 900)}>先減壓</text></g>
    {/* 水龍頭：出水平穩（水柱寬度固定） */}
    <rect x={730} y={PY - 18} width={70} height={36} fill="#A9B5C7" stroke={DARK} strokeWidth={3} />
    <rect x={770} y={PY + 18} width={30} height={16} fill="#A9B5C7" stroke={DARK} strokeWidth={3} />
    <rect x={777} y={PY + 34} width={16} height={Math.round(28 * flowA)} fill={WATER} opacity={0.9} />
    <rect x={720} y={Hh - 22} width={140} height={14} rx={7} fill="#C9D2DE" stroke={DARK} strokeWidth={2} />
    <text x={880} y={PY + 12} style={zh(32, "#1F2A3D", 900)} opacity={flowA}>穩</text>
  </Sv></Card>);
};
const DAMBER_TXT = "#B86E00";

export const AB: Record<string, React.FC<P>> = { "tpw-ab-volt": Volt, "tpw-ab-rails": Rails, "tpw-ab-prv": Prv };
