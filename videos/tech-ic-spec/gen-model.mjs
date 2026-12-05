// node videos/tech-ic-spec/gen-model.mjs → 寫 videos/tech-ic-spec/model.json（IC 上游第 2 集「想清楚要做什麼：晶片的規格書」，2026/12/05）
// 共用積木（材質、BOX／PA／PIPEA 等）照 tech-system-compare/gen-model.mjs；以下站點全部新寫。1 單位≈10 cm；鏡頭一律從 +z 看 −z。
// 站點（x 相隔 60）：D 設計桌 0｜K 規格書特寫 60｜B 辦桌 120｜F 流程軌 180｜T 取捨 240｜M 需求匯流 300｜R 光罩重做 360。不畫人、無品牌、機身不印字。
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
Object.assign(palette, { texW: "#FFFFFF" });
const TXM = (name, text, asp, bg, fg, bd) => { materials[name] = M("std", "texW", { rough: 0.6, metal: 0, tex: `txt:${text}|${asp}|${bg}|${fg}${bd ? "|" + bd : ""}`, texScale: 1 }); return name; };
const info = {};
// ═════ 本片材質（IC 規格書）═════
Object.assign(palette, { redT: "#C8372D", clothC: "#F7F4EC", chairC: "#D9483B", vegG: "#4FA84A", vegO: "#E8832B", vegP: "#7B4FA3", chiliC: "#D2301F", menuC: "#FFF3D6", bookC: "#2F5FA8", bookD: "#1F3F73", tabA: "#F2B632", tabB: "#E5484D", tabC: "#2FBF71", tabD: "#4FA3E8",
  wokC: "#2E3036", sandC: "#E8B85A", coinC: "#E3B93C", coinD: "#B88A1E", waferC: "#7E8CA6", crossC: "#E5242B", maskPl: "#CFE9EE", rackSl: "#49546A", stampC: "#D93A2B", gateC: "#8E9BB0", tentC: "#F2F4F8", lanternC: "#E8503A" });
Object.assign(materials, {
  redT: M("std", "redT", { rough: 0.5, metal: 0.05, env: 0.3 }), cloth: M("std", "clothC", { rough: 0.9, metal: 0 }), chair: M("std", "chairC", { rough: 0.5, metal: 0.05, env: 0.3 }),
  vegG: M("std", "vegG", { rough: 0.7, metal: 0 }), vegO: M("std", "vegO", { rough: 0.6, metal: 0 }), vegP: M("std", "vegP", { rough: 0.5, metal: 0.05 }), chili: M("std", "chiliC", { rough: 0.4, metal: 0, emissive: "chiliC", ei: 0.2 }),
  menu: M("std", "menuC", { rough: 0.9, metal: 0 }), book: M("std", "bookC", { rough: 0.6, metal: 0.05, env: 0.3 }), bookD: M("std", "bookD", { rough: 0.6, metal: 0.05 }),
  tabA: M("std", "tabA", { rough: 0.6, metal: 0 }), tabB: M("std", "tabB", { rough: 0.6, metal: 0 }), tabC: M("std", "tabC", { rough: 0.6, metal: 0 }), tabD: M("std", "tabD", { rough: 0.6, metal: 0 }),
  wok: M("std", "wokC", { rough: 0.35, metal: 0.8, env: 0.6 }), sand: M("std", "sandC", { rough: 0.9, metal: 0 }), coin: M("std", "coinC", { rough: 0.25, metal: 0.9, env: 0.8 }), coinD: M("std", "coinD", { rough: 0.3, metal: 0.8, env: 0.6 }),
  wafer: M("std", "waferC", { rough: 0.2, metal: 0.7, env: 0.8 }), cross: M("std", "crossC", { rough: 0.4, metal: 0, emissive: "crossC", ei: 0.7 }), maskPl: M("phys", "maskPl", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.7, env: 0.8 }),
  rackSl: M("std", "rackSl", { rough: 0.5, metal: 0.5, env: 0.4 }), stamp: M("std", "stampC", { rough: 0.5, metal: 0.1, emissive: "stampC", ei: 0.3 }), gate: M("std", "gateC", { rough: 0.4, metal: 0.6, env: 0.5 }), tent: M("std", "tentC", { rough: 0.8, metal: 0 }), lantern: M("std", "lanternC", { rough: 0.5, metal: 0, emissive: "lanternC", ei: 0.5 }),
});
const FLOORBG = (pre, X, w, mat = "floor") => { LAY(`${pre}Room`, [w, 2, X, 0], true); BOX(`${pre}Floor`, `${pre}Room`, X - w / 2, X + w / 2, -0.05, 0, -14, 16, mat); BOX(`${pre}Wall`, `${pre}Room`, X - w / 2, X + w / 2, 0, 36, -14.4, -14, "wall");
  /* 12-06：地板縫線（0.01×0.05 的細長板，與地板共面、逐幀閃爍）已移除 */ };
// 規格書（合上）：封面、書背、紙頁側邊、側邊索引標籤；底面中心 (x,y,z)，寬 w 高 h（立面）厚 t；平放（封面朝 +y）
const BOOK = (id, layer, x, y, z, w = 5, d = 7, t = 0.9) => {
  BOX(`${id}Pg`, layer, x - w / 2, x + w / 2, y + 0.08, y + t - 0.08, z - d / 2 + 0.1, z + d / 2 - 0.05, "paper");
  BOX(`${id}Cv`, layer, x - w / 2 - 0.06, x + w / 2 + 0.06, y + t - 0.08, y + t, z - d / 2, z + d / 2, "book");
  BOX(`${id}Bk`, layer, x - w / 2 - 0.06, x + w / 2 + 0.06, y, y + 0.08, z - d / 2, z + d / 2, "bookD");
  BOX(`${id}Sp`, layer, x - w / 2 - 0.12, x - w / 2 - 0.02, y, y + t, z - d / 2, z + d / 2, "bookD");
  PA(`${id}Ln`, layer, "box", [w * 0.5, 0.02, 0.12], [[x + 0.3, y + t + 0.005, z - d * 0.25], [x + 0.3, y + t + 0.005, z - d * 0.1]], "bpW");
  PA(`${id}Tab`, layer, "box", [0.5, t * 0.22, 0.5], [0, 1, 2, 3].map((i) => [x + w / 2 + 0.25, y + t * 0.2 + (i % 2) * t * 0.3, z - d * 0.3 + i * d * 0.2]), "tabA");
  PA(`${id}Tab2`, layer, "box", [0.5, t * 0.22, 0.5], [[x + w / 2 + 0.25, y + t * 0.5, z - d * 0.1], [x + w / 2 + 0.25, y + t * 0.2, z + d * 0.3]], "tabD");
  BOX(`${id}Lb`, layer, x - w * 0.4, x + w * 0.4, y + t, y + t + 0.03, z - d * 0.15, z + d * 0.19, TXM(`tx${id}`, "規格書", R2((w * 0.8) / (d * 0.34)), "#2F5FA8", "#FFFFFF", "#FFFFFF"));
};
// 晶片裸晶：基板＋格線（空白）；filled 才有電路塊
const DIEFRAME = (id, layer, x, y, z, s, filled = false) => {
  BOX(`${id}Sub`, layer, x - s / 2, x + s / 2, y, y + 0.35, z - s / 2, z + s / 2, "sm");
  BOX(`${id}Si`, layer, x - s * 0.38, x + s * 0.38, y + 0.35, y + 0.5, z - s * 0.38, z + s * 0.38, "si");
  const n = 6, g = s * 0.76 / n;
  PA(`${id}GX`, layer, "box", [s * 0.76, 0.03, 0.04], Array.from({ length: n + 1 }, (_, i) => [x, y + 0.52, R2(z - s * 0.38 + i * g)]), "dash");
  PA(`${id}GZ`, layer, "box", [0.04, 0.03, s * 0.76], Array.from({ length: n + 1 }, (_, i) => [R2(x - s * 0.38 + i * g), y + 0.52, z]), "dash");
  PA(`${id}Pd`, layer, "box", [0.3, 0.06, 0.18], Array.from({ length: 10 }, (_, i) => [R2(x - s * 0.45 + i * s * 0.1), y + 0.38, R2(z - s * 0.46)]).concat(Array.from({ length: 10 }, (_, i) => [R2(x - s * 0.45 + i * s * 0.1), y + 0.38, R2(z + s * 0.46)])), "padAu");
  if (filled) PA(`${id}Blk`, layer, "box", [g * 0.8, 0.12, g * 0.8], Array.from({ length: n * n }, (_, i) => [R2(x - s * 0.38 + g * ((i % n) + 0.5)), y + 0.56, R2(z - s * 0.38 + g * (Math.floor(i / n) + 0.5))]), "die");
};
const DX = 0, KX = 60, BX = 120, FX = 180, TX = 240, MX = 300, RX = 360;

// ═════ 站 D：設計桌（x 0）：空白裸晶、規格書、繪圖桌與藍圖捲軸、蓋章 ═════
FLOORBG("d", DX, 64, "woodF");
PA("dPeg", "dRoom", "box", [0.18, 0.18, 0.1], Array.from({ length: 60 }, (_, i) => [DX - 18 + (i % 15) * 2.4, 12 + Math.floor(i / 15) * 3, -13.95]), "seam");
BOX("dShelf", "dRoom", DX - 18, DX - 6, 22, 22.4, -14, -12, "wood");
PA("dShBook", "dRoom", "box", [0.8, 3.4, 2], Array.from({ length: 8 }, (_, i) => [DX - 17 + i * 1.1, 24.2, -13]), "frp");
LAY("dDesk", [26, 6, DX - 2, 4]); LAY("dDie", [10, 2, DX - 6, 8]); LAY("dPencil", [8, 1, DX - 6, 9]); LAY("dBook", [6, 2, DX + 7, 8]);
BOX("dTop", "dDesk", DX - 14, DX + 12, 6.2, 6.8, -6, 5, "wood");
PA("dLeg", "dDesk", "box", [0.8, 6.2, 0.8], [[DX - 13.2, 3.1, -5.2], [DX + 11.2, 3.1, -5.2], [DX - 13.2, 3.1, 4.2], [DX + 11.2, 3.1, 4.2]], "woodD");
BOX("dDrawer", "dDesk", DX - 6, DX + 4, 4.0, 6.2, 4.9, 5.1, "woodD");
PA("dKnob", "dDesk", "sphere", [0.25], [[DX - 1, 5.1, 5.25]], "gold");
BOX("dMat", "dDesk", DX - 12, DX + 1, 6.8, 6.9, -5, 3, "tile");
DIEFRAME("dDie", "dDie", DX - 6, 6.9, -1, 8, false);
// 鉛筆：木桿＋筆尖＋橡皮擦，放在裸晶旁、念到「畫電路」時靠近又停住
P({ id: "dPcl", layer: "dPencil", shape: "box", size: [4.2, 0.28, 0.28], pos: [DX - 0.5, 7.15, 3.2], mat: "tabA" });
P({ id: "dPclT", layer: "dPencil", shape: "box", size: [0.7, 0.2, 0.2], pos: [DX - 3.05, 7.15, 3.2], mat: "woodF" });
P({ id: "dPclE", layer: "dPencil", shape: "box", size: [0.4, 0.3, 0.3], pos: [DX + 1.75, 7.15, 3.2], mat: "tabB" });
BOOK("dBk", "dBook", DX + 7, 6.8, 0.5, 5, 7, 0.9);
// 繪圖桌（右側，s7 規格書蓋章後推過來）：傾斜面板、藍圖捲軸、尺
LAY("dDraw", [14, 8, DX + 17, 6]);
PA("dDrLeg", "dDraw", "box", [0.5, 6, 0.5], [[DX + 11, 3, -3], [DX + 23, 3, -3], [DX + 11, 3, 3], [DX + 23, 3, 3]], "steel");
BOX("dDrTop", "dDraw", DX + 10.5, DX + 23.5, 6, 6.4, -3.5, 3.5, "board");
BOX("dDrPaper", "dDraw", DX + 11.2, DX + 22.8, 6.4, 6.46, -3, 3, "bp2");
PA("dDrLn", "dDraw", "box", [10, 0.02, 0.06], Array.from({ length: 5 }, (_, i) => [DX + 17, 6.48, -2 + i * 1]), "bpW");
P({ id: "dRoll", layer: "dDraw", shape: "cyl", size: [1.0, 6.5], rot: HX, pos: [DX + 17, 7.45, -2.0], mat: "bpW" });
P({ id: "dRollC", layer: "dDraw", shape: "cyl", size: [1.04, 0.3], rot: HX, pos: [DX + 13.6, 7.45, -2.0], mat: "steel" });
P({ id: "dRule", layer: "dDraw", shape: "box", size: [6, 0.08, 0.6], pos: [DX + 17, 6.5, 2.3], mat: "rul" });
LAY("dStamp", [3, 4, DX + 7, 14]);
P({ id: "dStH", layer: "dStamp", shape: "cyl", size: [0.3, 2.2], rot: V, pos: [DX + 7, 9.0, 0.5], mat: "dark" });
P({ id: "dStK", layer: "dStamp", shape: "sphere", size: [0.55], pos: [DX + 7, 10.2, 0.5], mat: "dark" });
BOX("dStB", "dStamp", DX + 6.1, DX + 7.9, 7.8, 8.0, -0.4, 1.4, "stamp");
LAY("dMark", [3.4, 1, DX + 7, 7.8]);
BOX("dMk", "dMark", DX + 6.1, DX + 7.9, 7.72, 7.76, -0.4, 1.4, TXM("txStamp", "定案", 1, "#D93A2B", "#FFFFFF", "#FFFFFF"));   // 蓋章後留在封面上的紅色印記（先隱藏，章落下後顯現）
info.D = { DX };
actions.dPencilMove = { type: "rotate", _說明: "鉛筆靠近裸晶又停住（輕微轉）", parts: ["dPcl", "dPclT", "dPclE"], axis: [0, 1, 0], angle: 14, hold: false, pivots: Object.fromEntries(["dPcl", "dPclT", "dPclE"].map((id) => [id, [DX + 1.5, 7.15, 3.2]])) };
actions.dBkTilt = { type: "pulse", parts: ["dBkLb"], color: "tabA", glow: 0.9, freq: 0.01, halo: 0.2, steady: true };

// ═════ 站 K：規格書特寫（x 60）：翻開、四欄（功能勾選／速度表／電量表／成本牌）═════
FLOORBG("k", KX, 40, "woodF");
LAY("kBook", [24, 22, KX, 6]);
BOX("kCvL", "kBook", KX - 13.4, KX - 0.2, 0, 0.35, -9.6, 9.6, "book"); BOX("kCvR", "kBook", KX + 0.2, KX + 13.4, 0, 0.35, -9.6, 9.6, "book");
BOX("kPgL", "kBook", KX - 13, KX - 0.3, 0.35, 0.85, -9.2, 9.2, "paper"); BOX("kPgR", "kBook", KX + 0.3, KX + 13, 0.35, 0.85, -9.2, 9.2, "paper");
BOX("kSpine", "kBook", KX - 0.35, KX + 0.35, 0.3, 0.9, -9.4, 9.4, "bookD");
PA("kEdgeL", "kBook", "box", [12.6, 0.03, 0.05], Array.from({ length: 5 }, (_, i) => [KX - 6.65, 0.6 + i * 0.07, -9.25]), "seam");
PA("kTabs", "kBook", "box", [0.8, 0.5, 2.6], [[KX + 13.4, 0.6, -6], [KX + 13.4, 0.6, -2], [KX + 13.4, 0.6, 2], [KX + 13.4, 0.6, 6]], "tabA");
PA("kHd", "kBook", "box", [5.2, 0.04, 0.55], [[KX - 6.5, 0.88, -8.3], [KX + 6.5, 0.88, -8.3]], "ink");
// ① 功能清單（左上）：四列勾選框＋文字線
LAY("kList", [11, 7, KX - 6.6, 1]);
for (let i = 0; i < 4; i++) {
  const z = -6.2 + i * 1.7;
  OUTLINE(`kCb${i}`, "kList", KX - 11.8, KX - 10.6, z - 0.55, z + 0.55, 0.9, 0.08, "ink");
  BOX(`kLn${i}`, "kList", KX - 9.8, KX - 3.8 - (i % 2) * 1.0, 0.86, 0.92, z - 0.12, z + 0.12, "ink");
}
for (let i = 0; i < 4; i++) { LAY(`kTick${i}`, [1.6, 1.6, KX - 11.2, 1]);
  const z = -6.2 + i * 1.7;
  P({ id: `kTk${i}a`, layer: `kTick${i}`, shape: "box", size: [0.7, 0.1, 0.16], rot: [0, 40, 0], pos: [KX - 11.45, 1.0, z + 0.15], mat: "okGlow" });
  P({ id: `kTk${i}b`, layer: `kTick${i}`, shape: "box", size: [1.3, 0.1, 0.16], rot: [0, -50, 0], pos: [KX - 11.0, 1.0, z - 0.05], mat: "okGlow" }); }
// ② 速度表（左下）：圓盤、刻度、紅色指針
LAY("kDial", [8, 8, KX - 6.6, 1]);
const DLX = KX - 6.6, DLZ = 4.2;
P({ id: "kDialF", layer: "kDial", shape: "cyl", size: [3.4, 0.25], rot: V, pos: [DLX, 1.0, DLZ], mat: "dial" });
P({ id: "kDialR", layer: "kDial", shape: "tube", size: [3.6, 3.3, 0.35], rot: V, pos: [DLX, 1.05, DLZ], mat: "steel2" });
PA("kDialT", "kDial", "box", [0.14, 0.08, 0.7], Array.from({ length: 11 }, (_, i) => { const a = (-210 + i * 24) * D2R; return [R2(DLX + Math.cos(a) * 2.7), 1.17, R2(DLZ + Math.sin(a) * 2.7)]; }), "ink", {});
P({ id: "kNeedle", layer: "kDial", shape: "box", size: [2.8, 0.1, 0.16], pos: [DLX - 1.2, 1.25, DLZ], mat: "needle" });
P({ id: "kNeedleHub", layer: "kDial", shape: "cyl", size: [0.3, 0.2], rot: V, pos: [DLX, 1.3, DLZ], mat: "dark" });
actions.kNeedleRun = { type: "rotate", _說明: "念到「多快」：指針從左刻度掃到右（約 150 度）", parts: ["kNeedle"], axis: [0, 1, 0], angle: -150, hold: true, pivots: { kNeedle: [DLX, 1.25, DLZ] } };
// ③ 電量表（右上）：電池外框＋6 格（逐格亮）
LAY("kBat", [10, 6, KX + 6.6, 1]);
OUTLINE("kBatO", "kBat", KX + 2.0, KX + 11.2, -7.3, -3.9, 0.92, 0.18, "ink");
BOX("kBatN", "kBat", KX + 11.2, KX + 11.9, 0.88, 1.0, -6.1, -5.1, "ink");
for (let i = 0; i < 6; i++) { LAY(`kCell${i}`, [1.2, 3, KX + 3 + i * 1.4, 1]);
  BOX(`kCl${i}`, `kCell${i}`, KX + 2.4 + i * 1.4, KX + 3.5 + i * 1.4, 0.9, 1.08, -7.0, -4.2, i < 4 ? "battDot" : "powDot2"); }
// ④ 成本牌（右下）：吊牌（兩面）、孔、繩
LAY("kTag", [8, 6, KX + 6.6, 2]);
const TGX = KX + 6.6, TGZ = 4.2, tagIds = [];
const tg = (o) => { tagIds.push(P(o).id); };
tg({ id: "kTagB", layer: "kTag", shape: "box", size: [5.6, 0.18, 3.8], pos: [TGX, 1.1, TGZ], mat: "tag" });
tg({ id: "kTagC1", layer: "kTag", shape: "box", size: [1.0, 0.18, 1.0], rot: [0, 45, 0], pos: [TGX - 3.0, 1.1, TGZ], mat: "tag" });
tg({ id: "kTagH", layer: "kTag", shape: "cyl", size: [0.28, 0.24], rot: V, pos: [TGX - 3.0, 1.12, TGZ], mat: "dark" });
tg({ id: "kTagL", layer: "kTag", shape: "box", size: [3.0, 0.04, 0.5], pos: [TGX + 0.4, 1.21, TGZ - 0.7], mat: "ink" });
tg({ id: "kTagL2", layer: "kTag", shape: "box", size: [2.0, 0.04, 0.5], pos: [TGX - 0.1, 1.21, TGZ + 0.6], mat: "ink" });
tg({ id: "kTagBk", layer: "kTag", shape: "box", size: [5.4, 0.06, 3.6], pos: [TGX, 0.99, TGZ], mat: "pcb" });
tg({ id: "kTagCoin", layer: "kTag", shape: "cyl", size: [0.8, 0.1], rot: V, pos: [TGX + 1.2, 0.93, TGZ], mat: "coin" });
actions.kTagFlip = { type: "rotate", _說明: "念到「成本」：價格吊牌翻牌 180 度（繞長邊）", parts: tagIds, axis: [1, 0, 0], angle: 180, hold: true, pivots: Object.fromEntries(tagIds.map((id) => [id, [TGX, 1.1, TGZ]])) };
actions.kTagFlipBack = { type: "rotate", parts: tagIds, axis: [1, 0, 0], angle: 180, hold: true, pivots: Object.fromEntries(tagIds.map((id) => [id, [TGX, 1.1, TGZ]])) };
info.K = { KX };

// ═════ 站 B：辦桌（x 120）：棚架、圓桌、廚師工作台、點菜單、菜籃 ═════
FLOORBG("b", BX, 52, "tile");
LAY("bTent", [46, 12, BX, 20], true);
PA("bPost", "bTent", "cyl", [0.3, 22], [[BX - 24, 11, -10], [BX + 24, 11, -10], [BX - 24, 11, 8], [BX + 24, 11, 8]], "steel", { rot: V });
PA("bBeamX", "bTent", "box", [48, 0.4, 0.4], [[BX, 22, -10], [BX, 22, 8]], "steel");
PA("bBeamZ", "bTent", "box", [0.4, 0.4, 18], [[BX - 24, 22, -1], [BX + 24, 22, -1]], "steel");
PA("bValance", "bTent", "box", [48, 1.4, 0.1], [[BX, 21, 8.05]], "redT");
P({ id: "bLan", layer: "bTent", shape: "sphere", size: [0.7], pos: [0, 0, 0], at: Array.from({ length: 9 }, (_, i) => [R2(BX - 22 + i * 5.5), 20, 7.4]), mat: "lantern", scale: [1, 1.25, 1] });
PA("bLanS", "bTent", "cyl", [0.04, 1.4], Array.from({ length: 9 }, (_, i) => [R2(BX - 22 + i * 5.5), 21.3, 7.4]), "dark", { rot: V });
const TBL = [[BX - 20, -7], [BX - 6, -7], [BX - 20, 1], [BX - 6, 1]];
const CHAIRS = (id, layer, cx, cz) => {
  const pts = Array.from({ length: 6 }, (_, i) => { const [dx, dz] = pol(i * 60 + 30, 3.4); return [R2(cx + dx), R2(cz + dz), i * 60 + 30]; });
  PA(`${id}Seat`, layer, "box", [1.5, 0.2, 1.5], pts.map(([x, z]) => [x, 2.2, z]), "chair");
  PA(`${id}Leg`, layer, "cyl", [0.1, 2.2], pts.flatMap(([x, z]) => [[x - 0.5, 1.1, z - 0.5], [x + 0.5, 1.1, z + 0.5]]), "steel", { rot: V });
  P({ id: `${id}Back`, layer, shape: "box", size: [1.5, 1.2, 0.12], pos: [0, 0, 0], at: pts.map(([x, z, a]) => { const [dx, dz] = pol(a, 0.7); return [R2(x + dx), 2.9, R2(z + dz)]; }), mat: "chair" });
};
TBL.forEach(([x, z], i) => { LAY(`bTbl${i}`, [8, 4, x, 3]);
  VC(`bTb${i}Top`, `bTbl${i}`, 2.8, 3.2, 3.5, "redT", { x, z });
  VC(`bTb${i}Cl`, `bTbl${i}`, 2.9, 2.5, 3.2, "cloth", { x, z });
  VC(`bTb${i}Pole`, `bTbl${i}`, 0.25, 0, 2.5, "steel", { x, z }); VC(`bTb${i}Base`, `bTbl${i}`, 1.2, 0, 0.15, "steel", { x, z });
  VC(`bTb${i}Plate`, `bTbl${i}`, 0.5, 3.5, 3.55, "panel", { x: R2(x + 1.2), z: R2(z + 1.2) });
  VC(`bTb${i}Pl2`, `bTbl${i}`, 0.5, 3.5, 3.55, "panel", { x: R2(x - 1.2), z: R2(z - 1.2) });
  CHAIRS(`bCh${i}`, `bTbl${i}`, x, z); });
// 廚師工作台（右）：檯面、爐火與大鍋、砧板與菜刀、調味罐、菜籃
LAY("bCook", [18, 8, BX + 14, 4]);
BOX("bCnt", "bCook", BX + 6, BX + 22, 0, 6.0, -5, -1, "ss"); BOX("bCntTop", "bCook", BX + 5.8, BX + 22.2, 6.0, 6.3, -5.2, -0.8, "steel2");
PA("bBurner", "bCook", "cyl", [1.2, 0.5], [[BX + 10, 6.55, -3]], "dark", { rot: V });
P({ id: "bWok", layer: "bCook", shape: "sphere", size: [2.2], pos: [BX + 10, 8.1, -3], scale: [1, 0.45, 1], mat: "wok" });
P({ id: "bWokH", layer: "bCook", shape: "box", size: [3.2, 0.25, 0.3], pos: [BX + 13.2, 8.6, -3], mat: "wok" });
P({ id: "bWokW", layer: "bCook", shape: "tube", size: [2.3, 2.1, 0.12], rot: V, pos: [BX + 10, 8.9, -3], mat: "wok" });
PA("bGas", "bCook", "box", [0.25, 0.1, 0.1], Array.from({ length: 8 }, (_, i) => { const [x, z] = pol(i * 45, 1.0); return [R2(BX + 10 + x), 6.6, R2(-3 + z)]; }), "lampY");
BOX("bBoard", "bCook", BX + 15, BX + 19.5, 6.3, 6.6, -4.6, -2.0, "tableT");
P({ id: "bKnife", layer: "bCook", shape: "box", size: [2.2, 0.06, 0.5], pos: [BX + 17.2, 6.66, -1.4], mat: "knife" });
P({ id: "bKnifeH", layer: "bCook", shape: "box", size: [1.2, 0.2, 0.35], pos: [BX + 19.0, 6.7, -1.4], mat: "woodD" });
PA("bJar", "bCook", "cyl", [0.35, 0.9], [[BX + 20.5, 6.75, -4.5], [BX + 21.3, 6.75, -4.5], [BX + 20.9, 6.75, -3.6]], "pipeCl", { rot: V });
PA("bVegOn", "bCook", "sphere", [0.45], [[BX + 16, 6.8, -3.5], [BX + 17, 6.8, -3.2]], "vegP");
// 點菜單：立架上的木板，三行內容（幾桌＝圓點、預算＝錢幣、不吃辣＝辣椒打叉）
LAY("bMenu", [7, 8, BX + 3, 8]);
PA("bMenuLeg", "bMenu", "box", [0.3, 8.4, 0.3], [[BX + 0.2, 4.2, 3.4], [BX + 5.8, 4.2, 3.4]], "woodD", { rot: [0, 0, 0] });
BOX("bMenuBd", "bMenu", BX, BX + 6, 5.4, 11.8, 3.5, 3.7, "menu");
BOX("bMenuHd", "bMenu", BX + 0.4, BX + 5.6, 10.7, 11.3, 3.72, 3.78, "redT");
PA("bMenuTbl", "bMenu", "cyl", [0.35, 0.06], [[BX + 1.0, 9.6, 3.76], [BX + 2.0, 9.6, 3.76], [BX + 3.0, 9.6, 3.76], [BX + 4.0, 9.6, 3.76]], "redT", { rot: [0, 0, 0] });
BOX("bMenuBu", "bMenu", BX + 0.8, BX + 5.2, 8.3, 8.7, 3.72, 3.78, "ink");
P({ id: "bMenuCoin", layer: "bMenu", shape: "cyl", size: [0.45, 0.08], pos: [BX + 1.0, 7.5, 3.78], mat: "coin" });
BOX("bMenuBu2", "bMenu", BX + 1.8, BX + 5.2, 7.3, 7.7, 3.72, 3.78, "ink");
P({ id: "bMenuChili", layer: "bMenu", shape: "sphere", size: [0.5], pos: [BX + 1.2, 6.2, 3.8], scale: [1.6, 0.7, 0.2], rot: [0, 0, 30], mat: "chili" });
LAY("bCross", [3, 3, BX + 1.2, 6.2]);
P({ id: "bX1", layer: "bCross", shape: "box", size: [2.2, 0.28, 0.1], rot: [0, 0, 45], pos: [BX + 1.2, 6.2, 3.95], mat: "cross" });
P({ id: "bX2", layer: "bCross", shape: "box", size: [2.2, 0.28, 0.1], rot: [0, 0, -45], pos: [BX + 1.2, 6.2, 3.95], mat: "cross" });
BOX("bMenuBu3", "bMenu", BX + 2.8, BX + 5.2, 6.1, 6.4, 3.72, 3.78, "ink");
// 菜籃（落菜用）與菜：六樣各自一層，依序落入
LAY("bBasket", [5, 3, BX + 11, 4]);
BOX("bBkBase", "bBasket", BX + 8.6, BX + 13.4, 0.15, 0.4, 4.2, 6.6, "woodD");
PA("bBkSide", "bBasket", "box", [4.9, 1.5, 0.15], [[BX + 11, 1.0, 4.1], [BX + 11, 1.0, 6.7]], "wood");
PA("bBkSideZ", "bBasket", "box", [0.15, 1.5, 2.6], [[BX + 8.5, 1.0, 5.4], [BX + 13.5, 1.0, 5.4]], "wood");
PA("bBkHandle", "bBasket", "tube", [2.3, 2.15, 0.15], [[BX + 11, 1.5, 5.4]], "wood", { rot: [0, 90, 0], scale: [1, 0.55, 1] });
const VEG = [["vegG", "sphere", [0.7], [0, 0, 0]], ["vegO", "cyl", [0.3, 1.4], [0, 0, 0]], ["vegP", "sphere", [0.5], [0, 0, 0]], ["vegG", "cyl", [0.25, 1.2], [0, 0, 0]], ["vegO", "sphere", [0.5], [0, 0, 0]], ["vegP", "cyl", [0.3, 1.2], [0, 0, 0]]];
VEG.forEach(([mat, shp, sz], i) => { LAY(`bVeg${i}`, [1.6, 1.6, BX + 9.5 + (i % 3) * 1.5, 1]);
  P({ id: `bVg${i}`, layer: `bVeg${i}`, shape: shp, size: sz, ...(shp === "sphere" ? { scale: [1.15, 0.8, 1] } : { rot: [90, 0, i * 25] }), pos: [R2(BX + 9.7 + (i % 3) * 1.5), R2(0.95 + Math.floor(i / 3) * 0.55), R2(5.0 + (i % 2) * 0.8)], mat }); });
info.B = { BX, TBL };
actions.bWokPulse = { type: "pulse", parts: ["bGas"], color: "lampY", glow: 1.0, freq: 0.012, halo: 0.2, steady: true };

// ═════ 站 F：流程軌（x 180）：輸送軌、五個關卡門、規格書載板 ═════
FLOORBG("f", FX, 56, "epoxy");
LAY("fRail", [50, 4, FX, 3], true);
BOX("fBelt", "fRail", FX - 24, FX + 24, 1.6, 1.9, -1.8, 1.8, "belt");
PA("fSide", "fRail", "box", [48, 0.6, 0.2], [[FX, 2.2, -2.0], [FX, 2.2, 2.0]], "guide");
P({ id: "fRoll", layer: "fRail", shape: "cyl", size: [0.28, 3.4], pos: [0, 1.4, 0], at: Array.from({ length: 33 }, (_, i) => [R2(FX - 24 + i * 1.5), 1.4, 0]), rot: [0, 0, 0], mat: "roller" });
PA("fLeg", "fRail", "box", [0.5, 1.4, 3.6], Array.from({ length: 9 }, (_, i) => [R2(FX - 24 + i * 6), 0.7, 0]), "steel");
const GATES = [-4, -1, 2, 5, 7.2].map((g) => FX + g);
const gLamp = [];
GATES.forEach((gx, i) => { LAY(`fGate${i}`, [3, 9, gx, 5]);
  PA(`fG${i}P`, `fGate${i}`, "box", [0.6, 8, 0.6], [[gx, 4.0 + 0.6, -3.0], [gx, 4.0 + 0.6, 3.0]], "gate");
  BOX(`fG${i}T`, `fGate${i}`, gx - 0.4, gx + 0.4, 8.6, 9.4, -3.3, 3.3, "gate");
  BOX(`fG${i}Pl`, `fGate${i}`, gx - 0.3, gx + 0.3, 9.4, 9.7, -0.9, 0.9, "panelD");
  P({ id: `fG${i}L`, layer: `fGate${i}`, shape: "sphere", size: [0.55], pos: [gx, 10.2, 0], mat: "lampOff" }); gLamp.push(`fG${i}L`);
  actions[`fLamp${i}`] = { type: "pulse", parts: [`fG${i}L`], color: "okC2", glow: 1.4, freq: 0.01, halo: 0.6, steady: true };
  P({ id: `fG${i}Sc`, layer: `fGate${i}`, shape: "box", size: [0.1, 1.2, 1.2], pos: [gx - 0.45, 8.0, 0], mat: "panelD" }); });
LAY("fBook", [3, 4, FX - 8, 3.5]);
BOX("fTray", "fBook", FX - 11, FX - 5, 1.9, 2.15, -1.6, 1.6, "chrome");
BOX("fBkPg", "fBook", FX - 9.2, FX - 6.8, 2.15, 5.0, -0.9, -0.1, "paper");
BOX("fBkCv", "fBook", FX - 9.3, FX - 6.7, 2.15, 5.1, -0.1, 0.3, "bookD");
BOX("fBkFace", "fBook", FX - 9.2, FX - 6.8, 2.25, 5.0, 0.3, 0.36, TXM("txFbk", "規格書", R2(2.4 / 2.75), "#2F5FA8", "#FFFFFF", "#FFFFFF"));
info.F = { FX, GATES };

// ═════ 站 T：取捨（x 240）：左辦桌天平、右晶片三滑桿 ═════
FLOORBG("t", TX, 54, "tile");
// 天平（左）：底座、立柱、橫樑（旋轉）、兩盤。左盤＝菜色（盤子加高）、右盤＝食材等級牌（預算固定）
LAY("tScale", [14, 10, TX - 15, 8]);
BOX("tBase", "tScale", TX - 19, TX - 11, 0, 0.6, -2.5, 2.5, "steel2");
VC("tPost", "tScale", 0.4, 0.6, 12, "steel", { x: TX - 15, z: 0 });
LAY("tPanL", [6, 6, TX - 20.8, 8]); LAY("tPanR", [6, 6, TX - 9.2, 8]);
P({ id: "tBeam", layer: "tScale", shape: "box", size: [12.4, 0.5, 0.5], pos: [TX - 15, 12.2, 0], mat: "gold" });
P({ id: "tPiv", layer: "tScale", shape: "sphere", size: [0.55], pos: [TX - 15, 12.2, 0.3], mat: "gold" });
P({ id: "tChL", layer: "tPanL", shape: "cyl", size: [0.05, 5], rot: V, pos: [TX - 20.8, 9.7, 0], mat: "steel" });
P({ id: "tPanLd", layer: "tPanL", shape: "cyl", size: [2.6, 0.2], rot: V, pos: [TX - 20.8, 7.2, 0], mat: "gold" });
P({ id: "tChR", layer: "tPanR", shape: "cyl", size: [0.05, 5], rot: V, pos: [TX - 9.2, 9.7, 0], mat: "steel" });
P({ id: "tPanRd", layer: "tPanR", shape: "cyl", size: [2.6, 0.2], rot: V, pos: [TX - 9.2, 7.2, 0], mat: "gold" });
P({ id: "tPanRt", layer: "tPanR", shape: "box", size: [2.4, 0.5, 1.4], pos: [TX - 9.2, 7.55, 0], mat: "tag" });
actions.tBeamSwing = { type: "rotate", _說明: "天平橫樑單獨轉（盤與鏈由 shift 平移，保持水平）：左盤加菜後下沉並維持", parts: ["tBeam"], axis: [0, 0, 1], angle: 7, hold: true, pivots: { tBeam: [TX - 15, 12.2, 0] } };
for (let i = 0; i < 3; i++) { LAY(`tDish${i}`, [3, 2, TX - 20.8, 8]);
  P({ id: `tDs${i}`, layer: `tDish${i}`, shape: "cyl", size: [1.0 + (i === 1 ? 0.1 : 0), 0.25], rot: V, pos: [R2(TX - 20.8 + (i - 1) * 1.1), R2(7.5 + i * 0.1), (i - 1) * 0.5], mat: ["panel", "tabB", "vegG"][i] }); }
const GRADE = [];
const gp = (o) => { GRADE.push(P(o).id); };
gp({ id: "tGrdF", layer: "tPanR", shape: "box", size: [2.2, 0.12, 1.2], pos: [TX - 9.2, 8.1, 0], mat: "gold" });
gp({ id: "tGrdB", layer: "tPanR", shape: "box", size: [2.2, 0.1, 1.2], pos: [TX - 9.2, 7.97, 0], mat: "steel" });
actions.tGradeFlip = { type: "rotate", parts: GRADE, axis: [1, 0, 0], angle: 180, hold: true, pivots: Object.fromEntries(GRADE.map((id) => [id, [TX - 9.2, 8.04, 0]])) };
// 晶片與三滑桿（右）
const CX0 = TX + 8;
LAY("tChip", [12, 3, CX0, 3]);
DIEFRAME("tDie", "tChip", CX0, 0.5, -2, 8, true);
LAY("tDieBig", [14, 3, CX0, 3]);
DIEFRAME("tDieB", "tDieBig", CX0, 0.5, -2, 11, true);
LAY("tSink", [6, 3, CX0, 2]);
BOX("tSkB", "tSink", CX0 - 2.0, CX0 + 2.0, 1.0, 1.3, -4.0, 0.0, "alu");
PA("tFin", "tSink", "box", [0.22, 1.5, 3.6], Array.from({ length: 8 }, (_, i) => [R2(CX0 - 1.75 + i * 0.5), 2.05, -2]), "alu");
LAY("tSinkB", [8, 3, CX0, 2]);
BOX("tSkB2", "tSinkB", CX0 - 3.0, CX0 + 3.0, 1.0, 1.3, -5.0, 1.0, "alu");
PA("tFin2", "tSinkB", "box", [0.22, 2.0, 5.6], Array.from({ length: 12 }, (_, i) => [R2(CX0 - 2.75 + i * 0.5), 2.3, -2]), "alu");
for (let i = 0; i < 3; i++) { LAY(`tPuff${i}`, [3, 2, CX0, 4.6 + i * 1.6]);
  PA(`tPf${i}`, `tPuff${i}`, "sphere", [0.5 + i * 0.12], [[CX0 - 1.2 + i * 1.1, 3.2 + i * 0.55, -2.4 + i * 0.3], [CX0 + 1.0 - i * 0.8, 3.5 + i * 0.55, -1.8]], "plume"); }
// 三支滑桿（立在晶片後方）：速度／面積／耗電，旋鈕可上下移
LAY("tSliders", [14, 9, CX0, 9], true);
const SLX = [CX0 - 4.5, CX0, CX0 + 4.5], SLC = ["tabB", "tabC", "tabA"];
BOX("tSlBase", "tSliders", CX0 - 7, CX0 + 7, 5.4, 5.7, -9, -7, "dark");
PA("tSlLeg", "tSliders", "box", [0.5, 5.4, 0.5], [[CX0 - 6.4, 2.7, -8], [CX0 + 6.4, 2.7, -8]], "steel");
SLX.forEach((x, i) => { BOX(`tSlRail${i}`, "tSliders", x - 0.12, x + 0.12, 5.7, 13.7, -8.2, -7.8, "steel2");
  PA(`tSlTick${i}`, "tSliders", "box", [0.9, 0.05, 0.08], Array.from({ length: 9 }, (_, k) => [x, 6.2 + k, -7.74]), "ink"); });
SLX.forEach((x, i) => { LAY(`tKnob${i}`, [1.6, 1.2, x, 8.4]);
  BOX(`tKn${i}`, `tKnob${i}`, x - 0.75, x + 0.75, 8.2, 9.0, -8.6, -7.4, SLC[i]); BOX(`tKn${i}G`, `tKnob${i}`, x - 0.4, x + 0.4, 8.55, 8.65, -7.38, -7.3, "panel"); });
// 電量表（立式，右前）：6 格，最後幾格隨耗電上升亮起
LAY("tBat", [8, 2, CX0 - 11.4, 1]);
OUTLINE("tBatO", "tBat", CX0 - 14.8, CX0 - 8.0, -3.2, -0.8, 0.2, 0.14, "ink");
BOX("tBatN", "tBat", CX0 - 8.0, CX0 - 7.4, 0.14, 0.3, -2.4, -1.6, "ink");
for (let i = 0; i < 6; i++) { LAY(`tCell${i}`, [1, 2, CX0 - 14 + i * 1.1, 1]);
  BOX(`tCl${i}`, `tCell${i}`, CX0 - 14.4 + i * 1.1, CX0 - 13.5 + i * 1.1, 0.18, 0.34, -2.8, -1.2, i < 2 ? "battDot" : "powDot2"); }
LAY("tSheet", [5, 1, CX0 - 6, 3]);
BOX("tSh", "tSheet", CX0 - 9, CX0 - 4, 0.02, 0.1, 2.6, 5.4, "paper");
PA("tShLn", "tSheet", "box", [3.6, 0.02, 0.1], [0, 1, 2].map((i) => [CX0 - 6.5, 0.12, 3.2 + i * 0.7]), "ink");
P({ id: "tShOk", layer: "tSheet", shape: "cyl", size: [0.3, 0.04], rot: V, pos: [CX0 - 8.2, 0.13, 3.2], mat: "okGlow" });
info.T = { TX, CX0, SLX };

// ═════ 站 M：需求匯流（x 300）：客戶（藍）／市場（橘）各 3 張有字的需求卡，沿托盤流進直立的規格書（封面朝鏡頭、有字）═════
FLOORBG("m", MX, 56, "epoxy");
LAY("mRig", [26, 12, MX - 4, 5], true);
BOX("mTrayC", "mRig", MX - 10.4, MX + 1.2, 4.8, 5.1, -1.2, 1.2, "frp"); BOX("mTrayM", "mRig", MX - 10.4, MX + 1.2, 0.3, 0.6, -1.2, 1.2, "tabA");
PA("mTrayLip", "mRig", "box", [11.6, 0.3, 0.12], [[MX - 4.6, 5.25, 1.2], [MX - 4.6, 0.75, 1.2]], "steel2");
LAY("mBookL", [8, 9, MX + 4.7, 5]);
BOX("mBkBase", "mBookL", MX + 0.9, MX + 8.5, 0, 0.6, -2.2, 2.2, "steel2");
BOX("mBkCv", "mBookL", MX + 1.2, MX + 8.2, 0.6, 9.0, -0.6, 0.6, "bookD");
BOX("mBkPg", "mBookL", MX + 1.2, MX + 8.2, 0.6, 9.0, -1.6, -0.6, "paper");
BOX("mBkSlU", "mBookL", MX + 1.0, MX + 1.2, 5.3, 8.9, -1.0, 1.0, "dark"); BOX("mBkSlL", "mBookL", MX + 1.0, MX + 1.2, 0.8, 4.4, -1.0, 1.0, "dark");
BOX("mBkFace", "mBookL", MX + 1.5, MX + 7.9, 1.0, 8.6, 0.6, 0.66, TXM("txMbk", "規格書", R2(6.4 / 7.6), "#2F5FA8", "#FFFFFF", "#FFFFFF"));
LAY("mCover2", [7, 8, MX + 4.7, 5]);
BOX("mBkFace2", "mCover2", MX + 1.5, MX + 7.9, 1.0, 8.6, 0.67, 0.72, TXM("txMbk2", "規格書", R2(6.4 / 7.6), "#1F3F73", "#FFFFFF", "#FFFFFF"));
for (let i = 0; i < 6; i++) { const u = i < 3, y0 = u ? 5.1 : 0.6, x0 = MX - 10.0 + (i % 3) * 2.9;
  LAY(`mCard${i}`, [3, 4, x0 + 1.35, y0 + 1.8]);
  BOX(`mCd${i}`, `mCard${i}`, x0, x0 + 2.7, y0, y0 + 3.5, -0.1, 0.1, TXM(`txC${i}`, u ? "客戶/需求" : "市場/需求", R2(2.7 / 3.5), u ? "#CFE2FF" : "#FFE0A8", u ? "#17407F" : "#7A4A06", u ? "#2F7FE0" : "#E8B21A")); }
info.M = { MX };

// ═════ 站 R：光罩重做（x 360）：晶圓與紅叉、光罩架、沙漏、錢幣堆 ═════
FLOORBG("r", RX, 54, "epoxy");
LAY("rWafer", [10, 3, RX - 12, 3]);
VC("rWf", "rWafer", 4.2, 0.4, 0.7, "wafer", { x: RX - 12, z: 0 });
VC("rWfR", "rWafer", 4.3, 0.2, 0.4, "steel2", { x: RX - 12, z: 0 });
BOX("rWfBase", "rWafer", RX - 17, RX - 7, 0, 0.2, -5, 5, "steel");
P({ id: "rWfDie", layer: "rWafer", shape: "box", size: [0.58, 0.05, 0.58], pos: [0, 0.73, 0], at: Array.from({ length: 49 }, (_, i) => { const a = (i % 7) - 3, b = Math.floor(i / 7) - 3; return Math.hypot(a, b) < 3.6 ? [R2(RX - 12 + a * 0.98), 0.73, R2(b * 0.98)] : [R2(RX - 12), 0.73, 99]; }).filter((p) => p[2] < 50), mat: "die" });
LAY("rCross", [8, 1, RX - 12, 5]);
P({ id: "rX1", layer: "rCross", shape: "box", size: [8, 0.16, 0.5], rot: [0, 45, 0], pos: [RX - 12, 2.2, 0], mat: "cross" });
P({ id: "rX2", layer: "rCross", shape: "box", size: [8, 0.16, 0.5], rot: [0, -45, 0], pos: [RX - 12, 2.3, 0], mat: "cross" });
// 光罩架：外框＋六格槽；六片光罩（在架上）＋六片新的（從前方進場）。光罩＝正方形石英板（邊長約晶圓一半）、中央圖形區、四角對位標記
LAY("rCab", [7, 14, RX + 4, 8], true);
BOX("rCabB", "rCab", RX + 0.8, RX + 7.2, 0, 0.6, -3.2, 3.2, "steel2");
PA("rCabP", "rCab", "box", [0.5, 14, 5.8], [[RX + 1.05, 7.3, 0], [RX + 6.95, 7.3, 0]], "rackSl");
BOX("rCabT", "rCab", RX + 0.8, RX + 7.2, 14.3, 14.8, -3.2, 3.2, "rackSl");
PA("rCabSl", "rCab", "box", [5.4, 0.12, 5.2], Array.from({ length: 6 }, (_, i) => [RX + 4, 1.9 + i * 2.0, 0]), "steel");
const MASK = (id, layer, x, y, z, frame) => {
  BOX(`${id}Q`, layer, x - 2.1, x + 2.1, y, y + 0.3, z - 2.1, z + 2.1, "maskPl");
  BOX(`${id}G`, layer, x - 1.2, x + 1.2, y + 0.31, y + 0.34, z - 1.2, z + 1.2, "ink");
  PA(`${id}G2`, layer, "box", [1.8, 0.04, 0.1], [-0.4, 0, 0.4].map((k) => [x, y + 0.36, z + k]), "panel");
  PA(`${id}C`, layer, "box", [0.4, 0.04, 0.4], [[x - 1.8, y + 0.32, z - 1.8], [x + 1.8, y + 0.32, z - 1.8], [x - 1.8, y + 0.32, z + 1.8], [x + 1.8, y + 0.32, z + 1.8]], "ink");
  if (frame) OUTLINE(`${id}F`, layer, x - 2.2, x + 2.2, z - 2.2, z + 2.2, y + 0.33, 0.14, frame); };
for (let i = 0; i < 6; i++) {
  LAY(`rMask${i}`, [5, 1, RX + 4, 2.2 + i * 2]); MASK(`rMk${i}`, `rMask${i}`, RX + 4, 1.9 + i * 2.0, 0, null);
  LAY(`rNew${i}`, [5, 1, RX + 4, 2.2 + i * 2]); MASK(`rNw${i}`, `rNew${i}`, RX + 4, 1.9 + i * 2.0, 0, "okGlow");
  LAY(`rBad${i}`, [4, 1, RX + 4, 2.2 + i * 2]);
  P({ id: `rBd${i}a`, layer: `rBad${i}`, shape: "box", size: [4.6, 0.12, 0.4], rot: [0, 45, 0], pos: [RX + 4, 2.3 + i * 2.0, 0], mat: "cross" });
  P({ id: `rBd${i}b`, layer: `rBad${i}`, shape: "box", size: [4.6, 0.12, 0.4], rot: [0, -45, 0], pos: [RX + 4, 2.3 + i * 2.0, 0], mat: "cross" }); }
// 沙漏（右）：兩端板、兩側立柱、上下玻璃泡、沙；翻轉
LAY("rGlass", [5, 9, RX + 12.5, 5]);
const HG = [];
const hg = (o) => { HG.push(P(o).id); };
const HGX = RX + 12.5, HGY = 5.4;
hg({ id: "rHgT", layer: "rGlass", shape: "cyl", size: [1.9, 0.3], rot: V, pos: [HGX, HGY + 4.1, 0], mat: "woodD" });
hg({ id: "rHgB", layer: "rGlass", shape: "cyl", size: [1.9, 0.3], rot: V, pos: [HGX, HGY - 4.1, 0], mat: "woodD" });
hg({ id: "rHgP1", layer: "rGlass", shape: "cyl", size: [0.12, 8], rot: V, pos: [HGX - 1.5, HGY, 0], mat: "steel" });
hg({ id: "rHgP2", layer: "rGlass", shape: "cyl", size: [0.12, 8], rot: V, pos: [HGX + 1.5, HGY, 0], mat: "steel" });
hg({ id: "rHgU", layer: "rGlass", shape: "sphere", size: [1.4], pos: [HGX, HGY + 2.0, 0], scale: [1, 1.2, 1], mat: "lidClear" });
hg({ id: "rHgL", layer: "rGlass", shape: "sphere", size: [1.4], pos: [HGX, HGY - 2.0, 0], scale: [1, 1.2, 1], mat: "lidClear" });
hg({ id: "rHgN", layer: "rGlass", shape: "cyl", size: [0.15, 1.0], rot: V, pos: [HGX, HGY, 0], mat: "lidClear" });
hg({ id: "rSdU", layer: "rGlass", shape: "sphere", size: [1.1], pos: [HGX, HGY + 1.5, 0], scale: [1, 0.8, 1], mat: "sand" });
hg({ id: "rSdL", layer: "rGlass", shape: "sphere", size: [0.7], pos: [HGX, HGY - 3.2, 0], scale: [1, 0.5, 1], mat: "sand" });
actions.rHgFlip = { type: "rotate", _說明: "沙漏翻轉 180 度（繞 z 軸）", parts: HG, axis: [0, 0, 1], angle: 180, hold: true, pivots: Object.fromEntries(HG.map((id) => [id, [HGX, HGY, 0]])) };
// 錢幣堆（沙漏右邊）：四段，由上往下消失＝變矮
for (let i = 0; i < 4; i++) { LAY(`rCoin${i}`, [4, 2, RX + 17.1, 1 + i]);
  PA(`rCn${i}`, `rCoin${i}`, "cyl", [1.5, 0.28], [0, 1].flatMap((k) => [[RX + 16.3, 0.15 + (i * 2 + k) * 0.3, 0.2], [RX + 17.9, 0.15 + (i * 2 + k) * 0.3, -0.3]]), i % 2 ? "coinD" : "coin", { rot: V }); }
BOX("rCnBase", "rCab", RX + 15, RX + 19.5, 0, 0.1, -2, 2, "steel2");
info.R = { RX };

Object.assign(anchors, {
  dDie: A("dDie", [DX - 6, 7.4, -1], 0, -270), dBook: A("dBook", [DX + 9.5, 7.7, 0.5], 80, -180),
  kList: A("kList", [KX - 8, 1, -6.2], -60, -120), kDial: A("kDial", [DLX, 1.3, DLZ], -60, 120), kBat: A("kBat", [KX + 6.6, 1.0, -5.6], 60, -120), kTag: A("kTag", [TGX, 1.2, TGZ], 60, 120),
  bTbl: A("bTbl0", [BX - 20, 3.6, -7], -60, -140), bMenu: A("bMenu", [BX + 3, 11.8, 3.7], 40, -120), bWok: A("bCook", [BX + 10, 8.8, -3], 60, -140),
  fGate: A("fGate2", [GATES[2], 9.8, 0], 60, -140), fBook: A("fBook", [FX - 8, 5.2, 0], -60, 120),
  tScale: A("tScale", [TX - 15, 12.8, 0], -60, -120), tDie: A("tChip", [CX0, 1.2, -2], 60, 120), tSl: A("tSliders", [CX0, 13.8, -8], 40, -120),
  mBook: A("mBookL", [MX + 4.7, 9.0, 0], 30, -150),
  rWafer: A("rWafer", [RX - 12, 1.4, 0], -60, -120), rCab: A("rCab", [RX + 4, 14.8, 0], 40, -120), rGlass: A("rGlass", [RX + 12.5, 9.8, 0], 40, -120),
});
const ICVAR = process.env.ICVAR ?? "";   // 抖動根因排查用（icspec-probe.yml）；正式渲染不設
for (const [flag, suf] of [["nowall", "Wall"], ["nofloor", "Floor"]]) if (ICVAR.includes(flag)) for (let i = parts.length - 1; i >= 0; i--) if (parts[i].id.endsWith(suf)) parts.splice(i, 1);
const model = {
  name: "示意 晶片規格書：設計桌、規格書四欄、辦桌、流程軌、取捨天平與滑桿、需求匯流、光罩重做",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 70, elev: 20, y: 11 } },
  fx: { dpr: ICVAR.includes("dpr2") ? 2 : 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false, msaa: !ICVAR.includes("msaaoff") },
  info: { DX, KX, BX, FX, TX, MX, RX, ...info },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
