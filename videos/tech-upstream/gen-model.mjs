// node videos/tech-upstream/gen-model.mjs → 寫 videos/tech-upstream/model.json
// 2026/11/30 tech-upstream（系列 4 開頭：上游總覽，晶片設計公司有哪幾類、台灣各家做什麼）。寫法照 tech-tester/gen-model.mjs。
// 單位：示意（1＝1 cm 左右），地板 y＝0，x 向右、z 向觀眾。站點（相隔 40，換幕硬切）：
//   B 伺服器主機板（加速器、CPU、記憶體條、供電、網路晶片、管理晶片、擴充槽；念到「誰設計」時加速器正上方浮出設計圖）（x 0）
//   S 兩類（賣工具台：工作站＋積木＋統包工具箱｜賣晶片台：晶片料盤疊）（x 40）｜E 設計軟體（桌、雙螢幕、主機、鍵盤；房子線框→晶片版圖→掃描驗證；牆面新思、益華、西門子）（x 80）
//   I 矽智財（晶片底板＋插槽，帶凸點的積木區塊落下拼入；力旺名牌）（x 120）｜D 設計服務（輸送線：規格書→版圖→晶圓→封好的晶片→裝箱量產；創意電子、世芯名牌）（x 160）
//   P 產品別（六座展示台：手機、AI 加速卡、記憶體、電源模組、螢幕驅動、網通交換器；聯發科、瑞昱、聯詠 LOGO）（x 200）｜N 交給工廠（規格書→版圖→光罩→工廠；v6 12/04 起片中不出現）（x 240）
//   示意，非特定廠牌／型號（LOGO 只用 Commons 原檔）。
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

// ── 貼圖：國旗、台積電 LOGO（原檔）、沒有原檔可用的公司用白底深色字名牌、電阻率表頭 ──
const TEX = ["flag:US", "flag:DE", "flag:TW", "logo:synopsys", "logo:cadence", "logo:siemens", "logo:mediatek", "logo:realtek", "logo:novatek",
  "text:ememory=力旺|矽智財", "text:guc=創意電子|設計服務", "text:alchip=世芯|設計服務", "text:tools=賣工具和服務|軟體・矽智財・服務", "text:chips=賣晶片|照用途分六類", "text:pphone=手機主晶片|Phone SoC", "text:pai=AI 加速|AI", "text:pmem=記憶體|Memory", "text:ppow=電源管理|PMIC", "text:pdisp=顯示驅動|Display driver", "text:pnet=網通|Network", "text:pssd=SSD 控制|SSD controller", "text:pbmc=伺服器管理|BMC", "text:phs=高速介面|USB／PCIe", "text:ptouch=觸控|Touch", "text:pmcu=微控制器|MCU", "text:popt=光學感測|Optical sensor", "logo:phison", "logo:siliconmotion", "logo:nuvoton", "logo:winbond", "logo:macronix", "text:himax=奇景|顯示驅動", "text:elan=義隆|觸控", "text:aspeed=信驊|伺服器管理", "text:asmedia=祥碩|高速介面", "text:richtek=立錡|電源管理", "text:pixart=原相|光學感測", "text:nanya=南亞科|記憶體", "text:next=晶圓代工|交給工廠"];
{ const r = spawnSync("node", [path.join(HERE, "..", "..", "scripts", "three", "make-brand-tex.mjs"), "tech-upstream", ...TEX], { encoding: "utf8" }); if (r.status !== 0) { console.error(r.stdout, r.stderr); process.exit(1); } }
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

// ═════ 地板 ═════
LAY("floor", [300, 2, 120, 0], true);
P({ id: "floor", layer: "floor", shape: "slab", size: [320, 0.5, 60], r: 0.2, pos: [120, -0.25, 0], mat: "floor" });
P({ id: "floorSeam", layer: "floor", shape: "slab", size: [320, 0.04, 0.1], pos: [120, 0.01, 0], at: Array.from({ length: 9 }, (_, i) => [0, 0, -20 + i * 5]), mat: "seam" });

// ═════ 站 B：伺服器主機板（示意）═════
const BX = 0, BY = 0.9;
LAY("bBoard", [26, 1, BX, 0.6]);
P({ id: "bStand", layer: "bBoard", shape: "cyl", size: [0.25, BY - 0.2], pos: [0, (BY - 0.2) / 2, 0], at: [[-12, 0, -8], [12, 0, -8], [-12, 0, 8], [12, 0, 8], [0, 0, -8], [0, 0, 8], [-6, 0, 0], [6, 0, 0]].map(([x, y, z]) => [BX + x, y, z]), mat: "steel2" });
BOX("bPcb", "bBoard", BX - 13, BX + 13, BY - 0.2, BY, -9, 9, "pcbT");
P({ id: "bHole", layer: "bBoard", shape: "tube", size: [0.34, 0.18, 0.03], rot: V, pos: [0, BY + 0.01, 0], at: [[-12, 0, -8], [12, 0, -8], [-12, 0, 8], [12, 0, 8], [0, 0, -8], [0, 0, 8], [-6, 0, 0], [6, 0, 0]].map(([x, y, z]) => [BX + x, y, z]), mat: "padAu" });
P({ id: "bSilk", layer: "bBoard", shape: "box", size: [0.9, 0.01, 0.06], pos: [0, BY + 0.005, 0], at: [[-8, 0, -3.2], [-1, 0, -5.2], [6, 0, -5], [-11, 0, 6.6], [3, 0, 3.2], [9, 0, 7.4]].map(([x, y, z]) => [BX + x, y, z]), mat: "silk" });
P({ id: "bVia", layer: "bBoard", shape: "cyl", size: [0.05, 0.012], pos: [0, BY + 0.006, 0], at: Array.from({ length: 60 }, () => [R2(BX - 12 + rnd() * 24), 0, R2(-8.5 + rnd() * 17)]), mat: "padAu" });
// 加速器（大晶片）：插座框＋四顆螺絲＋封裝
LAY("bAcc", [7, 2, BX - 4, 1.4]);
BOX("bAccFr", "bAcc", BX - 7.6, BX - 0.4, BY, BY + 0.18, -4.6, 2.6, "steel2");
P({ id: "bAccScr", layer: "bAcc", shape: "cyl", size: [0.22, 0.3], pos: [0, BY + 0.2, 0], at: [[-7.2, 0, -4.2], [-0.8, 0, -4.2], [-7.2, 0, 2.2], [-0.8, 0, 2.2]].map(([x, y, z]) => [BX + x, y, z]), mat: "steel" });
CHIP("bAcc", "bAcc", BX - 4, BY + 0.2, -1, 6, 6, { lid: 0.72, lt: 0.35, nb: 10 });
// CPU
LAY("bCpu", [5, 2, BX + 5, 1.3]);
BOX("bCpuFr", "bCpu", BX + 2.6, BX + 7.4, BY, BY + 0.15, -3.4, 1.4, "steel2");
CHIP("bCpu", "bCpu", BX + 5, BY + 0.17, -1, 4.2, 4.2, { lid: 0.78, lt: 0.3 });
// 記憶體條 ×6
LAY("bMem", [4, 2.5, BX + 10.5, 2]);
for (let i = 0; i < 6; i++) DIMM(`bMem${i}`, "bMem", R2(BX + 9.2 + i * 0.62), BY, -1.5, 9.5);
// 供電：功率級晶片、電感、電容
LAY("bPwr", [3, 1.5, BX - 10, 1.4]);
for (let i = 0; i < 8; i++) { const z = R2(-6.5 + i * 1.3);
  BOX(`bPwrQ${i}`, "bPwr", BX - 11.2, BX - 10.5, BY, BY + 0.14, z - 0.35, z + 0.35, "dram"); BOX(`bPwrL${i}`, "bPwr", BX - 10.2, BX - 9.2, BY, BY + 0.9, z - 0.5, z + 0.5, "ind");
  BOX(`bPwrLm${i}`, "bPwr", BX - 10.0, BX - 9.4, BY + 0.9, BY + 0.92, z - 0.25, z + 0.25, "silk"); }
P({ id: "bPwrC", layer: "bPwr", shape: "cyl", size: [0.26, 0.9], pos: [0, BY + 0.45, 0], at: Array.from({ length: 6 }, (_, i) => [BX - 12.2, 0, R2(-6 + i * 2.2)]), mat: "cap" });
P({ id: "bPwrCt", layer: "bPwr", shape: "cyl", size: [0.265, 0.02], pos: [0, BY + 0.9, 0], at: Array.from({ length: 6 }, (_, i) => [BX - 12.2, 0, R2(-6 + i * 2.2)]), mat: "dark" });
BOX("bAtx", "bPwr", BX + 9, BX + 12.6, BY, BY + 0.9, 6.6, 8.4, "dark"); P({ id: "bAtxH", layer: "bPwr", shape: "box", size: [0.28, 0.05, 0.28], pos: [0, BY + 0.91, 0], at: Array.from({ length: 16 }, (_, i) => [R2(BX + 9.3 + (i % 8) * 0.43), 0, R2(7.1 + Math.floor(i / 8) * 0.6)]), mat: "rubber" });
// 網路晶片＋光纖模組籠子；管理晶片＋快閃記憶體；擴充槽
LAY("bNet", [6, 1.5, BX - 4, 1.2]);
CHIP("bNet", "bNet", BX - 4, BY, 5.6, 2, 2, { lid: 0.8, lt: 0.12, lmat: "dram", nb: 6 });
P({ id: "bNetHs", layer: "bNet", shape: "box", size: [1.5, 0.5, 0.08], pos: [0, BY + 0.6, 0], at: Array.from({ length: 6 }, (_, i) => [BX - 4, 0, R2(5.0 + i * 0.24)]), mat: "alu" });
P({ id: "bNetCage", layer: "bNet", shape: "box", size: [1.6, 1.1, 2.2], pos: [0, BY + 0.55, 7.9], at: [[BX - 7.2, 0, 0], [BX - 5.4, 0, 0]], mat: "steel2" });
P({ id: "bNetPort", layer: "bNet", shape: "box", size: [1.2, 0.6, 0.04], pos: [0, BY + 0.55, 9.02], at: [[BX - 7.2, 0, 0], [BX - 5.4, 0, 0]], mat: "rubber" });
LAY("bBmc", [3, 1, BX - 10, 1]);
CHIP("bBmc", "bBmc", BX - 10, BY, 6.4, 1.4, 1.4, { lid: 0.85, lt: 0.1, lmat: "dram", nb: 5, caps: false }); BOX("bFlash", "bBmc", BX - 8.4, BX - 7.6, BY, BY + 0.12, 6.0, 6.8, "dram");
LAY("bSlot", [9, 1, BX + 4, 1]);
P({ id: "bSlotB", layer: "bSlot", shape: "box", size: [8, 0.5, 0.5], pos: [BX + 4, BY + 0.25, 0], at: [[0, 0, 4.4], [0, 0, 5.6]], mat: "dark" });
P({ id: "bSlotK", layer: "bSlot", shape: "box", size: [0.3, 0.52, 0.52], pos: [BX + 7.6, BY + 0.26, 0], at: [[0, 0, 4.4], [0, 0, 5.6]], mat: "panel2" });
// 浮出的設計圖：加速器正上方一張藍色版圖（外框＋功能區塊＋格線）
LAY("bPrint", [7, 0.5, BX - 4, 5]);
const PY = 5.2;
BOX("bPrintBg", "bPrint", BX - 7.3, BX - 0.7, PY - 0.02, PY, -4.3, 2.3, "bpSoft");
OUTLINE("bPrintO", "bPrint", BX - 7.3, BX - 0.7, -4.3, 2.3, PY + 0.02, 0.08, "bp");
OUTLINE("bPrintA", "bPrint", BX - 6.8, BX - 4.2, -3.8, -1.4, PY + 0.03, 0.05, "bp"); OUTLINE("bPrintB", "bPrint", BX - 3.8, BX - 1.2, -3.8, -1.4, PY + 0.03, 0.05, "bp");
OUTLINE("bPrintC", "bPrint", BX - 6.8, BX - 1.2, -0.9, 1.8, PY + 0.03, 0.05, "bp");
P({ id: "bPrintG", layer: "bPrint", shape: "box", size: [5.4, 0.02, 0.02], pos: [BX - 4, PY + 0.03, 0], at: Array.from({ length: 5 }, (_, i) => [0, 0, R2(-0.5 + i * 0.5)]), mat: "bp" });
P({ id: "bPrintLine", layer: "bPrint", shape: "box", size: [0.03, R2(PY - BY - 0.8), 0.03], pos: [0, R2((PY + BY + 0.8) / 2), 0], at: [[BX - 7.3, 0, -4.3], [BX - 0.7, 0, -4.3], [BX - 7.3, 0, 2.3], [BX - 0.7, 0, 2.3]], mat: "bpSoft" });

// ═════ 站 S：兩類（賣工具｜賣晶片）═════
const SX = 40;
LAY("sTool", [8, 6, SX - 6, 3]); LAY("sChip", [8, 6, SX + 6, 3]);
for (const [ly, cx] of [["sTool", SX - 6], ["sChip", SX + 6]]) {
  BOX(`${ly}Pl`, ly, cx - 4.5, cx + 4.5, 0, 1.4, -3.5, 3.5, "panel"); BOX(`${ly}Top`, ly, cx - 4.6, cx + 4.6, 1.4, 1.55, -3.6, 3.6, "band");
  BOX(`${ly}Ft`, ly, cx - 4.5, cx + 4.5, 0.9, 1.05, 3.5, 3.52, "mark"); }
// 賣工具台：小工作站（螢幕＋版圖）、一組積木、工具箱
BOX("sToolMon", "sTool", SX - 9.6, SX - 5.6, 3.0, 5.6, -2.0, -1.8, "dark"); BOX("sToolScr", "sTool", SX - 9.4, SX - 5.8, 3.2, 5.4, -1.8, -1.78, "panelD");
VOUT("sToolLay", "sTool", SX - 9.0, SX - 6.2, 3.6, 5.0, -1.76, 0.06, "bp"); VC("sToolNeck", "sTool", 0.12, 1.55, 3.0, "steel2", { x: SX - 7.6, z: -1.9 }); BOX("sToolFoot", "sTool", SX - 8.4, SX - 6.8, 1.55, 1.65, -2.4, -1.4, "steel2");
BLOCK("sToolBk1", "sTool", SX - 4.6, 1.55, -0.6, 1.6, 1.6, 0.6, "legoB"); BLOCK("sToolBk2", "sTool", SX - 3.2, 1.55, 0.6, 1.6, 0.8, 0.6, "legoY"); BLOCK("sToolBk3", "sTool", SX - 4.6, 2.15, -0.6, 0.8, 0.8, 0.6, "legoT");
BOX("sToolBox", "sTool", SX - 9.5, SX - 6.5, 1.55, 2.6, 0.6, 2.6, "motorR"); BOX("sToolBoxL", "sTool", SX - 9.55, SX - 6.45, 2.6, 2.75, 0.55, 2.65, "dark"); BOX("sToolBoxH", "sTool", SX - 8.4, SX - 7.6, 2.95, 3.05, 1.55, 1.65, "steel2"); P({ id: "sToolBoxHp", layer: "sTool", shape: "box", size: [0.08, 0.25, 0.1], pos: [0, 2.85, 1.6], at: [[SX - 8.4, 0, 0], [SX - 7.6, 0, 0]], mat: "steel2" });
P({ id: "sToolBoxLt", layer: "sTool", shape: "box", size: [0.3, 0.35, 0.06], pos: [0, 2.55, 2.63], at: [[SX - 9.0, 0, 0], [SX - 7.0, 0, 0]], mat: "steel" }); BOX("sToolBoxHg", "sTool", SX - 9.4, SX - 6.6, 2.6, 2.7, 0.5, 0.58, "steel");
BOX("sToolBoxLb", "sTool", SX - 8.6, SX - 7.4, 1.9, 2.3, 2.6, 2.63, "warnY");
// 賣晶片台：三疊料盤＋盤裡晶片
for (let k = 0; k < 3; k++) for (let s = 0; s < 3; s++) { const cx = SX + 3.2 + s * 2.9, y = R2(1.55 + k * 0.42);
  BOX(`sTr${s}_${k}`, "sChip", cx - 1.3, cx + 1.3, y, y + 0.32, -2.4, 2.4, "tray");
  P({ id: `sTrP${s}_${k}`, layer: "sChip", shape: "box", size: [0.82, 0.02, 0.82], pos: [0, R2(y + 0.325), 0], at: Array.from({ length: 8 }, (_, i) => [R2(cx - 0.5 + (i % 2) * 1.0), 0, R2(-1.8 + Math.floor(i / 2) * 1.2)]), mat: "pocket" });
  BOX(`sTrE${s}_${k}`, "sChip", cx - 1.32, cx + 1.32, y + 0.12, y + 0.16, 2.4, 2.42, "seam");
  if (k === 2 && s !== 1) P({ id: `sTrC${s}_${k}`, layer: "sChip", shape: "box", size: [0.7, 0.14, 0.7], pos: [0, R2(y + 0.39), 0], at: Array.from({ length: 8 }, (_, i) => [R2(cx - 0.5 + (i % 2) * 1.0), 0, R2(-1.8 + Math.floor(i / 2) * 1.2)]), mat: s === 1 ? "sm" : "dram" }); }
CHIP("sBig", "sChip", SX + 6.1, 2.75, 0, 2.4, 2.4, { lid: 0.72, lt: 0.2, nb: 7 });
LAY("sSigns", [20, 2, SX, 7]);
PLATE("sSignT", "sSigns", "sign-tools", 6.4, SX - 5.6, 6.9, -3.4); PLATE("sSignC", "sSigns", "sign-chips", 6.4, SX + 5.6, 6.9, -3.4);
P({ id: "sSignP", layer: "sSigns", shape: "cyl", size: [0.07, 5.6], pos: [0, 2.8, -3.45], at: [[SX - 8.6, 0, 0], [SX - 2.6, 0, 0], [SX + 2.6, 0, 0], [SX + 8.6, 0, 0]], mat: "steel2" });

// ═════ 站 E：設計軟體（工作桌、雙螢幕、主機、鍵盤滑鼠；桌面浮出房子線框→晶片版圖→掃描驗證；牆面三家外商 LOGO）═════
const EX = 80;
LAY("eDesk", [14, 4, EX, 2]);
BOX("eDeskTop", "eDesk", EX - 7, EX + 7, 2.6, 2.85, -2.5, 2.5, "desk"); BOX("eDeskEdge", "eDesk", EX - 7, EX + 7, 2.55, 2.85, 2.5, 2.55, "dark");
P({ id: "eDeskLeg", layer: "eDesk", shape: "box", size: [0.3, 2.55, 0.3], pos: [0, 1.275, 0], at: [[EX - 6.6, 0, -2.1], [EX + 6.6, 0, -2.1], [EX - 6.6, 0, 2.1], [EX + 6.6, 0, 2.1]], mat: "steel" });
BOX("eDeskBar", "eDesk", EX - 6.6, EX + 6.6, 0.6, 0.8, -2.2, -2.0, "steel");
// 雙螢幕（左：房子設計圖｜右：晶片版圖），邊框、支架、底座、電源燈
LAY("eMonA", [4, 3, EX - 2.6, 4.5]); LAY("eMonB", [4, 3, EX + 2.6, 4.5]);
for (const [ly, cx] of [["eMonA", EX - 2.6], ["eMonB", EX + 2.6]]) {
  BOX(`${ly}F`, ly, cx - 2.4, cx + 2.4, 3.6, 6.4, -1.9, -1.7, "dark"); BOX(`${ly}S`, ly, cx - 2.25, cx + 2.25, 3.75, 6.25, -1.7, -1.68, "panelD");
  VC(`${ly}N`, ly, 0.12, 2.85, 3.6, "steel2", { x: cx, z: -1.95 }); BOX(`${ly}Ft`, ly, cx - 0.8, cx + 0.8, 2.85, 2.95, -2.4, -1.5, "steel2");
  SPH(`${ly}Led`, ly, 0.05, cx + 2.1, 3.68, -1.68, "lampG"); }
// 左螢幕：房子線框（屋頂斜線用多段小方塊近似）
VOUT("eHouse", "eMonA", EX - 3.8, EX - 1.4, 4.1, 5.2, -1.66, 0.05, "bp");
P({ id: "eHouseRoof", layer: "eMonA", shape: "box", size: [0.25, 0.05, 0.05], pos: [0, 0, -1.66], at: Array.from({ length: 10 }, (_, i) => { const u = i / 9; return [R2(EX - 3.8 + u * 2.4), R2(5.2 + (1 - Math.abs(u * 2 - 1)) * 0.75), 0]; }), mat: "bp" });
VOUT("eHouseDoor", "eMonA", EX - 2.8, EX - 2.3, 4.1, 4.75, -1.66, 0.04, "bpSoft"); VOUT("eHouseWin", "eMonA", EX - 3.5, EX - 3.0, 4.5, 4.9, -1.66, 0.04, "bpSoft");
// 右螢幕：版圖（功能區塊色塊＋走線）
P({ id: "eLayBk", layer: "eMonB", shape: "box", size: [0.9, 0.7, 0.02], pos: [0, 0, -1.665], at: [[EX + 1.2, 5.6, 0], [EX + 2.3, 5.6, 0], [EX + 3.4, 5.6, 0], [EX + 1.2, 4.6, 0], [EX + 2.3, 4.6, 0], [EX + 3.4, 4.6, 0]], mat: "bpSoft" });
P({ id: "eLayW", layer: "eMonB", shape: "box", size: [3.4, 0.03, 0.01], pos: [EX + 2.3, 0, -1.655], at: [4.1, 5.1, 6.05].map((y) => [0, y, 0]), mat: "bp" });
// 主機（側邊百葉、前面板、燈）、鍵盤（按鍵陣列）、滑鼠
LAY("ePc", [2, 4, EX + 8.5, 2]);
BOX("ePcB", "ePc", EX + 7.6, EX + 9.6, 0, 4.2, -1.6, 2.0, "dark"); BOX("ePcF", "ePc", EX + 7.7, EX + 9.5, 0.2, 4.0, 2.0, 2.04, "band");
P({ id: "ePcV", layer: "ePc", shape: "box", size: [0.02, 0.08, 3.0], pos: [EX + 9.61, 0, 0.2], at: Array.from({ length: 12 }, (_, i) => [0, R2(0.8 + i * 0.25), 0]), mat: "steel2" });
SPH("ePcLed", "ePc", 0.07, EX + 8.6, 3.6, 2.06, "lampG"); P({ id: "ePcBtn", layer: "ePc", shape: "cyl", size: [0.16, 0.04], rot: V, pos: [EX + 8.6, 3.2, 2.06], mat: "steel2" });
BOX("eKb", "eDesk", EX - 2.6, EX + 2.6, 2.85, 2.97, 0.4, 1.9, "panel2");
P({ id: "eKey", layer: "eDesk", shape: "box", size: [0.3, 0.06, 0.28], pos: [0, 3.0, 0], at: Array.from({ length: 60 }, (_, i) => [R2(EX - 2.35 + (i % 15) * 0.335), 0, R2(0.6 + Math.floor(i / 15) * 0.34)]), mat: "dark" });
BOX("eMouse", "eDesk", EX + 3.4, EX + 3.9, 2.85, 3.05, 0.8, 1.6, "panel2"); BOX("eCable", "eDesk", EX + 2.6, EX + 3.4, 2.86, 2.89, 1.15, 1.25, "rubber");
// 桌面浮出的立體圖：房子線框（左）、晶片版圖（右，分層色塊）＋驗證掃描條
LAY("eHolo1", [4, 3, EX - 3, 5.5]);
OUTLINE("eH1b", "eHolo1", EX - 5.2, EX - 1.2, -0.4, 1.8, 3.5, 0.06, "bp"); OUTLINE("eH1t", "eHolo1", EX - 5.2, EX - 1.2, -0.4, 1.8, 5.3, 0.06, "bp");
P({ id: "eH1v", layer: "eHolo1", shape: "box", size: [0.06, 1.8, 0.06], pos: [0, 4.4, 0], at: [[EX - 5.2, 0, -0.4], [EX - 1.2, 0, -0.4], [EX - 5.2, 0, 1.8], [EX - 1.2, 0, 1.8]], mat: "bp" });
P({ id: "eH1r", layer: "eHolo1", shape: "box", size: [4.0, 0.06, 0.06], pos: [EX - 3.2, 6.3, 0.7], mat: "bp" });
P({ id: "eH1rs", layer: "eHolo1", shape: "box", size: [0.06, 0.06, 1.6], pos: [0, 0, 0], at: [[EX - 5.2, 5.8, 0.2], [EX - 5.2, 5.8, 1.2], [EX - 1.2, 5.8, 0.2], [EX - 1.2, 5.8, 1.2]], rot: [45, 0, 0], mat: "bp" });
LAY("eHolo2", [4, 2, EX + 3, 4.5]);
BOX("eH2Base", "eHolo2", EX + 1.0, EX + 5.2, 3.5, 3.6, -0.4, 1.8, "si");
P({ id: "eH2Blk", layer: "eHolo2", shape: "box", size: [1.2, 0.35, 0.8], pos: [0, 3.78, 0], at: [[EX + 1.8, 0, 0.1], [EX + 3.1, 0, 0.1], [EX + 4.4, 0, 0.1], [EX + 1.8, 0, 1.2], [EX + 3.1, 0, 1.2], [EX + 4.4, 0, 1.2]], mat: "bpSoft" });
P({ id: "eH2Wire", layer: "eHolo2", shape: "box", size: [4.0, 0.04, 0.04], pos: [EX + 3.1, 4.0, 0], at: [[0, 0, -0.25], [0, 0, 0.65], [0, 0, 1.65]], mat: "bp" });
P({ id: "eH2Ok", layer: "eHolo2", shape: "sphere", size: [0.14], pos: [0, 4.15, 0], at: [[EX + 1.8, 0, 0.1], [EX + 3.1, 0, 0.1], [EX + 4.4, 0, 0.1], [EX + 1.8, 0, 1.2], [EX + 3.1, 0, 1.2], [EX + 4.4, 0, 1.2]], mat: "okGlow" });
LAY("eScan", [0.3, 1.2, EX + 1, 4]);
BOX("eScanBar", "eScan", EX + 0.9, EX + 1.0, 3.6, 4.6, -0.5, 1.9, "laser");
// 牆面三家外商 LOGO＋國旗（念到「外商」才落下）
LAY("eWall", [18, 7, EX, 6]);
BOX("eWallB", "eWall", EX - 9, EX + 9, 0, 9.5, -5.2, -5.0, "panel"); P({ id: "eWallSeam", layer: "eWall", shape: "box", size: [0.04, 9.5, 0.02], pos: [0, 4.75, -4.99], at: [-4.5, 0, 4.5].map((x) => [EX + x, 0, 0]), mat: "seam" });
LAY("eLogos", [16, 2, EX, 8.2]);
[["synopsys", -5.8, "US"], ["cadence", 0, "US"], ["siemens", 5.8, "DE"]].forEach(([n, dx, c], i) => {
  BOX(`eLg${i}B`, "eLogos", EX + dx - 2.4, EX + dx + 2.4, 7.4, 8.9, -4.98, -4.9, "panel2"); PLATE(`eLg${i}`, "eLogos", `sign-${n}`, 4.2, EX + dx, 8.15, -4.88);
  const s = SIGN[`flag-${c}`]; PLATE(`eLf${i}`, "eLogos", `flag-${c}`, 1.0, EX + dx - 1.8, R2(7.0), -4.88); });

// ═════ 站 I：矽智財（晶片底板＋插槽；帶凸點的積木區塊依序落下拼入；力旺名牌＋國旗）═════
const IX = 120;
LAY("iBase", [12, 1, IX, 0.6]);
BOX("iBaseP", "iBase", IX - 6.5, IX + 6.5, 0, 0.6, -5, 5, "band");
BOX("iDie", "iBase", IX - 6, IX + 6, 0.6, 0.85, -4.5, 4.5, "si");
P({ id: "iDieGrid", layer: "iBase", shape: "box", size: [12, 0.01, 0.02], pos: [IX, 0.86, 0], at: Array.from({ length: 10 }, (_, i) => [0, 0, R2(-4.5 + i)]), mat: "seam" });
P({ id: "iDiePad", layer: "iBase", shape: "box", size: [0.3, 0.02, 0.3], pos: [0, 0.86, 0], at: Array.from({ length: 22 }, (_, i) => i < 11 ? [R2(IX - 5.5 + i * 1.1), 0, 4.2] : [R2(IX - 5.5 + (i - 11) * 1.1), 0, -4.2]), mat: "padAu" });
OUTLINE("iSlotA", "iBase", IX - 5.6, IX - 1.4, -3.6, 0.4, 0.88, 0.07, "bp"); OUTLINE("iSlotB", "iBase", IX - 0.9, IX + 5.6, -3.6, -1.4, 0.88, 0.07, "bp");
OUTLINE("iSlotC", "iBase", IX - 0.9, IX + 2.2, -0.9, 3.4, 0.88, 0.07, "bp"); OUTLINE("iSlotD", "iBase", IX + 2.8, IX + 5.0, 0.4, 2.6, 0.88, 0.07, "bp");
// 客戶自己的區塊（已在板上，灰）
LAY("iOwn", [4, 1, IX - 3.5, 1.2]); BLOCK("iOwn", "iOwn", IX - 3.6, 0.85, 2.4, 3.6, 2.6, 0.6, "legoG");
// 四塊現成區塊：處理器核心（藍）、高速介面（青）、記憶體控制（紫）、安全記憶區塊（黃，力旺專做的那一類）
LAY("iCpu", [4, 1.5, IX - 3.5, 1.6]); BLOCK("iCpu", "iCpu", IX - 3.5, 0.85, -1.6, 3.8, 3.6, 0.9, "legoB");
LAY("iIo", [6, 1.5, IX + 2.35, 1.6]); BLOCK("iIo", "iIo", IX + 2.35, 0.85, -2.5, 6.1, 1.8, 0.7, "legoT");
P({ id: "iIoPin", layer: "iIo", shape: "box", size: [0.12, 0.4, 0.2], pos: [0, 1.15, -3.45], at: Array.from({ length: 12 }, (_, i) => [R2(IX - 0.6 + i * 0.5), 0, 0]), mat: "padAu" });
LAY("iMc", [3, 1.5, IX + 0.65, 1.6]); BLOCK("iMc", "iMc", IX + 0.65, 0.85, 1.25, 2.7, 4.1, 0.8, "legoP");
LAY("iSec", [2, 1.5, IX + 3.9, 1.6]); BLOCK("iSec", "iSec", IX + 3.9, 0.85, 1.5, 2.0, 2.0, 0.7, "legoY");
P({ id: "iSecLock", layer: "iSec", shape: "tube", size: [0.32, 0.2, 0.12], pos: [IX + 3.9, 2.15, 2.5], mat: "chrome" }); BOX("iSecLockB", "iSec", IX + 3.5, IX + 4.3, 1.55, 2.05, 2.48, 2.56, "chrome");
// 旁邊的「現成積木」料盒（左側）
LAY("iBin", [3, 2, IX - 8.8, 1.2]);
BOX("iBinB", "iBin", IX - 10.6, IX - 6.9, 0, 1.4, -2.6, 2.6, "tray"); BOX("iBinIn", "iBin", IX - 10.4, IX - 7.1, 1.0, 1.42, -2.4, 2.4, "pocket");
BLOCK("iBin1", "iBin", IX - 9.7, 1.42, -1.4, 1.4, 1.4, 0.5, "legoB"); BLOCK("iBin2", "iBin", IX - 8.0, 1.42, 0.2, 1.4, 0.8, 0.5, "legoT"); BLOCK("iBin3", "iBin", IX - 9.5, 1.42, 1.5, 0.8, 0.8, 0.5, "legoY");
LAY("iCo", [4, 6, IX + 8.5, 3]);
BOX("iCoB", "iCo", IX + 6.6, IX + 10.6, 3.2, 5.2, -2.2, -2.1, "panel2"); PLATE("iCoS", "iCo", "sign-ememory", 3.8, IX + 8.6, 4.2, -2.08);
VC("iCoP", "iCo", 0.07, 0, 3.2, "steel2", { x: IX + 8.6, z: -2.15 });
LAY("ifEm", [2, 6, IX + 10.8, 3]); FLAGPOLE("ifEm", "ifEm", "TW", IX + 10.6, -2.0, 5.6, 1.3);

// ═════ 站 D：設計服務（輸送線五站：規格書→版圖→晶圓→封好的晶片→裝箱量產；每站上方有門架燈）═════
const DX = 160, BELT = 2.0, DST = [-6.6, -3.3, 0, 3.3, 6.6].map((d) => R2(DX + d));
LAY("dLine", [22, 3, DX, 1.5]);
BOX("dFrame", "dLine", DX - 8.3, DX + 8.3, BELT - 0.5, BELT - 0.2, -1.6, 1.6, "steel2");
BOX("dBelt", "dLine", DX - 8.1, DX + 8.1, BELT - 0.2, BELT, -1.4, 1.4, "rubber");
P({ id: "dBeltSeam", layer: "dLine", shape: "box", size: [0.04, 0.01, 2.8], pos: [0, BELT + 0.005, 0], at: Array.from({ length: 21 }, (_, i) => [R2(DX - 7.9 + i * 0.79), 0, 0]), mat: "dark" });
P({ id: "dRoller", layer: "dLine", shape: "cyl", size: [0.28, 3.0], pos: [0, BELT - 0.32, 0], at: Array.from({ length: 9 }, (_, i) => [R2(DX - 8 + i * 2), 0, 0]), mat: "steel" });
P({ id: "dLeg", layer: "dLine", shape: "box", size: [0.3, BELT - 0.5, 0.3], pos: [0, (BELT - 0.5) / 2, 0], at: [-8, -4, 0, 4, 8].flatMap((d) => [[DX + d, 0, -1.4], [DX + d, 0, 1.4]]), mat: "dark" });
BOX("dMotor", "dLine", DX + 8.4, DX + 9.4, BELT - 1.2, BELT - 0.1, -0.6, 0.6, "motorB");
for (let i = 0; i < 5; i++) { const x = DST[i];
  P({ id: `dArch${i}`, layer: "dLine", shape: "box", size: [0.18, BELT + 2.6, 0.18], pos: [0, R2((BELT + 2.6) / 2), 0], at: [[x, 0, -1.8], [x, 0, 1.8]], mat: "steel2" });
  P({ id: `dArchF${i}`, layer: "dLine", shape: "box", size: [0.45, 0.06, 0.45], pos: [0, 0.03, 0], at: [[x, 0, -1.8], [x, 0, 1.8]], mat: "rubber" });
  P({ id: `dArchK${i}`, layer: "dLine", shape: "box", size: [0.14, 0.14, 0.26], pos: [0, BELT - 0.35, 0], at: [[x, 0, -1.68], [x, 0, 1.68]], mat: "steel" });
  BOX(`dArchS${i}`, "dLine", x - 0.25, x + 0.25, BELT + 1.6, BELT + 2.2, 1.6, 1.75, "dark"); SPH(`dArchSL${i}`, "dLine", 0.06, x, BELT + 1.9, 1.78, "lampG");
  BOX(`dArchT${i}`, "dLine", x - 0.3, x + 0.3, BELT + 2.6, BELT + 2.9, -1.9, 1.9, "band"); SPH(`dLamp${i}`, "dLine", 0.13, x, BELT + 3.05, 0, "lampOff"); }
// 五站的東西
LAY("dSpec", [2, 1, DST[0], 2.3]);
BOX("dSpecP", "dSpec", DST[0] - 1.0, DST[0] + 1.0, BELT, BELT + 0.04, -1.2, 1.2, "paper");
P({ id: "dSpecL", layer: "dSpec", shape: "box", size: [1.4, 0.01, 0.06], pos: [DST[0], BELT + 0.05, 0], at: Array.from({ length: 7 }, (_, i) => [0, 0, R2(-0.9 + i * 0.3)]), mat: "ink" });
BOX("dSpecClip", "dSpec", DST[0] - 0.4, DST[0] + 0.4, BELT + 0.04, BELT + 0.14, -1.25, -1.0, "steel");
LAY("dLay", [2, 1, DST[1], 2.3]);
BOX("dLayD", "dLay", DST[1] - 1.0, DST[1] + 1.0, BELT, BELT + 0.15, -1.0, 1.0, "si");
P({ id: "dLayB", layer: "dLay", shape: "box", size: [0.55, 0.05, 0.55], pos: [0, BELT + 0.17, 0], at: [[-0.4, 0, -0.4], [0.4, 0, -0.4], [-0.4, 0, 0.4], [0.4, 0, 0.4]].map(([x, y, z]) => [DST[1] + x, y, z]), mat: "bpSoft" });
LAY("dWafer", [3, 1, DST[2], 2.3]);
VC("dWaf", "dWafer", 1.3, BELT, BELT + 0.06, "si", { x: DST[2], z: 0 });
P({ id: "dWafG", layer: "dWafer", shape: "box", size: [0.32, 0.01, 0.32], pos: [0, BELT + 0.065, 0], at: Array.from({ length: 49 }, (_, i) => [R2(DST[2] - 1.08 + (i % 7) * 0.36), 0, R2(-1.08 + Math.floor(i / 7) * 0.36)]).filter(([x, , z]) => Math.hypot(x - DST[2], z) < 1.1), mat: "bpSoft" });
BOX("dWafNotch", "dWafer", DST[2] - 0.08, DST[2] + 0.08, BELT, BELT + 0.07, 1.22, 1.32, "dark");
LAY("dPkg", [2, 1, DST[3], 2.5]);
CHIP("dPkg", "dPkg", DST[3], BELT + 0.12, 0, 1.8, 1.8, { lid: 0.7, lt: 0.22, nb: 6 });
LAY("dBox", [2.6, 2, DST[4], 3]);
BOX("dBoxB", "dBox", DST[4] - 1.2, DST[4] + 1.2, BELT, BELT + 1.4, -1.1, 1.1, "kraft"); BOX("dBoxT", "dBox", DST[4] - 1.22, DST[4] + 1.22, BELT + 0.6, BELT + 0.8, 1.1, 1.13, "warnY");
BOX("dBoxL", "dBox", DST[4] - 0.7, DST[4] + 0.3, BELT + 0.2, BELT + 0.5, 1.1, 1.14, "panel"); BOX("dBoxFl", "dBox", DST[4] - 1.2, DST[4] + 1.2, BELT + 1.4, BELT + 1.44, -1.1, 1.1, "kraftD");
// 這一幕最後：做好的 AI 晶片（大封裝）＋兩家名牌＋國旗
LAY("dAi", [3, 1, DX, 6.0]);
CHIP("dAi", "dAi", DX, 5.6, -0.2, 3.0, 3.0, { lid: 0.7, lt: 0.3, nb: 8 });
P({ id: "dAiHbm", layer: "dAi", shape: "box", size: [0.5, 0.3, 0.9], pos: [0, 6.03, 0], at: [[DX - 1.25, 0, -0.75], [DX - 1.25, 0, 0.35], [DX + 1.25, 0, -0.75], [DX + 1.25, 0, 0.35]], mat: "hbm" });
LAY("dCoG", [4, 8, DX - 4.6, 4]); SIGNPOST("dCoG", "dCoG", "sign-guc", DX - 4.6, -2.5, 7.4, 4.0);
LAY("dCoA", [4, 8, DX + 4.6, 4]); SIGNPOST("dCoA", "dCoA", "sign-alchip", DX + 4.6, -2.5, 7.4, 4.0);
LAY("dfG", [2, 6, DX - 8.0, 3]); FLAGPOLE("dfG", "dfG", "TW", DX - 8.0, -2.6, 8.4, 1.4);
LAY("dfA", [2, 6, DX + 7.3, 3]); FLAGPOLE("dfA", "dfA", "TW", DX + 7.3, -2.6, 8.4, 1.4);

// ═════ 站 P：產品地圖（12 格，六欄兩排；鏡頭沿 x 一欄一欄移；每格一座展示台＋台面名牌；念到發光、公司看板落在該欄後方）═════
//   欄 0 手機（後）網通（前）｜欄 1 顯示驅動／觸控｜欄 2 SSD 控制／伺服器管理｜欄 3 高速介面／電源管理｜欄 4 微控制器／光學感測｜欄 5 AI 加速（後）記憶體（前）
const PX = 200, PH = 1.6;
const PL = ["pPhone", "pAi", "pMem", "pPow", "pDisp", "pNet", "pSsd", "pBmc", "pHs", "pTouch", "pMcu", "pOpt"];
const PNAME = ["phone", "ai", "mem", "pow", "disp", "net", "ssd", "bmc", "hs", "touch", "mcu", "opt"];
const COLX = [-13.5, -8.1, -2.7, 2.7, 8.1, 13.5].map((d) => R2(PX + d));
const PCOL = [0, 5, 5, 3, 1, 0, 2, 2, 3, 1, 4, 4], PZS = [-3.2, -3.2, 3.2, 3.2, -3.2, 3.2, -3.2, 3.2, -3.2, 3.2, -3.2, 3.2];
const PXS = PCOL.map((c) => COLX[c]);
PL.forEach((ly, i) => { LAY(ly, [4.2, 4, PXS[i], 2.5]); PED(ly, ly, PXS[i], PZS[i]);
  PLATE(`${ly}_pedName`, ly, `sign-p${PNAME[i]}`, 2.4, PXS[i], R2(PH + 0.32), R2(PZS[i] + 1.72), { rot: [-58, 0, 0] }); });
// 手機：背蓋拆開，看到主板、主晶片（屏蔽罩）、電池、鏡頭模組
{ const x = PXS[0], y = PH + 0.12;
  BOX("pPhBody", "pPhone", x - 1.0, x + 1.0, y, y + 0.25, -1.9, 1.9, "dark"); BOX("pPhBd", "pPhone", x - 0.85, x + 0.85, y + 0.25, y + 0.3, -1.75, -0.1, "pcbT");
  BOX("pPhBat", "pPhone", x - 0.8, x + 0.8, y + 0.25, y + 0.42, 0.05, 1.7, "batt"); BOX("pPhBatL", "pPhone", x - 0.5, x + 0.5, y + 0.42, y + 0.43, 0.6, 1.2, "warnY");
  CHIP("pPhSoc", "pPhone", x - 0.15, y + 0.3, -1.0, 0.8, 0.8, { lid: 0.85, lt: 0.12, nb: 5, caps: false }); BOX("pPhShield", "pPhone", x - 0.62, x + 0.32, y + 0.3, y + 0.34, -1.5, -0.5, "steelCut");
  VC("pPhCam", "pPhone", 0.22, y + 0.3, y + 0.5, "glassDark", { x: x + 0.55, z: -1.45 }); P({ id: "pPhCap", layer: "pPhone", shape: "box", size: [0.08, 0.05, 0.05], pos: [0, y + 0.33, 0], at: Array.from({ length: 6 }, (_, i) => [R2(x + 0.5), 0, R2(-1.0 + i * 0.15)]), mat: "padAu" }); }
// AI 加速卡：板卡直立、散熱鰭片、大晶片＋四顆記憶體堆疊、金手指
{ const x = PXS[1], y = PH + 0.12;
  BOX("pAiBd", "pAi", x - 1.9, x + 1.9, y + 0.3, y + 2.5, -0.05, 0.05, "pcbT"); BOX("pAiAu", "pAi", x - 1.4, x + 1.4, y + 0.1, y + 0.3, -0.06, 0.06, "padAu");
  BOX("pAiBr", "pAi", x - 1.9, x - 1.8, y + 0.1, y + 2.6, -0.6, 0.6, "steel2");
  CHIP("pAiChip", "pAi", x, y + 1.4, 0.06, 1.4, 1.4, { lid: 0.6, lt: 0.12, nb: 6, caps: false }); BOX("pAiShroud", "pAi", x - 1.9, x + 1.9, y + 2.4, y + 2.5, 0.05, 0.85, "dark"); VT("pAiFan", "pAi", 0.45, 0.38, 0.84, 0.9, "steel2", { x: x + 1.0, z: 0.0 });
  P({ id: "pAiHbm", layer: "pAi", shape: "box", size: [0.3, 0.45, 0.14], pos: [0, 0, 0.14], at: [[x - 0.95, y + 1.65, 0], [x - 0.95, y + 1.15, 0], [x + 0.95, y + 1.65, 0], [x + 0.95, y + 1.15, 0]], mat: "hbm" });
  P({ id: "pAiFin", layer: "pAi", shape: "box", size: [0.06, 2.0, 0.5], pos: [0, y + 1.4, 0.55], at: Array.from({ length: 18 }, (_, i) => [R2(x - 1.7 + i * 0.2), 0, 0]), mat: "alu" }); }
// 記憶體條（直立，兩面顆粒）
DIMM("pMemD", "pMem", PXS[2], PH + 0.12, -0.6, 2.4, 1.1);
// 電源模組：小板、四顆電感、功率級晶片、電容、接線端子
{ const x = PXS[3], y = PH + 0.12;
  BOX("pPowBd", "pPow", x - 1.6, x + 1.6, y, y + 0.12, -1.4, 1.4, "pcbT");
  for (let i = 0; i < 4; i++) { const z = R2(-1.0 + i * 0.7); BOX(`pPowL${i}`, "pPow", x - 0.3, x + 0.4, y + 0.12, y + 0.72, z - 0.3, z + 0.3, "ind"); BOX(`pPowQ${i}`, "pPow", x - 1.0, x - 0.55, y + 0.12, y + 0.2, z - 0.22, z + 0.22, "dram"); }
  P({ id: "pPowC", layer: "pPow", shape: "cyl", size: [0.16, 0.6], pos: [0, y + 0.42, 0], at: Array.from({ length: 4 }, (_, i) => [R2(x + 1.0), 0, R2(-1.0 + i * 0.7)]), mat: "cap" });
  BOX("pPowT", "pPow", x - 1.55, x - 1.15, y + 0.12, y + 0.5, -1.3, 1.3, "motorB"); }
// 螢幕：直立面板（發光畫面）、底邊三條軟板（橘色）＋軟板上的驅動晶片、底座
{ const x = PXS[4], y = PH + 0.12;
  BOX("pDispF", "pDisp", x - 2.0, x + 2.0, y + 0.9, y + 3.6, -0.15, 0.05, "dark"); BOX("pDispS", "pDisp", x - 1.85, x + 1.85, y + 1.0, y + 3.5, 0.05, 0.07, "screen");
  P({ id: "pDispCof", layer: "pDisp", shape: "box", size: [0.7, 0.75, 0.03], pos: [0, y + 0.53, 0.1], at: [[x - 1.2, 0, 0], [x, 0, 0], [x + 1.2, 0, 0]], mat: "cof" });
  P({ id: "pDispIc", layer: "pDisp", shape: "box", size: [0.45, 0.14, 0.06], pos: [0, y + 0.5, 0.14], at: [[x - 1.2, 0, 0], [x, 0, 0], [x + 1.2, 0, 0]], mat: "dram" });
  BOX("pDispPcb", "pDisp", x - 1.9, x + 1.9, y, y + 0.16, -0.2, 0.6, "pcbT"); BOX("pDispStand", "pDisp", x - 0.2, x + 0.2, y, y + 0.9, -0.5, -0.15, "steel2"); }
// 網通交換器：機殼（蓋子拿掉）、前面一排網路孔、指示燈、晶片＋散熱片、天線
{ const x = PXS[5], y = PH + 0.12;
  BOX("pNetCase", "pNet", x - 1.9, x + 1.9, y, y + 0.6, -1.5, 1.5, "panel2"); BOX("pNetIn", "pNet", x - 1.8, x + 1.8, y + 0.15, y + 0.62, -1.4, 1.4, "pcbT");
  P({ id: "pNetPort", layer: "pNet", shape: "box", size: [0.4, 0.3, 0.05], pos: [0, y + 0.3, 1.51], at: Array.from({ length: 6 }, (_, i) => [R2(x - 1.4 + i * 0.5), 0, 0]), mat: "rubber" });
  P({ id: "pNetLed", layer: "pNet", shape: "sphere", size: [0.05], pos: [0, y + 0.52, 1.52], at: Array.from({ length: 6 }, (_, i) => [R2(x - 1.4 + i * 0.5), 0, 0]), mat: "lampG" });
  CHIP("pNetChip", "pNet", x - 0.3, y + 0.62, -0.3, 1.0, 1.0, { lid: 0.85, lt: 0.1, nb: 5, caps: false });
  P({ id: "pNetFin", layer: "pNet", shape: "box", size: [0.05, 0.35, 0.8], pos: [0, y + 1.12, -0.3], at: Array.from({ length: 8 }, (_, i) => [R2(x - 0.65 + i * 0.1), 0, 0]), mat: "alu" });
  BOX("pNetPsu", "pNet", x + 1.1, x + 1.7, y + 0.15, y + 0.5, -1.53, -1.5, "rubber"); P({ id: "pNetFanG", layer: "pNet", shape: "tube", size: [0.22, 0.18, 0.03], rot: V, pos: [0, y + 0.33, -1.52], at: [[x - 1.2, 0, 0], [x - 0.6, 0, 0]], mat: "steel2" }); }
// 新增六格的產品
const POS = (k) => [PXS[k], PH + 0.12];
// SSD（M.2 固態硬碟）：細長板、控制晶片、兩顆快閃記憶體、金手指、固定缺口
{ const [x, y] = POS(6);
  BOX("pSsdBd", "pSsd", x - 0.55, x + 0.55, y, y + 0.08, -1.9, 1.9, "pcbT"); BOX("pSsdAu", "pSsd", x - 0.5, x + 0.5, y + 0.01, y + 0.09, 1.65, 1.9, "padAu");
  CHIP("pSsdCtl", "pSsd", x, y + 0.08, 1.0, 0.6, 0.6, { lid: 0.9, lt: 0.06, lmat: "dram", nb: 5, caps: false });
  P({ id: "pSsdNand", layer: "pSsd", shape: "box", size: [0.8, 0.1, 0.95], pos: [x, y + 0.13, 0], at: [[0, 0, 0], [0, 0, -1.15]], mat: "dram" });
  P({ id: "pSsdNandL", layer: "pSsd", shape: "box", size: [0.5, 0.01, 0.2], pos: [x, y + 0.185, 0], at: [[0, 0, 0], [0, 0, -1.15]], mat: "silk" });
  BOX("pSsdLbl", "pSsd", x - 0.4, x + 0.4, y + 0.08, y + 0.09, -1.85, -1.7, "warnY"); }
// 伺服器管理（BMC）模組：小板、管理晶片、記憶體、快閃、網路孔、排針
{ const [x, y] = POS(7);
  BOX("pBmcBd", "pBmc", x - 1.4, x + 1.4, y, y + 0.1, -1.3, 1.3, "pcbT");
  CHIP("pBmcChip", "pBmc", x - 0.3, y + 0.1, -0.2, 1.0, 1.0, { lid: 0.85, lt: 0.08, lmat: "dram", nb: 6, caps: false });
  BOX("pBmcRam", "pBmc", x + 0.5, x + 1.1, y + 0.1, y + 0.2, -0.6, 0.2, "dram"); BOX("pBmcFl", "pBmc", x - 1.1, x - 0.7, y + 0.1, y + 0.18, 0.6, 1.0, "dram");
  BOX("pBmcRj", "pBmc", x + 0.4, x + 1.3, y + 0.1, y + 0.75, 0.5, 1.3, "steel2"); BOX("pBmcRjH", "pBmc", x + 0.55, x + 1.15, y + 0.25, y + 0.6, 1.3, 1.32, "rubber");
  P({ id: "pBmcPin", layer: "pBmc", shape: "box", size: [0.06, 0.3, 0.06], pos: [0, y + 0.25, -1.1], at: Array.from({ length: 10 }, (_, i) => [R2(x - 1.1 + i * 0.2), 0, 0]), mat: "padAu" });
  SPH("pBmcLed", "pBmc", 0.06, x + 1.2, y + 0.16, -1.1, "lampG"); }
// 高速介面（PCIe 轉接卡＋重定時晶片）：插槽、直立卡、晶片＋小散熱片、金手指
{ const [x, y] = POS(8);
  BOX("pHsSlot", "pHs", x - 1.6, x + 1.6, y, y + 0.35, -0.25, 0.25, "dark"); BOX("pHsBd", "pHs", x - 1.5, x + 1.5, y + 0.3, y + 2.2, -0.04, 0.04, "pcbT");
  BOX("pHsAu", "pHs", x - 1.2, x + 1.2, y + 0.3, y + 0.45, -0.05, 0.05, "padAu");
  CHIP("pHsChip", "pHs", x - 0.3, y + 1.25, 0.05, 0.8, 0.8, { lid: 0.8, lt: 0.06, lmat: "dram", nb: 5, caps: false }); P({ id: "pHsChip_x", layer: "pHs", shape: "box", size: [0.01, 0.01, 0.01], pos: [x, y + 1.2, 0.1], mat: "seam" });
  P({ id: "pHsFin", layer: "pHs", shape: "box", size: [0.05, 0.6, 0.3], pos: [0, y + 1.3, 0.25], at: Array.from({ length: 7 }, (_, i) => [R2(x - 0.6 + i * 0.1), 0, 0]), mat: "alu" });
  P({ id: "pHsCon", layer: "pHs", shape: "box", size: [0.5, 0.35, 0.3], pos: [0, y + 1.9, 0.18], at: [[x + 0.8, 0, 0], [x + 1.3, 0, 0]], mat: "steel2" });
  BOX("pHsBr", "pHs", x + 1.45, x + 1.55, y + 0.3, y + 2.3, -0.4, 0.4, "steel2"); }
// 觸控板：玻璃面板抬起一點，下面看得到感測走線板與觸控晶片
{ const [x, y] = POS(9);
  BOX("pTouchPcb", "pTouch", x - 1.6, x + 1.6, y, y + 0.08, -1.1, 1.1, "pcbT");
  P({ id: "pTouchGrid", layer: "pTouch", shape: "box", size: [3.0, 0.01, 0.03], pos: [x, y + 0.085, 0], at: Array.from({ length: 8 }, (_, i) => [0, 0, R2(-0.95 + i * 0.27)]), mat: "padAu" });
  CHIP("pTouchChip", "pTouch", x + 1.05, y + 0.08, 0.7, 0.5, 0.5, { lid: 0.9, lt: 0.06, lmat: "dram", nb: 4, caps: false });
  BOX("pTouchGlass", "pTouch", x - 1.7, x + 1.7, y + 0.5, y + 0.58, -1.2, 1.2, "window");
  P({ id: "pTouchPost", layer: "pTouch", shape: "cyl", size: [0.06, 0.42], pos: [0, y + 0.29, 0], at: [[x - 1.5, 0, -1.0], [x + 1.5, 0, -1.0], [x - 1.5, 0, 1.0], [x + 1.5, 0, 1.0]], mat: "steel2" });
  SPH("pTouchFinger", "pTouch", 0.22, x - 0.4, y + 0.82, 0.2, "kraft"); }
// 微控制器（MCU）小板：方形晶片四邊接腳、石英振盪器、按鍵、指示燈、排針
{ const [x, y] = POS(10);
  BOX("pMcuBd", "pMcu", x - 1.4, x + 1.4, y, y + 0.1, -1.0, 1.0, "pcbT");
  BOX("pMcuChip", "pMcu", x - 0.45, x + 0.45, y + 0.1, y + 0.2, -0.45, 0.45, "dram");
  P({ id: "pMcuPinX", layer: "pMcu", shape: "box", size: [0.04, 0.03, 0.14], pos: [0, y + 0.12, 0], at: Array.from({ length: 16 }, (_, i) => [R2(x - 0.35 + (i % 8) * 0.1), 0, i < 8 ? -0.52 : 0.52]), mat: "padAu" });
  P({ id: "pMcuPinZ", layer: "pMcu", shape: "box", size: [0.14, 0.03, 0.04], pos: [0, y + 0.12, 0], at: Array.from({ length: 16 }, (_, i) => [i < 8 ? R2(x - 0.52) : R2(x + 0.52), 0, R2(-0.35 + (i % 8) * 0.1)]), mat: "padAu" });
  BOX("pMcuXtal", "pMcu", x + 0.7, x + 1.1, y + 0.1, y + 0.25, -0.7, -0.5, "steel2");
  P({ id: "pMcuBtn", layer: "pMcu", shape: "cyl", size: [0.12, 0.1], pos: [0, y + 0.15, 0.7], at: [[x + 0.7, 0, 0], [x + 1.1, 0, 0]], mat: "rubber" });
  SPH("pMcuLed", "pMcu", 0.06, x - 1.1, y + 0.16, 0.7, "lampG");
  P({ id: "pMcuHdr", layer: "pMcu", shape: "box", size: [0.06, 0.3, 0.06], pos: [0, y + 0.25, -0.85], at: Array.from({ length: 8 }, (_, i) => [R2(x - 1.2 + i * 0.15), 0, 0]), mat: "padAu" }); }
// 光學感測（滑鼠剖開）：半透明外殼、底板、感測晶片、透鏡、光源
{ const [x, y] = POS(11);
  BOX("pOptBase", "pOpt", x - 0.8, x + 0.8, y, y + 0.12, -1.3, 1.3, "dark"); BOX("pOptPcb", "pOpt", x - 0.65, x + 0.65, y + 0.25, y + 0.3, -1.0, 0.8, "pcbT");
  CHIP("pOptChip", "pOpt", x, y + 0.3, 0.1, 0.5, 0.5, { lid: 0.9, lt: 0.08, lmat: "dram", nb: 4, caps: false });
  VC("pOptLens", "pOpt", 0.18, y + 0.12, y + 0.25, "quartz", { x, z: 0.1 }); SPH("pOptLed", "pOpt", 0.08, x - 0.35, y + 0.18, 0.4, "lampR");
  P({ id: "pOptShell", layer: "pOpt", shape: "slab", size: [1.7, 0.9, 2.7], r: 0.35, pos: [x, y + 0.55, 0], mat: "hous" });
  P({ id: "pOptWheel", layer: "pOpt", shape: "cyl", size: [0.14, 0.12], rot: HX, pos: [x, y + 0.85, -0.9], mat: "rubber" }); }
const ZOFF = { pPhone: -0.5, pSsd: -0.5, pHs: -0.7, pNet: -0.3 };   // 機構 v2：產品往台面後方收，前緣斜放名牌不被切過
for (const q of parts) { const i = PL.indexOf(q.layer); if (i < 0 || q.id.includes("_ped")) continue; q.pos[2] = R2(q.pos[2] + PZS[i] + (ZOFF[q.layer] ?? 0)); }
// 公司看板（念到才落下，左上角貼國旗）：看板的背板、立柱都落地
const COBOARD = (id, name, x, z, y, w = 2.6) => { LAY(id, [w, 1.5, x, y]); SIGNPOST(id, id, name, x, z, y, w);
  const s = SIGN[name], h = R2(w / s.aspect); PLATE(`${id}Fl`, id, "flag-TW", 0.5, R2(x - w / 2 + 0.2), R2(y + h / 2 + 0.05), R2(z + 0.02)); };
const CB = (c, n, name, y, dx = 0, dz = 0) => COBOARD(`pCo${n}`, name, R2(COLX[c] + dx), R2(-5.6 + dz), y, 2.4);   // 第三塊往後 1.0，立桿不穿過前面兩塊   // 看板都立在該欄後排台座後方
CB(0, "Mt", "sign-mediatek", 4.4, -1.45); CB(0, "Rt", "sign-realtek", 4.4, 1.45);
CB(1, "Nv", "sign-novatek", 6.5, -1.45); CB(1, "Hx", "sign-himax", 6.5, 1.45); CB(1, "El", "sign-elan", 7.8, 0, -1.0);
CB(2, "Ph", "sign-phison", 4.4, -1.45); CB(2, "Sm", "sign-siliconmotion", 4.4, 1.45); CB(2, "As", "sign-aspeed", 5.7, 0, -1.0);
CB(3, "Am", "sign-asmedia", 5.2, -1.45); CB(3, "Rk", "sign-richtek", 5.2, 1.45);
CB(4, "Nu", "sign-nuvoton", 4.4, -1.45); CB(4, "Px", "sign-pixart", 4.4, 1.45);
CB(5, "Na", "sign-nanya", 5.6, -1.45); CB(5, "Wb", "sign-winbond", 5.6, 1.45); CB(5, "Mx", "sign-macronix", 6.9, 0, -1.0);

// ═════ 站 N（v6 起不出現）：交給工廠（規格書→版圖→光罩→工廠；一路有資料流）═════
const NX = 240;
LAY("nBase", [22, 0.5, NX, 0.25]); BOX("nPl", "nBase", NX - 11, NX + 11, 0, 0.5, -4, 4, "band");
LAY("nSpec", [2, 1, NX - 8, 1]); BOX("nSpecP", "nSpec", NX - 9.2, NX - 6.8, 0.5, 0.55, -1.5, 1.5, "paper");
P({ id: "nSpecL", layer: "nSpec", shape: "box", size: [1.8, 0.01, 0.06], pos: [NX - 8, 0.56, 0], at: Array.from({ length: 8 }, (_, i) => [0, 0, R2(-1.1 + i * 0.3)]), mat: "ink" });
LAY("nLay", [3, 1, NX - 3, 1]); BOX("nLayD", "nLay", NX - 4.4, NX - 1.6, 0.5, 0.7, -1.4, 1.4, "si");
P({ id: "nLayB", layer: "nLay", shape: "box", size: [0.9, 0.06, 0.9], pos: [0, 0.73, 0], at: [[-0.6, 0, -0.6], [0.6, 0, -0.6], [-0.6, 0, 0.6], [0.6, 0, 0.6]].map(([x, y, z]) => [NX - 3 + x, y, z]), mat: "bpSoft" });
LAY("nMask", [3, 3, NX + 2.5, 2]);
BOX("nMaskP", "nMask", NX + 1.0, NX + 4.0, 0.75, 3.75, -0.06, 0.06, "quartz"); P({ id: "nMaskPat", layer: "nMask", shape: "box", size: [0.34, 0.12, 0.02], pos: [0, 0, 0.07], at: Array.from({ length: 30 }, (_, i) => [R2(NX + 1.5 + (i % 6) * 0.4), R2(1.4 + Math.floor(i / 6) * 0.38), 0]), mat: "chrome" });
P({ id: "nMaskPat2", layer: "nMask", shape: "box", size: [0.06, 1.7, 0.02], pos: [0, 2.2, 0.07], at: [[NX + 1.35, 0, 0], [NX + 3.65, 0, 0]], mat: "chrome" });
VOUT("nPelF", "nMask", NX + 1.2, NX + 3.8, 1.05, 3.45, 0.16, 0.08, "alu");
P({ id: "nMaskMk", layer: "nMask", shape: "box", size: [0.22, 0.04, 0.02], pos: [0, 0, 0.07], at: [[NX + 1.2, 3.55, 0], [NX + 3.8, 3.55, 0], [NX + 1.2, 0.95, 0], [NX + 3.8, 0.95, 0]], mat: "chrome" });
P({ id: "nMaskMk2", layer: "nMask", shape: "box", size: [0.04, 0.22, 0.02], pos: [0, 0, 0.07], at: [[NX + 1.2, 3.55, 0], [NX + 3.8, 3.55, 0], [NX + 1.2, 0.95, 0], [NX + 3.8, 0.95, 0]], mat: "chrome" });
BOX("nMaskStand", "nMask", NX + 0.8, NX + 4.2, 0.5, 0.75, -0.5, 0.5, "steel2"); P({ id: "nMaskClip", layer: "nMask", shape: "box", size: [0.2, 0.3, 0.3], pos: [0, 0.85, 0], at: [[NX + 1.2, 0, 0], [NX + 3.8, 0, 0]], mat: "dark" });
LAY("nFab", [6, 5, NX + 8.5, 2.5]);
BOX("nFabB", "nFab", NX + 5.8, NX + 11.2, 0.5, 4.2, -3.0, 1.6, "fab"); BOX("nFabRoof", "nFab", NX + 5.7, NX + 11.3, 4.2, 4.5, -3.1, 1.7, "roof");
BOX("nFabDoor", "nFab", NX + 7.0, NX + 8.6, 0.5, 2.4, 1.6, 1.64, "dark"); P({ id: "nFabWin", layer: "nFab", shape: "box", size: [0.8, 0.5, 0.03], pos: [0, 3.2, 1.63], at: [[NX + 7.0, 0, 0], [NX + 8.2, 0, 0], [NX + 9.4, 0, 0], [NX + 10.4, 0, 0]], mat: "window" });
P({ id: "nFabUnit", layer: "nFab", shape: "box", size: [1.0, 0.6, 1.0], pos: [0, 4.8, -1], at: [[NX + 6.8, 0, 0], [NX + 8.4, 0, 0], [NX + 10, 0, 0]], mat: "steel2" });
VC("nFabStack", "nFab", 0.3, 4.5, 6.4, "steel2", { x: NX + 10.6, z: -2.4 });
P({ id: "nFabSeam", layer: "nFab", shape: "box", size: [0.04, 3.7, 0.02], pos: [0, 2.35, 1.62], at: [6.4, 7.6, 8.8, 10.0].map((x) => [NX + x, 0, 0]), mat: "seam" });
BOX("nFabBand", "nFab", NX + 5.8, NX + 11.2, 2.9, 3.5, 1.6, 1.63, "glassDark");
P({ id: "nFabRoll", layer: "nFab", shape: "box", size: [1.5, 0.05, 0.03], pos: [NX + 10.0, 0, 1.65], at: Array.from({ length: 9 }, (_, i) => [0, R2(0.65 + i * 0.2), 0]), mat: "steel2" });
P({ id: "nFabDuct", layer: "nFab", shape: "cyl", size: [0.15, 4.4], rot: [0, 0, 90], pos: [NX + 8.4, 5.2, -1], mat: "steel" });
VC("nFabTower", "nFab", 0.8, 0.5, 2.6, "panel2", { x: NX + 10.0, z: -3.3 }); VT("nFabTowerT", "nFab", 0.82, 0.6, 2.6, 2.9, "dark", { x: NX + 10.0, z: -3.3 }); VC("nFabFan", "nFab", 0.5, 2.85, 2.95, "steel", { x: NX + 10.0, z: -3.3 });
P({ id: "nFabLouv", layer: "nFab", shape: "box", size: [0.9, 0.04, 0.02], pos: [NX + 6.6, 0, 1.64], at: Array.from({ length: 5 }, (_, i) => [0, R2(1.0 + i * 0.18), 0]), mat: "dark" });
LAY("nSign", [5, 2, NX, 6.5]); BOX("nSignBg", "nSign", NX - 2.6, NX + 2.6, 5.4, 7.6, -3.6, -3.5, "panel"); PLATE("nSignS", "nSign", "sign-next", 4.6, NX, 6.5, -3.48);
VC("nSignP", "nSign", 0.08, 0.5, 5.4, "steel2", { x: NX, z: -3.6 });

// ═════ 動作 ═════
actions.bTraffic = { type: "flow", _說明: "主機板上資料在加速器、CPU、記憶體之間流動（示意）", layer: "bBoard", path: [[BX - 4, BY + 0.05, 2.4], [BX - 4, BY + 0.05, 3.2], [BX + 5, BY + 0.05, 3.2], [BX + 5, BY + 0.05, 1.4], [BX + 9.0, BY + 0.05, 1.4]], n: 10, size: 0.16, shape: "dot", rate: 0.5, color: "powC", track: false, free: true };
actions.bTraffic2 = { type: "flow", layer: "bBoard", path: [[BX - 4, BY + 0.05, 4.4], [BX - 4, BY + 0.05, 3.6], [BX - 9.7, BY + 0.05, 3.6], [BX - 9.7, BY + 0.05, -6]], n: 8, size: 0.14, shape: "dot", rate: 0.45, phase: 0.3, color: "sig2C", track: false, free: true };
actions.bPrintGlow = { type: "pulse", parts: ["bPrintOX", "bPrintOZ"], color: "bpC", glow: 1.0, freq: 1.0, halo: 0.4 };
actions.eTyping = { type: "pulse", _說明: "鍵盤按鍵閃（在操作設計軟體）", parts: ["eKey"], color: "bpC", glow: 0.6, freq: 3, halo: 0.1 };
actions.eOk = { type: "pulse", _說明: "掃描驗證過的區塊亮綠燈", parts: ["eH2Ok"], color: "okC2", glow: 1.2, freq: 1.5, halo: 0.5 };
actions.eSig = { type: "flow", _說明: "版圖裡訊號沿走線跑（模擬）", layer: "eHolo2", path: [[EX + 1.1, 4.0, 0.65], [EX + 5.1, 4.0, 0.65]], n: 5, lanes: 3, laneDir: [0, 0, 1], laneGap: 0.9, size: 0.1, shape: "dot", rate: 0.8, color: "powC", track: false, free: true };
actions.iSecGlow = { type: "pulse", _說明: "安全記憶區塊（存金鑰、設定）亮起", parts: ["iSecB", "iSecLock"], color: "legoY", glow: 1.0, freq: 1.2, halo: 0.5 };
actions.iSlotGlow = { type: "pulse", parts: ["iSlotAX", "iSlotAZ", "iSlotBX", "iSlotBZ", "iSlotCX", "iSlotCZ", "iSlotDX", "iSlotDZ"], color: "bpC", glow: 0.8, freq: 1.2, halo: 0.3 };
actions.dBelt = { type: "flow", _說明: "輸送線往右走：規格→版圖→晶圓→封裝→量產", layer: "dLine", path: [[DX - 8, BELT + 0.04, 1.2], [DX + 8, BELT + 0.04, 1.2]], n: 10, size: 0.12, shape: "arrow", rate: 0.35, color: "powC", track: false, free: true };
actions.dRoll = { type: "rotate", parts: ["dRoller"], axis: [0, 0, 1], rps: 0.6 };
for (let i = 0; i < 5; i++) actions[`dLamp${i}`] = { type: "pulse", parts: [`dLamp${i}`], color: "okC2", glow: 1.2, freq: 0.01, halo: 0.5, steady: true };
actions.pPhGlow = { type: "pulse", parts: ["pPhSocLid"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pAiGlow = { type: "pulse", parts: ["pAiChipLid", "pAiHbm"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pMemGlow = { type: "pulse", parts: ["pMemDIc"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pPowGlow = { type: "pulse", parts: ["pPowQ0", "pPowQ1", "pPowQ2", "pPowQ3"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pDispGlow = { type: "pulse", parts: ["pDispIc"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pNetGlow = { type: "pulse", parts: ["pNetChipLid", "pNetLed"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pDispScan = { type: "flow", _說明: "驅動晶片把訊號送進面板（一行行點亮）", layer: "pDisp", path: [[PXS[4], PH + 0.9, PZS[4] + 0.12], [PXS[4], PH + 3.4, PZS[4] + 0.12]], n: 3, lanes: 3, laneDir: [1, 0, 0], laneGap: 1.2, size: 0.1, shape: "dot", rate: 0.9, color: "powC", track: false, free: true };
actions.pNetPkt = { type: "flow", _說明: "封包從網路孔進出晶片", layer: "pNet", path: [[PXS[5] - 1.4, PH + 0.75, PZS[5] + 1.5], [PXS[5] - 0.3, PH + 0.75, PZS[5] + 1.5], [PXS[5] - 0.3, PH + 0.75, PZS[5] + 0.3]], n: 4, lanes: 3, laneDir: [1, 0, 0], laneGap: 0.5, size: 0.08, shape: "dot", rate: 0.8, color: "sig2C", track: false, free: true };
actions.pNetPkt2 = { type: "flow", layer: "pNet", path: [[PXS[5] - 0.1, PH + 0.75, PZS[5] + 0.3], [PXS[5] - 0.1, PH + 0.75, PZS[5] + 1.5], [PXS[5] + 1.2, PH + 0.75, PZS[5] + 1.5]], n: 4, lanes: 3, laneDir: [1, 0, 0], laneGap: 0.5, size: 0.08, shape: "dot", rate: 0.8, color: "powC", track: false, free: true };
actions.pPowFlow = { type: "flow", _說明: "電從接線端子進來，經功率級晶片與電感分成幾路不同電壓（一進多出）", layer: "pPow", path: [[PXS[3] - 1.35, PH + 0.6, PZS[3] - 1.2], [PXS[3] - 1.35, PH + 0.6, PZS[3] + 1.2]], n: 4, size: 0.11, shape: "dot", rate: 0.7, color: "powC", track: false, free: true };
actions.pPowOut = { type: "flow", layer: "pPow", path: [[PXS[3] - 0.8, PH + 0.95, PZS[3]], [PXS[3] + 1.3, PH + 0.95, PZS[3]]], n: 6, lanes: 4, laneDir: [0, 0, 1], laneGap: 0.7, size: 0.11, shape: "dot", rate: 0.8, color: "sig2C", track: false, free: true };
actions.pSsdGlow = { type: "pulse", parts: ["pSsdCtlLid"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pSsdData = { type: "flow", _說明: "控制晶片決定資料放到哪顆快閃記憶體", layer: "pSsd", path: [[PXS[6], PH + 0.36, PZS[6] + 1.0], [PXS[6], PH + 0.36, PZS[6] - 1.3]], n: 4, lanes: 2, laneDir: [1, 0, 0], laneGap: 0.3, size: 0.09, shape: "dot", rate: 0.8, color: "powC", track: false, free: true };
actions.pBmcGlow = { type: "pulse", parts: ["pBmcChipLid", "pBmcLed"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pBmcNet = { type: "flow", _說明: "管理晶片經網路孔把溫度、狀態回報給遠端", layer: "pBmc", path: [[PXS[7] - 0.3, PH + 0.4, PZS[7] - 0.2], [PXS[7] + 0.85, PH + 0.4, PZS[7] - 0.2], [PXS[7] + 0.85, PH + 0.5, PZS[7] + 1.6]], n: 4, size: 0.09, shape: "dot", rate: 0.7, color: "sig2C", track: false, free: true };
actions.pHsGlow = { type: "pulse", parts: ["pHsChipLid"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pHsSig = { type: "flow", _說明: "一條通道進交換晶片，再分給好幾個裝置（一進多出）", layer: "pHs", path: [[PXS[8] - 1.2, PH + 0.6, PZS[8] + 0.1], [PXS[8] - 0.3, PH + 1.35, PZS[8] + 0.1], [PXS[8] + 0.6, PH + 1.35, PZS[8] + 0.1], [PXS[8] + 1.05, PH + 2.05, PZS[8] + 0.1]], n: 5, size: 0.11, shape: "dot", rate: 0.9, color: "powC", track: false, free: true };
actions.pHsSig2 = { type: "flow", _說明: "分出去的第二、三路（不同顏色）", layer: "pHs", path: [[PXS[8] + 0.6, PH + 1.35, PZS[8] + 0.1], [PXS[8] + 1.55, PH + 2.05, PZS[8] + 0.1]], n: 3, lanes: 2, laneDir: [0, -1, 0], laneGap: 0.55, size: 0.11, shape: "dot", rate: 0.9, color: "sig2C", track: false, free: true };
actions.pTouchGlow = { type: "pulse", parts: ["pTouchChipLid", "pTouchGrid"], color: "powC", glow: 1.4, freq: 1.2, halo: 0.6 };
actions.pMcuGlow = { type: "pulse", parts: ["pMcuChip", "pMcuLed"], color: "powC", glow: 1.6, freq: 1.2, halo: 0.9 };
actions.pOptGlow = { type: "pulse", parts: ["pOptChipLid", "pOptLed"], color: "lampR", glow: 1.4, freq: 1.2, halo: 0.6 };
actions.nData = { type: "flow", _說明: "設計資料一路交到工廠（示意）", layer: "nBase", path: [[NX - 8, 0.7, 2.2], [NX - 3, 0.9, 2.2], [NX + 2.5, 0.9, 2.2], [NX + 7.8, 0.9, 2.2], [NX + 7.8, 0.9, 1.7]], n: 10, size: 0.16, shape: "arrow", rate: 0.4, color: "powC", track: false, free: true };

// 標註點
Object.assign(anchors, {
  bAcc: A("bAcc", [BX - 4, BY + 0.9, -1], -120, -120), bCpu: A("bCpu", [BX + 5, BY + 0.8, -1], 100, -130), bMem: A("bMem", [BX + 10.5, BY + 2.1, -3], 140, -90),
  bPwr: A("bPwr", [BX - 10.85, BY + 0.16, -2.6], -150, -60), bNet: A("bNet", [BX - 4, BY + 1.0, 5.6], -120, 80), bPrint: A("bPrint", [BX - 4, PY, -4.3], 100, -110),
  sTool: A("sTool", [SX - 6, 3.0, 2.0], -60, 120), sChip: A("sChip", [SX + 6, 3.0, 2.0], 60, 120),
  eMonA: A("eMonA", [EX - 2.6, 6.4, -1.7], -120, -100), eMonB: A("eMonB", [EX + 2.6, 6.4, -1.7], 120, -100), eHolo1: A("eHolo1", [EX - 3.2, 6.3, 0.7], -100, -80), eHolo2: A("eHolo2", [EX + 3.1, 4.1, 1.8], 120, 90),
  eLogos: A("eLogos", [EX, 8.9, -4.9], 0, -100),
  iCpu: A("iCpu", [IX - 3.5, 1.9, -1.6], -140, -90), iIo: A("iIo", [IX + 4.0, 1.6, -3.4], 140, -90), iMc: A("iMc", [IX + 0.65, 1.7, 3.3], -100, 90), iSec: A("iSec", [IX + 3.9, 1.6, 2.5], 140, 80), iOwn: A("iOwn", [IX - 3.6, 1.5, 3.7], -140, 80), iBin: A("iBin", [IX - 8.8, 2.0, 1.5], -100, 90),
  dSpec: A("dSpec", [DST[0], BELT + 0.1, 1.2], -60, 110), dLay: A("dLay", [DST[1], BELT + 0.2, 1.0], -40, 120), dWafer: A("dWafer", [DST[2], BELT + 0.1, 1.3], 0, 120), dPkg: A("dPkg", [DST[3], BELT + 0.6, 0.9], 40, 120), dBox: A("dBox", [DST[4], BELT + 1.4, 1.1], 60, 110), dAi: A("dAi", [DX, 6.2, 1.3], 0, 100),
  pPhone: A("pPhone", [PXS[0], PH + 0.6, PZS[0]], -60, -120), pAi: A("pAi", [PXS[1], PH + 2.7, PZS[1]], 60, -120), pMem: A("pMem", [PXS[2], PH + 2.2, PZS[2]], 60, -120), pPow: A("pPow", [PXS[3], PH + 0.9, PZS[3]], 60, -120),
  pDisp: A("pDisp", [PXS[4], PH + 3.8, PZS[4]], -60, -120), pNet: A("pNet", [PXS[5], PH + 1.0, PZS[5]], 0, -120), pSsd: A("pSsd", [PXS[6], PH + 0.4, PZS[6]], 60, -120), pBmc: A("pBmc", [PXS[7], PH + 0.6, PZS[7]], -60, -120),
  pHs: A("pHs", [PXS[8], PH + 2.3, PZS[8]], 0, -120), pTouch: A("pTouch", [PXS[9], PH + 0.8, PZS[9]], 0, -120), pMcu: A("pMcu", [PXS[10], PH + 0.4, PZS[10]], -60, -120), pOpt: A("pOpt", [PXS[11], PH + 1.0, PZS[11]], 0, -120),
  nSpec: A("nSpec", [NX - 8, 0.6, 1.5], -60, 110), nLay: A("nLay", [NX - 3, 0.8, 1.4], -20, 120), nMask: A("nMask", [NX + 2.5, 3.5, 0], 20, -120), nFab: A("nFab", [NX + 8.5, 4.5, 1.6], 80, -110),
});

const model = {
  name: "示意 上游總覽：伺服器主機板、兩類（工具／晶片）、設計軟體工作站、矽智財積木、設計服務輸送線、產品展示台、交給工廠（規格→版圖→光罩→工廠，v6 起不出現）",
  unit: "示意", size: { w: 40, h: 18, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 60, elev: 24, y: 3 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { BX, SX, EX, IX, DX, PX, NX, DST, PXS, PZS, COLX, BY },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
