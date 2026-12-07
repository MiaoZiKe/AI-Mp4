// 2026/12/07 tech-ic-bringup：IC 上游第 8 集「除錯與改版」的 2D 示意卡（overlay section 的 kind 以 "bu-" 開頭，Hud.tsx 轉過來）。
// 不放公司名稱與 LOGO、不放良率／改版次數／費用數字；字級 ≥32px；元素之間留縫、不重疊。
import React from "react";
import { H } from "./hudSkin";
import { Card, Sv, Lbl, Pill, Arr, Check, Factory, on, grow, al, T, CT, zh, BLUE, RED, GREEN, STEEL, DARK, NAVY, SQ } from "./HudIcTp";
import type { Model3D, Overlay3D, State3D } from "./engine";

type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const GOLD = "#E8B73A";
const Chip: React.FC<{ x: number; y: number; w?: number; a?: number; c?: string }> = ({ x, y, w = 90, a = 1, c = NAVY }) => (<g opacity={a}>
  <rect x={x} y={y} width={w} height={w} fill={c} stroke={DARK} strokeWidth={3} />
  {[0, 1, 2, 3].map((i) => <g key={i}><rect x={x + 14 + i * ((w - 36) / 3)} y={y - 12} width={8} height={12} fill={GOLD} /><rect x={x + 14 + i * ((w - 36) / 3)} y={y + w} width={8} height={12} fill={GOLD} /></g>)}
  <circle cx={x + 16} cy={y + 16} r={5} fill="#FFFFFF" /></g>);
const Led: React.FC<{ x: number; y: number; lit: number }> = ({ x, y, lit }) => (<g>
  {lit > 0.5 ? <circle cx={x} cy={y} r={30} fill={GREEN} opacity={0.3} /> : null}
  <circle cx={x} cy={y} r={16} fill={lit > 0.5 ? GREEN : "#59616F"} stroke={DARK} strokeWidth={3} /></g>);
const Board: React.FC<{ x: number; y: number; w: number; h: number; a?: number }> = ({ x, y, w, h, a = 1 }) => (<g opacity={a}>
  <rect x={x} y={y} width={w} height={h} fill="#2F7A4A" stroke={DARK} strokeWidth={3} />
  {[0.2, 0.5, 0.8].map((u, i) => <line key={i} x1={x + 10} x2={x + w - 10} y1={y + h * u} y2={y + h * u} stroke="#9FD6B0" strokeWidth={2} />)}</g>);
const Row: React.FC<{ x: number; y: number; n: number; bad?: number; a: number; c: string }> = ({ x, y, n, bad = -1, a, c }) => (<g opacity={al(a)}>
  {Array.from({ length: n }, (_, i) => <rect key={i} x={x + i * 66} y={y} width={56} height={46} fill={i === bad ? RED : c} stroke={DARK} strokeWidth={2} />)}</g>);

const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, a = on(f, T(o, "first")), b = on(f, T(o, "back")), c = on(f, T(o, "mass"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {[0, 1, 2].map((i) => <Chip key={i} x={60 + i * 120} y={CT + 40 + (i % 2) * 26} w={86} a={al(a)} />)}
    <Lbl x={220} y={CT + 246} t="第一批晶片回來" a={b} anchor="middle" />
    <Arr x1={430} y={CT + 100} x2={560} c={STEEL} w={6} />
    <g opacity={al(c)}><Factory x={590} y={CT + 20} a={1} /><text x={800} y={CT + 120} style={zh(76, H.amber, 900)}>？</text></g>
    <Pill x={620} y={CT + 196} w={220} t="直接量產" a={c} px={36} />
  </Sv></Card>);
};
const Power: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bd = on(f, T(o, "board")), pw = on(f, T(o, "power")), mv = on(f, T(o, "move")), lt = on(f, T(o, "lit"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Board x={300} y={CT + 20} w={400} h={170} a={al(bd)} /><Chip x={460} y={CT + 70} w={80} a={al(bd)} />
    <g opacity={al(pw)}><line x1={60} y1={CT + 105} x2={296} y2={CT + 105} stroke={DARK} strokeWidth={10} /><line x1={60} y1={CT + 105} x2={296} y2={CT + 105} stroke={H.amber} strokeWidth={5} strokeDasharray="14 12" /></g>
    {[0, 1, 2, 3].map((i) => <Led key={i} x={350 + i * 90} y={CT + 160} lit={lt} />)}
    <Lbl x={500} y={CT + 246} t="晶片放上測試板" a={bd} anchor="middle" />
    <Lbl x={150} y={CT + 150} t="接上電" a={pw} anchor="middle" />
    {mv > 0.4 && lt < 0.5 ? <text x={820} y={CT + 120} style={zh(76, H.amber, 900)}>？</text> : null}
    <Pill x={760} y={CT + 14} w={170} t="點亮" a={lt} px={38} />
    <Check x={850} y={CT + 160} a={lt} />
  </Sv></Card>);
};
const Car: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, c = on(f, T(o, "car")), fi = on(f, T(o, "first")), so = grow(f, T(o, "sound"), 30), st = on(f, T(o, "start"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(c)}><path d={`M70,${CT + 140} L110,${CT + 90} L260,${CT + 90} L310,${CT + 140} Z`} fill="#CFE0F5" stroke={DARK} strokeWidth={4} /><rect x={50} y={CT + 140} width={290} height={50} fill={BLUE} stroke={DARK} strokeWidth={4} />
      {[110, 280].map((cx) => <circle key={cx} cx={cx} cy={CT + 195} r={26} fill={DARK} stroke="#FFFFFF" strokeWidth={4} />)}</g>
    <Lbl x={195} y={CT + 246} t="新車原型" a={c} anchor="middle" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${380 + i * 34},${CT + 100 - i * 14} Q${400 + i * 34},${CT + 140} ${380 + i * 34},${CT + 180 + i * 14}`} fill="none" stroke={H.amber} strokeWidth={6} opacity={so > i * 0.3 ? 1 : 0.15} />)}
    <Lbl x={440} y={CT + 246} t="第一次發動" a={fi} anchor="middle" />
    <Pill x={640} y={CT + 40} w={290} t="有聲音" a={so} px={38} />
    <Pill x={640} y={CT + 140} w={290} t="只是開始" a={st} px={38} />
  </Sv></Card>);
};
const Debug: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pg = on(f, T(o, "prog")), fd = on(f, T(o, "find")), df = on(f, T(o, "diff")), nm = on(f, T(o, "name"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Lbl x={40} y={CT + 56} t="電腦模擬" a={fd} px={32} />
    <Row x={40} y={CT + 72} n={6} a={fd} c={SQ[0]} />
    <Lbl x={40} y={CT + 166} t="晶片實測" a={pg} px={32} />
    <Row x={40} y={CT + 182} n={6} bad={df > 0.5 ? 4 : -1} a={pg} c={SQ[3]} />
    <g opacity={al(df)}><rect x={40 + 4 * 66 - 6} y={CT + 56} width={68} height={190} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="12 8" /></g>
    <Pill x={520} y={CT + 14} w={400} t="不一樣的地方" a={df} px={36} />
    <Pill x={640} y={CT + 130} w={280} t="除錯" a={nm} px={44} />
  </Sv></Card>);
};
const Fix: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bg = on(f, T(o, "bug")), fx = on(f, T(o, "fix")), ag = on(f, T(o, "again"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Board x={40} y={CT + 40} w={200} h={110} a={al(bg)} />
    <g opacity={al(bg)}><circle cx={240} cy={CT + 40} r={24} fill={RED} stroke="#FFFFFF" strokeWidth={3} /><path d={`M230,${CT + 30} L250,${CT + 50} M250,${CT + 30} L230,${CT + 50}`} stroke="#FFFFFF" strokeWidth={5} /></g>
    <Lbl x={140} y={CT + 196} t="毛病找到了" a={bg} anchor="middle" />
    <Arr x1={290} y={CT + 95} x2={380} c={STEEL} w={6} />
    <g opacity={al(fx)}><rect x={400} y={CT + 30} width={150} height={130} fill={BPP_} stroke={BLUE} strokeWidth={3} strokeDasharray="9 6" />{[0, 1, 2, 3].map((i) => <line key={i} x1={416} x2={416 + 80 + (i % 2) * 30} y1={CT + 58 + i * 28} y2={CT + 58 + i * 28} stroke={BLUE} strokeWidth={5} />)}</g>
    <Lbl x={475} y={CT + 196} t="回頭改設計" a={fx} anchor="middle" />
    <Arr x1={590} y={CT + 95} x2={690} c={BLUE} w={6} />
    <g opacity={al(ag)}><Factory x={720} y={CT + 20} a={1} lit /></g>
    <Pill x={730} y={CT + 176} w={200} t="再投片" a={ag} px={36} />
  </Sv></Card>);
};
const BPP_ = "#DCEBFF";
const Rev: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, v = on(f, T(o, "ver")), v2 = on(f, T(o, "ver2")), up = grow(f, T(o, "up"), 40), ag = on(f, T(o, "again"));
  const names = ["A0", "A1", "A2"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {names.map((n, i) => { const sh = [v, v2, up][i]; const hh = 60 + i * 50; return (<g key={n} opacity={al(sh)}>
      <rect x={60 + i * 200} y={CT + 200 - hh} width={160} height={hh} fill={SQ[i === 2 ? 3 : i]} stroke={DARK} strokeWidth={3} />
      <text x={140 + i * 200} y={CT + 200 - hh + 46} textAnchor="middle" style={zh(40, "#FFFFFF", 900)}>{n}</text></g>); })}
    <Lbl x={340} y={CT + 246} t="數字往上加" a={up} anchor="middle" />
    <g opacity={al(up)}><path d={`M70,${CT + 230} L610,${CT + 80}`} stroke={H.amber} strokeWidth={0} /></g>
    <Pill x={680} y={CT + 60} w={250} t="又改了一次" a={ag} px={36} />
  </Sv></Card>);
};
const Norm: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fr = on(f, T(o, "first")), rr = on(f, T(o, "rare")), nm = on(f, T(o, "norm"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={60} y={CT + 50} w={100} a={al(fr)} />
    <Lbl x={110} y={CT + 246} t="第一版" a={fr} anchor="middle" />
    <Arr x1={200} y={CT + 100} x2={400} c={STEEL} w={6} />
    <g opacity={al(rr)}><Factory x={420} y={CT + 20} a={1} /><path d={`M440,${CT + 30} L580,${CT + 150} M580,${CT + 30} L440,${CT + 150}`} stroke={RED} strokeWidth={10} /></g>
    <Lbl x={500} y={CT + 246} t="很少直接量產" a={rr} anchor="middle" />
    <Pill x={680} y={CT + 60} w={250} t="改版是常態" a={nm} px={36} />
  </Sv></Card>);
};
const Gate: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ps = on(f, T(o, "pass")), ls = on(f, T(o, "last")), ms = on(f, T(o, "mass"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {[0, 1, 2].map((i) => <rect key={i} x={50 + i * 120} y={CT + 150 - i * 36} width={110} height={30 + i * 36} fill={SQ[i === 2 ? 3 : i]} stroke={DARK} strokeWidth={3} opacity={al(ps)} />)}
    <Check x={430} y={CT + 56} a={ps} />
    <Lbl x={230} y={CT + 246} t="改到過關" a={ps} anchor="middle" />
    <Arr x1={480} y={CT + 130} x2={600} c={STEEL} w={6} />
    <g opacity={al(ls)}><rect x={620} y={CT + 40} width={14} height={150} fill={DARK} /><rect x={760} y={CT + 40} width={14} height={150} fill={DARK} /><rect x={620} y={CT + 30} width={154} height={16} fill={STEEL} stroke={DARK} strokeWidth={2} /><circle cx={697} cy={CT + 12} r={14} fill={GREEN} /></g>
    <Lbl x={697} y={CT + 246} t="最後一關" a={ls} anchor="middle" />
    <Pill x={800} y={CT + 100} w={136} t="量產" a={ms} px={36} />
  </Sv></Card>);
};
export const IcBuSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "bu-hook": Hook, "bu-power": Power, "bu-car": Car, "bu-debug": Debug, "bu-fix": Fix, "bu-rev": Rev, "bu-norm": Norm, "bu-gate": Gate };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
