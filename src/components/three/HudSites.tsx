// 2026/12/04 tech-system-sites：系統廠系列第 6 集「組裝地點」的 2D 示意卡（overlay `section` 的 kind 以 "sites-" 開頭，Hud.tsx 轉過來）。寫法照 HudL6.tsx。
//   sites-hook 台灣｜墨西哥｜德州｜sites-recipe 本店定案→各地照著配方做、每家負責的菜不一定一樣｜sites-tw 緯創說法＋輝達說法（台灣小地圖多點匯一點）｜
//   sites-mx 鴻海＋墨西哥國旗＋瓜達拉哈拉一帶，念到輝達右側亮輝達｜sites-tx 輝達 2025/04 宣布＋鴻海、緯創｜sites-fw 緯創沃斯堡 2026/07 開幕｜
//   sites-mod 運算模組（輝達）｜sites-why 緯創董事長說的三點（限緯創）｜sites-news 留意兩件事＋常見分法小圖｜sites-next 下一集：筆電 vs 一櫃｜sites-cta 留言「組裝地點」。
// LOGO 卡只放 LOGO＋公司名；不放「無合作關係」聲明、不放查證日期；不寫產能、金額、櫃數、「最大」；德州不寫「整櫃」、不寫「達拉斯」。
import React from "react";
import { FONT_ZH } from "../../theme";
import { H, L, CARD_HEAD, CARD_CONTENT_TOP, cardTitleBox } from "./hudSkin";
import { EASE, tween } from "../anim";
import type { Model3D, Overlay3D, State3D } from "./engine";
import { Flag, LogoSvg, logoW, twPath } from "./Brand";

const zh = (px: number, color: string = H.text, w = 800): React.CSSProperties => ({ fontFamily: FONT_ZH, fontSize: px, fill: color, color, fontWeight: w, whiteSpace: "nowrap" });
const onC = (bg: string) => (bg === H.amber ? ((H as any).onAmber ?? H.onAccent) : H.onAccent);
type P = { o: Overlay3D; f: number; k: number; m: Model3D; s?: State3D };
const T = (o: Overlay3D, n: string) => ((o as any).t?.[n]?.at ?? o.at) as number;
const CT = CARD_CONTENT_TOP;
void CARD_HEAD;
const Card: React.FC<{ o: Overlay3D; k: number; W: number; Hh: number; children: React.ReactNode }> = ({ o, k, W, Hh, children }) => (
  <div style={{ position: "absolute", left: o.x ?? L.X, top: o.y ?? 900, width: W, height: Hh, opacity: k, background: H.cardCompare, border: `2px solid ${H.lineSoft}`, boxSizing: "border-box", overflow: "hidden" }}>
    {o.title ? <div style={{ ...zh(CARD_HEAD.px, onC(H.line), 800), ...cardTitleBox(), background: H.line, zIndex: 2 }}>{o.title}</div> : null}
    {o.tag ? <div style={{ position: "absolute", right: 16, top: 14, ...zh(28, H.text2, 600), zIndex: 2 }}>{o.tag}</div> : null}
    {children}
  </div>
);
const on = (f: number, at: number, d = 10) => tween(f, at, d, EASE.enter);
const BLUE = "#2F7FE0", STEEL = "#8E9BB0", TWC = "#1FB5A3", MXC = "#E59A3A", USC = "#4D63C6", PINK = "#FF4FA3";
const al = (a: number) => 0.35 + 0.65 * a;
const Sv: React.FC<{ W: number; Hh: number; children: React.ReactNode }> = ({ W, Hh, children }) => <svg width={W} height={Hh} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Row: React.FC<{ x: number; y: number; t: string; c: string; a: number; px?: number }> = ({ x, y, t, c, a, px = 30 }) => (
  <g opacity={al(a)}><rect x={x} y={y - px * 0.72} width={12} height={px * 0.72} fill={c} /><text x={x + 24} y={y} style={zh(px, H.text, 900)}>{t}</text></g>
);
const Arr: React.FC<{ x1: number; y: number; x2: number; c: string; w?: number }> = ({ x1, y, x2, c, w = 4 }) => { const d = Math.sign(x2 - x1) || 1; return (
  <g><line x1={x1} y1={y} x2={x2 - d * 8} y2={y} stroke={c} strokeWidth={w} /><path d={`M${x2},${y} L${x2 - d * 14},${y - 8} L${x2 - d * 14},${y + 8} Z`} fill={c} /></g>); };
// LOGO 白板：全程 100% 不透明（video_rules 審片反覆退件項：2D 卡 LOGO／國旗全程不透明），念到時框變琥珀色
const LogoPlate: React.FC<{ id: string; x: number; y: number; w: number; h: number; a: number; lh?: number; show?: number }> = ({ id, x, y, w, h, a, lh = 52, show }) => {
  if (show === undefined) show = a > 0.02 ? 1 : 0;
  const lw = Math.min(logoW(id, lh), w - 40), hh = lw < logoW(id, lh) ? lh * lw / logoW(id, lh) : lh;
  return (<g opacity={show}><rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={a > 0.5 ? H.amber : H.lineSoft} strokeWidth={a > 0.5 ? 4 : 1.5} />
    <LogoSvg id={id} x={x + (w - lw) / 2} y={y + (h - hh) / 2} h={hh} /></g>);
};
const Box: React.FC<{ x: number; y: number; w: number; h: number; t: string; a: number; hi?: boolean; px?: number; dash?: boolean }> = ({ x, y, w, h, t, a, hi, px = 28, dash }) => (<g opacity={al(a)}>
  <rect x={x} y={y} width={w} height={h} fill={hi && a > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={hi && a > 0.5 ? H.amber : dash ? BLUE : STEEL} strokeWidth={hi && a > 0.5 ? 4 : 2.5} strokeDasharray={dash ? "10 6" : undefined} />
  <text x={x + w / 2} y={y + h / 2 + px * 0.35} textAnchor="middle" style={zh(px, H.text, 900)}>{t}</text></g>);
// 地點列：國旗＋地名（念到才亮；國旗本身不透明，整列用 al 淡顯）
const Place: React.FC<{ x: number; y: number; code: string; t: string; c: string; a: number; px?: number }> = ({ x, y, code, t, c, a, px = 40 }) => (
  <g opacity={al(a)}><rect x={x} y={y} width={250} height={92} fill={a > 0.5 ? "#FFFFFF" : "#F4F6F9"} stroke={a > 0.5 ? c : H.lineSoft} strokeWidth={a > 0.5 ? 5 : 2} />
    <Flag code={code} h={34} x={x + 18} y={y + 29} asSvg /><text x={x + 18 + (code === "US" ? 65 : code === "MX" ? 60 : 51) + 14} y={y + 60} style={zh(px, H.text, 900)}>{t}</text></g>);

// ── sites-hook：AI 伺服器都在台灣組？→ 台灣｜墨西哥｜德州等地 ──
const Hook: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, q = on(f, T(o, "q")), ln = on(f, T(o, "line")), mx = on(f, T(o, "mx")), tx = on(f, T(o, "tx"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={30} y={CT + 46} style={zh(32, H.text, 900)} opacity={al(q)}>都在台灣組好嗎？</text>
    <text x={30} y={CT + 94} style={zh(30, H.text2, 800)} opacity={al(ln)}>組裝線已分到：</text>
    <Place x={30} y={CT + 120} code="TW" t="台灣" c={TWC} a={ln} />
    <Arr x1={288} y={CT + 166} x2={330} c={PINK} />
    <Place x={340} y={CT + 120} code="MX" t="墨西哥" c={MXC} a={mx} />
    <Arr x1={598} y={CT + 166} x2={640} c={PINK} />
    <Place x={650} y={CT + 120} code="US" t="德州" c={USC} a={tx} />
    <text x={930} y={CT + 46} textAnchor="end" style={zh(28, H.text2, 800)} opacity={al(tx)}>等地</text>
  </Sv></Card>);
};
// ── sites-recipe：餐廳在不同城市開分店 ──
const Recipe: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, sh = on(f, T(o, "shop")), nw = on(f, T(o, "new")), rc = on(f, T(o, "recipe")), ea = on(f, T(o, "each")), df = on(f, T(o, "diff"));
  const dish = ["整盤", "半成品", "湯品"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Box x={30} y={CT + 20} w={220} h={86} t="本店定案" a={nw} hi px={34} />
    <text x={140} y={CT + 140} textAnchor="middle" style={zh(28, H.text2, 800)} opacity={al(rc)}>寫成配方</text>
    <Arr x1={262} y={CT + 63} x2={330} c={BLUE} />
    {[0, 1, 2].map((i) => <Box key={i} x={344 + i * 196} y={CT + 20} w={180} h={86} t={`分店 ${["甲", "乙", "丙"][i]}`} a={Math.max(sh, ea)} px={30} />)}
    <text x={344} y={CT + 140} style={zh(28, H.text2, 800)} opacity={al(ea)}>各地照著配方做</text>
    {[0, 1, 2].map((i) => <Box key={`d${i}`} x={344 + i * 196} y={CT + 160} w={180} h={64} t={dish[i]} a={df} hi px={28} />)}
    <text x={30} y={CT + 204} style={zh(30, H.amber, 900)} opacity={al(df)}>負責的菜不一定一樣</text>
  </Sv></Card>);
};
// ── sites-tw：緯創總經理說法（12-04 定稿 51cbddea：台灣仍是最主要的量產與新產品導入據點；不寫「試做」）→ 輝達說法（零組件在台灣匯集，台灣小地圖多點匯一點）──
const Tw: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, wi = on(f, T(o, "wis")), np = on(f, T(o, "npi")), nv = on(f, T(o, "nv")), pa = on(f, T(o, "parts")), hb = on(f, T(o, "hub"));
  const ox = 760, oy = CT + 18, kk = 52;   // 台灣小地圖：每度緯度 52px
  const hub = [ox + (120.75 - 120.08) * kk * 0.906, oy + (25.3 - 23.9) * kk];
  const src: [number, number][] = [[121.45, 25.0], [120.25, 22.75], [120.55, 24.6], [121.2, 22.9]].map(([a, b]) => [ox + (a - 120.08) * kk * 0.906, oy + (25.3 - b) * kk]);
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="wistron" x={24} y={CT + 10} w={200} h={74} a={wi} lh={34} />
    <text x={240} y={CT + 46} style={zh(30, H.text, 900)} opacity={al(wi)}>緯創總經理說：</text>
    <text x={240} y={CT + 86} style={zh(30, H.text, 900)} opacity={al(np)}>台灣仍是量產與新產品導入主力</text>
    <LogoPlate id="nvidia" x={24} y={CT + 118} w={200} h={74} a={nv} lh={34} />
    <text x={240} y={CT + 154} style={zh(30, H.text, 900)} opacity={al(nv)}>輝達說：</text>
    <text x={240} y={CT + 194} style={zh(30, H.text, 900)} opacity={al(pa)}>機櫃零件在台灣匯集</text>
    <g opacity={al(Math.max(pa, hb))}><path d={twPath(ox, oy, kk)} fill="#DDF4F0" stroke={TWC} strokeWidth={3} />
      {src.map(([x, y], i) => <g key={i}><line x1={x} y1={y} x2={x + (hub[0] - x) * Math.min(1, hb * 1.0)} y2={y + (hub[1] - y) * Math.min(1, hb)} stroke={TWC} strokeWidth={4} strokeDasharray="8 6" /><circle cx={x} cy={y} r={7} fill={TWC} /></g>)}
      <circle cx={hub[0]} cy={hub[1]} r={11} fill={H.amber} stroke="#FFFFFF" strokeWidth={3} /></g>
    <text x={ox + 30} y={CT + 244} textAnchor="middle" style={zh(24, H.text2, 800)} opacity={al(hb)}>示意位置</text>
  </Sv></Card>);
};
// ── sites-mx：鴻海＋墨西哥（瓜達拉哈拉一帶）＋輝達整櫃伺服器（左右排、不疊）──
const Mx: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fx = on(f, T(o, "fox")), gd = on(f, T(o, "gdl")), as = on(f, T(o, "asm")), nv = on(f, T(o, "nv")), rk = on(f, T(o, "rack"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="foxconn" x={24} y={CT + 10} w={260} h={80} a={fx} lh={36} />
    <text x={154} y={CT + 124} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(fx)}>鴻海</text>
    <g opacity={al(gd)}><Flag code="MX" h={40} x={24} y={CT + 150} asSvg /><text x={104} y={CT + 182} style={zh(30, H.text, 900)}>墨西哥</text>
      <text x={24} y={CT + 226} style={zh(28, H.text2, 800)}>瓜達拉哈拉一帶</text></g>
    <line x1={320} y1={CT + 4} x2={320} y2={CT + 236} stroke={H.lineSoft} strokeWidth={3} />
    <text x={350} y={CT + 46} style={zh(30, H.text, 900)} opacity={al(as)}>在這裡組裝</text>
    <Box x={350} y={CT + 70} w={270} h={96} t="整櫃伺服器" a={rk} hi px={34} />
    <text x={350} y={CT + 204} style={zh(26, H.text2, 800)} opacity={al(rk)}>GB200 NVL72 整櫃</text>
    <LogoPlate id="nvidia" x={660} y={CT + 10} w={260} h={80} a={nv} lh={36} />
    <text x={790} y={CT + 124} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(nv)}>輝達伺服器</text>
  </Sv></Card>);
};
// ── sites-mxa：墨西哥這站，鴻海在瓜達拉哈拉一帶（地圖鏡頭；下一張卡換到組裝現場）──
const MxA: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, fx = on(f, T(o, "fox")), gd = on(f, T(o, "gdl"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="foxconn" x={24} y={CT + 10} w={300} h={90} a={fx} lh={40} />
    <text x={174} y={CT + 136} textAnchor="middle" style={zh(32, H.text, 900)} opacity={al(fx)}>鴻海</text>
    <line x1={360} y1={CT + 4} x2={360} y2={CT + 236} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={al(gd)}><Flag code="MX" h={56} x={392} y={CT + 24} asSvg /><text x={504} y={CT + 68} style={zh(40, H.text, 900)}>墨西哥</text>
      <rect x={392} y={CT + 116} width={420} height={84} fill={gd > 0.5 ? "#FFF4DC" : "#FFFFFF"} stroke={gd > 0.5 ? H.amber : STEEL} strokeWidth={gd > 0.5 ? 4 : 2} />
      <text x={602} y={CT + 170} textAnchor="middle" style={zh(36, H.text, 900)}>瓜達拉哈拉一帶</text></g>
  </Sv></Card>);
};
// ── sites-tx：輝達 2025/04 宣布在德州設廠，鴻海（休士頓）、緯創（德州）念到哪家亮哪家 ──
const Tx: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nv = on(f, T(o, "nv")), yr = on(f, T(o, "y25")), fx = on(f, T(o, "fox")), wi = on(f, T(o, "wis")), st = on(f, T(o, "set"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="nvidia" x={24} y={CT + 10} w={260} h={80} a={nv} lh={36} />
    <text x={154} y={CT + 124} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(nv)}>輝達</text>
    <text x={24} y={CT + 176} style={zh(34, H.amber, 900)} opacity={al(yr)}>2025/04 宣布</text>
    <text x={24} y={CT + 222} style={zh(28, H.text2, 800)} opacity={al(st)}>在德州設廠</text>
    <line x1={320} y1={CT + 4} x2={320} y2={CT + 236} stroke={H.lineSoft} strokeWidth={3} />
    <LogoPlate id="foxconn" x={350} y={CT + 10} w={270} h={80} a={fx} lh={34} />
    <text x={485} y={CT + 124} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(fx)}>鴻海・休士頓</text>
    <LogoPlate id="wistron" x={650} y={CT + 10} w={270} h={80} a={wi} lh={36} />
    <text x={785} y={CT + 124} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(wi)}>緯創・德州</text>
    <g opacity={al(Math.max(fx, wi))}><Flag code="US" h={34} x={350} y={CT + 176} asSvg /><text x={428} y={CT + 204} style={zh(28, H.text2, 800)}>輝達宣布的設廠名單</text></g>
  </Sv></Card>);
};
// ── sites-fw：緯創沃斯堡新廠 2026/07 開幕（與「2025/04 宣布」分兩鏡）──
const Fw: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, wi = on(f, T(o, "wis")), fw = on(f, T(o, "fw")), op = on(f, T(o, "open"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="wistron" x={24} y={CT + 10} w={260} h={80} a={wi} lh={40} />
    <text x={154} y={CT + 124} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(wi)}>緯創</text>
    <line x1={320} y1={CT + 4} x2={320} y2={CT + 236} stroke={H.lineSoft} strokeWidth={3} />
    <g opacity={al(fw)}><Flag code="US" h={40} x={350} y={CT + 20} asSvg /><text x={440} y={CT + 52} style={zh(36, H.text, 900)}>德州・沃斯堡新廠</text></g>
    <Box x={350} y={CT + 92} w={330} h={100} t="2026/07 開幕" a={op} hi px={40} />
    <text x={700} y={CT + 156} style={zh(28, H.text2, 800)} opacity={al(op)}>已開幕</text>
  </Sv></Card>);
};
// ── sites-mod：做輝達運算模組（GB300 超級晶片模組；兩顆繪圖晶片＋一顆處理器示意）──
const Mod: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nv = on(f, T(o, "nv")), md = on(f, T(o, "mod"));
  const x0 = 380, y0 = CT + 24;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <LogoPlate id="nvidia" x={24} y={CT + 10} w={260} h={80} a={nv} lh={36} show={1} />
    <text x={154} y={CT + 124} textAnchor="middle" style={zh(30, H.text, 900)} opacity={al(nv)}>輝達</text>
    <text x={24} y={CT + 176} style={zh(34, H.amber, 900)} opacity={al(md)}>運算模組</text>
    <text x={24} y={CT + 220} style={zh(26, H.text2, 800)} opacity={al(md)}>GB300 超級晶片模組</text>
    <g opacity={al(md)}><rect x={x0} y={y0} width={540} height={196} fill="#2F7A4A" stroke="#1F4F33" strokeWidth={3} />
      {[0, 1].map((i) => <g key={i}><rect x={x0 + 24 + i * 186} y={y0 + 24} width={160} height={124} fill="#C9CED8" stroke="#5E6B82" strokeWidth={3} />
        <rect x={x0 + 64 + i * 186} y={y0 + 50} width={80} height={72} fill="#3E4A60" />
        {[0, 1, 2, 3].map((j) => <rect key={j} x={x0 + 36 + i * 186 + (j % 2) * 112} y={y0 + 36 + Math.floor(j / 2) * 60} width={24} height={40} fill="#8D9BB5" />)}</g>)}
      <rect x={x0 + 404} y={y0 + 48} width={110} height={100} fill="#C9CED8" stroke="#5E6B82" strokeWidth={3} /><rect x={x0 + 430} y={y0 + 74} width={58} height={48} fill="#3E4A60" />
      <text x={x0 + 190} y={y0 + 190} textAnchor="middle" style={zh(24, "#FFFFFF", 800)}>繪圖晶片 ×2</text><text x={x0 + 459} y={y0 + 190} textAnchor="middle" style={zh(24, "#FFFFFF", 800)}>處理器</text></g>
  </Sv></Card>);
};
// ── sites-why：緯創董事長說的三點（限緯創）──
const Why: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, wi = on(f, T(o, "wis")), ld = on(f, T(o, "land")), mk = on(f, T(o, "mkt")), tr = on(f, T(o, "tariff"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    {(o as any).noLogo ? <><text x={144} y={CT + 70} textAnchor="middle" style={zh(32, H.text, 900)}>緯創董事長</text><text x={144} y={CT + 110} textAnchor="middle" style={zh(26, H.text2, 800)}>提到三點</text></>
      : <><LogoPlate id="wistron" x={24} y={CT + 10} w={240} h={74} a={wi} lh={36} />
        <text x={144} y={CT + 120} textAnchor="middle" style={zh(28, H.text, 900)} opacity={al(wi)}>緯創董事長</text></>}
    <text x={60} y={CT + 196} style={zh(90, H.lineSoft, 900)} opacity={al(wi)}>“</text>
    <line x1={290} y1={CT + 4} x2={290} y2={CT + 236} stroke={H.lineSoft} strokeWidth={3} />
    <Row x={320} y={CT + 52} t="台灣土地、電力有限" c={TWC} a={ld} px={34} />
    <Row x={320} y={CT + 128} t="市場在美國" c={USC} a={mk} px={34} />
    <Row x={320} y={CT + 204} t="美墨免稅協議不穩" c={MXC} a={tr} px={34} />
  </Sv></Card>);
};
// ── sites-news：看新聞留意兩件事＋層級小圖（常見分法）──
const News: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nw = on(f, T(o, "news")), op = on(f, T(o, "open")), ly = on(f, T(o, "lay"));
  const lv = [["L6", "主板"], ["L10", "整台"], ["L11", "整櫃"]];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <text x={30} y={CT + 44} style={zh(30, H.text2, 800)} opacity={al(nw)}>看到系統廠新聞，留意：</text>
    <Box x={30} y={CT + 70} w={200} h={84} t="開了沒" a={op} hi px={36} />
    <Box x={250} y={CT + 70} w={220} h={84} t="做哪一層" a={ly} hi px={36} />
    <line x1={500} y1={CT + 4} x2={500} y2={CT + 236} stroke={H.lineSoft} strokeWidth={3} />
    {lv.map(([a, b], i) => <g key={a} opacity={al(ly)}><rect x={530} y={CT + 166 - i * 66} width={300} height={56} fill="#FFFFFF" stroke={BLUE} strokeWidth={2.5} />
      <text x={550} y={CT + 204 - i * 66} style={zh(28, BLUE, 900)}>{a}</text><text x={640} y={CT + 204 - i * 66} style={zh(28, H.text, 900)}>{b}</text></g>)}
    <text x={530} y={CT + 252} style={zh(24, H.text2, 800)} opacity={al(ly)}>常見分法</text>
    <path d={`M850,${CT + 210} V${CT + 76}`} stroke={STEEL} strokeWidth={4} opacity={al(ly)} /><path d={`M850,${CT + 64} l-10,16 h20 Z`} fill={STEEL} opacity={al(ly)} />
  </Sv></Card>);
};
// ── sites-next：下一集：組筆電 vs 組一櫃伺服器 ──
const Next: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, nx = on(f, T(o, "next")), nb = on(f, T(o, "nb")), rk = on(f, T(o, "rack")), df = on(f, T(o, "diff"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(nb)}><rect x={60} y={CT + 40} width={240} height={140} rx={8} fill="#E2E8F0" stroke={STEEL} strokeWidth={4} /><rect x={78} y={CT + 56} width={204} height={108} fill="#5B8DEF" />
      <path d={`M30,${CT + 192} h300 l-24,22 h-252 Z`} fill="#C9CED8" stroke={STEEL} strokeWidth={3} /></g>
    <text x={180} y={CT + 246} textAnchor="middle" style={zh(28, H.text, 900)} opacity={al(nb)}>組筆電</text>
    <text x={476} y={CT + 136} textAnchor="middle" style={zh(56, H.amber, 900)} opacity={al(df)}>vs</text>
    <g opacity={al(rk)}><rect x={690} y={CT + 6} width={120} height={196} fill="#2B2F36" stroke={STEEL} strokeWidth={3} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={700} y={CT + 16 + i * 16.5} width={100} height={12} fill={i === 5 || i === 6 ? "#5E6B82" : "#8E9BB0"} />)}</g>
    <text x={750} y={CT + 246} textAnchor="middle" style={zh(28, H.text, 900)} opacity={al(rk)}>組一櫃伺服器</text>
    <text x={476} y={CT + 46} textAnchor="middle" style={zh(30, H.text2, 800)} opacity={al(nx)}>差在哪</text>
  </Sv></Card>);
};
// ── sites-cta：留言「組裝地點」 ──
const Cta: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 330, kw = on(f, T(o, "kw")), sd = on(f, T(o, "send"));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <g opacity={al(kw)}><path d={`M40,${CT + 16} h560 a16,16 0 0 1 16,16 v120 a16,16 0 0 1 -16,16 h-470 l-34,34 v-34 h-56 a16,16 0 0 1 -16,-16 v-120 a16,16 0 0 1 16,-16 Z`} fill="#FFFFFF" stroke={H.amber} strokeWidth={4} />
      <text x={328} y={CT + 112} textAnchor="middle" style={zh(52, H.text, 900)}>留言「組裝地點」</text></g>
    <g opacity={al(sd)}>{[0, 1, 2, 3].map((i) => <line key={i} x1={660} y1={CT + 40 + i * 36} x2={660 + 240 - (i % 2) * 60} y2={CT + 40 + i * 36} stroke={H.text2} strokeWidth={6} strokeDasharray="14 10" />)}
      <text x={660} y={CT + 200} style={zh(28, H.text, 900)}>完整解說傳給你</text></g>
  </Sv></Card>);
};

export const SitesSection: React.FC<P> = (p) => {
  const kd = String((p.o as any).kind);
  const M: Record<string, React.FC<P>> = { "sites-hook": Hook, "sites-recipe": Recipe, "sites-tw": Tw, "sites-mxa": MxA, "sites-mx": Mx, "sites-tx": Tx, "sites-fw": Fw, "sites-mod": Mod, "sites-why": Why, "sites-news": News, "sites-next": Next, "sites-cta": Cta };
  const C2 = M[kd]; return C2 ? <C2 {...p} /> : null;
};
