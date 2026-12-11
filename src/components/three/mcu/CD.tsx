// 2026/12/11 tech-type-mcu 段 C＋D（s4–s6）的 2D 卡（只准改本檔）。kind 一律 mc-cd-*，在下方 CD 表登記。
// 共用小工具從 ./common 取（Card、Sv、on、CT、zh、tAt、色票）；不准改 common.tsx、HudTypeMcu.tsx。
// mc-cd-btn（s4）：快洗鍵→輸入腳→MCU＋步驟表 4 格（第 1 格打勾）。
// mc-cd-sns（s5）：讀水位的訊號鏈「水位低→氣壓小→壓力感測器→ADC→核心」（閥還沒開），t.lv／air／sens／adc／core 依序亮（同幀 3D 對應的東西開始動）；
//   目前這一格琥珀底，走過的格子留青色框。
// mc-cd-drv（s6）：兩條控制鏈——上排「MCU→光耦合→TRIAC→交流線圈」（t.gate、t.valve、t.close）、下排「PWM→閘極驅動→逆變橋→馬達」＋回授（t.pwm、t.motor、t.fb）；
//   右側計時器：指針 t.valve→t.stop 轉一圈，t.stop 起「時間到 全停」（紅），t.strict 起打勾。
import React from "react";
import { Card, Sv, on, CT, zh, DARK, AMBER, TEAL, tAt, type P } from "./common";

const STEEL = "#8E9BB0", RED = "#D9484D";
const cw = (t: string) => [...t].reduce((a, ch) => a + (/[A-Za-z0-9↑]/.test(ch) ? 21 : 34), 0);
// 一格（膠囊）：還沒到＝淡灰框；目前＝琥珀底；走過＝青框
const Pill: React.FC<{ x: number; y: number; t: string; a?: number; e?: number; f: number; h: number }> = ({ x, y, t, a, e, f, h }) => {
  const w = cw(t) + 28, cur = a !== undefined && f >= a && (e === undefined || f < e), done = a !== undefined && e !== undefined && f >= e;
  const k = a === undefined ? 0 : on(f, a, 6);
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={12} fill={cur ? AMBER : "#FFFFFF"} fillOpacity={cur ? 0.35 + 0.65 * k : 1} stroke={cur ? AMBER : done ? TEAL : STEEL} strokeWidth={cur || done ? 4 : 2} />
    <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" style={zh(32, cur || done ? DARK : STEEL, 900)}>{t}</text>
  </g>);
};
const Ar: React.FC<{ x: number; y: number; lit: boolean }> = ({ x, y, lit }) => (
  <g><line x1={x} y1={y} x2={x + 20} y2={y} stroke={lit ? TEAL : STEEL} strokeWidth={4} /><path d={`M${x + 30},${y} L${x + 18},${y - 8} L${x + 18},${y + 8} Z`} fill={lit ? TEAL : STEEL} /></g>);
// 一排鏈：格子＋箭頭；beats[i]＝第 i 格亮起的幀；end＝最後一格熄的幀（沒給就一直亮）
const Chain: React.FC<{ x: number; y: number; items: string[]; beats: (number | undefined)[]; end?: number; f: number; h: number }> = ({ x, y, items, beats, end, f, h }) => {
  let cx = x; const out: React.ReactNode[] = [];
  items.forEach((t, i) => {
    const a = beats[i], e = i < items.length - 1 ? beats[i + 1] : end;
    out.push(<Pill key={`p${i}`} x={cx} y={y} t={t} a={a} e={e} f={f} h={h} />);
    cx += cw(t) + 28;
    if (i < items.length - 1) { out.push(<Ar key={`a${i}`} x={cx + 4} y={y + h / 2} lit={e !== undefined && f >= e} />); cx += 38; }
  });
  return <>{out}</>;
};

// 右上角「步驟 n／4」小牌（管家的步驟表走到第幾格；done＝這一格做完打勾）
const Step: React.FC<{ W: number; n: number; f: number; a?: number; done?: number }> = ({ W, n, f, a, done }) => {
  if (a === undefined) return null; const ok = done !== undefined && f >= done;
  return (<g opacity={on(f, a, 8)}>
    <text x={W - 150} y={CT - 22} textAnchor="end" style={zh(32, ok ? TEAL : DARK, 900)}>{`步驟 ${n}／4`}</text>
    {ok ? <g><circle cx={W - 126} cy={CT - 33} r={14} fill={TEAL} /><path d={`M${W - 133},${CT - 33} l5,6 l10,-12`} stroke="#fff" strokeWidth={3.5} fill="none" /></g> : null}
  </g>);
};

// mc-cd-btn（s4）：快洗鍵→輸入腳→MCU，t.press／pin／tick；下排：步驟表 4 格（照表），t.tick 第 1 格打勾
const Btn: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 180, sc = tAt(o, "scan"), pr = tAt(o, "press"), pin = tAt(o, "pin"), tk = tAt(o, "tick");
  const S = ["①按鍵", "②讀水位", "③開閥", "④轉馬達"];
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Step W={W} n={1} f={f} a={sc} done={tk} />
    <Chain x={18} y={CT + 2} items={["快洗鍵", "輸入腳", "MCU"]} beats={[pr, pin, tk]} f={f} h={48} />
    {S.map((t, i) => { const x = 18 + i * 232, cur = i === 0 ? tk === undefined || f < tk : i === 1 && tk !== undefined && f >= tk, ok = i === 0 && tk !== undefined && f >= tk;
      return (<g key={t}>
        <rect x={x} y={CT + 60} width={218} height={44} rx={10} fill={cur ? "#FFF3D1" : "#FFFFFF"} stroke={ok ? TEAL : cur ? AMBER : STEEL} strokeWidth={ok || cur ? 3 : 2} />
        <text x={x + 14} y={CT + 94} style={zh(32, ok || cur ? DARK : STEEL, 900)}>{t}</text>
        {ok ? <path d={`M${x + 178},${CT + 82} l8,9 l16,-18`} stroke={TEAL} strokeWidth={5} fill="none" opacity={on(f, tk!, 6)} /> : null}
      </g>); })}
  </Sv></Card>);
};

const Sns: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 180, b = ["lv", "air", "sens", "adc", "core"].map((n) => tAt(o, n));
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Step W={W} n={2} f={f} a={b[0]} done={b[4]} />
    <Chain x={22} y={CT + 6} items={["水位低", "氣壓小", "壓力感測器", "ADC", "核心"]} beats={b} f={f} h={52} />
    <text x={24} y={Hh - 14} style={zh(32, STEEL, 800)} opacity={on(f, b[1] ?? 0, 8)}>閥還沒開：先讀到「水位低」，下一步才開閥</text>
  </Sv></Card>);
};

const Drv: React.FC<P> = ({ o, f, k }) => {
  const W = o.w ?? 952, Hh = o.h ?? 180, g = tAt(o, "gate"), v = tAt(o, "valve"), cl = tAt(o, "close"), pw = tAt(o, "pwm"), mo = tAt(o, "motor"), fb = tAt(o, "fb"), st = tAt(o, "stop"), sr = tAt(o, "strict");
  const y1 = CT + 2, y2 = CT + 56, h = 48, stopped = st !== undefined && f >= st;
  const add = (x: number | undefined, d: number) => (x === undefined ? undefined : x + d);
  const u = v !== undefined && st !== undefined ? Math.min(1, Math.max(0, (f - v) / Math.max(1, st - v))) : 0, ang = u * Math.PI * 2;
  const step = pw !== undefined && f >= pw ? 4 : 3;
  return (<Card o={o} k={k} W={W} Hh={Hh}><Sv W={W} Hh={Hh}>
    <Step W={W} n={step} f={f} a={g} done={st} />
    {/* 上排閥路：MCU→光耦合→TRIAC→交流線圈（close＝水位到了閥關，整排轉青＝做完） */}
    <Chain x={18} y={y1} items={["MCU", "光耦合", "TRIAC", "交流線圈"]} beats={[g, add(g, 6), add(v, -6), v]} end={cl} f={f} h={h} />
    {/* 下排馬達路：PWM→閘極驅動→逆變橋→馬達，＋電流回授（綠） */}
    <Chain x={18} y={y2} items={["PWM", "閘極驅動", "逆變橋", "馬達"]} beats={[pw, add(pw, 3), mo, add(mo, 3)]} end={st} f={f} h={h} />
    {fb !== undefined && f >= fb ? (<g opacity={on(f, fb, 6)}>
      <path d={`M${622},${y2 + h / 2} l14,-8 l0,16 Z`} fill="#2FBF71" />
      <rect x={640} y={y2} width={96} height={h} rx={12} fill="#FFFFFF" stroke="#2FBF71" strokeWidth={4} />
      <text x={688} y={y2 + h / 2 + 12} textAnchor="middle" style={zh(32, DARK, 900)}>回授</text>
    </g>) : null}
    <line x1={W - 212} y1={CT + 2} x2={W - 212} y2={Hh - 8} stroke={STEEL} strokeWidth={2} opacity={0.5} />
    <g transform={`translate(${W - 172} ${CT + 52})`}>
      <circle r={38} fill="#FFFFFF" stroke={stopped ? RED : DARK} strokeWidth={4} />
      <rect x={-4} y={-37} width={8} height={12} fill={RED} />
      <line x1={0} y1={0} x2={28 * Math.sin(ang)} y2={-28 * Math.cos(ang)} stroke={DARK} strokeWidth={5} strokeLinecap="round" />
      <circle r={5} fill={DARK} />
    </g>
    <g opacity={stopped ? on(f, st!, 6) : 0}>
      <text x={W - 120} y={CT + 40} style={zh(32, RED, 900)}>時間到</text>
      <text x={W - 120} y={CT + 88} style={zh(32, RED, 900)}>全停</text>
    </g>
    {sr !== undefined && f >= sr ? (<g opacity={on(f, sr, 8)}>
      <circle cx={W - 34} cy={CT + 78} r={16} fill={TEAL} /><path d={`M${W - 42},${CT + 78} l6,7 l11,-13`} stroke="#fff" strokeWidth={4} fill="none" />
    </g>) : null}
  </Sv></Card>);
};

export const CD: Record<string, React.FC<P>> = { "mc-cd-btn": Btn, "mc-cd-sns": Sns, "mc-cd-drv": Drv };
