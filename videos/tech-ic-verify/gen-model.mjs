// node videos/tech-ic-verify/gen-model.mjs → 寫 videos/tech-ic-verify/model.json（IC 上游第 4 集「反覆檢查：驗證」，2026/12/06）。1 單位≈10 cm（晶片放大示意）。
// 共用積木（材質、BOX／PA／DASHRECT／BLOCK／CHIP 等）照抄 tech-ic-arch/gen-model.mjs 第 8–317 行；以下站點全部新寫。鏡頭一律從 +z 看 −z，俯視靠 elev。
//   A 晶片（x 0）：封裝基板＋晶粒（銲墊環、走線、細格線）、描圖紙藍圖（藍色線稿）、狀態燈條；收尾時藍圖線稿變成發光的實際走線（示意）、放大鏡掃過
//   T 測試台（x 60）：中央測試座上的藍圖晶片、左側輸入輸送帶（彩色測資方塊）、右側輸出檢查板（六盞燈＋輸出列＋標準答案列）、設計軟體視窗（無字無標誌）
//   P 校對（x 120）：一校、二校、三校三張稿紙（行線、紅圈錯字）、紅筆、改錯成本三階長條（示意，無數字）
//   M 光罩（x 180）：托盤上做好的晶片（角落紅色缺陷記號）、立架上的玻璃光罩板（電路圖案虛線、銲墊），舊板打叉移走、新板滑入、循環箭頭再跑一輪
// 畫面不放任何公司名稱與 LOGO；不畫任何人；示意圖案自己畫。隨機一律用 seeded rnd。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);

const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const pol = (aDeg, r) => [R2(r * Math.cos(aDeg * D2R)), R2(r * Math.sin(aDeg * D2R))];
let seed = 20261206;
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

// ═════ IC-4 材質 ═════
Object.assign(palette, { redInkC: "#D93A2B", sheetC: "#FFFDF7", sheetLineC: "#9AA6B8", maskQC: "#CFE9F2", maskCrC: "#3B4250", loopC: "#38D9FF", costC: "#E8613C", costLoC: "#A9B5C7", costMidC: "#8E9BB0" });
Object.assign(materials, {
  redInk: M("std", "redInkC", { rough: 0.5, metal: 0, emissive: "redInkC", ei: 0.25 }), sheet: M("std", "sheetC", { rough: 0.95, metal: 0 }), sheetLine: M("std", "sheetLineC", { rough: 0.8, metal: 0 }),
  maskQ: M("phys", "maskQC", { rough: 0.04, metal: 0, clearcoat: 1, opacity: 0.55, env: 0.9 }), maskCr: M("std", "maskCrC", { rough: 0.2, metal: 0.9, env: 0.8 }),
  loop: glowM("loopC", 0.95, 1.0), costHi: M("std", "costC", { rough: 0.4, metal: 0.1, env: 0.4 }), costLo: M("std", "costLoC", { rough: 0.4, metal: 0.3, env: 0.4 }), costMid: M("std", "costMidC", { rough: 0.4, metal: 0.3, env: 0.4 }),
});
const AX = 0, TXs = 60, PXs = 120, MXs = 180;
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

// ═════ 站 A：晶片（x 0）═════
const DH = 7, DY = 0.6;
LAY("aFloor", [40, 2, AX, 0], true);
BOX("aDesk", "aFloor", -26, 26, -0.2, -0.02, -18, 18, "tableT");
LAY("aChip", [18, 18, AX, 0]);
BOX("aSub", "aChip", -9, 9, 0, 0.35, -9, 9, "sm");
PA("aSubF", "aChip", "box", [0.34, 0.04, 0.34], ringPts(0, 0, 8.3, 22, 0.37, 0), "padAu");   // 基板外圈接點
PA("aSubCap", "aChip", "box", [0.5, 0.18, 0.26], Array.from({ length: 10 }, (_, i) => [R2(-6.3 + i * 1.4), 0.44, -8.0]), "ceram");   // 基板邊緣被動元件
BOX("aDie", "aChip", -DH, DH, 0.35, DY + 0.45, -DH, DH, "dieTop");
PA("aPad", "aChip", "box", [0.42, 0.06, 0.42], ringPts(0, 0, DH - 0.55, 18, DY + 0.48, 0), "padAu");   // 銲墊環：四邊各 18 個
PA("aPadT", "aChip", "box", [0.12, 0.03, 0.9], Array.from({ length: 18 }, (_, i) => [R2(-DH + 0.55 + ((2 * DH - 1.1) / 18) * (i + 0.5)), DY + 0.47, R2(-DH + 1.15)]).concat(Array.from({ length: 18 }, (_, i) => [R2(-DH + 0.55 + ((2 * DH - 1.1) / 18) * (i + 0.5)), DY + 0.47, R2(DH - 1.15)])), "gridL");   // 上下邊走線
PA("aPadS", "aChip", "box", [0.9, 0.03, 0.12], Array.from({ length: 18 }, (_, i) => [R2(-DH + 1.15), DY + 0.47, R2(-DH + 0.55 + ((2 * DH - 1.1) / 18) * (i + 0.5))]).concat(Array.from({ length: 18 }, (_, i) => [R2(DH - 1.15), DY + 0.47, R2(-DH + 0.55 + ((2 * DH - 1.1) / 18) * (i + 0.5))])), "gridL");   // 左右邊走線
GRID("aFine", "aChip", 0, 0, DH - 1.6, 0.7, DY + 0.46, "gridL", 0.02);   // 表面細格線
PA("aPin1", "aChip", "cyl", [0.3, 0.02], [[-DH + 0.5, DY + 0.5, DH - 0.5]], "seam");
BOX("aSeal", "aChip", -DH - 0.3, DH + 0.3, 0.35, 0.5, -DH - 0.3, DH + 0.3, "sm");
// 描圖紙藍圖：晶片上方半透明藍紙＋格線＋鉛筆外框，紙上的藍色線稿（方塊、連線、端點）
const PY = DY + 0.62;
LAY("aPaper", [16, 16, AX, 0]);
BOX("aPaperB", "aPaper", -DH - 0.6, DH + 0.6, PY, PY + 0.03, -DH - 0.6, DH + 0.6, "paperB");
GRID("aPaperG", "aPaper", 0, 0, DH + 0.5, 1.0, PY + 0.04, "bpSoft", 0.025);
OUTLINE("aPenO", "aPaper", -DH + 0.7, DH - 0.7, -DH + 0.7, DH - 0.7, PY + 0.06, 0.1, "pencil");
// 線稿與實際走線用同一組座標（收尾時「藍圖 → 電路」對得上）
const WIRES = [[-5.6, -4.2, 5.6, -4.2], [-5.6, -1.4, 2.2, -1.4], [2.2, -1.4, 2.2, 3.6], [-5.6, 1.6, -1.2, 1.6], [-1.2, 1.6, -1.2, 4.6], [-1.2, 4.6, 5.6, 4.6], [4.6, -4.2, 4.6, 1.2], [-3.6, -4.2, -3.6, -1.4], [-4.4, 1.6, -4.4, 5.0], [2.2, 3.6, 5.6, 3.6]];
const BLKS = [[-5.4, -2.6, -3.4, -2.0], [-0.4, 1.6, -3.2, -2.2], [3.0, 5.4, -0.6, 0.6], [-3.4, -1.8, 2.6, 4.0], [0.0, 1.4, 2.4, 3.8]];   // 功能方塊 [x0, x1, z0, z1]
LAY("aBpL", [14, 14, AX, 0]);
SEGS("aBpW", "aBpL", WIRES, 0, 0, PY + 0.07, 0.12, 0.03, "bp");
BLKS.forEach((b, i) => OUTLINE(`aBpR${i}`, "aBpL", b[0], b[1], b[2], b[3], PY + 0.08, 0.1, "bp"));
PA("aBpEnd", "aBpL", "box", [0.32, 0.04, 0.32], WIRES.flatMap(([x0, z0, x1, z1]) => [[x0, PY + 0.09, z0], [x1, PY + 0.09, z1]]), "bp");
// 實際走線（收尾才出現）：銅色發光走線、端點通孔、功能方塊裡的標準元件列
const WY = DY + 0.48;
LAY("aWire", [14, 14, AX, 0]);
SEGS("aWireW", "aWire", WIRES, 0, 0, WY, 0.22, 0.06, "cuB");
PA("aWireV", "aWire", "cyl", [0.2, 0.1], WIRES.flatMap(([x0, z0, x1, z1]) => [[x0, WY + 0.06, z0], [x1, WY + 0.06, z1]]), "padAu", { rot: V });
BLKS.forEach((b, i) => {
  BOX(`aCellB${i}`, "aWire", b[0], b[1], WY, WY + 0.05, b[2], b[3], "ip");
  const nr = Math.max(2, Math.round((b[3] - b[2]) / 0.36)), nc = Math.max(2, Math.round((b[1] - b[0]) / 0.42));
  PA(`aCellC${i}`, "aWire", "box", [0.3, 0.08, 0.22], Array.from({ length: nr * nc }, (_, k) => [R2(b[0] + ((b[1] - b[0]) / nc) * ((k % nc) + 0.5)), WY + 0.08, R2(b[2] + ((b[3] - b[2]) / nr) * (Math.floor(k / nc) + 0.5))]), "dieTop");
});
const WPATH0 = [[-5.6, WY + 0.08, -1.4], [2.2, WY + 0.08, -1.4], [2.2, WY + 0.08, 3.6], [5.6, WY + 0.08, 3.6]];
const WPATH1 = [[-5.6, WY + 0.08, 1.6], [-1.2, WY + 0.08, 1.6], [-1.2, WY + 0.08, 4.6], [5.6, WY + 0.08, 4.6]];
actions.aWireGlow = { type: "pulse", parts: [...WIRES.map((_, i) => `aWireW${i}`)], color: "cuBrightC", glow: 1.3, freq: 0.02, halo: 0.35, steady: true };
actions.aSig0 = { type: "flow", layer: "aWire", path: WPATH0, n: 5, size: 0.34, shape: "dot", rate: 0.3, color: "powC", track: false };
actions.aSig1 = { type: "flow", layer: "aWire", path: WPATH1, n: 5, size: 0.34, shape: "dot", rate: 0.3, color: "powC", track: false, phase: 0.4 };
// 狀態燈條（晶片後方）：外殼、六盞燈座、熄燈；收尾時一盞盞轉綠
const LZ = -11.2, LXS = Array.from({ length: 6 }, (_, i) => R2(-5 + i * 2));
LAY("aLamp", [13, 2, AX, LZ]);
BOX("aLampH", "aLamp", -6.4, 6.4, 0, 0.55, LZ - 0.8, LZ + 0.8, "bezel");
BOX("aLampP", "aLamp", -6.2, 6.2, 0.55, 0.6, LZ - 0.6, LZ + 0.6, "dark");
PA("aLampR", "aLamp", "tube", [0.62, 0.48, 0.12], LXS.map((x) => [x, 0.64, LZ]), "steel2", { rot: V });
PA("aLampO", "aLamp", "cyl", [0.46, 0.1], LXS.map((x) => [x, 0.64, LZ]), "ledOff", { rot: V });
PA("aLampS", "aLamp", "cyl", [0.12, 0.06], [[-6.0, 0.6, LZ - 0.5], [6.0, 0.6, LZ - 0.5], [-6.0, 0.6, LZ + 0.5], [6.0, 0.6, LZ + 0.5]], "steel", { rot: V });
PIPEA("aLampC", "aLamp", [[0, 0.2, LZ + 0.8], [0, 0.2, -9.0]], 0.12, "cable");
LXS.forEach((x, i) => { LAY(`aLG${i}`, [1, 1, x, LZ]); PA(`aLGL${i}`, `aLG${i}`, "cyl", [0.47, 0.14], [[x, 0.68, LZ]], "okLamp", { rot: V }); });
actions.aLampOk = { type: "pulse", parts: LXS.map((_, i) => `aLGL${i}`), color: "okC", glow: 1.4, freq: 0.02, halo: 0.45, steady: true };
// 放大鏡（占比幕掃過藍圖）：平放的鏡框、鏡片、握把
LAY("aMag", [5, 5, -3, -2]);
P({ id: "aMagR", layer: "aMag", shape: "tube", size: [1.9, 1.62, 0.25], rot: V, pos: [-3.5, PY + 1.3, -2.5], mat: "steel2" });
P({ id: "aMagL", layer: "aMag", shape: "cyl", size: [1.62, 0.06], rot: V, pos: [-3.5, PY + 1.3, -2.5], mat: "window" });
P({ id: "aMagH", layer: "aMag", shape: "box", size: [0.5, 0.3, 3.2], rot: [0, 45, 0], pos: [-1.6, PY + 1.3, -0.6], mat: "dark" });
info.A = { WIRES, BLKS, LZ };

// ═════ 站 T：測試台（x 60）═════
const T0 = TXs;
LAY("tFloor", [40, 2, T0, 0], true); BOX("tDesk", "tFloor", T0 - 24, T0 + 24, -0.2, -0.02, -14, 10, "tableT");
// 中央：測試座＋藍圖晶片（站 A 晶片的小比例複製）
LAY("tChip", [9, 9, T0, 0]);
BOX("tSockB", "tChip", T0 - 4.2, T0 + 4.2, 0, 0.5, -4.2, 4.2, "dark");
PA("tSockC", "tChip", "box", [1.0, 0.36, 1.0], [[-3.7, 3.7], [3.7, 3.7], [-3.7, -3.7], [3.7, -3.7]].map(([a, b]) => [T0 + a, 0.68, b]), "steel2");
PA("tSockS", "tChip", "cyl", [0.15, 0.06], [[-3.7, 3.7], [3.7, 3.7], [-3.7, -3.7], [3.7, -3.7]].map(([a, b]) => [T0 + a, 0.89, b]), "steel", { rot: V });
BOX("tLever", "tChip", T0 + 4.2, T0 + 4.55, 0.25, 0.55, -3.6, 2.8, "steel"); PA("tLeverK", "tChip", "sphere", [0.32], [[T0 + 4.38, 0.4, 3.0]], "mark");
BOX("tSub", "tChip", T0 - 3, T0 + 3, 0.5, 0.75, -3, 3, "sm");
BOX("tDie", "tChip", T0 - 2.3, T0 + 2.3, 0.75, 1.05, -2.3, 2.3, "dieTop");
PA("tPad", "tChip", "box", [0.22, 0.04, 0.22], ringPts(T0, 0, 2.0, 8, 1.07, 0), "padAu");
BOX("tPaperB", "tChip", T0 - 2.6, T0 + 2.6, 1.12, 1.14, -2.6, 2.6, "paperB");
GRID("tPaperG", "tChip", T0, 0, 2.4, 0.6, 1.15, "bpSoft", 0.02);
SEGS("tBpW", "tChip", WIRES.map((w) => w.map((v) => R2(v * 0.36))), T0, 0, 1.16, 0.06, 0.02, "bp");
// 左：輸入輸送帶（皮帶、側欄、滾輪、馬達、腳架、送料滑槽）＋測資料斗（彩色方塊一排排）
const CX0 = T0 - 15.5, CX1 = T0 - 5.6;
LAY("tConv", [10, 3, T0 - 10.5, 0]);
BOX("tBelt", "tConv", CX0, CX1, 0.95, 1.15, -1.3, 1.3, "belt");
PA("tBeltRib", "tConv", "box", [0.08, 0.03, 2.5], Array.from({ length: 20 }, (_, i) => [R2(CX0 + 0.25 + i * 0.49), 1.16, 0]), "rubber");
PA("tRail", "tConv", "box", [R2(CX1 - CX0), 0.75, 0.3], [[R2((CX0 + CX1) / 2), 1.08, -1.45], [R2((CX0 + CX1) / 2), 1.08, 1.45]], "steel2");
PA("tRailB", "tConv", "cyl", [0.1, 0.06], Array.from({ length: 8 }, (_, i) => [R2(CX0 + 0.6 + i * 1.25), 1.2, 1.62]), "steel");
ZC("tRol0", "tConv", 0.42, -1.3, 1.3, CX0, 0.75, "roller"); ZC("tRol1", "tConv", 0.42, -1.3, 1.3, CX1, 0.75, "roller");
BOX("tFrame", "tConv", CX0, CX1, 0.38, 0.55, -1.2, 1.2, "steel2");
PA("tLeg", "tConv", "box", [0.35, 0.4, 0.35], [[CX0 + 0.4, 0.19, -1.2], [CX0 + 0.4, 0.19, 1.2], [CX1 - 0.4, 0.19, -1.2], [CX1 - 0.4, 0.19, 1.2]], "dark");
ZC("tMot", "tConv", 0.55, 1.6, 2.9, CX0 + 0.6, 0.75, "motor"); ZC("tMotC", "tConv", 0.6, 2.9, 3.1, CX0 + 0.6, 0.75, "steel");
PA("tMotF", "tConv", "box", [0.9, 0.08, 0.12], [0, 1, 2, 3].map((k) => [CX0 + 0.6, R2(0.45 + k * 0.2), 2.95]), "mesh");
BOX("tChute", "tConv", CX1 - 1.0, T0 - 2.6, 0.98, 1.12, -0.7, 0.7, "steel2"); PA("tChuteW", "tConv", "box", [R2(T0 - 2.6 - CX1 + 1.0), 0.25, 0.08], [[R2((CX1 - 1.0 + T0 - 2.6) / 2), 1.2, -0.72], [R2((CX1 - 1.0 + T0 - 2.6) / 2), 1.2, 0.72]], "steel");
BOX("tChuteL", "tConv", T0 - 5.3, T0 - 5.0, 0, 0.98, -0.3, 0.3, "steel");
LAY("tHop", [5, 4, T0 - 13.2, -4.5]);
BOX("tHopB", "tHop", T0 - 15.6, T0 - 10.8, 0, 0.25, -6.6, -2.6, "tray");
PA("tHopW", "tHop", "box", [4.8, 0.55, 0.15], [[T0 - 13.2, 0.4, -6.6], [T0 - 13.2, 0.4, -2.6]], "tray");
const HCOL = ["brA", "brC", "brD", "brB"];
for (let r = 0; r < 4; r++) {
  PA(`tHopK${r}`, "tHop", "box", [0.8, 0.7, 0.7], [0, 1, 2, 3, 4].map((c) => [R2(T0 - 15.0 + c * 0.95), 0.6, R2(-6.0 + r * 0.95)]), HCOL[r]);
  PA(`tHopT${r}`, "tHop", "box", [0.5, 0.06, 0.4], [0, 1, 2, 3, 4].map((c) => [R2(T0 - 15.0 + c * 0.95), 0.98, R2(-6.0 + r * 0.95)]), "panel");
}
const INP = [[CX0 + 0.5, 1.3, 0], [CX1, 1.3, 0], [T0 - 2.6, 1.22, 0], [T0 - 1.6, 1.22, 0]];
actions.tInA = { type: "flow", layer: "tConv", path: INP, n: 3, size: 0.55, shape: "grit", rate: 0.22, color: "brickA", track: false };
actions.tInC = { type: "flow", layer: "tConv", path: INP, n: 3, size: 0.55, shape: "grit", rate: 0.22, color: "brickC", track: false, phase: 0.11 };
actions.tInD = { type: "flow", layer: "tConv", path: INP, n: 3, size: 0.55, shape: "grit", rate: 0.22, color: "brickD", track: false, phase: 0.22 };
actions.tBelt = { type: "rotate", parts: ["tRol0", "tRol1"], axis: [0, 0, 1], rps: 0.5, pivots: { tRol0: [CX0, 0.75, 0], tRol1: [CX1, 0.75, 0] } };
// 右：輸出檢查板（立板、電路底板、六盞燈、輸出列、標準答案列、匯流排走線、螺絲、腳座）＋輸出纜線
const BX0 = T0 + 6, BX1 = T0 + 16.4, BZ = -1.2, LAMPX = Array.from({ length: 6 }, (_, i) => R2(T0 + 7.4 + i * 1.65));
LAY("tBoard", [11, 9, T0 + 11, 4]);
PA("tFoot", "tBoard", "box", [0.8, 0.6, 2.8], [[BX0 + 0.8, 0.3, BZ - 1.1], [BX1 - 0.8, 0.3, BZ - 1.1]], "dark");
BOX("tPanel", "tBoard", BX0, BX1, 0.6, 8.6, BZ - 0.4, BZ, "bezel");
BOX("tPcb", "tBoard", BX0 + 0.35, BX1 - 0.35, 1.0, 8.2, BZ, BZ + 0.08, "pcbT");
PA("tScrew", "tBoard", "cyl", [0.16, 0.1], [[BX0 + 0.25, 0.85], [BX1 - 0.25, 0.85], [BX0 + 0.25, 8.35], [BX1 - 0.25, 8.35]].map(([x, y]) => [x, y, BZ + 0.1]), "steel");
PA("tLampR", "tBoard", "tube", [0.62, 0.48, 0.2], LAMPX.map((x) => [x, 6.9, BZ + 0.15]), "steel2");
PA("tLampO", "tBoard", "cyl", [0.46, 0.1], LAMPX.map((x) => [x, 6.9, BZ + 0.14]), "ledOff");
const ANS = ["brA", "brC", "brD", "brB", "brA", "brC"];
ANS.forEach((m, i) => { if (i !== 3) PA(`tOut${i}`, "tBoard", "box", [1.2, 1.0, 0.12], [[LAMPX[i], 4.95, BZ + 0.14]], m); });
ANS.forEach((m, i) => PA(`tAns${i}`, "tBoard", "box", [1.2, 1.0, 0.12], [[LAMPX[i], 3.05, BZ + 0.14]], m));
BOX("tDiv", "tBoard", BX0 + 0.6, BX1 - 0.6, 3.95, 4.05, BZ + 0.08, BZ + 0.16, "steel");
BOX("tBus", "tBoard", BX0 + 0.5, BX1 - 0.5, 1.5, 1.62, BZ + 0.08, BZ + 0.13, "cu");
PA("tStub", "tBoard", "box", [0.1, 0.9, 0.05], LAMPX.map((x) => [x, 2.05, BZ + 0.1]), "cu");
PA("tStubU", "tBoard", "box", [0.1, 1.2, 0.05], LAMPX.map((x) => [R2(x + 0.5), 5.95, BZ + 0.1]), "cu");
PA("tRowMk", "tBoard", "box", [0.3, 0.7, 0.1], [[BX0 + 0.6, 4.95, BZ + 0.14], [BX0 + 0.6, 3.05, BZ + 0.14]], "warnY");
LAMPX.forEach((x, i) => { LAY(`tG${i}`, [1, 1, x, 6.9]); PA(`tGL${i}`, `tG${i}`, "cyl", [0.47, 0.14], [[x, 6.9, BZ + 0.2]], "okLamp"); });
LAY("tR3", [1, 1, LAMPX[3], 6.9]); PA("tRL3", "tR3", "cyl", [0.47, 0.14], [[LAMPX[3], 6.9, BZ + 0.21]], "badLamp");
LAY("tBad3", [1, 1, LAMPX[3], 4.95]); PA("tBadT3", "tBad3", "box", [1.2, 1.0, 0.12], [[LAMPX[3], 4.95, BZ + 0.14]], "brD");
LAY("tFix3", [1, 1, LAMPX[3], 4.95]); PA("tFixT3", "tFix3", "box", [1.2, 1.0, 0.12], [[LAMPX[3], 4.95, BZ + 0.15]], "brB");
PIPEA("tCab", "tBoard", [[T0 + 3.0, 0.55, 0], [BX0 + 0.6, 0.55, 0], [BX0 + 0.6, 0.55, BZ + 0.15]], 0.13, "cable");
actions.tOut = { type: "flow", layer: "tBoard", path: [[T0 + 3.0, 0.7, 0], [BX0 + 0.6, 0.7, 0], [BX0 + 0.6, 0.7, BZ + 0.2], [BX0 + 0.6, 1.56, BZ + 0.2], [BX1 - 0.6, 1.56, BZ + 0.2]], n: 6, size: 0.3, shape: "dot", rate: 0.28, color: "powC", track: false };
actions.tGreen = { type: "pulse", parts: LAMPX.map((_, i) => `tGL${i}`), color: "okC", glow: 1.4, freq: 0.02, halo: 0.45, steady: true };
actions.tRed = { type: "pulse", parts: ["tRL3", "tBadT3"], color: "badC", glow: 1.6, freq: 0.15, halo: 0.5 };
// 設計軟體視窗（第 6 幕才出現）：腳座、支架、外框、半透明螢幕、標題列、三個無字方塊、波形條、齒輪
const SZ = -9.0;
LAY("tSoft", [12, 9, T0 - 1, 6]);
BOX("tSoftF", "tSoft", T0 - 3.5, T0 + 1.5, 0, 0.2, SZ - 1.2, SZ + 1.0, "dark");
BOX("tSoftN", "tSoft", T0 - 1.3, T0 - 0.7, 0.2, 2.6, SZ - 0.3, SZ + 0.1, "steel");
BOX("tSoftBz", "tSoft", T0 - 7, T0 + 5, 2.6, 10.4, SZ - 0.1, SZ + 0.2, "bezel");
BOX("tSoftG", "tSoft", T0 - 6.6, T0 + 4.6, 3.0, 10.0, SZ + 0.2, SZ + 0.26, "window");
BOX("tSoftT", "tSoft", T0 - 6.6, T0 + 4.6, 9.3, 10.0, SZ + 0.26, SZ + 0.32, "steel");
PA("tSoftD", "tSoft", "cyl", [0.18, 0.06], [0, 1, 2].map((k) => [R2(T0 - 6.1 + k * 0.55), 9.65, SZ + 0.34]), "padAu");
PA("tSoftK", "tSoft", "box", [2.6, 2.2, 0.08], [0, 1, 2].map((k) => [R2(T0 - 4.9 + k * 3.3), 7.4, SZ + 0.3]), "scr");
PA("tSoftKi", "tSoft", "box", [1.6, 0.18, 0.06], [0, 1, 2].flatMap((k) => [0, 1, 2].map((r) => [R2(T0 - 4.9 + k * 3.3), R2(7.9 - r * 0.45), SZ + 0.36])), "scrUi");
PA("tSoftW", "tSoft", "box", [0.32, 1, 0.06], Array.from({ length: 14 }, (_, i) => [R2(T0 - 6.0 + i * 0.5), R2(4.6 + 0.6 * Math.sin(i * 0.9)), SZ + 0.3]), "scrUi");
const SGP = [T0 + 2.9, 4.6, SZ + 0.5];
const SG = GEAR("tSoftGr", "tSoft", SGP, 1.0);
actions.tSoftGear = { type: "rotate", parts: SG, axis: [0, 0, 1], rps: 0.25, pivots: Object.fromEntries(SG.map((id) => [id, SGP])) };
info.T = { T0, LAMPX, CX0, CX1 };

// ═════ 站 P：校對（x 120）═════
const P0 = PXs;
LAY("pFloor", [40, 2, P0, 0], true); BOX("pDesk", "pFloor", P0 - 24, P0 + 24, -0.2, -0.02, -14, 12, "tableT");
// 三張稿紙（一校、二校、三校）：紙、行線、紅圈錯字（越校越少）、角落校次色條
const SHEETS = [[P0 - 8.6, 0.6], [P0 - 6.2, -0.6], [P0 - 3.8, -1.8]];
const ERR = [[[1.2, 1.4], [3.6, 3.6], [2.4, 5.8]], [[3.0, 2.2], [1.6, 5.0]], [[2.6, 4.2]]];
SHEETS.forEach(([cx, cz], k) => {
  const L = `pP${k}`, y = 0.02 + k * 0.08, x0 = cx - 3, z0 = cz - 4;
  LAY(L, [6, 8, cx, cz]);
  BOX(`${L}S`, L, x0, x0 + 6, y, y + 0.05, z0, z0 + 8, "sheet");
  const rows = Array.from({ length: 11 }, (_, r) => r);
  rows.forEach((r) => { const len = R2(3.2 + ((r * 37 + k * 11) % 17) / 10); BOX(`${L}Ln${r}`, L, x0 + 0.6, x0 + 0.6 + len, y + 0.05, y + 0.07, z0 + 1.0 + r * 0.6, z0 + 1.1 + r * 0.6, "sheetLine"); });
  ERR[k].forEach(([ex, ez], e) => {
    P({ id: `${L}E${e}`, layer: L, shape: "tube", size: [0.5, 0.4, 0.04], rot: V, pos: [R2(x0 + ex), R2(y + 0.09), R2(z0 + ez + 0.05)], mat: "redInk" });
    BOX(`${L}X${e}`, L, x0 + ex - 0.35, x0 + ex + 0.35, y + 0.07, y + 0.09, z0 + ez + 0.02, z0 + ez + 0.08, "redInk");
  });
  PA(`${L}Tab`, L, "box", [0.24, 0.03, 0.6], Array.from({ length: k + 1 }, (_, i) => [R2(x0 + 0.4 + i * 0.36), y + 0.07, R2(z0 + 0.45)]), "mark");
});
// 紅筆：筆身、筆蓋、筆尖
LAY("pPen", [5, 1, P0 - 6, 5.2]);
HXC("pPenB", "pPen", 0.2, P0 - 8.5, P0 - 4.5, 0.22, 5.2, "redInk"); HXC("pPenC", "pPen", 0.23, P0 - 9.4, P0 - 8.5, 0.22, 5.2, "dark");
PA("pPenT", "pPen", "sphere", [0.14], [[P0 - 4.4, 0.22, 5.2]], "dark"); BOX("pPenClip", "pPen", P0 - 9.3, P0 - 8.6, 0.42, 0.48, 5.15, 5.25, "steel");
// 改錯成本三階長條（示意，無數字）：底座、刻度尺、三根長條（越晚越高，第三根珊瑚色）
const BARS = [[P0 + 4.0, 1.6, "costLo"], [P0 + 7.2, 3.6, "costMid"], [P0 + 10.4, 6.6, "costHi"]];
LAY("pBase", [10, 3, P0 + 7, 0]);
BOX("pBaseB", "pBase", P0 + 2.2, P0 + 12.2, 0, 0.3, -1.6, 1.6, "plate");
BOX("pRule", "pBase", P0 + 1.9, P0 + 2.1, 0.3, 7.6, -0.1, 0.1, "steel");
PA("pTick", "pBase", "box", [0.4, 0.06, 0.06], Array.from({ length: 8 }, (_, i) => [P0 + 2.2, R2(0.9 + i * 0.9), 0]), "steel");
BARS.forEach(([x, h, m], i) => {
  const L = `pB${i}`; LAY(L, [2, h, x, h / 2]);
  BOX(`${L}B`, L, x - 1.0, x + 1.0, 0.3, 0.3 + h, -1.0, 1.0, m);
  BOX(`${L}C`, L, x - 1.06, x + 1.06, 0.3 + h, 0.38 + h, -1.06, 1.06, "steel2");
  PA(`${L}R`, L, "box", [2.02, 0.05, 0.02], Array.from({ length: Math.floor(h / 0.9) }, (_, r) => [x, R2(0.75 + r * 0.9), 1.01]), "seam");
});
actions.pCost = { type: "pulse", parts: ["pB2B", "pB2C"], color: "costC", glow: 1.3, freq: 0.06, halo: 0.45 };
info.P = { P0, SHEETS, BARS: BARS.map(([x, h]) => [x, h]) };

// ═════ 站 M：光罩（x 180）═════
const M0 = MXs;
LAY("mFloor", [40, 2, M0, 0], true); BOX("mDesk", "mFloor", M0 - 24, M0 + 24, -0.2, -0.02, -14, 12, "tableT");
// 托盤：盤身、圍邊、三個凹槽；中間槽放做好的晶片（基板、錫球、上蓋、一號腳、被動元件）
LAY("mTray", [14, 6, M0, 2]);
BOX("mTrayB", "mTray", M0 - 7, M0 + 7, 0, 0.3, -0.6, 4.6, "tray");
PA("mTrayW", "mTray", "box", [14, 0.25, 0.2], [[M0, 0.42, -0.6], [M0, 0.42, 4.6]], "tray");
PA("mPocket", "mTray", "box", [3.8, 0.04, 3.8], [-4.6, 0, 4.6].map((x) => [M0 + x, 0.32, 2.0]), "pocket");
LAY("mChip", [3.4, 3.4, M0, 2]);
CHIP("mChip", "mChip", M0, 0.62, 2.0, 3.2, 3.2, { lt: 0.25, nb: 8 });
PA("mSide", "mTray", "box", [2.6, 0.3, 2.6], [[M0 - 4.6, 0.5, 2.0]], "dieTop");   // 左槽：另一顆待測晶片（簡化）
// 缺陷記號（角落紅圈＋紅點，閃）
LAY("mDef", [1.5, 1.5, M0 + 0.8, 1.2]);
P({ id: "mDefR", layer: "mDef", shape: "tube", size: [0.55, 0.42, 0.06], rot: V, pos: [M0 + 0.75, 1.12, 1.25], mat: "redInk" });
PA("mDefD", "mDef", "box", [0.22, 0.05, 0.22], [[M0 + 0.75, 1.12, 1.25]], "lampR");
actions.mDefBlink = { type: "pulse", parts: ["mDefR", "mDefD"], color: "redInkC", glow: 1.5, freq: 0.15, halo: 0.5 };
// 光罩立架：底座（含導槽）、後方兩根立柱、夾扣
LAY("mStand", [16, 10, M0, 5]);
BOX("mStandB", "mStand", M0 - 8, M0 + 8, 0, 0.5, -6.2, -3.8, "dark");
BOX("mGroove", "mStand", M0 - 7.6, M0 + 7.6, 0.5, 0.56, -5.25, -4.75, "steel");
PA("mPost", "mStand", "box", [0.7, 9.8, 0.6], [[M0 - 7.3, 5.4, -5.8], [M0 + 7.3, 5.4, -5.8]], "steel2");
PA("mClamp", "mStand", "box", [0.5, 0.6, 0.7], [[M0 - 7.3, 9.6, -5.3], [M0 + 7.3, 9.6, -5.3], [M0 - 7.3, 1.2, -5.3], [M0 + 7.3, 1.2, -5.3]], "mark");
PA("mStandS", "mStand", "cyl", [0.14, 0.08], [-7.6, -3, 3, 7.6].map((x) => [M0 + x, 0.54, -3.95]), "steel", { rot: V });
// 光罩板（舊、新同一款）：石英板、鉻框、電路圖案虛線、銲墊小方塊、保護膜框
const MASK = (L) => {
  const z = -5.0, y0 = 0.6, y1 = 9.4, x0 = M0 - 6.6, x1 = M0 + 6.6;
  BOX(`${L}Q`, L, x0, x1, y0, y1, z - 0.1, z + 0.1, "maskQ");
  PA(`${L}FH`, L, "box", [R2(x1 - x0), 0.32, 0.06], [[M0, y0 + 0.16, z + 0.13], [M0, y1 - 0.16, z + 0.13]], "maskCr");
  PA(`${L}FV`, L, "box", [0.32, R2(y1 - y0), 0.06], [[x0 + 0.16, R2((y0 + y1) / 2), z + 0.13], [x1 - 0.16, R2((y0 + y1) / 2), z + 0.13]], "maskCr");
  VOUT(`${L}Pel`, L, x0 + 1.0, x1 - 1.0, y0 + 1.0, y1 - 1.0, z + 0.16, 0.12, "alu");
  const dh = [], dv = [];
  [2.6, 4.2, 5.8, 7.4].forEach((yy) => { for (let x = x0 + 1.8; x < x1 - 2.2; x += 1.1) dh.push([R2(x), yy, z + 0.14]); });
  [x0 + 3.4, M0, x1 - 3.4].forEach((xx) => { for (let y = y0 + 2.0; y < y1 - 1.8; y += 1.05) dv.push([R2(xx), R2(y), z + 0.14]); });
  PA(`${L}DH`, L, "box", [0.7, 0.14, 0.05], dh, "maskCr"); PA(`${L}DV`, L, "box", [0.14, 0.7, 0.05], dv, "maskCr");
  PA(`${L}Pd`, L, "box", [0.42, 0.42, 0.05], [x0 + 1.6, x1 - 1.6].flatMap((xx) => [2.0, 3.6, 5.2, 6.8, 8.2].map((yy) => [R2(xx), yy, z + 0.14])), "padAu");
};
LAY("mOld", [14, 9, M0, 5]); MASK("mOld");
LAY("mNew", [14, 9, M0, 5]); MASK("mNew");
LAY("mX", [12, 9, M0, 5]);
P({ id: "mX0", layer: "mX", shape: "box", size: [12, 0.6, 0.16], rot: [0, 0, 36], pos: [M0, 5.0, -4.7], mat: "lampR" });
P({ id: "mX1", layer: "mX", shape: "box", size: [12, 0.6, 0.16], rot: [0, 0, -36], pos: [M0, 5.0, -4.7], mat: "lampR" });
// 再跑一輪：桌面上的循環軌道（發光細線）＋沿軌道跑的箭頭
const LP = [M0 - 10, M0 + 10, -7.6, 6.6];
LAY("mLoop", [20, 14, M0, 0]);
OUTLINE("mLoopO", "mLoop", LP[0], LP[1], LP[2], LP[3], 0.06, 0.14, "loop");
actions.mLoopF = { type: "flow", layer: "mLoop", path: [[LP[0], 0.12, LP[3]], [LP[1], 0.12, LP[3]], [LP[1], 0.12, LP[2]], [LP[0], 0.12, LP[2]], [LP[0], 0.12, LP[3]]], n: 10, size: 0.55, shape: "arrow", rate: 0.16, color: "loopC", track: false };
info.M = { M0, LP };

Object.assign(anchors, {
  tChip: A("tChip", [T0, 1.2, 0], 0, -170), tConv: A("tConv", [T0 - 10.5, 1.3, 0], -40, -150), tBoard: A("tBoard", [T0 + 11.2, 8.6, -1.2], 40, -110),
  tSoft: A("tSoft", [T0 - 1, 10.4, SZ], 0, -100),
  pB2: A("pB2", [P0 + 10.4, 7.0, 0], 30, -110), pBase: A("pBase", [P0 + 2.0, 7.6, 0], -60, -110), pP2: A("pP2", [P0 - 3.8, 0.3, -5.8], -40, -120),
  mOld: A("mOld", [M0, 9.4, -5.0], 0, -100), mNew: A("mNew", [M0, 9.4, -5.0], 0, -100), mDef: A("mDef", [M0 + 0.75, 1.15, 1.25], 140, 90),
  aWire: A("aWire", [0, WY, -4.2], 0, -170), aLamp: A("aLamp", [0, 0.7, LZ], 0, -110), aBpL: A("aBpL", [0, PY, -4.2], 0, -170),
});
const model = {
  name: "示意 IC 上游第 4 集 反覆檢查：晶片與描圖紙藍圖、測試台（輸入輸送帶、輸出檢查板、設計軟體視窗）、三校稿紙與改錯成本長條、光罩換新與再跑一輪",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 70, elev: 20, y: 11 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { AX, TX: T0, PX: P0, MX: M0, ...info },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
