// node videos/tech-type-ai/gen-model.mjs → 寫 videos/tech-type-ai/model.json＋model-notes.md（科技透明圈 IC 種類第 2 集「AI 為什麼用顯示卡晶片」，2026/12/11）。1 單位≈示意。
// 共用積木（材質、BOX／PA／FAN／CHIP…）沿用 tech-ic-bringup/gen-model.mjs 前段；以下各站全部新寫（站別前綴一個小寫字母，genscript 依前綴切時間窗）：
//   k 開場（x 0）：手機晶片（接 T-1）縮到左上；顯示卡（PCB、金手指、背板、鰭片、熱管、導風罩、兩顆九葉風扇、擋板、供電接頭）從右滑入，風扇第 0 幀已在轉，氣流沿軸向吹進鰭片、從上緣排出
//   m 乘加（x 100）：直立黑板上矩陣 A（4×4）×矩陣 B（4×4）＝矩陣 C（4×4）；每拍亮 A 一列＋B 一行、C 一格；背後上萬格（104×104）念到「成千上萬」淡入、鏡頭拉遠
//   n CPU（x 200）：晶粒上 8 個大核心（控制／預測、運算、暫存器、L1/L2 快取細節）＋中間大塊 L3 快取＋記憶體控制器＋I/O 墊；題目卡從前方排隊一張張進，進一張亮一個核心
//   p GPU（x 300）：晶粒上 96 組 SM（每組 4×4＝16 個小核心，共 1536）＋中間 L2 快取帶＋左右記憶體介面；前方操場（草地、跑道、白線）72 個小學生，舉手與核心同步亮
//   q 對照（x 400）：左＝少數大核心＋10 張題目排隊、進度格一格一格慢慢亮；右＝很多小核心＋20 張題目一次清空、進度格一次全亮（無數字）
// 畫面不放任何公司名稱與 LOGO、不放數字、不放文字；沒有文字貼圖。
// 畫面不放任何公司名稱與 LOGO、不放數字、不放文字；沒有文字貼圖。隨機一律用 seeded rnd。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);

const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const pol = (aDeg, r) => [R2(r * Math.cos(aDeg * D2R)), R2(r * Math.sin(aDeg * D2R))];
let seed = 20270129;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const palette = {
  floorC: "#C9D2DE", panel: "#F3F5F8", panel2: "#E2E8F0", extC: "#D9DEE6", seam: "#8E9BB0", band: "#24324C", steel: "#7D8CA6", steel2: "#A9B5C7", dark: "#3E4A60",
  glassC: "#BFD3F2", lampY: "#F2B632", lampG: "#2FBF71", lampR: "#E5484D", screen: "#5B8DEF", rubber: "#2B2F36", gold: "#C9A24A", estop: "#D93A2B",
  frpC: "#3F7FC4", carbonC: "#4A4F58", roC: "#F4F6F8", waterC: "#4FA3E8", upwC: "#BFE9FF", rawC: "#C9B27A", impC: "#D9822B", ionC: "#E5484D", orgC: "#7A5A3A", bactC: "#3FBF4F",
  uvC: "#9B7CFF", quartzC: "#E6F2F6", beadA: "#E8A33C", beadB: "#B8562E", motorR: "#C8443A", motorB: "#3E7BD6", pipeW: "#E9EEF4", pipeCl: "#CFE7FA", gasPipe: "#D7DEE8",
  cableO: "#E8862B", powC: "#FFD34D", battC: "#2E3440", battG: "#3FD07A", porcC: "#8A4B2E", transC: "#6F8197", upsC: "#4A5468",
  aluC: "#C8CED8", lnC: "#F4F7FA", frostC: "#FFFFFF", n2C: "#7FE3E8", liqC: "#3A7BD5", soilC: "#B7946A", markY: "#F2B632", warnY: "#F2B632",
  chillC: "#3B8FE0", condC: "#E8743B", plumeC: "#FFFFFF", heatC: "#E5602B", pcbC: "#2F7A4A", ceramC: "#E8E2D4", siC: "#5E6B82", dieC: "#8D9BB5", padAu: "#D8B04A", needleC: "#D9DEE6",
  roofC: "#B9C2CF", grateC: "#9AA6B8", ffuC: "#F7FAFF", towerC: "#DCE3EC", markC: "#E8613C", insulC: "#D5DBE3", soilD: "#8B6B45", tankC: "#B9C9D8", n2wC: "#1F6A78",
};
const M = (kind, color, o = {}) => ({ kind, color, ...o });
const glowM = (c, op, ei = 1) => M("std", c, { emissive: c, ei, opacity: op, rough: 1, metal: 0 });
const materials = {
  floor: M("std", "floorC", { rough: 0.7, metal: 0.3, tex: "brushed", texScale: 3 }),
  panel: M("std", "panel", { rough: 0.55, metal: 0.05, env: 0.25 }), panel2: M("std", "panel2", { rough: 0.6, metal: 0.05, env: 0.2 }), ext: M("std", "extC", { rough: 0.6, metal: 0.1, env: 0.25 }),
  seam: M("std", "seam", { rough: 0.6, metal: 0.3 }), band: M("std", "band", { rough: 0.4, metal: 0.3, env: 0.4 }),
  steel: M("std", "steel", { rough: 0.35, metal: 0.85, env: 0.5 }), steel2: M("std", "steel2", { rough: 0.3, metal: 0.8, env: 0.6, tex: "brushed", texScale: 2 }),
  steelCut: M("phys", "steel2", { rough: 0.3, metal: 0.6, opacity: 0.42, env: 0.6 }),
  dark: M("std", "dark", { rough: 0.5, metal: 0.4, env: 0.3 }), rubber: M("std", "rubber", { rough: 0.9, metal: 0 }), gold: M("std", "gold", { rough: 0.3, metal: 0.9, env: 0.8 }),
  window: M("phys", "glassC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.3, env: 0.6 }), glassDark: M("std", "band", { rough: 0.1, metal: 0.4, env: 0.9 }),
  lampY: M("std", "lampY", { emissive: "lampY", ei: 0.4, rough: 0.4, metal: 0 }), lampG: M("std", "lampG", { emissive: "lampG", ei: 0.5, rough: 0.4, metal: 0 }),
  lampR: M("std", "lampR", { emissive: "lampR", ei: 0.9, rough: 0.4, metal: 0 }), lampOff: M("std", "seam", { rough: 0.4, metal: 0.1 }), estop: M("std", "estop", { rough: 0.4, metal: 0, emissive: "estop", ei: 0.15 }),
  screen: M("std", "screen", { emissive: "screen", ei: 0.5, rough: 0.3, metal: 0 }),
  frp: M("std", "frpC", { rough: 0.45, metal: 0.05, env: 0.35 }), carbon: M("std", "carbonC", { rough: 0.6, metal: 0.2 }), ro: M("std", "roC", { rough: 0.4, metal: 0.05, env: 0.3 }),
  pipeW: M("std", "pipeW", { rough: 0.35, metal: 0.05, env: 0.3 }), pipeCl: M("phys", "pipeCl", { rough: 0.1, metal: 0, clearcoat: 1, opacity: 0.4, env: 0.6 }),
  gasPipe: M("phys", "gasPipe", { rough: 0.2, metal: 0.6, clearcoat: 0.6, opacity: 0.45, env: 0.8 }), pipeBlue: M("std", "frpC", { rough: 0.35, metal: 0.4, env: 0.4 }),
  pipeGreen: M("std", "pcbC", { rough: 0.35, metal: 0.3, env: 0.4 }),
  water: M("phys", "waterC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.45, env: 0.6 }),
  upwDot: glowM("upwC", 0.95, 0.7), rawDot: glowM("rawC", 0.95, 0.4), impDot: glowM("impC", 0.95, 0.6), ionDot: glowM("ionC", 0.95, 0.6), orgDot: glowM("orgC", 0.95, 0.3),
  bact: M("std", "bactC", { emissive: "bactC", ei: 0.6, rough: 0.8, metal: 0 }),
  uv: glowM("uvC", 0.95, 1.2), quartz: M("phys", "quartzC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.55, env: 0.8 }),
  beadA: M("std", "beadA", { rough: 0.3, metal: 0, env: 0.5 }), beadB: M("std", "beadB", { rough: 0.3, metal: 0, env: 0.5 }),
  motorR: M("std", "motorR", { rough: 0.4, metal: 0.3, env: 0.4 }), motorB: M("std", "motorB", { rough: 0.4, metal: 0.3, env: 0.4 }),
  cable: M("std", "cableO", { rough: 0.5, metal: 0.1 }), powDot: glowM("powC", 0.95, 1.0), battDot: glowM("battG", 0.95, 1.0),
  porc: M("std", "porcC", { rough: 0.25, metal: 0, env: 0.6 }), trans: M("std", "transC", { rough: 0.45, metal: 0.4, env: 0.4 }), ups: M("std", "upsC", { rough: 0.5, metal: 0.3, env: 0.3 }),
  batt: M("std", "battC", { rough: 0.7, metal: 0.1 }),
  alu: M("std", "aluC", { rough: 0.3, metal: 0.8, env: 0.6, tex: "brushed", texScale: 2 }), aluCut: M("phys", "aluC", { rough: 0.3, metal: 0.5, opacity: 0.32, env: 0.6 }),
  ln: M("std", "lnC", { rough: 0.35, metal: 0.2, env: 0.5 }), frost: M("std", "frostC", { rough: 1, metal: 0, opacity: 0.85 }),
  n2Dot: glowM("n2C", 0.95, 0.8), liqDot: glowM("liqC", 0.95, 0.6), soil: M("phys", "soilC", { rough: 0.9, metal: 0, opacity: 0.42 }), soilD: M("std", "soilD", { rough: 0.95, metal: 0 }),
  chill: M("std", "chillC", { rough: 0.4, metal: 0.4, env: 0.4 }), cond: M("std", "condC", { rough: 0.4, metal: 0.4, env: 0.4 }), insul: M("std", "insulC", { rough: 0.5, metal: 0.6, env: 0.6 }),
  plume: glowM("plumeC", 0.75, 0.2), chillDot: glowM("chillC", 0.95, 0.7), condDot: glowM("condC", 0.95, 0.7), heat: glowM("heatC", 0.9, 0.9),
  pcb: M("std", "pcbC", { rough: 0.5, metal: 0.1 }), ceram: M("std", "ceramC", { rough: 0.5, metal: 0 }), si: M("std", "siC", { rough: 0.35, metal: 0.55, env: 0.7 }),
  die: M("std", "dieC", { rough: 0.3, metal: 0.5, env: 0.7 }), padAu: M("std", "padAu", { rough: 0.3, metal: 0.9, env: 0.8 }), needle: M("std", "needleC", { rough: 0.2, metal: 0.95, env: 0.9 }),
  roof: M("std", "roofC", { rough: 0.7, metal: 0.1 }), grate: M("std", "grateC", { rough: 0.5, metal: 0.6, env: 0.4 }), ffu: M("std", "ffuC", { rough: 0.4, metal: 0, emissive: "ffuC", ei: 0.15 }),
  tankP: M("std", "tankC", { rough: 0.45, metal: 0.35, env: 0.45 }),
  tower: M("std", "towerC", { rough: 0.6, metal: 0.05, env: 0.25 }), mark: M("std", "markC", { rough: 0.5, metal: 0, emissive: "markC", ei: 0.25 }),
  warnY: M("std", "warnY", { rough: 0.5, metal: 0, emissive: "warnY", ei: 0.2 }), airDot: glowM("upwC", 0.85, 0.5), edge: glowM("ffuC", 0.95, 0.5),
};

Object.assign(palette, { abfC: "#EFE4C8", abfCureC: "#D9C79A", siO2C: "#FFFFFF", cuC: "#C8743A", cuBrightC: "#E39A5C", coreC: "#C9C08A", fiberC: "#A89F68", smC: "#2E6B47", pcbC2: "#2F7A4A",
  resistC: "#3E6FD8", petC: "#D6ECF7", coverC: "#9FD0EE", laserC: "#FF3B30", plumeC2: "#B7B7B7", hbmC: "#5D6A80", dieC2: "#3B4658", interC: "#8D97A8", solderC: "#C9CDD4", ionC2: "#E39A5C", heaterC: "#F07A2B", etchC: "#7FD1C7", glassCoreC: "#A8DCD4", glassEdgeC: "#6FB8AE", modC: "#9FE8FF", kraftC: "#C9A66B" });
Object.assign(materials, {
  abf: M("std", "abfC", { rough: 0.8, metal: 0, env: 0.15 }), abfCure: M("std", "abfCureC", { rough: 0.7, metal: 0, env: 0.2 }), siO2: M("std", "siO2C", { rough: 0.3, metal: 0, env: 0.5 }),
  cu: M("std", "cuC", { rough: 0.3, metal: 0.9, env: 0.8 }), cuB: M("std", "cuBrightC", { rough: 0.25, metal: 0.9, env: 0.9, emissive: "cuBrightC", ei: 0.15 }),
  core: M("std", "coreC", { rough: 0.7, metal: 0, env: 0.15 }), fiber: M("std", "fiberC", { rough: 0.6, metal: 0, env: 0.2 }), sm: M("std", "smC", { rough: 0.4, metal: 0.05, env: 0.4 }),
  resist: M("std", "resistC", { rough: 0.5, metal: 0, env: 0.3 }), pet: M("phys", "petC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.45, env: 0.7 }), cover: M("phys", "coverC", { rough: 0.1, metal: 0, clearcoat: 1, opacity: 0.6, env: 0.6 }),
  laser: M("std", "laserC", { emissive: "laserC", ei: 1.4, rough: 1, metal: 0, opacity: 0.8 }), laserDot: glowM("laserC", 0.95, 1.2), plumeDot: glowM("plumeC2", 0.8, 0.2),
  hbm: M("std", "hbmC", { rough: 0.4, metal: 0.5, env: 0.5 }), die2: M("std", "dieC2", { rough: 0.3, metal: 0.6, env: 0.7 }), inter: M("std", "interC", { rough: 0.35, metal: 0.6, env: 0.6 }),
  solder: M("std", "solderC", { rough: 0.25, metal: 0.95, env: 0.9 }), ionDot2: glowM("ionC2", 0.95, 0.8), heater: M("std", "heaterC", { emissive: "heaterC", ei: 0.5, rough: 0.5, metal: 0 }),
  etchDot: glowM("etchC", 0.9, 0.6), etchFilm: glowM("etchC", 0.35, 0.3),
  kraft: M("std", "kraftC", { rough: 0.85, metal: 0 }), glassCore: M("phys", "glassCoreC", { rough: 0.04, metal: 0, clearcoat: 1, opacity: 0.5, env: 0.9 }), glassEdge: M("std", "glassEdgeC", { rough: 0.1, metal: 0, env: 0.8, opacity: 0.85 }),
  modDot: glowM("modC", 0.95, 1.2), crack: M("std", "laserC", { emissive: "laserC", ei: 0.6, rough: 0.6, metal: 0 }), hot: glowM("heaterC", 0.9, 0.9), coolDot: glowM("chillC", 0.95, 0.7), sigDot: glowM("powC", 0.95, 1.0), hole: M("std", "rubber", { rough: 1, metal: 0 }),
});

Object.assign(palette, { trayC: "#262B36", pocketC: "#151922", housC: "#3A4150", peiC: "#D8C49A", okC: "#2FBF71", badC: "#E5484D", sig2C: "#4FD8F0", lidC: "#B9C2CF", coldC: "#3B8FE0" });
Object.assign(materials, {
  tray: M("std", "trayC", { rough: 0.7, metal: 0.05 }), pocket: M("std", "pocketC", { rough: 0.9, metal: 0 }),
  hous: M("phys", "housC", { rough: 0.3, metal: 0.1, clearcoat: 0.6, opacity: 0.36, env: 0.6 }), pei: M("std", "peiC", { rough: 0.55, metal: 0, env: 0.2 }),
  barrelCut: M("phys", "padAu", { rough: 0.25, metal: 0.7, opacity: 0.4, env: 0.8 }), okLamp: M("std", "okC", { emissive: "okC", ei: 0.6, rough: 0.4, metal: 0 }),
  badLamp: M("std", "badC", { emissive: "badC", ei: 0.6, rough: 0.4, metal: 0 }), sig2Dot: glowM("sig2C", 0.95, 1.0), lid: M("std", "lidC", { rough: 0.3, metal: 0.85, env: 0.7, tex: "brushed", texScale: 1 }),
  conn: M("std", "rubber", { rough: 0.6, metal: 0.1 }), kraftD: M("std", "kraftC", { rough: 0.95, metal: 0, emissive: "kraftC", ei: -0.0 }),
  cold: M("std", "coldC", { rough: 0.35, metal: 0.6, env: 0.6 }), pcbT: M("std", "pcbC", { rough: 0.5, metal: 0.1, tex: "traces", texScale: 2 }),
});
const parts = [], layers = [], anchors = {}, actions = {};
const P = (o) => { parts.push(o); return o; };
const LAY = (id, outline, bg) => layers.push({ id, z: 0, k: 0, outline, ...(bg ? { bg: true } : {}) });
const V = [90, 0, 0], HX = [0, 90, 0];
const BOX = (id, layer, x0, x1, y0, y1, z0, z1, mat, o = {}) => P({ id, layer, shape: "box", size: [R2(x1 - x0), R2(y1 - y0), R2(z1 - z0)], pos: [R2((x0 + x1) / 2), R2((y0 + y1) / 2), R2((z0 + z1) / 2)], mat, ...o });
const VC = (id, layer, R, y0, y1, mat, o = {}) => { const { x = 0, z = 0, ...r } = o; return P({ id, layer, shape: "cyl", size: [R, R2(y1 - y0)], rot: V, pos: [x, R2((y0 + y1) / 2), z], mat, ...r }); };
const VT = (id, layer, Ro, Ri, y0, y1, mat, o = {}) => { const { x = 0, z = 0, ...r } = o; return P({ id, layer, shape: "tube", size: [Ro, Ri, R2(y1 - y0)], rot: V, pos: [x, R2((y0 + y1) / 2), z], mat, ...r }); };
const HXC = (id, layer, R, x0, x1, y, z, mat, o = {}) => P({ id, layer, shape: "cyl", size: [R, R2(Math.abs(x1 - x0))], rot: HX, pos: [R2((x0 + x1) / 2), y, z], mat, ...o });
const ZC = (id, layer, R, z0, z1, x, y, mat, o = {}) => P({ id, layer, shape: "cyl", size: [R, R2(Math.abs(z1 - z0))], pos: [x, y, R2((z0 + z1) / 2)], mat, ...o });
const SPH = (id, layer, r, x, y, z, mat, o = {}) => P({ id, layer, shape: "sphere", size: [r], pos: [x, y, z], mat, ...o });
const RING = (n, r, a0 = 0, cx = 0, cz = 0) => Array.from({ length: n }, (_, i) => { const [x, z] = pol(a0 + (i * 360) / n, r); return [R2(x + cx), 0, R2(z + cz)]; });
const A = (layer, p, dx, dy) => ({ layer, p, dx, dy });
const PIPE = (id, layer, pts, r, mat, o = {}) => {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0, z0] = pts[i], [x1, y1, z1] = pts[i + 1];
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, L = Math.hypot(dx, dy, dz);
    const rot = Math.abs(dx) > 1e-6 ? HX : Math.abs(dy) > 1e-6 ? V : [0, 0, 0];
    P({ id: `${id}${i}`, layer, shape: "cyl", size: [r, R2(L)], rot, pos: [R2((x0 + x1) / 2), R2((y0 + y1) / 2), R2((z0 + z1) / 2)], mat, ...o });
    if (i > 0) SPH(`${id}J${i}`, layer, r * 1.18, x0, y0, z0, o.jmat ?? "steel");
  }
};
// 管夾：沿折線每隔 step 放一圈（彎頭＝球、管夾＝薄環），第 20 條④
const CLAMPS = (id, layer, pts, r, step, mat = "dark") => {
  const at = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0, z0] = pts[i], [x1, y1, z1] = pts[i + 1], L = Math.hypot(x1 - x0, y1 - y0, z1 - z0), n = Math.floor(L / step);
    for (let k = 1; k <= n; k++) { const u = k / (n + 1); at.push({ p: [R2(x0 + (x1 - x0) * u), R2(y0 + (y1 - y0) * u), R2(z0 + (z1 - z0) * u)], ax: Math.abs(x1 - x0) > 1e-6 ? "x" : Math.abs(y1 - y0) > 1e-6 ? "y" : "z" }); }
  }
  for (const ax of ["x", "y", "z"]) { const pp = at.filter((q) => q.ax === ax).map((q) => q.p); if (!pp.length) continue;
    P({ id: `${id}${ax}`, layer, shape: "tube", size: [r * 1.35, r * 0.95, 0.08], rot: ax === "x" ? HX : ax === "y" ? V : [0, 0, 0], pos: [0, 0, 0], at: pp, mat }); }
};
const WEAVE = (id, layer, x0, x1, yc, z, step = 0.25) => {
  P({ id: `${id}Wp`, layer, shape: "box", size: [R2(x1 - x0), 0.022, 0.008], pos: [R2((x0 + x1) / 2), yc, z], mat: "fiber" });
  P({ id: `${id}Wf`, layer, shape: "box", size: [R2(step * 0.8), 0.018, 0.01], pos: [0, 0, z + 0.002], at: Array.from({ length: Math.floor((x1 - x0) / step) }, (_, i) => [R2(x0 + step / 2 + i * step), R2(yc + (i % 2 ? 0.032 : -0.032)), 0]), mat: "fiber" });
};
const idsOf = (layer) => parts.filter((q) => q.layer === layer).map((q) => q.id);
const SPIRAL = (a0, cx, y, r0, r1, turns = 1.1) => Array.from({ length: 12 }, (_, i) => { const u = i / 11, [x, z] = pol(a0 + u * 360 * turns, r0 + (r1 - r0) * u); return [R2(x + cx), y, z]; });






// ═════ 本片材質 ═════
Object.assign(palette, { bpC: "#3D8BFF", bpLine: "#9CC6FF", deskC: "#C9A77C", legoB: "#2F6FD6", legoT: "#1FA39A", legoP: "#7E5BD6", legoY: "#F2B632", legoG: "#8E9BB0", paperC: "#FFFDF7", inkC: "#2B3A55",
  maskC: "#DDEFF3", chromeC: "#3B4250", housePl: "#E9F1FF", okC2: "#2FBF71", silkC: "#F4F6F8", sprBC: "#F2F5F8", dramC: "#22262E", indC: "#59606C", capC: "#A9B5C7", cofC: "#D99A2B", panelC: "#1D2433", fabC: "#E9EEF4" });
Object.assign(materials, {
  bp: glowM("bpC", 0.95, 0.9), bpSoft: glowM("bpLine", 0.55, 0.5), desk: M("std", "deskC", { rough: 0.6, metal: 0 }),
  legoB: M("std", "legoB", { rough: 0.3, metal: 0, env: 0.5 }), legoT: M("std", "legoT", { rough: 0.3, metal: 0, env: 0.5 }), legoP: M("std", "legoP", { rough: 0.3, metal: 0, env: 0.5 }),
  legoY: M("std", "legoY", { rough: 0.3, metal: 0, env: 0.5 }), legoG: M("std", "legoG", { rough: 0.35, metal: 0.1, env: 0.4 }),
  paper: M("std", "paperC", { rough: 0.9, metal: 0 }), ink: M("std", "inkC", { rough: 0.8, metal: 0 }), mask: M("phys", "maskC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.75, env: 0.8 }),
  chrome: M("std", "chromeC", { rough: 0.2, metal: 0.9, env: 0.8 }), okGlow: glowM("okC2", 0.95, 0.9), silk: M("std", "silkC", { rough: 0.6, metal: 0 }), sprB: M("std", "sprBC", { rough: 0.25, metal: 0.3, env: 0.6 }),
  dram: M("std", "dramC", { rough: 0.45, metal: 0.1, env: 0.3 }), ind: M("std", "indC", { rough: 0.4, metal: 0.5, env: 0.5 }), cap: M("std", "capC", { rough: 0.3, metal: 0.8, env: 0.6 }),
  cof: M("phys", "cofC", { rough: 0.3, metal: 0, clearcoat: 0.6, opacity: 0.85, env: 0.5 }), panelD: M("std", "panelC", { rough: 0.2, metal: 0.2, env: 0.7 }), fab: M("std", "fabC", { rough: 0.6, metal: 0.05, env: 0.25 }),
});

// ── 共用零件 ──
// 晶片封裝：基板（綠色防焊）＋錫球陣列（底面）＋上蓋或模封＋角落一號腳標記＋基板邊緣被動元件
const CHIP = (id, layer, x, y, z, w, d, o = {}) => {
  const t = o.t ?? 0.22, lid = o.lid ?? 0.7, lt = o.lt ?? 0.3, lmat = o.lmat ?? "lid", nb = o.nb ?? 8;
  BOX(`${id}Sub`, layer, x - w / 2, x + w / 2, y, y + t, z - d / 2, z + d / 2, o.smat ?? "sm");
  P({ id: `${id}Ball`, layer, shape: "sphere", size: [Math.min(w, d) / nb * 0.32], pos: [0, y - 0.02, 0], at: Array.from({ length: nb * nb }, (_, i) => [R2(x - w / 2 + (w / nb) * ((i % nb) + 0.5)), 0, R2(z - d / 2 + (d / nb) * (Math.floor(i / nb) + 0.5))]), mat: "solder" });
  BOX(`${id}Lid`, layer, x - (w * lid) / 2, x + (w * lid) / 2, y + t, y + t + lt, z - (d * lid) / 2, z + (d * lid) / 2, lmat);
  P({ id: `${id}Pin1`, layer, shape: "cyl", size: [Math.min(w, d) * 0.03, 0.01], pos: [R2(x - w * lid / 2 + w * 0.06), R2(y + t + lt + 0.005), R2(z + d * lid / 2 - d * 0.06)], mat: "seam" });
  if (o.caps !== false) P({ id: `${id}Cap`, layer, shape: "box", size: [w * 0.05, 0.06, d * 0.025], pos: [0, R2(y + t + 0.03), 0], at: Array.from({ length: 8 }, (_, i) => [R2(x - w * 0.35 + i * w * 0.1), 0, R2(z + d * 0.43)]), mat: "padAu" });
};
// 記憶體條：直立的板子、兩面各一排記憶體顆粒、金手指、插槽與兩端卡榫
const DIMM = (id, layer, x, y, z, len, h = 1.8, slot = true) => {
  if (slot) { BOX(`${id}Sl`, layer, x - 0.18, x + 0.18, y, y + 0.35, z - len / 2 - 0.4, z + len / 2 + 0.4, "dark");
    P({ id: `${id}Lt`, layer, shape: "box", size: [0.3, 0.6, 0.2], pos: [x, R2(y + 0.45), 0], at: [[0, 0, R2(z - len / 2 - 0.45)], [0, 0, R2(z + len / 2 + 0.45)]], mat: "panel2" }); }
  BOX(`${id}Bd`, layer, x - 0.05, x + 0.05, y + 0.3, y + 0.3 + h, z - len / 2, z + len / 2, "pcbT");
  BOX(`${id}Au`, layer, x - 0.055, x + 0.055, y + 0.3, y + 0.45, z - len / 2 + 0.1, z + len / 2 - 0.1, "padAu");
  P({ id: `${id}Ic`, layer, shape: "box", size: [0.09, h * 0.42, len / 10 * 0.8], pos: [0, R2(y + 0.3 + h * 0.55), 0], at: Array.from({ length: 8 }, (_, i) => [R2(x + (i < 4 ? 0.1 : -0.1)), 0, R2(z - len * 0.4 + (i % 4) * len * 0.27)]).concat(Array.from({ length: 4 }, (_, i) => [R2(x + 0.1), 0, R2(z - len * 0.27 + i * len * 0.27 - len * 0.13)])), mat: "dram" });
  BOX(`${id}Spd`, layer, x + 0.05, x + 0.1, y + 0.3 + h * 0.1, y + 0.3 + h * 0.25, z + len * 0.3, z + len * 0.36, "dram");
};
const BLOCK = (id, layer, x, y, z, w, d, h, mat, studs = true) => {   // 樂高式積木區塊：本體＋頂面凸點＋側面細線（電路區塊的標準元件列）
  BOX(`${id}B`, layer, x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2, mat);
  P({ id: `${id}Row`, layer, shape: "box", size: [w * 0.9, 0.025, 0.02], pos: [x, 0, R2(z + d / 2 + 0.005)], at: [0.25, 0.45, 0.65].map((u) => [0, R2(y + h * u), 0]), mat: "seam" });
  if (studs) { const nx = Math.max(1, Math.round(w / 0.8)), nz = Math.max(1, Math.round(d / 0.8));
    P({ id: `${id}St`, layer, shape: "cyl", size: [0.24, 0.18], pos: [0, R2(y + h + 0.09), 0], at: Array.from({ length: nx * nz }, (_, i) => [R2(x - w / 2 + (w / nx) * ((i % nx) + 0.5)), 0, R2(z - d / 2 + (d / nz) * (Math.floor(i / nx) + 0.5))]), mat }); }
};
const OUTLINE = (id, layer, x0, x1, z0, z1, y, t, mat) => {   // 水平線框（設計圖、插槽外框）
  P({ id: `${id}X`, layer, shape: "box", size: [R2(x1 - x0), t, t], pos: [R2((x0 + x1) / 2), y, 0], at: [[0, 0, z0], [0, 0, z1]], mat });
  P({ id: `${id}Z`, layer, shape: "box", size: [t, t, R2(z1 - z0)], pos: [0, y, R2((z0 + z1) / 2)], at: [[x0, 0, 0], [x1, 0, 0]], mat });
};
const VOUT = (id, layer, x0, x1, y0, y1, z, t, mat) => {   // 直立線框（螢幕裡的圖、房子線框）
  P({ id: `${id}H`, layer, shape: "box", size: [R2(x1 - x0), t, t], pos: [R2((x0 + x1) / 2), 0, z], at: [[0, y0, 0], [0, y1, 0]], mat });
  P({ id: `${id}V`, layer, shape: "box", size: [t, R2(y1 - y0), t], pos: [0, R2((y0 + y1) / 2), z], at: [[x0, 0, 0], [x1, 0, 0]], mat });
};
const PED = (id, layer, x, z, w = 4.2, h = 1.6) => {   // 展示台：台座、頂板、前緣色條、腳墊
  BOX(`${id}_pedPd`, layer, x - w / 2, x + w / 2, 0, h, z - w / 2, z + w / 2, "panel"); BOX(`${id}_pedPt`, layer, x - w / 2 - 0.1, x + w / 2 + 0.1, h, h + 0.12, z - w / 2 - 0.1, z + w / 2 + 0.1, "band");
  BOX(`${id}_pedPc`, layer, x - w / 2, x + w / 2, h - 0.4, h - 0.25, z + w / 2, z + w / 2 + 0.02, "mark");
  P({ id: `${id}_pedPf`, layer, shape: "box", size: [0.4, 0.06, 0.4], pos: [0, 0.03, 0], at: [[x - w / 2 + 0.3, 0, z - w / 2 + 0.3], [x + w / 2 - 0.3, 0, z - w / 2 + 0.3], [x - w / 2 + 0.3, 0, z + w / 2 - 0.3], [x + w / 2 - 0.3, 0, z + w / 2 - 0.3]], mat: "rubber" });
};


// ═════ 本片材質 ═════
Object.assign(palette, { rackC: "#23272F", bezelC: "#2E333C", meshC: "#59606C", ledBC: "#3D8BFF", bpPaperC: "#1F4FA8", bpInkC: "#EAF2FF", woodC: "#B98A55", woodD: "#8E6638",
  tileC: "#E7E1D6", wallC: "#F2EEE6", plasterC: "#D9D2C5", ssC: "#C5CCD4", dashC: "#38D9FF", decorC: "#C9A27A", nvC: "#76B900", nvSoftC: "#8FB36A", gunmC: "#5C6676", thumbC: "#9AA3B0", cableBC: "#2F6FD6", cableYC: "#E8C23A",
  drinkR: "#D9483B", drinkB: "#2F7FE0", screenD: "#1D2433", gasC: "#E2B23A", hoseC: "#5C6470", pinC: "#D8B04A" });
Object.assign(materials, {
  rack: M("std", "rackC", { rough: 0.55, metal: 0.5, env: 0.35 }), bezel: M("std", "bezelC", { rough: 0.5, metal: 0.4, env: 0.3 }), mesh: M("std", "meshC", { rough: 0.45, metal: 0.7, env: 0.4 }),
  ledB: M("std", "ledBC", { emissive: "ledBC", ei: 0.9, rough: 0.4, metal: 0 }), bpPaper: M("std", "bpPaperC", { rough: 0.85, metal: 0, emissive: "bpPaperC", ei: 0.25 }),
  bpInk: M("std", "bpInkC", { rough: 0.8, metal: 0, emissive: "bpInkC", ei: 0.55 }), wood: M("std", "woodC", { rough: 0.8, metal: 0 }), woodD: M("std", "woodD", { rough: 0.85, metal: 0 }),
  gunm: M("std", "gunmC", { rough: 0.35, metal: 0.7, env: 0.5, tex: "brushed", texScale: 2 }),
  tile: M("std", "tileC", { rough: 0.6, metal: 0, env: 0.2 }), wall: M("std", "wallC", { rough: 0.85, metal: 0 }), plaster: M("std", "plasterC", { rough: 0.95, metal: 0 }),
  ss: M("std", "ssC", { rough: 0.3, metal: 0.85, env: 0.7, tex: "brushed", texScale: 2 }), dash: glowM("dashC", 0.95, 1.0), decor: M("std", "decorC", { rough: 0.7, metal: 0 }),
  nvGlow: glowM("nvC", 0.95, 1.1), thumb: M("std", "thumbC", { rough: 0.6, metal: 0.3, env: 0.3 }), cableB: M("std", "cableBC", { rough: 0.5, metal: 0.1 }), cableY: M("std", "cableYC", { rough: 0.5, metal: 0.1 }),
  drinkR: M("std", "drinkR", { rough: 0.35, metal: 0.2, env: 0.5 }), drinkB: M("std", "drinkB", { rough: 0.35, metal: 0.2, env: 0.5 }), screenD: M("std", "screenD", { rough: 0.2, metal: 0.2, env: 0.7 }),
  gas: M("std", "gasC", { rough: 0.4, metal: 0.5, env: 0.5 }), hose: M("std", "hoseC", { rough: 0.6, metal: 0.2 }), pin: M("std", "pinC", { rough: 0.3, metal: 0.9, env: 0.8 }),
});

// ── 本片共用積木 ──
// 水平虛線框（地板、機殼地板上的「位置格」）：沿四邊排小段
const DASHRECT = (id, layer, x0, x1, z0, z1, y, t = 0.08, seg = 0.5, gap = 0.3, mat = "dash") => {
  const sx = [], sz = [];
  for (let x = x0; x + seg <= x1 + 1e-6; x += seg + gap) sx.push(R2(x + seg / 2));
  for (let z = z0; z + seg <= z1 + 1e-6; z += seg + gap) sz.push(R2(z + seg / 2));
  P({ id: `${id}X`, layer, shape: "box", size: [seg, t, t], pos: [0, y, 0], at: sx.flatMap((x) => [[x, 0, z0], [x, 0, z1]]), mat });
  P({ id: `${id}Z`, layer, shape: "box", size: [t, t, seg], pos: [0, y, 0], at: sz.flatMap((z) => [[x0, 0, z], [x1, 0, z]]), mat });
};
// 直立虛線框（藍圖紙上的格、機櫃第一層輪廓）
const VDASH = (id, layer, x0, x1, y0, y1, z, t = 0.06, seg = 0.4, gap = 0.25, mat = "dash") => {
  const sx = [], sy = [];
  for (let x = x0; x + seg <= x1 + 1e-6; x += seg + gap) sx.push(R2(x + seg / 2));
  for (let y = y0; y + seg <= y1 + 1e-6; y += seg + gap) sy.push(R2(y + seg / 2));
  P({ id: `${id}H`, layer, shape: "box", size: [seg, t, t], pos: [0, 0, z], at: sx.flatMap((x) => [[x, y0, 0], [x, y1, 0]]), mat });
  P({ id: `${id}V`, layer, shape: "box", size: [t, seg, t], pos: [0, 0, z], at: sy.flatMap((y) => [[x0, y, 0], [x1, y, 0]]), mat });
};
// 軸流風扇（面向 +z）：方框、外環、護網兩圈、輪轂、三支葉片橫條（繞輪轂轉）；回傳葉片 id
const FAN = (id, layer, x, y, z, s) => {
  const t = s * 0.08;
  P({ id: `${id}Fr`, layer, shape: "box", size: [s, t, s * 0.3], pos: [x, 0, z - s * 0.15], at: [[0, R2(y - s / 2 + t / 2), 0], [0, R2(y + s / 2 - t / 2), 0]], mat: "rubber" });
  P({ id: `${id}Fs`, layer, shape: "box", size: [t, s, s * 0.3], pos: [0, y, z - s * 0.15], at: [[R2(x - s / 2 + t / 2), 0, 0], [R2(x + s / 2 - t / 2), 0, 0]], mat: "rubber" });
  P({ id: `${id}Ring`, layer, shape: "tube", size: [s * 0.47, s * 0.43, s * 0.3], pos: [x, y, R2(z - s * 0.15)], mat: "rubber" });
  P({ id: `${id}Grl`, layer, shape: "tube", size: [s * 0.34, s * 0.32, 0.03], pos: [x, y, R2(z + 0.02)], at: [[0, 0, 0]], mat: "mesh" });
  P({ id: `${id}Grs`, layer, shape: "tube", size: [s * 0.2, s * 0.18, 0.03], pos: [x, y, R2(z + 0.02)], mat: "mesh" });
  P({ id: `${id}Spk`, layer, shape: "box", size: [s * 0.9, 0.03, 0.03], pos: [x, y, R2(z + 0.03)], at: [[0, 0, 0]], mat: "mesh" });
  P({ id: `${id}Spv`, layer, shape: "box", size: [0.03, s * 0.9, 0.03], pos: [x, y, R2(z + 0.03)], mat: "mesh" });
  P({ id: `${id}Hub`, layer, shape: "cyl", size: [s * 0.13, s * 0.22], pos: [x, y, R2(z - s * 0.12)], mat: "dark" });
  const bl = [];
  for (let k = 0; k < 3; k++) { bl.push(`${id}Bl${k}`); P({ id: `${id}Bl${k}`, layer, shape: "box", size: [s * 0.82, s * 0.13, 0.03], rot: [0, 0, k * 60 + 15], pos: [x, y, R2(z - s * 0.12)], mat: "dark" }); }
  P({ id: `${id}Scr`, layer, shape: "cyl", size: [s * 0.035, 0.04], pos: [0, 0, R2(z + 0.01)], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(x + a * s * 0.4), R2(y + b * s * 0.4), 0]), mat: "steel" });
  return bl;
};

// ═════ 本片材質 ═════
Object.assign(palette, { supC: "#2F7FE0", retC: "#D9484D", supDC: "#8FD0FF", retDC: "#FF8E86", dataC: "#D6F7FF", busCoverC: "#F2B632", crateC: "#C9A66B", roadC: "#3A3F48",
  truckC: "#E9EEF4", cabC: "#2F6FD6", tileFC: "#D5DBE3", concC: "#C9C2B6", glassBC: "#9FC4E8", waterFC: "#7FCBFF", lampWC: "#FFE9A8", tickC: "#2FBF71", needleRC: "#E5484D",
  plateC: "#D8DEE6", dialC: "#F7F8FA", primC: "#5FA37A" });
Object.assign(palette, { rackC: "#4A5466", trayC: "#414A5A", bezelC: "#2F3642" });   // 第一輪抽格太黑：機櫃改深灰
Object.assign(materials, {
  lidClear: M("phys", "glassBC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.16, env: 0.6 }),
  doorMesh: M("phys", "rackC", { rough: 0.5, metal: 0.4, opacity: 0.22, env: 0.4 }),
  sup: M("std", "supC", { rough: 0.35, metal: 0.55, env: 0.5 }), ret: M("std", "retC", { rough: 0.35, metal: 0.55, env: 0.5 }), prim: M("std", "primC", { rough: 0.4, metal: 0.5, env: 0.4 }),
  supDot: glowM("supDC", 0.95, 1.0), retDot: glowM("retDC", 0.95, 1.0), dataDot: glowM("dataC", 0.95, 1.1), powDot2: glowM("powC", 0.95, 1.1),
  busCover: M("phys", "busCoverC", { rough: 0.3, metal: 0, clearcoat: 0.6, opacity: 0.38, env: 0.5 }),
  crate: M("std", "crateC", { rough: 0.85, metal: 0 }), road: M("std", "roadC", { rough: 0.9, metal: 0 }), truck: M("std", "truckC", { rough: 0.4, metal: 0.3, env: 0.5 }),
  cab: M("std", "cabC", { rough: 0.35, metal: 0.3, env: 0.5 }), tileF: M("std", "tileFC", { rough: 0.6, metal: 0.2, env: 0.3 }), conc: M("std", "concC", { rough: 0.9, metal: 0 }),
  glassB: M("phys", "glassBC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.32, env: 0.7 }), lampW: M("std", "lampWC", { emissive: "lampWC", ei: 0.12, rough: 0.4, metal: 0 }),
  tick: glowM("tickC", 0.95, 0.9), needle: M("std", "needleRC", { rough: 0.4, metal: 0.2 }), plate: M("std", "plateC", { rough: 0.5, metal: 0.4, env: 0.4 }),
  dial: M("std", "dialC", { rough: 0.5, metal: 0, env: 0.3 }), ledOff: M("std", "seam", { rough: 0.4, metal: 0.1 }),
});

// 一組相同零件排在多個位置（at 為絕對座標，pos 歸零）
const PA = (id, layer, shape, size, pts, mat, o = {}) => P({ id, layer, shape, size: size.map(R2), pos: [0, 0, 0], at: pts.map((p) => p.map(R2)), mat, ...o });
// 軸向管段（只走 x／y／z 其中一軸），pts 折線、每個轉角放彎頭球；o.at＝整條管複製到多個位移
const PIPEA = (id, layer, pts, r, mat, o = {}) => {
  const offs = o.at ?? [[0, 0, 0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0, z0] = pts[i], [x1, y1, z1] = pts[i + 1], dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, L = Math.hypot(dx, dy, dz);
    const rot = Math.abs(dx) > 1e-6 ? HX : Math.abs(dy) > 1e-6 ? V : undefined;
    const c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
    P({ id: `${id}${i}`, layer, shape: "cyl", size: [r, R2(L)], ...(rot ? { rot } : {}), pos: [0, 0, 0], at: offs.map(([a, b, cc]) => [R2(c[0] + a), R2(c[1] + b), R2(c[2] + cc)]), mat });
    if (i > 0) PA(`${id}J${i}`, layer, "sphere", [r * 1.15], offs.map(([a, b, cc]) => [x0 + a, y0 + b, z0 + cc]), o.jmat ?? mat);
  }
};


// ═════ S-07 材質 ═════
Object.assign(palette, { epoxyC: "#BFC8D4", beltC: "#2B2F36", rollerC: "#A9B5C7", guideC: "#F2B632", lapC: "#B8C0CC", lapD: "#3A4150", keyC: "#262A31", padC: "#9EA7B4", scrC: "#4F86E8", scrUiC: "#CFE2FF",
  woodF: "#C9A77C", counterC: "#E9DFCF", crustC: "#C8843E", crustD: "#9A5A24", breadIn: "#F1D9A6", cardP: "#FFF8E8", cardInk: "#6B4A2B",
  tableT: "#E7E2D8", fabA: "#7DA7D9", fabB: "#3F6FAE", patC: "#F4EFE2", knifeC: "#D5DBE3", motorC: "#3E4A60", shirtC: "#7FA8DC", shirtS: "#F4F6F8", hangC: "#8E6638", tagC: "#F2B632",
  formC: "#E8DCC8", formD: "#6F5B46", suitC: "#2E3A55", suitL: "#3D4B6B", chalkC: "#FFFFFF", tapeC: "#F2C94C", pinC2: "#E5484D", threadC: "#F4F6F8",
  boardC: "#DCE3EC", bpC2: "#1F4FA8", bpW: "#EAF2FF", rulC: "#F2C94C", rulHiC: "#FFB020", boxC: "#C9A66B", boxD: "#A8844F", wrapC: "#CFE3F5", jackC: "#E5484D", palletC: "#B98A55" });
Object.assign(materials, {
  epoxy: M("std", "epoxyC", { rough: 0.55, metal: 0.1, env: 0.3 }), belt: M("std", "beltC", { rough: 0.85, metal: 0 }), roller: M("std", "rollerC", { rough: 0.3, metal: 0.85, env: 0.6 }),
  guide: M("std", "guideC", { rough: 0.5, metal: 0.1 }), lap: M("std", "lapC", { rough: 0.32, metal: 0.75, env: 0.6, tex: "brushed", texScale: 1 }), lapD: M("std", "lapD", { rough: 0.4, metal: 0.4, env: 0.4 }),
  key: M("std", "keyC", { rough: 0.6, metal: 0.05 }), pad: M("std", "padC", { rough: 0.25, metal: 0.3, env: 0.5 }), scr: M("screen", "scrC", { ei: 0.75 }), scrUi: M("std", "scrUiC", { emissive: "scrUiC", ei: 0.6, rough: 0.5, metal: 0 }),
  woodF: M("std", "woodF", { rough: 0.75, metal: 0 }), counter: M("std", "counterC", { rough: 0.6, metal: 0, env: 0.2 }), crust: M("std", "crustC", { rough: 0.7, metal: 0 }), crustD: M("std", "crustD", { rough: 0.8, metal: 0 }),
  breadIn: M("std", "breadIn", { rough: 0.9, metal: 0 }), cardP: M("std", "cardP", { rough: 0.9, metal: 0 }), cardInk: M("std", "cardInk", { rough: 0.8, metal: 0 }),
  tableT: M("std", "tableT", { rough: 0.7, metal: 0 }), fabA: M("std", "fabA", { rough: 0.9, metal: 0 }), fabB: M("std", "fabB", { rough: 0.9, metal: 0 }), pat: M("std", "patC", { rough: 0.95, metal: 0 }),
  knife: M("std", "knifeC", { rough: 0.2, metal: 0.95, env: 0.9 }), motor: M("std", "motorC", { rough: 0.45, metal: 0.4, env: 0.4 }), shirt: M("std", "shirtC", { rough: 0.85, metal: 0 }), shirtS: M("std", "shirtS", { rough: 0.85, metal: 0 }),
  hang: M("std", "hangC", { rough: 0.6, metal: 0 }), tag: M("std", "tagC", { rough: 0.6, metal: 0 }),
  form: M("std", "formC", { rough: 0.8, metal: 0 }), formD: M("std", "formD", { rough: 0.5, metal: 0.3, env: 0.4 }), suit: M("std", "suitC", { rough: 0.8, metal: 0 }), suitL: M("std", "suitL", { rough: 0.45, metal: 0.1, env: 0.3 }),
  chalk: M("std", "chalkC", { rough: 1, metal: 0, emissive: "chalkC", ei: 0.15 }), tape: M("std", "tapeC", { rough: 0.5, metal: 0 }), pin2: M("std", "pinC2", { rough: 0.3, metal: 0.2 }), thread: M("std", "threadC", { rough: 0.9, metal: 0 }),
  board: M("std", "boardC", { rough: 0.6, metal: 0.1 }), bp2: M("std", "bpC2", { rough: 0.85, metal: 0, emissive: "bpC2", ei: 0.25 }), bpW: M("std", "bpW", { rough: 0.8, metal: 0, emissive: "bpW", ei: 0.6 }),
  bpDash: glowM("bpW", 0.95, 0.8),
  rul: M("std", "rulC", { rough: 0.5, metal: 0 }), rulG: M("std", "steel2", { rough: 0.5, metal: 0.2 }), box: M("std", "boxC", { rough: 0.9, metal: 0 }), boxD: M("std", "boxD", { rough: 0.9, metal: 0 }), wrap: M("phys", "wrapC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.28, env: 0.7 }),
  jack: M("std", "jackC", { rough: 0.4, metal: 0.3, env: 0.4 }), pallet: M("std", "palletC", { rough: 0.85, metal: 0 }),
});
const ROTX = (p, a) => { const c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
const add = (a, b, k = 1) => [R2(a[0] + b[0] * k), R2(a[1] + b[1] * k), R2(a[2] + b[2] * k)];

// ═════ IC-3 材質 ═════
Object.assign(palette, { zCyanC: "#27B6C9", zYelC: "#EDB92C", zPurC: "#8B6CD9", paperBC: "#BCD6FF", gridC: "#56637C", pencilC: "#3B4558", ipC: "#2E3A55", ipPinC: "#FFD34D", dieTopC: "#9FB0CE",
  winC: "#1D2433", ln1C: "#4FD8F0", ln2C: "#FFC857", ln3C: "#EAF2FF", ln4C: "#6FE3A0", gateC: "#5B8DEF", wireC: "#2F6FD6", brickA: "#2F6FD6", brickB: "#1FA39A", brickC: "#E8B21A", brickD: "#D9484D", baseG: "#8E9BB0", cyanLight: "#9FEFF8" });
Object.assign(materials, {
  zCyan: M("std", "zCyanC", { rough: 0.5, metal: 0.05, opacity: 0.78, env: 0.3 }), zYel: M("std", "zYelC", { rough: 0.5, metal: 0.05, opacity: 0.78, env: 0.3 }), zPur: M("std", "zPurC", { rough: 0.5, metal: 0.05, opacity: 0.78, env: 0.3 }),
  paperB: M("phys", "paperBC", { rough: 0.9, metal: 0, opacity: 0.4 }), gridL: M("std", "gridC", { rough: 0.6, metal: 0.4 }), pencil: M("std", "pencilC", { rough: 0.7, metal: 0.1 }), ip: M("std", "ipC", { rough: 0.35, metal: 0.3, env: 0.5 }),
  ipPin: M("std", "ipPinC", { rough: 0.3, metal: 0.9, env: 0.8 }), dieTop: M("std", "dieTopC", { rough: 0.3, metal: 0.5, env: 0.7 }), win: M("std", "winC", { rough: 0.5, metal: 0.2, env: 0.4 }),
  ln1: glowM("ln1C", 0.95, 0.7), ln2: glowM("ln2C", 0.95, 0.7), ln3: glowM("ln3C", 0.95, 0.5), ln4: glowM("ln4C", 0.95, 0.7), gate: M("std", "gateC", { rough: 0.4, metal: 0.2, env: 0.5 }), wireB: glowM("wireC", 0.95, 0.8),
  brA: M("std", "brickA", { rough: 0.3, metal: 0, env: 0.5 }), brB: M("std", "brickB", { rough: 0.3, metal: 0, env: 0.5 }), brC: M("std", "brickC", { rough: 0.3, metal: 0, env: 0.5 }), brD: M("std", "brickD", { rough: 0.3, metal: 0, env: 0.5 }),
  baseG: M("std", "baseG", { rough: 0.5, metal: 0.1, env: 0.3 }), cyanL: glowM("cyanLight", 0.5, 0.4),
});

// ═════ IC-4 材質 ═════
Object.assign(palette, { redInkC: "#D93A2B", sheetC: "#FFFDF7", sheetLineC: "#9AA6B8", maskQC: "#CFE9F2", maskCrC: "#3B4250", loopC: "#38D9FF", costC: "#E8613C", costLoC: "#A9B5C7", costMidC: "#8E9BB0" });
Object.assign(materials, {
  redInk: M("std", "redInkC", { rough: 0.5, metal: 0, emissive: "redInkC", ei: 0.25 }), sheet: M("std", "sheetC", { rough: 0.95, metal: 0 }), sheetLine: M("std", "sheetLineC", { rough: 0.8, metal: 0 }),
  maskQ: M("phys", "maskQC", { rough: 0.04, metal: 0, clearcoat: 1, opacity: 0.55, env: 0.9 }), maskCr: M("std", "maskCrC", { rough: 0.2, metal: 0.9, env: 0.8 }),
  loop: glowM("loopC", 0.95, 1.0), costHi: M("std", "costC", { rough: 0.4, metal: 0.1, env: 0.4 }), costLo: M("std", "costLoC", { rough: 0.4, metal: 0.3, env: 0.4 }), costMid: M("std", "costMidC", { rough: 0.4, metal: 0.3, env: 0.4 }),
});
const info = {};
const ringPts = (cx, cz, half, n, y, off = 0) => { const pts = [], st = (2 * half) / n; for (let i = 0; i < n; i++) { const u = -half + st * (i + 0.5); pts.push([R2(cx + u), y, R2(cz - half + off)], [R2(cx + u), y, R2(cz + half - off)], [R2(cx - half + off), y, R2(cz + u)], [R2(cx + half - off), y, R2(cz + u)]); } return pts; };
const GRID = (id, layer, cx, cz, half, step, y, mat, t = 0.03) => {   // 細格線（俯視）
  const ls = []; for (let u = -half; u <= half + 1e-6; u += step) ls.push(R2(u));
  PA(`${id}X`, layer, "box", [2 * half, t, t], ls.map((u) => [cx, y, R2(cz + u)]), mat); PA(`${id}Z`, layer, "box", [t, t, 2 * half], ls.map((u) => [R2(cx + u), y, cz]), mat);
};
// 軸向線段組（只走 x 或 z）：segs＝[x0, z0, x1, z1]，畫成同一層的一組細長方塊
const SEGS = (id, layer, segs, cx, cz, y, w, h, mat) => segs.forEach(([x0, z0, x1, z1], i) => {
  const hz = Math.abs(z1 - z0) < 1e-6;
  BOX(`${id}${i}`, layer, cx + Math.min(x0, x1) - (hz ? 0 : w / 2), cx + Math.max(x0, x1) + (hz ? 0 : w / 2), y, y + h, cz + Math.min(z0, z1) - (hz ? w / 2 : 0), cz + Math.max(z0, z1) + (hz ? w / 2 : 0), mat);
});
// 小齒輪（面向 +z，繞 z 軸轉）：輪盤四塊方塊疊成圓、8 齒、輪轂；回傳零件 id 與 pivot
const GEAR = (id, layer, c, s) => {
  const ids = [];
  for (let i = 0; i < 4; i++) { ids.push(`${id}B${i}`); P({ id: `${id}B${i}`, layer, shape: "box", size: [R2(1.5 * s), R2(1.5 * s), 0.3], rot: [0, 0, i * 22.5], pos: c, mat: "steel2" }); }
  for (let i = 0; i < 8; i++) { const [x, y] = pol(i * 45, 1.0 * s); ids.push(`${id}T${i}`); P({ id: `${id}T${i}`, layer, shape: "box", size: [R2(0.5 * s), R2(0.4 * s), 0.3], rot: [0, 0, i * 45], pos: [R2(c[0] + x), R2(c[1] + y), c[2]], mat: "steel2" }); }
  ids.push(`${id}H`); P({ id: `${id}H`, layer, shape: "box", size: [R2(0.5 * s), R2(0.5 * s), 0.36], rot: [0, 0, 0], pos: c, mat: "dark" });
  return ids;
};

// ═════ IC-5 材質 ═════
Object.assign(palette, { plotC: "#38D9FF", roadZC: "#4FD8F0", roadXC: "#FFC857", hRoofC: "#EAF2FF", hotC: "#FF6A2B", hotBubC: "#FFB020", coolC: "#3B8FE0", roundC: "#38D9FF",
  gridScrC: "#9FC4E8", curC: "#FFFFFF", longC: "#FFC857", shortC: "#4FD8F0", carC: "#FFD34D" });
Object.assign(materials, {
  plot: glowM("plotC", 0.32, 0.35), roadZ: glowM("roadZC", 0.95, 0.7), roadX: glowM("roadXC", 0.95, 0.7), hRoof: M("std", "hRoofC", { rough: 0.5, metal: 0.1, env: 0.4 }),
  hotBub: glowM("hotBubC", 0.85, 1.0), hotRing: glowM("hotC", 0.8, 1.0), coolRing: glowM("coolC", 0.85, 0.8),
  longW: glowM("longC", 0.95, 0.7), shortW: glowM("shortC", 0.95, 0.8), roundOn: glowM("roundC", 0.95, 1.1),
  scrGrid: glowM("gridScrC", 0.55, 0.35), cursor: glowM("curC", 0.95, 0.8),
});

// ═════ IC-6 材質 ═════
Object.assign(palette, { stampC: "#D93A2B", sealC: "#C8302A", beamC: "#FFF1B8", fabWinC: "#FFE9A8", testC: "#F2B632", stripeWC: "#F4F6F8", okBandC: "#2FBF71" });
Object.assign(materials, {
  stamp: M("std", "stampC", { rough: 0.5, metal: 0, emissive: "stampC", ei: 0.35 }), stampBack: M("phys", "sheetC", { rough: 0.9, metal: 0, opacity: 0.85 }),
  seal: M("std", "sealC", { rough: 0.5, metal: 0, emissive: "sealC", ei: 0.3 }), beam: glowM("beamC", 0.35, 0.9), okBand: glowM("okBandC", 0.45, 0.6),
  test: M("std", "testC", { rough: 0.35, metal: 0, env: 0.5, emissive: "testC", ei: 0.15 }), stripeW: M("std", "stripeWC", { rough: 0.5, metal: 0 }),
  fabWin: M("std", "fabWinC", { emissive: "fabWinC", ei: 0.25, rough: 0.4, metal: 0 }),
});

// 站別中心（各站相隔 60，桌面 ±24；genscript 依前綴硬切時間窗，鏡頭不會同時拍到兩站）
const AX = 0, BX = 60, CX = 120, DX = 180, FX = 240, EX = 300;
const FLOOR = (pre, X) => { LAY(`${pre}Floor`, [40, 2, X, 0], true); BOX(`${pre}Desk`, `${pre}Floor`, X - 24, X + 24, -0.2, -0.02, -14, 12, "tableT"); };
const DH = 8, SUBH = 0.35, DIE_T = 1.05, TOP = DIE_T + 0.02, HB = TOP + 0.02, RW = 0.34;
const BASE = (pre, L, cx, cz) => {
  BOX(`${pre}Sub`, L, cx - DH - 2, cx + DH + 2, 0, SUBH, cz - DH - 2, cz + DH + 2, "sm");
  PA(`${pre}SubF`, L, "box", [0.34, 0.04, 0.34], ringPts(cx, cz, DH + 1.3, 24, SUBH + 0.02, 0), "padAu");
  PA(`${pre}SealX`, L, "box", [2 * DH + 0.6, 0.15, 0.3], [[cx, SUBH + 0.075, cz - DH - 0.15], [cx, SUBH + 0.075, cz + DH + 0.15]], "gold");
  PA(`${pre}SealZ`, L, "box", [0.3, 0.15, 2 * DH], [[cx - DH - 0.15, SUBH + 0.075, cz], [cx + DH + 0.15, SUBH + 0.075, cz]], "gold");
  BOX(`${pre}Die`, L, cx - DH, cx + DH, SUBH, DIE_T, cz - DH, cz + DH, "dieTop");
  PA(`${pre}Pad`, L, "box", [0.42, 0.04, 0.42], ringPts(cx, cz, DH - 0.55, 20, DIE_T + 0.02, 0), "padAu");
  GRID(`${pre}Fine`, L, cx, cz, DH - 1.2, 0.8, DIE_T + 0.01, "gridL", 0.02);
};
// 都市式版圖（IC-5 的排好電路圖，座標照抄）
const HOUSES = [
  [-6.7, -3.0, -6.7, -3.0, 0], [-1.6, 1.6, -6.7, -5.0, 1], [-1.6, 1.6, -4.6, -3.0, 1], [3.0, 6.7, -6.7, -5.0, 1], [3.0, 6.7, -4.6, -3.0, 1],
  [-6.7, -3.0, -1.6, 1.6, 1], [-1.6, 1.6, -1.6, 1.6, 0], [3.0, 4.65, -1.6, 1.6, 2], [5.05, 6.7, -1.6, 1.6, 2],
  [-6.7, -3.0, 3.0, 6.7, 0], [-1.6, -0.2, 3.0, 4.6, 2], [0.2, 1.6, 3.0, 4.6, 2], [-1.6, 1.6, 5.0, 6.7, 1], [3.0, 6.7, 3.0, 6.7, 0],
];
const KH = [1.3, 0.9, 0.55];
const HMAT = HOUSES.map(([, , , , k], i) => (k === 0 ? "brA" : k === 2 ? "brC" : i === 2 || i === 12 ? "legoP" : "brB"));
const ROADS = [[-2.3, -7.0, -2.3, 7.0], [2.3, -7.0, 2.3, 7.0], [-7.0, -2.3, 7.0, -2.3], [-7.0, 2.3, 7.0, 2.3]];
const STUBS = [
  [[-3.0, -4.8, -2.47, -4.8], [-2.13, -5.85, -1.6, -5.85], [-3.0, 0.6, -2.47, 0.6], [-2.13, -0.6, -1.6, -0.6], [-3.0, 4.8, -2.47, 4.8], [-2.13, 3.8, -1.6, 3.8]],
  [[1.6, -3.8, 2.13, -3.8], [2.47, -3.8, 3.0, -3.8], [1.6, 0.6, 2.13, 0.6], [2.47, -0.6, 3.0, -0.6], [1.6, 5.85, 2.13, 5.85], [2.47, 4.8, 3.0, 4.8], [1.6, 3.8, 2.13, 3.8]],
  [[4.85, -3.0, 4.85, -2.47], [5.85, -2.13, 5.85, -1.6], [5.85, 1.6, 5.85, 2.13], [-4.85, 2.47, -4.85, 3.0], [-4.85, 1.6, -4.85, 2.13]],
];
const HOUSE = (id, L, cx, cz, h, mat) => {
  const [x0, x1, z0, z1, k] = h, H = KH[k], X0 = cx + x0, X1 = cx + x1, Z0 = cz + z0, Z1 = cz + z1;
  BOX(`${id}B`, L, X0, X1, HB, HB + H, Z0, Z1, mat);
  BOX(`${id}C`, L, X0 + 0.15, X1 - 0.15, HB + H, HB + H + 0.08, Z0 + 0.15, Z1 - 0.15, "hRoof");
  const nr = Math.max(1, Math.floor((z1 - z0 - 0.5) / 0.45));
  PA(`${id}R`, L, "box", [x1 - x0 - 0.6, 0.03, 0.06], Array.from({ length: nr }, (_, r) => [(X0 + X1) / 2, HB + H + 0.095, Z0 + 0.25 + ((z1 - z0 - 0.5) * (r + 0.5)) / nr]), "seam");
};
const CITY = (pre, cx, cz, HL, RL, o = {}) => {
  HOUSES.forEach((h, i) => HOUSE(`${pre}H${i}`, HL(i), cx, cz, h, HMAT[i]));
  ROADS.forEach((r, k) => {
    const up = k >= 2;
    SEGS(`${pre}Rd${k}_`, RL(k), [r], cx, cz, up ? TOP + 0.07 : TOP, RW, 0.05, o.road ?? (up ? "roadX" : "roadZ"));
    if (up) PA(`${pre}Via${k}`, RL(k), "box", [0.42, 0.03, 0.42], [-2.3, 2.3].map((x) => [cx + x, TOP + 0.135, cz + r[1]]), "padAu");
  });
  STUBS.forEach((g, j) => SEGS(`${pre}St${j}_`, RL(4 + j), g, cx, cz, TOP, 0.2, 0.05, o.stub ?? "roadZ"));
};
const CARP = (cx, y) => [
  [[cx - 2.3, y, -7.0], [cx - 2.3, y, 2.3], [cx + 2.3, y, 2.3], [cx + 2.3, y, 7.0]],
  [[cx - 7.0, y, -2.3], [cx + 2.3, y, -2.3], [cx + 2.3, y, -7.0]],
  [[cx + 7.0, y, 2.3], [cx - 2.3, y, 2.3], [cx - 2.3, y, 7.0]],
];
const segsOf = (pts) => pts.slice(0, -1).map((p, i) => [p[0], p[1], pts[i + 1][0], pts[i + 1][1]]);
const XYSEGS = (id, L, segs, z, w, d, mat) => segs.forEach(([x0, y0, x1, y1], i) => {   // 直立面上的線段
  const hy = Math.abs(y1 - y0) < 1e-6;
  BOX(`${id}${i}`, L, Math.min(x0, x1) - (hy ? 0 : w / 2), Math.max(x0, x1) + (hy ? 0 : w / 2), Math.min(y0, y1) - (hy ? w / 2 : 0), Math.max(y0, y1) + (hy ? w / 2 : 0), z - d / 2, z + d / 2, mat);
});

// ── 本片共用圖形（全部純幾何、無字）──
// 驗收單（直立、面向 +z）：硬紙板、白紙、上方夾子、rows 個空勾框＋右邊兩條橫線；hk＝紙板高（×s），多出來的高度留在下方（簽名章位置）
const FORM = (id, L, cx, cy, z, s, rows = 4, hk = 6.6) => {
  const W = 5.2 * s, H = hk * s, yt = cy + H / 2, yb = cy - H / 2;
  BOX(`${id}Bd`, L, cx - W / 2, cx + W / 2, yb, yt, z - 0.2, z, "kraft");
  BOX(`${id}Pp`, L, cx - W / 2 + 0.3 * s, cx + W / 2 - 0.3 * s, yb + 0.25 * s, yt - 0.6 * s, z, z + 0.04, "sheet");
  BOX(`${id}Cl`, L, cx - 1.0 * s, cx + 1.0 * s, yt - 0.75 * s, yt + 0.15 * s, z + 0.04, z + 0.18, "steel");
  const fx = R2(cx - W / 2 + 1.2 * s), ys = Array.from({ length: rows }, (_, i) => R2(yt - 1.55 * s - i * 1.25 * s));
  PA(`${id}K`, L, "ring", [0.95 * s, 0.95 * s, 0.06], ys.map((y) => [fx, y, z + 0.07]), "steel2", { wall: R2(0.11 * s), r: 0.08 });
  PA(`${id}Ln`, L, "box", [2.4 * s, 0.15 * s, 0.03], ys.flatMap((y) => [[cx + 0.75 * s, y + 0.2 * s, z + 0.055], [cx + 0.45 * s, y - 0.2 * s, z + 0.055]]), "sheetLine");
  return { fx, ys, zf: R2(z + 0.13), W, H, yb, yt };
};
const TICK = (id, L, x, y, z, s, mat = "tick") => {   // 綠勾（兩筆）
  P({ id: `${id}a`, layer: L, shape: "box", size: [R2(0.5 * s), R2(0.16 * s), 0.06], rot: [0, 0, -45], pos: [R2(x - 0.2 * s), R2(y - 0.08 * s), z], mat });
  P({ id: `${id}b`, layer: L, shape: "box", size: [R2(1.0 * s), R2(0.16 * s), 0.06], rot: [0, 0, 52], pos: [R2(x + 0.18 * s), R2(y + 0.14 * s), z], mat });
  return [`${id}a`, `${id}b`];
};
const XMARK = (id, L, x, y, z, s) => [45, -45].map((a, i) => (P({ id: `${id}${i}`, layer: L, shape: "box", size: [R2(1.05 * s), R2(0.16 * s), 0.06], rot: [0, 0, a], pos: [x, y, z], mat: "lampR" }), `${id}${i}`));
const STAR = (rO, rI) => Array.from({ length: 10 }, (_, i) => pol(90 + i * 36, i % 2 ? rI : rO));
const SEAL = (id, L, x, y, z, r) => {   // 圓形簽名章：外圈、內圈、五角星（面向 +z）
  P({ id: `${id}O`, layer: L, shape: "tube", size: [r, R2(r * 0.8), 0.08], pos: [x, y, z], mat: "seal" });
  P({ id: `${id}I`, layer: L, shape: "tube", size: [R2(r * 0.62), R2(r * 0.5), 0.08], pos: [x, y, z], mat: "seal" });
  P({ id: `${id}S`, layer: L, shape: "poly", size: [R2(r * 0.8), R2(r * 0.8), 0.08], pts: STAR(R2(r * 0.4), R2(r * 0.17)), pos: [x, y, z], mat: "seal" });
  return [`${id}O`, `${id}I`, `${id}S`];
};
// 燈頭（面向 +z）：左＝On（黃）、右＝Ok（綠），late＝右座再疊一顆紅燈；燈頭與熄燈在 base 層，亮燈各一層
const LAMP2 = (base, pre, hx, hy, hz, late = false) => {
  BOX(`${pre}LpH`, base, hx - 1.0, hx + 1.0, hy - 0.5, hy + 0.5, hz - 0.2, hz + 0.2, "bezel");
  PA(`${pre}LpO`, base, "cyl", [0.34, 0.06], [[hx - 0.5, hy, hz + 0.23], [hx + 0.5, hy, hz + 0.23]], "ledOff");
  const L = [[`${pre}On`, hx - 0.5, "lampY", 0.26], [`${pre}Ok`, hx + 0.5, "okLamp", 0.26]].concat(late ? [[`${pre}Late`, hx + 0.5, "lampR", 0.29]] : []);
  L.forEach(([id, x, m, dz]) => { LAY(id, [0.8, 0.3, x, hz]); P({ id: `${id}L`, layer: id, shape: "cyl", size: [0.35, 0.06], pos: [x, hy, R2(hz + dz)], mat: m }); });
};
const lampActs = (pre, late = false) => {
  actions[`${pre}OnGlow`] = { type: "pulse", parts: [`${pre}OnL`], color: "lampY", glow: 1.2, freq: 0.02, halo: 1.0, steady: true };
  actions[`${pre}OkGlow`] = { type: "pulse", parts: [`${pre}OkL`], color: "okC", glow: 1.4, freq: 0.02, halo: 1.4, steady: true };
  if (late) actions[`${pre}LateBlink`] = { type: "pulse", parts: [`${pre}LateL`], color: "lampR", glow: 1.6, freq: 1.5, halo: 1.5 };
};
// 平移（不轉）：rotate＋level，轉軸在正下方 H 處、左右對稱 → 起訖等高、中間拱起 sqrt(H²+(dx/2)²)−H；hold＝到位後停在那裡（run 的 ramp 幀數＝移動時間）
const SLIDE = (parts, x0, y0, dx, H = 120, o = {}) => ({ type: "rotate", parts, level: parts, axis: [0, 0, 1], pivot: [R2(x0 + dx / 2), R2(y0 - H)], hang: [[x0, y0], [x0, y0]], angle: R2((-2 * Math.atan(dx / 2 / H)) / D2R), hold: true, ...o });
const piv = (ids, p) => Object.fromEntries(ids.map((id) => [id, p]));
const cam = (x, y, z, d, elev) => ({ x, y, z, d, elev });


// ═════ T-2 材質 ═════
Object.assign(palette, { grassC: "#5DAA55", trackC: "#C8553D", lineWC: "#F7F7F2", skinC: "#F1C9A5", hairC: "#3A2A20", shirtR: "#E5484D", shirtB: "#3D8BFF", shirtY: "#F2B632",
  coatC: "#4A5468", capBC: "#1E2430", cellAC: "#3D7BD9", cellBC: "#1FA39A", cellCC: "#3A4254", boardBC: "#1B2233", sramC: "#8FA7C4", ctrlC: "#7E5BD6", aluBC: "#E8862B", regC: "#D8B04A",
  smC2: "#2E3A55", tensorC: "#2FBF71", l2C: "#6F8FB5", phyC: "#C9A24A", cardPC: "#FFFDF7", shroudC: "#2E333C", accentC: "#E8613C", finC: "#D5DBE3", airCC: "#8FD0FF", airHC: "#FF9A5C",
  phoneC: "#1D2433", handOC: "#FF7A1A", socC: "#30343C", glowAC: "#FFD34D", barC: "#3A4254" });
Object.assign(materials, {
  grass: M("std", "grassC", { rough: 0.95, metal: 0 }), track: M("std", "trackC", { rough: 0.9, metal: 0 }), lineW: M("std", "lineWC", { rough: 0.8, metal: 0 }),
  skin: M("std", "skinC", { rough: 0.8, metal: 0 }), hair: M("std", "hairC", { rough: 0.9, metal: 0 }),
  shirtR: M("std", "shirtR", { rough: 0.7, metal: 0 }), shirtB: M("std", "shirtB", { rough: 0.7, metal: 0 }), shirtY: M("std", "shirtY", { rough: 0.7, metal: 0 }),
  coat: M("std", "coatC", { rough: 0.7, metal: 0 }), capB: M("std", "capBC", { rough: 0.6, metal: 0 }),
  cellA: M("std", "cellAC", { rough: 0.5, metal: 0.1, emissive: "cellAC", ei: 0.15 }), cellB: M("std", "cellBC", { rough: 0.5, metal: 0.1, emissive: "cellBC", ei: 0.15 }),
  cellC: M("std", "cellCC", { rough: 0.5, metal: 0.1 }), boardB: M("std", "boardBC", { rough: 0.7, metal: 0.1 }),
  sram: M("std", "sramC", { rough: 0.35, metal: 0.5, env: 0.6 }), ctrl: M("std", "ctrlC", { rough: 0.4, metal: 0.2, env: 0.4 }), aluB: M("std", "aluBC", { rough: 0.4, metal: 0.2, env: 0.4 }),
  reg: M("std", "regC", { rough: 0.35, metal: 0.7, env: 0.6 }), smBlk: M("std", "smC2", { rough: 0.45, metal: 0.3, env: 0.4 }), tensor: M("std", "tensorC", { rough: 0.4, metal: 0.2, env: 0.4 }),
  l2: M("std", "l2C", { rough: 0.35, metal: 0.5, env: 0.6 }), phy: M("std", "phyC", { rough: 0.35, metal: 0.8, env: 0.7 }), cardP: M("std", "cardPC", { rough: 0.9, metal: 0 }),
  shroud: M("std", "shroudC", { rough: 0.45, metal: 0.5, env: 0.5 }), accent: M("std", "accentC", { rough: 0.4, metal: 0.2, emissive: "accentC", ei: 0.25 }),
  fin: M("std", "finC", { rough: 0.3, metal: 0.85, env: 0.7 }), airC: glowM("airCC", 0.9, 0.8), airH: glowM("airHC", 0.9, 0.8),
  phone: M("std", "phoneC", { rough: 0.3, metal: 0.5, env: 0.7 }), soc: M("std", "socC", { rough: 0.35, metal: 0.4, env: 0.6 }), glowA: glowM("glowAC", 0.95, 1.0), bar: M("std", "barC", { rough: 0.6, metal: 0.2 }), handO: glowM("handOC", 1, 1.1),
});


// ── 人形（簡化）：身體圓柱、頭、頭髮、兩腿；手臂分「放下」「舉起」兩層（swap 切換＝舉手）
const PEOPLE = (pre, pts, s, shirts, o = {}) => {
  const L = `${pre}`, Ld = `${pre}ArmDn`, Lu = `${pre}ArmUp`;
  const xs = pts.map((q) => q[0]), zs = pts.map((q) => q[2]), ol = [R2(Math.max(...xs) - Math.min(...xs) + 1), R2(Math.max(...zs) - Math.min(...zs) + 1), R2((Math.max(...xs) + Math.min(...xs)) / 2), R2((Math.max(...zs) + Math.min(...zs)) / 2)];
  for (const l of [L, Ld, Lu]) if (!layers.some((q) => q.id === l)) LAY(l, ol);
  const by = (k) => pts.filter((_, i) => i % shirts.length === k);
  shirts.forEach((m, k) => PA(`${pre}Body${k}`, L, "cyl", [0.32 * s, 0.9 * s], by(k).map(([x, y, z]) => [x, R2(y + 0.85 * s), z]), m, { rot: V }));
  PA(`${pre}Leg`, L, "box", [0.42 * s, 0.5 * s, 0.26 * s], pts.map(([x, y, z]) => [x, R2(y + 0.25 * s), z]), o.leg ?? "ink");
  PA(`${pre}Head`, L, "sphere", [0.26 * s], pts.map(([x, y, z]) => [x, R2(y + 1.55 * s), z]), "skin");
  PA(`${pre}Hair`, L, "sphere", [0.24 * s], pts.map(([x, y, z]) => [x, R2(y + 1.66 * s), R2(z - 0.06 * s)]), "hair");
  if (o.cap) { PA(`${pre}CapT`, L, "box", [0.72 * s, 0.05 * s, 0.72 * s], pts.map(([x, y, z]) => [x, R2(y + 1.84 * s), z]), "capB");
    PA(`${pre}CapB`, L, "cyl", [0.2 * s, 0.12 * s], pts.map(([x, y, z]) => [x, R2(y + 1.78 * s), z]), "capB", { rot: V }); }
  for (const sd of [-1, 1]) {
    PA(`${pre}AD${sd > 0 ? "R" : "L"}`, Ld, "box", [0.12 * s, 0.72 * s, 0.14 * s], pts.map(([x, y, z]) => [R2(x + sd * 0.4 * s), R2(y + 0.92 * s), z]), "skin");
    PA(`${pre}AU${sd > 0 ? "R" : "L"}`, Lu, "box", [0.16 * s, 0.9 * s, 0.16 * s], pts.map(([x, y, z]) => [R2(x + sd * 0.42 * s), R2(y + 1.8 * s), z]), "skin");
    PA(`${pre}HU${sd > 0 ? "R" : "L"}`, Lu, "sphere", [0.17 * s], pts.map(([x, y, z]) => [R2(x + sd * 0.42 * s), R2(y + 2.3 * s), z]), o.hand ?? "glowA");   // 舉起的手（亮黃，俯視也看得到）
  }
};

// ═════ 站 k：開場（x 0）：手機晶片（接上一集）＋顯示卡（直立面向鏡頭 +z）═════
const KX = 0, CX0 = KX + 1.5, CY0 = 5.2;
FLOOR("k", KX);
LAY("kCard", [16, 2, CX0, 0]);
BOX("kPcb", "kCard", CX0 - 7.2, CX0 + 7.2, CY0 - 2.3, CY0 + 2.3, -0.62, -0.48, "pcb");
BOX("kBack", "kCard", CX0 - 7.1, CX0 + 7.1, CY0 - 2.2, CY0 + 2.2, -0.8, -0.64, "gunm");
PA("kFinger", "kCard", "box", [0.12, 0.42, 0.16], Array.from({ length: 34 }, (_, i) => [CX0 - 3.6 + i * 0.19 + (i > 9 ? 0.25 : 0), CY0 - 2.5, -0.55]), "padAu");   // PCIe 金手指（有缺口）
BOX("kFingerB", "kCard", CX0 - 3.8, CX0 + 3.1, CY0 - 2.72, CY0 - 2.3, -0.62, -0.48, "pcb");
// 散熱鰭片：一片片直立薄鋁片，夾在導風罩與電路板之間；熱管穿過
PA("kFin", "kCard", "box", [0.05, 3.9, 0.95], Array.from({ length: 56 }, (_, i) => [CX0 - 6.7 + i * 0.24, CY0, -0.0]), "fin");
for (const [k, y] of [[0, -1.1], [1, -0.35], [2, 0.4], [3, 1.15]]) HXC(`kPipe${k}`, "kCard", 0.13, CX0 - 6.9, CX0 + 6.9, CY0 + y, -0.05, "cu");
P({ id: "kPipeU", layer: "kCard", shape: "cyl", size: [0.13, 0.26], rot: V, pos: [0, 0, -0.05], at: [-1.1, -0.35, 0.4, 1.15].map((y) => [R2(CX0 + 6.95), R2(CY0 + y + 0.0), 0]), mat: "cu" });
BOX("kBase", "kCard", CX0 - 2.0, CX0 + 2.0, CY0 - 1.6, CY0 + 1.6, -0.48, -0.38, "cu");   // 銅底座（貼晶片）
// 導風罩：上下條、兩端、中間隔條（挖出兩個風扇圓口），橘色飾條
BOX("kShT", "kCard", CX0 - 7.2, CX0 + 7.2, CY0 + 1.75, CY0 + 2.3, 0.48, 0.72, "shroud");
BOX("kShB", "kCard", CX0 - 7.2, CX0 + 7.2, CY0 - 2.3, CY0 - 1.75, 0.48, 0.72, "shroud");
BOX("kShL", "kCard", CX0 - 7.2, CX0 - 6.6, CY0 - 1.75, CY0 + 1.75, 0.48, 0.72, "shroud");
BOX("kShR", "kCard", CX0 + 6.6, CX0 + 7.2, CY0 - 1.75, CY0 + 1.75, 0.48, 0.72, "shroud");
BOX("kShM", "kCard", CX0 - 0.25, CX0 + 0.25, CY0 - 1.75, CY0 + 1.75, 0.48, 0.72, "shroud");
BOX("kAcc", "kCard", CX0 - 7.0, CX0 + 7.0, CY0 + 2.0, CY0 + 2.12, 0.72, 0.76, "accent");
// 擋板（I/O）與供電接頭
BOX("kBrk", "kCard", CX0 - 7.6, CX0 - 7.35, CY0 - 2.9, CY0 + 2.9, -0.9, 0.8, "steel2");
PA("kPort", "kCard", "box", [0.1, 0.5, 0.8], [[-1.6], [-0.6], [0.4], [1.4]].map(([y]) => [CX0 - 7.66, R2(CY0 + y), -0.05]), "dark");
BOX("kPwr", "kCard", CX0 + 3.6, CX0 + 5.0, CY0 + 2.3, CY0 + 2.75, -0.7, -0.1, "dark");
PA("kPwrPin", "kCard", "box", [0.16, 0.05, 0.16], Array.from({ length: 12 }, (_, i) => [R2(CX0 + 3.75 + (i % 6) * 0.22), R2(CY0 + 2.76), R2(-0.55 + Math.floor(i / 6) * 0.25)]), "padAu");
// 兩顆九葉風扇：外框環、輪轂、九片後掠扇葉（poly，繞輪轂轉）
const FAN9 = (id, L, x, y, z, R) => {
  P({ id: `${id}Ring`, layer: L, shape: "tube", size: [R + 0.12, R + 0.02, 0.24], pos: [x, y, z], mat: "shroud" });
  P({ id: `${id}Hub`, layer: L, shape: "cyl", size: [R * 0.28, 0.3], pos: [x, y, R2(z + 0.05)], mat: "dark" });
  P({ id: `${id}Cap`, layer: L, shape: "cyl", size: [R * 0.2, 0.04], pos: [x, y, R2(z + 0.22)], mat: "accent" });
  const ids = [`${id}Hub`, `${id}Cap`];
  for (let b = 0; b < 9; b++) {
    const a0 = -30, r0 = R * 0.28, r1 = R * 0.96, pts = [];   // 標準方位畫一片（中線≈0°），再用 rot 轉：先繞徑向軸 −25°（迎風角：前緣朝 +z、後緣朝 −z），再繞軸轉到 b×40°
    for (let u = 0; u <= 4; u++) { const r = r0 + (r1 - r0) * u / 4; pts.push(pol(a0 + u * 9, r)); }
    for (let u = 4; u >= 0; u--) { const r = r0 + (r1 - r0) * u / 4; pts.push(pol(a0 + 26 + u * 12, r)); }
    P({ id: `${id}Bl${b}`, layer: L, shape: "poly", size: [R * 2, R * 2, 0.05], pts, rot: [-25, 0, b * 40], pos: [x, y, R2(z + 0.02)], mat: "dark" }); ids.push(`${id}Bl${b}`);
  }
  return ids;
};
const fanL = FAN9("kFanL", "kCard", CX0 - 3.4, CY0, 0.6, 1.62), fanR = FAN9("kFanR", "kCard", CX0 + 3.4, CY0, 0.6, 1.62);
actions.kFanSpinL = { type: "rotate", parts: fanL, axis: [0, 0, -1], pivot: [CX0 - 3.4, CY0, 0.6], rps: 1.1 };
actions.kFanSpinR = { type: "rotate", parts: fanR, axis: [0, 0, -1], pivot: [CX0 + 3.4, CY0, 0.6], rps: 1.1 };
// 氣流（空氣）：前方冷空氣沿風扇軸向（−z）吹進鰭片 → 在鰭片間轉向、由上緣排出（熱，橘）
for (const [k, fx] of [["L", CX0 - 3.4], ["R", CX0 + 3.4]]) {
  actions[`kAirIn${k}`] = { type: "flow", layer: "kCard", path: [[fx - 0.6, CY0 + 0.4, 4.2], [fx - 0.6, CY0 + 0.4, 0.9]], n: 4, size: 0.2, shape: "dot", rate: 0.9, color: "airCC", track: false, lanes: 3, laneGap: 0.6, laneDir: [1, 0, 0] };
  actions[`kAirFan${k}`] = { type: "flow", layer: "kCard", path: [[fx, CY0, 4.6], [fx, CY0, 0.9]], n: 5, size: 0.18, shape: "dot", rate: 1.0, color: "airCC", track: false, lanes: 5, laneGap: 0.62, laneDir: [0, 1, 0], jitter: 0.5 };
  actions[`kAirOut${k}`] = { type: "flow", layer: "kCard", path: [[fx, CY0 + 0.6, 0.1], [fx, CY0 + 2.4, 0.1], [fx, CY0 + 4.0, 0.3]], n: 5, size: 0.13, shape: "dot", rate: 0.9, color: "airHC", track: false, lanes: 4, laneGap: 0.6, laneDir: [1, 0, 0] };
}
// 手機晶片（T-1 那顆）：手機機身輪廓＋SoC 封裝（基板、黑色封膠、一號腳、旁邊小電容），直立面向鏡頭
const PH = [KX - 3.6, 10.6, 4.6];   // CHK r1：手機晶片放大（往鏡頭靠）
LAY("kPhone", [4, 2, PH[0], PH[2]]);
P({ id: "kPhBody", layer: "kPhone", shape: "slab", size: [3.0, 5.6, 0.3], r: 0.45, pos: PH, mat: "phone" });
P({ id: "kPhScr", layer: "kPhone", shape: "slab", size: [2.7, 5.1, 0.04], r: 0.35, pos: [PH[0], PH[1], R2(PH[2] + 0.17)], mat: "glassDark" });
BOX("kSocSub", "kPhone", PH[0] - 0.95, PH[0] + 0.95, PH[1] - 0.95, PH[1] + 0.95, PH[2] + 0.2, PH[2] + 0.32, "sm");
BOX("kSocMold", "kPhone", PH[0] - 0.75, PH[0] + 0.75, PH[1] - 0.75, PH[1] + 0.75, PH[2] + 0.32, PH[2] + 0.5, "soc");
BOX("kSocDie", "kPhone", PH[0] - 0.42, PH[0] + 0.42, PH[1] - 0.42, PH[1] + 0.42, PH[2] + 0.5, PH[2] + 0.53, "si");
P({ id: "kSocP1", layer: "kPhone", shape: "cyl", size: [0.08, 0.02], pos: [R2(PH[0] - 0.6), R2(PH[1] + 0.6), R2(PH[2] + 0.51)], mat: "silk" });
PA("kSocCap", "kPhone", "box", [0.14, 0.08, 0.06], Array.from({ length: 6 }, (_, i) => [R2(PH[0] - 0.6 + i * 0.24), R2(PH[1] - 0.86), R2(PH[2] + 0.35)]), "padAu");
actions.kSocGlow = { type: "pulse", parts: ["kSocDie", "kSocMold"], color: "glowAC", glow: 0.9, freq: 1.2, halo: 1.8 };
actions.kSocBeat = { type: "pulse", parts: ["kSocDie", "kSocSub"], color: "#FFFFFF", glow: 1.6, freq: 2.0, halo: 2.4 };
// CHK r1：整張卡繞自己的中心轉 YAW 度（3/4 視角，在直式畫面裡投影變窄 → 可放大又整張入鏡）
const YAW = 48;
const ry = (p, c) => { const t = YAW * D2R, x = p[0] - c[0], z = p[2] - c[2]; return [R2(c[0] + x * Math.cos(t) + z * Math.sin(t)), p[1], R2(c[2] - x * Math.sin(t) + z * Math.cos(t))]; };
const ryV = (v) => { const t = YAW * D2R; return [R2(v[0] * Math.cos(t) + v[2] * Math.sin(t)), v[1], R2(-v[0] * Math.sin(t) + v[2] * Math.cos(t))]; };
const KC = [CX0, 0, 0];
for (const q of parts) if (q.layer === "kCard") {
  if (q.at) { const pp = q.pos ?? [0, 0, 0]; q.at = q.at.map((a) => ry([pp[0] + a[0], pp[1] + a[1], pp[2] + a[2]], KC)); q.pos = [0, 0, 0]; }
  else q.pos = ry(q.pos, KC);
  q.yaw = YAW;
}
for (const a of Object.values(actions)) if (a.layer === "kCard" && a.path) a.path = a.path.map((p) => ry(p, KC));
for (const a of [actions.kFanSpinL, actions.kFanSpinR]) { a.pivot = ry(a.pivot, KC); a.axis = ryV(a.axis); }
info.K = { X: KX, CX: CX0, CY: CY0, PH, YAW, CAM: cam(CX0, CY0, 0, 30, 6) };
Object.assign(anchors, { kCard: A("kCard", ry([CX0 + 5.5, CY0 + 2.3, 0.7], KC), 0, -90), kFan: A("kCard", ry([CX0 + 3.4, CY0 + 2.3, 0.7], KC), 0, -90), kPhone: A("kPhone", [PH[0], PH[1] - 2.9, PH[2]], 0, 90) });

// ═════ 站 m：乘加（x 100）：直立黑板＋矩陣 A × B ＝ C；背後上萬格 ═════
const MX = 100, MY = 7.0, MZ = 0, CS = 0.78, CP = 0.9;
FLOOR("m", MX);
LAY("mBoard", [16, 1, MX, MZ]);
BOX("mBd", "mBoard", MX - 5.4, MX + 5.4, MY - 4.8, MY + 4.7, MZ - 0.3, MZ - 0.1, "boardB");
const MCX = { A: MX - 2.6, B: MX + 2.6, C: MX + 0.9 }, MCY = { A: MY + 2.3, B: MY + 2.3, C: MY - 2.4 }, cellPos = (M, i, j) => [R2(MCX[M] + (j - 1.5) * CP), R2(MCY[M] + (1.5 - i) * CP), MZ];
LAY("mMat", [16, 1, MX, MZ]);
for (const Mx of ["A", "B", "C"]) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
  const [x, y, z] = cellPos(Mx, i, j);
  BOX(`m${Mx}${i}${j}`, "mMat", x - CS / 2, x + CS / 2, y - CS / 2, y + CS / 2, z - 0.1, z + 0.08, Mx === "A" ? "cellA" : Mx === "B" ? "cellB" : "cellC");
}
// 矩陣括號（幾何）：每個矩陣左右兩條直槓＋上下短腳
for (const Mx of ["A", "B", "C"]) for (const sd of [-1, 1]) {
  const bx = R2(MCX[Mx] + sd * 1.95);
  BOX(`mBr${Mx}${sd}`, "mMat", bx - 0.06, bx + 0.06, MCY[Mx] - 1.9, MCY[Mx] + 1.9, MZ - 0.05, MZ + 0.05, "silk");
  BOX(`mBt${Mx}${sd}`, "mMat", Math.min(bx, bx - sd * 0.3), Math.max(bx, bx - sd * 0.3), MCY[Mx] + 1.84, MCY[Mx] + 1.96, MZ - 0.05, MZ + 0.05, "silk");
  BOX(`mBb${Mx}${sd}`, "mMat", Math.min(bx, bx - sd * 0.3), Math.max(bx, bx - sd * 0.3), MCY[Mx] - 1.96, MCY[Mx] - 1.84, MZ - 0.05, MZ + 0.05, "silk");
}
P({ id: "mTimes1", layer: "mMat", shape: "box", size: [0.7, 0.14, 0.1], rot: [0, 0, 45], pos: [MX, R2(MY + 2.3), MZ], mat: "silk" });
P({ id: "mTimes2", layer: "mMat", shape: "box", size: [0.7, 0.14, 0.1], rot: [0, 0, -45], pos: [MX, R2(MY + 2.3), MZ], mat: "silk" });
BOX("mEq1", "mMat", MX - 2.9, MX - 2.3, MY - 2.28, MY - 2.14, MZ - 0.05, MZ + 0.05, "silk");
BOX("mEq2", "mMat", MX - 2.9, MX - 2.3, MY - 2.66, MY - 2.52, MZ - 0.05, MZ + 0.05, "silk");
// 每一拍：A 第 i 列＋B 第 j 行亮（掃描框），C(i,j) 亮起後保持
for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
  for (let k = 0; k < 4; k++) actions[`mPair${i}${j}${k}`] = { type: "pulse", parts: [`mA${i}${k}`, `mB${k}${j}`], color: "#FFFFFF", glow: 1.6, freq: 0.02, halo: 0.6, steady: true };   // CHK r1：一拍＝A(i,k)×B(k,j) 一次乘加
  actions[`mHit${i}${j}`] = { type: "pulse", parts: [0, 1, 2, 3].map((k) => `mA${i}${k}`).concat([0, 1, 2, 3].map((k) => `mB${k}${j}`)), color: "#FFFFFF", glow: 1.2, freq: 0.02, halo: 0, steady: true };
  actions[`mC${i}${j}On`] = { type: "pulse", parts: [`mC${i}${j}`], color: "glowAC", glow: 2.0, freq: 0.02, halo: 0.9, steady: true };
}
// 上萬格（104×104，分兩組棋盤格輪流閃）：念到「成千上萬」淡入、鏡頭拉遠
LAY("mGrid", [94, 1, MX, MZ - 0.6]);
const GN = 104, gA = [], gB = [];
for (let i = 0; i < GN; i++) for (let j = 0; j < GN; j++) { const x = R2(MX + (j - GN / 2 + 0.5) * CP), y = R2(MY + (i - GN / 2 + 0.5) * CP); if (Math.abs(x - MX) < 5.6 && Math.abs(y - MY) < 5.0) continue; ((i + j) % 2 ? gA : gB).push([x, y, MZ - 0.6]); }
PA("mGridA", "mGrid", "box", [CS, CS, 0.1], gA, "cellC"); PA("mGridB", "mGrid", "box", [CS, CS, 0.1], gB, "cellC");
actions.mGridGlowA = { type: "pulse", parts: ["mGridA"], color: "#C9D2DE", glow: 0.35, freq: 2.5, halo: 0 };   // CHK r1：背景格降飽和（暗底＋淡灰閃）
actions.mGridGlowB = { type: "pulse", parts: ["mGridB"], color: "#A9B5C7", glow: 0.3, freq: 1.7, halo: 0 };
info.M = { X: MX, Y: MY, CAM: cam(MX, MY, 0, 24, 4) };
Object.assign(anchors, { mA: A("mMat", [MCX.A, MCY.A + 2.0, MZ], 0, -90), mC: A("mMat", [MCX.C + 1.9, MCY.C, MZ], 0, -90), mGrid: A("mGrid", [MX, MY + 4.5, MZ], 0, -90) });

// ═════ 站 n：CPU（x 200）：躺平晶粒，8 個大核心＋L3＋I/O；題目卡從前方排隊進 ═════
const NX = 200, NY = 0.62;
FLOOR("n", NX);
LAY("nDie", [16, 16, NX, 0]);
BOX("nSub", "nDie", NX - 7.5, NX + 7.5, 0, 0.35, -7.5, 7.5, "sm");
BOX("nSi", "nDie", NX - 6.2, NX + 6.2, 0.35, NY, -5.6, 5.6, "si");
PA("nPad", "nDie", "box", [0.28, 0.04, 0.28], ringPts(NX, 0, 5.95, 22, NY + 0.01).map(([x, y, z]) => [x, y, z]), "padAu");
BOX("nMcL", "nDie", NX - 5.9, NX - 5.2, NY, NY + 0.08, -5.0, 5.0, "phy"); BOX("nMcR", "nDie", NX + 5.2, NX + 5.9, NY, NY + 0.08, -5.0, 5.0, "phy");   // 記憶體控制器／I/O
// L3 快取：中間橫帶，SRAM 小格
BOX("nL3", "nDie", NX - 5.0, NX + 5.0, NY, NY + 0.06, -1.25, 1.25, "l2");
PA("nL3c", "nDie", "box", [0.42, 0.05, 0.42], Array.from({ length: 20 * 4 }, (_, i) => [R2(NX - 4.75 + (i % 20) * 0.5), NY + 0.08, R2(-0.75 + Math.floor(i / 20) * 0.5)]), "sram");
const CORE = (id, L, x, z, w, d) => {   // 大核心：底塊＋控制／預測（紫）＋運算（橙）＋暫存器（金條紋）＋L1/L2 快取（SRAM 格）
  BOX(`${id}B`, L, x - w / 2, x + w / 2, NY, NY + 0.1, z - d / 2, z + d / 2, "die");
  BOX(`${id}Ct`, L, x - w / 2 + 0.12, x + 0.05, NY + 0.1, NY + 0.28, z - d / 2 + 0.12, z - 0.05, "ctrl");
  BOX(`${id}Al`, L, x + 0.15, x + w / 2 - 0.12, NY + 0.1, NY + 0.34, z - d / 2 + 0.12, z - 0.05, "aluB");
  PA(`${id}Rg`, L, "box", [w * 0.4, 0.12, 0.08], [0, 1, 2, 3].map((k) => [R2(x - w * 0.22), R2(NY + 0.16), R2(z + 0.12 + k * 0.16)]), "reg");
  PA(`${id}L1`, L, "box", [0.24, 0.06, 0.24], Array.from({ length: 12 }, (_, i) => [R2(x + 0.1 + (i % 3) * 0.3), R2(NY + 0.13), R2(z + 0.15 + Math.floor(i / 3) * 0.28)]), "sram");
};
const NCORE = [];
for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const id = `nCore${r * 4 + c}`, x = R2(NX - 3.75 + c * 2.5), z = r ? 3.25 : -3.25; CORE(id, "nDie", x, z, 2.2, 3.4); NCORE.push([id, x, z]);
  actions[`${id}Glow`] = { type: "pulse", parts: [`${id}B`, `${id}Al`], color: "glowAC", glow: 1.2, freq: 0.02, halo: 1.0, steady: true }; }
// 教授：每個大核心旁站一位（戴方帽）
LAY("nProf", [12, 10, NX, 0]);
PEOPLE("nProf", NCORE.map(([, x, z]) => [R2(x - 0.6), NY + 0.1, R2(z + (z > 0 ? 1.1 : -1.1))]), 0.62, ["coat"], { cap: true });
// 題目卡排隊（10 張，各一層）：沿 +z 往晶粒前緣走
const NQ = 9, NQZ0 = 8.2, NQS = 1.0;
for (let q = 0; q < NQ; q++) { const L = `nQ${q}`, z = R2(NQZ0 + q * NQS); LAY(L, [2, 1, NX, z]);
  BOX(`nQc${q}`, L, NX - 0.9, NX + 0.9, 0.05, 0.13, z - 0.45, z + 0.45, "cardP");
  PA(`nQl${q}`, L, "box", [1.3, 0.02, 0.08], [0, 1, 2].map((k) => [NX, 0.14, R2(z - 0.25 + k * 0.25)]), "ink"); }
info.N = { X: NX, NQ, NQZ0, NQS, CORES: NCORE.map((c) => c[0]), CAM: cam(NX, 0, 2, 30, 50) };
Object.assign(anchors, { nCore: A("nDie", [NX - 3.75, NY + 0.4, -4.9], 0, -100), nL3: A("nDie", [NX + 3.5, NY + 0.1, 0], 0, -100), nQueue: A("nQ3", [NX + 1, 0.2, NQZ0 + 3 * NQS], 0, 90), nProf: A("nProf", [NX + 3.75, 1.9, -4.3], 0, -100) });

// ═════ 站 p：GPU（x 300）：晶粒上 96 組 SM（每組 16 小核心）＋L2＋記憶體介面；前方操場 72 個小學生 ═════
const PX = 300, PY = 0.62, PZ = -7.5;
FLOOR("p", PX);
LAY("pDie", [16, 16, PX, PZ]);
BOX("pSub", "pDie", PX - 6.8, PX + 6.8, 0, 0.35, PZ - 6.2, PZ + 6.2, "sm");
BOX("pSi", "pDie", PX - 6.25, PX + 6.25, 0.35, PY, PZ - 5.4, PZ + 5.4, "si");
BOX("pPhyL", "pDie", PX - 6.15, PX - 5.75, PY, PY + 0.08, PZ - 5.0, PZ + 5.0, "phy"); BOX("pPhyR", "pDie", PX + 5.75, PX + 6.15, PY, PY + 0.08, PZ - 5.0, PZ + 5.0, "phy");
BOX("pL2", "pDie", PX - 5.6, PX + 5.6, PY, PY + 0.06, PZ - 0.45, PZ + 0.45, "l2");
PA("pL2c", "pDie", "box", [0.3, 0.05, 0.3], Array.from({ length: 30 * 2 }, (_, i) => [R2(PX - 5.4 + (i % 30) * 0.37), PY + 0.08, R2(PZ - 0.2 + Math.floor(i / 30) * 0.4)]), "sram");
PA("pIo", "pDie", "box", [0.22, 0.04, 0.22], ringPts(PX, PZ, 5.6, 26, PY + 0.01).filter(([x, , z]) => Math.abs(z - PZ) <= 5.25 && Math.abs(x - PX) <= 6.2), "padAu");
const SMS = [], CORES = [];
for (let r = 0; r < 8; r++) for (let c = 0; c < 12; c++) {
  const x = R2(PX - 5.2 + c * 0.945), z = R2(PZ - 4.65 + r * 1.2 + (r >= 4 ? 0.9 : 0) - 0.45 + 0.0);
  SMS.push([x, PY + 0.05, z]);
  for (let k = 0; k < 16; k++) CORES.push([R2(x - 0.3 + (k % 4) * 0.2), PY + 0.14, R2(z - 0.32 + Math.floor(k / 4) * 0.2), Math.floor((r * 5) / 8)]);
}
PA("pSm", "pDie", "box", [0.86, 0.1, 1.0], SMS, "smBlk");
LAY("pCores", [13, 11, PX, PZ]);
// CHK r1：核心依列分 5 組（由後往前），與操場 5 排小學生同一組時間差（波浪）
for (let g = 0; g < 5; g++) PA(`pCore${g}`, "pCores", "box", [0.15, 0.08, 0.15], CORES.filter((c) => c[3] === g).map((c) => c.slice(0, 3)), "tensor");
PA("pSmL1", "pDie", "box", [0.8, 0.06, 0.16], SMS.map(([x, y, z]) => [x, R2(y + 0.06), R2(z + 0.43)]), "sram");
for (let g = 0; g < 5; g++) actions[`pCoreGlow${g}`] = { type: "pulse", parts: [`pCore${g}`], color: "glowAC", glow: 1.4, freq: 1.0, halo: 0 };
// 操場：草地、跑道（四邊）、白線、司令台
const GZ = 9.4;   // CHK r2：晶粒與操場之間留標籤空位
LAY("pYard", [22, 13, PX, GZ]);
BOX("pGrass", "pYard", PX - 7.6, PX + 7.6, 0, 0.06, GZ - 4.6, GZ + 4.8, "grass");
for (const [x0, x1, z0, z1] of [[-8.8, 8.8, -5.6, -4.6], [-8.8, 8.8, 4.8, 5.8], [-8.8, -7.6, -4.6, 4.8], [7.6, 8.8, -4.6, 4.8]]) BOX(`pTrk${x0}${z0}`, "pYard", PX + x0, PX + x1, 0, 0.05, GZ + z0, GZ + z1, "track");
OUTLINE("pLine", "pYard", PX - 7.4, PX + 7.4, GZ - 4.4, GZ + 4.6, 0.07, 0.06, "lineW");
BOX("pMid", "pYard", PX - 0.03, PX + 0.03, 0.06, 0.08, GZ - 4.4, GZ + 4.6, "lineW");
// CHK r1：5 排（後→前），前排放大；手改橘色；每排各自一組手臂層（波浪式錯時舉手）
const KIDS = [], KROW = [0.85, 0.97, 1.1, 1.24, 1.38], KZ = [-3.5, -1.8, 0.0, 1.8, 3.7];
for (let r = 0; r < 5; r++) { const row = []; const n = r < 3 ? 10 : 9, pitch = r < 3 ? 1.5 : 1.68;
  for (let c = 0; c < n; c++) row.push([R2(PX - (n - 1) * pitch / 2 + c * pitch + (r % 2) * 0.2), 0.06, R2(GZ + KZ[r])]);
  PEOPLE(`pKid${r}`, row, KROW[r], ["shirtR", "shirtB", "shirtY"], { hand: "handO" }); KIDS.push(...row); }
info.P = { X: PX, Z: PZ, GZ, nCores: CORES.length, nKids: KIDS.length, CAM: cam(PX, 0, 2, 40, 60) };
Object.assign(anchors, { pDie: A("pDie", [PX + 4.5, PY + 0.2, PZ - 4.6], 0, -100), pL2: A("pDie", [PX - 4, PY + 0.1, PZ], 0, -90), pKid: A("pKid4", [PX + 5, 1.3, GZ + 4.3], 0, 100), pKidB: A("pKid0", [PX + 7.0, 1.6, GZ - 3.5], 0, -60) });

// ═════ 站 q：對照（x 400）：左排隊（慢）vs 右一次清空 ═════
const QX = 400, QY = 0.62, QZ = -2, QL = QX - 3.8, QR = QX + 3.8;
FLOOR("q", QX);
LAY("qDie", [24, 10, QX, QZ]);
BOX("qDiv", "qDie", QX - 0.08, QX + 0.08, 0, 0.3, QZ - 5.4, QZ + 3.6, "lineW");
for (const [sd, cx] of [["L", QL], ["R", QR]]) { BOX(`qSub${sd}`, "qDie", cx - 3.5, cx + 3.5, 0, 0.35, QZ - 3.5, QZ + 3.5, "sm"); BOX(`qSi${sd}`, "qDie", cx - 3.0, cx + 3.0, 0.35, QY, QZ - 3.0, QZ + 3.0, "si"); }
const QCORE = [];
for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const id = `qCore${r * 2 + c}`, x = R2(QL - 1.4 + c * 2.8), z = R2(QZ - 1.4 + r * 2.8); CORE(id, "qDie", x, z, 2.5, 2.5); QCORE.push(id);
  actions[`${id}Glow`] = { type: "pulse", parts: [`${id}B`, `${id}Al`], color: "glowAC", glow: 1.2, freq: 0.02, halo: 0.8, steady: true }; }
const QC = [];
for (let r = 0; r < 12; r++) for (let c = 0; c < 12; c++) QC.push([R2(QR - 2.64 + c * 0.48), QY + 0.06, R2(QZ - 2.64 + r * 0.48)]);
LAY("qCores", [7, 7, QR, QZ]);
PA("qSm", "qDie", "box", [0.4, 0.06, 0.4], QC, "smBlk");
PA("qCore", "qCores", "box", [0.24, 0.08, 0.24], QC.map(([x, y, z]) => [x, R2(y + 0.06), z]), "tensor");
actions.qCoreGlow = { type: "pulse", parts: ["qCore"], color: "glowAC", glow: 1.4, freq: 0.02, halo: 1.6, steady: true };
// 題目：左 10 張排隊（各一層）；右 20 張一整片（一層，一次清空）
const QQ = 8, QQZ0 = QZ + 4.1, QQS = 0.68;   // CHK r1：排隊縮短，不壓進字幕卡
for (let q = 0; q < QQ; q++) { const L = `qQ${q}`, z = R2(QQZ0 + q * QQS); LAY(L, [2, 1, QL, z]);
  BOX(`qQc${q}`, L, QL - 0.6, QL + 0.6, 0.05, 0.12, z - 0.29, z + 0.29, "cardP"); PA(`qQl${q}`, L, "box", [0.85, 0.02, 0.06], [0, 1].map((k) => [QL, 0.13, R2(z - 0.1 + k * 0.2)]), "ink"); }
LAY("qPile", [8, 4, QR, QZ + 7]);
const PILE = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) PILE.push([R2(QR - 2.6 + c * 1.3), 0.09, R2(QZ + 4.4 + r * 0.9)]);
PA("qPc", "qPile", "box", [1.2, 0.08, 0.7], PILE, "cardP"); PA("qPl", "qPile", "box", [0.85, 0.02, 0.06], PILE.map(([x, y, z]) => [x, 0.14, z]), "ink");
// 進度格：左右各 10 格（底槽＋亮格各一層）
for (const [sd, cx] of [["L", QL], ["R", QR]]) { BOX(`qBar${sd}`, "qDie", cx - 3.4, cx + 3.4, 0, 0.18, QZ - 5.2, QZ - 4.3, "bar");
  for (let s = 0; s < 10; s++) { const L = `qP${sd}${s}`, x = R2(cx - 2.97 + s * 0.66); LAY(L, [1, 1, x, QZ - 4.75]); BOX(`qPs${sd}${s}`, L, x - 0.28, x + 0.28, 0.18, 0.3, QZ - 5.05, QZ - 4.45, "okGlow"); } }
// CHK r1：右邊「一次清空」橫掃光帶（念到「交給小學生」時從左掃到右）
LAY("qSweep", [1, 12, QR - 3.6, QZ + 2]);
BOX("qSw", "qSweep", QR - 3.75, QR - 3.45, 0.2, 1.1, QZ - 3.6, QZ + 7.9, "glowA");
BOX("qSwG", "qSweep", QR - 4.2, QR - 3.75, 0.2, 0.7, QZ - 3.6, QZ + 7.9, "airC");
info.Q = { X: QX, QL, QR, QQ, QQZ0, QQS, CAM: cam(QX, 0, 1, 34, 55) };
Object.assign(anchors, { qL: A("qDie", [QL, 0.5, QZ - 5.2], 0, -90), qR: A("qDie", [QR, 0.5, QZ - 5.2], 0, -90) });

// ═════ C 段 s6（12-11）═════
// 站 r：AI 加速卡模組（x 500，通用方形模組、不貼品牌型號）：由下到上＝背板→電路板（四周供電電感、功率級、電容、板緣高密度連接器、四角螺絲孔、管理晶片）
//        →封裝模組（載板＋中介層＋運算晶粒＋左右各 2 疊 HBM＋錫球）→上蓋（均熱片）→導熱介面→冷板（銅底＋微流道鰭片＋入出水快接頭＋彈簧螺絲）；沿厚度方向（+y）拆開→逐件亮→組回
// 站 u：2.5D 封裝放大（x 600）：錫球→載板（多層：增層＋銅＋核心）→C4 凸塊＋矽中介層（上表面走線、內部矽穿孔）→微凸塊＋運算晶粒（小核心陣列、L2 帶、兩側記憶體介面）
//        與 4 疊 HBM（底層邏輯晶粒＋8 層 DRAM、每層有矽穿孔柱）「並排」在中介層上；拆開→HBM 逐層分開→組回→資料光點 HBM⇄中介層走線⇄運算晶粒，核心隨資料亮
Object.assign(palette, { timC: "#DDE2EA", cpC: "#C8743A", dramC2: "#2A2F3A", baseLC: "#6F8FB5", bumpC: "#C9CDD4", rdlC: "#F0A060", readC: "#5FE3FF", writeC: "#FFC24D" });
Object.assign(materials, {
  tim: M("std", "timC", { rough: 0.95, metal: 0 }), cp: M("std", "cpC", { rough: 0.3, metal: 0.9, env: 0.8, tex: "brushed", texScale: 1 }),
  cpCover: M("phys", "aluC", { rough: 0.2, metal: 0.4, opacity: 0.38, env: 0.6 }), dram2: M("std", "dramC2", { rough: 0.4, metal: 0.3, env: 0.4 }),
  baseL: M("std", "baseLC", { rough: 0.35, metal: 0.5, env: 0.5 }), bump: M("std", "bumpC", { rough: 0.25, metal: 0.95, env: 0.9 }),
  interClr: M("phys", "interC", { rough: 0.2, metal: 0.3, clearcoat: 0.6, opacity: 0.62, env: 0.7 }), rdl: M("std", "rdlC", { rough: 0.3, metal: 0.8, env: 0.8, emissive: "rdlC", ei: 0.25 }),
  readDot: glowM("readC", 0.95, 1.2), writeDot: glowM("writeC", 0.95, 1.2),
});
// ── 站 r：加速卡 ──
const RX = 500;
FLOOR("r", RX);
// 背板（不動）：鋼板、四周加強框、中央補強板（對準封裝，讓冷板螺絲鎖得住）、4 根支柱
LAY("rBack", [12, 8, RX, 0]);
BOX("rBkPl", "rBack", RX - 5.4, RX + 5.4, 0, 0.1, -3.4, 3.4, "gunm");
PA("rBkRx", "rBack", "box", [10.8, 0.12, 0.25], [[RX, 0.16, -3.25], [RX, 0.16, 3.25]], "steel");
PA("rBkRz", "rBack", "box", [0.25, 0.12, 6.3], [[RX - 5.25, 0.16, 0], [RX + 5.25, 0.16, 0]], "steel");
BOX("rBkBol", "rBack", RX - 2.4, RX + 2.4, 0.1, 0.22, -2.1, 2.1, "steel2");
PA("rBkPost", "rBack", "cyl", [0.16, 0.2], [[-2.9, -2.4], [2.9, -2.4], [-2.9, 2.4], [2.9, 2.4], [-5.0, -3.0], [5.0, -3.0], [-5.0, 3.0], [5.0, 3.0]].map(([x, z]) => [RX + x, 0.2, z]), "steel", { rot: V });
// 電路板（往上 0.9）：綠板＋走線紋、四周供電（電感一排排、功率級、電容）、板緣高密度連接器、四角螺絲孔、管理晶片
const PCB0 = 0.3, PCB1 = 0.46;
LAY("rPcb", [11, 7, RX, 0]);
BOX("rPcbB", "rPcb", RX - 5.4, RX + 5.4, PCB0, PCB1, -3.4, 3.4, "pcbT");
const IND = [];
for (const sx of [-1, 1]) for (let c = 0; c < 3; c++) for (let r = 0; r < 5; r++) IND.push([RX + sx * (3.0 + c * 0.66), PCB1 + 0.22, -1.9 + r * 0.72]);
for (let c = 0; c < 7; c++) IND.push([RX - 2.1 + c * 0.7, PCB1 + 0.22, -2.95]);
// D 段 s7：電感＋功率級分 4 相（繞晶粒一圈依角度切 4 段，rInd0…3／rPstg0…3），與 2D 供電電路圖的 4 相同一拍輪流亮
const PSTG = IND.map(([x, y, z]) => [R2(x + (x < RX - 2.5 ? 0.44 : x > RX + 2.5 ? -0.44 : 0)), PCB1 + 0.04, R2(z + (Math.abs(x - RX) <= 2.5 ? 0.45 : 0))]);
const ANG = IND.map(([x, , z], i) => [((Math.atan2(z, x - RX) * 180) / Math.PI + 360 + 90) % 360, i]).sort((a, b) => a[0] - b[0]).map((q) => q[1]);   // 從左前方起，經左側→上排→右側
const RPH = [0, 1, 2, 3].map((k) => ANG.slice(Math.round((k * IND.length) / 4), Math.round(((k + 1) * IND.length) / 4)));
RPH.forEach((ix, k) => {
  PA(`rInd${k}`, "rPcb", "box", [0.5, 0.44, 0.5], ix.map((i) => IND[i]), "ind");
  PA(`rPstg${k}`, "rPcb", "box", [0.36, 0.08, 0.36], ix.map((i) => PSTG[i]), "soc");
});
PA("rIndT", "rPcb", "box", [0.36, 0.02, 0.2], IND.map(([x, y, z]) => [x, R2(y + 0.23), z]), "steel2");
PA("rCapM", "rPcb", "box", [0.12, 0.08, 0.2], Array.from({ length: 36 }, (_, i) => [RX + (i < 18 ? -1 : 1) * 2.42, PCB1 + 0.04, -2.0 + (i % 18) * 0.23]), "ceram");
PA("rCapP", "rPcb", "cyl", [0.13, 0.3], Array.from({ length: 10 }, (_, i) => [RX - 4.6 + i * 1.02, PCB1 + 0.15, 2.0]), "cap", { rot: V });
PA("rConn", "rPcb", "box", [3.6, 0.32, 0.5], [[RX - 2.6, PCB1 + 0.16, 2.85], [RX + 2.6, PCB1 + 0.16, 2.85]], "conn");
PA("rConnP", "rPcb", "box", [0.06, 0.02, 0.3], Array.from({ length: 48 }, (_, i) => [RX + (i < 24 ? -2.6 : 2.6) - 1.65 + (i % 24) * 0.143, PCB1 + 0.33, 2.85]), "padAu");
PA("rHole", "rPcb", "tube", [0.24, 0.13, 0.18], [[-5.0, -3.0], [5.0, -3.0], [-5.0, 3.0], [5.0, 3.0], [-2.9, -2.4], [2.9, -2.4], [-2.9, 2.4], [2.9, 2.4]].map(([x, z]) => [RX + x, PCB1 + 0.01, z]), "steel", { rot: V });
PA("rMgmt", "rPcb", "box", [0.42, 0.06, 0.42], [[RX - 4.6, PCB1 + 0.03, 2.7], [RX + 4.6, PCB1 + 0.03, 2.7], [RX, PCB1 + 0.03, 2.2]], "soc");
PA("rTrc", "rPcb", "box", [0.04, 0.01, 0.5], [[RX - 4.6, PCB1 + 0.005, 2.3], [RX + 4.6, PCB1 + 0.005, 2.3], [RX, PCB1 + 0.005, 2.55]], "cuB");
BOX("rSite", "rPcb", RX - 2.1, RX + 2.1, PCB1, PCB1 + 0.01, -1.8, 1.8, "silk");
// 封裝模組（往上 1.8）：載板、錫球（底面）、矽中介層、運算晶粒、左右各 2 疊 HBM、載板邊電容
const PK0 = PCB1 + 0.06;
LAY("rPkg", [5, 4, RX, 0]);
PA("rPkBall", "rPkg", "sphere", [0.05], Array.from({ length: 14 * 12 }, (_, i) => [RX - 1.82 + (i % 14) * 0.28, PCB1 + 0.04, -1.54 + Math.floor(i / 14) * 0.28]), "solder");
BOX("rPkSub", "rPkg", RX - 2.0, RX + 2.0, PK0, PK0 + 0.18, -1.7, 1.7, "sm");
PA("rPkCap", "rPkg", "box", [0.14, 0.06, 0.08], Array.from({ length: 12 }, (_, i) => [RX - 1.65 + i * 0.3, PK0 + 0.21, 1.55]), "ceram");
BOX("rPkInt", "rPkg", RX - 1.45, RX + 1.45, PK0 + 0.18, PK0 + 0.26, -1.1, 1.1, "inter");
BOX("rPkDie", "rPkg", RX - 0.55, RX + 0.55, PK0 + 0.26, PK0 + 0.42, -0.75, 0.75, "die2");
PA("rPkCore", "rPkg", "box", [0.13, 0.02, 0.13], Array.from({ length: 6 * 8 }, (_, i) => [RX - 0.4 + (i % 6) * 0.16, PK0 + 0.43, -0.6 + Math.floor(i / 6) * 0.17 + (i >= 24 ? 0.03 : 0)]), "tensor");
PA("rPkHbm", "rPkg", "box", [0.42, 0.18, 0.6], [[-1.05, -0.4], [-1.05, 0.4], [1.05, -0.4], [1.05, 0.4]].map(([x, z]) => [RX + x, PK0 + 0.35, z]), "hbm");
// 上蓋（均熱片，往上 2.7）：頂板＋四周裙邊（黏在載板上）
LAY("rLid", [5, 4, RX, 0]);
BOX("rLidT", "rLid", RX - 2.0, RX + 2.0, PK0 + 0.5, PK0 + 0.62, -1.7, 1.7, "lid");
PA("rLidSx", "rLid", "box", [4.0, 0.32, 0.12], [[RX, PK0 + 0.34, -1.64], [RX, PK0 + 0.34, 1.64]], "lid");
PA("rLidSz", "rLid", "box", [0.12, 0.32, 3.3], [[RX - 1.94, PK0 + 0.34, 0], [RX + 1.94, PK0 + 0.34, 0]], "lid");
PA("rLidMk", "rLid", "box", [3.4, 0.01, 0.05], [[RX, PK0 + 0.625, -1.3], [RX, PK0 + 0.625, 1.3]], "seam");
// 導熱介面（往上 3.4）：薄墊片
const TI0 = PK0 + 0.62;
LAY("rTim", [4, 4, RX, 0]);
BOX("rTimP", "rTim", RX - 1.85, RX + 1.85, TI0, TI0 + 0.12, -1.55, 1.55, "tim");   // C r1：加厚到 0.12、淺灰
// 冷板（往上 4.2）：銅底板、半透明上蓋看得到裡面微流道鰭片、入水（藍）出水（紅橘）快接頭、四角彈簧螺絲
const CP0 = TI0 + 0.12;
LAY("rCold", [7, 6, RX, 0]);
BOX("rCpB", "rCold", RX - 2.6, RX + 2.6, CP0, CP0 + 0.28, -2.2, 2.2, "cp");
PA("rCpFin", "rCold", "box", [0.05, 0.34, 3.2], Array.from({ length: 22 }, (_, i) => [RX - 1.9 + i * 0.18, CP0 + 0.45, 0]), "cu");
BOX("rCpC", "rCold", RX - 2.6, RX + 2.6, CP0 + 0.28, CP0 + 0.66, -2.2, 2.2, "cpCover");
PA("rCpArm", "rCold", "box", [0.5, 0.1, 0.5], [[-2.9, -2.4], [2.9, -2.4], [-2.9, 2.4], [2.9, 2.4]].map(([x, z]) => [RX + x, CP0 + 0.1, z]), "steel");
PA("rCpScr", "rCold", "cyl", [0.13, 0.5], [[-2.9, -2.4], [2.9, -2.4], [-2.9, 2.4], [2.9, 2.4]].map(([x, z]) => [RX + x, CP0 + 0.3, z]), "steel2", { rot: V });
PA("rCpSpr", "rCold", "tube", [0.2, 0.15, 0.3], [[-2.9, -2.4], [2.9, -2.4], [-2.9, 2.4], [2.9, 2.4]].map(([x, z]) => [RX + x, CP0 + 0.32, z]), "cu", { rot: V });
VC("rCpIn", "rCold", 0.26, CP0 + 0.66, CP0 + 1.2, "sup", { x: RX - 1.6, z: -0.6 }); VC("rCpOut", "rCold", 0.26, CP0 + 0.66, CP0 + 1.2, "ret", { x: RX + 1.6, z: -0.6 });
VT("rCpInR", "rCold", 0.34, 0.26, CP0 + 1.05, CP0 + 1.15, "steel2", { x: RX - 1.6, z: -0.6 }); VT("rCpOutR", "rCold", 0.34, 0.26, CP0 + 1.05, CP0 + 1.15, "steel2", { x: RX + 1.6, z: -0.6 });
const RXP = { rPcb: 0.9, rPkg: 1.8, rLid: 2.7, rTim: 3.4, rCold: 4.2 };
actions.rHiCool = { type: "pulse", parts: ["rCpB", "rCpC", "rTimP", "rLidT", "rLidSx", "rLidSz"], color: "glowAC", glow: 0.7, freq: 0.02, halo: 0, steady: true };
actions.rHiCold = { type: "pulse", parts: ["rCpB", "rCpC"], color: "glowAC", glow: 0.8, freq: 0.02, halo: 0, steady: true };
actions.rHiTim = { type: "pulse", parts: ["rTimP"], color: "glowAC", glow: 0.9, freq: 0.02, halo: 0, steady: true };
actions.rHiLid = { type: "pulse", parts: ["rLidT", "rLidSx", "rLidSz"], color: "glowAC", glow: 0.7, freq: 0.02, halo: 0, steady: true };
actions.rHiPkg = { type: "pulse", parts: ["rPkSub", "rPkInt", "rPkDie", "rPkHbm"], color: "glowAC", glow: 0.7, freq: 0.02, halo: 0, steady: true };
actions.rHiPcb = { type: "pulse", parts: [0, 1, 2, 3].flatMap((k) => [`rInd${k}`, `rPstg${k}`]).concat(["rCapP", "rCapM"]), color: "glowAC", glow: 0.9, freq: 0.02, halo: 0, steady: true };
actions.rHiBack = { type: "pulse", parts: ["rBkPl", "rBkBol"], color: "glowAC", glow: 0.6, freq: 0.02, halo: 0, steady: true };
actions.rFeed = { type: "pulse", parts: ["rPkHbm", "rPkCore"], color: "readC", glow: 1.2, freq: 2.0, halo: 0.8 };
// D 段 s7：上千核心同時算（核心閃）→ 晶片變熱色 → 4 相輪流（電感＋功率級亮琥珀）、輸出電容常亮
actions.rIndAll = { type: "pulse", parts: [0, 1, 2, 3].flatMap((k) => [`rInd${k}`, `rPstg${k}`]), color: "glowAC", glow: 0.45, freq: 0.02, halo: 0, steady: true };   // D r1：整排電感淡亮（其他相續流中），作用相再亮
for (let k = 0; k < 4; k++) actions[`rPh${k}`] = { type: "pulse", parts: [`rInd${k}`, `rPstg${k}`], color: "glowAC", glow: 1.5, freq: 0.02, halo: 0.6, steady: true };
actions.rCapOn = { type: "pulse", parts: ["rCapM", "rCapP"], color: "#8FD0FF", glow: 0.8, freq: 0.02, halo: 0, steady: true };
actions.rBusy = { type: "pulse", parts: ["rPkCore"], color: "glowAC", glow: 1.4, freq: 2.2, halo: 0 };
actions.rDieHot = { type: "pulse", parts: ["rPkDie", "rPkCore"], color: "heatC", glow: 1.3, freq: 0.6, halo: 1.0 };
info.R = { X: RX, RXP, PK0, CAM: cam(RX, 2.5, 0, 34, 30) };
Object.assign(anchors, { rInd: A("rPcb", [RX + 4.3, PCB1 + 0.45, -1.9], 0, -90), rIndL: A("rPcb", [RX - 4.3, PCB1 + 0.45, -1.9], 0, -90), rDie: A("rPkg", [RX, PK0 + 0.42, -0.75], 0, -90), rCold: A("rCold", [RX + 2.6, CP0 + 0.66, -2.2], 0, -90) });

// ── 站 u：2.5D 封裝放大 ──
const UX = 600;
FLOOR("u", UX);
// 錫球（不動）：整面陣列，間距最大
LAY("uBall", [10, 7, UX, 0]);
PA("uBallS", "uBall", "sphere", [0.17], Array.from({ length: 13 * 9 }, (_, i) => [UX - 3.9 + (i % 13) * 0.65, 0.17, -2.6 + Math.floor(i / 13) * 0.65]), "solder");
// 載板（往上 0.6）：多層有機板（增層、銅、玻纖核心），上表面防焊＋邊緣電容
const SB0 = 0.34;
LAY("uSub", [10, 7, UX, 0]);
const SBL = [["abf", 0.1], ["cu", 0.03], ["abf", 0.1], ["fiber", 0.16], ["cu", 0.03], ["abf", 0.1], ["cu", 0.03]];
let sy = SB0; SBL.forEach(([m, t], i) => { BOX(`uSubL${i}`, "uSub", UX - 4.5, UX + 4.5, sy, sy + t, -3.0, 3.0, m); sy += t; });
BOX("uSubSm", "uSub", UX - 4.5, UX + 4.5, sy, sy + 0.05, -3.0, 3.0, "sm"); const SB1 = R2(sy + 0.05);
PA("uSubCap", "uSub", "box", [0.3, 0.12, 0.16], [...Array.from({ length: 10 }, (_, i) => [UX - 3.6 + i * 0.8, SB1 + 0.06, -2.7]), ...Array.from({ length: 10 }, (_, i) => [UX - 3.6 + i * 0.8, SB1 + 0.06, 2.7])], "ceram");
PA("uSubPad", "uSub", "box", [0.22, 0.02, 0.22], Array.from({ length: 16 * 10 }, (_, i) => [UX - 3.4 + (i % 16) * 0.453, SB1 + 0.01, -2.0 + Math.floor(i / 16) * 0.444]).filter(([x, , z]) => Math.abs(x - UX) > 3.0 || Math.abs(z) > 1.8), "padAu");
// 矽中介層（往上 1.6）：C4 凸塊（底面）、半透明矽本體、內部矽穿孔、上表面走線（HBM↔晶粒）
const IP0 = SB1 + 0.2, IP1 = IP0 + 0.36;
LAY("uInt", [8, 5, UX, 0]);
PA("uC4", "uInt", "sphere", [0.1], Array.from({ length: 16 * 10 }, (_, i) => [UX - 3.4 + (i % 16) * 0.453, IP0 - 0.09, -2.0 + Math.floor(i / 16) * 0.444]), "bump");
BOX("uIp", "uInt", UX - 3.6, UX + 3.6, IP0, IP1, -2.2, 2.2, "interClr");
PA("uTsv", "uInt", "cyl", [0.045, 0.36], Array.from({ length: 16 * 4 }, (_, i) => [UX - 3.4 + (i % 16) * 0.453, R2((IP0 + IP1) / 2), [-1.78, -0.45, 0.45, 1.78][Math.floor(i / 16)]]), "cu", { rot: V });
const HS = [[-2.6, -1.1], [-2.6, 1.1], [2.6, -1.1], [2.6, 1.1]];
const RDL = []; HS.forEach(([hx, hz]) => { for (let k = 0; k < 7; k++) RDL.push([UX + hx / 2 + Math.sign(hx) * 0.18, IP1 + 0.01, hz - 0.6 + k * 0.2]); });
PA("uRdl", "uInt", "box", [1.25, 0.02, 0.07], RDL, "rdl");
PA("uIpPad", "uInt", "box", [0.12, 0.015, 0.12], HS.flatMap(([hx, hz]) => Array.from({ length: 12 }, (_, i) => [UX + hx + (i % 4 - 1.5) * 0.24, IP1 + 0.008, hz + (Math.floor(i / 4) - 1) * 0.36])), "padAu");
// 運算晶粒（往上 2.8）：微凸塊（底面）、晶粒本體、上表面小核心陣列（4 組，由兩側往中間）、中間 L2 帶、兩側記憶體介面、外圍 I/O
const DI0 = IP1 + 0.08, DI1 = DI0 + 0.72;
LAY("uDie", [4, 4, UX, 0]);
PA("uDieUb", "uDie", "sphere", [0.045], Array.from({ length: 12 * 14 }, (_, i) => [UX - 1.3 + (i % 12) * 0.236, DI0 - 0.04, -1.6 + Math.floor(i / 12) * 0.246]), "bump");
BOX("uDieB", "uDie", UX - 1.45, UX + 1.45, DI0, DI1, -1.75, 1.75, "die2");
PA("uDiePhy", "uDie", "box", [0.2, 0.03, 3.2], [[UX - 1.3, DI1 + 0.015, 0], [UX + 1.3, DI1 + 0.015, 0]], "phy");
BOX("uDieL2", "uDie", UX - 1.1, UX + 1.1, DI1, DI1 + 0.03, -0.17, 0.17, "l2");
PA("uDieIo", "uDie", "box", [0.12, 0.02, 0.12], Array.from({ length: 18 }, (_, i) => [UX - 1.02 + i * 0.12, DI1 + 0.01, i % 2 ? -1.66 : 1.66]), "padAu");
const UCOL = [];
for (let c = 0; c < 8; c++) for (let r = 0; r < 10; r++) { const x = R2(UX - 0.98 + c * 0.28), z = R2(-1.5 + r * 0.3 + (r >= 5 ? 0.12 : -0.12) + 0.06); UCOL.push([x, DI1 + 0.03, z, Math.min(c, 7 - c)]); }
PA("uDieSm", "uDie", "box", [0.25, 0.04, 0.25], UCOL.map((p) => p.slice(0, 3)), "smBlk");
for (let g = 0; g < 4; g++) PA(`uCore${g}`, "uDie", "box", [0.09, 0.05, 0.09], UCOL.filter((p) => p[3] === g).flatMap(([x, y, z]) => [[-0.055, -0.055], [0.055, -0.055], [-0.055, 0.055], [0.055, 0.055]].map(([a, b]) => [R2(x + a), R2(y + 0.03), R2(z + b)])), "tensor");
// HBM：4 疊（左右各 2），並排在中介層上（不疊在運算晶粒上）；底層邏輯晶粒（略寬）＋8 層 DRAM，層間微凸塊，每層有矽穿孔柱
const HB0 = DI0, HBT = 0.09, DRT = 0.066;
LAY("uH0", [7, 4, UX, 0]);
PA("uH0Ub", "uH0", "sphere", [0.04], HS.flatMap(([hx, hz]) => Array.from({ length: 5 * 6 }, (_, i) => [UX + hx - 0.5 + (i % 5) * 0.25, HB0 - 0.04, hz - 0.65 + Math.floor(i / 5) * 0.26])), "bump");
PA("uH0B", "uH0", "box", [1.3, 0.1, 1.72], HS.map(([hx, hz]) => [UX + hx, HB0 + 0.05, hz]), "baseL");
const TSVP = (hx, hz) => Array.from({ length: 2 * 6 }, (_, i) => [UX + hx + (i % 2 ? 0.16 : -0.16), hz - 0.55 + Math.floor(i / 2) * 0.22]);
PA("uH0Tsv", "uH0", "cyl", [0.035, 0.13], HS.flatMap(([hx, hz]) => TSVP(hx, hz).map(([x, z]) => [x, HB0 + 0.06, z])), "cu", { rot: V });
for (let k = 1; k <= 8; k++) {
  const L = `uH${k}`, y0 = R2(HB0 + 0.1 + (k - 1) * HBT); LAY(L, [7, 4, UX, 0]);
  PA(`uH${k}Ub`, L, "box", [1.12, HBT - DRT, 1.55], HS.map(([hx, hz]) => [UX + hx, R2(y0 + (HBT - DRT) / 2), hz]), "bump");
  PA(`uH${k}D`, L, "box", [1.2, DRT, 1.64], HS.map(([hx, hz]) => [UX + hx, R2(y0 + HBT - DRT / 2), hz]), "dram2");
  PA(`uH${k}Tsv`, L, "cyl", [0.035, R2(HBT + 0.03)], HS.flatMap(([hx, hz]) => TSVP(hx, hz).map(([x, z]) => [x, R2(y0 + HBT / 2 + 0.01), z])), "cu", { rot: V });
}
const HTOP = R2(HB0 + 0.1 + 8 * HBT);
const UXP = { uSub: 0.5, uInt: 1.3, uDie: 2.3, uH: 2.3, uHk: 0.15 };
actions.uHiDie = { type: "pulse", parts: ["uDieB"], color: "glowAC", glow: 0.7, freq: 0.02, halo: 0, steady: true };
actions.uHiInt = { type: "pulse", parts: ["uRdl", "uTsv"], color: "glowAC", glow: 1.0, freq: 0.02, halo: 0, steady: true };
actions.uHiSub = { type: "pulse", parts: ["uSubL1", "uSubL4", "uSubL6"], color: "glowAC", glow: 1.0, freq: 0.02, halo: 0, steady: true };
actions.uHiBall = { type: "pulse", parts: ["uBallS"], color: "glowAC", glow: 0.8, freq: 0.02, halo: 0, steady: true };
actions.uHiDram = { type: "pulse", parts: Array.from({ length: 8 }, (_, k) => `uH${k + 1}D`), color: "#7FA8E0", glow: 0.22, freq: 0.02, halo: 0, steady: true };
actions.uHiBase = { type: "pulse", parts: ["uH0B"], color: "glowAC", glow: 0.45, freq: 0.02, halo: 0, steady: true };
actions.uHiHbm = { type: "pulse", parts: ["uH0B", ...Array.from({ length: 8 }, (_, k) => `uH${k + 1}D`)], color: "#7FA8E0", glow: 0.22, freq: 0.02, halo: 0, steady: true };
for (let g = 0; g < 4; g++) actions[`uCoreGlow${g}`] = { type: "pulse", parts: [`uCore${g}`], color: "glowAC", glow: 1.4, freq: 1.5, halo: 0 };
actions.uRdlGlow = { type: "pulse", parts: ["uRdl"], color: "readC", glow: 0.9, freq: 2.0, halo: 0 };
// 資料光點：讀（HBM→晶粒，青）沿 HBM 內側面往下→中介層上表面走線→晶粒側面往上→晶粒頂面往中間；寫（晶粒→HBM，橘黃）同路反向、錯開一條線；成束（lanes）
// C r1：資料光點起點＝HBM 底層邏輯晶粒（內側邊）→微凸塊→中介層上表面走線（RDL）→運算晶粒底邊（再往下就進晶粒）；讀（青，HBM→晶粒）、寫（橘黃，晶粒→HBM）錯開一條線、各成束 3 道
HS.forEach(([hx, hz], i) => {
  const s = Math.sign(hx), xb = UX + hx - s * 0.3, xe = UX + hx - s * 0.68, xd = UX + s * 1.42;
  for (const [nm, dz, col, rev] of [["Rd", -0.3, "readC", false], ["Wr", 0.3, "writeC", true]]) {
    const z = R2(hz + dz), pts = [[xb, HB0 + 0.05, z], [xe, HB0 + 0.05, z], [xe, IP1 + 0.04, z], [xd, IP1 + 0.04, z], [xd, DI0 + 0.04, z]].map((p) => p.map(R2));
    actions[`uFlow${nm}${i}`] = { type: "flow", layer: "uDie", path: rev ? pts.reverse() : pts, n: 5, size: 0.07, shape: "dot", rate: 0.9, color: col, rim: "#1D2433", rimScale: 1.5, rimO: 0.5, trail: 2, trailGap: 0.03, trailColor: col, track: false, lanes: 3, laneGap: 0.09, laneDir: [0, 0, 1] };
  }
});
info.U = { X: UX, UXP, IP1, DI1, HTOP, CAM: cam(UX, 2.5, 0, 30, 30) };
Object.assign(anchors, { uHbm: A("uH8", [UX + 2.6, HTOP, -1.1], 0, -90), uInt: A("uInt", [UX + 3.6, IP1, 0], 0, -90), uDie: A("uDie", [UX + 1.0, DI1, -1.75], 0, -90) });


// ═════ D 段 s7（12-11）═════
// 站 v：液冷冷板剖面（x 700，2.5D 剖切：前面切開、上蓋半透明）：由下到上＝載板→運算晶粒→導熱介面→冷板銅底→細鰭片微流道（鰭片沿 x，流道 12 條）→上蓋；
//   左上入水口（藍）、右上出水口（紅），兩條半透明管往後接到冷卻分配單元（CDU：熱交換器＋泵），回路閉合。
//   冷卻液：CDU→入水管→入水口往下→左側分流槽→12 條流道由左往右（單向）→右側集流槽→出水口往上→回水管→CDU；顏色沿流向 藍→紫→橘→紅（吸熱變熱）。
//   熱：晶粒（熱色）→導熱介面→銅底→鰭片→冷卻液，前切面上的熱流箭頭一律由下往上。
const VX = 700;
FLOOR("v", VX);
Object.assign(palette, { wInC: "#3B8FE0", wMidC: "#A77FD8", wWarmC: "#F08A3C", wOutC: "#E5484D", vSupPC: "#8FC4F5", vRetPC: "#F5A49A" });
const WG = ["#3B8FE0", "#6A86DE", "#A77FD8", "#D486A8", "#F08A3C", "#E8603F"];
WG.forEach((c, i) => { palette[`wS${i}C`] = c; materials[`wS${i}`] = glowM(`wS${i}C`, 0.34, 0.35); });
Object.assign(materials, { vSupP: M("phys", "vSupPC", { rough: 0.1, metal: 0, clearcoat: 1, opacity: 0.32, env: 0.6 }), vRetP: M("phys", "vRetPC", { rough: 0.1, metal: 0, clearcoat: 1, opacity: 0.32, env: 0.6 }) });
// 封裝（不動）：錫球、載板、晶粒、導熱介面
const VB0 = 0.3, VS1 = 0.5, VD1 = 0.82, VT1 = 0.92, VC1 = 1.22, VF1 = 1.84, VCV = 1.94;
LAY("vPkg", [9, 6, VX, 0]);
PA("vBall", "vPkg", "sphere", [0.12], Array.from({ length: 13 * 4 }, (_, i) => [VX - 3.6 + (i % 13) * 0.6, 0.15, -1.8 + Math.floor(i / 13) * 1.2]), "solder");
BOX("vSub", "vPkg", VX - 4.0, VX + 4.0, VB0, VS1, -2.6, 2.6, "sm");
BOX("vDie", "vPkg", VX - 1.6, VX + 1.6, VS1, VD1, -2.0, 2.2, "die2");   // 前切面對齊 z 2.2
BOX("vTim", "vPkg", VX - 1.7, VX + 1.7, VD1, VT1, -2.1, 2.2, "tim");
// 冷板：銅底、13 片鰭片（沿 x）、後牆、左右分流／集流槽外牆、半透明上蓋、入出水口
LAY("vCold", [8, 6, VX, 0]);
BOX("vBase", "vCold", VX - 3.4, VX + 3.4, VT1, VC1, -2.3, 2.2, "cp");
PA("vFin", "vCold", "box", [4.6, R2(VF1 - VC1), 0.05], Array.from({ length: 13 }, (_, i) => [VX, R2((VC1 + VF1) / 2), R2(-1.8 + i * 0.3)]), "cu");
BOX("vWallB", "vCold", VX - 3.4, VX + 3.4, VC1, VF1, -2.3, -1.95, "cp");
PA("vWallS", "vCold", "box", [0.12, R2(VF1 - VC1), 4.5], [[VX - 3.34, R2((VC1 + VF1) / 2), -0.05], [VX + 3.34, R2((VC1 + VF1) / 2), -0.05]], "cp");
BOX("vCover", "vCold", VX - 3.4, VX + 3.4, VF1, VCV, -2.3, 2.2, "cpCover");
VC("vPortIn", "vCold", 0.3, VCV, VCV + 0.4, "sup", { x: VX - 2.85, z: 0 }); VC("vPortOut", "vCold", 0.3, VCV, VCV + 0.4, "ret", { x: VX + 2.85, z: 0 });
// 冷卻液（6 段，顏色沿流向 藍→紅；genscript 由左往右依序出現＝水從入口推進）
const WX = [VX - 3.28, VX - 2.3, VX - 0.77, VX + 0.77, VX + 2.3, VX + 3.28, VX + 3.28];
const WB = [[WX[0], VX - 1.53], [VX - 1.53, VX - 0.51], [VX - 0.51, VX + 0.51], [VX + 0.51, VX + 1.53], [VX + 1.53, VX + 2.3], [VX + 2.3, WX[5]]];
WB.forEach(([a, b], i) => { LAY(`vW${i}`, [2, 4, R2((a + b) / 2), 0]); BOX(`vWat${i}`, `vW${i}`, a, b, VC1 + 0.02, VF1 - 0.02, -1.95, 1.95, `wS${i}`); });
// 管路（半透明，看得到裡面的水）：CDU 放冷板右側（同高度），兩條管水平接入：
//   入水管（藍）CDU 正面底部→往前到冷板前方（z 3.6）→（串接泵）沿板前緣往左→往後→往上→水平接左上入水口；回水管（紅）右上出水口→水平→CDU
//   D r1：入水管走低處，回水管上方沒有別的管，標籤引線可垂直落到回水管；D r2：入水管從冷板後方改到前方，整條與泵都入鏡（後方會被冷板擋住＝看似沒接）
const CDUX = VX + 5.6, VPY = 2.9, RPY = 2.55, SBZ = -2.8, CDUT = 3.4, SLY = 0.45, SLX = VX - 4.5, SFZ = 3.6, SOX = CDUX + 0.7;
const SUPP = [[SOX, SLY, 0.9], [SOX, SLY, SFZ], [SLX, SLY, SFZ], [SLX, SLY, 0], [SLX, VPY, 0], [VX - 2.85, VPY, 0], [VX - 2.85, VCV + 0.4, 0]];
const RETP = [[VX + 2.85, VCV + 0.4, 0], [VX + 2.85, RPY, 0], [CDUX, RPY, 0]];
LAY("vPipe", [12, 4, VX + 1.5, -1]);
PIPE("vSup", "vPipe", SUPP, 0.26, "vSupP", { jmat: "sup" }); PIPE("vRet", "vPipe", RETP, 0.26, "vRetP", { jmat: "ret" });
PA("vSupR", "vPipe", "tube", [0.33, 0.26, 0.12], [[VX - 2.85, VCV + 0.46, 0]], "sup", { rot: V }); PA("vSupRx", "vPipe", "tube", [0.33, 0.26, 0.12], [[SOX, SLY, 0.98]], "sup");
PA("vRetR", "vPipe", "tube", [0.33, 0.26, 0.12], [[VX + 2.85, VCV + 0.46, 0]], "ret", { rot: V }); PA("vRetRx", "vPipe", "tube", [0.33, 0.26, 0.12], [[CDUX - 0.08, RPY, 0]], "ret", { rot: HX });
// 泵：串在入水管上（CDU 出口旁），泵體＋馬達
HXC("vPumpB", "vPipe", 0.42, CDUX - 0.9, CDUX, SLY, SFZ, "motorB"); HXC("vPumpM", "vPipe", 0.3, CDUX, CDUX + 0.35, SLY, SFZ, "steel");
// CDU（冷板右側的獨立機箱）：機箱、正面熱交換器板片、狀態燈；頂上一對設施水管（往室外排熱）
LAY("vCdu", [4, 5, VX + 7, -1]);
BOX("vCduB", "vCdu", CDUX, CDUX + 2.8, 0, CDUT, SBZ - 0.6, 0.9, "ups");
PA("vCduHx", "vCdu", "box", [0.08, 1.8, 0.08], Array.from({ length: 10 }, (_, i) => [R2(CDUX + 0.35 + i * 0.22), 1.2, 0.94]), "fin");
PA("vCduLed", "vCdu", "box", [0.2, 0.12, 0.05], [[CDUX + 0.6, 2.9, 0.94], [CDUX + 1.0, 2.9, 0.94]], "okLamp");
PA("vFac", "vCdu", "cyl", [0.2, 0.9], [[CDUX + 0.9, CDUT + 0.45, -0.9], [CDUX + 1.9, CDUT + 0.45, -0.9]], "steel2", { rot: V });
// 流動：入水管（藍）、往下進分流槽、12 條流道（3 段變色）、集流槽往上、回水管（紅）；速度約 3 單位／秒（rate＝3／路徑長）
const plen = (pts) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1], p[2] - pts[i][2]), 0);
const WF = (id, L, pts, color, o = {}) => { actions[id] = { type: "flow", layer: L, path: pts.map((p) => p.map(R2)), n: 4, size: 0.17, shape: "liquid", band: 0.3, bandO: 0.32, rate: R2(3 / plen(pts)), phase: -1, color, track: false, ...o }; };
const CHY = R2((VC1 + VF1) / 2);
WF("vFlowSup", "vPipe", SUPP, "wInC", { n: 14 });
WF("vFlowDn", "vPipe", [[VX - 2.85, VCV + 0.4, 0], [VX - 2.85, CHY, 0]], "wInC", { n: 2, band: 0 });
const CHX = [VX - 2.85, VX - 1.0, VX + 0.9, VX + 2.85];
["wInC", "wMidC", "wWarmC"].forEach((c, i) => WF(`vFlowCh${i}`, "vPipe", [[CHX[i], CHY, 0], [CHX[i + 1], CHY, 0]], c, { n: 2, size: 0.13, shape: "dot", lanes: 12, laneGap: 0.3, laneDir: [0, 0, 1] }));
WF("vFlowUp", "vPipe", [[VX + 2.85, CHY, 0], [VX + 2.85, VCV + 0.4, 0]], "wOutC", { n: 2, band: 0 });
WF("vFlowRet", "vPipe", RETP, "wOutC", { n: 4 });
actions.vHeat = { type: "flow", layer: "vPkg", path: [[VX, VS1 + 0.1, 2.32], [VX, VF1 - 0.1, 2.32]], n: 2, size: 0.26, shape: "arrow", rate: 1.1, phase: -1, color: "heatC", track: false, lanes: 4, laneGap: 0.8, laneDir: [1, 0, 0] };
actions.vDieHot = { type: "pulse", parts: ["vDie"], color: "heatC", glow: 1.4, freq: 0.6, halo: 1.0 };
actions.vHeatOut = { type: "flow", layer: "vCdu", path: [[CDUX + 1.4, CDUT + 0.2, -0.9], [CDUX + 1.4, CDUT + 1.5, -0.9]], n: 2, size: 0.3, shape: "arrow", rate: 1.0, phase: -1, color: "heatC", track: false, lanes: 2, laneGap: 1.0, laneDir: [1, 0, 0] };   // 熱排到室外
actions.vCduCool = { type: "pulse", parts: ["vCduHx"], color: "#8FD0FF", glow: 0.9, freq: 0.8, halo: 0 };
info.V = { X: VX, CDUX, PY: VPY };
Object.assign(anchors, { vRet: A("vPipe", [VX + 4.4, RPY + 0.26, 0], 0, -90), vCh: A("vCold", [VX + 1.4, VCV, -1.2], 0, -90), vCdu: A("vCdu", [CDUX + 1.4, CDUT, -1.0], 0, -90) });

// ═════ E 段 s8–s9（12-11）═════
// 站 x（x 800）：雲端機房兩座機櫃（前面看得到一層層加速卡匣、狀態燈），機櫃頂交換器的光收發模組之間一條光纖：
//   A 櫃模組（雷射，電→光）→往前→往上→頂部鐵網線槽→往右→往下→B 櫃模組（接收，光→電）。光子（紅點）只在光纖裡、只往 A→B 一個方向跑，
//   接收端燈跟著閃（轉成電訊號）。纖芯／包層／外被三層＋全反射鋸齒在 3D 太細看不出，畫在 2D 卡 ta-fib（同一時間出現，方向一致：左發右收）。
{   // 站 x（區塊內常數不外洩）
Object.assign(palette, { xRackC: "#2A303B", xRackFC: "#3A4254", fibJC: "#F2A33A", txC: "#FF3B30", rxC: "#2FBF71", ventC: "#151922" });
Object.assign(materials, {
  xrack: M("std", "xRackC", { rough: 0.5, metal: 0.45, env: 0.35 }), xrackF: M("std", "xRackFC", { rough: 0.45, metal: 0.4, env: 0.35 }), vent: M("std", "ventC", { rough: 0.9, metal: 0 }),
  fibJ: M("phys", "fibJC", { rough: 0.2, metal: 0, clearcoat: 1, opacity: 0.55, env: 0.5 }), txL: glowM("txC", 0.95, 1.2), rxL: M("std", "rxC", { emissive: "rxC", ei: 0.5, rough: 0.4, metal: 0 }),
});
const XR = 800, XA = XR - 3.4, XB = XR + 3.4, RW = 1.35, RH = 7.0, RD = 1.1, SWY = RH - 0.42, TRY = 8.2, FZ = RD + 0.75;
FLOOR("x", XR);
const LED = [];
for (const [k, cx] of [["A", XA], ["B", XB]]) {
  const L = `xRack${k}`; LAY(L, [3.0, 2.6, cx, 0]);
  BOX(`${L}Bk`, L, cx - RW, cx + RW, 0.12, RH, -RD, -RD + 0.1, "xrack");
  PA(`${L}Pst`, L, "box", [0.14, RH, 2 * RD], [[cx - RW + 0.07, RH / 2, 0], [cx + RW - 0.07, RH / 2, 0]], "xrack");
  BOX(`${L}Top`, L, cx - RW, cx + RW, RH, RH + 0.14, -RD, RD, "xrack"); BOX(`${L}Pl`, L, cx - RW, cx + RW, 0, 0.12, -RD, RD, "dark");
  // 加速卡匣 8 層：前面板（深色）＋進風格柵＋右側兩顆狀態燈
  for (let t = 0; t < 8; t++) { const y0 = R2(0.32 + t * 0.74);
    BOX(`${L}Tr${t}`, L, cx - RW + 0.16, cx + RW - 0.16, y0, y0 + 0.62, -RD + 0.15, RD - 0.06, "xrackF");
    PA(`${L}Gr${t}`, L, "box", [0.1, 0.42, 0.02], Array.from({ length: 12 }, (_, i) => [R2(cx - RW + 0.4 + i * 0.15), R2(y0 + 0.31), R2(RD - 0.05)]), "vent");
    LED.push([R2(cx + RW - 0.42), R2(y0 + 0.42), R2(RD - 0.04)], [R2(cx + RW - 0.42), R2(y0 + 0.2), R2(RD - 0.04)]); }
  // 機櫃頂交換器（1U）：埠一排＋光收發模組（插拔式，凸出前面）
  BOX(`${L}Sw`, L, cx - RW + 0.16, cx + RW - 0.16, SWY - 0.2, SWY + 0.2, -RD + 0.15, RD - 0.06, "band");
  PA(`${L}Port`, L, "box", [0.12, 0.1, 0.03], Array.from({ length: 10 }, (_, i) => [R2(cx - RW + 0.4 + i * 0.16), SWY, R2(RD - 0.04)]), "padAu");
}
LAY("xLed", [10, 1, XR, RD]);
PA("xLedS", "xLed", "box", [0.1, 0.07, 0.03], LED, "okGlow");
actions.xLedBlink = { type: "pulse", parts: ["xLedS"], color: "rxC", glow: 1.2, freq: 1.4, halo: 0 };
// 光纖：A 櫃模組前端 → 往前 → 往上 → 線槽 → 往右 → 往下 → 往後進 B 櫃模組
const TXX = XA + 0.55, RXX = XB - 0.55;
// E r1：轉角改成有彎曲半徑的圓弧（光纖有最小彎曲半徑，直角不真實）；光子路徑＝同一條折線＋圓弧取樣，光沿弧走
const ARC = (c, r, a0, a1, plane, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + ((a1 - a0) * i) / n) * D2R, u = R2(r * Math.cos(a)), v = R2(r * Math.sin(a));
  return plane === "xy" ? [R2(c[0] + u), R2(c[1] + v), c[2]] : [c[0], R2(c[1] + v), R2(c[2] + u)]; });
const R1B = 0.32, R2B = 0.7, Z0F = RD + 0.36;
const FIB = [[TXX, SWY, Z0F],
  ...ARC([TXX, SWY + R1B, FZ - R1B], R1B, -90, 0, "yz"),            // 出模組往前 → 往上（y–z 平面）
  ...ARC([TXX + R2B, TRY - R2B, FZ], R2B, 180, 90, "xy"),           // 往上 → 往右
  ...ARC([RXX - R2B, TRY - R2B, FZ], R2B, 90, 0, "xy"),             // 往右 → 往下
  ...ARC([RXX, SWY + R1B, FZ - R1B], R1B, 0, -90, "yz"),            // 往下 → 往後進模組
  [RXX, SWY, Z0F]];
LAY("xFib", [10, 3, XR, FZ]);
// 光收發模組：A＝發射（雷射，紅）、B＝接收（綠）；模組本體（金屬）＋拉環
for (const [k, x, m] of [["Tx", TXX, "txL"], ["Rx", RXX, "rxL"]]) {
  BOX(`x${k}B`, "xFib", x - 0.17, x + 0.17, SWY - 0.11, SWY + 0.11, RD - 0.1, RD + 0.3, "steel2");
  BOX(`x${k}E`, "xFib", x - 0.12, x + 0.12, SWY - 0.07, SWY + 0.07, RD + 0.3, RD + 0.36, m);
  // F 段順手（E 審查建議 2）：光纖接頭＝插在模組埠口的插頭（半透明金屬殼，看得到裡面發光端）＋比光纖粗一圈的護套
  BOX(`x${k}Cn`, "xFib", x - 0.1, x + 0.1, SWY - 0.075, SWY + 0.075, RD + 0.36, RD + 0.46, "steelCut");
  ZC(`x${k}Bt`, "xFib", 0.1, RD + 0.46, RD + 0.52, x, SWY, "fibJ");
}
// 光纖本體：軸向直段用圓柱，弧段用一串小球（間距 0.03）連成彎管
FIB.slice(1).forEach((q, i) => { const p0 = FIB[i], d = [q[0] - p0[0], q[1] - p0[1], q[2] - p0[2]], L = Math.hypot(...d), ax = d.filter((v) => Math.abs(v) > 1e-6).length;
  if (ax === 1 && L > 0.2) P({ id: `xFibJ${i}`, layer: "xFib", shape: "cyl", size: [0.075, R2(L)], rot: Math.abs(d[0]) > 1e-6 ? HX : Math.abs(d[1]) > 1e-6 ? V : [0, 0, 0], pos: [R2((p0[0] + q[0]) / 2), R2((p0[1] + q[1]) / 2), R2((p0[2] + q[2]) / 2)], mat: "fibJ" });
  else { const n = Math.max(1, Math.ceil(L / 0.03)); PA(`xFibA${i}`, "xFib", "sphere", [0.078], Array.from({ length: n }, (_, k) => [R2(p0[0] + (d[0] * k) / n), R2(p0[1] + (d[1] * k) / n), R2(p0[2] + (d[2] * k) / n)]), "fibJ"); } });
// 頂部線槽（鐵網）：兩條側軌＋橫檔，光纖放在橫檔上面；兩根吊桿
LAY("xTray", [10, 1.4, XR, FZ]);
const TX0 = XA - 1.6, TX1 = XB + 1.6;
for (const z of [FZ - 0.55, FZ + 0.55]) HXC(`xTrR${z > FZ ? 1 : 0}`, "xTray", 0.04, TX0, TX1, TRY - 0.02, z, "steel2");
PA("xTrRung", "xTray", "box", [0.05, 0.04, 1.1], Array.from({ length: Math.floor((TX1 - TX0) / 0.45) + 1 }, (_, i) => [R2(TX0 + i * 0.45), R2(TRY - 0.1), FZ]), "steel2");
PA("xTrHang", "xTray", "cyl", [0.035, 0.5], [[TX0 + 0.3, TRY + 0.22, FZ - 0.55], [TX1 - 0.3, TRY + 0.22, FZ - 0.55]], "steel", { rot: V });
// 光子：紅點沿光纖單向（A→B）、有拖尾；接收端燈跟著閃
actions.xLight = { type: "flow", layer: "xFib", path: FIB, n: 9, size: 0.15, shape: "dot", rate: 0.62, color: "laserC", trail: 3, trailGap: 0.05, trailColor: "laserC", track: false };
actions.xTxOn = { type: "pulse", parts: ["xTxE"], color: "txC", glow: 1.6, freq: 0.02, halo: 1.2, steady: true };
actions.xRxOn = { type: "pulse", parts: ["xRxE"], color: "rxC", glow: 1.6, freq: 2.6, halo: 1.2 };
info.X = { X: XR, XA, XB, TRY, FZ };
Object.assign(anchors, { xFib: A("xFib", [XR, TRY + 0.08, FZ], 0, -90), xTx: A("xFib", [TXX, SWY + 0.12, RD + 0.3], 0, -90) });

}
{   // 站 w
// 站 w（x 900）：訂製晶片。通用晶粒（照 B／C 段 GPU 晶粒外觀：矽、小核心 SM 陣列＋張量核心、中間 L2 帶、兩側記憶體介面 PHY）
//   外加「AI 用不到」的區塊：後緣一整條（繪圖輸出＝紫、影像編解碼＝青、顯示輸出接點；放後緣＝畫面上方，標籤引線短、不穿晶粒）＋左右兩條（繪圖專用單元＝橘）。
//   s8：用不到的區塊先閃→沿剪裁線（琥珀虛線）往外滑開、淡出＝剪掉；留下 AI 運算＋記憶體介面，原本外框留淡線對照（整顆變小）。
//   own：晶粒抬起、底下封裝（載板＋中介層）出現、左右各 2 疊 HBM 滑進來貼緊；資料光點 HBM⇄晶粒。
//   s9：晶粒上方浮出設計稿（藍色電路布局，分 3 批畫出來）→ 念到「設計服務」設計稿往下貼到晶粒上＝交出、晶粒閃一下。
const CW = 900, DT = 0.3, KX0 = 3.8, KZ0 = -2.6, KZ1 = 0.8, GX = 4.6, GZ0 = KZ0 - 2.0;
FLOOR("w", CW);
const WSI = (id, L, x0, x1, z0, z1) => BOX(id, L, CW + x0, CW + x1, 0, DT, z0, z1, "si");
// 留下來的：AI 運算區（核心）
LAY("wCore", [7, 4, CW, -0.9]);
WSI("wCoreSi", "wCore", -3.0, 3.0, KZ0, KZ1);
const WSM = [];
for (const z of [-2.2, -1.62, -0.36, 0.22]) for (let c = 0; c < 10; c++) WSM.push([R2(CW - 2.61 + c * 0.58), DT + 0.03, z]);
PA("wSm", "wCore", "box", [0.5, 0.06, 0.5], WSM, "smBlk");
PA("wTc", "wCore", "box", [0.16, 0.05, 0.16], WSM.flatMap(([x, y, z]) => [[-0.11, -0.11], [0.11, -0.11], [-0.11, 0.11], [0.11, 0.11]].map(([a, b]) => [R2(x + a), R2(y + 0.04), R2(z + b)])), "tensor");
BOX("wL2", "wCore", CW - 2.9, CW + 2.9, DT, DT + 0.05, -1.22, -0.76, "l2");
PA("wL2c", "wCore", "box", [0.36, 0.04, 0.3], Array.from({ length: 14 }, (_, i) => [R2(CW - 2.6 + i * 0.4), DT + 0.06, -0.99]), "sram");
// 留下來的：兩側記憶體介面
LAY("wPhy", [8, 4, CW, -0.9]);
for (const [sd, x0, x1] of [["L", -KX0, -3.0], ["R", 3.0, KX0]]) { WSI(`wPhy${sd}Si`, "wPhy", x0, x1, KZ0, KZ1);
  BOX(`wPhy${sd}`, "wPhy", CW + (x0 + x1) / 2 - 0.22, CW + (x0 + x1) / 2 + 0.22, DT, DT + 0.06, KZ0 + 0.2, KZ1 - 0.2, "phy"); }
PA("wPhyPad", "wPhy", "box", [0.1, 0.03, 0.1], [-1, 1].flatMap((s) => Array.from({ length: 14 }, (_, i) => [R2(CW + s * 3.68), DT + 0.02, R2(KZ0 + 0.2 + i * 0.23)])), "padAu");
// 剪掉的：後緣一條（繪圖輸出、影像編解碼、顯示輸出接點）
LAY("wCutB", [10, 2.4, CW, KZ0 - 1.0]);
WSI("wCutBSi", "wCutB", -GX, GX, GZ0, KZ0);
PA("wDisp", "wCutB", "box", [1.1, 0.07, 0.8], [[-3.4, -3.2], [-2.1, -3.2], [-3.4, -4.05], [-2.1, -4.05]].map(([x, z]) => [CW + x, DT + 0.035, z]), "ctrl");
PA("wGfx", "wCutB", "box", [0.5, 0.06, 0.5], Array.from({ length: 6 }, (_, i) => [R2(CW - 1.1 + (i % 3) * 0.62), DT + 0.03, R2(-3.2 - Math.floor(i / 3) * 0.85)]), "aluB");
PA("wVid", "wCutB", "box", [0.95, 0.07, 0.75], [[1.4, -3.2], [2.5, -3.2], [1.4, -4.05], [2.5, -4.05]].map(([x, z]) => [CW + x, DT + 0.035, z]), "cellB");
PA("wDpPad", "wCutB", "box", [0.16, 0.03, 0.16], Array.from({ length: 22 }, (_, i) => [R2(CW - 4.2 + i * 0.4), DT + 0.02, -4.45]), "padAu");
// 剪掉的：左右兩條（繪圖專用單元）
for (const [sd, s] of [["L", -1], ["R", 1]]) { const L = `wCut${sd}`; LAY(L, [1.2, 4, CW + s * 4.2, -0.9]);
  WSI(`${L}Si`, L, s < 0 ? -GX : KX0, s < 0 ? -KX0 : GX, KZ0, KZ1);
  PA(`${L}U`, L, "box", [0.52, 0.06, 0.6], Array.from({ length: 4 }, (_, i) => [R2(CW + s * 4.2), DT + 0.03, R2(KZ0 + 0.55 + i * 0.78)]), "aluB"); }
// E r1：珊瑚色只描邊要剪的區塊（各自一層，跟著區塊滑開淡出），不再整片矽底上色
Object.assign(palette, { cutOlC: "#E8613C" }); Object.assign(materials, { cutOl: glowM("cutOlC", 1, 1.2) });
LAY("wCutOB", [10, 2.4, CW, KZ0 - 1.0]); OUTLINE("wCutOBo", "wCutOB", CW - GX + 0.04, CW + GX - 0.04, GZ0 + 0.04, KZ0 - 0.06, DT + 0.06, 0.07, "cutOl");
for (const [sd, s] of [["L", -1], ["R", 1]]) { LAY(`wCutO${sd}`, [1.2, 4, CW + s * 4.2, -0.9]); OUTLINE(`wCutO${sd}o`, `wCutO${sd}`, s < 0 ? CW - GX + 0.04 : CW + KX0 + 0.06, s < 0 ? CW - KX0 - 0.06 : CW + GX - 0.04, KZ0 + 0.04, KZ1 - 0.04, DT + 0.06, 0.07, "cutOl"); }
actions.wCutWarn = { type: "pulse", parts: ["wCutOBoX", "wCutOBoZ", "wCutOLoX", "wCutOLoZ", "wCutORoX", "wCutORoZ"], color: "#E8613C", glow: 1.6, freq: 2.0, halo: 0.3 };
// 剪裁線（琥珀虛線，沿留下區域的外緣）
LAY("wCutLn", [8, 4, CW, -0.9]);
const DASH = [];
for (let x = -KX0 + 0.15; x < KX0; x += 0.38) DASH.push([R2(CW + x), DT + 0.05, KZ0, "x"]);
for (let z = KZ0 + 0.15; z < KZ1; z += 0.38) DASH.push([R2(CW - KX0), DT + 0.05, R2(z), "z"], [R2(CW + KX0), DT + 0.05, R2(z), "z"]);
PA("wDashX", "wCutLn", "box", [0.24, 0.05, 0.06], DASH.filter((d) => d[3] === "x").map((d) => d.slice(0, 3)), "ol");
PA("wDashZ", "wCutLn", "box", [0.06, 0.05, 0.24], DASH.filter((d) => d[3] === "z").map((d) => d.slice(0, 3)), "ol");
// 原本大小（淡線外框，剪完後留著對照）
LAY("wGhost", [10, 6, CW, -1.9]);
OUTLINE("wGhostO", "wGhost", CW - GX, CW + GX, GZ0, KZ1, 0.02, 0.06, "bpSoft");
// AI 區塊亮（念到「只做 AI 的晶片」）
actions.wAiOn = { type: "pulse", parts: ["wTc"], color: "glowAC", glow: 1.4, freq: 1.5, halo: 0 };
actions.wPhyOn = { type: "pulse", parts: ["wPhyL", "wPhyR"], color: "glowAC", glow: 0.9, freq: 0.02, halo: 0, steady: true };
actions.wFlash = { type: "pulse", parts: ["wCoreSi", "wTc", "wSm"], color: "#FFFFFF", glow: 1.3, freq: 0.02, halo: 1.2, steady: true };
// 封裝（own 時出現）：載板＋中介層；左右各 2 疊 HBM（底層邏輯晶粒＋8 層）
const WPK = 0.34;   // 晶粒抬高量＝載板＋中介層厚
LAY("wPkg", [14, 6, CW, -0.9]);
BOX("wPkSub", "wPkg", CW - 6.1, CW + 6.1, 0, 0.22, KZ0 - 0.7, KZ1 + 0.7, "sm");
BOX("wPkInt", "wPkg", CW - 5.8, CW + 5.8, 0.22, WPK, KZ0 - 0.25, KZ1 + 0.25, "inter");
PA("wPkCap", "wPkg", "box", [0.3, 0.1, 0.16], Array.from({ length: 13 }, (_, i) => [R2(CW - 5.5 + i * 0.92), 0.27, R2(KZ1 + 0.52)]), "ceram");
const WHS = [[-4.85, -1.75], [-4.85, -0.05], [4.85, -1.75], [4.85, -0.05]];
for (const [sd, s] of [["L", -1], ["R", 1]]) { const L = `wHbm${sd}`; LAY(L, [2, 4, CW + s * 4.85, -0.9]);
  const hs = WHS.filter(([x]) => Math.sign(x) === s);
  PA(`${L}B`, L, "box", [1.7, 0.1, 1.55], hs.map(([x, z]) => [CW + x, WPK + 0.05, z]), "baseL");
  for (let k = 0; k < 8; k++) PA(`${L}D${k}`, L, "box", [1.6, 0.075, 1.45], hs.map(([x, z]) => [CW + x, R2(WPK + 0.14 + k * 0.09), z]), "dram2"); }
for (const [nm, dz, col, rev] of [["Rd", -0.3, "readC", false], ["Wr", 0.3, "writeC", true]]) WHS.forEach(([hx, hz], i) => {
  // 起點＝HBM 底層邏輯晶粒內側 → 沿中介層上表面 → 晶粒側邊往上 → 晶粒頂面記憶體介面（晶粒已抬到中介層上：底面 y＝WPK）
  // E r1：原本只走 0.5 單位、8 條在接縫擠成一團 → 延到晶粒頂面往中間（沿 SM 列之間的走道），每條 3 道成束、間距 0.12
  const s = Math.sign(hx), z = R2(hz + dz), yt = WPK + DT + 0.1, pts = [[CW + s * 4.4, WPK + 0.06, z], [CW + s * 3.86, WPK + 0.06, z], [CW + s * 3.86, yt, z], [CW + s * 0.9, yt, z]].map((p) => p.map(R2));
  actions[`wFlow${nm}${i}`] = { type: "flow", layer: "wPkg", path: rev ? pts.reverse() : pts, n: 6, size: 0.075, shape: "dot", rate: 0.45, color: col, rim: "#1D2433", rimScale: 1.4, rimO: 0.5, trail: 2, trailGap: 0.05, trailColor: col, track: false, lanes: 3, laneGap: 0.12, laneDir: [0, 0, 1] };
});
// 設計稿（s9）：晶粒上方浮著一張藍圖，3 批畫出（外框＋記憶體介面 → 核心上兩排 → 核心下兩排＋L2）
const BPY = 1.9;
LAY("wBp0", [8, 4, CW, -0.9]);
Object.assign(palette, { bpNavyC: "#14306B", bpHiC: "#8FD3FF" }); Object.assign(materials, { bpNavy: M("std", "bpNavyC", { rough: 0.6, metal: 0, opacity: 0.82 }), bpHi: glowM("bpHiC", 1, 1.4) });   // E r1：設計稿對比提高
BOX("wBpS", "wBp0", CW - KX0 - 0.1, CW + KX0 + 0.1, BPY - 0.02, BPY, KZ0 - 0.1, KZ1 + 0.1, "bpNavy");
OUTLINE("wBpO", "wBp0", CW - KX0, CW + KX0, KZ0, KZ1, BPY + 0.01, 0.09, "bpHi");
for (const s of [-1, 1]) OUTLINE(`wBpP${s > 0 ? "R" : "L"}`, "wBp0", CW + s * 3.0 - (s > 0 ? 0 : 0.8), CW + s * 3.0 + (s > 0 ? 0.8 : 0), KZ0 + 0.1, KZ1 - 0.1, BPY + 0.01, 0.07, "bpHi");
const BPG = [[-2.2, -1.62], [-0.36, 0.22]];
BPG.forEach((zs, g) => { const L = `wBp${g + 1}`; LAY(L, [7, 2, CW, -0.9]);
  PA(`${L}Sm`, L, "box", [0.48, 0.02, 0.48], zs.flatMap((z) => Array.from({ length: 10 }, (_, c) => [R2(CW - 2.61 + c * 0.58), BPY + 0.015, z])), "bpHi");
  PA(`${L}Hole`, L, "box", [0.34, 0.025, 0.34], zs.flatMap((z) => Array.from({ length: 10 }, (_, c) => [R2(CW - 2.61 + c * 0.58), BPY + 0.02, z])), "bpNavy"); });
LAY("wBp3", [7, 1, CW, -0.9]);
OUTLINE("wBpL2", "wBp3", CW - 2.9, CW + 2.9, -1.22, -0.76, BPY + 0.015, 0.07, "bpHi");
PA("wBpW", "wBp3", "box", [0.03, 0.02, 0.5], Array.from({ length: 9 }, (_, i) => [R2(CW - 2.32 + i * 0.58), BPY + 0.015, -0.99]), "bpHi");
info.W = { X: CW, KX0, KZ0, KZ1, GX, GZ0, WPK, BPY };
Object.assign(anchors, { wCut: A("wCutLn", [CW + 1.95, DT + 0.05, KZ0 - 0.2], 0, -90), wCore: A("wCore", [CW + 1.2, DT + 0.1, -2.2], 0, -90), wBp: A("wBp0", [CW + 2.0, BPY, KZ0], 0, -90) });
// F 段順手（E 審查建議）：剪完到抬起之間（約 f1176–1204）晶粒原本靜止 → 繞自己中心微轉 8° 再轉回來（HBM 進來前已轉正）
actions.wTurn = { type: "rotate", parts: [...idsOf("wCore"), ...idsOf("wPhy")], axis: [0, 1, 0], pivot: [CW, 0.3, R2((KZ0 + KZ1) / 2)], angle: 8 };
}

// ═════ F 段 s10（12-11）：站 y（x 1000）機房一排排機櫃＋冷熱通道 ═════
// 三排機櫃（每排 5 櫃，每櫃 8 層加速卡匣）：第 1 排正面朝 +z（冷通道 C1 在前）、第 2 排背對第 1 排（兩排背面夾成熱通道 H1）、第 3 排正面朝第 2 排正面（冷通道 C2）、背面朝 H2。
// 空氣：冷通道地板（藍色開孔地磚）冷風往上→水平吸進機櫃正面→（櫃內吸熱）→背面排出熱風（橘）→熱通道往上→天花板回風口。藍進紅出、方向一致，不顛倒。
// 第 2 排背面朝鏡頭：看到的是背面排風扇＋狀態燈；第 1、3 排看到正面加速卡匣。亮燈：每櫃一組（yLit<排><櫃>），genscript 一排接一排、每櫃晚 2 幀點亮。
// 整站在區域座標建好後繞站中心 yaw −35°（YAWST，3/4 視角：看得到排的正面也看得到排尾的通道剖面），pos／at／流動路徑／錨點一起轉。
{   // 站 y
Object.assign(palette, { yTileC: "#A9CBEB", yLedC: "#2B3446", yRetC: "#59606C" });
Object.assign(materials, { yTile: M("std", "yTileC", { rough: 0.6, metal: 0.2 }), yLed: M("std", "yLedC", { rough: 0.5, metal: 0.2 }), yRet: M("std", "yRetC", { rough: 0.6, metal: 0.4 }) });
const YX = 1000, NR = 5, RWY = 1.0, RHY = 3.4, RDY = 1.5;
const ROWS = [{ z: 3.0, face: 1 }, { z: 0, face: -1 }, { z: -3.0, face: 1 }];   // face＝正面朝向（+1＝+z）
FLOOR("y", YX);
// F r2：機房後牆（淺灰面板＋直向接縫＋上方回風帶），放在 yFloor（背景層），不轉；畫面左右後方不再露出地板邊
BOX("yWall", "yFloor", YX - 24, YX + 24, -0.2, 12, -9.6, -9.3, "panel2");
PA("yWallSeam", "yFloor", "box", [0.06, 12, 0.04], Array.from({ length: 33 }, (_, i) => [R2(YX - 24 + i * 1.5), 5.9, -9.28]), "seam");
BOX("yWallBand", "yFloor", YX - 24, YX + 24, 6.2, 6.6, -9.28, -9.24, "band");
// 冷通道開孔地磚（C1：z 3.9–5.1；C2：z −2.1～−0.9）
const tiles = []; for (const zc of [4.5, -1.5]) for (let i = 0; i < 9; i++) for (const dz of [-0.3, 0.3]) tiles.push([R2(YX - 2.4 + i * 0.6), 0.0, R2(zc + dz)]);
PA("yTile", "yFloor", "box", [0.54, 0.03, 0.54], tiles, "yTile");
PA("yTileH", "yFloor", "box", [0.04, 0.035, 0.04], tiles.flatMap(([x, y, z]) => [[-0.12, 0.12], [0.12, 0.12], [-0.12, -0.12], [0.12, -0.12]].map(([a, b]) => [R2(x + a), 0.01, R2(z + b)])), "vent");
ROWS.forEach((rw, r) => {
  const L = `yRow${r + 1}`, z0 = rw.z - RDY / 2, z1 = rw.z + RDY / 2, fz = rw.face > 0 ? z1 : z0, vz = r === 1 ? z1 : fz;   // vz＝朝鏡頭那一面（第 2 排是背面）
  LAY(L, [NR * RWY + 0.4, RDY + 0.4, YX, rw.z]);
  for (let c = 0; c < NR; c++) {
    const x0 = YX - (NR * RWY) / 2 + c * RWY, xm = R2(x0 + RWY / 2), Lc = `yLit${r + 1}${c}`;
    BOX(`${L}B${c}`, L, x0 + 0.03, x0 + RWY - 0.03, 0.05, RHY, z0, z1, "xrack");
    BOX(`${L}T${c}`, L, x0 + 0.03, x0 + RWY - 0.03, RHY, RHY + 0.06, z0 - 0.02, z1 + 0.02, "dark");
    if (r !== 1) {   // 正面：8 層加速卡匣面板＋進風格柵＋卡匣亮條
      PA(`${L}Tr${c}`, L, "box", [RWY - 0.18, 0.34, 0.04], Array.from({ length: 8 }, (_, t) => [xm, R2(0.3 + t * 0.39), R2(fz + rw.face * 0.02)]), "xrackF");
      PA(`${L}Gr${c}`, L, "box", [0.05, 0.22, 0.02], Array.from({ length: 8 }, (_, t) => [0, 1, 2, 3, 4].map((g) => [R2(x0 + 0.16 + g * 0.1), R2(0.3 + t * 0.39), R2(fz + rw.face * 0.045)])).flat(), "vent");
    } else {   // 背面（朝鏡頭）：每層兩顆排風扇＋狀態燈
      PA(`${L}Fan${c}`, L, "cyl", [0.13, 0.03], Array.from({ length: 8 }, (_, t) => [-0.2, 0.2].map((dx) => [R2(xm + dx), R2(0.3 + t * 0.39), R2(vz + 0.02)])).flat(), "vent");
    }
    PA(Lc, L, "box", [RWY - 0.26, 0.07, 0.03], Array.from({ length: 8 }, (_, t) => [xm, R2(0.3 + t * 0.39 + (r === 1 ? 0.17 : 0.13)), R2(vz + (r === 1 ? 1 : rw.face) * 0.06)]), "yLed");   // F r1：亮條加寬（整層卡匣寬），縮圖上看得出一排排亮
    actions[`yOn${r + 1}${c}`] = { type: "pulse", parts: [Lc], color: "#6FE3FF", glow: 1.5, freq: 0.02, halo: 0, steady: true };
  }
  actions[`yGrab${r + 1}`] = { type: "pulse", parts: Array.from({ length: NR }, (_, c) => `yLit${r + 1}${c}`), color: "#FFFFFF", glow: 1.8, freq: 6, halo: 0 };
});
// 天花板回風口（熱通道正上方，熱風往上進回風口）
LAY("yRet", [NR * RWY + 0.8, 6.5, YX, -1.5]);
for (const z of [1.5, -4.5]) BOX(`yRet${z > 0 ? "A" : "B"}`, "yRet", YX - 2.4, YX + 2.4, RHY + 0.62, RHY + 0.72, z - 0.42, z + 0.42, "yRet");
PA("yRetH", "yRet", "cyl", [0.03, 0.22], [1.5].flatMap((z) => [-2.1, 2.1].flatMap((dx) => [[R2(YX + dx), R2(RHY + 0.83), R2(z - 0.3)], [R2(YX + dx), R2(RHY + 0.83), R2(z + 0.3)]])), "steel", { rot: V });   // F r2：回風口吊桿（往上接天花板；只畫前面那片，後面那片吊桿會頂到標籤帶）
PA("yRetG", "yRet", "box", [0.05, 0.02, 0.74], [1.5, -4.5].flatMap((z) => Array.from({ length: 11 }, (_, i) => [R2(YX - 2.2 + i * 0.44), R2(RHY + 0.61), z])), "vent");
// 氣流：冷（藍）地板→上→吸進正面；熱（橘）背面排出→上→回風口
const AIR = (id, pts, col, o = {}) => { actions[id] = { type: "flow", layer: "yFloor", path: pts.map((p) => [R2(YX + p[0]), R2(p[1]), R2(p[2])]), n: 3, size: 0.14, shape: "dot", rate: 0.75, color: col, track: false, trail: 2, trailGap: 0.05, trailColor: col, lanes: 5, laneGap: 1.0, laneDir: [1, 0, 0], ...o }; };   // F r2：短拖尾＝看得出方向
const TOPY = RHY + 0.55;
AIR("yC1a", [[0, 0.1, 4.4], [0, 1.1, 4.4], [0, 1.1, 3.8]], "airCC"); AIR("yC1b", [[0, 0.1, 4.8], [0, 2.4, 4.8], [0, 2.4, 3.8]], "airCC");
AIR("yH1a", [[0, 1.1, 2.2], [0, 1.1, 1.65], [0, TOPY, 1.65]], "airHC"); AIR("yH1b", [[0, 2.4, 0.8], [0, 2.4, 1.35], [0, TOPY, 1.35]], "airHC");
AIR("yC2a", [[0, 0.1, -1.3], [0, 1.6, -1.3], [0, 1.6, -0.8]], "airCC"); AIR("yC2b", [[0, 0.1, -1.7], [0, 2.4, -1.7], [0, 2.4, -2.2]], "airCC");
AIR("yH2", [[0, 1.6, -3.8], [0, 1.6, -4.5], [0, TOPY, -4.5]], "airHC");
info.Y = { X: YX, RHY, YAW: -35 };
Object.assign(anchors, { yRow3: A("yRow3", [YX - 1.5, RHY - 0.3, -2.2], 0, -90), yRet: A("yRet", [YX - 1.5, RHY + 0.72, -4.5], 0, -90) });
}

// C r1：零件表亮哪件，3D 該件同幀描邊（12 條亮邊的外框）。描邊各自一層（rOl…／uOl…），genscript 讓它跟著原本那層位移、只在亮件時出現
Object.assign(palette, { olC: "#FFB020" }); Object.assign(materials, { ol: glowM("olC", 1, 1.4) });
const OL = {};
const OLBOX = (L, base, boxes, t) => {
  LAY(L, layers.find((l) => l.id === base).outline); OL[L] = base;
  boxes.forEach(([x0, x1, y0, y1, z0, z1], j) => {
    const xm = R2((x0 + x1) / 2), ym = R2((y0 + y1) / 2), zm = R2((z0 + z1) / 2);
    PA(`${L}X${j}`, L, "box", [x1 - x0 + t, t, t], [[xm, y0, z0], [xm, y0, z1], [xm, y1, z0], [xm, y1, z1]], "ol");
    PA(`${L}Y${j}`, L, "box", [t, y1 - y0, t], [[x0, ym, z0], [x1, ym, z0], [x0, ym, z1], [x1, ym, z1]], "ol");
    PA(`${L}Z${j}`, L, "box", [t, t, z1 - z0], [[x0, y0, zm], [x1, y0, zm], [x0, y1, zm], [x1, y1, zm]], "ol");
  });
};
OLBOX("rOlCold", "rCold", [[RX - 2.65, RX + 2.65, CP0, CP0 + 0.7, -2.25, 2.25]], 0.05);
OLBOX("rOlTim", "rTim", [[RX - 1.9, RX + 1.9, TI0, TI0 + 0.12, -1.6, 1.6]], 0.04);
OLBOX("rOlLid", "rLid", [[RX - 2.05, RX + 2.05, PK0 + 0.18, PK0 + 0.64, -1.75, 1.75]], 0.045);
OLBOX("rOlPkg", "rPkg", [[RX - 2.05, RX + 2.05, PCB1 + 0.0, PK0 + 0.46, -1.75, 1.75]], 0.045);
OLBOX("rOlPcb", "rPcb", [[RX - 5.45, RX + 5.45, PCB0, PCB1 + 0.5, -3.45, 3.45]], 0.06);
OLBOX("rOlBack", "rBack", [[RX - 5.45, RX + 5.45, 0, 0.24, -3.45, 3.45]], 0.06);
OLBOX("uOlDie", "uDie", [[UX - 1.5, UX + 1.5, DI0 - 0.08, DI1 + 0.08, -1.8, 1.8]], 0.04);
for (let k = 0; k <= 8; k++) { const y0 = k ? R2(HB0 + 0.1 + (k - 1) * HBT) : HB0 - 0.02, y1 = k ? R2(y0 + HBT) : HB0 + 0.1, w = k ? 0.62 : 0.67, d = k ? 0.84 : 0.88;
  OLBOX(`uOlH${k}`, `uH${k}`, HS.map(([hx, hz]) => [UX + hx - w, UX + hx + w, y0, y1, hz - d, hz + d]), 0.025); }
OLBOX("uOlInt", "uInt", [[UX - 3.65, UX + 3.65, IP0 - 0.2, IP1 + 0.02, -2.25, 2.25]], 0.05);
OLBOX("uOlSub", "uSub", [[UX - 4.55, UX + 4.55, SB0, SB1 + 0.02, -3.05, 3.05]], 0.05);
OLBOX("uOlBall", "uBall", [[UX - 4.15, UX + 4.15, 0, 0.36, -2.85, 2.85]], 0.05);
info.OL = OL;
// 整站沿 z 平移（鏡頭只給 x、y，看向 z≈0；n 站晶粒放後面、題目排隊在前面）
const SHIFTZ = (pre, dz) => {
  const re = new RegExp(`^${pre}[A-Z0-9]`);
  for (const q of parts) if (re.test(q.layer)) { if (q.at && q.pos.every((v) => v === 0)) q.at = q.at.map((a) => [a[0], a[1], R2(a[2] + dz)]); else q.pos = [q.pos[0], q.pos[1], R2(q.pos[2] + dz)]; }
  for (const l of layers) if (re.test(l.id) && l.outline) l.outline = [l.outline[0], l.outline[1], l.outline[2], R2(l.outline[3] + dz)];
  for (const a of Object.values(actions)) if (a.layer && re.test(a.layer) && a.path) a.path = a.path.map((p) => [p[0], p[1], R2(p[2] + dz)]);
  for (const a of Object.values(anchors)) if (re.test(a.layer)) a.p = [a.p[0], a.p[1], R2(a.p[2] + dz)];
};
// F 段：整站繞站中心 yaw（度）轉成 3/4 視角（站 y 機房）；零件幾何用 yaw 欄位（model.ts buildGeo），位置／複製點／流動路徑／lanes 方向／錨點／層外框中心由這裡轉好
const YAWST = (pre, c, deg) => {
  const re = new RegExp(`^${pre}[A-Z0-9]`), t = deg * D2R, cs = Math.cos(t), sn = Math.sin(t);
  const rp = (p) => [R2(c[0] + (p[0] - c[0]) * cs + (p[2] - c[2]) * sn), p[1], R2(c[2] - (p[0] - c[0]) * sn + (p[2] - c[2]) * cs)];
  const rv = (v) => [R2(v[0] * cs + v[2] * sn), v[1], R2(-v[0] * sn + v[2] * cs)];
  for (const q of parts) if (re.test(q.layer) && !/^(yDesk|yWall)/.test(q.id)) {   // F r2：地板大方塊與牆面不轉（正對鏡頭，不露斜邊）
    if (q.at) { q.at = q.at.map((a) => rp([q.pos[0] + a[0], q.pos[1] + a[1], q.pos[2] + (a[2] ?? 0)])).map((w) => [w[0], R2(w[1] - q.pos[1]), w[2]]); q.pos = [0, q.pos[1], 0]; }
    else q.pos = rp(q.pos);
    q.yaw = (q.yaw ?? 0) + deg;
  }
  for (const l of layers) if (re.test(l.id) && l.outline) { const w = rp([l.outline[2], 0, l.outline[3]]); l.outline = [l.outline[0], l.outline[1], w[0], w[2]]; }
  for (const a of Object.values(actions)) if (a.layer && re.test(a.layer) && a.path) { a.path = a.path.map(rp); if (a.laneDir) a.laneDir = rv(a.laneDir); }
  for (const a of Object.values(anchors)) if (re.test(a.layer)) a.p = rp(a.p);
};
SHIFTZ("n", -4.5);
SHIFTZ("v", 3.0);   // D 段：冷板在前（z≈3）、CDU 在後（z≈−3.5），鏡頭看向 z≈0
YAWST("y", [1000, 0, 0], -35);   // F 段：機房 3/4 視角
const model = {
  name: "示意 科技透明圈 IC 種類第 2 集 AI 為什麼用顯示卡晶片：手機晶片與顯示卡（風扇、鰭片、熱管）、矩陣相乘與上萬格、CPU 大核心與題目排隊、GPU 小核心陣列與操場小學生、排隊與一次清空對照",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 40, elev: 30, y: 3 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: JSON.parse(JSON.stringify(info), (k, v) => (typeof v === "number" ? R2(v) : v)),
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model) + "\n");
const byPre = (p) => layers.map((l) => l.id).filter((id) => new RegExp(`^${p}[A-Z0-9]`).test(id));
const notes = ["# tech-type-ai model 速查（gen-model.mjs 產生，勿手改）", "", `零件 ${parts.length}、層 ${layers.length}、動作 ${Object.keys(actions).length}、錨點 ${Object.keys(anchors).length}。`, ""];
for (const [p, name] of [["k", "s1 開場"], ["m", "s2 乘加"], ["n", "s3 CPU"], ["p", "s4 GPU＋操場"], ["q", "s5 對照"], ["r", "s6 加速卡爆炸＋s7 多相供電"], ["u", "s6 2.5D 封裝爆炸"], ["v", "s7 液冷冷板剖面"], ["x", "s8 機櫃間光纖"], ["y", "s10 機房冷熱通道"], ["w", "s8–s9 訂製晶片＋設計稿"]]) {
  notes.push(`## ${p}｜${name}`, `- layers：${byPre(p).join("、")}`, `- actions：${Object.keys(actions).filter((a) => a.startsWith(p)).join("、")}`, `- anchors：${Object.keys(anchors).filter((a) => a.startsWith(p)).join("、")}`, `- info.${p.toUpperCase()}：${JSON.stringify(model.info[p.toUpperCase()])}`, "");
}
fs.writeFileSync(path.join(HERE, "model-notes.md"), notes.join("\n") + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作、${Object.keys(anchors).length} 個錨點`);
