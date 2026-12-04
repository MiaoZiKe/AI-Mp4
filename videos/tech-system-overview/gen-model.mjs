// node videos/tech-system-overview/gen-model.mjs → 寫 videos/tech-system-overview/model.json
// 2026/12/04 tech-system-overview（S-01 系統廠總覽，科技透明圈 下游系統廠系列第 1 集）。寫法照 tech-upstream/gen-model.mjs（共用材質與 CHIP、DIMM、OUTLINE、VOUT、SIGNPOST 照抄）。
// 單位：示意，地板 y＝0，x 向右、z 向觀眾。站點（相隔 40，換站硬切或推移）：
//   H 展示台（手機背面＋筆電；貼標掀開露出內部與工廠色名牌座）（x 0）｜S 系統工作台（主機板、晶片、電池、鍵盤面依序落下組成筆電）（x 40）
//   K 麵包店（木桌、層爐、麵包、配方卡藍／橘、藍圖紙、龍門寫字臂、品牌筆架、門楣招牌）（x 80）｜L 筆電組裝線（需求單→設計圖→組裝→貼品牌標；廣達、仁寶 LOGO）（x 120）
//   M 手機組裝線（品牌設計圖→主機板→螢幕→背蓋→裝箱；鴻海 LOGO）（x 160）｜O 自有品牌小店（x 200）｜R AI 伺服器機櫃（棧板、拖板車、設計圖）（x 240）
//   示意，非特定廠牌／型號；不畫蘋果外觀（無瀏海、無咬痕、無三角排列方形鏡頭島）。LOGO 只用 Commons 原檔（public/logos，不改色不變形）。品牌＝橘、工廠＝藍。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);

const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const pol = (aDeg, r) => [R2(r * Math.cos(aDeg * D2R)), R2(r * Math.sin(aDeg * D2R))];
let seed = 20261130;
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

const TEX = ["logo:quanta", "logo:compal", "logo:foxconn", "text:sys=系統廠|把零件組成一台機器"];
{ const r = spawnSync("node", [path.join(HERE, "..", "..", "scripts", "three", "make-brand-tex.mjs"), "tech-system-overview", ...TEX], { encoding: "utf8" }); if (r.status !== 0) { console.error(r.stdout, r.stderr); process.exit(1); } }
const SIGN = JSON.parse(fs.readFileSync(path.join(HERE, "..", "..", "public", "tex", "brand", "meta.json"), "utf8"));
const TEXMAT = (name) => { materials[`t_${name}`] = { kind: "unlit", color: "#FFFFFF", img: `tex/brand/${name}.png` }; return `t_${name}`; };
const PLATE = (id, layer, name, w, x, y, z, o = {}) => { const s = SIGN[name]; if (!s) throw new Error(`缺貼圖 ${name}`); return P({ id, layer, shape: "plane", size: [w, R2(w / s.aspect)], pos: [x, y, z], uv01: true, shadow: false, mat: TEXMAT(name), ...o }); };
// 旗桿＋國旗（3D 旗子貼圖；第 4 條）：底座、桿、頂球、旗面
const FLAGPOLE = (id, layer, code, x, z, h = 6, fw = 1.5) => {
  VC(`${id}Base`, layer, 0.3, 0, 0.25, "dark", { x, z }); VC(`${id}Pole`, layer, 0.05, 0.25, h, "steel2", { x, z }); SPH(`${id}Ball`, layer, 0.1, x, h + 0.05, z, "gold");
  const s = SIGN[`flag-${code}`], fh = R2(fw / s.aspect); PLATE(`${id}Flag`, layer, `flag-${code}`, fw, R2(x + fw / 2 + 0.06), R2(h - fh / 2 - 0.1), z);
};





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

// 公司名牌：立在展示台後緣的看板（背板＋兩根立桿＋底座），LOGO 貼正面；國旗用旗桿（台座旁地面）
const SIGNPOST = (id, layer, name, x, z, y, w = 3.2) => { const s = SIGN[name], h = R2(w / s.aspect);
  BOX(`${id}Bk`, layer, x - w / 2 - 0.15, x + w / 2 + 0.15, y - h / 2 - 0.15, y + h / 2 + 0.15, z - 0.08, z, "panel2");
  P({ id: `${id}Post`, layer, shape: "box", size: [0.12, y - h / 2 - 0.15, 0.12], pos: [0, R2((y - h / 2 - 0.15) / 2), R2(z - 0.04)], at: [[R2(x - w / 2 + 0.2), 0, 0], [R2(x + w / 2 - 0.2), 0, 0]], mat: "steel2" });
  P({ id: `${id}Foot`, layer, shape: "box", size: [0.5, 0.08, 0.5], pos: [0, 0.04, R2(z - 0.04)], at: [[R2(x - w / 2 + 0.2), 0, 0], [R2(x + w / 2 - 0.2), 0, 0]], mat: "dark" });
  PLATE(`${id}S`, layer, name, w, x, y, R2(z + 0.01)); };


// ═════ 本片材質（品牌＝橘、工廠＝藍，全片一致；分鏡注意事項第 8 點）═════
Object.assign(palette, { brandO: "#E8862B", brandOD: "#B9651A", facB: "#2F7FE0", facBD: "#1F5CB0", woodC: "#B98A5A", woodD: "#8A6239", crustC: "#B8743A", crustD: "#8E4F22", crumbC: "#EED3A0",
  phBackC: "#3A4458", rackC: "#1C2027", srvC: "#2A303A", bpPaperC: "#2D5DB5", lineWC: "#EAF2FF", cardC: "#FFFDF7", keyC: "#23262C", alu2C: "#D5DAE2", padC: "#C3CAD4", flourC: "#EFE6D2",
  cellC: "#3C4250", ribbonC: "#D9DEE6", lensC: "#0E1116", fanC: "#30353F", hpC: "#C8743A", tapeC: "#D8B77A", boxC: "#C9A66B", palC: "#C49A62", jackC: "#2F7FE0", cableBk: "#1A1D22", cableY: "#E2C24A", manR: "#D2483A", manB: "#3A7BD5", screenUi: "#8FB8FF" });
Object.assign(materials, {
  brandO: M("std", "brandO", { rough: 0.5, metal: 0, env: 0.3 }), brandOD: M("std", "brandOD", { rough: 0.6, metal: 0 }), facB: M("std", "facB", { rough: 0.45, metal: 0.2, env: 0.4 }), facBD: M("std", "facBD", { rough: 0.5, metal: 0.2 }),
  wood: M("std", "woodC", { rough: 0.65, metal: 0, tex: "brushed", texScale: 4 }), woodD: M("std", "woodD", { rough: 0.7, metal: 0 }),
  crust: M("std", "crustC", { rough: 0.75, metal: 0, env: 0.2 }), crustD: M("std", "crustD", { rough: 0.8, metal: 0 }), crumb: M("std", "crumbC", { rough: 0.9, metal: 0 }), flour: M("std", "flourC", { rough: 0.95, metal: 0 }),
  phBack: M("phys", "phBackC", { rough: 0.15, metal: 0.2, clearcoat: 1, env: 0.8 }), rackM: M("std", "rackC", { rough: 0.45, metal: 0.6, env: 0.4 }), srv: M("std", "srvC", { rough: 0.4, metal: 0.6, env: 0.5 }),
  bpPaper: M("std", "bpPaperC", { rough: 0.9, metal: 0 }), lineW: M("std", "lineWC", { rough: 0.9, metal: 0, emissive: "lineWC", ei: 0.25 }), card: M("std", "cardC", { rough: 0.9, metal: 0 }),
  key: M("std", "keyC", { rough: 0.7, metal: 0.05 }), alu2: M("std", "alu2C", { rough: 0.35, metal: 0.7, env: 0.6, tex: "brushed", texScale: 1 }), pad: M("phys", "padC", { rough: 0.25, metal: 0.3, clearcoat: 0.5, env: 0.5 }),
  cell: M("std", "cellC", { rough: 0.5, metal: 0.3, env: 0.4 }), ribbon: M("std", "ribbonC", { rough: 0.6, metal: 0.1 }), lens: M("phys", "lensC", { rough: 0.05, metal: 0.2, clearcoat: 1, env: 1 }),
  fan: M("std", "fanC", { rough: 0.6, metal: 0.1 }), hp: M("std", "hpC", { rough: 0.3, metal: 0.9, env: 0.8 }), tape: M("std", "tapeC", { rough: 0.4, metal: 0, env: 0.3 }), box: M("std", "boxC", { rough: 0.85, metal: 0 }),
  pal: M("std", "palC", { rough: 0.8, metal: 0 }), jack: M("std", "jackC", { rough: 0.4, metal: 0.4, env: 0.4 }), cableBk: M("std", "cableBk", { rough: 0.6, metal: 0 }), cableY: M("std", "cableY", { rough: 0.5, metal: 0 }),
  manR: M("std", "manR", { rough: 0.35, metal: 0.4, env: 0.4 }), manB: M("std", "manB", { rough: 0.35, metal: 0.4, env: 0.4 }),
  ui: M("std", "screenUi", { emissive: "screenUi", ei: 0.7, rough: 0.3, metal: 0 }), uiO: M("std", "brandO", { emissive: "brandO", ei: 0.5, rough: 0.4, metal: 0 }),
  glowB: glowM("facB", 0.95, 1.0), glowO: glowM("brandO", 0.95, 1.0), ledG: glowM("okC2", 0.95, 1.0), ledB: glowM("bpC", 0.95, 1.0), ovenIn: glowM("heaterC", 0.9, 0.8),
});
const D2 = (a, b) => R2(a + b);
const tilt = (yh, zh, t, u, n) => [R2(yh + u * Math.cos(t * D2R) + n * Math.sin(t * D2R)), R2(zh - u * Math.sin(t * D2R) + n * Math.cos(t * D2R))];   // 掀開的螢幕上蓋：沿蓋面 u、法線 n
const SLABH = (id, layer, w, d, t, r, x, y, z, mat, o = {}) => P({ id, layer, shape: "slab", size: [w, d, t], r, rot: [90, 0, 0], pos: [x, y, z], mat, ...o });   // 平放的圓角板（厚度沿 y）
const SLABV = (id, layer, w, h, t, r, x, y, z, mat, o = {}) => P({ id, layer, shape: "slab", size: [w, h, t], r, pos: [x, y, z], mat, ...o });   // 直立的圓角板（厚度沿 z）
const GRID = (nx, nz, x0, z0, sx, sz) => Array.from({ length: nx * nz }, (_, i) => [R2(x0 + (i % nx) * sx), 0, R2(z0 + Math.floor(i / nx) * sz)]);

// ── 筆電主機板（平放）：綠色多層板（走線貼圖）＋處理器（BGA、上蓋、旁邊被動元件）＋記憶體顆粒＋固態硬碟（M.2）＋散熱模組（銅熱管＋風扇）＋接頭、過孔、固定孔、絲印 ──
const NBBOARD = (id, layer, x, y, z, w = 2.6, d = 1.2, o = {}) => {
  BOX(`${id}Pcb`, layer, x - w / 2, x + w / 2, y, y + 0.03, z - d / 2, z + d / 2, "pcbT");
  P({ id: `${id}Via`, layer, shape: "cyl", size: [0.012, 0.005], rot: V, pos: [0, y + 0.032, 0], at: Array.from({ length: 70 }, () => [R2(x - w * 0.47 + rnd() * w * 0.94), 0, R2(z - d * 0.45 + rnd() * d * 0.9)]), mat: "padAu" });
  P({ id: `${id}Hole`, layer, shape: "tube", size: [0.045, 0.022, 0.01], rot: V, pos: [0, y + 0.035, 0], at: [[x - w / 2 + 0.08, 0, z - d / 2 + 0.08], [x + w / 2 - 0.08, 0, z - d / 2 + 0.08], [x - w / 2 + 0.08, 0, z + d / 2 - 0.08], [x + w / 2 - 0.08, 0, z + d / 2 - 0.08], [x, 0, z + d / 2 - 0.08]], mat: "padAu" });
  P({ id: `${id}Silk`, layer, shape: "box", size: [0.14, 0.004, 0.012], pos: [0, y + 0.033, 0], at: Array.from({ length: 10 }, () => [R2(x - w * 0.42 + rnd() * w * 0.84), 0, R2(z - d * 0.4 + rnd() * d * 0.8)]), mat: "silk" });
  if (o.chip !== false) CHIP(`${id}Cpu`, o.chipLayer ?? layer, x - w * 0.18, y + 0.04, z - d * 0.05, 0.42, 0.42, { lid: 0.62, lt: 0.035, t: 0.03, nb: 8, lmat: "die" });
  P({ id: `${id}Ram`, layer, shape: "box", size: [0.16, 0.025, 0.2], pos: [0, y + 0.045, 0], at: [[x - w * 0.18 - 0.36, 0, z - d * 0.3], [x - w * 0.18 + 0.36, 0, z - d * 0.3], [x - w * 0.18 - 0.36, 0, z + d * 0.22], [x - w * 0.18 + 0.36, 0, z + d * 0.22]], mat: "dram" });
  BOX(`${id}M2`, layer, x + w * 0.12, x + w * 0.42, y + 0.03, y + 0.045, z + d * 0.12, z + d * 0.36, "pcbT"); P({ id: `${id}M2Ic`, layer, shape: "box", size: [0.09, 0.02, 0.12], pos: [0, y + 0.055, R2(z + d * 0.24)], at: [[R2(x + w * 0.18), 0, 0], [R2(x + w * 0.29), 0, 0], [R2(x + w * 0.38), 0, 0]], mat: "dram" });
  BOX(`${id}M2Au`, layer, x + w * 0.1, x + w * 0.12, y + 0.03, y + 0.05, z + d * 0.13, z + d * 0.35, "padAu");
  P({ id: `${id}Cap`, layer, shape: "box", size: [0.035, 0.02, 0.018], pos: [0, y + 0.04, 0], at: Array.from({ length: 24 }, (_, i) => [R2(x - w * 0.18 - 0.28 + (i % 12) * 0.05), 0, R2(z - d * 0.05 + (i < 12 ? -0.3 : 0.3))]), mat: "ceram" });
  P({ id: `${id}Ind`, layer, shape: "box", size: [0.11, 0.06, 0.11], pos: [0, y + 0.06, 0], at: [0, 1, 2, 3].map((i) => [R2(x + w * 0.02 + i * 0.14), 0, R2(z - d * 0.32)]), mat: "ind" });
  P({ id: `${id}Conn`, layer, shape: "box", size: [0.22, 0.05, 0.06], pos: [0, y + 0.055, 0], at: [[R2(x + w * 0.38), 0, R2(z - d * 0.38)], [R2(x - w * 0.42), 0, R2(z + d * 0.4)], [R2(x + w * 0.3), 0, R2(z - d * 0.05)]], mat: "panel2" });
  if (o.cool !== false) {   // 散熱：銅熱管從處理器上方拉到出風口風扇（cool:"fan"＝處理器上方不蓋散熱板，只留風扇與鰭片，幕 1 晶片要浮起來）
    if (o.cool !== "fan") { BOX(`${id}HsP`, layer, x - w * 0.18 - 0.24, x - w * 0.18 + 0.24, y + 0.105, y + 0.115, z - d * 0.05 - 0.24, z - d * 0.05 + 0.24, "hp");
    HXC(`${id}Hp`, layer, 0.02, x - w * 0.18, x + w * 0.38, y + 0.125, R2(z - d * 0.05 - 0.08), "hp"); HXC(`${id}Hp2`, layer, 0.02, x - w * 0.18, x + w * 0.38, y + 0.125, R2(z - d * 0.05 + 0.08), "hp"); }
    VT(`${id}Fan`, layer, 0.3, 0.27, y + 0.03, y + 0.13, "fan", { x: R2(x + w * 0.38), z: R2(z - d * 0.05) }); VC(`${id}FanHub`, layer, 0.09, y + 0.03, y + 0.13, "fan", { x: R2(x + w * 0.38), z: R2(z - d * 0.05) });
    P({ id: `${id}FanBl`, layer, shape: "box", size: [0.18, 0.08, 0.018], pos: [0, y + 0.08, 0], at: Array.from({ length: 9 }, (_, i) => { const [dx, dz] = pol(i * 40, 0.17); return [R2(x + w * 0.38 + dx), 0, R2(z - d * 0.05 + dz)]; }), rot: [0, 25, 0], mat: "fan" });
    BOX(`${id}Fin`, layer, x + w * 0.38 + 0.3, x + w * 0.38 + 0.36, y + 0.03, y + 0.13, z - d * 0.05 - 0.28, z - d * 0.05 + 0.28, "alu");
  }
  if (o.plate) { BOX(`${id}FacP`, o.plateLayer ?? layer, x - w * 0.44, x - w * 0.3, y + 0.03, y + 0.04, z + d * 0.28, z + d * 0.42, "facB"); }   // 工廠色名牌座（無字）
};
// ── 電池：扁平鋰電池組（三顆軟包單體、外包膜、標示條、紅黑線與白色接頭）──
const BATTERY = (id, layer, x, y, z, w = 2.4, d = 0.75, o = {}) => {
  BOX(`${id}Pk`, layer, x - w / 2, x + w / 2, y, y + 0.08, z - d / 2, z + d / 2, "cell");
  P({ id: `${id}Seam`, layer, shape: "box", size: [0.012, 0.005, d * 0.96], pos: [0, y + 0.082, z], at: [1, 2].map((i) => [R2(x - w / 2 + (w / 3) * i), 0, 0]), mat: "seam" });
  BOX(`${id}Lbl`, layer, x - w * 0.3, x + w * 0.05, y + 0.08, y + 0.083, z - d * 0.25, z + d * 0.15, "silk");
  P({ id: `${id}Txt`, layer, shape: "box", size: [w * 0.3, 0.003, 0.012], pos: [R2(x - w * 0.125), y + 0.085, 0], at: [0, 1, 2, 3].map((i) => [0, 0, R2(z - d * 0.2 + i * 0.08)]), mat: "dark" });
  BOX(`${id}Pcm`, layer, x + w / 2, x + w / 2 + 0.12, y, y + 0.05, z - d * 0.3, z + d * 0.3, "pcbT");
  HXC(`${id}WR`, layer, 0.014, x + w / 2 + 0.12, x + w / 2 + 0.45, y + 0.03, R2(z - 0.04), "lampR"); HXC(`${id}WB`, layer, 0.014, x + w / 2 + 0.12, x + w / 2 + 0.45, y + 0.03, R2(z + 0.04), "cableBk");
  BOX(`${id}Plug`, layer, x + w / 2 + 0.45, x + w / 2 + 0.58, y, y + 0.06, z - 0.09, z + 0.09, o.plug ?? "silk");
};
// ── 筆電（14 吋級，鋁合金機身）：底殼（腳墊、出風口、側邊連接埠）＋上蓋鍵盤面（鍵帽、觸控板、喇叭孔）＋轉軸＋螢幕上蓋（窄邊框、鏡頭、亮起的畫面）──
//   o.top：鍵盤面另一層（拆開用）；o.lit：亮螢幕另一層；o.badge：品牌貼標（橘）層；o.inner：機身內主機板層
const LAPTOP = (id, layer, x, y, z, o = {}) => {
  const W = o.W ?? 3.2, D = o.D ?? 2.2, t = o.tilt ?? 14, top = o.top ?? layer, hz = R2(z - D / 2 + 0.08), hy = R2(y + 0.23), LH = R2(D * 0.94);
  if (o.base !== false) {
    SLABH(`${id}Bot`, layer, W, D, 0.04, 0.1, x, R2(y + 0.02), z, "alu");   // 底殼：底板＋四周側牆（裡面放主機板、電池）
    P({ id: `${id}Wall`, layer, shape: "ring", size: [W, D, 0.15], r: 0.1, wall: 0.06, rot: [90, 0, 0], pos: [x, R2(y + 0.115), z], mat: "alu" });
    P({ id: `${id}Foot`, layer, shape: "box", size: [W * 0.8, 0.02, 0.08], pos: [x, R2(y - 0.005), 0], at: [[0, 0, R2(z - D / 2 + 0.22)], [0, 0, R2(z + D / 2 - 0.22)]], mat: "rubber" });
    P({ id: `${id}Vent`, layer, shape: "box", size: [0.04, 0.05, 0.012], pos: [0, R2(y + 0.11), R2(z - D / 2 - 0.002)], at: Array.from({ length: 22 }, (_, i) => [R2(x - W * 0.35 + i * W * 0.033), 0, 0]), mat: "dark" });
    P({ id: `${id}PortL`, layer, shape: "box", size: [0.012, 0.035, 0.13], pos: [R2(x - W / 2 - 0.002), R2(y + 0.11), 0], at: [[0, 0, R2(z - 0.3)], [0, 0, R2(z - 0.1)]], mat: "dark" });
    BOX(`${id}PortA`, layer, x - W / 2 - 0.004, x - W / 2 + 0.01, y + 0.08, y + 0.14, z + 0.12, z + 0.32, "dark");
    P({ id: `${id}PortR`, layer, shape: "cyl", size: [0.022, 0.02], rot: HX, pos: [R2(x + W / 2 + 0.002), R2(y + 0.11), R2(z - 0.2)], mat: "dark" });
    P({ id: `${id}Hinge`, layer, shape: "cyl", size: [0.06, 0.55], rot: HX, pos: [0, hy, hz], at: [[R2(x - W * 0.3), 0, 0], [R2(x + W * 0.3), 0, 0]], mat: "dark" });
  }
  if (o.inner) NBBOARD(`${id}Mb`, o.inner, x, R2(y + 0.04), R2(z - D * 0.18), W * 0.86, D * 0.5, { plate: o.plate, chipLayer: o.chipLayer, cool: o.cool });
  if (o.inner && o.batt !== false) BATTERY(`${id}Bt`, o.inner, R2(x - 0.2), R2(y + 0.04), R2(z + D * 0.24), W * 0.66, D * 0.32);
  if (o.deck !== false) {
    SLABH(`${id}Top`, top, W - 0.01, D - 0.01, 0.05, 0.1, x, R2(y + 0.21), z, "alu2");
    BOX(`${id}Well`, top, x - W * 0.44, x + W * 0.44, y + 0.23, y + 0.232, z - D * 0.4, z + D * 0.06, "dark");
    const kx = 14, kz = 5, sx = (W * 0.84) / kx, sz = (D * 0.42) / (kz + 1);
    P({ id: `${id}Key`, layer: top, shape: "box", size: [R2(sx * 0.82), 0.025, R2(sz * 0.8)], pos: [0, R2(y + 0.242), 0], at: GRID(kx, kz, x - W * 0.42 + sx / 2, z - D * 0.38 + sz / 2, sx, sz), mat: "key" });
    BOX(`${id}Space`, top, x - W * 0.17, x + W * 0.17, y + 0.23, y + 0.255, z - D * 0.38 + sz * 5.1, z - D * 0.38 + sz * 5.1 + sz * 0.8, "key");
    BOX(`${id}FnRow`, top, x - W * 0.42, x + W * 0.42, y + 0.23, y + 0.248, z - D * 0.4 - 0.02, z - D * 0.4 + sz * 0.5, "key");
    SLABH(`${id}Pad`, top, W * 0.36, D * 0.3, 0.006, 0.04, x, R2(y + 0.232), R2(z + D * 0.27), "pad");
    P({ id: `${id}Spk`, layer: top, shape: "cyl", size: [0.012, 0.006], rot: V, pos: [0, R2(y + 0.232), 0], at: GRID(3, 10, x - W * 0.47, z - D * 0.36, 0.05, 0.06).concat(GRID(3, 10, x + W * 0.47 - 0.1, z - D * 0.36, 0.05, 0.06)), mat: "dark" });
    P({ id: `${id}PwrB`, layer: top, shape: "box", size: [0.12, 0.02, 0.08], pos: [R2(x + W * 0.44), R2(y + 0.24), R2(z - D * 0.44)], mat: "dark" });
  }
  if (o.badge) SLABH(`${id}Badge`, o.badge, 0.5, 0.2, 0.012, 0.04, R2(x - W * 0.34), R2(y + 0.236), R2(z + D * 0.36), "brandO");   // 品牌貼標（橘，無字）
  if (o.lid !== false) {
    const lid = o.lidLayer ?? layer, [cy, cz] = tilt(hy, hz, t, LH / 2, 0);
    P({ id: `${id}Lid`, layer: lid, shape: "slab", size: [W, LH, 0.07], r: 0.1, rot: [-t, 0, 0], pos: [x, cy, cz], mat: "alu" });
    const [by, bz] = tilt(hy, hz, t, LH / 2, 0.04); P({ id: `${id}Bezel`, layer: lid, shape: "slab", size: [W - 0.04, LH - 0.04, 0.012], r: 0.08, rot: [-t, 0, 0], pos: [x, by, bz], mat: "glassDark" });
    const [sy, sz2] = tilt(hy, hz, t, LH / 2 + 0.04, 0.048); P({ id: `${id}Panel`, layer: lid, shape: "box", size: [R2(W - 0.22), R2(LH - 0.34), 0.006], rot: [-t, 0, 0], pos: [x, sy, sz2], mat: "band" });
    const [wy, wz] = tilt(hy, hz, t, LH - 0.09, 0.05); P({ id: `${id}Cam`, layer: lid, shape: "cyl", size: [0.02, 0.01], rot: [-t, 0, 0], pos: [x, wy, wz], mat: "lens" });
    if (o.lit) {   // 亮起的畫面：桌面底色＋兩個視窗＋工作列
      P({ id: `${id}Lit`, layer: o.lit, shape: "box", size: [R2(W - 0.24), R2(LH - 0.36), 0.004], rot: [-t, 0, 0], pos: [x, sy, R2(sz2 + 0.004 * Math.cos(t * D2R))], mat: "screen" });
      const win = (k, u, v, w2, h2, m) => { const [py, pz] = tilt(hy, hz, t, LH / 2 + 0.04 + v, 0.056); P({ id: `${id}Win${k}`, layer: o.lit, shape: "box", size: [w2, h2, 0.004], rot: [-t, 0, 0], pos: [R2(x + u), py, pz], mat: m }); };
      win("A", -W * 0.16, 0.12, R2(W * 0.4), R2(LH * 0.42), "ui"); win("B", W * 0.2, -0.06, R2(W * 0.3), R2(LH * 0.36), "panel"); win("T", 0, -LH / 2 + 0.3, R2(W - 0.26), 0.08, "dark");
    }
  }
};
// ── 手機（直立，背面朝鏡頭）：金屬中框（側鍵、底部 Type-C 與喇叭孔）＋玻璃背蓋（直排三鏡頭＋閃光燈的膠囊鏡頭模組，非蘋果樣式）＋正面打孔螢幕（無瀏海）
//   o.cover：背蓋層（拆開用）；o.inner：內部（主機板、處理器、遮罩罩、排線、電池、無線充電線圈）；o.badge：品牌貼標層；o.front：正面朝鏡頭（螢幕亮）
const PHONE = (id, layer, x, y, z, o = {}) => {
  const w = o.w ?? 0.76, h = o.h ?? 1.62, t = 0.08, s = o.front ? -1 : 1, cov = o.cover ?? layer, yc = R2(y + h / 2);
  SLABV(`${id}Frame`, layer, w, h, t, 0.11, x, yc, z, "alu");
  SLABV(`${id}Front`, layer, w - 0.02, h - 0.02, 0.008, 0.1, x, yc, R2(z - s * (t / 2 + 0.002)), "glassDark");
  P({ id: `${id}Punch`, layer, shape: "cyl", size: [0.022, 0.006], pos: [x, R2(y + h - 0.07), R2(z - s * (t / 2 + 0.006))], mat: "lens" });
  if (o.screenLit) SLABV(`${id}Scr`, o.screenLit, w - 0.06, h - 0.06, 0.004, 0.08, x, yc, R2(z - s * (t / 2 + 0.008)), "screen");
  P({ id: `${id}Vol`, layer, shape: "box", size: [0.014, 0.2, 0.03], pos: [R2(x + w / 2 + 0.004), R2(y + h * 0.7), z], mat: "alu2" });
  P({ id: `${id}Pwr`, layer, shape: "box", size: [0.014, 0.11, 0.03], pos: [R2(x + w / 2 + 0.004), R2(y + h * 0.52), z], mat: "alu2" });
  BOX(`${id}Usb`, layer, x - 0.05, x + 0.05, y - 0.004, y + 0.002, z - 0.016, z + 0.016, "dark");
  P({ id: `${id}SpkH`, layer, shape: "cyl", size: [0.008, 0.006], rot: V, pos: [0, R2(y - 0.002), z], at: [0, 1, 2, 3, 4].map((i) => [R2(x + 0.12 + i * 0.035), 0, 0]), mat: "dark" });
  if (o.inner) {   // 背蓋掀開後看得到的內部
    const zi = R2(z + s * (t / 2 - 0.012));
    BOX(`${id}Mid`, o.inner, x - w / 2 + 0.03, x + w / 2 - 0.03, y + 0.03, y + h - 0.03, zi - 0.006, zi, "alu2");
    BOX(`${id}Lb`, o.inner, x - w / 2 + 0.05, x + w / 2 - 0.05, y + h * 0.6, y + h - 0.06, zi, zi + 0.012 * s, "pcbT");
    BOX(`${id}Soc`, o.inner, x - 0.12, x + 0.12, y + h * 0.7, y + h * 0.82, zi + 0.012 * s, zi + 0.03 * s, "die");
    P({ id: `${id}SocB`, layer: o.inner, shape: "box", size: [0.03, 0.03, 0.01], pos: [0, 0, R2(zi + 0.015 * s)], at: Array.from({ length: 10 }, (_, i) => [R2(x - 0.15 + (i % 5) * 0.075), R2(y + h * (i < 5 ? 0.68 : 0.84)), 0]), mat: "ceram" });
    BOX(`${id}Shd`, o.inner, x + 0.14, x + w / 2 - 0.08, y + h * 0.62, y + h * 0.78, zi + 0.012 * s, zi + 0.028 * s, "steel2");
    BOX(`${id}Flex`, o.inner, x - 0.06, x + 0.06, y + h * 0.45, y + h * 0.62, zi + 0.004 * s, zi + 0.008 * s, "cof");
    BOX(`${id}Batt`, o.inner, x - w / 2 + 0.07, x + w / 2 - 0.07, y + 0.12, y + h * 0.58, zi, zi + 0.02 * s, "cell");
    BOX(`${id}BLbl`, o.inner, x - w * 0.3, x + w * 0.3, y + h * 0.3, y + h * 0.4, zi + 0.02 * s, zi + 0.022 * s, "silk");
    P({ id: `${id}Coil`, layer: o.inner, shape: "tube", size: [0.2, 0.15, 0.006], pos: [x, R2(y + h * 0.34), R2(zi + 0.026 * s)], mat: "hp" });
    P({ id: `${id}CamM`, layer: o.inner, shape: "box", size: [0.12, 0.12, 0.04], pos: [R2(x - w / 2 + 0.17), 0, R2(zi + 0.02 * s)], at: [0, 1, 2].map((i) => [0, R2(y + h - 0.16 - i * 0.15), 0]), mat: "dark" });
    if (o.plate) BOX(`${id}FacP`, o.plate, x + 0.06, x + w / 2 - 0.08, y + h * 0.84, y + h * 0.9, zi + 0.012 * s, zi + 0.02 * s, "facB");   // 工廠色名牌座（無字）
  }
  if (o.back !== false) {
    const zb = R2(z + s * (t / 2 + 0.004));
    SLABV(`${id}Back`, cov, w - 0.02, h - 0.02, 0.008, 0.1, x, yc, zb, "phBack");
    SLABV(`${id}Isl`, cov, 0.2, 0.52, 0.02, 0.1, R2(x - w / 2 + 0.17), R2(y + h - 0.33), R2(zb + s * 0.012), "glassDark");
    for (let i = 0; i < 3; i++) { const ly = R2(y + h - 0.16 - i * 0.15);
      P({ id: `${id}LensR${i}`, layer: cov, shape: "tube", size: [0.07, 0.055, 0.02], pos: [R2(x - w / 2 + 0.17), ly, R2(zb + s * 0.026)], mat: "chrome" });
      P({ id: `${id}Lens${i}`, layer: cov, shape: "cyl", size: [0.055, 0.012], pos: [R2(x - w / 2 + 0.17), ly, R2(zb + s * 0.026)], mat: "lens" }); }
    P({ id: `${id}Flash`, layer: cov, shape: "cyl", size: [0.025, 0.01], pos: [R2(x - w / 2 + 0.33), R2(y + h - 0.16), R2(zb + s * 0.006)], mat: "lampY" });
    if (o.badge) SLABV(`${id}Badge`, o.badge, 0.34, 0.13, 0.008, 0.03, x, R2(y + h * 0.3), R2(zb + s * 0.008), "brandO");
  }
};
// ── 輸送線：鋁擠型側框、深色皮帶（接縫）、兩端滾筒（含軸端）、支腳＋腳墊、馬達與減速機、急停鈕 ──
const CONVEYOR = (id, layer, x0, x1, z, hb = 2.4, wd = 2.0) => {
  BOX(`${id}Belt`, layer, x0, x1, hb - 0.08, hb, z - wd / 2, z + wd / 2, "rubber");
  P({ id: `${id}Seam`, layer, shape: "box", size: [0.03, 0.004, wd * 0.98], pos: [0, R2(hb + 0.002), z], at: Array.from({ length: Math.floor((x1 - x0) / 1.6) }, (_, i) => [R2(x0 + 0.8 + i * 1.6), 0, 0]), mat: "dark" });
  P({ id: `${id}Rail`, layer, shape: "box", size: [R2(x1 - x0 + 0.4), 0.35, 0.12], pos: [R2((x0 + x1) / 2), R2(hb - 0.12), 0], at: [[0, 0, R2(z - wd / 2 - 0.06)], [0, 0, R2(z + wd / 2 + 0.06)]], mat: "steel2" });
  P({ id: `${id}RailG`, layer, shape: "box", size: [R2(x1 - x0 + 0.4), 0.03, 0.02], pos: [R2((x0 + x1) / 2), R2(hb - 0.12), R2(z + wd / 2 + 0.125)], mat: "dark" });
  P({ id: `${id}Roll`, layer, shape: "cyl", size: [0.2, wd], pos: [0, R2(hb - 0.2), z], at: [[x0, 0, 0], [x1, 0, 0]], mat: "steel" });
  P({ id: `${id}Leg`, layer, shape: "box", size: [0.14, R2(hb - 0.3), 0.14], pos: [0, R2((hb - 0.3) / 2), 0], at: Array.from({ length: Math.floor((x1 - x0) / 5) + 1 }, (_, i) => [R2(x0 + 0.3 + i * ((x1 - x0 - 0.6) / Math.floor((x1 - x0) / 5))), 0, 0]).flatMap(([a]) => [[a, 0, R2(z - wd / 2)], [a, 0, R2(z + wd / 2)]]), mat: "steel2" });
  P({ id: `${id}LegX`, layer, shape: "box", size: [R2(x1 - x0), 0.08, 0.08], pos: [R2((x0 + x1) / 2), 0.6, 0], at: [[0, 0, R2(z - wd / 2)], [0, 0, R2(z + wd / 2)]], mat: "steel2" });
  P({ id: `${id}Pad`, layer, shape: "cyl", size: [0.14, 0.06], rot: V, pos: [0, 0.03, 0], at: Array.from({ length: Math.floor((x1 - x0) / 5) + 1 }, (_, i) => [R2(x0 + 0.3 + i * ((x1 - x0 - 0.6) / Math.floor((x1 - x0) / 5))), 0, 0]).flatMap(([a]) => [[a, 0, R2(z - wd / 2)], [a, 0, R2(z + wd / 2)]]), mat: "rubber" });
  BOX(`${id}Mot`, layer, x1 - 0.6, x1 + 0.1, hb - 0.95, hb - 0.35, z + wd / 2 + 0.15, z + wd / 2 + 0.75, "facBD"); VC(`${id}MotC`, layer, 0.22, hb - 1.0, hb - 0.3, "steel", { x: R2(x1 - 0.25), z: R2(z + wd / 2 + 0.45) });
  BOX(`${id}Box`, layer, x0 - 0.2, x0 + 0.6, hb - 1.1, hb - 0.4, z + wd / 2 + 0.15, z + wd / 2 + 0.45, "panel2"); VC(`${id}Estop`, layer, 0.1, hb - 0.4, hb - 0.32, "estop", { x: R2(x0 + 0.2), z: R2(z + wd / 2 + 0.3) });
};
// ── 立牌（白底 LOGO 原檔，不改色不變形）＋兩根立柱＋底座 ── SIGNPOST 沿用範本
// ── 機櫃伺服器托盤（AI 伺服器 4U 風格）：前面板（蜂巢進風孔、硬碟槽、把手、指示燈、掛耳螺絲）──
const TRAY = (id, layer, x, y, z, w, h, o = {}) => {
  BOX(`${id}F`, layer, x - w / 2, x + w / 2, y, y + h - 0.04, z - 0.06, z, "srv");
  const nx = 16, ny = Math.max(2, Math.round(h / 0.22));
  P({ id: `${id}Hc`, layer, shape: "cyl", size: [0.07, 0.01], pos: [0, 0, R2(z + 0.003)], at: GRID(nx, 1, x - w * 0.42, 0, (w * 0.5) / nx, 0).flatMap(([a]) => Array.from({ length: ny }, (_, j) => [a, R2(y + 0.12 + j * ((h - 0.28) / Math.max(1, ny - 1))), 0])), mat: "pocket" });
  P({ id: `${id}Bay`, layer, shape: "box", size: [0.26, R2(h * 0.6), 0.02], pos: [0, R2(y + h / 2), R2(z + 0.012)], at: [0, 1, 2, 3].map((i) => [R2(x + w * 0.16 + i * 0.32), 0, 0]), mat: "steel2" });
  P({ id: `${id}BayL`, layer, shape: "box", size: [0.04, 0.04, 0.02], pos: [0, R2(y + h * 0.78), R2(z + 0.025)], at: [0, 1, 2, 3].map((i) => [R2(x + w * 0.16 + i * 0.32), 0, 0]), mat: o.led ?? "ledG" });
  P({ id: `${id}Hd`, layer, shape: "box", size: [0.08, R2(h * 0.7), 0.1], pos: [0, R2(y + h / 2), R2(z + 0.05)], at: [[R2(x - w / 2 + 0.1), 0, 0], [R2(x + w / 2 - 0.1), 0, 0]], mat: "chrome" });
  P({ id: `${id}Scr`, layer, shape: "cyl", size: [0.035, 0.02], pos: [0, 0, R2(z + 0.01)], at: [[R2(x - w / 2 + 0.22), R2(y + 0.1), 0], [R2(x + w / 2 - 0.22), R2(y + 0.1), 0], [R2(x - w / 2 + 0.22), R2(y + h - 0.14), 0], [R2(x + w / 2 - 0.22), R2(y + h - 0.14), 0]], mat: "steel2" });
  P({ id: `${id}Pw`, layer, shape: "cyl", size: [0.045, 0.02], pos: [R2(x + w * 0.42), R2(y + h * 0.3), R2(z + 0.012)], mat: o.pw ?? "ledB" });
  BOX(`${id}Tag`, layer, x - w * 0.46, x - w * 0.36, y + h * 0.2, y + h * 0.4, z, z + 0.01, "silk");
};

// ═════ 地板 ═════
LAY("floor", [300, 2, 120, 0], true);
P({ id: "floor", layer: "floor", shape: "slab", size: [320, 0.5, 60], r: 0.2, pos: [120, -0.25, 0], mat: "floor" });
P({ id: "floorSeam", layer: "floor", shape: "slab", size: [320, 0.04, 0.1], pos: [120, 0.01, 0], at: Array.from({ length: 9 }, (_, i) => [0, 0, -20 + i * 5]), mat: "seam" });

// ═════ 站 H 展示台（幕 1）：手機（背面朝鏡頭）＋筆電；貼標掀開露出內部與工廠色名牌座 ═════
const H0 = 0, HT = 2.0;
LAY("hTable", [14, 7, H0, 0], true);
SLABH("hTop", "hTable", 13, 6.4, 0.16, 0.25, H0, R2(HT - 0.08), 0, "panel");
BOX("hTopEdge", "hTable", H0 - 6.5, H0 + 6.5, HT - 0.16, HT - 0.1, 3.18, 3.22, "band");
P({ id: "hLeg", layer: "hTable", shape: "box", size: [0.3, R2(HT - 0.16), 0.3], pos: [0, R2((HT - 0.16) / 2), 0], at: [[H0 - 6, 0, -2.8], [H0 + 6, 0, -2.8], [H0 - 6, 0, 2.8], [H0 + 6, 0, 2.8]], mat: "steel2" });
BOX("hSkirt", "hTable", H0 - 6.2, H0 + 6.2, HT - 0.6, HT - 0.16, 2.9, 3.0, "panel2");
P({ id: "hRiser", layer: "hTable", shape: "slab", size: [1.4, 1.4, 0.12], r: 0.1, rot: [90, 0, 0], pos: [H0 - 3.2, R2(HT + 0.06), 0.8], mat: "pad" });
BOX("hRiserBk", "hTable", H0 - 3.55, H0 - 2.85, HT + 0.12, HT + 1.2, 0.68, 0.72, "window");   // 透明手機架背板
BOX("hRiserLip", "hTable", H0 - 3.6, H0 - 2.8, HT + 0.12, HT + 0.2, 0.96, 1.0, "window");
LAY("hPhone", [1, 2, H0 - 3.2, 0.9]); LAY("hPhCover", [1, 2, H0 - 3.2, 1.0]); LAY("hPhIn", [1, 2, H0 - 3.2, 0.85]); LAY("hPhBadge", [0.4, 0.2, H0 - 3.2, 1.05]); LAY("hPhFac", [0.3, 0.2, H0 - 3.1, 0.9]);
PHONE("hPh", "hPhone", H0 - 3.2, R2(HT + 0.13), 0.88, { cover: "hPhCover", inner: "hPhIn", badge: "hPhBadge", plate: "hPhFac" });
LAY("hLap", [3.4, 2.4, H0 + 1.8, 0]); LAY("hLapTop", [3.4, 2.4, H0 + 1.8, 0.1]); LAY("hLapIn", [3, 2, H0 + 1.8, -0.1]); LAY("hLapBadge", [0.5, 0.2, H0 + 0.7, 0.8]); LAY("hLapFac", [0.4, 0.2, H0 + 0.8, 0.3]); LAY("hLapLit", [3, 2, H0 + 1.8, -1]); LAY("hChip", [0.5, 0.5, H0 + 1.3, -0.4]);
LAPTOP("hLp", "hLap", H0 + 1.8, HT, 0.2, { top: "hLapTop", inner: "hLapIn", badge: "hLapBadge", lit: "hLapLit", plate: true, chipLayer: "hChip", cool: "fan" });
for (const p of parts) if (p.id.startsWith("hLpMbFacP")) p.layer = "hLapFac";
P({ id: "hTag", layer: "hTable", shape: "box", size: [0.9, 0.02, 0.4], pos: [H0 + 4.8, R2(HT + 0.01), 2.2], mat: "silk" });   // 展示卡座（無字）
BOX("hTagStand", "hTable", H0 + 4.4, H0 + 5.2, HT, HT + 0.5, 1.95, 2.0, "window");

// ═════ 站 S 系統工作台（幕 2）：灰色工作台＋洞洞板工具牆＋招牌「系統廠」；主機板、晶片、電池、上蓋依序落下組成筆電、螢幕亮起 ═════
const SX = 40, ST = 2.4;
LAY("sBench", [14, 7, SX, 0], true);
BOX("sTop", "sBench", SX - 7, SX + 7, ST - 0.2, ST, -3.2, 3.2, "panel2");
BOX("sMat", "sBench", SX - 4.5, SX + 4.5, ST, ST + 0.02, -2.4, 2.6, "pcbC" in materials ? "pcb" : "rubber");
P({ id: "sMatGrid", layer: "sBench", shape: "box", size: [9, 0.004, 0.02], pos: [SX, ST + 0.022, 0], at: Array.from({ length: 9 }, (_, i) => [0, 0, R2(-2.2 + i * 0.6)]), mat: "seam" });
P({ id: "sLeg", layer: "sBench", shape: "box", size: [0.3, ST - 0.2, 0.3], pos: [0, R2((ST - 0.2) / 2), 0], at: [[SX - 6.6, 0, -2.9], [SX + 6.6, 0, -2.9], [SX - 6.6, 0, 2.9], [SX + 6.6, 0, 2.9]], mat: "steel2" });
BOX("sShelf", "sBench", SX - 6.6, SX + 6.6, 0.6, 0.7, -2.9, 2.9, "steel2");
P({ id: "sBin", layer: "sBench", shape: "box", size: [1.1, 0.6, 1.4], pos: [0, 1.0, -1.0], at: [SX - 5, SX - 3.6, SX - 2.2, SX + 2.2, SX + 3.6, SX + 5].map((x) => [x, 0, 0]), mat: "facB" });
BOX("sPeg", "sBench", SX - 7, SX + 7, ST, ST + 4.6, -3.3, -3.2, "panel");
P({ id: "sPegH", layer: "sBench", shape: "cyl", size: [0.04, 0.01], pos: [0, 0, -3.19], at: GRID(28, 9, SX - 6.75, 0, 0.5, 0).flatMap(([a]) => Array.from({ length: 9 }, (_, j) => [a, R2(ST + 0.3 + j * 0.5), 0])), mat: "dark" });
P({ id: "sTool", layer: "sBench", shape: "box", size: [0.12, 1.1, 0.08], pos: [0, R2(ST + 2.6), -3.12], at: [SX - 6.2, SX - 5.8, SX - 5.4, SX + 5.4, SX + 5.8, SX + 6.2].map((x) => [x, 0, 0]), mat: "facB" });
P({ id: "sToolT", layer: "sBench", shape: "box", size: [0.05, 0.6, 0.05], pos: [0, R2(ST + 1.8), -3.12], at: [SX - 6.2, SX - 5.8, SX - 5.4, SX + 5.4, SX + 5.8, SX + 6.2].map((x) => [x, 0, 0]), mat: "steel" });
VC("sLampP", "sBench", 0.06, ST, ST + 2.6, "steel2", { x: SX + 4.6, z: -2.0 }); BOX("sLampA", "sBench", SX + 3.2, SX + 4.7, ST + 2.55, ST + 2.65, -2.05, -1.95, "steel2"); BOX("sLampH", "sBench", SX + 2.6, SX + 3.8, ST + 2.35, ST + 2.55, -2.3, -1.6, "panel"); BOX("sLampL", "sBench", SX + 2.7, SX + 3.7, ST + 2.33, ST + 2.35, -2.25, -1.65, "ffu");
LAY("sSign", [6, 1.5, SX, -3], true); BOX("sSignBg", "sSign", SX - 3.1, SX + 3.1, ST + 3.0, ST + 4.4, -3.18, -3.1, "band"); PLATE("sSignS", "sSign", "sign-sys", 5.6, SX, R2(ST + 3.7), -3.09);
P({ id: "sSignScr", layer: "sSign", shape: "cyl", size: [0.06, 0.03], pos: [0, 0, -3.08], at: [[SX - 2.95, ST + 3.15, 0], [SX + 2.95, ST + 3.15, 0], [SX - 2.95, ST + 4.25, 0], [SX + 2.95, ST + 4.25, 0]], mat: "steel" });
LAY("sCaseB", [3.4, 2.4, SX, 0]);
LAPTOP("sLb", "sCaseB", SX, ST + 0.02, 0.2, { deck: false, lid: false });
LAY("sPcb", [3, 1.2, SX, -0.2]); LAY("sChip", [0.5, 0.5, SX - 0.5, -0.2]); LAY("sBat", [2.2, 0.8, SX - 0.2, 0.7]); LAY("sDeck", [3.4, 2.4, SX, 0.3]); LAY("sLid", [3.4, 2, SX, -1]); LAY("sLit", [3, 2, SX, -1]);
NBBOARD("sMb", "sPcb", SX, R2(ST + 0.06), R2(0.2 - 2.2 * 0.18), 3.2 * 0.86, 2.2 * 0.5, { chipLayer: "sChip" });
BATTERY("sBt", "sBat", R2(SX - 0.2), R2(ST + 0.06), R2(0.2 + 2.2 * 0.24), 3.2 * 0.66, 2.2 * 0.32);
LAPTOP("sLd", "sDeck", SX, ST + 0.02, 0.2, { base: false, lid: false });
LAPTOP("sLl", "sLid", SX, ST + 0.02, 0.2, { base: false, deck: false, lit: "sLit" });

// ═════ 站 K 麵包店（幕 3、4 前半、5 前半）：木桌、層爐（玻璃門、爐內發光、旋鈕）、吐司與圓麵包、配方卡（藍＝工廠寫／橘＝品牌寫）、藍圖紙、龍門寫字臂（工廠藍）、品牌筆架（橘）、門面＋品牌招牌（橘、無字）═════
const KX = 80, KT = 2.6;
LAY("kShop", [16, 10, KX, -3], true);
BOX("kWall", "kShop", KX - 8.5, KX + 8.5, 0, 9, -6.6, -6.4, "panel");
P({ id: "kTile", layer: "kShop", shape: "box", size: [17, 0.03, 0.02], pos: [KX, 0, -6.39], at: Array.from({ length: 10 }, (_, i) => [0, R2(0.6 + i * 0.4), 0]), mat: "panel2" });
BOX("kDoorF", "kShop", KX - 6.6, KX - 3.4, 0, 5.4, -6.4, -6.2, "woodD"); BOX("kDoor", "kShop", KX - 6.3, KX - 3.7, 0, 5.1, -6.25, -6.2, "window");
BOX("kDoorH", "kShop", KX - 4.1, KX - 3.95, 2.2, 3.0, -6.2, -6.1, "chrome");
BOX("kLintel", "kShop", KX - 7.0, KX - 3.0, 5.4, 5.8, -6.4, -6.0, "woodD");
P({ id: "kHook", layer: "kShop", shape: "box", size: [0.12, 0.5, 0.12], pos: [0, 6.05, -6.1], at: [[KX - 6.2, 0, 0], [KX - 3.8, 0, 0]], mat: "steel" });
BOX("kCounter", "kShop", KX + 1, KX + 8, 0, 2.2, -6.2, -3.8, "woodD"); BOX("kCounterT", "kShop", KX + 0.9, KX + 8.1, 2.2, 2.35, -6.3, -3.7, "panel2");
P({ id: "kShelf", layer: "kShop", shape: "box", size: [5, 0.1, 1.2], pos: [KX + 4.5, 0, -5.8], at: [[0, 6.2, 0], [0, 7.4, 0]], mat: "woodD" });
P({ id: "kJar", layer: "kShop", shape: "cyl", size: [0.35, 0.8], rot: V, pos: [0, 6.65, -5.8], at: [KX + 2.7, KX + 3.7, KX + 4.7, KX + 5.7].map((x) => [x, 0, 0]), mat: "window" });
P({ id: "kFlourS", layer: "kShop", shape: "cyl", size: [0.45, 1.2], rot: V, pos: [0, 0.6, 2.0], at: [[KX - 7.4, 0, 0], [KX - 6.4, 0, 0.6]], mat: "flour" });
LAY("kOven", [5, 4, KX + 4.5, -5], true);
BOX("kOvB", "kOven", KX + 2, KX + 7, 2.35, 6.0, -6.1, -4.0, "steel2"); BOX("kOvTop", "kOven", KX + 1.9, KX + 7.1, 6.0, 6.2, -6.2, -3.9, "steel");
BOX("kOvDoor", "kOven", KX + 2.3, KX + 5.8, 2.7, 4.6, -4.0, -3.92, "steel"); BOX("kOvWin", "kOven", KX + 2.6, KX + 5.5, 3.0, 4.3, -3.92, -3.9, "window");
BOX("kOvIn", "kOven", KX + 2.65, KX + 5.45, 3.05, 4.25, -4.3, -4.0, "ovenIn"); P({ id: "kOvRack", layer: "kOven", shape: "box", size: [2.8, 0.03, 0.03], pos: [KX + 4.05, 3.3, -4.1], mat: "steel" });
HXC("kOvHdl", "kOven", 0.06, KX + 2.6, KX + 5.5, 4.75, -3.8, "chrome");
BOX("kOvPnl", "kOven", KX + 6.0, KX + 6.9, 2.7, 5.8, -4.0, -3.95, "panel"); P({ id: "kOvKnob", layer: "kOven", shape: "cyl", size: [0.15, 0.1], pos: [KX + 6.45, 0, -3.9], at: [[0, 3.2, 0], [0, 3.8, 0], [0, 4.4, 0]], mat: "dark" });
BOX("kOvDisp", "kOven", KX + 6.15, KX + 6.75, 5.0, 5.4, -3.95, -3.92, "screen"); BOX("kOvVent", "kOven", KX + 2.3, KX + 5.8, 5.2, 5.7, -3.99, -3.95, "dark");
P({ id: "kOvSlit", layer: "kOven", shape: "box", size: [3.4, 0.04, 0.02], pos: [KX + 4.05, 0, -3.94], at: [0, 1, 2, 3].map((i) => [0, R2(5.28 + i * 0.12), 0]), mat: "steel2" });
LAY("kTable", [12, 5, KX, 0], true);
BOX("kTop", "kTable", KX - 6, KX + 6, KT - 0.25, KT, -2.6, 2.6, "wood");
P({ id: "kPlank", layer: "kTable", shape: "box", size: [12, 0.005, 0.03], pos: [KX, R2(KT + 0.002), 0], at: [-1.6, -0.5, 0.6, 1.7].map((z) => [0, 0, z]), mat: "woodD" });
P({ id: "kLegT", layer: "kTable", shape: "box", size: [0.4, KT - 0.25, 0.4], pos: [0, R2((KT - 0.25) / 2), 0], at: [[KX - 5.6, 0, -2.2], [KX + 5.6, 0, -2.2], [KX - 5.6, 0, 2.2], [KX + 5.6, 0, 2.2]], mat: "woodD" });
BOX("kLow", "kTable", KX - 5.6, KX + 5.6, 0.6, 0.7, -2.2, 2.2, "woodD");
P({ id: "kBowl", layer: "kTable", shape: "tube", size: [0.6, 0.52, 0.5], rot: V, pos: [KX - 5.0, R2(KT + 0.25), -1.6], mat: "steel2" }); VC("kBowlB", "kTable", 0.45, KT, KT + 0.06, "steel2", { x: KX - 5.0, z: -1.6 });
P({ id: "kPin", layer: "kTable", shape: "cyl", size: [0.12, 1.6], rot: HX, pos: [KX - 3.4, R2(KT + 0.12), 2.0], mat: "wood" }); P({ id: "kPinH", layer: "kTable", shape: "cyl", size: [0.07, 0.4], rot: HX, pos: [0, R2(KT + 0.12), 2.0], at: [[KX - 4.4, 0, 0], [KX - 2.4, 0, 0]], mat: "woodD" });
// 麵包：烤盤＋吐司（方底圓頂、側面裂紋）＋四個圓麵包（割紋）
const BREAD = (id, layer, x, y, z) => {
  BOX(`${id}Tray`, layer, x - 1.8, x + 1.8, y, y + 0.05, z - 1.0, z + 1.0, "steel2"); P({ id: `${id}Rim`, layer, shape: "box", size: [3.6, 0.1, 0.04], pos: [x, R2(y + 0.07), 0], at: [[0, 0, R2(z - 1.0)], [0, 0, R2(z + 1.0)]], mat: "steel2" });
  BOX(`${id}Loaf`, layer, x - 1.6, x - 0.2, y + 0.05, y + 0.6, z - 0.45, z + 0.45, "crust");
  P({ id: `${id}LoafT`, layer, shape: "cyl", size: [0.48, 1.4], rot: HX, scale: [1, 0.55, 1], pos: [R2(x - 0.9), R2(y + 0.6), z], mat: "crust" });
  P({ id: `${id}LoafS`, layer, shape: "box", size: [1.3, 0.03, 0.06], pos: [R2(x - 0.9), R2(y + 0.865), z], mat: "crumb" });
  P({ id: `${id}Roll`, layer, shape: "sphere", size: [0.36], scale: [1, 0.62, 1], pos: [0, R2(y + 0.24), 0], at: [[x + 0.45, 0, z - 0.45], [x + 1.25, 0, z - 0.45], [x + 0.45, 0, z + 0.45], [x + 1.25, 0, z + 0.45]], mat: "crust" });
  P({ id: `${id}Cut`, layer, shape: "box", size: [0.42, 0.03, 0.05], pos: [0, R2(y + 0.47), 0], at: [[x + 0.45, 0, z - 0.45], [x + 1.25, 0, z - 0.45], [x + 0.45, 0, z + 0.45], [x + 1.25, 0, z + 0.45]], mat: "crumb" });
};
LAY("kBread", [4, 2, KX + 3.6, 1.0]); BREAD("kBr", "kBread", KX + 3.6, KT, 1.0);
LAY("kBread2", [4, 2, KX + 3.6, 1.0]); BREAD("kBr2", "kBread2", KX + 3.6, KT, 1.0);
// 配方卡：立在木座上的卡片，頂端色條（藍＝工廠寫、橘＝品牌寫）、表頭、格線配料欄、手寫字跡
const RECIPE = (id, layer, x, y, z, mat, flat = false) => {
  if (!flat) {
    BOX(`${id}Base`, layer, x - 0.9, x + 0.9, y, y + 0.2, z - 0.3, z + 0.3, "woodD"); BOX(`${id}Slot`, layer, x - 0.85, x + 0.85, y + 0.2, y + 0.22, z - 0.05, z + 0.05, "dark");
    BOX(`${id}Card`, layer, x - 0.8, x + 0.8, y + 0.2, y + 2.4, z - 0.02, z + 0.02, "card"); BOX(`${id}Band`, layer, x - 0.8, x + 0.8, y + 2.05, y + 2.4, z + 0.02, z + 0.035, mat);
    P({ id: `${id}Row`, layer, shape: "box", size: [1.4, 0.02, 0.01], pos: [x, 0, R2(z + 0.026)], at: Array.from({ length: 7 }, (_, i) => [0, R2(y + 0.45 + i * 0.22), 0]), mat: "seam" });
    BOX(`${id}Col`, layer, x - 0.21, x - 0.19, y + 0.4, y + 1.85, z + 0.02, z + 0.03, "seam");
    P({ id: `${id}Ink`, layer, shape: "box", size: [0.35, 0.05, 0.01], pos: [0, 0, R2(z + 0.028)], at: Array.from({ length: 6 }, (_, i) => [R2(x - 0.5), R2(y + 0.56 + i * 0.22), 0]).concat(Array.from({ length: 6 }, (_, i) => [R2(x + 0.25), R2(y + 0.56 + i * 0.22), 0])), mat: mat === "brandO" ? "brandOD" : "facBD" });
  } else {
    BOX(`${id}Card`, layer, x - 1.0, x + 1.0, y, y + 0.02, z - 0.7, z + 0.7, "card"); BOX(`${id}Band`, layer, x - 1.0, x + 1.0, y + 0.02, y + 0.03, z - 0.7, z - 0.45, mat);
    P({ id: `${id}Row`, layer, shape: "box", size: [1.8, 0.006, 0.015], pos: [x, R2(y + 0.024), 0], at: Array.from({ length: 5 }, (_, i) => [0, 0, R2(z - 0.3 + i * 0.22)]), mat: "seam" });
  }
};
LAY("kRecO", [2, 2.5, KX + 1.2, 0.2]); RECIPE("kRo", "kRecO", KX + 1.2, KT, 0.2, "brandO");
LAY("kRecB", [2, 1.4, KX - 0.6, -0.4]); RECIPE("kRb", "kRecB", KX - 0.6, KT, -0.4, "facB", true);
for (let i = 0; i < 4; i++) { LAY(`kInk${i}`, [1.6, 0.2, KX - 0.6, -0.3 + i * 0.22]); BOX(`kInk${i}L`, `kInk${i}`, KX - 1.4, KX - 0.2 + (i % 2) * 0.3, KT + 0.026, KT + 0.034, -0.32 + i * 0.22, -0.26 + i * 0.22, "facBD"); }
// 藍圖紙（平放、兩端微捲）：筆電線框（上蓋＋鍵盤＋觸控板）、尺寸線、圖框標題欄
LAY("kBp", [3.4, 2.2, KX - 2.6, 0.4]);
const BPX = KX - 2.6, BPZ = 0.4;
BOX("kBpP", "kBp", BPX - 1.7, BPX + 1.7, KT, KT + 0.015, BPZ - 1.1, BPZ + 1.1, "bpPaper");
P({ id: "kBpCurl", layer: "kBp", shape: "cyl", size: [0.07, 2.2], pos: [0, R2(KT + 0.07), BPZ], at: [[BPX - 1.72, 0, 0], [BPX + 1.72, 0, 0]], mat: "bpPaper" });
OUTLINE("kBpL1", "kBp", BPX - 1.1, BPX + 0.9, BPZ - 0.75, BPZ - 0.05, KT + 0.02, 0.02, "lineW"); OUTLINE("kBpL2", "kBp", BPX - 1.1, BPX + 0.9, BPZ + 0.02, BPZ + 0.72, KT + 0.02, 0.02, "lineW");
OUTLINE("kBpL3", "kBp", BPX - 0.95, BPX + 0.75, BPZ - 0.62, BPZ - 0.18, KT + 0.02, 0.012, "lineW"); OUTLINE("kBpL4", "kBp", BPX - 0.4, BPX + 0.2, BPZ + 0.42, BPZ + 0.64, KT + 0.02, 0.012, "lineW");
P({ id: "kBpKey", layer: "kBp", shape: "box", size: [0.1, 0.004, 0.08], pos: [0, R2(KT + 0.02), 0], at: GRID(12, 3, BPX - 0.95, BPZ + 0.1, 0.15, 0.1), mat: "lineW" });
OUTLINE("kBpTb", "kBp", BPX + 1.05, BPX + 1.6, BPZ + 0.5, BPZ + 1.0, KT + 0.02, 0.012, "lineW");
P({ id: "kBpDim", layer: "kBp", shape: "box", size: [2.0, 0.004, 0.01], pos: [R2(BPX - 0.1), R2(KT + 0.02), R2(BPZ - 0.92)], mat: "lineW" });
LAY("kEq", [0.6, 0.4, KX - 0.7, 0.4]);
P({ id: "kEqBar", layer: "kEq", shape: "box", size: [0.6, 0.1, 0.1], pos: [KX - 0.7, 0, 0.4], at: [[0, R2(KT + 1.2), 0], [0, R2(KT + 0.95), 0]], mat: "glowO" });
// 龍門寫字臂（工廠藍）：兩根立柱、橫樑、滑座、筆頭
LAY("kArmF", [4, 3, KX - 0.6, -0.4]);
P({ id: "kArmPost", layer: "kArmF", shape: "box", size: [0.25, 2.0, 0.25], pos: [0, R2(KT + 1.0), -0.4], at: [[KX - 2.1, 0, 0], [KX + 0.9, 0, 0]], mat: "facB" });
P({ id: "kArmFoot", layer: "kArmF", shape: "box", size: [0.6, 0.1, 0.6], pos: [0, R2(KT + 0.05), -0.4], at: [[KX - 2.1, 0, 0], [KX + 0.9, 0, 0]], mat: "facBD" });
BOX("kArmBeam", "kArmF", KX - 2.25, KX + 1.05, KT + 2.0, KT + 2.3, -0.55, -0.25, "facB"); BOX("kArmRail", "kArmF", KX - 2.0, KX + 0.8, KT + 2.05, KT + 2.12, -0.24, -0.2, "steel");
P({ id: "kArmZr", layer: "kRecB", shape: "box", size: [0.3, 0.06, 2.4], pos: [0, R2(KT + 0.03), -0.3], at: [[KX - 2.1, 0, 0], [KX + 0.9, 0, 0]], mat: "steel" });   // 龍門前後移動的導軌（固定在桌上）
VC("kArmMot", "kArmF", 0.18, KT + 2.3, KT + 2.7, "dark", { x: KX + 0.9, z: -0.4 });
LAY("kArmC", [0.6, 1.2, KX - 1.4, -0.4]);
BOX("kArmCar", "kArmC", KX - 1.65, KX - 1.15, KT + 1.75, KT + 2.25, -0.2, 0.15, "facBD");
VC("kArmPen", "kArmC", 0.05, KT + 0.05, KT + 1.75, "steel2", { x: KX - 1.4, z: -0.02 }); VC("kArmTip", "kArmC", 0.025, KT + 0.03, KT + 0.1, "dark", { x: KX - 1.4, z: -0.02 });
VC("kArmClamp", "kArmC", 0.09, KT + 1.3, KT + 1.6, "facBD", { x: KX - 1.4, z: -0.02 });
// 品牌筆架（橘，代表品牌自己寫配方；不放人偶）
LAY("kPen", [0.8, 1.6, KX + 2.4, 0.2]);
VT("kPenCup", "kPen", 0.3, 0.25, KT, KT + 0.8, "brandO", { x: KX + 2.5, z: 0.4 }); VC("kPenCupB", "kPen", 0.29, KT, KT + 0.05, "brandOD", { x: KX + 2.5, z: 0.4 });
P({ id: "kPenS", layer: "kPen", shape: "cyl", size: [0.04, 1.2], rot: V, pos: [0, R2(KT + 0.9), 0], at: [[KX + 2.43, 0, 0.35], [KX + 2.56, 0, 0.42], [KX + 2.5, 0, 0.5]], mat: "brandOD" });
// 品牌招牌（橘色木牌、無字）掛在門楣的兩個掛鉤
LAY("kSign", [3, 1.4, KX - 5, -6]);
BOX("kSignB", "kSign", KX - 6.6, KX - 3.4, 6.3, 7.5, -6.25, -6.05, "brandO"); BOX("kSignE", "kSign", KX - 6.45, KX - 3.55, 6.45, 7.35, -6.05, -6.02, "brandOD");
P({ id: "kSignCh", layer: "kSign", shape: "cyl", size: [0.025, 0.42], rot: V, pos: [0, 6.05, -6.1], at: [[KX - 6.2, 0, 0], [KX - 3.8, 0, 0]], mat: "steel" });
P({ id: "kSignNail", layer: "kSign", shape: "cyl", size: [0.05, 0.03], pos: [0, 7.35, -6.02], at: [[KX - 6.2, 0, 0], [KX - 3.8, 0, 0]], mat: "steel" });

// ═════ 站 L 筆電組裝線（幕 4 後半）：橘色需求單→藍色設計圖→組裝（主機板→電池→鍵盤面）→成品貼橘色品牌標；廣達、仁寶 LOGO 立牌 ═════
const LX = 120, LB = 2.4;
LAY("lLine", [24, 3, LX, 0], true); CONVEYOR("lCv", "lLine", LX - 11, LX + 11, 0, LB, 2.4);
P({ id: "lJig", layer: "lLine", shape: "box", size: [3.8, 0.06, 2.6], pos: [0, R2(LB + 0.03), 0], at: [[LX - 1.5, 0, 0], [LX + 4.5, 0, 0]], mat: "facBD" });
P({ id: "lLamp", layer: "lLine", shape: "box", size: [0.12, 4.0, 0.12], pos: [0, 2.0, -1.8], at: [[LX - 9, 0, 0], [LX - 4.5, 0, 0], [LX + 1.5, 0, 0], [LX + 7.5, 0, 0]], mat: "steel2" });
P({ id: "lLampT", layer: "lLine", shape: "box", size: [0.5, 0.25, 0.5], pos: [0, 4.1, -1.8], at: [[LX - 9, 0, 0], [LX - 4.5, 0, 0], [LX + 1.5, 0, 0], [LX + 7.5, 0, 0]], mat: "facB" });
P({ id: "lLampG", layer: "lLine", shape: "box", size: [0.52, 0.12, 0.52], pos: [0, 3.9, -1.8], at: [[LX - 9, 0, 0], [LX - 4.5, 0, 0], [LX + 1.5, 0, 0], [LX + 7.5, 0, 0]], mat: "ledG" });
LAY("lReq", [1.6, 1.2, LX - 9, 0.2]);
BOX("lReqClip", "lReq", LX - 9.8, LX - 8.2, LB, LB + 0.06, -0.5, 0.9, "woodD"); BOX("lReqP", "lReq", LX - 9.7, LX - 8.3, LB + 0.06, LB + 0.08, -0.35, 0.8, "card");
BOX("lReqBand", "lReq", LX - 9.7, LX - 8.3, LB + 0.08, LB + 0.09, -0.35, -0.12, "brandO"); BOX("lReqClp", "lReq", LX - 9.3, LX - 8.7, LB + 0.06, LB + 0.16, -0.5, -0.35, "steel");
P({ id: "lReqChk", layer: "lReq", shape: "box", size: [0.12, 0.01, 0.12], pos: [R2(LX - 9.5), R2(LB + 0.09), 0], at: [0, 1, 2, 3].map((i) => [0, 0, R2(0.0 + i * 0.2)]), mat: "brandO" });
P({ id: "lReqLn", layer: "lReq", shape: "box", size: [0.85, 0.01, 0.04], pos: [R2(LX - 8.85), R2(LB + 0.09), 0], at: [0, 1, 2, 3].map((i) => [0, 0, R2(0.0 + i * 0.2)]), mat: "seam" });
LAY("lBp", [3, 2.4, LX - 4.5, -1.6]);
P({ id: "lEasL", layer: "lBp", shape: "box", size: [0.1, 4.6, 0.1], pos: [0, 2.3, -2.0], at: [[LX - 6.0, 0, 0], [LX - 3.0, 0, 0]], mat: "steel2" });
BOX("lBpP", "lBp", LX - 6.0, LX - 3.0, 2.6, 4.6, -1.93, -1.9, "bpPaper");
VOUT("lBpA", "lBp", LX - 5.6, LX - 3.4, 3.0, 4.3, -1.89, 0.025, "lineW"); VOUT("lBpB", "lBp", LX - 5.3, LX - 3.7, 3.25, 4.05, -1.89, 0.015, "lineW");
P({ id: "lBpK", layer: "lBp", shape: "box", size: [0.12, 0.08, 0.005], pos: [0, 0, -1.888], at: GRID(10, 1, LX - 5.4, 0, 0.18, 0).flatMap(([a]) => [[a, 2.82, 0], [a, 2.7, 0]]), mat: "lineW" });
LAY("lAsm1", [3, 1.2, LX - 1.5, -0.2]); LAY("lAsmB", [3.4, 2.4, LX - 1.5, 0]); LAY("lAsm2", [2.2, 0.8, LX - 1.5, 0.6]); LAY("lAsm3", [3.4, 2.4, LX - 1.5, 0.2]);
LAPTOP("lAb", "lAsmB", LX - 1.5, LB + 0.06, 0.2, { deck: false, lid: false });
NBBOARD("lAm", "lAsm1", LX - 1.5, R2(LB + 0.1), R2(0.2 - 2.2 * 0.18), 3.2 * 0.86, 2.2 * 0.5, {});
BATTERY("lAt", "lAsm2", R2(LX - 1.7), R2(LB + 0.1), R2(0.2 + 2.2 * 0.24), 3.2 * 0.66, 2.2 * 0.32);
LAPTOP("lAd", "lAsm3", LX - 1.5, LB + 0.06, 0.2, { base: false });
LAY("lLap", [3.4, 2.4, LX + 4.5, 0]); LAY("lBadge", [0.5, 0.2, LX + 3.4, 0.9]); LAY("lLit", [3, 2, LX + 4.5, -1]);
LAPTOP("lLp", "lLap", LX + 4.5, LB + 0.06, 0.2, { badge: "lBadge", lit: "lLit" });
LAY("lSignQ", [4.4, 3, LX - 3, -4]); SIGNPOST("lSQ", "lSignQ", "sign-quanta", LX - 3.2, -4.2, 6.2, 4.6);
LAY("lSignC", [4.4, 3, LX + 3.4, -4]); SIGNPOST("lSC", "lSignC", "sign-compal", LX + 3.4, -4.2, 6.2, 4.6);

// ═════ 站 M 手機組裝線（幕 5 後半）：橘色品牌設計圖→主機板→螢幕→背蓋→裝箱；鴻海 LOGO 立牌 ═════
const MX = 160, MB = 2.4;
LAY("mLine", [24, 3, MX, 0], true); CONVEYOR("mCv", "mLine", MX - 7, MX + 7, 0, MB, 2.0);
P({ id: "mLamp", layer: "mLine", shape: "box", size: [0.12, 4.0, 0.12], pos: [0, 2.0, -1.6], at: [[MX - 4, 0, 0], [MX - 1.5, 0, 0], [MX + 1, 0, 0], [MX + 2.25, 0, 0]], mat: "steel2" });
P({ id: "mLampT", layer: "mLine", shape: "box", size: [0.5, 0.25, 0.5], pos: [0, 4.1, -1.6], at: [[MX - 4, 0, 0], [MX - 1.5, 0, 0], [MX + 1, 0, 0], [MX + 2.25, 0, 0]], mat: "facB" });
P({ id: "mLampG", layer: "mLine", shape: "box", size: [0.52, 0.12, 0.52], pos: [0, 3.9, -1.6], at: [[MX - 4, 0, 0], [MX - 1.5, 0, 0], [MX + 1, 0, 0], [MX + 2.25, 0, 0]], mat: "ledG" });
P({ id: "mJig", layer: "mLine", shape: "box", size: [1.4, 0.05, 2.0], pos: [0, R2(MB + 0.025), 0], at: [[MX - 2.75, 0, 0], [MX - 0.25, 0, 0], [MX + 2.25, 0, 0]], mat: "facBD" });
LAY("mBp", [2.4, 3, MX - 5.6, -1.5]);
P({ id: "mEasL", layer: "mBp", shape: "box", size: [0.1, 4.6, 0.1], pos: [0, 2.3, -1.6], at: [[MX - 6.8, 0, 0], [MX - 4.4, 0, 0]], mat: "steel2" });
BOX("mBpP", "mBp", MX - 6.8, MX - 4.4, 2.4, 4.7, -1.53, -1.5, "card"); BOX("mBpBand", "mBp", MX - 6.8, MX - 4.4, 4.4, 4.7, -1.5, -1.49, "brandO");
P({ id: "mBpPh", layer: "mBp", shape: "ring", size: [0.8, 1.7, 0.01], r: 0.14, wall: 0.035, pos: [MX - 6.0, 3.45, -1.49], mat: "brandOD" });
P({ id: "mBpPh2", layer: "mBp", shape: "ring", size: [0.8, 1.7, 0.01], r: 0.14, wall: 0.035, pos: [MX - 5.1, 3.45, -1.49], mat: "brandOD" });
P({ id: "mBpCam", layer: "mBp", shape: "ring", size: [0.18, 0.5, 0.01], r: 0.09, wall: 0.025, pos: [MX - 5.35, 3.95, -1.485], mat: "brandOD" });
P({ id: "mBpDim", layer: "mBp", shape: "box", size: [0.02, 1.7, 0.01], pos: [MX - 6.55, 3.45, -1.49], mat: "brandOD" });
LAY("mBoard", [1.2, 0.6, MX - 2.75, 0]);
const PB = (id, layer, x, y, z) => {   // 手機主機板（平放）：L 形多層板、處理器、記憶體疊層、遮罩罩、排線接頭、鏡頭模組座
  BOX(`${id}P`, layer, x - 0.35, x + 0.35, y, y + 0.03, z - 0.5, z + 0.5, "pcbT");
  CHIP(`${id}Soc`, layer, x - 0.08, y + 0.03, z - 0.15, 0.26, 0.26, { lid: 0.85, lt: 0.04, t: 0.02, nb: 6, lmat: "die", caps: false });
  BOX(`${id}Shd`, layer, x - 0.3, x + 0.3, y + 0.03, y + 0.06, z + 0.12, z + 0.42, "steel2");
  P({ id: `${id}Con`, layer, shape: "box", size: [0.12, 0.03, 0.06], pos: [0, R2(y + 0.045), 0], at: [[x + 0.2, 0, z - 0.35], [x + 0.2, 0, z - 0.1], [x - 0.25, 0, z + 0.05]], mat: "dark" });
  P({ id: `${id}Cm`, layer, shape: "box", size: [0.14, 0.1, 0.14], pos: [0, R2(y + 0.08), 0], at: [[x + 0.18, 0, z - 0.45], [x + 0.18, 0, z - 0.25]], mat: "dark" });
  P({ id: `${id}Cap`, layer, shape: "box", size: [0.03, 0.015, 0.015], pos: [0, R2(y + 0.038), 0], at: Array.from({ length: 16 }, () => [R2(x - 0.3 + rnd() * 0.5), 0, R2(z - 0.45 + rnd() * 0.5)]), mat: "ceram" });
};
PB("mPb", "mBoard", MX - 2.75, MB + 0.05, 0);
LAY("mScreen", [1, 1.8, MX - 0.25, 0]);   // 螢幕總成平放（玻璃面朝上、排線在下方一側）
SLABH("mScrG", "mScreen", 0.78, 1.64, 0.02, 0.1, MX - 0.25, MB + 0.06, 0, "glassDark"); SLABH("mScrL", "mScreen", 0.72, 1.58, 0.004, 0.09, MX - 0.25, MB + 0.072, 0, "screen");
P({ id: "mScrPh", layer: "mScreen", shape: "cyl", size: [0.02, 0.006], rot: V, pos: [MX - 0.25, MB + 0.076, -0.74], mat: "lens" }); BOX("mScrFx", "mScreen", MX - 0.17, MX - 0.05, MB + 0.05, MB + 0.056, 0.8, 1.0, "cof");
LAY("mBack", [1, 1.8, MX + 2.25, 0]);
SLABH("mBkG", "mBack", 0.78, 1.64, 0.03, 0.1, MX + 2.25, MB + 0.065, 0, "phBack"); SLABH("mBkI", "mBack", 0.2, 0.52, 0.02, 0.1, MX + 2.25 - 0.22, MB + 0.09, -0.48, "glassDark");
P({ id: "mBkL", layer: "mBack", shape: "cyl", size: [0.055, 0.02], rot: V, pos: [R2(MX + 2.25 - 0.22), R2(MB + 0.1), 0], at: [-0.63, -0.48, -0.33].map((z) => [0, 0, z]), mat: "lens" });
P({ id: "mBkR", layer: "mBack", shape: "tube", size: [0.07, 0.055, 0.02], rot: V, pos: [R2(MX + 2.25 - 0.22), R2(MB + 0.105), 0], at: [-0.63, -0.48, -0.33].map((z) => [0, 0, z]), mat: "chrome" });
LAY("mBox", [1.6, 1.2, MX + 4.85, 0]);
BOX("mBoxB", "mBox", MX + 3.95, MX + 5.75, MB, MB + 0.9, -0.7, 0.7, "box"); BOX("mBoxT", "mBox", MX + 4.8, MX + 4.9, MB + 0.9, MB + 0.92, -0.72, 0.72, "tape");
BOX("mBoxS", "mBox", MX + 3.95, MX + 5.75, MB + 0.4, MB + 0.5, 0.7, 0.72, "tape"); BOX("mBoxLbl", "mBox", MX + 4.15, MX + 4.75, MB + 0.55, MB + 0.8, 0.7, 0.715, "card");
P({ id: "mBoxBc", layer: "mBox", shape: "box", size: [0.02, 0.18, 0.004], pos: [0, R2(MB + 0.67), 0.718], at: Array.from({ length: 10 }, (_, i) => [R2(MX + 4.155 + i * 0.05), 0, 0]), mat: "dark" });
LAY("mSignF", [5, 2, MX, -3.4]); SIGNPOST("mSF", "mSignF", "sign-foxconn", MX, -3.4, 5.4, 5.0);

// ═════ 站 O 自有品牌小店（幕 6）：同一家店畫圖、烤、掛自家招牌，全用同一種橘 ═════
const OX = 200, OT = 2.6;
LAY("oShop", [16, 10, OX, -3], true);
BOX("oWall", "oShop", OX - 8, OX + 8, 0, 8.5, -5.6, -5.4, "panel");
BOX("oAwn", "oShop", OX - 8, OX + 8, 7.0, 7.2, -5.4, -3.6, "brandO");
P({ id: "oAwnS", layer: "oShop", shape: "box", size: [0.8, 0.05, 1.82], pos: [0, 7.21, -4.5], at: Array.from({ length: 10 }, (_, i) => [R2(OX - 7.2 + i * 1.6), 0, 0]), mat: "card" });
BOX("oDoorF", "oShop", OX - 1.6, OX + 1.6, 0, 5.2, -5.4, -5.2, "woodD"); BOX("oDoor", "oShop", OX - 1.3, OX + 1.3, 0, 4.9, -5.25, -5.2, "window");
P({ id: "oHook", layer: "oShop", shape: "box", size: [0.12, 0.5, 0.12], pos: [0, 5.85, -5.1], at: [[OX - 1.2, 0, 0], [OX + 1.2, 0, 0]], mat: "steel" });
BOX("oLintel", "oShop", OX - 2.0, OX + 2.0, 5.2, 5.6, -5.4, -5.0, "woodD");
LAY("oDesk", [4, 3, OX - 5, 0]);   // 畫圖桌（橘）＋設計圖（橘線）＋筆
BOX("oDeskT", "oDesk", OX - 7, OX - 3, OT - 0.15, OT, -1.4, 1.4, "brandO");
P({ id: "oDeskL", layer: "oDesk", shape: "box", size: [0.25, OT - 0.15, 0.25], pos: [0, R2((OT - 0.15) / 2), 0], at: [[OX - 6.8, 0, -1.2], [OX - 3.2, 0, -1.2], [OX - 6.8, 0, 1.2], [OX - 3.2, 0, 1.2]], mat: "brandOD" });
BOX("oPaper", "oDesk", OX - 6.4, OX - 3.6, OT, OT + 0.015, -1.0, 1.0, "card");
OUTLINE("oPl1", "oDesk", OX - 6.0, OX - 4.0, -0.7, 0.0, OT + 0.02, 0.025, "brandOD"); OUTLINE("oPl2", "oDesk", OX - 6.0, OX - 4.0, 0.08, 0.7, OT + 0.02, 0.025, "brandOD");
P({ id: "oPlK", layer: "oDesk", shape: "box", size: [0.1, 0.004, 0.08], pos: [0, R2(OT + 0.02), 0], at: GRID(10, 3, OX - 5.8, 0.2, 0.18, 0.12), mat: "brandOD" });
P({ id: "oPen", layer: "oDesk", shape: "cyl", size: [0.05, 1.1], rot: [0, 30, 0], pos: [OX - 3.9, R2(OT + 0.06), 0.7], mat: "brandOD" });
LAY("oOven", [4, 4, OX + 4.5, -2.5]);
BOX("oOvStand", "oOven", OX + 2.2, OX + 6.8, 0, 2.4, -3.8, -1.4, "brandOD");
BOX("oOvB", "oOven", OX + 2.2, OX + 6.8, 2.4, 5.6, -3.8, -1.4, "steel2"); BOX("oOvDoor", "oOven", OX + 2.5, OX + 5.6, 2.8, 4.6, -1.4, -1.32, "steel");
BOX("oOvWin", "oOven", OX + 2.8, OX + 5.3, 3.1, 4.3, -1.32, -1.3, "window"); BOX("oOvIn", "oOven", OX + 2.85, OX + 5.25, 3.15, 4.25, -1.7, -1.4, "ovenIn");
HXC("oOvHdl", "oOven", 0.06, OX + 2.8, OX + 5.3, 4.75, -1.2, "chrome"); BOX("oOvPnl", "oOven", OX + 5.8, OX + 6.6, 2.8, 5.4, -1.4, -1.35, "panel");
P({ id: "oOvKnob", layer: "oOven", shape: "cyl", size: [0.15, 0.1], pos: [OX + 6.2, 0, -1.3], at: [[0, 3.3, 0], [0, 3.9, 0], [0, 4.5, 0]], mat: "dark" });
LAY("oBread", [4, 2, OX + 0.5, 1], true); BOX("oCnt", "oBread", OX - 2.2, OX + 3.2, 0, OT - 0.15, -0.2, 2.2, "brandOD"); BOX("oCntT", "oBread", OX - 2.3, OX + 3.3, OT - 0.15, OT, -0.3, 2.3, "wood");
LAY("oLoaf", [4, 2, OX + 0.5, 1]); BREAD("oBr", "oLoaf", OX + 0.5, OT, 1.0);
LAY("oSign", [3, 1.4, OX, -5]);
BOX("oSignB", "oSign", OX - 1.6, OX + 1.6, 6.1, 7.3 - 0.4, -5.25, -5.05, "brandO"); BOX("oSignE", "oSign", OX - 1.45, OX + 1.45, 6.25, 6.75, -5.05, -5.02, "brandOD");
P({ id: "oSignCh", layer: "oSign", shape: "cyl", size: [0.025, 0.3], rot: V, pos: [0, 6.25, -5.1], at: [[OX - 1.2, 0, 0], [OX + 1.2, 0, 0]], mat: "steel" });

// ═════ 站 R 機櫃（幕 7、8）：42U 風格 AI 伺服器機櫃（立柱孔位、托盤×8、交換器、電源層、側面線束、背面液冷分歧管、PDU）、棧板與油壓拖板車 ═════
const RX = 240, RW = 6, RD = 6, RB = 1.0, RH = 20;
LAY("rRack", [8, 8, RX, 0]);
P({ id: "rPost", layer: "rRack", shape: "box", size: [0.35, RH, 0.35], pos: [0, R2(RB + RH / 2), 0], at: [[RX - RW / 2, 0, RD / 2], [RX + RW / 2, 0, RD / 2], [RX - RW / 2, 0, -RD / 2], [RX + RW / 2, 0, -RD / 2]], mat: "rackM" });
P({ id: "rRailH", layer: "rRack", shape: "box", size: [0.06, 0.06, 0.02], pos: [0, 0, R2(RD / 2 + 0.18)], at: Array.from({ length: 60 }, (_, i) => [[RX - RW / 2 + 0.1, R2(RB + 0.3 + i * 0.32), 0], [RX + RW / 2 - 0.1, R2(RB + 0.3 + i * 0.32), 0]]).flat(), mat: "dark" });
P({ id: "rFrame", layer: "rRack", shape: "box", size: [RW + 0.35, 0.4, RD + 0.35], pos: [RX, 0, 0], at: [[0, R2(RB + 0.2), 0], [0, R2(RB + RH - 0.2), 0]], mat: "rackM" });
BOX("rSide", "rRack", RX - RW / 2 - 0.2, RX - RW / 2 - 0.14, RB + 0.4, RB + RH - 0.4, -RD / 2, RD / 2, "rackM");
P({ id: "rSideV", layer: "rRack", shape: "box", size: [0.02, 0.18, 0.5], pos: [R2(RX - RW / 2 - 0.21), 0, 0], at: Array.from({ length: 48 }, (_, i) => [0, R2(RB + 1 + (i % 24) * 0.75), R2(i < 24 ? -1.5 : 1.5)]), mat: "pocket" });
P({ id: "rTopFan", layer: "rRack", shape: "tube", size: [0.6, 0.5, 0.05], rot: V, pos: [0, R2(RB + RH + 0.03), 0], at: [[RX - 1.5, 0, -1], [RX + 1.5, 0, -1]], mat: "dark" });
P({ id: "rCaster", layer: "rRack", shape: "cyl", size: [0.2, 0.15], rot: HX, pos: [0, R2(RB - 0.25), 0], at: [[RX - RW / 2 + 0.3, 0, RD / 2 - 0.3], [RX + RW / 2 - 0.3, 0, RD / 2 - 0.3], [RX - RW / 2 + 0.3, 0, -RD / 2 + 0.3], [RX + RW / 2 - 0.3, 0, -RD / 2 + 0.3]], mat: "rubber" });
P({ id: "rCasterF", layer: "rRack", shape: "box", size: [0.3, 0.12, 0.3], pos: [0, R2(RB - 0.06), 0], at: [[RX - RW / 2 + 0.3, 0, RD / 2 - 0.3], [RX + RW / 2 - 0.3, 0, RD / 2 - 0.3], [RX - RW / 2 + 0.3, 0, -RD / 2 + 0.3], [RX + RW / 2 - 0.3, 0, -RD / 2 + 0.3]], mat: "steel" });
// 托盤：上方交換器 1U×2、AI 伺服器 4U×8、底部電源層
LAY("rTrays", [6, 18, RX, 3]);
const RZ = R2(RD / 2 + 0.1), TW = RW - 0.5;
for (let i = 0; i < 2; i++) { const y = R2(RB + RH - 1.0 - i * 0.55);
  BOX(`rSw${i}`, "rTrays", RX - TW / 2, RX + TW / 2, y, y + 0.5, RZ - 0.06, RZ, "srv");
  P({ id: `rSwP${i}`, layer: "rTrays", shape: "box", size: [0.12, 0.1, 0.02], pos: [0, R2(y + 0.25), R2(RZ + 0.01)], at: Array.from({ length: 24 }, (_, k) => [R2(RX - TW / 2 + 0.4 + k * 0.2), 0, 0]), mat: "pocket" });
  P({ id: `rSwL${i}`, layer: "rTrays", shape: "box", size: [0.04, 0.04, 0.02], pos: [0, R2(y + 0.4), R2(RZ + 0.012)], at: Array.from({ length: 24 }, (_, k) => [R2(RX - TW / 2 + 0.4 + k * 0.2), 0, 0]), mat: "ledG" }); }
for (let i = 0; i < 8; i++) TRAY(`rT${i}`, "rTrays", RX, R2(RB + 2.2 + i * 1.95), RZ, TW, 1.9);
BOX("rPsu", "rTrays", RX - TW / 2, RX + TW / 2, RB + 0.45, RB + 2.1, RZ - 0.06, RZ, "srv");
P({ id: "rPsuU", layer: "rTrays", shape: "box", size: [0.8, 1.4, 0.03], pos: [0, R2(RB + 1.27), R2(RZ + 0.01)], at: Array.from({ length: 6 }, (_, k) => [R2(RX - TW / 2 + 0.55 + k * 0.9), 0, 0]), mat: "steel2" });
P({ id: "rPsuF", layer: "rTrays", shape: "tube", size: [0.25, 0.2, 0.02], pos: [0, R2(RB + 1.55), R2(RZ + 0.03)], at: Array.from({ length: 6 }, (_, k) => [R2(RX - TW / 2 + 0.55 + k * 0.9), 0, 0]), mat: "dark" });
P({ id: "rPsuL", layer: "rTrays", shape: "box", size: [0.06, 0.06, 0.02], pos: [0, R2(RB + 0.8), R2(RZ + 0.03)], at: Array.from({ length: 6 }, (_, k) => [R2(RX - TW / 2 + 0.55 + k * 0.9), 0, 0]), mat: "ledG" });
// 右側線束（理線架＋束線帶）與背面液冷分歧管（紅＝回水、藍＝供水）、PDU
LAY("rCable", [1.5, 18, RX + RW / 2 + 0.5, 0]);
BOX("rMgr", "rCable", RX + RW / 2 + 0.18, RX + RW / 2 + 0.3, RB + 0.5, RB + RH - 0.5, RD / 2 - 0.9, RD / 2 + 0.1, "rackM");
P({ id: "rMgrF", layer: "rCable", shape: "box", size: [0.25, 0.08, 0.9], pos: [R2(RX + RW / 2 + 0.38), 0, R2(RD / 2 - 0.4)], at: Array.from({ length: 18 }, (_, i) => [0, R2(RB + 1 + i * 1.05), 0]), mat: "rackM" });
for (const [k, dz, m] of [[0, -0.15, "cableBk"], [1, 0.05, "cableY"], [2, -0.35, "cableBk"], [3, 0.25, "facB"]]) VC(`rBun${k}`, "rCable", 0.07, RB + 0.8, RB + RH - 0.8, m, { x: R2(RX + RW / 2 + 0.55 + (k % 2) * 0.12), z: R2(RD / 2 - 0.4 + dz) });
P({ id: "rTie", layer: "rCable", shape: "tube", size: [0.36, 0.3, 0.06], rot: V, pos: [R2(RX + RW / 2 + 0.6), 0, R2(RD / 2 - 0.45)], at: Array.from({ length: 10 }, (_, i) => [0, R2(RB + 1.5 + i * 1.9), 0]), mat: "dark" });
VC("rManR", "rCable", 0.16, RB + 0.6, RB + RH - 0.6, "manR", { x: R2(RX + RW / 2 - 0.6), z: R2(-RD / 2 - 0.25) }); VC("rManB", "rCable", 0.16, RB + 0.6, RB + RH - 0.6, "manB", { x: R2(RX + RW / 2 - 1.1), z: R2(-RD / 2 - 0.25) });
P({ id: "rManQ", layer: "rCable", shape: "box", size: [0.14, 0.14, 0.4], pos: [0, 0, R2(-RD / 2 - 0.05)], at: Array.from({ length: 8 }, (_, i) => [[R2(RX + RW / 2 - 0.6), R2(RB + 3 + i * 1.95), 0], [R2(RX + RW / 2 - 1.1), R2(RB + 3 + i * 1.95), 0]]).flat(), mat: "steel" });
BOX("rPdu", "rCable", RX - RW / 2 + 0.3, RX - RW / 2 + 0.6, RB + 1, RB + RH - 1, -RD / 2 - 0.3, -RD / 2 - 0.1, "dark");
// 棧板（木）＋油壓拖板車（工廠藍）
LAY("rPal", [8, 1, RX, 0]);
BOX("rPalT", "rPal", RX - 4, RX + 4, RB - 0.12, RB - 0.0, -RD / 2 - 0.4, RD / 2 + 0.4, "pal");
P({ id: "rPalS", layer: "rPal", shape: "box", size: [0.03, 0.005, RD + 0.8], pos: [0, R2(RB + 0.003), 0], at: Array.from({ length: 9 }, (_, i) => [R2(RX - 3.6 + i * 0.9), 0, 0]), mat: "woodD" });
P({ id: "rPalB", layer: "rPal", shape: "box", size: [0.9, R2(RB - 0.12), 0.9], pos: [0, R2((RB - 0.12) / 2), 0], at: [-3.4, 0, 3.4].flatMap((dx) => [-2.9, 0, 2.9].map((dz) => [R2(RX + dx), 0, dz])), mat: "pal" });
P({ id: "rPalR", layer: "rPal", shape: "box", size: [8, 0.12, 0.9], pos: [RX, 0.06, 0], at: [[0, 0, -2.9], [0, 0, 2.9]], mat: "pal" });
LAY("rJack", [9, 3, RX + 1, 0]);
P({ id: "rJkFork", layer: "rJack", shape: "box", size: [8.0, 0.25, 0.7], pos: [R2(RX + 0.2), 0.4, 0], at: [[0, 0, -1.4], [0, 0, 1.4]], mat: "jack" });
BOX("rJkBody", "rJack", RX + 4.2, RX + 5.3, 0.25, 1.7, -1.9, 1.9, "jack"); VC("rJkPump", "rJack", 0.25, 1.7, 2.6, "steel", { x: RX + 4.75, z: 0 });
VC("rJkHdl", "rJack", 0.07, 2.4, 5.6, "dark", { x: RX + 4.85, z: 0 }); ZC("rJkGrip", "rJack", 0.09, -0.6, 0.6, RX + 4.85, 5.6, "rubber"); BOX("rJkLever", "rJack", RX + 4.8, RX + 4.9, 5.0, 5.3, 0.06, 0.3, "steel");
P({ id: "rJkWh", layer: "rJack", shape: "cyl", size: [0.35, 0.3], pos: [R2(RX + 4.75), 0.35, 0], at: [[0, 0, -1.1], [0, 0, 1.1]], mat: "rubber" });
P({ id: "rJkRoll", layer: "rJack", shape: "cyl", size: [0.15, 0.4], pos: [R2(RX - 3.4), 0.17, 0], at: [[0, 0, -1.4], [0, 0, 1.4]], mat: "rubber" });
// 設計圖（藍底白線）：從上方飄下、落在機櫃左邊的看板架上（櫃面是托盤面板，貼不上去）
const EZX = RX - 8.2;
LAY("rEasel", [5, 12, EZX, 0.5]);
P({ id: "rEzLeg", layer: "rEasel", shape: "box", size: [0.2, 12.5, 0.2], pos: [0, 6.25, 0.6], at: [[EZX - 2.4, 0, 0], [EZX + 2.4, 0, 0]], mat: "steel2" });
P({ id: "rEzFoot", layer: "rEasel", shape: "box", size: [0.5, 0.12, 2.4], pos: [0, 0.06, 0.6], at: [[EZX - 2.4, 0, 0], [EZX + 2.4, 0, 0]], mat: "dark" });
BOX("rEzBoard", "rEasel", EZX - 2.6, EZX + 2.6, 5.0, 12.4, 0.62, 0.72, "panel"); BOX("rEzLedge", "rEasel", EZX - 2.6, EZX + 2.6, 4.8, 5.0, 0.62, 1.0, "steel2");
P({ id: "rEzClip", layer: "rEasel", shape: "box", size: [0.5, 0.3, 0.12], pos: [0, 12.2, 0.8], at: [[EZX - 1.5, 0, 0], [EZX + 1.5, 0, 0]], mat: "dark" });
LAY("rBp", [4.4, 7, EZX, 1]);
BOX("rBpP", "rBp", EZX - 2.2, EZX + 2.2, 5.0, 12.0, 0.72, 0.75, "bpPaper");
VOUT("rBpR", "rBp", EZX - 1.0, EZX + 1.0, 5.6, 11.4, 0.76, 0.05, "lineW");
P({ id: "rBpU", layer: "rBp", shape: "box", size: [1.7, 0.03, 0.01], pos: [EZX, 0, 0.76], at: Array.from({ length: 12 }, (_, i) => [0, R2(6.0 + i * 0.45), 0]), mat: "lineW" });
P({ id: "rBpN", layer: "rBp", shape: "box", size: [0.6, 0.03, 0.01], pos: [R2(EZX + 1.6), 0, 0.76], at: Array.from({ length: 6 }, (_, i) => [0, R2(6.0 + i * 0.9), 0]), mat: "lineW" });
VOUT("rBpT", "rBp", EZX + 1.15, EZX + 2.05, 5.2, 6.0, 0.76, 0.03, "lineW");

// ═════ 動作 ═════
actions.hLitGlow = { type: "pulse", parts: ["hLpLit"], color: "screen", glow: 0.5, freq: 0.01, halo: 0.2, steady: true };
actions.hChipGlow = { type: "pulse", parts: ["hLpMbCpuLid"], color: "powC", glow: 1.4, freq: 1.2, halo: 0.6 };
actions.sLitGlow = { type: "pulse", parts: ["sLlLit"], color: "screen", glow: 0.5, freq: 0.01, halo: 0.3, steady: true };
actions.kOvenGlow = { type: "pulse", parts: ["kOvIn"], color: "heaterC", glow: 1.2, freq: 0.6, halo: 0.5 };
actions.kEqGlow = { type: "pulse", parts: ["kEqBar"], color: "brandO", glow: 1.0, freq: 1.0, halo: 0.4 };
actions.oOvenGlow = { type: "pulse", parts: ["oOvIn"], color: "heaterC", glow: 1.2, freq: 0.6, halo: 0.5 };
actions.lBelt = { type: "flow", _說明: "輸送帶往右走（示意）", layer: "lLine", path: [[LX - 10.5, LB + 0.02, 1.0], [LX + 10.5, LB + 0.02, 1.0]], n: 10, size: 0.12, shape: "arrow", rate: 0.3, color: "powC", track: false, free: true };
actions.mBelt = { type: "flow", _說明: "輸送帶往右走（示意）", layer: "mLine", path: [[MX - 6.6, MB + 0.02, 0.8], [MX + 6.6, MB + 0.02, 0.8]], n: 10, size: 0.12, shape: "arrow", rate: 0.3, color: "powC", track: false, free: true };
actions.lRoll = { type: "rotate", parts: ["lCvRoll"], axis: [0, 0, 1], rps: 0.5 };
actions.mRoll = { type: "rotate", parts: ["mCvRoll"], axis: [0, 0, 1], rps: 0.5 };
actions.lLitGlow = { type: "pulse", parts: ["lLpLit"], color: "screen", glow: 0.5, freq: 0.01, halo: 0.2, steady: true };
actions.rLed = { type: "pulse", parts: Array.from({ length: 8 }, (_, i) => `rT${i}BayL`).concat(["rSwL0", "rSwL1", "rPsuL"]), color: "okC2", glow: 1.2, freq: 0.8, halo: 0.4 };
actions.rPw = { type: "pulse", parts: Array.from({ length: 8 }, (_, i) => `rT${i}Pw`), color: "bpC", glow: 1.4, freq: 0.01, halo: 0.5, steady: true };
actions.rLedSlow = { type: "pulse", parts: Array.from({ length: 8 }, (_, i) => `rT${i}BayL`), color: "okC2", glow: 1.4, freq: 0.35, halo: 0.6 };

// 標註點
Object.assign(anchors, {
  hPhBadge: A("hPhBadge", [H0 - 3.2, HT + 0.62, 0.94], -100, -100), hLapBadge: A("hLapBadge", [H0 + 0.71, HT + 0.18, 1.0], 100, -100), hPhIn: A("hPhIn", [H0 - 3.2, HT + 1.2, 0.92], -100, -100), hLapIn: A("hLapIn", [H0 + 1.2, HT + 0.1, -0.2], 100, -100),
  sChip: A("sChip", [SX - 0.55, ST + 0.15, -0.25], -100, -100), sPcb: A("sPcb", [SX + 0.8, ST + 0.08, -0.25], 100, -100), sBat: A("sBat", [SX - 0.5, ST + 0.12, 0.73], -100, 100), sDeck: A("sDeck", [SX + 1.2, ST + 0.2, 0.6], 100, 100),
  kRecB: A("kRecB", [KX - 0.6, KT + 0.05, -0.4], -100, -100), kSign: A("kSign", [KX - 5, 6.9, -6.0], 100, -100), kRecO: A("kRecO", [KX + 1.2, KT + 2.3, 0.22], 100, -100), kBp: A("kBp", [KX - 2.6, KT + 0.05, 0.4], -100, -100),
  lReq: A("lReq", [LX - 9, LB + 0.1, 0.2], -100, -100), lBp: A("lBp", [LX - 4.5, 3.6, -1.88], 100, -100),
  mBp: A("mBp", [MX - 5.6, 3.5, -1.48], -100, -100), mBoard: A("mBoard", [MX - 2.75, MB + 0.1, 0], 100, -100),
  rBp: A("rBp", [EZX, 9.0, 0.76], -100, -100), rPal: A("rPal", [RX + 3, RB - 0.06, RD / 2 + 0.4], 100, 100), rTrays: A("rTrays", [RX, RB + 12, RZ], 100, -100),
});

const model = {
  name: "示意 系統廠總覽：展示台（手機、筆電）、系統工作台、麵包店、筆電組裝線、手機組裝線、自有品牌小店、AI 伺服器機櫃",
  unit: "示意", size: { w: 40, h: 18, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 60, elev: 24, y: 3 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { H0, SX, KX, LX, MX, OX, RX, HT, ST, KT, LB, MB, OT, RB, RH },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
