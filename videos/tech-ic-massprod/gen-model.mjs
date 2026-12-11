// node videos/tech-ic-massprod/gen-model.mjs → 寫 videos/tech-ic-massprod/model.json＋model-notes.md（IC 上游第 9 集「放行量產、設計服務統包」，2026/12/11）。1 單位≈10 cm（示意）。
// 從 IC-8（tech-ic-bringup）複製：舊站 a–j 保留（genscript 以 STA 全部隱藏），本集新站：
//   k 鉤子（x 600）：IC-8 過關的 A1 晶片（展示台、綠色過關燈）＋後方直立整片晶圓（滿滿晶粒、架子三點撐住）
//   l 曝光機（x 660）：光源、光罩台＋光罩、投影鏡組、晶圓台（逐格移動）；機架可淡出做爆炸分解；光錐（直線、收斂、內亮外淡）；左右晶圓盒送入送出；訂單單據
// 公司 LOGO 只在 2D 卡（Brand.tsx），3D 不放文字。隨機一律用 seeded rnd。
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

// ═════ 站 a：s1 鉤子（x 0）：排好的電路圖＋待簽核章型板＋四格空白驗收單 ═════
FLOOR("a", AX);
LAY("aChip", [20, 20, AX, 0]); BASE("aChip", "aChip", AX, 0);
LAY("aCity", [14, 14, AX, 0]); LAY("aWire", [14, 14, AX, 0]);
CITY("aC", AX, 0, () => "aCity", () => "aWire", { road: "cuB", stub: "cuB" });
actions.aWireGlow = { type: "pulse", parts: idsOf("aWire").filter((id) => !id.includes("Via")), color: "cuBrightC", glow: 1.3, freq: 0.02, halo: 0, steady: true };
CARP(AX, TOP + 0.2).forEach((p, i) => { actions[`aSig${i}`] = { type: "flow", layer: "aWire", path: p, n: 4, size: 0.26, shape: "dot", rate: 0.25, color: "powC", track: false, ...(i ? { phase: i * 0.33 } : {}) }; });
// 待簽核章型板（直立、在晶片後方半空）：淡紙底、粗外框、細內框、左邊圓章、右邊三條粗槓（代表字，不寫字）
const STP = [AX - 4.6, 4.9, -11.2];
LAY("aStamp", [9.4, 0.6, STP[0], STP[2]]);
BOX("aStampBk", "aStamp", STP[0] - 4.6, STP[0] + 4.6, STP[1] - 2.4, STP[1] + 2.4, STP[2] - 0.1, STP[2], "stampBack");
const SZ = STP[2] + 0.08;
P({ id: "aStampO", layer: "aStamp", shape: "ring", size: [9.0, 4.6, 0.14], wall: 0.42, r: 0.5, pos: [STP[0], STP[1], SZ], mat: "stamp" });
P({ id: "aStampI", layer: "aStamp", shape: "ring", size: [8.0, 3.6, 0.12], wall: 0.12, r: 0.3, pos: [STP[0], STP[1], SZ], mat: "stamp" });
P({ id: "aStampC", layer: "aStamp", shape: "tube", size: [1.15, 0.9, 0.12], pos: [R2(STP[0] - 2.5), STP[1], SZ], mat: "stamp" });
P({ id: "aStampS", layer: "aStamp", shape: "poly", size: [1.3, 1.3, 0.12], pts: STAR(0.62, 0.26), pos: [R2(STP[0] - 2.5), STP[1], SZ], mat: "stamp" });
[[4.0, 0.9], [3.2, 0], [4.0, -0.9]].forEach(([w, dy], i) => BOX(`aStampBar${i}`, "aStamp", STP[0] + 1.2 - w / 2, STP[0] + 1.2 + w / 2, STP[1] + dy - 0.21, STP[1] + dy + 0.21, SZ - 0.06, SZ + 0.06, "stamp"));
const STAMP_IDS = idsOf("aStamp").filter((id) => id !== "aStampBk");
actions.aStampPulse = { type: "pulse", parts: STAMP_IDS, color: "stampC", glow: 0.9, freq: 0.6, halo: 0 };
// 四格空白驗收單（直立、立柱撐著）
const AFX = AX + 6.6;
LAY("aForm", [5.4, 0.8, AFX, -11.3]);
const AF = FORM("aForm", "aForm", AFX, 5.2, -11.2, 1.0, 4);
BOX("aFormPost", "aForm", AFX - 0.15, AFX + 0.15, 0, AF.yb, -11.55, -11.25, "steel2");
BOX("aFormFoot", "aForm", AFX - 0.9, AFX + 0.9, 0, 0.1, -12.1, -10.7, "dark");
info.A = { X: AX, CHIP: [AX, 0], DH, TOP, STAMP: STP, STAMP_DROP_DY: 6, FORM: { x: AFX, fx: AF.fx, ys: AF.ys, z: AF.zf }, CAM: cam(AX, 3.0, -2, 64, 40) };

// ═════ 站 b：s2 簽核四項（x 60）═════
FLOOR("b", BX);
const BCX = [-9.9, -3.3, 3.3, 9.9].map((d) => BX + d), BLH = 5.4, BLZ = -2.3, BLX = 1.9;
const BSTA = (L, cx) => {   // 小站台：底板、前緣色條、燈柱
  LAY(L, [6, 6, cx, 0]);
  BOX(`${L}Base`, L, cx - 3.0, cx + 3.0, 0, 0.4, -3, 3, "plate");
  BOX(`${L}Edge`, L, cx - 3.0, cx + 3.0, 0.12, 0.28, 3, 3.03, "band");
  BOX(`${L}Post`, L, cx + BLX - 0.15, cx + BLX + 0.15, 0.4, BLH - 0.5, BLZ - 0.15, BLZ + 0.15, "steel2");
  LAMP2(L, L, cx + BLX, BLH, BLZ, L === "bTime");
};
// ① 時序：跑道（青色發光條）、起點墊、終點門（兩柱＋橫樑＋黑白格）、小車（bTimeCar；bTimeDrive 開到終點）、脈衝光點
{
  const cx = BCX[0]; BSTA("bTime", cx);
  BOX("bTimeTrk", "bTime", cx - 2.8, cx + 1.3, 0.4, 0.46, 0.4, 0.8, "shortW");
  BOX("bTimeStart", "bTime", cx - 2.9, cx - 1.1, 0.4, 0.44, 0.1, 1.1, "brA");
  PA("bTimeGate", "bTime", "box", [0.2, 1.6, 0.2], [[cx + 1.1, 1.2, -0.05], [cx + 1.1, 1.2, 1.25]], "steel2");
  BOX("bTimeGateT", "bTime", cx + 0.95, cx + 1.25, 2.0, 2.25, -0.2, 1.4, "steel2");
  PA("bTimeFlagK", "bTime", "box", [0.04, 0.12, 0.27], [0, 2, 4].map((k) => [cx + 0.93, 2.065, -0.065 + k * 0.27]), "dark");
  PA("bTimeFlagW", "bTime", "box", [0.04, 0.12, 0.27], [1, 3].map((k) => [cx + 0.93, 2.065, -0.065 + k * 0.27]), "stripeW");
  LAY("bTimeCar", [1.0, 0.8, cx - 2.0, 0.6]);
  const CXC = cx - 2.0, CY = 0.03;
  BOX("bTimeCarB", "bTimeCar", CXC - 0.45, CXC + 0.45, 0.56 + CY, 0.9 + CY, 0.3, 0.9, "legoY");
  BOX("bTimeCarC", "bTimeCar", CXC - 0.25, CXC + 0.15, 0.9 + CY, 1.12 + CY, 0.4, 0.8, "cab");
  const wh = [[-0.28, 0.27], [0.28, 0.27], [-0.28, 0.93], [0.28, 0.93]].map(([dx, z], i) => (P({ id: `bTimeCarW${i}`, layer: "bTimeCar", shape: "cyl", size: [0.15, 0.08], pos: [R2(CXC + dx), R2(0.55 + CY), z], mat: "rubber" }), `bTimeCarW${i}`));
  actions.bTimeDrive = SLIDE(["bTimeCarB", "bTimeCarC", ...wh], CXC, 0.6, 2.4);
  actions.bTimePulse = { type: "flow", layer: "bTime", path: [[cx - 2.7, 0.52, 0.6], [cx + 1.2, 0.52, 0.6]], n: 3, size: 0.24, shape: "dot", rate: 0.45, color: "carC", track: false };
  lampActs("bTime", true);
  info.B = { X: BX, CX: BCX, LAMP: { dx: BLX, y: BLH, z: BLZ }, TIME: { cx, car: [CXC, 0.6, 0.6], carDX: 2.4, gateX: cx + 1.1 } };
}
// ② 耗電：指針錶（錶盤、外圈、綠黃紅弧段、指針 bPowNeedle 從左邊轉進綠區）
{
  const cx = BCX[1]; BSTA("bPow", cx);
  const G = [R2(cx - 0.7), 2.65, -0.8];
  BOX("bPowHs", "bPow", G[0] - 2.1, G[0] + 2.1, 0.4, 4.8, -1.3, -0.9, "bezel");
  P({ id: "bPowDial", layer: "bPow", shape: "cyl", size: [1.75, 0.1], pos: [G[0], G[1], -0.85], mat: "dial" });
  P({ id: "bPowRim", layer: "bPow", shape: "tube", size: [1.9, 1.75, 0.16], pos: [G[0], G[1], -0.82], mat: "steel2" });
  const arc = (lo, hi) => { const a = []; for (let d = lo; d <= hi; d += 10) { const [x, y] = pol(d, 1.35); a.push([G[0] + x, G[1] + y, -0.77]); } return a; };
  [["bPowZg", 100, 160, "tick"], ["bPowZy", 60, 90, "lampY"], ["bPowZr", 20, 50, "lampR"]].forEach(([id, lo, hi, m]) => arc(lo, hi).forEach((p, i) => {
    const a = lo + i * 10; P({ id: `${id}${i}`, layer: "bPow", shape: "box", size: [0.42, 0.22, 0.04], rot: [0, 0, a - 90], pos: p.map(R2), mat: m });
  }));
  const [nx, ny] = pol(175, 0.62);
  P({ id: "bPowNeedle", layer: "bPow", shape: "box", size: [0.09, 1.25, 0.04], rot: [0, 0, 85], pos: [R2(G[0] + nx), R2(G[1] + ny), -0.72], mat: "needle" });
  P({ id: "bPowHub", layer: "bPow", shape: "cyl", size: [0.16, 0.06], pos: [G[0], G[1], -0.69], mat: "dark" });
  actions.bPowNeedle = { type: "rotate", parts: ["bPowNeedle"], axis: [0, 0, 1], angle: -45, hold: true, pivots: { bPowNeedle: [G[0], G[1], -0.72] } };
  actions.bPowWobble = { type: "rotate", parts: ["bPowNeedle"], axis: [0, 0, 1], swing: 4, freq: 1.2, pivots: { bPowNeedle: [G[0], G[1], -0.72] } };
  lampActs("bPow");
  info.B.POW = { cx, gauge: G, restDeg: 175, okDeg: 130, green: [100, 160] };
}
// ③ 間距：深色晶粒小板、兩條平行銅線、黃色量尺（bGapRuler）；Ok 時兩線之間亮綠帶
{
  const cx = BCX[2]; BSTA("bGap", cx);
  BOX("bGapPl", "bGap", cx - 2.8, cx + 1.0, 0.4, 0.55, -1.6, 2.4, "die2");
  PA("bGapCu", "bGap", "box", [3.5, 0.1, 0.45], [[cx - 0.9, 0.6, -0.2], [cx - 0.9, 0.6, 1.2]], "cuB");
  LAY("bGapRuler", [0.6, 3.6, cx - 0.9, 0.5]);
  BOX("bGapRulerB", "bGapRuler", cx - 1.175, cx - 0.625, 0.67, 0.73, -1.3, 2.3, "rul");
  PA("bGapRulerT", "bGapRuler", "box", [0.25, 0.03, 0.04], Array.from({ length: 12 }, (_, i) => [cx - 1.0, 0.745, R2(-1.15 + i * 0.3)]), "dark");
  P({ id: "bGapBand", layer: "bGapOk", shape: "box", size: [3.4, 0.02, 0.9], pos: [R2(cx - 0.9), 0.565, 0.5], mat: "okBand" });
  lampActs("bGap");
  info.B.GAP = { cx, lines: [-0.2, 1.2], ruler: [cx - 0.9, 0.7, 0.5] };
}
// ④ 對圖：左＝藍圖紙（線框）、右＝電路圖（色塊＋銅線）；bMatchOver＝藍圖線框的發光副本，bMatchSlide 從左圖滑到右圖疊上
{
  const cx = BCX[3]; BSTA("bMatch", cx);
  const PL = R2(cx - 1.8), PR = R2(cx + 0.6), PY = 2.4, PZ = -0.6;
  const BL = [[-0.55, 0.6, 0.7, 0.55], [0.5, 0.65, 0.6, 0.45], [0, -0.65, 1.3, 0.5]], LN = [[-0.2, 0.62, 0.2, 0.62], [-0.55, 0.32, -0.55, -0.4], [0.5, 0.42, 0.5, -0.4]];
  [PL, PR].forEach((x, k) => {
    BOX(`bMatchP${k}`, "bMatch", x - 1.1, x + 1.1, PY - 1.4, PY + 1.4, PZ - 0.1, PZ, k ? "die2" : "bpPaper");
    BOX(`bMatchF${k}`, "bMatch", x - 0.8, x + 0.8, 0.4, PY - 1.4, PZ - 0.35, PZ - 0.15, "steel2");
  });
  BL.forEach(([u, v, w, h], i) => VOUT(`bMatchBl${i}`, "bMatch", PL + u - w / 2, PL + u + w / 2, PY + v - h / 2, PY + v + h / 2, PZ + 0.03, 0.05, "bpInk"));
  XYSEGS("bMatchBn", "bMatch", LN.map(([a, b, c, d]) => [PL + a, PY + b, PL + c, PY + d]), PZ + 0.03, 0.05, 0.04, "bpInk");
  BL.forEach(([u, v, w, h], i) => BOX(`bMatchCk${i}`, "bMatch", PR + u - w / 2, PR + u + w / 2, PY + v - h / 2, PY + v + h / 2, PZ, PZ + 0.05, ["brA", "brB", "brC"][i]));
  XYSEGS("bMatchCw", "bMatch", LN.map(([a, b, c, d]) => [PR + a, PY + b, PR + c, PY + d]), PZ + 0.03, 0.08, 0.04, "cuB");
  LAY("bMatchOver", [2.2, 0.3, PL, PZ]);
  BL.forEach(([u, v, w, h], i) => VOUT(`bMatchOv${i}`, "bMatchOver", PL + u - w / 2, PL + u + w / 2, PY + v - h / 2, PY + v + h / 2, PZ + 0.12, 0.06, "bpDash"));
  XYSEGS("bMatchOn", "bMatchOver", LN.map(([a, b, c, d]) => [PL + a, PY + b, PL + c, PY + d]), PZ + 0.12, 0.06, 0.04, "bpDash");
  actions.bMatchSlide = SLIDE(idsOf("bMatchOver"), PL, PY, R2(PR - PL));
  P({ id: "bMatchRing", layer: "bMatchOk", shape: "ring", size: [2.5, 3.1, 0.06], wall: 0.12, r: 0.1, pos: [PR, PY, PZ + 0.05], mat: "okGlow" });
  lampActs("bMatch");
  info.B.MATCH = { cx, left: [PL, PY, PZ], right: [PR, PY, PZ], slideDX: R2(PR - PL) };
}
info.B.CAM = cam(BX, 2.5, 0, 64, 34);

// ═════ 站 c：s3 驗屋（x 120）：小房子＋門口擋桿；右邊驗收板（五格：勾、勾、勾、勾、紅叉→勾）＋簽名章 ═════
FLOOR("c", CX);
const HX0 = CX - 13, HX1 = CX - 3, HZ0 = -3.5, HZ1 = 2.5, HWY = 4.6, HCX = CX - 8;
LAY("cHouse", [11.2, 7.2, HCX, -0.5]);
BOX("cHouseFd", "cHouse", HX0 - 0.2, HX1 + 0.2, 0, 0.3, HZ0 - 0.2, HZ1 + 0.2, "conc");
BOX("cHouseW", "cHouse", HX0, HX1, 0.3, HWY, HZ0, HZ1, "wall");
BOX("cHouseBb", "cHouse", HX0 - 0.02, HX1 + 0.02, 0.3, 0.6, HZ0 - 0.02, HZ1 + 0.02, "plaster");
P({ id: "cHouseRf", layer: "cHouse", shape: "poly", size: [11.2, 2.7, 6.8], pts: [[-5.6, -1.35], [5.6, -1.35], [0, 1.35]], pos: [HCX, R2(HWY + 1.35), -0.5], mat: "crustD" });
P({ id: "cHouseRfE", layer: "cHouse", shape: "box", size: [11.4, 0.12, 7.0], pos: [HCX, R2(HWY + 0.04), -0.5], mat: "woodD" });
// 門（木門、門框、門把）、台階
BOX("cDoor", "cHouse", CX - 8.9, CX - 7.1, 0.3, 3.1, HZ1, HZ1 + 0.08, "woodD");
VOUT("cDoorF", "cHouse", CX - 9.0, CX - 7.0, 0.3, 3.2, HZ1 + 0.06, 0.12, "panel");
SPH("cDoorK", "cHouse", 0.1, CX - 7.4, 1.7, HZ1 + 0.16, "gold");
BOX("cStep", "cHouse", CX - 9.3, CX - 6.7, 0, 0.3, HZ1, HZ1 + 0.7, "conc");
// 窗（玻璃、窗框、十字窗格、窗台）
[CX - 11.0, CX - 4.5].forEach((x, i) => {
  BOX(`cWinG${i}`, "cHouse", x - 0.85, x + 0.85, 2.25, 3.55, HZ1, HZ1 + 0.04, "glassB");
  P({ id: `cWinF${i}`, layer: "cHouse", shape: "ring", size: [1.9, 1.5, 0.1], wall: 0.12, r: 0.02, pos: [x, 2.9, HZ1 + 0.06], mat: "panel" });
  BOX(`cWinV${i}`, "cHouse", x - 0.03, x + 0.03, 2.25, 3.55, HZ1 + 0.04, HZ1 + 0.09, "panel");
  BOX(`cWinH${i}`, "cHouse", x - 0.85, x + 0.85, 2.87, 2.93, HZ1 + 0.04, HZ1 + 0.09, "panel");
  BOX(`cWinS${i}`, "cHouse", x - 1.05, x + 1.05, 2.0, 2.15, HZ1, HZ1 + 0.25, "panel2");
});
// 插座（左窗下）、水龍頭（右下角）
BOX("cOutP", "cHouse", CX - 11.28, CX - 10.72, 0.7, 1.5, HZ1, HZ1 + 0.05, "silk");
PA("cOutS", "cHouse", "box", [0.07, 0.24, 0.03], [[CX - 11.1, 1.18, HZ1 + 0.065], [CX - 10.9, 1.18, HZ1 + 0.065]], "dark");
BOX("cOutG", "cHouse", CX - 11.05, CX - 10.95, 0.86, 0.96, HZ1 + 0.05, HZ1 + 0.08, "dark");
P({ id: "cTapF", layer: "cHouse", shape: "cyl", size: [0.16, 0.08], pos: [CX - 3.8, 1.3, HZ1 + 0.04], mat: "ss" });
ZC("cTapP", "cHouse", 0.09, HZ1, HZ1 + 0.5, CX - 3.8, 1.3, "ss");
VC("cTapS", "cHouse", 0.08, 1.0, 1.3, "ss", { x: CX - 3.8, z: HZ1 + 0.46 });
BOX("cTapH", "cHouse", CX - 4.05, CX - 3.55, 1.42, 1.5, HZ1 + 0.22, HZ1 + 0.3, "drinkB");
// 門口擋桿（cBar）：立柱、底座、頂燈（閃紅）、轉軸、紅白相間橫桿（預設直立；cBarLower 放下橫擋在門前，until 後升起）
const BPX = CX - 6.3, BPZ = 4.0, BPY = 2.0, BAZ = BPZ + 0.3;
LAY("cBar", [4.4, 0.8, CX - 8.1, BPZ]);
BOX("cBarBase", "cBar", BPX - 0.4, BPX + 0.4, 0, 0.12, BPZ - 0.4, BPZ + 0.4, "dark");
BOX("cBarPost", "cBar", BPX - 0.18, BPX + 0.18, 0.12, 2.3, BPZ - 0.18, BPZ + 0.18, "steel2");
SPH("cBarLamp", "cBar", 0.2, BPX, 2.5, BPZ, "lampR");
P({ id: "cBarHub", layer: "cBar", shape: "cyl", size: [0.24, 0.3], pos: [BPX, BPY, R2(BPZ + 0.15)], mat: "dark" });
const BARM = Array.from({ length: 6 }, (_, k) => (BOX(`cBarArm${k}`, "cBar", BPX - 0.11, BPX + 0.11, BPY + 0.15 + k * 0.6, BPY + 0.75 + k * 0.6, BAZ - 0.06, BAZ + 0.06, k % 2 ? "stripeW" : "stamp"), `cBarArm${k}`));
actions.cBarLower = { type: "rotate", parts: BARM, axis: [0, 0, 1], angle: 90, pivots: piv(BARM, [BPX, BPY, BAZ]) };
actions.cBarBlink = { type: "pulse", parts: ["cBarLamp"], color: "lampR", glow: 1.6, freq: 1.5, halo: 1.4 };
// 驗收板（直立、兩腳）
const CBX = CX + 7;
LAY("cBoard", [6.6, 0.8, CBX, -1.1]);
const CF = FORM("cBoard", "cBoard", CBX, 6.0, -1.0, 1.25, 5, 8.64);
PA("cBoardLeg", "cBoard", "box", [0.3, CF.yb, 0.3], [[CBX - 2.6, CF.yb / 2, -1.1], [CBX + 2.6, CF.yb / 2, -1.1]], "steel2");
PA("cBoardFt", "cBoard", "box", [0.5, 0.08, 1.4], [[CBX - 2.6, 0.04, -1.1], [CBX + 2.6, 0.04, -1.1]], "dark");
BOX("cBoardSig", "cBoard", CBX - 2.5, CBX + 0.6, CF.yb + 0.85, CF.yb + 0.97, -0.96, -0.94, "sheetLine");
CF.ys.forEach((y, i) => { LAY(`cTick${i}`, [1.4, 0.3, CF.fx, -0.9]); TICK(`cTick${i}`, `cTick${i}`, CF.fx, y, CF.zf, 1.25); });
LAY("cCross4", [1.4, 0.3, CF.fx, -0.9]); XMARK("cCross4", "cCross4", CF.fx, CF.ys[4], R2(CF.zf + 0.01), 1.25);
const SGX = R2(CBX + 1.6), SGY = R2(CF.yb + 1.1);
LAY("cSign", [1.8, 0.3, SGX, -0.9]); SEAL("cSign", "cSign", SGX, SGY, CF.zf, 0.8);
actions.cCrossBlink = { type: "pulse", parts: ["cCross40", "cCross41"], color: "lampR", glow: 1.2, freq: 1.0, halo: 0 };
actions.cTickGlow = { type: "pulse", parts: CF.ys.flatMap((_, i) => [`cTick${i}a`, `cTick${i}b`]), color: "okC2", glow: 1.0, freq: 0.02, halo: 0, steady: true };
info.C = { X: CX, HOUSE: { x: [HX0, HX1], z: [HZ0, HZ1], wallY: HWY, peakY: R2(HWY + 2.7), door: [CX - 8, HZ1] }, BAR: { pivot: [BPX, BPY, BAZ], len: 3.6, lowered: [BPX - 3.6, BPX] },
  BOARD: { x: CBX, fx: CF.fx, ys: CF.ys, z: CF.zf, top: R2(CF.yt), sign: [SGX, SGY] }, CAM: cam(CX - 1.7, 4.5, 0, 64, 36) };

// ═════ 站 d：s4 檢修孔（x 180）：左＝牆＋檢修孔（蓋板鉸鏈開、管線、手電筒探桿伸入）；右＝晶粒上的測試電路→虛線→外面的探測點 ═════
FLOOR("d", DX);
const WX0 = DX - 13, WX1 = DX - 2, WT = 10, WZF = -1.0, WZB = -1.6, HC = [DX - 7.5, 5.2], HH = 2.0, HZB = -5.5;
LAY("dWall", [11, 0.8, DX - 7.5, -1.3]);
BOX("dWallL", "dWall", WX0, HC[0] - HH, 0, WT, WZB, WZF, "wall");
BOX("dWallR", "dWall", HC[0] + HH, WX1, 0, WT, WZB, WZF, "wall");
BOX("dWallB", "dWall", HC[0] - HH, HC[0] + HH, 0, HC[1] - HH, WZB, WZF, "wall");
BOX("dWallT", "dWall", HC[0] - HH, HC[0] + HH, HC[1] + HH, WT, WZB, WZF, "wall");
BOX("dWallBb", "dWall", WX0, WX1, 0, 0.35, WZF, WZF + 0.06, "plaster");
PA("dWallSm", "dWall", "box", [11, 0.04, 0.03], [2.5, 7.5, 9.0].map((y) => [DX - 7.5, y, WZF + 0.015]), "plaster");
P({ id: "dHatchFr", layer: "dWall", shape: "ring", size: [4.5, 4.5, 0.1], wall: 0.25, r: 0.05, pos: [HC[0], HC[1], R2(WZF + 0.05)], mat: "steel2" });
PA("dHatchHg", "dWall", "cyl", [0.12, 0.6], [[HC[0] - HH - 0.05, HC[1] + 1.2, WZF + 0.12], [HC[0] - HH - 0.05, HC[1] - 1.2, WZF + 0.12]], "steel", { rot: V });
// 孔內：凹室（背板、四面側壁）、冷熱水管、橘色線管、接線盒
LAY("dHatchIn", [4, 4, HC[0], -3.5]);
BOX("dInBack", "dHatchIn", HC[0] - HH, HC[0] + HH, HC[1] - HH, HC[1] + HH, HZB - 0.2, HZB, "dark");
PA("dInSideX", "dHatchIn", "box", [2 * HH, 0.1, R2(WZB - HZB)], [[HC[0], HC[1] - HH + 0.05, R2((WZB + HZB) / 2)], [HC[0], HC[1] + HH - 0.05, R2((WZB + HZB) / 2)]], "plaster");
PA("dInSideY", "dHatchIn", "box", [0.1, 2 * HH, R2(WZB - HZB)], [[HC[0] - HH + 0.05, HC[1], R2((WZB + HZB) / 2)], [HC[0] + HH - 0.05, HC[1], R2((WZB + HZB) / 2)]], "plaster");
HXC("dPipeC", "dHatchIn", 0.22, HC[0] - HH + 0.1, HC[0] + HH - 0.1, HC[1] - 1.1, -4.0, "sup");
HXC("dPipeH", "dHatchIn", 0.22, HC[0] - HH + 0.1, HC[0] + HH - 0.1, HC[1] + 1.1, -4.0, "ret");
VC("dConduit", "dHatchIn", 0.13, HC[1] - HH + 0.1, HC[1] + HH - 0.1, "cable", { x: HC[0] - 1.2, z: -4.6 });
BOX("dJbox", "dHatchIn", HC[0] + 0.6, HC[0] + 1.5, HC[1] - 0.5, HC[1] + 0.4, HZB, HZB + 0.4, "panel2");
// 蓋板（dLid）：方板、四顆螺絲、右側把手；鉸鏈在左緣，dLidOpen 繞直立軸往鏡頭打開
LAY("dLid", [4, 0.3, HC[0], -0.9]);
BOX("dLidP", "dLid", HC[0] - HH + 0.05, HC[0] + HH - 0.05, HC[1] - HH + 0.05, HC[1] + HH - 0.05, WZF, WZF + 0.15, "panel");
const LIDS = ["dLidP"];
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b], i) => { P({ id: `dLidS${i}`, layer: "dLid", shape: "cyl", size: [0.14, 0.06], pos: [R2(HC[0] + a * 1.6), R2(HC[1] + b * 1.6), R2(WZF + 0.18)], mat: "steel" }); LIDS.push(`dLidS${i}`); });
BOX("dLidHd", "dLid", HC[0] + 1.3, HC[0] + 1.5, HC[1] - 0.6, HC[1] + 0.6, WZF + 0.15, WZF + 0.3, "dark"); LIDS.push("dLidHd");
const LIDPV = [HC[0] - HH, HC[1], R2(WZF + 0.08)];
actions.dLidOpen = { type: "rotate", parts: LIDS, axis: [0, 1, 0], angle: -80, pivots: piv(LIDS, LIDPV) };
// 手電筒探桿（dProbe）：底座、立柱、水平桿、握把、燈頭；放在「伸出來」的位置，dProbeIn 往 −z 伸入孔內（約 3.2 單位，遠端轉軸＝近似直線）
const PRX = HC[0] + 0.5, PRY = HC[1], PTIP = 0.6;
LAY("dProbe", [1.4, 7, PRX, 3.8]);
const PROBE = [];
const pp = (o) => { P(o); PROBE.push(o.id); };
pp({ id: "dProbeBs", layer: "dProbe", shape: "box", size: [1.2, 0.12, 1.2], pos: [PRX, 0.06, 5.0], mat: "dark" });
pp({ id: "dProbePo", layer: "dProbe", shape: "cyl", size: [0.12, R2(PRY - 0.12)], rot: V, pos: [PRX, R2((PRY + 0.12) / 2), 5.0], mat: "steel2" });
pp({ id: "dProbeRod", layer: "dProbe", shape: "cyl", size: [0.12, 5.4], pos: [PRX, PRY, R2(PTIP + 0.5 + 2.7)], mat: "steel2" });
pp({ id: "dProbeGrip", layer: "dProbe", shape: "cyl", size: [0.2, 1.4], pos: [PRX, PRY, R2(PTIP + 0.5 + 5.4 + 0.7)], mat: "rubber" });
pp({ id: "dProbeHead", layer: "dProbe", shape: "cyl", size: [0.3, 0.5], pos: [PRX, PRY, R2(PTIP + 0.25)], mat: "cab" });
pp({ id: "dProbeLens", layer: "dProbe", shape: "cyl", size: [0.24, 0.04], pos: [PRX, PRY, R2(PTIP - 0.02)], mat: "lampW" });
// 光束（dBeam，伸入後才顯示）：燈頭往孔內的光錐，跟探桿一起動
LAY("dBeam", [2.6, 2.6, PRX, -1.3]);
pp({ id: "dBeamC", layer: "dBeam", shape: "cone", size: [0.22, 1.25, 2.6], pos: [PRX, PRY, R2(PTIP - 0.04 - 1.3)], mat: "beam" });
const INDZ = -3.2, RPV = 40;   // 伸入 3.2：轉軸在右方 40 處，轉 asin(3.2/40)
actions.dProbeIn = { type: "rotate", parts: PROBE, axis: [0, 1, 0], angle: R2(-Math.asin(-INDZ / RPV) / D2R), pivots: piv(PROBE, [PRX + RPV, PRY, 3.0]) };
actions.dProbeLight = { type: "pulse", parts: ["dProbeLens", "dBeamC"], color: "beamC", glow: 1.2, freq: 0.02, halo: 1.2, steady: true };
// 右半：晶片（俯視）：基板、晶粒、銲墊環、細格線、一般電路區塊；黃色測試電路（方塊鏈＋一圈引出點）→ 虛線 → 探測點
const KC = [DX + 7, 0], KS = 5.5, KD = 4.4, KT = 0.75;
LAY("dChip", [11, 11, KC[0], KC[1]]);
BOX("dChipSub", "dChip", KC[0] - KS, KC[0] + KS, 0, 0.3, KC[1] - KS, KC[1] + KS, "sm");
BOX("dChipDie", "dChip", KC[0] - KD, KC[0] + KD, 0.3, KT, KC[1] - KD, KC[1] + KD, "dieTop");
PA("dChipPad", "dChip", "box", [0.36, 0.04, 0.36], ringPts(KC[0], KC[1], KD - 0.45, 10, KT + 0.02, 0), "padAu");
GRID("dChipG", "dChip", KC[0], KC[1], KD - 1.0, 0.8, KT + 0.01, "gridL", 0.02);
[[-2.0, -1.8, 2.2, 1.8, "brA"], [1.5, -2.2, 2.0, 1.2, "brB"], [-2.2, 1.6, 1.6, 1.6, "legoP"], [-0.2, 0.0, 1.2, 1.0, "brB"]].forEach(([x, z, w, d, m], i) => {
  BOX(`dChipK${i}`, "dChip", KC[0] + x - w / 2, KC[0] + x + w / 2, KT, KT + 0.5, KC[1] + z - d / 2, KC[1] + z + d / 2, m);
  BOX(`dChipKc${i}`, "dChip", KC[0] + x - w / 2 + 0.12, KC[0] + x + w / 2 - 0.12, KT + 0.5, KT + 0.55, KC[1] + z - d / 2 + 0.12, KC[1] + z + d / 2 - 0.12, "hRoof");
});
const TC = [KC[0] + 2.0, KC[1] + 2.2], TH = 1.5;   // 測試電路區塊中心（晶粒右前角）
LAY("dTest", [3.2, 3.2, TC[0], TC[1]]);
const CH = [[-0.8, -0.45], [0, -0.45], [0.8, -0.45], [0.8, 0.45], [0, 0.45], [-0.8, 0.45]];
PA("dTestQ", "dTest", "box", [0.45, 0.4, 0.45], CH.map(([x, z]) => [TC[0] + x, KT + 0.2, TC[1] + z]), "test");
SEGS("dTestL", "dTest", segsOf(CH), TC[0], TC[1], KT + 0.1, 0.12, 0.06, "test");
PA("dTestRp", "dTest", "box", [0.26, 0.05, 0.26], ringPts(TC[0], TC[1], 1.25, 3, KT + 0.03, 0), "padAu");
OUTLINE("dTestFr", "dTest", TC[0] - TH, TC[0] + TH, TC[1] - TH, TC[1] + TH, KT + 0.03, 0.05, "warnY");
actions.dTestGlow = { type: "pulse", parts: ["dTestQ"], color: "testC", glow: 0.9, freq: 0.5, halo: 0 };
// 引出線：晶粒邊到探測台一條細帶（離開晶粒後由小墊塊撐著）＋發光虛線
const PZ0 = TC[1] + TH, PZ1 = 8.2, PDX = TC[0];
LAY("dLead", [0.6, R2(PZ1 - PZ0), PDX, R2((PZ0 + PZ1) / 2)]);
BOX("dLeadR", "dLead", PDX - 0.25, PDX + 0.25, KT - 0.04, KT, KC[1] + KD, PZ1 - 0.8, "dark");
PA("dLeadSp", "dLead", "box", [0.4, KT - 0.04, 0.4], [[PDX, (KT - 0.04) / 2, 6.4]], "dark");
const dz = []; for (let z = PZ0 + 0.1; z + 0.45 <= PZ1 - 0.8; z += 0.75) dz.push([PDX, KT + 0.04, R2(z + 0.225)]);
PA("dLeadD", "dLead", "box", [0.14, 0.06, 0.45], dz, "dash");
actions.dTapSig = { type: "flow", layer: "dLead", path: [[PDX, KT + 0.12, PZ0 + 0.1], [PDX, KT + 0.12, PZ1 - 0.9]], n: 3, size: 0.24, shape: "dot", rate: 0.4, color: "testC", track: false };
// 探測點：台座、金墊；探針（dTapNeedle：立柱、橫臂、針）、燈（dTapOk）
LAY("dTap", [1.8, 1.8, PDX, PZ1]);
BOX("dTapPd", "dTap", PDX - 0.8, PDX + 0.8, 0, KT, PZ1 - 0.8, PZ1 + 0.8, "plate");
BOX("dTapAu", "dTap", PDX - 0.35, PDX + 0.35, KT, KT + 0.04, PZ1 - 0.35, PZ1 + 0.35, "padAu");
LAY("dTapNeedle", [3.2, 1, PDX + 1.2, PZ1]);
BOX("dTapNP", "dTapNeedle", PDX + 2.3, PDX + 2.6, 0, 3.6, PZ1 - 0.15, PZ1 + 0.15, "steel2");
BOX("dTapNA", "dTapNeedle", PDX - 0.3, PDX + 2.6, 3.6, 3.85, PZ1 - 0.15, PZ1 + 0.15, "steel2");
BOX("dTapNH", "dTapNeedle", PDX - 0.25, PDX + 0.25, 2.9, 3.6, PZ1 - 0.25, PZ1 + 0.25, "dark");
VC("dTapNN", "dTapNeedle", 0.06, KT + 0.04, 2.9, "needle", { x: PDX, z: PZ1 });
LAY("dTapOk", [0.8, 0.8, PDX + 2.45, PZ1]);
SPH("dTapOkL", "dTapOk", 0.3, PDX + 2.45, 3.85 + 0.3, PZ1, "okLamp");
actions.dTapOkGlow = { type: "pulse", parts: ["dTapOkL"], color: "okC", glow: 1.4, freq: 0.02, halo: 1.4, steady: true };
info.D = { X: DX, WALL: [WX0, WX1, WT], HATCH: { c: HC, half: HH, zFront: WZF, back: HZB }, LID_PIVOT: LIDPV, PROBE: { x: PRX, y: PRY, tipOut: PTIP, tipIn: R2(PTIP + INDZ) },
  CHIP: { c: KC, sub: KS, die: KD, top: KT }, TEST: TC, TAP: [PDX, KT, PZ1], CAM: cam(DX - 0.3, 3.5, 0, 64, 42), CAM_WALL: cam(DX - 7.5, 4.5, 0, 62, 32), CAM_CHIP: cam(KC[0], 1.0, 2.0, 62, 52) };

// ═════ 站 f：s5 先後（x 240）：流程路線條＋四個色塊站；黃色測試電路小方塊在三個位置（同樣視覺權重）═════
FLOOR("f", FX);
LAY("fRoute", [26, 2.4, FX, 0]);
BOX("fRouteB", "fRoute", FX - 13, FX + 13, 0, 0.3, -1.2, 1.2, "road");
PA("fRouteE", "fRoute", "box", [26, 0.06, 0.12], [[FX, 0.33, -1.1], [FX, 0.33, 1.1]], "steel2");
actions.fFlow = { type: "flow", layer: "fRoute", path: [[FX - 12.6, 0.4, 0], [FX + 12.6, 0.4, 0]], n: 10, size: 0.36, shape: "arrow", rate: 0.08, color: "dashC", track: false };
const FST = [-10.5, -3.5, 3.5, 10.5].map((d) => FX + d), PLH = 1.2, FTOP = ["frp", "brB", "okLamp", "kraft"];
FST.forEach((x, i) => {
  const L = `fSt${i}`; LAY(L, [3.0, 3.0, x, 0]);
  BOX(`${L}P`, L, x - 1.5, x + 1.5, 0.3, PLH, -1.5, 1.5, "panel");
  BOX(`${L}T`, L, x - 1.55, x + 1.55, PLH, PLH + 0.15, -1.55, 1.55, FTOP[i]);
});
{ const x = FST[0]; [0, 1, 2].forEach((k) => BOX(`fSt0S${k}`, "fSt0", x - 1.0 + k * 0.08, x + 1.0 + k * 0.08, PLH + 0.15 + k * 0.08, PLH + 0.2 + k * 0.08, -1.2 - k * 0.05, 1.2 - k * 0.05, "bpPaper"));
  PA("fSt0L", "fSt0", "box", [1.4, 0.02, 0.1], [-0.6, -0.2, 0.2, 0.6].map((z) => [x + 0.06, PLH + 0.42, z]), "bpInk"); }
{ const x = FST[1]; BOX("fSt1D", "fSt1", x - 1.1, x + 1.1, PLH + 0.15, PLH + 0.4, -1.1, 1.1, "die2");
  SEGS("fSt1W", "fSt1", [[-0.8, -0.5, 0.8, -0.5], [-0.8, 0.5, 0.2, 0.5], [0.2, 0.5, 0.2, -0.5], [-0.4, -0.9, -0.4, 0.9]], x, 0, PLH + 0.4, 0.14, 0.05, "cuB"); }
{ const x = FST[2]; BOX("fSt2Pp", "fSt2", x - 1.0, x + 1.0, PLH + 0.15, PLH + 0.2, -1.3, 1.3, "sheet");
  PA("fSt2K", "fSt2", "box", [0.5, 0.05, 0.5], [-0.75, 0, 0.75].map((z) => [x - 0.5, PLH + 0.23, z]), "tick");
  PA("fSt2Ln", "fSt2", "box", [0.9, 0.03, 0.12], [-0.75, 0, 0.75].map((z) => [x + 0.35, PLH + 0.22, z]), "sheetLine"); }
{ const x = FST[3]; BOX("fSt3B", "fSt3", x - 1.0, x + 1.0, PLH + 0.15, PLH + 1.35, -0.9, 0.9, "box");
  BOX("fSt3T", "fSt3", x - 0.2, x + 0.2, PLH + 1.35, PLH + 1.38, -0.92, 0.92, "tape"); BOX("fSt3T2", "fSt3", x - 0.2, x + 0.2, PLH + 0.15, PLH + 1.35, 0.9, 0.92, "tape"); }
// 測試電路小方塊（三個位置一模一樣）：黃色底盤＋三顆小方塊相連＋往下的虛線＋路線上的落點環
const FTX = [FX - 7, FX, FX + 7], FTY = 4.6;
FTX.forEach((x, i) => {
  const L = `fTest${i}`; LAY(L, [2.4, 1.6, x, 0]);
  BOX(`${L}B`, L, x - 1.2, x + 1.2, FTY, FTY + 0.35, -0.8, 0.8, "test");
  PA(`${L}Q`, L, "box", [0.45, 0.45, 0.45], [-0.7, 0, 0.7].map((d) => [x + d, FTY + 0.575, 0]), "test");
  BOX(`${L}L`, L, x - 0.7, x + 0.7, FTY + 0.4, FTY + 0.5, -0.06, 0.06, "dark");
  PA(`${L}D`, L, "box", [0.1, 0.4, 0.1], Array.from({ length: 5 }, (_, k) => [x, R2(FTY - 0.45 - k * 0.75), 0]), "dash");
  P({ id: `${L}R`, layer: L, shape: "tube", size: [0.9, 0.75, 0.04], rot: V, pos: [x, 0.33, 0], mat: "dash" });
  actions[`${L}Glow`] = { type: "pulse", parts: [`${L}B`, `${L}Q`], color: "testC", glow: 0.9, freq: 0.02, halo: 0.8, steady: true };
});
info.F = { X: FX, STATIONS: FST, ORDER: ["藍圖", "電路圖", "驗收", "交件"], TEST_X: FTX, TEST_Y: FTY, CAM: cam(FX, 2.5, 0, 64, 34) };

// ═════ 站 e：s6 收尾（x 300）：四格驗收單全綠＋簽名章；檔案沿滑道飛到晶圓廠 ═════
FLOOR("e", EX);
const EFX = EX - 10, EFS = 1.1, EFH = 7.4, EFY = R2(0.6 + (EFH * EFS) / 2);
LAY("eForm", [5.8, 0.8, EFX, -2.1]);
const EF = FORM("eForm", "eForm", EFX, EFY, -2.0, EFS, 4, EFH);
PA("eFormLeg", "eForm", "box", [0.3, EF.yb, 0.3], [[EFX - 2.2, EF.yb / 2, -2.1], [EFX + 2.2, EF.yb / 2, -2.1]], "steel2");
PA("eFormFt", "eForm", "box", [0.5, 0.08, 1.4], [[EFX - 2.2, 0.04, -2.1], [EFX + 2.2, 0.04, -2.1]], "dark");
BOX("eFormSig", "eForm", EFX - 2.2, EFX + 0.5, EF.yb + 0.85, EF.yb + 0.97, -1.96, -1.94, "sheetLine");
const ETK = [];
EF.ys.forEach((y, i) => { LAY(`eTick${i}`, [1.4, 0.3, EF.fx, -1.9]); ETK.push(...TICK(`eTick${i}`, `eTick${i}`, EF.fx, y, EF.zf, EFS)); });
LAY("eFormOk", [5.8, 0.3, EFX, -1.9]);
P({ id: "eFormOkR", layer: "eFormOk", shape: "ring", size: [R2(EF.W + 0.3), R2(EF.H + 0.3), 0.06], wall: 0.16, r: 0.2, pos: [EFX, EFY, -1.93], mat: "okGlow" });
const ESX = R2(EFX + 1.4), ESY = R2(EF.yb + 1.0);
LAY("eSeal", [1.6, 0.3, ESX, -1.9]); SEAL("eSeal", "eSeal", ESX, ESY, EF.zf, 0.7);
actions.eTickGlow = { type: "pulse", parts: ETK, color: "okC2", glow: 1.0, freq: 0.02, halo: 0, steady: true };
actions.eFormOkGlow = { type: "pulse", parts: ["eFormOkR"], color: "okC2", glow: 1.2, freq: 0.02, halo: 0, steady: true };
// 發射台、檔案（牛皮夾＋三張紙＋晶片圖示）；eFileFly 沿拱形飛到碼頭（hold，停在那裡）
const FL0 = EX - 5.0, FLY = 1.0, FLZ = 1.0, FDX = 10.2;
LAY("ePad", [2.2, 2.6, FL0, FLZ]);
BOX("ePadB", "ePad", FL0 - 1.1, FL0 + 1.1, 0, FLY, FLZ - 1.3, FLZ + 1.3, "plate");
LAY("eFile", [2.0, 2.6, FL0, FLZ]);
const FILE = [];
const fb = (id, x0, x1, y0, y1, z0, z1, m) => { BOX(id, "eFile", x0, x1, y0, y1, z0, z1, m); FILE.push(id); };
fb("eFileK", FL0 - 1.0, FL0 + 1.0, FLY, FLY + 0.05, FLZ - 1.3, FLZ + 1.3, "kraft");
[0, 1, 2].forEach((k) => fb(`eFileS${k}`, FL0 - 0.9 + k * 0.05, FL0 + 0.9 + k * 0.05, FLY + 0.05 + k * 0.05, FLY + 0.09 + k * 0.05, FLZ - 1.2 - k * 0.04, FLZ + 1.2 - k * 0.04, "sheet"));
fb("eFileDie", FL0 - 0.45, FL0 + 0.45, FLY + 0.2, FLY + 0.26, FLZ - 0.45, FLZ + 0.45, "die2");
[[0, -0.55, 1.1, 0.1], [0, 0.55, 1.1, 0.1], [-0.55, 0, 0.1, 1.1], [0.55, 0, 0.1, 1.1]].forEach(([x, z, w, d], i) => fb(`eFilePin${i}`, FL0 + x - w / 2, FL0 + x + w / 2, FLY + 0.2, FLY + 0.23, FLZ + z - d / 2, FLZ + z + d / 2, "padAu"));
actions.eFileFly = SLIDE(FILE, FL0, FLY, FDX, 13);
// 滑道（滾輪床、兩側欄、腳）與碼頭
const CH0 = FL0 + 1.1, CH1 = EX + 4.0;
LAY("eChute", [R2(CH1 - CH0), 2.8, R2((CH0 + CH1) / 2), FLZ]);
const rl = []; for (let x = CH0 + 0.35; x <= CH1 - 0.1; x += 0.6) rl.push([R2(x), 0.82, FLZ]);
PA("eChuteR", "eChute", "cyl", [0.18, 2.4], rl, "roller");
PA("eChuteS", "eChute", "box", [R2(CH1 - CH0), 0.35, 0.15], [[R2((CH0 + CH1) / 2), 0.875, FLZ - 1.3], [R2((CH0 + CH1) / 2), 0.875, FLZ + 1.3]], "steel2");
PA("eChuteLg", "eChute", "box", [0.25, 0.7, 0.25], [CH0 + 0.5, (CH0 + CH1) / 2, CH1 - 0.5].flatMap((x) => [[R2(x), 0.35, FLZ - 1.3], [R2(x), 0.35, FLZ + 1.3]]), "dark");
actions.eChuteFlow = { type: "flow", layer: "eChute", path: [[CH0 + 0.3, 1.1, FLZ], [CH1 - 0.3, 1.1, FLZ]], n: 5, size: 0.3, shape: "arrow", rate: 0.25, color: "dashC", track: false };
BOX("eDock", "eChute", CH1, EX + 6.4, 0, FLY, FLZ - 1.3, FLZ + 1.3, "conc");
// 晶圓廠輪廓（純幾何）：主廠房、屋頂邊、後方辦公棟、屋頂機組、煙囪、正面窗帶、左側捲門
const FB0 = EX + 6.6, FB1 = EX + 13.0, FBZ0 = -5, FBZ1 = 2.5, FBH = 5;
LAY("eFab", [6.6, 7.5, R2((FB0 + FB1) / 2), -1.25]);
BOX("eFabM", "eFab", FB0, FB1, 0, FBH, FBZ0, FBZ1, "fab");
BOX("eFabRf", "eFab", FB0 - 0.1, FB1 + 0.1, FBH, FBH + 0.25, FBZ0 - 0.1, FBZ1 + 0.1, "roof");
BOX("eFabOf", "eFab", FB1 - 2.8, FB1, FBH + 0.25, FBH + 2.6, FBZ0, FBZ0 + 3.6, "tower");
PA("eFabUnit", "eFab", "box", [1.4, 0.7, 1.2], [[FB0 + 1.2, FBH + 0.6, 0.6], [FB0 + 3.0, FBH + 0.6, 0.6]], "steel2");
const CHX = FB0 + 1.8, CHZ = -3.4;
VC("eFabCh", "eFab", 0.55, FBH + 0.25, 10.5, "ss", { x: CHX, z: CHZ });
PA("eFabChB", "eFab", "tube", [0.6, 0.5, 0.25], [[CHX, 9.6, CHZ], [CHX, 10.2, CHZ]], "stamp", { rot: V });
const WINP = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) WINP.push([R2(FB0 + 0.9 + c * 1.15), R2(1.6 + r * 1.7), FBZ1 + 0.02]);
PA("eFabWin", "eFab", "box", [0.95, 0.9, 0.04], WINP, "glassB");
BOX("eFabDoor", "eFab", FB0 - 0.08, FB0, 0, 2.4, FLZ - 1.1, FLZ + 1.1, "dark");
PA("eFabDoorL", "eFab", "box", [0.03, 0.05, 2.1], [0.5, 1.0, 1.5, 2.0].map((y) => [FB0 - 0.1, y, FLZ]), "steel");
LAY("eFabLit", [5.8, 0.3, R2((FB0 + FB1) / 2), FBZ1]);
PA("eFabLitW", "eFabLit", "box", [0.95, 0.9, 0.04], WINP.map(([x, y, z]) => [x, y, R2(z + 0.03)]), "fabWin");
actions.eFabGlow = { type: "pulse", parts: ["eFabLitW"], color: "fabWinC", glow: 1.0, freq: 0.02, halo: 0, steady: true };
actions.eSmoke = { type: "flow", layer: "eFab", path: [[CHX, 10.7, CHZ], [CHX + 0.6, 12.2, CHZ]], n: 4, size: 0.45, shape: "dot", rate: 0.2, color: "plumeC", track: false, free: true };
info.E = { X: EX, FORM: { x: EFX, fx: EF.fx, ys: EF.ys, z: EF.zf, top: R2(EF.yt) }, SEAL: [ESX, ESY], FILE: { from: [FL0, FLY, FLZ], to: [FL0 + FDX, FLY, FLZ], arcTop: R2(Math.hypot(13, FDX / 2) - 13) },
  CHUTE: [CH0, CH1], FAB: { x: [FB0, FB1], z: [FBZ0, FBZ1], h: FBH, chimney: [CHX, 10.5, CHZ] }, CAM: cam(EX, 3.5, 0, 66, 34) };

// ═════ IC-7 材質與三個新站：g 光罩（x 420）、h 花錢（x 360）、i 拼團（x 480）═════
Object.assign(palette, { tpA: "#2F6FD6", tpB: "#E8B21A", tpC: "#D9484D", tpD: "#1FA39A", tpE: "#8B7CFF", tpF: "#FF7A45", maskG: "#CFE6F7", coinC: "#E8B73A", ghostC: "#7FB2FF" });
Object.assign(materials, {
  tpA: M("std", "tpA", { rough: 0.4, metal: 0.1 }), tpB: M("std", "tpB", { rough: 0.4, metal: 0.1 }), tpC: M("std", "tpC", { rough: 0.4, metal: 0.1 }),
  tpD: M("std", "tpD", { rough: 0.4, metal: 0.1 }), tpE: M("std", "tpE", { rough: 0.4, metal: 0.1 }), tpF: M("std", "tpF", { rough: 0.4, metal: 0.1 }),
  maskG: M("phys", "maskG", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.35, env: 0.7 }), coin: M("std", "coinC", { rough: 0.25, metal: 0.85, env: 0.8 }),
  ghost: glowM("ghostC", 0.5, 1.0),
});
const QH = 360, QG = 420, QI = 480, TPM = ["tpA", "tpB", "tpC", "tpD", "tpE", "tpF"];
const COIN = (id, L, x, z, n, r = 1.0) => { for (let k = 0; k < n; k++) VC(`${id}_${k}`, L, r, R2(0.02 + k * 0.34), R2(0.02 + k * 0.34 + 0.3), "coin", { x, z }); };
// 站 h：空的晶片位置（虛線＋淡光暈＝還沒出生）、左邊五疊金幣由低到高
FLOOR("h", QH);
LAY("hGhost", [10, 10, QH + 7, 0]);
DASHRECT("hDash", "hGhost", QH + 3, QH + 11, -4, 4, 0.05, 0.2, 0.8, 0.4, "roadZ");
BOX("hGhostB", "hGhost", QH + 3, QH + 11, 0.02, 1.4, -4, 4, "ghost");
for (let i = 0; i < 5; i++) { LAY(`hCoin${i}`, [2.6, 2.6, QH - 13 + i * 3.2, 0]); COIN(`hCn${i}`, `hCoin${i}`, QH - 13 + i * 3.2, 0, 3 + i * 2, 1.15); }
info.H = { X: QH, GHOST: [QH + 7, 0], COIN: [QH - 13, QH + 0], CAM: cam(QH - 2, 3.2, 0, 62, 34) };
// 站 g：六片光罩（一層一片）、依序疊放在托盤上；gTray 是「一整套」的托盤
FLOOR("g", QG);
LAY("gTray", [14, 6, QG, -3]);
BOX("gTrayB", "gTray", QG - 6, QG + 9, 0, 0.5, -10, 3, "steel2");
BOX("gTrayF", "gTray", QG - 6, QG + 9, 0.5, 1.1, 2.3, 3, "dark");
BOX("gTrayR", "gTray", QG - 6, QG + 9, 0.5, 2.2, -10, -9.4, "dark");
for (let i = 0; i < 6; i++) {
  const L = `gP${i}`, x0 = QG - 4.4 + i * 2.1, z0 = 1.6 - i * 1.9, y0 = 1.1 + i * 0.25;
  LAY(L, [8, 8, x0 + 3.5, z0]);
  BOX(`${L}Fr`, L, x0, x0 + 7, y0, y0 + 7, z0 - 0.15, z0 + 0.15, "steel2");
  BOX(`${L}Gl`, L, x0 + 0.35, x0 + 6.65, y0 + 0.35, y0 + 6.65, z0 - 0.17, z0 + 0.17, "maskG");
  const bars = []; for (let b = 0; b < 4; b++) { const bx = x0 + 0.8 + rnd() * 3.4, by = y0 + 0.8 + rnd() * 4.2, bw = 1 + rnd() * 1.6, bh = 0.35 + rnd() * 0.5; bars.push([R2(bx), R2(by), R2(bw), R2(bh)]); }
  bars.forEach(([bx, by, bw, bh], b) => BOX(`${L}B${b}`, L, bx, bx + bw, by, by + bh, z0 + 0.1, z0 + 0.2, TPM[i]));
  BOX(`${L}V`, L, x0 + 5.2, x0 + 5.6, y0 + 0.8, y0 + 5.8, z0 + 0.1, z0 + 0.2, TPM[i]);
}
info.G = { X: QG, TRAY: [QG + 1.5, -3], CAM: cam(QG + 3, 4.6, 0, 62, 28) };
// 站 i：一片大光罩、四家各佔一塊（四色）；左邊一疊高金幣（整套的錢）→ 四家各出一小疊
FLOOR("i", QI);
LAY("iPlate", [16, 10, QI + 3, -3]);
BOX("iPlateB", "iPlate", QI - 5, QI + 11, 1.2, 10.2, -3.15, -2.85, "steel2");
BOX("iPlateG", "iPlate", QI - 4.5, QI + 10.5, 1.7, 9.7, -3.17, -2.83, "maskG");
PA("iPlatePost", "iPlate", "box", [0.5, 1.2, 0.5], [[QI - 3.5, 0.6, -3], [QI + 9.5, 0.6, -3]], "dark");
for (let k = 0; k < 4; k++) {
  const qx = QI - 4 + (k % 2) * 7.4, qy = 2.2 + Math.floor(k / 2) * 3.8;
  LAY(`iD${k}`, [6.8, 3.4, qx + 3.4, -3]);
  BOX(`iD${k}A`, `iD${k}`, qx, qx + 6.8, qy, qy + 3.4, -3.0, -2.7, TPM[k]);
  BOX(`iD${k}B`, `iD${k}`, qx + 0.5, qx + 2.3, qy + 0.5, qy + 2.9, -2.7, -2.62, "panel");
  BOX(`iD${k}C`, `iD${k}`, qx + 3.0, qx + 6.2, qy + 1.5, qy + 2.0, -2.7, -2.62, "panel");
}
LAY("iFull", [3.2, 8, QI - 9, 0]); COIN("iFl", "iFull", QI - 9, 1.2, 22, 1.5);
for (let k = 0; k < 4; k++) { const sx = QI - 2 + k * 4.2; LAY(`iSh${k}`, [3, 3, sx, 3.5]); COIN(`iShc${k}`, `iSh${k}`, sx, 3.5, 6, 0.95); }
info.I = { X: QI, PLATE: [QI + 3, -3], FULL: [QI - 9, 1.2], CAM: cam(QI - 1, 4.6, 0, 66, 28) };
Object.assign(anchors, {
  hGhost: A("hGhost", [QH + 7, 1.2, 0], 0, -110), hCoin4: A("hCoin4", [QH - 13 + 4 * 3.2, 3.6, 0], 0, -100),
  gP5: A("gP5", [QG - 4.4 + 5 * 2.1 + 3.5, 1.1 + 5 * 0.25 + 7.2, 1.6 - 5 * 1.9], 0, -90), gTray: A("gTray", [QG + 1.5, 0.3, 2.6], 0, 100),
  iPlate: A("iPlate", [QI + 3, 10.6, -3], 0, -90), iFull: A("iFull", [QI - 9, 9, 1.2], 0, -90), iShare: A("iSh1", [QI - 2 + 4.2, 2.6, 3.5], 0, 100),
});


// ═════ IC-8 站 j：測試板點亮（x 540）：板子＋晶片＋電源線＋四顆燈；螢幕上兩排結果（模擬 vs 實測，差一格）；改版回頭路；A0→A1→A2 階梯；過關門 ═════
const JX = 540;
Object.assign(palette, { dipC: "#2B5FD0" }); Object.assign(materials, { dipB: M("std", "dipC", { rough: 0.5, metal: 0.1 }) });
FLOOR("j", JX);
LAY("jBoard", [20, 12, JX, -1]);
BOX("jBoardB", "jBoard", JX - 10, JX + 10, 0.12, 0.5, -7, 5, "pcb");
BOX("jSock", "jBoard", JX - 2.4, JX + 2.4, 0.5, 0.8, -3.4, 1.4, "dark");
PA("jSockPin", "jBoard", "cyl", [0.12, 0.06], Array.from({ length: 25 }, (_, i) => [R2(JX - 1.8 + (i % 5) * 0.9), 0.81, R2(-2.8 + Math.floor(i / 5) * 0.9)]), "padAu");   // 插座彈簧針（晶片拿開才看得到）
// r4 必改 4（12-07）：彈簧針做成看得出單支的細針＋圓針頭；平常縮在插座裡（頂端 0.8 以下），s2 晶片抬起時整層上移 0.7（沒被壓的彈簧針會伸長）
LAY("jPogo", [5, 5, JX, -1]);
PA("jPogoBody", "jPogo", "cyl", [0.1, 0.6], Array.from({ length: 25 }, (_, i) => [R2(JX - 1.8 + (i % 5) * 0.9), 0.45, R2(-2.8 + Math.floor(i / 5) * 0.9)]), "chrome");
PA("jPogoTip", "jPogo", "sphere", [0.17], Array.from({ length: 25 }, (_, i) => [R2(JX - 1.8 + (i % 5) * 0.9), 0.72, R2(-2.8 + Math.floor(i / 5) * 0.9)]), "padAu");
PA("jBoardPad", "jBoard", "box", [0.6, 0.1, 0.6], Array.from({ length: 8 }, (_, i) => [R2(JX - 8.4 + i * 2.4), 0.55, 3.6]), "padAu");
PA("jHole", "jBoard", "cyl", [0.35, 0.6], [[-9.2, -6.2], [9.2, -6.2], [-9.2, 4.2], [9.2, 4.2]].map(([x, z]) => [R2(JX + x), 0.3, z]), "rubber");   // 固定孔
// 電源：粗銅走線，從電源接頭到插座
BOX("jBoardPwr", "jBoard", JX - 9.6, JX - 2.4, 0.5, 0.58, -1.4, -0.7, "cu");
// 下層：接地銅面（爆炸時往下分開）
LAY("jBoardBot", [20, 12, JX, -1]);
BOX("jBotGnd", "jBoardBot", JX - 9.8, JX + 9.8, 0, 0.12, -6.8, 4.8, "cu");
// 上層：訊號走線（8 條）、過孔、去耦電容、測試點、絲印、DIP 開關、除錯針座
LAY("jBoardTop", [20, 12, JX, -1]);
for (let i = 0; i < 8; i++) {
  const xs = R2(JX - 2.1 + (i % 8) * 0.6), xp = R2(JX - 8.4 + i * 2.4), zh = R2(1.7 + i * 0.12);
  BOX(`jTrV${i}`, "jBoardTop", xs - 0.07, xs + 0.07, 0.5, 0.56, 1.4, zh, "cu");
  BOX(`jTrH${i}`, "jBoardTop", Math.min(xs, xp) - 0.07, Math.max(xs, xp) + 0.07, 0.5, 0.56, zh - 0.07, zh + 0.07, "cu");
  BOX(`jTrP${i}`, "jBoardTop", xp - 0.07, xp + 0.07, 0.5, 0.56, zh, 3.6, "cu");
}
PA("jVia", "jBoardTop", "cyl", [0.2, 0.08], Array.from({ length: 8 }, (_, i) => [R2(JX - 8.4 + i * 2.4), 0.57, R2(1.7 + i * 0.12)]), "steel2");   // 過孔：銅環貫穿上下層
PA("jDec", "jBoardTop", "box", [0.9, 0.5, 0.5], [[-3.3, -3.0], [3.3, -3.0], [-3.3, 0.9], [3.3, 0.9], [-1.2, -3.9], [1.2, -3.9], [-3.9, -1], [3.9, -1]].map(([x, z]) => [R2(JX + x), 0.75, z]), "cap");   // 去耦電容靠近晶片電源腳
PA("jTp", "jBoardTop", "cyl", [0.35, 0.14], [-6, -2, 2, 6].map((x) => [R2(JX + x), 0.57, -5.8]), "padAu");   // 測試點（探棒停靠）
for (const x of [-6, -2, 2, 6]) BOX(`jTpTr${x}`, "jBoardTop", JX + x - 0.07, JX + x + 0.07, 0.5, 0.56, -5.8, -3.4, "cu");
BOX("jDipB", "jBoardTop", JX - 9, JX - 5, 0.5, 1.0, -6, -4.6, "dipB");   // DIP 開關
PA("jDipS", "jBoardTop", "box", [0.5, 0.2, 0.6], Array.from({ length: 4 }, (_, i) => [R2(JX - 8.2 + i * 1.0), 1.05, R2(i % 2 ? -5.1 : -5.5)]), "silk");
PA("jHdr", "jBoardTop", "cyl", [0.12, 0.7], Array.from({ length: 10 }, (_, i) => [R2(JX + 6 + (i % 5) * 0.7), 0.85, R2(-5.9 + Math.floor(i / 5) * 0.7)]), "padAu");   // 除錯針座
OUTLINE("jSilk", "jBoardTop", JX - 3.0, JX + 3.0, -4.0, 1.9, 0.52, 0.06, "silk");   // 絲印外框
BOX("jSilkP1", "jBoardTop", JX - 3.0, JX - 2.5, 0.52, 0.58, 1.9, 2.4, "silk");   // 一號腳三角記號
LAY("jSockLid", [5, 5, JX, -1]);
BOX("jSlA", "jSockLid", JX - 2.6, JX + 2.6, 0.8, 1.0, -3.7, -3.4, "steel2");
BOX("jSlB", "jSockLid", JX - 2.6, JX + 2.6, 0.8, 1.0, 1.4, 1.7, "steel2");
BOX("jSlC", "jSockLid", JX - 2.6, JX - 2.4, 0.8, 1.0, -3.4, 1.4, "steel2");
BOX("jSlD", "jSockLid", JX + 2.4, JX + 2.6, 0.8, 1.0, -3.4, 1.4, "steel2");
LAY("jChip", [4, 4, JX, -1]);
CHIP("jCh", "jChip", JX, 0.8, -1, 4, 4);
// ── 本集新增材質（第五棒）──
Object.assign(palette, { supC: "#3C4A63", cabRC: "#D0382A", cabKC: "#1E2430", dispC: "#1FA060", resC: "#C9A27A", ledD: "#1B4D33", gridC: "#2D5A44", ch1C: "#F2C230", ch2C: "#3DDC84", trigC: "#FF8A3D", beltC: "#4B5568", pcbDk: "#1E5C3A" });
Object.assign(materials, {
  supBody: M("std", "supC", { rough: 0.55, metal: 0.2 }), cabR: M("std", "cabRC", { rough: 0.5, metal: 0.05 }), cabK: M("std", "cabKC", { rough: 0.5, metal: 0.05 }),
  dispG: M("std", "dispC", { emissive: "dispC", ei: 0.7, rough: 0.4, metal: 0 }), resB: M("std", "resC", { rough: 0.6, metal: 0 }), ledDim: M("std", "ledD", { rough: 0.4, metal: 0 }),
  gridL: M("std", "gridC", { rough: 0.8, metal: 0 }), ch1Y: M("std", "ch1C", { emissive: "ch1C", ei: 0.8, rough: 0.5, metal: 0 }), ch2G: M("std", "ch2C", { emissive: "ch2C", ei: 0.8, rough: 0.5, metal: 0 }),
  trigO: M("std", "trigC", { emissive: "trigC", ei: 0.8, rough: 0.5, metal: 0 }), belt: M("std", "beltC", { rough: 0.7, metal: 0.1 }),
});
// 電源供應器（桌上型可調）：機身、前面板、電壓／電流顯示窗、電壓旋鈕、限流旋鈕、紅黑兩個接線柱；紅黑兩條線接到測試板
LAY("jPow", [22, 8, JX - 18, 1]);
BOX("jSup", "jPow", JX - 25, JX - 15.5, 0.2, 6.4, -5.4, 0.6, "supBody");
BOX("jSupFrame", "jPow", JX - 25.1, JX - 15.4, 0.1, 6.5, 0.55, 0.62, "steel2");
ZC("jSupLedR", "jPow", 0.2, 0.75, 1.0, JX - 16.6, 0.9, "lampR"); ZC("jSupLedG", "jPow", 0.2, 0.75, 1.0, JX - 24.0, 0.9, "lampG");
for (let i = 0; i < 8; i++) { P({ id: `jKnTickV${i}`, layer: "jPow", shape: "box", size: [0.08, 0.5, 0.05], rot: [0, 0, i * 45], pos: [R2(JX - 22.5 + Math.sin(i * 0.785) * 0.95), R2(2.6 + Math.cos(i * 0.785) * 0.95), 0.78], mat: "steel2" }); }
BOX("jSupFace", "jPow", JX - 24.8, JX - 15.7, 0.4, 6.2, 0.6, 0.75, "dark");
BOX("jSupDispV", "jPow", JX - 24.0, JX - 20.6, 4.0, 5.6, 0.75, 0.85, "dispG");
BOX("jSupDispI", "jPow", JX - 20.0, JX - 16.6, 4.0, 5.6, 0.75, 0.85, "dispG");
ZC("jKnobV", "jPow", 0.6, 0.75, 1.35, JX - 22.5, 2.6, "steel2");
ZC("jKnobI", "jPow", 0.6, 0.75, 1.35, JX - 18.0, 2.6, "steel2");
BOX("jKnobVm", "jPow", JX - 22.6, JX - 22.4, 2.6, 3.4, 1.35, 1.42, "cabR");
BOX("jKnobIm", "jPow", JX - 18.1, JX - 17.9, 2.6, 3.4, 1.35, 1.42, "cabR");
ZC("jTermR", "jPow", 0.32, 0.75, 1.5, JX - 22.5, 1.2, "cabR");
ZC("jTermK", "jPow", 0.32, 0.75, 1.5, JX - 19.5, 1.2, "cabK");
BOX("jCabR1", "jPow", JX - 22.65, JX - 22.35, 1.05, 1.35, 1.5, 3.0, "cabR");
BOX("jCabR2", "jPow", JX - 22.65, JX - 11.0, 1.05, 1.35, 2.7, 3.0, "cabR");
BOX("jCabR3", "jPow", JX - 11.35, JX - 11.05, 1.05, 1.35, 0.4, 3.0, "cabR");
BOX("jCabK1", "jPow", JX - 19.65, JX - 19.35, 1.05, 1.35, 1.5, 4.5, "cabK");
BOX("jCabK2", "jPow", JX - 19.65, JX - 9.4, 1.05, 1.35, 4.2, 4.5, "cabK");
BOX("jCabK3", "jPow", JX - 9.7, JX - 9.4, 0.15, 1.35, 3.9, 4.5, "cabK");
BOX("jGndClip", "jPow", JX - 10.4, JX - 8.8, 0.0, 0.6, 3.7, 4.7, "steel2");
BOX("jJack", "jPow", JX - 12, JX - 9.6, 0.5, 2.4, -2.4, 0.4, "steel2");
// 電流封閉迴路：正極 → 紅線 → 插座 → 晶片 → 接地平面 → 夾子 → 黑線 → 負極
actions.jPowFlow = { type: "flow", layer: "jPow", path: [[JX - 22.5, 1.2, 1.5], [JX - 22.5, 1.2, 2.85], [JX - 11.2, 1.2, 2.85], [JX - 11.2, 1.2, -1.05], [JX - 9.6, 0.75, -1.05], [JX - 2.4, 0.75, -1.05]], n: 6, size: 0.34, shape: "dot", rate: 0.45, color: "powC", track: false };
actions.jRetFlowA = { type: "flow", layer: "jBoardBot", path: [[JX + 2.7, 0.75, -3.4], [JX + 2.7, 0.06, -3.4], [JX + 2.7, 0.06, 1.0], [JX - 9.6, 0.06, 4.1]], n: 5, size: 0.32, shape: "dot", rate: 0.45, color: "lampG", track: false };
actions.jRetFlowB = { type: "flow", layer: "jPow", path: [[JX - 9.6, 0.4, 4.1], [JX - 9.55, 1.2, 4.35], [JX - 19.5, 1.2, 4.35], [JX - 19.5, 1.2, 1.5]], n: 5, size: 0.32, shape: "dot", rate: 0.45, color: "lampG", track: false };
BOX("jGndPost", "jBoardBot", JX + 0.8, JX + 1.2, 0, 0.55, -3.6, -3.2, "cu");
actions.jDecFlowL = { type: "flow", layer: "jBoardTop", path: [[JX - 3.3, 0.95, -3.0], [JX - 2.6, 0.95, -2.4], [JX - 1.9, 0.9, -2.0]], n: 3, size: 0.26, shape: "dot", rate: 0.8, color: "powC", track: false };
actions.jDecFlowR = { type: "flow", layer: "jBoardTop", path: [[JX + 3.3, 0.95, -3.0], [JX + 2.6, 0.95, -2.4], [JX + 1.9, 0.9, -2.0]], n: 3, size: 0.26, shape: "dot", rate: 0.8, color: "powC", track: false };
// 四顆 LED：每顆「電阻＋LED」串聯（限流電阻在電源側、LED 在後）；亮暗兩組輪流（A：0、2；B：1、3）
LAY("jLedOff", [18, 2, JX, 3.4]);
LAY("jLedOnA", [18, 2, JX, 3.4]);
LAY("jLedOnB", [18, 2, JX, 3.4]);
for (let i = 0; i < 4; i++) {
  const lx = JX - 6 + i * 4;
  BOX(`jRs${i}`, "jLedOff", lx - 1.5, lx - 0.3, 0.5, 0.95, 3.0, 3.5, "resB");
  BOX(`jRsB${i}a`, "jLedOff", lx - 1.2, lx - 1.05, 0.95, 0.99, 3.0, 3.5, "cabR");
  BOX(`jRsB${i}b`, "jLedOff", lx - 0.85, lx - 0.7, 0.95, 0.99, 3.0, 3.5, "cabK");
  BOX(`jRsT${i}`, "jLedOff", lx - 0.3, lx + 0.1, 0.5, 0.56, 3.2, 3.3, "cu");
  VC(`jLf${i}`, "jLedOff", 0.62, 0.5, 1.0, "lampOff", { x: lx + 0.7, z: 3.25 });
  SPH(`jLfd${i}`, "jLedOff", 0.62, lx + 0.7, 1.0, 3.25, "lampOff");
  VC(`jLn${i}`, i % 2 ? "jLedOnB" : "jLedOnA", 0.62, 0.5, 1.0, "lampG", { x: lx + 0.7, z: 3.25 });
  SPH(`jLd${i}`, i % 2 ? "jLedOnB" : "jLedOnA", 0.62, lx + 0.7, 1.0, 3.25, "lampG");
}
actions.jSigFlow = { type: "flow", layer: "jBoardTop", path: [[JX - 2.1, 0.65, 1.4], [JX - 2.1, 0.65, 1.7], [JX - 8.4, 0.65, 1.7], [JX - 8.4, 0.65, 3.6]], n: 3, size: 0.3, shape: "dot", rate: 0.3, color: "powC", track: false };
// 示波器：螢幕 10 格×8 格格線、CH1 黃／CH2 綠標記、觸發位準與箭頭；兩條波形同一條時間軸（上：模擬、下：實測）
LAY("jScreen", [22, 14, JX, -9]);
BOX("jScr", "jScreen", JX - 10.6, JX + 10.6, 3.2, 12.6, -10.6, -9.8, "dark");
BOX("jScrIn", "jScreen", JX - 9.5, JX + 9.5, 3.7, 11.9, -9.8, -9.7, "panel");
BOX("jScrBase", "jScreen", JX - 10.6, JX + 10.6, 0.1, 3.2, -11.6, -8.6, "supBody");
for (let i = 0; i < 6; i++) ZC(`jScrKn${i}`, "jScreen", 0.42, -8.6, -8.15, R2(JX - 8 + i * 2.4), 1.8, "steel2");
ZC("jScrBnc1", "jScreen", 0.38, -8.6, -8.2, R2(JX + 7.2), 1.8, "ch1Y"); ZC("jScrBnc2", "jScreen", 0.38, -8.6, -8.2, R2(JX + 8.9), 1.8, "ch2G");
for (let i = 0; i <= 10; i++) { const gx = R2(JX - 9.5 + i * 1.9); BOX(`jGv${i}`, "jScreen", gx - 0.02, gx + 0.02, 3.7, 11.9, -9.7, -9.66, "gridL"); }
for (let j = 0; j <= 8; j++) { const gy = R2(3.7 + j * 1.025); BOX(`jGh${j}`, "jScreen", JX - 9.5, JX + 9.5, gy - 0.02, gy + 0.02, -9.7, -9.66, "gridL"); }
BOX("jCh1Tag", "jScreen", JX - 9.95, JX - 9.5, 10.4, 11.0, -9.75, -9.6, "ch1Y");
BOX("jCh2Tag", "jScreen", JX - 9.95, JX - 9.5, 5.0, 5.6, -9.75, -9.6, "ch2G");
P({ id: "jTrigArr", layer: "jScreen", shape: "box", size: [0.5, 0.5, 0.12], rot: [0, 0, 45], pos: [R2(JX + 9.75), 8.55, -9.65], mat: "trigO" });
PA("jTrigLvl", "jScreen", "box", [0.5, 0.05, 0.04], Array.from({ length: 18 }, (_, i) => [R2(JX - 9.2 + i * 1.05), 8.55, -9.65]), "trigO");
for (let i = 0; i <= 8; i++) BOX(`jTkL${i}`, "jScreen", JX - 9.95, JX - 9.55, R2(3.7 + i * 1.025) - 0.03, R2(3.7 + i * 1.025) + 0.03, -9.75, -9.6, "steel2");
for (let i = 0; i <= 10; i++) BOX(`jTkB${i}`, "jScreen", R2(JX - 9.5 + i * 1.9) - 0.03, R2(JX - 9.5 + i * 1.9) + 0.03, 3.3, 3.7, -9.75, -9.6, "steel2");
LAY("jSim", [18, 2, JX, -9.5]);
LAY("jReal", [18, 2, JX, -9.5]);
LAY("jDiff", [3, 2.4, JX + 3.75, -9.5]);
// 差異處：實測第 4 個脈衝那裡畫一圈（四條細框，疊在實測軌跡上）
BOX("jDf", "jDiff", JX + 3.0, JX + 6.0, 4.2, 4.4, -9.64, -9.55, "lampR");
BOX("jDf2", "jDiff", JX + 3.0, JX + 6.0, 7.1, 7.3, -9.64, -9.55, "lampR");
BOX("jDf3", "jDiff", JX + 3.0, JX + 3.2, 4.2, 7.3, -9.64, -9.55, "lampR");
BOX("jDf4", "jDiff", JX + 5.8, JX + 6.0, 4.2, 7.3, -9.64, -9.55, "lampR");
actions.jWaveSim = { type: "trace", layer: "jSim", from: [JX - 9, 9.9, -9.6], to: [JX + 9, 9.9, -9.6], up: [0, 1, 0], amp: 0.5, cycles: 5, rate: 0.5, color: "ch1C", axisLine: false };
actions.jWaveReal = { type: "trace", layer: "jReal", from: [JX - 9, 5.8, -9.6], to: [JX + 9, 5.8, -9.6], up: [0, 1, 0], amp: 0.5, cycles: 5, rate: 0.5, harmonics: [[1, 1], [3, 0.42], [7, 0.3], [11, 0.2]], color: "ch2C", axisLine: false };
actions.jScanFlow = { type: "flow", layer: "jScreen", path: [[JX - 9, 7.8, -9.65], [JX + 9, 7.8, -9.65]], n: 1, size: 0.6, shape: "dot", rate: 0.25, color: "lampR", track: false };
actions.jDiffBlink = { type: "pulse", parts: ["jDf", "jDf2", "jDf3", "jDf4"], color: "lampR", glow: 1.8, freq: 1.2, halo: 1.4 };
// 晶片外觀：頂面印字（A0：兩斜筆＋橫槓；0：四條框）與一號腳記號；底面錫球另畫一顆翻過來的給 s2、s9 看
{
  const L = "jChip", ax = JX - 0.9, y = 1.34, z = -1.3;
  // r6 必改 2（12-07 第八棒）：印字改深色（ink，與淺灰蓋面明度差 >40%）、「0」改成橢圓（14 段沿橢圓排）；0 與 1 各放一層，s6 念「A0 變 A1」時換成 1
  P({ id: "jPrA1", layer: L, shape: "box", size: [0.16, 0.03, 1.1], rot: [0, -16, 0], pos: [R2(ax - 0.17), y, z], mat: "ink" });
  P({ id: "jPrA2", layer: L, shape: "box", size: [0.16, 0.03, 1.1], rot: [0, 16, 0], pos: [R2(ax + 0.17), y, z], mat: "ink" });
  BOX("jPrA3", L, ax - 0.2, ax + 0.2, y - 0.015, y + 0.015, z + 0.1, z + 0.24, "ink");
  const zx = JX + 0.6, ea = 0.25, eb = 0.5, N = 16;
  LAY("jPrZ", [1, 1.4, zx, z]); LAY("jPrO", [1, 1.4, zx, z]);
  for (let k = 0; k < N; k++) {
    const t = (k + 0.5) / N * 2 * Math.PI, x = zx + ea * Math.cos(t), zz = z + eb * Math.sin(t);
    const tx = -ea * Math.sin(t), tz = eb * Math.cos(t), seg = Math.hypot(tx, tz) * 2 * Math.PI / N + 0.03;
    P({ id: `jPr0${k}`, layer: "jPrZ", shape: "box", size: [0.15, 0.03, R2(seg)], rot: [0, R2(Math.atan2(tx, tz) * 180 / Math.PI), 0], pos: [R2(x), y, R2(zz)], mat: "ink" });
  }
  BOX("jPr1a", "jPrO", zx - 0.08, zx + 0.08, y - 0.015, y + 0.015, z - 0.55, z + 0.55, "ink");
  P({ id: "jPr1b", layer: "jPrO", shape: "box", size: [0.15, 0.03, 0.34], rot: [0, -50, 0], pos: [R2(zx - 0.12), y, R2(z - 0.45)], mat: "ink" });
  BOX("jPr1c", "jPrO", zx - 0.24, zx + 0.24, y - 0.015, y + 0.015, z + 0.42, z + 0.56, "ink");
  P({ id: "jPin1Dot", layer: L, shape: "cyl", size: [0.22, 0.03], pos: [R2(JX - 1.9), 1.34, 0.4], mat: "ink" });
}
// 翻過來的晶片（底面朝上）：基板、10×10 錫球陣列、一號腳缺角記號
LAY("jBga", [8, 8, JX + 12.5, 2.5]);
BOX("jBgaSub", "jBga", JX + 9.5, JX + 15.5, 0.2, 0.5, -0.5, 5.5, "sm");
PA("jBgaBall", "jBga", "sphere", [0.2], Array.from({ length: 100 }, (_, i) => [R2(JX + 9.8 + (i % 10) * 0.6), 0.55, R2(-0.2 + Math.floor(i / 10) * 0.6)]), "solder");
BOX("jBgaP1", "jBga", JX + 9.55, JX + 10.4, 0.5, 0.62, -0.45, 0.4, "gold");
// 頂面朝上的同款晶片，印字 A0
LAY("jTopChip", [8, 8, JX + 6, 2.5]);
BOX("jTcSub", "jTopChip", JX + 3.0, JX + 9.0, 0.2, 0.5, -0.5, 5.5, "sm");
BOX("jTcLid", "jTopChip", JX + 3.6, JX + 8.4, 0.5, 0.95, 0.1, 4.9, "lid");
P({ id: "jTcA1", layer: "jTopChip", shape: "box", size: [0.2, 0.03, 1.7], rot: [0, -16, 0], pos: [R2(JX + 5.4), 0.96, 2.6], mat: "ink" });
P({ id: "jTcA2", layer: "jTopChip", shape: "box", size: [0.2, 0.03, 1.7], rot: [0, 16, 0], pos: [R2(JX + 5.95), 0.96, 2.6], mat: "ink" });
BOX("jTcA3", "jTopChip", JX + 5.45, JX + 5.9, 0.95, 0.98, 2.75, 2.95, "ink");
for (let k = 0; k < 18; k++) { const t = (k + 0.5) / 18 * 2 * Math.PI, ea = 0.45, eb = 0.85, tx = -ea * Math.sin(t), tz = eb * Math.cos(t);
  P({ id: `jTc0${k}`, layer: "jTopChip", shape: "box", size: [0.2, 0.03, R2(Math.hypot(tx, tz) * 2 * Math.PI / 18 + 0.04)], rot: [0, R2(Math.atan2(tx, tz) * 180 / Math.PI), 0], pos: [R2(JX + 7.1 + ea * Math.cos(t)), 0.965, R2(2.6 + eb * Math.sin(t))], mat: "ink" }); }
P({ id: "jTcP1", layer: "jTopChip", shape: "cyl", size: [0.55, 0.04], pos: [R2(JX + 4.0), 0.97, 0.6], mat: "ink" });
// 量產線預告（s9）：輸送帶上排一列同款晶片，箭頭沿帶子前進
LAY("jLine", [36, 6, JX, -6]);
BOX("jBelt", "jLine", JX - 18, JX + 18, 0.3, 0.7, -5.5, -1.5, "belt");
PA("jBeltChip", "jLine", "box", [2.2, 0.5, 2.2], Array.from({ length: 7 }, (_, i) => [R2(JX - 15 + i * 5), 0.95, -3.5]), "lid");
actions.jLineFlow = { type: "flow", layer: "jLine", path: [[JX - 17, 0.8, -5.0], [JX + 17, 0.8, -5.0]], n: 5, size: 0.6, shape: "arrow", rate: 0.55, color: "powC", track: false };
// 探棒：停在測試點上，接地夾線拉到板邊
LAY("jProbe", [4, 8, JX + 2, -7]);
// r5 必改 5（12-07）：探棒往鏡頭方向斜（不再像戳到後面的示波器螢幕），針尖點在測試點 jTp；橘色 L 形長地線拿掉，改成針尖旁 4 段折線的短接地彈簧
// r6 必改 3（12-07 第八棒）：探棒縮短、往鏡頭斜 50°（頭不再伸進螢幕格線）；接地彈簧改亮金屬、加粗，平躺在板子綠底上，接到旁邊的接地墊
P({ id: "jPrb", layer: "jProbe", shape: "box", size: [0.5, 2.6, 0.5], rot: [50, 0, 0], pos: [R2(JX + 2.0), 2.09, -4.8], mat: "steel2" });
P({ id: "jPrbTipN", layer: "jProbe", shape: "cyl", size: [0.07, 0.5], rot: [50, 0, 0], pos: [R2(JX + 2.0), 0.95, -5.6], mat: "sprB" });
for (let k = 0; k < 7; k++) P({ id: `jPrbSpr${k}`, layer: "jProbe", shape: "cyl", size: [0.11, 0.42], rot: [0, 0, k % 2 ? 55 : -55], pos: [R2(JX + 2.35 + k * 0.3), 0.85, R2(-5.6 + k * 0.1)], mat: "sprB" });
BOX("jPrbGnd", "jProbe", JX + 4.4, JX + 4.95, 0.56, 0.66, -5.2, -4.7, "padAu");
BOX("jPrbCab", "jProbe", JX + 1.85, JX + 2.15, 2.75, 3.05, -8.6, -3.85, "cable");   // 探棒線接到示波器 CH1
BOX("jPrbCab2", "jProbe", JX + 1.85, JX + 2.15, 1.8, 3.05, -8.6, -8.3, "cable");
// 改版回頭路：板子 → 左邊設計稿 → 再送出
LAY("jSheet", [6, 8, JX - 17, 6]);
BOX("jSh0", "jSheet", JX - 20, JX - 14, 0, 0.3, 3, 9, "paperB");
for (let k = 0; k < 4; k++) BOX(`jShL${k}`, "jSheet", JX - 19 + (k % 2) * 2.6, JX - 17.6 + (k % 2) * 2.6, 0.3, 0.38, 3.8 + Math.floor(k / 2) * 2.4, 5.4 + Math.floor(k / 2) * 2.4, "tpB");
LAY("jBack", [24, 1, JX - 5, 6]);
BOX("jBk0", "jBack", JX - 14, JX + 6, 0, 0.18, 9.9, 10.5, "tpB");
BOX("jBk1", "jBack", JX - 14, JX - 13.4, 0, 0.18, 9, 10.5, "tpB");
BOX("jBk2", "jBack", JX + 5.4, JX + 6, 0, 0.18, 5, 10.5, "tpB");
actions.jBackFlow = { type: "flow", layer: "jBack", path: [[JX + 5.7, 0.3, 5.2], [JX + 5.7, 0.3, 10.2], [JX - 13.7, 0.3, 10.2], [JX - 13.7, 0.3, 9.2]], n: 5, size: 0.36, shape: "dot", rate: 0.3, color: "powC", track: false };
// 版本階梯：A0、A1、A2（高度往上加）
for (let v = 0; v < 3; v++) {
  const L = `jV${v}`, vx = JX - 8 + v * 4.6;
  LAY(L, [4, 4, vx, 8.5]);
  CHIP(`jVc${v}`, L, vx, 0, 8.5, 3.6, 3.6, { caps: false, nb: 4 });
  for (let k = 0; k <= v; k++) BOX(`jVb${v}_${k}`, L, vx - 1.5, vx + 1.5, 1.3 + k * 0.7, 1.9 + k * 0.7, 7.0, 10.0, TPM[v === 2 ? 3 : v]);
}
// 過關門：最後一關（只畫門與亮燈，不寫字）
LAY("jGate", [8, 8, JX + 9, 0]);
BOX("jGp0", "jGate", JX + 6, JX + 6.8, 0, 6.5, -1.5, -0.7, "dark");
BOX("jGp1", "jGate", JX + 11.2, JX + 12, 0, 6.5, -1.5, -0.7, "dark");
BOX("jGtop", "jGate", JX + 6, JX + 12, 6.5, 7.2, -1.6, -0.6, "steel2");
LAY("jGateOk", [3, 3, JX + 9, 0]);
BOX("jGl", "jGateOk", JX + 8.2, JX + 9.8, 7.2, 8.2, -1.4, -0.8, "lampG");
BOX("jGway", "jGateOk", JX + 6.8, JX + 11.2, 0.02, 0.1, -3, 3, "okLamp");
actions.jGateGlow = { type: "pulse", parts: ["jGl"], color: "lampG", glow: 1.6, freq: 0.02, halo: 1.6, steady: true };
info.J = { X: JX, CAM: cam(JX, 3.5, 0, 62, 32) };
Object.assign(anchors, {
  jBoard: A("jBoard", [JX + 6, 0.6, 4], 0, 100), jBoardTop: A("jBoardTop", [JX - 5, 0.6, 2.2], 0, 100), jBoardBot: A("jBoardBot", [JX + 7, 0.1, 3], 0, 100), jSockLid: A("jSockLid", [JX + 2.6, 1.0, -1], 0, -100), jTp: A("jBoardTop", [JX + 2, 0.7, -5.8], 0, 100), jDec: A("jBoardTop", [JX + 3.3, 0.9, -3], 0, -100), jChip: A("jChip", [JX, 1.9, -1], 0, -110), jSup: A("jPow", [JX - 20, 6.4, 0], 0, -100), jTerm: A("jPow", [JX - 17, 1.4, 3.6], 0, 100), jLed: A("jLedOnA", [JX - 2, 1.4, 3.3], 0, 100), jBga: A("jBga", [JX + 12.5, 0.7, 2.5], 0, -100), jTopChip: A("jTopChip", [JX + 6, 1.0, 2.5], 0, -100), jLine: A("jLine", [JX, 1.3, -3], 0, -90), jScope: A("jScreen", [JX, 12.6, -10], 0, -90), jCh1: A("jSim", [JX - 9.4, 10.7, -9.6], -100, 0), jCh2: A("jReal", [JX - 9.4, 5.3, -9.6], -100, 0), jSock: A("jBoard", [JX + 2.4, 0.9, -3], 0, 100), jTrig: A("jScreen", [JX + 9.75, 8.55, -9.6], 100, 0), 
  jSim: A("jSim", [JX, 10.7, -9.6], 0, -70), jDiff: A("jDiff", [JX + 4.6, 5.0, -9.5], 0, 100), jSheet: A("jSheet", [JX - 17, 0.4, 6], 0, -90),
  jV1: A("jV1", [JX - 3.4, 3, 8.5], 0, -90), jGate: A("jGate", [JX + 9, 8.3, -1], 0, -90),
});

// ═════ IC-9 站 k：鉤子（x 600）：IC-8 過關的 A1 晶片（展示台＋綠色過關燈）＋後方直立整片晶圓（滿滿晶粒）═════
const KX = 600;
Object.assign(palette, { beamC: "#6A3DF0", beamHC: "#9B7CFF", spotC: "#E9E1FF", expC: "#8A5CFF", orderC: "#FFFDF7", stampC: "#D9482B", wafC: "#56627A", dieAC: "#8796B4", dieBC: "#7484A6", machC: "#AFC0D8", machDC: "#8FA3C0" });
Object.assign(materials, {
  beamIn: glowM("beamC", 0.95, 2.4), beamOut: glowM("beamHC", 0.42, 1.2), beamFar: glowM("beamC", 0.7, 1.5),   // 全片審片：組回後曝光光束略加亮
  plateT: M("phys", "panel2", { rough: 0.4, metal: 0.1, opacity: 0.22, env: 0.4 }), spot: glowM("spotC", 0.95, 1.6), exp: glowM("expC", 0.95, 1.0),
  order: M("std", "orderC", { rough: 0.9, metal: 0 }), stampR: M("std", "stampC", { rough: 0.6, metal: 0, emissive: "stampC", ei: 0.2 }),
  mach: M("std", "machC", { rough: 0.45, metal: 0.2, env: 0.4 }), machD: M("std", "machDC", { rough: 0.45, metal: 0.25, env: 0.4 }),
  waf: M("std", "wafC", { rough: 0.18, metal: 0.75, env: 0.9 }), dieA: M("std", "dieAC", { rough: 0.25, metal: 0.6, env: 0.8 }), dieB: M("std", "dieBC", { rough: 0.25, metal: 0.6, env: 0.8 }),
});
FLOOR("k", KX);
const KWY = 9.8, KWR = 8.2, KWZ = -5;
LAY("kWafer", [18, 3, KX, KWZ]);
ZC("kWafD", "kWafer", KWR, KWZ - 0.12, KWZ + 0.12, KX, KWY, "waf");
P({ id: "kWafEdge", layer: "kWafer", shape: "tube", size: [KWR + 0.04, KWR - 0.3, 0.26], pos: [KX, KWY, KWZ], mat: "steel2" });   // 邊緣不做晶粒的一圈
BOX("kWafNotch", "kWafer", KX - 0.25, KX + 0.25, KWY - KWR - 0.02, KWY - KWR + 0.3, KWZ - 0.14, KWZ + 0.14, "dark");   // 定位缺口
{ const st = 0.95, half = 0.41, A_ = [], B_ = [], PD = [];
  for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) {
    const x = i * st, y = j * st, rr2 = Math.hypot(Math.abs(x) + half, Math.abs(y) + half);
    if (rr2 > KWR - 0.35) continue;
    ((i + j) % 2 ? A_ : B_).push([R2(KX + x), R2(KWY + y), R2(KWZ + 0.15)]);
    PD.push([R2(KX + x - 0.26), R2(KWY + y + 0.26), R2(KWZ + 0.19)], [R2(KX + x + 0.26), R2(KWY + y - 0.26), R2(KWZ + 0.19)]);
  }
  PA("kDieA", "kWafer", "box", [0.82, 0.82, 0.06], A_, "dieA"); PA("kDieB", "kWafer", "box", [0.82, 0.82, 0.06], B_, "dieB");
  PA("kDiePad", "kWafer", "box", [0.12, 0.12, 0.03], PD, "padAu");
  info.KDIES = A_.length + B_.length; }
// 晶圓架：底座、左右兩支立柱＋夾爪（夾在 4 點半、7 點半）、正下方托墊（三點撐住）
LAY("kStand", [12, 3.4, KX, KWZ]);
BOX("kStBase", "kStand", KX - 6.6, KX + 6.6, 0, 0.7, KWZ - 1.6, KWZ + 1.6, "dark");
BOX("kStBand", "kStand", KX - 6.6, KX + 6.6, 0.45, 0.55, KWZ + 1.6, KWZ + 1.62, "mark");
const KCL = R2(KWR * Math.SQRT1_2 + 0.1), KCY = R2(KWY - KWR * Math.SQRT1_2 - 0.1);
for (const s of [-1, 1]) {
  BOX(`kStPost${s}`, "kStand", KX + s * KCL - 0.22, KX + s * KCL + 0.22, 0.7, KCY, KWZ - 0.4, KWZ + 0.4, "steel2");
  P({ id: `kStJaw${s}`, layer: "kStand", shape: "box", size: [0.9, 0.5, 0.8], rot: [0, 0, s * 45], pos: [R2(KX + s * (KCL - 0.15)), R2(KCY + 0.1), KWZ], mat: "rubber" });
}
BOX("kStPad", "kStand", KX - 0.6, KX + 0.6, 0.7, R2(KWY - KWR), KWZ - 0.35, KWZ + 0.35, "steel2");
BOX("kStPadR", "kStand", KX - 0.7, KX + 0.7, R2(KWY - KWR - 0.12), R2(KWY - KWR), KWZ - 0.4, KWZ + 0.4, "rubber");
// 前方展示台＋A1 晶片（IC-8 片尾那顆：頂面深色印字 A1、一號腳點）＋綠色過關燈
LAY("kChip", [6, 6, KX, 3]);
PED("kPed", "kChip", KX, 3, 4.2, 1.6);
CHIP("kCh", "kChip", KX, 1.72, 3, 3.2, 3.2);
{ const L = "kChip", y = 2.255, ax = KX - 0.45, z = 2.9;
  P({ id: "kPrA1", layer: L, shape: "box", size: [0.14, 0.03, 1.0], rot: [0, -16, 0], pos: [R2(ax - 0.15), y, z], mat: "ink" });
  P({ id: "kPrA2", layer: L, shape: "box", size: [0.14, 0.03, 1.0], rot: [0, 16, 0], pos: [R2(ax + 0.15), y, z], mat: "ink" });
  BOX("kPrA3", L, ax - 0.18, ax + 0.18, y - 0.015, y + 0.015, z + 0.08, z + 0.2, "ink");
  const zx = KX + 0.45;
  BOX("kPr1a", L, zx - 0.07, zx + 0.07, y - 0.015, y + 0.015, z - 0.5, z + 0.5, "ink");
  P({ id: "kPr1b", layer: L, shape: "box", size: [0.13, 0.03, 0.3], rot: [0, -50, 0], pos: [R2(zx - 0.11), y, R2(z - 0.4)], mat: "ink" });
  BOX("kPr1c", L, zx - 0.22, zx + 0.22, y - 0.015, y + 0.015, z + 0.38, z + 0.5, "ink");
  P({ id: "kPin1Dot", layer: L, shape: "cyl", size: [0.16, 0.03], rot: V, pos: [R2(KX - 0.85), y, 3.85], mat: "ink" });
}
LAY("kPass", [6, 6, KX + 1, 3]);
OUTLINE("kPassRing", "kPass", KX - 2.15, KX + 2.15, 0.85, 5.15, 1.73, 0.12, "okLamp");
// IC-8 片尾的過關門（兩柱＋橫樑＋門頂綠燈＋門下綠色通道），站在展示台後面
for (const sx of [-1, 1]) { BOX(`kGateP${sx}`, "kPass", KX + sx * 3.2 - 0.3, KX + sx * 3.2 + 0.3, 0, 4.0, 0.3, 0.9, "dark"); BOX(`kGatePF${sx}`, "kPass", KX + sx * 3.2 - 0.5, KX + sx * 3.2 + 0.5, 0, 0.2, 0.1, 1.1, "steel2"); }
BOX("kGateTop", "kPass", KX - 3.6, KX + 3.6, 4.0, 4.6, 0.2, 1.0, "steel2");
SPH("kLamp", "kPass", 0.42, KX, 5.05, 0.6, "lampG");
VT("kLampCage", "kPass", 0.5, 0.44, 4.6, 4.75, "steel2", { x: KX, z: 0.6 });
BOX("kGateWay", "kPass", KX - 2.9, KX + 2.9, 0.02, 0.08, 0.3, 0.9, "okLamp");
actions.kPassGlow = { type: "pulse", parts: ["kLamp", ...idsOf("kPass").filter((q) => q.startsWith("kPassRing"))], color: "lampG", glow: 1.6, freq: 0.6, halo: 1.6 };
actions.kScan = { type: "flow", layer: "kWafer", path: [[KX - 7.2, KWY + 2.4, KWZ + 0.3], [KX + 7.2, KWY + 2.4, KWZ + 0.3]], n: 3, size: 0.38, shape: "dot", rate: 0.35, color: "lampG", track: false };
actions.kScan2 = { type: "flow", layer: "kWafer", path: [[KX + 6.6, KWY - 3.2, KWZ + 0.3], [KX - 6.6, KWY - 3.2, KWZ + 0.3]], n: 3, size: 0.38, shape: "dot", rate: 0.3, color: "lampG", track: false, phase: 0.4 };
info.K = { X: KX, WAFER: [KX, KWY, KWZ, KWR], CHIP: [KX, 2.25, 3], CAM: cam(KX, 3, 0, 14, 12) };

// ═════ IC-9 站 l：曝光機（x 660）：由上到下 光源 → 光罩台＋光罩 → 投影鏡組 → 晶圓台；左右晶圓盒＋送片叉送入送出 ═════
// 結構示意（透射式掃描曝光機，research.md #5）：光沿直線往下，經光罩後在投影鏡組內收斂成光錐，落在晶圓上一小格；晶圓台逐格移動。
// r2（CHK 第 1 輪）：機架改兩支後柱＋懸臂托板（前方留給送片叉手臂）；光罩圖案與護膜改到朝鏡組的底面（M1）；光源電纜拆成固定層＋爆炸時才出現的延長段（M2）；
//   晶圓盒外殼 cx±3.4、朝機台那面開口、最下層槽口與送片叉手臂高度開口（M5）；送片叉兩支叉齒沿 x、伸出晶圓兩邊、腕座＋手臂＋前方導軌滑座（M6）；頂升針三支。
const LX = 660;
FLOOR("l", LX);
const WY = 2.62;   // 晶圓在吸盤上時的上表面高度
const EXPL = { lSrc: 7.6, lMask: 3.6, lLens: 2.2 };   // 爆炸距離（光源多拆開一點：光源與光罩台之間要放得下「光罩台＋光罩」標籤）
const WY2 = WY + 0.3;   // 搬運高度：送片叉托著、晶圓盒槽位（頂升針把晶圓抬到這裡，叉子才伸得進去）
Object.assign(palette, { edgeC: "#2B3446", rayC: "#5B2EE6" });
Object.assign(materials, { edge: M("std", "edgeC", { rough: 0.6, metal: 0.2 }), ray: glowM("rayC", 0.85, 1.4), rayDot: glowM("spotC", 0.98, 1.6), beamHalo: glowM("beamHC", 0.06, 0.5) });
// 暗描邊：方塊 12 條邊各一支細條（淺藍灰機殼和淺色背景分得開）
const EDGE = (id, layer, x0, x1, y0, y1, z0, z1, t = 0.06) => {
  for (const y of [y0, y1]) for (const z of [z0, z1]) BOX(`${id}Ex${y}${z}`, layer, x0, x1, y - t / 2, y + t / 2, z - t / 2, z + t / 2, "edge");
  for (const x of [x0, x1]) for (const z of [z0, z1]) BOX(`${id}Ey${x}${z}`, layer, x - t / 2, x + t / 2, y0, y1, z - t / 2, z + t / 2, "edge");
  for (const x of [x0, x1]) for (const y of [y0, y1]) BOX(`${id}Ez${x}${y}`, layer, x - t / 2, x + t / 2, y - t / 2, y + t / 2, z0, z1, "edge");
};
// 底座（花崗岩基座＋防震腳＋兩條導軌＋線性馬達定子）：不動
LAY("lBase", [13, 9, LX, 0]);
BOX("lGran", "lBase", LX - 6.2, LX + 6.2, 0.35, 1.2, -4.2, 4.2, "dark");
PA("lFoot", "lBase", "cyl", [0.45, 0.35], [[-5.6, -3.6], [5.6, -3.6], [-5.6, 3.6], [5.6, 3.6]].map(([x, z]) => [R2(LX + x), 0.175, z]), "rubber", { rot: V });
for (const z of [-2.2, 2.2]) { BOX(`lRail${z}`, "lBase", LX - 5, LX + 5, 1.2, 1.45, z - 0.25, z + 0.25, "steel2"); BOX(`lStator${z}`, "lBase", LX - 5, LX + 5, 1.2, 1.32, z * 1.32 - 0.3, z * 1.32 + 0.3, "band"); }
BOX("lGranBand", "lBase", LX - 6.2, LX + 6.2, 0.9, 1.0, 4.2, 4.22, "mark");
// 晶圓台（逐格移動那一層）：移動台、四個滑塊、位置感測頭、吸盤（一圈真空孔、外緣）
LAY("lStage", [7, 7, LX, 0]);
BOX("lStgB", "lStage", LX - 3.4, LX + 3.4, 1.45, 2.1, -3.0, 3.0, "mach"); EDGE("lStgB", "lStage", LX - 3.4, LX + 3.4, 1.45, 2.1, -3.0, 3.0);
PA("lStgBlk", "lStage", "box", [1.0, 0.3, 0.6], [[-2.4, -2.2], [2.4, -2.2], [-2.4, 2.2], [2.4, 2.2]].map(([x, z]) => [R2(LX + x), 1.6, z]), "steel");
PA("lStgEnc", "lStage", "box", [0.5, 0.35, 0.5], [[-3.1, 3.1], [3.1, 3.1]].map(([x, z]) => [R2(LX + x), 2.28, z]), "screen");
VC("lChuck", "lStage", 3.15, 2.1, 2.5, "steel2", { x: LX, z: 0 });
VT("lChuckRim", "lStage", 3.25, 3.05, 2.1, 2.54, "edge", { x: LX, z: 0 });
PA("lChuckHole", "lStage", "cyl", [0.08, 0.02], RING(12, 2.2, 0, LX, 0).map(([x, , z]) => [x, 2.51, z]), "dark", { rot: V });
const PINS = RING(3, 1.4, 0, LX, 0);   // 頂升針（0°、120°、240°：x 1.4／z 0、z ±1.21，落在兩支叉齒 z ±0.6 的外面與中間）
PA("lPinHole", "lStage", "cyl", [0.14, 0.02], PINS.map(([x, , z]) => [x, 2.51, z]), "edge", { rot: V });
LAY("lPins", [3, 3, LX, 0]);
PA("lPin", "lPins", "cyl", [0.08, 0.34], PINS.map(([x, , z]) => [x, 2.33, z]), "chrome", { rot: V });   // 平常縮在吸盤裡（頂 2.50），抬起 +0.40
// 晶圓（A＝台上這片、B＝左邊盒子最下層那片）：晶圓片＋晶粒格（0.6 一格）＋缺口；幾何都放在吸盤上，靠位移搬
const WR = 3.0, DS = 0.6;
const WAFER = (L, cx) => {
  VC(`${L}D`, L, WR, WY - 0.08, WY, "waf", { x: cx, z: 0 });
  const pts = [];
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const x = i * DS, z = j * DS; if (Math.hypot(Math.abs(x) + DS / 2, Math.abs(z) + DS / 2) > WR - 0.12) continue; pts.push([R2(cx + x), R2(WY + 0.015), R2(z)]); }
  PA(`${L}Die`, L, "box", [0.52, 0.03, 0.52], pts, "dieA");
  BOX(`${L}N`, L, cx - 0.15, cx + 0.15, WY - 0.075, WY + 0.005, WR - 0.2, WR + 0.01, "dark");
};
// 逐格曝光的格子（2 列 × 3 行），每格一層「已曝光」紫色塊
const CELLS = [[-DS, -DS / 2], [0, -DS / 2], [DS, -DS / 2], [DS, DS / 2], [0, DS / 2], [-DS, DS / 2]];
for (const w of ["A", "B"]) {
  LAY(`lWaf${w}`, [6.2, 6.2, LX, 0]); WAFER(`lWaf${w}`, LX);
  CELLS.forEach(([x, z], i) => { LAY(`lExp${w}${i}`, [0.6, 0.6, LX + x, z]); BOX(`lExp${w}${i}P`, `lExp${w}${i}`, LX + x - 0.27, LX + x + 0.27, WY + 0.03, WY + 0.05, z - 0.27, z + 0.27, "exp"); });
}
// 送片叉（幾何放在吸盤正上方的搬運高度；A 從右邊盒子伸進來、B 從左邊）：兩支叉齒沿 x（長 6.8，兩端都伸出晶圓邊 0.4）、腕座、手臂沿 z 接到前方導軌的滑座
const FT = WY2 - 0.08;   // 叉齒上緣＝晶圓底面
for (const [w, sgn] of [["A", 1], ["B", -1]]) {
  const L = `lFork${w}`, wx = LX + sgn * 3.55;
  LAY(L, [8, 6, LX + sgn * 1.5, 2]);
  PA(`${L}T`, L, "box", [6.8, 0.08, 0.3], [[LX, FT - 0.04, -0.6], [LX, FT - 0.04, 0.6]], "chrome");
  PA(`${L}Tip`, L, "box", [0.3, 0.08, 0.3], [[R2(LX - sgn * 3.25), FT - 0.04, -0.6], [R2(LX - sgn * 3.25), FT - 0.04, 0.6]], "warnY");   // 叉尖黃色，看得出叉子走在前面
  BOX(`${L}W`, L, wx - 0.3, wx + 0.3, FT - 0.3, FT, -1.0, 1.0, "edge");
  BOX(`${L}Arm`, L, wx - 0.22, wx + 0.22, FT - 0.26, FT - 0.06, 1.0, 4.8, "steel");
  BOX(`${L}Car`, L, wx - 0.6, wx + 0.6, FT - 0.7, FT - 0.06, 4.5, 5.2, "edge");
}
// 前方導軌（兩支叉子的滑座共用；在機台正前方 z 4.85，高過花崗岩前緣，下有支腳）
const PODX = 10.2, RAILY = FT - 0.7;
LAY("lXfer", [28, 1, LX, 4.85]);
BOX("lXRail", "lXfer", LX - PODX - 3.6, LX + PODX + 3.6, RAILY - 0.25, RAILY, 4.6, 5.1, "steel2");
PA("lXLeg", "lXfer", "box", [0.3, RAILY - 0.25, 0.3], [-PODX - 3.2, -PODX + 3.2, -7.5, 7.5, PODX - 3.2, PODX + 3.2].map((x) => [R2(LX + x), R2((RAILY - 0.25) / 2), 4.85]), "steel");
// 晶圓盒：桌子、半透明外殼（背、前、遠側三面＋頂；朝機台那面開口；三面牆從最下層槽口上方才開始，送片叉手臂從槽口進出）、兩側齒槽、提把
const POD = (L, cx, n, side) => {   // side：機台在哪一邊（+1＝右）
  LAY(L, [6.8, 7, cx, 0]);
  BOX(`${L}Tb`, L, cx - 3.4, cx + 3.4, WY2 - 0.75, WY2 - 0.6, -3.6, 3.6, "panel");
  PA(`${L}Lg`, L, "box", [0.3, WY2 - 0.75, 0.3], [[-3.1, -3.3], [3.1, -3.3], [-3.1, 3.3], [3.1, 3.3]].map(([x, z]) => [R2(cx + x), R2((WY2 - 0.75) / 2), z]), "steel2");
  const yb = WY2 + 0.3, yt = WY2 + 3.0, far = cx - side * 3.4;
  BOX(`${L}Bk`, L, cx - 3.4, cx + 3.4, yb, yt, -3.45, -3.35, "hous"); BOX(`${L}Fr`, L, cx - 3.4, cx + 3.4, yb, yt, 3.35, 3.45, "hous");
  BOX(`${L}Far`, L, far - 0.05, far + 0.05, yb, yt, -3.4, 3.4, "hous"); BOX(`${L}Top`, L, cx - 3.4, cx + 3.4, yt, yt + 0.1, -3.45, 3.45, "hous");
  EDGE(`${L}E`, L, cx - 3.4, cx + 3.4, yb, yt + 0.1, -3.45, 3.45, 0.05);
  for (let k = 0; k < 6; k++) PA(`${L}Rb${k}`, L, "box", [6.4, 0.05, 0.22], [[cx, R2(WY2 - 0.12 + k * 0.5), -3.22], [cx, R2(WY2 - 0.12 + k * 0.5), 3.22]], "steel");
  for (let k = 1; k <= n; k++) VC(`${L}W${k}`, L, WR - 0.02, R2(WY2 - 0.08 + k * 0.5), R2(WY2 + k * 0.5), "waf", { x: cx, z: 0 });
  BOX(`${L}Hd`, L, cx - 1.0, cx + 1.0, yt + 0.1, yt + 0.4, -0.3, 0.3, "dark");
};
POD("lPodIn", LX - PODX, 4, 1); POD("lPodOut", LX + PODX, 1, -1);
// 機架（爆炸分解時淡出）：兩支後柱（前方留空給送片叉手臂）＋三層懸臂托板（中間開口讓光通過）＋托板下斜撐
LAY("lFrame", [12, 8, LX, -2]);
PA("lCol", "lFrame", "box", [0.9, 11.8, 0.9], [[-5.4, -3.5], [5.4, -3.5]].map(([x, z]) => [R2(LX + x), 7.1, z]), "steel2");
const PLATE = (id, y0, y1, hw) => {   // 中間開口 hw×hw 的方框板
  BOX(`${id}F`, "lFrame", LX - 5.85, LX + 5.85, y0, y1, hw, 3.2, "plateT"); BOX(`${id}B`, "lFrame", LX - 5.85, LX + 5.85, y0, y1, -3.95, -hw, "plateT");
  BOX(`${id}L`, "lFrame", LX - 5.85, LX - hw, y0, y1, -hw, hw, "plateT"); BOX(`${id}R`, "lFrame", LX + hw, LX + 5.85, y0, y1, -hw, hw, "plateT");
  OUTLINE(`${id}E`, "lFrame", LX - 5.85, LX + 5.85, -3.95, 3.2, y1, 0.08, "steel2");
  for (const x of [-5.4, 5.4]) P({ id: `${id}G${x}`, layer: "lFrame", shape: "box", size: [0.25, 0.25, 3.6], rot: [-30, 0, 0], pos: [R2(LX + x), R2(y0 - 0.9), -1.6], mat: "steel2" });   // 斜撐
};
PLATE("lPlLens", 7.0, 7.4, 2.05); PLATE("lPlMask", 10.8, 11.2, 1.5); PLATE("lPlTop", 12.6, 13.0, 1.2);
PA("lColBolt", "lFrame", "cyl", [0.12, 0.08], [[-5.4, -3.5], [5.4, -3.5]].flatMap(([x, z]) => [7.44, 11.24, 13.04].map((y) => [R2(LX + x), y, z])), "dark", { rot: V });
// 投影鏡組：半透明鏡筒（看得到裡面）、上中下法蘭（暗描邊）、六片透鏡（扁球）、上法蘭一圈螺栓
LAY("lLens", [4.6, 4.6, LX, 0]);
VT("lLensBar", "lLens", 1.95, 1.8, 4.8, 10.3, "steelCut", { x: LX, z: 0 });
VT("lLensFt", "lLens", 2.3, 1.8, 10.0, 10.3, "steel2", { x: LX, z: 0 }); VT("lLensFtE", "lLens", 2.34, 2.26, 9.98, 10.32, "edge", { x: LX, z: 0 });
VT("lLensFm", "lLens", 2.4, 1.8, 7.4, 7.7, "steel2", { x: LX, z: 0 }); VT("lLensFmE", "lLens", 2.44, 2.36, 7.38, 7.72, "edge", { x: LX, z: 0 });
VT("lLensFb", "lLens", 2.1, 1.0, 4.8, 5.05, "dark", { x: LX, z: 0 });
[[5.5, 1.25], [6.2, 1.55], [6.9, 1.7], [8.0, 1.7], [8.9, 1.55], [9.7, 1.4]].forEach(([y, r], i) => SPH(`lLensE${i}`, "lLens", r, LX, y, 0, "quartz", { scale: [1, 0.16, 1] }));
PA("lLensBolt", "lLens", "cyl", [0.09, 0.1], RING(12, 2.12, 15, LX, 0).map(([x, , z]) => [x, 10.35, z]), "dark", { rot: V });
// 光罩台：移動台（中間開口）、兩條導軌、線性馬達、四個真空吸墊（加高）、光罩（石英）；鉻圖案與護膜框在光罩「底面」朝鏡組（M1）
LAY("lMask", [5, 4, LX, 0]);
BOX("lMsF", "lMask", LX - 2.6, LX + 2.6, 11.2, 11.5, 1.2, 2.2, "machD"); BOX("lMsB", "lMask", LX - 2.6, LX + 2.6, 11.2, 11.5, -2.2, -1.2, "machD");
BOX("lMsL", "lMask", LX - 2.6, LX - 1.2, 11.2, 11.5, -1.2, 1.2, "machD"); BOX("lMsR", "lMask", LX + 1.2, LX + 2.6, 11.2, 11.5, -1.2, 1.2, "machD");
EDGE("lMsE", "lMask", LX - 2.6, LX + 2.6, 11.2, 11.5, -2.2, 2.2);
for (const z of [-1.9, 1.9]) BOX(`lMsRail${z}`, "lMask", LX - 4.2, LX + 4.2, 11.5, 11.62, z - 0.15, z + 0.15, "steel2");
BOX("lMsMot", "lMask", LX + 2.6, LX + 3.4, 11.2, 11.8, -1.6, 1.6, "band");
PA("lMsPad", "lMask", "box", [0.3, 0.3, 0.3], [[-1.45, -1.45], [1.45, -1.45], [-1.45, 1.45], [1.45, 1.45]].map(([x, z]) => [R2(LX + x), 11.65, z]), "rubber");
BOX("lReticle", "lMask", LX - 1.6, LX + 1.6, 11.8, 11.9, -1.6, 1.6, "quartz");
SEGS("lRetPat", "lMask", [[-1.2, -1.2, 1.2, -1.2], [-1.2, 1.2, 1.2, 1.2], [-1.2, -1.2, -1.2, 1.2], [1.2, -1.2, 1.2, 1.2], [-0.8, -0.6, 0.6, -0.6], [-0.6, 0.0, 0.8, 0.0], [-0.8, 0.6, 0.4, 0.6], [-0.2, -0.9, -0.2, 0.9]], LX, 0, 11.785, 0.12, 0.015, "chrome");
P({ id: "lPellicle", layer: "lMask", shape: "ring", size: [2.2, 2.2, 0.22], wall: 0.08, r: 0.05, rot: V, pos: [LX, 11.67, 0], mat: "steel2" });   // 護膜框掛在光罩底面、伸進台面開口
// 光源：外殼（暗描邊、面板縫、通風格柵、狀態燈、警示色條）、右側雷射盒＋導光管、往下的出光筒；電纜另成一層（M2）
LAY("lSrc", [10, 5, LX + 1.4, 0]);
BOX("lSrcH", "lSrc", LX - 3.2, LX + 3.2, 13.0, 16.0, -2.4, 2.4, "mach"); EDGE("lSrcH", "lSrc", LX - 3.2, LX + 3.2, 13.0, 16.0, -2.4, 2.4);
BOX("lSrcSeam", "lSrc", LX - 3.2, LX + 3.2, 14.45, 14.55, 2.4, 2.43, "seam");
PA("lSrcVent", "lSrc", "box", [2.2, 0.1, 0.05], Array.from({ length: 5 }, (_, i) => [R2(LX - 1.6), R2(15.0 + i * 0.2), 2.43]), "dark");
SPH("lSrcLed", "lSrc", 0.16, LX + 2.5, 15.5, 2.45, "lampG");
BOX("lSrcWarn", "lSrc", LX + 0.6, LX + 2.9, 13.3, 13.55, 2.4, 2.43, "warnY");
VC("lSrcExit", "lSrc", 0.7, 12.9, 13.0, "dark", { x: LX, z: 0 });
BOX("lLaser", "lSrc", LX + 3.6, LX + 6.4, 13.0, 15.2, -1.6, 1.6, "machD"); EDGE("lLaser", "lSrc", LX + 3.6, LX + 6.4, 13.0, 15.2, -1.6, 1.6);
PA("lLaserFin", "lSrc", "box", [0.08, 1.6, 2.8], Array.from({ length: 6 }, (_, i) => [R2(LX + 3.9 + i * 0.45), 14.1, 0]), "steel");
HXC("lLaserPipe", "lSrc", 0.35, LX + 3.2, LX + 3.6, 14.2, 0, "steel2");
BOX("lLaserWarn", "lSrc", LX + 3.6, LX + 6.4, 15.2, 15.35, -1.6, 1.6, "warnY");
BOX("lSrcPlug", "lSrc", LX + 6.0, LX + 6.3, 12.6, 13.0, -1.4, -1.1, "cable");   // 電纜插頭（跟著光源）
LAY("lCab", [3, 1, LX + 7, -1.25]);   // 電纜：從插頭沿機台後方下地（固定）
BOX("lSrcCab", "lCab", LX + 6.0, LX + 6.3, 0.0, 12.6, -1.4, -1.1, "cable");
BOX("lSrcCabF", "lCab", LX + 6.0, LX + 8.0, 0.0, 0.25, -1.4, -1.1, "cable");
LAY("lCabX", [1, 1, LX + 6.15, -1.25]);   // 爆炸時光源上移，電纜跟著拉長（平常藏著）
BOX("lSrcCabX", "lCabX", LX + 6.0, LX + 6.3, 12.6, 20.2, -1.4, -1.1, "cable");   // 12.6＋爆炸 7.6
// ── 光路 ①組好時：光錐（cone 用 rot V 直立時 size＝[下端半徑, 上端半徑, 長]）。光源→光罩直柱；光罩→鏡組稍散開；鏡組內收斂（提亮）；鏡組→晶圓收斂成一小格；每段三層（核心亮、中層淡、外圈更淡＝邊界衰減）
LAY("lBeam", [3, 3, LX, 0]);
const BEAM = (id, y0, y1, rBot, rTop, core = "beamIn") => {
  const cy = R2((y0 + y1) / 2), h = R2(y1 - y0);
  P({ id: `${id}In`, layer: "lBeam", shape: "cone", size: [R2(rBot * 0.55), R2(rTop * 0.55), h], rot: V, pos: [LX, cy, 0], mat: core });
  P({ id: `${id}Out`, layer: "lBeam", shape: "cone", size: [rBot, rTop, h], rot: V, pos: [LX, cy, 0], mat: "beamOut" });
  P({ id: `${id}Halo`, layer: "lBeam", shape: "cone", size: [R2(rBot * 1.45), R2(rTop * 1.45), h], rot: V, pos: [LX, cy, 0], mat: "beamHalo" });
};
BEAM("lB1", 11.92, 12.9, 0.6, 0.6); BEAM("lB2", 10.32, 11.78, 1.2, 0.55, "beamFar"); BEAM("lB3", 5.05, 10.0, 0.75, 1.2); BEAM("lB4", WY + 0.06, 4.8, 0.3, 0.75);
actions.lPhoton = { type: "flow", layer: "lBeam", path: [[LX, 12.9, 0], [LX, WY + 0.08, 0]], n: 5, size: 0.16, shape: "dot", rate: 1.2, color: "spotC", track: false };
LAY("lSpot", [0.8, 0.8, LX, 0]);
BOX("lSpotP", "lSpot", LX - 0.29, LX + 0.29, WY + 0.05, WY + 0.08, -0.29, 0.29, "spot");
actions.lSpotGlow = { type: "pulse", parts: ["lSpotP", "lB4In"], color: "spotC", glow: 1.8, freq: 3, halo: 1.4 };
// ── 光路 ②拆開時：細線光路（照爆炸後的位置畫）：三條光線 光源→光罩平行、光罩→鏡組散開、鏡組內收斂、鏡組→晶圓收斂到一格；光點沿中線往下跑
LAY("lRayX", [6, 6, LX, 0]);
{ const ySrc = 12.9 + EXPL.lSrc, yMt = 11.9 + EXPL.lMask, yMb = 11.785 + EXPL.lMask, yLt = 10.3 + EXPL.lLens, yLb = 4.8 + EXPL.lLens, yW = WY + 0.06;
  const SEG = (id, x0, y0, x1, y1, r = 0.045) => { const L_ = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(x1 - x0, y1 - y0) * 180 / Math.PI;
    P({ id, layer: "lRayX", shape: "box", size: [r * 2, R2(L_), r * 2], rot: [0, 0, R2(-a)], pos: [R2(LX + (x0 + x1) / 2), R2((y0 + y1) / 2), 0], mat: "ray" }); };
  [-0.4, 0, 0.4].forEach((u, i) => {
    SEG(`lRay${i}a`, u, ySrc, u, yMt); SEG(`lRay${i}b`, u, yMb, u * 2.6, yLt); SEG(`lRay${i}c`, u * 2.6, yLt, u * 1.6, yLb); SEG(`lRay${i}d`, u * 1.6, yLb, u * 0.6, yW);
  });
  actions.lRayFlow = { type: "flow", layer: "lRayX", path: [[LX, ySrc, 0], [LX, yW, 0]], n: 6, size: 0.18, shape: "dot", rate: 0.7, color: "spotC", track: false };
  actions.lRayFlowL = { type: "flow", layer: "lRayX", path: [[LX - 0.4, ySrc, 0], [LX - 0.4, yMt, 0], [LX - 1.04, yLt, 0], [LX - 0.64, yLb, 0], [LX - 0.24, yW, 0]], n: 4, size: 0.14, shape: "dot", rate: 0.7, color: "spotC", track: false, phase: 0.3 };
  actions.lRayFlowR = { type: "flow", layer: "lRayX", path: [[LX + 0.4, ySrc, 0], [LX + 0.4, yMt, 0], [LX + 1.04, yLt, 0], [LX + 0.64, yLb, 0], [LX + 0.24, yW, 0]], n: 4, size: 0.14, shape: "dot", rate: 0.7, color: "spotC", track: false, phase: 0.6 };
  LAY("lRaySpot", [0.8, 0.8, LX, 0]); BOX("lRaySpotP", "lRaySpot", LX - 0.29, LX + 0.29, WY + 0.05, WY + 0.08, -0.29, 0.29, "spot");
}
// 被點名零件的運作：光源狀態燈閃、光罩台掃描（左右移動）、鏡組透鏡亮一下
actions.lSrcBlink = { type: "pulse", parts: ["lSrcLed", "lSrcExit"], color: "lampG", glow: 1.6, freq: 2, halo: 1.4 };
actions.lMaskScan = { type: "vibrate", parts: idsOf("lMask"), axis: [1, 0, 0], amp: 0.5, freq: 0.7 };
actions.lLensGlow = { type: "pulse", parts: idsOf("lLens").filter((q) => q.startsWith("lLensE")), color: "beamHC", glow: 1.4, freq: 1.5, halo: 1.2 };
info.L = { X: LX, WY, WY2, WR, DS, CELLS, PODX, EXPLODE: EXPL, CAM: cam(LX, 8, 0, 50, 18) };
Object.assign(anchors, {
  kChip: A("kChip", [KX + 1.6, 2.3, 3], 0, -120), kWafer: A("kWafer", [KX + 5.5, KWY + 5.5, KWZ], 0, -90),
  lSrc: A("lSrc", [LX - 3.2, 14.5, 0], -60, 0), lMask: A("lMask", [LX - 2.6, 11.4, 1.2], -60, 0), lLens: A("lLens", [LX - 1.95, 7.2, 0], -60, 0), lStage: A("lStage", [LX - 3.4, 2.1, 3.0], -60, 0),
  lPodIn: A("lPodIn", [LX - PODX, WY2 + 3.3, 0], 0, -90), lPodOut: A("lPodOut", [LX + PODX, WY2 + 3.3, 0], 0, -90), lBeam: A("lBeam", [LX + 0.6, 3.3, 0], 60, 0),
});

// ═════ IC-9 段落 3（s3）：曝光機右邊加 m 蝕刻腔（x 682）、n 清洗站（x 694）；上方 o 天花板風機濾網（FFU）＋回風；空中搬運軌道（OHT）迴圈＋計數小燈 ═════
// research.md #6 電漿（真空腔氣體被電磁場激發，離子垂直往下轟擊）、#7 超純水、#8 FFU 由上往下單向流；物理表見 storyboard_acceptance.md。
const MX = 682, NX = 691.2;   // r2：清洗站靠近蝕刻腔（同一構圖看得到兩台＋回風道）
Object.assign(palette, { plasmaC: "#8A55FF", plasmaHC: "#A982FF", ionC3: "#4F8BFF", waterC2: "#3FA3F0", waterDC: "#8FD3FF", airC: "#0E8FA3", airLC: "#0A7486", airDC: "#076A7A", ionHC: "#F3EAFF", ceramC2: "#E9E4D8" });
Object.assign(materials, {
  plasmaGlow: glowM("plasmaHC", 0.58, 1.9), plasmaDot: glowM("plasmaC", 1.0, 2.4), ionDot3: glowM("ionC3", 0.95, 1.4), ceram2: M("std", "ceramC2", { rough: 0.5, metal: 0 }),
  airLine: M("std", "airLC", { rough: 0.6, metal: 0, opacity: 0.84 }),   // 全片審片：再細淡一點（線寬 ±0.04→±0.038；再細 vis-check 會掉線）
  miniCone: glowM("beamC", 0.88, 0.55), miniHalo: glowM("beamC", 0.22, 0.4), ionHead: glowM("ionHC", 1.0, 2.2),
  water2: M("phys", "waterC2", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.55, env: 0.6 }),
});
// ── m 蝕刻腔（感應耦合電漿式，示意）：底座＋抽氣泵、靜電吸盤＋晶圓、腔體（半透明，看得到裡面的電漿）、上蓋（石英窗＋射頻線圈＋外罩＋進氣管）、射頻電源 ──
LAY("mPed", [7, 8, MX, -0.5]);
BOX("mPedB", "mPed", MX - 3.0, MX + 3.0, 0, 1.2, -3.0, 3.0, "mach"); EDGE("mPedB", "mPed", MX - 3.0, MX + 3.0, 0, 1.2, -3.0, 3.0);
// 抽氣泵（r2：移到右前方看得見）：泵體、散熱環、底座；排氣管從腔體底部法蘭側口水平接出、再往下接進泵頂（腔體拆開上移時管口跟著分開）
LAY("mPump", [2, 2, MX + 4.3, 1.5]);
VC("mPumpB", "mPump", 0.75, 0.1, 1.05, "steel2", { x: MX + 4.3, z: 1.5 }); VT("mPumpE", "mPump", 0.8, 0.7, 0.85, 1.05, "edge", { x: MX + 4.3, z: 1.5 });
PA("mPumpFin", "mPump", "tube", [0.8, 0.72, 0.05], [0.3, 0.45, 0.6].map((y) => [MX + 4.3, y, 1.5]), "steel", { rot: V });
VC("mPumpFt", "mPump", 0.9, 0, 0.1, "dark", { x: MX + 4.3, z: 1.5 });
VC("mPumpUp", "mPump", 0.16, 1.05, 1.33, "steel2", { x: MX + 4.3, z: 1.5 });
HXC("mPumpPipe", "mPump", 0.16, MX + 2.75, MX + 4.3, 1.33, 1.5, "steel2");
SPH("mPumpJ", "mPump", 0.19, MX + 4.3, 1.33, 1.5, "steel");
PA("mPedFoot", "mPed", "box", [0.5, 0.1, 0.5], [[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]].map(([x, z]) => [R2(MX + x), 0.05, z]), "rubber");
LAY("mChuck", [5, 5, MX, 0]);   // 靜電吸盤（下電極）＋晶圓＋聚焦環；接地線
VC("mEsc", "mChuck", 2.3, 1.2, 1.9, "dark", { x: MX, z: 0 });
VC("mEscTop", "mChuck", 2.2, 1.9, 2.0, "ceram2", { x: MX, z: 0 });
VT("mFocus", "mChuck", 2.4, 2.05, 1.95, 2.08, "quartz", { x: MX, z: 0 });
VC("mWafD", "mChuck", 2.0, 2.0, 2.06, "waf", { x: MX, z: 0 });
{ const pts = []; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = i * 0.46, z = j * 0.46; if (Math.hypot(Math.abs(x) + 0.23, Math.abs(z) + 0.23) > 1.9) continue; pts.push([R2(MX + x), 2.075, R2(z)]); }
  PA("mWafDie", "mChuck", "box", [0.4, 0.03, 0.4], pts, "dieA"); }
BOX("mGndStrap", "mChuck", MX + 2.25, MX + 2.45, 1.2, 1.8, -0.15, 0.15, "cu");
LAY("mBody", [6.4, 6.4, MX, 0]);   // 腔體：半透明側牆、上下法蘭、觀察窗、晶圓進出閥門
VT("mWall", "mBody", 3.0, 2.75, 1.2, 4.6, "steelCut", { x: MX, z: 0 });
VT("mFlB", "mBody", 3.2, 2.75, 1.2, 1.45, "steel2", { x: MX, z: 0 }); VT("mFlBE", "mBody", 3.24, 3.16, 1.18, 1.47, "edge", { x: MX, z: 0 });
VT("mFlT", "mBody", 3.2, 2.75, 4.35, 4.6, "steel2", { x: MX, z: 0 }); VT("mFlTE", "mBody", 3.24, 3.16, 4.33, 4.62, "edge", { x: MX, z: 0 });
// 觀察窗（r2：貼在腔壁正面：玻璃圓片＋外環法蘭＋四顆螺栓）
ZC("mViewG", "mBody", 0.45, 2.96, 3.06, MX + 0.9, 3.4, "quartz"); P({ id: "mViewR", layer: "mBody", shape: "tube", size: [0.62, 0.45, 0.12], pos: [MX + 0.9, 3.4, 3.04], mat: "edge" });
PA("mViewBolt", "mBody", "cyl", [0.05, 0.06], [[0.53, 0], [-0.53, 0], [0, 0.53], [0, -0.53]].map(([dx, dy]) => [R2(MX + 0.9 + dx), R2(3.4 + dy), 3.11]), "steel");
BOX("mSlit", "mBody", MX - 3.45, MX - 3.0, 1.9, 2.7, -1.1, 1.1, "machD");
LAY("mLid", [6.4, 6.4, MX, 0]);   // 上蓋：石英窗、三圈射頻線圈（銅）、線圈兩端引線、半透明外罩、頂板、進氣管
LAY("mQtz", [6.4, 6.4, MX, 0]);   // 石英窗另成一層（r2：逐件標名）
VC("mQuartz", "mQtz", 3.1, 4.6, 4.85, "quartz", { x: MX, z: 0 }); VT("mQuartzE", "mQtz", 3.12, 3.04, 4.58, 4.87, "edge", { x: MX, z: 0 });
[0.9, 1.6, 2.3].forEach((r, i) => VT(`mCoil${i}`, "mLid", R2(r + 0.08), R2(r - 0.08), 4.9, 5.08, "cu", { x: MX, z: 0 }));
BOX("mCoilJ", "mLid", MX + 0.9, MX + 2.3, 4.95, 5.05, -0.08, 0.08, "cu");
BOX("mCoilLd", "mLid", MX + 2.3, MX + 2.42, 4.95, 5.7, -0.06, 0.06, "cu");
VT("mCover", "mLid", 3.2, 3.08, 4.85, 5.9, "hous", { x: MX, z: 0 });
VC("mCoverTop", "mLid", 3.2, 5.9, 6.0, "mach", { x: MX, z: 0 }); VT("mCoverTE", "mLid", 3.24, 3.16, 5.88, 6.02, "edge", { x: MX, z: 0 });
VC("mGasIn", "mLid", 0.2, 6.0, 6.8, "steel2", { x: MX, z: 0 }); HXC("mGasP", "mLid", 0.12, MX, MX - 2.0, 6.7, 0, "steel2");
LAY("mRF", [3, 2.4, MX + 4.6, -2.6]);   // 射頻電源（後右）：機殼、螢幕、旋鈕；同軸電纜上到線圈引線
BOX("mRFBox", "mRF", MX + 3.5, MX + 5.7, 0, 2.2, -3.8, -1.4, "machD"); EDGE("mRFBox", "mRF", MX + 3.5, MX + 5.7, 0, 2.2, -3.8, -1.4);
BOX("mRFScr", "mRF", MX + 3.8, MX + 5.0, 1.3, 1.9, -1.4, -1.36, "screen");
ZC("mRFKnob", "mRF", 0.2, -1.4, -1.2, MX + 5.3, 1.6, "steel2");
BOX("mRFCab1", "mRF", MX + 4.4, MX + 4.6, 2.2, 5.7, -1.7, -1.5, "cable");
BOX("mRFCab2", "mRF", MX + 2.36, MX + 4.6, 5.6, 5.8, -1.7, -1.5, "cable");
BOX("mRFCab3", "mRF", MX + 2.3, MX + 2.45, 5.6, 5.8, -1.7, 0.0, "cable");
LAY("mRFx", [1, 1, MX + 4.5, -1.6]);   // 爆炸時電纜跟著上蓋拉長（平常藏著）
BOX("mRFCabX", "mRFx", MX + 4.4, MX + 4.6, 5.7, 10.3, -1.7, -1.5, "cable");   // 上蓋最多上移 4.6
// 電漿：腔內輝光（淡紫）＋六群細小發光粒子（各自不同方向、頻率抖動＝看起來隨機）＋離子沿電場筆直往下打到晶圓（等速、不受重力、不出腔）
LAY("mPlasma", [5, 5, MX, 0]);
VC("mGlow", "mPlasma", 2.55, 2.3, 4.5, "plasmaGlow", { x: MX, z: 0 });
const PLG = [];
for (let g = 0; g < 6; g++) {
  const pts = Array.from({ length: 60 }, () => { const r = 2.4 * Math.sqrt(rnd()), a = rnd() * 360, [x, z] = pol(a, r); return [R2(MX + x), R2(2.45 + rnd() * 1.9), R2(z)]; });
  PA(`mPDot${g}`, "mPlasma", "sphere", [0.13], pts, "plasmaDot"); PLG.push(`mPDot${g}`);
  const ax = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [0, 1, 1], [1, 0, 1]][g];
  actions[`mPJit${g}`] = { type: "vibrate", parts: [`mPDot${g}`], axis: ax, amp: 0.12, freq: 3.1 + g * 0.7 };
}
actions.mPFlick = { type: "pulse", parts: ["mGlow", ...PLG], color: "plasmaC", glow: 1.6, freq: 4, halo: 1.3 };
LAY("mIon", [5, 5, MX, 0]);
// 離子：8 道、每道 5 顆、帶短拖尾（看得出筆直、同向、等速往下）
[-1.6, -1.15, -0.7, -0.25, 0.25, 0.7, 1.15, 1.6].forEach((x, i) => { actions[`mIon${i}`] = { type: "flow", layer: "mIon", path: [[MX + x, 4.3, (i % 2 ? 0.6 : -0.6)], [MX + x, 2.1, (i % 2 ? 0.6 : -0.6)]], n: 4, size: 0.07, shape: "dot", rate: 1.3, color: "ionHC", rim: "plasmaC", rimScale: 1.8, rimO: 0.7, track: false, trail: 6, trailGap: 0.035, trailColor: "plasmaC", phase: (i * 0.29) % 1 }; });   // r3：紫白細線＋小亮頭（不像水滴）
// ── n 清洗站（單片旋轉式）：機櫃、半透明集液杯、旋轉吸盤＋晶圓、噴嘴手臂；超純水受重力落下→旋轉晶圓上被甩成薄膜→邊緣甩出水滴打到杯壁 ──
LAY("nBase", [7, 7, NX, 0]);
BOX("nCab", "nBase", NX - 3.2, NX + 3.2, 0, 1.0, -3.0, 3.0, "mach"); EDGE("nCab", "nBase", NX - 3.2, NX + 3.2, 0, 1.0, -3.0, 3.0);
VT("nBowl", "nBase", 3.0, 2.82, 1.0, 2.4, "hous", { x: NX, z: 0 }); VT("nBowlE", "nBase", 3.04, 2.96, 2.36, 2.44, "edge", { x: NX, z: 0 });
VC("nBowlF", "nBase", 3.0, 1.0, 1.08, "dark", { x: NX, z: 0 });
VC("nPost", "nBase", 0.16, 1.0, 4.7, "steel2", { x: NX + 2.6, z: -2.4 });
BOX("nArm", "nBase", NX - 0.15, NX + 2.75, 4.45, 4.65, -0.12, 0.12, "steel2");
P({ id: "nArmD", layer: "nBase", shape: "box", size: [0.24, 0.2, 3.3], rot: [0, -47, 0], pos: [R2(NX + 2.6 - 1.2), 4.55, -1.2], mat: "steel2" });
VC("nNoz", "nBase", 0.14, 4.0, 4.45, "chrome", { x: NX, z: 0 });
HXC("nDrain", "nBase", 0.2, NX - 3.2, NX - 4.2, 0.6, 0, "steel2");
LAY("nSpin", [4.4, 4.4, NX, 0]);
VC("nChuck", "nSpin", 1.0, 1.08, 1.7, "steel2", { x: NX, z: 0 });
PA("nPin", "nSpin", "box", [0.18, 0.22, 0.18], RING(6, 2.05, 0, NX, 0).map(([x, , z]) => [x, 1.78, z]), "edge");
VC("nWafD", "nSpin", 2.0, 1.7, 1.76, "waf", { x: NX, z: 0 });
{ const pts = []; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = i * 0.46, z = j * 0.46; if (Math.hypot(Math.abs(x) + 0.23, Math.abs(z) + 0.23) > 1.9) continue; pts.push([R2(NX + x), 1.775, R2(z)]); }
  PA("nWafDie", "nSpin", "box", [0.4, 0.03, 0.4], pts, "dieA"); }
BOX("nWafN", "nSpin", NX - 0.15, NX + 0.15, 1.69, 1.77, 1.8, 2.01, "dark");
actions.nRot = { type: "rotate", parts: idsOf("nSpin"), axis: [0, 1, 0], pivot: [NX, 1.4, 0], rps: 0.9, layer: "nSpin" };
actions.nWaterGlow = { type: "pulse", parts: ["nBowlE", "nNoz"], color: "waterC2", glow: 1.6, freq: 1.5, halo: 1.4 };
actions.nStream = { type: "flow", layer: "nBase", path: [[NX, 3.98, 0], [NX, 1.78, 0]], n: 4, size: 0.1, shape: "liquid", band: 0.05, bandO: 0.55, accel: true, rate: 1.3, color: "waterC2", track: false };
for (let k = 0; k < 4; k++) {   // 薄膜：中心往外的螺旋，繞行方向＝晶圓旋向（rotate 繞 +y 正轉＝+x 轉向 −z，pol 角度遞減；r2 R6）
  actions[`nFilm${k}`] = { type: "flow", layer: "nBase", path: SPIRAL(k * 90, NX, 1.8, 0.1, 1.95, -0.22), n: 3, size: 0.07, shape: "liquid", band: 0.035, bandO: 0.45, rate: 0.9, color: "waterDC", track: false, phase: k * 0.25 };
  const a = k * 90 - 80, [x0, z0] = pol(a, 1.98), [tx, tz] = pol(a - 90, 1), [x1, z1] = [x0 + tx * 0.5 + x0 * 0.3, z0 + tz * 0.5 + z0 * 0.3];
  actions[`nDrop${k}`] = { type: "flow", layer: "nBase", path: [[R2(NX + x0), 1.8, R2(z0)], [R2(NX + x1), 1.72, R2(z1)], [R2(NX + x1 * 1.05), 1.3, R2(z1 * 1.05)]], n: 2, size: 0.14, shape: "dot", accel: true, rate: 1.2, color: "waterC2", track: false, phase: k * 0.3 };
}
// ── o 天花板風機濾網（FFU）＋穿孔高架地板＋右側回風道：空氣平行等速往下→穿過地板→回風道往上→回到天花板 ──
const OX0 = 676, OX1 = 700;
LAY("oFFU", [24, 10, 688, 1], true);   // 環境層（天花板、地板、回風道、軌道）設 bg：不算主素材
BOX("oCeil", "oFFU", OX0, OX1, 12.4, 12.6, -4, 6, "plateT");
for (let i = 0; i < 4; i++) { const x0 = OX0 + 0.6 + i * 6; BOX(`oFfu${i}`, "oFFU", x0, x0 + 4.8, 11.9, 12.4, -3.4, 5.4, "mach"); EDGE(`oFfu${i}`, "oFFU", x0, x0 + 4.8, 11.9, 12.4, -3.4, 5.4, 0.05);
  PA(`oFfuG${i}`, "oFFU", "box", [4.6, 0.03, 0.06], Array.from({ length: 10 }, (_, k) => [R2(x0 + 2.4), 11.88, R2(-3.1 + k * 0.92)]), "grate"); }
LAY("oFloor", [24, 2, 688, 4.5], true);
BOX("oGrate", "oFloor", OX0, OX1, 0, 0.06, -4, 6, "grate");   // 穿孔高架地板（整區），機台站在上面
PA("oHole", "oFloor", "box", [0.22, 0.02, 0.22], Array.from({ length: 48 * 20 }, (_, i) => [R2(OX0 + 0.25 + (i % 48) * 0.5), 0.065, R2(-3.75 + Math.floor(i / 48) * 0.5)]), "dark");
LAY("oDuct", [1.4, 1.4, 675.6, -5.4], true);   // 回風道（r2：移到左後方、入鏡）：半透明直立風管＋頂部接回天花板
BOX("oDuctW", "oDuct", 674.9, 676.3, 0, 12.6, -6.1, -4.7, "hous"); EDGE("oDuctW", "oDuct", 674.9, 676.3, 0, 12.6, -6.1, -4.7, 0.05);
BOX("oDuctT", "oDuct", 674.9, OX0 + 0.2, 12.4, 12.6, -6.1, -4.7, "hous");
PA("oDuctG", "oDuct", "box", [1.2, 0.05, 0.05], Array.from({ length: 6 }, (_, k) => [675.6, R2(0.3 + k * 0.14), -4.68]), "grate");   // 底部回風格柵
// 下吹氣流只畫在機台之間的走道（x 677.3、687.9、699.0，各沿 z 排 6 道）：平行、等速、往下，碰到穿孔地板就往下穿出（不畫穿過機台）
// 下吹氣流（r2：沿畫面橫向排開）：三條走道各 5 道平行細線（等速、往下），到穿孔地板後化成往下的短箭頭（回風穿出地板）
const LANES = [[672.2, 0.5, 5], [677.4, 0.42, 5], [686.85, 0.42, 5], [690.0, 0.4, 5]], LZ = [3.4, -4.6, -4.6, -4.6];   // seg4 r1：四條走道平均分布在畫面寬（左前、回風道右側、射頻電源後方、清洗站後方）   // r3 建議：左走道移到標籤左邊；中間走道移到射頻電源後方（不穿過電源盒與抽氣泵）   // 中間走道前方站了小曝光機、後方是射頻電源：氣流走 z −0.6
LANES.forEach(([x0, g, n], i) => {   // r3：每道一條實線（深青色、0.07 粗）＋往下跑的點（放大 1.3 倍）＋地板處大回風箭頭
  for (let k = 0; k < n; k++) BOX(`oAirL${i}_${k}`, "oFFU", R2(x0 + k * g - 0.038), R2(x0 + k * g + 0.038), 0.6, 11.85, R2(LZ[i] - 0.038), R2(LZ[i] + 0.038), "airLine");   // 線寬減約 30%
  actions[`oAir${i}`] = { type: "flow", layer: "oFFU", path: [[x0, 11.85, LZ[i]], [x0, 0.6, LZ[i]]], n: 4, size: 0.12, shape: "dot", rate: 0.55, color: "airDC", track: false, lanes: n, laneGap: g, laneDir: [1, 0, 0], phase: (i * 0.37) % 1 };
  actions[`oAirF${i}`] = { type: "flow", layer: "oFloor", path: [[x0, 0.7, LZ[i]], [x0, -0.15, LZ[i]]], n: 1, size: 0.42, shape: "arrow", rate: 0.9, color: "airDC", track: false, lanes: n, laneGap: g, laneDir: [1, 0, 0], phase: (i * 0.21) % 1 };
});
actions.oRet = { type: "flow", layer: "oDuct", path: [[675.6, 0.3, -5.4], [675.6, 12.3, -5.4], [OX0 + 3, 12.3, -3.6]], n: 7, size: 0.34, shape: "arrow", rate: 0.35, color: "airDC", track: false };   // 地板下回到風管、往上、回天花板（r3 放大）
// ── 空中搬運軌道（OHT）迴圈：前後兩條軌道＋兩端彎道、吊桿；四台搬運車吊著晶圓盒；計數小燈（跑一趟亮一顆）──
const TY = 11.2, TZ0 = -7.8, TZ1 = -6.2, TX0 = 648, TX1 = 702;   // 軌道在機台後方上空（不擋近景）
LAY("oOHT", [56, 3, 675, 7], true);
for (const z of [TZ0, TZ1]) BOX(`oRail${z}`, "oOHT", TX0, TX1, TY - 0.15, TY + 0.15, z - 0.2, z + 0.2, "steel2");
for (const x of [TX0, TX1]) BOX(`oBend${x}`, "oOHT", x - 0.2, x + 0.2, TY - 0.15, TY + 0.15, TZ0 - 0.2, TZ1 + 0.2, "steel2");
PA("oHang", "oOHT", "box", [0.12, 2.1, 0.12], [652, 664, 676, 688, 700].flatMap((x) => [[x, R2(TY + 1.2), TZ0], [x, R2(TY + 1.2), TZ1]]), "steel");
const CARS = [[652, TZ1], [664, TZ1], [690, TZ0], [676, TZ0]];
CARS.forEach(([x, z], i) => { const L = `oCar${i}`; LAY(L, [1.6, 1.6, x, z], true);
  BOX(`${L}T`, L, x - 0.6, x + 0.6, TY - 0.45, TY - 0.15, z - 0.35, z + 0.35, "machD");
  PA(`${L}R`, L, "box", [0.06, 0.9, 0.06], [[x - 0.4, R2(TY - 0.9), z], [x + 0.4, R2(TY - 0.9), z]], "steel");
  BOX(`${L}F`, L, x - 0.75, x + 0.75, TY - 2.75, TY - 1.35, z - 0.65, z + 0.65, "hous"); EDGE(`${L}F`, L, x - 0.75, x + 0.75, TY - 2.75, TY - 1.35, z - 0.65, z + 0.65, 0.04);
  BOX(`${L}H`, L, x - 0.35, x + 0.35, TY - 1.35, TY - 1.2, z - 0.2, z + 0.2, "dark"); });
LAY("oCnt", [3, 1, MX, TZ1 + 0.6], true);
BOX("oCntP", "oCnt", MX - 1.7, MX + 1.7, TY - 1.3, TY - 0.6, TZ1 + 0.5, TZ1 + 0.6, "dark");
BOX("oCntH", "oCnt", MX - 0.05, MX + 0.05, TY - 0.6, TY - 0.15, TZ1 + 0.2, TZ1 + 0.6, "steel");
for (let i = 0; i < 6; i++) { SPH(`oCntOff${i}`, "oCnt", 0.17, R2(MX - 1.25 + i * 0.5), R2(TY - 0.95), TZ1 + 0.7, "lampOff"); LAY(`oCntOn${i}`, [0.4, 0.4, MX - 1.25 + i * 0.5, TZ1 + 0.7], true); SPH(`oCntL${i}`, `oCntOn${i}`, 0.19, R2(MX - 1.25 + i * 0.5), R2(TY - 0.95), TZ1 + 0.72, "lampG"); }
// 角落小曝光機（蝕刻腔與清洗站之間的後方；示意同一條產線上的曝光站）：底座、立柱、光源盒、鏡筒、光錐（亮滅）、小晶圓
const QX = 690.4, QZ = 8.6, QB = 0.3, QK = 1.25;   // seg4 r1：移到最前方、立柱加高 1.0，燈頭高過清洗站上緣不再重疊；r3 建議：再往右前移、縮到 1.25 倍，少擋清洗站   // r3：放大 1.5 倍（蝕刻腔與清洗站之間的前方）；光錐上寬 0.8、亮核＋外暈
LAY("mMini", [3, 3, QX, QZ]);
BOX("mMiniB", "mMini", QX - 0.9 * QK, QX + 0.9 * QK, 0, QB, QZ - 0.8 * QK, QZ + 0.8 * QK, "edge"); BOX("mMiniC", "mMini", QX - 0.85 * QK, QX - 0.55 * QK, QB, QB + 5.8 * QK, QZ - 0.2 * QK, QZ + 0.2 * QK, "steel2");
BOX("mMiniS", "mMini", QX - 0.8 * QK, QX + 0.8 * QK, QB + 4.8 * QK, QB + 5.8 * QK, QZ - 0.6 * QK, QZ + 0.6 * QK, "mach"); EDGE("mMiniS", "mMini", QX - 0.8 * QK, QX + 0.8 * QK, QB + 4.8 * QK, QB + 5.8 * QK, QZ - 0.6 * QK, QZ + 0.6 * QK, 0.05);
VC("mMiniL", "mMini", 0.32 * QK, QB + 3.4 * QK, QB + 4.6 * QK, "steelCut", { x: QX, z: QZ }); VT("mMiniLE", "mMini", 0.36 * QK, 0.28 * QK, QB + 3.4 * QK, QB + 3.5 * QK, "edge", { x: QX, z: QZ });
VC("mMiniW", "mMini", 0.6 * QK, QB, QB + 0.06, "waf", { x: QX, z: QZ });
LAY("mMiniBeam", [2, 2, QX, QZ]);
{ const yb = QB + 0.08, yt = QB + 3.4 * QK, h = R2(yt - yb), cy = R2((yb + yt) / 2);
  P({ id: "mMiniCone", layer: "mMiniBeam", shape: "cone", size: [0.15, 0.95, h], rot: V, pos: [QX, cy, QZ], mat: "miniCone" });   // 飽和紫（不被發光洗成白）
  P({ id: "mMiniHalo", layer: "mMiniBeam", shape: "cone", size: [0.25, 1.3, h], rot: V, pos: [QX, cy, QZ], mat: "miniHalo" });
  P({ id: "mMiniCol", layer: "mMiniBeam", shape: "cone", size: [0.4, 0.4, 0.9], rot: V, pos: [QX, R2(QB + 4.6 * QK + 0.45), QZ], mat: "miniCone" });
  BOX("mMiniSpot", "mMiniBeam", QX - 0.2, QX + 0.2, QB + 0.06, QB + 0.1, QZ - 0.2, QZ + 0.2, "spot"); }
actions.mMiniGlow = { type: "pulse", parts: ["mMiniSpot"], color: "spotC", glow: 2.0, freq: 3, halo: 1.6 };   // 只讓落點閃，光錐保持飽和紫
info.M = { MX, NX, EXPLODE: { lidA: 2.0, lidB: 2.6, qtzB: 1.0, body: 1.6 }, OHT: { TY, TZ0, TZ1, TX0, TX1, CARS } };
Object.assign(anchors, {
  mLid: A("mLid", [MX - 3.2, 5.4, 0], -60, 0), mQtz: A("mQtz", [MX - 3.1, 4.72, 0], -60, 0), mBody: A("mBody", [MX - 3.0, 3.6, 0], -60, 0), mPump: A("mPump", [MX + 4.3, 1.1, 1.5], 60, 0), mRF: A("mRF", [MX + 5.7, 1.8, -1.4], 60, 0), mChuck: A("mChuck", [MX - 2.4, 2.0, 0], -60, 0), mPlasma: A("mPlasma", [MX - 2.5, 3.4, 0], -60, 0),
  nSpin: A("nSpin", [NX + 2.0, 1.8, 0], 60, 0), oFFU: A("oFFU", [688, 11.9, 4.5], 0, -60),
});

// ═════ IC-9 段落 4（s4）：p 晶圓測試站（x 728）：針測台（底座、吸盤升降、晶圓＋晶粒焊墊）、探針卡（探針頭＋針、電路板、補強框）、頂板框（爆炸時淡出）、測試機（量測表、合格燈）＋電纜 ═════
// 研調 research.md #9：探針卡的針接觸晶粒焊墊，測試機供電量測。尺寸示意（針與焊墊放大）。
const PX = 728;
Object.assign(palette, { pcbG: "#2F7A4A", stiffC: "#8E9BB0", needleG: "#D8B25A", padG: "#E2B44C", meterF: "#F6F8FB", okG: "#2FBF71", curC: "#E67300" });   // 電流點改深橘（淺底上看得清）
Object.assign(materials, { pcbG: M("std", "pcbG", { rough: 0.5, metal: 0.1, tex: "traces", texScale: 2 }), stiff: M("std", "stiffC", { rough: 0.35, metal: 0.85, env: 0.6 }),
  needleG: M("std", "needleG", { rough: 0.25, metal: 0.9, env: 0.9 }), padG: M("std", "padG", { rough: 0.3, metal: 0.9, env: 0.8, emissive: "padG", ei: 0.15 }), meterF: M("std", "meterF", { rough: 0.6, metal: 0 }),
  curDot: glowM("curC", 1.0, 0.5) });
FLOOR("p", PX);
LAY("pBase", [10, 8, PX, 0]);   // 針測台底座＋XY 台＋升降柱
BOX("pBaseB", "pBase", PX - 4.2, PX + 4.2, 0, 1.0, -3.6, 3.6, "mach"); EDGE("pBaseB", "pBase", PX - 4.2, PX + 4.2, 0, 1.0, -3.6, 3.6);
for (const z of [-2.0, 2.0]) BOX(`pRail${z}`, "pBase", PX - 3.6, PX + 3.6, 1.0, 1.2, z - 0.2, z + 0.2, "steel2");
BOX("pXY", "pBase", PX - 2.6, PX + 2.6, 1.2, 1.5, -2.6, 2.6, "machD"); EDGE("pXY", "pBase", PX - 2.6, PX + 2.6, 1.2, 1.5, -2.6, 2.6);
VC("pZcol", "pBase", 0.8, 1.5, 1.9, "steel2", { x: PX, z: 0 });
const PCY = 2.26, GAP = 0.45;   // 晶圓上表面；探針尖在晶圓上方 GAP（吸盤上升 GAP 才接觸）
LAY("pChuck", [6, 6, PX, 0]);   // 吸盤＋晶圓＋晶粒格＋每顆晶粒四個焊墊（升降一起動）
VC("pChk", "pChuck", 2.7, 1.9, 2.2, "steel2", { x: PX, z: 0 }); VT("pChkE", "pChuck", 2.75, 2.65, 1.9, 2.22, "edge", { x: PX, z: 0 });
VC("pWafD", "pChuck", 2.5, 2.2, PCY, "waf", { x: PX, z: 0 });
{ const dies = [], pads = [];
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const x = i * 0.66, z = j * 0.66; if (Math.hypot(Math.abs(x) + 0.33, Math.abs(z) + 0.33) > 2.4) continue;
    dies.push([R2(PX + x), R2(PCY + 0.015), R2(z)]); for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) pads.push([R2(PX + x + dx), R2(PCY + 0.035), R2(z + dz)]); }
  PA("pDie", "pChuck", "box", [0.58, 0.03, 0.58], dies, "dieA"); PA("pPad", "pChuck", "box", [0.13, 0.03, 0.13], pads, "padG"); }
BOX("pGndW", "pChuck", PX + 2.65, PX + 2.85, 1.9, 2.1, -0.1, 0.1, "cu");   // 吸盤接地端
// 頂板框（固定；爆炸時淡出）：四柱＋中間方孔的頂板
LAY("pFrame", [9, 7, PX, 0]);
PA("pPost", "pFrame", "box", [0.5, 3.6, 0.5], [[-3.8, -3.2], [3.8, -3.2], [-3.8, 3.2], [3.8, 3.2]].map(([x, z]) => [R2(PX + x), 2.8, z]), "steel2");
for (const [a, b, c, d] of [[-4.0, 4.0, 2.0, 3.4], [-4.0, 4.0, -3.4, -2.0], [-4.0, -2.0, -2.0, 2.0], [2.0, 4.0, -2.0, 2.0]]) BOX(`pPlate${a}${c}`, "pFrame", PX + a, PX + b, 4.6, 4.85, c, d, "plateT");
OUTLINE("pPlateE", "pFrame", PX - 4.0, PX + 4.0, -3.4, 3.4, 4.85, 0.06, "steel2");
// 探針卡（幾何放在組好的位置）：探針頭（陶瓷塊＋針）、電路板（綠、走線、連接座、零件）、補強框（金屬圈＋十字＋螺絲）
const NT = PCY + 0.04 + GAP;   // 針尖高度
LAY("pNeedle", [2, 2, PX, 0]);
BOX("pHead", "pNeedle", PX - 0.9, PX + 0.9, NT + 0.55, NT + 0.85, -0.9, 0.9, "ceram");
{ const tips = []; for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) for (const [cx, cz] of [[0, 0], [0.66, 0], [-0.66, 0], [0, 0.66], [0, -0.66]]) tips.push([R2(PX + cx + dx), R2(NT + 0.275), R2(cz + dz)]);
  PA("pNdl", "pNeedle", "cyl", [0.045, 0.55], tips, "needleG", { rot: V }); }   // 針加粗 1.5 倍（拆開時看得出一束針）
LAY("pPCB", [7, 7, PX, 0]);
VC("pBoard", "pPCB", 3.3, NT + 0.85, NT + 1.05, "pcbG", { x: PX, z: 0 }); VT("pBoardE", "pPCB", 3.34, 3.26, NT + 0.84, NT + 1.06, "edge", { x: PX, z: 0 });
PA("pPogo", "pPCB", "box", [0.16, 0.05, 0.16], RING(24, 2.9, 0, PX, 0).map(([x, , z]) => [x, R2(NT + 1.075), z]), "padAu");
PA("pCap", "pPCB", "box", [0.22, 0.1, 0.12], RING(10, 1.6, 9, PX, 0).map(([x, , z]) => [x, R2(NT + 1.1), z]), "cap");
BOX("pConn", "pPCB", PX + 2.2, PX + 2.9, NT + 1.05, NT + 1.3, -0.5, 0.5, "dark");
LAY("pStiff", [7, 7, PX, 0]);
VT("pStRing", "pStiff", 3.0, 2.6, NT + 1.05, NT + 1.35, "stiff", { x: PX, z: 0 });
BOX("pStX", "pStiff", PX - 2.7, PX + 2.7, NT + 1.05, NT + 1.3, -0.18, 0.18, "stiff"); BOX("pStZ", "pStiff", PX - 0.18, PX + 0.18, NT + 1.05, NT + 1.3, -2.7, 2.7, "stiff");
PA("pScrew", "pStiff", "cyl", [0.12, 0.08], RING(8, 2.8, 22.5, PX, 0).map(([x, , z]) => [x, R2(NT + 1.39), z]), "dark", { rot: V });
// 測試機（右側）：機櫃、量測表（表面、刻度、指針會轉）、合格綠燈、電纜到頂板與吸盤
LAY("pTester", [3, 4, PX + 6.3, 0]);
BOX("pTB", "pTester", PX + 5.0, PX + 7.6, 0, 4.2, -1.8, 1.8, "machD"); EDGE("pTB", "pTester", PX + 5.0, PX + 7.6, 0, 4.2, -1.8, 1.8);
ZC("pMeterF", "pTester", 0.85, 1.8, 1.9, PX + 6.3, 3.0, "meterF");
for (let i = 0; i <= 6; i++) { const a = 150 - i * 20, [dx, dy] = pol(a, 0.7); P({ id: `pTick${i}`, layer: "pTester", shape: "box", size: [0.04, 0.16, 0.02], rot: [0, 0, R2(a - 90)], pos: [R2(PX + 6.3 + dx), R2(3.0 + dy), 1.91], mat: i >= 4 ? "okLamp" : "ink" }); }
P({ id: "pNeedleM", layer: "pTester", shape: "box", size: [0.05, 0.62, 0.02], pos: [PX + 6.3, 3.29, 1.93], mat: "lampR" });
SPH("pHub", "pTester", 0.08, PX + 6.3, 3.0, 1.94, "dark");
LAY("pOkOff", [1, 1, PX + 6.3, 1.8]); SPH("pOkOffL", "pOkOff", 0.22, PX + 6.3, 1.4, 1.9, "lampOff");
LAY("pOk", [1, 1, PX + 6.3, 1.8]); SPH("pOkL", "pOk", 0.24, PX + 6.3, 1.4, 1.92, "lampG");
BOX("pScr", "pTester", PX + 5.4, PX + 7.2, 3.9, 4.1, 1.8, 1.84, "screen");   // 測試機狀態列（測試中閃）
BOX("pCabA1", "pTester", PX + 4.4, PX + 5.0, 3.6, 3.8, -0.1, 0.1, "cabR"); BOX("pCabA2", "pTester", PX + 4.2, PX + 4.4, 3.6, 4.95, -0.1, 0.1, "cabR"); BOX("pCabA3", "pTester", PX + 2.6, PX + 4.4, 4.85, 5.0, -0.1, 0.1, "cabR");
BOX("pCabB1", "pTester", PX + 2.85, PX + 5.0, 1.95, 2.05, -0.1, 0.1, "cabK");
actions.pMeterSwing = { type: "rotate", parts: ["pNeedleM"], axis: [0, 0, 1], pivot: [PX + 6.3, 3.0, 1.93], angle: -40, hold: true };
actions.pScrBlink = { type: "pulse", parts: ["pScr"], color: "screen", glow: 1.4, freq: 2, halo: 1.2 };
actions.pStiffGlow = { type: "pulse", parts: ["pStRing", "pStX", "pStZ"], color: "stiffC", glow: 1.5, freq: 1.5, halo: 1.4 };   // 標「補強框」時十字框亮邊
actions.pNdlGlow = { type: "pulse", parts: ["pNdl", "pHead"], color: "needleG", glow: 1.8, freq: 1.5, halo: 1.6 };   // 拆開時探針單獨亮邊
actions.pPogoGlow = { type: "pulse", parts: ["pPogo"], color: "padAu", glow: 1.4, freq: 1.5, halo: 1.2 };
actions.pOkGlow = { type: "pulse", parts: ["pOkL"], color: "lampG", glow: 1.6, steady: true, halo: 1.6 };
// 電流（只有針碰到焊墊才流）：測試機正極 → 紅線 → 頂板 → 探針卡 → 探針 → 焊墊 → 晶粒內部 → 吸盤接地 → 黑線 → 測試機負極
// 電流點只走看得到的導線外側（不穿測試頭箱體）：測試機正極 → 紅色電纜（貼電纜前緣 z+0.14）→ 頂板接點；探針（沿針往下）→ 焊墊；吸盤接地 → 黑色電纜 → 測試機負極
actions.pCurA = { type: "flow", layer: "pTester", path: [[PX + 5.0, 3.7, 0.14], [PX + 4.3, 3.7, 0.14], [PX + 4.3, 4.92, 0.14], [PX + 2.6, 4.92, 0.14]], n: 8, size: 0.11, shape: "dot", rate: 0.9, color: "curC", track: false };
actions.pCurB = { type: "flow", layer: "pNeedle", path: [[PX + 0.18, NT + 0.8, 0.18], [PX + 0.18, NT, 0.18], [PX + 0.18, PCY + 0.04, 0.18]], n: 3, size: 0.09, shape: "dot", rate: 1.0, color: "curC", track: false };
actions.pCurC = { type: "flow", layer: "pTester", path: [[PX + 2.85, 2.0, 0.14], [PX + 5.0, 2.0, 0.14]], n: 5, size: 0.11, shape: "dot", rate: 0.9, color: "curC", track: false };
// 測試頭（組好時壓在探針卡上方，經彈簧針塔接電路板；拆解期間抬走淡出）＋機械臂接到測試機
LAY("pTHead", [6.4, 5, PX, 0]);
BOX("pTH", "pTHead", PX - 3.0, PX + 3.0, NT + 1.75, NT + 3.6, -2.4, 2.4, "machD"); EDGE("pTH", "pTHead", PX - 3.0, PX + 3.0, NT + 1.75, NT + 3.6, -2.4, 2.4);
VC("pTower", "pTHead", 1.2, NT + 1.35, NT + 1.75, "steel2", { x: PX, z: 0 });
PA("pTHFin", "pTHead", "box", [0.08, 1.4, 4.4], Array.from({ length: 7 }, (_, i) => [R2(PX - 2.4 + i * 0.8), R2(NT + 2.7), 0]), "steel");
BOX("pArm", "pTHead", PX + 3.0, PX + 5.4, NT + 2.6, NT + 3.0, -0.4, 0.4, "steel2"); BOX("pArmV", "pTHead", PX + 5.1, PX + 5.5, 4.2, NT + 3.0, -0.4, 0.4, "steel2");
info.P = { X: PX, NT, PCY, GAP, EXPLODE: { pStiff: 3.3, pPCB: 2.5, pNeedle: 1.0 } };   // seg4 r3：電路板多抬 0.5，標「探針」時針不被板擋
Object.assign(anchors, {
  pStiff: A("pStiff", [PX - 3.0, NT + 1.2, 0], -60, 0), pPCB: A("pPCB", [PX - 3.3, NT + 0.95, 0], -60, 0), pNeedle: A("pNeedle", [PX - 0.9, NT + 0.4, 0], -60, 0), pChuck: A("pChuck", [PX - 1.6, PCY + 0.04, 1.4], -60, 0),
});


// ═════ IC-9 段落 5（s5–s7）：r 八關流程（x 760）：八個關卡座排成蛇形三排（後→前；規格、藍圖、驗證、排電路、驗收、投片、點亮除錯、量產＝IC-2～IC-9；機構 N1 拿掉出貨），晶圓盒沿蛇形路線前進；
// 前兩關客戶藍、後段由設計服務接手：紙箱罩下打包→滑進設計服務公司（統包），之後產線不斷送出晶片（一路管到量產）
const RX = 760, RSTEP = 2.6, RZ = [-2.6, 0, 2.6];
Object.assign(palette, { clientB: "#3B7BE0", svcA: "#F0A020", crateC: "#C8965A", crateD: "#9C6B36" });
Object.assign(materials, { clientB: M("std", "clientB", { emissive: "clientB", ei: 0.35, rough: 0.5, metal: 0 }), svcA: M("std", "svcA", { emissive: "svcA", ei: 0.35, rough: 0.5, metal: 0 }),
  crateC: M("std", "crateC", { rough: 0.85, metal: 0 }), crateD: M("std", "crateD", { rough: 0.85, metal: 0 }) });
const RPADS = Array.from({ length: 8 }, (_, i) => { const r = Math.floor(i / 3), c = i % 3, cc = r === 1 ? 2 - c : c; return [R2(RX - RSTEP + cc * RSTEP), RZ[r]]; });   // 蛇形：後排左→右、中排右→左、前排左→右
FLOOR("r", RX + 2);
LAY("rBase", [9, 8, RX, 0]);
BOX("rBaseB", "rBase", RX - 4.0, RX + 4.0, 0, 0.35, -3.9, 3.9, "mach"); EDGE("rBaseB", "rBase", RX - 4.0, RX + 4.0, 0, 0.35, -3.9, 3.9);
PA("rPad", "rBase", "box", [1.9, 0.3, 1.9], RPADS.map(([x, z]) => [x, 0.5, z]), "steel2");
PA("rPost", "rBase", "box", [0.16, 1.3, 0.16], RPADS.map(([x, z]) => [R2(x - 0.85), 1.0, R2(z - 0.85)]), "steel2");   // 每關一支小立牌柱
for (let i = 0; i < 7; i++) { const [x0, z0] = RPADS[i], [x1, z1] = RPADS[i + 1];   // 關與關之間的連接軌
  BOX(`rLink${i}`, "rBase", Math.min(x0, x1) - 0.15, Math.max(x0, x1) + 0.15, 0.36, 0.46, Math.min(z0, z1) - 0.15, Math.max(z0, z1) + 0.15, "machD"); }
LAY("rLit", [6, 2, RX - 1.3, RZ[0]]);   // 前兩關（客戶）亮藍：座＋立牌
PA("rLitP", "rLit", "box", [1.92, 0.32, 1.92], RPADS.slice(0, 2).map(([x, z]) => [x, 0.51, z]), "clientB");
PA("rLitF", "rLit", "box", [0.9, 0.5, 0.06], RPADS.slice(0, 2).map(([x, z]) => [R2(x - 0.4), 1.75, R2(z - 0.85)]), "clientB");
LAY("rLitS", [8, 8, RX, 0.6]);   // 排電路～量產五關（設計服務）亮橘；驗證維持中性灰（接手起點依客戶而定）
PA("rLitSP", "rLitS", "box", [1.92, 0.32, 1.92], RPADS.slice(3).map(([x, z]) => [x, 0.51, z]), "svcA");
PA("rLitSF", "rLitS", "box", [0.9, 0.5, 0.06], RPADS.slice(3).map(([x, z]) => [R2(x - 0.4), 1.75, R2(z - 0.85)]), "svcA");
const [RF0X, RF0Z] = RPADS[0], [RL8X, RL8Z] = RPADS[7];
LAY("rFoupL", [1, 1, RF0X, RF0Z]);   // s8「流程走完了」：第二個晶圓盒跑完一圈
BOX("rFoupLB", "rFoupL", RF0X - 0.5, RF0X + 0.5, 0.65, 1.6, RF0Z - 0.5, RF0Z + 0.5, "clientB"); EDGE("rFoupLB", "rFoupL", RF0X - 0.5, RF0X + 0.5, 0.65, 1.6, RF0Z - 0.5, RF0Z + 0.5);
LAY("rFoup", [1, 1, RF0X, RF0Z]);   // 晶圓盒（沿蛇形路線前進）
BOX("rFoupB", "rFoup", RF0X - 0.5, RF0X + 0.5, 0.65, 1.6, RF0Z - 0.5, RF0Z + 0.5, "machD"); EDGE("rFoupB", "rFoup", RF0X - 0.5, RF0X + 0.5, 0.65, 1.6, RF0Z - 0.5, RF0Z + 0.5);
BOX("rFoupH", "rFoup", RF0X - 0.28, RF0X + 0.28, 1.6, 1.75, RF0Z - 0.1, RF0Z + 0.1, "steel2");
LAY("rCrate", [2, 2, RL8X, RL8Z]);   // 紙箱（從上方落下罩住晶圓盒；在最後一關）
BOX("rCrateB", "rCrate", RL8X - 0.8, RL8X + 0.8, 0.65, 2.05, RL8Z - 0.8, RL8Z + 0.8, "crateC"); EDGE("rCrateB", "rCrate", RL8X - 0.8, RL8X + 0.8, 0.65, 2.05, RL8Z - 0.8, RL8Z + 0.8);
BOX("rCrateT", "rCrate", RL8X - 0.82, RL8X + 0.82, 1.3, 1.4, RL8Z - 0.82, RL8Z + 0.82, "crateD");   // 膠帶
// 關卡座編號（七段數字 1–9，平放在座面上，對上 2D 九關）
const SEG = { a: [0, 1, 0.5, 0], b: [1, 0.5, 0, 0.5], c: [1, 0, 0, 0.5], d: [0, 0, 0.5, 0], e: [0, 0, 0, 0.5], f: [0, 0.5, 0, 0.5], g: [0, 0.5, 0.5, 0] };   // [x0, y0, 長 x, 長 y]（字寬 0.5、高 1）
const DIG = { 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg" };
RPADS.forEach(([x, z], i) => { const ox = x + 0.15, oz = z + 0.55, sc = 0.9;   // 數字放座面右下（不壓立牌）；畫面上 y→z（遠→近）
  for (const k of DIG[i + 1]) { const [sx, sy, lx, ly] = SEG[k], x0 = ox + sx * 0.5 * sc, z0 = oz - sy * sc;
    BOX(`rNum${i}${k}`, "rBase", R2(x0 - 0.05), R2(x0 + lx * sc + 0.05), 0.67, 0.71, R2(z0 - ly * sc - 0.05), R2(z0 + 0.05), "dark"); } });
const RSVX = RX + 5.8, RSVZ = 0.9, RSW = 1.55, RSD = 1.1, RSH = 2.5, RDX = RSVX - 0.5;   // 縮小約 30%；屋形（斜屋頂）呼應「蓋房子找統包」；大門、招牌、出貨帶都在正面（+z，對著前排關卡）
LAY("rSvc", [4, 4, RSVX, RSVZ]);   // 設計服務公司（統包）：房子＋大門＋招牌
BOX("rSvcB", "rSvc", RSVX - RSW, RSVX + RSW, 0, RSH, RSVZ - RSD, RSVZ + RSD, "mach"); EDGE("rSvcB", "rSvc", RSVX - RSW, RSVX + RSW, 0, RSH, RSVZ - RSD, RSVZ + RSD);
for (const sd of [-1, 1]) P({ id: `rSvcR${sd}`, layer: "rSvc", shape: "box", size: [R2(RSW * 1.22), 0.16, R2(RSD * 2 + 0.3)], rot: [0, 0, sd * -32], pos: [R2(RSVX + sd * RSW * 0.5), R2(RSH + RSW * 0.32), RSVZ], mat: "cabR" });   // 斜屋頂
BOX("rSvcD", "rSvc", RDX - 0.6, RDX + 0.6, 0.3, 1.7, RSVZ + RSD, RSVZ + RSD + 0.06, "machD");   // 大門（正面）
BOX("rSvcS", "rSvc", RSVX - 1.2, RSVX + 1.2, 1.95, 2.55, RSVZ + RSD, RSVZ + RSD + 0.08, "svcA");   // 正面招牌（設計服務，字用 2D 標籤）
BOX("rSvcX", "rSvc", RDX + 0.8, RDX + 1.6, 0.3, 0.95, RSVZ + RSD, RSVZ + RSD + 0.05, "dark");   // 出貨帶出口（牆上開口）
PA("rSvcW", "rSvc", "box", [0.5, 0.5, 0.04], [[0.85, 1.0]].map(([dx, y]) => [R2(RSVX + dx), y, R2(RSVZ + RSD + 0.03)]), "screen");
PA("rSvcW2", "rSvc", "box", [0.04, 0.5, 0.6], [[-0.8, 1.0], [0.8, 1.0], [-0.8, 2.0], [0.8, 2.0]].map(([dz, y]) => [R2(RSVX + RSW + 0.03), y, R2(RSVZ + dz)]), "screen");   // 側面窗
BOX("rSvcE", "rSvc", RDX - 0.8, RDX + 0.8, 1.72, 1.82, RSVZ + RSD, RSVZ + RSD + 0.45, "cabR");   // 門上雨遮
BOX("rSvcF", "rSvc", RSVX - RSW - 0.1, RSVX + RSW + 0.1, 0, 0.15, RSVZ - RSD - 0.1, RSVZ + RSD + 0.1, "steel2");   // 地基
// 出貨輸送帶（從大門往右）：量產晶片從有門的那面送出、沿帶子水平前進
LAY("rBelt", [6, 1, RSVX + 3.5, RL8Z + 0.3], true);
BOX("rBeltB", "rBelt", RDX + 0.7, RDX + 6.5, 0.3, 0.5, RL8Z - 0.2, RL8Z + 0.8, "machD"); EDGE("rBeltB", "rBelt", RDX + 0.7, RDX + 6.5, 0.3, 0.5, RL8Z - 0.2, RL8Z + 0.8);
actions.rWinGlow = { type: "pulse", parts: ["rSvcW", "rSvcW2"], color: "screen", glow: 1.6, freq: 1.2, halo: 1.3 };
actions.rSignGlow = { type: "pulse", parts: ["rSvcS"], color: "svcA", glow: 1.6, freq: 1.0, halo: 1.4 };
actions.rLitGlow = { type: "pulse", parts: ["rLitF"], color: "clientB", glow: 1.5, freq: 1.2, halo: 1.3 };
actions.rLitSGlow = { type: "pulse", parts: ["rLitSF"], color: "svcA", glow: 1.5, freq: 1.2, halo: 1.3 };
actions.rConv = { type: "flow", layer: "rBase", path: RPADS.map(([x, z]) => [x, 0.75, z]), n: 9, size: 0.26, shape: "arrow", rate: 0.12, color: "seam", track: false };   // 路線箭頭一直在走
actions.rRun = { type: "flow", layer: "rBase", path: RPADS.map(([x, z]) => [x, 0.9, z]), n: 1, size: 0.42, shape: "dot", rate: 0.9, color: "svcA", track: false };   // 「走完全程」：一顆亮點跑完九關
actions.rIn = { type: "flow", layer: "rBase", path: [[RL8X + 0.9, 0.8, RL8Z], [RDX - 0.3, 0.8, RL8Z]], n: 3, size: 0.42, shape: "arrow", rate: 0.7, color: "svcA", track: false };   // 交棒：箭頭一路送進大門
actions.rOut = { type: "flow", layer: "rBelt", path: [[RDX + 0.4, 0.75, RL8Z + 0.3], [RDX + 6.3, 0.75, RL8Z + 0.3]], n: 5, size: 0.34, shape: "dot", rate: 0.35, color: "lampG", track: false };   // 量產：晶片沿出貨帶水平前進
info.R = { X: RX, PADS: RPADS, STEP: RSTEP, SVX: RSVX, SVZ: RSVZ, SVW: RSW, DOORX: RDX, CAM: cam(RX + 2, 2.0, 0, 34, 40) };
Object.assign(anchors, { rSvc: A("rSvc", [RSVX, 2.55, RSVZ + RSD], 0, -90), rFoup: A("rFoup", [RPADS[0][0], 1.8, RPADS[0][1]], 0, -90) });

// ═════ IC-9 段落 6（s8–s9）：t 手機（x 800，平躺）：外殼、主機板（含手機主晶片）、電池、螢幕；沿 y 軸爆炸分解，主晶片發光
const TX = 800, TW = 1.75, TL = 3.6;   // 組好總厚約 0.45（厚寬比近 1:8）
Object.assign(palette, { battC: "#5A6B82", phoneC: "#C9D2DE", dispC: "#151B26", scrOff: "#2B3A55", scrOnC: "#9CC8FF", battL: "#E9EDF2" });
Object.assign(materials, { battC: M("std", "battC", { rough: 0.55, metal: 0.25 }), phoneC: M("std", "phoneC", { rough: 0.35, metal: 0.7, env: 0.5 }), dispC: M("std", "dispC", { rough: 0.15, metal: 0.3, env: 0.8 }),
  scrOff: M("std", "scrOff", { rough: 0.2, metal: 0.3, env: 0.7 }), scrOn: M("std", "scrOnC", { emissive: "scrOnC", ei: 0.9, rough: 0.3, metal: 0 }), battL: M("std", "battL", { rough: 0.7, metal: 0 }) });
LAY("tCase", [4, 8, TX, 0]);
BOX("tCaseB", "tCase", TX - TW, TX + TW, 0, 0.08, -TL, TL, "phoneC"); EDGE("tCaseB", "tCase", TX - TW, TX + TW, 0, 0.08, -TL, TL);
for (const [x0, x1, z0, z1] of [[-TW, TW, -TL, -TL + 0.1], [-TW, TW, TL - 0.1, TL], [-TW, -TW + 0.1, -TL, TL], [TW - 0.1, TW, -TL, TL]]) BOX(`tRim${x0}${z0}`, "tCase", TX + x0, TX + x1, 0.08, 0.34, z0, z1, "phoneC");
LAY("tBoard", [3.2, 3, TX, -2.0]);
BOX("tBoardB", "tBoard", TX - 1.5, TX + 1.5, 0.1, 0.15, -3.3, -0.6, "pcbG"); EDGE("tBoardB", "tBoard", TX - 1.5, TX + 1.5, 0.1, 0.15, -3.3, -0.6);
PA("tIc", "tBoard", "box", [0.45, 0.06, 0.35], [[TX - 0.95, 0.18, -1.1], [TX + 0.95, 0.18, -1.1], [TX + 0.95, 0.18, -2.9], [TX - 0.95, 0.18, -2.9]], "dark");
VC("tCam", "tBoard", 0.32, 0.15, 0.3, "dark", { x: TX - 1.0, z: -3.0 });
LAY("tSoC", [1, 1, TX, -2.0]);   // 手機主晶片（發光）
BOX("tSoCB", "tSoC", TX - 0.55, TX + 0.55, 0.15, 0.24, -2.55, -1.45, "dark"); EDGE("tSoCB", "tSoC", TX - 0.55, TX + 0.55, 0.15, 0.24, -2.55, -1.45);
BOX("tSoCT", "tSoC", TX - 0.38, TX + 0.38, 0.24, 0.25, -2.38, -1.62, "gold");
LAY("tBatt", [3, 3.5, TX, 1.5]);   // 電池：扁長方軟包、淺灰標籤＋正負極（不像晶片：沒有焊盤、不是金色）
BOX("tBattB", "tBatt", TX - 1.2, TX + 1.2, 0.1, 0.3, -0.3, 3.3, "battC"); EDGE("tBattB", "tBatt", TX - 1.2, TX + 1.2, 0.1, 0.3, -0.3, 3.3);
BOX("tBattL", "tBatt", TX - 0.95, TX + 0.95, 0.3, 0.31, 0.3, 2.7, "battL");
BOX("tBattP1", "tBatt", TX - 0.75, TX - 0.35, 0.31, 0.33, 0.62, 0.70, "dark"); BOX("tBattP2", "tBatt", TX - 0.59, TX - 0.51, 0.31, 0.33, 0.46, 0.86, "dark");   // ＋
BOX("tBattM", "tBatt", TX + 0.35, TX + 0.75, 0.31, 0.33, 0.62, 0.70, "dark");   // －
BOX("tBattT", "tBatt", TX - 0.3, TX + 0.3, 0.12, 0.2, -0.6, -0.3, "steel2");   // 排線接頭（接主機板）
LAY("tScreen", [4, 8, TX, 0]);
BOX("tScrG", "tScreen", TX - TW, TX + TW, 0.34, 0.42, -TL, TL, "dispC"); EDGE("tScrG", "tScreen", TX - TW, TX + TW, 0.34, 0.42, -TL, TL);
BOX("tScrD", "tScreen", TX - TW + 0.12, TX + TW - 0.12, 0.42, 0.43, -TL + 0.25, TL - 0.25, "scrOff");   // 螢幕（未亮：深藍玻璃）
LAY("tScrOn", [4, 8, TX, 0]);   // 螢幕亮起（均勻漸亮）＋主晶片位置小亮點
BOX("tScrOnD", "tScrOn", TX - TW + 0.12, TX + TW - 0.12, 0.43, 0.44, -TL + 0.25, TL - 0.25, "scrOn");
PA("tScrIcon", "tScrOn", "box", [0.5, 0.01, 0.5], [[-0.8, 1.0], [0, 1.0], [0.8, 1.0], [-0.8, 1.9], [0, 1.9], [0.8, 1.9]].map(([dx, z]) => [R2(TX + dx), 0.445, z]), "screen");
BOX("tScrDot", "tScrOn", TX - 0.16, TX + 0.16, 0.44, 0.45, -2.16, -1.84, "lampY");
actions.tSoCGlow = { type: "pulse", parts: ["tSoCB", "tSoCT"], color: "lampY", glow: 2.0, freq: 1.6, halo: 2.2 };   // 主晶片發光
actions.tDotGlow = { type: "pulse", parts: ["tScrDot"], color: "lampY", glow: 1.8, freq: 1.4, halo: 1.2 };
info.T = { X: TX, EXPLODE: { tScreen: { dy: 2.4, dz: -3.4 }, tScrOn: { dy: 2.4, dz: -3.4 }, tBatt: { dy: 0.9, dx: 3.8 }, tBoard: { dy: 0.8 }, tSoC: { dy: 0.8 } } };   // 斜向爆炸：螢幕往上往後、電池往右，主機板與主晶片露在前面
Object.assign(anchors, { tScreen: A("tScreen", [TX - TW, 0.42, 0], -60, 0), tSoC: A("tSoC", [TX - 0.55, 0.25, -2.0], -60, 0), tBatt: A("tBatt", [TX - 1.2, 0.3, 1.5], -60, 0), tBoard: A("tBoard", [TX - 1.5, 0.15, -0.9], -60, 0) });

// ═════ 標註點（2D 標籤用）═════
const BI = info.B;
Object.assign(anchors, {
  aChip: A("aChip", [AX, DIE_T, -6], 0, -150), aStamp: A("aStamp", [STP[0], STP[1] + 2.4, STP[2]], 0, -90), aForm: A("aForm", [AFX, AF.yt, -11.2], 0, -90),
  bTime: A("bTime", [BCX[0] - 0.8, 2.2, 0.6], 0, -110), bTimeCar: A("bTimeCar", [BCX[0] - 2.6, 1.2, 0.6], -40, -90), bPow: A("bPow", [BI.POW.gauge[0], 4.9, -0.9], 0, -110),
  bGap: A("bGap", [BCX[2] - 0.9, 0.75, 2.3], 0, 100), bMatch: A("bMatch", [BCX[3] - 0.6, 3.8, -0.6], 0, -110),
  cHouse: A("cHouse", [HCX, R2(HWY + 2.7), -0.5], 0, -110), cBar: A("cBar", [BPX - 1.8, BPY, BAZ], 0, 100), cBoard: A("cBoard", [CBX, R2(CF.yt), -1.0], 0, -90),
  cCross4: A("cCross4", [CF.fx, CF.ys[4], CF.zf], -90, 0), cSign: A("cSign", [SGX, SGY, CF.zf], 90, 0),
  dWall: A("dWall", [HC[0], WT, WZF], 0, -100), dHatch: A("dLid", [HC[0], HC[1] + HH, WZF], 0, -100), dProbe: A("dProbe", [PRX, PRY + 0.3, 3.0], 60, -90),
  dChip: A("dChip", [KC[0], KT, KC[1] - KS], 0, -130), dTest: A("dTest", [TC[0], KT + 0.4, TC[1]], 60, -110), dTap: A("dTap", [PDX, 3.85, PZ1], 70, -60),
  fRoute: A("fRoute", [FX, 0.3, 1.2], 0, 110), fSt0: A("fSt0", [FST[0], PLH + 0.5, 0], 0, 90), fSt3: A("fSt3", [FST[3], PLH + 1.4, 0], 0, 90),
  fTest0: A("fTest0", [FTX[0], FTY + 0.8, 0], 0, -90), fTest1: A("fTest1", [FTX[1], FTY + 0.8, 0], 0, -90), fTest2: A("fTest2", [FTX[2], FTY + 0.8, 0], 0, -90),
  eForm: A("eForm", [EFX, R2(EF.yt), -2.0], 0, -90), eSeal: A("eSeal", [ESX, ESY, EF.zf], 90, 0), eFile: A("eFile", [FL0, FLY + 0.3, FLZ], 0, -90), eFab: A("eFab", [R2((FB0 + FB1) / 2), FBH + 2.6, -1.25], 0, -110),
});
const model = {
  name: "示意 IC 上游第 9 集 放行量產：A1 晶片與整片晶圓、曝光機爆炸分解（光源、光罩台與光罩、投影鏡組、晶圓台）與光錐逐格曝光、晶圓盒送入送出（沿用舊站：IC 上游第 6 集 簽核與可測試設計：排好的電路圖與待簽核章型板、簽核四項小站台（時序、耗電、間距、對圖）、驗屋（房子、擋桿、驗收板打勾與紅叉、簽名章）、牆上檢修孔與晶片測試電路、測試電路在流程中的三個可能位置、驗收全綠後檔案飛向晶圓廠",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 64, elev: 36, y: 3 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: JSON.parse(JSON.stringify({ AX, BX, CX, DX, FX, EX, ...info }), (k, v) => (typeof v === "number" ? R2(v) : v)),
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");

// ── model-notes.md（給 genscript 用的速查）──
const byPre = (p) => layers.map((l) => l.id).filter((id) => new RegExp(`^${p}[A-Z0-9]`).test(id));
const actPre = (p) => Object.keys(actions).filter((id) => id.startsWith(p));
const actLine = (id) => { const d = actions[id]; const x = d.type === "rotate" ? (d.level ? `平移 hold（SLIDE）` : d.angle !== undefined ? `轉到 ${d.angle}°${d.hold ? " hold" : "，until 後轉回"}` : d.swing ? `擺 ±${d.swing}°` : `轉 ${d.rps} rps`) : d.type === "pulse" ? (d.steady ? "穩亮" : `閃 ${d.freq}Hz`) : d.type === "flow" ? `${d.shape} 流${d.free ? "（free）" : ""}` : d.type; return `${id}（${x}）`; };
const ST = [["k", "IC-9 鉤子晶圓", KX], ["l", "IC-9 曝光機", LX], ["m", "IC-9 蝕刻腔", MX], ["n", "IC-9 清洗站", NX], ["o", "IC-9 FFU／OHT", 688], ["p", "IC-9 晶圓測試站", PX], ["r", "IC-9 九關流程軌道", RX], ["t", "IC-9 手機爆炸", TX], ["j", "IC-8 測試板", JX], ["h", "s1/s4 花錢", QH], ["g", "s3 光罩", QG], ["i", "s5 拼團", QI], ["a", "s1 鉤子", AX], ["b", "s2 簽核四項", BX], ["c", "s3 驗屋", CX], ["d", "s4 檢修孔", DX], ["f", "s5 先後", FX], ["e", "s6 收尾", EX]];
const NI = model.info;
const notes = [
  "# tech-ic-massprod model 速查（gen-model.mjs 產生，勿手改）", "",
  `零件 ${parts.length}、層 ${layers.length}、動作 ${Object.keys(actions).length}、錨點 ${Object.keys(anchors).length}。站別前綴：a=s1 b=s2 c=s3 d=s4 f=s5 e=s6（STA 正則 ^{pre}[A-Z0-9]）。`,
  "鏡頭建議（info.<站>.CAM：x, y, z, d, elev）；rotate 角度型動作的移動時間＝run 的 ramp 幀數（預設 THEME_3D.ops.ramp），開車、飛檔案建議 ramp 24–45。", "",
];
ST.forEach(([p, name, X]) => {
  const k = p.toUpperCase(), I = NI[k];
  notes.push(`## ${p}｜${name}（x ${X}）`);
  notes.push(`- layers：${byPre(p).join("、")}`);
  notes.push(`- actions：${actPre(p).map(actLine).join("、")}`);
  notes.push(`- anchors：${Object.keys(anchors).filter((a) => a.startsWith(p)).join("、")}`);
  notes.push(`- info.${k}：${JSON.stringify(I)}`);
  notes.push("");
});
notes.push("## 用法提示",
  "- 預設全部可見；要逐步出現的層（燈號 On/Ok/Late、勾、叉、章、測試方塊、光束、探針…）在 genscript 先 hid 再 pop。",
  "- a：aStamp 用 drop(dy=info.A.STAMP_DROP_DY)；aForm pop。aSig0–2＋aWireGlow 讓電路板在動。",
  "- b：四站 bTime/bPow/bGap/bMatch 可逐個 pop；bTimeLate 與 bTimeOk 疊在同一燈座（hide 切換，遲到＝bTimeLate＋bTimeLateBlink，準時＝bTimeOk＋bTimeOkGlow）；bTimeDrive 把小車開到終點（+info.B.TIME.carDX）；bPowNeedle 指針轉進綠區；bMatchSlide 把 bMatchOver 從藍圖滑到電路圖上；bGapRuler pop 量尺。",
  "- c：cTick0–3 依序 pop、cCross4 先出現（cCrossBlink）＋cBar 出現＋cBarLower 放下（until＝升起）；之後 hide cCross4、pop cTick4、cSign 蓋章（drop）。",
  "- d：dLidOpen 開蓋（until 後關回）；dProbeIn 探桿伸入 3.2（until 後退出），伸入後 pop dBeam＋dProbeLight；右半 dTestGlow、dTapSig 沿虛線跑；dTapNeedle 可 drop、dTapOk pop＋dTapOkGlow。",
  "- f：fTest0/1/2 三個位置完全同款（同大小、同亮度），一次只 pop 一個（或依序換），不要用箭頭或推鏡強調其中一個；fFlow 是整條路線的方向，不屬於任何一個位置。",
  "- e：eTick0–3＋eFormOk 全綠、eSeal drop 蓋章；eFileFly 拱形飛到碼頭（hold）、eChuteFlow 箭頭；到達後 pop eFabLit＋eFabGlow，eSmoke 煙。");
fs.writeFileSync(path.join(HERE, "model-notes.md"), notes.join("\n") + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作、${Object.keys(anchors).length} 個錨點`);
