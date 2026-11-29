// 2026/11/29 tech-finaltest：最終測試（併老化測試）的 2D 示意卡（overlay `section` 的 kind 以 "ft-" 開頭，Hud.tsx 的 HudSection 轉過來）。
//   ft-hook 接上集：三種機器都齊了，晶片要過哪幾關｜ft-car 最終測試＝新車出廠路試｜ft-burn 老化測試：約 125°C（JESD22-A108）＋高一點的電壓、跑幾小時到幾天｜
//   ft-sock 老化插座剖面：壓蓋、晶片錫球、彈簧針、電路板｜ft-shoe 新鞋先穿一段路＋浴缸曲線（早夭段在工廠先跑掉）｜ft-bin 水果照大小分箱 → 晶片照速度分級｜
//   ft-co 京元電子（新竹市）、欣銓（湖口）、矽格（竹東）｜ft-ai AI GPU 測試時間 3～4 倍（媒體報導）｜ft-next 包裝出貨 → 下一集 IC 通路＋留言關鍵字。
// 只放 research.md 查證過的說法；時間全部來自 script.json 的 t（cue）。排版照 HudProbe2.tsx：內容從 CARD_CONTENT_TOP 以下、字 ≥30px、字不放進會動的圖形範圍。
// 公司 LOGO：官網被本環境網路設定擋下、Commons 查無（videos/tech-finaltest/assets.md），用白底深色文字名牌（不仿商標）＋國旗，100% 不透明。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { Flag } from "./Brand";

const zh = (px: number, color: string = H.text, w = 800): React.CSSProperties => ({ fontFamily: FONT_ZH, fontSize: px, fill: color, color, fontWeight: w, whiteSpace: "nowrap" });
const onC = (bg: string) => (bg === H.amber ? ((H as any).onAmber ?? H.onAccent) : H.onAccent);
type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const T = (o: Overlay3D, n: string) => ((o as any).t?.[n]?.at ?? o.at) as number;
const CT = CARD_CONTENT_TOP;
const Card: React.FC<{ o: Overlay3D; k: number; W: number; Hh: number; children: React.ReactNode }> = ({ o, k, W, Hh, children }) => (
  <div style={{ position: "absolute", left: o.x ?? L.X, top: o.y ?? 900, width: W, height: Hh, opacity: k, background: H.cardCompare, border: `2px solid ${H.lineSoft}`, boxSizing: "border-box", overflow: "hidden" }}>
    {o.title ? <div style={{ ...zh(CARD_HEAD.px, onC(H.line), 800), ...cardTitleBox(), background: H.line, zIndex: 2 }}>{o.title}</div> : null}
    {o.tag ? <div style={{ position: "absolute", right: 16, top: 14, ...zh(28, H.text2, 600), zIndex: 2 }}>{o.tag}</div> : null}
    {children}
  </div>
);
const on = (f: number, at: number, d = 10) => tween(f, at, d, EASE.enter);
const RED = "#E0472F", OK = "#14A38B", BLUE = "#2F7FE0", GRY = "#98A2B3", PCB = "#1F6B45", GOLD = "#D4A83C", STEEL = "#8E98AA", DARK = "#3E4A60", HEAT = "#F28C38", SUB = "#2C5A3F";
const Sep: React.FC<{ x: number; y2?: number }> = ({ x, y2 = 316 }) => <line x1={x} y1={CT + 4} x2={x} y2={y2} stroke={H.lineSoft} strokeWidth={3} />;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={0.35 + 0.65 * a}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Check: React.FC<{ x: number; y: number; o?: number; c?: string }> = ({ x, y, o = 1, c = OK }) => <path opacity={o} d={`M${x - 16} ${y} l11 12 l24 -26`} stroke={c} strokeWidth={7} fill="none" />;
const Cross: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => <path opacity={o} d={`M${x - 14} ${y - 14} l28 28 M${x + 14} ${y - 14} l-28 28`} stroke={RED} strokeWidth={7} fill="none" />;
// 小晶片（俯視）：綠色基板＋銀色上蓋
const Chip: React.FC<{ x: number; y: number; s: number; o?: number; lid?: string }> = ({ x, y, s, o = 1, lid = "#B9C2CF" }) => (
  <g opacity={o}><rect x={x - s / 2} y={y - s / 2} width={s} height={s} fill={SUB} stroke={H.text2} strokeWidth={1.5} /><rect x={x - s * 0.33} y={y - s * 0.33} width={s * 0.66} height={s * 0.66} fill={lid} /></g>
);
const L3 = 326;   // 右欄文字起點

// ── ft-hook：三種機器（測試機、測試座、分選機取放頭）都齊了 → 晶片要過哪幾關？ ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, q = on(f, T(o, "q")), pv = on(f, T(o, "prev")), a1 = on(f, T(o, "tst")), a2 = on(f, T(o, "sk")), a3 = on(f, T(o, "hd")), pu = Math.sin(f * 0.14) * 0.5 + 0.5;
  return (
    <Card o={o} k={k} W={W} Hh={Hh}>
      <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>
        <g opacity={0.35 + 0.65 * a1}><rect x={24} y={CT + 20} width={110} height={140} fill="#F3F5F8" stroke={H.text2} strokeWidth={3} /><rect x={36} y={CT + 34} width={60} height={40} fill={BLUE} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={36} y={CT + 90 + i * 12} width={86} height={5} fill={DARK} />)}</g>
        <g opacity={0.35 + 0.65 * a2}><rect x={150} y={CT + 104} width={60} height={56} fill={DARK} /><rect x={162} y={CT + 114} width={36} height={36} fill="#23262D" />
          {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={168 + (i % 3) * 12} cy={CT + 120 + Math.floor(i / 3) * 12} r={2.6} fill={GOLD} />)}</g>
        <g opacity={0.35 + 0.65 * a3}><rect x={228} y={CT + 24} width={56} height={14} fill={DARK} /><rect x={250} y={CT + 38} width={12} height={60} fill={STEEL} /><rect x={242} y={CT + 98} width={28} height={10} fill="#2B2F36" />
          <Chip x={256} y={CT + 124} s={34} /></g>
        <text x={150} y={CT + 222} textAnchor="middle" style={zh(64, RED, 900)} opacity={q * (0.6 + 0.4 * pu)}>？</text>
        <Sep x={300} />
        <Row x={L3} y={CT + 56} t="晶片要過哪幾關才出貨？" c={BLUE} a={q} />
        <Row x={L3} y={CT + 122} t="前一集：測試機・測試座・分選機" c={H.text2} a={Math.max(pv, a1)} />
        <Row x={L3} y={CT + 188} t="這一集：最終測試與老化測試" c={H.amber} a={a3} />
      </svg>
    </Card>
  );
};

// ── ft-car：新車出廠先路試（開一圈確認功能）→ 晶片封好也要通電、每個功能跑一遍＝最終測試 ──
const Car: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, pk = on(f, T(o, "pkg")), ft = on(f, T(o, "ft")), car = on(f, T(o, "car")), pw = on(f, T(o, "pwr")), fn = on(f, T(o, "fn"));
  const cx = 40 + 180 * Math.min(1, Math.max(0, (f - T(o, "car")) / 50));
  return (
    <Card o={o} k={k} W={W} Hh={Hh}>
      <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>
        <g opacity={0.35 + 0.65 * car}>
          <rect x={20} y={CT + 92} width={260} height={10} fill={GRY} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={30 + i * 52} y={CT + 96} width={26} height={3} fill="#FFFFFF" />)}
          <g transform={`translate(${cx} ${CT + 50})`}><rect x={0} y={10} width={64} height={26} rx={6} fill={BLUE} /><rect x={12} y={0} width={36} height={16} rx={4} fill={BLUE} /><rect x={16} y={3} width={28} height={10} fill="#DCEBFF" />
            <circle cx={14} cy={38} r={7} fill="#23262D" /><circle cx={50} cy={38} r={7} fill="#23262D" /></g>
        </g>
        <g opacity={0.35 + 0.65 * Math.max(pk, pw)}>
          <Chip x={84} y={CT + 186} s={70} />
          {[0, 1, 2].map((i) => <g key={i} opacity={fn > 0 ? Math.min(1, Math.max(0, (f - T(o, "fn") - i * 8) / 8)) : 0}><Check x={170 + i * 48} y={CT + 186} /></g>)}
          <path d={`M126 ${CT + 150} q20 -18 40 0`} stroke={OK} strokeWidth={4} fill="none" opacity={pw} />
        </g>
        <Sep x={300} />
        <Row x={L3} y={CT + 56} t="封好的晶片，再考一次" c={H.text2} a={pk} />
        <Row x={L3} y={CT + 122} t="像新車出廠：先開一圈路試" c={BLUE} a={car} />
        <Row x={L3} y={CT + 188} t="晶片通電：每個功能跑一遍" c={OK} a={Math.max(pw, fn)} />
        <Row x={L3} y={CT + 246} t="這一關叫最終測試" c={H.amber} a={ft} />
      </svg>
    </Card>
  );
};

// ── ft-burn：老化爐：約 125°C（JESD22-A108 高溫偏壓）＋高一點的電壓、跑幾小時到幾天 ──
const Burn: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fa = on(f, T(o, "fail")), bi = on(f, T(o, "bi")), ht = on(f, T(o, "heat")), vt = on(f, T(o, "volt")), hr = on(f, T(o, "hrs"));
  const lvl = Math.min(1, Math.max(0, (f - T(o, "heat")) / 40));
  return (
    <Card o={o} k={k} W={W} Hh={Hh}>
      <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>
        <rect x={24} y={CT + 16} width={170} height={190} fill="#F3F5F8" stroke={H.text2} strokeWidth={3} opacity={0.4 + 0.6 * bi} />
        {[0, 1, 2, 3].map((i) => <g key={i} opacity={0.4 + 0.6 * bi}><rect x={36} y={CT + 36 + i * 46} width={146} height={10} fill={PCB} />
          {[0, 1, 2, 3].map((j) => <rect key={j} x={44 + j * 34} y={CT + 26 + i * 46} width={20} height={10} fill={DARK} />)}</g>)}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${48 + i * 36} ${CT + 200} q8 -10 0 -20 q-8 -10 0 -20`} stroke={HEAT} strokeWidth={4} fill="none" opacity={ht * (0.5 + 0.5 * Math.sin(f * 0.2 + i))} />)}
        <rect x={214} y={CT + 26} width={22} height={170} rx={11} fill="#FFFFFF" stroke={H.text2} strokeWidth={3} />
        <rect x={219} y={CT + 26 + 165 * (1 - 0.85 * lvl)} width={12} height={165 * 0.85 * lvl} fill={RED} />
        <circle cx={225} cy={CT + 206} r={18} fill={RED} />
        <text x={30} y={CT + 254} style={zh(30, RED, 900)} opacity={ht}>接面約 125°C</text>
        <Sep x={300} />
        <Row x={L3} y={CT + 56} t="有的晶片用沒多久就壞" c={RED} a={fa} />
        <Row x={L3} y={CT + 122} t="老化測試：放進高溫爐" c={H.amber} a={Math.max(bi, ht)} />
        <Row x={L3} y={CT + 188} t="再加高一點的電壓" c={BLUE} a={vt} />
        <Row x={L3} y={CT + 246} t="連跑幾小時到幾天" c={OK} a={hr} />
      </svg>
    </Card>
  );
};

// ── ft-sock：老化插座剖面（由上而下：壓蓋、晶片＋錫球、彈簧針、電路板）；「蓋子一壓」壓蓋下來、錫球碰到針頭、亮綠 ──
const Sock: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bd = on(f, T(o, "board")), sk = on(f, T(o, "sock")), ld = on(f, T(o, "lid")), bl = on(f, T(o, "ball")), pn = on(f, T(o, "pin"));
  const press = tween(f, T(o, "lid"), 16, EASE.enter), dl = 38 * (1 - press), dc = 18 * (1 - press);
  const X0 = 30, X1 = 270, by = CT + 214;
  return (
    <Card o={o} k={k} W={W} Hh={Hh}>
      <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>
        <rect x={X0} y={by} width={X1 - X0} height={22} fill={PCB} opacity={0.4 + 0.6 * bd} />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={X0 + 22 + i * 30} y={by - 4} width={16} height={4} fill={GOLD} />)}
        <g opacity={0.4 + 0.6 * sk}><rect x={X0 + 8} y={by - 66} width={18} height={66} fill={DARK} /><rect x={X1 - 26} y={by - 66} width={18} height={66} fill={DARK} /><rect x={X0 + 26} y={by - 34} width={X1 - X0 - 52} height={8} fill="#4A5468" /></g>
        {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={X0 + 27 + i * 30} y={by - 30} width={6} height={26} fill={GOLD} /><path d={`M${X0 + 25 + i * 30} ${by - 26} l10 4 l-10 4 l10 4 l-10 4`} stroke={STEEL} strokeWidth={2} fill="none" />
          <rect x={X0 + 28.5 + i * 30} y={by - 40} width={3} height={10} fill={pn > 0.5 && press > 0.95 ? OK : STEEL} /></g>)}
        <g transform={`translate(0 ${-dc})`} opacity={0.4 + 0.6 * Math.max(ld, bl)}>
          {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={X0 + 30 + i * 30} cy={by - 46} r={6} fill={bl > 0.5 ? H.amber : STEEL} />)}
          <rect x={X0 + 30} y={by - 66} width={X1 - X0 - 60} height={14} fill={SUB} /><rect x={X0 + 66} y={by - 84} width={X1 - X0 - 132} height={18} fill="#B9C2CF" /></g>
        <g transform={`translate(0 ${-dl})`} opacity={0.4 + 0.6 * ld}><rect x={X0 + 4} y={by - 118} width={X1 - X0 - 8} height={16} fill="#A9B5C7" stroke={H.text2} strokeWidth={1.5} />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={X0 + 14 + i * 25} y={by - 146} width={8} height={28} fill="#B9C2CF" />)}
          <rect x={X0 + 66} y={by - 102} width={X1 - X0 - 132} height={16} fill={STEEL} /></g>
        <path d={`M${X1 + 10} ${by - 150} v46 m-10 -12 l10 12 l10 -12`} stroke={H.amber} strokeWidth={4} fill="none" opacity={ld * (1 - press * 0.6)} />
        <Sep x={300} />
        <Row x={L3} y={CT + 56} t="老化板：一格格插座" c={H.text2} a={Math.max(bd, sk)} />
        <Row x={L3} y={CT + 122} t="蓋子一壓，把晶片壓下去" c={BLUE} a={ld} />
        <Row x={L3} y={CT + 188} t="錫球碰到底下的彈簧針" c={H.amber} a={Math.max(bl, pn)} />
        <Row x={L3} y={CT + 246} t="通電，開始在爐裡跑" c={OK} a={pn} />
      </svg>
    </Card>
  );
};

// ── ft-shoe：新鞋先穿一段路（會脫膠的很快就脫）→ 浴缸曲線：故障率前段高（早夭）、中段低平、後段上升；老化測試把左段在工廠先跑掉 ──
const Shoe: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sh = on(f, T(o, "shoe")), gl = on(f, T(o, "glue")), wk = on(f, T(o, "weak")), er = on(f, T(o, "early"));
  const x0 = 26, x1 = 280, y0 = CT + 28, y1 = CT + 196;
  const curve = `M${x0 + 6} ${y0 + 8} C ${x0 + 40} ${y1 - 40}, ${x0 + 60} ${y1 - 18}, ${x0 + 100} ${y1 - 18} L ${x1 - 70} ${y1 - 18} C ${x1 - 40} ${y1 - 18}, ${x1 - 20} ${y1 - 50}, ${x1 - 6} ${y0 + 30}`;
  return (
    <Card o={o} k={k} W={W} Hh={Hh}>
      <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>
        <rect x={x0} y={y0} width={92} height={y1 - y0} fill={H.amber} opacity={0.18 + 0.3 * wk} />
        <line x1={x0} y1={y1} x2={x1} y2={y1} stroke={H.text2} strokeWidth={3} /><line x1={x0} y1={y0} x2={x0} y2={y1} stroke={H.text2} strokeWidth={3} />
        <path d={curve} stroke={RED} strokeWidth={5} fill="none" opacity={0.4 + 0.6 * Math.max(gl, wk)} />
        <text x={x0 + 46} y={y1 + 40} textAnchor="middle" style={zh(30, H.text, 900)} opacity={0.4 + 0.6 * er}>爐裡先壞</text>
        <text x={x0 + 186} y={y1 + 40} textAnchor="middle" style={zh(30, H.text2, 800)}>使用時間 →</text>
        <g opacity={0.4 + 0.6 * sh} transform={`translate(${x0 + 120} ${y0 + 20})`}><path d="M0 40 L0 10 Q0 0 12 0 L40 0 L56 22 Q86 26 96 40 Z" fill={BLUE} />
          <rect x={-2} y={40} width={100} height={10} fill={gl > 0.5 ? RED : DARK} transform={gl > 0.5 ? `rotate(6 0 45)` : undefined} /></g>
        <Sep x={300} />
        <Row x={L3} y={CT + 56} t="新鞋先穿著走一段路" c={BLUE} a={sh} />
        <Row x={L3} y={CT + 122} t="會脫膠的，很快就脫" c={RED} a={gl} />
        <Row x={L3} y={CT + 188} t="故障率曲線左段：體質弱的晶片" c={H.amber} a={wk} />
        <Row x={L3} y={CT + 246} t="先壞在爐裡，不會出貨" c={OK} a={er} />
      </svg>
    </Card>
  );
};

// ── ft-bin：水果照大小分箱（大的賣高價）→ 晶片照測出的速度分級：快的第一級、慢一點第二級、壞的挑掉 ──
const Bin: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, gr = on(f, T(o, "grade")), fr = on(f, T(o, "fruit")), sp = on(f, T(o, "speed")), fa = on(f, T(o, "fast")), bd = on(f, T(o, "bad"));
  const boxes: [number, string, number, string][] = [[30, OK, 26, "快"], [120, H.amber, 20, "慢"], [210, RED, 14, "壞"]];
  return (
    <Card o={o} k={k} W={W} Hh={Hh}>
      <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>
        {boxes.map(([x, c, r], i) => <g key={i} opacity={0.4 + 0.6 * fr}><rect x={x} y={CT + 70} width={76} height={44} fill="#C9A66B" stroke="#A9844F" strokeWidth={3} />
          {[0, 1, 2].map((j) => <circle key={j} cx={x + 16 + j * 22} cy={CT + 66 - r * 0.3} r={r * 0.55} fill={i === 2 ? "#9AA36B" : "#E8613C"} />)}</g>)}
        {boxes.map(([x, c, , t], i) => <g key={i} opacity={0.4 + 0.6 * (i === 2 ? bd : i === 0 ? Math.max(sp, fa) : sp)}><rect x={x} y={CT + 150} width={76} height={60} fill="#2E3440" stroke={c} strokeWidth={4} />
          {i < 2 ? [0, 1].map((j) => <Chip key={j} x={x + 22 + j * 32} y={CT + 180} s={26} />) : <Cross x={x + 38} y={CT + 180} />}
          <text x={x + 38} y={CT + 252} textAnchor="middle" style={zh(30, i === 2 ? RED : H.text, 900)}>{t}</text></g>)}
        <Sep x={300} />
        <Row x={L3} y={CT + 56} t="最後分等級" c={H.text2} a={gr} />
        <Row x={L3} y={CT + 122} t="像水果照大小分箱，大的賣較貴" c={BLUE} a={fr} />
        <Row x={L3} y={CT + 188} t="晶片照速度分：快的賣高價" c={OK} a={Math.max(sp, fa)} />
        <Row x={L3} y={CT + 246} t="壞的挑掉" c={RED} a={bd} />
      </svg>
    </Card>
  );
};

// ── ft-co：台灣三家專業測試廠：京元電子（新竹市）、欣銓（新竹湖口）、矽格（新竹竹東）——名牌＋國旗依 cue 亮框 ──
const Co: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ky = on(f, T(o, "ky")), rp = on(f, T(o, "rep")), ai = on(f, T(o, "ai")), ar = on(f, T(o, "ar")), sg = on(f, T(o, "sg")), only = on(f, T(o, "only"));
  const plates: [string, string, number][] = [["京元電子", "總部新竹市", ky], ["欣銓", "新竹湖口", ar], ["矽格", "新竹竹東", sg]];
  return (
    <Card o={o} k={k} W={W} Hh={Hh}>
      <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>
        {plates.map(([n, loc, a], i) => <g key={i}>
          <rect x={24} y={CT + 14 + i * 84} width={190} height={60} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
          <text x={119} y={CT + 56 + i * 84} textAnchor="middle" style={zh(34, "#1F3A5F", 900)}>{n}</text>
          <rect x={226} y={CT + 26 + i * 84} width={50} height={36} fill="none" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} /><Flag code="TW" h={28} x={230} y={CT + 30 + i * 84} asSvg /></g>)}
        <Sep x={300} />
        <Row x={L3} y={CT + 56} t="京元電子：專門幫人測晶片" c={H.amber} a={ky} />
        <Row x={L3} y={CT + 122} t="媒體報導：不少 AI 晶片在這測" c={BLUE} a={Math.max(rp, ai)} />
        <Row x={L3} y={CT + 188} t="欣銓（湖口）、矽格（竹東）" c={OK} a={Math.max(ar, sg)} />
        <Row x={L3} y={CT + 246} t="矽格：封裝＋測試，以測試為主" c={H.text2} a={only} />
      </svg>
    </Card>
  );
};

// ── ft-ai：AI 晶片越大越燙 → 測試時間：前一代 1、新一代 3～4 倍（媒體報導：FT 轉述愛德萬執行長；Tom's Hardware）──
const Ai: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, bg = on(f, T(o, "big")), ht = on(f, T(o, "hot")), rp = on(f, T(o, "rep")), x = on(f, T(o, "x"));
  const g = tween(f, T(o, "x"), 30, EASE.enter), bx = 120, by = CT + 150;
  return (
    <Card o={o} k={k} W={W} Hh={Hh}>
      <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>
        <rect x={30} y={by - 40} width={bx * 0.33} height={30} fill={GRY} opacity={0.4 + 0.6 * rp} />
        <text x={30} y={by - 52} style={zh(30, H.text2, 800)} opacity={0.4 + 0.6 * rp}>前一代</text>
        <rect x={30} y={by + 10} width={bx * 0.33 * (1 + 2.5 * g)} height={30} fill={RED} opacity={0.4 + 0.6 * x} />
                <text x={30} y={by + 80} style={zh(30, RED, 900)} opacity={x}>新一代：3～4 倍</text>
        <g opacity={0.4 + 0.6 * Math.max(bg, ht)}><rect x={150} y={CT + 14} width={110} height={100} fill={SUB} /><rect x={172} y={CT + 34} width={66} height={60} fill="#3B4C6E" />
          {[0, 1].map((i) => <rect key={i} x={156 + i * 86} y={CT + 34} width={12} height={60} fill="#5E6673" />)}
          <rect x={172} y={CT + 34} width={66} height={60} fill={RED} opacity={ht * (0.35 + 0.25 * Math.sin(f * 0.25))} /></g>
        <Sep x={300} />
        <Row x={L3} y={CT + 56} t="AI 晶片越做越大" c={BLUE} a={bg} />
        <Row x={L3} y={CT + 122} t="越燙：冷卻液藍進、橘出" c={RED} a={ht} />
        <Row x={L3} y={CT + 188} t="媒體報導：測一顆要更久" c={H.amber} a={rp} />
        <Row x={L3} y={CT + 246} t="變成好幾倍時間" c={OK} a={x} />
      </svg>
    </Card>
  );
};

// ── ft-next：好晶片包裝（托盤、捲帶）→ 裝箱 → 貨車 → 工廠；下一集 IC 通路＋留言關鍵字 ──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, gd = on(f, T(o, "good")), fc = on(f, T(o, "fac")), ep = on(f, T(o, "ep")), ic = on(f, T(o, "ic")), kw = on(f, T(o, "kw"));
  const mvx = 90 * Math.min(1, Math.max(0, (f - T(o, "fac")) / 40));
  return (
    <Card o={o} k={k} W={W} Hh={Hh}>
      <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>
        <g opacity={0.4 + 0.6 * gd}><rect x={24} y={CT + 30} width={90} height={58} fill="#2E3440" />{[0, 1, 2, 3, 4, 5].map((i) => <Chip key={i} x={40 + (i % 3) * 29} y={CT + 46 + Math.floor(i / 3) * 27} s={22} />)}
          <circle cx={70} cy={CT + 150} r={40} fill="#3A7BD5" /><circle cx={70} cy={CT + 150} r={14} fill="#E9EDF2" /></g>
        <g opacity={0.4 + 0.6 * fc} transform={`translate(${mvx} 0)`}><rect x={130} y={CT + 186} width={52} height={36} fill="#F3F5F8" stroke={H.text2} strokeWidth={2} /><rect x={182} y={CT + 196} width={24} height={26} fill="#24324C" />
          <circle cx={146} cy={CT + 226} r={7} fill="#23262D" /><circle cx={194} cy={CT + 226} r={7} fill="#23262D" /></g>
        <g opacity={0.4 + 0.6 * fc}><rect x={140} y={CT + 40} width={70} height={52} fill="#C9A66B" stroke="#A9844F" strokeWidth={3} /><Check x={176} y={CT + 64} c="#1F3A5F" /></g>
        <Sep x={300} />
        <Row x={L3} y={CT + 56} t="好晶片：托盤或捲帶包裝" c={OK} a={gd} />
        <Row x={L3} y={CT + 122} t="怎麼送到工廠？" c={BLUE} a={fc} />
        <Row x={L3} y={CT + 188} t="下一集：IC 通路" c={BLUE} a={Math.max(ep, ic)} />
        <Row x={L3} y={CT + 246} t="留言「最終測試」拿完整資料" c={H.amber} a={kw} />
      </svg>
    </Card>
  );
};

export const FinalSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  if (kd === "ft-hook") return <Hook {...p} />;
  if (kd === "ft-car") return <Car {...p} />;
  if (kd === "ft-burn") return <Burn {...p} />;
  if (kd === "ft-sock") return <Sock {...p} />;
  if (kd === "ft-shoe") return <Shoe {...p} />;
  if (kd === "ft-bin") return <Bin {...p} />;
  if (kd === "ft-co") return <Co {...p} />;
  if (kd === "ft-ai") return <Ai {...p} />;
  if (kd === "ft-next") return <Next {...p} />;
  return null;
};
