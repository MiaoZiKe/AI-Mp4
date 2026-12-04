// node videos/tech-system-l10/gen-model.mjs → 寫 videos/tech-system-l10/model.json（S-04：由 tech-system-l6 複製；新增 SRV2U、站 B 工廠測試區、站 Q 新房子、站 R 推車；站 M 記憶體與硬碟抽取盒獨立成層）
// 2026/12/04 tech-system-refdesign（系統廠系列第 2 集：參考設計）。寫法照 tech-upstream/gen-model.mjs（共用材質、BOX／VC／CHIP 等積木函式照抄）。
// 站點（x 相隔 60，換幕硬切；鏡頭一律從 +z 往 -z 看，yaw 不轉）：
//   R 機房一櫃（x 0；1 單位≈10 cm）：整座機櫃（4 台 8U 八顆繪圖晶片伺服器、交換器、背面線材、配電條）＋後方一排灰櫃；藍圖紙捲軸浮在機櫃前
//   T 連鎖店面（x 60；1 單位≈30 cm）：毛坯店面、牆面公版店面圖、地板發亮虛線框、牆面接口、三件設備（冷藏櫃、收銀台、烤箱）推入；左右各一間小店、大店
//   M 模組化參考設計（x 120；1 單位≈2 cm）：2U 機殼（蓋板掀開）、主機板、繪圖晶片×4／處理器／網路晶片虛線格、走線與接口座、模組選配、後方縮圖牆
//   H 八顆繪圖晶片主板（x 180；1 單位≈2 cm）：基板 2×4 八顆模組＋散熱片、中央四顆交換晶片、高速通道走線；外圍機殼框、電源供應器、風扇牆
//   V 兩台示意伺服器（x 240；1 單位≈10 cm）：左 10U、右 8U，透明上蓋可見內部八顆晶片主板；機身不印任何品牌字樣
//   L 機櫃第一層（x 300）：機櫃剖面、最下層機殼底盤＋電源模組＋風扇牆（虛線輪廓→實體）、上層暗掉
//   K 整套廚房（x 360）：空店面、不鏽鋼整套廚房設備推車送入、牆面裝潢板與天花管線、水電接上
//   外觀照 Andy 12-04「越像越好」：走線、銲墊、過孔、錫球、散熱鰭片、風扇格、硬碟抽取盒、把手、線材；LOGO 只在 2D 公司卡，3D 機身不印字。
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
// 8U／10U 八顆繪圖晶片伺服器（正面朝 +z）：機身、前框、上排風扇格、下排硬碟抽取盒（把手＋燈）、通風孔、左右掛耳（把手、手轉螺絲、電源鈕燈）、側面導軌、
// 背面電源供應器與線；glass＝上蓋透明，看得見內部縮小版八顆晶片主板。回傳 { leds, fans }
const SERVER = (id, layer, cx, y0, zf, w, h, d, o = {}) => {
  const x0 = cx - w / 2, x1 = cx + w / 2, y1 = y0 + h, zb = zf - d, ear = Math.min(0.28, w * 0.06);
  BOX(`${id}Bot`, layer, x0, x1, y0, y0 + 0.06, zb, zf - 0.05, "rack");
  BOX(`${id}SideL`, layer, x0, x0 + 0.05, y0, y1, zb, zf - 0.05, "rack"); BOX(`${id}SideR`, layer, x1 - 0.05, x1, y0, y1, zb, zf - 0.05, "rack");
  BOX(`${id}Back`, layer, x0, x1, y0, y1, zb, zb + 0.05, "rack");
  BOX(`${id}Top`, layer, x0, x1, y1 - 0.05, y1, zb, zf - 0.05, o.glass ? "window" : "rack");
  if (!o.glass) P({ id: `${id}TopSeam`, layer, shape: "box", size: [w * 0.98, 0.012, 0.03], pos: [cx, R2(y1 + 0.006), 0], at: [0.25, 0.5, 0.75].map((u) => [0, 0, R2(zb + d * u)]), mat: "seam" });
  // 側面導軌（滑軌）＋鉚釘
  P({ id: `${id}Rail`, layer, shape: "box", size: [0.06, h * 0.16, d * 0.92], pos: [0, R2(y0 + h * 0.5), R2(zf - d / 2)], at: [[R2(x0 - 0.03), 0, 0], [R2(x1 + 0.03), 0, 0]], mat: "steel2" });
  P({ id: `${id}Rivet`, layer, shape: "cyl", size: [0.035, 0.03], rot: HX, pos: [0, R2(y0 + h * 0.5), 0], at: [-0.07, 0.07].flatMap((dx) => [0.15, 0.4, 0.65, 0.9].map((u) => [R2(dx < 0 ? x0 - 0.065 : x1 + 0.065), 0, R2(zf - d * u)])), mat: "steel" });
  // 前框與掛耳
  BOX(`${id}FrT`, layer, x0, x1, y1 - 0.08, y1, zf - 0.05, zf, "bezel"); BOX(`${id}FrB`, layer, x0, x1, y0, y0 + 0.06, zf - 0.05, zf, "bezel");
  BOX(`${id}EarL`, layer, x0 - ear, x0 + 0.04, y0, y1, zf - 0.06, zf + 0.02, "steel2"); BOX(`${id}EarR`, layer, x1 - 0.04, x1 + ear, y0, y1, zf - 0.06, zf + 0.02, "steel2");
  P({ id: `${id}Hdl`, layer, shape: "box", size: [ear * 0.35, h * 0.32, 0.12], pos: [0, R2(y0 + h * 0.5), R2(zf + 0.08)], at: [[R2(x0 - ear * 0.5), 0, 0], [R2(x1 + ear * 0.5), 0, 0]], mat: "dark" });
  P({ id: `${id}Thumb`, layer, shape: "cyl", size: [ear * 0.22, 0.08], pos: [0, 0, R2(zf + 0.05)], at: [[R2(x0 - ear * 0.5), R2(y0 + h * 0.1), 0], [R2(x1 + ear * 0.5), R2(y0 + h * 0.1), 0], [R2(x0 - ear * 0.5), R2(y1 - h * 0.1), 0], [R2(x1 + ear * 0.5), R2(y1 - h * 0.1), 0]], mat: "chrome" });
  const leds = [`${id}Pwr`, `${id}DLed`];
  P({ id: `${id}Pwr`, layer, shape: "cyl", size: [ear * 0.18, 0.04], pos: [R2(x1 + ear * 0.5), R2(y1 - h * 0.22), R2(zf + 0.04)], mat: "ledB" });
  // 上排風扇格（2 排）
  const fw = (w - 0.2) / (o.fanCols ?? 5), fanS = Math.min(fw * 0.94, h * 0.27), fanRows = o.fanRows ?? 2, fz = R2(zf - 0.02);
  const fy0 = y1 - 0.12 - fanS * fanRows;
  BOX(`${id}FanBay`, layer, x0 + 0.05, x1 - 0.05, fy0 - 0.04, y1 - 0.08, zf - 0.08, zf - 0.04, "pocket");
  const fans = [];
  for (let r = 0; r < fanRows; r++) for (let c = 0; c < (o.fanCols ?? 5); c++)
    fans.push(...FAN(`${id}F${r}${c}`, layer, R2(x0 + 0.1 + fw * (c + 0.5)), R2(fy0 + fanS * (r + 0.5)), fz, R2(fanS * 0.96)));
  // 通風孔帶
  const vy = fy0 - 0.2;
  P({ id: `${id}Vent`, layer, shape: "box", size: [0.12, 0.05, 0.02], pos: [0, R2(vy), R2(zf + 0.005)], at: Array.from({ length: Math.floor((w - 0.3) / 0.18) * 2 }, (_, i) => [R2(x0 + 0.2 + (i >> 1) * 0.18), (i & 1) * 0.1, 0]), mat: "pocket" });
  BOX(`${id}VentP`, layer, x0 + 0.05, x1 - 0.05, vy - 0.12, vy + 0.18, zf - 0.03, zf, "bezel");
  // 下排硬碟抽取盒
  const nb = o.bays ?? 8, bw = (w - 0.2) / nb, by0 = y0 + 0.1, bh = Math.max(0.3, vy - 0.18 - by0);
  BOX(`${id}BayP`, layer, x0 + 0.05, x1 - 0.05, by0 - 0.04, by0 + bh + 0.04, zf - 0.04, zf - 0.01, "pocket");
  P({ id: `${id}Bay`, layer, shape: "box", size: [R2(bw * 0.9), R2(bh), 0.06], pos: [0, R2(by0 + bh / 2), R2(zf + 0.01)], at: Array.from({ length: nb }, (_, i) => [R2(x0 + 0.1 + bw * (i + 0.5)), 0, 0]), mat: "bezel" });
  P({ id: `${id}BayH`, layer, shape: "box", size: [R2(bw * 0.6), R2(bh * 0.14), 0.06], pos: [0, R2(by0 + bh * 0.2), R2(zf + 0.06)], at: Array.from({ length: nb }, (_, i) => [R2(x0 + 0.1 + bw * (i + 0.5)), 0, 0]), mat: "steel2" });
  P({ id: `${id}BayV`, layer, shape: "box", size: [R2(bw * 0.06), R2(bh * 0.5), 0.02], pos: [0, R2(by0 + bh * 0.62), R2(zf + 0.05)], at: Array.from({ length: nb * 3 }, (_, i) => [R2(x0 + 0.1 + bw * ((i / 3 | 0) + 0.3 + (i % 3) * 0.2)), 0, 0]), mat: "pocket" });
  P({ id: `${id}DLed`, layer, shape: "box", size: [R2(bw * 0.12), R2(bh * 0.08), 0.03], pos: [0, R2(by0 + bh * 0.9), R2(zf + 0.05)], at: Array.from({ length: nb }, (_, i) => [R2(x0 + 0.1 + bw * (i + 0.82)), 0, 0]), mat: "okLamp" });
  // 背面：電源供應器、背板接口、線材
  const np = o.psu ?? 6, pw = (w - 0.4) / np;
  P({ id: `${id}Psu`, layer, shape: "box", size: [R2(pw * 0.9), R2(h * 0.12), 0.06], pos: [0, R2(y0 + h * 0.1), R2(zb - 0.03)], at: Array.from({ length: np }, (_, i) => [R2(x0 + 0.2 + pw * (i + 0.5)), 0, 0]), mat: "dark" });
  P({ id: `${id}PsuL`, layer, shape: "box", size: [R2(pw * 0.15), R2(h * 0.04), 0.03], pos: [0, R2(y0 + h * 0.13), R2(zb - 0.07)], at: Array.from({ length: np }, (_, i) => [R2(x0 + 0.2 + pw * (i + 0.75)), 0, 0]), mat: "okLamp" });
  P({ id: `${id}Osfp`, layer, shape: "box", size: [R2(w * 0.07), R2(h * 0.05), 0.08], pos: [0, R2(y0 + h * 0.55), R2(zb - 0.04)], at: Array.from({ length: 8 }, (_, i) => [R2(x0 + w * (0.12 + i * 0.1)), 0, 0]), mat: "steel2" });
  if (o.cables !== false) P({ id: `${id}Cbl`, layer, shape: "cyl", size: [0.03, 0.5], pos: [0, R2(y0 + h * 0.55), R2(zb - 0.33)], at: Array.from({ length: 8 }, (_, i) => [R2(x0 + w * (0.12 + i * 0.1)), 0, 0]), mat: "cableB" });
  // 透明上蓋時：內部縮小版八顆晶片主板（2×4 散熱鰭片塊＋中間交換晶片）
  if (o.glass) {
    // 12-04 r2（機構必改 3）：透明上蓋加金屬邊框與中樑（看得出是一片有框的半透明蓋），內部主板放低到上蓋下方
    P({ id: `${id}LidX`, layer, shape: "box", size: [R2(w), 0.07, 0.18], pos: [cx, R2(y1 - 0.01), 0], at: [[0, 0, R2(zb + 0.09)], [0, 0, R2(zf - 0.14)], [0, 0, R2(zb + d / 2)]], mat: "steel2" });
    P({ id: `${id}LidZ`, layer, shape: "box", size: [0.18, 0.07, R2(d - 0.05)], pos: [0, R2(y1 - 0.01), R2(zb + d / 2 - 0.025)], at: [[R2(x0 + 0.09), 0, 0], [R2(x1 - 0.09), 0, 0]], mat: "steel2" });
    P({ id: `${id}LidScr`, layer, shape: "cyl", size: [0.05, 0.03], rot: V, pos: [0, R2(y1 + 0.03), 0], at: [0.15, 0.5, 0.85].flatMap((u) => [[R2(x0 + 0.09), 0, R2(zb + d * u)], [R2(x1 - 0.09), 0, R2(zb + d * u)]]), mat: "chrome" });
    const iy = y1 - Math.min(1.5, h * 0.36), iz0 = zb + d * 0.25, iz1 = zf - d * 0.25;
    BOX(`${id}InB`, layer, x0 + 0.15, x1 - 0.15, iy - 0.06, iy, iz0, iz1, "pcbT");
    // 12-04 r3（機構 r2 必改 1）：內部改成和 s8 同一款的八顆晶片主板縮小版——每顆模組＝綠色載板＋銅底座＋一排直立鋁鰭片（看得到片與片的縫）＋兩端壓條＋四角螺絲，
    // 中間四顆交換晶片帶小鰭片；念到時只亮鰭片頂端外框（淡綠細線、不加光暈），鰭片本身維持淡金屬，不再是整塊米白方塊
    const cw = (w - 0.5) / 4, gw = R2(cw * 0.8), gd = R2((iz1 - iz0) * 0.36), GC = [0, 1, 2, 3].flatMap((c) => [0.2, 0.8].map((u) => [R2(x0 + 0.25 + cw * (c + 0.5)), R2(iz0 + (iz1 - iz0) * u)]));
    P({ id: `${id}InSub`, layer, shape: "box", size: [R2(gw + 0.08), 0.05, R2(gd + 0.1)], pos: [0, R2(iy + 0.025), 0], at: GC.map(([gx, gz]) => [gx, 0, gz]), mat: "sm" });
    P({ id: `${id}InCu`, layer, shape: "box", size: [gw, 0.1, gd], pos: [0, R2(iy + 0.1), 0], at: GC.map(([gx, gz]) => [gx, 0, gz]), mat: "cu" });
    const nf = 7, fp = R2(gw / nf);
    P({ id: `${id}InFin`, layer, shape: "box", size: [0.035, 0.42, R2(gd - 0.06)], pos: [0, R2(iy + 0.36), 0], at: GC.flatMap(([gx, gz]) => Array.from({ length: nf }, (_, i) => [R2(gx - gw / 2 + fp * (i + 0.5)), 0, gz])), mat: "alu" });
    P({ id: `${id}InBar`, layer, shape: "box", size: [gw, 0.05, 0.08], pos: [0, R2(iy + 0.59), 0], at: GC.flatMap(([gx, gz]) => [[gx, 0, R2(gz - gd / 2 + 0.04)], [gx, 0, R2(gz + gd / 2 - 0.04)]]), mat: "steel" });
    P({ id: `${id}InScr`, layer, shape: "cyl", size: [0.035, 0.12], rot: V, pos: [0, R2(iy + 0.1), 0], at: GC.flatMap(([gx, gz]) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(gx + a * (gw / 2 + 0.03)), 0, R2(gz + b * (gd / 2 + 0.03))])), mat: "chrome" });
    P({ id: `${id}InTopX`, layer, shape: "box", size: [gw, 0.025, 0.025], pos: [0, R2(iy + 0.625), 0], at: GC.flatMap(([gx, gz]) => [[gx, 0, R2(gz - gd / 2)], [gx, 0, R2(gz + gd / 2)]]), mat: "alu" });
    P({ id: `${id}InTopZ`, layer, shape: "box", size: [0.025, 0.025, gd], pos: [0, R2(iy + 0.625), 0], at: GC.flatMap(([gx, gz]) => [[R2(gx - gw / 2), 0, gz], [R2(gx + gw / 2), 0, gz]]), mat: "alu" });
    P({ id: `${id}InSw`, layer, shape: "box", size: [R2(cw * 0.4), 0.08, R2((iz1 - iz0) * 0.12)], pos: [0, R2(iy + 0.04), R2((iz0 + iz1) / 2)], at: [0, 1, 2, 3].map((c) => [R2(x0 + 0.25 + cw * (c + 0.5)), 0, 0]), mat: "die" });
    P({ id: `${id}InSwF`, layer, shape: "box", size: [0.025, 0.16, R2((iz1 - iz0) * 0.1)], pos: [0, R2(iy + 0.16), R2((iz0 + iz1) / 2)], at: [0, 1, 2, 3].flatMap((c) => [-0.12, -0.04, 0.04, 0.12].map((dx) => [R2(x0 + 0.25 + cw * (c + 0.5) + dx), 0, 0])), mat: "alu" });
    P({ id: `${id}InEdge`, layer, shape: "box", size: [R2(cw * 0.6), 0.14, 0.12], pos: [0, R2(iy + 0.07), R2(iz0 + 0.08)], at: [0, 1, 2, 3].map((c) => [R2(x0 + 0.25 + cw * (c + 0.5)), 0, 0]), mat: "dark" });
    BOX(`${id}InFan`, layer, x0 + 0.1, x1 - 0.1, iy - 0.05, y1 - 0.08, iz1 + 0.15, iz1 + 0.35, "rubber");
  }
  return { leds, fans };
};
// 機櫃外框（正面朝 +z）：四根立柱、上下框、前後安裝立軌（方孔）、底座＋腳輪＋水平腳、頂板穿線孔、左側板（側面有通風孔條）、背面直立配電條＋插座、理線架
const RACKFRAME = (id, layer, cx, cz, H = 20, W = 6, D = 10, o = {}) => {
  const x0 = cx - W / 2, x1 = cx + W / 2, z0 = cz - D / 2, z1 = cz + D / 2, yb = 0.5;
  BOX(`${id}Plinth`, layer, x0 + 0.1, x1 - 0.1, 0.1, yb, z0 + 0.1, z1 - 0.1, "rack");
  P({ id: `${id}Wheel`, layer, shape: "cyl", size: [0.12, 0.08], rot: HX, pos: [0, 0.12, 0], at: [[x0 + 0.5, 0, z0 + 0.6], [x1 - 0.5, 0, z0 + 0.6], [x0 + 0.5, 0, z1 - 0.6], [x1 - 0.5, 0, z1 - 0.6]].map(([x, y, z]) => [R2(x), y, R2(z)]), mat: "rubber" });
  P({ id: `${id}Level`, layer, shape: "cyl", size: [0.16, 0.12], rot: V, pos: [0, 0.06, 0], at: [[x0 + 0.25, 0, z0 + 0.25], [x1 - 0.25, 0, z0 + 0.25], [x0 + 0.25, 0, z1 - 0.25], [x1 - 0.25, 0, z1 - 0.25]].map(([x, y, z]) => [R2(x), y, R2(z)]), mat: "steel" });
  P({ id: `${id}Post`, layer, shape: "box", size: [0.22, H, 0.22], pos: [0, R2(yb + H / 2), 0], at: [[x0 + 0.11, 0, z0 + 0.11], [x1 - 0.11, 0, z0 + 0.11], [x0 + 0.11, 0, z1 - 0.11], [x1 - 0.11, 0, z1 - 0.11]].map(([x, y, z]) => [R2(x), y, R2(z)]), mat: "rack" });
  if (o.top !== false) BOX(`${id}TopP`, layer, x0, x1, yb + H, yb + H + 0.12, z0, z1, "rack");
  if (o.top !== false) P({ id: `${id}TopHole`, layer, shape: "box", size: [1.6, 0.02, 0.6], pos: [cx, R2(yb + H + 0.13), 0], at: [[0, 0, R2(z0 + 1.2)], [0, 0, R2(z1 - 1.6)]], mat: "pocket" });
  if (o.top !== false) P({ id: `${id}TopBr`, layer, shape: "box", size: [0.2, 0.06, 0.6], pos: [cx, R2(yb + H + 0.16), 0], at: [-0.6, 0, 0.6].map((dx) => [dx, 0, R2(z0 + 1.2)]), mat: "dark" });
  // 前、後安裝立軌與方孔
  for (const [k, z] of [["F", z1 - 0.6], ["R", z0 + 0.6]]) {
    P({ id: `${id}Rail${k}`, layer, shape: "box", size: [0.14, H, 0.08], pos: [0, R2(yb + H / 2), R2(z)], at: [[R2(x0 + 0.35), 0, 0], [R2(x1 - 0.35), 0, 0]], mat: "steel2" });
    P({ id: `${id}Hole${k}`, layer, shape: "box", size: [0.06, 0.06, 0.02], pos: [0, 0, R2(z + 0.05)], at: Array.from({ length: Math.floor(H / 0.445) * 2 }, (_, i) => [R2((i & 1) ? x1 - 0.35 : x0 + 0.35), R2(yb + 0.22 + (i >> 1) * 0.445), 0]), mat: "pocket" });
  }
  // 左側板（右側敞開，看得到背面線材）
  if (o.sidePanel !== false) {
    BOX(`${id}SideL`, layer, x0 - 0.06, x0, yb, yb + H, z0 + 0.2, z1 - 0.2, "rack");
    P({ id: `${id}SideV`, layer, shape: "box", size: [0.02, 0.04, 1.2], pos: [R2(x0 - 0.07), 0, R2(cz)], at: Array.from({ length: Math.min(24, Math.floor((H - 1.2) / 0.75)) }, (_, i) => [0, R2(yb + 1 + i * 0.75), 0]), mat: "pocket" });
    P({ id: `${id}SideLatch`, layer, shape: "box", size: [0.05, 0.6, 0.25], pos: [R2(x0 - 0.09), R2(yb + H * 0.55), R2(z1 - 1.2)], mat: "chrome" });
  }
  // 背面配電條（PDU）＋插座、垂直理線架
  BOX(`${id}Pdu`, layer, x1 - 0.55, x1 - 0.3, yb + 1, yb + H - 1, z0 + 0.25, z0 + 0.45, "dark");
  P({ id: `${id}PduO`, layer, shape: "box", size: [0.03, 0.22, 0.14], pos: [R2(x1 - 0.29), 0, R2(z0 + 0.35)], at: Array.from({ length: Math.min(24, Math.floor((H - 2.2) / 0.72)) }, (_, i) => [0, R2(yb + 1.5 + i * 0.72), 0]), mat: "pocket" });
  P({ id: `${id}PduL`, layer, shape: "box", size: [0.03, 0.08, 0.06], pos: [R2(x1 - 0.29), R2(yb + H - 1.6), R2(z0 + 0.35)], mat: "okLamp" });
  P({ id: `${id}Mgr`, layer, shape: "box", size: [0.4, H - 1, 0.05], pos: [R2(x0 + 0.7), R2(yb + H / 2), R2(z0 + 0.9)], mat: "rack" });
  P({ id: `${id}MgrF`, layer, shape: "box", size: [0.4, 0.06, 0.35], pos: [R2(x0 + 0.7), 0, R2(z0 + 1.1)], at: Array.from({ length: Math.min(18, Math.floor(H - 1.5)) }, (_, i) => [0, R2(yb + 1 + i * 1.0), 0]), mat: "rack" });
  return { x0, x1, z0, z1, yb };
};
// 背面線材：每台伺服器背面一束網路線（藍）＋電源線（黑）走到理線架，再沿理線架往上
const CABLES = (id, layer, cx, cz, ys, W = 6, D = 10) => {
  const x0 = cx - W / 2, x1 = cx + W / 2, z0 = cz - D / 2;
  ys.forEach((y, i) => {
    PIPE(`${id}N${i}`, layer, [[R2(cx - 1.5), y, R2(z0 + 1.0)], [R2(x0 + 0.9), y, R2(z0 + 1.0)], [R2(x0 + 0.9), R2(y + 0.6), R2(z0 + 1.0)]], 0.07, "cableB", { jmat: "cableB" });
    PIPE(`${id}P${i}`, layer, [[R2(cx + 1.2), R2(y - 0.4), R2(z0 + 0.8)], [R2(x1 - 0.42), R2(y - 0.4), R2(z0 + 0.8)], [R2(x1 - 0.42), R2(y - 0.4), R2(z0 + 0.45)]], 0.05, "rubber", { jmat: "rubber" });
  });
  VC(`${id}Trunk`, layer, 0.22, ys[0], ys[ys.length - 1] + 2, "cableB", { x: R2(x0 + 0.9), z: R2(z0 + 1.0) });
  VC(`${id}TrunkY`, layer, 0.1, ys[0], ys[ys.length - 1] + 2.5, "cableY", { x: R2(x0 + 1.2), z: R2(z0 + 1.1) });
  P({ id: `${id}Tie`, layer, shape: "tube", size: [0.26, 0.22, 0.06], rot: V, pos: [R2(x0 + 0.9), 0, R2(z0 + 1.0)], at: Array.from({ length: 10 }, (_, i) => [0, R2(ys[0] + 0.5 + i * 1.6), 0]), mat: "dark" });
};
// 1U 交換器：前面板、兩排網路孔、指示燈、管理孔
const SWITCH1U = (id, layer, cx, y0, zf, w, d) => {
  const h = 0.44;
  BOX(`${id}B`, layer, cx - w / 2, cx + w / 2, y0, y0 + h, zf - d, zf - 0.03, "rack");
  BOX(`${id}F`, layer, cx - w / 2, cx + w / 2, y0, y0 + h, zf - 0.03, zf, "bezel");
  P({ id: `${id}Port`, layer, shape: "box", size: [0.2, 0.12, 0.03], pos: [0, 0, R2(zf + 0.01)], at: Array.from({ length: 32 }, (_, i) => [R2(cx - w / 2 + 0.6 + (i >> 1) * 0.27), R2(y0 + ((i & 1) ? 0.3 : 0.14)), 0]), mat: "steel2" });
  P({ id: `${id}PLed`, layer, shape: "box", size: [0.05, 0.03, 0.02], pos: [0, R2(y0 + 0.39), R2(zf + 0.01)], at: Array.from({ length: 16 }, (_, i) => [R2(cx - w / 2 + 0.6 + i * 0.27), 0, 0]), mat: "okLamp" });
  P({ id: `${id}Mg`, layer, shape: "box", size: [0.18, 0.14, 0.03], pos: [R2(cx + w / 2 - 0.4), R2(y0 + 0.22), R2(zf + 0.01)], mat: "pocket" });
  return `${id}PLed`;
};

// 12-04 r2（機構必改 1、2）：電源供應器模組（長方體，背面朝 -z）：銀灰外殼、上蓋通風孔陣列、側面散熱長孔、
// 背面＝風扇出風格柵（圓形護網＋格孔）、電源插座（插座框＋三支接腳）、拉把（U 形）、卡榫、狀態燈；正面（朝主板）＝金手指輸出端＋線束接頭
const PSUMOD = (id, layer, x, y0, zb, w, h, len, o = {}) => {
  const zf = zb + len, y1 = y0 + h, cy = R2(y0 + h / 2), u = Math.min(w, h);
  BOX(`${id}B`, layer, x - w / 2, x + w / 2, y0, y1, zb, zf, o.body ?? "steel2");
  P({ id: `${id}Seam`, layer, shape: "box", size: [R2(w + 0.01), 0.02, R2(len * 0.98)], pos: [x, R2(y1 - h * 0.18), R2(zb + len / 2)], mat: "seam" });
  P({ id: `${id}TopV`, layer, shape: "box", size: [R2(w * 0.08), 0.015, R2(w * 0.08)], pos: [0, R2(y1 + 0.006), 0], at: Array.from({ length: 6 * 8 }, (_, i) => [R2(x - w * 0.36 + (i % 6) * w * 0.144), 0, R2(zb + len * 0.12 + Math.floor(i / 6) * len * 0.07)]), mat: "pocket" });
  P({ id: `${id}SideV`, layer, shape: "box", size: [0.015, R2(h * 0.08), R2(len * 0.1)], pos: [0, 0, 0], at: [x - w / 2 - 0.006, x + w / 2 + 0.006].flatMap((sx) => Array.from({ length: 8 }, (_, i) => [R2(sx), R2(y0 + h * (0.3 + (i % 2) * 0.25)), R2(zb + len * (0.2 + Math.floor(i / 2) * 0.18))])), mat: "pocket" });
  // 背面
  const fr = R2(Math.min(w * 0.36, h * 0.42)), fx = R2(x - w * 0.12);
  P({ id: `${id}FanR`, layer, shape: "tube", size: [fr, R2(fr * 0.86), 0.03], pos: [fx, cy, R2(zb - 0.012)], mat: "dark" });
  P({ id: `${id}FanG`, layer, shape: "tube", size: [R2(fr * 0.55), R2(fr * 0.47), 0.03], pos: [fx, cy, R2(zb - 0.014)], mat: "dark" });
  P({ id: `${id}FanS`, layer, shape: "box", size: [R2(fr * 1.9), R2(u * 0.025), 0.02], pos: [fx, cy, R2(zb - 0.016)], at: [[0, 0, 0], [0, R2(fr * 0.45), 0], [0, R2(-fr * 0.45), 0]], mat: "dark" });
  P({ id: `${id}FanH`, layer, shape: "cyl", size: [R2(fr * 0.22), 0.04], pos: [fx, cy, R2(zb - 0.02)], mat: "rubber" });
  const ix = R2(x + w * 0.3), iy = R2(y0 + h * 0.62);
  P({ id: `${id}Inlet`, layer, shape: "box", size: [R2(w * 0.22), R2(h * 0.26), 0.04], pos: [ix, iy, R2(zb - 0.02)], mat: "rubber" });
  P({ id: `${id}InPin`, layer, shape: "box", size: [R2(w * 0.025), R2(h * 0.07), 0.03], pos: [0, iy, R2(zb - 0.045)], at: [[R2(ix - w * 0.05), 0, 0], [R2(ix + w * 0.05), 0, 0], [ix, R2(h * 0.06), 0]], mat: "chrome" });
  P({ id: `${id}Hdl`, layer, shape: "box", size: [R2(u * 0.07), R2(h * 0.6), R2(u * 0.1)], pos: [0, cy, R2(zb - u * 0.17)], at: [[R2(x + w * 0.46), 0, 0]], mat: "dark" });   // 12-04 r3：拉把加粗、改深色、往外凸，背面看得出 U 形
  P({ id: `${id}HdlB`, layer, shape: "box", size: [R2(u * 0.07), R2(u * 0.08), R2(u * 0.2)], pos: [R2(x + w * 0.46), 0, R2(zb - u * 0.1)], at: [[0, R2(y0 + h * 0.2), 0], [0, R2(y0 + h * 0.8), 0]], mat: "dark" });
  P({ id: `${id}Latch`, layer, shape: "box", size: [R2(w * 0.12), R2(h * 0.08), 0.04], pos: [R2(x + w * 0.3), R2(y0 + h * 0.18), R2(zb - 0.02)], mat: "mark" });
  P({ id: `${id}Led`, layer, shape: "box", size: [R2(w * 0.06), R2(h * 0.06), 0.03], pos: [R2(x + w * 0.3), R2(y0 + h * 0.88), R2(zb - 0.02)], mat: "okLamp" });
  // 正面：輸出端＋線束接頭
  P({ id: `${id}Au`, layer, shape: "box", size: [R2(w * 0.7), R2(h * 0.12), 0.06], pos: [x, R2(y0 + h * 0.2), R2(zf + 0.03)], mat: "padAu" });
  P({ id: `${id}Plug`, layer, shape: "box", size: [R2(w * 0.3), R2(h * 0.3), R2(u * 0.2)], pos: [R2(x - w * 0.15), R2(y0 + h * 0.62), R2(zf + u * 0.1)], mat: "rubber" });
  P({ id: `${id}Wire`, layer, shape: "cyl", size: [R2(u * 0.035), R2(o.wire ?? u * 0.8)], pos: [0, 0, R2(zf + u * 0.2 + (o.wire ?? u * 0.8) / 2)], at: [-0.08, 0, 0.08].map((dx) => [R2(x - w * 0.15 + dx * w), R2(y0 + h * 0.62 + (dx === 0 ? 0.04 : -0.03) * h), 0]), mat: o.wireMat ?? "cable" });
  return { led: `${id}Led` };
};

// 把某段新加的零件沿 z 鏡射（繞 z＝zc 前後翻面），用在背面要朝鏡頭的模組
const MIRZ = (from, zc) => { for (let i = from; i < parts.length; i++) { const q = parts[i]; q.pos = [q.pos[0], q.pos[1], R2(2 * zc - q.pos[2])]; if (q.at) q.at = q.at.map(([x, y, z]) => [x, y, R2(-z)]); } };
// ═════ 地板 ═════
LAY("floor", [620, 2, 220, 0], true);
P({ id: "floor", layer: "floor", shape: "slab", size: [640, 0.5, 80], r: 0.2, pos: [220, -0.25, 0], mat: "floor" });
P({ id: "floorSeam", layer: "floor", shape: "slab", size: [640, 0.04, 0.08], pos: [220, 0.01, 0], at: Array.from({ length: 13 }, (_, i) => [0, 0, -30 + i * 5]), mat: "seam" });

// ═════ 站 R：機房一櫃（1 單位≈10 cm）═════
const RX = 0, RZ = 0;
LAY("rRack", [7, 21, RX, 10]);
const RF = RACKFRAME("rRackF", "rRack", RX, RZ);
CABLES("rCbl", "rRack", RX, RZ, [2.6, 6.2, 9.8, 13.4]);
const RZF = RF.z1 - 0.65, SW = 5.1, SD = 8.6;
const R_LED = [], R_FAN = [];
const RY = [1.05, 4.71, 8.37, 12.03];
["rSv0", "rSv1", "rSv2", "rSv3"].forEach((lay, i) => { LAY(lay, [6, 4, RX, RY[i] + 1.8]); const s = SERVER(lay, lay, RX, RY[i], RZF, SW, 3.56, SD, { fanCols: 5, bays: 8 }); R_LED.push(...s.leds); R_FAN.push(...s.fans); });
LAY("rNet", [6, 3, RX, 17]);
const R_SWL = [SWITCH1U("rSwA", "rNet", RX, 15.75, RZF, SW, 6), SWITCH1U("rSwB", "rNet", RX, 16.25, RZF, SW, 6), SWITCH1U("rSwC", "rNet", RX, 16.75, RZF, SW, 6)];
// 空位擋板（有通風孔）
P({ id: "rBlank", layer: "rNet", shape: "box", size: [SW, 0.42, 0.04], pos: [RX, 0, R2(RZF)], at: Array.from({ length: 6 }, (_, i) => [0, R2(17.45 + i * 0.445), 0]), mat: "bezel" });
P({ id: "rBlankV", layer: "rNet", shape: "box", size: [0.1, 0.18, 0.02], pos: [0, 0, R2(RZF + 0.025)], at: Array.from({ length: 6 * 14 }, (_, i) => [R2(RX - 2.2 + (i % 14) * 0.34), R2(17.45 + Math.floor(i / 14) * 0.445), 0]), mat: "pocket" });
// 後方一排灰色機櫃剪影（低面數，只有輪廓與門縫）
LAY("rRow", [60, 22, RX, 10], true);
const ROWX = [-26, -19.5, -13, 13, 19.5, 26, -32.5, 32.5];
P({ id: "rRowB", layer: "rRow", shape: "box", size: [6, 20.5, 10], pos: [0, 10.75, -2], at: ROWX.map((x) => [RX + x, 0, 0]), mat: "thumb" });
P({ id: "rRowDoor", layer: "rRow", shape: "box", size: [5.2, 19.5, 0.05], pos: [0, 10.75, 3.03], at: ROWX.map((x) => [RX + x, 0, 0]), mat: "panel2" });
P({ id: "rRowPerf", layer: "rRow", shape: "box", size: [4.6, 0.06, 0.02], pos: [0, 0, 3.07], at: ROWX.flatMap((x) => Array.from({ length: 14 }, (_, i) => [RX + x, R2(2 + i * 1.3), 0])), mat: "thumb" });
P({ id: "rRowHdl", layer: "rRow", shape: "box", size: [0.12, 1.4, 0.1], pos: [0, 10.5, 3.1], at: ROWX.map((x) => [RX + x + 2.2, 0, 0]), mat: "steel" });
// 12-04 r2（機構必改 6）：門把座＋鎖頭、門片網孔（深色點陣）、門與框接縫、上下通風格柵、側板接縫、門鉸鏈
P({ id: "rRowHdlB", layer: "rRow", shape: "box", size: [0.3, 2.2, 0.06], pos: [0, 10.5, 3.07], at: ROWX.map((x) => [RX + x + 2.2, 0, 0]), mat: "dark" });
P({ id: "rRowLock", layer: "rRow", shape: "cyl", size: [0.09, 0.08], pos: [0, 11.6, 3.12], at: ROWX.map((x) => [RX + x + 2.2, 0, 0]), mat: "chrome" });
P({ id: "rRowHole", layer: "rRow", shape: "box", size: [0.16, 0.16, 0.02], pos: [0, 0, 3.07], at: ROWX.flatMap((x) => Array.from({ length: 8 * 22 }, (_, i) => [R2(RX + x - 1.9 + (i % 8) * 0.5), R2(2.6 + Math.floor(i / 8) * 0.78), 0])), mat: "pocket" });
P({ id: "rRowSeamV", layer: "rRow", shape: "box", size: [0.06, 19.5, 0.04], pos: [0, 10.75, 3.06], at: ROWX.flatMap((x) => [[RX + x - 2.63, 0, 0], [RX + x + 2.63, 0, 0]]), mat: "dark" });
P({ id: "rRowSeamH", layer: "rRow", shape: "box", size: [5.3, 0.06, 0.04], pos: [0, 0, 3.06], at: ROWX.flatMap((x) => [[RX + x, 0.98, 0], [RX + x, 20.52, 0]]), mat: "dark" });
P({ id: "rRowVent", layer: "rRow", shape: "box", size: [0.12, 0.5, 0.03], pos: [0, 0.55, 3.06], at: ROWX.flatMap((x) => Array.from({ length: 14 }, (_, i) => [R2(RX + x - 2.3 + i * 0.35), 0, 0])), mat: "pocket" });
P({ id: "rRowHinge", layer: "rRow", shape: "box", size: [0.14, 0.6, 0.12], pos: [0, 0, 3.08], at: ROWX.flatMap((x) => [[RX + x - 2.55, 3.5, 0], [RX + x - 2.55, 18, 0]]), mat: "steel" });
P({ id: "rRowSide", layer: "rRow", shape: "box", size: [0.04, 19.5, 0.06], pos: [0, 10.75, 0], at: ROWX.flatMap((x) => [[RX + x - 3.01, 0, -2], [RX + x + 3.01, 0, -2]]), mat: "dark" });
P({ id: "rRowTray", layer: "rRow", shape: "box", size: [80, 0.25, 1.4], pos: [RX, 23.5, -1], mat: "steel2" });
P({ id: "rRowHang", layer: "rRow", shape: "cyl", size: [0.05, 2.0], rot: V, pos: [0, 24.6, -1], at: [-36, -20, -4, 12, 28].map((x) => [RX + x, 0, 0]), mat: "steel" });
// 機房高架地板（方格＋通風磚）
LAY("rFloor", [40, 1, RX, 0], true);
P({ id: "rTile", layer: "rFloor", shape: "box", size: [3.0, 0.04, 0.04], pos: [0, 0.03, 0], at: Array.from({ length: 13 * 8 }, (_, i) => [R2(RX - 19.5 + (i % 13) * 3), 0, R2(-6 + Math.floor(i / 13) * 3)]), mat: "seam" });
P({ id: "rTileZ", layer: "rFloor", shape: "box", size: [0.04, 0.04, 24], pos: [0, 0.03, 6], at: Array.from({ length: 14 }, (_, i) => [R2(RX - 21 + i * 3), 0, 0]), mat: "seam" });
P({ id: "rVentTile", layer: "rFloor", shape: "box", size: [2.6, 0.02, 2.6], pos: [0, 0.03, 0], at: [[RX - 1.5, 0, 9], [RX + 1.5, 0, 9], [RX - 7.5, 0, 9], [RX + 7.5, 0, 9]], mat: "grate" });
// 藍圖紙（捲軸）：藍底白線，機殼輪廓＋虛線格＋小接口；兩端捲起
LAY("rPrint", [12, 8, RX, 10.5]);
const PZ = 7.5, PX0 = RX - 5.2, PX1 = RX + 5.2, PY0 = 6.6, PY1 = 14.2;
BOX("rPrintBg", "rPrint", PX0, PX1, PY0, PY1, PZ - 0.03, PZ, "bpPaper");
VC("rPrintRollL", "rPrint", 0.32, PY0 - 0.2, PY1 + 0.2, "bpPaper", { x: R2(PX0 - 0.1), z: R2(PZ - 0.1) }); VC("rPrintRollR", "rPrint", 0.32, PY0 - 0.2, PY1 + 0.2, "bpPaper", { x: R2(PX1 + 0.1), z: R2(PZ - 0.1) });
P({ id: "rPrintCap", layer: "rPrint", shape: "cyl", size: [0.36, 0.12], rot: V, pos: [0, 0, R2(PZ - 0.1)], at: [[PX0 - 0.1, PY0 - 0.26, 0], [PX0 - 0.1, PY1 + 0.26, 0], [PX1 + 0.1, PY0 - 0.26, 0], [PX1 + 0.1, PY1 + 0.26, 0]].map(([x, y, z]) => [R2(x), R2(y), z]), mat: "woodD" });
VOUT("rPrintBox", "rPrint", PX0 + 0.8, PX1 - 0.8, PY0 + 1.2, PY1 - 0.9, PZ + 0.02, 0.09, "bpInk");
VOUT("rPrintIn", "rPrint", PX0 + 1.1, PX1 - 1.1, PY0 + 1.5, PY1 - 1.2, PZ + 0.02, 0.03, "bpInk");
VDASH("rPrintG0", "rPrint", PX0 + 1.5, RX - 0.5, PY0 + 3.6, PY1 - 1.6, PZ + 0.03, 0.05, 0.3, 0.2, "bpInk");
VDASH("rPrintG1", "rPrint", RX + 0.3, RX + 2.6, PY0 + 3.6, PY1 - 1.6, PZ + 0.03, 0.05, 0.3, 0.2, "bpInk");
VDASH("rPrintG2", "rPrint", RX + 3.0, PX1 - 1.5, PY0 + 3.6, PY1 - 1.6, PZ + 0.03, 0.05, 0.3, 0.2, "bpInk");
VDASH("rPrintG3", "rPrint", PX0 + 1.5, PX1 - 1.5, PY0 + 1.8, PY0 + 3.2, PZ + 0.03, 0.05, 0.3, 0.2, "bpInk");
P({ id: "rPrintTr", layer: "rPrint", shape: "box", size: [0.04, 0.6, 0.02], pos: [0, R2(PY0 + 3.4), R2(PZ + 0.03)], at: [-3, -1.5, 1.4, 3.6].map((x) => [RX + x, 0, 0]), mat: "bpInk" });
P({ id: "rPrintDim", layer: "rPrint", shape: "box", size: [R2(PX1 - PX0 - 1.6), 0.03, 0.02], pos: [RX, R2(PY0 + 0.7), R2(PZ + 0.03)], mat: "bpInk" });
P({ id: "rPrintTick", layer: "rPrint", shape: "box", size: [0.03, 0.4, 0.02], pos: [0, R2(PY0 + 0.7), R2(PZ + 0.03)], at: [[R2(PX0 + 0.8), 0, 0], [R2(PX1 - 0.8), 0, 0]], mat: "bpInk" });
VOUT("rPrintTb", "rPrint", PX1 - 3.0, PX1 - 0.8, PY1 - 0.85, PY1 - 0.3, PZ + 0.02, 0.03, "bpInk");
// 三個小勾（只是圖上線條）
LAY("rPrintOk", [8, 1, RX, 13]);
[[RX - 2.8, PY1 - 2.3], [RX + 1.45, PY1 - 2.3], [RX + 4.0, PY1 - 2.3]].forEach(([x, y], i) => {
  P({ id: `rOkA${i}`, layer: "rPrintOk", shape: "box", size: [0.5, 0.1, 0.03], rot: [0, 0, -45], pos: [R2(x - 0.2), R2(y - 0.1), R2(PZ + 0.05)], mat: "okGlow" });
  P({ id: `rOkB${i}`, layer: "rPrintOk", shape: "box", size: [0.9, 0.1, 0.03], rot: [0, 0, 50], pos: [R2(x + 0.25), R2(y + 0.08), R2(PZ + 0.05)], mat: "okGlow" });
});

// ═════ 站 T：連鎖店面工地（1 單位≈30 cm）═════
const TX = 60;
// 店面：地板方格磚、三面牆＋踢腳板、天花風管與水管、牆面接口（孔徑不同）
const SHOP = (id, cx, w, d = 12, wh = 7, o = {}) => {
  const L0 = o.layer ?? id, x0 = cx - w / 2, x1 = cx + w / 2, z0 = -d / 2, z1 = d / 2;
  BOX(`${id}Fl`, L0, x0, x1, 0, 0.12, z0, z1, "tile");
  P({ id: `${id}FlX`, layer: L0, shape: "box", size: [R2(w), 0.02, 0.04], pos: [cx, 0.13, 0], at: Array.from({ length: Math.floor(d / 1.5) + 1 }, (_, i) => [0, 0, R2(z0 + i * 1.5)]), mat: "seam" });
  P({ id: `${id}FlZ`, layer: L0, shape: "box", size: [0.04, 0.02, R2(d)], pos: [0, 0.13, 0], at: Array.from({ length: Math.floor(w / 1.5) + 1 }, (_, i) => [R2(x0 + i * 1.5), 0, 0]), mat: "seam" });
  BOX(`${id}Wb`, L0, x0, x1, 0, wh, z0 - 0.25, z0, "plaster");
  // 12-04 r2：側牆可開送貨側門（o.doors＝{ l?: [z0, z1, 高], r?: [...] }）：門洞＋門框＋門檻，設備沿牆根從畫面外橫向推進
  for (const [k, xa, xb, side] of [["Wl", x0 - 0.25, x0, "l"], ["Wr", x1, x1 + 0.25, "r"]]) {
    const dr = o.doors?.[side];
    if (!dr) { BOX(`${id}${k}`, L0, xa, xb, 0, wh, z0 - 0.25, z1, "plaster"); continue; }
    const [dz0, dz1, dh] = dr;
    BOX(`${id}${k}`, L0, xa, xb, 0, wh, dz1, z1, "plaster"); BOX(`${id}${k}b`, L0, xa, xb, 0, wh, z0 - 0.25, dz0, "plaster");
    BOX(`${id}${k}h`, L0, xa, xb, dh, wh, dz0, dz1, "plaster");
    P({ id: `${id}${k}Fz`, layer: L0, shape: "box", size: [0.34, R2(dh), 0.1], pos: [R2((xa + xb) / 2), R2(dh / 2), 0], at: [[0, 0, R2(dz0 + 0.05)], [0, 0, R2(dz1 - 0.05)]], mat: "woodD" });
    P({ id: `${id}${k}Fy`, layer: L0, shape: "box", size: [0.34, 0.1, R2(dz1 - dz0)], pos: [R2((xa + xb) / 2), R2(dh + 0.05), R2((dz0 + dz1) / 2)], mat: "woodD" });
    P({ id: `${id}${k}Sill`, layer: L0, shape: "box", size: [0.34, 0.03, R2(dz1 - dz0)], pos: [R2((xa + xb) / 2), 0.135, R2((dz0 + dz1) / 2)], mat: "steel" });
  }
  BOX(`${id}Kb`, L0, x0, x1, 0.12, 0.45, z0, z0 + 0.06, "woodD");
  for (const [k, xa, xb, side] of [["Kl", x0, x0 + 0.06, "l"], ["Kr", x1 - 0.06, x1, "r"]]) {
    const dr = o.doors?.[side];
    if (!dr) BOX(`${id}${k}`, L0, xa, xb, 0.12, 0.45, z0, z1, "woodD");
    else { BOX(`${id}${k}`, L0, xa, xb, 0.12, 0.45, dr[1], z1, "woodD"); if (dr[0] > z0 + 0.05) BOX(`${id}${k}b`, L0, xa, xb, 0.12, 0.45, z0, dr[0], "woodD"); }
  }
  // 天花：風管＋吊桿、水管、電線槽
  BOX(`${id}Duct`, L0, x0 + 0.5, x1 - 0.5, wh - 1.0, wh - 0.4, z0 + 0.8, z0 + 2.0, "steel2");
  P({ id: `${id}DuctJ`, layer: L0, shape: "box", size: [0.08, 0.66, 1.26], pos: [0, R2(wh - 0.7), R2(z0 + 1.4)], at: Array.from({ length: Math.floor(w / 2.5) }, (_, i) => [R2(x0 + 1.5 + i * 2.5), 0, 0]), mat: "steel" });
  P({ id: `${id}Hang`, layer: L0, shape: "cyl", size: [0.04, 0.5], rot: V, pos: [0, R2(wh - 0.15), R2(z0 + 1.4)], at: Array.from({ length: Math.floor(w / 2.5) }, (_, i) => [R2(x0 + 1.5 + i * 2.5), 0, 0]), mat: "steel" });
  HXC(`${id}Pipe`, L0, 0.14, x0 + 0.2, x1 - 0.2, R2(wh - 0.6), R2(z0 + 2.6), "pipeW");
  HXC(`${id}PipeG`, L0, 0.1, x0 + 0.2, x1 - 0.2, R2(wh - 0.4), R2(z0 + 3.0), "gas");
  BOX(`${id}Tray`, L0, x0 + 0.2, x1 - 0.2, wh - 0.35, wh - 0.25, z0 + 3.4, z0 + 4.0, "steel2");
  // 牆面接口（相對左牆同一套位置）：冷藏櫃位＝方插座、收銀台位＝方插座＋網路孔、烤箱位＝大電箱＋水管孔
  const L1 = o.sockLayer ?? L0, zw = R2(z0 + 0.02), sx = [x0 + 2.6, x0 + w * 0.5, x1 - 2.6];
  P({ id: `${id}SkA`, layer: L1, shape: "box", size: [0.5, 0.5, 0.06], pos: [0, 1.6, zw], at: [[R2(sx[0]), 0, 0], [R2(sx[1] - 0.4), 0, 0]], mat: "panel" });
  P({ id: `${id}SkAh`, layer: L1, shape: "box", size: [0.05, 0.16, 0.03], pos: [0, 1.64, R2(zw + 0.04)], at: [[R2(sx[0] - 0.09), 0, 0], [R2(sx[0] + 0.09), 0, 0], [R2(sx[1] - 0.49), 0, 0], [R2(sx[1] - 0.31), 0, 0]], mat: "pocket" });
  P({ id: `${id}SkNet`, layer: L1, shape: "box", size: [0.45, 0.45, 0.06], pos: [R2(sx[1] + 0.4), 1.6, zw], mat: "panel" });
  P({ id: `${id}SkNetH`, layer: L1, shape: "box", size: [0.2, 0.16, 0.03], pos: [R2(sx[1] + 0.4), 1.6, R2(zw + 0.04)], mat: "pocket" });
  BOX(`${id}SkBig`, L1, sx[2] - 0.55, sx[2] + 0.55, 1.6, 2.8, z0, z0 + 0.28, "steel2");
  P({ id: `${id}SkBigD`, layer: L1, shape: "box", size: [0.9, 1.0, 0.02], pos: [R2(sx[2]), 2.2, R2(z0 + 0.29)], mat: "panel2" });
  P({ id: `${id}SkBigK`, layer: L1, shape: "cyl", size: [0.07, 0.06], pos: [R2(sx[2] + 0.35), 2.2, R2(z0 + 0.31)], mat: "dark" });
  P({ id: `${id}SkPipe`, layer: L1, shape: "tube", size: [0.32, 0.2, 0.3], pos: [R2(sx[2] - 0.1), 0.85, R2(z0 + 0.12)], mat: "pipeW" });
  P({ id: `${id}SkPipeV`, layer: L1, shape: "cyl", size: [0.12, 0.2], rot: HX, pos: [R2(sx[2] + 0.4), 0.85, R2(z0 + 0.12)], mat: "gas" });
  P({ id: `${id}Conduit`, layer: L1, shape: "box", size: [0.08, R2(wh - 2.4), 0.06], pos: [0, R2(1.8 + (wh - 2.4) / 2), zw], at: sx.map((x) => [R2(x), 0, 0]), mat: "panel2" });
  return { x0, x1, z0, z1, sx };
};
// 冷藏櫃（玻璃門、層架飲料、壓縮機格柵、把手）
const FRIDGE = (id, layer, x, z, s = 1) => {
  const w = 2.0 * s, h = 4.6 * s, d = 1.8 * s;
  BOX(`${id}B`, layer, x - w / 2, x + w / 2, 0.35, 0.35 + h, z - d / 2, z + d / 2, "ss");
  BOX(`${id}G`, layer, x - w / 2 + 0.15, x + w / 2 - 0.15, 1.15, 0.35 + h - 0.45, z + d / 2, z + d / 2 + 0.05, "window");
  P({ id: `${id}Sh`, layer, shape: "box", size: [R2(w - 0.4), 0.05, R2(d - 0.4)], pos: [x, 0, z], at: [1.6, 2.5, 3.4, 4.2].map((y) => [0, R2(y * s), 0]), mat: "steel2" });
  P({ id: `${id}Can`, layer, shape: "cyl", size: [0.12 * s, 0.5 * s], rot: V, pos: [0, 0, R2(z + 0.3)], at: Array.from({ length: 16 }, (_, i) => [R2(x - w / 2 + 0.35 + (i % 4) * 0.42 * s), R2((1.88 + Math.floor(i / 4) * 0.9) * s), 0]), mat: "drinkR" });
  P({ id: `${id}Btl`, layer, shape: "cyl", size: [0.1 * s, 0.6 * s], rot: V, pos: [0, 0, R2(z - 0.25)], at: Array.from({ length: 12 }, (_, i) => [R2(x - w / 2 + 0.4 + (i % 4) * 0.42 * s), R2((1.93 + Math.floor(i / 4) * 0.9) * s), 0]), mat: "drinkB" });
  VC(`${id}Hd`, layer, 0.06, 1.6 * s, 3.6 * s, "chrome", { x: R2(x + w / 2 - 0.3), z: R2(z + d / 2 + 0.15) });
  P({ id: `${id}Grl`, layer, shape: "box", size: [R2(w - 0.3), 0.06, 0.03], pos: [x, 0, R2(z + d / 2 + 0.02)], at: [0.5, 0.62, 0.74, 0.86].map((y) => [0, y, 0]), mat: "pocket" });
  BOX(`${id}Top`, layer, x - w / 2, x + w / 2, 0.35 + h - 0.4, 0.35 + h, z + d / 2, z + d / 2 + 0.04, "screenD");
  P({ id: `${id}Ft`, layer, shape: "cyl", size: [0.1, 0.35], rot: V, pos: [0, 0.175, 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(x + a * (w / 2 - 0.2)), 0, R2(z + b * (d / 2 - 0.2))]), mat: "steel" });
};
// 收銀台（檯身、檯面、觸控螢幕＋支架、錢櫃、收據機、刷卡機）
const COUNTER = (id, layer, x, z, s = 1) => {
  const w = 3.0 * s, h = 2.2, d = 1.5;
  BOX(`${id}B`, layer, x - w / 2, x + w / 2, 0.12, h, z - d / 2, z + d / 2, "wood");
  BOX(`${id}Top`, layer, x - w / 2 - 0.1, x + w / 2 + 0.1, h, h + 0.1, z - d / 2 - 0.1, z + d / 2 + 0.1, "panel");
  P({ id: `${id}Pn`, layer, shape: "box", size: [0.03, R2(h - 0.4), 0.02], pos: [0, R2(h / 2 + 0.1), R2(z + d / 2 + 0.01)], at: [-0.33, 0, 0.33].map((u) => [R2(x + u * w), 0, 0]), mat: "woodD" });
  BOX(`${id}Dr`, layer, x - 0.7, x + 0.7, h - 0.45, h - 0.12, z - d / 2 - 0.02, z - d / 2, "dark");
  VC(`${id}Stand`, layer, 0.06, h + 0.1, h + 0.8, "steel", { x, z: R2(z - 0.1) });
  P({ id: `${id}Scr`, layer, shape: "box", size: [1.3, 0.85, 0.08], rot: [-15, 0, 0], pos: [x, R2(h + 1.15), R2(z - 0.05)], mat: "screenD" });
  P({ id: `${id}ScrG`, layer, shape: "box", size: [1.15, 0.7, 0.02], rot: [-15, 0, 0], pos: [x, R2(h + 1.15), R2(z - 0.0)], mat: "screen" });
  BOX(`${id}Prn`, layer, x + 0.9, x + 1.3, h + 0.1, h + 0.45, z - 0.4, z + 0.1, "panel2");
  BOX(`${id}Pay`, layer, x - 1.3, x - 1.0, h + 0.1, h + 0.25, z, z + 0.45, "dark");
};
// 烤箱（不鏽鋼箱體、觀察窗、橫把手、旋鈕、上方排氣口、四腳架）
const OVEN = (id, layer, x, z, s = 1) => {
  const w = 2.4 * s, h = 1.8, d = 1.8, y0 = 1.2;
  BOX(`${id}B`, layer, x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, "ss");
  BOX(`${id}Dr`, layer, x - w / 2 + 0.15, x + w / 2 - 0.55, y0 + 0.15, y0 + h - 0.15, z + d / 2, z + d / 2 + 0.06, "ss");
  BOX(`${id}Win`, layer, x - w / 2 + 0.35, x + w / 2 - 0.8, y0 + 0.45, y0 + h - 0.6, z + d / 2 + 0.06, z + d / 2 + 0.08, "glassDark");
  HXC(`${id}Hd`, layer, 0.05, x - w / 2 + 0.3, x + w / 2 - 0.7, R2(y0 + h - 0.3), R2(z + d / 2 + 0.2), "chrome");
  P({ id: `${id}Kn`, layer, shape: "cyl", size: [0.09, 0.08], pos: [R2(x + w / 2 - 0.3), 0, R2(z + d / 2 + 0.04)], at: [0.4, 0.8, 1.2].map((y) => [0, R2(y0 + y), 0]), mat: "dark" });
  P({ id: `${id}Vt`, layer, shape: "box", size: [0.5, 0.03, 0.06], pos: [R2(x), R2(y0 + h + 0.02), 0], at: [-0.3, -0.1, 0.1].map((dz) => [0, 0, R2(z + dz)]), mat: "pocket" });
  P({ id: `${id}Leg`, layer, shape: "box", size: [0.12, y0, 0.12], pos: [0, R2(y0 / 2), 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(x + a * (w / 2 - 0.1)), 0, R2(z + b * (d / 2 - 0.1))]), mat: "steel2" });
  BOX(`${id}Shf`, layer, x - w / 2 + 0.05, x + w / 2 - 0.05, 0.4, 0.45, z - d / 2 + 0.05, z + d / 2 - 0.05, "steel2");
};
// 木棧板（三片面板＋兩根底木＋小輪）
const PALLET = (id, layer, x, z, w, d) => {
  P({ id: `${id}Pl`, layer, shape: "box", size: [R2(w), 0.06, R2(d / 4)], pos: [x, 0.32, 0], at: [-0.35, 0, 0.35].map((u) => [0, 0, R2(z + u * d)]), mat: "wood" });
  P({ id: `${id}Rn`, layer, shape: "box", size: [0.2, 0.16, R2(d)], pos: [0, 0.21, z], at: [[R2(x - w / 2 + 0.2), 0, 0], [R2(x + w / 2 - 0.2), 0, 0]], mat: "woodD" });
  P({ id: `${id}Wh`, layer, shape: "cyl", size: [0.11, 0.08], rot: HX, pos: [0, 0.11, 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(x + a * (w / 2 - 0.2)), 0, R2(z + b * (d / 2 - 0.25))]), mat: "rubber" });
};
// 12-04 r2（物理必改 2）：推車——鋼板車台＋前緣推把＋四顆腳輪（叉架、輪胎、輪轂、十字輻條、胎面黃色標記），每顆輪子是獨立零件，
// 推進時繞自己的輪軸轉：轉角＝位移 ÷ 輪半徑（genscript 用同一段緩動觸發，CART_D 是推進距離）。回傳輪子零件與轉軸
const CART_R = 0.13, CART_TOP = R2(2 * CART_R + 0.02 + 0.09);
const CART = (id, layer, x, z, w, d, tail = -1) => {
  const r = CART_R, yd = R2(2 * r + 0.02), ids = [], piv = {};
  BOX(`${id}Dk`, layer, x - w / 2, x + w / 2, yd, yd + 0.09, z - d / 2, z + d / 2, "steel2");
  P({ id: `${id}Lip`, layer, shape: "box", size: [R2(w), 0.07, 0.05], pos: [x, R2(yd + 0.12), 0], at: [[0, 0, R2(z - d / 2)], [0, 0, R2(z + d / 2)]], mat: "steel" });
  P({ id: `${id}Bp`, layer, shape: "box", size: [R2(w + 0.1), 0.08, 0.08], pos: [x, R2(yd + 0.04), R2(z + d / 2 + 0.04)], mat: "rubber" });
  // 推把（車尾＝tail 那一側的短邊，人從後面推）：兩根立管＋橫把（握把包膠）
  const hx = R2(x + tail * (w / 2 - 0.05));
  P({ id: `${id}HdV`, layer, shape: "cyl", size: [0.045, 1.6], rot: V, pos: [hx, R2(yd + 0.89), 0], at: [[0, 0, R2(z - d / 2 + 0.12)], [0, 0, R2(z + d / 2 - 0.12)]], mat: "steel" });
  ZC(`${id}HdB`, layer, 0.05, z - d / 2 + 0.12, z + d / 2 - 0.12, hx, R2(yd + 1.69), "rubber");
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b], k) => {
    const wx = R2(x + a * (w / 2 - 0.22)), wz = R2(z + b * (d / 2 - 0.22)), c = [wx, r, wz];
    P({ id: `${id}Fk${k}`, layer, shape: "box", size: [0.07, R2(yd - r + 0.02), 0.16], pos: [wx, R2((yd + r) / 2), wz], mat: "steel" });
    P({ id: `${id}Pl${k}`, layer, shape: "box", size: [0.22, 0.02, 0.22], pos: [wx, R2(yd - 0.01), wz], mat: "steel" });
    // 輪軸沿 z（推車沿牆根橫向推進），輪面朝鏡頭，看得到輻條和胎面標記在轉
    const t = P({ id: `${id}Wt${k}`, layer, shape: "cyl", size: [r, 0.08], pos: c, mat: "rubber" });
    const h = P({ id: `${id}Wh${k}`, layer, shape: "cyl", size: [R2(r * 0.42), 0.1], pos: c, mat: "chrome" });
    const sa = P({ id: `${id}Wsa${k}`, layer, shape: "box", size: [0.03, R2(r * 1.75), 0.095], pos: c, mat: "steel2" });
    const sb = P({ id: `${id}Wsb${k}`, layer, shape: "box", size: [R2(r * 1.75), 0.03, 0.095], pos: c, mat: "steel2" });
    const m1 = P({ id: `${id}Wm${k}a`, layer, shape: "box", size: [0.05, 0.025, 0.085], pos: [wx, R2(r * 2 - 0.005), wz], mat: "warnY" });
    const m2 = P({ id: `${id}Wm${k}b`, layer, shape: "box", size: [0.05, 0.025, 0.085], pos: [wx, 0.005, wz], mat: "warnY" });
    piv[m1.id] = c; piv[m2.id] = c;
    ids.push(t.id, h.id, sa.id, sb.id, m1.id, m2.id);
  });
  return { ids, piv };
};
// 把某段新加的零件整體抬高（設備放上推車）
const LIFT = (from, dy) => { for (let i = from; i < parts.length; i++) parts[i].pos = [parts[i].pos[0], R2(parts[i].pos[1] + dy), parts[i].pos[2]]; };
// 推進距離（有正負：正＝起點在右、往 −x 推；genscript 的 slide dx 用同一個值）。輪軸沿 +z：往 +x 滾，轉角為負（右手定則），往 −x 為正
const CART_D = { tEqF: -11, tEqC: -15, tEqO: 11, kKit: 19 };
const WHEEL_ACT = (key, cart, dist, r = CART_R) => { actions[key] = { type: "rotate", _說明: "推車輪子：轉角＝推進距離÷輪半徑（弧度），跟推進同一段緩動；推完停住", parts: cart.ids, axis: [0, 0, 1], angle: R2((dist / r) * 180 / Math.PI), hold: true, pivots: cart.piv }; };
const TW = 14, TSH = SHOP("tShop", TX, TW, 12, 7, { sockLayer: "tSock", doors: { l: [-5.75, -2.7, 6.0], r: [-5.75, -2.7, 6.0] } });
LAY("tShop", [TW, 7, TX, 3.5]); LAY("tSock", [TW, 2, TX, 1.8]);
// 牆面公版店面圖（平面圖：外框、門、三個設備位、格線）
LAY("tPlan", [6, 3, TX, 5]);
const PLZ = R2(TSH.z0 + 0.04);
BOX("tPlanBg", "tPlan", TX - 3.2, TX + 3.2, 3.5, 6.2, PLZ, PLZ + 0.03, "paper");
VOUT("tPlanO", "tPlan", TX - 2.9, TX + 2.9, 3.75, 5.95, PLZ + 0.04, 0.05, "ink");
P({ id: "tPlanGr", layer: "tPlan", shape: "box", size: [5.8, 0.015, 0.01], pos: [TX, 0, R2(PLZ + 0.045)], at: Array.from({ length: 5 }, (_, i) => [0, R2(4.1 + i * 0.37), 0]), mat: "seam" });
VOUT("tPlanA", "tPlan", TX - 2.6, TX - 1.4, 5.0, 5.7, PLZ + 0.05, 0.04, "bp"); VOUT("tPlanB", "tPlan", TX - 0.8, TX + 0.6, 4.9, 5.5, PLZ + 0.05, 0.04, "bp"); VOUT("tPlanC", "tPlan", TX + 1.4, TX + 2.6, 4.95, 5.6, PLZ + 0.05, 0.04, "bp");
P({ id: "tPlanDoor", layer: "tPlan", shape: "box", size: [1.2, 0.08, 0.02], pos: [TX, 3.75, R2(PLZ + 0.05)], mat: "paper" });
P({ id: "tPlanSk", layer: "tPlan", shape: "cyl", size: [0.08, 0.02], pos: [0, 5.85, R2(PLZ + 0.05)], at: [-2.0, -0.4, 0.2, 2.0].map((x) => [TX + x, 0, 0]), mat: "mark" });
P({ id: "tPlanPin", layer: "tPlan", shape: "sphere", size: [0.08], pos: [0, 0, R2(PLZ + 0.07)], at: [[TX - 3.05, 6.05, 0], [TX + 3.05, 6.05, 0], [TX - 3.05, 3.65, 0], [TX + 3.05, 3.65, 0]], mat: "lampR" });
// 地板發亮虛線框（設備位）
LAY("tFrame", [TW, 1, TX, 0.3]);
const TEQ = [[TSH.sx[0], -4.3, 2.4, 2.2], [TSH.sx[1], -4.2, 3.4, 1.9], [TSH.sx[2], -4.3, 2.8, 2.2]];
TEQ.forEach(([x, z, w, d], i) => DASHRECT(`tFr${i}`, "tFrame", R2(x - w / 2), R2(x + w / 2), R2(z - d / 2), R2(z + d / 2), 0.16));
// 三件設備（各自在木棧板上，從店門口推進來）
// 12-04 r2：三件設備各放在一台推車上（取代不會轉的棧板輪），從店門外推進來
const T_CART = {};
{ let n; LAY("tEqF", [3, 5, TEQ[0][0], 2.6]); T_CART.tEqF = CART("tEqFc", "tEqF", TEQ[0][0], TEQ[0][1], 2.3, 2.1); n = parts.length; FRIDGE("tEqFr", "tEqF", TEQ[0][0], TEQ[0][1]); LIFT(n, CART_TOP);
  LAY("tEqC", [3.5, 3.5, TEQ[1][0], 2]); T_CART.tEqC = CART("tEqCc", "tEqC", TEQ[1][0], TEQ[1][1], 3.3, 1.8); n = parts.length; COUNTER("tEqCo", "tEqC", TEQ[1][0], TEQ[1][1]); LIFT(n, R2(CART_TOP - 0.12));
  LAY("tEqO", [3, 3.5, TEQ[2][0], 2]); T_CART.tEqO = CART("tEqOc", "tEqO", TEQ[2][0], TEQ[2][1], 2.7, 2.1, 1); n = parts.length; OVEN("tEqOv", "tEqO", TEQ[2][0], TEQ[2][1]); LIFT(n, CART_TOP); }
for (const [k, c] of Object.entries(T_CART)) WHEEL_ACT(`${k}Whl`, c, CART_D[k]);
// 左右兩間：小店、大店（同一套牆面接口、同樣三件設備，只有店面大小不同）
const SMW = 10, LGW = 19, SMX = R2(TX - TW / 2 - 4.4 - SMW / 2), LGX = R2(TX + TW / 2 + 4.4 + LGW / 2);
LAY("tSmall", [SMW, 7, SMX, 3.5]); LAY("tLarge", [LGW, 7, LGX, 3.5]);
for (const [lay, cx, w] of [["tSmall", SMX, SMW], ["tLarge", LGX, LGW]]) {
  const s = SHOP(lay, cx, w, 12, 7); FRIDGE(`${lay}Fr`, lay, s.sx[0], -4.3); COUNTER(`${lay}Co`, lay, s.sx[1], -4.2); OVEN(`${lay}Ov`, lay, s.sx[2], -4.3);
}

// ═════ 站 M：模組化參考設計（2U 機殼俯視，1 單位≈2 cm）═════
const MX = 120, MY = 0.6;
LAY("mCase", [24, 5, MX, 2.5]);
const MW = 22, MD = 32, MH = 4.4, mx0 = MX - MW / 2, mx1 = MX + MW / 2, mz0 = -MD / 2, mz1 = MD / 2;
P({ id: "mFoot", layer: "mCase", shape: "cyl", size: [0.4, MY], rot: V, pos: [0, MY / 2, 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(MX + a * (MW / 2 - 1)), 0, R2(b * (MD / 2 - 1.5))]), mat: "rubber" });
BOX("mFloor", "mCase", mx0, mx1, MY, MY + 0.12, mz0, mz1, "steel2");
BOX("mWallL", "mCase", mx0, mx0 + 0.15, MY, MY + MH, mz0, mz1, "steel2"); BOX("mWallR", "mCase", mx1 - 0.15, mx1, MY, MY + MH, mz0, mz1, "steel2");
BOX("mWallB", "mCase", mx0, mx1, MY, MY + MH, mz0, mz0 + 0.15, "steel2");
P({ id: "mWallHole", layer: "mCase", shape: "cyl", size: [0.12, 0.05], rot: HX, pos: [0, R2(MY + MH - 0.6), 0], at: [mx0 - 0.02, mx1 + 0.02].flatMap((x) => [-12, -4, 4, 12].map((z) => [R2(x), 0, z])), mat: "pocket" });
P({ id: "mWallV", layer: "mCase", shape: "box", size: [0.04, 0.5, 0.18], pos: [0, R2(MY + 2.0), 0], at: [mx0 - 0.01, mx1 + 0.01].flatMap((x) => Array.from({ length: 12 }, (_, i) => [R2(x), 0, R2(-8 + i * 0.5)])), mat: "pocket" });
// 前面板（+z）：12 個 2.5 吋硬碟抽取盒、掛耳、電源鈕
BOX("mFront", "mCase", mx0, mx1, MY, MY + MH, mz1 - 0.3, mz1, "rack");
P({ id: "mBay", layer: "mCase", shape: "box", size: [1.45, 3.4, 0.08], pos: [0, R2(MY + 2.2), R2(mz1 + 0.02)], at: Array.from({ length: 12 }, (_, i) => [R2(mx0 + 1.6 + i * 1.6), 0, 0]), mat: "bezel" });
P({ id: "mBayL", layer: "mCase", shape: "box", size: [0.25, 0.15, 0.04], pos: [0, R2(MY + 3.6), R2(mz1 + 0.07)], at: Array.from({ length: 12 }, (_, i) => [R2(mx0 + 1.4 + i * 1.6), 0, 0]), mat: "okLamp" });
P({ id: "mBayH", layer: "mCase", shape: "box", size: [1.1, 0.35, 0.08], pos: [0, R2(MY + 1.0), R2(mz1 + 0.07)], at: Array.from({ length: 12 }, (_, i) => [R2(mx0 + 1.6 + i * 1.6), 0, 0]), mat: "steel2" });
P({ id: "mEar", layer: "mCase", shape: "box", size: [1.2, MH, 0.15], pos: [0, R2(MY + MH / 2), R2(mz1 - 0.05)], at: [[R2(mx0 - 0.6), 0, 0], [R2(mx1 + 0.6), 0, 0]], mat: "steel2" });
// 背面（-z）：兩個電源供應器、管理網路孔、擴充槽擋片
P({ id: "mPsuR", layer: "mCase", shape: "box", size: [3.6, 1.8, 9], pos: [0, R2(MY + 1.0), R2(mz0 + 4.6)], at: [[R2(mx1 - 2.2), 0, 0], [R2(mx1 - 2.2), 2.0, 0]], mat: "dark" });
P({ id: "mPsuG", layer: "mCase", shape: "box", size: [3.2, 0.04, 0.12], pos: [R2(mx1 - 2.2), 0, 0], at: [1.92, 3.92].flatMap((y) => Array.from({ length: 10 }, (_, i) => [0, R2(MY + y), R2(mz0 + 1 + i * 0.75)])), mat: "pocket" });
P({ id: "mSlotC", layer: "mCase", shape: "box", size: [0.9, 3.2, 0.08], pos: [0, R2(MY + 2.0), R2(mz0 - 0.05)], at: Array.from({ length: 6 }, (_, i) => [R2(mx0 + 1.5 + i * 1.3), 0, 0]), mat: "steel2" });
// 中段風扇牆（6 顆 40 mm）
const M_FAN = [];
for (let i = 0; i < 6; i++) M_FAN.push(...FAN(`mFan${i}`, "mCase", R2(mx0 + 1.9 + i * 3.64), R2(MY + 2.3), 9.6, 3.4));
BOX("mFanCg", "mCase", mx0 + 0.15, mx1 - 0.15, MY + 0.12, MY + 0.4, 8.6, 10.2, "rubber");
// 蓋板已拆下（不入鏡）；背面上緣卡榫與鉸鏈座
P({ id: "mLidTab", layer: "mCase", shape: "box", size: [1.6, 0.3, 0.5], pos: [MX, 1.0, R2(mz0 - 1.4)], mat: "rubber" });
P({ id: "mHinge", layer: "mCase", shape: "box", size: [1.4, 0.3, 0.25], pos: [0, R2(MY + MH - 0.15), R2(mz0 + 0.1)], at: [[R2(MX - 7), 0, 0], [R2(MX + 7), 0, 0]], mat: "steel" });
// 主機板（佔機殼前方風扇以後的整片地板）：走線貼圖、過孔、銲墊、螺絲孔、記憶體插槽、供電
LAY("mBoard", [20, 1, MX, 1]);
const MB = MY + 0.36, mbx0 = mx0 + 0.4, mbx1 = mx1 - 4.6, mbz0 = mz0 + 0.5, mbz1 = 7.8;
P({ id: "mStand", layer: "mBoard", shape: "cyl", size: [0.2, 0.22], rot: V, pos: [0, R2(MY + 0.23), 0], at: [[mbx0 + 0.5, mbz0 + 0.5], [mbx1 - 0.5, mbz0 + 0.5], [mbx0 + 0.5, mbz1 - 0.5], [mbx1 - 0.5, mbz1 - 0.5], [MX - 1, -4]].map(([x, z]) => [R2(x), 0, R2(z)]), mat: "chrome" });
BOX("mPcb", "mBoard", mbx0, mbx1, MB - 0.12, MB, mbz0, mbz1, "pcbT");
P({ id: "mVia", layer: "mBoard", shape: "cyl", size: [0.05, 0.012], rot: V, pos: [0, R2(MB + 0.006), 0], at: Array.from({ length: 90 }, () => [R2(mbx0 + 0.3 + rnd() * (mbx1 - mbx0 - 0.6)), 0, R2(mbz0 + 0.3 + rnd() * (mbz1 - mbz0 - 0.6))]), mat: "padAu" });
P({ id: "mSmd", layer: "mBoard", shape: "box", size: [0.16, 0.05, 0.08], pos: [0, R2(MB + 0.025), 0], at: Array.from({ length: 70 }, () => [R2(mbx0 + 0.4 + rnd() * (mbx1 - mbx0 - 0.8)), 0, R2(mbz0 + 0.4 + rnd() * (mbz1 - mbz0 - 0.8))]), mat: "dram" });
P({ id: "mHoleR", layer: "mBoard", shape: "tube", size: [0.3, 0.16, 0.03], rot: V, pos: [0, R2(MB + 0.01), 0], at: [[mbx0 + 0.5, mbz0 + 0.5], [mbx1 - 0.5, mbz0 + 0.5], [mbx0 + 0.5, mbz1 - 0.5], [mbx1 - 0.5, mbz1 - 0.5]].map(([x, z]) => [R2(x), 0, R2(z)]), mat: "padAu" });
// 處理器位兩側記憶體插槽（各 4 條）＋供電電感
const CPUX = R2(MX + 3.4), CPUZ = -3.0;
P({ id: "mDimmS", layer: "mBoard", shape: "box", size: [0.3, 0.35, 5.2], pos: [0, R2(MB + 0.18), CPUZ], at: [-3.4, -3.0, -2.6, -2.2, 2.2, 2.6, 3.0, 3.4].map((dx) => [R2(CPUX + dx), 0, 0]), mat: "dark" });
P({ id: "mDimmK", layer: "mBoard", shape: "box", size: [0.32, 0.5, 0.3], pos: [0, R2(MB + 0.25), 0], at: [-3.4, -3.0, -2.6, -2.2, 2.2, 2.6, 3.0, 3.4].flatMap((dx) => [[R2(CPUX + dx), 0, R2(CPUZ - 2.75)], [R2(CPUX + dx), 0, R2(CPUZ + 2.75)]]), mat: "panel" });
// 12-04 r2（機構必改 5）：插上 8 條記憶體（4 對，板厚＋兩面顆粒），不再只是空插槽
[-3.4, -3.0, -2.6, -2.2, 2.2, 2.6, 3.0, 3.4].forEach((dx, i) => DIMM(`mDm${i}`, "mBoard", R2(CPUX + dx), R2(MB + 0.05), CPUZ, 5.0, 1.5, false));
P({ id: "mInd", layer: "mBoard", shape: "box", size: [0.55, 0.5, 0.55], pos: [0, R2(MB + 0.25), R2(CPUZ - 4.0)], at: Array.from({ length: 6 }, (_, i) => [R2(CPUX - 1.6 + i * 0.65), 0, 0]), mat: "ind" });
P({ id: "mCapE", layer: "mBoard", shape: "cyl", size: [0.2, 0.6], rot: V, pos: [0, R2(MB + 0.3), R2(CPUZ - 4.8)], at: Array.from({ length: 6 }, (_, i) => [R2(CPUX - 1.6 + i * 0.65), 0, 0]), mat: "cap" });
// 虛線格（位置格）：繪圖晶片大格×4（左半，2×2）、處理器中格×1、網路晶片小格×1；格內接口座
LAY("mGrid", [20, 1, MX, 1.2]);
const GY = R2(MB + 0.06);
const GCELL = [[mbx0 + 0.6, MX - 1.6, mbz0 + 0.6, -3.4], [mbx0 + 0.6, MX - 1.6, -2.8, mbz1 - 0.6]];
const GPUC = [];
GCELL.forEach(([x0, x1, z0, z1], r) => { const xm = R2((x0 + x1) / 2); GPUC.push([x0, xm - 0.25, z0, z1], [xm + 0.25, x1, z0, z1]); });
GPUC.forEach(([x0, x1, z0, z1], i) => DASHRECT(`mGG${i}`, "mGrid", R2(x0), R2(x1), R2(z0), R2(z1), GY, 0.1, 0.5, 0.3));
const CPUC = [CPUX - 1.8, CPUX + 1.8, CPUZ - 2.0, CPUZ + 2.0], DPUC = [R2(mbx1 - 3.4), R2(mbx1 - 0.4), mbz0 + 0.6, mbz0 + 4.6];
DASHRECT("mGC", "mGrid", R2(CPUC[0]), R2(CPUC[1]), R2(CPUC[2]), R2(CPUC[3]), GY, 0.1, 0.4, 0.25);
DASHRECT("mGD", "mGrid", DPUC[0], DPUC[1], R2(DPUC[2]), R2(DPUC[3]), GY, 0.1, 0.35, 0.2);
// 接口座：繪圖晶片位＝長插槽（PCIe 樣式，金色接腳列）；處理器位＝針腳座（插座框＋針腳陣列＋壓桿）；網路晶片位＝短插槽
LAY("mSock", [20, 1, MX, 1.2]);
GPUC.forEach(([x0, x1, z0, z1], i) => {
  const xm = R2((x0 + x1) / 2);
  BOX(`mSl${i}`, "mSock", xm - 2.1, xm + 2.1, MB, MB + 0.4, z1 - 1.0, z1 - 0.6, "dark");
  P({ id: `mSlP${i}`, layer: "mSock", shape: "box", size: [0.05, 0.02, 0.12], pos: [0, R2(MB + 0.41), R2(z1 - 0.8)], at: Array.from({ length: 28 }, (_, k) => [R2(xm - 1.95 + k * 0.145), 0, 0]), mat: "pin" });
  P({ id: `mSlK${i}`, layer: "mSock", shape: "box", size: [0.3, 0.5, 0.5], pos: [R2(xm + 2.25), R2(MB + 0.25), R2(z1 - 0.8)], mat: "panel" });
  P({ id: `mPwrC${i}`, layer: "mSock", shape: "box", size: [0.9, 0.45, 0.5], pos: [R2(xm - 1.2), R2(MB + 0.23), R2(z0 + 0.8)], mat: "dark" });
});
BOX("mCpuFr", "mSock", CPUC[0] + 0.2, CPUC[1] - 0.2, MB, MB + 0.15, CPUC[2] + 0.2, CPUC[3] - 0.2, "steel2");
P({ id: "mCpuPin", layer: "mSock", shape: "box", size: [0.04, 0.06, 0.04], pos: [0, R2(MB + 0.18), 0], at: Array.from({ length: 13 * 15 }, (_, k) => [R2(CPUC[0] + 0.6 + (k % 13) * 0.2), 0, R2(CPUC[2] + 0.6 + Math.floor(k / 13) * 0.19)]), mat: "pin" });
P({ id: "mCpuLvr", layer: "mSock", shape: "cyl", size: [0.06, 3.2], pos: [R2(CPUC[1] - 0.1), R2(MB + 0.22), CPUZ], mat: "steel" });
const DPX = R2((DPUC[0] + DPUC[1]) / 2);
// S-04 機構複審 r1 必改 5：網路卡改成直立插卡——主機板上沿前後方向（z）的插槽（黑色長座＋金色接腳列），卡片垂直插入、檔板貼在後牆內側、網路孔朝後面板
const NZ0 = R2(mz0 + 0.3), NZ1 = R2(mz0 + 5.0);
BOX("mDpSl", "mSock", DPX - 0.2, DPX + 0.2, MB, MB + 0.4, NZ0 + 0.5, NZ1 - 0.2, "dark");
P({ id: "mDpSlP", layer: "mSock", shape: "box", size: [0.1, 0.02, 0.05], pos: [DPX, R2(MB + 0.41), 0], at: Array.from({ length: 22 }, (_, k) => [0, 0, R2(NZ0 + 0.65 + k * 0.17)]), mat: "pin" });
// 地板走線（銅色細線，連三種位置）
LAY("mTrace", [20, 1, MX, 1]);
const TRY = R2(MB + 0.015);
const trz = (x, z0, z1, id) => P({ id, layer: "mTrace", shape: "box", size: [0.08, 0.02, R2(Math.abs(z1 - z0))], pos: [R2(x), TRY, R2((z0 + z1) / 2)], at: [[0, 0, 0], [0.18, 0, 0], [0.36, 0, 0]], mat: "cuB" });
const trx = (z, x0, x1, id) => P({ id, layer: "mTrace", shape: "box", size: [R2(Math.abs(x1 - x0)), 0.02, 0.08], pos: [R2((x0 + x1) / 2), TRY, R2(z)], at: [[0, 0, 0], [0, 0, 0.18], [0, 0, 0.36]], mat: "cuB" });
trx(-3.2, MX - 1.6, CPUC[0], "mTrA"); trx(-0.9, MX - 1.6, CPUC[0], "mTrB");
trz(CPUX + 0.2, CPUC[2], DPUC[3] - 1.4, "mTrC"); trx(DPUC[3] - 1.4, CPUX + 0.2, DPX, "mTrD");
trz(MX - 5.6, -3.4, -2.8, "mTrE"); trz(mbx0 + 2.6, -3.4, -2.8, "mTrF");
// 模組（選配用）：繪圖晶片卡×4、處理器、網路晶片卡
const GPUMOD = (id, x0, x1, z0, z1) => {
  LAY(id, [x1 - x0, 1.5, (x0 + x1) / 2, 2]); const xm = R2((x0 + x1) / 2), y = R2(MB + 0.42);
  BOX(`${id}Pcb`, id, x0 + 0.25, x1 - 0.25, y, y + 0.12, z0 + 0.3, z1 - 0.4, "pcbT");
  BOX(`${id}Sh`, id, x0 + 0.35, x1 - 0.35, y + 0.12, y + 1.4, z0 + 0.5, z1 - 1.4, "band");
  P({ id: `${id}Fin`, layer: id, shape: "box", size: [0.06, 0.12, R2(z1 - z0 - 2.4)], pos: [0, R2(y + 1.46), R2((z0 + z1) / 2 - 0.45)], at: Array.from({ length: Math.floor((x1 - x0 - 1) / 0.3) }, (_, k) => [R2(x0 + 0.6 + k * 0.3), 0, 0]), mat: "alu" });
  P({ id: `${id}Gl`, layer: id, shape: "box", size: [R2(x1 - x0 - 1.0), 0.04, 0.25], pos: [xm, R2(y + 1.42), R2(z1 - 1.55)], mat: "nvGlow" });
  P({ id: `${id}Pw`, layer: id, shape: "box", size: [0.9, 0.5, 0.45], pos: [R2(xm - 1.2), R2(y + 0.4), R2(z0 + 0.8)], mat: "dark" });
  P({ id: `${id}Au`, layer: id, shape: "box", size: [3.8, 0.13, 0.3], pos: [xm, R2(y + 0.06), R2(z1 - 0.8)], mat: "padAu" });
  P({ id: `${id}Scr`, layer: id, shape: "cyl", size: [0.12, 0.1], rot: V, pos: [0, R2(y + 1.45), 0], at: [[x0 + 0.6, z0 + 0.7], [x1 - 0.6, z0 + 0.7], [x0 + 0.6, z1 - 1.6], [x1 - 0.6, z1 - 1.6]].map(([x, z]) => [R2(x), 0, R2(z)]), mat: "chrome" });
};
GPUC.forEach((c, i) => GPUMOD(`mG${i}`, ...c));
LAY("mCpu", [3.6, 1, CPUX, 1.6]);
CHIP("mCpuC", "mCpu", CPUX, R2(MB + 0.2), CPUZ, 3.0, 3.4, { lid: 0.82, lt: 0.25, nb: 9 });
BOX("mCpuHb", "mCpu", CPUX - 1.3, CPUX + 1.3, MB + 0.45, MB + 0.68, CPUZ - 1.5, CPUZ + 1.5, "cu");   // 12-04 r2：散熱器銅底座＋固定架＋四顆彈簧螺絲
P({ id: "mCpuHk", layer: "mCpu", shape: "box", size: [3.2, 0.12, 0.3], pos: [CPUX, R2(MB + 0.6), 0], at: [[0, 0, R2(CPUZ - 1.65)], [0, 0, R2(CPUZ + 1.65)]], mat: "steel" });
P({ id: "mCpuHsc", layer: "mCpu", shape: "cyl", size: [0.13, 0.4], rot: V, pos: [0, R2(MB + 0.75), 0], at: [[-1.45, -1.65], [1.45, -1.65], [-1.45, 1.65], [1.45, 1.65]].map(([a, b]) => [R2(CPUX + a), 0, R2(CPUZ + b)]), mat: "chrome" });
// S-04 機構 r2 必改 3：散熱器改成直立鋁鰭片（沿前後方向，配合風扇吹的方向）＋頂部壓條，四角彈簧螺絲沿用 mCpuHsc
P({ id: "mCpuHs", layer: "mCpu", shape: "box", size: [0.05, 1.3, 2.9], pos: [0, R2(MB + 1.35), CPUZ], at: Array.from({ length: 13 }, (_, k) => [R2(CPUX - 1.2 + k * 0.2), 0, 0]), mat: "alu" });
P({ id: "mCpuHt", layer: "mCpu", shape: "box", size: [2.6, 0.05, 0.18], pos: [CPUX, R2(MB + 2.02), 0], at: [[0, 0, R2(CPUZ - 1.3)], [0, 0, R2(CPUZ + 1.3)]], mat: "steel" });
LAY("mDpu", [1, 3, DPX, 2.2]);
BOX("mDpuPcb", "mDpu", DPX - 0.03, DPX + 0.03, MB + 0.42, MB + 3.2, NZ0, NZ1, "pcbT");
BOX("mDpuAu", "mDpu", DPX - 0.04, DPX + 0.04, MB + 0.3, MB + 0.52, NZ0 + 0.55, NZ1 - 0.3, "padAu");
P({ id: "mDpuHs", layer: "mDpu", shape: "box", size: [0.45, 1.4, 0.06], pos: [R2(DPX + 0.27), R2(MB + 1.9), 0], at: Array.from({ length: 9 }, (_, k) => [0, 0, R2(NZ0 + 1.9 + k * 0.2)]), mat: "alu" });
BOX("mDpuHb", "mDpu", DPX + 0.03, DPX + 0.08, MB + 1.2, MB + 2.6, NZ0 + 1.85, NZ0 + 3.65, "cu");
P({ id: "mDpuSmd", layer: "mDpu", shape: "box", size: [0.05, 0.18, 0.28], pos: [R2(DPX - 0.055), 0, 0], at: Array.from({ length: 10 }, (_, k) => [0, R2(MB + 0.9 + (k % 3) * 0.7), R2(NZ0 + 1.2 + Math.floor(k / 3) * 0.9)]), mat: "dram" });
BOX("mDpuBr", "mDpu", DPX - 0.12, DPX + 0.55, MB + 0.25, MB + 3.7, mz0 + 0.15, mz0 + 0.21, "steel2");
P({ id: "mDpuCage", layer: "mDpu", shape: "box", size: [0.5, 0.55, 0.9], pos: [R2(DPX + 0.25), 0, R2(mz0 + 0.6)], at: [[0, R2(MB + 1.5), 0], [0, R2(MB + 2.4), 0]], mat: "steel2" });
P({ id: "mDpuPort", layer: "mDpu", shape: "box", size: [0.38, 0.4, 0.03], pos: [R2(DPX + 0.25), 0, R2(mz0 + 0.13)], at: [[0, R2(MB + 1.5), 0], [0, R2(MB + 2.4), 0]], mat: "pocket" });
P({ id: "mDpuLed", layer: "mDpu", shape: "box", size: [0.1, 0.08, 0.03], pos: [R2(DPX + 0.25), 0, R2(mz0 + 0.12)], at: [[0, R2(MB + 3.0), 0]], mat: "okLamp" });
// 縮圖牆（40 個低面數機殼正視圖，5 列×8 行，灰階只有輪廓）
// 12-04 r2（物理必改 4）：縮圖牆改成立在機殼後方地面上的展示看板：退到 z −36、底緣離地 2.4，五支立柱＋長底座腳＋斜撐＋橫樑，不再懸在機殼上
LAY("mWall", [44, 18, MX, 11]);
const WZ = -36, WY = -1.2, WAT = Array.from({ length: 40 }, (_, i) => [R2(MX - 19.25 + (i % 8) * 5.5), R2(4 + WY + Math.floor(i / 8) * 3.3), WZ]);
P({ id: "mWallBg", layer: "mWall", shape: "box", size: [46, 17.2, 0.2], pos: [MX, R2(2.4 + 8.6), WZ - 0.3], mat: "band" });
P({ id: "mWallFr", layer: "mWall", shape: "box", size: [46.4, 0.3, 0.4], pos: [MX, 0, R2(WZ - 0.3)], at: [[0, 2.35, 0], [0, 19.65, 0]], mat: "steel2" });
P({ id: "mWallPost", layer: "mWall", shape: "box", size: [0.5, 19.8, 0.5], pos: [0, 9.9, R2(WZ - 0.7)], at: [-23, -11.5, 0, 11.5, 23].map((x) => [R2(MX + x), 0, 0]), mat: "steel2" });
P({ id: "mWallFt", layer: "mWall", shape: "box", size: [1.0, 0.35, 6.0], pos: [0, 0.175, R2(WZ - 0.7)], at: [-23, -11.5, 0, 11.5, 23].map((x) => [R2(MX + x), 0, 0]), mat: "steel" });
P({ id: "mWallPad", layer: "mWall", shape: "cyl", size: [0.35, 0.12], rot: V, pos: [0, 0.06, 0], at: [-23, -11.5, 0, 11.5, 23].flatMap((x) => [[R2(MX + x), 0, R2(WZ + 2.0)], [R2(MX + x), 0, R2(WZ - 3.4)]]), mat: "rubber" });
P({ id: "mWallBr", layer: "mWall", shape: "box", size: [0.25, 0.25, 4.0], rot: [-50, 0, 0], pos: [0, 1.6, R2(WZ - 2.0)], at: [-23, -11.5, 0, 11.5, 23].map((x) => [R2(MX + x), 0, 0]), mat: "steel" });
P({ id: "mWallBox", layer: "mWall", shape: "box", size: [4.8, 2.6, 0.3], pos: [0, 0, 0], at: WAT, mat: "thumb" });
P({ id: "mWallIn", layer: "mWall", shape: "box", size: [4.4, 2.2, 0.05], pos: [0, 0, 0.18], at: WAT, mat: "panel2" });
P({ id: "mWallMod", layer: "mWall", shape: "box", size: [0.9, 0.7, 0.06], pos: [0, 0, 0.22], at: WAT.flatMap(([x, y, z], i) => Array.from({ length: 1 + (i * 7) % 4 }, (_, k) => [R2(x - 1.6 + k * 1.05), R2(y + ((i + k) % 2 ? 0.45 : -0.45)), z])), mat: "thumb" });


// S-04 機構 r2 必改 2：2U 上蓋（裝完零件後蓋上：從上方放下、往前推到卡榫、上蓋接縫與前段通風孔、後緣兩顆手轉螺絲）
LAY("mLid", [22, 1, MX, MY + MH]);
BOX("mLidP", "mLid", mx0, mx1, MY + MH, MY + MH + 0.1, mz0, mz1 - 0.3, "steel2");
P({ id: "mLidS", layer: "mLid", shape: "box", size: [R2(MW - 0.2), 0.02, 0.06], pos: [MX, R2(MY + MH + 0.11), 0], at: [-6, 3].map((z) => [0, 0, z]), mat: "seam" });
P({ id: "mLidV", layer: "mLid", shape: "box", size: [1.6, 0.02, 0.18], pos: [0, R2(MY + MH + 0.11), 0], at: Array.from({ length: 10 * 3 }, (_, i) => [R2(mx0 + 2 + (i % 10) * 1.9), 0, R2(mz1 - 2 - Math.floor(i / 10) * 0.45)]), mat: "pocket" });
P({ id: "mLidScr", layer: "mLid", shape: "cyl", size: [0.25, 0.2], rot: V, pos: [0, R2(MY + MH + 0.2), R2(mz0 + 0.8)], at: [[R2(MX - 6), 0, 0], [R2(MX + 6), 0, 0]], mat: "chrome" });
P({ id: "mLidTabF", layer: "mLid", shape: "box", size: [2.0, 0.08, 0.5], pos: [MX, R2(MY + MH + 0.14), R2(mz0 + 1.6)], mat: "rubber" });
// ═════ 站 H：八顆繪圖晶片主板（1 單位≈2 cm）═════
const GX = 180, HB = 1.2;
LAY("hBoard", [24, 2, GX, 1.5]);
BOX("hTray", "hBoard", GX - 11.5, GX + 11.5, 0.3, 0.45, -14.5, 14.5, "steel2");
P({ id: "hStand", layer: "hBoard", shape: "cyl", size: [0.25, R2(HB - 0.45 - 0.25)], rot: V, pos: [0, R2((HB - 0.25 + 0.45) / 2), 0], at: [-9.8, -3.3, 3.3, 9.8].flatMap((x) => [-12.2, 0, 12.2].map((z) => [GX + x, 0, z])), mat: "chrome" });
BOX("hPcb", "hBoard", GX - 10.6, GX + 10.6, HB - 0.25, HB, -13, 13, "pcbT");
P({ id: "hHole", layer: "hBoard", shape: "tube", size: [0.36, 0.2, 0.03], rot: V, pos: [0, R2(HB + 0.01), 0], at: [-9.8, -3.3, 3.3, 9.8].flatMap((x) => [-12.2, 0, 12.2].map((z) => [GX + x, 0, z])), mat: "padAu" });
P({ id: "hVia", layer: "hBoard", shape: "cyl", size: [0.05, 0.012], rot: V, pos: [0, R2(HB + 0.006), 0], at: Array.from({ length: 160 }, () => [R2(GX - 10.2 + rnd() * 20.4), 0, R2(-12.6 + rnd() * 25.2)]), mat: "padAu" });
P({ id: "hSmd", layer: "hBoard", shape: "box", size: [0.18, 0.06, 0.09], pos: [0, R2(HB + 0.03), 0], at: Array.from({ length: 120 }, () => [R2(GX - 10.2 + rnd() * 20.4), 0, R2(-12.6 + rnd() * 25.2)]), mat: "dram" });
P({ id: "hSilk", layer: "hBoard", shape: "box", size: [1.2, 0.01, 0.07], pos: [0, R2(HB + 0.005), 0], at: [-7.8, -2.6, 2.6, 7.8].flatMap((x) => [[GX + x - 1.5, 0, -12.4], [GX + x - 1.5, 0, 4.6]]), mat: "silk" });
// 後緣（-z）高密度連接器＋供電銅排
P({ id: "hEdge", layer: "hBoard", shape: "box", size: [3.6, 0.9, 1.0], pos: [0, R2(HB + 0.45), -13.6], at: [-7.5, -2.5, 2.5, 7.5].map((x) => [GX + x, 0, 0]), mat: "dark" });
P({ id: "hEdgeP", layer: "hBoard", shape: "box", size: [3.3, 0.05, 0.06], pos: [0, R2(HB + 0.92), 0], at: [-7.5, -2.5, 2.5, 7.5].flatMap((x) => [-13.9, -13.7, -13.5, -13.3].map((z) => [GX + x, 0, z])), mat: "pin" });
P({ id: "hBus", layer: "hBoard", shape: "box", size: [1.0, 0.5, 1.4], pos: [0, R2(HB + 0.25), -12.4], at: [-10, 10].map((x) => [GX + x * 0.98, 0, 0]), mat: "cu" });
P({ id: "hBusScr", layer: "hBoard", shape: "cyl", size: [0.16, 0.12], rot: V, pos: [0, R2(HB + 0.56), 0], at: [-10, 10].flatMap((x) => [[GX + x * 0.98, 0, -12.8], [GX + x * 0.98, 0, -12.0]]), mat: "chrome" });
// 12-04 r2（機構必改 4）：主板左右短邊補 OAM 高速連接器（黑色長座＋金色接腳列）與電源接頭（白色方座＋插針）
P({ id: "hSideC", layer: "hBoard", shape: "box", size: [0.8, 0.7, 4.0], pos: [0, R2(HB + 0.35), 0], at: [-10.1, 10.1].flatMap((x) => [-6.5, 6.5].map((z) => [GX + x, 0, z])), mat: "dark" });
P({ id: "hSideCP", layer: "hBoard", shape: "box", size: [0.06, 0.04, 3.6], pos: [0, R2(HB + 0.72), 0], at: [-10.1, 10.1].flatMap((x) => [-6.5, 6.5].flatMap((z) => [-0.2, 0, 0.2].map((d) => [R2(GX + x + d), 0, z]))), mat: "pin" });
P({ id: "hSidePw", layer: "hBoard", shape: "box", size: [0.9, 0.6, 1.4], pos: [0, R2(HB + 0.3), 0], at: [-10.0, 10.0].map((x) => [GX + x, 0, 0]), mat: "panel" });
P({ id: "hSidePwP", layer: "hBoard", shape: "box", size: [0.1, 0.1, 0.1], pos: [0, R2(HB + 0.62), 0], at: [-10.0, 10.0].flatMap((x) => [-0.4, 0, 0.4].flatMap((z) => [-0.2, 0.2].map((d) => [R2(GX + x + d), 0, z]))), mat: "pin" });
// 八顆繪圖晶片模組（2×4）：載板、晶片＋旁邊記憶體堆疊（散熱片下看不到，只在邊緣露出錫球與電容）、銅底座＋鰭片散熱器、頂蓋（發光用）、四顆彈簧螺絲、兩側供電電感
const HGX_COL = [-7.8, -2.6, 2.6, 7.8], HGX_ROW = [-8.6, 8.6];
const HG = [];
HGX_ROW.forEach((z, r) => HGX_COL.forEach((xo, c) => HG.push({ x: R2(GX + xo), z, k: r * 4 + c })));
HG.forEach(({ x, z, k }) => {
  const id = `hG${k}`; LAY(id, [5, 4, x, 3]);
  BOX(`${id}Sub`, id, x - 2.35, x + 2.35, HB, HB + 0.18, z - 3.4, z + 3.4, "sm");
  P({ id: `${id}Ball`, layer: id, shape: "sphere", size: [0.07], pos: [0, R2(HB + 0.02), 0], at: Array.from({ length: 24 }, (_, i) => [R2(x - 2.25 + (i % 12) * 0.41), 0, R2(i < 12 ? z - 3.32 : z + 3.32)]), mat: "solder" });
  P({ id: `${id}Cap`, layer: id, shape: "box", size: [0.14, 0.08, 0.08], pos: [0, R2(HB + 0.22), 0], at: Array.from({ length: 16 }, (_, i) => [R2(x - 2.1 + (i % 8) * 0.6), 0, R2(i < 8 ? z - 3.15 : z + 3.15)]), mat: "padAu" });
  BOX(`${id}Cu`, id, x - 2.1, x + 2.1, HB + 0.18, HB + 0.55, z - 2.9, z + 2.9, "cu");
  P({ id: `${id}Fin`, layer: id, shape: "box", size: [0.07, 2.8, 5.6], pos: [0, R2(HB + 1.95), z], at: Array.from({ length: 15 }, (_, i) => [R2(x - 1.96 + i * 0.28), 0, 0]), mat: "alu" });
  P({ id: `${id}Top`, layer: id, shape: "box", size: [4.2, 0.1, 0.35], pos: [x, R2(HB + 3.4), 0], at: [[0, 0, R2(z - 2.75)], [0, 0, R2(z + 2.75)]], mat: "alu" });   // 鰭片兩端壓條（上方看得到鰭片）
  OUTLINE(`${id}Edge`, id, x - 2.08, x + 2.08, z - 2.88, z + 2.88, R2(HB + 3.38), 0.07, "alu");   // 12-04 r2：念到時只亮這圈邊緣亮線，鰭片維持金屬色
  P({ id: `${id}Hp`, layer: id, shape: "cyl", size: [0.16, 4.0], rot: HX, pos: [x, R2(HB + 0.75), 0], at: [-1.6, 0, 1.6].map((dz) => [0, 0, R2(z + dz)]), mat: "cu" });
  P({ id: `${id}Scr`, layer: id, shape: "cyl", size: [0.16, 0.35], rot: V, pos: [0, R2(HB + 0.7), 0], at: [[-2.2, -3.1], [2.2, -3.1], [-2.2, 3.1], [2.2, 3.1]].map(([a, b]) => [R2(x + a), 0, R2(z + b)]), mat: "chrome" });
  P({ id: `${id}Spr`, layer: id, shape: "tube", size: [0.2, 0.14, 0.3], rot: V, pos: [0, R2(HB + 0.5), 0], at: [[-2.2, -3.1], [2.2, -3.1], [-2.2, 3.1], [2.2, 3.1]].map(([a, b]) => [R2(x + a), 0, R2(z + b)]), mat: "steel" });
  P({ id: `${id}Ind`, layer: id, shape: "box", size: [0.32, 0.36, 0.42], pos: [0, R2(HB + 0.18), 0], at: Array.from({ length: 8 }, (_, i) => [R2(x + (i < 4 ? -2.48 : 2.48)), 0, R2(z - 1.8 + (i % 4) * 1.2)]), mat: "ind" });
});
// 中央四顆交換晶片（小散熱片）
const HSW = [-6, -2, 2, 6].map((xo) => R2(GX + xo));
LAY("hSw", [16, 1.5, GX, 2]);
HSW.forEach((x, i) => { CHIP(`hSw${i}`, "hSw", x, HB, 0, 2.6, 2.6, { lid: 0.8, lt: 0.18, nb: 9 });
  P({ id: `hSw${i}Fin`, layer: "hSw", shape: "box", size: [0.06, 0.6, 1.9], pos: [0, R2(HB + 0.9), 0], at: Array.from({ length: 8 }, (_, k) => [R2(x - 0.95 + k * 0.27), 0, 0]), mat: "alu" }); });
// 高速通道走線（靜態銅線＋念到時一條條亮起的發光線）
LAY("hLink", [21, 0.5, GX, 1.3]);
const LKY = R2(HB + 0.02);
const HLINKS = [];
HG.forEach(({ x, z, k }) => { const zi = z < 0 ? z + 3.4 : z - 3.4, zs = z < 0 ? -1.3 : 1.3;
  HSW.forEach((sx, j) => { const xa = R2(x - 1.2 + j * 0.8);
    HLINKS.push({ id: `hL${k}${j}`, pts: [[xa, LKY, R2(zi)], [xa, LKY, R2((zi + zs) / 2)], [R2(sx - 0.9 + (k % 4) * 0.6), LKY, R2((zi + zs) / 2)], [R2(sx - 0.9 + (k % 4) * 0.6), LKY, R2(zs)]] }); }); });
HLINKS.forEach(({ id, pts }) => { for (let i = 0; i < pts.length - 1; i++) { const [a, , c] = pts[i], [b, , d] = pts[i + 1]; if (Math.abs(a - b) < 1e-6 && Math.abs(c - d) < 1e-6) continue;
  P({ id: `${id}s${i}`, layer: "hLink", shape: "box", size: [R2(Math.max(0.06, Math.abs(b - a))), 0.02, R2(Math.max(0.06, Math.abs(d - c)))], pos: [R2((a + b) / 2), LKY, R2((c + d) / 2)], mat: "cuB" }); } });
// 外圍：機殼框（四片面板＋通風孔＋把手＋螺絲）、電源供應器（右後方）、風扇牆（前方 6 顆）
// 12-04 r2（機構必改 2、物理必改 6）：機殼底盤屬主板這層（主板一開始就放在底盤上）；左右側板、後板各自一層，由四周水平合攏，
// 側板有通風孔、把手、螺絲、導軌、上緣折邊；電源改成三顆有格柵、插座、拉把、線束的電源供應器模組（PSUMOD）
const hcx0 = GX - 12.4, hcx1 = GX + 12.4, hcz0 = -19, hcz1 = 15.2, hcH = 5.4;
BOX("hCaseFl", "hBoard", hcx0, hcx1, 0.05, 0.3, hcz0, hcz1, "gunm");   // 12-04 r3（機構 r2 必改 3）：機殼改深一階的槍灰金屬，和淺色背景分得開
// 底盤露出的邊條：後段電源艙底的通風孔陣列、四周固定螺絲、主板兩側的導槽（俯視看得到）
P({ id: "hCaseFlG", layer: "hBoard", shape: "box", size: [0.7, 0.03, 0.22], pos: [0, 0.315, 0], at: Array.from({ length: 12 * 5 }, (_, i) => [R2(GX - 10.6 + (i % 12) * 1.9), 0, R2(-18.4 + Math.floor(i / 12) * 0.75)]), mat: "pocket" });
P({ id: "hCaseFlS", layer: "hBoard", shape: "cyl", size: [0.2, 0.06], rot: V, pos: [0, 0.33, 0], at: [-18.6, -14.8, -9, -3, 3, 9, 14.8].flatMap((z) => [[R2(hcx0 + 0.65), 0, z], [R2(hcx1 - 0.65), 0, z]]), mat: "chrome" });
P({ id: "hCaseFlR", layer: "hBoard", shape: "box", size: [0.14, 0.12, R2(hcz1 - hcz0 - 1.2)], pos: [0, 0.36, R2((hcz0 + hcz1) / 2)], at: [[R2(hcx0 + 0.32), 0, 0], [R2(hcx1 - 0.32), 0, 0]], mat: "dark" });
P({ id: "hCaseFlV", layer: "hBoard", shape: "box", size: [0.6, 0.02, 0.12], pos: [0, 0.31, 0], at: Array.from({ length: 24 }, (_, i) => [R2(GX - 11.6 + (i % 2) * 22.6 + 0), 0, R2(-16 + Math.floor(i / 2) * 2.4)]), mat: "pocket" });
for (const [lay, sx, x0w, x1w] of [["hCaseL", -1, hcx0, hcx0 + 0.18], ["hCaseR", 1, hcx1 - 0.18, hcx1]]) {
  LAY(lay, [1, 6, sx < 0 ? hcx0 : hcx1, 3]);
  const xo = sx < 0 ? hcx0 - 0.01 : hcx1 + 0.01, xi = sx < 0 ? hcx0 + 0.18 : hcx1 - 0.18;
  BOX(`${lay}W`, lay, x0w, x1w, 0.05, hcH, hcz0 + 0.18, hcz1, "gunm");
  BOX(`${lay}Lip`, lay, sx < 0 ? hcx0 : hcx1 - 0.7, sx < 0 ? hcx0 + 0.7 : hcx1, hcH - 0.12, hcH, hcz0 + 0.18, hcz1, "gunm");
  // 12-04 r3：上緣折邊（俯視最看得到的面）加通風長孔、加大螺絲；外側把手改成往外凸、靠上緣的 U 形提把（俯視看得到）
  P({ id: `${lay}LipV`, layer: lay, shape: "box", size: [0.3, 0.02, 0.9], pos: [R2(sx < 0 ? hcx0 + 0.42 : hcx1 - 0.42), R2(hcH + 0.01), 0], at: Array.from({ length: 11 }, (_, i) => [0, 0, R2(-13.5 + i * 2.5)]), mat: "pocket" });
  P({ id: `${lay}HdlU`, layer: lay, shape: "box", size: [0.7, 0.22, 3.2], pos: [R2(xo + sx * 0.55), R2(hcH - 0.5), -2], mat: "dark" });
  P({ id: `${lay}HdlP`, layer: lay, shape: "box", size: [0.6, 0.3, 0.3], pos: [R2(xo + sx * 0.3), R2(hcH - 0.5), 0], at: [[0, 0, -3.45], [0, 0, -0.55]], mat: "steel" });
  P({ id: `${lay}Vent`, layer: lay, shape: "box", size: [0.04, 0.2, 0.6], pos: [R2(xo), 0, 0], at: Array.from({ length: 30 }, (_, i) => [0, R2(1.2 + (i % 3) * 0.5), R2(-12 + Math.floor(i / 3) * 2.4)]), mat: "pocket" });
  P({ id: `${lay}Hdl`, layer: lay, shape: "box", size: [0.3, 0.6, 3.0], pos: [R2(xo + sx * 0.2), 3.2, -2], mat: "dark" });
  P({ id: `${lay}HdlB`, layer: lay, shape: "box", size: [0.3, 0.3, 0.3], pos: [R2(xo + sx * 0.08), 3.2, 0], at: [[0, 0, -3.3], [0, 0, -0.7]], mat: "steel" });
  P({ id: `${lay}Scr`, layer: lay, shape: "cyl", size: [0.12, 0.05], rot: HX, pos: [R2(xo), R2(hcH - 0.4), 0], at: [-17, -8, 0, 8, 14].map((z) => [0, 0, z]).concat([-17, -8, 0, 8, 14].map((z) => [0, -4.6, z])), mat: "chrome" });
  P({ id: `${lay}LipScr`, layer: lay, shape: "cyl", size: [0.17, 0.05], rot: V, pos: [R2(sx < 0 ? hcx0 + 0.35 : hcx1 - 0.35), R2(hcH + 0.01), 0], at: [-16, -6, 4, 13].map((z) => [0, 0, z]), mat: "chrome" });
  P({ id: `${lay}Rail`, layer: lay, shape: "box", size: [0.1, 0.5, R2(hcz1 - hcz0 - 1)], pos: [R2(xo + sx * 0.11), 2.2, R2((hcz0 + hcz1) / 2)], mat: "steel" });
}
LAY("hCaseB", [26, 6, GX, 3]);
BOX("hCaseBW", "hCaseB", hcx0, hcx1, 0.05, hcH, hcz0, hcz0 + 0.18, "gunm");
BOX("hCaseBLip", "hCaseB", hcx0, hcx1, hcH - 0.12, hcH, hcz0, hcz0 + 0.7, "gunm");
P({ id: "hCaseBLipV", layer: "hCaseB", shape: "box", size: [0.9, 0.02, 0.3], pos: [0, R2(hcH + 0.01), R2(hcz0 + 0.4)], at: Array.from({ length: 12 }, (_, i) => [R2(GX - 10.5 + i * 1.9), 0, 0]), mat: "pocket" });
P({ id: "hCaseBLipS", layer: "hCaseB", shape: "cyl", size: [0.17, 0.05], rot: V, pos: [0, R2(hcH + 0.02), R2(hcz0 + 0.4)], at: [-11.6, 0, 11.6].map((x) => [R2(GX + x), 0, 0]), mat: "chrome" });
P({ id: "hCaseBVent", layer: "hCaseB", shape: "box", size: [0.5, 0.12, 0.04], pos: [0, 0, R2(hcz0 - 0.01)], at: Array.from({ length: 4 * 10 }, (_, i) => [R2(GX - 11 + (i % 10) * 0.7), R2(2.8 + Math.floor(i / 10) * 0.45), 0]), mat: "pocket" });
P({ id: "hCaseBSlot", layer: "hCaseB", shape: "box", size: [0.7, 3.2, 0.04], pos: [0, 2.0, R2(hcz0 - 0.02)], at: Array.from({ length: 6 }, (_, i) => [R2(GX - 4 + i * 0.9 - 3), 0, 0]), mat: "steel" });
P({ id: "hCaseBPsuW", layer: "hCaseB", shape: "box", size: [10.6, 2.4, 0.06], pos: [R2(GX + 6.0), 1.3, R2(hcz0 - 0.005)], mat: "pocket" });
LAY("hPsu", [10, 4, GX + 6, 2]);
const H_PSU = [2.6, 6.0, 9.4].map((x, i) => PSUMOD(`hPsu${i}`, "hPsu", R2(GX + x), 0.3, -18.7, 3.0, 2.0, 4.2, { wire: 0.5 }));
// r2（物理複審建議）：電源接線改成獨立一層 hPwr（兩條粗電纜＋兩端插頭），電源就位後從上方落下插進主板後緣供電座（s3 念到電源後的接線動作）
LAY("hPwr", [24, 3, GX, 2]);
PIPE("hPwrCb0", "hPwr", [[GX + 2.6, 1.7, -14.4], [GX + 2.6, 3.0, -13.9], [GX + 9.6, 3.0, -13.9], [GX + 9.6, HB + 0.75, -12.5]], 0.24, "cableB", { jmat: "cableB" });
PIPE("hPwrCb1", "hPwr", [[GX + 6.0, 1.7, -14.4], [GX + 6.0, 3.4, -13.8], [GX - 9.6, 3.4, -13.8], [GX - 9.6, HB + 0.75, -12.5]], 0.24, "cableY", { jmat: "cableY" });
for (const [k, x] of [["a", 2.6], ["b", 6.0]]) BOX(`hPwrPlS${k}`, "hPwr", R2(GX + x - 0.55), R2(GX + x + 0.55), 1.2, 2.0, -14.7, -14.2, "dark");
for (const [k, x] of [["a", 9.6], ["b", -9.6]]) BOX(`hPwrPlB${k}`, "hPwr", R2(GX + x - 0.6), R2(GX + x + 0.6), HB + 0.5, HB + 1.1, -13.0, -12.1, "dark");
LAY("hFan", [24, 4, GX, 2.5]);
const H_FAN = [];
for (let i = 0; i < 6; i++) H_FAN.push(...FAN(`hFan${i}`, "hFan", R2(GX - 10.25 + i * 4.1), 2.2, 14.6, 3.9));
BOX("hFanCg", "hFan", GX - 12.2, GX + 12.2, 0.3, 0.45, 13.6, 15.0, "rubber");
BOX("hFanTop", "hFan", GX - 12.2, GX + 12.2, 4.2, 4.35, 13.6, 15.0, "steel2");
P({ id: "hFanDiv", layer: "hFan", shape: "box", size: [0.12, 3.9, 1.4], pos: [0, 2.25, 14.3], at: Array.from({ length: 7 }, (_, i) => [R2(GX - 12.3 + i * 4.1), 0, 0]), mat: "steel2" });
P({ id: "hFanTab", layer: "hFan", shape: "box", size: [0.8, 0.25, 0.3], pos: [0, 4.47, 14.3], at: Array.from({ length: 6 }, (_, i) => [R2(GX - 10.25 + i * 4.1), 0, 0]), mat: "mark" });


// ── S-03 新增（12-04）：機殼外右側的「待裝區」。r2（機構／物理複審）：處理器縮成 3.2×4.4 長方；記憶體躺平放進凹槽托盤（顆粒面朝上、金手指朝外）；
//    後方加一塊「空插槽示意板」（空處理器座＋三條空記憶體槽），看得出「要裝去哪」；全片沒有把它們裝進去的動作 ──
LAY("hWait", [38, 3, GX + 20.5, 3]);
const WX = (o) => R2(GX + o);
BOX("hWaitPad", "hWait", WX(14.8), WX(25.6), 0.05, 0.3, -11.6, 3.6, "steel2");
// 凹槽托盤：底板＋每個零件一格（四邊矮牆），零件躺在格內
BOX("hWaitTray", "hWait", WX(15.4), WX(25.2), 0.3, 0.5, -4.3, 2.7, "rubber");
const POCKET = (id, x0, x1, z0, z1) => { const wt = 0.14, wh = 0.2;
  BOX(`${id}N`, "hWait", x0 - wt, x1 + wt, 0.5, 0.5 + wh, z0 - wt, z0, "dark"); BOX(`${id}S`, "hWait", x0 - wt, x1 + wt, 0.5, 0.5 + wh, z1, z1 + wt, "dark");
  BOX(`${id}W`, "hWait", x0 - wt, x0, 0.5, 0.5 + wh, z0, z1, "dark"); BOX(`${id}E`, "hWait", x1, x1 + wt, 0.5, 0.5 + wh, z0, z1, "dark"); };
// 記憶體條（躺平版）：長邊沿 z、板面朝上；一排八顆顆粒、一顆 SPD、金手指在 +x 長邊（成排細條、偏心防呆缺口）
const DIML = (id, layer, cx, y, cz, len, wd) => {
  BOX(`${id}Bd`, layer, cx - wd / 2, cx + wd / 2, y, y + 0.07, cz - len / 2, cz + len / 2, "pcbT");
  const fz = []; for (let i = 0; i < 38; i++) { const z = R2(cz - len / 2 + 0.16 + i * ((len - 0.32) / 37)); if (Math.abs(z - (cz - len * 0.12)) < 0.1) continue; fz.push(z); }
  P({ id: `${id}Fg`, layer, shape: "box", size: [0.26, 0.085, 0.055], pos: [R2(cx + wd / 2 - 0.15), R2(y + 0.04), 0], at: fz.map((z) => [0, 0, z]), mat: "padAu" });
  P({ id: `${id}Ic`, layer, shape: "box", size: [R2(wd * 0.45), 0.09, R2(len / 10 * 0.8)], pos: [R2(cx - wd * 0.1), R2(y + 0.07 + 0.045), 0], at: Array.from({ length: 8 }, (_, i) => [0, 0, R2(cz - len * 0.42 + i * len * 0.115 + (i > 3 ? len * 0.08 : 0))]), mat: "dram" });
  BOX(`${id}Spd`, layer, cx - wd * 0.22, cx + wd * 0.1, y + 0.07, y + 0.12, cz + len * 0.36, cz + len * 0.42, "dram");
};
const DIMX = [16.7, 18.5, 20.3];   // 三格記憶體（長邊 5.6、寬 1.4）
DIMX.forEach((xo, i) => { POCKET(`hWaitPk${i}`, WX(xo - 0.85), WX(xo + 0.85), -3.7, 2.1); DIML(`hWaitD${i}`, "hWait", WX(xo), 0.5, -0.8, 5.6, 1.4); });
POCKET("hWaitPkC", WX(21.5), WX(24.9), -3.2, 1.6);
CHIP("hWaitCpu", "hWait", WX(23.2), 0.5, -0.8, 3.2, 4.4, { lid: 0.78, lt: 0.35, nb: 10 });
DASHRECT("hWaitFr", "hWait", WX(15.1), WX(25.4), -4.7, 3.1, 0.34, 0.08, 0.6, 0.35);
// 空插槽示意板：三條空記憶體槽（深色長槽＋兩端卡榫＋槽內一條金色接點）、一座空的處理器座（鋼框＋接點陣列＋壓桿，沒有晶片）
BOX("hWaitBd", "hWait", WX(15.1), WX(25.4), 0.3, 0.4, -11.1, -5.5, "pcbT");
DIMX.forEach((xo, i) => { BOX(`hWaitSl${i}`, "hWait", WX(xo - 0.28), WX(xo + 0.28), 0.4, 0.75, -10.6, -5.9, "dark"); BOX(`hWaitSlAu${i}`, "hWait", WX(xo - 0.06), WX(xo + 0.06), 0.75, 0.79, -10.3, -6.2, "padAu");
  BOX(`hWaitSlLt${i}`, "hWait", WX(xo - 0.2), WX(xo + 0.2), 0.4, 0.95, -10.95, -10.6, "steel2"); BOX(`hWaitSlLb${i}`, "hWait", WX(xo - 0.2), WX(xo + 0.2), 0.4, 0.95, -5.9, -5.55, "steel2"); });
BOX("hWaitSkFr", "hWait", WX(21.5), WX(25.1), 0.4, 0.8, -10.9, -5.7, "steel");
BOX("hWaitSkIn", "hWait", WX(21.9), WX(24.7), 0.65, 0.82, -10.45, -6.15, "dark");
P({ id: "hWaitSkPin", layer: "hWait", shape: "box", size: [0.1, 0.05, 0.1], pos: [0, 0.85, 0], at: Array.from({ length: 56 }, (_, i) => [WX(22.2 + (i % 7) * 0.4), 0, R2(-10.15 + Math.floor(i / 7) * 0.5)]), mat: "padAu" });
P({ id: "hWaitSkLv", layer: "hWait", shape: "cyl", size: [0.07, 4.2], pos: [WX(25.3), 0.9, -8.3], mat: "chrome" });

// ═════ 站 V：兩台示意伺服器（1 單位≈10 cm；左 10U、右 8U；機身不印品牌字樣）═════
const VX = 300;   // 12-04 r2：站序改成 R→T→M→H→K→V→L 各相隔 60（換站用 18 幀平移帶過，途中不經過別站）
const VL = R2(VX - 3.1), VR = R2(VX + 3.1);
LAY("vSvL", [5, 6, VL, 3.5]); LAY("vSvR", [5, 5, VR, 3]);
for (const [lay, x] of [["vPedL", VL], ["vPedR", VR]]) { LAY(lay, [5.4, 1.2, x, 0.6]); BOX(`${lay}B`, lay, x - 2.6, x + 2.6, 0, 1.0, -4.8, 4.2, "panel"); BOX(`${lay}T`, lay, x - 2.7, x + 2.7, 1.0, 1.12, -4.9, 4.3, "band"); BOX(`${lay}C`, lay, x - 2.6, x + 2.6, 0.6, 0.75, 4.2, 4.22, "mark"); }
const V_L = SERVER("vSvL", "vSvL", VL, 1.12, 3.6, 4.4, 4.45, 8.0, { glass: true, fanCols: 5, bays: 8, psu: 6 });
const V_R = SERVER("vSvR", "vSvR", VR, 1.12, 3.6, 4.4, 3.56, 8.0, { glass: true, fanCols: 5, bays: 8, psu: 6 });
// 展示背景牆＋燈條（不放字）
LAY("vWall", [16, 8, VX, 4], true);
// 12-04 r3（機構 r2 重疊）：背板頂由 9 降到 7.6，上緣壓到站名牌下方（畫面 y≥250）；兩台之間補一條深色底板，不露出淺色間隙
BOX("vWallB", "vWall", VX - 8, VX + 8, 0, 7.6, -6.5, -6.3, "band");
P({ id: "vWallLt", layer: "vWall", shape: "box", size: [15, 0.08, 0.05], pos: [VX, 0, -6.25], at: [[0, 7.1, 0], [0, 0.4, 0]], mat: "edge" });
BOX("vGap", "vWall", VL + 2.7, VR - 2.7, 0, 1.0, -4.9, 4.3, "band");

// ═════ 站 L：機櫃第一層（1 單位≈10 cm）═════
const LX = 360, LZ = 0;
const LF = RACKFRAME("lRackF", "lUp", LX, LZ, 20, 6, 10, { sidePanel: true });   // 機櫃框也算「其餘樓層」：s12 起和上層一起暗掉
const LZF = LF.z1 - 0.65;
LAY("lUp", [7, 21, LX, 10]);
[4.71, 8.37, 12.03].forEach((y, i) => SERVER(`lUp${i}`, "lUp", LX, y, LZF, SW, 3.56, SD, { fanCols: 5, bays: 8, cables: false }));
P({ id: "lUpBlank", layer: "lUp", shape: "box", size: [SW, 0.42, 0.04], pos: [LX, 0, R2(LZF)], at: Array.from({ length: 9 }, (_, i) => [0, R2(15.75 + i * 0.445), 0]), mat: "bezel" });
// 第一層：虛線輪廓（機殼底盤、電源模組、風扇牆）→ 實體
const L1Y = 1.05, L1H = 3.56, lx0 = LX - SW / 2, lx1 = LX + SW / 2, lzb = LZF - SD;
LAY("lOut", [6, 4, LX, 3]);
VDASH("lOutF", "lOut", lx0, lx1, L1Y, L1Y + L1H, LZF + 0.05, 0.06, 0.35, 0.22);
DASHRECT("lOutB", "lOut", lx0, lx1, lzb, LZF, L1Y + 0.05, 0.06, 0.4, 0.25);
// 12-04 r2（機構必改 1）：機殼底盤＝金屬托盤（底板衝孔、四邊側壁＋上緣內折邊、側壁螺絲與通風孔、兩側滑軌、前掛耳＋把手＋手轉螺絲、後牆）
LAY("lCase", [6, 4, LX, 2.8]);
BOX("lCaseFl", "lCase", lx0, lx1, L1Y, L1Y + 0.08, lzb, LZF - 0.05, "steel2");
BOX("lCaseL", "lCase", lx0, lx0 + 0.05, L1Y, L1Y + L1H, lzb, LZF - 0.05, "steel2"); BOX("lCaseR", "lCase", lx1 - 0.05, lx1, L1Y, L1Y + L1H, lzb, LZF - 0.05, "steel2");
BOX("lCaseB", "lCase", lx0, lx1, L1Y, L1Y + L1H, lzb, lzb + 0.05, "steel2");
P({ id: "lCaseLip", layer: "lCase", shape: "box", size: [0.3, 0.05, R2(SD - 0.1)], pos: [0, R2(L1Y + L1H - 0.025), R2(LZF - SD / 2 - 0.025)], at: [[R2(lx0 + 0.15), 0, 0], [R2(lx1 - 0.15), 0, 0]], mat: "steel2" });
P({ id: "lCaseLipF", layer: "lCase", shape: "box", size: [R2(SW), 0.05, 0.3], pos: [LX, R2(L1Y + L1H - 0.025), R2(lzb + 0.15)], mat: "steel2" });
P({ id: "lCaseRail", layer: "lCase", shape: "box", size: [0.06, 0.5, R2(SD * 0.92)], pos: [0, R2(L1Y + L1H / 2), R2(LZF - SD / 2)], at: [[R2(lx0 - 0.03), 0, 0], [R2(lx1 + 0.03), 0, 0]], mat: "steel" });
P({ id: "lCaseRailS", layer: "lCase", shape: "box", size: [0.02, 0.06, R2(SD * 0.9)], pos: [0, R2(L1Y + L1H / 2), R2(LZF - SD / 2)], at: [[R2(lx0 - 0.065), 0, 0], [R2(lx1 + 0.065), 0, 0]], mat: "dark" });
P({ id: "lCaseScr", layer: "lCase", shape: "cyl", size: [0.05, 0.03], rot: HX, pos: [0, 0, 0], at: [lx0 - 0.015, lx1 + 0.015].flatMap((x) => [-7.6, -5.2, -2.8, -0.6].flatMap((dz) => [[R2(x), R2(L1Y + 0.35), R2(LZF + dz)], [R2(x), R2(L1Y + L1H - 0.35), R2(LZF + dz)]])), mat: "chrome" });
P({ id: "lCaseWV", layer: "lCase", shape: "box", size: [0.02, 0.12, 0.45], pos: [0, 0, 0], at: [lx0 - 0.01, lx1 + 0.01].flatMap((x) => Array.from({ length: 12 }, (_, i) => [R2(x), R2(L1Y + 1.2 + (i % 3) * 0.3), R2(LZF - 6.5 + Math.floor(i / 3) * 0.7)])), mat: "pocket" });
P({ id: "lCaseSt", layer: "lCase", shape: "cyl", size: [0.06, 0.15], rot: V, pos: [0, R2(L1Y + 0.15), 0], at: [-1.8, -0.6, 0.6, 1.8].flatMap((dx) => [-6.5, -4, -1.5].filter((dz) => !(dx > 0 && dz > -3)).map((dz) => [R2(LX + dx), 0, R2(LZF + dz)])), mat: "chrome" });   // 前段右側讓給電源
P({ id: "lCaseHole", layer: "lCase", shape: "box", size: [0.5, 0.02, 0.08], pos: [0, R2(L1Y + 0.09), 0], at: Array.from({ length: 24 }, (_, i) => [R2(LX - 2 + (i % 4) * 1.3), 0, R2(LZF - 2.6 - Math.floor(i / 4) * 0.55)]), mat: "pocket" });
P({ id: "lCaseEar", layer: "lCase", shape: "box", size: [0.28, L1H, 0.08], pos: [0, R2(L1Y + L1H / 2), R2(LZF - 0.02)], at: [[R2(lx0 - 0.14), 0, 0], [R2(lx1 + 0.14), 0, 0]], mat: "steel2" });
P({ id: "lCaseEarH", layer: "lCase", shape: "box", size: [0.1, R2(L1H * 0.45), 0.12], pos: [0, R2(L1Y + L1H / 2), R2(LZF + 0.07)], at: [[R2(lx0 - 0.14), 0, 0], [R2(lx1 + 0.14), 0, 0]], mat: "dark" });
P({ id: "lCaseEarS", layer: "lCase", shape: "cyl", size: [0.06, 0.06], pos: [0, 0, R2(LZF + 0.04)], at: [lx0 - 0.14, lx1 + 0.14].flatMap((x) => [[R2(x), R2(L1Y + 0.3), 0], [R2(x), R2(L1Y + L1H - 0.3), 0]]), mat: "chrome" });
// 12-04 r3（機構 r2 必改 2）：電源改成前置抽換式——兩顆不透明的電源供應器模組放在托盤前段右下（風扇牆下方），背面朝機櫃正面，
// 鏡頭看得到出風格柵、電源插座、U 形拉把、卡榫與狀態燈；拿掉原本蓋在上面、看起來像半透明淺藍方塊的電源艙蓋板。
// 電源出廠就裝在托盤裡，跟托盤一起沿滑軌推入（不再先浮在空機櫃裡）
LAY("lPsu", [2, 1, LX + 1.4, 0.6]);
for (const [k, x] of [[0, 0.85], [1, 1.95]]) { const i0 = parts.length, len = 2.6, zb = R2(LZF - 0.02 - len);
  PSUMOD(`lPsu${k}`, "lPsu", R2(LX + x), R2(L1Y + 0.1), zb, 1.0, 0.9, len, { wire: 0.6, body: "steel" }); MIRZ(i0, R2(zb + len / 2)); }
// 12-04 r4（物理 r3 必改 1）：托盤＋電源從畫面下緣外沿滑軌推進——推進途中由這份同形複本（lCaseIn，背景層，不算主素材）代演，
// 到位那一幀和正本（lCase／lPsu，推進途中隱藏）原地交棒；兩者幾何、材質、位置完全相同，交棒看不出來
LAY("lCaseIn", [6, 4, LX, 2.8], true);
for (const q of parts.filter((q) => q.layer === "lCase" || q.layer === "lPsu").map((q) => JSON.parse(JSON.stringify(q)))) P({ ...q, id: `${q.id}In`, layer: "lCaseIn" });
// 風扇牆：五顆風扇各裝在可抽換的風扇框裡（框、隔板、上方拉片），由上往下扣進托盤
LAY("lFan", [5, 2, LX, 2.5]);
const L_FAN = [];
for (let i = 0; i < 5; i++) L_FAN.push(...FAN(`lFan${i}`, "lFan", R2(lx0 + 0.55 + i * 1.0), R2(L1Y + L1H - 0.7), R2(LZF - 0.1), 0.95));
BOX("lFanCg", "lFan", lx0 + 0.05, lx1 - 0.05, L1Y + L1H - 1.2, L1Y + L1H - 0.2, LZF - 0.45, LZF - 0.35, "rubber");
P({ id: "lFanDiv", layer: "lFan", shape: "box", size: [0.05, 1.05, 0.5], pos: [0, R2(L1Y + L1H - 0.7), R2(LZF - 0.3)], at: Array.from({ length: 6 }, (_, i) => [R2(lx0 + 0.05 + i * 1.0), 0, 0]), mat: "steel2" });
P({ id: "lFanTab", layer: "lFan", shape: "box", size: [0.3, 0.12, 0.12], pos: [0, R2(L1Y + L1H - 0.12), R2(LZF - 0.3)], at: Array.from({ length: 5 }, (_, i) => [R2(lx0 + 0.55 + i * 1.0), 0, 0]), mat: "mark" });
P({ id: "lFanCbl", layer: "lFan", shape: "box", size: [0.06, 0.06, 0.9], pos: [0, R2(L1Y + L1H - 1.25), R2(LZF - 0.9)], at: Array.from({ length: 5 }, (_, i) => [R2(lx0 + 0.55 + i * 1.0), 0, 0]), mat: "rubber" });
// 鏡頭推近第一層時，上層樓整座淡出；換成只到第一層上方的矮機櫃段（同樣的立柱、立軌方孔、底座）
LAY("lBase", [7, 6, LX, 3]);
RACKFRAME("lBaseF", "lBase", LX, LZ, 4.3, 6, 10, { sidePanel: true, top: false });

// ═════ 站 K：整套廚房設備先組好送來（1 單位≈30 cm）═════
const KX = 240;
const KSH = SHOP("kShop", KX, 14, 12, 7, { sockLayer: "kShop", doors: { r: [-5.1, -2.3, 5.0] } });
LAY("kShop", [14, 7, KX, 3.5]);
// 不鏽鋼整套廚房：流理台＋水槽＋龍頭、爐具（四口爐頭＋爐架＋旋鈕）、冷藏櫃（下櫃門＋把手）、背板、接縫與螺絲；在推車上
LAY("kKit", [10, 4, KX, 2]);
const KZ = R2(KSH.z0 + 1.35 + 0.9), KY = 0.75, KW = 10, KD = 1.8, KH = 2.6;
P({ id: "kCart", layer: "kKit", shape: "box", size: [KW + 0.4, 0.15, 2.2], pos: [KX, R2(KY - 0.1), KZ], mat: "steel" });
// 12-04 r2：推車四顆輪子改成獨立零件（輻條＋胎面標記），推進時照位移÷半徑轉
const K_CART = { ids: [], piv: {} }, KR = 0.22;
[-1, 1].forEach((a) => [-1, 1].forEach((b) => {
  const k = `${a > 0 ? "R" : "L"}${b > 0 ? "F" : "B"}`, wx = R2(KX + a * (KW / 2 - 0.3)), wz = R2(KZ + b * 0.8), c = [wx, KR, wz];
  K_CART.ids.push(P({ id: `kCartW${k}`, layer: "kKit", shape: "cyl", size: [KR, 0.15], pos: c, mat: "rubber" }).id,
    P({ id: `kCartWh${k}`, layer: "kKit", shape: "cyl", size: [0.09, 0.17], pos: c, mat: "chrome" }).id,
    P({ id: `kCartWa${k}`, layer: "kKit", shape: "box", size: [0.05, 0.38, 0.165], pos: c, mat: "steel2" }).id,
    P({ id: `kCartWb${k}`, layer: "kKit", shape: "box", size: [0.38, 0.05, 0.165], pos: c, mat: "steel2" }).id);
  for (const [s2, y] of [["a", R2(2 * KR - 0.005)], ["b", 0.005]]) { const m = P({ id: `kCartWm${k}${s2}`, layer: "kKit", shape: "box", size: [0.08, 0.03, 0.155], pos: [wx, y, wz], mat: "warnY" }); K_CART.ids.push(m.id); K_CART.piv[m.id] = c; }
}));
WHEEL_ACT("kKitWhl", { ids: K_CART.ids, piv: K_CART.piv }, CART_D.kKit, KR);
P({ id: "kCartF", layer: "kKit", shape: "box", size: [0.1, 0.4, 0.1], pos: [0, 0.45, 0], at: [-1, 1].flatMap((a) => [-1, 1].map((b) => [R2(KX + a * (KW / 2 - 0.3)), 0, R2(KZ + b * 0.8)])), mat: "steel2" });
P({ id: "kCartH", layer: "kKit", shape: "box", size: [0.1, 1.6, 0.1], pos: [R2(KX + KW / 2 + 0.15), R2(KY + 0.8), 0], at: [[0, 0, R2(KZ - 0.9)], [0, 0, R2(KZ + 0.9)]], mat: "steel2" });
ZC("kCartHb", "kKit", 0.06, R2(KZ - 0.9), R2(KZ + 0.9), R2(KX + KW / 2 + 0.15), R2(KY + 1.6), "rubber");   // 推把在車尾（右端，車往左推）
BOX("kBody", "kKit", KX - KW / 2, KX + KW / 2, KY, KY + KH, KZ - KD / 2, KZ + KD / 2, "ss");
BOX("kTop", "kKit", KX - KW / 2 - 0.05, KX + KW / 2 + 0.05, KY + KH, KY + KH + 0.08, KZ - KD / 2 - 0.05, KZ + KD / 2 + 0.08, "ss");
BOX("kSplash", "kKit", KX - KW / 2, KX + KW / 2, KY + KH, KY + KH + 1.0, KZ - KD / 2 - 0.05, KZ - KD / 2 + 0.03, "ss");
P({ id: "kSeam", layer: "kKit", shape: "box", size: [0.03, KH, 0.02], pos: [0, R2(KY + KH / 2), R2(KZ + KD / 2 + 0.01)], at: [-1.7, 1.7].map((x) => [R2(KX + x), 0, 0]), mat: "seam" });
P({ id: "kScrew", layer: "kKit", shape: "cyl", size: [0.05, 0.03], pos: [0, 0, R2(KZ + KD / 2 + 0.02)], at: [-4.85, -1.85, -1.55, 1.55, 1.85, 4.85].flatMap((x) => [[R2(KX + x), R2(KY + 0.15), 0], [R2(KX + x), R2(KY + KH - 0.15), 0]]), mat: "chrome" });
// 水槽（左）
BOX("kSink", "kKit", KX - 4.6, KX - 2.4, KY + KH + 0.06, KY + KH + 0.09, KZ - 0.6, KZ + 0.6, "pocket");
P({ id: "kSinkRim", layer: "kKit", shape: "box", size: [2.3, 0.04, 0.06], pos: [R2(KX - 3.5), R2(KY + KH + 0.1), 0], at: [[0, 0, R2(KZ - 0.62)], [0, 0, R2(KZ + 0.62)]], mat: "chrome" });
VC("kFaucet", "kKit", 0.07, KY + KH + 0.08, KY + KH + 1.0, "chrome", { x: R2(KX - 3.5), z: R2(KZ - 0.75) });
P({ id: "kFaucetS", layer: "kKit", shape: "cyl", size: [0.06, 0.6], pos: [R2(KX - 3.5), R2(KY + KH + 1.0), R2(KZ - 0.45)], mat: "chrome" });
P({ id: "kDoorS", layer: "kKit", shape: "box", size: [1.4, 1.8, 0.04], pos: [0, R2(KY + 1.2), R2(KZ + KD / 2 + 0.02)], at: [[R2(KX - 4.2), 0, 0], [R2(KX - 2.6), 0, 0]], mat: "ss" });
// 爐具（中）：四口爐頭＋爐架＋前方旋鈕＋烤箱門
P({ id: "kBurn", layer: "kKit", shape: "tube", size: [0.35, 0.22, 0.06], rot: V, pos: [0, R2(KY + KH + 0.11), 0], at: [[-0.8, -0.4], [0.8, -0.4], [-0.8, 0.45], [0.8, 0.45]].map(([a, b]) => [R2(KX + a), 0, R2(KZ + b)]), mat: "dark" });
P({ id: "kGrate", layer: "kKit", shape: "box", size: [3.2, 0.06, 0.08], pos: [KX, R2(KY + KH + 0.2), 0], at: [-0.7, -0.1, 0.35, 0.85].map((z) => [0, 0, R2(KZ + z)]), mat: "rubber" });
P({ id: "kGrateZ", layer: "kKit", shape: "box", size: [0.08, 0.06, 1.6], pos: [0, R2(KY + KH + 0.2), R2(KZ + 0.05)], at: [-1.5, -0.5, 0.5, 1.5].map((x) => [R2(KX + x), 0, 0]), mat: "rubber" });
P({ id: "kKnob", layer: "kKit", shape: "cyl", size: [0.1, 0.12], pos: [0, R2(KY + KH - 0.3), R2(KZ + KD / 2 + 0.07)], at: [-1.2, -0.4, 0.4, 1.2].map((x) => [R2(KX + x), 0, 0]), mat: "dark" });
BOX("kOvenD", "kKit", KX - 1.4, KX + 1.4, KY + 0.3, KY + 1.9, KZ + KD / 2, KZ + KD / 2 + 0.05, "ss");
BOX("kOvenW", "kKit", KX - 1.0, KX + 1.0, KY + 0.7, KY + 1.5, KZ + KD / 2 + 0.05, KZ + KD / 2 + 0.07, "glassDark");
HXC("kOvenH", "kKit", 0.05, R2(KX - 1.1), R2(KX + 1.1), R2(KY + 1.75), R2(KZ + KD / 2 + 0.2), "chrome");
// 冷藏下櫃（右）
P({ id: "kFrD", layer: "kKit", shape: "box", size: [1.45, 2.2, 0.05], pos: [0, R2(KY + 1.25), R2(KZ + KD / 2 + 0.03)], at: [[R2(KX + 2.65), 0, 0], [R2(KX + 4.2), 0, 0]], mat: "ss" });
P({ id: "kFrH", layer: "kKit", shape: "box", size: [0.08, 1.2, 0.1], pos: [0, R2(KY + 1.4), R2(KZ + KD / 2 + 0.1)], at: [[R2(KX + 3.25), 0, 0], [R2(KX + 3.6), 0, 0]], mat: "chrome" });
P({ id: "kFrGsk", layer: "kKit", shape: "box", size: [1.4, 0.04, 0.02], pos: [0, 0, R2(KZ + KD / 2 + 0.06)], at: [[R2(KX + 2.65), R2(KY + 2.3), 0], [R2(KX + 4.2), R2(KY + 2.3), 0]], mat: "rubber" });
P({ id: "kFrDisp", layer: "kKit", shape: "box", size: [0.5, 0.2, 0.03], pos: [R2(KX + 3.4), R2(KY + KH - 0.2), R2(KZ + KD / 2 + 0.06)], mat: "screen" });
// 裝潢板（牆面）與天花（管線、燈）、水電接上（軟管與電線）
LAY("kDecor", [14, 7, KX, 3.5]);
P({ id: "kPanel", layer: "kDecor", shape: "box", size: [1.95, 3.0, 0.06], pos: [0, 5.1, R2(KSH.z0 + 0.03)], at: Array.from({ length: 7 }, (_, i) => [R2(KX - 6 + i * 2.0), 0, 0]), mat: "decor" });
P({ id: "kPanelS", layer: "kDecor", shape: "box", size: [0.04, 3.0, 0.02], pos: [0, 5.1, R2(KSH.z0 + 0.07)], at: Array.from({ length: 8 }, (_, i) => [R2(KX - 7 + i * 2.0), 0, 0]), mat: "woodD" });
P({ id: "kTileW", layer: "kDecor", shape: "box", size: [0.95, 0.45, 0.04], pos: [0, 0, R2(KSH.z0 + 0.03)], at: Array.from({ length: 14 * 2 }, (_, i) => [R2(KX - 6.5 + (i % 14) * 1.0), R2(3.35 + Math.floor(i / 14) * 0.5), 0]), mat: "panel" });
P({ id: "kLight", layer: "kDecor", shape: "box", size: [2.4, 0.12, 0.5], pos: [0, 6.85, 0], at: [-4, 0, 4].map((x) => [R2(KX + x), 0, 1.5]), mat: "ffu" });
LAY("kConn", [10, 2, KX, 1.5]);
PIPE("kHoseW", "kConn", [[R2(KX - 3.5), R2(KY + 0.4), R2(KZ - KD / 2)], [R2(KX - 3.5), 0.85, R2(KSH.z0 + 0.6)], [R2(KSH.sx[2] - 0.1), 0.85, R2(KSH.z0 + 0.25)]], 0.08, "hose", { jmat: "hose" });
PIPE("kCord", "kConn", [[R2(KX + 3.4), R2(KY + 0.5), R2(KZ - KD / 2)], [R2(KX + 3.4), 1.6, R2(KSH.z0 + 0.5)], [R2(KSH.sx[2]), 1.6, R2(KSH.z0 + 0.3)]], 0.06, "rubber", { jmat: "rubber" });
PIPE("kGas", "kConn", [[R2(KX), R2(KY + 0.6), R2(KZ - KD / 2)], [R2(KX), 0.85, R2(KSH.z0 + 0.4)], [R2(KSH.sx[2] + 0.4), 0.85, R2(KSH.z0 + 0.25)]], 0.06, "gas", { jmat: "gas" });

// ═════ 動作 ═════
actions.rLed = { type: "pulse", _說明: "機櫃各台伺服器燈號待命閃爍", parts: [...R_LED, ...R_SWL], color: "okC", glow: 0.9, freq: 1.4, halo: 0.2 };
actions.rFanSpin = { type: "rotate", parts: R_FAN, axis: [0, 0, 1], rps: 1.2 };
actions.rPrintGlow = { type: "pulse", parts: ["rPrintBoxH", "rPrintBoxV"], color: "bpInkC", glow: 0.8, freq: 0.8, halo: 0.3 };
actions.tFrameGlow = { type: "pulse", _說明: "地板設備位虛線框亮起", parts: ["tFr0X", "tFr0Z", "tFr1X", "tFr1Z", "tFr2X", "tFr2Z"], color: "dashC", glow: 1.2, freq: 1.0, halo: 0.5 };
actions.tSockGlow = { type: "pulse", _說明: "牆面接口（孔徑不同）亮起", parts: ["tShopSkA", "tShopSkNet", "tShopSkBigD", "tShopSkPipe"], color: "lampY", glow: 1.0, freq: 1.2, halo: 0.5 };
actions.mGridGlow = { type: "pulse", _說明: "機殼地板位置格亮起", parts: [...[0, 1, 2, 3].flatMap((i) => [`mGG${i}X`, `mGG${i}Z`]), "mGCX", "mGCZ", "mGDX", "mGDZ"], color: "dashC", glow: 1.2, freq: 1.0, halo: 0.5 };
actions.mGpuHi = { type: "pulse", parts: [0, 1, 2, 3].flatMap((i) => [`mGG${i}X`, `mGG${i}Z`]), color: "lampY", glow: 1.6, freq: 1.4, halo: 0.8 };
actions.mCpuHi = { type: "pulse", parts: ["mGCX", "mGCZ", "mCpuFr"], color: "lampY", glow: 1.6, freq: 1.4, halo: 0.8 };
actions.mDpuHi = { type: "pulse", parts: ["mGDX", "mGDZ", "mDpSl"], color: "lampY", glow: 1.6, freq: 1.4, halo: 0.8 };
actions.mTraceFlow = { type: "flow", _說明: "地板走線上訊號在三種位置之間流動（示意）", layer: "mBoard", path: [[MX - 1.6, TRY + 0.02, -3.1], [CPUC[0], TRY + 0.02, -3.1]], n: 4, lanes: 3, laneDir: [0, 0, 1], laneGap: 0.18, size: 0.1, shape: "dot", rate: 0.7, color: "sig2C", track: false };
actions.mFanSpin = { type: "rotate", parts: M_FAN, axis: [0, 0, 1], rps: 1.5 };
HG.forEach(({ k }) => { actions[`hGpu${k}`] = { type: "pulse", _說明: "12-04 r2：鰭片保持淡金屬，只亮頂部邊框亮線與兩端壓條", parts: [`hG${k}EdgeX`, `hG${k}EdgeZ`, `hG${k}Top`], color: "nvC", glow: 1.3, freq: 0.01, halo: 0.5, steady: true }; });
actions.hLinkGlow = { type: "pulse", _說明: "高速通道走線亮起", parts: HLINKS.flatMap(({ id, pts }) => pts.slice(0, -1).map((_, i) => `${id}s${i}`)).filter((id) => parts.some((q) => q.id === id)), color: "sig2C", glow: 1.4, freq: 0.6, halo: 0.4 };
actions.hLinkFlow = { type: "flow", _說明: "晶片之間經交換晶片互傳資料（示意）", layer: "hBoard", path: [[GX - 9, LKY + 0.03, -1.0], [GX + 9, LKY + 0.03, -1.0]], n: 8, lanes: 2, laneDir: [0, 0, 1], laneGap: 2.0, size: 0.14, shape: "dot", rate: 0.6, color: "sig2C", track: false };
actions.hFanSpin = { type: "rotate", parts: H_FAN, axis: [0, 0, 1], rps: 1.5 };
actions.hWaitGlow = { type: "pulse", _說明: "S-03：待裝區虛線框念到「還沒裝」亮起", parts: ["hWaitFrX", "hWaitFrZ"], color: "dashC", glow: 1.2, freq: 1.0, halo: 0.5 };
actions.vLedL = { type: "pulse", parts: V_L.leds, color: "okC", glow: 1.4, freq: 1.2, halo: 0.5 };
actions.vLedR = { type: "pulse", parts: V_R.leds, color: "okC", glow: 1.4, freq: 1.2, halo: 0.5 };
actions.vInL = { type: "pulse", _說明: "12-04 r3：只亮鰭片頂端外框細線（淡綠、無光暈），鰭片維持淡金屬", parts: ["vSvLInTopX", "vSvLInTopZ"], color: "nvSoftC", glow: 0.7, freq: 0.01, halo: 0, steady: true };
actions.vInR = { type: "pulse", _說明: "同上", parts: ["vSvRInTopX", "vSvRInTopZ"], color: "nvSoftC", glow: 0.7, freq: 0.01, halo: 0, steady: true };
actions.vFanSpin = { type: "rotate", parts: [...V_L.fans, ...V_R.fans], axis: [0, 0, 1], rps: 1.2 };
actions.lOutGlow = { type: "pulse", parts: ["lOutFH", "lOutFV", "lOutBX", "lOutBZ"], color: "dashC", glow: 1.2, freq: 1.0, halo: 0.5 };
actions.lCaseHi = { type: "pulse", parts: ["lCaseFl", "lCaseFlIn"], color: "lampY", glow: 1.0, freq: 0.01, halo: 0.4, steady: true };
actions.lPsuHi = { type: "pulse", _說明: "12-04 r3：只亮拉把與狀態燈，外殼維持不透明金屬", parts: ["lPsu0Hdl", "lPsu1Hdl", "lPsu0Led", "lPsu1Led", "lPsu0HdlIn", "lPsu1HdlIn", "lPsu0LedIn", "lPsu1LedIn"], color: "lampY", glow: 1.0, freq: 0.01, halo: 0, steady: true };
actions.lFanSpin = { type: "rotate", parts: L_FAN, axis: [0, 0, 1], rps: 1.4 };
actions.kConnGlow = { type: "pulse", parts: ["kShopSkBigD", "kShopSkPipe", "kShopSkA"], color: "lampY", glow: 1.0, freq: 1.2, halo: 0.5 };

// ════════════════════ S-04（L10 整機）新增：2026-12-04 ════════════════════
Object.assign(palette, { fabC: "#5E7FA8", fabD: "#47648A", oakC: "#C89B66", oakD: "#9C7446", epoxyC: "#B9C4C9", foamC: "#F2F4F6", wallH: "#EFE9DF" });
Object.assign(materials, {
  fabric: M("std", "fabC", { rough: 0.95, metal: 0 }), fabricD: M("std", "fabD", { rough: 0.95, metal: 0 }),
  oak: M("std", "oakC", { rough: 0.7, metal: 0 }), oakD: M("std", "oakD", { rough: 0.75, metal: 0 }),
  epoxy: M("std", "epoxyC", { rough: 0.45, metal: 0.05, env: 0.3 }), foam: M("std", "foamC", { rough: 0.95, metal: 0 }),
  wallH: M("std", "wallH", { rough: 0.9, metal: 0 }),
});
// 2U 伺服器（正面朝 +z；1 單位≈10 cm：寬 4.4、高 0.88、深 7.0）。外觀對應站 M 的 2U 機殼：前面 12 個 2.5 吋硬碟抽取盒（把手、燈）、
// 左右掛耳（把手、手轉螺絲）、右耳電源鈕＋狀態燈＋網路燈、上蓋接縫與前段通風孔、側面導軌；背面兩顆電源供應器＋網路孔。機身不印任何字。
// 回傳 { pwr, ssd, nic }：燈號零件 id（初始為不亮的灰），開機與測試時由 pulse 動作點亮。
const SRV2U = (id, layer, cx, y0, zf, o = {}) => {
  const w = o.w ?? 4.4, h = 0.88, d = o.d ?? 7.0, x0 = cx - w / 2, x1 = cx + w / 2, y1 = y0 + h, zb = zf - d, ear = 0.26;
  BOX(`${id}Bd`, layer, x0, x1, y0, y1 - 0.04, zb, zf - 0.06, "rack");
  BOX(`${id}Top`, layer, x0, x1, y1 - 0.04, y1, zb, zf - 0.06, "steel2");
  P({ id: `${id}TopS`, layer, shape: "box", size: [R2(w * 0.98), 0.012, 0.03], pos: [cx, R2(y1 + 0.006), 0], at: [0.3, 0.62].map((u) => [0, 0, R2(zb + d * u)]), mat: "seam" });
  P({ id: `${id}TopV`, layer, shape: "box", size: [0.5, 0.012, 0.06], pos: [0, R2(y1 + 0.007), 0], at: Array.from({ length: 6 * 3 }, (_, i) => [R2(x0 + 0.6 + (i % 6) * 0.65), 0, R2(zf - 0.5 - Math.floor(i / 6) * 0.14)]), mat: "pocket" });
  P({ id: `${id}Rail`, layer, shape: "box", size: [0.05, 0.16, R2(d * 0.9)], pos: [0, R2(y0 + h * 0.5), R2(zf - d / 2)], at: [[R2(x0 - 0.025), 0, 0], [R2(x1 + 0.025), 0, 0]], mat: "steel2" });
  BOX(`${id}Fr`, layer, x0, x1, y0, y1, zf - 0.06, zf - 0.02, "bezel");
  const nb = 12, bx0 = x0 + 0.12, bw = (w - 0.95) / nb, bh = h - 0.16;
  P({ id: `${id}Bay`, layer, shape: "box", size: [R2(bw - 0.03), R2(bh), 0.05], pos: [0, R2(y0 + h / 2), R2(zf)], at: Array.from({ length: nb }, (_, i) => [R2(bx0 + bw * (i + 0.5)), 0, 0]), mat: "bezel" });   // 物理 r1 必改 3：抽取盒外觀和站 M 機殼前面板一致（深色）
  P({ id: `${id}BayH`, layer, shape: "box", size: [R2(bw * 0.55), 0.06, 0.05], pos: [0, R2(y0 + 0.2), R2(zf + 0.04)], at: Array.from({ length: nb }, (_, i) => [R2(bx0 + bw * (i + 0.5)), 0, 0]), mat: "steel" });
  P({ id: `${id}BayG`, layer, shape: "box", size: [R2(bw * 0.5), 0.02, 0.02], pos: [0, 0, R2(zf + 0.03)], at: Array.from({ length: nb * 3 }, (_, i) => [R2(bx0 + bw * ((i % nb) + 0.5)), R2(y0 + 0.36 + Math.floor(i / nb) * 0.08), 0]), mat: "pocket" });
  // 硬碟燈分奇偶兩組（閃爍頻率不同＝錯開閃），燈放大一點
  for (const [k, par] of [["A", 0], ["B", 1]]) P({ id: `${id}Ssd${k}`, layer, shape: "box", size: [0.1, 0.07, 0.03], pos: [0, R2(y1 - 0.15), R2(zf + 0.035)], at: Array.from({ length: nb / 2 }, (_, i) => [R2(bx0 + bw * (2 * i + par + 0.5)), 0, 0]), mat: "pocket" });
  BOX(`${id}EarL`, layer, x0 - ear, x0, y0, y1, zf - 0.07, zf, "steel2"); BOX(`${id}EarR`, layer, x1, x1 + ear, y0, y1, zf - 0.07, zf, "steel2");
  P({ id: `${id}Hdl`, layer, shape: "box", size: [0.09, R2(h * 0.6), 0.1], pos: [0, R2(y0 + h / 2), R2(zf + 0.05)], at: [[R2(x0 - ear * 0.55), 0, 0], [R2(x1 + ear * 0.55), 0, 0]], mat: "dark" });
  P({ id: `${id}Thm`, layer, shape: "cyl", size: [0.05, 0.06], pos: [0, R2(y0 + 0.1), R2(zf + 0.03)], at: [[R2(x0 - ear * 0.5), 0, 0], [R2(x1 + ear * 0.5), 0, 0]], mat: "chrome" });
  // 右側控制區：電源鈕（圈）＋狀態燈＋兩顆網路燈
  const cx1 = R2(x1 - 0.42);
  BOX(`${id}Ctl`, layer, x1 - 0.78, x1 - 0.06, y0 + 0.06, y1 - 0.06, zf - 0.02, zf + 0.01, "pocket");
  P({ id: `${id}PwrB`, layer, shape: "cyl", size: [0.09, 0.04], pos: [cx1, R2(y0 + h * 0.62), R2(zf + 0.02)], mat: "steel2" });
  P({ id: `${id}Pwr`, layer, shape: "cyl", size: [0.05, 0.05], pos: [cx1, R2(y0 + h * 0.62), R2(zf + 0.03)], mat: "lampOff" });
  P({ id: `${id}NicA`, layer, shape: "box", size: [0.1, 0.07, 0.03], pos: [0, R2(y0 + h * 0.25), R2(zf + 0.02)], at: [[R2(cx1 - 0.18), 0, 0], [R2(cx1 + 0.18), 0, 0]], mat: "pocket" });
  P({ id: `${id}NicB`, layer, shape: "box", size: [0.1, 0.07, 0.03], pos: [R2(cx1), R2(y0 + h * 0.25), R2(zf + 0.02)], mat: "pocket" });
  // 背面：兩顆電源供應器（格柵）＋網路孔
  P({ id: `${id}Psu`, layer, shape: "box", size: [0.9, 0.36, 0.05], pos: [R2(x1 - 0.7), 0, R2(zb - 0.02)], at: [[0, R2(y0 + 0.24), 0], [0, R2(y0 + 0.64), 0]], mat: "dark" });
  P({ id: `${id}Rj`, layer, shape: "box", size: [0.18, 0.14, 0.04], pos: [0, R2(y0 + 0.5), R2(zb - 0.02)], at: [0, 1, 2, 3].map((k) => [R2(x0 + 0.6 + k * 0.3), 0, 0]), mat: "pocket" });
  return { pwr: [`${id}Pwr`], ssd: [`${id}SsdA`], ssd2: [`${id}SsdB`], nic: [`${id}NicA`], nic2: [`${id}NicB`], w, h, d };
};

// ── 站 M 調整：記憶體獨立一層（念到記憶體時插入）、前面硬碟抽取盒獨立一層（念到硬碟時推入），空槽位露出深色開口 ──
for (const q of parts) {
  if (/^mDm\d/.test(q.id)) q.layer = "mMem";
  if (/^mBay(L|H)?$/.test(q.id)) q.layer = "mSsd";
}
LAY("mMem", [3.6, 1.6, CPUX, 1.6]); LAY("mSsd", [22, 4, MX, 2.6]);
P({ id: "mBayO", layer: "mCase", shape: "box", size: [1.5, 3.5, 0.03], pos: [0, R2(MY + 2.2), R2(mz1 + 0.005)], at: Array.from({ length: 12 }, (_, i) => [R2(mx0 + 1.6 + i * 1.6), 0, 0]), mat: "pocket" });
P({ id: "mBayRl", layer: "mCase", shape: "box", size: [0.06, 0.06, 0.4], pos: [0, R2(MY + 0.55), R2(mz1 - 0.15)], at: Array.from({ length: 13 }, (_, i) => [R2(mx0 + 0.8 + i * 1.6), 0, 0]), mat: "steel2" });

// ── 站 R：推車載一台 2U 伺服器，往機房機櫃推，停在機櫃前（s1：能直接送機房嗎？）──
LAY("rCart", [6, 3, RX - 6.6, 1.5]);
const R_CART = CART("rCartC", "rCart", RX - 6.6, 9.0, 5.4, 7.6, -1);
{ const n = parts.length; SRV2U("rCartS", "rCart", RX - 6.6, 0, 12.7); LIFT(n, CART_TOP); }
CART_D.rCart = -14;
WHEEL_ACT("rCartWhl", R_CART, CART_D.rCart);

// ═════ 站 B：工廠測試區（x 420；1 單位≈10 cm）：測試工作台（一台 2U 伺服器開機測試、螢幕、鍵盤、電源與網路線、小交換器）、
//   右側燒機測試機櫃（8 台 2U 一台台推入）、左側出貨紙箱（棧板、泡棉護角、伺服器在箱內，念到單獨出貨時箱蓋闔上）══════
const BX = 420;
LAY("bFloor", [60, 1, BX, 0], true);
P({ id: "bEpoxy", layer: "bFloor", shape: "box", size: [60, 0.02, 30], pos: [BX, 0.01, 2], mat: "epoxy" });
P({ id: "bLine", layer: "bFloor", shape: "box", size: [60, 0.025, 0.25], pos: [BX, 0.02, 0], at: [[0, 0, 12.5], [0, 0, -8.5]], mat: "warnY" });
P({ id: "bLineV", layer: "bFloor", shape: "box", size: [0.25, 0.025, 21], pos: [0, 0.02, 2], at: [[R2(BX - 13), 0, 0], [R2(BX + 13.5), 0, 0]], mat: "warnY" });
// 後牆（工廠隔間板＋上方管線槽），讓畫面不是空地
P({ id: "bWall", layer: "bFloor", shape: "box", size: [60, 16, 0.3], pos: [BX, 8, -9], mat: "panel2" });
P({ id: "bWallS", layer: "bFloor", shape: "box", size: [0.06, 16, 0.05], pos: [0, 8, -8.83], at: Array.from({ length: 13 }, (_, i) => [R2(BX - 30 + i * 5), 0, 0]), mat: "seam" });
P({ id: "bWallK", layer: "bFloor", shape: "box", size: [60, 0.6, 0.08], pos: [BX, 0.3, -8.82], mat: "dark" });
P({ id: "bTray", layer: "bFloor", shape: "box", size: [60, 0.3, 1.2], pos: [BX, 14.5, -8.2], mat: "steel2" });
// 工作台：檯面（防靜電墊）、四腳、下層板、後擋板＋電源排插
LAY("bBench", [15, 9, BX - 7, 4.5]);
const BBX = BX - 7, BTY = 8.4, BZ0 = -3.4, BZ1 = 4.2;
BOX("bBenchTop", "bBench", BBX - 7, BBX + 7, BTY - 0.35, BTY - 0.1, BZ0, BZ1, "steel2");
BOX("bBenchMat", "bBench", BBX - 6.8, BBX + 6.8, BTY - 0.1, BTY, BZ0 + 0.2, BZ1 - 0.2, "pcbT");
LAY("bBenchB", [15, 9, BX - 7, 4], true);   // 桌腳、下層板、腳墊＝背景（主素材是檯面上的伺服器、螢幕）
P({ id: "bBenchLeg", layer: "bBenchB", shape: "box", size: [0.4, R2(BTY - 0.35), 0.4], pos: [0, R2((BTY - 0.35) / 2), 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(BBX + a * 6.6), 0, R2(b < 0 ? BZ0 + 0.3 : BZ1 - 0.3)]), mat: "steel" });
BOX("bBenchLow", "bBenchB", BBX - 6.6, BBX + 6.6, 1.6, 1.8, BZ0 + 0.3, BZ1 - 0.3, "steel2");
P({ id: "bBenchFt", layer: "bBenchB", shape: "cyl", size: [0.3, 0.12], rot: V, pos: [0, 0.06, 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(BBX + a * 6.6), 0, R2(b < 0 ? BZ0 + 0.3 : BZ1 - 0.3)]), mat: "rubber" });
BOX("bBenchBk", "bBench", BBX - 7, BBX + 7, BTY, BTY + 4.2, BZ0 - 0.15, BZ0, "panel2");
P({ id: "bBenchBkH", layer: "bBench", shape: "box", size: [0.12, 0.12, 0.04], pos: [0, 0, R2(BZ0 + 0.02)], at: Array.from({ length: 16 * 5 }, (_, i) => [R2(BBX - 6.3 + (i % 16) * 0.85), R2(BTY + 0.8 + Math.floor(i / 16) * 0.8), 0]), mat: "pocket" });
BOX("bStrip", "bBench", BBX - 6, BBX - 1.2, BTY + 0.05, BTY + 0.4, BZ0 + 0.05, BZ0 + 0.6, "panel");
P({ id: "bStripO", layer: "bBench", shape: "box", size: [0.35, 0.22, 0.03], pos: [0, R2(BTY + 0.23), R2(BZ0 + 0.61)], at: Array.from({ length: 6 }, (_, i) => [R2(BBX - 5.6 + i * 0.75), 0, 0]), mat: "dark" });
P({ id: "bStripL", layer: "bBench", shape: "box", size: [0.1, 0.1, 0.03], pos: [R2(BBX - 1.5), R2(BTY + 0.3), R2(BZ0 + 0.62)], mat: "okLamp" });
// 測試用小交換器（工作台右後）
BOX("bSwB", "bBench", BBX + 2.4, BBX + 6.4, BTY + 0.02, BTY + 0.46, BZ0 + 0.1, BZ0 + 2.4, "rack");
BOX("bSwF", "bBench", BBX + 2.4, BBX + 6.4, BTY + 0.02, BTY + 0.46, BZ0 + 2.4, BZ0 + 2.45, "bezel");
P({ id: "bSwPort", layer: "bBench", shape: "box", size: [0.2, 0.13, 0.03], pos: [0, R2(BTY + 0.22), R2(BZ0 + 2.47)], at: Array.from({ length: 12 }, (_, i) => [R2(BBX + 2.7 + i * 0.3), 0, 0]), mat: "steel2" });
// 測試中的伺服器（檯面中間）
LAY("bSrv", [5, 1.2, BBX - 0.6, BTY + 0.5]);
const B_SRV = SRV2U("bSv", "bSrv", BBX - 0.6, BTY, 3.3, { d: 6.4 });
// 電源線（黑）從背面電源到排插、網路線（藍）從背面網路孔到交換器
LAY("bCbl", [8, 1, BX - 7, 8.6]);
PIPE("bCblP", "bCbl", [[R2(BBX - 2.5), R2(BTY + 0.3), -3.15], [R2(BBX - 3.3), R2(BTY + 0.08), -3.0], [R2(BBX - 3.35), R2(BTY + 0.08), -2.55], [R2(BBX - 3.35), R2(BTY + 0.23), R2(BZ0 + 0.62)]], 0.06, "rubber", { jmat: "rubber" });   // 機構 r2 必改 4：電源線從背面繞左側插進排插（看得見）
PIPE("bCblN", "bCbl", [[R2(BBX + 1.3), R2(BTY + 0.5), -3.15], [R2(BBX + 2.0), R2(BTY + 0.08), -3.0], [R2(BBX + 2.0), R2(BTY + 0.08), -0.45], [R2(BBX + 2.85), R2(BTY + 0.08), -0.45], [R2(BBX + 2.85), R2(BTY + 0.22), R2(BZ0 + 2.5)]], 0.05, "cableB", { jmat: "cableB" });   // 網路線從背面繞右側插進交換器正面
P({ id: "bSwLed", layer: "bBench", shape: "box", size: [0.08, 0.05, 0.03], pos: [0, R2(BTY + 0.38), R2(BZ0 + 2.48)], at: Array.from({ length: 12 }, (_, i) => [R2(BBX + 2.7 + i * 0.3), 0, 0]), mat: "pocket" });
// 螢幕（支架在檯面左後）、鍵盤
LAY("bMon", [6, 4, BBX - 4.2, BTY + 2.6]);
const MONX = R2(BBX - 4.4), MONY = R2(BTY + 3.2), MONZ = -1.2;
BOX("bMonFt", "bMon", MONX - 0.8, MONX + 0.8, BTY, BTY + 0.08, MONZ - 0.9, MONZ + 0.3, "dark");
VC("bMonSt", "bMon", 0.12, BTY + 0.08, MONY - 1.0, "steel", { x: MONX, z: MONZ - 0.6 });
BOX("bMonB", "bMon", MONX - 2.3, MONX + 2.3, MONY - 1.4, MONY + 1.4, MONZ - 0.5, MONZ - 0.3, "screenD");
BOX("bMonS", "bMon", MONX - 2.15, MONX + 2.15, MONY - 1.25, MONY + 1.3, MONZ - 0.3, MONZ - 0.28, "screenD");
// 螢幕內容：左側五列（測試項目，未開始＝灰；通過＝綠）＋右側一條負載長條（燒機時拉滿）。不放文字與數字。
P({ id: "bRowT", layer: "bMon", shape: "box", size: [2.0, 0.12, 0.01], pos: [R2(MONX - 0.85), 0, R2(MONZ - 0.27)], at: [0, 1, 2, 3, 4].map((i) => [0, R2(MONY + 0.85 - i * 0.48), 0]), mat: "panel2" });
[0, 1, 2, 3, 4].forEach((i) => P({ id: `bRow${i}`, layer: "bMon", shape: "box", size: [0.26, 0.26, 0.01], pos: [R2(MONX - 2.0), R2(MONY + 0.85 - i * 0.48), R2(MONZ - 0.265)], mat: "lampOff" }));
P({ id: "bBarBg", layer: "bMon", shape: "box", size: [0.5, 2.3, 0.01], pos: [0, R2(MONY - 0.05), R2(MONZ - 0.27)], at: [[R2(MONX + 0.9), 0, 0], [R2(MONX + 1.6), 0, 0]], mat: "pocket" });
P({ id: "bBar", layer: "bMon", shape: "box", size: [0.4, 2.2, 0.01], pos: [0, R2(MONY - 0.05), R2(MONZ - 0.265)], at: [[R2(MONX + 0.9), 0, 0], [R2(MONX + 1.6), 0, 0]], mat: "lampOff" });
BOX("bKb", "bMon", MONX - 1.4, MONX + 1.0, BTY, BTY + 0.12, 1.0, 2.0, "dark");
P({ id: "bKey", layer: "bMon", shape: "box", size: [0.17, 0.04, 0.17], pos: [0, R2(BTY + 0.14), 0], at: Array.from({ length: 12 * 4 }, (_, i) => [R2(MONX - 1.3 + (i % 12) * 0.2), 0, R2(1.12 + Math.floor(i / 12) * 0.22)]), mat: "rack" });
// 燒機測試機櫃（右）：8 個 2U 位，s7 一台台推入；頂端交換器
const BRX = BX + 30, BRZ = -1.5;   // 機櫃放遠（s7 才平移過去），不入測試台近景
LAY("bRack", [7, 21, BRX, 10]);
const BRF = RACKFRAME("bRackF", "bRack", BRX, BRZ, 20, 6, 10);
const BRZF = R2(BRF.z1 - 0.65);
const BRY = Array.from({ length: 8 }, (_, i) => R2(1.4 + i * 2.1));
const B_R = { pwr: [], ssd: [], nic: [] };
BRY.forEach((y, i) => { LAY(`bR${i}`, [5, 1, BRX, y + 0.45]); const s = SRV2U(`bR${i}`, `bR${i}`, BRX, y, BRZF); B_R.pwr.push(...s.pwr); B_R.ssd.push(...s.ssd, ...s.ssd2); B_R.nic.push(...s.nic, ...s.nic2); });
const B_SWL = [SWITCH1U("bRSw", "bRack", BRX, 18.6, BRZF, 5.1, 6)];
// 出貨紙箱（左）：棧板＋瓦楞紙箱（四片上蓋，念到單獨出貨時闔上）＋泡棉護角，箱內一台 2U 伺服器
LAY("bBox", [8, 4, BX - 19, 2]);
const BOXX = BX - 17, BOXZ = 2.0, BW2 = 5.6, BD2 = 8.4, BH2 = 2.4, BY2 = R2(0.0 + CART_TOP);
// 紙箱放在推車上（s6 開始時從左側畫面外推進來，輪子照位移÷半徑轉）
const B_BOXC = CART("bBoxC", "bBox", BOXX, BOXZ, 6.2, 9.0, -1);
BOX("bBoxF", "bBox", BOXX - BW2 / 2, BOXX + BW2 / 2, BY2, BY2 + BH2, BOXZ + BD2 / 2 - 0.08, BOXZ + BD2 / 2, "kraft");
BOX("bBoxBk", "bBox", BOXX - BW2 / 2, BOXX + BW2 / 2, BY2, BY2 + BH2, BOXZ - BD2 / 2, BOXZ - BD2 / 2 + 0.08, "kraft");
BOX("bBoxL", "bBox", BOXX - BW2 / 2, BOXX - BW2 / 2 + 0.08, BY2, BY2 + BH2, BOXZ - BD2 / 2, BOXZ + BD2 / 2, "kraft");
BOX("bBoxR", "bBox", BOXX + BW2 / 2 - 0.08, BOXX + BW2 / 2, BY2, BY2 + BH2, BOXZ - BD2 / 2, BOXZ + BD2 / 2, "kraft");
BOX("bBoxBt", "bBox", BOXX - BW2 / 2, BOXX + BW2 / 2, BY2, BY2 + 0.08, BOXZ - BD2 / 2, BOXZ + BD2 / 2, "kraftD");
P({ id: "bBoxTape", layer: "bBox", shape: "box", size: [0.6, R2(BH2), 0.02], pos: [BOXX, R2(BY2 + BH2 / 2), R2(BOXZ + BD2 / 2 + 0.01)], mat: "panel2" });
P({ id: "bBoxLbl", layer: "bBox", shape: "box", size: [1.6, 1.0, 0.02], pos: [R2(BOXX + 1.6), R2(BY2 + 1.3), R2(BOXZ + BD2 / 2 + 0.012)], mat: "paper" });
P({ id: "bBoxLblL", layer: "bBox", shape: "box", size: [1.2, 0.06, 0.01], pos: [R2(BOXX + 1.6), 0, R2(BOXZ + BD2 / 2 + 0.02)], at: [0, 1, 2, 3].map((k) => [0, R2(BY2 + 1.6 - k * 0.2), 0]), mat: "ink" });
// 泡棉護角（前後兩塊白色泡棉，伺服器卡在中間）
BOX("bFoamF", "bBox", BOXX - BW2 / 2 + 0.1, BOXX + BW2 / 2 - 0.1, BY2 + 0.08, BY2 + 1.6, BOXZ + BD2 / 2 - 1.2, BOXZ + BD2 / 2 - 0.1, "foam");
BOX("bFoamB", "bBox", BOXX - BW2 / 2 + 0.1, BOXX + BW2 / 2 - 0.1, BY2 + 0.08, BY2 + 1.6, BOXZ - BD2 / 2 + 0.1, BOXZ - BD2 / 2 + 1.2, "foam");
// 箱內不預放伺服器：s6 由測試台那台（bSrv）拔線後吊起、平移、放進泡棉之間（機構複審 r1 必改 2）
// 四片上蓋：模型＝打開（往外翻、立起），念到時繞折線闔上（rotate hold）
const FLAPS = [];
const flap = (fid, size, pos, pivot, axis, ang) => { const q = P({ id: fid, layer: "bBox", shape: "box", size, pos, mat: "kraft" }); FLAPS.push({ id: fid, pivot, axis, ang }); return q; };
const FT = R2(BY2 + BH2);
flap("bFlapF", [BW2, R2(BD2 / 2 * 0.98), 0.06].map(R2), [BOXX, R2(FT + BD2 / 4), R2(BOXZ + BD2 / 2 + 0.03)], [BOXX, FT, R2(BOXZ + BD2 / 2)], [1, 0, 0], -90);
flap("bFlapB", [BW2, R2(BD2 / 2 * 0.98), 0.06].map(R2), [BOXX, R2(FT + BD2 / 4), R2(BOXZ - BD2 / 2 - 0.03)], [BOXX, FT, R2(BOXZ - BD2 / 2)], [1, 0, 0], 90);
// 左右兩片（外層）折線高 0.07（壓在前後兩片上面，不互相穿插）；繞 z 軸往箱內闔：左片 −90°、右片 ＋90°
const FT2 = R2(FT + 0.07);
flap("bFlapL", [0.06, R2(BW2 / 2 * 0.95), R2(BD2 - 0.2)], [R2(BOXX - BW2 / 2 + 0.03), R2(FT2 + BW2 / 4 * 0.95), BOXZ], [R2(BOXX - BW2 / 2), FT2, BOXZ], [0, 0, 1], -90);
flap("bFlapR", [0.06, R2(BW2 / 2 * 0.95), R2(BD2 - 0.2)], [R2(BOXX + BW2 / 2 - 0.03), R2(FT2 + BW2 / 4 * 0.95), BOXZ], [R2(BOXX + BW2 / 2), FT2, BOXZ], [0, 0, 1], 90);

// ═════ 站 Q：新房子交屋前（x 480；1 單位≈30 cm）：木地板、三面牆、右牆門洞、後牆窗、吊燈；牆上總開關箱（電箱）、兩個電燈開關、三個插座；
//   沙發、冰箱各在一台推車上從右門外推進來；落地燈插頭插在插座（念到插座時亮）══════
const QX = 480, QW = 14, QD = 12, QH = 9, qx0 = QX - QW / 2, qx1 = QX + QW / 2, qz0 = -QD / 2;
LAY("qRoom", [QW, QH, QX, 4.5]);
BOX("qFl", "qRoom", qx0, qx1, 0, 0.12, qz0, QD / 2, "oak");
P({ id: "qFlS", layer: "qRoom", shape: "box", size: [0.03, 0.02, QD], pos: [0, 0.13, 0], at: Array.from({ length: 19 }, (_, i) => [R2(qx0 + 0.7 * (i + 1)), 0, 0]), mat: "oakD" });
P({ id: "qFlJ", layer: "qRoom", shape: "box", size: [0.7, 0.02, 0.03], pos: [0, 0.13, 0], at: Array.from({ length: 20 * 3 }, (_, i) => [R2(qx0 + 0.35 + (i % 20) * 0.7), 0, R2(qz0 + 2 + Math.floor(i / 20) * 3.7 + (i % 3) * 1.1)]), mat: "oakD" });
BOX("qWb", "qRoom", qx0, qx1, 0, QH, qz0 - 0.25, qz0, "wallH");
BOX("qWl", "qRoom", qx0 - 0.25, qx0, 0, QH, qz0 - 0.25, QD / 2, "wallH");
const QDZ0 = -1.6, QDZ1 = 3.4, QDH = 6.8;   // 物理 r1 必改 1：門洞加寬，推車整台（含車台）都在門洞範圍內通過   // 右牆門洞（送貨進門）
BOX("qWr", "qRoom", qx1, qx1 + 0.25, 0, QH, qz0 - 0.25, QDZ0, "wallH"); BOX("qWr2", "qRoom", qx1, qx1 + 0.25, 0, QH, QDZ1, QD / 2, "wallH");
BOX("qWrH", "qRoom", qx1, qx1 + 0.25, QDH, QH, QDZ0, QDZ1, "wallH");
P({ id: "qDoorF", layer: "qRoom", shape: "box", size: [0.34, QDH, 0.12], pos: [R2(qx1 + 0.12), R2(QDH / 2), 0], at: [[0, 0, R2(QDZ0 + 0.06)], [0, 0, R2(QDZ1 - 0.06)]], mat: "woodD" });
P({ id: "qDoorT", layer: "qRoom", shape: "box", size: [0.34, 0.12, R2(QDZ1 - QDZ0)], pos: [R2(qx1 + 0.12), R2(QDH + 0.06), R2((QDZ0 + QDZ1) / 2)], mat: "woodD" });
BOX("qSkB", "qRoom", qx0, qx1, 0.12, 0.5, qz0, qz0 + 0.06, "oakD"); BOX("qSkL", "qRoom", qx0, qx0 + 0.06, 0.12, 0.5, qz0, QD / 2, "oakD");
// 後牆窗（窗框、玻璃、十字窗櫺、窗台）
BOX("qWinG", "qRoom", QX - 1.2, QX + 3.2, 3.6, 7.0, qz0 + 0.01, qz0 + 0.04, "window");
P({ id: "qWinF", layer: "qRoom", shape: "box", size: [4.6, 0.18, 0.15], pos: [R2(QX + 1.0), 0, R2(qz0 + 0.07)], at: [[0, 3.55, 0], [0, 7.05, 0], [0, 5.3, 0]], mat: "panel" });
P({ id: "qWinFv", layer: "qRoom", shape: "box", size: [0.18, 3.6, 0.15], pos: [0, 5.3, R2(qz0 + 0.07)], at: [[R2(QX - 1.25), 0, 0], [R2(QX + 3.25), 0, 0], [R2(QX + 1.0), 0, 0]], mat: "panel" });
BOX("qWinS", "qRoom", QX - 1.5, QX + 3.5, 3.35, 3.5, qz0, qz0 + 0.45, "panel");
// 吊燈（吸頂座、吊線、燈罩、燈泡）
P({ id: "qLampC", layer: "qRoom", shape: "cyl", size: [0.35, 0.12], rot: V, pos: [R2(QX - 1.5), R2(QH - 0.06), -1.0], mat: "panel" });
P({ id: "qLampW", layer: "qRoom", shape: "cyl", size: [0.025, 1.6], rot: V, pos: [R2(QX - 1.5), R2(QH - 0.9), -1.0], mat: "dark" });
P({ id: "qLampS", layer: "qRoom", shape: "cyl", size: [0.9, 0.5], rot: V, pos: [R2(QX - 1.5), R2(QH - 1.95), -1.0], mat: "panel2" });
P({ id: "qBulb", layer: "qRoom", shape: "sphere", size: [0.28], pos: [R2(QX - 1.5), R2(QH - 2.3), -1.0], mat: "lampOff" });
// 電箱（總開關）：左段後牆，箱體、蓋板、兩排小開關、總開關把手（念到通電時往上扳）
const PBX = R2(qx0 + 2.0), PBY = 5.2, PBZ = R2(qz0 + 0.02);
BOX("qPnlB", "qRoom", PBX - 0.9, PBX + 0.9, PBY - 1.2, PBY + 1.2, PBZ, PBZ + 0.3, "steel2");
BOX("qPnlIn", "qRoom", PBX - 0.75, PBX + 0.75, PBY - 1.05, PBY + 1.05, PBZ + 0.3, PBZ + 0.31, "panel");
P({ id: "qBrk", layer: "qRoom", shape: "box", size: [0.16, 0.36, 0.12], pos: [0, 0, R2(PBZ + 0.37)], at: Array.from({ length: 10 }, (_, i) => [R2(PBX - 0.55 + (i % 5) * 0.27), R2(PBY - 0.25 - Math.floor(i / 5) * 0.55), 0]), mat: "panel2" });
P({ id: "qBrkT", layer: "qRoom", shape: "box", size: [0.08, 0.14, 0.06], pos: [0, 0, R2(PBZ + 0.45)], at: Array.from({ length: 10 }, (_, i) => [R2(PBX - 0.55 + (i % 5) * 0.27), R2(PBY - 0.25 - Math.floor(i / 5) * 0.55 + 0.06), 0]), mat: "dark" });
BOX("qMainB", "qRoom", PBX - 0.35, PBX + 0.35, PBY + 0.3, PBY + 0.9, PBZ + 0.31, PBZ + 0.45, "dark");
P({ id: "qMainH", layer: "qRoom", shape: "box", size: [0.22, 0.42, 0.12], pos: [PBX, R2(PBY + 0.42), R2(PBZ + 0.52)], mat: "lampR" });
P({ id: "qMainL", layer: "qRoom", shape: "box", size: [0.12, 0.08, 0.03], pos: [R2(PBX + 0.6), R2(PBY + 0.85), R2(PBZ + 0.32)], mat: "lampOff" });
P({ id: "qConduit", layer: "qRoom", shape: "box", size: [0.1, R2(QH - PBY - 1.2), 0.06], pos: [PBX, R2(PBY + 1.2 + (QH - PBY - 1.2) / 2), R2(qz0 + 0.03)], mat: "panel" });
// 電燈開關（兩個，門邊高度）、插座（三個，踢腳上方）：面板＋按鍵／插孔，念到時亮
const QSW = [[R2(qx0 + 4.4), 4.1], [R2(qx0 + 5.1), 4.1]], QSK = [[R2(qx0 + 4.75), 1.1], [R2(QX + 1.0), 1.1], [R2(qx1 - 1.6), 1.1]];
QSW.forEach(([x, y], i) => { P({ id: `qSw${i}`, layer: "qRoom", shape: "box", size: [0.45, 0.62, 0.05], pos: [x, y, R2(qz0 + 0.025)], mat: "panel" });
  P({ id: `qSwK${i}`, layer: "qRoom", shape: "box", size: [0.3, 0.42, 0.06], pos: [x, y, R2(qz0 + 0.06)], mat: "lampOff" }); });
QSK.forEach(([x, y], i) => { P({ id: `qSk${i}`, layer: "qRoom", shape: "box", size: [0.5, 0.5, 0.05], pos: [x, y, R2(qz0 + 0.025)], mat: "panel" });
  P({ id: `qSkH${i}`, layer: "qRoom", shape: "box", size: [0.05, 0.15, 0.03], pos: [0, R2(y + 0.04), R2(qz0 + 0.06)], at: [[R2(x - 0.09), 0, 0], [R2(x + 0.09), 0, 0]], mat: "pocket" });
  P({ id: `qSkL${i}`, layer: "qRoom", shape: "box", size: [0.1, 0.05, 0.03], pos: [x, R2(y - 0.17), R2(qz0 + 0.06)], mat: "lampOff" }); });
// 落地燈（中間插座旁）：底座、燈桿、燈罩、燈泡、電線到插座
const FLX = R2(QX + 2.4);
P({ id: "qFlrB", layer: "qRoom", shape: "cyl", size: [0.45, 0.1], rot: V, pos: [FLX, 0.17, R2(qz0 + 1.2)], mat: "dark" });
VC("qFlrP", "qRoom", 0.05, 0.2, 5.0, "steel", { x: FLX, z: R2(qz0 + 1.2) });
P({ id: "qFlrS", layer: "qRoom", shape: "cyl", size: [0.6, 0.8], rot: V, pos: [FLX, 5.3, R2(qz0 + 1.2)], mat: "paper" });
P({ id: "qFlrBulb", layer: "qRoom", shape: "sphere", size: [0.2], pos: [FLX, 5.05, R2(qz0 + 1.2)], mat: "lampOff" });
PIPE("qFlrC", "qRoom", [[FLX, 0.15, R2(qz0 + 1.2)], [FLX, 0.15, R2(qz0 + 0.3)], [R2(QX + 1.0), 0.15, R2(qz0 + 0.3)], [R2(QX + 1.0), 1.0, R2(qz0 + 0.12)]], 0.035, "rubber", { jmat: "rubber" });
// 家具（兩台推車，從右牆門洞外推進來）：沙發（布面、坐墊、靠墊、扶手、木腳）、冰箱（雙門、把手、腳）
const QSZ = 0.9;
LAY("qSofa", [5, 3, QX - 3.2, 1.5]);
const Q_CS = CART("qSofaC", "qSofa", QX - 3.2, QSZ, 5.4, 2.6, 1);
{ const n = parts.length, sx = QX - 3.2, sw = 4.8, sd = 2.2, z = QSZ;
  BOX("qSofaBase", "qSofa", sx - sw / 2, sx + sw / 2, 0.25, 0.95, z - sd / 2, z + sd / 2, "fabricD");
  P({ id: "qSofaSeat", layer: "qSofa", shape: "box", size: [1.36, 0.3, 1.5], pos: [0, 1.1, R2(z + 0.25)], at: [-1.4, 0, 1.4].map((dx) => [R2(sx + dx), 0, 0]), mat: "fabric" });
  BOX("qSofaBack", "qSofa", sx - sw / 2, sx + sw / 2, 0.95, 2.3, z - sd / 2, z - sd / 2 + 0.55, "fabricD");
  P({ id: "qSofaPil", layer: "qSofa", shape: "box", size: [1.3, 0.9, 0.25], pos: [0, 1.7, R2(z - sd / 2 + 0.7)], at: [-1.4, 0, 1.4].map((dx) => [R2(sx + dx), 0, 0]), mat: "fabric" });
  P({ id: "qSofaArm", layer: "qSofa", shape: "box", size: [0.4, 1.0, R2(sd)], pos: [0, 1.4, z], at: [[R2(sx - sw / 2 - 0.2), 0, 0], [R2(sx + sw / 2 + 0.2), 0, 0]], mat: "fabricD" });
  P({ id: "qSofaLeg", layer: "qSofa", shape: "cyl", size: [0.08, 0.25], rot: V, pos: [0, 0.125, 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(sx + a * (sw / 2 - 0.2)), 0, R2(z + b * (sd / 2 - 0.2))]), mat: "oakD" });
  LIFT(n, CART_TOP); }
LAY("qFrg", [3, 6, QX + 4.4, 3]);
const Q_CF = CART("qFrgC", "qFrg", QX + 4.4, QSZ, 2.6, 2.4, 1);
{ const n = parts.length, fx = QX + 4.4, fw = 2.2, fd = 2.0, fh = 5.4, z = QSZ;
  BOX("qFrgB", "qFrg", fx - fw / 2, fx + fw / 2, 0.15, 0.15 + fh, z - fd / 2, z + fd / 2, "panel");
  P({ id: "qFrgDr", layer: "qFrg", shape: "box", size: [R2(fw / 2 - 0.06), R2(fh * 0.62), 0.06], pos: [0, R2(0.15 + fh * 0.36), R2(z + fd / 2 + 0.03)], at: [[R2(fx - fw / 4), 0, 0], [R2(fx + fw / 4), 0, 0]], mat: "panel2" });
  P({ id: "qFrgDt", layer: "qFrg", shape: "box", size: [R2(fw - 0.1), R2(fh * 0.3), 0.06], pos: [fx, R2(0.15 + fh * 0.83), R2(z + fd / 2 + 0.03)], mat: "panel2" });
  P({ id: "qFrgH", layer: "qFrg", shape: "box", size: [0.08, 1.4, 0.1], pos: [0, R2(0.15 + fh * 0.5), R2(z + fd / 2 + 0.1)], at: [[R2(fx - 0.15), 0, 0], [R2(fx + 0.15), 0, 0]], mat: "chrome" });
  P({ id: "qFrgHt", layer: "qFrg", shape: "box", size: [1.0, 0.08, 0.1], pos: [fx, R2(0.15 + fh * 0.7), R2(z + fd / 2 + 0.1)], mat: "chrome" });
  P({ id: "qFrgG", layer: "qFrg", shape: "box", size: [R2(fw - 0.3), 0.05, 0.02], pos: [fx, 0, R2(z + fd / 2 + 0.01)], at: [0.25, 0.35].map((y) => [0, y, 0]), mat: "pocket" });
  LIFT(n, CART_TOP); }
CART_D.qSofa = 14; CART_D.qFrg = 12; CART_D.bBox = -12;
WHEEL_ACT("bBoxWhl", B_BOXC, CART_D.bBox);
WHEEL_ACT("qSofaWhl", Q_CS, CART_D.qSofa); WHEEL_ACT("qFrgWhl", Q_CF, CART_D.qFrg);

// ── S-04 動作 ──
actions.mCpuIn = { type: "pulse", _說明: "s1 念到處理器：處理器散熱器亮", parts: ["mCpuHb", "mCpuHt"], color: "lampY", glow: 1.2, freq: 1.2, halo: 0.6 };
actions.mMemIn = { type: "pulse", _說明: "s1 念到記憶體：記憶體條亮", parts: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `mDm${i}Bd`), color: "lampY", glow: 1.2, freq: 1.2, halo: 0.6 };
actions.mBareHi = { type: "pulse", _說明: "s2 念到機殼：已裝好的機殼邊、風扇、電源亮一下", parts: ["mWallL", "mWallR", "mWallB", "mPsuR", "mFanCg"], color: "lampY", glow: 0.6, freq: 1.0, halo: 0.3 };
actions.bPwr = { type: "pulse", _說明: "開機：電源燈恆亮綠", parts: B_SRV.pwr, color: "okC", glow: 1.4, freq: 0.01, halo: 0, steady: true };
actions.bNic = { type: "pulse", _說明: "網路測試：網路燈閃（兩組頻率不同＝錯開）", parts: B_SRV.nic, color: "okC", glow: 1.6, freq: 3.0, blink: true, halo: 0 };
actions.bSwLed = { type: "pulse", _說明: "交換器埠燈跟著網路測試閃", parts: ["bSwLed"], color: "okC", glow: 1.6, freq: 2.9, blink: true, halo: 0 };
actions.bNic2 = { type: "pulse", parts: B_SRV.nic2, color: "okC", glow: 1.6, freq: 2.3, blink: true, halo: 0 };
actions.bSsd = { type: "pulse", _說明: "硬碟測試：抽取盒燈閃（讀寫；奇偶兩組錯開）", parts: B_SRV.ssd, color: "okC", glow: 1.6, freq: 3.6, blink: true, halo: 0 };
actions.bSsd2 = { type: "pulse", parts: B_SRV.ssd2, color: "okC", glow: 1.6, freq: 2.6, blink: true, halo: 0 };
[0, 1, 2, 3, 4].forEach((i) => { actions[`bRow${i}`] = { type: "pulse", _說明: "螢幕上第 i 項測試通過（綠）；物理 r2：光暈精靈不吃深度、會透過機殼，站 B 一律不用光暈", parts: [`bRow${i}`], color: "okC", glow: 1.3, freq: 0.01, halo: 0, steady: true }; });
actions.bBar = { type: "pulse", _說明: "燒機：負載長條亮橘、慢閃（全力跑）", parts: ["bBar"], color: "heatC", glow: 1.0, freq: 0.7, halo: 0 };
actions.bStrip = { type: "pulse", parts: ["bStripL"], color: "okC", glow: 1.0, freq: 0.01, halo: 0, steady: true };
actions.bRPwr = { type: "pulse", _說明: "整櫃開機：每台電源燈亮", parts: [...B_R.pwr, ...B_SWL], color: "okC", glow: 1.4, freq: 0.01, halo: 0, steady: true };
actions.bRAct = { type: "pulse", _說明: "整櫃測試：硬碟、網路燈閃", parts: [...B_R.ssd, ...B_R.nic], color: "okC", glow: 1.6, freq: 3.2, blink: true, halo: 0 };
FLAPS.forEach(({ id, pivot, axis, ang }) => { actions[`${id}Cl`] = { type: "rotate", _說明: "紙箱上蓋繞折線闔上，闔上後停住", parts: [id], axis, angle: ang, hold: true, pivots: { [id]: pivot } }; });
actions.qMain = { type: "rotate", _說明: "總開關把手往上扳（通電）", parts: ["qMainH"], axis: [1, 0, 0], angle: -40, hold: true, pivots: { qMainH: [PBX, R2(PBY + 0.6), R2(PBZ + 0.45)] } };
actions.qMainL = { type: "pulse", parts: ["qMainL"], color: "okC", glow: 1.4, freq: 0.01, halo: 0.5, steady: true };
actions.qBulb = { type: "pulse", _說明: "吊燈亮（開關試過）", parts: ["qBulb"], color: "lampY", glow: 2.2, freq: 0.01, halo: 1.6, steady: true };
actions.qSwK = { type: "pulse", parts: ["qSwK0", "qSwK1"], color: "lampY", glow: 1.2, freq: 1.2, halo: 0.5 };
actions.qSk = { type: "pulse", parts: ["qSkL0", "qSkL1", "qSkL2"], color: "okC", glow: 1.4, freq: 0.01, halo: 0.5, steady: true };
actions.qFlr = { type: "pulse", _說明: "落地燈插在插座上，插座通電後亮", parts: ["qFlrBulb"], color: "lampY", glow: 2.0, freq: 0.01, halo: 1.2, steady: true };
Object.assign(anchors, {
  mCpuC: A("mCpu", [CPUX, R2(MB + 2.1), CPUZ], 0, -120), mMemA: A("mMem", [R2(CPUX + 3.0), R2(MB + 1.6), R2(CPUZ + 2.4)], 0, -120),
  mGpuA: A("mG1", [R2((GPUC[1][0] + GPUC[1][1]) / 2), R2(MB + 1.9), R2(GPUC[1][2] + 1.5)], 0, -120),
  mSsdA: A("mSsd", [R2(mx0 + 4.0), R2(MY + 3.9), R2(mz1 + 0.1)], 0, 120), mNicA: A("mDpu", [DPX, R2(MB + 3.2), R2(mz0 + 2.5)], 0, -120),
  bSrvA: A("bSrv", [R2(BBX - 0.6), R2(BTY + 0.9), 3.3], 0, -100), bMonA: A("bMon", [MONX, R2(MONY + 1.4), MONZ], 0, -100),
  bBoxA: A("bBox", [BOXX, R2(BY2 + BH2 + 0.1), BOXZ], 0, -100), bRackA: A("bRack", [BRX, 20.6, BRZ], 0, -100),
  qPnlA: A("qRoom", [PBX, R2(PBY + 1.2), PBZ], 0, -100), qSwA: A("qRoom", [R2(qx0 + 4.75), 4.5, qz0], 0, -100), qSkA: A("qRoom", [R2(QX + 1.0), 1.4, qz0], 0, -100),
});

// 物理 r2 必改 4：吊具（測試區天車吊鉤）：鋼索從畫面上方垂下、吊鉤、吊架橫桿、四條吊帶兜住伺服器兩側；跟伺服器同一段移動，放進箱子後升回畫面外
LAY("bHoist", [6, 30, BBX - 0.6, 20], true);
{ const hx = R2(BBX - 0.6), hz = 0.1, ty = R2(BTY + 0.88);
  VC("bHoistW", "bHoist", 0.05, ty + 1.75, ty + 40, "dark", { x: hx, z: hz });
  BOX("bHoistHk", "bHoist", hx - 0.25, hx + 0.25, ty + 1.35, ty + 1.8, hz - 0.15, hz + 0.15, "warnY");
  BOX("bHoistBar", "bHoist", hx - 2.4, hx + 2.4, ty + 1.15, ty + 1.3, hz - 0.12, hz + 0.12, "steel");
  P({ id: "bHoistSl", layer: "bHoist", shape: "box", size: [0.05, 0.95, 0.05], rot: [0, 0, 0], pos: [0, R2(ty + 0.75), 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(hx + a * 2.28), 0, R2(hz + b * 0.12)]), mat: "dark" });
  P({ id: "bHoistSt", layer: "bHoist", shape: "box", size: [0.06, 1.02, 0.35], pos: [0, R2(ty - 0.42), 0], at: [[-1, -2.2], [1, -2.2], [-1, 2.2], [1, 2.2]].map(([a, z]) => [R2(hx + a * 2.25), 0, R2(hz + z)]), mat: "cableY" });
  P({ id: "bHoistSb", layer: "bHoist", shape: "box", size: [4.56, 0.04, 0.35], pos: [hx, R2(ty - 0.92), 0], at: [[0, 0, R2(hz - 2.2)], [0, 0, R2(hz + 2.2)]], mat: "cableY" }); }
// 物理 r2 必改 3：會從畫面外進場的零件層不算主素材（版面檢查才不會因為它們在畫面上緣外而誤報），起點因此可以放在畫面外
for (const l of layers) if (["mG0", "mG1", "mG2", "mG3", "mCpu", "mMem", "mSsd", "mDpu", "mLid"].includes(l.id) || /^bR\d$/.test(l.id)) l.bg = true;

// 標註點（Z1 標籤的引線落點）
const GCX = (i) => R2((GPUC[i][0] + GPUC[i][1]) / 2);
Object.assign(anchors, {
  rRack: A("rRack", [RX, 20.6, RZ], 0, -120), rPrint: A("rPrint", [RX, PY1, PZ], 0, -100),
  tPlan: A("tPlan", [TX - 1.2, 6.2, PLZ], -60, -100), tSock: A("tSock", [TSH.sx[2], 2.8, TSH.z0 + 0.3], 80, -100),
  tSmall: A("tSmall", [SMX, 7, -6], 0, -80), tShop: A("tShop", [TX, 7, -6], 0, -80), tLarge: A("tLarge", [LGX, 7, -6], 0, -80),
  mGpu: A("mGrid", [R2((GPUC[0][0] + GPUC[0][1]) / 2), R2(MB + 1.9), R2(GPUC[0][2] + 1.5)], 0, -120), mCpu: A("mGrid", [R2(CPUC[0] + 0.3), R2(MB + 1.9), R2(CPUC[3] - 0.6)], 0, -120), mDpu: A("mGrid", [DPX, R2(MB + 1.1), R2(mz0 + 2.5)], 0, -120),
  mWall: A("mWall", [MX, 19.8, WZ - 0.3], 0, -80),
  hCaseTop: A("hCaseB", [GX - 5, hcH, hcz0 + 0.4], 0, -100),
  hWaitCpu: A("hWait", [GX + 24.8, 1.3, -0.8], 80, 0), hWaitMem: A("hWait", [GX + 20.3, 0.75, 2.0], 80, 60),
  hGpu: A("hSw", [R2(GX - 5.2), R2(HB + 0.15), 0], 0, -120), hLink: A("hSw", [HSW[1], HB + 1.2, 0], 0, -120),
  hCase: A("hCaseL", [hcx0, hcH, -4], -80, -100), hPsu: A("hPsu", [GX + 6, 2.3, -16.6], 0, -100), hFan: A("hFan", [GX + 8.2, 2.2, 14.9], 60, 0),
  lCase: A("lCase", [lx0, L1Y + 0.1, LZF - 2], -80, -60), lPsu: A("lPsu", [LX + 1.95, L1Y + 1.0, LZF - 0.3], 80, -80), lFan: A("lFan", [LX - 1.5, L1Y + L1H - 0.2, LZF - 0.1], 0, -80),
  kKit: A("kKit", [KX, KY + KH + 1.0, KZ], 0, -100),
});

const model = {
  name: "示意 第一層準系統（沿用參考設計模型＋待裝區）：機房一櫃與藍圖、連鎖店公版店面、2U 機殼位置格與選配、八顆繪圖晶片主板與外圍、兩台示意伺服器、機櫃第一層、整套廚房設備",
  unit: "示意", size: { w: 40, h: 18, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 60, elev: 24, y: 3 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { BOXY: R2(BY2 + 0.5), BOXSZ: R2(BOXZ + BD2 / 2 - 0.7), BTY, BX, QX, BBX, BRX, BOXX, BRY, CART_D, RX, TX, MX, HX: GX, VX, LX, KX, SMX, LGX, VL, VR, PY0, PY1, MB, CPUX, DPX, GPUX: [0, 1, 2, 3].map(GCX), HB, L1Y },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
