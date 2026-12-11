// videos/tech-type-power/lib/kit.mjs：T-3 共用積木（各段 seg/*.mjs 從這裡 import；★ 三位製作都不准改本檔，要新積木寫在自己的段檔）。
// 內容＝T-2 videos/tech-type-ai/gen-model.mjs 第 14–491 行原樣（材質、BOX／PA／PIPE／FAN／CHIP／PEOPLE…）＋T-2 後段的 OLBOX／SHIFTZ／YAWST＋本片佔位站 STATION。
// 共用陣列（parts、layers、anchors、actions、info、palette、materials）是 ES 模組的同一份實體，各段 push／Object.assign 進去即可。
// 1 單位≈示意；隨機一律用 seeded rnd。畫面不放文字貼圖。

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



// ═════ 以下：T-2 gen-model.mjs 後段搬來的共用工具 ═════
// 描邊層（零件表亮哪件、3D 同幀描邊）：OLBOX(描邊層, 原層, [[x0,x1,y0,y1,z0,z1]…], 粗細)；genscript 讓描邊層跟原層位移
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
// 整站沿 z 平移（鏡頭只給 x、y，看向 z≈0）：在段檔 build() 最後自己呼叫（只動自己的站別前綴）
const SHIFTZ = (pre, dz) => {
  const re = new RegExp(`^${pre}[A-Z0-9]`);
  for (const q of parts) if (re.test(q.layer)) { if (q.at && q.pos.every((v) => v === 0)) q.at = q.at.map((a) => [a[0], a[1], R2(a[2] + dz)]); else q.pos = [q.pos[0], q.pos[1], R2(q.pos[2] + dz)]; }
  for (const l of layers) if (re.test(l.id) && l.outline) l.outline = [l.outline[0], l.outline[1], l.outline[2], R2(l.outline[3] + dz)];
  for (const a of Object.values(actions)) if (a.layer && re.test(a.layer) && a.path) a.path = a.path.map((p) => [p[0], p[1], R2(p[2] + dz)]);
  for (const a of Object.values(anchors)) if (re.test(a.layer)) a.p = [a.p[0], a.p[1], R2(a.p[2] + dz)];
};
// 整站繞站中心 yaw（度）轉成 3/4 視角；零件幾何用 yaw 欄位（model.ts buildGeo），位置／複製點／流動路徑／lanes 方向／錨點／層外框中心由這裡轉好；keep＝不轉的零件 id 正規式
const YAWST = (pre, c, deg, keep = /^$/) => {
  const re = new RegExp(`^${pre}[A-Z0-9]`), t = deg * D2R, cs = Math.cos(t), sn = Math.sin(t);
  const rp = (p) => [R2(c[0] + (p[0] - c[0]) * cs + (p[2] - c[2]) * sn), p[1], R2(c[2] - (p[0] - c[0]) * sn + (p[2] - c[2]) * cs)];
  const rv = (v) => [R2(v[0] * cs + v[2] * sn), v[1], R2(-v[0] * sn + v[2] * cs)];
  for (const q of parts) if (re.test(q.layer) && !keep.test(q.id)) {
    if (q.at) { q.at = q.at.map((a) => rp([q.pos[0] + a[0], q.pos[1] + a[1], q.pos[2] + (a[2] ?? 0)])).map((w) => [w[0], R2(w[1] - q.pos[1]), w[2]]); q.pos = [0, q.pos[1], 0]; }
    else q.pos = rp(q.pos);
    q.yaw = (q.yaw ?? 0) + deg;
  }
  for (const l of layers) if (re.test(l.id) && l.outline) { const w = rp([l.outline[2], 0, l.outline[3]]); l.outline = [l.outline[0], l.outline[1], w[0], w[2]]; }
  for (const a of Object.values(actions)) if (a.layer && re.test(a.layer) && a.path) { a.path = a.path.map(rp); if (a.laneDir) a.laneDir = rv(a.laneDir); }
  for (const a of Object.values(anchors)) if (re.test(a.layer)) a.p = rp(a.p);
};
// 流動路徑長度（flow 動作 rate 用）
const plen = (pts) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1], p[2] - pts[i][2]), 0);

// ═════ 本片佔位站（骨架用，各段做實際畫面時整個換掉）═════
// STATION(前綴, x, 材質)：地板＋一根直立方柱（寬 5、高 7、深 2.4，面向鏡頭 +z）＋頂上小方塊；層 <pre>Box、錨點 <pre>Box（柱頂中央）、
// 動作 <pre>Glow（柱子脈衝亮，證明 run 有接上）。info[前綴大寫] = { X, CY }，genscript 鏡頭照 CY 對準。
const STATION = (pre, X, mat = "legoB") => {
  FLOOR(pre, X);
  LAY(`${pre}Box`, [6, 3, X, 0]);
  BOX(`${pre}Col`, `${pre}Box`, X - 2.5, X + 2.5, 0, 7.0, -1.2, 1.2, mat);
  BOX(`${pre}Top`, `${pre}Box`, X - 1.2, X + 1.2, 7.0, 8.0, -0.8, 0.8, "panel");
  anchors[`${pre}Box`] = A(`${pre}Box`, [X, 8.0, 0], 0, -90);
  actions[`${pre}Glow`] = { type: "pulse", parts: [`${pre}Col`], color: "glowAC", glow: 0.6, freq: 0.8, halo: 1.2 };
  info[pre.toUpperCase()] = { X, CY: 4.0 };
};

export {
  R2, D2R, pol, seed, rnd, palette, M, glowM, materials, parts, layers, anchors, actions, P, LAY, V, HX, BOX, VC, VT, HXC, ZC, SPH, RING, A, PIPE, CLAMPS, WEAVE, idsOf, SPIRAL, CHIP, DIMM, BLOCK, OUTLINE, VOUT, PED, DASHRECT, VDASH, FAN, PA, PIPEA, ROTX, add, info, ringPts, GRID, SEGS, GEAR, AX, BX, CX, DX, FX, EX, FLOOR, DH, SUBH, DIE_T, TOP, HB, RW, BASE, HOUSES, KH, HMAT, ROADS, STUBS, HOUSE, CITY, CARP, segsOf, XYSEGS, FORM, TICK, XMARK, STAR, SEAL, LAMP2, lampActs, SLIDE, piv, cam, PEOPLE,
  OL, OLBOX, SHIFTZ, YAWST, plen, STATION,
};
