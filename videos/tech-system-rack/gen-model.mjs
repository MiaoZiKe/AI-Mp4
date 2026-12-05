// node videos/tech-system-rack/gen-model.mjs → 寫 videos/tech-system-rack/model.json（S-05 整櫃 L11，2026/12/04）
// 共用積木（材質、BOX／PIPE／FAN 等）照抄 tech-system-l6/gen-model.mjs 第 12–239 行；以下站點全部新寫。1 單位≈10 cm（Q 站≈1 cm）。
// 站點（鏡頭一律從 +z 看；只有站 R 在原點，偏航 yaw 只在站 R 用）：
//   R 液冷整櫃（x 0）：機櫃框架、運算托盤、交換器托盤、電源層、背面銅線束、總水管（供水藍／回水紅）、快接頭、托盤水管與冷板（主角托盤透明上蓋）、銅排；
//     前方托盤推車（s1 推入）、左右鄰櫃一排（s7 才出現，L12）
//   B 大樓剖面（x 60）：6 層×3 戶、每戶水龍頭與燈、總水管立管＋壓力表、總電箱＋電表（s3 比喻）
//   Q 快接頭特寫（x 120；1 單位≈1 cm）：分歧管一段、母端（卡榫環、閉合閥）、公端＋軟管（s5）
//   T 出廠卡車（x 180）：廠房門、道路、卡車載著包好的整櫃（s6）
//   D 機房（x 240）：架高地板、整櫃、CDU（板式熱交換器、泵浦、進出水管、面板）、地板下水管接口、上方電源匯流排（s6）
// 外觀照 lessons #121「越像越好」但不仿特定機型；機身不印任何字或 LOGO；畫面不加數字（數量只靠幾何，不標）。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);

const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const pol = (aDeg, r) => [R2(r * Math.cos(aDeg * D2R)), R2(r * Math.sin(aDeg * D2R))];
let seed = 20261204;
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
  maskC: "#DDEFF3", chromeC: "#3B4250", housePl: "#E9F1FF", okC2: "#2FBF71", silkC: "#F4F6F8", dramC: "#22262E", indC: "#59606C", capC: "#A9B5C7", cofC: "#D99A2B", panelC: "#1D2433", fabC: "#E9EEF4" });
Object.assign(materials, {
  bp: glowM("bpC", 0.95, 0.9), bpSoft: glowM("bpLine", 0.55, 0.5), desk: M("std", "deskC", { rough: 0.6, metal: 0 }),
  legoB: M("std", "legoB", { rough: 0.3, metal: 0, env: 0.5 }), legoT: M("std", "legoT", { rough: 0.3, metal: 0, env: 0.5 }), legoP: M("std", "legoP", { rough: 0.3, metal: 0, env: 0.5 }),
  legoY: M("std", "legoY", { rough: 0.3, metal: 0, env: 0.5 }), legoG: M("std", "legoG", { rough: 0.35, metal: 0.1, env: 0.4 }),
  paper: M("std", "paperC", { rough: 0.9, metal: 0 }), ink: M("std", "inkC", { rough: 0.8, metal: 0 }), mask: M("phys", "maskC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.75, env: 0.8 }),
  chrome: M("std", "chromeC", { rough: 0.2, metal: 0.9, env: 0.8 }), okGlow: glowM("okC2", 0.95, 0.9), silk: M("std", "silkC", { rough: 0.6, metal: 0 }),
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

// ═════ 地板 ═════
LAY("floor", [420, 2, 120, 0], true);
P({ id: "floor", layer: "floor", shape: "slab", size: [440, 0.5, 300], r: 0.2, pos: [120, -0.25, 0], mat: "floor" });
// art-director r2：地板細縫線在遠處產生摩爾紋，拿掉

// ═════ 站 R：液冷整櫃（原點；1 單位≈10 cm；正面朝 +z）═════
// 由下往上：電源層×3｜運算托盤×9｜交換器托盤×9｜運算托盤×9（最上一層＝主角托盤，透明上蓋）｜電源層×3｜管理交換器｜盲板。數量只靠幾何，畫面不標。
const U = 0.445, YB = 0.5, RH = 22, rx0 = -3, rx1 = 3, rz0 = -6, rz1 = 6;
const UY = (u) => R2(YB + 0.25 + u * U);
const TH = 0.4, TZF = 5.45, TZB = -3.65, TW = 5.0;   // 機構 A3：托盤寬 5.0，留出三層滑軌
const rng = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const U_PWRB = rng(0, 2), U_CMPB = rng(3, 11), U_SW = rng(12, 20), U_CMPT = rng(21, 28), U_HERO = 29, U_PWRT = rng(30, 32), U_MGMT = 33, U_BLANK = rng(34, 46);
const MZ = -5.1, MX = 2.15, MR = 0.16;          // 總水管（分歧管）：x＝∓2.15 供水／回水
const BZ = -5.62;                               // 銅排
const CZ = -4.35, CXS = [-1.2, -0.4, 0.4, 1.2];  // 背面銅線束（四束）
const ALLTRAY = [...U_CMPB, ...U_SW, ...U_CMPT, U_HERO];

// ── 1 機櫃框架（立柱方孔、前後門格柵、底部腳輪與水平腳座、頂部走線孔）──
LAY("rFrame", [7, 23, 0, 11]);
// 打開的前後門獨立一層、標 bg：門往兩側展開，AABB 會把版面檢查的「主素材框」撐到整個畫面（12-05 layout-check 主素材遮擋 10 處的成因）；bg 只影響版面檢查，不影響渲染；可見時段同 r 前綴（STA）
LAY("rDoor", [7, 23, 0, 11], true);
BOX("rPlinth", "rFrame", rx0 + 0.1, rx1 - 0.1, 0.12, YB, rz0 + 0.9, rz1 - 0.1, "rack");   // 機構 N2：背側留 0.9 缺口給總水管下地
BOX("rPlinthBk", "rFrame", rx0 + 0.1, rx1 - 0.1, 0.12, YB, rz0 + 0.1, rz0 + 0.22, "rack");   // 機構 A2：不碰總水管（外緣 z−5.76）
PA("rPlinthSide", "rFrame", "box", [0.5, R2(YB - 0.12), 0.8], [[-2.65, (YB + 0.12) / 2, rz0 + 0.5], [2.65, (YB + 0.12) / 2, rz0 + 0.5]], "rack");   // 側梁：承托後腳輪與腳座
const corners = [[rx0 + 0.5, rz0 + 0.6], [rx1 - 0.5, rz0 + 0.6], [rx0 + 0.5, rz1 - 0.6], [rx1 - 0.5, rz1 - 0.6]];
PA("rCaster", "rFrame", "cyl", [0.12, 0.09], corners.map(([x, z]) => [x, 0.12, z]), "rubber", { rot: HX });
PA("rCasterFk", "rFrame", "box", [0.16, 0.12, 0.2], corners.map(([x, z]) => [x, 0.2, z]), "steel");
const feet = [[rx0 + 0.25, rz0 + 0.25], [rx1 - 0.25, rz0 + 0.25], [rx0 + 0.25, rz1 - 0.25], [rx1 - 0.25, rz1 - 0.25]];
PA("rFoot", "rFrame", "cyl", [0.16, 0.06], feet.map(([x, z]) => [x, 0.03, z]), "steel", { rot: V });
PA("rFootRod", "rFrame", "cyl", [0.05, 0.1], feet.map(([x, z]) => [x, 0.11, z]), "chrome", { rot: V });
PA("rPost", "rFrame", "box", [0.22, RH, 0.22], [[rx0 + 0.11, rz0 + 0.11], [rx1 - 0.11, rz0 + 0.11], [rx0 + 0.11, rz1 - 0.11], [rx1 - 0.11, rz1 - 0.11]].map(([x, z]) => [x, YB + RH / 2, z]), "rack");
BOX("rTop", "rFrame", rx0, rx1, YB + RH, YB + RH + 0.12, rz0, rz1, "rack");
PA("rTopHole", "rFrame", "box", [1.6, 0.02, 0.7], [[-1.2, YB + RH + 0.13, rz0 + 1.4], [1.2, YB + RH + 0.13, rz0 + 1.4], [0, YB + RH + 0.13, rz1 - 1.6]], "pocket");
PA("rTopBrush", "rFrame", "box", [1.6, 0.04, 0.05], [[-1.2, YB + RH + 0.15, rz0 + 1.4], [1.2, YB + RH + 0.15, rz0 + 1.4], [0, YB + RH + 0.15, rz1 - 1.6]], "dark");
for (const [k, z] of [["F", rz1 - 0.6], ["R", rz0 + 0.6]]) {
  PA(`rRail${k}`, "rFrame", "box", [0.14, RH, 0.08], [[rx0 + 0.35, YB + RH / 2, z], [rx1 - 0.35, YB + RH / 2, z]], "steel2");
  PA(`rHole${k}`, "rFrame", "box", [0.06, 0.06, 0.02], Array.from({ length: 49 * 2 }, (_, i) => [(i & 1) ? rx1 - 0.35 : rx0 + 0.35, YB + 0.22 + (i >> 1) * U, z + 0.05 * (k === "F" ? 1 : -1)]), "pocket");
}
BOX("rSideL", "rFrame", rx0 - 0.06, rx0, YB, YB + RH, rz0 + 0.2, rz1 - 0.2, "rack");
PA("rSideLV", "rFrame", "box", [0.02, 0.05, 1.4], Array.from({ length: 26 }, (_, i) => [rx0 - 0.07, YB + 1 + (i >> 1) * 1.5, (i & 1) ? -2.5 : 2.5]), "pocket");
// 門（打開的狀態）：鉸鏈在 (hx, hz)，往方向角 a（度，xz 平面由 +x 量起）展開；門板滿佈通風孔格柵、把手、鉸鏈
const DOOR = (id, hx, hz, a, w = 6, h = RH) => {
  const c = Math.cos(a * D2R), s = Math.sin(a * D2R), nx = -s * 0.035, nz = c * 0.035, rot = [0, -a, 0];
  P({ id: `${id}P`, layer: "rDoor", shape: "box", size: [w, h, 0.03], rot, pos: [R2(hx + c * w / 2), R2(YB + h / 2), R2(hz + s * w / 2)], mat: "doorMesh" });   // 網孔門：半透明，不擋後面
  P({ id: `${id}Fr`, layer: "rDoor", shape: "box", size: [w, 0.16, 0.08], rot, pos: [R2(hx + c * w / 2), 0, R2(hz + s * w / 2)], at: [[0, YB + 0.08, 0], [0, YB + h - 0.08, 0]], mat: "rack" });
  P({ id: `${id}Fs`, layer: "rDoor", shape: "box", size: [0.16, h, 0.08], rot: [0, 0, 0], pos: [0, R2(YB + h / 2), 0], at: [[hx, 0, hz], [R2(hx + c * (w - 0.08)), 0, R2(hz + s * (w - 0.08))]], mat: "rack" });
  const dots = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 34; j++) { const u = 0.7 + i * 0.58, y = YB + 0.9 + j * 0.6; dots.push([hx + c * u + nx, y, hz + s * u + nz]); }
  PA(`${id}Dot`, "rDoor", "box", [0.3, 0.3, 0.02], dots, "pocket", { rot });   // 粗點陣網孔（遠看可辨）
  PA(`${id}Hinge`, "rDoor", "cyl", [0.07, 0.5], [3, 11, 19].map((y) => [hx, YB + y, hz]), "chrome", { rot: V });
  P({ id: `${id}Hdl`, layer: "rDoor", shape: "box", size: [0.08, 1.1, 0.16], rot, pos: [R2(hx + c * (w - 0.3) + nx * 4), YB + h * 0.5, R2(hz + s * (w - 0.3) + nz * 4)], mat: "chrome" });
};
DOOR("rDoorF", rx0, rz1 + 0.12, 112);
DOOR("rDoorR", rx0, rz0 - 0.12, -112);
// 右側板：s2 從後緣鉸鏈往外掀開（rSidePanel 動作），之後保持打開
LAY("rSideR", [1, 22, rx1, 11]);
BOX("rSideRP", "rSideR", rx1, rx1 + 0.06, YB, YB + RH, rz0 + 0.2, rz1 - 0.2, "gunm");
BOX("rSideRLatch", "rSideR", rx1 + 0.06, rx1 + 0.12, YB + 11, YB + 11.8, rz1 - 1.4, rz1 - 1.1, "chrome");
BOX("rSideRRib", "rSideR", rx1 + 0.06, rx1 + 0.09, YB + 0.4, YB + RH - 0.4, -0.05, 0.05, "seam");
BOX("rSideRSeam", "rSideR", rx1 + 0.06, rx1 + 0.08, YB + RH / 2 - 0.02, YB + RH / 2 + 0.02, rz0 + 0.3, rz1 - 0.3, "seam");
const SVENT = [2.5, 4, 5.5, 7, 15, 16.5, 18, 19.5].flatMap((y, i) => [P({ id: `rSideRVent${i}`, layer: "rSideR", shape: "box", size: [0.03, 0.2, 4.0], pos: [R2(rx1 + 0.075), R2(YB + y), 0], mat: "pocket" }).id,
  P({ id: `rSideRLip${i}`, layer: "rSideR", shape: "box", size: [0.05, 0.05, 4.1], pos: [R2(rx1 + 0.09), R2(YB + y + 0.13), 0], mat: "steel2" }).id]);   // 百葉亮邊
const SCR = [2, 6, 10, 14, 18].flatMap((y) => [[rx1 + 0.08, YB + y, rz0 + 0.5], [rx1 + 0.08, YB + y, rz1 - 0.5]]).map((q, i) => P({ id: `rSideRScr${i}`, layer: "rSideR", shape: "cyl", size: [0.06, 0.04], rot: HX, pos: q.map(R2), mat: "chrome" }).id);
P({ id: "rSideRHinge", layer: "rSideR", shape: "cyl", size: [0.07, 0.6], rot: V, pos: [0, 0, 0], at: [3, 11, 19].map((y) => [rx1 + 0.09, YB + y, rz0 + 0.25]), mat: "chrome" });

// ── 2 運算托盤／3 交換器托盤／9 電源層（正面細節＋背面接點）──
const TRAYGROUP = (lay, us, kind) => {
  const Y = us.map(UY), at = (fn) => Y.flatMap(fn);
  PA(`${lay}Body`, lay, "box", [TW, TH, TZF - TZB], Y.map((y) => [0, y + TH / 2, (TZF + TZB) / 2]), "tray");
  PA(`${lay}Bezel`, lay, "box", [5.2, TH, 0.1], Y.map((y) => [0, y + TH / 2, TZF + 0.05]), kind === "pwr" ? "panel2" : "bezel");
  PA(`${lay}Ear`, lay, "box", [0.16, TH, 0.12], at((y) => [[-2.66, y + TH / 2, TZF + 0.06], [2.66, y + TH / 2, TZF + 0.06]]), "steel2");
  PA(`${lay}Screw`, lay, "cyl", [0.045, 0.06], at((y) => [[-2.66, y + TH / 2, TZF + 0.14], [2.66, y + TH / 2, TZF + 0.14]]), "chrome");
  PA(`${lay}Hdl`, lay, "box", [0.08, 0.3, 0.18], at((y) => [[-2.32, y + TH / 2, TZF + 0.19], [2.32, y + TH / 2, TZF + 0.19]]), "chrome");
  PA(`${lay}Rail`, lay, "box", [0.025, 0.1, TZF - TZB - 0.4], at((y) => [[-2.5125, y + 0.12, (TZF + TZB) / 2], [2.5125, y + 0.12, (TZF + TZB) / 2]]), "steel2");   // 內軌
  if (kind === "cmp") {
    PA(`${lay}Plate`, lay, "box", [0.5, 0.16, 0.02], Y.map((y) => [-1.85, y + 0.2, TZF + 0.11]), "plate");
    PA(`${lay}Vent`, lay, "box", [0.06, 0.26, 0.02], at((y) => Array.from({ length: 17 }, (_, i) => [-1.05 + i * 0.12, y + 0.2, TZF + 0.11])), "pocket");
    PA(`${lay}Bay`, lay, "box", [0.3, 0.3, 0.02], at((y) => [1.15, 1.5, 1.85].map((x) => [x, y + 0.2, TZF + 0.11])), "dark");
    PA(`${lay}BayL`, lay, "box", [0.04, 0.22, 0.02], at((y) => [1.27, 1.62, 1.97].map((x) => [x, y + 0.2, TZF + 0.13])), "warnY");
  }
  if (kind === "sw") {
    PA(`${lay}Plate`, lay, "box", [0.42, 0.14, 0.02], Y.map((y) => [-1.95, y + 0.2, TZF + 0.11]), "plate");
    PA(`${lay}Port`, lay, "box", [0.17, 0.12, 0.04], at((y) => Array.from({ length: 36 }, (_, i) => [-1.55 + (i >> 1) * 0.2, y + ((i & 1) ? 0.29 : 0.12), TZF + 0.12])), "steel2");
    PA(`${lay}PortH`, lay, "box", [0.11, 0.06, 0.02], at((y) => Array.from({ length: 36 }, (_, i) => [-1.55 + (i >> 1) * 0.2, y + ((i & 1) ? 0.29 : 0.12), TZF + 0.145])), "pocket");
  }
  if (kind === "pwr") {
    const PX = Array.from({ length: 6 }, (_, i) => -2.1 + i * 0.84);
    PA(`${lay}Mod`, lay, "box", [0.78, 0.36, 0.04], at((y) => PX.map((x) => [x, y + 0.2, TZF + 0.12])), "lid");
    PA(`${lay}Fan`, lay, "tube", [0.13, 0.105, 0.03], at((y) => PX.map((x) => [x - 0.16, y + 0.2, TZF + 0.15])), "dark");
    PA(`${lay}FanX`, lay, "box", [0.22, 0.02, 0.02], at((y) => PX.map((x) => [x - 0.16, y + 0.2, TZF + 0.155])), "dark");
    PA(`${lay}FanH`, lay, "cyl", [0.04, 0.03], at((y) => PX.map((x) => [x - 0.16, y + 0.2, TZF + 0.16])), "rubber");
    PA(`${lay}MHdl`, lay, "box", [0.05, 0.26, 0.1], at((y) => PX.map((x) => [x + 0.3, y + 0.2, TZF + 0.18])), "dark");
    PA(`${lay}AcDc`, lay, "box", [0.16, 0.05, 0.02], at((y) => PX.map((x) => [x + 0.12, y + 0.08, TZF + 0.145])), "seam");
  }
  // 指示燈（綠＝狀態、藍＝識別）
  const led = PA(`${lay}Led`, lay, "box", [0.16, 0.12, 0.02], kind === "pwr" ? at((y) => Array.from({ length: 6 }, (_, i) => [-2.1 + i * 0.84 + 0.12, y + 0.32, TZF + 0.15])) : Y.map((y) => [kind === "sw" ? -2.05 : -1.45, y + 0.32, TZF + 0.12]), "ledOff");   // art r4：預設熄，由通電動作（pulse）點亮
  const ledB = kind !== "pwr" ? PA(`${lay}LedB`, lay, "box", [0.07, 0.07, 0.02], Y.map((y) => [kind === "sw" ? -1.88 : -1.29, y + 0.32, TZF + 0.12]), "ledOff") : null;
  // 背面：銅排夾（電源層較大）、銅線束接頭、托盤水管（公端快接頭）
  PA(`${lay}Clip`, lay, "box", kind === "pwr" ? [0.6, 0.3, 1.75] : [0.32, 0.2, 1.75], Y.map((y) => [0, y + TH / 2, -4.52]), "dark");
  PA(`${lay}ClipCu`, lay, "box", kind === "pwr" ? [0.62, 0.24, 0.1] : [0.34, 0.16, 0.1], Y.map((y) => [0, y + TH / 2, -5.44]), "cuB");
  if (kind !== "pwr") {
    PA(`${lay}Conn`, lay, "box", [0.32, 0.3, 0.1], at((y) => CXS.map((x) => [x, y + 0.2, TZB - 0.05])), "conn");
    for (const [s, mt] of [[-1, "sup"], [1, "ret"]]) {
      const sx = s * 1.9, mx = s * MX;
      PIPEA(`${lay}Hose${s < 0 ? "S" : "R"}`, lay, [[sx, 0, TZB], [sx, 0, -4.2], [mx, 0, -4.2], [mx, 0, -4.42]], 0.06, "hose", { at: Y.map((y) => [0, y + 0.2, 0]), jmat: "hose" });
      PA(`${lay}Qm${s < 0 ? "S" : "R"}`, lay, "cyl", [0.075, 0.12], Y.map((y) => [mx, y + 0.2, -4.48]), "chrome");
      PA(`${lay}QmB${s < 0 ? "S" : "R"}`, lay, "tube", [0.085, 0.06, 0.05], Y.map((y) => [mx, y + 0.2, -4.4]), mt);
    }
  }
  return ledB ? [led.id, ledB.id] : [led.id];
};
const LEDS = [];
const ALLTRAY0 = [...U_CMPB, ...U_SW, ...U_CMPT, 29];
LAY("rRailMid", [6, 14, 0, 11]);
PA("rRailMid", "rRailMid", "box", [0.025, 0.1, 8.6], ALLTRAY0.concat(U_PWRB, U_PWRT).flatMap((u) => [[-2.5375, UY(u) + 0.12, 0.6], [2.5375, UY(u) + 0.12, 0.6]]), "steel2");   // 中軌
LAY("rPwrB", [6, 1.5, 0, UY(1)]); LEDS.push(...TRAYGROUP("rPwrB", U_PWRB, "pwr"));
LAY("rCmpB", [6, 4, 0, UY(7)]); LEDS.push(...TRAYGROUP("rCmpB", U_CMPB, "cmp"));
LAY("rSw", [6, 4, 0, UY(16)]); LEDS.push(...TRAYGROUP("rSw", U_SW, "sw"));
LAY("rCmpT", [6, 4, 0, UY(25)]); LEDS.push(...TRAYGROUP("rCmpT", U_CMPT, "cmp"));
LAY("rPwrT", [6, 1.5, 0, UY(31)]); LEDS.push(...TRAYGROUP("rPwrT", U_PWRT, "pwr"));
// 滑軌外軌：每層托盤兩側固定在前後立軌上（機構建議：拉出時前段不懸空，中軌跟著出來一半）
PA("rRailOut", "rFrame", "box", [0.03, 0.14, 10.8], ALLTRAY.concat(U_PWRB, U_PWRT).flatMap((u) => [[-2.565, UY(u) + 0.12, 0], [2.565, UY(u) + 0.12, 0]]), "steel");   // 外軌：前後立軌之間
// 主角托盤（最上一層運算托盤）：同樣的正面，上蓋透明，看得見冷板與水管
LAY("rHero", [6, 0.6, 0, UY(29)]); LEDS.push(...TRAYGROUP("rHero", [U_HERO], "cmp"));
const HY0 = UY(U_HERO), HYP = R2(HY0 + 0.08), HYH = R2(HY0 + 0.2);   // 物理 P5：和托盤外軟管同高
parts.find((q) => q.id === "rHeroBody").mat = "hous";
BOX("rHeroFloor", "rHero", -2.5, 2.5, HY0 + 0.01, HY0 + 0.05, TZB + 0.1, TZF - 0.1, "tray");
BOX("rHeroBoard", "rHero", -2.3, 2.3, HY0 + 0.05, HY0 + 0.09, -3.2, 4.6, "pcbT");
const COLD = [[-1.2, 3.6, 0.7], [1.2, 3.6, 0.7], [-1.2, 1.8, 1.0], [1.2, 1.8, 1.0], [-1.2, 0.0, 1.0], [1.2, 0.0, 1.0]];   // [x, z, 邊長]：上排處理器、下兩排繪圖晶片
PA("rHeroCold", "rHero", "box", [1, 0.1, 1], [], "cu");
parts.pop();
COLD.forEach(([x, z, s], i) => {
  BOX(`rHeroCold${i}`, "rHero", x - s / 2, x + s / 2, HYP, HYP + 0.1, z - s / 2, z + s / 2, "cu");
  PA(`rHeroFin${i}`, "rHero", "box", [s * 0.9, 0.02, 0.03], Array.from({ length: 5 }, (_, k) => [x, HYP + 0.11, z - s * 0.36 + k * s * 0.18]), "cuB");
  PA(`rHeroScr${i}`, "rHero", "cyl", [0.04, 0.03], [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [x + a * s * 0.42, HYP + 0.115, z + b * s * 0.42]), "chrome", { rot: V });
});
const HOSE_S = [[-1.9, HYH, TZB + 0.05], [-1.9, HYH, 3.6], [-1.6, HYH, 3.6]], HOSE_R = [[1.6, HYH, 3.6], [1.9, HYH, 3.6], [1.9, HYH, TZB + 0.05]];
PIPEA("rHeroHS", "rHero", HOSE_S, 0.07, "hose", { jmat: "hose" }); PIPEA("rHeroHR", "rHero", HOSE_R, 0.07, "hose", { jmat: "hose" });
for (const s of [-1, 1]) {
  const x = s * 1.2, k = s < 0 ? "L" : "R";
  PIPEA(`rHeroH${k}a`, "rHero", [[x, HYH, 3.25], [x, HYH, 2.3]], 0.065, "hose"); PIPEA(`rHeroH${k}b`, "rHero", [[x, HYH, 1.3], [x, HYH, 0.5]], 0.065, "hose");
}
PIPEA("rHeroHX", "rHero", [[-1.2, HYH, -0.5], [-1.2, HYH, -1.2], [1.2, HYH, -1.2], [1.2, HYH, -0.5]], 0.065, "hose", { jmat: "hose" });
PA("rHeroFit", "rHero", "cyl", [0.09, 0.12], [[-1.6, HYH, 3.6], [1.6, HYH, 3.6], ...[-1.2, 1.2].flatMap((x) => [3.25, 2.3, 1.3, 0.5, -0.5].map((z) => [x, HYH, z]))], "chrome");
// 管理交換器、盲板（框架上，不動）
BOX("rMgmt", "rFrame", -2.55, 2.55, UY(U_MGMT), UY(U_MGMT) + TH, -2, TZF, "rack");
BOX("rMgmtF", "rFrame", -2.6, 2.6, UY(U_MGMT), UY(U_MGMT) + TH, TZF, TZF + 0.08, "bezel");
PA("rMgmtPort", "rFrame", "box", [0.14, 0.1, 0.03], Array.from({ length: 24 }, (_, i) => [-1.2 + (i >> 1) * 0.2, UY(U_MGMT) + ((i & 1) ? 0.28 : 0.12), TZF + 0.1]), "steel2");
PA("rBlank", "rFrame", "box", [5.2, 0.42, 0.06], U_BLANK.map((u) => [0, UY(u) + 0.2, TZF + 0.03]), "bezel");
PA("rBlankV", "rFrame", "box", [4.4, 0.03, 0.02], U_BLANK.map((u) => [0, UY(u) + 0.2, TZF + 0.07]), "pocket");

// 電源層交流進線（機構建議）：從頂部走線孔下來接到上方三層電源層背面；機房的電源線就插在這個孔
LAY("rPwrAc", [2, 4, -1, 20]);
for (const [i, u] of U_PWRT.entries()) PIPEA(`rPwrTAc${i}`, "rPwrAc", [[-1.2 + i * 0.15, YB + RH + 0.1, -4.6], [-1.2 + i * 0.15, UY(u) + 0.2, -4.6], [-1.2 + i * 0.15, UY(u) + 0.2, TZB - 0.05]], 0.05, "rubber", { jmat: "rubber" });
// ── 4 背面銅線束（成束走線、線材夾、彎折半徑、末端連接器）──
LAY("rCbl", [3, 13, 0, UY(16)]);
const CY0 = UY(U_CMPB[0]) - 0.3, CY1 = UY(U_HERO) + 0.6;
PA("rCblS", "rCbl", "cyl", [0.055, R2(CY1 - CY0)], CXS.flatMap((x) => [[-0.08, 0], [0.08, 0], [0, -0.08]].map(([a, b]) => [x + a, (CY0 + CY1) / 2, CZ + b])), "rubber", { rot: V });
PA("rCblTie", "rCbl", "tube", [0.17, 0.14, 0.06], CXS.flatMap((x) => Array.from({ length: 9 }, (_, i) => [x, CY0 + 0.6 + i * 1.5, CZ])), "dark", { rot: V });
const TRY = ALLTRAY.map((u) => UY(u) + 0.2);
PA("rCblBd", "rCbl", "cyl", [0.05, 0.354], CXS.flatMap((x) => TRY.map((y) => [x, y + 0.125, CZ + 0.125])), "rubber", { rot: [45, 0, 0] });   // 45 度彎折段：彎折半徑
PA("rCblBo", "rCbl", "cyl", [0.05, 0.23], CXS.flatMap((x) => TRY.map((y) => [x, y, -3.985])), "rubber");
PA("rCblPlug", "rCbl", "box", [0.3, 0.28, 0.12], CXS.flatMap((x) => TRY.map((y) => [x, y, -3.81])), "dark");
PA("rCblPin", "rCbl", "box", [0.22, 0.05, 0.02], CXS.flatMap((x) => TRY.map((y) => [x, y + 0.06, -3.745])), "padAu");

// ── 5 總水管（供水藍／回水紅直立管、每層支管接口、管夾、彎頭）＋ 6 快接頭母端 ──
LAY("rMan", [6, 21, 0, 11]);
const MY1 = UY(U_PWRT[2]) + 0.6;
for (const [s, mt, k] of [[-1, "sup", "S"], [1, "ret", "R"]]) {
  const x = s * MX;
  PIPEA(`rMan${k}`, "rMan", [[x, 0.02, -5.6], [x, 0.7, -5.6], [x, 0.7, MZ], [x, MY1, MZ]], MR, mt, { jmat: mt });   // 機構 M1：下彎點在機櫃內，從底座穿出
  SPH(`rMan${k}Cap`, "rMan", MR * 1.1, x, MY1, MZ, mt);
  P({ id: `rMan${k}Qm`, layer: "rMan", shape: "cyl", size: [0.15, 0.16], rot: V, pos: [x, 0.08, -5.6], mat: "chrome" });   // 總水管底端公端快接頭（機房地板母端由下往上套上）
  PA(`rMan${k}Port`, "rMan", "cyl", [0.07, 0.2], TRY.map((y) => [x, y, -4.86]), mt);
  PA(`rMan${k}Qf`, "rMan", "cyl", [0.095, 0.28], TRY.map((y) => [x, y, -4.62]), "steel2");
  PA(`rMan${k}Ring`, "rMan", "tube", [0.118, 0.095, 0.07], TRY.map((y) => [x, y, -4.53]), mt);
  PA(`rMan${k}Clamp`, "rMan", "tube", [0.2, MR, 0.12], Array.from({ length: 5 }, (_, i) => [x, 1.8 + i * 3, MZ]), "dark", { rot: V });
  PA(`rMan${k}Brk`, "rMan", "box", [0.3, 0.12, 0.08], Array.from({ length: 5 }, (_, i) => [s * 2.39, 1.8 + i * 3, MZ - 0.16]), "steel");
  PA(`rMan${k}Seat`, "rFrame", "box", [0.12, 0.24, 0.12], Array.from({ length: 5 }, (_, i) => [s * 2.63, 1.8 + i * 3, MZ - 0.24]), "steel");   // 機構 M3：立軌上的固定座（不動）
  PA(`rMan${k}Valve`, "rMan", "box", [0.5, 0.06, 0.1], [[x, 0.89, -5.35]], "warnY");
}
P({ id: "rFloorGrom", layer: "rFrame", shape: "tube", size: [0.3, 0.17, 0.04], rot: V, pos: [0, 0.02, 0], at: [[-MX, 0.02, -5.6], [MX, 0.02, -5.6]], mat: "dark" });   // 地板穿管護圈

// ── 8 銅排（直立金屬條、絕緣護蓋、每層接點夾、反光金屬）──
LAY("rBus", [1, 16, 0, 9]);
const BY0 = UY(0), BY1 = UY(U_PWRT[2]) + TH;
PA("rBusBar", "rBus", "box", [0.14, R2(BY1 - BY0), 0.18], [[-0.11, (BY0 + BY1) / 2, BZ], [0.11, (BY0 + BY1) / 2, BZ]], "cu");
BOX("rBusCover", "rBus", -0.26, 0.26, BY0, BY1, BZ - 0.16, BZ - 0.12, "busCover");
PA("rBusTap", "rBus", "box", [0.42, 0.1, 0.06], [...U_PWRB, ...ALLTRAY, ...U_PWRT].map((u) => [0, UY(u) + TH / 2, BZ + 0.12]), "chrome");
PA("rBusBrk", "rBus", "box", [0.6, 0.14, 0.3], [[0, BY0 - 0.1, BZ], [0, BY1 + 0.1, BZ]], "steel");

// ── s1 托盤推車：正面一座高架推車，托盤先擺在上面（亮綠燈），再沿 -z 推進機櫃 ──
const DZ = 10.6;   // 托盤在推車上時的 z 位移
LAY("yDolly", [7, 22, 0, 11]);
const YZ0 = TZB + DZ + 0.3, YZ1 = TZF + DZ + 0.95;   // 機構 M7
PA("yDollyPost", "yDolly", "box", [0.16, 16.2, 0.16], [[-2.95, 0.6 + 8.1, YZ0], [2.95, 0.6 + 8.1, YZ0], [-2.95, 0.6 + 8.1, YZ1], [2.95, 0.6 + 8.1, YZ1]], "steel2");
BOX("yDollyBase", "yDolly", -3.1, 3.1, 0.45, 0.6, YZ0 - 0.2, YZ1 + 0.2, "steel");
PA("yDollyRail", "yDolly", "box", [0.08, 0.06, R2(YZ1 - YZ0)], [...U_PWRB, ...U_CMPB, ...U_SW, ...U_CMPT, U_HERO, ...U_PWRT].flatMap((u) => [[-2.4, UY(u) - 0.03, (YZ0 + YZ1) / 2], [2.4, UY(u) - 0.03, (YZ0 + YZ1) / 2]]), "steel2");   // 機構 D2：導軌墊在托盤底下
PA("yDollyBr", "yDolly", "box", [0.1, 0.1, R2(YZ1 - YZ0)], [[-2.95, 16.8, (YZ0 + YZ1) / 2], [2.95, 16.8, (YZ0 + YZ1) / 2]], "steel2");
P({ id: "yDollyPush", layer: "yDolly", shape: "cyl", size: [0.07, 5.9], rot: HX, pos: [0, 10, 17.5], mat: "rubber" });   // 機構 N6
PA("yDollyPushA", "yDolly", "box", [0.08, 0.08, R2(17.5 - YZ1)], [[-2.95, 10, (17.5 + YZ1) / 2], [2.95, 10, (17.5 + YZ1) / 2]], "steel2");
const YW = []; const YWR = 0.22;
[[-2.6, YZ0], [2.6, YZ0], [-2.6, YZ1], [2.6, YZ1]].forEach(([x, z], i) => { YW.push(P({ id: `yDollyW${i}`, layer: "yDolly", shape: "cyl", size: [YWR, 0.14], pos: [x, YWR, z], mat: "rubber" }).id);
  YW.push(P({ id: `yDollyWm${i}`, layer: "yDolly", shape: "box", size: [0.06, 0.18, 0.15], pos: [x, R2(YWR * 1.6), z], mat: "warnY" }).id); });
PA("yDollyFork", "yDolly", "box", [0.1, 0.3, 0.2], [[-2.6, 0.45, YZ0], [2.6, 0.45, YZ0], [-2.6, 0.45, YZ1], [2.6, 0.45, YZ1]], "steel");

// ── s7 鄰櫃一排（L12）：簡化機櫃（框架、正面托盤線條、燈號）＋頂部線槽與跨櫃線材 ──
LAY("nRow", [64, 24, 0, 12]);
const NX = [-28, -21, -14, -7, 7, 14, 21, 28];
PA("nBody", "nRow", "box", [6, RH, 12], NX.map((x) => [x, YB + RH / 2, 0]), "rack");
PA("nPlinth", "nRow", "box", [5.8, 0.4, 11.8], NX.map((x) => [x, 0.3, 0]), "rack");
PA("nDoor", "nRow", "box", [5.8, RH - 0.4, 0.05], NX.map((x) => [x, YB + RH / 2, 6.04]), "glassDark");
PA("nTray", "nRow", "box", [5.0, 0.05, 0.03], NX.flatMap((x) => [...U_CMPB, ...U_SW, ...U_CMPT, U_HERO].map((u) => [x, UY(u) + 0.4, 6.09])), "seam");
PA("nPwr", "nRow", "box", [5.0, 0.36, 0.03], NX.flatMap((x) => [...U_PWRB, ...U_PWRT].map((u) => [x, UY(u) + 0.2, 6.09])), "panel2");
const nLed = PA("nLed", "nRow", "box", [0.08, 0.08, 0.02], NX.flatMap((x) => [...U_CMPB, ...U_SW, ...U_CMPT, U_HERO].map((u) => [x - 1.8, UY(u) + 0.25, 6.1])), "okLamp");
BOX("nTrayTop", "nRow", -31, 31, 25.2, 25.5, -1.2, 1.2, "steel2");
PA("nTraySide", "nRow", "box", [62, 0.5, 0.08], [[0, 25.6, -1.2], [0, 25.6, 1.2]], "steel2");
PA("nTrayHang", "nRow", "box", [0.1, 3.4, 0.1], [-28, -14, 0, 14, 28].flatMap((x) => [[x, 27.1, -1.2], [x, 27.1, 1.2]]), "steel");
PA("nCblRun", "nRow", "cyl", [0.12, 60], [[0, 25.65, -0.6], [0, 25.65, 0], [0, 25.65, 0.6]], "cableB", { rot: HX });
PA("nCblDrop", "nRow", "cyl", [0.1, 2.8], [...NX, 0].flatMap((x) => [[x - 0.4, YB + RH + 1.5, -0.2], [x + 0.4, YB + RH + 1.5, 0.2]]), "cableB", { rot: V });

// ═════ 站 B：大樓剖面（x 60；6 層×3 戶，前牆拿掉）═════
const BXc = 60, BW = 18, FH = 2.8, NF = 6, bx0 = BXc - BW / 2, bx1 = BXc + BW / 2, bzB = -3, bzF = 3;
LAY("bBldg", [22, 19, BXc, 9]);
PA("bSlab", "bBldg", "box", [BW + 0.4, 0.22, 6.4], Array.from({ length: NF + 1 }, (_, f) => [BXc, f * FH + 0.11, 0]), "conc");
BOX("bBack", "bBldg", bx0, bx1, 0, NF * FH, bzB - 0.2, bzB, "wall");
PA("bSide", "bBldg", "box", [0.25, NF * FH, 6.4], [[bx0 - 0.12, NF * FH / 2, 0], [bx1 + 0.12, NF * FH / 2, 0]], "plaster");
PA("bPart", "bBldg", "box", [0.14, FH - 0.22, 6], Array.from({ length: NF * 2 }, (_, i) => [BXc + ((i & 1) ? 3 : -3), Math.floor(i / 2) * FH + FH / 2 + 0.11, 0]), "plaster");
const UNITS = Array.from({ length: NF * 3 }, (_, i) => ({ f: Math.floor(i / 3), x: BXc - 6 + (i % 3) * 6 }));
PA("bWin", "bBldg", "box", [2.2, 1.2, 0.04], UNITS.map(({ f, x }) => [x + 1.0, f * FH + 1.6, bzB + 0.03]), "glassB");
PA("bSink", "bBldg", "box", [1.4, 0.9, 1.0], UNITS.map(({ f, x }) => [x - 1.4, f * FH + 0.67, 0.6]), "panel");
PA("bBasin", "bBldg", "box", [1.0, 0.06, 0.7], UNITS.map(({ f, x }) => [x - 1.4, f * FH + 1.14, 0.6]), "pocket");
PA("bTap", "bBldg", "cyl", [0.07, 0.55], UNITS.map(({ f, x }) => [x - 1.4, f * FH + 1.42, 0.15]), "chrome", { rot: V });
PA("bSpout", "bBldg", "cyl", [0.06, 0.42], UNITS.map(({ f, x }) => [x - 1.4, f * FH + 1.68, 0.36]), "chrome");
// 水龍頭出水的水柱（半透明，流動光點走在水柱裡）：先往前再受重力下彎
PA("bStream", "bBldg", "cyl", [0.045, 0.5], UNITS.map(({ f, x }) => [x - 1.4, f * FH + 1.4, 0.79]), "water", { rot: V });
PA("bStreamT", "bBldg", "sphere", [0.06], UNITS.map(({ f, x }) => [x - 1.4, f * FH + 1.64, 0.7]), "water");
LAY("bLamp", [18, 17, BXc, 9]);
const bLamp = PA("bLampB", "bLamp", "box", [1.2, 0.1, 0.5], UNITS.map(({ f, x }) => [x + 0.8, f * FH + FH - 0.05, 0.4]), "lampW");
LAY("bTick", [18, 17, BXc, 9]);
const bTk = [PA("bTickA", "bTick", "box", [0.16, 0.45, 0.06], UNITS.map(({ f, x }) => [x + 1.75, f * FH + 1.9, 1.6]), "tick", { rot: [0, 0, 40] }).id,
  PA("bTickB", "bTick", "box", [0.16, 0.85, 0.06], UNITS.map(({ f, x }) => [x + 2.2, f * FH + 2.05, 1.6]), "tick", { rot: [0, 0, -35] }).id];
// 總水管立管（右後角）＋各層支管（藍），總電線管（左後角）＋各層支線（黃）
LAY("bPipe", [20, 18, BXc, 9]);
PIPEA("bRiser", "bPipe", [[bx1 + 11, 0.6, -2.4], [bx1 - 0.6, 0.6, -2.4], [bx1 - 0.6, NF * FH - 0.3, -2.4]], 0.2, "sup", { jmat: "sup" });
PA("bBranch", "bPipe", "cyl", [0.12, BW - 1.4], Array.from({ length: NF }, (_, f) => [BXc + 0.1, f * FH + FH - 0.45, -2.4]), "sup", { rot: HX });
PA("bDrop", "bPipe", "cyl", [0.08, 1.0], UNITS.map(({ f, x }) => [x - 1.4, f * FH + FH - 0.95, -2.4]), "sup", { rot: V });
PA("bFeed", "bPipe", "cyl", [0.07, 2.55], UNITS.map(({ f, x }) => [x - 1.4, f * FH + FH - 1.45, -1.125]), "sup");   // 物理 P6：每戶支管接到水龍頭
PA("bFeedJ", "bPipe", "sphere", [0.085], UNITS.flatMap(({ f, x }) => [[x - 1.4, f * FH + FH - 1.45, -2.4], [x - 1.4, f * FH + FH - 1.45, 0.15]]), "sup");
PA("bFeedV", "bPipe", "cyl", [0.06, 0.18], UNITS.map(({ f, x }) => [x - 1.4, f * FH + FH - 1.04, 0.15]), "sup", { rot: V });
PIPEA("bCond", "bPipe", [[bx0 - 3.2, 1.4, -2.6], [bx0 + 0.5, 1.4, -2.6], [bx0 + 0.5, NF * FH - 0.3, -2.6]], 0.12, "cableY", { jmat: "cableY" });
PA("bCondB", "bPipe", "cyl", [0.07, BW - 1.4], Array.from({ length: NF }, (_, f) => [BXc - 0.1, f * FH + FH - 0.25, -2.6]), "cableY", { rot: HX });
// 總水管壓力表（右側地面）、總電箱與電表（左側地面）：錶面、外圈、刻度、指針（只動、不標數字）
LAY("bMeter", [30, 6, BXc, 2]);
const GAUGE = (id, cx, cy, cz, rr, stop, lay = "bMeter") => {   // stop＝指針停的角度（綠區放在這裡，物理 P7）
  P({ id: `${id}Face`, layer: lay, shape: "cyl", size: [rr, 0.12], pos: [cx, cy, cz], mat: "dial" });
  P({ id: `${id}Rim`, layer: lay, shape: "tube", size: [rr * 1.12, rr * 0.98, 0.22], pos: [cx, cy, cz + 0.02], mat: "chrome" });
  PA(`${id}Tick`, lay, "box", [0.05, rr * 0.2, 0.02], Array.from({ length: 9 }, (_, i) => { const a = (225 - i * 33.75) * D2R; return [cx + Math.cos(a) * rr * 0.78, cy + Math.sin(a) * rr * 0.78, cz + 0.07]; }), "dark");
  PA(`${id}Band`, lay, "box", [rr * 0.42, 0.08, 0.02], [[cx + Math.cos(stop * D2R) * rr * 0.62, cy + Math.sin(stop * D2R) * rr * 0.62, cz + 0.07]], "okLamp", { rot: [0, 0, stop - 90] });
  const n = P({ id: `${id}Ndl`, layer: lay, shape: "box", size: [0.07, R2(rr * 0.72), 0.03], rot: [0, 0, 135], pos: [R2(cx - Math.sin(-135 * D2R) * 0), cy, R2(cz + 0.1)], mat: "needle" });
  // 指針以錶心為軸：box 中心放在錶心往指向方向半長處（起始 135 度＝指向左下）
  const half = rr * 0.36, a0 = (135 + 90) * D2R; n.pos = [R2(cx + Math.cos(a0) * half), R2(cy + Math.sin(a0) * half), R2(cz + 0.1)];
  P({ id: `${id}Hub`, layer: lay, shape: "cyl", size: [0.1, 0.06], pos: [cx, cy, R2(cz + 0.13)], mat: "dark" });
  return { ndl: n.id, piv: [cx, cy, R2(cz + 0.1)] };
};
PIPEA("bMain", "bMeter", [[bx1 + 16, 0.6, 1.2], [bx1 + 11, 0.6, 1.2], [bx1 + 11, 0.6, -2.4]], 0.2, "sup", { jmat: "sup" });   // 物理 P6：街道總管（水源）→ 壓力表 → 立管
PIPEA("bMainT", "bMeter", [[bx1 + 11, 0.6, 1.2], [bx1 + 11, 1.6, 1.2]], 0.12, "sup");
BOX("bStreet", "bMeter", bx1 + 15.6, bx1 + 16.4, 0.0, 0.25, 0.4, 2.0, "conc");
const GW = GAUGE("bGw", bx1 + 11, 2.75, 1.45, 0.95, 75);
VC("bGwStem", "bMeter", 0.08, 1.6, 1.8, "chrome", { x: bx1 + 11, z: 1.2 });
BOX("bEbox", "bElec", bx0 - 4.4, bx0 - 2.0, 0.2, 3.6, -1.0, 0.0, "panel2");
BOX("bEboxD", "bElec", bx0 - 4.3, bx0 - 2.1, 0.3, 3.5, 0.0, 0.05, "panel");
PA("bEboxL", "bElec", "box", [0.08, 0.5, 0.06], [[bx0 - 2.3, 1.9, 0.08]], "dark");
LAY("bElec", [8, 5, bx0 - 3.2, 2]);
const GE = GAUGE("bGe", bx0 - 3.2, 2.5, 0.12, 0.75, 85, "bElec");
PA("bBrk", "bElec", "box", [0.25, 0.5, 0.06], Array.from({ length: 6 }, (_, i) => [bx0 - 4.0 + i * 0.32, 1.0, 0.08]), "dark");

// ═════ 站 Q：快接頭特寫（x 120；1 單位≈1 cm）═════
const QX = 120, QY = 7;
LAY("qMan", [16, 16, QX - 2, 7]);
VC("qManP", "qMan", 2.0, 0.6, 14.5, "ss", { x: QX - 6, z: 0 });   // art-director r2：不鏽鋼本體，只用色環標示供水
PA("qManBand", "qMan", "tube", [2.06, 2.0, 1.0], [[QX - 6, 4.6, 0], [QX - 6, 9.6, 0]], "sup", { rot: V });
PA("qManClamp", "qMan", "tube", [2.3, 2.0, 0.8], [[QX - 6, 2.5, 0], [QX - 6, 12.5, 0]], "dark", { rot: V });
BOX("qPlate", "qMan", QX - 10, QX - 2.5, 0.6, 14.5, -2.6, -2.3, "steel2");
PA("qPlateScr", "qMan", "cyl", [0.3, 0.2], [[QX - 9.3, 1.3], [QX - 3.2, 1.3], [QX - 9.3, 13.8], [QX - 3.2, 13.8]].map(([x, y]) => [x, y, -2.2]), "chrome");
BOX("qTag", "qMan", QX - 9.4, QX - 7.0, 4.2, 5.6, -2.3, -2.25, "plate");
PA("qTagTxt", "qMan", "box", [1.8, 0.12, 0.02], [4.55, 4.85, 5.15].map((y) => [QX - 8.2, y, -2.23]), "dark");
P({ id: "qPort", layer: "qMan", shape: "cyl", size: [0.95, 2.2], rot: HX, pos: [R2(QX - 3.1), QY, 0], mat: "ss" });
P({ id: "qBody", layer: "qMan", shape: "cyl", size: [1.2, 3.5], rot: HX, pos: [R2(QX - 0.25), QY, 0], mat: "lidClear" });   // 剖開示意：本體透明，看得到彈簧與閥芯
PA("qBodyRim", "qMan", "tube", [1.22, 1.12, 0.12], [[QX - 1.95, QY, 0], [QX + 1.45, QY, 0]], "steel2", { rot: HX });
// 剖開示意（art r3）：母端縱向剖半，剖切面＝上下兩條壁厚（淺灰）＋45 度斜線；後半內壁深色襯底，彈簧與閥芯在裡面看得清楚
PA("qCutWall", "qMan", "box", [3.4, 0.24, 0.04], [[QX - 0.25, QY + 1.06, 0.02], [QX - 0.25, QY - 1.06, 0.02]], "plate");
PA("qCutHatch", "qMan", "box", [0.04, 0.32, 0.02], [QY + 1.06, QY - 1.06].flatMap((y) => Array.from({ length: 14 }, (_, i) => [QX - 1.85 + i * 0.24, y, 0.05])), "dark", { rot: [0, 0, 45] });
BOX("qCutBack", "qMan", QX - 1.95, QX + 1.45, QY - 0.94, QY + 0.94, -0.7, -0.66, "pocket");
P({ id: "qLip", layer: "qMan", shape: "tube", size: [1.22, 0.85, 0.3], rot: HX, pos: [R2(QX + 1.35), QY, 0], mat: "steel2" });
// 機構 M9：彈簧 7 圈從後座排到閥芯背面（頂住），閥芯被推回時各圈依比例壓縮（qSp0 固定、qSp6 跟閥芯走）
for (let i = 0; i < 7; i++) { LAY(`qSp${i}`, [1, 1, QX, QY]); P({ id: `qSpring${i}`, layer: `qSp${i}`, shape: "tube", size: [0.62, 0.52, 0.1], rot: HX, pos: [R2(QX - 1.6 + i * 0.36), QY, 0], mat: "steel" }); }
LAY("qRing", [3, 3, QX + 0.9, QY]);
P({ id: "qRingB", layer: "qRing", shape: "tube", size: [1.42, 1.2, 0.8], rot: HX, pos: [R2(QX + 0.85), QY, 0], mat: "sup" });
PA("qKnurl", "qRing", "box", [0.7, 0.08, 0.08], Array.from({ length: 20 }, (_, i) => { const a = (i * 18) * D2R; return [QX + 0.85, QY + Math.cos(a) * 1.45, Math.sin(a) * 1.45]; }), "dark");
LAY("qPop", [2, 2, QX, QY]);
P({ id: "qPoppet", layer: "qPop", shape: "cyl", size: [0.72, 0.6], rot: HX, pos: [R2(QX + 0.9), QY, 0], mat: "dark" });
P({ id: "qPopSeal", layer: "qPop", shape: "tube", size: [0.78, 0.66, 0.12], rot: HX, pos: [R2(QX + 1.2), QY, 0], mat: "rubber" });
P({ id: "qPopStem", layer: "qPop", shape: "cyl", size: [0.18, 1.6], rot: HX, pos: [R2(QX - 0.1), QY, 0], mat: "chrome" });
BOX("qSeatB", "qMan", QX - 1.75, QX - 1.65, QY - 0.65, QY + 0.65, -0.65, 0.65, "steel");   // 彈簧後座
LAY("qMale", [10, 8, QX + 6, 9]);
P({ id: "qNose", layer: "qMale", shape: "cyl", size: [0.8, 2.2], rot: HX, pos: [R2(QX + 1.0 + 1.1 - 0.5), QY, 0], mat: "chrome" });
P({ id: "qNoseGroove", layer: "qMale", shape: "tube", size: [0.82, 0.7, 0.14], rot: HX, pos: [R2(QX + 0.95), QY, 0], mat: "dark" });   // 機構 M8
P({ id: "qMBody", layer: "qMale", shape: "cyl", size: [1.15, 1.8], rot: HX, pos: [R2(QX + 3.6), QY, 0], mat: "steel2" });
PA("qMHex", "qMale", "box", [1.6, 0.12, 2.4], [[QX + 3.6, QY + 1.12, 0], [QX + 3.6, QY - 1.12, 0]], "steel2");
P({ id: "qBarb", layer: "qMale", shape: "cyl", size: [0.7, 1.2], rot: HX, pos: [R2(QX + 5.1), QY, 0], mat: "chrome" });
PIPEA("qHose", "qMale", [[QX + 5.4, QY, 0], [QX + 8.6, QY, 0], [QX + 8.6, QY + 6.5, 0]], 0.85, "hose", { jmat: "hose" });
P({ id: "qClamp", layer: "qMale", shape: "tube", size: [1.0, 0.85, 0.35], rot: HX, pos: [R2(QX + 6.0), QY, 0], mat: "chrome" });
P({ id: "qClampS", layer: "qMale", shape: "box", size: [0.35, 0.45, 0.35], pos: [R2(QX + 6.0), R2(QY + 1.1), 0], mat: "chrome" });

// ═════ 站 T：出廠卡車（x 180；1 單位≈30 cm）═════
const TXc = 180;
LAY("tRoad", [80, 2, TXc, 0], true);
BOX("tRoadB", "tRoad", TXc - 42, TXc + 30, 0.01, 0.06, -4, 7, "road");
PA("tRoadL", "tRoad", "box", [2.4, 0.02, 0.25], Array.from({ length: 14 }, (_, i) => [TXc - 40 + i * 5, 0.07, 1.6]), "warnY");
BOX("tFab", "tRoad", TXc - 52, TXc - 30, 0, 16, -10, -4, "ext");
BOX("tFabDoor", "tRoad", TXc - 46, TXc - 36, 0.06, 11, -4.02, -3.95, "steel2");
PA("tFabDoorS", "tRoad", "box", [10, 0.06, 0.03], Array.from({ length: 18 }, (_, i) => [TXc - 41, 0.6 + i * 0.6, -3.92]), "seam");
BOX("tFabBand", "tRoad", TXc - 52, TXc - 30, 13, 14, -4.02, -3.98, "band");
LAY("tTruck", [32, 13, TXc, 6]);
const TK = { z0: -2.2, z1: 4.2 };
BOX("tChassis", "tTruck", TXc - 13, TXc + 12, 1.6, 2.3, TK.z0 + 0.6, TK.z1 - 0.6, "dark");
BOX("tDeck", "tTruck", TXc - 13, TXc + 5, 2.3, 2.7, TK.z0, TK.z1, "steel");
PA("tDeckRail", "tTruck", "box", [18, 0.3, 0.12], [[TXc - 4, 2.9, TK.z0], [TXc - 4, 2.9, TK.z1]], "warnY");
BOX("tCab", "tTruck", TXc + 5.4, TXc + 12, 2.3, 6.3, TK.z0, TK.z1, "cab");
BOX("tCabUp", "tTruck", TXc + 5.4, TXc + 10.8, 6.3, 10.5, TK.z0, TK.z1, "cab");
// 舊前窗方塊拿掉（機構 C1：擋風玻璃改後傾後會凸出玻璃外）
BOX("tCabSide", "tTruck", TXc + 6.0, TXc + 9.0, 6.3, 9.6, TK.z1, TK.z1 + 0.02, "glassDark");
P({ id: "tCabWs", layer: "tTruck", shape: "box", size: [0.14, 4.37, R2(TK.z1 - TK.z0)], rot: [0, 0, 16], pos: [R2(TXc + 11.4), 8.4, R2((TK.z0 + TK.z1) / 2)], mat: "glassDark" });   // 擋風玻璃後傾
P({ id: "tCabWsF", layer: "tTruck", shape: "box", size: [0.5, 4.4, 0.16], rot: [0, 0, 16], pos: [R2(TXc + 11.35), 8.4, R2(TK.z1 - 0.08)], mat: "cab" });
PA("tHeadL", "tTruck", "box", [0.8, 0.7, 0.3], [[TXc + 11.7, 4.6, TK.z1 - 0.1], [TXc + 11.7, 4.6, TK.z0 + 0.1]], "lampW");
BOX("tBumper", "tTruck", TXc + 11.9, TXc + 12.5, 1.9, 2.8, TK.z0 - 0.1, TK.z1 + 0.1, "dark");
BOX("tCabDoor", "tTruck", TXc + 6.2, TXc + 6.28, 3.0, 9.4, TK.z1, TK.z1 + 0.03, "seam");
BOX("tStep", "tTruck", TXc + 6.4, TXc + 8.6, 2.0, 2.25, TK.z1, TK.z1 + 0.5, "steel");
BOX("tCabWinS", "tTruck", TXc + 9.2, TXc + 11.4, 6.5, 9.4, TK.z1 + 0.01, TK.z1 + 0.04, "glassDark");
BOX("tCabHdl", "tTruck", TXc + 8.4, TXc + 8.9, 5.6, 5.8, TK.z1 + 0.02, TK.z1 + 0.12, "chrome");
BOX("tCabFair", "tTruck", TXc + 5.6, TXc + 8.2, 11.3, 12.6, TK.z0 + 0.4, TK.z1 - 0.4, "cab");
BOX("tCabRoof", "tTruck", TXc + 5.6, TXc + 9.6, 10.5, 11.3, TK.z0 + 0.2, TK.z1 - 0.2, "cab");
BOX("tCabGrill", "tTruck", TXc + 12, TXc + 12.1, 3.0, 5.5, TK.z0 + 0.5, TK.z1 - 0.5, "mesh");
PA("tLight", "tTruck", "box", [0.12, 0.6, 1.0], [[TXc + 12.1, 3.4, TK.z0 + 0.6], [TXc + 12.1, 3.4, TK.z1 - 0.6]], "lampW");
PA("tMirror", "tTruck", "box", [0.35, 1.6, 0.6], [[TXc + 10.9, 8.0, TK.z1 + 0.9]], "dark");
PA("tMirrorArm", "tTruck", "box", [0.1, 0.1, 0.9], [[TXc + 10.9, 8.6, TK.z1 + 0.45], [TXc + 10.9, 7.4, TK.z1 + 0.45]], "steel");
// 貨台上：棧板＋包膜的整櫃（裡面看得到機櫃正面托盤線條）＋綑綁帶
BOX("tPallet", "tTruck", TXc - 6.4, TXc - 3.6, 2.7, 3.2, -1.3, 3.3, "crate");   // 機構 M10：整櫃 0.6×1.2×2.2 m
BOX("tRack", "tTruck", TXc - 6, TXc - 4, 3.2, 10.5, -1, 3, "rack");
PA("tRackLine", "tTruck", "box", [1.8, 0.07, 0.03], Array.from({ length: 28 }, (_, i) => [TXc - 5, 3.8 + i * 0.22, 3.02]), "steel2");
PA("tRackDot", "tTruck", "box", [0.12, 0.12, 0.02], Array.from({ length: 5 * 22 }, (_, k) => [TXc - 5.7 + (k % 5) * 0.35, 3.7 + Math.floor(k / 5) * 0.3, 3.05]), "pocket");
BOX("tWrap", "tTruck", TXc - 6.2, TXc - 3.8, 3.2, 10.7, -1.2, 3.2, "glassB");   // 拉伸膜：透明，看得到裡面的機櫃
PA("tStrap", "tTruck", "box", [0.12, 7.6, 0.08], [TXc - 5.5, TXc - 4.5].flatMap((x) => [[x, 6.95, 3.24], [x, 6.95, -1.24]]), "cableY");
PA("tStrapT", "tTruck", "box", [0.12, 0.08, 4.5], [TXc - 5.5, TXc - 4.5].map((x) => [x, 10.74, 1]), "cableY");
const TWR = 1.25, TW_ = [];
[TXc - 10, TXc - 7.2, TXc + 9].forEach((x, i) => [TK.z0 + 0.4, TK.z1 - 0.4].forEach((z, j) => {
  TW_.push(P({ id: `tWh${i}${j}`, layer: "tTruck", shape: "cyl", size: [TWR, 0.7], pos: [x, TWR, z], mat: "rubber" }).id);
  TW_.push(P({ id: `tWhH${i}${j}`, layer: "tTruck", shape: "cyl", size: [0.55, 0.74], pos: [x, TWR, z], mat: "chrome" }).id);
  TW_.push(P({ id: `tWhM${i}${j}`, layer: "tTruck", shape: "box", size: [0.2, 0.9, 0.76], pos: [x, R2(TWR + 0.2), z], mat: "dark" }).id);
}));
PA("tFender", "tTruck", "box", [3.2, 0.2, 0.9], [TXc - 8.6, TXc + 9].flatMap((x) => [[x, 2.9, TK.z0 + 0.4], [x, 2.9, TK.z1 - 0.4]]), "dark");

// ═════ 站 D：機房（x 240；1 單位≈10 cm）═════
const DXc = 240, DY = 0.6;
LAY("dHall", [44, 30, DXc + 4, 14], true);
BOX("dFloor", "dHall", DXc - 20, DXc + 26, 0, 0.6, -10, 5.25, "tileF");   // 機構 A1：地板只在兩根總水管下方各挖 0.7×0.7 的孔
for (const [k, a, b] of [["A", DXc - 20, DXc - MX - 0.35], ["B", DXc - MX + 0.35, DXc + MX - 0.35], ["C", DXc + MX + 0.35, DXc + 26]]) BOX(`dFloor${k}`, "dHall", a, b, 0, 0.6, 5.25, 6.0, "tileF");
PA("dFloorSeam", "dHall", "box", [46, 0.02, 0.05], Array.from({ length: 6 }, (_, i) => [DXc + 3, 0.61, -9.5 + i * 3]), "seam");
PA("dFloorSeamX", "dHall", "box", [0.05, 0.02, 16], Array.from({ length: 16 }, (_, i) => [DXc - 19.5 + i * 3, 0.61, -2]), "seam");
BOX("dWall", "dHall", DXc - 20, DXc + 26, 0, 30, -10.4, -10, "wall");
PA("dCeilTray", "dHall", "box", [46, 0.3, 1.8], [[DXc + 3, 26.5, -3]], "steel2");
// 整櫃（落定在架高地板上；正面托盤線條與燈號）
const DR = { x0: DXc - 3, x1: DXc + 3, y0: 0.6 };
LAY("dRack", [7, 23, DXc, 12]);
// 10 CDU：板式熱交換器外框（窗內）、泵浦外殼、進出水管、面板（只動不標數字）
LAY("dCdu", [7, 23, DXc + 7.5, 12]);
const CX0 = DXc + 4.6, CX1 = DXc + 10.4;
BOX("dCduB", "dCdu", CX0, CX1, 0.6, 0.6 + RH, -6, 6, "panel2");
BOX("dCduWin", "dCdu", CX0 + 0.5, CX1 - 0.5, 6.0, 15.5, 6, 6.05, "glassB");
PA("dCduPlate", "dCdu", "box", [0.06, 6.0, 3.0], Array.from({ length: 22 }, (_, i) => [CX0 + 1.2 + i * 0.16, 12.2, 3.6]), "ss");
PA("dCduHxF", "dCdu", "box", [3.9, 0.35, 3.4], [[CX0 + 2.9, 9.0, 3.6], [CX0 + 2.9, 15.4, 3.6]], "steel");
P({ id: "dCduPump", layer: "dCdu", shape: "cyl", size: [1.1, 1.6], rot: HX, pos: [R2(CX0 + 2.4), 7.0, 3.6], mat: "sup" });
BOX("dCduMotor", "dCdu", CX0 + 3.3, CX0 + 5.0, 6.2, 7.8, 2.8, 4.4, "dark");
PA("dCduMotorF", "dCdu", "box", [1.6, 0.05, 1.5], Array.from({ length: 6 }, (_, i) => [CX0 + 4.15, 6.3 + i * 0.28, 3.6]), "seam");
BOX("dCduScreen", "dCdu", CX0 + 1.2, CX0 + 4.6, 17.5, 19.6, 6.0, 6.08, "screen");
PA("dCduBar", "dCdu", "box", [0.3, 1.2, 0.02], [0.6, 1.6, 2.6].map((d, i) => [CX0 + 1.8 + i * 0.6, 18.3, 6.1]), "okGlow");
const dCduLed = PA("dCduLed", "dCdu", "box", [0.2, 0.2, 0.03], [[CX0 + 1.5, 20.8, 6.06], [CX0 + 2.1, 20.8, 6.06]], "okLamp");
BOX("dCduHdl", "dCdu", CX1 - 0.9, CX1 - 0.75, 9.0, 13.0, 6.05, 6.25, "chrome");
BOX("dCduSeam", "dCdu", CX0 + 0.25, CX1 - 0.25, 16.3, 16.36, 6.0, 6.06, "seam");
BOX("dCduTag", "dCdu", CX0 + 3.4, CX0 + 5.2, 4.4, 5.2, 6.0, 6.06, "plate");
PA("dCduVent", "dCdu", "box", [4.6, 0.05, 0.02], Array.from({ length: 10 }, (_, i) => [CX0 + 2.9, 1.5 + i * 0.35, 6.04]), "pocket");
// 11 機房端接點：地板開口內的供回水管與快接頭（固定），櫃底軟管（落下對準鎖上），上方電源匯流排與接頭（落下插上），接上後指示燈
LAY("dUnder", [24, 2, DXc + 4, 0.3]);
BOX("dPit", "dUnder", DXc - 3.2, CX1, 0.1, 0.15, 6.0, 7.3, "pocket");   // 前溝
PA("dPitW", "dUnder", "box", [R2(CX1 - DXc + 3.2), 0.5, 0.05], [[(DXc - 3.2 + CX1) / 2, 0.35, 7.28]], "steel");
PA("dPitE", "dUnder", "box", [0.05, 0.5, 1.3], [[DXc - 3.18, 0.35, 6.65], [CX1 - 0.02, 0.35, 6.65]], "steel");
const DSX = DXc + MX, DRX = DXc - MX, CSX = CX0 + 2, CRX = CX0 + 3.2;
const D_SUP = [[CSX, 1.2, 5.2], [CSX, 0.4, 5.2], [CSX, 0.4, 6.4], [DSX, 0.4, 6.4], [DSX, 0.4, 5.6], [DSX, 0.45, 5.6]];
const D_RET = [[DRX, 0.45, 5.6], [DRX, 0.4, 5.6], [DRX, 0.4, 6.9], [CRX, 0.4, 6.9], [CRX, 0.4, 5.2], [CRX, 1.2, 5.2]];
PIPEA("dUS", "dUnder", D_SUP.slice(0, 4), 0.18, "sup", { jmat: "sup" }); PIPEA("dUR", "dUnder", D_RET.slice(2), 0.18, "ret", { jmat: "ret" });
for (const [x, mt, k] of [[DSX, "sup", "S"], [DRX, "ret", "R"]]) {
  }
// 一次側（機房冰水，綠）：從 CDU 背面上方接出、沿後牆進牆（看得到管子；art r2：綠點不能飄在地磚上）
const DP1 = [[CX1 - 1.0, 18.0, -6.0], [CX1 - 1.0, 18.0, -9.0], [CX1 + 4.0, 18.0, -9.0], [CX1 + 4.0, 18.0, -10.0]];
const DP2 = [[CX1 + 4.0, 16.8, -10.0], [CX1 + 4.0, 16.8, -9.0], [CX1 - 2.2, 16.8, -9.0], [CX1 - 2.2, 16.8, -6.0]];
PIPEA("dPrim", "dUnder", DP1, 0.35, "prim", { jmat: "prim" }); PIPEA("dPrim2", "dUnder", DP2, 0.35, "prim", { jmat: "prim" });
PA("dPrimFl", "dUnder", "tube", [0.55, 0.3, 0.14], [[CX1 - 1.0, 18.0, -6.05], [CX1 - 2.2, 16.8, -6.05], [CX1 + 4.0, 18.0, -9.95], [CX1 + 4.0, 16.8, -9.95]], "steel");   // art r4：兩端法蘭（插進 CDU 背面、進牆）
BOX("dPrimPlate", "dUnder", CX1 + 3.2, CX1 + 4.8, 16.0, 18.8, -10.0, -9.96, "steel2");
// 地板母端快接頭：念到「接上電和水」由地坑往上升 0.45 套住櫃底公端（機構 N2），到位小回彈
LAY("dHose", [5, 1, DXc, 0.5]);
PIPEA("dHoseS", "dHose", [[DSX, 0.4, 6.4], [DSX, 0.4, 5.6], [DSX, 0.42, 5.6]], 0.12, "hose", { jmat: "hose" });   // 機構 A4：末段軟管跟著母端一起升
PIPEA("dHoseR", "dHose", [[DRX, 0.42, 5.6], [DRX, 0.4, 5.6], [DRX, 0.4, 6.9]], 0.12, "hose", { jmat: "hose" });
for (const [x, mt, k] of [[DSX, "sup", "S"], [DRX, "ret", "R"]]) {
  P({ id: `dHQ${k}`, layer: "dHose", shape: "cyl", size: [0.22, 0.36], rot: V, pos: [x, 0.5, 5.6], mat: "steel2" });
  P({ id: `dHB${k}`, layer: "dHose", shape: "tube", size: [0.27, 0.22, 0.1], rot: V, pos: [x, 0.62, 5.6], mat: mt });
}
LAY("dBus", [30, 2, DXc + 3, 28]);
BOX("dBusway", "dBus", DXc - 18, DXc + 24, 28.2, 29.2, 3.9, 5.3, "cableY");
BOX("dTap", "dBus", DXc + 0.2, DXc + 2.2, 26.6, 28.2, 3.9, 5.3, "dark");
const dTapLed = P({ id: "dTapLed", layer: "dBus", shape: "box", size: [0.25, 0.25, 0.03], pos: [DXc + 1.7, 27.6, 5.32], mat: "okLamp" });
const DTOP = DY + YB + RH + 0.12;   // 機構 M5：頂板上緣（架高後）
BOX("dRackInlet", "dRack", DXc + 0.85, DXc + 1.55, DTOP, DTOP + 0.52, 4.25, 4.95, "dark");
LAY("dWhip", [2, 4, DXc + 1.2, 25]);
PIPEA("dWhipC", "dWhip", [[DXc + 1.2, 26.6, 4.6], [DXc + 1.2, DTOP + 0.92, 4.6]], 0.13, "rubber");
BOX("dWhipPlug", "dWhip", DXc + 0.9, DXc + 1.5, DTOP + 0.52, DTOP + 0.92, 4.3, 4.9, "cableY");

// 複製 R 站某些層的零件到別處：f(x,y,z) 回傳新座標；flipY180＝整座繞 y 轉 180 度（45 度彎折段的 rx 跟著反號）
const CLONE = (layers, newLayer, pre, f, o = {}) => {
  const out = [];
  for (const q of parts.slice()) {
    if (!layers.includes(q.layer) || (o.skip && o.skip(q))) continue;
    const c = JSON.parse(JSON.stringify(q)); c.id = pre + q.id; c.layer = newLayer;
    const pos = q.pos ?? [0, 0, 0];
    if (c.at) { c.at = c.at.map((p) => f([p[0] + pos[0], p[1] + pos[1], (p[2] ?? 0) + pos[2]])); c.pos = [0, 0, 0]; } else c.pos = f(pos);
    if (o.flip && c.rot && c.rot[0] && c.rot[0] !== 90) c.rot = [-c.rot[0], c.rot[1], c.rot[2]];
    if (o.mat) c.mat = o.mat(c) ?? c.mat;
    parts.push(c); out.push(c);
  }
  return out;
};
// D 站機櫃＝R 站同一座整櫃（art-director r2）；機構 M4：整座轉 180 度、背面朝鏡頭，總水管底部接地板下的供回水管，前門（關）在背後

const dLedIds = CLONE(["rFrame", "rSideR", "rPwrAc", "rRailMid", "rPwrB", "rCmpB", "rSw", "rCmpT", "rHero", "rPwrT", "rCbl", "rMan", "rBus"], "dRack", "d_",
  ([x, y, z]) => [R2(DXc - x), R2(y + DY), R2(-z)], { flip: true, skip: (q) => q.id.startsWith("rDoor") || q.id === "rFloorGrom", mat: (c) => (c.mat === "hous" ? "tray" : null) })
  .filter((c) => /Led(B)?$/.test(c.id) && c.mat === "ledOff").map((c) => c.id);
BOX("dRackDoor", "dRack", DXc - 2.95, DXc + 2.95, DY + YB, DY + YB + RH, -6.13, -6.1, "doorMesh");
P({ id: "dFloorGrom", layer: "dRack", shape: "tube", size: [0.3, 0.17, 0.04], rot: V, pos: [0, DY + 0.01, 0], at: [[DXc - MX, 0, 5.6], [DXc + MX, 0, 5.6]], mat: "dark" });

// ═════ 站 H：主角托盤特寫（x 300；art-director r2：幕 2 要看得到冷板、鰭片、螺絲；整櫃推近會超出主素材框，改成獨立特寫站硬切進出）═════
const HX0 = 300, HBY = 3.0;
LAY("hBench", [8, 4, HX0, 1.5]);
BOX("hBenchTop", "hBench", HX0 - 4, HX0 + 4, HBY - 0.3, HBY, -5.5, 7.2, "panel2");
PA("hBenchLeg", "hBench", "box", [0.3, HBY - 0.3, 0.3], [[-3.7, -5.2], [3.7, -5.2], [-3.7, 6.9], [3.7, 6.9]].map(([x, z]) => [HX0 + x, (HBY - 0.3) / 2, z]), "steel");
PA("hBenchMat", "hBench", "box", [7.4, 0.02, 12.5], [[HX0, HBY + 0.01, 0.7]], "rubber");
LAY("hTray", [6, 0.6, HX0, HBY + 0.3]);   // 機構 N1：圖層要登記，零件才會畫出來
// 物理 N7：工作台上的測試分歧座＋兩條測試軟管接到托盤背面公端（水有來源才會流）
for (const [sx, mt] of [[-1, "sup"], [1, "ret"]]) { BOX(`hTest${mt}`, "hBench", HX0 + sx * MX - 0.25, HX0 + sx * MX + 0.25, HBY, HBY + 0.5, -5.35, -4.85, mt);
  P({ id: `hTestQf${mt}`, layer: "hBench", shape: "cyl", size: [0.095, 0.48], pos: [R2(HX0 + sx * MX), R2(HBY + 0.22), -4.72], mat: "steel2" });   // 物理 A5：母端快接頭
  P({ id: `hTestRing${mt}`, layer: "hBench", shape: "tube", size: [0.118, 0.095, 0.07], pos: [R2(HX0 + sx * MX), R2(HBY + 0.22), -4.53], mat: mt }); }
CLONE(["rHero"], "hTray", "h_", ([x, y, z]) => [R2(x + HX0), R2(y - HY0 + HBY + 0.02), z], { mat: (c) => (c.mat === "hous" ? "lidClear" : null) });
BOX("hLidEdge", "hTray", HX0 - TW / 2, HX0 + TW / 2, HBY + 0.4, HBY + 0.43, TZB, TZB + 0.06, "chrome");
BOX("hLidEdgeF", "hTray", HX0 - TW / 2, HX0 + TW / 2, HBY + 0.4, HBY + 0.43, TZF - 0.06, TZF, "chrome");
anchors.hCold = A("hTray", [HX0 + 1.2, HBY + 0.25, 1.8], 120, -60);

// ═════ 動作 ═════
actions.rLedOn = { type: "pulse", _說明: "整櫃通電：托盤、交換器、電源層燈號亮起（光有光暈、亮度跟著 run 的 ramp 漸升）", parts: LEDS, color: "okC", glow: 1.0, freq: 0.01, halo: 0.25, steady: true };
["rPwrT", "rHero", "rCmpT", "rSw", "rCmpB", "rPwrB"].forEach((lay, k) => { actions[`rLedG${k}`] = { type: "pulse", _說明: "開關機：由上往下逐層亮起（一層一組）", parts: LEDS.filter((id) => id.startsWith(lay)), color: "okC", glow: 1.6, freq: 0.01, halo: 0.9, steady: true }; });
actions.rLedCycle = { type: "pulse", _說明: "反覆開關機：燈號規律全滅再亮（示意）", parts: LEDS, color: "okC", glow: 1.6, freq: 0.8, halo: 0.7 };
actions.yLed = { type: "pulse", _說明: "推車上托盤已單台測過（亮綠燈）", parts: LEDS.filter((id) => !id.startsWith("rPwr")), color: "okC", glow: 1.0, freq: 0.01, halo: 0.25, steady: true };
actions.rCmpHi = { type: "pulse", parts: ["rCmpTBezel", "rCmpBBezel", "rHeroBezel"], color: "lampY", glow: 0.9, freq: 0.01, halo: 0.2, steady: true };
actions.rSwHi = { type: "pulse", parts: ["rSwBezel"], color: "lampY", glow: 0.9, freq: 0.01, halo: 0.2, steady: true };
actions.rCblHi = { type: "pulse", _說明: "念到銅線：銅線束高亮", parts: ["rCblS", "rCblBd", "rCblBo"], color: "cuBrightC", glow: 1.0, freq: 0.01, halo: 0.3, steady: true };
actions.rManHi = { type: "pulse", parts: ["rManS0", "rManS1", "rManS2", "rManR0", "rManR1", "rManR2"], color: "supDC", glow: 0.7, freq: 0.01, halo: 0.3, steady: true };
actions.rBusHi = { type: "pulse", parts: ["rBusBar"], color: "powC", glow: 0.9, freq: 0.01, halo: 0.3, steady: true };
actions.rSideOpen = { type: "rotate", _說明: "右側板沿後緣鉸鏈往外掀開（緩起緩停），之後保持打開", parts: ["rSideRP", "rSideRLatch", "rSideRRib", "rSideRSeam", ...SCR, ...SVENT], axis: [0, 1, 0], angle: 100, hold: true,
  pivots: Object.fromEntries(["rSideRP", "rSideRLatch", "rSideRRib", "rSideRSeam", ...SCR, ...SVENT].map((id) => [id, [rx1 + 0.09, 11.5, rz0 + 0.25]])) };   // 機構 M6
// 管內水流：泵浦推動、沿管彎轉向；供水藍往上、回水紅往下；電流沿銅排；資料沿銅線束（三者路徑不交疊）
actions.rSup = { type: "flow", layer: "rMan", path: [[-MX, 0.05, -5.6], [-MX, 0.7, -5.6], [-MX, 0.7, MZ], [-MX, MY1 - 0.3, MZ]], n: 14, size: 0.13, shape: "dot", rate: 0.35, color: "supDC", track: false };
actions.rRet = { type: "flow", layer: "rMan", path: [[MX, MY1 - 0.3, MZ], [MX, 0.7, MZ], [MX, 0.7, -5.6], [MX, 0.05, -5.6]], n: 14, size: 0.13, shape: "dot", rate: 0.35, color: "retDC", track: false };
actions.rHeroS = { type: "flow", layer: "rHero", path: [[-MX, HYH, -4.86], [-MX, HYH, -4.2], [-1.9, HYH, -4.2], [-1.9, HYH, 3.6], [-1.2, HYH, 3.6], [-1.2, HYH, -1.2], [0, HYH, -1.2]], n: 9, size: 0.1, shape: "dot", rate: 0.4, color: "supDC", track: false };
actions.rHeroR = { type: "flow", layer: "rHero", path: [[0, HYH, -1.2], [1.2, HYH, -1.2], [1.2, HYH, 3.6], [1.9, HYH, 3.6], [1.9, HYH, -4.2], [MX, HYH, -4.2], [MX, HYH, -4.86]], n: 9, size: 0.1, shape: "dot", rate: 0.4, color: "retDC", track: false };
actions.rData = { type: "flow", _說明: "資料：運算托盤經銅線束到交換器（上下兩段，示意）", layer: "rCbl", path: [[-1.2, UY(28), CZ + 0.18], [-1.2, UY(13), CZ + 0.18]], n: 7, lanes: 4, laneDir: [1, 0, 0], laneGap: 0.8, size: 0.09, shape: "dot", rate: 0.9, color: "dataC", track: false };
actions.rData2 = { type: "flow", layer: "rCbl", path: [[-1.2, UY(4), CZ + 0.18], [-1.2, UY(19), CZ + 0.18]], n: 7, lanes: 4, laneDir: [1, 0, 0], laneGap: 0.8, size: 0.09, shape: "dot", rate: 0.9, color: "dataC", track: false };
actions.rPow = { type: "flow", _說明: "電流：電源層→銅排→各托盤（上段往下、下段往上）", layer: "rBus", path: [[0, UY(31), BZ - 0.2], [0, UY(17), BZ - 0.2]], n: 8, size: 0.12, shape: "arrow", rate: 0.6, color: "powC", track: false };
actions.rPow2 = { type: "flow", layer: "rBus", path: [[0, UY(1), BZ - 0.2], [0, UY(15), BZ - 0.2]], n: 8, size: 0.12, shape: "arrow", rate: 0.6, color: "powC", track: false };
for (const k of ["rSup", "rRet", "rData", "rData2", "rPow", "rPow2"]) actions[`${k}B`] = { ...actions[k], size: R2(actions[k].size * 1.7), track: true, _說明: "幕 4 背面正視用：光點加大、畫出軌道線（art-director r2：路徑線太細看不出流向）" };
actions.yRoll = { type: "rotate", _說明: "推車輪子：轉角＝位移÷輪半徑，跟推車同一段緩動，推完停住", parts: YW, axis: [0, 0, 1], angle: R2(-(16 / YWR) * 180 / Math.PI), hold: true,   // 物理 P2：與位移同一個數（16）
  pivots: Object.fromEntries(YW.map((id) => { const q = parts.find((p) => p.id === id); return [id, [q.pos[0], YWR, q.pos[2]]]; })) };
actions.nLed = { type: "pulse", parts: [nLed.id], color: "okC", glow: 1.0, freq: 0.01, halo: 0.2, steady: true };
actions.nLink = { type: "flow", _說明: "多櫃之間經頂部線槽互傳資料（示意）", layer: "nRow", path: [[-29, 25.9, 0], [29, 25.9, 0]], n: 16, lanes: 2, laneDir: [0, 0, 1], laneGap: 0.6, size: 0.18, shape: "dot", rate: 0.35, color: "dataC", track: false };
// 站 B
actions.bTick = { type: "pulse", _說明: "每戶單獨驗過（亮勾）", parts: bTk, color: "tickC", glow: 1.0, freq: 0.01, halo: 0.4, steady: true };
actions.bLamp = { type: "pulse", _說明: "全棟燈同時開：亮度漸升、有光暈", parts: [bLamp.id], color: "lampWC", glow: 1.2, freq: 0.01, halo: 0.6, steady: true };
for (let f = 0; f < NF; f++) actions[`bWater${f}`] = { type: "flow", _說明: "水龍頭出水：先往前再受重力往下彎（三戶同一條路徑，lanes 間隔 6）", path: [[BXc - 1.4, f * FH + 1.68, 0.6], [BXc - 1.4, f * FH + 1.6, 0.72], [BXc - 1.4, f * FH + 1.42, 0.78], [BXc - 1.4, f * FH + 1.17, 0.8]],
  n: 6, lanes: 3, laneDir: [1, 0, 0], laneGap: 6, size: 0.09, shape: "dot", rate: 1.4, color: "waterFC", track: false };
actions.bMainFlow = { type: "flow", path: [[bx1 + 16, 0.6, 1.2], [bx1 + 11, 0.6, 1.2], [bx1 + 11, 0.6, -2.4], [bx1 - 0.6, 0.6, -2.4], [bx1 - 0.6, NF * FH - 0.4, -2.4]], n: 14, size: 0.16, shape: "dot", rate: 0.45, color: "supDC", track: false };
actions.bPowFlow = { type: "flow", path: [[bx0 - 3.2, 1.4, -2.6], [bx0 + 0.5, 1.4, -2.6], [bx0 + 0.5, NF * FH - 0.4, -2.6]], n: 12, size: 0.13, shape: "arrow", rate: 0.5, color: "powC", track: false };
actions.bGwNdl = { type: "rotate", _說明: "總水壓表：指針先升再穩（緩動到定位、不抖）", parts: [GW.ndl], axis: [0, 0, 1], angle: -150, hold: true, pivots: { [GW.ndl]: GW.piv } };
actions.bGeNdl = { type: "rotate", parts: [GE.ndl], axis: [0, 0, 1], angle: -140, hold: true, pivots: { [GE.ndl]: GE.piv } };
// 站 Q
actions.qFlow = { type: "flow", _說明: "接上後閥門打開才有水流過（斷開時不滴水）", path: [[QX - 6, 1.5, 0], [QX - 6, QY, 0], [QX + 8.6, QY, 0], [QX + 8.6, QY + 6.3, 0]], n: 12, size: 0.35, shape: "dot", rate: 0.45, color: "supDC", track: false };
// 站 T
actions.tRoll = { type: "rotate", _說明: "卡車輪子：轉角＝行駛距離÷輪半徑，起步加速、到站減速", parts: TW_, axis: [0, 0, 1], angle: R2(-(18 / TWR) * 180 / Math.PI), hold: true,   // 物理 P1：與位移同一個數（18）
  pivots: Object.fromEntries(TW_.map((id) => { const q = parts.find((p) => p.id === id); return [id, [q.pos[0], TWR, q.pos[2]]]; })) };
// 站 D
actions.dLedOn = { type: "pulse", _說明: "接上電和水後燈號亮起（漸亮、有光暈）", parts: [...dLedIds, dCduLed.id, dTapLed.id], color: "okC", glow: 1.0, freq: 0.01, halo: 0.3, steady: true };
actions.dSup = { type: "flow", _說明: "二次側供水：CDU→地板下→櫃底快接頭→總水管往上", layer: "dUnder", path: [...D_SUP, [DSX, 0.62, 5.6], [DSX, DY + 0.7, 5.6], [DSX, DY + 0.7, -MZ], [DSX, DY + MY1 - 0.3, -MZ]], n: 14, size: 0.18, shape: "dot", rate: 0.35, color: "supDC", track: false };
actions.dRet = { type: "flow", layer: "dUnder", path: [[DRX, DY + MY1 - 0.3, -MZ], [DRX, DY + 0.7, -MZ], [DRX, DY + 0.7, 5.6], [DRX, 0.62, 5.6], ...D_RET], n: 14, size: 0.18, shape: "dot", rate: 0.35, color: "retDC", track: false };
actions.dPow = { type: "flow", path: [[DXc + 1.2, 28.2, 4.6], [DXc + 1.2, DTOP + 0.9, 4.6]], n: 6, size: 0.18, shape: "arrow", rate: 0.6, color: "powC", track: false };
actions.dPrim = { type: "flow", _說明: "CDU 一次側（機房冰水，綠）：沿後牆進出 CDU，和二次側在板式熱交換器分開不混", path: [...DP2], n: 8, size: 0.22, shape: "dot", rate: 0.35, color: "primC", track: false };
actions.dPrim2 = { type: "flow", path: [...DP1], n: 8, size: 0.22, shape: "dot", rate: 0.35, color: "primC", track: false };
actions.dPump = { type: "pulse", parts: ["dCduPump"], color: "supDC", glow: 0.5, freq: 1.2, halo: 0.3 };

actions.hHeroS = { ...actions.rHeroS, layer: "hTray", path: actions.rHeroS.path.map(([x, y, z]) => [R2(x + HX0), R2(y - HY0 + HBY + 0.02), z]) };
actions.hHeroR = { ...actions.rHeroR, layer: "hTray", path: actions.rHeroR.path.map(([x, y, z]) => [R2(x + HX0), R2(y - HY0 + HBY + 0.02), z]) };
Object.assign(anchors, {
  rRack: A("rFrame", [0, YB + RH + 0.3, 0], 0, -120),
  rGpu: A("rCmpT", [2.0, UY(25) + 0.2, TZF + 0.2], 120, -60),
  rGpuRear: A("rCbl", [1.2, UY(25), CZ], 120, -60),
  rCbl: A("rCbl", [-1.2, UY(24), CZ], -120, -40),
  rMan: A("rMan", [MX, UY(16), MZ], 120, -40),
  rBus: A("rBus", [0.11, UY(8), BZ], 120, 40),
  rHero: A("rHero", [1.2, HYP + 0.1, 1.8], 100, -80),
  qBody: A("qMan", [QX - 0.25, QY, 0.05], -80, -120), qRing: A("qRing", [QX + 0.85, QY + 1.45, 0], 60, -120),
  dCdu: A("dCdu", [CX1 - 0.3, 0.6 + RH, 6], 80, -80), dHose: A("dHose", [DSX, 0.9, 5.6], -100, 60), dWhip: A("dWhip", [DXc + 1.2, 25, 4.6], -100, -40),
  nRow: A("nRow", [0, 25.6, 1.2], 0, -100),
});

// 世界座標動作（12-05）：沒有 layer、點直接寫世界座標的動作（大樓出水、總管、快接頭、機房一次側），engine.opPoint 沒有 layer 就不加位移＝世界座標；
// 標 world: true 讓 validate-three 認得（之前被當成「缺 layer」誤報 27 處）。渲染不讀這個欄位。
for (const d of Object.values(actions)) if (!d.layer && ["path", "from", "to", "at"].some((q) => Array.isArray(d[q]) && (q !== "path" || Array.isArray(d[q][0])))) d.world = true;
const model = {
  name: "示意 液冷整櫃（L11）：整櫃（框架、運算托盤、交換器托盤、電源層、背面銅線束、總水管、快接頭、托盤冷板與水管、銅排）、托盤推車、鄰櫃一排；大樓剖面比喻；快接頭特寫；出廠卡車；機房（CDU、地板下接點、電源匯流排）",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 70, elev: 20, y: 11 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { RX: 0, BX: BXc, QX, TX: TXc, DX: DXc, HX0, DZ, UY_HERO: HY0, YTOP: YB + RH, MY1 },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
