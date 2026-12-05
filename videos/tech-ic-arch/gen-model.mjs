// node videos/tech-ic-arch/gen-model.mjs → 寫 videos/tech-ic-arch/model.json（IC 上游第 3 集「畫藍圖」，2026/12/05）。1 單位≈10 cm（晶片放大示意）。
// 共用積木（材質、BOX／PA／DASHRECT／BLOCK 等）照抄 tech-system-compare/gen-model.mjs 第 11–300 行；以下站點全部新寫。鏡頭一律從 +z 看 −z，俯視靠 elev。
//   A 晶片（x 0）：封裝基板＋晶粒（銲墊環、細格線）、描圖紙藍圖、三區（運算／存資料／對外傳輸）、現成區塊（處理器核心、USB）落入、小記憶格
//   B 格局對照（x 60）：左＝住宅平面格局（客廳、廚房、門、動線虛線），右＝晶片三區（資料路徑）
//   C 程式編輯牆（x 120）：編輯視窗（逐行打出，示意）、設計軟體齒輪、下方長出邏輯閘與連線（合成，示意）、放大鏡
//   L 通用積木（x 180）：基板上的通用無字積木（凸點對準、卡上）、晶片槽與區塊接口對準卡入。不放任何品牌積木的字樣、LOGO、人偶、包裝盒
// 畫面不放外商名稱與 LOGO；不畫任何人；程式碼自己寫（示意）。隨機一律用 seeded rnd。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);

const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const pol = (aDeg, r) => [R2(r * Math.cos(aDeg * D2R)), R2(r * Math.sin(aDeg * D2R))];
let seed = 20261205;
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
const AX = 0, BXs = 60, CXs = 120, LXs = 180;
const info = {};
const ringPts = (cx, cz, half, n, y, off = 0) => { const pts = [], st = (2 * half) / n; for (let i = 0; i < n; i++) { const u = -half + st * (i + 0.5); pts.push([R2(cx + u), y, R2(cz - half + off)], [R2(cx + u), y, R2(cz + half - off)], [R2(cx - half + off), y, R2(cz + u)], [R2(cx + half - off), y, R2(cz + u)]); } return pts; };
const GRID = (id, layer, cx, cz, half, step, y, mat, t = 0.03) => {   // 細格線（俯視）
  const ls = []; for (let u = -half; u <= half + 1e-6; u += step) ls.push(R2(u));
  PA(`${id}X`, layer, "box", [2 * half, t, t], ls.map((u) => [cx, y, R2(cz + u)]), mat); PA(`${id}Z`, layer, "box", [t, t, 2 * half], ls.map((u) => [R2(cx + u), y, cz]), mat);
};
const DOTLINE = (id, layer, x0, z0, x1, z1, y, mat = "dash", seg = 0.35, gap = 0.3, t = 0.09) => {   // 直線虛線（只走 x 或 z）
  const horiz = Math.abs(z1 - z0) < 1e-6, L = horiz ? Math.abs(x1 - x0) : Math.abs(z1 - z0), s0 = horiz ? Math.min(x0, x1) : Math.min(z0, z1), pts = [];
  for (let u = 0; u + seg <= L + 1e-6; u += seg + gap) pts.push(horiz ? [R2(s0 + u + seg / 2), y, z0] : [x0, y, R2(s0 + u + seg / 2)]);
  PA(id, layer, "box", horiz ? [seg, t, t] : [t, t, seg], pts, mat);
};

// ═════ 站 A：晶片（x 0）═════
const DH = 7, DY = 0.6;   // 晶粒半邊長 7、頂面高 DY+0.45
LAY("aFloor", [40, 2, AX, 0], true);
BOX("aDesk", "aFloor", -26, 26, -0.2, -0.02, -18, 18, "tableT");
LAY("aChip", [18, 18, AX, 0]);
BOX("aSub", "aChip", -9, 9, 0, 0.35, -9, 9, "sm");
PA("aSubF", "aChip", "box", [0.34, 0.04, 0.34], ringPts(0, 0, 8.3, 22, 0.37, 0), "padAu");   // 基板外圈接點
BOX("aDie", "aChip", -DH, DH, 0.35, DY + 0.45, -DH, DH, "dieTop");
PA("aPad", "aChip", "box", [0.42, 0.06, 0.42], ringPts(0, 0, DH - 0.55, 18, DY + 0.48, 0), "padAu");   // 銲墊環：四邊各 18 個
PA("aPadT", "aChip", "box", [0.12, 0.03, 0.9], Array.from({ length: 18 }, (_, i) => [R2(-DH + 0.55 + ((2 * DH - 1.1) / 18) * (i + 0.5)), DY + 0.47, R2(-DH + 1.15)]).concat(Array.from({ length: 18 }, (_, i) => [R2(-DH + 0.55 + ((2 * DH - 1.1) / 18) * (i + 0.5)), DY + 0.47, R2(DH - 1.15)])), "gridL");   // 上下邊走線
PA("aPadS", "aChip", "box", [0.9, 0.03, 0.12], Array.from({ length: 18 }, (_, i) => [R2(-DH + 1.15), DY + 0.47, R2(-DH + 0.55 + ((2 * DH - 1.1) / 18) * (i + 0.5))]).concat(Array.from({ length: 18 }, (_, i) => [R2(DH - 1.15), DY + 0.47, R2(-DH + 0.55 + ((2 * DH - 1.1) / 18) * (i + 0.5))])), "gridL");   // 左右邊走線
GRID("aFine", "aChip", 0, 0, DH - 1.6, 0.7, DY + 0.46, "gridL", 0.02);   // 表面細格線
PA("aPin1", "aChip", "cyl", [0.3, 0.02], [[-DH + 0.5, DY + 0.5, DH - 0.5]], "seam");
BOX("aSeal", "aChip", -DH - 0.3, DH + 0.3, 0.35, 0.5, -DH - 0.3, DH + 0.3, "sm");
// 描圖紙藍圖：晶片上方半透明藍紙＋格線＋鉛筆外框（念到「先畫藍圖」浮出）
const PY = DY + 0.62;
LAY("aPaper", [16, 16, AX, 0]);
BOX("aPaperB", "aPaper", -DH - 0.6, DH + 0.6, PY, PY + 0.03, -DH - 0.6, DH + 0.6, "paperB");
GRID("aPaperG", "aPaper", 0, 0, DH + 0.5, 1.0, PY + 0.04, "bpSoft", 0.025);
OUTLINE("aPenO", "aPaper", -DH + 0.7, DH - 0.7, -DH + 0.7, DH - 0.7, PY + 0.06, 0.1, "pencil");
// 三區（念到哪區亮哪區）：運算（左上）、存資料（右上）、對外傳輸（下緣）
const ZY = PY + 0.12, ZH = 0.28;
const ZONES = { Cmp: [-5.6, 0.2, -5.6, 1.2], Mem: [0.8, 5.6, -5.6, 1.2], Io: [-5.6, 5.6, 1.9, 5.6] };
LAY("aZ0", [6, 6, -2.7, -2.2]); LAY("aZ1", [5, 6, 3.2, -2.2]); LAY("aZ2", [11, 4, 0, 3.7]);
BOX("aZ0B", "aZ0", ZONES.Cmp[0], ZONES.Cmp[1], ZY, ZY + ZH, ZONES.Cmp[2], ZONES.Cmp[3], "zCyan");
BOX("aZ1B", "aZ1", ZONES.Mem[0], ZONES.Mem[1], ZY, ZY + ZH, ZONES.Mem[2], ZONES.Mem[3], "zYel");
BOX("aZ2B", "aZ2", ZONES.Io[0], ZONES.Io[1], ZY, ZY + ZH, ZONES.Io[2], ZONES.Io[3], "zPur");
// 各區內部細節（區塊、記憶格、傳輸收發）
const ZT = ZY + ZH;
BOX("aCmpR0", "aZ0", -5.0, -3.4, ZT, ZT + 0.12, -4.8, -2.4, "dieTop"); BOX("aCmpAlu", "aZ0", -2.6, -0.6, ZT, ZT + 0.12, -5.0, -2.0, "dieTop"); BOX("aCmpR1", "aZ0", -0.2, 0.0, ZT, ZT + 0.12, -4.8, -2.4, "dieTop");
PA("aCmpW", "aZ0", "box", [0.8, 0.06, 0.1], [[-3.0, ZT + 0.05, -3.6], [-0.4, ZT + 0.05, -3.6]], "wireB");
PA("aCmpDots", "aZ0", "box", [0.2, 0.06, 0.2], Array.from({ length: 10 }, (_, i) => [R2(-5 + (i % 5) * 1.1), ZT + 0.05, R2(-1.3 + Math.floor(i / 5) * 0.8)]), "dieTop");
PA("aMemCell", "aZ1", "box", [0.5, 0.12, 0.4], Array.from({ length: 40 }, (_, i) => [R2(1.3 + (i % 8) * 0.55), ZT + 0.06, R2(-5.1 + Math.floor(i / 8) * 0.85)]), "dieTop");
PA("aIoRx", "aZ2", "box", [0.9, 0.12, 0.7], Array.from({ length: 8 }, (_, i) => [R2(-5.0 + i * 1.45), ZT + 0.06, 5.0]), "dieTop");
// 小記憶格（角落，念到力旺亮）：右上角
LAY("aOtp", [2, 2, 4.7, -4.7]);
BOX("aOtpB", "aOtp", 4.1, 5.5, ZT + 0.12, ZT + 0.4, -5.5, -3.9, "ip");
PA("aOtpC", "aOtp", "box", [0.22, 0.06, 0.22], Array.from({ length: 6 }, (_, i) => [R2(4.4 + (i % 3) * 0.4), ZT + 0.43, R2(-5.2 + Math.floor(i / 3) * 0.5)]), "ipPin");
// 藍圖線框：現成區塊的虛線空格（4a）
const HOLE0 = [-5.2, -1.8, -5.3, -2.2], HOLE1 = [2.6, 5.4, 2.4, 4.6];
LAY("aHole0", [4, 4, -3.5, -3.7]); LAY("aHole1", [3, 3, 4, 3.5]);
DASHRECT("aHD0", "aHole0", HOLE0[0], HOLE0[1], HOLE0[2], HOLE0[3], ZT + 0.45, 0.1, 0.5, 0.3);
DASHRECT("aHD1", "aHole1", HOLE1[0], HOLE1[1], HOLE1[2], HOLE1[3], ZT + 0.45, 0.1, 0.5, 0.3);
// 現成區塊（處理器核心、USB）：從上方落下、扣進空格；邊緣接腳對齊發光
const IPY = ZT + 0.2;
const IPB = (id, layer, b, nPin) => {
  BOX(`${id}B`, layer, b[0], b[1], IPY, IPY + 0.55, b[2], b[3], "ip");
  PA(`${id}Top`, layer, "box", [(b[1] - b[0]) * 0.55, 0.04, (b[3] - b[2]) * 0.4], [[R2((b[0] + b[1]) / 2), IPY + 0.57, R2((b[2] + b[3]) / 2)]], "dieTop");
  const pins = []; for (let i = 0; i < nPin; i++) { const u = b[0] + ((b[1] - b[0]) / nPin) * (i + 0.5); pins.push([R2(u), IPY + 0.25, b[3] + 0.12], [R2(u), IPY + 0.25, b[2] - 0.12]); }
  PA(`${id}Pin`, layer, "box", [0.26, 0.2, 0.22], pins, "ipPin"); return `${id}Pin`;
};
LAY("aIpCore", [4, 4, -3.5, -3.7]); LAY("aIpUsb", [3, 3, 4, 3.5]);
const PIN0 = IPB("aIpC", "aIpCore", HOLE0, 7), PIN1 = IPB("aIpU", "aIpUsb", HOLE1, 5);
// 5a 格局線：分隔線（區與區之間的鉛筆線），念到「格局要配合它」跟著退讓重畫
LAY("aSep", [12, 12, 0, 0]); LAY("aSepH", [12, 1, 0, 0]);
PA("aSepV", "aSep", "box", [0.1, 0.05, 6.8], [[0.5, PY + 0.07, -2.2]], "pencil"); PA("aSepHB", "aSepH", "box", [11.4, 0.05, 0.1], [[0, PY + 0.07, 1.55]], "pencil");
LAY("aKeep0", [4, 4, -3.5, -3.7]); LAY("aKeep1", [3, 3, 4, 3.5]);   // 5a：固定接口區塊周圍的禁區框（鉛筆黃虛線）
DASHRECT("aKP0", "aKeep0", HOLE0[0] - 0.5, HOLE0[1] + 0.5, HOLE0[2] - 0.5, HOLE0[3] + 0.5, PY + 0.1, 0.1, 0.4, 0.25);
DASHRECT("aKP1", "aKeep1", HOLE1[0] - 0.5, HOLE1[1] + 0.5, HOLE1[2] - 0.5, HOLE1[3] + 0.5, PY + 0.1, 0.1, 0.4, 0.25);
// 6：高亮用發光外框（保留區塊深藍本體）
LAY("aCoreG", [4, 4, -3.5, -3.7]); OUTLINE("aCoreGF", "aCoreG", HOLE0[0] - 0.25, HOLE0[1] + 0.25, HOLE0[2] - 0.25, HOLE0[3] + 0.25, IPY + 0.75, 0.16, "dash");
LAY("aOtpG", [2, 2, 4.7, -4.7]); OUTLINE("aOtpGF", "aOtpG", 3.85, 5.75, -5.75, -3.65, ZT + 0.5, 0.14, "dash");
info.A = { ZONES, HOLE0, HOLE1 };
actions.aCoreLed = { type: "pulse", parts: [PIN0], color: "ipPinC", glow: 1.4, freq: 0.02, halo: 0.4, steady: true };
actions.aUsbLed = { type: "pulse", parts: [PIN1], color: "ipPinC", glow: 1.4, freq: 0.02, halo: 0.4, steady: true };
actions.aOtpLed = { type: "pulse", parts: ["aOtpC", "aOtpB"], color: "ipPinC", glow: 1.6, freq: 0.02, halo: 0.5, steady: true };

// ═════ 站 B：格局對照（x 60）═════
const B0 = BXs;
LAY("bFloor", [40, 2, B0, 0], true); BOX("bDesk", "bFloor", B0 - 20, B0 + 20, -0.2, -0.02, -11, 11, "tableT");
LAY("bHouse", [14, 14, B0 - 9, 0]);
BOX("bHFloor", "bHouse", B0 - 16, B0 - 2.5, 0, 0.12, -7, 7, "counter");
const WALL = (id, x0, x1, z0, z1) => BOX(id, "bHouse", x0, x1, 0.12, 0.9, z0, z1, "steel2");
WALL("bW1", B0 - 16, B0 - 2.5, -7.2, -7); WALL("bW2", B0 - 16.2, B0 - 16, -7.2, 7.2); WALL("bW3", B0 - 2.5, B0 - 2.3, -7.2, 7.2);
WALL("bW4", B0 - 16, B0 - 9.2, 7, 7.2); WALL("bW5", B0 - 7.6, B0 - 2.5, 7, 7.2);   // 下牆，B0-9.2～B0-7.6 為門洞
WALL("bW6", B0 - 9.4, B0 - 9.2, -7, 1.2);   // 室內隔牆（分客廳／廚房）
BOX("bSofa", "bHouse", B0 - 6.5, B0 - 3, 0.12, 0.8, -5.5, -3.7, "brA"); BOX("bTbl", "bHouse", B0 - 6.2, B0 - 3.6, 0.12, 0.45, -2.5, -0.9, "woodF");
LAY("bDoor", [2, 2, B0 - 8.4, 7]);
BOX("bDoorLeaf", "bDoor", B0 - 9.2, B0 - 7.6, 0.14, 0.85, 7.0, 7.12, "woodF");
DASHRECT("bDoorArc", "bDoor", B0 - 9.2, B0 - 7.6, 5.4, 7.0, 0.16, 0.05, 0.3, 0.2);
LAY("bKit", [5, 6, B0 - 13.5, -4.5]);   // 廚房（遠端：左上）→ 念到「廚房放哪」移到門邊
BOX("bKc1", "bKit", B0 - 15.8, B0 - 9.7, 0.12, 0.8, -6.9, -5.5, "counter"); BOX("bKc2", "bKit", B0 - 15.8, B0 - 14.4, 0.12, 0.8, -5.5, -4.0, "counter");
BOX("bKSink", "bKit", B0 - 14.0, B0 - 12.6, 0.8, 0.84, -6.6, -5.8, "steel"); BOX("bKFr", "bKit", B0 - 12.2, B0 - 10.8, 0.12, 1.5, -6.9, -5.6, "alu");
PA("bKBurn", "bKit", "cyl", [0.3, 0.04], [[B0 - 10.8, 0.82, -6.2], [B0 - 10.2, 0.82, -6.2]], "dark");
const KC = [B0 - 13.0, 0, -5.9];
LAY("bPHL", [10, 10, B0 - 11, 0]); LAY("bPHS", [10, 4, B0 - 11, 4]); LAY("bPCL", [2, 7, B0 + 6, 1]); LAY("bPCS", [2, 3, B0 + 6, 3]);
const PZ = 3.7;
DOTLINE("bPHL0", "bPHL", KC[0], -4.6, KC[0], PZ, 0.2); DOTLINE("bPHL1", "bPHL", KC[0], PZ, B0 - 8.4, PZ, 0.2); DOTLINE("bPHL2", "bPHL", B0 - 8.4, PZ, B0 - 8.4, 6.8, 0.2);   // 長動線：廚房在遠端 → 門
DOTLINE("bPHS1", "bPHS", KC[0], PZ, B0 - 8.4, PZ, 0.2); DOTLINE("bPHS2", "bPHS", B0 - 8.4, PZ, B0 - 8.4, 6.8, 0.2);   // 短動線（廚房移到門邊後）
// 右：晶片三區（資料路徑）
LAY("bChip", [14, 14, B0 + 8.5, 0]);
BOX("bSub", "bChip", B0 + 1, B0 + 16, 0, 0.3, -8, 8, "sm"); BOX("bDie", "bChip", B0 + 2, B0 + 15, 0.3, 0.75, -7, 7, "dieTop");
PA("bPad", "bChip", "box", [0.36, 0.06, 0.36], ringPts(B0 + 8.5, 0, 6.5, 14, 0.78, 0.4), "padAu");
LAY("bMem", [4, 6, B0 + 12, -2]); BOX("bMemB", "bMem", B0 + 10.4, B0 + 14.4, 0.78, 1.1, -5.6, 1.0, "zYel");
LAY("bIo", [11, 2, B0 + 8.5, 5.5]); BOX("bIoB", "bIo", B0 + 3.2, B0 + 13.8, 0.78, 1.1, 4.4, 6.2, "zPur");
LAY("bCmp", [6, 5, B0 + 6, -4]); BOX("bCmpB", "bCmp", B0 + 3.2, B0 + 9.4, 0.78, 1.1, -5.8, -2.2, "zCyan");
const CPC = B0 + 6.3;
DOTLINE("bPCL", "bPCL", CPC, -2.2, CPC, 4.4, 1.15);   // 長：運算區遠 → 對外
DOTLINE("bPCS", "bPCS", CPC, 1.8, CPC, 4.4, 1.15);    // 短：運算區移近後（運算區下移 4 單位）
actions.bFlowHL = { type: "flow", layer: "bPHL", path: [[KC[0], 0.3, -4.6], [KC[0], 0.3, PZ], [B0 - 8.4, 0.3, PZ], [B0 - 8.4, 0.3, 6.8]], n: 7, size: 0.3, shape: "dot", rate: 0.22, color: "powC", track: false };
actions.bFlowHS = { type: "flow", layer: "bPHS", path: [[KC[0], 0.3, PZ], [B0 - 8.4, 0.3, PZ], [B0 - 8.4, 0.3, 6.8]], n: 4, size: 0.3, shape: "dot", rate: 0.22, color: "powC", track: false };
actions.bFlowCL = { type: "flow", layer: "bPCL", path: [[CPC, 1.22, -2.2], [CPC, 1.22, 4.4]], n: 5, size: 0.3, shape: "dot", rate: 0.3, color: "powC", track: false };
actions.bFlowCS = { type: "flow", layer: "bPCS", path: [[CPC, 1.22, 1.8], [CPC, 1.22, 4.4]], n: 3, size: 0.3, shape: "dot", rate: 0.3, color: "powC", track: false };
info.B = { B0, KC };

// ═════ 站 C：程式編輯牆（x 120）═════
const C0 = CXs;
LAY("cWall", [34, 24, C0, 11], true);
BOX("cBack", "cWall", C0 - 17, C0 + 17, -0.2, 24, -2.6, -2.2, "board");
BOX("cFloorC", "cWall", C0 - 22, C0 + 22, -0.3, 0, -6, 4, "tableT");
LAY("cTile", [12, 11, C0 - 8, 13]);
BOX("cTileB", "cTile", C0 - 14, C0 - 2, 8, 19, -1.5, -1.0, "zCyan");
BOX("cTR0", "cTile", C0 - 13, C0 - 11, 11, 15.5, -1.0, -0.7, "dieTop"); BOX("cTAlu", "cTile", C0 - 9.5, C0 - 6.5, 10, 16.5, -1.0, -0.7, "dieTop"); BOX("cTR1", "cTile", C0 - 5, C0 - 3, 11, 15.5, -1.0, -0.7, "dieTop");
PA("cTW", "cTile", "box", [9.0, 0.14, 0.1], [[C0 - 8.0, 13.2, -0.65]], "wireB");
actions.cFlowData = { type: "flow", layer: "cTile", path: [[C0 - 12.5, 13.2, -0.5], [C0 - 8, 13.2, -0.5], [C0 - 3.5, 13.2, -0.5]], n: 4, size: 0.34, shape: "dot", rate: 0.3, color: "powC", track: false };
LAY("cWin", [14, 13, C0 + 7, 14]);
BOX("cWinB", "cWin", C0 + 0.5, C0 + 13.5, 8, 20, -1.5, -1.0, "win");
BOX("cWinBar", "cWin", C0 + 0.5, C0 + 13.5, 19, 20, -1.0, -0.9, "steel");
PA("cWinDot", "cWin", "cyl", [0.2, 0.05], [[C0 + 1.3, 19.5, -0.85], [C0 + 2.0, 19.5, -0.85], [C0 + 2.7, 19.5, -0.85]], "padAu", { rot: V });
const LMAT = ["ln1", "ln2", "ln3", "ln4"], LW = [5.6, 8.2, 6.4, 9.4, 4.2, 7.0, 7.6, 3.2, 8.8, 5.0, 6.6, 4.4, 7.8, 2.6], LIND = [0, 0, 1, 1, 1, 0, 1, 2, 2, 1, 0, 1, 1, 0];
const NL = LW.length;
for (let i = 0; i < NL; i++) { LAY(`cL${i}`, [LW[i], 0.5, C0 + 1.4 + LIND[i] * 1.0 + LW[i] / 2, 18 - i * 0.78]); BOX(`cL${i}B`, `cL${i}`, C0 + 1.4 + LIND[i] * 1.0, C0 + 1.4 + LIND[i] * 1.0 + LW[i] * 0.85, 17.7 - i * 0.78, 18.1 - i * 0.78, -0.9, -0.82, LMAT[i % 4]); }
LAY("cCur", [0.4, 0.5, C0 + 4, 18]); BOX("cCurB", "cCur", C0 + 1.4, C0 + 1.7, 17.6, 18.2, -0.9, -0.8, "ln3");
// 設計軟體：齒輪（面向 +z），轉動
LAY("cGear", [3, 3, C0 + 7, 5.4]);
const GP = [C0 + 7, 5.4, -0.6];
const GB = ["cGearB0", "cGearB1", "cGearB2", "cGearB3"], GT = [];   // 全部只用「繞 z 軸轉過角度」的長方塊，同平面、同軸、同一個 pivot：輪盤＝四塊 2.2 見方依 0／22.5／45／67.5 度疊成圓盤，齒＝8 塊徑向長方塊（r 1.1～1.8，內端埋進輪盤）
GB.forEach((id, i) => P({ id, layer: "cGear", shape: "box", size: [2.2, 2.2, 0.45], rot: [0, 0, i * 22.5], pos: GP, mat: "steel2" }));
for (let i = 0; i < 8; i++) { const [x, y] = pol(i * 45, 1.45); const id = `cGearT${i}`; GT.push(id);
  P({ id, layer: "cGear", shape: "box", size: [0.7, 0.55, 0.45], rot: [0, 0, i * 45], pos: [R2(GP[0] + x), R2(GP[1] + y), GP[2]], mat: "steel2" }); }
P({ id: "cGearH", layer: "cGear", shape: "box", size: [0.7, 0.7, 0.5], rot: [0, 0, 0], pos: GP, mat: "dark" });
const GALL = [...GB, ...GT, "cGearH"];
actions.cGear = { type: "rotate", parts: GALL, axis: [0, 0, 1], rps: 0.25, pivots: Object.fromEntries(GALL.map((id) => [id, GP])) };
// 下方長出邏輯閘與連線（合成，示意）
const GATES = [[C0 + 1.2, 1.6], [C0 + 5.2, 1.6], [C0 + 9.2, 1.6], [C0 + 5.2, -0.0]];
for (let i = 0; i < 3; i++) {
  const gx = C0 + 1.8 + i * 4.2; LAY(`cG${i}`, [3, 3, gx + 1, 2.6]);
  BOX(`cG${i}B`, `cG${i}`, gx, gx + 1.5, 1.8, 3.6, -0.9, -0.6, "gate"); P({ id: `cG${i}R`, layer: `cG${i}`, shape: "cyl", size: [0.9, 0.3], rot: [90, 0, 0], pos: [R2(gx + 1.5), 2.7, -0.75], mat: "gate" });
  PA(`cG${i}W`, `cG${i}`, "box", [0.7, 0.1, 0.1], [[R2(gx - 0.35), 2.3, -0.75], [R2(gx - 0.35), 3.1, -0.75], [R2(gx + 2.8), 2.7, -0.75]], "wireB");
}
LAY("cWire", [14, 1, C0 + 7, 0.8]); BOX("cWireB", "cWire", C0 + 1.4, C0 + 12.8, 0.7, 0.85, -0.85, -0.7, "wireB");
// 放大鏡（念到「確認」掃過程式）
LAY("cMag", [4, 4, C0 + 4, 16]);
P({ id: "cMagR", layer: "cMag", shape: "tube", size: [1.7, 1.45, 0.25], pos: [C0 + 3, 17, -0.4], mat: "steel2" });
P({ id: "cMagL", layer: "cMag", shape: "cyl", size: [1.45, 0.08], rot: [90, 0, 0], pos: [C0 + 3, 17, -0.4], mat: "window" });
P({ id: "cMagH", layer: "cMag", shape: "box", size: [0.45, 3.2, 0.4], rot: [0, 0, -45], pos: [C0 + 4.7, 15.0, -0.4], mat: "dark" });
anchors.cWin = A("cWin", [C0 + 10, 20, -0.9], 0, -110); anchors.cTile = A("cTile", [C0 - 8, 19, -1.0], 0, -110);

// ═════ 站 L：通用積木（x 180）═════
const L0 = LXs;
LAY("lFloor", [40, 2, L0, 0], true); BOX("lDesk", "lFloor", L0 - 20, L0 + 20, -0.2, -0.02, -10, 10, "tableT");
LAY("lBase", [10, 8, L0 - 8, 0]); BOX("lBaseB", "lBase", L0 - 13, L0 - 3, 0, 0.5, -4, 4, "baseG");
PA("lBaseSt", "lBase", "cyl", [0.24, 0.16], Array.from({ length: 10 * 8 }, (_, i) => [R2(L0 - 12.5 + (i % 10) * 1.0), 0.58, R2(-3.5 + Math.floor(i / 10) * 1.0)]), "baseG");
BLOCK("lBkA", "lBase", L0 - 11.5, 0.5, -2.0, 3.0, 2.0, 0.9, "brA");   // 已經拼好的一塊（通用積木，無字無標誌）
LAY("lTray", [8, 4, L0 - 8, 0]); BOX("lTrayB", "lTray", L0 - 12, L0 - 4, 0, 0.18, -8.4, -4.6, "baseG");
BOX("lTrayW", "lTray", L0 - 12, L0 - 4, 0.18, 0.5, -8.4, -8.2, "baseG");
BLOCK("lTr0", "lTray", L0 - 10.5, 0.18, -6.5, 2.0, 1.6, 0.8, "brC"); BLOCK("lTr1", "lTray", L0 - 7.8, 0.18, -6.5, 2.0, 1.6, 0.8, "brD"); BLOCK("lTr2", "lTray", L0 - 5.3, 0.18, -6.5, 1.6, 1.6, 0.8, "brA");
LAY("lBrick", [3, 2, L0 - 8, 0.5]); BLOCK("lBkB", "lBrick", L0 - 7.2, 0.5, -2.0, 3.0, 2.0, 0.9, "brB");   // 落下的那塊（凸點對準底板凸點）
LAY("lSlot", [11, 9, L0 + 8, 0]); BOX("lSubB", "lSlot", L0 + 2.6, L0 + 13.4, 0, 0.35, -4.6, 4.6, "sm");
DASHRECT("lSlotD", "lSlot", L0 + 4.8, L0 + 10.6, -3.0, 3.0, 0.42, 0.1, 0.5, 0.3);
PA("lSock", "lSlot", "box", [0.5, 0.12, 0.6], Array.from({ length: 5 }, (_, i) => [L0 + 4.6, 0.4, R2(-2.4 + i * 1.2)]), "dark");
LAY("lIp", [6, 6, L0 + 7.7, 0]); BOX("lIpB", "lIp", L0 + 5.3, L0 + 10.5, 0.4, 1.0, -2.8, 2.8, "ip");
PA("lIpTop", "lIp", "box", [2.6, 0.04, 3.0], [[L0 + 8.1, 1.02, 0]], "dieTop");
PA("lIpPin", "lIp", "box", [0.5, 0.14, 0.5], Array.from({ length: 5 }, (_, i) => [L0 + 4.9, 0.5, R2(-2.4 + i * 1.2)]), "ipPin");
actions.lPins = { type: "pulse", parts: ["lIpPin"], color: "ipPinC", glow: 1.6, freq: 0.02, halo: 0.5, steady: true };
anchors.lIp = A("lIp", [L0 + 5, 1.2, 0], -120, -120);

Object.assign(anchors, {
  bKit: A("bKit", [KC[0], 0.9, -5.9], -100, -100),
  aZ0: A("aZ0", [-2.7, ZT, -2.2], -130, -160), aZ1: A("aZ1", [3.2, ZT, -2.2], 130, -160), aZ2: A("aZ2", [0, ZT, 4.0], 0, 130),
  aIpC: A("aIpCore", [-3.5, IPY + 0.6, -3.7], -130, -150), aIpU: A("aIpUsb", [4.0, IPY + 0.6, 3.5], 130, 120),
});
const model = {
  name: "示意 IC 上游第 3 集 畫藍圖：晶片（銲墊環、走線）、描圖紙與三區、住宅格局對照、程式編輯牆（示意）與設計軟體、通用積木與晶片槽",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 70, elev: 20, y: 11 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { AX, BX: B0, CX: C0, LX: L0, ...info },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
