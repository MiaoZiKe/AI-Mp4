// 2026/12/04 tech-system-refdesign：系統廠系列第 2 集「參考設計」的 2D 示意卡（overlay `section` 的 kind 以 "ref-" 開頭，Hud.tsx 的 HudSection 轉過來）。寫法照 HudUpstream.tsx。
//   ref-hook 一櫃 AI 伺服器能自由設計嗎｜ref-print 輝達 LOGO＋參考藍圖讓系統廠選用｜ref-shop 公版店面設計圖三步（標好位置→照圖施工→大小自選）｜
//   ref-mgx 輝達 LOGO＋三種位置（繪圖晶片、處理器、網路晶片）→ 系統廠挑選、100 多種（輝達說法）｜ref-hgx 輝達 LOGO＋八顆晶片主板 vs 系統廠外圍、廚房比喻｜
//   ref-tw 華碩、技嘉 LOGO 並排（Commons 原檔，不改色不變形）｜ref-next 下一集：第一層（機殼、電源、風扇）｜ref-cta 留言「參考設計」。
// LOGO 卡只放 LOGO＋公司名（Andy 12-04：不放「無合作關係」聲明）。畫面不放查證日期（lessons 101）。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { LogoSvg, logoW } from "./Brand";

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
const BLUE = "#2F7FE0", PCB = "#2F7A4A", NV = "#76B900", STEEL = "#8E9BB0", DARK = "#2B2F36", BP = "#1F4FA8";
const al = (a: number) => 0.35 + 0.65 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={al(a)}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
// LOGO 卡：白底＋細框（輪到時橘框）；LOGO 只放大縮小，不改色、不變形
const LogoPlate: React.FC<{ id: string; x: number; y: number; w: number; h: number; a: number; lh?: number }> = ({ id, x, y, w, h, a, lh = 52 }) => {
  const lw = Math.min(logoW(id, lh), w - 48), hh = lw < logoW(id, lh) ? lh * lw / logoW(id, lh) : lh;
  return (<g opacity={al(a)}><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <LogoSvg id={id} x={x + (w - lw) / 2} y={y + (h - hh) / 2} h={hh} /></g>);
};
// 小圖示：伺服器（前面板風扇＋硬碟格）、機殼位置格、八顆晶片主板
const MiniServer: React.FC<{ x: number; y: number; w: number; out: number; a?: number }> = ({ x, y, w, out, a = 1 }) => (<g opacity={al(a)} transform={`translate(${out},0)`}>
  <rect x={x} y={y} width={w} height={34} fill={DARK} stroke={STEEL} strokeWidth={2} />
  {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={x + 16 + i * ((w - 32) / 4)} cy={y + 12} r={7} fill="none" stroke={STEEL} strokeWidth={2} />)}
  {Array.from({ length: 8 }, (_, i) => <rect key={i} x={x + 8 + i * ((w - 16) / 8)} y={y + 24} width={(w - 16) / 8 - 3} height={7} fill="#59606C" />)}
</g>);
const Cell: React.FC<{ x: number; y: number; w: number; h: number; c: string; lit: number; t: string }> = ({ x, y, w, h, c, lit, t }) => (<g>
  <rect x={x} y={y} width={w} height={h} fill={lit > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={c} strokeWidth={3} strokeDasharray="10 6" />
  <text x={x + w / 2} y={y + h / 2 + 9} textAnchor="middle" style={zh(24, H.text, 900)} opacity={al(lit)}>{t}</text></g>);
const Board8: React.FC<{ x: number; y: number; n: number; link: number }> = ({ x, y, n, link }) => (<g>
  <rect x={x} y={y} width={230} height={150} fill={PCB} />
  {Array.from({ length: 8 }, (_, i) => { const cx = x + 14 + (i % 4) * 54, cy = y + (i < 4 ? 12 : 92); return (
    <g key={i}><rect x={cx} y={cy} width={42} height={46} fill={i < n ? NV : "#B9C2CF"} stroke={DARK} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={cx + 6 + j * 7.5} y1={cy + 6} x2={cx + 6 + j * 7.5} y2={cy + 40} stroke={DARK} strokeWidth={1.5} opacity={0.5} />)}</g>); })}
  {[0, 1, 2, 3].map((j) => <rect key={j} x={x + 22 + j * 54} y={y + 66} width={26} height={18} fill="#5E6B82" />)}
  <g opacity={link}>{[0, 1, 2, 3].map((j) => <line key={j} x1={x + 35 + j * 54} y1={y + 58} x2={x + 35 + j * 54} y2={y + 92} stroke="#4FD8F0" strokeWidth={4} />)}
    <line x1={x + 20} y1={y + 75} x2={x + 210} y2={y + 75} stroke="#4FD8F0" strokeWidth={3} /></g>
</g>);

// ── ref-hook：一櫃 AI 伺服器，系統廠想怎麼做就怎麼做？（三台各自抽出不同長度）──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, rk = on(f, T(o, "rack")), nv = on(f, T(o, "nv")), fr = on(f, T(o, "free"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(rk)}><rect x={40} y={CT + 10} width={250} height={196} fill="none" stroke={STEEL} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <MiniServer key={i} x={58} y={CT + 22 + i * 44} w={214} out={fr * [0, 26, 48, 14][i]} />)}</g>
    <line x1={346} y1={CT + 4} x2={346} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <Row x={380} y={CT + 56} t="一櫃 AI 伺服器（輝達晶片）" c={H.text2} a={Math.max(rk, nv)} />
    <Row x={380} y={CT + 128} t="系統廠想怎麼做" c={BLUE} a={fr} />
    <Row x={380} y={CT + 196} t="就怎麼做嗎？" c={H.amber} a={fr} />
  </Sv></Card>);
};
// ── ref-print：輝達先畫好參考藍圖，讓系統廠選用 ──
const Print: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nv = on(f, T(o, "nv")), pr = on(f, T(o, "print")), pk = on(f, T(o, "pick"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="nvidia" x={40} y={CT + 14} w={400} h={130} a={nv} lh={58} />
    <text x={240} y={CT + 186} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(nv)}>輝達</text>
    <line x1={480} y1={CT + 4} x2={480} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={al(pr)}><rect x={510} y={CT + 14} width={160} height={110} fill={BP} />
      <rect x={526} y={CT + 28} width={128} height={82} fill="none" stroke="#EAF2FF" strokeWidth={2.5} />
      {[0, 1, 2].map((i) => <rect key={i} x={536 + i * 40} y={CT + 40} width={30} height={34} fill="none" stroke="#EAF2FF" strokeWidth={2} strokeDasharray="5 3" />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${540 + i * 40},${CT + 92} l7,7 l13,-14`} fill="none" stroke="#2FBF71" strokeWidth={4} opacity={pk} />)}</g>
    <Row x={700} y={CT + 60} t="先畫好" c={BLUE} a={pr} />
    <Row x={700} y={CT + 112} t="參考藍圖" c={BLUE} a={pr} />
    <Row x={510} y={CT + 196} t="讓系統廠選用" c={H.amber} a={pk} />
  </Sv></Card>);
};
// ── ref-shop：公版店面設計圖三步（step 1 標好位置、2 照圖施工、3 大小自選）──
const Shop: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, st = Number((o as any).step ?? 1);
  const a = [Math.max(on(f, T(o, "pos")), on(f, T(o, "port"))), st >= 2 ? Math.max(on(f, T(o, "build")), on(f, T(o, "fit"))) : 0, st >= 3 ? on(f, T(o, "size")) : 0];
  const cur = st - 1, cw = 284, gx = 24;
  const head = ["標好位置", "照圖施工", "大小自選"], sub = [["設備放哪", "接口多大"], ["設備一送到", "就裝得上"], ["店面大小", "各店自己選"]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {[0, 1, 2].map((i) => { const x = gx + i * (cw + 30), lit = i === cur; return (<g key={i} opacity={i <= cur ? 1 : 0.35}>
      <rect x={x} y={CT + 8} width={cw} height={206} fill={lit ? "#FFF4DC" : "#FFFFFF"} stroke={lit ? H.amber : H.lineSoft} strokeWidth={lit ? 4 : 1.5} />
      <text x={x + 20} y={CT + 50} style={zh(30, lit ? H.text : H.text2, 900)}>{`${i + 1}. ${head[i]}`}</text>
      {i === 0 ? <g opacity={al(a[0])}><rect x={x + 20} y={CT + 70} width={120} height={80} fill="none" stroke={DARK} strokeWidth={2.5} />
        {[0, 1, 2].map((j) => <rect key={j} x={x + 28 + j * 38} y={CT + 80} width={28} height={26} fill="none" stroke="#38D9FF" strokeWidth={3} strokeDasharray="6 4" />)}
        <circle cx={x + 40} cy={CT + 135} r={6} fill="#E8613C" /><rect x={x + 70} y={CT + 129} width={12} height={12} fill="#E8613C" /><circle cx={x + 110} cy={CT + 135} r={9} fill="none" stroke="#E8613C" strokeWidth={3} /></g> : null}
      {i === 1 ? <g opacity={al(a[1])}><rect x={x + 20} y={CT + 70} width={120} height={80} fill="none" stroke={DARK} strokeWidth={2.5} />
        {[0, 1, 2].map((j) => <rect key={j} x={x + 28 + j * 38} y={CT + 80} width={28} height={26} fill="#B9C2CF" stroke={DARK} strokeWidth={2} />)}
        <Arr x1={x + 80} y={CT + 132} x2={x + 140} c={BLUE} /></g> : null}
      {i === 2 ? <g opacity={al(a[2])}>{[[16, 26, 40], [50, 34, 58], [92, 44, 76]].map(([dx, w, h], j) => <rect key={j} x={x + dx} y={CT + 150 - h} width={w} height={h} fill="none" stroke={DARK} strokeWidth={2.5} />)}</g> : null}
      <text x={x + 156} y={CT + 104} style={zh(24, H.text, 800)} opacity={al(a[i])}>{sub[i][0]}</text>
      <text x={x + 156} y={CT + 140} style={zh(24, H.text, 800)} opacity={al(a[i])}>{sub[i][1]}</text>
    </g>); })}
  </Sv></Card>);
};
// ── ref-mgx：輝達 LOGO＋機殼裡三種位置；step 2 系統廠挑選、100 多種組合（輝達說法）──
const Mgx: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, st = Number((o as any).step ?? 1), nv = on(f, T(o, "nv"));
  const g = on(f, T(o, "gpu")), c = on(f, T(o, "cpu")), d = on(f, T(o, "dpu")), hw = on(f, T(o, "how"));
  const pk = st >= 2 ? on(f, T(o, "pick")) : 0, mx = st >= 2 ? on(f, T(o, "mix")) : 0, mn = st >= 2 ? on(f, T(o, "many")) : 0;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="nvidia" x={24} y={CT + 14} w={300} h={100} a={nv} lh={44} />
    <text x={174} y={CT + 150} textAnchor="middle" style={zh(28, H.text, 900)} opacity={al(nv)}>輝達</text>
    <text x={174} y={CT + 196} textAnchor="middle" style={zh(24, H.text2, 800)} opacity={al(nv)}>先定好位置與接法</text>
    <line x1={350} y1={CT + 4} x2={350} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <rect x={374} y={CT + 10} width={330} height={150} fill="#EEF1F5" stroke={STEEL} strokeWidth={3} />
    <Cell x={388} y={CT + 22} w={128} h={124} c={BLUE} lit={g} t="繪圖晶片" />
    <Cell x={528} y={CT + 22} w={84} h={124} c={BLUE} lit={c} t="處理器" />
    <Cell x={624} y={CT + 22} w={68} h={124} c={H.amber} lit={d} t="網路" />
    <g opacity={hw}><line x1={516} y1={CT + 84} x2={528} y2={CT + 84} stroke="#C8743A" strokeWidth={5} /><line x1={612} y1={CT + 84} x2={624} y2={CT + 84} stroke="#C8743A" strokeWidth={5} /></g>
    <text x={539} y={CT + 196} textAnchor="middle" style={zh(24, H.text2, 800)} opacity={al(hw)}>放哪、怎麼接</text>
    <g opacity={st >= 2 ? 1 : 0.35}>
      <Row x={728} y={CT + 56} t="系統廠" c={BLUE} a={pk} />
      <text x={752} y={CT + 104} style={zh(26, H.text, 900)} opacity={al(mx)}>挑要搭哪幾種</text>
      <text x={736} y={CT + 160} style={zh(40, H.amber, 900)} opacity={al(mn)}>100 多種</text>
      <text x={736} y={CT + 200} style={zh(22, H.text2, 800)} opacity={al(mn)}>組合（輝達說法）</text>
    </g>
  </Sv></Card>);
};
// ── ref-hgx：輝達把八顆晶片裝在同一塊主板上、用高速通道連好｜系統廠包機殼、電源、散熱｜step 3 廚房比喻 ──
const Hgx: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, st = Number((o as any).step ?? 1), nv = on(f, T(o, "nv"));
  const ei = f - T(o, "eight"), n = Math.max(0, Math.min(8, Math.floor(ei / 7) + 1)), lk = on(f, T(o, "link"));
  const cs = st >= 2 ? on(f, T(o, "case")) : 0, ps = st >= 2 ? on(f, T(o, "psu")) : 0, cl = st >= 2 ? on(f, T(o, "cool")) : 0;
  const kt = st >= 3 ? on(f, T(o, "kit")) : 0, dc = st >= 3 ? on(f, T(o, "deco")) : 0;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="nvidia" x={24} y={CT + 14} w={220} h={76} a={nv} lh={34} />
    <text x={134} y={CT + 124} textAnchor="middle" style={zh(26, H.text, 900)} opacity={al(nv)}>輝達</text>
    <text x={134} y={CT + 162} textAnchor="middle" style={zh(22, H.text2, 800)} opacity={al(nv)}>八顆繪圖晶片</text>
    <text x={134} y={CT + 194} textAnchor="middle" style={zh(22, H.text2, 800)} opacity={al(nv)}>同一塊主板連好</text>
    <Board8 x={266} y={CT + 30} n={n} link={lk} />
    <line x1={520} y1={CT + 4} x2={520} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={st >= 2 ? 1 : 0.35}>
      <text x={544} y={CT + 40} style={zh(26, BLUE, 900)}>系統廠負責外圍</text>
      {["機殼", "電源", "散熱"].map((t, i) => { const a = [cs, ps, cl][i]; return (<g key={t} opacity={al(a)}>
        <rect x={544 + i * 128} y={CT + 58} width={116} height={52} fill={a > 0.5 && st === 2 ? "#FFF4DC" : "#FFFFFF"} stroke={a > 0.5 && st === 2 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 && st === 2 ? 4 : 1.5} />
        <text x={602 + i * 128} y={CT + 94} textAnchor="middle" style={zh(26, H.text, 900)}>{t}</text></g>); })}
    </g>
    <g opacity={st >= 3 ? 1 : 0.35}>
      <text x={544} y={CT + 156} style={zh(24, H.text, 900)} opacity={al(kt)}>像整套廚房先組好送來</text>
      <text x={544} y={CT + 196} style={zh(24, H.amber, 900)} opacity={al(dc)}>店家只管裝潢水電</text>
    </g>
  </Sv></Card>);
};
// ── ref-tw：華碩（左）、技嘉（右）LOGO 卡並排（與 3D 兩台伺服器左右對應）──
const Tw: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, as = on(f, T(o, "asus")), gb = on(f, T(o, "gb")), bd = on(f, T(o, "board"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="asus" x={24} y={CT + 12} w={436} h={120} a={as} lh={60} />
    <LogoPlate id="gigabyte" x={492} y={CT + 12} w={436} h={120} a={gb} lh={44} />
    <text x={242} y={CT + 172} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(as)}>華碩</text>
    <text x={710} y={CT + 172} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(gb)}>技嘉</text>
    <text x={476} y={CT + 212} textAnchor="middle" style={zh(26, H.amber, 900)} opacity={al(bd)}>都有用這塊主板做的伺服器</text>
  </Sv></Card>);
};
// ── ref-next：下一集，照圖裝第一層：機殼、電源、風扇 ──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, l1 = on(f, T(o, "l1")), it = [on(f, T(o, "case")), on(f, T(o, "psu")), on(f, T(o, "fan"))];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(l1)}><rect x={40} y={CT + 10} width={200} height={200} fill="none" stroke={STEEL} strokeWidth={4} />
      {[0, 1, 2].map((i) => <rect key={i} x={56} y={CT + 22 + i * 44} width={168} height={34} fill="#3A404B" opacity={0.35} />)}
      <rect x={56} y={CT + 156} width={168} height={42} fill="#FFF4DC" stroke={H.amber} strokeWidth={4} /></g>
    <line x1={280} y1={CT + 4} x2={280} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <Row x={310} y={CT + 56} t="照圖裝第一層" c={BLUE} a={l1} />
    {["機殼", "電源", "風扇"].map((t, i) => (<g key={t} opacity={al(it[i])}>
      <rect x={310 + i * 200} y={CT + 100} width={180} height={70} fill={it[i] > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={it[i] > 0.5 ? H.amber : H.lineSoft} strokeWidth={it[i] > 0.5 ? 4 : 1.5} />
      <text x={400 + i * 200} y={CT + 146} textAnchor="middle" style={zh(32, H.text, 900)}>{t}</text></g>))}
  </Sv></Card>);
};
// ── ref-cta：留言「參考設計」，我把完整解說傳給你（對話框＋四條虛線）──
const Cta: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)}><path d={`M40,${CT + 16} h560 a16,16 0 0 1 16,16 v120 a16,16 0 0 1 -16,16 h-470 l-34,34 v-34 h-56 a16,16 0 0 1 -16,-16 v-120 a16,16 0 0 1 16,-16 Z`} fill="#FFFFFF" stroke={H.amber} strokeWidth={4} />
      <text x={328} y={CT + 112} textAnchor="middle" style={zh(56, H.text, 900)}>留言「參考設計」</text></g>
    <g opacity={al(sd)}>{[0, 1, 2, 3].map((i) => <line key={i} x1={660} y1={CT + 40 + i * 36} x2={660 + 240 - (i % 2) * 60} y2={CT + 40 + i * 36} stroke={H.text2} strokeWidth={6} strokeDasharray="14 10" />)}
      <text x={660} y={CT + 200} style={zh(26, H.text, 900)}>完整解說傳給你</text></g>
  </Sv></Card>);
};

export const RefdesignSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "ref-hook": Hook, "ref-print": Print, "ref-shop": Shop, "ref-mgx": Mgx, "ref-hgx": Hgx, "ref-tw": Tw, "ref-next": Next, "ref-cta": Cta };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
