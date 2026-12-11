// 2026/12/11 tech-type-power 段 E＋F（s6–s10）的 2D 卡（只准改本檔）。kind 一律 tpw-ef-*，在下方 EF 表登記。
// tpw-ef-gate（s6）：晶粒 5 區狀態表（顏色與 3D 區塊相同）＋每區一個晶片內電源開關符號；busy 大核心、繪圖「忙」，rest 其餘「休息」，unused 相機影像、數據機描邊，off 這兩區開關掀開＝斷電（電流點同時停）。
// tpw-ef-ana（s7）：左「數位：只有 0／1」方波、右「類比：連續變化」平滑曲線（都往左捲動）；node 起下排「多用最先進製程／不一定要」，exp 起右下換成「更看設計經驗」＋疊層圖示。
// tpw-ef-co（s8）：立錡公司卡（#146）：官方 LOGO public/logos/richtek.png（目前 128×47 官方檔縮小版，之後同路徑同比例換 312×115 原檔），不改色、100% 不透明；
//   念到「立錡」前 2 幀（t.rt）從右滑進 6 幀（只位移、不淡入），琥珀粗框＋微放大 3%，亮到卡片收起；未念到前只有灰虛線空位。不放股票代號。
// tpw-ef-who（s9）：電源 已到 ✓（split）／進水閥 待命（wash）／馬達、滾筒 待命（spin）；who 起大問號彈出。
// tpw-ef-chat（s10，照 T-2 ta-chat）：留言框打「電源晶片」→ 送出 →「完整解說已傳給你」✓ →「下一集：微控制器」橫條 → mcu 彈跳。
import React from "react";
import { staticFile } from "remotion";
import { Card, Sv, on, CT, zh, DARK, NAVY, AMBER, TEAL, ABLUE, DAMBER, tAt, ease, type P } from "./common";

const tt = (o: any, n: string) => (tAt(o, n) ?? 1e9) as number;
const STEEL = "#8E9BB0", TXT = "#1F2A3D", GREEN = "#2FBF71", RED = "#E5484D", CORAL = "#E8613C";
const bounce = (f: number, t: number, d = 10, a = 0.25) => 1 + a * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - t) / d)));

// ── s6 晶粒分區狀態表 ──
const BLK: [string, string, "busy" | "rest" | "off"][] = [["大核心", "#2F6FD6", "busy"], ["繪圖", "#7E5BD6", "busy"], ["小核心", "#1FA39A", "rest"], ["相機影像", "#E8862B", "off"], ["數據機", "#3FA34F", "off"]];
const Gate: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tb = tt(o, "busy"), tr = tt(o, "rest"), tu = tt(o, "unused"), to = tt(o, "off");
  const tile = ([name, col, kind]: [string, string, string], i: number) => {
    const x = 24 + i * 184, y = CT + 4, w = 168, h = 226, cx = x + w / 2;
    const isOff = kind === "off" && f >= to, opn = kind === "off" ? ease((f - to) / 8) : 0;
    const flag = kind === "off" && f >= tu && f < to + 12 && Math.floor((f - tu) / 6) % 2 === 0;
    const st = isOff ? "斷電" : kind === "busy" ? (f >= tb ? "忙" : "供電中") : f >= tr ? "休息" : "供電中";
    const stc = isOff ? RED : kind === "busy" && f >= tb ? DAMBER : f >= tr ? TEAL : TXT;
    const busyHot = kind === "busy" && f >= tb ? 0.5 + 0.5 * Math.sin(f * 0.46) : 0;
    // 開關符號：左端子 → 接點 A ─刀片─ 接點 B → 右端子；斷開＝刀片繞 A 往上掀 35°
    const wy = y + 118, ax = x + 56, bx = x + 112, rad = (-35 * opn * Math.PI) / 180;
    const tipX = ax + 56 * Math.cos(rad), tipY = wy + 56 * Math.sin(rad);
    const sp = kind === "busy" ? 5 : 2.5, per = 132, dx = ((f * sp) % per + per) % per;
    return (<g key={name}>
      <rect x={x} y={y} width={w} height={h} fill={isOff ? "#E8ECF2" : "#FFFFFF"} stroke={flag ? CORAL : busyHot > 0 ? AMBER : STEEL} strokeWidth={flag || busyHot > 0 ? 6 : 2} />
      <rect x={x} y={y} width={w} height={52} fill={col} opacity={isOff ? 0.35 : 0.75 + 0.25 * busyHot} />
      <text x={cx} y={y + 38} textAnchor="middle" style={zh(32, "#FFFFFF", 900)}>{name}</text>
      <line x1={x + 16} y1={wy} x2={ax} y2={wy} stroke={DARK} strokeWidth={5} />
      <line x1={bx} y1={wy} x2={x + w - 16} y2={wy} stroke={DARK} strokeWidth={5} />
      <line x1={ax} y1={wy} x2={tipX} y2={tipY} stroke={isOff ? RED : DARK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={ax} cy={wy} r={8} fill={DARK} /><circle cx={bx} cy={wy} r={8} fill="#FFFFFF" stroke={DARK} strokeWidth={4} />
      {!isOff ? <circle cx={x + 18 + dx} cy={wy} r={9} fill="#FFD34D" stroke={DARK} strokeWidth={2} /> : null}
      <text x={cx} y={y + 196} textAnchor="middle" style={zh(36, stc, 900)}>{st}</text>
    </g>);
  };
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>{BLK.map(tile)}</Sv></Card>);
};

// ── s7 數位 0／1 vs 類比連續 ──
const Ana: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tc = tt(o, "cont"), ta = tt(o, "ana"), tn = tt(o, "node"), te = tt(o, "exp");
  const PW = 440, Y0 = CT + 58, Y1 = CT + 150, LX = 24, RX = 488;
  const smv = (x: number) => { const u = (x + f * 3) / 58; return 0.5 + 0.38 * Math.sin(u) + 0.12 * Math.sin(2.3 * u + 1); };
  const sq: string[] = [], sm: string[] = [];
  for (let i = 0; i <= 88; i++) { const x = i * 4, v = Math.floor((x + f * 3) / 56) % 2; sq.push(`${i ? "L" : "M"}${LX + 70 + x},${v ? Y0 : Y1}`); }
  for (let i = 0; i <= 88; i++) { const x = i * 4; sm.push(`${i ? "L" : "M"}${RX + 40 + x},${(Y1 - (Y1 - Y0) * smv(x)).toFixed(1)}`); }
  const hiR = f >= tc, nA = on(f, tn, 8), eA = on(f, te, 8), dotY = Y1 - (Y1 - Y0) * smv(176);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <rect x={LX} y={CT + 2} width={PW} height={226} fill="#FFFFFF" stroke={STEEL} strokeWidth={2} />
    <rect x={RX} y={CT + 2} width={PW} height={226} fill={hiR ? "#FFF4DC" : "#FFFFFF"} stroke={hiR ? AMBER : STEEL} strokeWidth={hiR ? 6 : 2} />
    <text x={LX + 16} y={CT + 40} style={zh(32, TXT, 900)}>數位：只有 0／1</text>
    <text x={RX + 16} y={CT + 40} style={zh(32, TXT, 900)}>{f >= ta ? "類比：連續變化" : "連續變化的電壓"}</text>
    <text x={LX + 30} y={Y0 + 12} style={zh(32, ABLUE, 900)}>1</text><text x={LX + 30} y={Y1 + 12} style={zh(32, ABLUE, 900)}>0</text>
    <path d={sq.join(" ")} fill="none" stroke={ABLUE} strokeWidth={6} />
    <path d={sm.join(" ")} fill="none" stroke={TEAL} strokeWidth={6} strokeLinecap="round" opacity={0.35 + 0.65 * on(f, tc - 6, 10)} />
    {f >= tc - 6 ? <circle cx={RX + 216} cy={dotY} r={11} fill={AMBER} stroke={DARK} strokeWidth={3} /> : null}
    <g opacity={nA}><text x={LX + PW / 2} y={CT + 206} textAnchor="middle" style={zh(32, TXT, 900)}>多用最先進製程</text></g>
    <g opacity={nA * (1 - eA)}><text x={RX + PW / 2} y={CT + 206} textAnchor="middle" style={zh(32, TXT, 900)}>不一定要</text></g>
    <g opacity={eA}>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={RX + 60 + i * 6} y={CT + 192 - i * 9} width={70} height={20} fill={["#3FBF71", "#E5484D", "#3D8BFF", "#F2B632"][i]} stroke={DARK} strokeWidth={2} opacity={on(f, te - 18 + 5 * i, 6)} />)}
      <text x={RX + 170} y={CT + 206} style={zh(32, DAMBER, 900)}>更看設計經驗</text></g>
  </Sv></Card>);
};

// ── s8 立錡公司卡 ──
// LOGO 檔：logos/richtek.png（目前 128×47；原檔 312×115 同比例，同路徑換檔不用改程式）
const RT_LOGO = { file: "logos/richtek.png", w: 128, h: 47 };
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, tr = tt(o, "rt"), tp = tt(o, "pm");
  const pw = 600, ph = 132, px = (W - pw) / 2, py = CT + 6, lh = 86, lw = Math.round((lh * RT_LOGO.w) / RT_LOGO.h);
  const u = ease((f - tr) / 6), dx = Math.round(40 * (1 - u)), sc = 1 + 0.03 * u, cx = px + pw / 2, cy = py + ph / 2, pmA = on(f, tp, 8);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {f < tr ? <rect x={px} y={py} width={pw} height={ph} fill="none" stroke={STEEL} strokeWidth={2} strokeDasharray="10 8" />
      : <g transform={`translate(${dx} 0) translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>
        <rect x={px} y={py} width={pw} height={ph} fill="#FFFFFF" stroke={AMBER} strokeWidth={6} />
        <image href={staticFile(RT_LOGO.file)} x={px + 40} y={py + (ph - lh) / 2} width={lw} height={lh} preserveAspectRatio="xMidYMid meet" />
        <text x={px + 40 + lw + 40} y={py + ph / 2 + 18} style={zh(52, TXT, 900)}>立錡</text></g>}
    <g opacity={pmA} transform={`translate(0 ${Math.round(10 * (1 - pmA))})`}>
      <rect x={W / 2 - 230} y={CT + 162} width={70} height={52} rx={6} fill="#30343C" stroke={AMBER} strokeWidth={4} />
      <circle cx={W / 2 - 218} cy={CT + 202} r={5} fill={STEEL} />
      <text x={W / 2 - 140} y={CT + 200} style={zh(36, TXT, 900)}>做電源管理晶片</text></g>
  </Sv></Card>);
};

// ── s9 電到了，誰下指令？──
const Who: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300, ts = tt(o, "split"), tw = tt(o, "wash"), tn = tt(o, "spin"), tq = tt(o, "who");
  const row = (i: number, name: string, t: number, ok: boolean) => {
    const y = CT + 4 + i * 76, a = on(f, t, 8), hi = f >= t;
    return (<g key={i}>
      <rect x={24} y={y} width={560} height={66} fill={hi ? "#FFFFFF" : "#F1F4F8"} stroke={hi ? (ok ? GREEN : AMBER) : STEEL} strokeWidth={hi ? 5 : 2} />
      <text x={48} y={y + 46} style={zh(36, TXT, 900)}>{name}</text>
      <g opacity={0.25 + 0.75 * a}>
        {ok ? <g><circle cx={404} cy={y + 33} r={20} fill={GREEN} /><path d={`M394,${y + 33} l7,8 l13,-15`} fill="none" stroke="#FFFFFF" strokeWidth={5} /></g>
          : <g><rect x={388} y={y + 15} width={10} height={36} fill={DARK} /><rect x={406} y={y + 15} width={10} height={36} fill={DARK} /></g>}
        <text x={440} y={y + 46} style={zh(36, ok ? GREEN : DAMBER, 900)}>{ok ? "已到" : "待命"}</text></g>
    </g>);
  };
  const q = on(f, tq, 6), qs = bounce(f, tq, 10, 0.25);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {row(0, "電源", ts, true)}{row(1, "進水閥", tw, false)}{row(2, "馬達、滾筒", tn, false)}
    <circle cx={770} cy={CT + 90} r={80} fill="none" stroke={STEEL} strokeWidth={3} strokeDasharray="10 8" opacity={1 - q} />
    {q > 0 ? <g transform={`translate(770 ${CT + 90}) scale(${(q * qs).toFixed(3)}) translate(-770 ${-(CT + 90)})`}>
      <circle cx={770} cy={CT + 90} r={80} fill={AMBER} stroke={DARK} strokeWidth={5} />
      <text x={770} y={CT + 132} textAnchor="middle" style={zh(116, TXT, 900)}>?</text></g> : null}
    <text x={770} y={CT + 212} textAnchor="middle" style={zh(34, TXT, 900)} opacity={q}>誰下指令？</text>
  </Sv></Card>);
};

// ── s10 留言 CTA（照 T-2 ta-chat）──
const Chat: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 300;
  const KW = "電源晶片", t0 = tt(o, "kw"), nT = Math.max(0, Math.min(KW.length, Math.ceil((f - t0 + 1) / 4))), typed = f >= t0 ? KW.slice(0, nT) : "", tDone = t0 + 4 * KW.length;
  const kb = Math.max(bounce(f, tDone, 10, 0.28), bounce(f, tt(o, "send"), 10, 0.18)), sd = on(f, tt(o, "send"), 8), rp = on(f, tt(o, "send") + 8, 8), nx = on(f, tt(o, "next"), 8), mp = bounce(f, tt(o, "mp"), 12, 0.1);
  const sx = Math.round(-24 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - tt(o, "send")) / 8))));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g transform={`translate(${sx} 0)`}>
      <rect x={300} y={CT + 6} width={600} height={70} rx={30} fill={ABLUE} stroke={DARK} strokeWidth={3} />
      <text x={340} y={CT + 55} style={zh(40, "#FFFFFF", 900)}>留言</text>
      <g transform={`translate(440 ${CT + 41}) scale(${kb.toFixed(3)}) translate(-440 ${-(CT + 41)})`}>
        <rect x={436} y={CT + 11} width={290} height={60} rx={10} fill="#FFFFFF" opacity={typed ? 1 : 0.5} />
        <text x={450} y={CT + 56} style={zh(40, TXT, 900)}>{typed}{f < tDone && Math.floor(f / 8) % 2 === 0 ? "▏" : ""}</text></g>
      <path d={`M820,${CT + 41} l40,-16 l-11,36 l-9,-13 z`} fill={sd > 0.3 ? AMBER : "#FFFFFF"} stroke={DARK} strokeWidth={2} />
    </g>
    <g opacity={rp} transform={`translate(0 ${Math.round(12 * (1 - rp))})`}>
      <rect x={40} y={CT + 86} width={560} height={64} rx={28} fill="#FFFFFF" stroke={DARK} strokeWidth={3} />
      <text x={74} y={CT + 131} style={zh(36, TXT, 900)}>完整解說已傳給你</text>
      <circle cx={560} cy={CT + 118} r={18} fill={GREEN} /><path d={`M551,${CT + 118} l6,7 l12,-14`} fill="none" stroke="#FFFFFF" strokeWidth={4} /></g>
    <g opacity={nx} transform={`translate(476 ${CT + 186}) scale(${(mp * (0.85 + 0.15 * nx)).toFixed(3)}) translate(-476 ${-(CT + 186)})`}>
      <rect x={40} y={CT + 156} width={872} height={62} rx={18} fill={NAVY} stroke={DARK} strokeWidth={3} />
      <text x={476} y={CT + 200} textAnchor="middle" style={zh(40, "#FFFFFF", 900)}>下一集：微控制器</text></g>
  </Sv></Card>);
};

export const EF: Record<string, React.FC<P>> = { "tpw-ef-gate": Gate, "tpw-ef-ana": Ana, "tpw-ef-co": Co, "tpw-ef-who": Who, "tpw-ef-chat": Chat };
