// node videos/tech-system-compare/gen-model.mjs → 寫 videos/tech-system-compare/model.json（S-07 系統廠收尾：筆電 vs AI 伺服器，2026/12/04）
// 共用積木（材質、BOX／PIPE／FAN／PA／PIPEA 等）照抄 tech-system-rack/gen-model.mjs 第 11–271 行；以下站點全部新寫。1 單位≈10 cm。
// 站點（x 相隔 60；鏡頭一律從 +z 看 −z，yaw 不轉）：
//   H 產線與開場（x 0）：筆電組裝輸送帶（滾筒、側導軌、工位編號牌、感測器支架）、一排同型號筆電；右側整櫃 AI 伺服器坐在推車上推進來（s1、s2c、s3c）
//   B 麵包店配方卡（x 60）：櫃台、玻璃展示櫃與麵包、立架上的配方卡（正面配方、背面筆電設計圖，翻面）（s2a、s2b）
//   T 成衣（x 120）：裁布台、30 層布疊、紙樣、直刀裁布機落下；成衣架上同尺寸襯衫一排，取走一件、其餘衣架阻尼擺動（s3a、s3b）
//   S 訂製西裝（x 180）：人台（無頭、立柱、三腳底座）、基本版型西裝（縫線、劃粉記號、袖口未縫邊、珠針）、捲尺量肩寬與袖長（s4a）
//   G 參考設計藍圖（x 240）：繪圖桌、藍圖紙（托盤外框、晶片位置框、接口、尺寸線、模組分區）從後方翻下展開（s4b）
//   R 量身機櫃（x 300）：整櫃（運算托盤、交換器托盤、電源層、螺絲孔條、門框）＋四支量身尺；供電＝多推入一層電源層、散熱＝接上較粗的供回水軟管（管內有流動）、機構＝加裝側板與前門（s4c）
//   P 出貨（x 360）：筆電一台台落入紙箱；整櫃包膜上棧板，油壓拖板車起步拉走（s5）
//   C 對照（x 420）：左邊同一款筆電排成一片、右邊三櫃機櫃由同款分化成各不相同（s6～s8）
// 外觀照 lessons #121「越像越好」但不仿特定機型；機身不印任何字或 LOGO；不畫任何人（只有無頭人台）。隨機一律用 seeded rnd。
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
const info = {};
const WHEEL = (ids, r) => Object.fromEntries(ids.map((id) => { const q = parts.find((p) => p.id === id); return [id, [q.pos[0], q.pos[1], q.pos[2]]]; }));

// ── 筆電（1 單位≈10 cm；寬 3.2、深 2.2、厚 0.16）：鋁底殼、鍵帽（6 排）、空白鍵、觸控板、掌托、側邊連接埠、後方散熱格柵、腳墊；上蓋：外殼、螢幕（畫面有視窗示意）、邊框、鏡頭孔；轉軸 ──
// open＝上蓋打開角度（0＝闔上；110＝打開）；s＝縮放
const LAPTOP = (id, layer, x, y, z, open = 110, s = 1) => {
  const W = 3.2 * s, D = 2.2 * s, T = 0.16 * s, L = 2.1 * s, LT = 0.07 * s, ids = [];
  const b = (o) => { ids.push(P(o).id); };
  b({ id: `${id}Base`, layer, shape: "box", size: [W, T, D].map(R2), pos: [x, R2(y + T / 2), z], mat: "lap", bevel: 0.02 });
  b({ id: `${id}Feet`, layer, shape: "box", size: [R2(0.3 * s), 0.02, R2(0.12 * s)], pos: [0, R2(y - 0.01), 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, c]) => [R2(x + a * W * 0.38), 0, R2(z + c * D * 0.4)]), mat: "rubber" });
  if (open > 5) {
    const kx = 13, kz = 5, kw = (W * 0.84) / kx, kd = (D * 0.42) / kz, z0 = z - D / 2 + D * 0.12;
    b({ id: `${id}Kb`, layer, shape: "box", size: [R2(W * 0.88), 0.012, R2(D * 0.47)], pos: [x, R2(y + T + 0.004), R2(z0 + D * 0.21)], mat: "lapD" });
    const keys = [];
    for (let j = 0; j < kz; j++) for (let i = 0; i < kx; i++) keys.push([R2(x - W * 0.42 + kw * (i + 0.5)), R2(y + T + 0.022), R2(z0 + kd * (j + 0.5))]);
    b({ id: `${id}Key`, layer, shape: "box", size: [R2(kw * 0.82), R2(0.03 * s), R2(kd * 0.8)], pos: [0, 0, 0], at: keys, mat: "key" });
    b({ id: `${id}Sp`, layer, shape: "box", size: [R2(W * 0.34), R2(0.03 * s), R2(kd * 0.8)], pos: [x, R2(y + T + 0.022), R2(z0 + kd * (kz + 0.5))], mat: "key" });
    b({ id: `${id}Pad`, layer, shape: "box", size: [R2(W * 0.32), 0.012, R2(D * 0.26)], pos: [x, R2(y + T + 0.006), R2(z + D / 2 - D * 0.19)], mat: "pad" });
  }
  if (open <= 5) {   // 闔上的筆電：分模線、前緣開蓋凹口、上蓋四角
    b({ id: `${id}Split`, layer, shape: "box", size: [R2(W + 0.01), 0.012, R2(D + 0.01)], pos: [x, R2(y + T + 0.002), z], mat: "pocket" });
    b({ id: `${id}Notch`, layer, shape: "box", size: [R2(0.5 * s), 0.05, 0.03], pos: [x, R2(y + T + 0.01), R2(z + D / 2 + 0.01)], mat: "pocket" });
  }
  b({ id: `${id}Port`, layer, shape: "box", size: [0.03, R2(0.06 * s), R2(0.14 * s)], pos: [0, R2(y + T * 0.5), 0], at: [[x - W / 2 - 0.01, 0, z - D * 0.25], [x - W / 2 - 0.01, 0, z - D * 0.05], [x + W / 2 + 0.01, 0, z - D * 0.2]], mat: "pocket" });
  b({ id: `${id}Vent`, layer, shape: "box", size: [R2(0.05 * s), R2(T * 0.5), 0.03], pos: [0, R2(y + T * 0.5), R2(z - D / 2 - 0.01)], at: Array.from({ length: 12 }, (_, i) => [R2(x - W * 0.3 + i * W * 0.055), 0, 0]), mat: "pocket" });
  // 上蓋：方向向量 d＝(0, sin a, cos a)（a＝0 平放蓋上，往前），螢幕面法線 n＝(0, −cos a, sin a)
  const a = open, d = [0, Math.sin(a * D2R), Math.cos(a * D2R)], n = [0, -Math.cos(a * D2R), Math.sin(a * D2R)];
  const H = [x, R2(y + T + LT / 2 + 0.005), R2(z - D / 2 + 0.06 * s)];
  const c = add(add(H, d, L / 2), n, -0.0);
  b({ id: `${id}Lid`, layer, shape: "box", size: [W, LT, L].map(R2), rot: [-a, 0, 0], pos: c, mat: "lap", bevel: 0.02 });
  b({ id: `${id}Hinge`, layer, shape: "cyl", size: [R2(0.06 * s), R2(W * 0.6)], rot: HX, pos: [x, R2(y + T), R2(z - D / 2 + 0.06 * s)], mat: "lapD" });
  if (open > 5) {
    b({ id: `${id}Bez`, layer, shape: "box", size: [R2(W * 0.97), 0.01, R2(L * 0.96)], rot: [-a, 0, 0], pos: add(c, n, LT / 2 + 0.003), mat: "key" });
    b({ id: `${id}Scr`, layer, shape: "box", size: [R2(W * 0.9), 0.01, R2(L * 0.82)], rot: [-a, 0, 0], pos: add(add(c, n, LT / 2 + 0.008), d, 0.02 * s), mat: "scr" });
    const ui = [[-0.28, 0.1, 0.36, 0.3], [0.12, 0.18, 0.4, 0.12], [0.12, -0.02, 0.4, 0.12], [0, -0.36, 0.86, 0.05]];
    ui.forEach(([u, v, w, h], i) => b({ id: `${id}Ui${i}`, layer, shape: "box", size: [R2(W * w), 0.01, R2(L * h)], rot: [-a, 0, 0], pos: add(add(add(c, n, LT / 2 + 0.013), d, L * v), [W * u, 0, 0]), mat: "scrUi" }));
    b({ id: `${id}Cam`, layer, shape: "cyl", size: [R2(0.025 * s), 0.01], rot: [90 - a, 0, 0], pos: add(add(c, n, LT / 2 + 0.012), d, L * 0.455), mat: "pocket" });
  }
  return ids;
};
// ── 整櫃 AI 伺服器（正面朝 +z；寬 6、高 22、深 10）：框架、立柱方孔條、上蓋與底座、腳輪與水平腳、電源層（模組＋風扇格）、運算托盤（前面板格柵、指示燈、把手）、交換器托盤（埠口排）、
//    頂部供回水快接頭；o.pw＝電源層數（上下各 n）、o.door＝前門框（打開時不畫）、o.top＝頂部快接頭
const UH = 0.445, RY0 = 0.6;
const RACK = (id, layer, cx, cz, o = {}) => {
  const W = 6, H = 22, Dp = 10, x0 = cx - W / 2, x1 = cx + W / 2, z0 = cz - Dp / 2, z1 = cz + Dp / 2, leds = [];
  BOX(`${id}Base`, layer, x0, x1, 0.25, RY0, z0, z1, "rack");
  BOX(`${id}Top`, layer, x0, x1, RY0 + H, RY0 + H + 0.35, z0, z1, "rack");
  PA(`${id}Post`, layer, "box", [0.32, H, 0.32], [[x0 + 0.16, RY0 + H / 2, z1 - 0.16], [x1 - 0.16, RY0 + H / 2, z1 - 0.16], [x0 + 0.16, RY0 + H / 2, z0 + 0.16], [x1 - 0.16, RY0 + H / 2, z0 + 0.16]], "rack");
  BOX(`${id}SideL`, layer, x0, x0 + 0.06, RY0, RY0 + H, z0 + 0.3, z1 - 0.3, "rack");
  BOX(`${id}SideR`, layer, x1 - 0.06, x1, RY0, RY0 + H, z0 + 0.3, z1 - 0.3, "rack");
  PA(`${id}SideRib`, layer, "box", [0.03, 0.12, Dp - 1], [3, 7, 11, 15, 19].flatMap((y) => [[x0 - 0.02, RY0 + y, cz], [x1 + 0.02, RY0 + y, cz]]), "seam");
  // 立柱方孔條（正面兩側，每 U 三孔）
  const holes = []; for (let u = 0; u < 47; u++) for (let k = 0; k < 3; k++) for (const xx of [x0 + 0.42, x1 - 0.42]) holes.push([xx, R2(RY0 + 0.1 + u * UH + k * 0.14), z1 + 0.005]);
  BOX(`${id}RailL`, layer, x0 + 0.32, x0 + 0.52, RY0, RY0 + H, z1 - 0.12, z1, "steel2"); BOX(`${id}RailR`, layer, x1 - 0.52, x1 - 0.32, RY0, RY0 + H, z1 - 0.12, z1, "steel2");
  PA(`${id}Hole`, layer, "box", [0.07, 0.07, 0.01], holes, "pocket");
  PA(`${id}Cast`, layer, "cyl", [0.22, 0.14], [[x0 + 0.5, 0.22, z0 + 0.6], [x1 - 0.5, 0.22, z0 + 0.6], [x0 + 0.5, 0.22, z1 - 0.6], [x1 - 0.5, 0.22, z1 - 0.6]], "rubber", { rot: HX });
  PA(`${id}Lev`, layer, "cyl", [0.18, 0.08], [[x0 + 0.9, 0.04, z1 - 0.9], [x1 - 0.9, 0.04, z1 - 0.9], [x0 + 0.9, 0.04, z0 + 0.9], [x1 - 0.9, 0.04, z0 + 0.9]], "steel", { rot: V });
  // 層配置（由下往上，U 為單位）
  const pw = o.pw ?? 3, plan = [];
  let u = 0;
  for (let i = 0; i < pw; i++) plan.push(["pwr", u++]);
  for (let i = 0; i < 9; i++) { plan.push(["cmp", u]); u += 1; }
  for (let i = 0; i < 9; i++) { plan.push(["sw", u]); u += 1; }
  for (let i = 0; i < 9; i++) { plan.push(["cmp", u]); u += 1; }
  for (let i = 0; i < pw; i++) plan.push(["pwr", u++]);
  const scale = Math.min(1, 47 / u), uh = UH * Math.max(scale, 47 / Math.max(u, 47));
  const yOf = (k) => R2(RY0 + 0.15 + k * (H - 0.3) / Math.max(u, 47));
  const th = R2((H - 0.3) / Math.max(u, 47) - 0.04);
  const groups = { pwr: [], cmp: [], sw: [] };
  for (const [kind, k] of plan) groups[kind].push(yOf(k));
  const zf = z1 + 0.02;
  PA(`${id}Cmp`, layer, "box", [5.0, th, 0.12], groups.cmp.map((y) => [cx, y + th / 2, zf]), "bezel");
  PA(`${id}CmpGr`, layer, "box", [0.09, R2(th * 0.6), 0.02], groups.cmp.flatMap((y) => Array.from({ length: 16 }, (_, i) => [cx - 1.6 + i * 0.2, y + th / 2, zf + 0.07])), "mesh");
  PA(`${id}CmpHd`, layer, "box", [0.12, R2(th * 0.7), 0.12], groups.cmp.flatMap((y) => [[cx - 2.35, y + th / 2, zf + 0.1], [cx + 2.35, y + th / 2, zf + 0.1]]), "steel2");
  leds.push(PA(`${id}CmpLed`, layer, "box", [0.1, 0.08, 0.03], groups.cmp.map((y) => [cx + 1.95, y + th / 2, zf + 0.08]), "ledOff").id);
  PA(`${id}Sw`, layer, "box", [5.0, th, 0.12], groups.sw.map((y) => [cx, y + th / 2, zf]), "panelD");
  PA(`${id}SwPort`, layer, "box", [0.13, R2(th * 0.42), 0.02], groups.sw.flatMap((y) => Array.from({ length: 18 }, (_, i) => [cx - 2.0 + i * 0.205, y + th / 2, zf + 0.07])), "pocket");
  leds.push(PA(`${id}SwLed`, layer, "box", [0.06, 0.06, 0.03], groups.sw.flatMap((y) => [[cx - 2.3, y + th * 0.75, zf + 0.08]]), "ledOff").id);
  PA(`${id}Pwr`, layer, "box", [5.0, th, 0.12], groups.pwr.map((y) => [cx, y + th / 2, zf]), "panel2");
  PA(`${id}PwrMod`, layer, "box", [0.72, R2(th * 0.78), 0.02], groups.pwr.flatMap((y) => Array.from({ length: 6 }, (_, i) => [cx - 2.08 + i * 0.83, y + th / 2, zf + 0.07])), "steel2");
  PA(`${id}PwrFan`, layer, "tube", [0.13, 0.1, 0.02], groups.pwr.flatMap((y) => Array.from({ length: 6 }, (_, i) => [cx - 2.25 + i * 0.83, y + th / 2, zf + 0.09])), "dark");
  leds.push(PA(`${id}PwrLed`, layer, "box", [0.05, 0.05, 0.03], groups.pwr.flatMap((y) => Array.from({ length: 6 }, (_, i) => [cx - 1.85 + i * 0.83, y + th * 0.72, zf + 0.09])), "ledOff").id);
  const yb0 = yOf(u), yb1 = RY0 + H - 0.15;   // 上方空位：盲板（每 2U 一片）
  const blay = o.blankLayer ?? layer;   // 盲板可放到另一層（推入擴充電源層前先拆下）
  const ybm = o.blankLayer ? Math.min(yb1, yb0 + 1.05) : yb1;   // 只拆下要裝電源層的那兩格盲板，上面的盲板留在櫃上（物理 r3：推完不留大片空位）
  BOX(`${id}Blank`, blay, cx - 2.5, cx + 2.5, yb0, ybm, z1 - 0.1, z1 + 0.06, "bezel");
  if (ybm < yb1) BOX(`${id}BlankUp`, layer, cx - 2.5, cx + 2.5, ybm, yb1, z1 - 0.1, z1 + 0.06, "bezel");
  PA(`${id}BlankSeam`, layer, "box", [5.0, 0.03, 0.02], Array.from({ length: Math.max(0, Math.floor((yb1 - yb0) / 0.9)) }, (_, i) => [cx, yb0 + 0.9 * (i + 1), z1 + 0.07]), "seam");
  if (o.top !== false) {   // 頂部供回水快接頭（藍＝供水、紅＝回水；在機櫃後段 cz−4.4）
    PA(`${id}QcS`, layer, "cyl", [0.2, 0.5], [[cx - 1.4, RY0 + H + 0.6, cz - 4.4]], "sup", { rot: V });
    PA(`${id}QcR`, layer, "cyl", [0.2, 0.5], [[cx + 1.4, RY0 + H + 0.6, cz - 4.4]], "ret", { rot: V });
    PA(`${id}QcRing`, layer, "tube", [0.26, 0.2, 0.1], [[cx - 1.4, RY0 + H + 0.8, cz - 4.4], [cx + 1.4, RY0 + H + 0.8, cz - 4.4]], "steel2", { rot: V });
    PA(`${id}Cbl`, layer, "box", [3.8, 0.12, 0.8], [[cx, RY0 + H + 0.41, cz + 2.4]], "dark");   // 頂部走線孔蓋板
  }
  return { leds, top: RY0 + H + 0.35, x0, x1, z0, z1, yOf, th, u, yb0, yb1 };
};
// 前門框＋網孔門板（門關上：半透明網孔，看得到裡面托盤）
const RACKDOOR = (id, layer, cx, cz, fr = "rack") => {
  const z = cz + 5 + 0.3, n0 = parts.length;
  BOX(`${id}DoorF`, layer, cx - 3, cx + 3, RY0, RY0 + 22, z - 0.05, z + 0.05, "doorMesh");
  PA(`${id}DoorFr`, layer, "box", [0.18, 22, 0.14], [[cx - 2.91, RY0 + 11, z], [cx + 2.91, RY0 + 11, z]], fr);
  PA(`${id}DoorFh`, layer, "box", [6, 0.18, 0.14], [[cx, RY0 + 0.09, z], [cx, RY0 + 21.91, z]], fr);
  BOX(`${id}DoorH`, layer, cx - 2.55, cx - 2.4, RY0 + 9.5, RY0 + 12.5, z + 0.05, z + 0.25, "chrome");
  PA(`${id}DoorHg`, layer, "cyl", [0.1, 0.8], [[cx + 2.95, RY0 + 3, z], [cx + 2.95, RY0 + 11, z], [cx + 2.95, RY0 + 19, z]], "steel", { rot: V });
  const ids = parts.slice(n0).map((q) => q.id);
  return { ids, pivot: [cx + 2.95, RY0 + 11, z] };   // 鉸鏈在右緣
};

// ═════ 站 H：產線與開場（x 0）═════
const H0 = 0, BELT_Y = 8.0, BLX0 = -40, BLX1 = 4;
LAY("hFloor", [60, 2, H0 - 4, 0], true);
BOX("hFloorS", "hFloor", H0 - 50, H0 + 30, -0.05, 0, -14, 16, "epoxy");
PA("hFloorLine", "hFloor", "box", [80, 0.01, 0.25], [[H0 - 10, 0.005, 5.5], [H0 - 10, 0.005, -3.5]], "warnY");
BOX("hWall", "hFloor", H0 - 50, H0 + 30, 0, 32, -14.4, -14, "wall");
LAY("hLine", [44, 9, H0 - 18, 4.5], true);
BOX("hBeltFr", "hLine", BLX0, BLX1, BELT_Y - 0.55, BELT_Y - 0.25, -2.0, 2.0, "steel2");
PA("hBeltSide", "hLine", "box", [BLX1 - BLX0, 0.5, 0.12], [[(BLX0 + BLX1) / 2, BELT_Y - 0.2, -2.05], [(BLX0 + BLX1) / 2, BELT_Y - 0.2, 2.05]], "steel");
const ROLL = []; const RR = 0.2;
const ROLLP = {};
for (let xx = BLX0 + 0.4, i = 0; xx < BLX1; xx += 0.55, i++) { const c = [R2(xx), R2(BELT_Y - RR), 0];
  ROLL.push(P({ id: `hRoll${i}`, layer: "hLine", shape: "cyl", size: [RR, 3.9], pos: c, mat: "roller" }).id); ROLLP[`hRoll${i}`] = c;
  ROLL.push(P({ id: `hRollMk${i}`, layer: "hLine", shape: "box", size: [0.07, 0.05, 3.92], pos: [c[0], R2(c[1] + RR - 0.015), 0], mat: "dark" }).id); ROLLP[`hRollMk${i}`] = c; }   // 物理 r1：滾筒加深色標記線，看得出在轉
BOX("hEndPlate", "hLine", BLX1, BLX1 + 0.15, BELT_Y - 0.6, BELT_Y + 0.5, -2.1, 2.1, "steel");
PA("hGuide", "hLine", "box", [BLX1 - BLX0, 0.28, 0.08], [[(BLX0 + BLX1) / 2, BELT_Y + 0.25, -1.85], [(BLX0 + BLX1) / 2, BELT_Y + 0.25, 1.85]], "guide");
PA("hGuideP", "hLine", "box", [0.08, 0.5, 0.08], Array.from({ length: 12 }, (_, i) => [BLX0 + 1 + i * 3.8, BELT_Y + 0.05, 1.85]).concat(Array.from({ length: 12 }, (_, i) => [BLX0 + 1 + i * 3.8, BELT_Y + 0.05, -1.85])), "steel");
PA("hLeg", "hLine", "box", [0.3, BELT_Y - 0.55, 0.3], Array.from({ length: 9 }, (_, i) => [BLX0 + 1 + i * 5.3, (BELT_Y - 0.55) / 2, 1.7]).concat(Array.from({ length: 9 }, (_, i) => [BLX0 + 1 + i * 5.3, (BELT_Y - 0.55) / 2, -1.7])), "steel");
PA("hLegFoot", "hLine", "box", [0.6, 0.08, 0.6], Array.from({ length: 9 }, (_, i) => [BLX0 + 1 + i * 5.3, 0.04, 1.7]).concat(Array.from({ length: 9 }, (_, i) => [BLX0 + 1 + i * 5.3, 0.04, -1.7])), "dark");
PA("hBrace", "hLine", "box", [BLX1 - BLX0, 0.15, 0.15], [[(BLX0 + BLX1) / 2, 2.0, 1.7], [(BLX0 + BLX1) / 2, 2.0, -1.7]], "steel");
// 工位編號牌（牌面只有色塊，不寫數字）＋感測器支架（倒 L 型、對射感測器、小燈）
for (const [k, xx] of [[0, -6.2], [1, -14.0], [2, -22.8]]) {   // 機構 r1：工位牌移到輸送帶後側、兩台筆電之間，L 型夾板夾在導軌上
  BOX(`hPost${k}`, "hLine", xx - 0.06, xx + 0.06, BELT_Y - 0.2, BELT_Y + 3.6, -2.45, -2.33, "steel");
  BOX(`hPostClamp${k}`, "hLine", xx - 0.15, xx + 0.15, BELT_Y - 0.2, BELT_Y + 0.1, -2.45, -2.05, "steel2");
  BOX(`hPlate${k}`, "hLine", xx - 0.7, xx + 0.7, BELT_Y + 3.0, BELT_Y + 3.9, -2.33, -2.27, "plate");
  BOX(`hPlateC${k}`, "hLine", xx - 0.6, xx - 0.1, BELT_Y + 3.1, BELT_Y + 3.8, -2.27, -2.25, "frp");
  PA(`hPlateBar${k}`, "hLine", "box", [0.45, 0.08, 0.02], [[xx + 0.32, BELT_Y + 3.65, -2.26], [xx + 0.32, BELT_Y + 3.45, -2.26], [xx + 0.32, BELT_Y + 3.25, -2.26]], "dark");
}
for (const [k, xx] of [[0, -10.6], [1, -1.8]]) {   // 感測器在導軌外側（z −2.3 以後），不在筆電上蓋掃過的範圍內
  BOX(`hSens${k}`, "hLine", xx - 0.08, xx + 0.08, BELT_Y - 0.2, BELT_Y + 1.0, -2.75, -2.6, "steel");
  BOX(`hSensH${k}`, "hLine", xx - 0.18, xx + 0.18, BELT_Y + 0.5, BELT_Y + 0.9, -2.6, -2.25, "dark");
  BOX(`hSensL${k}`, "hLine", xx - 0.06, xx + 0.06, BELT_Y + 0.65, BELT_Y + 0.75, -2.25, -2.21, "lampG");
}
// 一排同型號筆電（間距 4.4）：hero 在 x −4（念到「一台筆電」時從 x −9 沿輸送帶進來停定）
const LAPX = [-48.4, -44, -39.6, -35.2, -30.8, -26.4, -22, -17.6, -13.2, -8.8, -4.4];
LAY("hLaps", [4, 4, H0 - 4, BELT_Y + 1]); LAY("hRow", [40, 4, H0 - 26, BELT_Y + 1], true);   // hLaps＝主角那台（主素材）；hRow＝其他同型號（背景，位移與主角同步）
LAPX.forEach((xx, i) => LAPTOP(`hLap${i}`, i === LAPX.length - 1 ? "hLaps" : "hRow", R2(H0 + xx + 0.4), BELT_Y, -0.2, 108));
info.H_HERO = [R2(H0 - 4), BELT_Y, -0.2];
// 整櫃 AI 伺服器坐在推車上（推進來停在 x 14）：推車平台、把手、四輪；機櫃整組一層 hRack
LAY("hRack", [8, 24, H0 + 14, 12]);
const HR = RACK("hRk", "hRack", H0 + 14, -1);
info.H_RACK_LEDS = HR.leds;
BOX("hDollyP", "hRack", H0 + 10.6, H0 + 17.4, -0.05, 0.25, -6.5, 4.6, "steel2");
PA("hDollyEdge", "hRack", "box", [6.9, 0.12, 0.12], [[H0 + 14, 0.31, -6.5], [H0 + 14, 0.31, 4.6]], "warnY");
PA("hDollyCorner", "hRack", "box", [0.4, 0.16, 0.4], [[H0 + 10.7, 0.33, -6.4], [H0 + 17.3, 0.33, -6.4], [H0 + 10.7, 0.33, 4.5], [H0 + 17.3, 0.33, 4.5]], "rubber");
for (const xx of [H0 + 10.6, H0 + 17.4]) PA(`hDollyH${xx > H0 + 14 ? 1 : 0}`, "hRack", "box", [0.12, 0.12, 11.1], [[xx, 0.32, -0.95]], "steel");
const HDW = []; const HDR = 0.3;
[[H0 + 11.1, -6], [H0 + 16.9, -6], [H0 + 11.1, 4.1], [H0 + 16.9, 4.1]].forEach(([xx, zz], i) => HDW.push(P({ id: `hDollyW${i}`, layer: "hRack", shape: "cyl", size: [HDR, 0.18], pos: [xx, -0.05, zz], mat: "rubber" }).id));
// 推車：輪子在平台下（地板 y 0 以上要看得到）→ 平台與機櫃整組抬高 0.3
for (const p of parts.filter((q) => q.layer === "hRack")) p.pos[1] = R2(p.pos[1] + (q => q.id.startsWith("hRk") ? 0.55 : 0.3)(p));   // 機構 r1：機櫃腳輪落在平台頂面
for (const id of HDW) parts.find((q) => q.id === id).pos[1] = HDR;
ZC("hDollyBar", "hRack", 0.09, -5.6, 3.7, H0 + 17.3, 9.5, "rubber");   // 機構 r1：把手裝在推的那一端（右端），橫桿沿 z
PA("hDollyBarA", "hRack", "box", [0.12, 8.95, 0.12], [[H0 + 17.3, 0.55 + 8.95 / 2, -5.6], [H0 + 17.3, 0.55 + 8.95 / 2, 3.7]], "steel2");
PA("hDollyBarFoot", "hRack", "box", [0.3, 0.2, 0.3], [[H0 + 17.3, 0.65, -5.6], [H0 + 17.3, 0.65, 3.7]], "steel");
info.H_PUSH = 22;   // 推車從右邊畫面外推進的距離（x）

// ═════ 站 B：麵包店配方卡（x 60）═════
const BX = 60;
LAY("bShop", [34, 18, BX, 8], true);
BOX("bFloor", "bShop", BX - 20, BX + 20, -0.05, 0, -10, 14, "woodF");
PA("bFloorSeam", "bShop", "box", [40, 0.01, 0.04], Array.from({ length: 12 }, (_, i) => [BX, 0.003, -9 + i * 2]), "woodD");
BOX("bWall", "bShop", BX - 20, BX + 20, 0, 30, -10.4, -10, "tile");
PA("bTileL", "bShop", "box", [40, 0.03, 0.02], Array.from({ length: 14 }, (_, i) => [BX, 1 + i * 1.5, -9.98]), "plaster");
// 櫃台（木作＋檯面）、玻璃展示櫃與三層麵包、後方層架
BOX("bCnt", "bShop", BX - 12, BX + 12, 0, 8.5, -3, 3, "wood");
BOX("bCntTop", "bShop", BX - 12.3, BX + 12.3, 8.5, 8.9, -3.2, 3.3, "counter");
PA("bCntPanel", "bShop", "box", [3.6, 6.4, 0.06], Array.from({ length: 6 }, (_, i) => [BX - 10 + i * 4, 4.4, 3.03]), "woodD");
BOX("bCase", "bShop", BX - 11.5, BX + 1, 8.9, 13.2, -2.6, 2.6, "glassB");
PA("bCaseShelf", "bShop", "box", [12.4, 0.08, 5], [[BX - 5.25, 10.9, 0]], "glassB");
PA("bCaseFr", "bShop", "box", [0.12, 4.3, 0.12], [[BX - 11.45, 11.05, 2.55], [BX + 0.95, 11.05, 2.55], [BX - 11.45, 11.05, -2.55], [BX + 0.95, 11.05, -2.55]], "steel2");
const loaves = [];
for (let i = 0; i < 5; i++) loaves.push([BX - 10 + i * 2.3, 9.45, 0.6]);
for (let i = 0; i < 5; i++) loaves.push([BX - 9.3 + i * 2.3, 11.4, -0.4]);
PA("bLoaf", "bShop", "sphere", [0.9], loaves, "crust", { scale: [1.15, 0.55, 0.7] });
PA("bLoafCut", "bShop", "box", [0.12, 0.05, 0.9], loaves.flatMap(([x, y, z]) => [[x - 0.4, y + 0.47, z], [x, y + 0.5, z], [x + 0.4, y + 0.47, z]]), "crustD", { rot: [0, 30, 0] });
BOX("bShelf", "bShop", BX - 16, BX + 16, 14, 14.3, -9.9, -8.2, "wood");
PA("bShelfLoaf", "bShop", "sphere", [0.8], Array.from({ length: 10 }, (_, i) => [BX - 14 + i * 3.1, 14.75, -9.0]), "crust", { scale: [1.2, 0.6, 0.7] });
BOX("bShelf2", "bShop", BX - 16, BX + 16, 19, 19.3, -9.9, -8.2, "wood");
PA("bBasket", "bShop", "box", [2.6, 1.2, 1.5], Array.from({ length: 6 }, (_, i) => [BX - 13 + i * 5.2, 19.9, -9.0]), "woodD");
// 配方卡（立在檯面右側的木架上）：正面＝配方（標題列、麵包小圖、配料列）；背面＝筆電設計圖（藍底白線：外框、鍵盤區、觸控板、轉軸、尺寸線）
LAY("bCard", [7, 6, BX + 6.5, 12]);
const CW = 6.4, CH = 4.6, CXc = BX + 6.5, CYc = 12.0, CZ = 0.4;
BOX("bEasel", "bShop", CXc - 0.15, CXc + 0.15, 8.9, 9.6, CZ - 0.8, CZ - 0.5, "woodD");
PA("bEaselLeg", "bShop", "box", [0.14, 3.2, 0.14], [[CXc - 2.2, 10.4, CZ - 0.6], [CXc + 2.2, 10.4, CZ - 0.6]], "woodD", { rot: [-12, 0, 0] });
BOX("bEaselLip", "bShop", CXc - 3.4, CXc + 3.4, 9.55, 9.75, CZ - 0.25, CZ + 0.25, "woodD");
const CARD = [];
const cp = (o) => { CARD.push(P(o).id); };
cp({ id: "bCardP", layer: "bCard", shape: "box", size: [CW, CH, 0.05], pos: [CXc, CYc, CZ], mat: "cardP" });
// 正面（z＋）
cp({ id: "bCardT", layer: "bCard", shape: "box", size: [CW - 0.6, 0.55, 0.01], pos: [CXc, CYc + CH / 2 - 0.55, CZ + 0.03], mat: "cardInk" });
cp({ id: "bCardBr", layer: "bCard", shape: "sphere", size: [0.75], pos: [CXc - 1.7, CYc + 0.1, CZ + 0.1], mat: "crust", scale: [1.3, 0.75, 0.1] });
cp({ id: "bCardBrL", layer: "bCard", shape: "box", size: [0.08, 0.5, 0.02], pos: [0, 0, 0], at: [[CXc - 2.1, CYc + 0.15, CZ + 0.1], [CXc - 1.7, CYc + 0.18, CZ + 0.1], [CXc - 1.3, CYc + 0.15, CZ + 0.1]], mat: "crustD", rot: [0, 0, 30] });
cp({ id: "bCardLn", layer: "bCard", shape: "box", size: [2.6, 0.13, 0.01], pos: [0, 0, 0], at: [0.7, 0.25, -0.2, -0.65, -1.1].map((v) => [CXc + 1.3, CYc + v, CZ + 0.03]), mat: "cardInk" });
cp({ id: "bCardDot", layer: "bCard", shape: "cyl", size: [0.09, 0.01], pos: [0, 0, 0], at: [0.7, 0.25, -0.2, -0.65, -1.1].map((v) => [CXc - 0.2, CYc + v, CZ + 0.03]), mat: "cardInk" });
cp({ id: "bCardLn2", layer: "bCard", shape: "box", size: [2.4, 0.1, 0.01], pos: [CXc - 1.7, CYc - 1.4, CZ + 0.03], mat: "cardInk" });
// 背面（z−）：藍圖紙
const ZB = CZ - 0.035;
cp({ id: "bBpBg", layer: "bCard", shape: "box", size: [CW - 0.2, CH - 0.2, 0.01], pos: [CXc, CYc, ZB], mat: "bp2" });
const bline = (k, xa, xb, ya, yb, t = 0.05) => cp({ id: `bBpL${k}`, layer: "bCard", shape: "box", size: [R2(Math.max(t, Math.abs(xb - xa))), R2(Math.max(t, Math.abs(yb - ya))), 0.01], pos: [R2(CXc - (xa + xb) / 2), R2(CYc + (ya + yb) / 2), R2(ZB - 0.008)], mat: "bpW" });
// 背面朝 −z，翻面後左右相反：x 用負號（翻過來看是正的）
let bl = 0;
const brect = (xa, xb, ya, yb, t) => { bline(bl++, xa, xb, ya, ya, t); bline(bl++, xa, xb, yb, yb, t); bline(bl++, xa, xa, ya, yb, t); bline(bl++, xb, xb, ya, yb, t); };
brect(-2.4, 2.4, -1.6, 0.2, 0.06);   // 底座外框
brect(-2.1, 2.1, -0.6, 0.05, 0.035); // 鍵盤區
brect(-0.7, 0.7, -1.45, -0.75, 0.035); // 觸控板
brect(-2.2, 2.2, 0.35, 1.9, 0.06);   // 上蓋外框
brect(-1.9, 1.9, 0.55, 1.7, 0.035);  // 螢幕
bline(bl++, -2.4, 2.4, -1.95, -1.95, 0.03); bline(bl++, -2.4, -2.4, -2.05, -1.85, 0.03); bline(bl++, 2.4, 2.4, -2.05, -1.85, 0.03);   // 尺寸線
for (let i = 0; i < 6; i++) bline(bl++, -1.9 + i * 0.76, -1.9 + i * 0.76, -0.6, 0.05, 0.02);   // 鍵盤格
actions.bFlip = { type: "rotate", _說明: "配方卡繞直立中軸翻面（緩起緩停），翻成筆電設計圖後停住", parts: CARD, axis: [0, 1, 0], angle: 180, hold: true, pivots: Object.fromEntries(CARD.map((id) => [id, [CXc, CYc, CZ]])) };
info.B_CARD = [CXc, CYc, CZ];

// ═════ 站 T：成衣（x 120）═════
const TX = 120;
LAY("tShop", [40, 20, TX, 8], true);
BOX("tFloor", "tShop", TX - 22, TX + 22, -0.05, 0, -12, 14, "epoxy");
BOX("tWall", "tShop", TX - 22, TX + 22, 0, 30, -12.4, -12, "plaster");
// 裁布台：檯面、桌腳、下層布捲
LAY("tTable", [20, 8, TX - 8, 4], true);
const TT = 7.5, TX0 = TX - 18, TX1 = TX + 1;
BOX("tTop", "tTable", TX0, TX1, TT - 0.35, TT, -4, 4, "tableT");
PA("tTLeg", "tTable", "box", [0.4, TT - 0.35, 0.4], [[TX0 + 0.5, (TT - 0.35) / 2, -3.5], [TX1 - 0.5, (TT - 0.35) / 2, -3.5], [TX0 + 0.5, (TT - 0.35) / 2, 3.5], [TX1 - 0.5, (TT - 0.35) / 2, 3.5], [(TX0 + TX1) / 2, (TT - 0.35) / 2, 3.5], [(TX0 + TX1) / 2, (TT - 0.35) / 2, -3.5]], "steel");
BOX("tShelf", "tTable", TX0 + 0.5, TX1 - 0.5, 1.5, 1.7, -3.5, 3.5, "steel2");
PA("tRoll", "tTable", "cyl", [0.7, 6.5], [[TX0 + 3, 2.4, 0], [TX0 + 5, 2.4, 0], [TX0 + 7, 2.4, 0]], "fabA", { rot: [0, 0, 0] });
PA("tRollC", "tTable", "tube", [0.72, 0.25, 6.55], [[TX0 + 3, 2.4, 0], [TX0 + 5, 2.4, 0], [TX0 + 7, 2.4, 0]], "fabB");
// 布疊：30 層（每層 0.018 厚、層間細縫看得出層數），左右兩段：左段不動、右段（切線 x＝TCUT 以右）裁完往右分開
const NPLY = 30, PLY = 0.03, TCUT = TX - 8;
LAY("tStack", [8, 1, TX - 12, TT + 0.3]); LAY("tPiece", [8, 1, TX - 4, TT + 0.3]);
const plies = (lay, xa, xb, k) => PA(`tPly${k}`, lay, "box", [xb - xa, PLY * 0.8, 6.2], Array.from({ length: NPLY }, (_, i) => [(xa + xb) / 2, TT + PLY * (i + 0.5), 0]), i2mat(k));
function i2mat(k) { return "fabA"; }
plies("tStack", TX - 16.5, TCUT, 0);
PA("tPlyAlt0", "tStack", "box", [TCUT - 0.02 - (TX - 16.5), PLY * 0.25, 6.22], Array.from({ length: NPLY / 2 }, (_, i) => [(TX - 16.5 + TCUT) / 2, TT + PLY * (i * 2 + 1), 0]), "fabB");
plies("tPiece", TCUT, TX - 0.5, 1);
PA("tPlyAlt1", "tPiece", "box", [TX - 0.5 - TCUT, PLY * 0.25, 6.22], Array.from({ length: NPLY / 2 }, (_, i) => [(TX - 0.5 + TCUT) / 2, TT + PLY * (i * 2 + 1), 0]), "fabB");
const SY = R2(TT + NPLY * PLY + 0.01);
// 紙樣（白紙＋墨線：襯衫前片、袖子、領子輪廓）
BOX("tPat", "tStack", TX - 16.5, TCUT - 0.02, SY, SY + 0.012, -3.1, 3.1, "pat");
BOX("tPatR", "tPiece", TCUT + 0.02, TX - 0.5, SY, SY + 0.012, -3.1, 3.1, "pat");
// 紙樣：襯衫前片（領口、肩斜、袖籠、下擺）與袖片輪廓（墨線）＋縫份劃粉虛線；左右兩組（切線兩側）
const POLYL = (id, lay, pts, y, t, mat) => { pts.forEach(([x0, z0], i) => { const [x1, z1] = pts[(i + 1) % pts.length], L = Math.hypot(x1 - x0, z1 - z0);
  P({ id: `${id}${i}`, layer: lay, shape: "box", size: [R2(L + t), t, t], rot: [0, R2(Math.atan2(-(z1 - z0), x1 - x0) / D2R), 0], pos: [R2((x0 + x1) / 2), y, R2((z0 + z1) / 2)], mat }); }); };
const DASHL = (id, lay, pts, y, mat) => { const at = []; pts.forEach(([x0, z0], i) => { const [x1, z1] = pts[(i + 1) % pts.length], L = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(L / 0.4);
  for (let k = 0; k < n; k++) at.push([R2(x0 + ((x1 - x0) * (k + 0.5)) / n), y, R2(z0 + ((z1 - z0) * (k + 0.5)) / n)]); }); P({ id, layer: lay, shape: "box", size: [0.12, 0.012, 0.12], pos: [0, 0, 0], at, mat }); };
const BODY = [[-2.0, -2.4], [-0.6, -2.6], [0, -2.15], [0.6, -2.6], [2.0, -2.4], [2.1, -1.5], [1.7, -1.0], [1.7, 2.5], [0.8, 2.65], [-0.8, 2.65], [-1.7, 2.5], [-1.7, -1.0], [-2.1, -1.5]];
const SLV = [[-1.4, -1.2], [-0.5, -1.5], [0.5, -1.5], [1.4, -1.2], [1.0, 1.9], [-1.0, 1.9]];
const shp = (pts, cx, k = 1) => pts.map(([u, v]) => [R2(cx + u * k), R2(v * k)]);
for (const [lay, bx, sx, j] of [["tStack", TX - 14.0, TX - 10.2, 0], ["tPiece", TX - 5.0, TX - 2.0, 1]]) {
  POLYL(`tPatB${j}`, lay, shp(BODY, bx), SY + 0.02, 0.06, "ink"); POLYL(`tPatS${j}`, lay, shp(SLV, sx), SY + 0.02, 0.06, "ink");
  DASHL(`tPatBd${j}`, lay, shp(BODY, bx, 0.88), SY + 0.022, "markC" in palette ? "mark" : "ink"); DASHL(`tPatSd${j}`, lay, shp(SLV, sx, 0.86), SY + 0.022, "mark");
}
PA("tPatCut", "tStack", "box", [0.04, 0.012, 6.2], [[TCUT - 0.06, SY + 0.02, 0]], "ink");
PA("tWeight", "tStack", "box", [0.8, 0.5, 0.5], [[TX - 15.2, SY + 0.26, -3.4], [TX - 15.2, SY + 0.26, 3.4]], "dark");
// 直刀裁布機（在切線正上方；落下前在高處）：底座滑板、直立柱、刀片、刀片護罩、馬達、把手、磨刀器
LAY("tKnife", [3, 7, TCUT, TT + 3]);
const KY = TT + 0.06;   // 機構 r1：直刀裁布機從頭到尾站在桌面上（底座滑板貼桌面、在布疊後緣外），念到「一次裁」沿切線往前推過整疊布
const KZ = -3.6;
BOX("tKBase", "tKnife", TCUT - 0.45, TCUT + 0.45, TT, KY, KZ - 0.35, KZ + 0.35, "steel2");
BOX("tKBaseTip", "tKnife", TCUT - 0.25, TCUT + 0.25, TT, KY, KZ + 0.35, KZ + 0.6, "steel2");
PA("tKRoller", "tKnife", "cyl", [0.06, 0.7], [[TCUT, TT + 0.06, KZ - 0.2], [TCUT, TT + 0.06, KZ + 0.2]], "dark", { rot: HX });
BOX("tKCol", "tKnife", TCUT - 0.1, TCUT + 0.1, KY, KY + 2.6, KZ - 0.35, KZ - 0.15, "steel");
BOX("tKBlade", "tKnife", TCUT - 0.02, TCUT + 0.02, KY, KY + 2.2, KZ - 0.15, KZ + 0.35, "knife");
BOX("tKGuard", "tKnife", TCUT - 0.15, TCUT + 0.15, KY + 1.3, KY + 2.3, KZ - 0.2, KZ + 0.45, "glassB");
P({ id: "tKMotor", layer: "tKnife", shape: "cyl", size: [0.55, 1.4], rot: V, pos: [TCUT, R2(KY + 3.3), KZ - 0.25], mat: "motor" });
P({ id: "tKMotorCap", layer: "tKnife", shape: "sphere", size: [0.55], pos: [TCUT, R2(KY + 4.0), KZ - 0.25], mat: "motor", scale: [1, 0.4, 1] });
BOX("tKHandle", "tKnife", TCUT - 0.1, TCUT + 0.1, KY + 2.9, KY + 3.1, KZ - 1.6, KZ - 0.8, "rubber");
BOX("tKHandleA", "tKnife", TCUT - 0.06, TCUT + 0.06, KY + 2.6, KY + 3.0, KZ - 0.85, KZ - 0.75, "steel");
BOX("tKSharp", "tKnife", TCUT - 0.2, TCUT + 0.2, KY + 2.3, KY + 2.6, KZ - 0.3, KZ + 0.4, "dark");
PA("tKVent", "tKnife", "box", [0.04, 0.6, 0.02], Array.from({ length: 5 }, (_, i) => [TCUT - 0.3 + i * 0.15, KY + 3.3, KZ + 0.31]), "pocket");
P({ id: "tKCord", layer: "tKnife", shape: "cyl", size: [0.06, 1.6], pos: [TCUT, R2(KY + 3.6), R2(KZ - 1.1)], mat: "rubber" });
info.T_KNIFE_DZ = 7.4;
// 成衣架：兩支立柱＋橫桿＋底座腳輪；6 件同尺寸襯衫面朝前掛（衣架鉤、肩桿、衣身、袖、領、釦子、口袋、尺寸吊牌）
const RX0 = TX + 4, RX1 = TX + 24, RYr = 17;
LAY("tRail", [18, 18, TX + 12, 9]);
PA("tRailPost", "tRail", "box", [0.25, RYr, 0.25], [[RX0, RYr / 2, 0], [RX1, RYr / 2, 0]], "steel2");
P({ id: "tRailBar", layer: "tRail", shape: "cyl", size: [0.13, RX1 - RX0 + 0.6], rot: HX, pos: [(RX0 + RX1) / 2, RYr, 0], mat: "chrome" });
PA("tRailFoot", "tRail", "box", [0.25, 0.25, 4.2], [[RX0, 0.5, 0], [RX1, 0.5, 0]], "steel2");
PA("tRailWh", "tRail", "cyl", [0.25, 0.18], [[RX0, 0.25, -1.9], [RX0, 0.25, 1.9], [RX1, 0.25, -1.9], [RX1, 0.25, 1.9]], "rubber", { rot: HX });
const SHX = [RX0 + 2.2, RX0 + 7.4, RX0 + 12.6, RX0 + 17.8];   // 機構 r1：四件、間距 5.2（連袖寬 4.6，不互相穿插）
const SHIRT = (id, lay, x, z) => {
  const ids = [];
  const q = (o) => ids.push(P(o).id);
  q({ id: `${id}Hook`, layer: lay, shape: "tube", size: [0.3, 0.24, 0.05], pos: [x, RYr + 0.05, z], mat: "chrome" });
  q({ id: `${id}Hg`, layer: lay, shape: "box", size: [1.6, 0.16, 0.12], pos: [R2(x - 0.72), RYr - 0.75, z], rot: [0, 0, 18], mat: "hang" });
  q({ id: `${id}Hg2`, layer: lay, shape: "box", size: [1.6, 0.16, 0.12], pos: [R2(x + 0.72), RYr - 0.75, z], rot: [0, 0, -18], mat: "hang" });
  q({ id: `${id}HgN`, layer: lay, shape: "cyl", size: [0.05, 0.5], rot: V, pos: [x, RYr - 0.25, z], mat: "chrome" });
  q({ id: `${id}Body`, layer: lay, shape: "box", size: [3.2, 5.6, 0.32], pos: [x, RYr - 3.5, z], mat: "shirt" });
  for (const sg of [-1, 1]) {   // 袖子：肩頭接衣身、往下微外張、袖口收窄；肩線斜
    q({ id: `${id}Slv${sg > 0 ? "R" : "L"}`, layer: lay, shape: "box", size: [0.85, 4.4, 0.3], pos: [R2(x + sg * 1.95), RYr - 3.05, z], rot: [0, 0, sg * 8], mat: "shirt" });
    q({ id: `${id}Cuff${sg > 0 ? "R" : "L"}`, layer: lay, shape: "box", size: [0.8, 0.35, 0.34], pos: [R2(x + sg * 2.24), RYr - 5.2, z], rot: [0, 0, sg * 8], mat: "shirtS" });
    q({ id: `${id}Yoke${sg > 0 ? "R" : "L"}`, layer: lay, shape: "box", size: [1.9, 0.3, 0.34], pos: [R2(x + sg * 1.25), RYr - 0.95, z], rot: [0, 0, -sg * 14], mat: "shirt" });
  }
  q({ id: `${id}Hem`, layer: lay, shape: "box", size: [3.0, 0.12, 0.34], pos: [x, RYr - 6.25, z], mat: "shirtS" });
  q({ id: `${id}Col`, layer: lay, shape: "box", size: [1.3, 0.4, 0.38], pos: [x, RYr - 0.85, R2(z + 0.02)], mat: "shirtS" });
  q({ id: `${id}Plk`, layer: lay, shape: "box", size: [0.3, 5.2, 0.02], pos: [x, RYr - 3.6, R2(z + 0.17)], mat: "shirtS" });
  q({ id: `${id}Btn`, layer: lay, shape: "cyl", size: [0.07, 0.03], pos: [0, 0, 0], at: Array.from({ length: 6 }, (_, i) => [x, RYr - 1.4 - i * 0.85, z + 0.19]), mat: "seam" });
  q({ id: `${id}Pkt`, layer: lay, shape: "box", size: [0.8, 0.85, 0.02], pos: [R2(x - 0.85), RYr - 2.3, R2(z + 0.17)], mat: "shirtS" });
  q({ id: `${id}Tag`, layer: lay, shape: "box", size: [0.35, 0.5, 0.02], pos: [R2(x + 0.25), RYr - 0.25, R2(z + 0.1)], mat: "tag" });
  return ids;
};
const SH_IDS = [];
LAY("tPick", [4, 7, SHX[2], RYr - 3]);
SHX.forEach((x, i) => SH_IDS.push(SHIRT(`tSh${i}`, i === 2 ? "tPick" : "tRail", R2(x), 0)));
// 物理 r1：取衣叉（長桿＋Ｙ形叉頭）勾住中間那件的衣架鉤，從右前方畫面外伸進來——取走一件的施力物（不畫人）
LAY("tFork", [2, 10, SHX[2] + 3, RYr - 4], true);
{ const hx = SHX[2], hy = RYr + 0.15, ex = hx + 14, ey = RYr - 18, ez = 16, L = Math.hypot(ex - hx, ey - hy, ez), cx = (hx + ex) / 2, cy = (hy + ey) / 2, cz = ez / 2;
  P({ id: "tForkPole", layer: "tFork", shape: "cyl", size: [0.07, R2(L)], pos: [R2(cx), R2(cy), R2(cz)], rot: [R2(Math.asin(-(ey - hy) / L) / D2R), R2(Math.atan2(ex - hx, ez) / D2R), 0], mat: "steel2" });
  PA("tForkY", "tFork", "box", [0.06, 0.4, 0.06], [[hx - 0.12, hy + 0.12, 0.1], [hx + 0.12, hy + 0.12, 0.1]], "steel2", { rot: [0, 0, 0] }); }
actions.tSway = { type: "rotate", _說明: "取走一件往前拉時，旁邊衣架被帶到：先往鏡頭擺、阻尼衰減", parts: [...SH_IDS[1], ...SH_IDS[3]], axis: [1, 0, 0], angle: -10, damp: { f: 1.1, tau: 0.7 },
  pivots: Object.fromEntries([...SH_IDS[1].map((id) => [id, [SHX[1], RYr, 0]]), ...SH_IDS[3].map((id) => [id, [SHX[3], RYr, 0]])]) };
info.T = { TCUT, KY, SY, SHX, RYr };

// ═════ 站 S：訂製西裝（x 180）═════
const SX = 180;
LAY("sShop", [30, 24, SX, 10], true);
BOX("sFloor", "sShop", SX - 18, SX + 18, -0.05, 0, -10, 14, "woodF");
PA("sFloorSeam", "sShop", "box", [36, 0.01, 0.04], Array.from({ length: 12 }, (_, i) => [SX, 0.003, -9 + i * 2]), "woodD");
BOX("sWall", "sShop", SX - 18, SX + 18, 0, 30, -10.4, -10, "wall");
BOX("sMirror", "sShop", SX + 6, SX + 12, 2, 20, -9.95, -9.9, "glassB");
PA("sMirrorFr", "sShop", "box", [0.3, 18.4, 0.1], [[SX + 5.9, 11, -9.85], [SX + 12.1, 11, -9.85]], "woodD");
// 布料層架（背景）
BOX("sRack", "sShop", SX - 16, SX - 6, 0, 18, -9.9, -8, "wood");
PA("sRackBolt", "sShop", "box", [1.8, 1.2, 1.6], Array.from({ length: 12 }, (_, i) => [SX - 14.6 + (i % 4) * 2.4, 2 + Math.floor(i / 4) * 5.4, -8.9]), "suit");
PA("sRackBolt2", "sShop", "box", [1.8, 1.2, 1.6], Array.from({ length: 8 }, (_, i) => [SX - 14.6 + (i % 4) * 2.4, 3.3 + Math.floor(i / 4) * 5.4, -8.9]), "suitL");
// 人台（無頭）：三腳底座＋腳輪、立柱、伸縮夾、軀幹（上大下小）、肩、頸蓋
LAY("sForm", [6, 9, SX, 14]); LAY("sStand", [7, 10, SX, 5], true);   // 人台軀幹（主素材）／立柱與三腳底座（背景）
const FY = 13.4;
[90, 210, 330].forEach((a, i) => { const [dx, dz] = pol(a, 1.5); P({ id: `sFLeg${i}`, layer: "sStand", shape: "box", size: [3.2, 0.25, 0.4], pos: [R2(SX + dx), 0.45, R2(dz)], rot: [0, -a, 0], mat: "formD" }); });
PA("sFCast", "sStand", "sphere", [0.25], [90, 210, 330].map((a) => { const [dx, dz] = pol(a, 3.1); return [SX + dx, 0.25, dz]; }), "rubber");
VC("sFPole", "sStand", 0.2, 0.5, FY - 3.4, "formD", { x: SX, z: 0 });
VC("sFClamp", "sStand", 0.32, 5.2, 5.8, "chrome", { x: SX, z: 0 });
// 機構 r1／美術 r1：人台改成胸寬、腰收、臀略寬的軀幹（三段橢球疊成），西裝照同一身形放大一圈
const TOR = [[FY + 0.5, 2.15, 2.6, 1.2], [FY - 1.1, 1.85, 1.55, 1.1], [FY - 2.7, 2.0, 1.2, 1.2]];   // 機構 r2：胸段高而扁   // [中心 y, 半寬, 半高, 半深]
TOR.slice(0, 2).forEach(([y, w, h, d], i) => P({ id: `sFTorso${i}`, layer: "sForm", shape: "sphere", size: [1], pos: [SX, R2(y), 0], mat: "form", scale: [w * 0.94, h, d * 0.94] }));
P({ id: "sFNeck", layer: "sForm", shape: "cyl", size: [0.55, 1.2], rot: V, pos: [SX, R2(FY + 3.3), 0], mat: "form" });
P({ id: "sFCap", layer: "sForm", shape: "cyl", size: [0.62, 0.12], rot: V, pos: [SX, R2(FY + 3.95), 0], mat: "formD" });
P({ id: "sFKnob", layer: "sForm", shape: "sphere", size: [0.18], pos: [SX, R2(FY + 4.1), 0], mat: "chrome" });
// 西裝（基本版型、未完成）：衣身三段、左右斜肩、上粗下細的袖子、翻領夾住襯衫 V 區（領尖、領帶）、兩顆釦、胸袋、腰袋、公主線縫線、劃粉記號、珠針、袖口疏縫
LAY("sSuit", [8, 12, SX, FY]);
const JT = TOR.map(([y, w, h, d]) => [y, w + 0.18, h + 0.12, d + 0.18]).slice(0, 2);
JT.forEach(([y, w, h, d], i) => P({ id: `sJBody${i}`, layer: "sSuit", shape: "sphere", size: [1], pos: [SX, R2(y), 0.02], mat: "suit", scale: [w, h, d] }));
// 下襬：腰線往下微微外擴的斜筒（橢圓截面），不是圓球（美術 r2 自查：原本像雪人）
P({ id: "sJSkirt", layer: "sSuit", shape: "cone", size: [2.2, 2.03, 2.5], rot: [90, 0, 0], scale: [1, 0.62, 1], pos: [SX, R2(FY - 2.6), 0.02], mat: "suit" });   // 下襬近直筒到臀部（只微外擴）
P({ id: "sJHem", layer: "sSuit", shape: "tube", size: [2.22, 2.1, 0.1], rot: [90, 0, 0], scale: [1, 0.62, 1], pos: [SX, R2(FY - 3.82), 0.02], mat: "suitL" });
PA("sJCut", "sSuit", "box", [0.05, 1.3, 0.03], [[SX - 0.3, FY - 3.2, 1.38], [SX + 0.3, FY - 3.2, 1.38]], "seam", { rot: [0, 0, 0] });   // 前襟下方斜開（兩條開衩線）
const JZ = (x, y) => Math.max(...JT.map(([cy, w, h, d]) => { const u = (x - SX) / w, v = (y - cy) / h, q = 1 - u * u - v * v; return q > 0 ? d * Math.sqrt(q) + 0.02 : -9; })) + 0.02;
for (const sg of [-1, 1]) {
  P({ id: `sJShoulder${sg > 0 ? "R" : "L"}`, layer: "sSuit", shape: "box", size: [2.4, 0.35, 1.5], pos: [R2(SX + sg * 1.3), R2(FY + 2.62), 0], rot: [0, 0, -sg * 12], mat: "suit", bevel: 0.15 });   // 機構 r2：薄墊肩、埋進衣身
  const tx = SX + sg * 2.5, ty = FY + 2.3, dx = sg * Math.sin(6 * D2R), dy = -Math.cos(6 * D2R);
  P({ id: `sJSleeve${sg > 0 ? "R" : "L"}`, layer: "sSuit", shape: "cone", size: [0.52, 0.72, 5.2], rot: [90, 0, sg * 6], pos: [R2(tx + dx * 2.6), R2(ty + dy * 2.6), 0], mat: "suit" });
  P({ id: `sJSlvCap${sg > 0 ? "R" : "L"}`, layer: "sSuit", shape: "sphere", size: [0.6], pos: [R2(tx), R2(ty), 0], mat: "suit" });
  P({ id: `sJCuff${sg > 0 ? "R" : "L"}`, layer: "sSuit", shape: "tube", size: [0.56, 0.42, 0.22], rot: [90, 0, sg * 6], pos: [R2(tx + dx * 5.2), R2(ty + dy * 5.2), 0], mat: "thread" });
  PA(`sJBaste${sg > 0 ? "R" : "L"}`, "sSuit", "box", [0.14, 0.04, 0.03], [-0.3, 0, 0.3].map((o) => [R2(tx + dx * 4.9 + o), R2(ty + dy * 4.9), 0.56]), "thread");   // 袖口未縫邊：疏縫線
  P({ id: `sJLap${sg > 0 ? "R" : "L"}`, layer: "sSuit", shape: "box", size: [0.68, 3.0, 0.08], pos: [R2(SX + sg * 0.62), R2(FY + 1.25), R2(JZ(SX + sg * 0.62, FY + 1.25) + 0.02)], rot: [-22, 0, sg * 18], mat: "suitL" });
  P({ id: `sJCollar${sg > 0 ? "R" : "L"}`, layer: "sSuit", shape: "box", size: [0.3, 0.5, 0.05], pos: [R2(SX + sg * 0.22), R2(FY + 2.55), R2(JZ(SX + sg * 0.22, FY + 2.55) - 0.02)], rot: [-30, 0, sg * 35], mat: "shirt" });
}
P({ id: "sJShirt", layer: "sSuit", shape: "box", size: [0.9, 2.2, 0.04], pos: [SX, R2(FY + 1.55), R2(JZ(SX, FY + 1.55) - 0.06)], mat: "shirt", rot: [-26, 0, 0] });
P({ id: "sJTie", layer: "sSuit", shape: "box", size: [0.2, 1.8, 0.04], pos: [SX, R2(FY + 1.45), R2(JZ(SX, FY + 1.45) - 0.03)], mat: "seam", rot: [-26, 0, 0] });
PA("sJBtn", "sSuit", "cyl", [0.15, 0.08], [[SX, FY - 0.6], [SX, FY - 1.6]].map(([x, y]) => [x, y, R2(JZ(x, y))]), "dark");
PA("sJFront", "sSuit", "box", [0.03, 3.0, 0.02], [[SX + 0.12, FY - 1.5]].map(([x, y]) => [x, y, R2(JZ(x, y))]), "seam");
PA("sJPkt", "sSuit", "box", [1.1, 0.3, 0.06], [[SX - 1.25, FY - 2.3], [SX + 1.25, FY - 2.3]].map(([x, y]) => [x, y, R2(JZ(x, y))]), "suitL");
P({ id: "sJBreast", layer: "sSuit", shape: "box", size: [0.75, 0.12, 0.06], pos: [R2(SX - 1.2), R2(FY + 0.6), R2(JZ(SX - 1.2, FY + 0.6))], mat: "suitL" });
PA("sJSeam", "sSuit", "box", [0.04, 1.6, 0.02], [[SX - 1.0, FY - 1.1], [SX + 1.0, FY - 1.1]].map(([x, y]) => [x, y, R2(JZ(x, y))]), "thread");
const CHK = [[SX - 1.4, FY - 0.1], [SX - 1.4, FY - 0.35], [SX + 1.4, FY - 1.3], [SX + 1.4, FY - 1.55], [SX - 0.6, FY - 3.2]];
PA("sJChalk", "sSuit", "box", [0.5, 0.06, 0.02], CHK.map(([x, y]) => [x, y, R2(JZ(x, y) + 0.01)]), "chalk");
PA("sJChalkX", "sSuit", "box", [0.06, 0.45, 0.02], [[SX + 1.4, FY - 1.42], [SX - 1.4, FY - 0.22]].map(([x, y]) => [x, y, R2(JZ(x, y) + 0.01)]), "chalk");
PA("sJPin", "sSuit", "sphere", [0.09], [[SX - 2.3, FY + 2.6, 0.6], [SX - 1.9, FY + 2.8, 0.2], [SX + 2.1, FY + 2.65, 0.5], [SX + 2.6, FY + 2.0, 0.75]], "pin2");
// 捲尺（寬 0.4、黃底黑刻度）：念到「照身材」從上方落到兩肩，沿斜肩搭著、右端垂到胸前；隨後第二條沿右袖量袖長；尺盒放在右邊工作桌上
LAY("sTape", [7, 4, SX, FY + 2]); LAY("sTape2", [1, 6, SX + 2.8, FY]);
const TPY = (x) => FY + 2.62 + 0.2 - Math.abs(x - SX) * Math.tan(12 * D2R) + (Math.abs(x - SX) < 0.6 ? 0.1 : 0);
for (const sg of [-1, 1]) {
  P({ id: `sTapeS${sg > 0 ? "R" : "L"}`, layer: "sTape", shape: "box", size: [2.6, 0.04, 0.4], pos: [R2(SX + sg * 1.4), R2(TPY(SX + sg * 1.4) + 0.02), 0.55], rot: [0, 0, -sg * 12], mat: "tape" });
  PA(`sTapeTk${sg > 0 ? "R" : "L"}`, "sTape", "box", [0.035, 0.05, 0.16], Array.from({ length: 12 }, (_, i) => { const x = SX + sg * (0.3 + i * 0.2); return [R2(x), R2(TPY(x) + 0.05), R2(0.42 + (i % 5 ? 0 : 0.05))]; }), "dark");
}
P({ id: "sTapeHang", layer: "sTape", shape: "box", size: [0.4, 2.6, 0.04], pos: [R2(SX - 2.55), R2(FY + 1.1), R2(JZ(SX - 2.0, FY + 1.1) + 0.25)], mat: "tape" });
PA("sTapeHangTk", "sTape", "box", [0.16, 0.035, 0.05], Array.from({ length: 12 }, (_, i) => [R2(SX - 2.62 + (i % 5 ? 0 : 0.05)), R2(FY + 2.2 - i * 0.2), R2(JZ(SX - 2.0, FY + 1.1) + 0.28)]), "dark");
BOX("sTapeEnd", "sTape", SX - 2.75, SX - 2.35, FY - 0.25, FY - 0.15, JZ(SX - 2.0, FY + 1.1) + 0.2, JZ(SX - 2.0, FY + 1.1) + 0.35, "chrome");
{ const tx = SX + 2.5, ty = FY + 2.3, dx = Math.sin(6 * D2R), dy = -Math.cos(6 * D2R);
  P({ id: "sTape2S", layer: "sTape2", shape: "box", size: [0.4, 5.0, 0.04], pos: [R2(tx + dx * 2.6), R2(ty + dy * 2.6), 0.78], rot: [0, 0, 6], mat: "tape" });
  PA("sTape2Tk", "sTape2", "box", [0.16, 0.035, 0.05], Array.from({ length: 24 }, (_, i) => { const t = 0.2 + i * 0.2; return [R2(tx + dx * t - 0.1), R2(ty + dy * t), 0.81]; }), "dark", { rot: [0, 0, 6] }); }
actions.sTapeHi = { type: "pulse", _說明: "念到「照身材」捲尺亮起（量肩寬）", parts: parts.filter((q) => q.layer === "sTape").map((q) => q.id), color: "tapeC", glow: 1.0, freq: 0.01, halo: 0.4, steady: true };
actions.sTape2Hi = { type: "pulse", _說明: "接著量袖長", parts: parts.filter((q) => q.layer === "sTape2").map((q) => q.id), color: "tapeC", glow: 1.0, freq: 0.01, halo: 0.4, steady: true };
// 工作桌（右）：剪刀、粉餅、針插（細節）
LAY("sDesk", [8, 8, SX + 9, 4], true);
BOX("sDeskT", "sDesk", SX + 5, SX + 13, 7, 7.4, -3, 3, "wood");
PA("sDeskL", "sDesk", "box", [0.35, 7, 0.35], [[SX + 5.4, 3.5, -2.6], [SX + 12.6, 3.5, -2.6], [SX + 5.4, 3.5, 2.6], [SX + 12.6, 3.5, 2.6]], "woodD");
PA("sScis", "sDesk", "box", [2.0, 0.08, 0.18], [[SX + 8, 7.45, 0.6]], "chrome", { rot: [0, 18, 0] });
PA("sScisH", "sDesk", "tube", [0.32, 0.2, 0.08], [[SX + 6.9, 7.46, 0.9], [SX + 6.9, 7.46, 0.3]], "jack", { rot: V });
PA("sChalkB", "sDesk", "box", [0.8, 0.12, 0.8], [[SX + 10.5, 7.46, -0.8]], "chalk", { rot: [0, 45, 0] });
P({ id: "sTapeCase", layer: "sDesk", shape: "cyl", size: [0.45, 0.3], rot: V, pos: [SX + 8, 7.55, 1.6], mat: "jack" });
P({ id: "sPinC", layer: "sDesk", shape: "sphere", size: [0.55], pos: [SX + 11.6, 7.65, 1.2], mat: "pin2", scale: [1, 0.6, 1] });
PA("sPinS", "sDesk", "cyl", [0.02, 0.5], [[SX + 11.5, 8.0, 1.2], [SX + 11.7, 8.0, 1.1], [SX + 11.6, 8.0, 1.4]], "chrome", { rot: V });
PA("sSuitFab", "sDesk", "box", [3.2, 0.12, 2.2], [[SX + 9.5, 7.47, -1.6], [SX + 9.6, 7.59, -1.5]], "suit");
info.S = { FY };

// ═════ 站 G：參考設計藍圖（x 240）═════
const GX = 240, GT = 8.0;
LAY("gRoom", [30, 20, GX, 8], true);
BOX("gFloor", "gRoom", GX - 18, GX + 18, -0.05, 0, -10, 14, "epoxy");
BOX("gWall", "gRoom", GX - 18, GX + 18, 0, 30, -10.4, -10, "wall");
PA("gShelf", "gRoom", "box", [10, 0.2, 1.6], [[GX - 10, 16, -9.2], [GX + 10, 16, -9.2]], "steel2");
PA("gTube", "gRoom", "cyl", [0.35, 1.5], Array.from({ length: 6 }, (_, i) => [GX - 13 + i * 1.1, 16.45, -9.0]), "bp2", { rot: HX });
LAY("gTable", [18, 9, GX, 4], true);
BOX("gTop", "gTable", GX - 9, GX + 9, GT - 0.3, GT, -5, 5, "board");
PA("gLeg", "gTable", "box", [0.35, GT - 0.3, 0.35], [[GX - 8.5, (GT - 0.3) / 2, -4.5], [GX + 8.5, (GT - 0.3) / 2, -4.5], [GX - 8.5, (GT - 0.3) / 2, 4.5], [GX + 8.5, (GT - 0.3) / 2, 4.5]], "steel");
PA("gRuler", "gTable", "box", [0.25, 0.06, 9], [[GX + 7.8, GT + 0.04, 0]], "steel2");
PA("gPencil", "gTable", "cyl", [0.06, 1.6], [[GX + 7.0, GT + 0.06, 2.8]], "tag", { rot: [0, 30, 0] });
// 藍圖紙（平放在桌上）：外框、托盤外形、晶片位置框（兩大一小）、記憶體位置、接口（前方一排、後方兩個快接頭）、尺寸線、模組分區虛線
LAY("gSheet", [14, 1, GX, GT]);
const GY = GT + 0.02, SHW = 14, SHD = 8.4, SZ0 = -4.2;   // 紙的後緣在 z −4.2（翻下時的轉軸）
const GS = [];
let GLAY = "gSheet";
const gp = (o) => { GS.push(P({ ...o, layer: o.id === "gPaper" ? "gSheet" : GLAY }).id); };
for (let k = 0; k < 4; k++) LAY(`gDraw${k}`, [12, 1, GX, GT]);   // 美術 r1：念到「先畫好」白線分四批畫出來（外框→晶片位置→記憶體與接口→尺寸線與分區）
gp({ id: "gPaper", layer: "gSheet", shape: "box", size: [SHW, 0.02, SHD], pos: [GX, GY, R2(SZ0 + SHD / 2)], mat: "bp2" });
let gl = 0;
const gline = (xa, xb, za, zb, t = 0.06, mat = "bpW") => gp({ id: `gL${gl++}`, layer: "gSheet", shape: "box", size: [R2(Math.max(t, Math.abs(xb - xa))), 0.01, R2(Math.max(t, Math.abs(zb - za)))], pos: [R2(GX + (xa + xb) / 2), R2(GY + 0.016), R2((za + zb) / 2)], mat });
const grect = (xa, xb, za, zb, t = 0.06, mat = "bpW") => { gline(xa, xb, za, za, t, mat); gline(xa, xb, zb, zb, t, mat); gline(xa, xa, za, zb, t, mat); gline(xb, xb, za, zb, t, mat); };
GLAY = "gDraw0"; grect(-6.6, 6.6, -3.9, 3.9, 0.05);           // 圖框
grect(-5.2, 5.2, -3.0, 2.6, 0.08);           // 托盤外形
GLAY = "gDraw1"; grect(-4.4, -1.6, -2.2, 0.4, 0.06); grect(1.6, 4.4, -2.2, 0.4, 0.06);   // 繪圖晶片位置
grect(-0.9, 0.9, -2.0, -0.6, 0.05);          // 處理器位置
GLAY = "gDraw2"; for (const xx of [-4.2, -3.6, -2.4, -1.8, 1.8, 2.4, 3.6, 4.2]) grect(xx - 0.18, xx + 0.18, 0.7, 1.2, 0.03);   // 記憶體堆疊位置
for (let i = 0; i < 8; i++) grect(-4.2 + i * 1.2, -3.6 + i * 1.2, 2.1, 2.5, 0.03);   // 前方接口
gp({ id: "gQc", layer: "gSheet", shape: "tube", size: [0.35, 0.25, 0.01], pos: [0, 0, 0], at: [[GX - 3, GY + 0.016, -2.7], [GX + 3, GY + 0.016, -2.7]], mat: "bpW", rot: V });   // 快接頭位置
GLAY = "gDraw3"; gline(-5.2, 5.2, 3.3, 3.3, 0.03); gline(-5.2, -5.2, 3.15, 3.45, 0.03); gline(5.2, 5.2, 3.15, 3.45, 0.03);   // 寬度尺寸線
gline(5.8, 5.8, -3.0, 2.6, 0.03); gline(5.65, 5.95, -3.0, -3.0, 0.03); gline(5.65, 5.95, 2.6, 2.6, 0.03);   // 深度尺寸線
gp({ id: "gZone", layer: "gSheet", shape: "box", size: [0.25, 0.01, 0.05], pos: [0, 0, 0], at: Array.from({ length: 16 }, (_, i) => [GX - 4.8 + i * 0.64, GY + 0.017, 1.55]), mat: "bpDash" });   // 模組分區虛線
gp({ id: "gZone2", layer: "gSheet", shape: "box", size: [0.05, 0.01, 0.25], pos: [0, 0, 0], at: Array.from({ length: 8 }, (_, i) => [GX, GY + 0.017, -2.8 + i * 0.6]), mat: "bpDash" });
gp({ id: "gTitle", layer: "gSheet", shape: "box", size: [2.6, 0.01, 0.9], pos: [R2(GX + 4.9), R2(GY + 0.016), 3.4], mat: "bpW" });
gp({ id: "gTitleIn", layer: "gSheet", shape: "box", size: [2.4, 0.01, 0.7], pos: [R2(GX + 4.9), R2(GY + 0.02), 3.4], mat: "bp2" });
info.G = { GT, SZ0 };

// ═════ 站 R：量身機櫃（x 300）═════
const RXc = 300;
LAY("rRoom", [40, 28, RXc, 12], true);
BOX("rFloor", "rRoom", RXc - 20, RXc + 20, -0.05, 0, -12, 14, "tileF");
PA("rFloorSeam", "rRoom", "box", [40, 0.01, 0.05], Array.from({ length: 9 }, (_, i) => [RXc, 0.003, -11 + i * 3]), "seam");
PA("rFloorSeamX", "rRoom", "box", [0.05, 0.01, 26], Array.from({ length: 14 }, (_, i) => [RXc - 19.5 + i * 3, 0.003, 1]), "seam");
BOX("rWall", "rRoom", RXc - 20, RXc + 20, 0, 34, -12.4, -12, "wall");
LAY("rRack", [7, 24, RXc, 12]); LAY("rBlank", [6, 4, RXc, 20]);
const RR0 = RACK("rRk", "rRack", RXc, -1, { pw: 2, blankLayer: "rBlank" });
// 供電（機構 r1）：機櫃上方原本是盲板區；念到「供電」盲板拆下、兩層擴充電源層沿滑軌從前方推進櫃內
const PWRX = (id, lay, cx, cz, rk) => {
  const ys = [rk.yb0 + 0.05, rk.yb0 + 0.05 + 0.5], zf = cz + 5 + 0.02, ids = [];
  ys.forEach((y, j) => {
    BOX(`${id}Sh${j}`, lay, cx - 2.5, cx + 2.5, y, y + 0.45, cz - 4.6, zf + 0.06, "panel2");
    PA(`${id}Mod${j}`, lay, "box", [0.72, 0.36, 0.02], Array.from({ length: 6 }, (_, i) => [cx - 2.08 + i * 0.83, y + 0.22, zf + 0.08]), "steel2");
    PA(`${id}Fan${j}`, lay, "tube", [0.13, 0.1, 0.02], Array.from({ length: 6 }, (_, i) => [cx - 2.25 + i * 0.83, y + 0.22, zf + 0.1]), "dark");
    ids.push(PA(`${id}Led${j}`, lay, "box", [0.05, 0.05, 0.03], Array.from({ length: 6 }, (_, i) => [cx - 1.85 + i * 0.83, y + 0.36, zf + 0.1]), "ledOff").id);
    PA(`${id}Hd${j}`, lay, "box", [0.12, 0.3, 0.12], [[cx - 2.35, y + 0.22, zf + 0.12], [cx + 2.35, y + 0.22, zf + 0.12]], "steel2");
  });
  return ids;
};
LAY("rPwrX", [6, 1, RXc, 20]);
const PXLEDS = PWRX("rPwrX", "rPwrX", RXc, -1, RR0);
const PXY = [RR0.yb0];
// 散熱（機構 r1、物理 r1）：較粗的供回水軟管從畫面上方外面降下（緩起緩停、到位小回彈），螺帽套住櫃頂快接頭
LAY("rHose", [4, 8, RXc, 30], true);   // 管子往上延伸到畫面外：不算主素材框
const HTOP = 27.3;   // 美術 r2：管子接到櫃頂上方的分歧管（y 27.3），不再伸進頂部 HUD
const QCT = R2(RY0 + 22 + 0.35 + 0.6), RHZ = -5.4;   // 螺帽下緣和快接頭頂端重疊 0.1
PIPEA("rHoseS", "rHose", [[RXc - 1.4, HTOP, RHZ], [RXc - 1.4, QCT + 0.15, RHZ]], 0.32, "sup");
PIPEA("rHoseR", "rHose", [[RXc + 1.4, HTOP, RHZ], [RXc + 1.4, QCT + 0.15, RHZ]], 0.32, "ret");
PA("rHoseNut", "rHose", "tube", [0.42, 0.24, 0.3], [[RXc - 1.4, QCT, RHZ], [RXc + 1.4, QCT, RHZ]], "steel2", { rot: V });
PA("rHoseClamp", "rHose", "tube", [0.4, 0.32, 0.12], [25.5, 26.5].flatMap((y) => [[RXc - 1.4, y, RHZ], [RXc + 1.4, y, RHZ]]), "dark", { rot: V });
LAY("rMani", [30, 2, RXc, 27.5], true);
P({ id: "rManiS", layer: "rMani", shape: "cyl", size: [0.45, 40], rot: HX, pos: [RXc, HTOP + 0.6, RHZ - 0.55], mat: "sup" });
P({ id: "rManiR", layer: "rMani", shape: "cyl", size: [0.45, 40], rot: HX, pos: [RXc, HTOP + 0.6, RHZ + 0.55], mat: "ret" });
PA("rManiTee", "rMani", "cyl", [0.36, 0.8], [[RXc - 1.4, HTOP + 0.2, RHZ], [RXc + 1.4, HTOP + 0.2, RHZ]], "steel2", { rot: V });
// 機構：前門（鉸鏈在右緣）開著 70 度，念到「機構」關上
LAY("rDoor", [7, 23, RXc, 12]);
const RDOOR = RACKDOOR("rDr", "rDoor", RXc, -1);
actions.rDoorSwing = { type: "rotate", _說明: "前門（鉸鏈在右緣）：開場前開著 70 度，念到「機構」緩緩關上", parts: RDOOR.ids, axis: [0, 1, 0], angle: 70, hold: false, pivots: Object.fromEntries(RDOOR.ids.map((id) => [id, RDOOR.pivot])) };
// 藍圖疊上機櫃：念到「系統廠再配合」機櫃正面外圍出現藍圖虛線框與尺寸線（輝達參考設計當底）
LAY("rBp", [7, 24, RXc, 12]);
VDASH("rBpF", "rBp", RXc - 3.35, RXc + 3.35, 0.2, RY0 + 22 + 0.6, 4.45, 0.16, 0.5, 0.3, "bpDash");
materials.bpT = M("phys", "bpC2", { rough: 0.6, metal: 0, opacity: 0.38, emissive: "bpC2", ei: 0.3 });
BOX("rBpBg", "rBp", RXc - 3.35, RXc + 3.35, 0.2, RY0 + 22 + 0.6, 4.4, 4.42, "bpT");   // 美術 r3：藍圖色底（半透明，看得到裡面的托盤）
// 一層層：三段青光（由下往上：電源與運算、交換器、運算與電源）
materials.layGlow = M("phys", "sig2C", { rough: 1, metal: 0, opacity: 0.42, emissive: "sig2C", ei: 1.0 });
[[0.6, 6.9], [6.9, 11.0], [11.0, 16.0]].forEach(([a, b], i) => { LAY(`rLay${i}`, [6, 5, RXc, (a + b) / 2]); BOX(`rLayG${i}`, `rLay${i}`, RXc - 3.0, RXc + 3.0, a, b, 4.38, 4.4, "layGlow"); });
PA("rBpDim", "rBp", "box", [6.7, 0.05, 0.05], [[RXc, RY0 + 22 + 1.0, 4.45]], "bpDash");
PA("rBpDimT", "rBp", "box", [0.05, 0.4, 0.05], [[RXc - 3.35, RY0 + 22 + 1.0, 4.45], [RXc + 3.35, RY0 + 22 + 1.0, 4.45]], "bpDash");
// 四支量身尺（共用長底座＋斜撐；尺頂色牌：預算綠、供電黃、散熱設計藍、機構紫，和 2D 卡同色；念到哪支亮哪支並微微上彈）
Object.assign(palette, { rul0C: "#2FBF71", rul1C: "#E8B21A", rul2C: "#2F7FE0", rul3C: "#8B6CD9" });
for (let i = 0; i < 4; i++) materials[`rulTag${i}`] = M("std", `rul${i}C`, { rough: 0.5, metal: 0, emissive: `rul${i}C`, ei: 0.15 });
LAY("rRul", [5, 1, RXc - 7.5, 0.3]);
const RULX = [RXc - 9.6, RXc - 8.2, RXc - 6.8, RXc - 5.4], RULH = [15, 17, 18.5, 16], RUL = [];
BOX("rRulBase", "rRul", RXc - 10.3, RXc - 4.7, 0, 0.4, 1.7, 3.3, "dark");
RULX.forEach((x, i) => {
  LAY(`rRul${i}L`, [1, 20, x, 10]);
  RUL.push(P({ id: `rRul${i}`, layer: `rRul${i}L`, shape: "box", size: [0.8, RULH[i], 0.14], pos: [x, R2(RULH[i] / 2 + 0.4), 2.5], mat: "rulG" }).id);   // 未念到灰色，念到亮琥珀
  PA(`rRulTk${i}`, `rRul${i}L`, "box", [0.3, 0.05, 0.02], Array.from({ length: Math.floor(RULH[i] / 0.5) }, (_, k) => [x - 0.2 + (k % 2 ? 0 : 0.06), 0.4 + 0.5 * (k + 1), 2.58]), "dark");
  RUL.push(P({ id: `rRulTag${i}`, layer: `rRul${i}L`, shape: "box", size: [1.1, 1.1, 0.16], pos: [x, R2(RULH[i] + 0.4 + 0.6), 2.5], mat: `rulTag${i}` }).id);
  P({ id: `rRulBrace${i}`, layer: `rRul${i}L`, shape: "box", size: [0.12, 3.2, 0.12], pos: [x, 1.8, 1.75], rot: [-28, 0, 0], mat: "steel" });
});
info.R = { RXc, RUL, LEDS: RR0.leds };
for (let i = 0; i < 4; i++) actions[`rRulHi${i}`] = { type: "pulse", _說明: "念到哪支量身尺就亮哪支（亮了就留到幕尾）", parts: [RUL[i * 2], RUL[i * 2 + 1]], color: "rulHiC", glow: 1.1, freq: 0.01, halo: 0.6, steady: true };
actions.rLed = { type: "pulse", _說明: "機櫃通電：托盤、交換器、電源層燈號亮", parts: RR0.leds, color: "okC", glow: 1.0, freq: 0.01, halo: 0.25, steady: true };
actions.rPwrXLed = { type: "pulse", parts: PXLEDS, color: "okC", glow: 1.0, freq: 0.01, halo: 0.25, steady: true };
actions.rFlowS = { type: "flow", _說明: "較粗管件接上後，冷卻液沿管流動（供水往下、回水往上，方向一致、等速）", layer: "rHose", path: [[RXc - 1.4, HTOP - 0.2, RHZ], [RXc - 1.4, QCT + 0.3, RHZ]], n: 9, size: 0.2, shape: "dot", rate: 0.45, color: "supDC", track: false };
actions.rFlowR = { type: "flow", layer: "rHose", path: [[RXc + 1.4, QCT + 0.3, RHZ], [RXc + 1.4, HTOP - 0.2, RHZ]], n: 9, size: 0.2, shape: "dot", rate: 0.45, color: "retDC", track: false };

// ═════ 站 P：出貨（x 360）═════
const PX = 360, PBY = 6.0;
LAY("pDock", [48, 26, PX + 4, 10], true);
BOX("pFloor", "pDock", PX - 22, PX + 34, -0.05, 0, -12, 16, "epoxy");
PA("pFloorLine", "pDock", "box", [56, 0.01, 0.25], [[PX + 6, 0.005, 6.5]], "warnY");
BOX("pWall", "pDock", PX - 22, PX + 34, 0, 34, -12.4, -12, "wall");
BOX("pDoor", "pDock", PX + 14, PX + 30, 0, 24, -11.95, -11.9, "seam");
PA("pDoorSlat", "pDock", "box", [16, 0.08, 0.04], Array.from({ length: 24 }, (_, i) => [PX + 22, 0.6 + i * 0.98, -11.86]), "steel2");
// 左：裝箱輸送帶（短）＋三個開口紙箱（四片翻開的箱蓋）
LAY("pLine", [18, 7, PX - 8, 3]);
BOX("pBelt", "pLine", PX - 17, PX + 1, PBY - 0.4, PBY, -2.2, 2.2, "belt");
PA("pBeltSide", "pLine", "box", [18, 0.4, 0.12], [[PX - 8, PBY - 0.1, -2.3], [PX - 8, PBY - 0.1, 2.3]], "steel");
PA("pBeltLeg", "pLine", "box", [0.3, PBY - 0.4, 0.3], [[PX - 16.5, (PBY - 0.4) / 2, 2], [PX + 0.5, (PBY - 0.4) / 2, 2], [PX - 16.5, (PBY - 0.4) / 2, -2], [PX + 0.5, (PBY - 0.4) / 2, -2], [PX - 8, (PBY - 0.4) / 2, 2], [PX - 8, (PBY - 0.4) / 2, -2]], "steel");
const PBX = [PX - 13, PX - 8, PX - 3];
for (const [k, x] of PBX.entries()) {
  BOX(`pBoxB${k}`, "pLine", x - 1.9, x + 1.9, PBY, PBY + 0.08, -1.4, 1.4, "box");
  PA(`pBoxW${k}`, "pLine", "box", [3.8, 0.9, 0.06], [[x, PBY + 0.45, -1.4], [x, PBY + 0.45, 1.4]], "box");
  PA(`pBoxS${k}`, "pLine", "box", [0.06, 0.9, 2.8], [[x - 1.9, PBY + 0.45, 0], [x + 1.9, PBY + 0.45, 0]], "box");
  P({ id: `pBoxFlF${k}`, layer: "pLine", shape: "box", size: [3.8, 1.3, 0.05], pos: [x, R2(PBY + 0.9 + 0.6), R2(1.4 + 0.25)], rot: [-22, 0, 0], mat: "boxD" });
  P({ id: `pBoxFlB${k}`, layer: "pLine", shape: "box", size: [3.8, 1.3, 0.05], pos: [x, R2(PBY + 0.9 + 0.6), R2(-1.4 - 0.25)], rot: [22, 0, 0], mat: "boxD" });
  P({ id: `pBoxFlL${k}`, layer: "pLine", shape: "box", size: [0.05, 1.0, 2.8], pos: [R2(x - 1.9 - 0.2), R2(PBY + 0.9 + 0.45), 0], rot: [0, 0, 25], mat: "boxD" });
  P({ id: `pBoxFlR${k}`, layer: "pLine", shape: "box", size: [0.05, 1.0, 2.8], pos: [R2(x + 1.9 + 0.2), R2(PBY + 0.9 + 0.45), 0], rot: [0, 0, -25], mat: "boxD" });
  PA(`pBoxFoam${k}`, "pLine", "box", [0.5, 0.5, 2.6], [[x - 1.6, PBY + 0.33, 0], [x + 1.6, PBY + 0.33, 0]], "paper");
  // 筆電（闔上）：建在箱內定位，開場前在上方 4 單位（念到時落入、到底減速）
  LAY(`pLap${k}`, [4, 1, x, PBY + 2]);
  LAPTOP(`pLp${k}`, `pLap${k}`, x, R2(PBY + 0.1), 0, 0, 0.95);
  // 物理 r1：吸盤臂（從畫面上方外伸下來）夾著筆電放進箱裡，放下後吸盤放開、往上收回
  LAY(`pArm${k}`, [1, 10, x, PBY + 8], true);
  const ty = R2(PBY + 0.1 + 0.16 * 0.95 + 0.07);
  PA(`pArmCup${k}`, `pArm${k}`, "sphere", [0.24], [[x - 0.8, ty + 0.08, -0.2], [x + 0.8, ty + 0.08, -0.2]], "rubber", { scale: [1, 0.35, 1] });   // 吸盤：朝下的扁圓
  BOX(`pArmBar${k}`, `pArm${k}`, x - 1.0, x + 1.0, ty + 0.08, ty + 0.22, -0.3, -0.1, "steel2");
  VC(`pArmRod${k}`, `pArm${k}`, 0.09, ty + 0.22, ty + 4.6, "steel", { x, z: -0.2 });
  VC(`pArmCyl${k}`, `pArm${k}`, 0.2, ty + 2.6, ty + 4.6, "motor", { x, z: -0.2 });
}
// 右：整櫃包膜在棧板上＋油壓拖板車（叉齒在棧板下、舵輪、把手）；念到「整櫃出貨」起步往右拉出（加速、停下輕晃）
const PRX = PX + 18;
LAY("pShip", [10, 24, PRX, 12]);
// 機構 r1：棧板真實結構——上層面板 7 片、9 個墊塊（避開兩條叉道 z −2.6、0.6）、下層 3 根縱樑；叉口是空的
PA("pPalletSlat", "pShip", "box", [7.2, 0.15, 1.0], Array.from({ length: 7 }, (_, i) => [PRX, 1.325, -5.6 + i * 1.55]), "pallet");
PA("pPalletBlk", "pShip", "box", [1.2, 0.55, 1.2], [-3.0, 0, 3.0].flatMap((dx) => [-5.5, -1.0, 3.5].map((z) => [PRX + dx, 0.975, z])), "palletD" in materials ? "palletD" : "woodD");
PA("pPalletStr", "pShip", "box", [7.2, 0.15, 1.2], [-5.5, -1.0, 3.5].map((z) => [PRX, 0.625, z]), "pallet");
// 機構／美術 r2：吸盤臂掛在箱子上方的橫樑（門型架）上，桿子在樑的套筒裡上下滑，不伸進畫面上方
LAY("pGantry", [18, 6, PX - 8, PBY + 5], true);
{ const gy = R2(PBY + 0.1 + 0.16 * 0.95 + 0.07 + 4.0);
  BOX("pGantryBeam", "pGantry", PX - 16, PX + 0, gy, gy + 0.5, -0.6, 0.2, "steel2");
  PA("pGantryLeg", "pGantry", "box", [0.4, gy + 0.5, 0.4], [[PX - 16.2, (gy + 0.5) / 2, -0.2], [PX + 0.2, (gy + 0.5) / 2, -0.2]], "steel");
  PA("pGantrySleeve", "pGantry", "box", [0.6, 0.7, 0.6], PBX.map((x) => [x, gy + 0.25, -0.2]), "steel2"); }
const PR = RACK("pRk", "pShip", PRX, -1, { top: false });
for (const p of parts.filter((q) => q.layer === "pShip" && q.id.startsWith("pRk"))) p.pos[1] = R2(p.pos[1] + 1.4);   // 腳輪底面落在棧板頂面 1.4
BOX("pWrap", "pShip", PRX - 3.25, PRX + 3.25, 1.4, 24.4, -6.25, 4.25, "wrap");
PA("pWrapBand", "pShip", "box", [6.6, 0.5, 0.02], [4, 9, 14, 19].map((y) => [PRX, y, 4.27]), "wrap", { rot: [0, 0, 8] });   // 纏繞膜斜向反光帶
PA("pStrap", "pShip", "box", [0.14, 22.8, 0.08], [PRX - 1.5, PRX + 1.5].flatMap((x) => [[x, 12.8, 4.3], [x, 12.8, -6.3]]), "cableY");
PA("pStrapT", "pShip", "box", [0.14, 0.08, 10.6], [PRX - 1.5, PRX + 1.5].map((x) => [x, 24.45, -1]), "cableY");
PA("pCorner", "pShip", "box", [0.5, 22.6, 0.5], [[PRX - 3.2, 12.75, 4.2], [PRX + 3.2, 12.75, 4.2]], "boxD");
// 油壓拖板車（從右側叉進棧板；往右拉）：叉齒、叉尖滾輪與連桿、車身、油壓泵、把手（往右上斜）、舵輪
PA("pFork", "pShip", "box", [8.4, 0.22, 1.0], [[PRX + 0.6, 0.86, -2.6], [PRX + 0.6, 0.86, 0.6]], "jack");
PA("pForkLink", "pShip", "box", [0.2, 0.3, 0.2], [[PRX - 3.0, 0.6, -2.6], [PRX - 3.0, 0.6, 0.6]], "steel");
BOX("pJackBody", "pShip", PRX + 4.4, PRX + 5.4, 0.3, 1.8, -3.4, 1.4, "jack");
P({ id: "pJackPump", layer: "pShip", shape: "cyl", size: [0.35, 1.2], rot: V, pos: [R2(PRX + 4.9), 2.4, -1.0], mat: "steel2" });
P({ id: "pJackArm", layer: "pShip", shape: "box", size: [0.2, 7.5, 0.2], rot: [0, 0, -28], pos: [R2(PRX + 4.9 + 0.47 * 3.75), R2(1.8 + 0.88 * 3.75), -1.0], mat: "jack" });
P({ id: "pJackGrip", layer: "pShip", shape: "box", size: [0.3, 0.4, 1.6], rot: [0, 0, -28], pos: [R2(PRX + 4.9 + 0.47 * 7.5), R2(1.8 + 0.88 * 7.5), -1.0], mat: "rubber" });
const PJW = [], PJR = [];
[[PRX + 4.9, 0.45, -1.8], [PRX + 4.9, 0.45, -0.2]].forEach(([x, y, z], i) => PJW.push(P({ id: `pJackW${i}`, layer: "pShip", shape: "cyl", size: [0.45, 0.35], pos: [x, y, z], mat: "rubber" }).id));
[[PRX - 3.0, 0.25, -2.6], [PRX - 3.0, 0.25, 0.6]].forEach(([x, y, z], i) => PJR.push(P({ id: `pForkW${i}`, layer: "pShip", shape: "cyl", size: [0.25, 0.45], pos: [x, y, z], mat: "rubber" }).id));
info.P = { PBX, PRX, PUSH: 8 };
actions.pRoll = { type: "rotate", _說明: "拖板車舵輪：轉角＝位移÷輪半徑（與棧板同一段緩動），停住", parts: PJW, axis: [0, 0, 1], angle: R2(-(8 / 0.45) * 180 / Math.PI), hold: true, pivots: WHEEL(PJW) };
actions.pRoll2 = { type: "rotate", _說明: "叉尖滾輪：轉角＝位移÷輪半徑", parts: PJR, axis: [0, 0, 1], angle: R2(-(8 / 0.25) * 180 / Math.PI), hold: true, pivots: WHEEL(PJR) };

// ═════ 站 C：對照（x 420）═════
const CX = 420;
LAY("cHall", [56, 28, CX, 12], true);
BOX("cFloor", "cHall", CX - 30, CX + 30, -0.05, 0, -12, 18, "tileF");
PA("cFloorSeam", "cHall", "box", [60, 0.01, 0.05], Array.from({ length: 10 }, (_, i) => [CX, 0.003, -11 + i * 3]), "seam");
BOX("cWall", "cHall", CX - 30, CX + 30, 0, 34, -12.4, -12, "wall");
// 左：四層展示層架，同一款筆電每層 3 台（同款、同角度）
LAY("cLaps", [14, 20, CX - 8, 10]);
const CLX0 = CX - 14.2, CLX1 = CX - 1.8;
PA("cShPost", "cLaps", "box", [0.3, 19.5, 0.3], [[CLX0, 9.75, -4], [CLX1, 9.75, -4], [CLX0, 9.75, 1.2], [CLX1, 9.75, 1.2]], "steel");
[0.4, 5.2, 10.0, 14.8].forEach((y, k) => {
  BOX(`cShelf${k}`, "cLaps", CLX0, CLX1, y, y + 0.25, -4.2, 1.4, "tableT");
  PA(`cShLip${k}`, "cLaps", "box", [CLX1 - CLX0, 0.3, 0.08], [[(CLX0 + CLX1) / 2, y + 0.3, 1.42]], "guide");
  for (let i = 0; i < 3; i++) LAPTOP(`cLp${k}${i}`, "cLaps", R2(CLX0 + 2.15 + i * 4.05), R2(y + 0.25), -1.3, 104);
});
PA("cShTop", "cLaps", "box", [CLX1 - CLX0 + 0.3, 0.25, 5.8], [[(CLX0 + CLX1) / 2, 19.6, -1.4]], "steel");
// 右：三櫃（同款→分化）：櫃 1 多兩層電源層（頂上電源櫃推入）、櫃 2 接上較粗供回水軟管、櫃 3 加裝前門與側板
LAY("cRacks", [26, 24, CX + 13, 12]);
const CRX = [CX + 2.5, CX + 9.0, CX + 15.5];
LAY("cBlank0", [6, 4, CRX[0], 20]);
const CR = CRX.map((x, i) => RACK(`cRk${i}`, "cRacks", x, -2, { pw: 2, ...(i === 0 ? { blankLayer: "cBlank0" } : {}) }));
LAY("cVar0", [6, 1, CRX[0], 20]); LAY("cVar1", [4, 9, CRX[1], 28], true); LAY("cVar2", [7, 23, CRX[2], 12]);
const CV0LED = PWRX("cV0", "cVar0", CRX[0], -2, CR[0]);
LAY("cMani", [30, 2, CX + 9, 27.5], true);
P({ id: "cManiS", layer: "cMani", shape: "cyl", size: [0.45, 34], rot: HX, pos: [CX + 6, HTOP + 0.6, -6.95], mat: "sup" });
P({ id: "cManiR", layer: "cMani", shape: "cyl", size: [0.45, 34], rot: HX, pos: [CX + 6, HTOP + 0.6, -5.85], mat: "ret" });
PIPEA("cV1S", "cVar1", [[CRX[1] - 1.4, HTOP, -6.4], [CRX[1] - 1.4, QCT + 0.15, -6.4]], 0.32, "sup");
PIPEA("cV1R", "cVar1", [[CRX[1] + 1.4, HTOP, -6.4], [CRX[1] + 1.4, QCT + 0.15, -6.4]], 0.32, "ret");
PA("cV1Nut", "cVar1", "tube", [0.42, 0.24, 0.3], [[CRX[1] - 1.4, QCT, -6.4], [CRX[1] + 1.4, QCT, -6.4]], "steel2", { rot: V });
const CDOOR = RACKDOOR("cV2", "cVar2", CRX[2], -2, "frp");   // 第三櫃前門框藍色：分化後一眼看得出不同
actions.cDoorSwing = { type: "rotate", parts: CDOOR.ids, axis: [0, 1, 0], angle: 70, hold: false, pivots: Object.fromEntries(CDOOR.ids.map((id) => [id, CDOOR.pivot])) };
info.C = { CX, CRX, LEDS: CR.flatMap((r) => r.leds) };
actions.cLed = { type: "pulse", parts: [...info.C.LEDS, ...CV0LED], color: "okC", glow: 1.0, freq: 0.01, halo: 0.25, steady: true };
actions.cFlow = { type: "flow", layer: "cVar1", path: [[CRX[1] - 1.4, HTOP - 0.2, -6.4], [CRX[1] - 1.4, QCT + 0.3, -6.4]], n: 9, size: 0.2, shape: "dot", rate: 0.45, color: "supDC", track: false };
actions.cFlowR = { type: "flow", layer: "cVar1", path: [[CRX[1] + 1.4, QCT + 0.3, -6.4], [CRX[1] + 1.4, HTOP - 0.2, -6.4]], n: 9, size: 0.2, shape: "dot", rate: 0.45, color: "retDC", track: false };

// ═════ 站 H 動作 ═════
// 物理 r1：滾筒表面速度＝筆電速度（rps＝v÷2πR）；s1 筆電 40 幀走 4.4（峰速約 5／秒）→ rps −3.6；s2 80 幀走 4.4（峰速約 2.5／秒）→ rps −1.8
actions.hRoll = { type: "rotate", _說明: "幕 1 滾筒（起轉加速、停轉減速，和筆電同起同停）", parts: ROLL, axis: [0, 0, 1], rps: -5.2, rampSpin: true, pivots: Object.fromEntries(ROLL.map((id) => [id, ROLLP[id]])) };
actions.hRoll2 = { type: "rotate", _說明: "幕 2 滾筒", parts: ROLL, axis: [0, 0, 1], rps: -2.6, rampSpin: true, pivots: Object.fromEntries(ROLL.map((id) => [id, ROLLP[id]])) };
actions.hTip = { type: "rotate", _說明: "物理 r1：推車停下，機櫃因慣性繞底部前緣（左下）微傾再阻尼回正", parts: parts.filter((q) => q.layer === "hRack" && q.id.startsWith("hRk")).map((q) => q.id), axis: [0, 0, 1], angle: 3, damp: { f: 1.2, tau: 0.35 },
  pivots: Object.fromEntries(parts.filter((q) => q.layer === "hRack" && q.id.startsWith("hRk")).map((q) => [q.id, [H0 + 11, 0.55, -1]])) };
actions.hLed = { type: "pulse", parts: HR.leds, color: "okC", glow: 1.0, freq: 0.01, halo: 0.25, steady: true };
actions.hDollyRoll = { type: "rotate", _說明: "推車輪子：往左推 22 單位，轉角＝位移÷輪半徑（與推車同一段緩動；開場前先轉到起點角度，推進時轉回 0）", parts: HDW, axis: [0, 0, 1], angle: R2(-(22 / HDR) * 180 / Math.PI), hold: false, pivots: Object.fromEntries(HDW.map((id) => { const q = parts.find((p) => p.id === id); return [id, q.pos]; })) };

Object.assign(anchors, {
  hLap: A("hLaps", [H0 - 4, BELT_Y + 2.2, -0.6], -120, -160), hRack: A("hRack", [H0 + 14, 23.2, 4.5], 80, -120), hLine: A("hRow", [H0 - 13, BELT_Y + 2.2, -0.6], -60, -160),
  bCard: A("bCard", [CXc, CYc + CH / 2, CZ], 0, -120),
  tStack: A("tStack", [TX - 13, TT + 0.6, 3.1], -60, 120), tRail: A("tRail", [SHX[0], RYr + 0.4, 0], -60, -140), tPick: A("tPick", [SHX[2], RYr + 0.3, 0], 80, -140),
  sSuit: A("sSuit", [SX - 2.4, FY + 2.6, 1.0], -140, -120), sTape: A("sTape", [SX + 2.4, FY + 2.8, 0.55], 120, -120),
  gSheet: A("gSheet", [GX - 5.2, GY, 2.6], -40, 140), gChip: A("gDraw1", [GX - 3, GY, -0.9], -60, -160),
  rRack: A("rRack", [RXc + 3, RY0 + 18, 4], 160, -60), rHose: A("rHose", [RXc + 1.4, 28, RHZ], 160, 0), rPwrX: A("rPwrX", [RXc + 3, RR0.yb0 + 0.5, 4], 160, -40), rDoor: A("rDoor", [RXc + 3, 10, 4.3], 160, 40),
  pBox: A("pLine", [PBX[1], PBY + 1.5, 1.4], -60, -160), pShip: A("pShip", [PRX + 3.3, 20, 4], 140, -80),
  cLaps: A("cLaps", [CX - 8, 19.8, -1.4], -40, -120), cRacks: A("cRacks", [CRX[2] + 3, 22, 3], 120, -120),
});
for (let i = 0; i < 4; i++) anchors[`rRul${i}`] = A("rRul", [RULX[i], RULH[i] + 0.4, 2.5], -60 - i * 10, -80);

const model = {
  name: "示意 筆電 vs AI 伺服器：筆電產線、麵包店配方卡（翻成筆電設計圖）、成衣裁布與成衣架、訂製西裝人台與捲尺、參考設計藍圖、量身機櫃（量身尺、電源層、粗管、前門）、出貨（筆電裝箱、整櫃包膜拖板車）、對照（同款筆電 vs 三櫃分化）",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 70, elev: 20, y: 11 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { HX: H0, BX, TX, SX, GX, RX: RXc, PX, CX, ...info },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
