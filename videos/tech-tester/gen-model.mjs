// node videos/tech-tester/gen-model.mjs → 寫 videos/tech-tester/model.json
// 2026/11/29 tech-tester（3-14 測試的三種機器，系列 3）。構造與物理照 physics-spec.md、模組清單與爆炸步驟照 visual-spec.md。寫法照 tech-glass/gen-model.mjs。
// 單位：示意（測試站 T 1＝10 cm；測試座站 S 1＝1 mm；分選機內部站 H 1＝1 cm），地板 y＝0，x 向右、z 向觀眾。站點（相隔 ≥40，換幕硬切）：
//   T 測試區（測試機主機＋測試頭（爆炸：機殼、板卡、負載板）＋分選機，測試座在分選機測試區）（x 0）｜S 測試座爆炸（壓頭、晶片、導引框、座體、彈簧針、底板、負載板）（x 40）
//   H 分選機內部：進料盤→取放頭→四個測試座＋控溫壓頭→好／壞兩盤（x 80）｜C 公司：愛德萬測試、泰瑞達、穎崴、鴻勁（x 120）｜N 下一集：好的晶片裝盤裝箱＋最終測試招牌（x 160）
//   示意，非特定廠牌／型號；不標電壓、溫度、針數。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);

const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const pol = (aDeg, r) => [R2(r * Math.cos(aDeg * D2R)), R2(r * Math.sin(aDeg * D2R))];
let seed = 20261214;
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

// ── 貼圖：國旗、台積電 LOGO（原檔）、沒有原檔可用的公司用白底深色字名牌、電阻率表頭 ──
// ── 貼圖：國旗、愛德萬／泰瑞達 LOGO（Commons 原檔）、穎崴／鴻勁官網被代理擋 → 白底深色字名牌、招牌 ──
const TEX = ["flag:JP", "flag:US", "flag:TW", "logo:advantest", "logo:teradyne", "text:winway=穎崴|測試座", "text:honprec=鴻勁|分選機＋控溫", "text:final=最終測試|下一集", "text:good=好|Bin 1", "text:bad=壞|Bin 2"];
{ const r = spawnSync("node", [path.join(HERE, "..", "..", "scripts", "three", "make-brand-tex.mjs"), "tech-tester", ...TEX], { encoding: "utf8" }); if (r.status !== 0) { console.error(r.stdout, r.stderr); process.exit(1); } }
const SIGN = JSON.parse(fs.readFileSync(path.join(HERE, "..", "..", "public", "tex", "brand", "meta.json"), "utf8"));
const TEXMAT = (name) => { materials[`t_${name}`] = { kind: "unlit", color: "#FFFFFF", img: `tex/brand/${name}.png` }; return `t_${name}`; };
const PLATE = (id, layer, name, w, x, y, z, o = {}) => { const s = SIGN[name]; if (!s) throw new Error(`缺貼圖 ${name}`); return P({ id, layer, shape: "plane", size: [w, R2(w / s.aspect)], pos: [x, y, z], uv01: true, shadow: false, mat: TEXMAT(name), ...o }); };
// 旗桿＋國旗（3D 旗子貼圖；第 4 條）：底座、桿、頂球、旗面
const FLAGPOLE = (id, layer, code, x, z, h = 6, fw = 1.5) => {
  VC(`${id}Base`, layer, 0.3, 0, 0.25, "dark", { x, z }); VC(`${id}Pole`, layer, 0.05, 0.25, h, "steel2", { x, z }); SPH(`${id}Ball`, layer, 0.1, x, h + 0.05, z, "gold");
  const s = SIGN[`flag-${code}`], fh = R2(fw / s.aspect); PLATE(`${id}Flag`, layer, `flag-${code}`, fw, R2(x + fw / 2 + 0.06), R2(h - fh / 2 - 0.1), z);
};





// ═════ 地板 ═════
LAY("floor", [260, 2, 80, 0], true);
P({ id: "floor", layer: "floor", shape: "slab", size: [280, 0.5, 60], r: 0.2, pos: [80, -0.25, 0], mat: "floor" });
P({ id: "floorSeam", layer: "floor", shape: "slab", size: [280, 0.04, 0.1], pos: [80, 0.01, 0], at: Array.from({ length: 9 }, (_, i) => [0, 0, -20 + i * 5]), mat: "seam" });

// ═════ 站 T：測試區（測試機主機＋電纜＋測試頭＋操作臂＋分選機；測試座在分選機的測試區，從小窗看得到）═════
const TX = 0;
// 測試機主機（機櫃）：雙門、門縫、把手、百葉、螢幕、狀態燈、頂部燈塔、底座
LAY("tMain", [7, 9.5, TX - 6.5, 4.75]);
BOX("tMainB", "tMain", TX - 17, TX - 10, 0.4, 9.0, -3, 3, "panel"); BOX("tMainPl", "tMain", TX - 17.1, TX - 9.9, 0, 0.4, -3.1, 3.1, "dark"); BOX("tMainTop", "tMain", TX - 17.05, TX - 9.95, 9.0, 9.5, -3.05, 3.05, "band");
BOX("tMainDL", "tMain", TX - 16.8, TX - 13.6, 0.6, 8.8, 3.0, 3.06, "panel2"); BOX("tMainDR", "tMain", TX - 13.4, TX - 10.2, 0.6, 8.8, 3.0, 3.06, "panel2");
P({ id: "tMainHdl", layer: "tMain", shape: "box", size: [0.14, 1.2, 0.16], pos: [0, 4.6, 3.12], at: [[TX - 13.85, 0, 0], [TX - 13.15, 0, 0]], mat: "steel2" });
P({ id: "tMainVent", layer: "tMain", shape: "box", size: [2.6, 0.1, 0.03], pos: [0, 0, 3.08], at: Array.from({ length: 10 }, (_, i) => [TX - 11.8, R2(1.0 + i * 0.28), 0]).concat(Array.from({ length: 10 }, (_, i) => [TX - 15.2, R2(1.0 + i * 0.28), 0])), mat: "dark" });
BOX("tMainScrF", "tMain", TX - 16.4, TX - 14.0, 6.0, 7.9, 3.06, 3.09, "dark"); BOX("tMainScr", "tMain", TX - 16.25, TX - 14.15, 6.15, 7.75, 3.09, 3.11, "screen");
P({ id: "tMainWave", layer: "tMain", shape: "box", size: [0.12, 0.5, 0.01], pos: [0, 0, 3.12], at: Array.from({ length: 8 }, (_, i) => [R2(TX - 15.95 + i * 0.25), R2(6.9 + (i % 2 ? 0.25 : -0.1)), 0]), mat: "edge" });
P({ id: "tMainLed", layer: "tMain", shape: "sphere", size: [0.12], pos: [0, 7.6, 3.1], at: [[TX - 12.6, 0, 0], [TX - 12.1, 0, 0], [TX - 11.6, 0, 0]], mat: "lampG" });
BOX("tMainTag", "tMain", TX - 12.9, TX - 10.8, 6.4, 7.0, 3.06, 3.09, "warnY");
P({ id: "tMainScrew", layer: "tMain", shape: "cyl", size: [0.07, 0.04], pos: [0, 0, 3.08], at: [[TX - 16.6, 8.6, 0], [TX - 10.4, 8.6, 0], [TX - 16.6, 0.8, 0], [TX - 10.4, 0.8, 0]], mat: "steel" });
VC("tMainPole", "tMain", 0.08, 9.5, 10.6, "steel2", { x: TX - 11, z: -2 });
[["lampR", 10.6], ["lampY", 10.95], ["lampG", 11.3]].forEach(([mt, y], i) => VC(`tMainT${i}`, "tMain", 0.22, y, y + 0.33, mt, { x: TX - 11, z: -2 })); VC("tMainTCap", "tMain", 0.23, 11.63, 11.7, "dark", { x: TX - 11, z: -2 });
P({ id: "tMainFan", layer: "tMain", shape: "tube", size: [0.7, 0.55, 0.06], rot: HX, pos: [TX - 9.97, 0, 0], at: [[0, 3, -1.5], [0, 3, 1.5], [0, 5.5, -1.5], [0, 5.5, 1.5]], mat: "dark" });
P({ id: "tMainFanHub", layer: "tMain", shape: "cyl", size: [0.2, 0.06], rot: HX, pos: [TX - 9.97, 0, 0], at: [[0, 3, -1.5], [0, 3, 1.5], [0, 5.5, -1.5], [0, 5.5, 1.5]], mat: "steel" });
// 電纜（主機 → 測試頭）：兩條粗電纜＋管夾；訊號去程走前面那條、回程走後面那條
LAY("tCable", [2, 4, TX - 4, 5.5]);
const CAB1 = [[TX - 4.6, 7.2, -5.0], [TX - 4.6, 7.2, -3.6], [TX - 4.6, 4.4, -3.6], [TX - 4.6, 4.4, -2.85]];
const CAB2 = [[TX - 3.6, 6.6, -5.0], [TX - 3.6, 6.6, -3.3], [TX - 3.6, 4.0, -3.3], [TX - 3.6, 4.0, -2.85]];
PIPE("tCab1", "tCable", CAB1, 0.34, "rubber", { jmat: "rubber" }); PIPE("tCab2", "tCable", CAB2, 0.34, "rubber", { jmat: "rubber" });
CLAMPS("tCabC1", "tCable", CAB1, 0.34, 1.3); CLAMPS("tCabC2", "tCable", CAB2, 0.34, 1.3);
// 操作臂（撐住測試頭）：底座、立柱、配重、橫臂接到測試頭底座後側
LAY("tMan", [4, 8, TX - 1, 4]);
BOX("tManFoot", "tMan", TX - 4, TX + 0, 0, 0.4, -6.6, -3.6, "dark"); BOX("tManCol", "tMan", TX - 3.0, TX - 1.0, 0.4, 8.0, -5.8, -4.4, "panel");
BOX("tManCw", "tMan", TX - 3.2, TX - 0.8, 6.0, 7.6, -6.4, -5.8, "dark"); BOX("tManArm", "tMan", TX - 2.6, TX - 1.4, 2.7, 3.3, -4.4, -2.8, "steel");
P({ id: "tManBolt", layer: "tMan", shape: "cyl", size: [0.08, 0.05], rot: V, pos: [0, 0.42, 0], at: [[TX - 3.6, 0, -6.2], [TX - 0.4, 0, -6.2], [TX - 3.6, 0, -4.0], [TX - 0.4, 0, -4.0]], mat: "steel" });
P({ id: "tManRail", layer: "tMan", shape: "box", size: [0.2, 6.6, 0.1], pos: [0, 4.4, -4.36], at: [[TX - 2.7, 0, 0], [TX - 1.3, 0, 0]], mat: "steel2" });
// 測試頭（爆炸三層）：底座＋負載板｜板卡（兩層，奇偶張）｜機殼
LAY("tHdBase", [6.4, 0.6, TX - 2, 2.6]);
BOX("tHdDock", "tHdBase", TX - 5.2, TX + 1.2, 2.4, 2.7, -2.8, 2.8, "steel2");
BOX("tHdLB", "tHdBase", TX - 4.9, TX + 0.9, 2.7, 2.84, -2.5, 2.5, "pcbT");
P({ id: "tHdLBPad", layer: "tHdBase", shape: "cyl", size: [0.07, 0.02], rot: V, pos: [0, 2.85, 0], at: Array.from({ length: 8 }, (_, i) => Array.from({ length: 7 }, (_, j) => [R2(TX - 4.3 + i * 0.62), 0, R2(-1.8 + j * 0.6)])).flat(), mat: "padAu" });
P({ id: "tHdCam", layer: "tHdBase", shape: "cyl", size: [0.22, 0.3], rot: V, pos: [0, 2.85, 0], at: [[TX - 4.9, 0, -2.5], [TX + 0.9, 0, -2.5], [TX - 4.9, 0, 2.5], [TX + 0.9, 0, 2.5]], mat: "steel" });
const CARDX = Array.from({ length: 8 }, (_, i) => R2(TX - 4.3 + i * 0.62));
const cardParts = (lay, xs) => {
  P({ id: `${lay}B`, layer: lay, shape: "box", size: [0.08, 2.2, 4.2], pos: [0, 4.0, 0], at: xs.map((x) => [x, 0, 0]), mat: "pcbT" });
  P({ id: `${lay}Edge`, layer: lay, shape: "box", size: [0.1, 0.1, 3.6], pos: [0, 2.95, 0], at: xs.map((x) => [x, 0, 0]), mat: "padAu" });
  P({ id: `${lay}Ic`, layer: lay, shape: "box", size: [0.06, 0.42, 0.42], pos: [0.07, 0, 0], at: xs.flatMap((x) => [[x, 3.5, -1.3], [x, 3.5, 0], [x, 3.5, 1.3], [x, 4.4, -1.3], [x, 4.4, 1.3]]), mat: "die2" });
  P({ id: `${lay}Sink`, layer: lay, shape: "box", size: [0.16, 0.5, 0.05], pos: [0.12, 4.4, 0], at: xs.flatMap((x) => Array.from({ length: 6 }, (_, k) => [x, 0, R2(-0.38 + k * 0.15)])), mat: "alu" });
  P({ id: `${lay}Cap`, layer: lay, shape: "box", size: [0.05, 0.12, 0.2], pos: [0.065, 0, 0], at: xs.flatMap((x) => Array.from({ length: 6 }, (_, k) => [x, R2(3.0 + (k % 2) * 0.2), R2(-1.9 + k * 0.75)])), mat: "dark" });
  P({ id: `${lay}Led`, layer: lay, shape: "sphere", size: [0.05], pos: [0, 0, 2.12], at: xs.flatMap((x) => [[x, 4.7, 0], [x, 4.55, 0]]), mat: "lampG" });
  P({ id: `${lay}Conn`, layer: lay, shape: "box", size: [0.14, 0.5, 0.16], pos: [0, 3.6, 2.12], at: xs.map((x) => [x, 0, 0]), mat: "conn" });
  P({ id: `${lay}Eject`, layer: lay, shape: "box", size: [0.14, 0.3, 0.3], pos: [0, 5.0, 2.0], at: xs.map((x) => [x, 0, 0]), mat: "estop" });
};
LAY("tHdCardA", [5.6, 2.3, TX - 2, 4]); cardParts("tHdCardA", CARDX.filter((_, i) => i % 2 === 0));
LAY("tHdCardB", [5.6, 2.3, TX - 2, 4]); cardParts("tHdCardB", CARDX.filter((_, i) => i % 2 === 1));
LAY("tHdCase", [6.4, 3, TX - 2, 4.2]);
BOX("tHdTop", "tHdCase", TX - 5.2, TX + 1.2, 5.3, 5.6, -2.8, 2.8, "panel2");
BOX("tHdWF", "tHdCase", TX - 5.2, TX + 1.2, 2.7, 5.3, 2.7, 2.8, "panel"); BOX("tHdWB", "tHdCase", TX - 5.2, TX + 1.2, 2.7, 5.3, -2.8, -2.7, "panel");
BOX("tHdWL", "tHdCase", TX - 5.2, TX - 5.1, 2.7, 5.3, -2.7, 2.7, "panel"); BOX("tHdWR", "tHdCase", TX + 1.1, TX + 1.2, 2.7, 5.3, -2.7, 2.7, "panel");
BOX("tHdBand", "tHdCase", TX - 5.2, TX + 1.2, 4.9, 5.1, 2.8, 2.83, "band");
P({ id: "tHdFan", layer: "tHdCase", shape: "tube", size: [0.6, 0.48, 0.05], pos: [0, 3.9, 2.83], at: [[TX - 3.8, 0, 0], [TX - 2.2, 0, 0]], mat: "dark" });
P({ id: "tHdFanHub", layer: "tHdCase", shape: "cyl", size: [0.16, 0.05], pos: [0, 3.9, 2.83], at: [[TX - 3.8, 0, 0], [TX - 2.2, 0, 0]], mat: "steel" });
P({ id: "tHdVent", layer: "tHdCase", shape: "box", size: [0.08, 1.4, 0.02], pos: [0, 3.9, 2.82], at: Array.from({ length: 6 }, (_, i) => [R2(TX - 0.9 + i * 0.3), 0, 0]), mat: "dark" });
P({ id: "tHdHdl", layer: "tHdCase", shape: "box", size: [1.6, 0.14, 0.14], pos: [0, 5.75, 0], at: [[TX - 3.8, 0, -1.6], [TX - 0.6, 0, 1.6]], mat: "steel2" });
P({ id: "tHdScrew", layer: "tHdCase", shape: "cyl", size: [0.06, 0.04], rot: V, pos: [0, 5.61, 0], at: [[TX - 5.0, 0, -2.6], [TX + 1.0, 0, -2.6], [TX - 5.0, 0, 2.6], [TX + 1.0, 0, 2.6]], mat: "steel" });
BOX("tHdTag", "tHdCase", TX - 4.8, TX - 4.0, 4.4, 4.8, 2.8, 2.83, "warnY");
// 分選機（外觀）：下機身（測試區＋小窗，看得到測試座與晶片）＋上機身（大窗看得到料盤）＋抽屜＋觸控螢幕＋燈塔＋急停
LAY("tHand", [14, 7, TX + 1.5, 3.5]);
BOX("tHandLo", "tHand", TX - 5.6, TX + 8.5, 0.3, 2.4, -3.2, 3.2, "panel"); BOX("tHandPl", "tHand", TX - 5.7, TX + 8.6, 0, 0.3, -3.3, 3.3, "dark");
BOX("tHandUp", "tHand", TX + 1.6, TX + 8.5, 2.4, 7.0, -3.2, 3.2, "panel"); BOX("tHandTop", "tHand", TX + 1.55, TX + 8.55, 6.7, 7.0, -3.25, 3.25, "band");
BOX("tHandWin", "tHand", TX + 2.3, TX + 6.3, 3.3, 6.3, 3.2, 3.24, "window"); BOX("tHandWinF", "tHand", TX + 2.15, TX + 6.45, 3.15, 6.45, 3.17, 3.2, "dark");
BOX("tHandTray", "tHand", TX + 2.6, TX + 6.0, 3.5, 3.7, 0.4, 2.8, "tray");
P({ id: "tHandChip", layer: "tHand", shape: "box", size: [0.5, 0.14, 0.5], pos: [0, 3.77, 0], at: Array.from({ length: 5 }, (_, i) => Array.from({ length: 3 }, (_, j) => [R2(TX + 3.0 + i * 0.65), 0, R2(0.9 + j * 0.75)])).flat(), mat: "die2" });
BOX("tHandSiteW", "tHand", TX - 4.6, TX + 0.8, 0.6, 2.1, 3.2, 3.24, "window"); BOX("tHandSiteF", "tHand", TX - 4.75, TX + 0.95, 0.45, 2.25, 3.17, 3.2, "dark");
BOX("tHandSock", "tHand", TX - 3.0, TX - 1.0, 1.5, 2.0, 0.6, 2.4, "dark"); BOX("tHandSockChip", "tHand", TX - 2.6, TX - 1.4, 2.0, 2.2, 1.0, 2.0, "sm");
P({ id: "tHandSockPin", layer: "tHand", shape: "cyl", size: [0.05, 0.04], rot: V, pos: [0, 2.0, 0], at: [[TX - 2.8, 0, 0.8], [TX - 1.2, 0, 0.8], [TX - 2.8, 0, 2.2], [TX - 1.2, 0, 2.2]], mat: "padAu" });
P({ id: "tHandDraw", layer: "tHand", shape: "box", size: [1.9, 1.6, 0.06], pos: [0, 1.3, 3.23], at: [[TX + 2.9, 0, 0], [TX + 5.0, 0, 0], [TX + 7.1, 0, 0]], mat: "panel2" });
P({ id: "tHandDrawH", layer: "tHand", shape: "box", size: [1.0, 0.14, 0.16], pos: [0, 1.75, 3.3], at: [[TX + 2.9, 0, 0], [TX + 5.0, 0, 0], [TX + 7.1, 0, 0]], mat: "steel2" });
P({ id: "tHandDrawL", layer: "tHand", shape: "sphere", size: [0.09], pos: [0, 0.8, 3.27], at: [[TX + 3.6, 0, 0], [TX + 5.7, 0, 0], [TX + 7.8, 0, 0]], mat: "lampG" });
BOX("tHandStop", "tHand", TX + 7.0, TX + 7.6, 4.4, 5.0, 3.2, 3.35, "estop"); BOX("tHandWarn", "tHand", TX + 6.7, TX + 8.2, 5.4, 6.0, 3.2, 3.23, "warnY");
VC("tHandMonP", "tHand", 0.08, 7.0, 8.4, "steel2", { x: TX + 7.8, z: 2.4 });
P({ id: "tHandMon", layer: "tHand", shape: "box", size: [2.0, 1.3, 0.12], pos: [TX + 7.6, 8.9, 2.6], rot: [-10, -20, 0], mat: "dark" }); P({ id: "tHandMonS", layer: "tHand", shape: "box", size: [1.8, 1.1, 0.02], pos: [TX + 7.62, 8.9, 2.67], rot: [-10, -20, 0], mat: "screen" });
VC("tHandPole", "tHand", 0.08, 7.0, 8.0, "steel2", { x: TX + 4, z: -2.4 });
[["lampR", 8.0], ["lampY", 8.33], ["lampG", 8.66]].forEach(([mt, y], i) => VC(`tHandT${i}`, "tHand", 0.2, y, y + 0.3, mt, { x: TX + 4, z: -2.4 })); VC("tHandTCap", "tHand", 0.21, 8.96, 9.03, "dark", { x: TX + 4, z: -2.4 });
P({ id: "tHandVent", layer: "tHand", shape: "box", size: [0.06, 1.6, 0.02], pos: [0, 4.8, -3.22], at: Array.from({ length: 10 }, (_, i) => [R2(TX + 2.3 + i * 0.6), 0, 0]), mat: "dark" });
P({ id: "tHandSeam", layer: "tHand", shape: "box", size: [0.05, 2.0, 0.05], pos: [0, 1.3, 3.22], at: [[TX + 1.8, 0, 0]], mat: "seam" });
for (const q of parts) { if (q.layer === "tMain") { q.pos[0] = R2(q.pos[0] + 7); q.pos[2] = R2(q.pos[2] - 8); } if (q.layer === "tMan") q.pos[0] = R2(q.pos[0] + 1); }
// 判壞時亮起的紅燈（主機螢幕旁）
LAY("tBad", [1, 1, TX - 4, 6.6]); SPH("tBadLamp", "tBad", 0.42, TX - 6.2, 8.4, -4.75, "badLamp"); BOX("tBadRim", "tBad", TX - 6.75, TX - 5.65, 7.85, 8.95, -5.0, -4.96, "dark"); 

// ═════ 站 S：測試座爆炸（1＝1 mm）：負載板｜底板｜彈簧針（後排／前排剖開）｜針頭｜座體｜導引框｜晶片｜壓頭 ═════
const SX = 40, PIT = 1.0, PG = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
const PINS = PG.flatMap((x) => PG.map((z) => [R2(SX + x), z]));
const PIN_F = PINS.filter(([, z]) => z === 2.5), PIN_B = PINS.filter(([, z]) => z !== 2.5);
LAY("sLB", [13, 0.8, SX, 0.4]);
BOX("sLBB", "sLB", SX - 6.5, SX + 6.5, 0, 0.8, -5.5, 5.5, "pcbT");
P({ id: "sLBTr", layer: "sLB", shape: "box", size: [2.2, 0.012, 0.12], pos: [0, 0.806, 0], at: Array.from({ length: 12 }, (_, i) => [R2(SX + (i % 2 ? 5.2 : -5.2)), 0, R2(-4.5 + Math.floor(i / 2) * 1.8)]), mat: "padAu" });
P({ id: "sLBTrZ", layer: "sLB", shape: "box", size: [0.12, 0.012, 1.4], pos: [0, 0.806, 0], at: Array.from({ length: 8 }, (_, i) => [R2(SX - 3.5 + i * 1.0), 0, -4.7]), mat: "padAu" });
P({ id: "sLBVia", layer: "sLB", shape: "cyl", size: [0.12, 0.02], rot: V, pos: [0, 0.81, 0], at: Array.from({ length: 24 }, () => [R2(SX - 6 + rnd() * 12), 0, R2((rnd() < 0.5 ? -1 : 1) * (4.2 + rnd() * 1.1))]), mat: "cuB" });
P({ id: "sLBCap", layer: "sLB", shape: "box", size: [0.5, 0.3, 0.3], pos: [0, 0.95, 0], at: Array.from({ length: 10 }, (_, i) => [R2(SX - 1.8 + (i % 5) * 0.8), 0, R2(i < 5 ? 4.5 : 5.0)]), mat: "dark" });
P({ id: "sLBConn", layer: "sLB", shape: "box", size: [1.4, 0.6, 0.8], pos: [0, 1.1, 0], at: [[SX - 5.4, 0, 4.6], [SX + 5.4, 0, 4.6]], mat: "conn" });
P({ id: "sLBPad", layer: "sLB", shape: "cyl", size: [0.3, 0.02], rot: V, pos: [0, 0.81, 0], at: PINS.map(([x, z]) => [x, 0, z]), mat: "padAu" });
P({ id: "sLBScrew", layer: "sLB", shape: "cyl", size: [0.22, 0.12], rot: V, pos: [0, 0.86, 0], at: [[SX - 4.4, 0, -4.4], [SX + 4.4, 0, -4.4], [SX - 4.4, 0, 4.4], [SX + 4.4, 0, 4.4]], mat: "steel" });
LAY("sRet", [7.6, 0.4, SX, 1.0]);
BOX("sRetB", "sRet", SX - 3.8, SX + 3.8, 0.8, 1.2, -3.8, 3.8, "pei");
P({ id: "sRetHole", layer: "sRet", shape: "cyl", size: [0.14, 0.01], rot: V, pos: [0, 1.205, 0], at: PINS.map(([x, z]) => [x, 0, z]), mat: "hole" });
P({ id: "sRetPin", layer: "sRet", shape: "cyl", size: [0.16, 0.5], rot: V, pos: [0, 1.4, 0], at: [[SX - 3.3, 0, -3.3], [SX + 3.3, 0, 3.3]], mat: "steel2" });
// 彈簧針：下針頭＋套筒（前排半透明，看得到彈簧）＋彈簧＋上針頭（另一層 sTip，壓下時往下縮）
const pinBody = (lay, pts, cut) => {
  P({ id: `${lay}Lo`, layer: lay, shape: "cyl", size: [0.08, 0.5], rot: V, pos: [0, 1.15, 0], at: pts.map(([x, z]) => [x, 0, z]), mat: "needle" });
  P({ id: `${lay}Bar`, layer: lay, shape: "cyl", size: [0.17, 1.3], rot: V, pos: [0, 2.05, 0], at: pts.map(([x, z]) => [x, 0, z]), mat: cut ? "barrelCut" : "padAu" });
  P({ id: `${lay}Rim`, layer: lay, shape: "tube", size: [0.2, 0.15, 0.06], rot: V, pos: [0, 2.68, 0], at: pts.map(([x, z]) => [x, 0, z]), mat: "padAu" });
  if (cut) P({ id: `${lay}Spr`, layer: lay, shape: "tube", size: [0.13, 0.09, 0.05], rot: [80, 0, 0], pos: [0, 0, 0], at: pts.flatMap(([x, z]) => Array.from({ length: 9 }, (_, k) => [x, R2(1.5 + k * 0.12), z])), mat: "steel2" });
};
LAY("sPin", [6, 2, SX, 2]); pinBody("sPin", PIN_B, false);
LAY("sPinF", [6, 2, SX, 2]); pinBody("sPinF", PIN_F, true);
LAY("sTip", [6, 0.6, SX, 3.0]);
P({ id: "sTipRod", layer: "sTip", shape: "cyl", size: [0.08, 0.5], rot: V, pos: [0, 2.85, 0], at: PINS.map(([x, z]) => [x, 0, z]), mat: "needle" });
P({ id: "sTipCrown", layer: "sTip", shape: "cone", size: [0.03, 0.11, 0.16], rot: V, pos: [0, 3.18, 0], at: PINS.map(([x, z]) => [x, 0, z]), mat: "padAu" });
// 座體（半透明，看得到裡面的針）：四角實心柱、定位銷、螺絲
LAY("sBody", [7.6, 1.8, SX, 2.1]);
BOX("sBodyB", "sBody", SX - 3.8, SX + 3.8, 1.2, 3.0, -3.8, 3.8, "hous");
P({ id: "sBodyPost", layer: "sBody", shape: "box", size: [0.7, 1.8, 0.7], pos: [0, 2.1, 0], at: [[SX - 3.45, 0, -3.45], [SX + 3.45, 0, -3.45], [SX - 3.45, 0, 3.45], [SX + 3.45, 0, 3.45]], mat: "dark" });
P({ id: "sBodyScrew", layer: "sBody", shape: "cyl", size: [0.18, 0.06], rot: V, pos: [0, 3.03, 0], at: [[SX - 3.45, 0, -3.45], [SX + 3.45, 0, -3.45], [SX - 3.45, 0, 3.45], [SX + 3.45, 0, 3.45]], mat: "steel" });
P({ id: "sBodyHole", layer: "sBody", shape: "cyl", size: [0.2, 0.01], rot: V, pos: [0, 3.005, 0], at: PINS.map(([x, z]) => [x, 0, z]), mat: "hole" });
LAY("sTop", [7.6, 0.5, SX, 3.25]);
P({ id: "sTopBarX", layer: "sTop", shape: "box", size: [7.6, 0.5, 0.6], pos: [SX, 3.25, 0], at: [[0, 0, -3.5]], mat: "dark" }); P({ id: "sTopBarXF", layer: "sTop", shape: "box", size: [7.6, 0.5, 0.6], pos: [SX, 3.25, 3.5], mat: "hous" });
P({ id: "sTopBarZ", layer: "sTop", shape: "box", size: [0.6, 0.5, 6.4], pos: [0, 3.25, 0], at: [[SX - 3.5, 0, 0], [SX + 3.5, 0, 0]], mat: "dark" });
P({ id: "sTopChamf", layer: "sTop", shape: "box", size: [6.4, 0.08, 0.12], pos: [SX, 3.48, 0], at: [[0, 0, -3.16], [0, 0, 3.16]], mat: "steel2" });
P({ id: "sTopGuide", layer: "sTop", shape: "cyl", size: [0.16, 0.6], rot: V, pos: [0, 3.7, 0], at: [[SX - 3.5, 0, -3.5], [SX + 3.5, 0, 3.5]], mat: "steel2" });
// 晶片（封裝好、錫球朝下）：載板＋錫球 6×6＋上蓋＋邊緣被動元件
LAY("sChip", [6, 1.2, SX, 3.9]);
BOX("sChipSub", "sChip", SX - 3.0, SX + 3.0, 3.55, 3.85, -3.0, 3.0, "sm");
P({ id: "sChipBall", layer: "sChip", shape: "sphere", size: [0.22], pos: [0, 3.42, 0], at: PINS.map(([x, z]) => [x, 0, z]), mat: "solder" });
BOX("sChipLid", "sChip", SX - 2.3, SX + 2.3, 3.85, 4.3, -2.3, 2.3, "lid"); BOX("sChipLidT", "sChip", SX - 2.1, SX + 2.1, 4.3, 4.32, -2.1, 2.1, "steel2");
P({ id: "sChipCap", layer: "sChip", shape: "box", size: [0.3, 0.12, 0.18], pos: [0, 3.91, 0], at: Array.from({ length: 6 }, (_, i) => [R2(SX - 2.4 + i * 0.96), 0, 2.65]), mat: "dark" });
// 壓頭（分選機下壓的那塊）：鋁塊＋軟墊＋連桿
LAY("sLid", [7, 3.5, SX, 5.8]);
BOX("sLidPad", "sLid", SX - 2.4, SX + 2.4, 4.32, 4.6, -2.4, 2.4, "rubber"); BOX("sLidB", "sLid", SX - 3.4, SX + 3.4, 4.6, 5.8, -3.4, 3.4, "alu");
P({ id: "sLidFin", layer: "sLid", shape: "box", size: [6.6, 0.8, 0.14], pos: [SX, 6.2, 0], at: Array.from({ length: 9 }, (_, i) => [0, 0, R2(-3.0 + i * 0.75)]), mat: "alu" });
VC("sLidRod", "sLid", 0.5, 6.6, 7.6, "steel2", { x: SX, z: 0 });

// ═════ 站 H：分選機內部（1＝1 cm）：台面＋後方導軌＋取放頭（吸嘴）＋進料盤＋兩個測試座＋控溫壓頭＋好／壞兩盤 ═════
const UX = 80;
LAY("hDeck", [30, 1, UX, 0.3], true);
BOX("hDeckB", "hDeck", UX - 15, UX + 15, 0, 0.6, -9, 9, "steel2"); BOX("hDeckEdge", "hDeck", UX - 15.1, UX + 15.1, 0.45, 0.62, 8.9, 9.1, "band");
P({ id: "hDeckBolt", layer: "hDeck", shape: "cyl", size: [0.12, 0.04], rot: V, pos: [0, 0.62, 0], at: Array.from({ length: 12 }, (_, i) => [R2(UX - 14 + i * 2.55), 0, 8.4]).concat(Array.from({ length: 12 }, (_, i) => [R2(UX - 14 + i * 2.55), 0, -8.4])), mat: "steel" });
// 後方導軌（x 方向）＋兩端立柱＋拖鏈
BOX("hRail", "hDeck", UX - 14.5, UX + 14.5, 9.4, 10.0, -6.8, -5.8, "panel"); BOX("hRailT", "hDeck", UX - 14.3, UX + 14.3, 10.0, 10.12, -6.5, -6.1, "steel2");
P({ id: "hRailPost", layer: "hDeck", shape: "box", size: [1.0, 8.8, 1.0], pos: [0, 5.0, -6.3], at: [[UX - 14, 0, 0], [UX + 14, 0, 0]], mat: "panel" });
P({ id: "hChain", layer: "hDeck", shape: "box", size: [0.5, 0.4, 0.6], pos: [0, 10.4, -6.3], at: Array.from({ length: 16 }, (_, i) => [R2(UX - 13 + i * 0.8), 0, 0]), mat: "dark" });
// 進料盤（JEDEC 料盤：口袋 3×5，滿盤；中間那格由取放頭取走＝hCarry）
const TRAY = (lay, cx, filled, skip) => {
  BOX(`${lay}B`, lay, cx - 3, cx + 3, 0.6, 1.0, -4.6, 4.6, "tray");
  P({ id: `${lay}Rib`, layer: lay, shape: "box", size: [6, 0.08, 0.1], pos: [cx, 1.02, 0], at: [-4.5, -2.7, -0.9, 0.9, 2.7, 4.5].map((z) => [0, 0, z]), mat: "pocket" });
  const pk = []; for (const x of [-1.8, 0, 1.8]) for (const z of [-3.6, -1.8, 0, 1.8, 3.6]) pk.push([R2(cx + x), z]);
  P({ id: `${lay}Pk`, layer: lay, shape: "box", size: [1.5, 0.02, 1.5], pos: [0, 1.005, 0], at: pk.map(([x, z]) => [x, 0, z]), mat: "pocket" });
  const ch = pk.filter(([x, z], i) => filled(i) && !(skip && Math.abs(x - skip[0]) < 0.01 && z === skip[1]));
  if (ch.length) { P({ id: `${lay}Sub`, layer: lay, shape: "box", size: [1.3, 0.14, 1.3], pos: [0, 1.08, 0], at: ch.map(([x, z]) => [x, 0, z]), mat: "sm" });
    P({ id: `${lay}Lid`, layer: lay, shape: "box", size: [0.9, 0.16, 0.9], pos: [0, 1.23, 0], at: ch.map(([x, z]) => [x, 0, z]), mat: "lid" }); }
};
const IN_X = UX - 10, SOCK_A = UX - 1.8, SOCK_B = UX + 1.8, GOOD_X = UX + 8, BAD_X = UX + 13.4;
LAY("hIn", [6, 0.6, IN_X, 0.9]); TRAY("hIn", IN_X, () => true, [IN_X + 1.8, 0]);
LAY("hGood", [6, 0.6, GOOD_X, 0.9]); TRAY("hGood", GOOD_X, (i) => i < 4, null);
LAY("hBad", [3, 0.6, BAD_X, 0.9]);
BOX("hBadB", "hBad", BAD_X - 1.4, BAD_X + 1.4, 0.6, 1.6, -2.4, 2.4, "tray"); BOX("hBadIn", "hBad", BAD_X - 1.2, BAD_X + 1.2, 1.2, 1.62, -2.2, 2.2, "pocket");
BOX("hBadStripe", "hBad", BAD_X - 1.42, BAD_X + 1.42, 1.3, 1.5, 2.4, 2.43, "badLamp");
P({ id: "hBadChip", layer: "hBad", shape: "box", size: [1.3, 0.14, 1.3], pos: [BAD_X, 1.3, 0], at: [[0, 0, -1.2], [0.1, 0.06, -1.0]], rot: [0, 12, 0], mat: "sm" });
// 料盤後方的分類牌（好＝Bin 1、壞＝Bin 2）
LAY("hSigns", [9, 2, UX + 10.7, 3]);
P({ id: "hSignPost", layer: "hSigns", shape: "cyl", size: [0.08, 2.2], rot: V, pos: [0, 1.7, -5.4], at: [[GOOD_X, 0, 0], [BAD_X, 0, 0]], mat: "steel2" });
BOX("hSignGBg", "hSigns", GOOD_X - 1.3, GOOD_X + 1.3, 2.4, 3.6, -5.36, -5.32, "panel"); PLATE("hSignG", "hSigns", "sign-good", 2.4, GOOD_X, 3.0, -5.3);
BOX("hSignBBg", "hSigns", BAD_X - 1.3, BAD_X + 1.3, 2.4, 3.6, -5.36, -5.32, "panel"); PLATE("hSignB", "hSigns", "sign-bad", 2.4, BAD_X, 3.0, -5.3);
// 測試區：底座＋兩個測試座（口袋＋金色針點）＋負載板邊
LAY("hSite", [9, 1.6, UX, 1.2]);
BOX("hSiteLB", "hSite", UX - 4.6, UX + 4.6, 0.6, 1.0, -3.2, 3.2, "pcbT");
P({ id: "hSiteSock", layer: "hSite", shape: "box", size: [2.8, 1.2, 2.8], pos: [0, 1.6, 0], at: [[SOCK_A, 0, 0], [SOCK_B, 0, 0]], mat: "dark" });
P({ id: "hSitePk", layer: "hSite", shape: "box", size: [1.6, 0.02, 1.6], pos: [0, 2.21, 0], at: [[SOCK_A, 0, 0], [SOCK_B, 0, 0]], mat: "pocket" });
P({ id: "hSitePin", layer: "hSite", shape: "cyl", size: [0.06, 0.02], rot: V, pos: [0, 2.225, 0], at: [SOCK_A, SOCK_B].flatMap((x) => Array.from({ length: 25 }, (_, k) => [R2(x - 0.6 + (k % 5) * 0.3), 0, R2(-0.6 + Math.floor(k / 5) * 0.3)])), mat: "padAu" });
P({ id: "hSiteScrew", layer: "hSite", shape: "cyl", size: [0.1, 0.05], rot: V, pos: [0, 2.22, 0], at: [SOCK_A, SOCK_B].flatMap((x) => [[x - 1.2, 0, -1.2], [x + 1.2, 0, 1.2]]), mat: "steel" });
P({ id: "hSiteCap", layer: "hSite", shape: "box", size: [0.3, 0.16, 0.2], pos: [0, 1.08, 0], at: Array.from({ length: 10 }, (_, i) => [R2(UX - 4.0 + i * 0.9), 0, 2.7]), mat: "dark" });
// 取放頭（跟著車架沿 x 走）：車架＋懸臂（hCarr）｜Z 軸＋吸嘴（hPick，會上下）｜被夾的晶片（hCarry）
const PICK0 = IN_X + 1.8;   // 起點：進料盤中間那格正上方
LAY("hCarr", [2, 2, PICK0, 9.5]);
BOX("hCarrB", "hCarr", PICK0 - 1.0, PICK0 + 1.0, 9.0, 10.6, -7.0, -5.5, "dark"); BOX("hCarrArm", "hCarr", PICK0 - 0.4, PICK0 + 0.4, 9.2, 9.7, -5.5, 0.6, "alu");
BOX("hCarrMotor", "hCarr", PICK0 - 0.5, PICK0 + 0.5, 10.6, 11.6, -6.6, -5.9, "dark"); BOX("hCarrHose", "hCarr", PICK0 + 0.45, PICK0 + 0.6, 9.4, 9.55, -5.5, 0.4, "cable");
LAY("hPick", [1.6, 7, PICK0, 6]);
BOX("hPickZ", "hPick", PICK0 - 0.7, PICK0 + 0.7, 6.6, 9.2, -0.7, 0.7, "dark"); BOX("hPickRailZ", "hPick", PICK0 - 0.18, PICK0 + 0.18, 6.6, 9.2, 0.7, 0.78, "steel2");
VC("hPickRod", "hPick", 0.22, 3.4, 6.6, "steel2", { x: PICK0, z: 0 }); VC("hPickCupT", "hPick", 0.42, 3.1, 3.4, "steel", { x: PICK0, z: 0 });
P({ id: "hPickCup", layer: "hPick", shape: "cone", size: [0.5, 0.3, 0.32], rot: V, pos: [PICK0, 2.94, 0], mat: "rubber" });
BOX("hPickLed", "hPick", PICK0 - 0.3, PICK0 + 0.3, 8.6, 8.8, 0.7, 0.74, "lampG");
LAY("hCarry", [1.4, 0.4, PICK0, 1.2]);
BOX("hCarrySub", "hCarry", PICK0 - 0.65, PICK0 + 0.65, 1.01, 1.15, -0.65, 0.65, "sm"); BOX("hCarryLid", "hCarry", PICK0 - 0.45, PICK0 + 0.45, 1.15, 1.31, -0.45, 0.45, "lid");
// 控溫壓頭（固定在測試座 B 正上方，壓著一顆測試中的晶片）：爆炸三層＝外殼｜冷板（冷卻液進出）｜加熱片；晶片 hChipB
LAY("hChipB", [1.4, 0.4, SOCK_B, 2.4]);
BOX("hChipBSub", "hChipB", SOCK_B - 0.65, SOCK_B + 0.65, 2.21, 2.35, -0.65, 0.65, "sm"); BOX("hChipBLid", "hChipB", SOCK_B - 0.45, SOCK_B + 0.45, 2.35, 2.51, -0.45, 0.45, "lid");
LAY("hPrHeat", [2.4, 0.3, SOCK_B, 2.7]);
BOX("hPrPad", "hPrHeat", SOCK_B - 0.5, SOCK_B + 0.5, 2.51, 2.66, -0.5, 0.5, "cu"); BOX("hPrHeatF", "hPrHeat", SOCK_B - 1.1, SOCK_B + 1.1, 2.66, 2.82, -1.1, 1.1, "heater");
P({ id: "hPrHeatW", layer: "hPrHeat", shape: "box", size: [2.0, 0.02, 0.06], pos: [SOCK_B, 2.83, 0], at: Array.from({ length: 6 }, (_, i) => [0, 0, R2(-0.9 + i * 0.36)]), mat: "hot" });
P({ id: "hPrHeatS", layer: "hPrHeat", shape: "box", size: [0.12, 0.05, 0.04], pos: [0, 2.74, 1.12], at: Array.from({ length: 8 }, (_, i) => [R2(SOCK_B - 0.95 + i * 0.27), R2(i % 2 ? 0.03 : -0.03), 0]), mat: "hot" });
P({ id: "hPrHeatWire", layer: "hPrHeat", shape: "box", size: [0.05, 0.05, 1.0], pos: [0, 2.74, 1.6], at: [[R2(SOCK_B - 0.9), 0, 0], [R2(SOCK_B - 0.7), 0, 0]], mat: "lampR" });
LAY("hPrCold", [2.6, 1.0, SOCK_B, 3.3]);
BOX("hPrColdB", "hPrCold", SOCK_B - 1.2, SOCK_B + 1.2, 2.82, 3.7, -1.2, 1.2, "cold");
P({ id: "hPrColdCh", layer: "hPrCold", shape: "box", size: [2.2, 0.12, 0.14], pos: [SOCK_B, 3.26, 1.205], at: [[0, -0.2, 0], [0, 0.1, 0], [0, 0.35, 0]], mat: "pocket" });
const COOL_IN = [[SOCK_B - 0.6, 3.7, 0.4], [SOCK_B - 0.6, 7.2, 0.4], [SOCK_B - 0.6, 7.2, -4.8]], COOL_OUT = [[SOCK_B + 0.6, 7.2, -4.8], [SOCK_B + 0.6, 7.2, 0.4], [SOCK_B + 0.6, 3.7, 0.4]];
PIPE("hPrIn", "hPrCold", COOL_IN, 0.16, "pipeBlue", { jmat: "pipeBlue" }); PIPE("hPrOut", "hPrCold", COOL_OUT, 0.16, "cond", { jmat: "cond" });
P({ id: "hPrFit", layer: "hPrCold", shape: "cyl", size: [0.24, 0.2], rot: V, pos: [0, 3.8, 0.4], at: [[SOCK_B - 0.6, 0, 0], [SOCK_B + 0.6, 0, 0]], mat: "steel" });
LAY("hPrCase", [3.2, 3.6, SOCK_B, 5.6]);
BOX("hPrCaseB", "hPrCase", SOCK_B - 1.5, SOCK_B + 1.5, 3.9, 6.2, -1.5, 1.5, "alu"); BOX("hPrCaseBand", "hPrCase", SOCK_B - 1.52, SOCK_B + 1.52, 5.6, 5.8, -1.52, 1.52, "band");
VC("hPrRod", "hPrCase", 0.3, 6.2, 9.4, "steel2", { x: SOCK_B, z: -1.0 }); BOX("hPrBeam", "hPrCase", SOCK_B - 0.5, SOCK_B + 0.5, 9.4, 9.8, -5.8, -0.6, "panel");
P({ id: "hPrScrew", layer: "hPrCase", shape: "cyl", size: [0.08, 0.04], pos: [0, 0, 1.52], at: [[SOCK_B - 1.2, 4.2, 0], [SOCK_B + 1.2, 4.2, 0], [SOCK_B - 1.2, 5.9, 0], [SOCK_B + 1.2, 5.9, 0]], mat: "steel" });
P({ id: "hPrFin", layer: "hPrCase", shape: "box", size: [0.08, 1.4, 2.9], pos: [0, 4.9, 0], at: Array.from({ length: 7 }, (_, i) => [R2(SOCK_B - 1.5 - 0.06), R2(0), 0]).map((p, i) => [R2(SOCK_B - 1.56 - 0.0), 0, 0]).slice(0, 1), mat: "alu" });
P({ id: "hPrFinS", layer: "hPrCase", shape: "box", size: [0.3, 1.4, 0.07], pos: [0, 4.9, 0], at: Array.from({ length: 7 }, (_, i) => [R2(SOCK_B + 1.65), 0, R2(-1.2 + i * 0.4)]), mat: "alu" });
P({ id: "hPrConn", layer: "hPrCase", shape: "cyl", size: [0.16, 0.3], rot: HX, pos: [0, 0, 0], at: [[R2(SOCK_B - 1.65), 5.9, 0.6], [R2(SOCK_B - 1.65), 5.9, -0.2]], mat: "steel" });
PIPE("hPrCable", "hPrCase", [[SOCK_B - 1.8, 5.9, 0.6], [SOCK_B - 2.6, 5.9, 0.6], [SOCK_B - 2.6, 9.2, 0.6]], 0.08, "cable", { jmat: "cable" });
BOX("hPrLed", "hPrCase", SOCK_B - 0.3, SOCK_B + 0.3, 5.0, 5.25, 1.5, 1.54, "lampG");
// 溫度感測線（細線接到測試座邊）
P({ id: "hPrSensor", layer: "hPrHeat", shape: "box", size: [0.06, 0.06, 1.2], pos: [SOCK_B + 1.0, 2.74, 1.6], mat: "cable" });

// ═════ 站 C：公司（愛德萬測試＋日本旗、泰瑞達＋美國旗、穎崴＋台灣旗、鴻勁＋台灣旗）；展示台上各放一台迷你機台 ═════
const CX = 120, CXS = [CX - 12, CX - 4, CX + 4, CX + 12];
const PLINTH = (lay, x) => { BOX(`${lay}Pl`, lay, x - 3, x + 3, 0, 1.2, -2.4, 2.4, "dark"); BOX(`${lay}PlT`, lay, x - 3.05, x + 3.05, 1.2, 1.3, -2.45, 2.45, "steel2");
  BOX(`${lay}Bd`, lay, x - 3.0, x + 3.0, 4.2, 6.6, -2.6, -2.45, "panel"); P({ id: `${lay}BdP`, layer: lay, shape: "box", size: [0.16, 3.0, 0.16], pos: [0, 2.8, -2.52], at: [[x - 2.6, 0, 0], [x + 2.6, 0, 0]], mat: "steel2" }); };
const MINI_TESTER = (lay, x) => { BOX(`${lay}M`, lay, x - 2.4, x - 0.4, 1.3, 4.0, -1.2, 1.2, "panel"); BOX(`${lay}MS`, lay, x - 2.2, x - 0.6, 3.0, 3.7, 1.2, 1.23, "screen");
  BOX(`${lay}MB`, lay, x - 2.45, x - 0.35, 3.8, 4.05, -1.25, 1.25, "band"); BOX(`${lay}H`, lay, x + 0.2, x + 2.4, 2.4, 3.6, -1.0, 1.0, "panel2");
  PIPE(`${lay}C`, lay, [[x - 0.4, 3.2, 0.3], [x + 0.2, 3.2, 0.3]], 0.16, "rubber"); BOX(`${lay}HB`, lay, x + 0.2, x + 2.4, 1.3, 2.4, -0.8, 0.8, "dark");
  P({ id: `${lay}V`, layer: lay, shape: "box", size: [1.6, 0.06, 0.02], pos: [x - 1.4, 0, 1.22], at: Array.from({ length: 5 }, (_, i) => [0, R2(1.6 + i * 0.22), 0]), mat: "dark" }); };
LAY("cAdv", [6, 6.6, CXS[0], 3.3]); PLINTH("cAdv", CXS[0]); MINI_TESTER("cAdv", CXS[0]); PLATE("cAdvS", "cAdv", "sign-advantest", 5.4, CXS[0], 5.4, -2.44);
LAY("cTer", [6, 6.6, CXS[1], 3.3]); PLINTH("cTer", CXS[1]); MINI_TESTER("cTer", CXS[1]); PLATE("cTerS", "cTer", "sign-teradyne", 5.4, CXS[1], 5.4, -2.44);
LAY("cWin", [6, 6.6, CXS[2], 3.3]); PLINTH("cWin", CXS[2]);
BOX("cWinLB", "cWin", CXS[2] - 2.4, CXS[2] + 2.4, 1.3, 1.5, -1.9, 1.9, "pcbT"); P({ id: "cWinTr", layer: "cWin", shape: "box", size: [0.9, 0.01, 0.06], pos: [0, 1.505, 0], at: Array.from({ length: 6 }, (_, i) => [R2(CXS[2] + (i % 2 ? 1.95 : -1.95)), 0, R2(-1.2 + Math.floor(i / 2) * 1.2)]), mat: "padAu" });
BOX("cWinSk", "cWin", CXS[2] - 1.5, CXS[2] + 1.5, 1.5, 2.4, -1.5, 1.5, "hous"); P({ id: "cWinPost", layer: "cWin", shape: "box", size: [0.3, 0.9, 0.3], pos: [0, 1.95, 0], at: [[CXS[2] - 1.35, 0, -1.35], [CXS[2] + 1.35, 0, -1.35], [CXS[2] - 1.35, 0, 1.35], [CXS[2] + 1.35, 0, 1.35]], mat: "dark" });
P({ id: "cWinBar", layer: "cWin", shape: "box", size: [0.95, 0.05, 0.05], pos: [0, 1.95, 1.5], at: Array.from({ length: 6 }, (_, k) => [R2(CXS[2] - 0.75 + k * 0.3), 0, 0]), rot: [0, 0, 90], mat: "padAu" }); BOX("cWinPk", "cWin", CXS[2] - 1.0, CXS[2] + 1.0, 2.4, 2.42, -1.0, 1.0, "pocket");
P({ id: "cWinPin", layer: "cWin", shape: "cyl", size: [0.07, 0.03], rot: V, pos: [0, 2.43, 0], at: Array.from({ length: 36 }, (_, k) => [R2(CXS[2] - 0.75 + (k % 6) * 0.3), 0, R2(-0.75 + Math.floor(k / 6) * 0.3)]), mat: "padAu" });
P({ id: "cWinPinBig", layer: "cWin", shape: "cyl", size: [0.14, 2.0], rot: V, pos: [0, 2.3, 1.9], at: [[CXS[2] + 2.1, 0, 0], [CXS[2] + 2.5, 0, 0]], mat: "padAu" });
PLATE("cWinS", "cWin", "sign-winway", 4.2, CXS[2], 5.4, -2.44);
LAY("cHon", [6, 6.6, CXS[3], 3.3]); PLINTH("cHon", CXS[3]);
BOX("cHonB", "cHon", CXS[3] - 2.4, CXS[3] + 2.4, 1.3, 2.6, -1.4, 1.4, "panel"); BOX("cHonU", "cHon", CXS[3] - 0.6, CXS[3] + 2.4, 2.6, 3.9, -1.4, 1.4, "panel");
BOX("cHonW", "cHon", CXS[3] - 0.4, CXS[3] + 2.0, 2.9, 3.6, 1.4, 1.43, "window"); BOX("cHonTray", "cHon", CXS[3] - 0.2, CXS[3] + 1.8, 2.62, 2.72, 0.2, 1.2, "tray");
P({ id: "cHonDraw", layer: "cHon", shape: "box", size: [1.2, 0.8, 0.04], pos: [0, 1.9, 1.42], at: [[CXS[3] - 1.6, 0, 0], [CXS[3] - 0.2, 0, 0], [CXS[3] + 1.2, 0, 0]], mat: "panel2" }); P({ id: "cHonDrawH", layer: "cHon", shape: "box", size: [0.6, 0.08, 0.08], pos: [0, 2.15, 1.46], at: [[CXS[3] - 1.6, 0, 0], [CXS[3] - 0.2, 0, 0], [CXS[3] + 1.2, 0, 0]], mat: "steel2" });
VC("cHonPole", "cHon", 0.05, 3.9, 4.6, "steel2", { x: CXS[3] + 2.1, z: -1.0 }); [["lampR", 4.6], ["lampY", 4.78], ["lampG", 4.96]].forEach(([mt, y], i) => VC(`cHonT${i}`, "cHon", 0.11, y, y + 0.17, mt, { x: CXS[3] + 2.1, z: -1.0 })); BOX("cHonCold", "cHon", CXS[3] - 2.0, CXS[3] - 1.0, 2.6, 3.4, -0.5, 0.5, "cold");
PIPE("cHonHose", "cHon", [[CXS[3] - 1.5, 3.4, 0], [CXS[3] - 1.5, 4.0, 0], [CXS[3] - 0.6, 4.0, 0]], 0.1, "pipeBlue", { jmat: "pipeBlue" });
PLATE("cHonS", "cHon", "sign-honprec", 4.2, CXS[3], 5.4, -2.44);
const FLAG_AT = [["cfAdv", "JP", CXS[0] + 3.15], ["cfTer", "US", CXS[1] + 3.15], ["cfWin", "TW", CXS[2] + 3.15], ["cfHon", "TW", CXS[3] + 3.15]];
for (const [id, code, x] of FLAG_AT) { LAY(id, [2, 6, x + 0.8, 3]); FLAGPOLE(id, id, code, x, -2.0, 6.4, 1.5); }

// ═════ 站 N：下一集（測完分好的晶片裝盤疊好、裝箱；最終測試招牌）═════
const NX = 160;
LAY("nBase", [14, 0.5, NX, 0.25]); BOX("nPl", "nBase", NX - 7, NX + 7, 0, 0.5, -4, 4, "band");
LAY("nStack", [6, 2, NX - 3, 1.4]);
for (let k = 0; k < 4; k++) { BOX(`nTr${k}`, "nStack", NX - 6, NX - 0.4, R2(0.5 + k * 0.5), R2(0.9 + k * 0.5), -3.2, 3.2, "tray");
  P({ id: `nTrC${k}`, layer: "nStack", shape: "box", size: [1.1, 0.1, 1.1], pos: [0, R2(0.95 + k * 0.5), 0], at: Array.from({ length: 12 }, (_, i) => [R2(NX - 5.0 + (i % 4) * 1.25), 0, R2(-2.2 + Math.floor(i / 4) * 2.2)]), mat: "sm" }); }
P({ id: "nTrLabel", layer: "nStack", shape: "box", size: [1.6, 0.3, 0.02], pos: [NX - 3.2, 0, 3.21], at: [0, 1, 2, 3].map((k) => [0, R2(0.7 + k * 0.5), 0]), mat: "okLamp" });
LAY("nBox", [5, 1.6, NX + 3.6, 1.3]);
BOX("nBoxB", "nBox", NX + 1.2, NX + 6.0, 0.5, 2.0, -0.6, 2.4, "kraft"); BOX("nBoxIn", "nBox", NX + 1.4, NX + 5.8, 1.6, 2.02, -0.4, 2.2, "kraftD");
P({ id: "nBoxFlap", layer: "nBox", shape: "box", size: [4.8, 0.06, 1.0], pos: [NX + 3.6, 2.0, 0], at: [[0, 0, 2.9]], rot: [0, 0, 0], mat: "kraft" });
BOX("nBoxTape", "nBox", NX + 1.18, NX + 6.02, 1.45, 1.65, 2.4, 2.43, "warnY"); BOX("nBoxLabel", "nBox", NX + 2.0, NX + 3.6, 0.75, 1.3, 2.4, 2.44, "panel"); P({ id: "nBoxBar", layer: "nBox", shape: "box", size: [0.05, 0.36, 0.01], pos: [0, 1.02, 2.445], at: Array.from({ length: 10 }, (_, i) => [R2(NX + 2.15 + i * 0.13), 0, 0]), mat: "dark" });
P({ id: "nBoxEdge", layer: "nBox", shape: "box", size: [0.05, 1.5, 0.05], pos: [0, 1.25, 0], at: [[NX + 1.2, 0, 2.4], [NX + 6.0, 0, 2.4]], mat: "kraftD" });
// 老化爐（下一集預告：有些晶片出貨前要加熱跑很久）：櫃體、前窗、裡面一排插滿晶片的老化板、加熱條、操作螢幕、燈塔
LAY("nOven", [5, 5.2, NX + 3.1, 3]);
BOX("nOvenB", "nOven", NX + 0.6, NX + 5.6, 0.5, 5.6, -3.4, -1.3, "panel"); BOX("nOvenTop", "nOven", NX + 0.55, NX + 5.65, 5.4, 5.65, -3.45, -1.25, "band");
BOX("nOvenWinF", "nOven", NX + 1.0, NX + 4.4, 2.3, 5.2, -1.3, -1.26, "dark"); BOX("nOvenWin", "nOven", NX + 1.1, NX + 4.3, 2.4, 5.1, -0.82, -0.78, "window"); P({ id: "nOvenFrm", layer: "nOven", shape: "box", size: [3.4, 0.12, 0.5], pos: [NX + 2.7, 0, -1.04], at: [[0, 2.32, 0], [0, 5.18, 0]], mat: "steel2" }); P({ id: "nOvenFrmV", layer: "nOven", shape: "box", size: [0.12, 2.98, 0.5], pos: [0, 3.75, -1.04], at: [[NX + 1.04, 0, 0], [NX + 4.36, 0, 0]], mat: "steel2" });
P({ id: "nOvenBd", layer: "nOven", shape: "box", size: [3.0, 0.08, 0.36], pos: [NX + 2.7, 0, -1.08], at: [2.6, 3.2, 3.8, 4.4].map((y) => [0, y, 0]), mat: "pcbT" });
P({ id: "nOvenSk", layer: "nOven", shape: "box", size: [0.26, 0.12, 0.2], pos: [0, 0, -1.04], at: [2.6, 3.2, 3.8, 4.4].flatMap((y) => Array.from({ length: 6 }, (_, i) => [R2(NX + 1.45 + i * 0.5), R2(y + 0.1), 0])), mat: "dark" });
P({ id: "nOvenHeat", layer: "nOven", shape: "box", size: [3.0, 0.06, 0.06], pos: [NX + 2.7, 0, -0.9], at: [2.9, 3.5, 4.1, 4.7].map((y) => [0, y, 0]), mat: "hot" });
BOX("nOvenScr", "nOven", NX + 4.6, NX + 5.4, 3.8, 4.6, -1.3, -1.26, "screen"); P({ id: "nOvenBtn", layer: "nOven", shape: "sphere", size: [0.09], pos: [0, 3.4, -1.26], at: [[NX + 4.75, 0, 0], [NX + 5.0, 0, 0], [NX + 5.25, 0, 0]], mat: "lampG" });
P({ id: "nOvenVent", layer: "nOven", shape: "box", size: [0.7, 0.06, 0.02], pos: [NX + 5.0, 0, -1.27], at: Array.from({ length: 6 }, (_, i) => [0, R2(1.0 + i * 0.25), 0]), mat: "dark" });
P({ id: "nOvenHdl", layer: "nOven", shape: "box", size: [0.12, 1.4, 0.14], pos: [NX + 4.5, 3.4, -1.18], mat: "steel2" });
VC("nOvenPole", "nOven", 0.06, 5.65, 6.3, "steel2", { x: NX + 5.2, z: -3.0 }); [["lampR", 6.3], ["lampY", 6.52], ["lampG", 6.74]].forEach(([mt, y], i) => VC(`nOvenT${i}`, "nOven", 0.14, y, y + 0.2, mt, { x: NX + 5.2, z: -3.0 }));
LAY("nSign", [4, 2, NX - 3.2, 6]);
BOX("nSignBg", "nSign", NX - 5.4, NX - 1.0, 4.8, 7.0, -3.6, -3.56, "panel"); PLATE("nSignS", "nSign", "sign-final", 4.0, NX - 3.2, 5.9, -3.55);
VC("nSignP", "nSign", 0.08, 0.5, 4.8, "steel2", { x: NX - 3.2, z: -3.6 });

// ═════ 動作 ═════
// 站 T：訊號去程（黃，主機→電纜→測試頭→測試座的晶片）、回程（青，晶片→測試頭→電纜→主機）；判壞紅燈；板卡散熱風扇
const SIG_OUT = [[TX - 6.6, 7.2, -4.9], [TX - 4.6, 7.2, -4.9], ...CAB1.slice(1).map(([x, y, z]) => [x, y, z + 0.4]), [TX - 3.0, 3.4, 0.0], [TX - 2.2, 2.85, 1.2], [TX - 2.0, 2.1, 1.6]];
const SIG_BACK = [[TX - 1.6, 2.1, 1.6], [TX - 1.8, 2.85, 1.2], [TX - 2.6, 3.4, 0.0], ...CAB2.slice().reverse().map(([x, y, z]) => [x, y, z + 0.4]), [TX - 6.6, 6.6, -4.9]];
actions.tSigOut = { type: "flow", _說明: "測試機送訊號：主機 → 電纜 → 測試頭板卡 → 負載板 → 測試座裡的晶片", layer: "tCable", path: SIG_OUT, n: 9, size: 0.16, shape: "dot", rate: 0.55, color: "powC", track: false, free: true };
actions.tSigBack = { type: "flow", _說明: "晶片的回應原路回到主機比對", layer: "tCable", path: SIG_BACK, n: 9, size: 0.16, shape: "dot", rate: 0.55, phase: 0.4, color: "sig2C", track: false, free: true };
actions.tBadOn = { type: "pulse", _說明: "回來的電壓不對 → 判壞（紅燈）", parts: ["tBadLamp", "tMainT0"], color: "badC", glow: 1.2, freq: 2, halo: 0.5 };
actions.tFan = { type: "rotate", parts: ["tMainFanHub"], axis: [1, 0, 0], pivot: [TX - 2.97, 4.25, -8], rps: 0.01 };
// 站 S：訊號沿前排彈簧針上下通過（黃往上、青往下）
actions.sSigUp = { type: "flow", _說明: "訊號從負載板經彈簧針到錫球（彈簧針只負責接通）", layer: "sPinF", path: [[SX, 0.85, 2.5], [SX, 3.3, 2.5]], n: 3, lanes: 6, laneDir: [1, 0, 0], laneGap: 1.0, size: 0.09, shape: "dot", rate: 0.9, color: "powC", track: false, free: true };
actions.sSigDn = { type: "flow", layer: "sPinF", path: [[SX + 0.15, 3.3, 2.5], [SX + 0.15, 0.85, 2.5]], n: 3, lanes: 6, laneDir: [1, 0, 0], laneGap: 1.0, size: 0.09, shape: "dot", rate: 0.9, phase: 0.5, color: "sig2C", track: false, free: true };
// 站 H：控溫：晶片發熱往上（紅點）、冷卻液進（藍）出（橙）、加熱片在冷的時候補熱（脈衝）
actions.hHeatUp = { type: "flow", _說明: "測試中晶片發熱，熱往上傳到冷板", layer: "hChipB", path: [[SOCK_B, 2.5, 1.3], [SOCK_B, 3.6, 1.3]], n: 3, lanes: 5, laneDir: [1, 0, 0], laneGap: 0.45, size: 0.09, shape: "dot", rate: 0.9, phase: -2, color: "heatC", track: false, free: true, jitter: 0.03 };
actions.hCoolIn = { type: "flow", _說明: "冷卻液流進冷板，把熱帶走", layer: "hPrCold", path: [...COOL_IN].reverse(), n: 8, size: 0.11, shape: "dot", rate: 0.6, color: "chillC", track: false, free: true };
actions.hCoolOut = { type: "flow", layer: "hPrCold", path: COOL_OUT.slice().reverse(), n: 8, size: 0.11, shape: "dot", rate: 0.6, phase: 0.3, color: "heatC", track: false, free: true };
actions.hHeater = { type: "pulse", _說明: "加熱片：溫度掉下來時補熱，維持設定溫度", parts: ["hPrHeatW"], color: "heaterC", glow: 1.0, freq: 1.2, halo: 0.3 };
actions.nOvenHot = { type: "pulse", _說明: "老化爐加熱條（示意，不標溫度、時數）", parts: ["nOvenHeat", "nOvenT0"], color: "heaterC", glow: 1.0, freq: 0.8, halo: 0.4 };
actions.hTestLed = { type: "pulse", parts: ["hPrLed", "hPickLed"], color: "lampG", glow: 1.0, freq: 2, halo: 0.3 };

// 標註點
Object.assign(anchors, {
  tMain: A("tMain", [TX - 6.5, 9.0, -5.0], -120, -110), tHead: A("tHdCase", [TX - 2.0, 5.6, 2.8], 80, -130), tHand: A("tHand", [TX + 6.0, 7.0, 3.2], 120, -110),
  tSock: A("tHand", [TX - 2.0, 2.0, 3.2], -60, 140), tCase: A("tHdCase", [TX + 1.2, 5.6, 2.8], 140, -100), tCards: A("tHdCardB", [TX - 0.0, 4.8, 2.1], 150, -40), tLB: A("tHdBase", [TX + 0.9, 2.84, 2.5], 150, 80),
  tCable: A("tCable", [TX - 4.6, 6.0, -3.4], -130, -60), tBad: A("tBad", [TX - 6.2, 8.4, -4.8], -120, 120),
  sLid: A("sLid", [SX - 3.4, 5.2, 3.4], -160, -40), sChip: A("sChip", [SX, 3.7, 3.0], 0, -120), sTop: A("sTop", [SX + 3.8, 3.3, 3.8], 160, 0), sBody: A("sBody", [SX + 3.8, 2.4, 3.8], 160, 10),
  sPinF: A("sPinF", [SX - 2.5, 2.2, 2.7], -160, 20), sTip: A("sTip", [SX - 1.5, 3.2, 2.6], -160, -60), sRet: A("sRet", [SX + 3.8, 1.0, 3.8], 150, 60), sLB: A("sLB", [SX + 3.6, 0.8, 4.6], 140, 90),
  sBall2: A("sChip", [SX + 1.5, 3.42, 2.5], 160, -10),
  hPick: A("hPick", [PICK0, 3.0, 0.5], -120, -100), hIn: A("hIn", [IN_X - 2.5, 1.1, 4.6], -120, 90), hSite: A("hSite", [SOCK_A, 2.2, 1.4], -100, 110), hGood: A("hGood", [GOOD_X, 1.1, 4.6], 60, 110), hBad: A("hBad", [BAD_X, 1.6, 2.4], 130, 60),
  hPrCase: A("hPrCase", [SOCK_B - 1.5, 5.4, 1.5], -160, -90), hPrCold: A("hPrCold", [SOCK_B, 3.6, 1.2], 0, -120), hPrHeat: A("hPrHeat", [SOCK_B + 1.1, 2.75, 1.1], 160, 70), hChipB: A("hChipB", [SOCK_B - 0.65, 2.28, 0.4], -160, 60),
  hCoolIn: A("hPrCold", [SOCK_B - 0.6, 6.0, 0.4], -150, -60),
  cAdv: A("cAdv", [CXS[0], 4.0, 1.2], -60, -120), cTer: A("cTer", [CXS[1], 4.0, 1.2], 60, -120), cWin: A("cWin", [CXS[2], 2.4, 1.6], -60, -120), cHon: A("cHon", [CXS[3], 3.9, 1.4], 60, -120),
  nStack: A("nStack", [NX - 3.2, 2.4, 3.2], -120, -100), nBox: A("nBox", [NX + 2.6, 2.0, 3.2], 120, -100), nSign: A("nSign", [NX - 3.2, 7.0, -3.5], 100, -100), nOven: A("nOven", [NX + 4.4, 5.0, -1.2], 140, -100),
});

for (const q of parts) if (q.layer === "nBox") { q.pos[0] = R2(q.pos[0] - 1.0); q.pos[2] = R2(q.pos[2] + 0.8); }   // 機構 r2 建議：紙箱往左前移，不擋老化爐
const model = {
  name: "示意 測試的三種機器：測試區（測試機主機、電纜、測試頭爆炸：機殼／板卡／負載板、分選機）、測試座爆炸（壓頭、晶片錫球、導引框、座體、彈簧針剖面、底板、負載板）、分選機內部（進料盤、取放頭、測試座、控溫壓頭爆炸：外殼／冷板／加熱片、好壞分盤）、愛德萬測試／泰瑞達／穎崴／鴻勁、裝箱與最終測試預告（示意，非特定廠牌／型號）",
  unit: "示意", size: { w: 40, h: 18, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 70, elev: 24, y: 4 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { TX, SX, UX, CX, NX, CXS, PICK0, IN_X, SOCK_A, SOCK_B, GOOD_X, BAD_X },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
