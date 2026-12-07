// 2026/12/07 tech-ic-bringup：IC 上游第 8 集「除錯與改版」的 2D 示意卡（overlay section 的 kind 以 "bu-" 開頭，Hud.tsx 轉過來）。
// 不放公司名稱與 LOGO、不放良率／改版次數／費用數字；字級 ≥32px；元素之間留縫、不重疊。
import React from "react";
import { H } from "./hudSkin";
import { Card, Sv as Sv0, Lbl, Pill, Arr, Check, Factory, on, grow, al, T, CT, zh, BLUE, RED, GREEN, STEEL, DARK, NAVY, SQ } from "./HudIcTp";
import type { Model3D, Overlay3D, State3D } from "./engine";

// 2026/12/07 r5 必改 3：卡片壓矮到 300px，內容區（CT 以下）等比縮到原設計 330px 的高度裡；縮放後最小字約 28px（不低於字級下限）
const BASE_H = 330;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => {
  const s = Math.min(1, (Hh - CT) / (BASE_H - CT)), cx = W / 2;
  return <Sv0 W={W} Hh={Hh}><g transform={`translate(${cx} ${CT}) scale(${s}) translate(${-cx} ${-CT})`}>{children}</g></Sv0>;
};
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
  const t0 = T(o, "power"), up = grow(f, t0, 60), volt = (1.0 * up).toFixed(1), amp = (0.35 * up).toFixed(2), ph = Math.floor((f - T(o, "lit")) / 15), lp = ((f * 0.012) % 1 + 1) % 1;
  const loop: [number, number][] = [[310, CT + 70], [780, CT + 70], [780, CT + 185], [310, CT + 185]];
  const at = (u: number): [number, number] => { const seg = [490, 115, 490, 115], tot = 1210; let d = (u % 1) * tot; for (let i = 0; i < 4; i++) { if (d <= seg[i]) { const a2 = loop[i], b2 = loop[(i + 1) % 4], q = d / seg[i]; return [a2[0] + (b2[0] - a2[0]) * q, a2[1] + (b2[1] - a2[1]) * q]; } d -= seg[i]; } return loop[0]; };
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={40} y={CT + 10} width={270} height={196} fill={NAVY} stroke={DARK} strokeWidth={3} opacity={al(pw)} />
    <rect x={56} y={CT + 26} width={110} height={56} fill="#0F3D28" stroke={GREEN} strokeWidth={2} opacity={al(pw)} /><text x={111} y={CT + 66} textAnchor="middle" style={zh(32, "#7CFFB0", 900)}>{volt}V</text>
    <rect x={184} y={CT + 26} width={110} height={56} fill="#0F3D28" stroke={GREEN} strokeWidth={2} opacity={al(pw)} /><text x={239} y={CT + 66} textAnchor="middle" style={zh(32, "#7CFFB0", 900)}>{amp}A</text>
    <g opacity={al(pw)}><circle cx={111} cy={CT + 140} r={26} fill={STEEL} stroke={DARK} strokeWidth={3} /><line x1={111} y1={CT + 140} x2={111} y2={CT + 118} stroke={RED} strokeWidth={5} /><circle cx={239} cy={CT + 140} r={26} fill={STEEL} stroke={DARK} strokeWidth={3} /><line x1={239} y1={CT + 140} x2={252} y2={CT + 120} stroke={RED} strokeWidth={5} />
    <circle cx={86} cy={CT + 184} r={11} fill={RED} /><circle cx={136} cy={CT + 184} r={11} fill={DARK} /></g>
    <g opacity={al(pw)}><polyline points={`310,${CT + 70} 780,${CT + 70}`} fill="none" stroke={RED} strokeWidth={6} /><polyline points={`780,${CT + 70} 800,${CT + 185} 310,${CT + 185}`} fill="none" stroke={DARK} strokeWidth={6} /></g>
    <Board x={400} y={CT + 40} w={360} h={170} a={al(bd)} /><Chip x={540} y={CT + 80} w={80} a={al(bd)} />
    {pw > 0.5 ? [0, 0.25, 0.5, 0.75].map((d, i) => { const [qx, qy] = at(lp + d); return <circle key={i} cx={qx} cy={qy} r={9} fill={H.amber} stroke={DARK} strokeWidth={2} />; }) : null}
    {[0, 1, 2, 3].map((i) => <Led key={i} x={450 + i * 80} y={CT + 150} lit={lt > 0.5 && (ph + i) % 2 === 0 ? 1 : 0} />)}
    <Lbl x={130} y={CT + 244} t="可調電源" a={pw} anchor="middle" />
    <Lbl x={580} y={CT + 244} t="電流走一圈回來" a={mv} anchor="middle" />
    <Pill x={792} y={CT + 100} w={140} t="點亮" a={lt} px={38} />
  </Sv></Card>);
};
const Car: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, c = on(f, T(o, "car")), fi = on(f, T(o, "first")), so = grow(f, T(o, "sound"), 30), st = on(f, T(o, "start"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(c)} transform="translate(0,-26)"><path d={`M70,${CT + 140} L110,${CT + 90} L260,${CT + 90} L310,${CT + 140} Z`} fill="#CFE0F5" stroke={DARK} strokeWidth={4} /><rect x={50} y={CT + 140} width={290} height={50} fill={BLUE} stroke={DARK} strokeWidth={4} />
      {[110, 280].map((cx) => <circle key={cx} cx={cx} cy={CT + 195} r={26} fill={DARK} stroke="#FFFFFF" strokeWidth={4} />)}</g>
    <Lbl x={195} y={CT + 246} t="新車原型" a={c} anchor="middle" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${380 + i * 34},${CT + 100 - i * 14} Q${400 + i * 34},${CT + 140} ${380 + i * 34},${CT + 180 + i * 14}`} fill="none" stroke={H.amber} strokeWidth={6} opacity={so > i * 0.3 ? 1 : 0.15} />)}
    <Lbl x={440} y={CT + 246} t="第一次發動" a={fi} anchor="middle" />
    <Pill x={640} y={CT + 40} w={290} t="燈亮了、有電流" a={so} px={38} />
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
  const W = o.w ?? 952, Hh = o.h ?? 330, v = on(f, T(o, "ver")), v2 = on(f, T(o, "ver2")), up = on(f, T(o, "up")), ag = on(f, T(o, "again"));
  const stack = (x: number, hot: number, a: number, c: string) => (<g opacity={al(a)}>{Array.from({ length: 6 }, (_, i) => { const hi = i >= 6 - hot; return <rect key={i} x={x} y={CT + 14 + i * 32} width={230} height={26} fill={hi ? c : "#DDE3EC"} stroke={DARK} strokeWidth={2} />; })}</g>);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={50} y={CT + 56} w={90} a={al(v)} /><text x={95} y={CT + 190} textAnchor="middle" style={zh(40, DARK, 900)} opacity={al(v)}>A0</text>
    <Arr x1={160} y={CT + 100} x2={220} c={STEEL} w={6} />
    <Chip x={240} y={CT + 56} w={90} a={al(v2)} /><text x={285} y={CT + 190} textAnchor="middle" style={zh(40, DARK, 900)} opacity={al(v2)}>A1</text>
    {stack(380, 2, up, H.amber)}<Lbl x={495} y={CT + 244} t="只改上面幾層" a={up} anchor="middle" />
    {stack(690, 6, ag, RED)}<Lbl x={805} y={CT + 244} t="全部重做" a={ag} anchor="middle" />
  </Sv></Card>);
};
const Norm: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fr = on(f, T(o, "first")), bg = on(f, T(o, "bug")), rr = on(f, T(o, "rare")), nm = on(f, T(o, "norm"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Chip x={60} y={CT + 50} w={100} a={al(fr)} />
    <Lbl x={110} y={CT + 246} t="第一版" a={fr} anchor="middle" />
    <g opacity={al(bg)}><circle cx={170} cy={CT + 56} r={26} fill={RED} stroke="#FFFFFF" strokeWidth={3} /><rect x={166} y={CT + 40} width={8} height={20} fill="#FFFFFF" /><rect x={166} y={CT + 64} width={8} height={8} fill="#FFFFFF" /></g>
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
const Chat: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw"), 14), sd = on(f, T(o, "send")), nx = on(f, T(o, "next")), mp = on(f, T(o, "mp"));
  const typed = "改版".slice(0, Math.min(2, Math.ceil(kw * 2.2)));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)}><rect x={560} y={CT + 0} width={360} height={72} rx={28} fill={BLUE} stroke={DARK} strokeWidth={3} /><text x={600} y={CT + 54} style={zh(44, "#FFFFFF", 900)}>{typed}{kw < 1 && Math.floor(f / 8) % 2 === 0 ? "▏" : ""}</text>
    <path d={`M850,${CT + 40} l36,-14 l-10,32 l-8,-12 z`} fill="#FFFFFF" opacity={sd > 0.3 ? 1 : 0.5} /></g>
    <g opacity={al(sd)}><rect x={40} y={CT + 86} width={560} height={72} rx={28} fill="#FFFFFF" stroke={DARK} strokeWidth={3} /><text x={72} y={CT + 134} style={zh(36, DARK, 900)}>完整解說已傳給你</text>
    <path d={`M560,${CT + 126} l26,-10 l-8,24 l-6,-8 z`} fill={GREEN} /></g>
    <g opacity={al(Math.max(nx, mp))}><rect x={40} y={CT + 176} width={880} height={70} rx={20} fill={NAVY} stroke={DARK} strokeWidth={3} /><text x={480} y={CT + 226} textAnchor="middle" style={zh(42, "#FFFFFF", 900)}>下一集：晶片量產</text></g>
  </Sv></Card>);
};
export const IcBuSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
// r5 必改 4：s2 拆開時的疊層截面＋鍍銅過孔（示意；放在板子右上空白，不蓋主素材中央）
const Stack: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 400, Hh = o.h ?? 300, a = on(f, T(o, "top")), b = on(f, T(o, "gnd")), v = on(f, T(o, "via"));
  const L: [number, number, string, number][] = [[CT + 16, 16, GOLD, a], [CT + 32, 34, "#2F7A4A", 1], [CT + 66, 16, GOLD, b], [CT + 82, 52, "#2F7A4A", 1], [CT + 134, 16, GOLD, b], [CT + 150, 34, "#2F7A4A", 1], [CT + 184, 16, GOLD, a]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv0 W={W} Hh={Hh}>
    {L.map(([y, h, c, q], i) => <rect key={i} x={24} y={y} width={150} height={h} fill={c} opacity={c === GOLD ? 0.35 + 0.65 * al(q) : 1} stroke={DARK} strokeWidth={2} />)}
    {[50, 116].map((x) => <g key={x} opacity={al(v)}><rect x={x} y={CT + 16} width={24} height={184} fill={GOLD} stroke={DARK} strokeWidth={2} /><rect x={x + 7} y={CT + 16} width={10} height={184} fill="#4A3A10" /></g>)}
    <text x={186} y={CT + 40} style={zh(28, H.text, 900)} opacity={al(a)}>走線層</text>
    <text x={186} y={CT + 116} style={zh(28, H.text, 900)} opacity={al(b)}>接地層</text>
    <text x={186} y={CT + 192} style={zh(28, H.amber, 900)} opacity={al(v)}>過孔</text>
  </Sv0></Card>);
};
  const M: Record<string, React.FC<P>> = { "bu-hook": Hook, "bu-stack": Stack, "bu-power": Power, "bu-car": Car, "bu-debug": Debug, "bu-fix": Fix, "bu-rev": Rev, "bu-norm": Norm, "bu-gate": Gate, "bu-chat": Chat };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
