// 2026/12/04 tech-system-l6：系統廠系列第 3 集「第一層：準系統（L6）」的 2D 示意卡（overlay `section` 的 kind 以 "l6-" 開頭，Hud.tsx 轉過來）。寫法照 HudRefdesign.tsx。
//   l6-hook 先裝的是處理器嗎｜l6-shell 毛胚屋（格局、水電先做好，家具還沒搬進來）｜l6-bare 已裝好 vs 還沒裝（準系統）｜
//   l6-name 技嘉 LOGO＋業界常見分法、各家不同｜l6-hgx 輝達 LOGO＋裝滿繪圖晶片的主板→機殼→電源、風扇｜l6-why 為什麼先停在這（我們的整理）｜
//   l6-next 下一集：第二層｜l6-cta 留言「準系統」。
// LOGO 卡只放 LOGO＋公司名；畫面不放「無合作關係」聲明、不放查證日期；數字：只有「第一層、第二層」兩個序數，畫面不出現 L6 以外的數字。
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
const BLUE = "#2F7FE0", PCB = "#2F7A4A", NV = "#76B900", STEEL = "#8E9BB0", DARK = "#2B2F36";
const al = (a: number) => 0.35 + 0.65 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={al(a)}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
const LogoPlate: React.FC<{ id: string; x: number; y: number; w: number; h: number; a: number; lh?: number }> = ({ id, x, y, w, h, a, lh = 52 }) => {
  const lw = Math.min(logoW(id, lh), w - 48), hh = lw < logoW(id, lh) ? lh * lw / logoW(id, lh) : lh;
  return (<g opacity={al(a)}><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <LogoSvg id={id} x={x + (w - lw) / 2} y={y + (h - hh) / 2} h={hh} /></g>);
};
// 零件小塊：實線＝已裝好、虛線＝還沒裝
const Part: React.FC<{ x: number; y: number; w: number; h: number; t: string; a: number; done: boolean; px?: number }> = ({ x, y, w, h, t, a, done, px = 28 }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h} fill={done ? (a > 0.5 ? "#FFF4DC" : "#FFFFFF") : "#FFFFFF"} stroke={done ? (a > 0.5 ? H.amber : STEEL) : BLUE} strokeWidth={done ? (a > 0.5 ? 4 : 2) : 3} strokeDasharray={done ? undefined : "10 6"} />
  <text x={x + w / 2} y={y + h / 2 + px * 0.35} textAnchor="middle" style={zh(px, H.text, 900)}>{t}</text></g>);
const Board8: React.FC<{ x: number; y: number }> = ({ x, y }) => (<g>
  <rect x={x} y={y} width={230} height={150} fill={PCB} />
  {Array.from({ length: 8 }, (_, i) => { const cx = x + 14 + (i % 4) * 54, cy = y + (i < 4 ? 12 : 92); return <rect key={i} x={cx} y={cy} width={42} height={46} fill={NV} stroke={DARK} strokeWidth={2} />; })}
  {[0, 1, 2, 3].map((j) => <rect key={j} x={x + 22 + j * 54} y={y + 66} width={26} height={18} fill="#5E6B82" />)}
</g>);

// ── l6-hook：先裝的是處理器嗎？其實不是，先裝機殼、電源和風扇 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, cp = on(f, T(o, "cpu")), no = on(f, T(o, "no")), cs = on(f, T(o, "case")), ps = on(f, T(o, "psu")), fn = on(f, T(o, "fan"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Part x={40} y={CT + 40} w={250} h={110} t="處理器？" a={cp} done={false} px={36} />
    <Row x={40} y={CT + 196} t="其實不是" c={H.amber} a={no} />
    <line x1={330} y1={CT + 4} x2={330} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <text x={360} y={CT + 46} style={zh(28, H.text2, 800)} opacity={al(cs)}>先裝的是</text>
    <Part x={360} y={CT + 70} w={170} h={110} t="機殼" a={cs} done px={34} />
    <Part x={548} y={CT + 70} w={170} h={110} t="電源" a={ps} done px={34} />
    <Part x={736} y={CT + 70} w={170} h={110} t="風扇" a={fn} done px={34} />
  </Sv></Card>);
};
// ── l6-shell：毛胚屋 ──
const Shell: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, hs = on(f, T(o, "house")), pl = on(f, T(o, "plan")), pp = on(f, T(o, "pipe")), fu = on(f, T(o, "furn"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(hs)}><path d={`M40,${CT + 90} L170,${CT + 20} L300,${CT + 90} V${CT + 200} H40 Z`} fill="#F2EEE6" stroke={DARK} strokeWidth={4} />
      <rect x={110} y={CT + 130} width={120} height={70} fill="none" stroke={DARK} strokeWidth={3} /></g>
    <Row x={340} y={CT + 52} t="毛胚屋" c={H.text2} a={hs} />
    <Part x={340} y={CT + 80} w={180} h={64} t="格局做好" a={pl} done px={28} />
    <Part x={540} y={CT + 80} w={180} h={64} t="水電做好" a={pp} done px={28} />
    <Part x={740} y={CT + 80} w={190} h={64} t="家具還沒搬" a={fu} done={false} px={28} />
    <text x={340} y={CT + 196} style={zh(28, H.amber, 900)} opacity={al(fu)}>要住人還早</text>
  </Sv></Card>);
};
// ── l6-bare：準系統＝已裝好／還沒裝 ──
const Bare: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, a1 = on(f, T(o, "first")), cs = on(f, T(o, "case")), ps = on(f, T(o, "psu")), fn = on(f, T(o, "fan")), bd = on(f, T(o, "board")), cp = on(f, T(o, "cpu")), mm = on(f, T(o, "mem"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={30} y={CT + 36} style={zh(28, H.text2, 800)} opacity={al(a1)}>已裝好</text>
    <Part x={30} y={CT + 56} w={104} h={72} t="機殼" a={cs} done px={28} /><Part x={146} y={CT + 56} w={104} h={72} t="電源" a={ps} done px={28} />
    <Part x={262} y={CT + 56} w={104} h={72} t="風扇" a={fn} done px={28} /><Part x={378} y={CT + 56} w={104} h={72} t="主板" a={bd} done px={28} />
    <line x1={514} y1={CT + 4} x2={514} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <text x={540} y={CT + 36} style={zh(28, H.text2, 800)} opacity={al(cp)}>還沒裝</text>
    <Part x={540} y={CT + 56} w={180} h={72} t="處理器" a={cp} done={false} px={30} /><Part x={740} y={CT + 56} w={180} h={72} t="記憶體" a={mm} done={false} px={30} />
    <text x={30} y={CT + 192} style={zh(40, H.amber, 900)} opacity={al(Math.max(cp, mm))}>＝ 第一層</text>
  </Sv></Card>);
};
// ── l6-name：技嘉官網也叫準系統｜常見分法、各家不同 ──
const Name: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nm = on(f, T(o, "name")), cm = on(f, T(o, "common")), df = on(f, T(o, "diff")), gb = on(f, T(o, "gb"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Row x={30} y={CT + 56} t="這一層叫「準系統」" c={H.amber} a={nm} px={34} />
    <Row x={30} y={CT + 116} t="業界常見分法" c={BLUE} a={cm} />
    <Row x={30} y={CT + 172} t="各家說法不完全相同" c={BLUE} a={df} />
    <line x1={520} y1={CT + 4} x2={520} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <LogoPlate id="gigabyte" x={560} y={CT + 20} w={340} h={110} a={gb} lh={42} />
    <text x={730} y={CT + 176} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(gb)}>技嘉</text>
    <text x={730} y={CT + 212} textAnchor="middle" style={zh(24, H.text2, 800)} opacity={al(gb)}>官網也這樣分</text>
  </Sv></Card>);
};
// ── l6-hgx：輝達那塊裝滿繪圖晶片的主板→固定在機殼→接電源、風扇 ──
const Hgx: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, ba = on(f, T(o, "bare")), nv = on(f, T(o, "nv")), bd = on(f, T(o, "board")), cs = on(f, T(o, "case")), ps = on(f, T(o, "psu")), fn = on(f, T(o, "fan"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="nvidia" x={24} y={CT + 14} w={230} h={80} a={nv} lh={36} />
    <text x={139} y={CT + 128} textAnchor="middle" style={zh(28, H.text, 900)} opacity={al(nv)}>輝達</text>
    <text x={139} y={CT + 168} textAnchor="middle" style={zh(22, H.text2, 800)} opacity={al(ba)}>AI 伺服器準系統</text>
    <g opacity={al(bd)}><Board8 x={284} y={CT + 30} /></g>
    <Arr x1={524} y={CT + 105} x2={566} c={BLUE} />
    <Part x={576} y={CT + 20} w={170} h={64} t="固定在機殼" a={cs} done px={26} />
    <Part x={576} y={CT + 100} w={170} h={64} t="接好電源" a={ps} done px={26} />
    <Part x={576} y={CT + 180} w={170} h={36} t="接好風扇" a={fn} done px={22} />
    <text x={780} y={CT + 70} style={zh(24, H.text2, 800)} opacity={al(bd)}>裝滿繪圖晶片</text><text x={780} y={CT + 104} style={zh(24, H.text2, 800)} opacity={al(bd)}>的主板</text>
  </Sv></Card>);
};
// ── l6-why：為什麼先停在這（我們的整理）──
const Why: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, wy = on(f, T(o, "why")), sp = on(f, T(o, "spec")), cu = on(f, T(o, "cust")), kp = on(f, T(o, "keep")), hs = on(f, T(o, "house")), pk = on(f, T(o, "pick"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Part x={30} y={CT + 20} w={150} h={64} t="處理器" a={Math.max(wy, sp)} done={false} px={26} /><Part x={196} y={CT + 20} w={150} h={64} t="記憶體" a={Math.max(wy, sp)} done={false} px={26} />
    <Row x={30} y={CT + 128} t="規格常由客戶決定" c={BLUE} a={cu} px={28} />
    <Row x={30} y={CT + 184} t="先不裝才好改" c={H.amber} a={kp} px={28} />
    <line x1={490} y1={CT + 4} x2={490} y2={CT + 216} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={al(hs)}><path d={`M520,${CT + 80} L610,${CT + 24} L700,${CT + 80} V${CT + 160} H520 Z`} fill="#F2EEE6" stroke={DARK} strokeWidth={3} /></g>
    <text x={730} y={CT + 70} style={zh(26, H.text, 900)} opacity={al(hs)}>毛胚屋</text>
    <text x={730} y={CT + 112} style={zh(26, H.amber, 900)} opacity={al(pk)}>家具屋主挑</text>
  </Sv></Card>);
};
// ── l6-next：下一集，第二層 ──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nx = on(f, T(o, "next")), l2 = on(f, T(o, "l2")), ld = on(f, T(o, "load")), bt = on(f, T(o, "boot"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Part x={30} y={CT + 30} w={200} h={80} t="第一層" a={nx} done px={32} />
    <Arr x1={236} y={CT + 70} x2={290} c={BLUE} />
    <Part x={300} y={CT + 30} w={200} h={80} t="第二層" a={l2} done px={32} />
    <Row x={30} y={CT + 160} t="把處理器和記憶體裝進去" c={BLUE} a={ld} px={30} />
    <Row x={30} y={CT + 204} t="開機就能用的整台" c={H.amber} a={bt} px={30} />
    <g opacity={al(l2)}><rect x={560} y={CT + 20} width={150} height={190} fill="none" stroke={STEEL} strokeWidth={4} /><rect x={574} y={CT + 150} width={122} height={46} fill="#FFFFFF" stroke={BLUE} strokeWidth={3} />
      <rect x={574} y={CT + 94} width={122} height={46} fill={ld > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={H.amber} strokeWidth={4} strokeDasharray="10 6" /></g>
  </Sv></Card>);
};
// ── l6-cta：留言「準系統」 ──
const Cta: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)}><path d={`M40,${CT + 16} h560 a16,16 0 0 1 16,16 v120 a16,16 0 0 1 -16,16 h-470 l-34,34 v-34 h-56 a16,16 0 0 1 -16,-16 v-120 a16,16 0 0 1 16,-16 Z`} fill="#FFFFFF" stroke={H.amber} strokeWidth={4} />
      <text x={328} y={CT + 112} textAnchor="middle" style={zh(56, H.text, 900)}>留言「準系統」</text></g>
    <g opacity={al(sd)}>{[0, 1, 2, 3].map((i) => <line key={i} x1={660} y1={CT + 40 + i * 36} x2={660 + 240 - (i % 2) * 60} y2={CT + 40 + i * 36} stroke={H.text2} strokeWidth={6} strokeDasharray="14 10" />)}
      <text x={660} y={CT + 200} style={zh(26, H.text, 900)}>完整解說傳給你</text></g>
  </Sv></Card>);
};

export const L6Section: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "l6-hook": Hook, "l6-shell": Shell, "l6-bare": Bare, "l6-name": Name, "l6-hgx": Hgx, "l6-why": Why, "l6-next": Next, "l6-cta": Cta };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
