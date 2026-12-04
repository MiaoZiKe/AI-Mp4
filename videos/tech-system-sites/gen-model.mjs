// node videos/tech-system-sites/gen-model.mjs → 寫 videos/tech-system-sites/model.json（S-06 組裝地點）
// 2026/12/04 由 videos/tech-system-l6/gen-model.mjs（S-03，獨立機構 8.3／物理 8.2）沿用共用材質與積木函式（BOX／VC／HXC／ZC／PIPE／CHIP／FAN／PSUMOD／CART…），站別內容全部重寫。
// 站點（x 相隔 60；鏡頭一律從 +z 往 −z 看，yaw 不轉；地圖站 G 在 x −300，另由 map-parts.json 合併）：
//   D 台灣出貨口（x 0；1 單位≈10 cm）：出貨月台、捲門、緩衝墊、月台燈、斑馬線；整櫃機櫃（RACK72）在棧板上，叉車抬著棧板（dMove 一層，往 +z 移出）
//   K 餐廳（x 60；1 單位≈30 cm）：左本店廚房（爐台、炒鍋、抽油煙罩、出菜台、出單機）；右三間分店（外牆、出菜窗、雨遮、空白招牌）；配方卡、蒸氣、三種出菜
//   P 台灣新產品導入／量產線（x 120；1 單位≈10 cm）：防靜電工作台、測試治具上的運算托盤、量測螢幕綠勾、料架、工作燈；四台推車（機殼、托盤、冷板、電源）從外側推進
//   A 墨西哥整櫃組裝（x 180；1 單位≈10 cm）：環氧地坪、機櫃托盤全部抽出在滑軌上（三組層）、托盤推車、工作燈架、液冷分配櫃、電源櫃
//   F 沃斯堡廠房外觀（x 240；1 單位≈2 m）：廠房牆板直紋、屋頂空調箱與排氣、卸貨月台排門、辦公區玻璃帷幕、停車場、圍籬、空白招牌、樹
//   C 運算模組特寫（x 300；1 單位≈1 cm）：超級晶片模組板：兩顆繪圖晶片封裝（中介層＋兩顆晶粒＋八顆記憶體堆疊）、處理器＋一排記憶體顆粒、走線過孔、連接器、電源元件、冷板快接頭
//   E 層級與預告（x 360；1 單位≈10 cm）：機櫃一櫃（中間一層運算托盤可抽出）、桌上一台打開的筆電
//   外觀照 Andy 12-04「越像越好」；機身一律不印品牌字、不放 LOGO；不畫任何人。隨機一律用 seeded rnd。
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
const WHEEL_ACT = (key, cart, dist, r = CART_R) => { actions[key] = { type: "rotate", _說明: "推車輪子：轉角＝推進距離÷輪半徑（弧度），跟推進同一段緩動；推完停住", parts: cart.ids, axis: [0, 0, 1], angle: R2((dist / r) * 180 / Math.PI), hold: true, pivots: cart.piv }; };

// ═════ S-06 本片材質 ═════
Object.assign(palette, {
  concC: "#B7B3AB", concD: "#8F8B84", asphC: "#3E4249", asphD: "#2F3238", forkC: "#E0A526", foamC: "#EEF0F3", strapC: "#2C3A55", epoxyC: "#93A8A2", esdC: "#5F7894", benchC: "#8E9CAF",
  grassC: "#6F9A5C", leafC: "#4F8B4F", leafD: "#3E7443", barkC: "#6B4A2E", flameC: "#4FA8FF", steamC: "#FFFFFF", foodG: "#5FAF4A", foodO: "#E58A3A", foodR: "#C25E45", soupC: "#D9A04A",
  riceC: "#F4EFE2", shopA: "#A9C9C3", shopB: "#DCC9A2", shopC: "#B3C0D6", awnA: "#3F8C85", awnB: "#C0894A", awnC: "#5A73A0", binC: "#3A73C4", lineW: "#F2F4F7", carA: "#5C6B80", carB: "#C9CED6",
  carC: "#7A8C6E", glassB: "#9CC3E0", nickelC: "#C8CDD3", laptopC: "#B7BDC7", keyC: "#2A2E35", tableC: "#C9B497", tileW: "#F1F3F5", hoodC: "#C9D0D8", interC2: "#4A3F38", warmC: "#FFD9A0",
  roadC: "#34373D", fenceC: "#7F8A96", signC: "#E9EEF4", hbmSC: "#C3CAD4", dieKC: "#1E2638", fillC: "#B9A27A", lidEC: "#8A929E", stripeK: "#22262E", bpad: "#1E2228", edgeLnC: "#B8C4D4",
});
Object.assign(materials, {
  conc: M("std", "concC", { rough: 0.92, metal: 0 }), concD: M("std", "concD", { rough: 0.9, metal: 0 }), asph: M("std", "asphC", { rough: 0.95, metal: 0 }), asphD: M("std", "asphD", { rough: 0.95, metal: 0 }),
  fork: M("std", "forkC", { rough: 0.42, metal: 0.25, env: 0.45 }), foam: M("std", "foamC", { rough: 1, metal: 0 }), strap: M("std", "strapC", { rough: 0.7, metal: 0 }),
  epoxy: M("phys", "epoxyC", { rough: 0.22, metal: 0, clearcoat: 0.7, env: 0.45 }), esd: M("std", "esdC", { rough: 0.85, metal: 0 }), bench: M("std", "benchC", { rough: 0.6, metal: 0 }),
  grass: M("std", "grassC", { rough: 1, metal: 0 }), leaf: M("std", "leafC", { rough: 0.9, metal: 0 }), leafD: M("std", "leafD", { rough: 0.9, metal: 0 }), bark: M("std", "barkC", { rough: 0.95, metal: 0 }),
  flame: glowM("flameC", 0.85, 1.4), steam1: glowM("steamC", 0.5, 0.25), steam2: glowM("steamC", 0.36, 0.2), steam3: glowM("steamC", 0.24, 0.15), steam4: glowM("steamC", 0.13, 0.1),
  foodG: M("std", "foodG", { rough: 0.6, metal: 0 }), foodO: M("std", "foodO", { rough: 0.55, metal: 0 }), foodR: M("std", "foodR", { rough: 0.55, metal: 0 }),
  soup: M("phys", "soupC", { rough: 0.15, metal: 0, clearcoat: 0.6, env: 0.4 }), rice: M("std", "riceC", { rough: 0.9, metal: 0 }),
  shopA: M("std", "shopA", { rough: 0.85, metal: 0 }), shopB: M("std", "shopB", { rough: 0.85, metal: 0 }), shopC: M("std", "shopC", { rough: 0.85, metal: 0 }),
  awnA: M("std", "awnA", { rough: 0.8, metal: 0 }), awnB: M("std", "awnB", { rough: 0.8, metal: 0 }), awnC: M("std", "awnC", { rough: 0.8, metal: 0 }),
  bin: M("std", "binC", { rough: 0.5, metal: 0, env: 0.3 }), lineW: M("std", "lineW", { rough: 0.8, metal: 0 }),
  carA: M("phys", "carA", { rough: 0.3, metal: 0.4, clearcoat: 0.8, env: 0.6 }), carB: M("phys", "carB", { rough: 0.3, metal: 0.4, clearcoat: 0.8, env: 0.6 }), carC: M("phys", "carC", { rough: 0.3, metal: 0.4, clearcoat: 0.8, env: 0.6 }),
  glassB: M("phys", "glassB", { rough: 0.05, metal: 0.1, clearcoat: 1, opacity: 0.6, env: 0.9 }), nickel: M("std", "nickelC", { rough: 0.25, metal: 0.9, env: 0.8 }),
  laptop: M("std", "laptopC", { rough: 0.35, metal: 0.7, env: 0.6, tex: "brushed", texScale: 1 }), key: M("std", "keyC", { rough: 0.7, metal: 0 }), table: M("std", "tableC", { rough: 0.6, metal: 0 }),
  tileW: M("std", "tileW", { rough: 0.3, metal: 0, env: 0.4 }), hood: M("std", "hoodC", { rough: 0.3, metal: 0.85, env: 0.7, tex: "brushed", texScale: 2 }), inter2: M("std", "interC2", { rough: 0.9, metal: 0 }),
  warm: M("std", "warmC", { emissive: "warmC", ei: 0.8, rough: 0.5, metal: 0 }), road: M("std", "roadC", { rough: 0.95, metal: 0 }), fence: M("std", "fenceC", { rough: 0.5, metal: 0.6, env: 0.3 }),
  sign: M("std", "signC", { emissive: "signC", ei: 0.25, rough: 0.5, metal: 0 }), stripeK: M("std", "stripeK", { rough: 0.6, metal: 0 }), bpad: M("std", "bpad", { rough: 0.95, metal: 0 }),
  foamK: M("std", "stripeK", { rough: 1, metal: 0 }), shadow: M("std", "stripeK", { rough: 1, metal: 0, opacity: 0.45 }),
  edgeLn: M("std", "edgeLnC", { rough: 0.4, metal: 0.6, env: 0.5 }),
  hbmS: M("std", "hbmSC", { rough: 0.3, metal: 0.75, env: 0.7, tex: "brushed", texScale: 0.5 }), dieK: M("phys", "dieKC", { rough: 0.08, metal: 0.5, clearcoat: 1, env: 1.0 }),
  wokIn: M("phys", "dark", { rough: 0.25, metal: 0.7, clearcoat: 0.6, env: 0.8 }), fill: M("std", "fillC", { rough: 0.6, metal: 0 }), lidE: M("std", "lidEC", { rough: 0.5, metal: 0.6, env: 0.4 }),
});

// ═════ S-06 共用積木 ═════
const U = 0.4445;   // 1U＝4.445 cm（1 單位≈10 cm 的站）
const SHIFT = (from, dx, dy, dz) => { for (let i = from; i < parts.length; i++) parts[i].pos = [R2(parts[i].pos[0] + dx), R2(parts[i].pos[1] + dy), R2(parts[i].pos[2] + dz)]; };
const XS = (n, x0, step) => Array.from({ length: n }, (_, i) => R2(x0 + i * step));
const C4 = (x, z, ax, az) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(x + a * ax), 0, R2(z + b * az)]);
// 輪子（軸沿 x 或 z）：輪胎、輪圈、輪轂、十字輻條、五顆輪轂螺帽、胎面四個黃色標記；所有零件以輪心為轉軸。回傳 { ids, piv }
const WHEEL = (id, layer, x, y, z, r, w, axle = "x", o = {}) => {
  const ro = axle === "x" ? { rot: HX } : {}, c = [R2(x), R2(y), R2(z)], ids = [], piv = {};
  const add = (q) => { ids.push(q.id); piv[q.id] = c; return q; };
  add(P({ id: `${id}T`, layer, shape: "cyl", size: [R2(r), R2(w)], ...ro, pos: c, mat: o.tire ?? "rubber" }));
  add(P({ id: `${id}Rim`, layer, shape: "cyl", size: [R2(r * 0.62), R2(w * 1.04)], ...ro, pos: c, mat: o.rim ?? "steel2" }));
  add(P({ id: `${id}Hub`, layer, shape: "cyl", size: [R2(r * 0.24), R2(w * 1.14)], ...ro, pos: c, mat: "chrome" }));
  const sp = axle === "x" ? [[w * 1.08, r * 1.1, r * 0.1], [w * 1.08, r * 0.1, r * 1.1]] : [[r * 1.1, r * 0.1, w * 1.08], [r * 0.1, r * 1.1, w * 1.08]];
  sp.forEach((s, k) => add(P({ id: `${id}Sp${k}`, layer, shape: "box", size: s.map(R2), pos: c, mat: o.rim ?? "steel2" })));
  const nut = Array.from({ length: 5 }, (_, i) => { const a = i * 72 * D2R, u = R2(r * 0.4 * Math.cos(a)), v = R2(r * 0.4 * Math.sin(a)); return axle === "x" ? [0, u, v] : [u, v, 0]; });
  add(P({ id: `${id}Nut`, layer, shape: "cyl", size: [R2(r * 0.06), R2(w * 1.16)], ...ro, pos: c, at: nut, mat: "chrome" }));
  const mk = axle === "x" ? { size: [R2(w * 1.02), R2(r * 0.13), R2(r * 0.13)], at: [[0, r, 0], [0, -r, 0], [0, 0, r], [0, 0, -r]] } : { size: [R2(r * 0.13), R2(r * 0.13), R2(w * 1.02)], at: [[r, 0, 0], [-r, 0, 0], [0, r, 0], [0, -r, 0]] };
  add(P({ id: `${id}Mk`, layer, shape: "box", size: mk.size, pos: c, at: mk.at.map((p) => p.map(R2)), mat: "warnY" }));
  return { ids, piv };
};
const WJOIN = (...ws) => ({ ids: ws.flatMap((w) => w.ids), piv: Object.assign({}, ...ws.map((w) => w.piv)) });
// 輪子轉動：軸沿 x、往 +z 走＝繞 +x 正轉（dz÷r）；軸沿 z、往 +x 走＝繞 +z 負轉（−dx÷r）。hold＝推完停住
const WACT = (key, w, axle, dist, r, note) => { actions[key] = { type: "rotate", _說明: note, parts: w.ids, axis: axle === "x" ? [1, 0, 0] : [0, 0, 1], angle: R2(((axle === "x" ? dist : -dist) / r) * 180 / Math.PI), hold: true, pivots: w.piv }; };

// ── 1U 前面板（運算托盤）：面板、兩區通風孔、四個網路孔、兩側把手、狀態燈、橘色抽取扳手、空白銘板 ──
const CMPFRONT = (p, L, cx, y, zf) => {
  BOX(`${p}F`, L, cx - 2.42, cx + 2.42, y + 0.015, y + U - 0.015, zf - 0.06, zf, "bezel");
  P({ id: `${p}V`, layer: L, shape: "box", size: [0.12, 0.08, 0.02], pos: [0, 0, R2(zf + 0.006)], at: [-1, 1].flatMap((s) => XS(7, 0.75, 0.18).flatMap((dx) => [0.32, 0.66].map((u) => [R2(cx + s * dx), R2(y + U * u), 0]))), mat: "pocket" });
  P({ id: `${p}P`, layer: L, shape: "box", size: [0.24, 0.16, 0.03], pos: [0, R2(y + U * 0.5), R2(zf + 0.012)], at: [-0.42, -0.14, 0.14, 0.42].map((dx) => [R2(cx + dx), 0, 0]), mat: "steel2" });
  P({ id: `${p}H`, layer: L, shape: "box", size: [0.1, R2(U * 0.62), 0.22], pos: [0, R2(y + U * 0.5), R2(zf + 0.1)], at: [[R2(cx - 2.3), 0, 0], [R2(cx + 2.3), 0, 0]], mat: "steel2" });
  P({ id: `${p}L`, layer: L, shape: "box", size: [0.05, 0.05, 0.02], pos: [R2(cx + 0.66), 0, R2(zf + 0.01)], at: [[0, R2(y + U * 0.7), 0], [0, R2(y + U * 0.3), 0]], mat: "okLamp" });
  P({ id: `${p}T`, layer: L, shape: "box", size: [0.32, 0.07, 0.1], pos: [R2(cx - 1.95), R2(y + U * 0.16), R2(zf + 0.04)], mat: "mark" });
  P({ id: `${p}N`, layer: L, shape: "box", size: [0.36, 0.12, 0.012], pos: [R2(cx + 1.0), R2(y + U * 0.5), R2(zf + 0.006)], mat: "silk" });
  P({ id: `${p}Ts`, layer: L, shape: "cyl", size: [0.07, 0.08], pos: [0, R2(y + U * 0.5), R2(zf + 0.04)], at: [[R2(cx - 2.13), 0, 0], [R2(cx + 2.13), 0, 0]], mat: "chrome" });
  P({ id: `${p}Lp`, layer: L, shape: "box", size: [0.5, 0.03, 0.015], pos: [R2(cx + 1.0), R2(y + U * 0.22), R2(zf + 0.006)], mat: "pocket" });
  return `${p}L`;
};
// ── 機櫃內的一層（kind：cmp 運算托盤、sw 交換托盤、psu 電源層、tor 管理交換器、blank 盲板）；回傳狀態燈 id ──
const TD = 9;   // 托盤深 90 cm
const SLOT = (p, L, kind, cx, y, zf, n = 1) => {
  const h = U * n, zr = zf - TD;
  if (kind === "cmp" || kind === "sw") {
    // 12-04 r2：托盤本體改拉絲金屬、上下層之間留 0.07 縫（抽出時看得出一層一層）；上蓋分三片（接縫）、前緣深色壓條＋兩排上蓋螺絲、空白銘板、後段通風槽
    BOX(`${p}B`, L, cx - 2.2, cx + 2.2, y + 0.035, y + U - 0.035, zr, zf - 0.06, kind === "sw" ? "steel2" : "gunm");
    P({ id: `${p}S`, layer: L, shape: "box", size: [4.36, 0.012, 0.04], pos: [cx, R2(y + U - 0.03), 0], at: [0.3, 0.62].map((u) => [0, 0, R2(zf - TD * u)]), mat: "pocket" });
    P({ id: `${p}Lf`, layer: L, shape: "box", size: [4.4, 0.015, 0.25], pos: [cx, R2(y + U - 0.03), R2(zf - 0.19)], mat: "dark" });
    P({ id: `${p}Ls`, layer: L, shape: "cyl", size: [0.035, 0.012], rot: V, pos: [0, R2(y + U - 0.028), 0], at: [0.3, 0.62].flatMap((u) => [-1.9, -0.6, 0.6, 1.9].map((dx) => [R2(cx + dx), 0, R2(zf - TD * u + 0.1)])), mat: "chrome" });
    P({ id: `${p}Lb`, layer: L, shape: "box", size: [0.9, 0.01, 0.6], pos: [R2(cx - 1.2), R2(y + U - 0.03), R2(zf - TD * 0.15)], mat: "silk" });
    P({ id: `${p}Lv`, layer: L, shape: "box", size: [0.08, 0.012, 0.9], pos: [0, R2(y + U - 0.03), R2(zf - TD * 0.82)], at: XS(14, cx - 1.95, 0.3).map((x) => [x, 0, 0]), mat: "pocket" });
    P({ id: `${p}R`, layer: L, shape: "box", size: [0.05, 0.15, R2(TD * 0.92)], pos: [0, R2(y + U * 0.5), R2(zf - TD / 2 - 0.05)], at: [[R2(cx - 2.25), 0, 0], [R2(cx + 2.25), 0, 0]], mat: "steel2" });
    P({ id: `${p}Q`, layer: L, shape: "cyl", size: [0.08, 0.65], pos: [0, R2(y + U * 0.5), R2(zr - 0.325)], at: [[R2(cx - 1.95), 0, 0], [R2(cx + 1.95), 0, 0]], mat: "chrome" });
  }
  if (kind === "cmp") return CMPFRONT(p, L, cx, y, zf);
  if (kind === "sw") {
    BOX(`${p}F`, L, cx - 2.42, cx + 2.42, y + 0.015, y + U - 0.015, zf - 0.06, zf, "gunm");
    P({ id: `${p}P`, layer: L, shape: "box", size: [0.3, 0.2, 0.03], pos: [0, R2(y + U * 0.5), R2(zf + 0.012)], at: XS(8, cx - 1.47, 0.42).map((x) => [x, 0, 0]), mat: "pocket" });
    P({ id: `${p}Pc`, layer: L, shape: "box", size: [0.34, 0.03, 0.035], pos: [0, R2(y + U * 0.5 + 0.115), R2(zf + 0.014)], at: XS(8, cx - 1.47, 0.42).map((x) => [x, 0, 0]), mat: "steel2" });
    P({ id: `${p}L`, layer: L, shape: "box", size: [0.04, 0.04, 0.02], pos: [0, R2(y + U * 0.2), R2(zf + 0.01)], at: XS(8, cx - 1.47, 0.42).map((x) => [x, 0, 0]), mat: "okLamp" });
    P({ id: `${p}H`, layer: L, shape: "box", size: [0.1, R2(U * 0.62), 0.22], pos: [0, R2(y + U * 0.5), R2(zf + 0.1)], at: [[R2(cx - 2.3), 0, 0], [R2(cx + 2.3), 0, 0]], mat: "steel2" });
    P({ id: `${p}T`, layer: L, shape: "box", size: [0.07, 0.24, 0.1], pos: [R2(cx + 2.05), R2(y + U * 0.5), R2(zf + 0.04)], mat: "mark" });
    return `${p}L`;
  }
  if (kind === "psu") {
    BOX(`${p}B`, L, cx - 2.2, cx + 2.2, y + 0.02, y + U - 0.02, zf - 7, zf - 0.06, "rack");
    BOX(`${p}F`, L, cx - 2.42, cx + 2.42, y + 0.01, y + U - 0.01, zf - 0.06, zf - 0.02, "dark");
    const px = XS(6, cx - 1.95, 0.78);
    P({ id: `${p}M`, layer: L, shape: "box", size: [0.72, R2(U - 0.07), 0.05], pos: [0, R2(y + U / 2), R2(zf + 0.0)], at: px.map((x) => [x, 0, 0]), mat: "steel2" });
    P({ id: `${p}G`, layer: L, shape: "tube", size: [0.14, 0.11, 0.03], pos: [0, R2(y + U / 2), R2(zf + 0.03)], at: px.map((x) => [R2(x - 0.15), 0, 0]), mat: "dark" });
    P({ id: `${p}Gx`, layer: L, shape: "box", size: [0.24, 0.02, 0.02], pos: [0, R2(y + U / 2), R2(zf + 0.035)], at: px.map((x) => [R2(x - 0.15), 0, 0]), mat: "dark" });
    P({ id: `${p}H`, layer: L, shape: "box", size: [0.06, R2(U * 0.55), 0.1], pos: [0, R2(y + U / 2), R2(zf + 0.06)], at: px.map((x) => [R2(x + 0.28), 0, 0]), mat: "dark" });
    P({ id: `${p}L`, layer: L, shape: "box", size: [0.05, 0.04, 0.02], pos: [0, R2(y + U * 0.75), R2(zf + 0.03)], at: px.map((x) => [R2(x + 0.12), 0, 0]), mat: "okLamp" });
    return `${p}L`;
  }
  if (kind === "tor") {
    BOX(`${p}F`, L, cx - 2.42, cx + 2.42, y + 0.015, y + U - 0.015, zf - 4, zf, "rack");
    P({ id: `${p}P`, layer: L, shape: "box", size: [0.13, 0.11, 0.03], pos: [0, 0, R2(zf + 0.01)], at: Array.from({ length: 40 }, (_, i) => [R2(cx - 1.95 + (i >> 1) * 0.17), R2(y + ((i & 1) ? 0.3 : 0.15)), 0]), mat: "steel2" });
    P({ id: `${p}L`, layer: L, shape: "box", size: [0.04, 0.03, 0.02], pos: [0, R2(y + 0.4), R2(zf + 0.01)], at: XS(10, cx - 1.95, 0.34).map((x) => [x, 0, 0]), mat: "okLamp" });
    P({ id: `${p}E`, layer: L, shape: "box", size: [0.1, R2(U * 0.6), 0.12], pos: [0, R2(y + U / 2), R2(zf + 0.06)], at: [[R2(cx - 2.33), 0, 0], [R2(cx + 2.33), 0, 0]], mat: "steel2" });
    return `${p}L`;
  }
  // 盲板：2U 以下打孔；4U 實心封板（橫向壓筋、兩側把手、四角螺絲）
  BOX(`${p}F`, L, cx - 2.42, cx + 2.42, y + 0.015, y + h - 0.015, zf - 0.05, zf - 0.01, "bezel");
  if (n <= 2) P({ id: `${p}V`, layer: L, shape: "box", size: [0.09, 0.09, 0.02], pos: [0, 0, R2(zf - 0.003)], at: Array.from({ length: 22 * Math.max(1, n - 1) }, (_, i) => [R2(cx - 1.9 + (i % 22) * 0.18), R2(y + h * ((Math.floor(i / 22) + 1) / Math.max(2, n))), 0]), mat: "pocket" });
  else { P({ id: `${p}V`, layer: L, shape: "box", size: [4.3, 0.06, 0.03], pos: [cx, 0, R2(zf + 0.0)], at: [0.25, 0.5, 0.75].map((u) => [0, R2(y + h * u), 0]), mat: "seam" });
    P({ id: `${p}Hd`, layer: L, shape: "box", size: [0.1, R2(h * 0.4), 0.18], pos: [0, R2(y + h / 2), R2(zf + 0.08)], at: [[R2(cx - 2.25), 0, 0], [R2(cx + 2.25), 0, 0]], mat: "steel2" }); }
  P({ id: `${p}Sc`, layer: L, shape: "cyl", size: [0.05, 0.03], pos: [0, 0, R2(zf)], at: [[R2(cx - 2.3), R2(y + 0.15), 0], [R2(cx + 2.3), R2(y + 0.15), 0], [R2(cx - 2.3), R2(y + h - 0.15), 0], [R2(cx + 2.3), R2(y + h - 0.15), 0]], mat: "chrome" });
  return null;
};
// ── 整櫃機櫃（NVL72 外觀；0.6 m 寬 × 2.3 m 高 × 1.2 m 深；正面朝 +z）──
// 由下到上：盲板 2U、電源層 ×4、運算托盤 ×8、交換托盤 ×9、運算托盤 ×10、電源層 ×4、盲板、管理交換器 ×2、盲板。
// 機櫃：底座＋腳輪＋水平腳、四立柱、頂板穿管孔、左側板（通風條、門閂）、右側敞開（三根橫撐，看得到托盤側面與背面）、前後安裝立軌（方孔）、
// 每層外滑軌、背面兩根直立液冷分歧管（藍＝進水、橘＝回水）＋每層快接頭、中央直流匯流排、交換背板匣。
// opts：y0 底高；trayLayer(kind, group, idx)；trayDz(kind, group, idx)；hose：'cap'｜{ back, down }｜'floor'
const RACK72 = (id, layer, cx, cz, o = {}) => {
  const W = 6, D = 12, HT = 23, y0 = o.y0 ?? 0, x0 = cx - W / 2, x1 = cx + W / 2, z0 = cz - D / 2, z1 = cz + D / 2;
  const yb = y0 + 0.45, H = HT - 0.7, yTop = y0 + HT, L = layer;
  BOX(`${id}Base`, L, x0 + 0.1, x1 - 0.1, y0 + 0.16, yb, z0 + 0.1, z1 - 0.1, "rack");
  P({ id: `${id}Cst`, layer: L, shape: "cyl", size: [0.15, 0.12], rot: HX, pos: [0, R2(y0 + 0.15), 0], at: C4(cx, cz, W / 2 - 0.6, D / 2 - 0.7), mat: "rubber" });
  P({ id: `${id}CstB`, layer: L, shape: "box", size: [0.2, 0.06, 0.3], pos: [0, R2(y0 + 0.3), 0], at: C4(cx, cz, W / 2 - 0.6, D / 2 - 0.7), mat: "steel" });
  P({ id: `${id}Lvl`, layer: L, shape: "cyl", size: [0.16, 0.16], rot: V, pos: [0, R2(y0 + 0.08), 0], at: C4(cx, cz, W / 2 - 0.3, D / 2 - 0.3), mat: "steel" });
  P({ id: `${id}Post`, layer: L, shape: "box", size: [0.25, R2(H), 0.25], pos: [0, R2(yb + H / 2), 0], at: C4(cx, cz, W / 2 - 0.125, D / 2 - 0.125), mat: "rack" });
  BOX(`${id}Top`, L, x0, x1, yb + H, yTop, z0, z1, "rack");
  P({ id: `${id}TopS`, layer: L, shape: "box", size: [R2(W), 0.012, 0.04], pos: [cx, R2(yTop + 0.006), 0], at: [-3, 0, 3].map((dz) => [0, 0, R2(cz + dz)]), mat: "seam" });
  P({ id: `${id}TopG`, layer: L, shape: "tube", size: [0.34, 0.24, 0.04], rot: V, pos: [0, R2(yTop + 0.02), R2(z0 + 0.85)], at: [[R2(cx - 1.95), 0, 0], [R2(cx + 1.95), 0, 0]], mat: "rubber" });
  P({ id: `${id}TopC`, layer: L, shape: "box", size: [1.4, 0.03, 0.8], pos: [cx, R2(yTop + 0.015), R2(z0 + 1.6)], mat: "pocket" });
  P({ id: `${id}Eye`, layer: L, shape: "tube", size: [0.16, 0.09, 0.06], pos: [0, R2(yTop + 0.16), 0], at: C4(cx, cz, W / 2 - 0.4, D / 2 - 0.6), mat: "steel" });
  // 左側板＋通風條＋門閂＋接縫
  BOX(`${id}SideL`, L, x0 - 0.06, x0, yb, yb + H, z0 + 0.15, z1 - 0.15, "rack");
  P({ id: `${id}SideV`, layer: L, shape: "box", size: [0.02, 0.05, 1.6], pos: [R2(x0 - 0.07), 0, 0], at: Array.from({ length: 22 }, (_, i) => [0, R2(yb + 1 + (i % 11) * 1.9), R2(cz + (i < 11 ? -2.6 : 2.6))]), mat: "pocket" });
  P({ id: `${id}SideJ`, layer: L, shape: "box", size: [0.02, R2(H), 0.04], pos: [R2(x0 - 0.065), R2(yb + H / 2), R2(cz)], mat: "seam" });
  P({ id: `${id}SideK`, layer: L, shape: "box", size: [0.05, 0.7, 0.22], pos: [R2(x0 - 0.09), R2(yb + H * 0.52), R2(z1 - 1.0)], mat: "chrome" });
  // 右側敞開：三根橫撐
  P({ id: `${id}Brace`, layer: L, shape: "box", size: [0.12, 0.2, R2(D - 0.5)], pos: [R2(x1 - 0.06), 0, R2(cz)], at: [0.02, 0.5, 0.98].map((u) => [0, R2(yb + H * u), 0]), mat: "rack" });
  // 前後安裝立軌（方孔）
  for (const [k, z] of [["F", z1 - 0.6], ["B", z0 + 0.6]]) {
    P({ id: `${id}Rl${k}`, layer: L, shape: "box", size: [0.14, R2(H), 0.08], pos: [0, R2(yb + H / 2), R2(z)], at: [[R2(cx - 2.36), 0, 0], [R2(cx + 2.36), 0, 0]], mat: "steel2" });
    P({ id: `${id}Hl${k}`, layer: L, shape: "box", size: [0.06, 0.06, 0.02], pos: [0, 0, R2(z + 0.045)], at: Array.from({ length: Math.floor(H / U) * 2 }, (_, i) => [R2(cx + ((i & 1) ? 2.36 : -2.36)), R2(yb + 0.22 + (i >> 1) * U), 0]), mat: "pocket" });
  }
  // 層
  const zf = z1 - 0.45, seq = [["blank", 1, 2], ["psu", 4], ["cmp", 8, 1, "bot"], ["sw", 9, 1, "mid"], ["cmp", 10, 1, "top"], ["psu", 4], ["blank", 1, 1], ["tor", 2], ["psu", 4], ["blank", 1, 4]];   // 12-04 r3：頂部原本兩塊打孔盲板（看起來像缺件）改成電源層＋一塊實心封板
  const trays = [], leds = [], rails = [];
  let y = yb + 0.3, k = 0;
  for (const [kind, n, nu = 1, group] of seq) for (let i = 0; i < n; i++) {
    const p = `${id}${kind === "cmp" ? "C" : kind === "sw" ? "W" : kind === "psu" ? "P" : kind === "tor" ? "N" : "K"}${k++}`;
    const idx = group === "mid" ? i : n - 1 - i;   // 組內由上往下編號（top0＝最上層）
    const lay = group ? (o.trayLayer?.(kind, group, idx) ?? L) : L, n0 = parts.length;
    const led = SLOT(p, lay, kind, cx, y, zf, nu);
    if (led) leds.push(led);
    if (group) {
      rails.push(R2(y + U * 0.5));
      const dz = o.trayDz?.(kind, group, idx) ?? 0;
      if (dz) SHIFT(n0, 0, 0, dz);
      trays.push({ kind, group, idx, layer: lay, y: R2(y), ids: parts.slice(n0).map((q) => q.id) });
    }
    y += U * nu;
  }
  P({ id: `${id}Slide`, layer: L, shape: "box", size: [0.06, 0.14, R2(D - 1.5)], pos: [0, 0, R2(cz - 0.1)], at: rails.flatMap((ry) => [[R2(cx - 2.32), ry, 0], [R2(cx + 2.32), ry, 0]]), mat: "steel2" });
  // 背面：分歧管（藍進、橘回）＋每層快接頭＋管夾支架
  const zm = R2(z0 + 0.85), mx = [R2(cx - 1.95), R2(cx + 1.95)], mm = ["pipeBlue", "cond"];
  mx.forEach((x, s) => {
    VC(`${id}Man${s}`, L, 0.22, yb + 0.4, yTop + 0.2, mm[s], { x, z: zm });
    P({ id: `${id}ManCap${s}`, layer: L, shape: "cyl", size: [0.26, 0.12], rot: V, pos: [x, R2(yb + 0.36), zm], mat: "steel" });
    P({ id: `${id}Qd${s}`, layer: L, shape: "cyl", size: [0.08, 0.75], pos: [x, 0, R2(z0 + 1.445)], at: rails.map((ry) => [0, ry, 0]), mat: "chrome" });
    P({ id: `${id}QdC${s}`, layer: L, shape: "tube", size: [0.12, 0.075, 0.12], pos: [x, 0, R2(z0 + 1.76)], at: rails.map((ry) => [0, ry, 0]), mat: mm[s] });
    P({ id: `${id}ManCl${s}`, layer: L, shape: "tube", size: [0.29, 0.22, 0.12], rot: V, pos: [x, 0, zm], at: [0.1, 0.35, 0.6, 0.85].map((u) => [0, R2(yb + H * u), 0]), mat: "dark" });
    P({ id: `${id}ManBr${s}`, layer: L, shape: "box", size: [0.5, 0.1, 0.1], pos: [R2(x + (s ? 0.37 : -0.37)), 0, zm], at: [0.1, 0.35, 0.6, 0.85].map((u) => [0, R2(yb + H * u), 0]), mat: "steel" });
    P({ id: `${id}ManBz${s}`, layer: L, shape: "box", size: [0.1, 0.1, 0.32], pos: [R2(cx + (s ? 2.36 : -2.36)), 0, R2(z0 + 0.72)], at: [0.1, 0.35, 0.6, 0.85].map((u) => [0, R2(yb + H * u), 0]), mat: "steel" });
  });
  // 中央直流匯流排（銅）＋絕緣座、交換背板匣
  BOX(`${id}Bus`, L, cx - 0.16, cx + 0.16, yb + 0.6, yb + H - 0.6, z0 + 0.5, z0 + 0.7, "cuB");
  P({ id: `${id}BusI`, layer: L, shape: "box", size: [0.4, 0.2, 0.15], pos: [cx, 0, R2(z0 + 0.42)], at: [0.1, 0.3, 0.5, 0.7, 0.9].map((u) => [0, R2(yb + H * u), 0]), mat: "ceram" });
  const ySw0 = rails[8] - U / 2, ySw1 = rails[16] + U / 2;
  P({ id: `${id}Spine`, layer: L, shape: "box", size: [0.42, R2(ySw1 - ySw0 + 0.6), 0.5], pos: [0, R2((ySw0 + ySw1) / 2), R2(z0 + 1.25)], at: [-1.1, -0.45, 0.45, 1.1].map((dx) => [R2(cx + dx), 0, 0]), mat: "dark" });
  P({ id: `${id}SpineH`, layer: L, shape: "box", size: [0.3, 0.06, 0.1], pos: [0, 0, R2(z0 + 1.52)], at: [-1.1, -0.45, 0.45, 1.1].flatMap((dx) => [ySw0, ySw1].map((yy) => [R2(cx + dx), R2(yy), 0])), mat: "mark" });
  // 頂部管線
  const h = o.hose ?? "cap";
  mx.forEach((x, s) => {
    if (h === "cap") {
      BOX(`${id}Vlv${s}`, L, x - 0.24, x + 0.24, yTop + 0.2, yTop + 0.55, zm - 0.24, zm + 0.24, "chrome");
      P({ id: `${id}VlvH${s}`, layer: L, shape: "box", size: [0.1, 0.08, 0.7], pos: [x, R2(yTop + 0.6), R2(zm + 0.3)], mat: "mark" });
      VC(`${id}Stub${s}`, L, 0.2, yTop + 0.55, yTop + 0.95, mm[s], { x, z: zm });
      VC(`${id}Plug${s}`, L, 0.25, yTop + 0.95, yTop + 1.15, "rubber", { x, z: zm });
    } else {
      const back = h.back ?? 3, yd = h.down ?? yTop - 4, pts = [[x, R2(yTop + 0.2), zm], [x, R2(yTop + 1.4 + s * 0.6), zm], [x, R2(yTop + 1.4 + s * 0.6), R2(zm - back)], [x, R2(yd), R2(zm - back)]];
      PIPE(`${id}Ho${s}`, L, pts, 0.2, mm[s], { jmat: "steel" });
      CLAMPS(`${id}HoC${s}`, L, pts, 0.2, 1.4);
      BOX(`${id}Vlv${s}`, L, x - 0.24, x + 0.24, yTop + 0.3, yTop + 0.65, zm - 0.24, zm + 0.24, "chrome");
      P({ id: `${id}VlvH${s}`, layer: L, shape: "box", size: [0.1, 0.08, 0.7], pos: [x, R2(yTop + 0.7), R2(zm + 0.3)], mat: "mark" });
    }
  });
  return { x0, x1, z0, z1, yTop, zf, trays, leds, ids: trays.map((t) => t.ids) };
};

// ── 開蓋托盤（1U 運算托盤，看得到主板、冷板、管線）：底盤、側牆、後牆、前面板；主板＋兩塊超級晶片區各三片冷板（銅底＋鍍鎳上蓋＋接頭＋四角螺絲）；
//   冷板之間的進回水軟管（彎頭、管夾）接到托盤後方分水塊與兩個快接頭；前端兩張網路卡（散熱片）、後端電源板＋銅匯流夾 ──
const TRAYOPEN = (p, L, cx, y0, zf, o = {}) => {
  const d = o.d ?? 8.6, zr = zf - d;
  BOX(`${p}Pan`, L, cx - 2.2, cx + 2.2, y0, y0 + 0.04, zr, zf - 0.06, "steel2");
  P({ id: `${p}Wl`, layer: L, shape: "box", size: [0.04, 0.4, R2(d - 0.06)], pos: [0, R2(y0 + 0.2), R2(zr + (d - 0.06) / 2)], at: [[R2(cx - 2.18), 0, 0], [R2(cx + 2.18), 0, 0]], mat: "steel2" });
  BOX(`${p}Wb`, L, cx - 2.2, cx + 2.2, y0, y0 + 0.4, zr, zr + 0.04, "steel2");
  P({ id: `${p}Rl`, layer: L, shape: "box", size: [0.05, 0.15, R2(d * 0.9)], pos: [0, R2(y0 + 0.2), R2(zf - d / 2)], at: [[R2(cx - 2.23), 0, 0], [R2(cx + 2.23), 0, 0]], mat: "steel" });
  CMPFRONT(p, L, cx, y0, zf);
  BOX(`${p}Mb`, L, cx - 2.05, cx + 2.05, y0 + 0.1, y0 + 0.14, zf - 7.4, zf - 1.3, "pcbT");
  P({ id: `${p}So`, layer: L, shape: "cyl", size: [0.07, 0.06], rot: V, pos: [0, R2(y0 + 0.07), 0], at: [-1.9, 0, 1.9].flatMap((dx) => [-7.2, -4.3, -1.5].map((dz) => [R2(cx + dx), 0, R2(zf + dz)])), mat: "steel" });
  // 冷板：兩區 × 三片（繪圖晶片、處理器、繪圖晶片）
  const CP = [-1.02, 1.02].flatMap((dx) => [[-6.4, 1.05], [-4.75, 0.8], [-3.1, 1.05]].map(([dz, s]) => [R2(cx + dx), R2(zf + dz), s]));
  const yb = y0 + 0.14;
  CP.forEach(([x, z, s], i) => {
    P({ id: `${p}Cu${i}`, layer: L, shape: "box", size: [s, 0.08, s], pos: [x, R2(yb + 0.04), z], mat: "cu" });
    P({ id: `${p}Ni${i}`, layer: L, shape: "box", size: [R2(s * 0.84), 0.12, R2(s * 0.84)], pos: [x, R2(yb + 0.14), z], mat: "nickel" });
  });
  P({ id: `${p}CpS`, layer: L, shape: "cyl", size: [0.045, 0.06], rot: V, pos: [0, R2(yb + 0.11), 0], at: CP.flatMap(([x, z, s]) => C4(x, z, s * 0.44, s * 0.44)), mat: "chrome" });
  P({ id: `${p}CpF`, layer: L, shape: "cyl", size: [0.06, 0.16], rot: V, pos: [0, R2(yb + 0.28), 0], at: CP.flatMap(([x, z]) => [[R2(x - 0.2), 0, z], [R2(x + 0.2), 0, z]]), mat: "chrome" });
  const yr = R2(yb + 0.42);
  [-1.02, 1.02].forEach((dx, h) => [[-0.2, "pipeBlue"], [0.2, "cond"]].forEach(([o2, m], k) => {
    const x = R2(cx + dx + o2), pts = [[x, R2(yb + 0.36), R2(zf - 3.1)], [x, yr, R2(zf - 3.1)], [x, yr, R2(zf - 7.7)], [R2(cx + (k ? 0.35 : -0.35)), yr, R2(zf - 7.7)]];
    PIPE(`${p}T${h}${k}`, L, pts, 0.05, m, { jmat: "steel" });
    P({ id: `${p}Td${h}${k}`, layer: L, shape: "cyl", size: [0.05, 0.08], rot: V, pos: [0, R2(yb + 0.38), 0], at: [-6.4, -4.75].map((dz) => [x, 0, R2(zf + dz)]), mat: m });
    P({ id: `${p}Tc${h}${k}`, layer: L, shape: "tube", size: [0.08, 0.05, 0.06], pos: [x, yr, 0], at: [-5.55, -3.9].map((dz) => [0, 0, R2(zf + dz)]), mat: "dark" });
  }));
  BOX(`${p}Blk`, L, cx - 0.6, cx + 0.6, y0 + 0.14, y0 + 0.4, zr + 0.25, zr + 0.75, "steel2");
  P({ id: `${p}BlkQ`, layer: L, shape: "cyl", size: [0.08, 0.4], pos: [0, R2(y0 + 0.27), R2(zr + 0.05)], at: [[R2(cx - 0.35), 0, 0], [R2(cx + 0.35), 0, 0]], mat: "chrome" });
  P({ id: `${p}BlkC`, layer: L, shape: "tube", size: [0.12, 0.08, 0.1], pos: [0, R2(y0 + 0.27), R2(zr - 0.05)], at: [[R2(cx - 0.35), 0, 0]], mat: "pipeBlue" });
  P({ id: `${p}BlkC2`, layer: L, shape: "tube", size: [0.12, 0.08, 0.1], pos: [R2(cx + 0.35), R2(y0 + 0.27), R2(zr - 0.05)], mat: "cond" });
  // 網路卡（兩張，直立小板＋散熱鰭片）、後端電源板（電感、銅匯流夾）
  P({ id: `${p}Nic`, layer: L, shape: "box", size: [0.05, 0.3, 0.9], pos: [0, R2(y0 + 0.3), R2(zf - 0.75)], at: [[R2(cx - 0.4), 0, 0], [R2(cx + 0.4), 0, 0]], mat: "pcbT" });
  P({ id: `${p}NicF`, layer: L, shape: "box", size: [0.03, 0.2, 0.6], pos: [0, R2(y0 + 0.3), R2(zf - 0.75)], at: [-0.5, -0.45, -0.4, -0.35, 0.35, 0.4, 0.45, 0.5].map((dx) => [R2(cx + dx), 0, 0]), mat: "alu" });
  BOX(`${p}Pdb`, L, cx - 1.9, cx + 1.9, y0 + 0.1, y0 + 0.14, zr + 0.8, zr + 1.4, "pcbT");
  P({ id: `${p}PdbL`, layer: L, shape: "box", size: [0.22, 0.16, 0.22], pos: [0, R2(y0 + 0.22), R2(zr + 1.1)], at: XS(6, cx - 1.7, 0.27).concat(XS(5, cx + 0.6, 0.27)).map((x) => [x, 0, 0]), mat: "dark" });
  BOX(`${p}PdbB`, L, cx + 1.55, cx + 1.85, y0 + 0.14, y0 + 0.36, zr + 0.06, zr + 0.6, "cuB");
};

// ── 推車（1 單位≈10 cm）：鋼板車台＋防滑膠墊＋周邊防撞膠條、車尾 U 形推把（包膠握把）、四顆腳輪（叉架、轉盤、輪子轉軸垂直於推進方向）──
const CR = 0.6;   // 腳輪半徑 6 cm
const CARTS = (id, L, x, z, w, d, o = {}) => {
  const ax = o.axle ?? "z", tail = o.tail ?? [-1, 0], yd = R2(2 * CR + 0.35), top = R2(yd + 0.3);
  BOX(`${id}Dk`, L, x - w / 2, x + w / 2, yd, yd + 0.3, z - d / 2, z + d / 2, "steel2");
  BOX(`${id}Mat`, L, x - w / 2 + 0.15, x + w / 2 - 0.15, top, top + 0.05, z - d / 2 + 0.15, z + d / 2 - 0.15, "rubber");
  P({ id: `${id}BpX`, layer: L, shape: "box", size: [R2(w + 0.12), 0.22, 0.12], pos: [x, R2(yd + 0.15), 0], at: [[0, 0, R2(z - d / 2 - 0.06)], [0, 0, R2(z + d / 2 + 0.06)]], mat: "rubber" });
  P({ id: `${id}BpZ`, layer: L, shape: "box", size: [0.12, 0.22, R2(d)], pos: [0, R2(yd + 0.15), z], at: [[R2(x - w / 2 - 0.06), 0, 0], [R2(x + w / 2 + 0.06), 0, 0]], mat: "rubber" });
  // 推把
  const [tx, tz] = tail, hy0 = top, hy1 = R2(top + 7.5);
  if (tx) { const hx = R2(x + tx * (w / 2 - 0.25)); P({ id: `${id}HdV`, layer: L, shape: "cyl", size: [0.12, R2(hy1 - hy0)], rot: V, pos: [hx, R2((hy0 + hy1) / 2), 0], at: [[0, 0, R2(z - d / 2 + 0.5)], [0, 0, R2(z + d / 2 - 0.5)]], mat: "steel" });
    ZC(`${id}HdB`, L, 0.14, z - d / 2 + 0.5, z + d / 2 - 0.5, hx, hy1, "steel"); ZC(`${id}HdG`, L, 0.19, z - d / 4, z + d / 4, hx, hy1, "rubber");
    P({ id: `${id}HdP`, layer: L, shape: "box", size: [0.5, 0.08, 0.5], pos: [hx, R2(top + 0.04), 0], at: [[0, 0, R2(z - d / 2 + 0.5)], [0, 0, R2(z + d / 2 - 0.5)]], mat: "steel" }); }
  else { const hz = R2(z + tz * (d / 2 - 0.25)); P({ id: `${id}HdV`, layer: L, shape: "cyl", size: [0.12, R2(hy1 - hy0)], rot: V, pos: [0, R2((hy0 + hy1) / 2), hz], at: [[R2(x - w / 2 + 0.5), 0, 0], [R2(x + w / 2 - 0.5), 0, 0]], mat: "steel" });
    HXC(`${id}HdB`, L, 0.14, x - w / 2 + 0.5, x + w / 2 - 0.5, hy1, hz, "steel"); HXC(`${id}HdG`, L, 0.19, x - w / 4, x + w / 4, hy1, hz, "rubber");
    P({ id: `${id}HdP`, layer: L, shape: "box", size: [0.5, 0.08, 0.5], pos: [0, R2(top + 0.04), hz], at: [[R2(x - w / 2 + 0.5), 0, 0], [R2(x + w / 2 - 0.5), 0, 0]], mat: "steel" }); }
  // 腳輪
  const wl = [];
  C4(x, z, w / 2 - 0.7, d / 2 - 0.7).forEach(([wx, , wz], k) => {
    P({ id: `${id}Sw${k}`, layer: L, shape: "cyl", size: [0.38, 0.1], rot: V, pos: [wx, R2(yd - 0.05), wz], mat: "steel" });
    P({ id: `${id}Fk${k}`, layer: L, shape: "box", size: ax === "z" ? [0.5, R2(yd - 0.1 - CR), 0.06] : [0.06, R2(yd - 0.1 - CR), 0.5], pos: [wx, R2((yd - 0.1 + CR) / 2), wz], at: ax === "z" ? [[0, 0, -0.2], [0, 0, 0.2]] : [[-0.2, 0, 0], [0.2, 0, 0]], mat: "steel" });
    wl.push(WHEEL(`${id}W${k}`, L, wx, CR, wz, CR, 0.28, ax, { rim: "panel2" }));
  });
  return { top: R2(top + 0.05), whl: WJOIN(...wl) };
};

// 空的 1U 機殼（鈑金底盤、側牆、後牆＋開孔、前面板、內滑軌、主板支柱、走線槽）
const CHASSIS = (p, L, cx, y0, zf, d = 8.6) => {
  const zr = zf - d;
  BOX(`${p}Pan`, L, cx - 2.2, cx + 2.2, y0, y0 + 0.04, zr, zf - 0.06, "steel2");
  P({ id: `${p}Wl`, layer: L, shape: "box", size: [0.04, 0.4, R2(d - 0.06)], pos: [0, R2(y0 + 0.2), R2(zr + (d - 0.06) / 2)], at: [[R2(cx - 2.18), 0, 0], [R2(cx + 2.18), 0, 0]], mat: "steel2" });
  BOX(`${p}Wb`, L, cx - 2.2, cx + 2.2, y0, y0 + 0.4, zr, zr + 0.04, "steel2");
  P({ id: `${p}WbH`, layer: L, shape: "box", size: [0.6, 0.22, 0.02], pos: [0, R2(y0 + 0.22), R2(zr + 0.05)], at: [-1.3, 0, 1.3].map((dx) => [R2(cx + dx), 0, 0]), mat: "pocket" });
  P({ id: `${p}Rl`, layer: L, shape: "box", size: [0.05, 0.15, R2(d * 0.9)], pos: [0, R2(y0 + 0.2), R2(zf - d / 2)], at: [[R2(cx - 2.23), 0, 0], [R2(cx + 2.23), 0, 0]], mat: "steel" });
  CMPFRONT(p, L, cx, y0, zf);
  P({ id: `${p}So`, layer: L, shape: "cyl", size: [0.07, 0.08], rot: V, pos: [0, R2(y0 + 0.08), 0], at: [-1.9, 0, 1.9].flatMap((dx) => [-7.2, -4.3, -1.5].map((dz) => [R2(cx + dx), 0, R2(zf + dz)])), mat: "chrome" });
  P({ id: `${p}Rib`, layer: L, shape: "box", size: [4.2, 0.03, 0.08], pos: [cx, R2(y0 + 0.055), 0], at: [-5.8, -2.9].map((dz) => [0, 0, R2(zf + dz)]), mat: "steel" });
  // 12-04 r4：中央走線槽改淺色鈑金槽（槽底＋兩側壁＋卡扣），不再是一條黑色實心長條
  BOX(`${p}Duct`, L, cx - 0.3, cx + 0.3, y0 + 0.04, y0 + 0.06, zr + 0.3, zf - 2.5, "steel2");
  P({ id: `${p}DuctW`, layer: L, shape: "box", size: [0.02, 0.14, R2(d - 2.8)], pos: [0, R2(y0 + 0.11), R2((zr + 0.3 + zf - 2.5) / 2)], at: [[R2(cx - 0.29), 0, 0], [R2(cx + 0.29), 0, 0]], mat: "steel2" });
  P({ id: `${p}DuctC`, layer: L, shape: "box", size: [0.6, 0.02, 0.08], pos: [cx, R2(y0 + 0.19), 0], at: XS(4, zr + 0.8, (d - 3.8) / 3).map((z) => [0, 0, R2(z)]), mat: "rubber" });
  // 12-04 r3（機構必改 4）：側板外側通風長孔兩排、側板與導軌螺絲、內部兩道縱向隔板、中段橫向風扇隔牆（四個風扇開口＋護圈）、
  // 後牆電源與網路開孔框、線材束帶座、隔板摺邊
  P({ id: `${p}SV`, layer: L, shape: "box", size: [0.012, 0.06, 0.35], pos: [0, 0, 0], at: [cx - 2.205, cx + 2.205].flatMap((x) => XS(12, zr + 0.8, 0.55).flatMap((z) => [0.16, 0.28].map((y) => [R2(x), R2(y0 + y), z]))), mat: "pocket" });
  P({ id: `${p}SS`, layer: L, shape: "cyl", size: [0.035, 0.02], rot: HX, pos: [0, R2(y0 + 0.2), 0], at: [cx - 2.255, cx + 2.255].flatMap((x) => XS(5, zr + 0.6, (d - 1.2) / 4).map((z) => [R2(x), 0, R2(z)])), mat: "chrome" });
  P({ id: `${p}Dv`, layer: L, shape: "box", size: [0.03, 0.3, R2(d * 0.55)], pos: [0, R2(y0 + 0.19), R2(zr + d * 0.3)], at: [[R2(cx - 0.95), 0, 0], [R2(cx + 0.95), 0, 0]], mat: "steel2" });
  P({ id: `${p}DvF`, layer: L, shape: "box", size: [0.12, 0.02, R2(d * 0.55)], pos: [0, R2(y0 + 0.34), R2(zr + d * 0.3)], at: [[R2(cx - 0.95), 0, 0], [R2(cx + 0.95), 0, 0]], mat: "steel2" });
  BOX(`${p}Bh`, L, cx - 2.16, cx + 2.16, y0 + 0.04, y0 + 0.38, zf - 2.45, zf - 2.4, "steel2");
  P({ id: `${p}BhF`, layer: L, shape: "tube", size: [0.16, 0.12, 0.06], pos: [0, R2(y0 + 0.21), R2(zf - 2.42)], at: [-1.5, -0.5, 0.5, 1.5].map((dx) => [R2(cx + dx), 0, 0]), mat: "dark" });
  P({ id: `${p}BhG`, layer: L, shape: "box", size: [0.26, 0.015, 0.02], pos: [0, R2(y0 + 0.21), R2(zf - 2.38)], at: [-1.5, -0.5, 0.5, 1.5].map((dx) => [R2(cx + dx), 0, 0]), mat: "dark" });
  P({ id: `${p}WbF`, layer: L, shape: "box", size: [0.66, 0.03, 0.03], pos: [0, 0, R2(zr + 0.06)], at: [-1.3, 0, 1.3].flatMap((dx) => [0.1, 0.34].map((y) => [R2(cx + dx), R2(y0 + y), 0])), mat: "steel" });
  P({ id: `${p}Tie`, layer: L, shape: "box", size: [0.12, 0.03, 0.12], pos: [0, R2(y0 + 0.055), 0], at: [-1.6, 1.6].flatMap((dx) => [-6.5, -4.0, -1.8].map((dz) => [R2(cx + dx), 0, R2(zf + dz)])), mat: "rubber" });
};
// 冷板（單片，平放）：銅底板＋鍍鎳上蓋＋四角固定螺絲彈簧＋進出水接頭（藍／橘環）
const COLDPLATE = (p, L, x, y, z, s = 1.6) => {
  BOX(`${p}Cu`, L, x - s / 2, x + s / 2, y, y + 0.12, z - s / 2, z + s / 2, "cu");
  BOX(`${p}Ni`, L, x - s * 0.4, x + s * 0.4, y + 0.12, y + 0.3, z - s * 0.4, z + s * 0.4, "nickel");
  P({ id: `${p}Sc`, layer: L, shape: "cyl", size: [0.07, 0.2], rot: V, pos: [0, R2(y + 0.22), 0], at: C4(x, z, s * 0.44, s * 0.44), mat: "chrome" });
  P({ id: `${p}Sp`, layer: L, shape: "tube", size: [0.1, 0.07, 0.12], rot: V, pos: [0, R2(y + 0.18), 0], at: C4(x, z, s * 0.44, s * 0.44), mat: "steel" });
  P({ id: `${p}Fit`, layer: L, shape: "cyl", size: [0.09, 0.35], pos: [0, R2(y + 0.21), R2(z - s * 0.4 - 0.17)], at: [[R2(x - s * 0.18), 0, 0], [R2(x + s * 0.18), 0, 0]], mat: "chrome" });
  P({ id: `${p}FiA`, layer: L, shape: "tube", size: [0.13, 0.09, 0.1], pos: [R2(x - s * 0.18), R2(y + 0.21), R2(z - s * 0.4 - 0.3)], mat: "pipeBlue" });
  P({ id: `${p}FiB`, layer: L, shape: "tube", size: [0.13, 0.09, 0.1], pos: [R2(x + s * 0.18), R2(y + 0.21), R2(z - s * 0.4 - 0.3)], mat: "cond" });
  P({ id: `${p}Ch`, layer: L, shape: "box", size: [R2(s * 0.7), 0.02, 0.05], pos: [x, R2(y + 0.31), 0], at: [-0.2, 0, 0.2].map((u) => [0, 0, R2(z + u * s)]), mat: "seam" });
};

// ═════ 站 D：台灣出貨口（x 0；1 單位≈10 cm）═════
const DX = 0, DWZ = 0, DEDGE = 24;   // 牆外面 z＝0；月台邊緣 z＝24
LAY("dDock", [56, 42, DX, 16]);
LAY("dGround", [60, 14, DX, -6], true);
// 地面：月台（室內＋門外）混凝土、月台邊緣、下方卸貨坪
BOX("dSlab", "dGround", DX - 28, DX + 28, -0.6, 0, -46, DEDGE, "conc");
P({ id: "dSlabJ", layer: "dGround", shape: "box", size: [56, 0.015, 0.05], pos: [DX, 0.005, 0], at: [-36, -24, -12, 6, 12, 18].map((z) => [0, 0, z]), mat: "seam" });
P({ id: "dSlabJz", layer: "dGround", shape: "box", size: [0.05, 0.015, R2(DEDGE + 46)], pos: [0, 0.005, R2((DEDGE - 46) / 2)], at: [-21, -7, 7, 21].map((x) => [R2(DX + x), 0, 0]), mat: "seam" });
BOX("dFace", "dGround", DX - 28, DX + 28, -12, -0.6, DEDGE - 0.6, DEDGE, "concD");
BOX("dApron", "dGround", DX - 34, DX + 34, -12.6, -12, DEDGE, DEDGE + 26, "asph");
P({ id: "dApronL", layer: "dGround", shape: "box", size: [0.3, 0.02, 20], pos: [0, -11.99, R2(DEDGE + 13)], at: [-12, 12].map((x) => [R2(DX + x), 0, 0]), mat: "lineW" });
BOX("dEdge", "dDock", DX - 28, DX + 28, -0.35, 0.04, DEDGE - 0.35, DEDGE + 0.05, "steel");
BOX("dEdgeY", "dDock", DX - 28, DX + 28, 0, 0.02, DEDGE - 1.2, DEDGE - 0.4, "warnY");
// 月台緩衝墊（門兩側，螺栓＋疊層紋）、月台調整板（菱紋鋼板＋前緣唇板＋接縫）
P({ id: "dBump", layer: "dDock", shape: "box", size: [2.4, 2.6, 1.1], pos: [0, -1.9, R2(DEDGE + 0.55)], at: [[R2(DX - 10), 0, 0], [R2(DX + 10), 0, 0]], mat: "bpad" });
P({ id: "dBumpL", layer: "dDock", shape: "box", size: [2.42, 0.06, 1.12], pos: [0, 0, R2(DEDGE + 0.55)], at: [-10, 10].flatMap((x) => [-2.9, -2.3, -1.7, -1.1].map((y) => [R2(DX + x), y, 0])), mat: "rubber" });
P({ id: "dBumpB", layer: "dDock", shape: "cyl", size: [0.14, 0.08], pos: [0, 0, R2(DEDGE + 1.13)], at: [-10, 10].flatMap((x) => [[-0.8, -0.9], [0.8, -0.9], [-0.8, -2.9], [0.8, -2.9]].map(([dx, y]) => [R2(DX + x + dx), y, 0])), mat: "chrome" });
BOX("dLev", "dDock", DX - 8, DX + 8, 0, 0.06, DEDGE - 6.2, DEDGE - 1.3, "steel2");
P({ id: "dLevT", layer: "dDock", shape: "box", size: [0.5, 0.02, 0.12], pos: [0, 0.07, 0], at: Array.from({ length: 96 }, (_, i) => [R2(DX - 7.4 + (i % 16) * 0.98 + ((i >> 4) & 1) * 0.45), 0, R2(DEDGE - 5.8 + (i >> 4) * 0.78)]), mat: "steel" });
BOX("dLevLip", "dDock", DX - 8, DX + 8, -0.05, 0.05, DEDGE - 1.3, DEDGE - 0.35, "steel");
P({ id: "dLevS", layer: "dDock", shape: "box", size: [16.05, 0.08, 0.06], pos: [DX, 0.04, 0], at: [[0, 0, R2(DEDGE - 6.2)], [0, 0, R2(DEDGE - 1.3)]], mat: "dark" });
// 地面黃色斑馬線（行人穿越區）＋兩側黃色走道線
P({ id: "dZeb", layer: "dDock", shape: "box", size: [0.8, 0.02, 4.6], pos: [0, 0.01, 13.4], at: XS(32, DX - 24.8, 1.6).map((x) => [x, 0, 0]), mat: "warnY" });
P({ id: "dZebE", layer: "dDock", shape: "box", size: [52, 0.02, 0.18], pos: [DX, 0.012, 0], at: [[0, 0, 10.9], [0, 0, 15.9]], mat: "warnY" });
P({ id: "dLane", layer: "dDock", shape: "box", size: [0.25, 0.02, 9.5], pos: [0, 0.012, 5.6], at: [[R2(DX - 13.5), 0, 0], [R2(DX + 13.5), 0, 0]], mat: "warnY" });
// 牆面（壓型鋼板：分塊接縫、直紋）
const DOW = 17, DOH = 31;   // 門洞半寬、高（12-04 r2：加寬到 3.4 m，叉車斜出門時車身也看得到）
BOX("dWallL", "dDock", DX - 28, DX - DOW, 0, 40, DWZ - 1, DWZ, "ext");
BOX("dWallR", "dDock", DX + DOW, DX + 28, 0, 40, DWZ - 1, DWZ, "ext");
BOX("dWallT", "dDock", DX - DOW, DX + DOW, DOH, 40, DWZ - 1, DWZ, "ext");
P({ id: "dWallRib", layer: "dDock", shape: "box", size: [0.12, 40, 0.06], pos: [0, 20, R2(DWZ + 0.03)], at: XS(37, -27, 1.5).filter((x) => Math.abs(x) > DOW + 0.6).map((x) => [R2(DX + x), 0, 0]), mat: "seam" });
P({ id: "dWallH", layer: "dDock", shape: "box", size: [R2(28 - DOW), 0.08, 0.07], pos: [0, 0, R2(DWZ + 0.035)], at: [13.5, 27].flatMap((y) => [[R2(DX - (28 + DOW) / 2), y, 0], [R2(DX + (28 + DOW) / 2), y, 0]]), mat: "seam" });   // 12-04 r4：橫縫在門洞處斷開（原本橫過門洞，看起來像一條線穿過叉車）
P({ id: "dWallBase", layer: "dDock", shape: "box", size: [R2(28 - DOW - 0.5), 1.2, 0.25], pos: [0, 0.6, R2(DWZ + 0.125)], at: [[R2(DX - (28 + DOW + 0.5) / 2), 0, 0], [R2(DX + (28 + DOW + 0.5) / 2), 0, 0]], mat: "concD" });
// 捲門：門框角鋼、兩側導軌、上方捲軸箱（端蓋、馬達、鏈條）、捲片（橫紋）、底桿＋橡膠條＋拉環
P({ id: "dFrmV", layer: "dDock", shape: "box", size: [0.5, R2(DOH), 0.35], pos: [0, R2(DOH / 2), R2(DWZ + 0.17)], at: [[R2(DX - DOW - 0.25), 0, 0], [R2(DX + DOW + 0.25), 0, 0]], mat: "steel" });
BOX("dFrmH", "dDock", DX - DOW - 0.5, DX + DOW + 0.5, DOH, DOH + 0.5, DWZ, DWZ + 0.35, "steel");
P({ id: "dGuide", layer: "dDock", shape: "box", size: [0.7, R2(DOH), 0.9], pos: [0, R2(DOH / 2), R2(DWZ - 1.45)], at: [[R2(DX - DOW + 0.35), 0, 0], [R2(DX + DOW - 0.35), 0, 0]], mat: "steel2" });
P({ id: "dGuideS", layer: "dDock", shape: "box", size: [0.08, R2(DOH), 0.5], pos: [0, R2(DOH / 2), R2(DWZ - 1.45)], at: [[R2(DX - DOW + 0.72), 0, 0], [R2(DX + DOW - 0.72), 0, 0]], mat: "pocket" });
P({ id: "dGuideB", layer: "dDock", shape: "cyl", size: [0.1, 0.06], pos: [0, 0, R2(DWZ - 0.98)], at: [-1, 1].flatMap((s) => [3, 9, 15, 21, 27].map((y) => [R2(DX + s * (DOW - 0.35)), y, 0])), mat: "chrome" });
BOX("dHood", "dDock", DX - DOW - 0.8, DX + DOW + 0.8, DOH + 0.6, DOH + 3.6, DWZ, DWZ + 2.4, "steel2");
P({ id: "dHoodS", layer: "dDock", shape: "box", size: [0.06, 3.0, 0.05], pos: [0, R2(DOH + 2.1), R2(DWZ + 2.42)], at: [-7.5, 0, 7.5].map((x) => [R2(DX + x), 0, 0]), mat: "seam" });
P({ id: "dHoodE", layer: "dDock", shape: "box", size: [0.3, 3.2, 2.6], pos: [0, R2(DOH + 2.1), R2(DWZ + 1.2)], at: [[R2(DX - DOW - 0.95), 0, 0], [R2(DX + DOW + 0.95), 0, 0]], mat: "steel" });
BOX("dMotor", "dDock", DX + DOW + 1.1, DX + DOW + 3.0, DOH + 1.0, DOH + 3.0, DWZ + 0.3, DWZ + 2.0, "dark");
HXC("dMotorC", "dDock", 0.5, DX + DOW + 3.0, DX + DOW + 3.6, R2(DOH + 2.0), R2(DWZ + 1.15), "motorB");
P({ id: "dMotorF", layer: "dDock", shape: "box", size: [1.6, 0.06, 1.4], pos: [R2(DX + DOW + 2.05), 0, R2(DWZ + 1.15)], at: [1.3, 1.6, 1.9, 2.2, 2.5].map((y) => [0, R2(DOH + y), 0]), mat: "pocket" });
VC("dChain", "dDock", 0.05, 14, DOH + 1.0, "steel", { x: R2(DX + DOW + 2.3), z: R2(DWZ + 0.4) });
BOX("dCurt", "dDock", DX - DOW + 0.1, DX + DOW - 0.1, DOH - 2.4, DOH, DWZ - 1.6, DWZ - 1.3, "steel2");
P({ id: "dCurtR", layer: "dDock", shape: "box", size: [R2(2 * DOW - 0.2), 0.05, 0.06], pos: [DX, 0, R2(DWZ - 1.28)], at: XS(7, DOH - 2.25, 0.34).map((y) => [0, y, 0]), mat: "seam" });
BOX("dCurtBar", "dDock", DX - DOW + 0.1, DX + DOW - 0.1, DOH - 2.75, DOH - 2.4, DWZ - 1.7, DWZ - 1.2, "steel");
BOX("dCurtSeal", "dDock", DX - DOW + 0.1, DX + DOW - 0.1, DOH - 2.95, DOH - 2.75, DWZ - 1.55, DWZ - 1.35, "rubber");
P({ id: "dCurtPull", layer: "dDock", shape: "tube", size: [0.3, 0.2, 0.08], rot: HX, pos: [DX, R2(DOH - 3.2), R2(DWZ - 1.2)], mat: "chrome" });
// 門邊護角（黃黑斜紋）、防撞柱、月台燈（搖臂）、門上壁燈、號誌燈、門控按鈕盒
P({ id: "dGuard", layer: "dDock", shape: "box", size: [0.6, 9, 0.6], pos: [0, 4.5, R2(DWZ + 0.3)], at: [[R2(DX - DOW - 0.3), 0, 0], [R2(DX + DOW + 0.3), 0, 0]], mat: "warnY" });
P({ id: "dGuardK", layer: "dDock", shape: "box", size: [0.62, 0.45, 0.62], rot: [0, 0, 35], pos: [0, 0, R2(DWZ + 0.3)], at: [-1, 1].flatMap((s) => [0.8, 2.6, 4.4, 6.2, 8.0].map((y) => [R2(DX + s * (DOW + 0.3)), y, 0])), mat: "stripeK" });
P({ id: "dBol", layer: "dDock", shape: "cyl", size: [0.55, 10], rot: V, pos: [0, 5, 2.0], at: [[R2(DX - DOW - 2.0), 0, 0], [R2(DX + DOW + 2.0), 0, 0]], mat: "warnY" });
P({ id: "dBolK", layer: "dDock", shape: "cyl", size: [0.57, 0.6], rot: V, pos: [0, 0, 2.0], at: [-1, 1].flatMap((s) => [7.5, 9.2].map((y) => [R2(DX + s * (DOW + 2.0)), y, 0])), mat: "stripeK" });
P({ id: "dBolC", layer: "dDock", shape: "sphere", size: [0.55], scale: [1, 0.5, 1], pos: [0, 10, 2.0], at: [[R2(DX - DOW - 2.0), 0, 0], [R2(DX + DOW + 2.0), 0, 0]], mat: "warnY" });
BOX("dLtBase", "dDock", DX + DOW + 1.4, DX + DOW + 2.6, 13, 15, DWZ, DWZ + 0.2, "dark");
ZC("dLtArm", "dDock", 0.15, DWZ + 0.2, DWZ + 4.2, R2(DX + DOW + 2.0), 14.6, "steel");
SPH("dLtJ", "dDock", 0.25, R2(DX + DOW + 2.0), 14.6, R2(DWZ + 0.35), "dark");
BOX("dLtHead", "dDock", DX + DOW + 1.3, DX + DOW + 2.7, 13.6, 14.9, DWZ + 4.0, DWZ + 5.2, "dark");
P({ id: "dLtLens", layer: "dDock", shape: "cyl", size: [0.5, 0.06], rot: V, pos: [R2(DX + DOW + 2.0), 13.57, R2(DWZ + 4.6)], mat: "ffu" });
P({ id: "dLtFin", layer: "dDock", shape: "box", size: [1.4, 0.3, 0.05], pos: [R2(DX + DOW + 2.0), 15.05, 0], at: [4.2, 4.5, 4.8, 5.1].map((z) => [0, 0, R2(DWZ + z)]), mat: "dark" });
P({ id: "dWp", layer: "dDock", shape: "box", size: [1.2, 0.9, 0.7], pos: [0, 37.5, R2(DWZ + 0.35)], at: [[R2(DX - 21), 0, 0], [R2(DX + 21), 0, 0]], mat: "dark" });
P({ id: "dWpL", layer: "dDock", shape: "box", size: [1.0, 0.06, 0.5], pos: [0, 37.02, R2(DWZ + 0.4)], at: [[R2(DX - 21), 0, 0], [R2(DX + 21), 0, 0]], mat: "ffu" });
BOX("dSig", "dDock", DX - DOW - 2.6, DX - DOW - 1.4, 11, 13.4, DWZ, DWZ + 0.5, "dark");
P({ id: "dSigR", layer: "dDock", shape: "cyl", size: [0.38, 0.08], pos: [R2(DX - DOW - 2.0), 12.8, R2(DWZ + 0.52)], mat: "lampOff" });
P({ id: "dSigG", layer: "dDock", shape: "cyl", size: [0.38, 0.08], pos: [R2(DX - DOW - 2.0), 11.6, R2(DWZ + 0.52)], mat: "lampG" });
BOX("dCtl", "dDock", DX - DOW - 2.7, DX - DOW - 1.3, 8.0, 10.0, DWZ, DWZ + 0.5, "panel2");
P({ id: "dCtlB", layer: "dDock", shape: "cyl", size: [0.16, 0.1], pos: [R2(DX - DOW - 2.0), 0, R2(DWZ + 0.53)], at: [9.5, 9.0, 8.5].map((y) => [0, y, 0]), mat: "dark" });
P({ id: "dCtlE", layer: "dDock", shape: "cyl", size: [0.2, 0.14], pos: [R2(DX - DOW - 2.0), 8.3, R2(DWZ + 0.55)], mat: "estop" });
PIPE("dCtlCd", "dDock", [[R2(DX - DOW - 2.0), 10, R2(DWZ + 0.1)], [R2(DX - DOW - 2.0), 30, R2(DWZ + 0.1)]], 0.1, "panel2");
// 室內（門後）：後牆、天花燈條、兩組貨架（立柱＋橫梁＋紙箱）
BOX("dInBack", "dDock", DX - 28, DX + 28, 0, 40, -46, -45, "plaster");
P({ id: "dInLt", layer: "dDock", shape: "box", size: [0.4, 0.3, 14], pos: [0, 38.5, -20], at: [-9, 0, 9].map((x) => [R2(DX + x), 0, 0]), mat: "ffu" });
P({ id: "dRkU", layer: "dDock", shape: "box", size: [0.5, 24, 0.5], pos: [0, 12, 0], at: [-1, 1].flatMap((s) => [[s * 6, -43.5], [s * 22, -43.5], [s * 6, -38.5], [s * 22, -38.5]].map(([x, z]) => [R2(DX + x), 0, z])), mat: "motorB" });
P({ id: "dRkB", layer: "dDock", shape: "box", size: [16, 0.6, 0.3], pos: [0, 0, 0], at: [-1, 1].flatMap((s) => [8, 16].flatMap((y) => [-43.5, -38.5].map((z) => [R2(DX + s * 14), y, z]))), mat: "mark" });
P({ id: "dRkBox", layer: "dDock", shape: "box", size: [4.2, 3.6, 4.2], pos: [0, 0, -41], at: [-1, 1].flatMap((s) => [0, 8.3, 16.3].flatMap((y) => [-4.8, 0, 4.8].map((dx) => [R2(DX + s * 14 + dx), R2(y + 1.8 + (y ? 0.3 : 0)), 0]))), mat: "kraft" });

// ── 移動層：棧板＋機櫃（防震泡棉角、綁帶、固定角鐵）＋叉車 ──
LAY("dMove", [14, 26, DX, 13]);
const DPZ = -1, PLW = 9, PLD = 14, PLB = 0.6;   // 棧板中心 z、寬、深、抬起高度（離地 6 cm）
// 棧板：底板三片、三根縱向墊木、頂板七片、釘頭
P({ id: "dPalB", layer: "dMove", shape: "box", size: [PLW, 0.2, 1.4], pos: [DX, R2(PLB + 0.1), 0], at: [-6.3, 0, 6.3].map((dz) => [0, 0, R2(DPZ + dz)]), mat: "woodD" });
P({ id: "dPalS", layer: "dMove", shape: "box", size: [0.9, 1.0, PLD], pos: [0, R2(PLB + 0.7), DPZ], at: [-4.05, 0, 4.05].map((dx) => [R2(DX + dx), 0, 0]), mat: "woodD" });
P({ id: "dPalT", layer: "dMove", shape: "box", size: [PLW, 0.2, 1.5], pos: [DX, R2(PLB + 1.3), 0], at: XS(7, DPZ - 6.25, 2.083).map((z) => [0, 0, z]), mat: "wood" });
P({ id: "dPalN", layer: "dMove", shape: "cyl", size: [0.06, 0.02], rot: V, pos: [0, R2(PLB + 1.41), 0], at: [-4.05, 0, 4.05].flatMap((dx) => XS(7, DPZ - 6.25, 2.083).flatMap((z) => [[R2(DX + dx - 0.2), 0, z], [R2(DX + dx + 0.2), 0, z]])), mat: "steel" });
P({ id: "dPalSh", layer: "dMove", shape: "box", size: [R2(PLW + 0.6), 0.01, R2(PLD + 0.6)], pos: [DX, 0.006, DPZ], mat: "shadow" });
P({ id: "dFkSh", layer: "dMove", shape: "box", size: [11.0, 0.01, 22.0], pos: [DX, 0.006, R2(DPZ - PLD / 2 - 0.6 - 12.0)], mat: "shadow" });
const DRY = R2(PLB + 1.4);   // 機櫃底高
const DR = RACK72("dRk", "dMove", DX, DPZ, { y0: DRY, hose: "cap" });
// 固定角鐵（機櫃底座螺栓鎖在棧板上）、防震泡棉角（四根直角＋上方四角）、綁帶兩道（繞過頂部、扣具）
P({ id: "dAng", layer: "dMove", shape: "box", size: [0.8, 0.6, 1.2], pos: [0, R2(DRY + 0.3), 0], at: [[DX - 3.4, 0, DPZ - 3], [DX + 3.4, 0, DPZ - 3], [DX - 3.4, 0, DPZ + 3], [DX + 3.4, 0, DPZ + 3]].map((p) => p.map(R2)), mat: "steel" });
P({ id: "dAngB", layer: "dMove", shape: "cyl", size: [0.1, 0.12], rot: V, pos: [0, R2(DRY + 0.66), 0], at: [[DX - 3.5, 0, DPZ - 3], [DX + 3.5, 0, DPZ - 3], [DX - 3.5, 0, DPZ + 3], [DX + 3.5, 0, DPZ + 3]].map((p) => p.map(R2)), mat: "chrome" });
const FY0 = DRY + 0.4, FH = 22.6;
P({ id: "dFoamV", layer: "dMove", shape: "box", size: [0.7, R2(FH), 0.7], pos: [0, R2(FY0 + FH / 2), 0], at: C4(DX, DPZ, 3.15, 5.95), mat: "foamK" });
P({ id: "dFoamT", layer: "dMove", shape: "box", size: [1.6, 0.7, 1.6], pos: [0, R2(DR.yTop + 0.2), 0], at: C4(DX, DPZ, 2.5, 5.3), mat: "foamK" });
P({ id: "dFoamS", layer: "dMove", shape: "box", size: [0.72, 0.04, 0.72], pos: [0, 0, 0], at: C4(DX, DPZ, 3.15, 5.95).flatMap(([x, , z]) => [5, 10, 15, 20].map((y) => [x, R2(FY0 + y), z])), mat: "seam" });
[-3.4, 3.4].forEach((dz, k) => {
  const z = R2(DPZ + dz), yt = R2(DR.yTop + 0.6);
  P({ id: `dStrV${k}`, layer: "dMove", shape: "box", size: [0.06, R2(yt - PLB - 0.2), 0.5], pos: [0, R2((yt + PLB + 0.2) / 2), z], at: [[R2(DX - 3.55), 0, 0], [R2(DX + 3.55), 0, 0]], mat: "strap" });
  BOX(`dStrT${k}`, "dMove", DX - 3.58, DX + 3.58, yt, yt + 0.06, z - 0.25, z + 0.25, "strap");
  BOX(`dStrBk${k}`, "dMove", DX + 3.55, DX + 3.75, 8.5, 9.4, z - 0.32, z + 0.32, "chrome");
});
// 叉車（面朝 +z，貨叉伸進棧板）：車身、配重、座椅、方向盤、護頂架、門架（外內柱、橫梁、起升油缸、鏈條）、貨架擋板、貨叉、前後輪、燈
const FKM = R2(DPZ - PLD / 2 - 0.6);   // 門架前緣 z
const FK = (n) => `dFk${n}`;
const DMN = parts.length;   // dMove 第一個叉車零件（之後整層一起繞棧板中心轉 D_YAW）
BOX(FK("Body"), "dMove", DX - 3.9, DX + 3.9, 1.3, 5.6, FKM - 19, FKM - 1.8, "fork");
P({ id: FK("Skirt"), layer: "dMove", shape: "box", size: [1.9, 4.3, 6.8], pos: [0, 3.45, R2(FKM - 11.0)], at: [[R2(DX - 4.85), 0, 0], [R2(DX + 4.85), 0, 0]], mat: "fork" });
P({ id: FK("SkirtS"), layer: "dMove", shape: "box", size: [1.92, 0.06, 6.82], pos: [0, 4.6, R2(FKM - 11.0)], at: [[R2(DX - 4.85), 0, 0], [R2(DX + 4.85), 0, 0]], mat: "seam" });
P({ id: FK("Arch"), layer: "dMove", shape: "box", size: [0.25, 0.25, 5.8], pos: [0, 5.45, R2(FKM - 4.9)], at: [[R2(DX - 3.95), 0, 0], [R2(DX + 3.95), 0, 0]], mat: "dark" });
P({ id: FK("Cw"), layer: "dMove", shape: "slab", size: [11.6, 7.4, 5.0], r: 1.2, pos: [DX, R2(1.0 + 3.7), R2(FKM - 21.4)], mat: "dark" });
P({ id: FK("CwS"), layer: "dMove", shape: "box", size: [11.62, 0.08, 0.08], pos: [DX, 0, R2(FKM - 18.92)], at: [3, 6].map((y) => [0, y, 0]), mat: "seam" });
BOX(FK("Hood"), "dMove", DX - 4.6, DX + 4.6, 5.6, 7.6, FKM - 18.6, FKM - 9.5, "fork");
P({ id: FK("HoodV"), layer: "dMove", shape: "box", size: [3.6, 0.04, 0.25], pos: [DX, 7.62, 0], at: XS(6, FKM - 17.5, 0.6).map((z) => [0, 0, z]), mat: "pocket" });
BOX(FK("Seat"), "dMove", DX - 2.2, DX + 2.2, 7.6, 8.6, FKM - 12.6, FKM - 9.6, "rubber");
P({ id: FK("SeatB"), layer: "dMove", shape: "box", size: [4.2, 4.2, 0.8], rot: [-12, 0, 0], pos: [DX, 10.4, R2(FKM - 12.8)], mat: "rubber" });
P({ id: FK("Col"), layer: "dMove", shape: "cyl", size: [0.3, 5.0], rot: [-60, 0, 0], pos: [DX, 8.2, R2(FKM - 5.4)], mat: "dark" });
P({ id: FK("Stw"), layer: "dMove", shape: "tube", size: [1.4, 1.15, 0.25], rot: [-60, 0, 0], pos: [DX, 10.4, R2(FKM - 6.7)], mat: "rubber" });
BOX(FK("Dash"), "dMove", DX - 4.6, DX + 4.6, 5.6, 7.2, FKM - 5.6, FKM - 1.8, "fork");
BOX(FK("Step"), "dMove", DX - 6.3, DX - 5.8, 2.2, 2.5, FKM - 12.5, FKM - 8.5, "grate");
P({ id: FK("Name"), layer: "dMove", shape: "box", size: [0.04, 1.2, 2.4], pos: [R2(DX + 5.82), 4.2, R2(FKM - 12)], mat: "silk" });
P({ id: FK("Post"), layer: "dMove", shape: "box", size: [0.5, 15.0, 0.5], pos: [0, 14.1, 0], at: [[DX - 4.35, 0, FKM - 2.6], [DX + 4.35, 0, FKM - 2.6], [DX - 4.35, 0, FKM - 15.8], [DX + 4.35, 0, FKM - 15.8]].map((p) => p.map(R2)), mat: "dark" });
P({ id: FK("RoofX"), layer: "dMove", shape: "box", size: [9.2, 0.5, 0.5], pos: [DX, 21.6, 0], at: [[0, 0, R2(FKM - 2.6)], [0, 0, R2(FKM - 15.8)]], mat: "dark" });
P({ id: FK("RoofZ"), layer: "dMove", shape: "box", size: [0.25, 0.25, 13.2], pos: [0, 21.7, R2(FKM - 9.2)], at: XS(8, DX - 4.2, 1.2).map((x) => [x, 0, 0]), mat: "dark" });
P({ id: FK("Beacon"), layer: "dMove", shape: "cyl", size: [0.45, 0.8], rot: V, pos: [R2(DX - 3.6), 22.3, R2(FKM - 14.8)], mat: "lampY" });
P({ id: FK("Head"), layer: "dMove", shape: "cyl", size: [0.45, 0.4], pos: [0, 19.8, R2(FKM - 2.15)], at: [[R2(DX - 4.35), 0, 0], [R2(DX + 4.35), 0, 0]], mat: "ffu" });
P({ id: FK("Tail"), layer: "dMove", shape: "box", size: [0.8, 0.5, 0.1], pos: [0, 6.0, R2(FKM - 23.95)], at: [[R2(DX - 4.2), 0, 0], [R2(DX + 4.2), 0, 0]], mat: "lampR" });
P({ id: FK("Fend"), layer: "dMove", shape: "box", size: [2.2, 0.3, 6.4], pos: [0, 5.75, R2(FKM - 4.9)], at: [[R2(DX - 5.0), 0, 0], [R2(DX + 5.0), 0, 0]], mat: "dark" });
// 門架：外柱、內柱、橫梁、起升油缸（缸筒＋活塞桿）、鏈條、傾斜油缸
P({ id: FK("MastO"), layer: "dMove", shape: "box", size: [0.7, 20.2, 0.9], pos: [0, 11.2, R2(FKM - 0.9)], at: [[R2(DX - 3.4), 0, 0], [R2(DX + 3.4), 0, 0]], mat: "dark" });
P({ id: FK("MastI"), layer: "dMove", shape: "box", size: [0.5, 19.6, 0.6], pos: [0, 11.6, R2(FKM - 0.35)], at: [[R2(DX - 2.75), 0, 0], [R2(DX + 2.75), 0, 0]], mat: "steel" });
P({ id: FK("MastX"), layer: "dMove", shape: "box", size: [7.5, 0.6, 0.7], pos: [DX, 0, R2(FKM - 0.9)], at: [1.6, 11.0, 21.0].map((y) => [0, y, 0]), mat: "dark" });
VC(FK("LiftC"), "dMove", 0.45, 1.6, 12, "dark", { x: DX, z: R2(FKM - 1.5) });
VC(FK("LiftR"), "dMove", 0.25, 12, 20.6, "chrome", { x: DX, z: R2(FKM - 1.5) });
P({ id: FK("Chain"), layer: "dMove", shape: "box", size: [0.25, 17.6, 0.15], pos: [0, 11.4, R2(FKM - 0.05)], at: [[R2(DX - 2.2), 0, 0], [R2(DX + 2.2), 0, 0]], mat: "rubber" });
P({ id: FK("Tilt"), layer: "dMove", shape: "cyl", size: [0.3, 2.4], pos: [0, 4.2, R2(FKM - 2.6)], at: [[R2(DX - 3.0), 0, 0], [R2(DX + 3.0), 0, 0]], mat: "chrome" });
// 貨架（兩片橫板＋擋貨架）、貨叉（立柄＋叉身，伸進棧板墊木之間）
const FKY = R2(PLB + 0.7);   // 叉身底高（叉身頂貼棧板頂板下緣）
P({ id: FK("Car"), layer: "dMove", shape: "box", size: [8.6, 0.8, 0.4], pos: [DX, 0, R2(FKM + 0.25)], at: [[0, R2(FKY + 0.6), 0], [0, R2(FKY + 3.0), 0]], mat: "dark" });
P({ id: FK("BrV"), layer: "dMove", shape: "box", size: [0.25, 6.0, 0.2], pos: [0, R2(FKY + 6.4), R2(FKM + 0.3)], at: XS(8, DX - 3.85, 1.1).map((x) => [x, 0, 0]), mat: "dark" });
P({ id: FK("BrH"), layer: "dMove", shape: "box", size: [8.0, 0.3, 0.25], pos: [DX, 0, R2(FKM + 0.3)], at: [6.5, 9.3].map((y) => [0, R2(FKY + y), 0]), mat: "dark" });
P({ id: FK("ForkV"), layer: "dMove", shape: "box", size: [1.2, 3.8, 0.45], pos: [0, R2(FKY + 1.9), R2(FKM + 0.7)], at: [[R2(DX - 2.0), 0, 0], [R2(DX + 2.0), 0, 0]], mat: "dark" });
P({ id: FK("ForkH"), layer: "dMove", shape: "box", size: [1.2, 0.5, 15.2], pos: [0, R2(FKY + 0.25), R2(FKM + 0.6 + 7.6)], at: [[R2(DX - 2.0), 0, 0], [R2(DX + 2.0), 0, 0]], mat: "dark" });
// 輪子（軸沿 x；前輪大、後輪小）
const DFR = 2.6, DRR = 2.0;
const D_WHL = WJOIN(WHEEL("dWf0", "dMove", DX - 5.0, DFR, FKM - 4.9, DFR, 1.9, "x"), WHEEL("dWf1", "dMove", DX + 5.0, DFR, FKM - 4.9, DFR, 1.9, "x"),
  WHEEL("dWr0", "dMove", DX - 4.8, DRR, FKM - 16.6, DRR, 1.5, "x"), WHEEL("dWr1", "dMove", DX + 4.8, DRR, FKM - 16.6, DRR, 1.5, "x"));
const D_MOVE = 8;
// 前後輪半徑不同，各自一個轉角：前輪寫在 dWhl、後輪寫在 dWhlR（genscript 同一段 run 觸發兩個）
{ const f = WJOIN(...["dWf0", "dWf1"].map((k) => ({ ids: D_WHL.ids.filter((i) => i.startsWith(k)), piv: {} }))); f.piv = Object.fromEntries(f.ids.map((i) => [i, D_WHL.piv[i]]));
  const r = { ids: D_WHL.ids.filter((i) => i.startsWith("dWr")) }; r.piv = Object.fromEntries(r.ids.map((i) => [i, D_WHL.piv[i]]));
  WACT("dWhl", f, "x", D_MOVE, DFR, "叉車前輪（半徑 2.6）：轉角＝位移 8÷2.6；往 +z 走＝繞 +x 正轉；推完停住");
  WACT("dWhlR", r, "x", D_MOVE, DRR, "叉車後輪（半徑 2.0）：轉角＝位移 8÷2.0；和 dWhl 同一段觸發"); }
actions.dLed = { type: "pulse", _說明: "機櫃各層狀態燈待命閃爍（出貨前測試完成）", parts: DR.leds, color: "okC", glow: 0.9, freq: 1.2, halo: 0.15 };
actions.dBeacon = { type: "pulse", _說明: "叉車行駛警示燈", parts: [FK("Beacon")], color: "lampY", glow: 1.2, freq: 1.6, halo: 0.5 };
// 12-04 r2：叉車＋棧板＋機櫃整組繞棧板中心轉 D_YAW（叉車在機櫃左後方斜出捲門，正面鏡頭看得到車身側面、門架與貨叉）；
// 行進方向＝車頭方向（sin, 0, cos）×8；輪軸跟著轉（繞 Ry·x 軸正轉＝往車頭方向滾）。genscript 的 dMove 位移請用 info.D.dx／dz。
const D_YAW = 30;
const ROTY = (layer, deg, px, pz) => {
  const t = deg * D2R, c = Math.cos(t), sn = Math.sin(t), ry = (v) => [v[0] * c + v[2] * sn, v[1], -v[0] * sn + v[2] * c];
  const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
  const RX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]], RYm = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]], RZ = (a) => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
  const P3 = (p) => { const q = ry([p[0] - px, p[1], p[2] - pz]); return [R2(q[0] + px), R2(q[1]), R2(q[2] + pz)]; };
  for (const q of parts) { if (typeof layer === "function" ? !layer(q) : q.layer !== layer) continue;
    q.pos = P3(q.pos); if (q.at) q.at = q.at.map((o) => ry([o[0], o[1], o[2] ?? 0]).map(R2));
    const [a, b, g] = (q.rot ?? [0, 0, 0]).map((d) => d * D2R), Mx = mul(RYm(t), mul(RZ(g), mul(RYm(b), RX(a))));
    const beta = Math.asin(Math.max(-1, Math.min(1, -Mx[2][0]))); let al, ga;
    if (Math.abs(Math.cos(beta)) > 1e-6) { al = Math.atan2(Mx[2][1], Mx[2][2]); ga = Math.atan2(Mx[1][0], Mx[0][0]); } else { al = Math.atan2(-Mx[1][2], Mx[1][1]); ga = 0; }
    q.rot = [al, beta, ga].map((r) => R2(r / D2R)); }
  return { P3, ry };
};
const DROT = ROTY("dMove", D_YAW, DX, DPZ);
for (const k of ["dWhl", "dWhlR"]) { const ac = actions[k]; ac.axis = DROT.ry([1, 0, 0]).map(R2); for (const id in ac.pivots) ac.pivots[id] = DROT.P3(ac.pivots[id]); ac._說明 += `；整組轉 ${D_YAW}°，輪軸＝${JSON.stringify(ac.axis)}`; }
const D_DX = R2(D_MOVE * Math.sin(D_YAW * D2R)), D_DZ = R2(D_MOVE * Math.cos(D_YAW * D2R));

// ═════ 站 K：餐廳（x 60；1 單位≈30 cm）═════
const KX = 60;
LAY("kGround", [46, 2, KX + 2, 0], true);
BOX("kFloor", "kGround", KX - 20, KX - 3.2, -0.2, 0, -7, 6, "tile");
P({ id: "kFloorJ", layer: "kGround", shape: "box", size: [16.8, 0.012, 0.03], pos: [R2(KX - 11.6), 0.006, 0], at: XS(9, -6, 1.5).map((z) => [0, 0, z]), mat: "seam" });
P({ id: "kFloorJz", layer: "kGround", shape: "box", size: [0.03, 0.012, 13], pos: [0, 0.006, -0.5], at: XS(12, KX - 19.5, 1.5).map((x) => [x, 0, 0]), mat: "seam" });
BOX("kWalk", "kGround", KX - 3.2, KX + 25, -0.25, 0, -1, 6, "plaster");
P({ id: "kWalkJ", layer: "kGround", shape: "box", size: [0.03, 0.012, 7], pos: [0, 0.006, 2.5], at: XS(28, KX - 2.5, 1.0).map((x) => [x, 0, 0]), mat: "seam" });
BOX("kCurb", "kGround", KX - 3.2, KX + 25, -0.3, 0.05, 6, 6.4, "concD");
BOX("kRoad", "kGround", KX - 3.2, KX + 25, -0.45, -0.3, 6.4, 12, "road");
// 本店廚房
LAY("kKitchen", [17, 11, KX - 11.5, 5]);
const KW0 = KX - 19.5, KW1 = KX - 3.5;
BOX("kKWall", "kKitchen", KW0, KW1, 0, 10.5, -6.6, -6.1, "tileW");
P({ id: "kKWallJ", layer: "kKitchen", shape: "box", size: [16, 0.025, 0.02], pos: [R2((KW0 + KW1) / 2), 0, -6.09], at: XS(20, 0.5, 0.5).map((y) => [0, y, 0]), mat: "seam" });
P({ id: "kKWallJv", layer: "kKitchen", shape: "box", size: [0.025, 10.5, 0.02], pos: [0, 5.25, -6.09], at: XS(32, KW0 + 0.5, 0.5).map((x) => [x, 0, 0]), mat: "seam" });
BOX("kKSideL", "kKitchen", KW0 - 0.4, KW0, 0, 10.5, -6.6, -1.5, "plaster");
// 爐台（不鏽鋼櫃體、門板＋接縫、旋鈕、踢腳、台面＋後擋板）
const SX0 = KX - 18.5, SX1 = KX - 11, SZ0 = -6.0, SZ1 = -3.6, SH = 3.0;
BOX("kStove", "kKitchen", SX0, SX1, 0.4, SH - 0.2, SZ0, SZ1, "ss");
BOX("kStoveTop", "kKitchen", SX0 - 0.05, SX1 + 0.05, SH - 0.2, SH, SZ0, SZ1 + 0.08, "steel2");
BOX("kStoveKick", "kKitchen", SX0 + 0.1, SX1 - 0.1, 0, 0.4, SZ0, SZ1 - 0.15, "dark");
P({ id: "kStoveDr", layer: "kKitchen", shape: "box", size: [0.03, 1.7, 0.02], pos: [0, 1.25, R2(SZ1 + 0.01)], at: [-1.9, 0, 1.9].map((dx) => [R2((SX0 + SX1) / 2 + dx), 0, 0]), mat: "seam" });
P({ id: "kStoveHd", layer: "kKitchen", shape: "box", size: [1.4, 0.08, 0.12], pos: [0, 2.0, R2(SZ1 + 0.06)], at: [-2.85, -0.95, 0.95, 2.85].map((dx) => [R2((SX0 + SX1) / 2 + dx), 0, 0]), mat: "chrome" });
P({ id: "kStoveKn", layer: "kKitchen", shape: "cyl", size: [0.14, 0.14], pos: [0, 2.45, R2(SZ1 + 0.07)], at: [-2.9, -2.3, 2.3, 2.9].map((dx) => [R2((SX0 + SX1) / 2 + dx), 0, 0]), mat: "dark" });
BOX("kSplash", "kKitchen", SX0, SX1, SH, SH + 0.9, SZ0, SZ0 + 0.12, "ss");
P({ id: "kSpice", layer: "kKitchen", shape: "cyl", size: [0.16, 0.42], rot: V, pos: [0, R2(SH + 1.11), R2(SZ0 + 0.09)], at: XS(7, SX0 + 0.8, 0.95).map((x) => [x, 0, 0]), mat: "cof" });
BOX("kSpiceSh", "kKitchen", SX0 + 0.3, SX1 - 0.3, SH + 0.86, SH + 0.9, SZ0 + 0.12, SZ0 + 0.42, "steel2");
// 爐口兩座：爐架、爐頭、藍色火圈、火舌
const BUR = [[R2(SX0 + 2.0), R2((SZ0 + SZ1) / 2 + 0.1)], [R2(SX1 - 2.0), R2((SZ0 + SZ1) / 2 + 0.1)]];
P({ id: "kBurRing", layer: "kKitchen", shape: "tube", size: [0.95, 0.82, 0.12], rot: V, pos: [0, R2(SH + 0.06), 0], at: BUR.map(([x, z]) => [x, 0, z]), mat: "dark" });
P({ id: "kBurArm", layer: "kKitchen", shape: "box", size: [1.8, 0.12, 0.12], pos: [0, R2(SH + 0.18), 0], at: BUR.map(([x, z]) => [x, 0, z]), mat: "dark" });
P({ id: "kBurArmZ", layer: "kKitchen", shape: "box", size: [0.12, 0.12, 1.8], pos: [0, R2(SH + 0.18), 0], at: BUR.map(([x, z]) => [x, 0, z]), mat: "dark" });
P({ id: "kBurHd", layer: "kKitchen", shape: "cyl", size: [0.38, 0.16], rot: V, pos: [0, R2(SH + 0.08), 0], at: BUR.map(([x, z]) => [x, 0, z]), mat: "dark" });
P({ id: "kFlame", layer: "kKitchen", shape: "tube", size: [0.42, 0.33, 0.06], rot: V, pos: [0, R2(SH + 0.19), 0], at: BUR.map(([x, z]) => [x, 0, z]), mat: "flame" });
P({ id: "kFlameT", layer: "kKitchen", shape: "sphere", size: [0.07], scale: [1, 2.6, 1], pos: [0, R2(SH + 0.3), 0], at: BUR.flatMap(([x, z]) => Array.from({ length: 10 }, (_, i) => { const [dx, dz] = pol(i * 36, 0.38); return [R2(x + dx), 0, R2(z + dz)]; })), mat: "flame" });
// 炒鍋（鍋身分三圈＋鍋底＋油亮內面＋菜＋長柄）、湯鍋
const [WX, WZ] = BUR[0], WY = R2(SH + 0.24);
// 12-04 r2：炒鍋改平滑曲面：五段開口錐面接成弧形鍋身（外面＝鑄鐵深灰；內面用鏡射翻面，從上方看得到油亮內壁），鍋底小平面、捲邊
const WOKP = [[0.35, 0], [0.62, 0.05], [0.85, 0.13], [1.02, 0.24], [1.14, 0.35], [1.2, 0.45]];
WOKP.slice(1).forEach(([r1, h1], k) => { const [r0, h0] = WOKP[k], h = R2(h1 - h0), yc = R2(WY + (h0 + h1) / 2);
  P({ id: `kWokO${k}`, layer: "kKitchen", shape: "cone", size: [r1, r0, h], rot: [-90, 0, 0], pos: [WX, yc, WZ], mat: "dark" });
  P({ id: `kWokI${k}`, layer: "kKitchen", shape: "cone", size: [r1, r0, h], scale: [-1, 1, 1], rot: [-90, 0, 0], pos: [WX, yc, WZ], mat: "wokIn" }); });
P({ id: "kWokRim", layer: "kKitchen", shape: "tube", size: [1.23, 1.17, 0.04], rot: V, pos: [WX, R2(WY + 0.45), WZ], mat: "steel" });
P({ id: "kWokB", layer: "kKitchen", shape: "cyl", size: [0.36, 0.02], rot: V, pos: [WX, R2(WY + 0.01), WZ], mat: "wokIn" });
P({ id: "kWokF", layer: "kKitchen", shape: "sphere", size: [0.17], scale: [1, 0.6, 1], pos: [WX, R2(WY + 0.17), WZ], at: Array.from({ length: 12 }, (_, i) => { const [dx, dz] = pol(i * 30 + rnd() * 20, 0.2 + (i % 3) * 0.16); return [dx, R2(rnd() * 0.05), dz]; }), mat: "foodG" });
P({ id: "kWokF2", layer: "kKitchen", shape: "sphere", size: [0.13], scale: [1.3, 0.5, 1], pos: [WX, R2(WY + 0.2), WZ], at: Array.from({ length: 7 }, (_, i) => { const [dx, dz] = pol(i * 51 + 20, 0.3 + (i % 2) * 0.18); return [dx, 0, dz]; }), mat: "foodO" });
HXC("kWokH", "kKitchen", 0.07, WX + 1.2, WX + 2.9, R2(WY + 0.42), WZ, "steel");
HXC("kWokHg", "kKitchen", 0.11, WX + 2.1, WX + 3.1, R2(WY + 0.42), WZ, "woodD");
const [PX2, PZ2] = BUR[1];
VT("kPot", "kKitchen", 0.85, 0.78, SH + 0.24, SH + 1.5, "ss", { x: PX2, z: PZ2 });
VC("kPotB", "kKitchen", 0.85, SH + 0.22, SH + 0.3, "ss", { x: PX2, z: PZ2 });
VC("kPotSoup", "kKitchen", 0.78, SH + 1.25, SH + 1.32, "soup", { x: PX2, z: PZ2 });
P({ id: "kPotH", layer: "kKitchen", shape: "box", size: [0.3, 0.12, 0.2], pos: [0, R2(SH + 1.35), PZ2], at: [[R2(PX2 - 0.98), 0, 0], [R2(PX2 + 0.98), 0, 0]], mat: "steel" });
// 抽油煙罩（罩體、下緣、擋油板、燈條、風管、吊架）
const HY = 7.2;
BOX("kHood", "kKitchen", SX0 - 0.2, SX1 + 0.2, HY, HY + 1.4, SZ0, SZ1 + 0.5, "hood");
BOX("kHoodLip", "kKitchen", SX0 - 0.25, SX1 + 0.25, HY - 0.15, HY, SZ0, SZ1 + 0.55, "steel");
P({ id: "kHoodBf", layer: "kKitchen", shape: "box", size: [1.3, 0.04, 1.9], pos: [0, R2(HY - 0.02), R2((SZ0 + SZ1) / 2 + 0.2)], at: XS(5, SX0 + 0.8, 1.48).map((x) => [x, 0, 0]), mat: "grate" });
P({ id: "kHoodLt", layer: "kKitchen", shape: "box", size: [6.6, 0.05, 0.2], pos: [R2((SX0 + SX1) / 2), R2(HY - 0.04), R2(SZ1 + 0.3)], mat: "ffu" });
P({ id: "kHoodS", layer: "kKitchen", shape: "box", size: [0.03, 1.4, 0.02], pos: [0, R2(HY + 0.7), R2(SZ1 + 0.51)], at: [-2.5, 0, 2.5].map((dx) => [R2((SX0 + SX1) / 2 + dx), 0, 0]), mat: "seam" });
P({ id: "kHoodSc", layer: "kKitchen", shape: "cyl", size: [0.05, 0.03], pos: [0, R2(HY + 1.2), R2(SZ1 + 0.52)], at: XS(6, SX0 + 0.2, 1.5).map((x) => [x, 0, 0]), mat: "chrome" });
BOX("kDuct", "kKitchen", (SX0 + SX1) / 2 - 1.0, (SX0 + SX1) / 2 + 1.0, HY + 1.4, 10.5, SZ0, SZ0 + 1.6, "steel2");
P({ id: "kDuctJ", layer: "kKitchen", shape: "box", size: [2.05, 0.08, 1.65], pos: [R2((SX0 + SX1) / 2), 0, R2(SZ0 + 0.8)], at: [9.2, 10.0].map((y) => [0, y, 0]), mat: "steel" });
// 出菜台（不鏽鋼台＋上層保溫燈架＋燈）、出單機、盤子、單據夾軌、掛勺
const QX0 = KX - 10.4, QX1 = KX - 4.2;
BOX("kPass", "kKitchen", QX0, QX1, 0.4, SH - 0.1, SZ0, SZ1, "ss");
BOX("kPassTop", "kKitchen", QX0 - 0.05, QX1 + 0.05, SH - 0.1, SH, SZ0, SZ1 + 0.1, "steel2");
BOX("kPassKick", "kKitchen", QX0 + 0.1, QX1 - 0.1, 0, 0.4, SZ0, SZ1 - 0.15, "dark");
BOX("kPassSh", "kKitchen", QX0 + 0.1, QX1 - 0.1, 1.2, 1.26, SZ0 + 0.1, SZ1 - 0.1, "steel2");
P({ id: "kPassLg", layer: "kKitchen", shape: "box", size: [0.12, 0.8, 0.12], pos: [0, 0.8, 0], at: C4((QX0 + QX1) / 2, (SZ0 + SZ1) / 2, (QX1 - QX0) / 2 - 0.15, (SZ1 - SZ0) / 2 - 0.15), mat: "steel" });
P({ id: "kPlate", layer: "kKitchen", shape: "cyl", size: [0.55, 0.05], rot: V, pos: [R2(QX0 + 0.9), 0, -5.0], at: XS(6, 1.33, 0.06).map((y) => [0, y, 0]), mat: "ceram" });
P({ id: "kHeatP", layer: "kKitchen", shape: "cyl", size: [0.07, 2.8], rot: V, pos: [0, R2(SH + 1.4), R2(SZ0 + 0.2)], at: [[R2(QX0 + 0.3), 0, 0], [R2(QX1 - 0.3), 0, 0]], mat: "steel" });
BOX("kHeatSh", "kKitchen", QX0 + 0.1, QX1 - 0.1, SH + 2.8, SH + 2.95, SZ0, SZ0 + 1.6, "steel2");
P({ id: "kHeatL", layer: "kKitchen", shape: "box", size: [2.5, 0.08, 0.3], pos: [0, R2(SH + 2.76), R2(SZ0 + 0.8)], at: [[R2(QX0 + 1.6), 0, 0], [R2(QX1 - 1.6), 0, 0]], mat: "heater" });
HXC("kRail", "kKitchen", 0.05, QX0 + 0.3, QX1 - 0.3, R2(SH + 2.4), R2(SZ0 + 0.25), "chrome");
P({ id: "kTicket", layer: "kKitchen", shape: "box", size: [0.45, 0.7, 0.02], pos: [0, R2(SH + 2.05), R2(SZ0 + 0.3)], at: [0.9, 1.6, 2.3].map((dx) => [R2(QX0 + dx), 0, 0]), mat: "paper" });
HXC("kTool", "kKitchen", 0.05, KW0 + 0.5, SX0 - 0.1, 6.0, -6.0, "chrome");
P({ id: "kLadle", layer: "kKitchen", shape: "cyl", size: [0.04, 1.4], rot: V, pos: [0, 5.3, -5.95], at: [-1.0, -0.6].map((dx) => [R2(SX0 + dx - 0.1), 0, 0]), mat: "steel" });
P({ id: "kLadleB", layer: "kKitchen", shape: "sphere", size: [0.22], scale: [1, 0.6, 1], pos: [0, 4.6, -5.9], at: [-1.0, -0.6].map((dx) => [R2(SX0 + dx - 0.1), 0, 0]), mat: "steel" });
// 出單機（機身、上蓋接縫、出紙口、按鍵、燈）；12-04 r3：配合放大的配方卡加寬、往前移出保溫燈架下方
const TPX = R2(QX1 - 1.1), TPZ = -4.2, TPY = SH;
BOX("kPrn", "kKitchen", TPX - 0.8, TPX + 0.8, TPY, TPY + 0.7, TPZ - 0.6, TPZ + 0.6, "dark");
BOX("kPrnLid", "kKitchen", TPX - 0.75, TPX + 0.75, TPY + 0.7, TPY + 0.78, TPZ - 0.55, TPZ + 0.3, "dram");
P({ id: "kPrnSlot", layer: "kKitchen", shape: "box", size: [1.32, 0.03, 0.08], pos: [TPX, R2(TPY + 0.79), R2(TPZ + 0.38)], mat: "pocket" });
P({ id: "kPrnBtn", layer: "kKitchen", shape: "box", size: [0.12, 0.05, 0.1], pos: [0, R2(TPY + 0.5), R2(TPZ + 0.61)], at: [[R2(TPX + 0.5), 0, 0], [R2(TPX + 0.3), 0, 0]], mat: "panel2" });
P({ id: "kPrnLed", layer: "kKitchen", shape: "box", size: [0.06, 0.06, 0.03], pos: [R2(TPX - 0.55), R2(TPY + 0.5), R2(TPZ + 0.61)], mat: "okLamp" });
PIPE("kPrnCbl", "kKitchen", [[R2(TPX - 0.5), R2(TPY + 0.2), R2(TPZ - 0.6)], [R2(TPX - 0.5), R2(TPY + 0.2), R2(SZ0 + 0.15)], [R2(TPX - 0.5), 0.5, R2(SZ0 + 0.15)]], 0.04, "rubber", { jmat: "rubber" });
// 配方卡（直立朝 +z；1.2×1.6：白卡、上方色塊標題列、四條灰線、左側綠勾、底部一條細線）；y＝卡片下緣
const CW = 1.2, CH = 1.6;
const CARD = (id, L, x, y, z) => {
  BOX(`${id}B`, L, x - CW / 2, x + CW / 2, y, y + CH, z - 0.015, z + 0.015, "paper");
  P({ id: `${id}Hd`, layer: L, shape: "box", size: [R2(CW - 0.1), 0.26, 0.01], pos: [x, R2(y + CH - 0.2), R2(z + 0.02)], mat: "mark" });
  P({ id: `${id}Ln`, layer: L, shape: "box", size: [0.66, 0.06, 0.01], pos: [R2(x + 0.12), 0, R2(z + 0.02)], at: [0.68, 0.52, 0.36, 0.2].map((u) => [0, R2(y + CH * u), 0]), mat: "seam" });
  P({ id: `${id}Ck1`, layer: L, shape: "box", size: [0.06, 0.13, 0.012], rot: [0, 0, 40], pos: [R2(x - 0.4), 0, R2(z + 0.022)], at: [0.68, 0.52, 0.36, 0.2].map((u) => [0, R2(y + CH * u - 0.03), 0]), mat: "okGlow" });
  P({ id: `${id}Ck2`, layer: L, shape: "box", size: [0.06, 0.24, 0.012], rot: [0, 0, -35], pos: [R2(x - 0.32), 0, R2(z + 0.022)], at: [0.68, 0.52, 0.36, 0.2].map((u) => [0, R2(y + CH * u + 0.02), 0]), mat: "okGlow" });
  P({ id: `${id}Ft`, layer: L, shape: "box", size: [0.9, 0.03, 0.01], pos: [x, R2(y + 0.1), R2(z + 0.02)], mat: "ink" });
};
const KC_Y = R2(TPY + 0.78), KC_Z0 = R2(TPZ + 0.38);
LAY("kCard0", [1.3, 1.7, TPX, KC_Y + 0.8]);
CARD("kCard0", "kCard0", TPX, KC_Y, KC_Z0);
[1, 2, 3].forEach((i) => { LAY(`kCard${i}`, [1.3, 1.7, TPX, KC_Y + 0.8]); CARD(`kCard${i}`, `kCard${i}`, TPX, KC_Y, R2(KC_Z0 + i * 0.04)); });
// 12-04 r3（物理必改 1）：鍋上蒸氣改成大量小顆半透明粒子：鍋口小錐角往上，下段小顆較密、上段大顆較淡較寬，進抽油煙罩前淡到幾乎看不見。
// flow 的 keep＋bounces 讓粒子每過一個節點只剩幾成不透明度（第一個節點緊貼起點＝一出鍋就半透明）；jitter＋多道 lanes 讓柱子越往上越寬。
// kSteam 層只留三團極淡的鍋口薄霧（零件），粒子都是 flow。
LAY("kSteam", [3, 4, WX, SH + 2.5]);
P({ id: "kStHaze", layer: "kSteam", shape: "sphere", size: [0.35], scale: [1.6, 0.5, 1.6], pos: [WX, R2(WY + 0.62), WZ], at: [[0, 0, 0], [0.35, 0.12, 0.1], [-0.3, 0.18, -0.12]], mat: "steam4" });
const STB = [WX, R2(WY + 0.42), WZ], up = (dx, dy, dz) => [R2(STB[0] + dx), R2(STB[1] + dy), R2(STB[2] + dz)];
const STEAM = (key, note, path, o) => { actions[key] = { type: "flow", _說明: note, layer: o.layer ?? "kSteam", path, n: o.n, size: o.size, shape: "dot", rate: o.rate, color: "plumeC", track: false, depth: true,
  jitter: o.jitter, lanes: o.lanes, laneDir: o.laneDir, laneGap: o.laneGap, keep: o.keep, bounces: o.bounces, lossFloor: 0.02, ...(o.phase ? { phase: o.phase } : {}) }; };
STEAM("kSteamUp", "炒鍋蒸氣下段：鍋口小顆半透明粒子、窄錐往上（約 1.2 秒一趟）", [up(0, 0, 0), up(0, 0.03, 0), up(0.05, 0.9, 0), up(-0.05, 1.9, 0.05)], { n: 18, size: 0.1, rate: 0.85, jitter: 0.35, lanes: 3, laneDir: [1, 0, 0.25], laneGap: 0.28, keep: 0.42, bounces: [1, 2] });
STEAM("kSteamPuff", "炒鍋蒸氣上段：較大顆、較淡、較寬，往抽油煙罩散開", [up(0, 1.2, 0), up(0, 1.23, 0), up(0.15, 2.2, 0.05), up(-0.1, 3.0, 0.1), up(0.1, R2(HY - 0.3 - STB[1]), 0.15)], { n: 14, size: 0.2, rate: 0.6, jitter: 0.7, lanes: 3, laneDir: [1, 0, 0.35], laneGap: 0.55, keep: 0.38, bounces: [1, 2, 3], phase: 0.3 });
STEAM("kSteamUp2", "炒鍋蒸氣（前後方向的另一組，和 kSteamUp 同時觸發可讓柱子更立體）", [up(0, 0, 0), up(0, 0.03, 0), up(0, 1.0, 0.08), up(0.05, 2.4, 0.15)], { n: 14, size: 0.13, rate: 0.75, jitter: 0.45, lanes: 2, laneDir: [0.3, 0, 1], laneGap: 0.4, keep: 0.4, bounces: [1, 2], phase: 0.5 });
actions.kFlameHi = { type: "pulse", _說明: "爐火藍圈閃動", parts: ["kFlame", "kFlameT"], color: "flameC", glow: 1.0, freq: 2.2, halo: 0.3 };
// 三間分店（外牆、出菜窗＋窗框＋內外台面、雨遮條紋、空白燈箱招牌、玻璃門＋門把、壁燈、盆栽、室內後牆與吊燈）
const SHOPX = [R2(KX + 4.5), R2(KX + 12.0), R2(KX + 19.5)], SFZ = 0;   // 店面外牆面 z
const kWin = [];
const STORE = (i, cx) => {
  const L = `kShop${i + 1}`, wm = ["shopA", "shopB", "shopC"][i], am = ["awnA", "awnB", "awnC"][i], f = SFZ, wx0 = cx - 2.7, wx1 = cx + 0.5, wy0 = 3.0, wy1 = 5.6, dx0 = cx + 1.2, dx1 = cx + 3.0, dy1 = 6.3;
  LAY(L, [7.4, 9, cx, 4.5]);
  BOX(`${L}Wa`, L, cx - 3.5, wx0, 0, 8.6, f - 0.4, f, wm); BOX(`${L}Wb`, L, wx1, dx0, 0, 8.6, f - 0.4, f, wm); BOX(`${L}Wc`, L, dx1, cx + 3.5, 0, 8.6, f - 0.4, f, wm);
  BOX(`${L}Wd`, L, wx0, wx1, 0, wy0, f - 0.4, f, wm); BOX(`${L}We`, L, wx0, wx1, wy1, 8.6, f - 0.4, f, wm); BOX(`${L}Wf`, L, dx0, dx1, dy1, 8.6, f - 0.4, f, wm);
  BOX(`${L}Base`, L, cx - 3.55, cx + 3.55, 0, 0.6, f, f + 0.1, "concD");
  BOX(`${L}Cap`, L, cx - 3.6, cx + 3.6, 8.6, 8.85, f - 0.5, f + 0.15, "steel");
  P({ id: `${L}Pil`, layer: L, shape: "box", size: [0.3, 8.6, 0.12], pos: [0, 4.3, R2(f + 0.06)], at: [[R2(cx - 3.35), 0, 0], [R2(cx + 3.35), 0, 0]], mat: "steel2" });
  // 出菜窗：窗框、外側台面（托架）、內側台面
  P({ id: `${L}WinV`, layer: L, shape: "box", size: [0.12, R2(wy1 - wy0), 0.5], pos: [0, R2((wy0 + wy1) / 2), R2(f - 0.15)], at: [[R2(wx0 + 0.06), 0, 0], [R2(wx1 - 0.06), 0, 0]], mat: "dark" });
  BOX(`${L}WinH`, L, wx0, wx1, wy1 - 0.12, wy1, f - 0.4, f + 0.1, "dark");
  BOX(`${L}Sill`, L, wx0 - 0.2, wx1 + 0.2, wy0 - 0.12, wy0, f - 2.3, f + 1.25, "woodD");
  P({ id: `${L}SillB`, layer: L, shape: "box", size: [0.1, 0.6, 0.6], pos: [0, R2(wy0 - 0.42), R2(f + 0.45)], at: [[R2(wx0 + 0.3), 0, 0], [R2(wx1 - 0.3), 0, 0]], mat: "steel" });
  P({ id: `${L}SillL`, layer: L, shape: "box", size: [0.12, R2(wy0 - 0.12), 0.12], pos: [0, R2((wy0 - 0.12) / 2), R2(f - 2.1)], at: [[R2(wx0 + 0.1), 0, 0], [R2(wx1 - 0.1), 0, 0]], mat: "woodD" });
  // 室內（後牆暖色、側牆、層架、吊燈）
  BOX(`${L}InB`, L, cx - 3.4, cx + 3.4, 0, 8.6, f - 4.2, f - 3.9, "inter2");
  P({ id: `${L}InS`, layer: L, shape: "box", size: [0.3, 8.6, 3.5], pos: [0, 4.3, R2(f - 2.15)], at: [[R2(cx - 3.35), 0, 0], [R2(cx + 3.35), 0, 0]], mat: "inter2" });
  BOX(`${L}InF`, L, cx - 3.4, cx + 3.4, 0, 0.05, f - 3.9, f - 0.4, "woodD");
  BOX(`${L}InSh`, L, wx0 + 0.2, wx1 - 0.2, 5.2, 5.28, f - 3.9, f - 3.4, "wood");
  P({ id: `${L}InJar`, layer: L, shape: "cyl", size: [0.18, 0.4], rot: V, pos: [0, 5.48, R2(f - 3.65)], at: XS(5, wx0 + 0.6, 0.5).map((x) => [x, 0, 0]), mat: "cof" });
  VC(`${L}InPc`, L, 0.03, 6.6, 8.6, "dark", { x: R2((wx0 + wx1) / 2), z: R2(f - 1.8) });
  P({ id: `${L}InPl`, layer: L, shape: "sphere", size: [0.32], scale: [1, 0.6, 1], pos: [R2((wx0 + wx1) / 2), 6.5, R2(f - 1.8)], mat: "warm" });
  // 雨遮：斜面布（底色＋條紋）、垂邊、兩支斜撐
  const ay = 7.0, ad = 1.8;
  P({ id: `${L}Awn`, layer: L, shape: "box", size: [7.2, 0.08, ad], rot: [22, 0, 0], pos: [cx, ay, R2(f + ad / 2 * 0.93)], mat: "fab" });
  P({ id: `${L}AwnS`, layer: L, shape: "box", size: [0.45, 0.09, ad], rot: [22, 0, 0], pos: [0, ay, R2(f + ad / 2 * 0.93)], at: XS(8, cx - 3.15, 0.9).map((x) => [x, 0, 0]), mat: am });
  BOX(`${L}AwnV`, L, cx - 3.6, cx + 3.6, ay - 0.34 - 0.35, ay - 0.34, f + ad * 0.93 - 0.04, f + ad * 0.93 + 0.02, am);
  P({ id: `${L}AwnA`, layer: L, shape: "box", size: [0.06, 0.06, 2.0], rot: [-35, 0, 0], pos: [0, R2(ay - 0.6), R2(f + 0.8)], at: [[R2(cx - 3.2), 0, 0], [R2(cx + 3.2), 0, 0]], mat: "steel" });
  // 招牌：燈箱框＋空白發光面（不寫字）
  BOX(`${L}Sg`, L, cx - 2.9, cx + 2.9, 7.55, 8.45, f, f + 0.25, "dark");
  BOX(`${L}SgF`, L, cx - 2.75, cx + 2.75, 7.65, 8.35, f + 0.25, f + 0.27, "sign");
  // 玻璃門：門框、玻璃、門把、門檻
  BOX(`${L}Dr`, L, dx0, dx1, 0.1, dy1, f - 0.25, f - 0.2, "glassB");
  P({ id: `${L}DrF`, layer: L, shape: "box", size: [0.12, R2(dy1), 0.2], pos: [0, R2(dy1 / 2), R2(f - 0.2)], at: [[R2(dx0 + 0.06), 0, 0], [R2(dx1 - 0.06), 0, 0], [R2((dx0 + dx1) / 2), 0, 0]], mat: "dark" });
  BOX(`${L}DrT`, L, dx0, dx1, dy1 - 0.12, dy1, f - 0.3, f - 0.1, "dark");
  VC(`${L}DrH`, L, 0.04, 2.6, 3.8, "chrome", { x: R2((dx0 + dx1) / 2 - 0.2), z: R2(f - 0.05) });
  // 壁燈、盆栽
  BOX(`${L}Lp`, L, dx1 + 0.05, dx1 + 0.35, 5.0, 5.5, f, f + 0.3, "dark");
  P({ id: `${L}LpG`, layer: L, shape: "box", size: [0.24, 0.1, 0.24], pos: [R2(dx1 + 0.2), 4.95, R2(f + 0.15)], mat: "warm" });
  VC(`${L}Pot`, L, 0.4, 0, 0.8, "porc", { x: R2(cx - 3.0), z: R2(f + 0.6) });
  P({ id: `${L}Bush`, layer: L, shape: "sphere", size: [0.55], pos: [R2(cx - 3.0), 1.3, R2(f + 0.6)], at: [[0, 0, 0], [0.25, 0.3, 0.1], [-0.2, 0.35, -0.1]], mat: "leaf" });
  // 12-04 r3：屋頂板＋女兒牆（不再是空心盒）
  BOX(`${L}Roof`, L, cx - 3.5, cx + 3.5, 8.6, 8.75, f - 4.3, f - 0.4, "roof");
  P({ id: `${L}Par`, layer: L, shape: "box", size: [0.2, 0.5, 4.05], pos: [0, 9.0, R2(f - 2.3)], at: [[R2(cx - 3.45), 0, 0], [R2(cx + 3.45), 0, 0]], mat: "steel" });
  BOX(`${L}ParB`, L, cx - 3.55, cx + 3.55, 8.6, 9.25, f - 4.4, f - 4.2, "steel");
  P({ id: `${L}RoofV`, layer: L, shape: "box", size: [0.9, 0.5, 0.9], pos: [R2(cx + 1.5), 9.0, R2(f - 2.6)], mat: "panel2" });
  // 12-04 r3（物理必改 3）：窗台外側右端的立式卡架（壓克力立板＋底座＋後撐＋上緣金屬夾），配方卡落在這裡
  const hx = R2(cx - 0.05), hz = R2(f + 0.75), hy = R2(wy0);
  BOX(`${L}HdBase`, L, hx - 0.55, hx + 0.55, hy, hy + 0.08, hz - 0.2, hz + 0.3, "dark");
  BOX(`${L}HdBd`, L, hx - 0.68, hx + 0.68, hy + 0.08, hy + 1.88, hz - 0.03, hz + 0.03, "glassDark");
  P({ id: `${L}HdSt`, layer: L, shape: "box", size: [0.08, 1.2, 0.08], rot: [25, 0, 0], pos: [0, R2(hy + 0.6), R2(hz - 0.3)], at: [[R2(hx - 0.45), 0, 0], [R2(hx + 0.45), 0, 0]], mat: "steel" });
  BOX(`${L}HdClip`, L, hx - 0.25, hx + 0.25, hy + 1.68, hy + 1.9, hz + 0.06, hz + 0.12, "chrome");
  P({ id: `${L}HdClipP`, layer: L, shape: "cyl", size: [0.04, 0.5], rot: HX, pos: [hx, R2(hy + 1.86), R2(hz + 0.06)], mat: "steel" });
  const holdY = R2(hy + 0.2), holdZ = R2(hz + 0.045);   // 卡片下緣高度、卡片中心 z（貼在立板正面）
  kWin.push({ x: R2((wx0 + wx1) / 2), y: R2(wy0 + 0.05), z: R2(f), dishX: R2(cx - 1.75), dishZ: R2(f - 1.3), holdX: hx, holdY, holdZ, _說明: "holdX/holdY/holdZ＝卡片落定時的下緣中心（與 info.kCard 同一參考點）；kCard{j+1} 起點 z 比 kCard 多 j×0.04，holdZ 已扣掉" });
  return { wx0, wx1, wy0 };
};
const KS = SHOPX.map((cx, i) => STORE(i, cx));
// 三種出菜（放在出菜窗內側台面上，往 +z 滑到外側台面）
const KD_DZ = 1.5;   // 12-04 r3：菜起點在窗內（dishZ＝f−1.3），滑 1.5 到 f＋0.2，整盤落在外側窗台上
kWin.forEach((w, j) => { w.holdZ = R2(w.holdZ - j * 0.04); });
const kd = (i) => ({ x: kWin[i].dishX, y: kWin[i].y, dishZ: kWin[i].dishZ });
LAY("kDish1", [2, 0.8, kd(0).x, kd(0).y + 0.3]);
{ const { x, y, dishZ: z } = kd(0);
  VC("kDish1P", "kDish1", 0.75, y, y + 0.06, "ceram", { x, z }); VT("kDish1R", "kDish1", 0.78, 0.6, y + 0.06, y + 0.12, "ceram", { x, z });
  P({ id: "kDish1F", layer: "kDish1", shape: "sphere", size: [0.16], scale: [1, 0.6, 1], pos: [x, R2(y + 0.14), z], at: Array.from({ length: 10 }, (_, i) => { const [dx, dz] = pol(i * 36 + 10, 0.18 + (i % 2) * 0.2); return [dx, 0, dz]; }), mat: "foodG" });
  P({ id: "kDish1M", layer: "kDish1", shape: "box", size: [0.22, 0.1, 0.14], pos: [x, R2(y + 0.2), z], at: Array.from({ length: 6 }, (_, i) => { const [dx, dz] = pol(i * 60 + 35, 0.25); return [dx, 0, dz]; }), mat: "foodR" });
  P({ id: "kDish1G", layer: "kDish1", shape: "sphere", size: [0.07], pos: [x, R2(y + 0.27), z], at: [[0, 0, 0], [0.1, 0, 0.05], [-0.08, 0, -0.06]], mat: "foodO" }); }
LAY("kDish2", [1.9, 0.6, kd(1).x, kd(1).y + 0.2]);
{ const { x, y, dishZ: z } = kd(1);
  BOX("kDish2T", "kDish2", x - 0.9, x + 0.9, y, y + 0.05, z - 0.45, z + 0.45, "woodD");
  [-0.58, 0, 0.58].forEach((dx, i) => { const xx = R2(x + dx);
    VC(`kDish2P${i}`, "kDish2", 0.27, y + 0.05, y + 0.1, "ceram", { x: xx, z }); VT(`kDish2R${i}`, "kDish2", 0.28, 0.22, y + 0.1, y + 0.17, "ceram", { x: xx, z });
    P({ id: `kDish2F${i}`, layer: "kDish2", shape: "sphere", size: [0.08], scale: [1, 0.6, 1], pos: [xx, R2(y + 0.15), z], at: [[0, 0, 0], [0.09, 0, 0.05], [-0.08, 0, 0.06], [0.02, 0.02, -0.09]], mat: ["foodG", "rice", "foodO"][i] }); }); }
LAY("kDish3", [1.9, 3, kd(2).x, kd(2).y + 1.2]);
{ const { x, y, dishZ: z } = kd(2);
  VC("kDish3U", "kDish3", 0.9, y, y + 0.05, "ceram", { x, z });
  VC("kDish3F", "kDish3", 0.3, y + 0.05, y + 0.12, "ceram", { x, z });
  VT("kDish3B0", "kDish3", 0.42, 0.36, y + 0.12, y + 0.24, "ceram", { x, z }); VT("kDish3B1", "kDish3", 0.55, 0.49, y + 0.24, y + 0.38, "ceram", { x, z }); VT("kDish3B2", "kDish3", 0.64, 0.58, y + 0.38, y + 0.52, "ceram", { x, z });
  VC("kDish3S", "kDish3", 0.57, y + 0.44, y + 0.48, "soup", { x, z });
  P({ id: "kDish3G", layer: "kDish3", shape: "sphere", size: [0.06], scale: [1, 0.5, 1], pos: [x, R2(y + 0.49), z], at: [[0.1, 0, 0.1], [-0.15, 0, 0.05], [0.05, 0, -0.18], [-0.05, 0, 0.2]], mat: "foodG" });
  P({ id: "kDish3Sp", layer: "kDish3", shape: "box", size: [0.08, 0.04, 0.9], rot: [-25, 0, 0], pos: [R2(x + 0.3), R2(y + 0.7), R2(z + 0.2)], mat: "ceram" });
  // 12-04 r3：湯碗熱氣同樣改小顆半透明粒子（路徑在 kDish3 層裡，跟著碗一起滑出）
  STEAM("kBowlSteam", "湯碗熱氣：湯面小顆半透明粒子往上、變淡變寬（碗滑出到位後才觸發）", [[x, R2(y + 0.5), z], [x, R2(y + 0.53), z], [R2(x + 0.05), R2(y + 1.1), R2(z + 0.05)], [R2(x - 0.05), R2(y + 1.8), R2(z + 0.1)]], { layer: "kDish3", n: 14, size: 0.08, rate: 0.7, jitter: 0.3, lanes: 2, laneDir: [1, 0, 0.3], laneGap: 0.22, keep: 0.42, bounces: [1, 2] }); }

// ═════ 站 P：台灣新產品導入／量產線（x 120；1 單位≈10 cm）═════
const PX = 120;
LAY("pGround", [64, 2, PX, 0], true);
BOX("pFloor", "pGround", PX - 34, PX + 34, -0.3, 0, -16, 40, "epoxy");
P({ id: "pFloorJ", layer: "pGround", shape: "box", size: [68, 0.012, 0.04], pos: [PX, 0.006, 0], at: XS(14, -14, 4).map((z) => [0, 0, z]), mat: "seam" });
P({ id: "pFloorJz", layer: "pGround", shape: "box", size: [0.04, 0.012, 56], pos: [0, 0.006, 12], at: XS(17, PX - 32, 4).map((x) => [x, 0, 0]), mat: "seam" });
// 中央組裝區：黃色地標膠帶框＋四角 L 標記
LAY("pZone", [20, 1, PX, 0.1]);
DASHRECT("pZoneL", "pZone", PX - 10, PX + 10, -0.5, 13, 0.02, 0.25, 1.2, 0.5, "warnY");
// 防靜電工作台（台面藍灰＋前緣防撞條、鋼腳、下層板、背板＋插座條、上層架、接地端子＋線）
LAY("pBench", [22, 18, PX, 8]);
const BX0 = PX - 9.5, BX1 = PX + 9.5, BZ0 = -11.5, BZ1 = -1.6, BH = 9;
BOX("pBTop", "pBench", BX0, BX1, BH - 0.4, BH, BZ0, BZ1, "bench");
BOX("pBEdge", "pBench", BX0, BX1, BH - 0.5, BH + 0.02, BZ1, BZ1 + 0.15, "rubber");
P({ id: "pBLeg", layer: "pBench", shape: "box", size: [0.5, R2(BH - 0.4), 0.5], pos: [0, R2((BH - 0.4) / 2), 0], at: C4(PX, (BZ0 + BZ1) / 2, 9.2, (BZ1 - BZ0) / 2 - 0.3), mat: "steel" });
P({ id: "pBFoot", layer: "pBench", shape: "cyl", size: [0.4, 0.15], rot: V, pos: [0, 0.075, 0], at: C4(PX, (BZ0 + BZ1) / 2, 9.2, (BZ1 - BZ0) / 2 - 0.3), mat: "rubber" });
BOX("pBShelf", "pBench", BX0 + 0.3, BX1 - 0.3, 1.8, 2.0, BZ0 + 0.3, BZ1 - 0.3, "steel2");
P({ id: "pBStr", layer: "pBench", shape: "box", size: [18.4, 0.3, 0.3], pos: [PX, 1.0, 0], at: [[0, 0, R2(BZ0 + 0.3)], [0, 0, R2(BZ1 - 0.3)]], mat: "steel" });
P({ id: "pBUp", layer: "pBench", shape: "box", size: [0.4, 8, 0.4], pos: [0, R2(BH + 4), R2(BZ0 + 0.2)], at: [[R2(BX0 + 0.2), 0, 0], [R2(BX1 - 0.2), 0, 0]], mat: "steel" });
BOX("pBBack", "pBench", BX0 + 0.4, BX1 - 0.4, BH, BH + 3.2, BZ0, BZ0 + 0.1, "panel2");
P({ id: "pBBackH", layer: "pBench", shape: "box", size: [0.12, 0.12, 0.05], pos: [0, 0, R2(BZ0 + 0.13)], at: Array.from({ length: 60 }, (_, i) => [R2(BX0 + 1.0 + (i % 20) * 0.9), R2(BH + 0.6 + Math.floor(i / 20) * 0.9), 0]), mat: "pocket" });
BOX("pBOut", "pBench", BX0 + 1, BX1 - 1, BH + 3.3, BH + 4.0, BZ0, BZ0 + 0.5, "panel");
P({ id: "pBOutS", layer: "pBench", shape: "box", size: [0.5, 0.4, 0.03], pos: [0, R2(BH + 3.65), R2(BZ0 + 0.51)], at: XS(10, BX0 + 2.2, 1.6).map((x) => [x, 0, 0]), mat: "panel2" });
P({ id: "pBOutL", layer: "pBench", shape: "box", size: [0.12, 0.12, 0.03], pos: [R2(BX0 + 1.4), R2(BH + 3.65), R2(BZ0 + 0.52)], mat: "lampR" });
BOX("pBUpSh", "pBench", BX0, BX1, BH + 7.8, BH + 8.0, BZ0, BZ0 + 2.6, "steel2");
P({ id: "pBUpBin", layer: "pBench", shape: "box", size: [1.6, 1.0, 2.0], pos: [0, R2(BH + 8.5), R2(BZ0 + 1.3)], at: XS(9, BX0 + 1.4, 2.03).map((x) => [x, 0, 0]), mat: "bin" });
P({ id: "pBUpLt", layer: "pBench", shape: "box", size: [16, 0.12, 0.4], pos: [PX, R2(BH + 7.72), R2(BZ0 + 2.2)], mat: "ffu" });
BOX("pGnd", "pBench", BX1 - 1.6, BX1 - 0.6, BH - 1.2, BH - 0.5, BZ1 + 0.15, BZ1 + 0.4, "okLamp");
P({ id: "pGndJ", layer: "pBench", shape: "cyl", size: [0.1, 0.1], pos: [0, R2(BH - 0.85), R2(BZ1 + 0.45)], at: [[R2(BX1 - 1.35), 0, 0], [R2(BX1 - 0.85), 0, 0]], mat: "padAu" });
PIPE("pGndW", "pBench", [[R2(BX1 - 1.35), R2(BH - 0.85), R2(BZ1 + 0.5)], [R2(BX1 - 1.35), R2(BH + 0.15), R2(BZ1 + 0.5)], [R2(BX1 - 1.35), R2(BH + 0.15), R2(BZ1 - 1.2)], [R2(PX + 3.3), R2(BH + 0.15), R2(BZ1 - 1.2)]], 0.05, "lampG", { jmat: "lampG" });
BOX("pGndClip", "pBench", PX + 3.0, PX + 3.4, BH, BH + 0.35, BZ1 - 1.4, BZ1 - 1.0, "chrome");
// 地上防靜電地墊＋接地扣
BOX("pMat", "pBench", BX0 + 0.5, BX1 - 0.5, 0, 0.05, BZ1 + 0.4, BZ1 + 4.6, "esd");
VC("pMatSn", "pBench", 0.18, 0.05, 0.12, "chrome", { x: R2(BX1 - 1.2), z: R2(BZ1 + 0.9) });
PIPE("pMatW", "pBench", [[R2(BX1 - 1.2), 0.1, R2(BZ1 + 0.9)], [R2(BX1 - 0.3), 0.1, R2(BZ1 + 0.9)], [R2(BX1 - 0.3), 0.1, R2(BZ1 - 0.3)]], 0.04, "lampG", { jmat: "lampG" });
// 測試治具（底板、定位銷、肘夾、墊塊）＋上面的運算托盤（開蓋）＋測試線＋測試盒
LAY("pFix", [6, 2, PX, BH + 0.5]);
BOX("pFixB", "pFix", PX - 2.9, PX + 2.9, BH, BH + 0.25, BZ0 + 0.4, BZ1 - 0.2, "gunm");
P({ id: "pFixPin", layer: "pFix", shape: "cyl", size: [0.1, 0.35], rot: V, pos: [0, R2(BH + 0.42), 0], at: C4(PX, (BZ0 + BZ1) / 2 + 0.1, 2.55, 4.5), mat: "chrome" });
P({ id: "pFixPad", layer: "pFix", shape: "box", size: [0.6, 0.15, 0.6], pos: [0, R2(BH + 0.325), 0], at: C4(PX, (BZ0 + BZ1) / 2 + 0.1, 1.6, 3.6), mat: "rubber" });
P({ id: "pFixClB", layer: "pFix", shape: "box", size: [0.3, 0.3, 0.5], pos: [0, R2(BH + 0.4), 0], at: [[PX - 2.65, 0, -9.5], [PX + 2.65, 0, -9.5], [PX - 2.65, 0, -4.5], [PX + 2.65, 0, -4.5]].map((p) => p.map(R2)), mat: "steel" });
P({ id: "pFixClH", layer: "pFix", shape: "box", size: [0.12, 0.12, 0.8], rot: [-30, 0, 0], pos: [0, R2(BH + 0.75), 0], at: [[PX - 2.65, 0, -9.3], [PX + 2.65, 0, -9.3], [PX - 2.65, 0, -4.3], [PX + 2.65, 0, -4.3]].map((p) => p.map(R2)), mat: "mark" });
const PTY = R2(BH + 0.4), PTZF = R2(BZ1 - 0.3);
TRAYOPEN("pFT", "pFix", PX, PTY, PTZF, { d: 8.6 });
PIPE("pFixC0", "pFix", [[R2(PX - 0.42), R2(PTY + 0.22), R2(PTZF + 0.05)], [R2(PX - 0.42), R2(PTY + 0.22), R2(PTZF + 0.6)], [R2(PX + 6.0), R2(PTY + 0.22), R2(PTZF + 0.6)], [R2(PX + 6.0), R2(PTY + 0.22), R2(PTZF - 1.0)]], 0.06, "cableB", { jmat: "cableB" });
PIPE("pFixC1", "pFix", [[R2(PX + 0.14), R2(PTY + 0.22), R2(PTZF + 0.05)], [R2(PX + 0.14), R2(PTY + 0.22), R2(PTZF + 0.45)], [R2(PX + 6.4), R2(PTY + 0.22), R2(PTZF + 0.45)], [R2(PX + 6.4), R2(PTY + 0.22), R2(PTZF - 1.0)]], 0.06, "cableY", { jmat: "cableY" });
BOX("pTBox", "pFix", PX + 5.2, PX + 7.6, BH, BH + 1.4, BZ1 - 4.4, BZ1 - 1.0, "dark");
P({ id: "pTBoxL", layer: "pFix", shape: "box", size: [0.12, 0.12, 0.03], pos: [0, R2(BH + 1.05), R2(BZ1 - 0.98)], at: XS(5, PX + 5.6, 0.3).map((x) => [x, 0, 0]), mat: "okLamp" });
P({ id: "pTBoxP", layer: "pFix", shape: "box", size: [0.26, 0.18, 0.03], pos: [0, R2(BH + 0.5), R2(BZ1 - 0.98)], at: XS(5, PX + 5.6, 0.45).map((x) => [x, 0, 0]), mat: "steel2" });
P({ id: "pTBoxV", layer: "pFix", shape: "box", size: [0.02, 0.06, 2.6], pos: [R2(PX + 7.61), 0, R2(BZ1 - 2.7)], at: [0.3, 0.5, 0.7, 0.9, 1.1].map((y) => [0, R2(BH + y), 0]), mat: "pocket" });
// 量測螢幕（螢幕臂、底座夾具、黑框、畫面：綠勾列表＋灰色文字條＋綠色狀態格）
LAY("pScreen", [6, 5, PX + 5, BH + 5]);
const MX0 = R2(PX + 4.8), MYc = R2(BH + 5.3), MZ = R2(BZ0 + 1.4);
P({ id: "pMonClamp", layer: "pScreen", shape: "box", size: [0.8, 0.5, 1.0], pos: [MX0, R2(BH + 0.25), R2(BZ0 + 0.6)], mat: "dark" });
VC("pMonPole", "pScreen", 0.18, BH + 0.5, BH + 6.0, "steel", { x: MX0, z: R2(BZ0 + 0.6) });
ZC("pMonArm", "pScreen", 0.14, BZ0 + 0.6, MZ - 0.25, MX0, MYc, "steel");
SPH("pMonJ", "pScreen", 0.22, MX0, MYc, R2(BZ0 + 0.6), "dark");
BOX("pMon", "pScreen", MX0 - 2.7, MX0 + 2.7, MYc - 1.65, MYc + 1.65, MZ - 0.25, MZ, "dark");
BOX("pMonS", "pScreen", MX0 - 2.55, MX0 + 2.55, MYc - 1.45, MYc + 1.55, MZ, MZ + 0.02, "screenD");
P({ id: "pMonHd", layer: "pScreen", shape: "box", size: [4.9, 0.32, 0.01], pos: [MX0, R2(MYc + 1.32), R2(MZ + 0.03)], mat: "screen" });
const ROWS = XS(7, MYc + 0.85, -0.36);
P({ id: "pMonC1", layer: "pScreen", shape: "box", size: [0.05, 0.12, 0.01], rot: [0, 0, 40], pos: [R2(MX0 - 2.25), 0, R2(MZ + 0.035)], at: ROWS.map((y) => [0, R2(y - 0.03), 0]), mat: "okGlow" });
P({ id: "pMonC2", layer: "pScreen", shape: "box", size: [0.05, 0.22, 0.01], rot: [0, 0, -35], pos: [R2(MX0 - 2.17), 0, R2(MZ + 0.035)], at: ROWS.map((y) => [0, R2(y + 0.01), 0]), mat: "okGlow" });
P({ id: "pMonTx", layer: "pScreen", shape: "box", size: [2.4, 0.08, 0.01], pos: [R2(MX0 - 0.6), 0, R2(MZ + 0.03)], at: ROWS.map((y, i) => [R2(-((i * 37) % 5) * 0.12), y, 0]), mat: "steel2" });
P({ id: "pMonOk", layer: "pScreen", shape: "box", size: [0.7, 0.2, 0.01], pos: [R2(MX0 + 1.65), 0, R2(MZ + 0.03)], at: ROWS.map((y) => [0, y, 0]), mat: "okGlow" });
P({ id: "pMonLed", layer: "pScreen", shape: "box", size: [0.1, 0.05, 0.02], pos: [R2(MX0 + 2.4), R2(MYc - 1.57), R2(MZ + 0.01)], mat: "ledB" });
actions.pChecks = { type: "pulse", _說明: "量測螢幕：綠勾與狀態格亮起（測試通過）", parts: ["pMonC1", "pMonC2", "pMonOk"], color: "okC2", glow: 1.0, freq: 0.01, halo: 0.2, steady: true };
// 工作燈（夾座、兩節臂、關節、燈罩、燈面）
LAY("pLamp", [4, 8, PX - 7, BH + 4]);
const LX0 = R2(PX - 8.2), LZ0 = R2(BZ0 + 0.8);
BOX("pLmpBase", "pLamp", LX0 - 0.5, LX0 + 0.5, BH, BH + 0.5, LZ0 - 0.5, LZ0 + 0.5, "dark");
P({ id: "pLmpA1", layer: "pLamp", shape: "cyl", size: [0.12, 4.0], rot: [-75, 0, 0], pos: [LX0, R2(BH + 0.5 + 1.93), R2(LZ0 + 0.52)], mat: "steel" });
SPH("pLmpJ1", "pLamp", 0.22, LX0, R2(BH + 4.4), R2(LZ0 + 1.04), "dark");
P({ id: "pLmpA2", layer: "pLamp", shape: "cyl", size: [0.1, 3.6], rot: [-15, 0, 0], pos: [LX0, R2(BH + 4.4 - 0.47), R2(LZ0 + 1.04 + 1.74)], mat: "steel" });
P({ id: "pLmpSpr", layer: "pLamp", shape: "cyl", size: [0.05, 2.4], rot: [-75, 0, 0], pos: [R2(LX0 + 0.18), R2(BH + 0.5 + 1.93), R2(LZ0 + 0.52)], mat: "chrome" });
P({ id: "pLmpHd", layer: "pLamp", shape: "box", size: [2.2, 0.4, 1.1], pos: [LX0, R2(BH + 3.6), R2(LZ0 + 4.5)], mat: "panel" });
P({ id: "pLmpLe", layer: "pLamp", shape: "box", size: [2.0, 0.04, 0.9], pos: [LX0, R2(BH + 3.38), R2(LZ0 + 4.5)], mat: "ffu" });
P({ id: "pLmpFin", layer: "pLamp", shape: "box", size: [2.1, 0.12, 0.05], pos: [LX0, R2(BH + 3.86), 0], at: [-0.3, -0.1, 0.1, 0.3].map((dz) => [0, 0, R2(LZ0 + 4.5 + dz)]), mat: "steel2" });
// 零件料架（四立柱、五層板、料盒＋標籤槽、側邊斜撐）
LAY("pRack", [7, 18, PX + 14, 9]);
const RKX0 = PX + 11, RKX1 = PX + 17.6, RKZ0 = -11.5, RKZ1 = -6.5;
P({ id: "pRkPost", layer: "pRack", shape: "box", size: [0.3, 18, 0.3], pos: [0, 9, 0], at: C4((RKX0 + RKX1) / 2, (RKZ0 + RKZ1) / 2, (RKX1 - RKX0) / 2 - 0.15, (RKZ1 - RKZ0) / 2 - 0.15), mat: "steel" });
P({ id: "pRkHole", layer: "pRack", shape: "box", size: [0.06, 0.18, 0.02], pos: [0, 0, R2(RKZ1 - 0.0)], at: [RKX0 + 0.15, RKX1 - 0.15].flatMap((x) => XS(34, 0.6, 0.5).map((y) => [R2(x), y, 0])), mat: "pocket" });
const RKY = [0.6, 4.6, 8.6, 12.6, 16.6];
P({ id: "pRkSh", layer: "pRack", shape: "box", size: [R2(RKX1 - RKX0), 0.12, R2(RKZ1 - RKZ0)], pos: [R2((RKX0 + RKX1) / 2), 0, R2((RKZ0 + RKZ1) / 2)], at: RKY.map((y) => [0, y, 0]), mat: "steel2" });
P({ id: "pRkLip", layer: "pRack", shape: "box", size: [R2(RKX1 - RKX0), 0.35, 0.06], pos: [R2((RKX0 + RKX1) / 2), 0, R2(RKZ1)], at: RKY.map((y) => [0, R2(y - 0.1), 0]), mat: "steel" });
const BINS = RKY.slice(0, 4).flatMap((y, r) => [0, 1, 2].map((c) => [R2(RKX0 + 1.1 + c * 2.2), R2(y + 0.06 + 1.1), R2(RKZ1 - 2.2)]));
P({ id: "pRkBin", layer: "pRack", shape: "box", size: [1.9, 2.2, 4.0], pos: [0, 0, 0], at: BINS, mat: "bin" });
P({ id: "pRkBinF", layer: "pRack", shape: "box", size: [1.6, 0.7, 0.4], pos: [0, 0.8, 1.9], at: BINS, mat: "bin" });
P({ id: "pRkBinL", layer: "pRack", shape: "box", size: [0.9, 0.35, 0.02], pos: [0, 0.2, 2.01], at: BINS, mat: "paper" });
P({ id: "pRkBr", layer: "pRack", shape: "box", size: [0.08, 6.0, 0.08], rot: [0, 0, 32], pos: [R2(RKX1 + 0.05), 0, 0], at: [[0, 4.6, -9.0], [0, 12.6, -9.0]], mat: "steel" });
// 四台推車（初始在組裝區外側；genscript 用 shift 推進）
const P_CART_D = { pCase: { axis: "x", d: 28 }, pTray: { axis: "x", d: -28 }, pCold: { axis: "x", d: 28 }, pPsu: { axis: "x", d: -28 } };   // 12-04 r2：冷板車、電源車改從側面沿 z＝11.5 推進（不從 2D 卡片底下穿過）
const PFIN = { pCase: [PX - 7.5, 6.5], pTray: [PX + 7.5, 6.5], pCold: [PX - 2.4, 11.5], pPsu: [PX + 2.4, 11.5] };   // 12-04 r4：冷板、電源車終點往 −z 4 單位（避開下方資訊卡）；機殼、托盤車往兩側讓位
const PST = Object.fromEntries(Object.entries(PFIN).map(([k, [x, z]]) => [k, P_CART_D[k].axis === "x" ? [R2(x - P_CART_D[k].d), z] : [x, R2(z - P_CART_D[k].d)]]));
{ const [x, z] = PST.pCase; LAY("pCase", [6.4, 10, x, 4.5]); const c = CARTS("pCaseK", "pCase", x, z, 5.4, 9.8, { axle: "z", tail: [-1, 0] }); CHASSIS("pCaseI", "pCase", x, c.top, R2(z + 4.3)); WACT("pWhlCase", c.whl, "z", P_CART_D.pCase.d, CR, "機殼推車輪子（軸沿 z）：轉角＝−位移÷0.6（往 +x 推 28 單位）；推完停住"); }
{ const [x, z] = PST.pTray; LAY("pTray", [6.4, 10, x, 4.5]); const c = CARTS("pTrayK", "pTray", x, z, 5.4, 9.8, { axle: "z", tail: [1, 0] }); TRAYOPEN("pTrayI", "pTray", x, c.top, R2(z + 4.3)); WACT("pWhlTray", c.whl, "z", P_CART_D.pTray.d, CR, "托盤推車輪子（軸沿 z）：往 −x 推 28 單位；推完停住"); }
{ const [x, z] = PST.pCold; LAY("pCold", [5, 10, x, 4.5]); const c = CARTS("pColdK", "pCold", x, z, 4.4, 5.6, { axle: "z", tail: [-1, 0] });
  BOX("pColdFm", "pCold", x - 1.9, x + 1.9, c.top, c.top + 0.5, z - 2.3, z + 1.9, "rubber");
  [[-0.95, -1.15], [0.95, -1.15], [-0.95, 0.85], [0.95, 0.85]].forEach(([dx, dz], i) => COLDPLATE(`pColdP${i}`, "pCold", R2(x + dx), R2(c.top + 0.5), R2(z + dz), 1.5));
  WACT("pWhlCold", c.whl, "z", P_CART_D.pCold.d, CR, "冷板推車輪子（軸沿 z）：往 +x 推 28 單位＝繞 +z 負轉（轉角＝位移÷0.6）；推完停住"); }
{ const [x, z] = PST.pPsu; LAY("pPsu", [5, 10, x, 4.5]); const c = CARTS("pPsuK", "pPsu", x, z, 4.4, 7.4, { axle: "z", tail: [1, 0] });
  [-1.35, -0.45, 0.45, 1.35].forEach((dx, i) => PSUMOD(`pPsuM${i}`, "pPsu", R2(x + dx), c.top, R2(z - 3.2), 0.73, 0.42, 6.0, { wire: 0.3 }));
  P({ id: "pPsuSep", layer: "pPsu", shape: "box", size: [0.08, 0.5, 6.2], pos: [0, R2(c.top + 0.25), R2(z - 0.2)], at: [-1.8, -0.9, 0, 0.9, 1.8].map((dx) => [R2(x + dx), 0, 0]), mat: "foam" });
  WACT("pWhlPsu", c.whl, "z", P_CART_D.pPsu.d, CR, "電源推車輪子（軸沿 z）：往 −x 推 28 單位＝繞 +z 正轉；推完停住"); }

// ═════ 站 A：墨西哥整櫃組裝（x 180；1 單位≈10 cm）═════
const AX = 180, AZ = -3, A_PUSH = 6;
LAY("aGround", [56, 2, AX, 0], true);
BOX("aFloor", "aGround", AX - 28, AX + 28, -0.3, 0, -22, 24, "epoxy");
P({ id: "aFloorJ", layer: "aGround", shape: "box", size: [56, 0.012, 0.04], pos: [AX, 0.006, 0], at: XS(11, -20, 4).map((z) => [0, 0, z]), mat: "seam" });
P({ id: "aLineY", layer: "aGround", shape: "box", size: [0.3, 0.02, 40], pos: [0, 0.012, 2], at: [[AX - 12, 0, 0], [AX + 12, 0, 0]], mat: "warnY" });
P({ id: "aLineX", layer: "aGround", shape: "box", size: [24.3, 0.02, 0.3], pos: [AX, 0.012, 0], at: [[0, 0, 12.5], [0, 0, -18]], mat: "warnY" });
P({ id: "aArrow", layer: "aGround", shape: "box", size: [0.25, 0.02, 1.6], rot: [0, 40, 0], pos: [0, 0.014, 17], at: [[AX - 0.5, 0, 0]], mat: "lineW" });
P({ id: "aArrow2", layer: "aGround", shape: "box", size: [0.25, 0.02, 1.6], rot: [0, -40, 0], pos: [0, 0.014, 17], at: [[AX + 0.5, 0, 0]], mat: "lineW" });
LAY("aRack", [7, 26, AX, 13]);
LAY("aPush", [5, 1, AX, 11]);
// 12-04 r3（機構必改 1、物理必改 4）：托盤全部已插好，只留上組最下面一格（中段）空著；那片托盤建在「插好」的位置（aPush 層），
// genscript 開場把它往外推 A_PUSH_VEC 放到升降托盤車上，再沿滑軌（機櫃法線）推入。整站（地面除外）最後繞機櫃中心轉 A_YAW，鏡頭看得到正面與側面。
const AR = RACK72("aRk", "aRack", AX, AZ, { hose: { back: 4.5, down: 20.5 }, trayLayer: (k, g, i) => (g === "top" && i === 9 ? "aPush" : "aRack") });
const APT = AR.trays.find((t) => t.layer === "aPush"), A_OUT = 9.6;   // 推入前：托盤整片在機櫃外（後緣離櫃前緣 0.15）
actions.aLed = { type: "pulse", _說明: "托盤推到底後狀態燈亮", parts: AR.leds, color: "okC", glow: 0.9, freq: 1.2, halo: 0.15 };
// 液冷分配櫃（機櫃後方；管線從櫃頂接入）：櫃體、門＋接縫、把手、百葉、銘板、壓力錶、指示燈
LAY("aCdu", [6.5, 22, AX, 11]);
const CDX0 = AX - 3.2, CDX1 = AX + 3.2, CDZ0 = AZ - 6 - 7.5, CDZ1 = AZ - 6 - 1.6;
BOX("aCdu", "aCdu", CDX0, CDX1, 0.3, 20.5, CDZ0, CDZ1, "panel2");
BOX("aCduB", "aCdu", CDX0 + 0.1, CDX1 - 0.1, 0, 0.3, CDZ0 + 0.1, CDZ1 - 0.1, "dark");
P({ id: "aCduS", layer: "aCdu", shape: "box", size: [0.04, 19.6, 0.03], pos: [AX, 10.4, R2(CDZ1 + 0.01)], mat: "seam" });
P({ id: "aCduL", layer: "aCdu", shape: "box", size: [5.6, 0.08, 0.03], pos: [AX, 0, R2(CDZ1 + 0.01)], at: XS(10, 2.0, 0.35).map((y) => [0, y, 0]), mat: "pocket" });
P({ id: "aCduH", layer: "aCdu", shape: "box", size: [0.15, 1.6, 0.2], pos: [0, 11, R2(CDZ1 + 0.1)], at: [[R2(AX - 0.5), 0, 0], [R2(AX + 0.5), 0, 0]], mat: "chrome" });
P({ id: "aCduG", layer: "aCdu", shape: "cyl", size: [0.45, 0.15], pos: [0, 16, R2(CDZ1 + 0.08)], at: [[R2(AX - 1.5), 0, 0], [R2(AX + 1.5), 0, 0]], mat: "silk" });
P({ id: "aCduGr", layer: "aCdu", shape: "tube", size: [0.5, 0.42, 0.18], pos: [0, 16, R2(CDZ1 + 0.08)], at: [[R2(AX - 1.5), 0, 0], [R2(AX + 1.5), 0, 0]], mat: "chrome" });
P({ id: "aCduLed", layer: "aCdu", shape: "cyl", size: [0.15, 0.08], pos: [0, 14.5, R2(CDZ1 + 0.04)], at: [[R2(AX - 2.2), 0, 0], [R2(AX - 1.7), 0, 0]], mat: "okLamp" });
[[CDX1 + 0.35, "pipeBlue"], [CDX1 + 0.95, "cond"]].forEach(([x, m], k) => { const pts = [[R2(x), 0.15, R2(CDZ0 + 2)], [R2(x), 17.5, R2(CDZ0 + 2)], [R2(CDX1 - 0.3), 17.5, R2(CDZ0 + 2)]];
  PIPE(`aCduP${k}`, "aCdu", pts, 0.22, m, { jmat: "steel" }); CLAMPS(`aCduPC${k}`, "aCdu", pts, 0.22, 3.5);
  P({ id: `aCduV${k}`, layer: "aCdu", shape: "box", size: [0.55, 0.5, 0.55], pos: [R2(x), 5.0, R2(CDZ0 + 2)], mat: "chrome" });
  P({ id: `aCduVh${k}`, layer: "aCdu", shape: "box", size: [0.9, 0.08, 0.12], pos: [R2(x + 0.3), 5.3, R2(CDZ0 + 2)], mat: k ? "cond" : "pipeBlue" });
  P({ id: `aCduFl${k}`, layer: "aCdu", shape: "cyl", size: [0.4, 0.1], rot: V, pos: [R2(x), 0.08, R2(CDZ0 + 2)], mat: "steel" }); });
P({ id: "aCduNp", layer: "aCdu", shape: "box", size: [1.4, 0.6, 0.02], pos: [R2(AX + 1.8), 14.5, R2(CDZ1 + 0.01)], mat: "silk" });
// 電源櫃（左側）＋頂部線架到機櫃頂
LAY("aPwr", [5, 22, AX - 10.5, 11]);
const TRY_ = 23.6, TRY = TRY_, PWX0 = AX - 13, PWX1 = AX - 8.2, PWZ0 = AZ - 5, PWZ1 = AZ + 1.2;
BOX("aPwr", "aPwr", PWX0, PWX1, 0.3, 21, PWZ0, PWZ1, "upsC" in palette ? "ups" : "dark");
BOX("aPwrB", "aPwr", PWX0 + 0.1, PWX1 - 0.1, 0, 0.3, PWZ0 + 0.1, PWZ1 - 0.1, "dark");
P({ id: "aPwrS", layer: "aPwr", shape: "box", size: [0.04, 20.4, 0.03], pos: [R2((PWX0 + PWX1) / 2), 10.8, R2(PWZ1 + 0.01)], mat: "seam" });
P({ id: "aPwrH", layer: "aPwr", shape: "box", size: [0.15, 1.6, 0.2], pos: [0, 10.5, R2(PWZ1 + 0.1)], at: [[R2((PWX0 + PWX1) / 2 - 0.4), 0, 0], [R2((PWX0 + PWX1) / 2 + 0.4), 0, 0]], mat: "chrome" });
P({ id: "aPwrHg", layer: "aPwr", shape: "box", size: [0.1, 0.8, 0.12], pos: [0, 0, R2(PWZ1 + 0.06)], at: [3, 18].flatMap((y) => [[R2(PWX0 + 0.08), y, 0], [R2(PWX1 - 0.08), y, 0]]), mat: "steel" });
P({ id: "aPwrL", layer: "aPwr", shape: "box", size: [1.6, 0.08, 0.03], pos: [0, 0, R2(PWZ1 + 0.01)], at: [PWX0 + 1.2, PWX1 - 1.2].flatMap((x) => XS(8, 1.5, 0.3).map((y) => [R2(x), y, 0])), mat: "pocket" });
P({ id: "aPwrLamp", layer: "aPwr", shape: "cyl", size: [0.2, 0.1], pos: [0, 17.5, R2(PWZ1 + 0.05)], at: [-1.2, -0.6, 0].map((dx) => [R2((PWX0 + PWX1) / 2 + dx), 0, 0]), mat: "okLamp" });
P({ id: "aPwrNp", layer: "aPwr", shape: "box", size: [1.5, 0.7, 0.02], pos: [R2((PWX0 + PWX1) / 2 + 1.0), 19.0, R2(PWZ1 + 0.01)], mat: "silk" });
P({ id: "aPwrWin", layer: "aPwr", shape: "box", size: [3.2, 1.6, 0.03], pos: [R2((PWX0 + PWX1) / 2), 7.2, R2(PWZ1 + 0.015)], mat: "glassDark" });
P({ id: "aPwrBrk", layer: "aPwr", shape: "box", size: [0.18, 0.45, 0.08], pos: [0, 7.2, R2(PWZ1 + 0.05)], at: XS(12, PWX0 + 0.95, 0.26).map((x) => [x, 0, 0]), mat: "panel" });
P({ id: "aPwrMet", layer: "aPwr", shape: "cyl", size: [0.42, 0.06], pos: [0, 15.5, R2(PWZ1 + 0.03)], at: [[R2(PWX0 + 1.4), 0, 0], [R2(PWX1 - 1.4), 0, 0]], mat: "silk" });
P({ id: "aPwrMetR", layer: "aPwr", shape: "tube", size: [0.48, 0.42, 0.1], pos: [0, 15.5, R2(PWZ1 + 0.05)], at: [[R2(PWX0 + 1.4), 0, 0], [R2(PWX1 - 1.4), 0, 0]], mat: "dark" });
P({ id: "aPwrMetN", layer: "aPwr", shape: "box", size: [0.03, 0.32, 0.02], rot: [0, 0, -40], pos: [0, 15.6, R2(PWZ1 + 0.07)], at: [[R2(PWX0 + 1.45), 0, 0], [R2(PWX1 - 1.35), 0, 0]], mat: "lampR" });
P({ id: "aPwrDisc", layer: "aPwr", shape: "cyl", size: [0.45, 0.12], pos: [R2(PWX1 - 0.9), 11.5, R2(PWZ1 + 0.06)], mat: "warnY" });
P({ id: "aPwrDiscH", layer: "aPwr", shape: "box", size: [0.2, 0.9, 0.15], rot: [0, 0, 30], pos: [R2(PWX1 - 0.9), 11.5, R2(PWZ1 + 0.16)], mat: "estop" });
P({ id: "aPwrCnd", layer: "aPwr", shape: "cyl", size: [0.22, R2(TRY_ - 21)], rot: V, pos: [0, R2((TRY_ + 21) / 2), R2(AZ - 2.2)], at: [-0.6, 0, 0.6].map((dx) => [R2(PWX0 + 2.4 + dx), 0, 0]), mat: "dark" });
P({ id: "aPwrWarn", layer: "aPwr", shape: "box", size: [0.8, 0.7, 0.02], pos: [R2((PWX0 + PWX1) / 2), 13.5, R2(PWZ1 + 0.01)], mat: "warnY" });

BOX("aTrayL", "aPwr", PWX0 + 1.0, AX - 2.6, TRY, TRY + 0.15, AZ - 3.2, AZ - 1.2, "steel2");
P({ id: "aTrayLs", layer: "aPwr", shape: "box", size: [0.1, 0.6, 2.0], pos: [0, R2(TRY + 0.3), R2(AZ - 2.2)], at: [[R2(PWX0 + 1.0), 0, 0], [R2(AX - 2.6), 0, 0]], mat: "steel2" });
P({ id: "aTrayLr", layer: "aPwr", shape: "box", size: [0.12, 0.08, 2.0], pos: [0, R2(TRY + 0.15), R2(AZ - 2.2)], at: XS(11, PWX0 + 1.4, 0.95).map((x) => [x, 0, 0]), mat: "steel" });
P({ id: "aTrayLh", layer: "aPwr", shape: "cyl", size: [0.06, R2(TRY - 21)], rot: V, pos: [0, R2((TRY + 21) / 2), 0], at: [[R2(PWX0 + 1.3), 0, R2(AZ - 1.4)], [R2(PWX0 + 1.3), 0, R2(AZ - 3.0)]], mat: "steel" });
P({ id: "aTrayLp", layer: "aPwr", shape: "cyl", size: [0.06, R2(TRY - 23)], rot: V, pos: [0, R2((TRY + 23) / 2), 0], at: [[R2(AX - 2.8), 0, R2(AZ - 1.4)], [R2(AX - 2.8), 0, R2(AZ - 3.0)]], mat: "steel" });
P({ id: "aTrayPost", layer: "aPwr", shape: "box", size: [0.3, R2(TRY), 0.3], pos: [R2(AX - 5.6), R2(TRY / 2), R2(AZ - 2.2)], mat: "steel" });
P({ id: "aTrayPostB", layer: "aPwr", shape: "box", size: [0.9, 0.08, 0.9], pos: [R2(AX - 5.6), 0.04, R2(AZ - 2.2)], mat: "steel" });
P({ id: "aTrayCb", layer: "aPwr", shape: "cyl", size: [0.16, R2(AX - 2.8 - PWX0 - 1.2)], rot: HX, pos: [R2((AX - 2.8 + PWX0 + 1.2) / 2), R2(TRY + 0.32), 0], at: [-2.6, -2.2, -1.8].map((dz) => [0, 0, R2(AZ + dz)]), mat: "rubber" });
// 升降托盤車（停在機櫃正前方）：底盤推車、後方雙立柱門架、中央導螺桿＋頂部手搖把、載台滑座、懸臂托架、載台（兩側導軌對準機櫃滑軌高度）
LAY("aCart", [7, 14, AX, 7]);
{ const z1 = AR.z1, pt = R2(APT.y + 0.035), cz = R2(z1 + 6.0), zm = R2(z1 + 10.5);
  const c = CARTS("aCartK", "aCart", AX, cz, 6.0, 11.0, { axle: "x", tail: [0, 1] });
  P({ id: "aLiftPost", layer: "aCart", shape: "box", size: [0.35, R2(pt + 2.2 - c.top), 0.35], pos: [0, R2((pt + 2.2 + c.top) / 2), zm], at: [[R2(AX - 2.0), 0, 0], [R2(AX + 2.0), 0, 0]], mat: "steel" });
  P({ id: "aLiftSlot", layer: "aCart", shape: "box", size: [0.06, R2(pt + 1.8 - c.top - 0.6), 0.02], pos: [0, R2((pt + 1.8 + c.top + 0.6) / 2), R2(zm - 0.185)], at: [[R2(AX - 2.0), 0, 0], [R2(AX + 2.0), 0, 0]], mat: "pocket" });
  BOX("aLiftTop", "aCart", AX - 2.3, AX + 2.3, pt + 2.2, pt + 2.45, zm - 0.3, zm + 0.3, "steel");
  BOX("aLiftFoot", "aCart", AX - 2.4, AX + 2.4, c.top, c.top + 0.15, zm - 0.4, zm + 0.4, "steel");
  VC("aLiftScr", "aCart", 0.09, c.top + 0.15, pt + 2.2, "chrome", { x: AX, z: zm });
  P({ id: "aLiftThr", layer: "aCart", shape: "box", size: [0.08, 0.03, 0.08], pos: [AX, 0, zm], at: XS(Math.floor((pt + 2.0 - c.top) / 0.25), c.top + 0.3, 0.25).map((y) => [0, y, 0]).slice(0, 40), mat: "steel" });
  VC("aLiftCrk", "aCart", 0.06, pt + 2.45, pt + 2.75, "steel", { x: AX, z: zm });
  P({ id: "aLiftCrA", layer: "aCart", shape: "box", size: [0.9, 0.08, 0.1], pos: [R2(AX + 0.4), R2(pt + 2.8), zm], mat: "steel" });
  VC("aLiftCrG", "aCart", 0.07, pt + 2.8, pt + 3.2, "rubber", { x: R2(AX + 0.85), z: zm });
  BOX("aLiftCar", "aCart", AX - 2.5, AX + 2.5, pt - 0.7, pt, zm - 0.55, zm - 0.18, "dark");
  P({ id: "aLiftNut", layer: "aCart", shape: "box", size: [0.4, 0.5, 0.4], pos: [AX, R2(pt - 0.35), zm], mat: "steel" });
  P({ id: "aLiftArm", layer: "aCart", shape: "box", size: [0.3, 0.25, R2(zm - 0.55 - (z1 + 0.3))], pos: [0, R2(pt - 0.275), R2((zm - 0.55 + z1 + 0.3) / 2)], at: [[R2(AX - 1.8), 0, 0], [R2(AX + 1.8), 0, 0]], mat: "steel" });
  BOX("aLiftPl", "aCart", AX - 2.5, AX + 2.5, pt - 0.15, pt, z1 + 0.25, zm - 0.55, "steel2");
  P({ id: "aLiftGd", layer: "aCart", shape: "box", size: [0.08, 0.2, 8.0], pos: [0, R2(pt + 0.1), R2(z1 + 0.3 + 4.0)], at: [[R2(AX - 2.32), 0, 0], [R2(AX + 2.32), 0, 0]], mat: "steel" });
  P({ id: "aLiftStop", layer: "aCart", shape: "box", size: [0.5, 0.3, 0.1], pos: [0, R2(pt + 0.15), R2(zm - 0.6)], at: [[R2(AX - 1.6), 0, 0], [R2(AX + 1.6), 0, 0]], mat: "rubber" });
  P({ id: "aLiftWarn", layer: "aCart", shape: "box", size: [0.6, 0.4, 0.02], pos: [AX, R2(pt + 1.3), R2(zm + 0.19)], mat: "warnY" });
  P({ id: "aLiftBrk", layer: "aCart", shape: "box", size: [0.3, 0.15, 0.5], pos: [0, R2(c.top + 0.08), R2(cz - 4.6)], at: [[R2(AX - 2.3), 0, 0], [R2(AX + 2.3), 0, 0]], mat: "mark" }); }
// 工作燈架（三腳架、伸縮桿、旋鈕、LED 燈板＋散熱鰭片、電源線）
LAY("aLamp", [4, 16, AX - 8.5, 8]);
{ const x = AX - 8.6, z = 6.5;
  [0, 120, 240].forEach((a, k) => { const [dx, dz] = pol(a + 90, 1.4); P({ id: `aLmpLeg${k}`, layer: "aLamp", shape: "cyl", size: [0.08, 2.9], rot: [90 - 28 * Math.sign(dz || 1) * (Math.abs(dz) > 0.5 ? 1 : 0), 0, Math.abs(dx) > 0.5 ? -28 * Math.sign(dx) : 0], pos: [R2(x + dx / 2), 1.3, R2(z + dz / 2)], mat: "dark" });
    P({ id: `aLmpFt${k}`, layer: "aLamp", shape: "cyl", size: [0.15, 0.1], rot: V, pos: [R2(x + dx), 0.05, R2(z + dz)], mat: "rubber" }); });
  VC("aLmpM0", "aLamp", 0.14, 2.4, 9.5, "dark", { x, z }); VC("aLmpM1", "aLamp", 0.1, 9.5, 14.5, "chrome", { x, z });
  P({ id: "aLmpKn", layer: "aLamp", shape: "cyl", size: [0.12, 0.3], rot: HX, pos: [R2(x + 0.25), 9.5, z], mat: "mark" });
  BOX("aLmpY", "aLamp", x - 1.5, x + 1.5, 14.5, 14.7, z - 0.1, z + 0.1, "dark");
  P({ id: "aLmpHd", layer: "aLamp", shape: "box", size: [3.0, 2.0, 0.4], rot: [-15, 0, 0], pos: [x, 15.6, R2(z + 0.2)], mat: "dark" });
  P({ id: "aLmpLe", layer: "aLamp", shape: "box", size: [2.7, 1.7, 0.04], rot: [-15, 0, 0], pos: [x, 15.6, R2(z + 0.43)], mat: "ffu" });
  P({ id: "aLmpFin", layer: "aLamp", shape: "box", size: [0.06, 1.8, 0.3], rot: [-15, 0, 0], pos: [0, 15.6, R2(z - 0.1)], at: XS(9, x - 1.2, 0.3).map((xx) => [xx, 0, 0]), mat: "steel2" });
  PIPE("aLmpCd", "aLamp", [[x, 2.4, R2(z - 0.2)], [x, 0.1, R2(z - 0.2)], [R2(x - 2.5), 0.1, R2(z - 0.2)], [R2(x - 2.5), 0.1, R2(AZ - 2)]], 0.07, "rubber", { jmat: "rubber" }); }

// 12-04 r3：A 站（地面以外的層＋地面黃線）繞機櫃中心轉 A_YAW
const A_YAW = -35, ALAY = new Set(["aRack", "aPush", "aCart", "aCdu", "aPwr", "aLamp"]), ALINE = new Set(["aLineY", "aLineX", "aArrow", "aArrow2"]);
const AROT = ROTY((q) => ALAY.has(q.layer) || ALINE.has(q.id), A_YAW, AX, AZ);
const A_PUSH_VEC = [0, 2].map((k) => R2(AROT.ry([0, 0, A_OUT])[k]));
// ═════ 站 F：沃斯堡廠房外觀（x 240；1 單位≈2 m）═════
const FX = 240;
LAY("fGround", [64, 2, FX, 0], true);
BOX("fLot", "fGround", FX - 32, FX + 32, -0.2, 0, -10, 21, "asph");
BOX("fRoad", "fGround", FX - 34, FX + 34, -0.25, -0.02, 21, 32, "road");
P({ id: "fRoadL", layer: "fGround", shape: "box", size: [1.5, 0.02, 0.12], pos: [0, 0, 26.5], at: XS(22, FX - 32, 3).map((x) => [x, 0, 0]), mat: "warnY" });
BOX("fGrass", "fGround", FX - 32, FX + 32, -0.2, 0.03, 18.6, 20.8, "grass");
BOX("fWalk", "fGround", FX - 32, FX + 32, -0.2, 0.06, -10, -8.4, "conc");
P({ id: "fStall", layer: "fGround", shape: "box", size: [0.06, 0.02, 2.4], pos: [0, 0.01, 0], at: [3.2, 12.0].flatMap((z) => XS(16, FX - 30, 1.3).map((x) => [x, 0, z])), mat: "lineW" });
P({ id: "fStallE", layer: "fGround", shape: "box", size: [19.6, 0.02, 0.06], pos: [R2(FX - 20.25), 0.01, 0], at: [[0, 0, 2.0], [0, 0, 13.2]], mat: "lineW" });
P({ id: "fLane", layer: "fGround", shape: "box", size: [0.08, 0.02, 1.2], pos: [0, 0.01, 0], at: XS(8, 1.0, 2.4).map((z) => [R2(FX - 6), 0, z]), mat: "lineW" });
P({ id: "fStop", layer: "fGround", shape: "box", size: [0.8, 0.07, 0.1], pos: [0, 0.035, 0], at: [2.15, 13.05].flatMap((z) => XS(15, FX - 29.35, 1.3).map((x) => [x, 0, z])), mat: "concD" });
// 廠房：牆板（直紋）、勒腳、頂部色帶、女兒牆壓頂、屋頂
LAY("fBldg", [54, 10, FX, 4]);
const FB0 = FX - 27, FB1 = FX + 27, FBZ = -11, FBD = 16, FBH = 6.2;
BOX("fWall", "fBldg", FB0, FB1, 0, FBH, FBZ - FBD, FBZ, "ext");
P({ id: "fRib", layer: "fBldg", shape: "box", size: [0.05, R2(FBH - 0.4), 0.05], pos: [0, R2(0.4 + (FBH - 0.4) / 2), R2(FBZ + 0.025)], at: XS(107, FB0 + 0.25, 0.5).map((x) => [x, 0, 0]), mat: "steel2" });
BOX("fPlinth", "fBldg", FB0, FB1, 0, 0.4, FBZ, FBZ + 0.08, "concD");
BOX("fBand", "fBldg", FB0, FB1, FBH - 0.9, FBH - 0.4, FBZ, FBZ + 0.07, "band");
BOX("fCope", "fBldg", FB0 - 0.1, FB1 + 0.1, FBH, FBH + 0.15, FBZ - FBD - 0.1, FBZ + 0.12, "steel");
BOX("fRoof", "fBldg", FB0 + 0.2, FB1 - 0.2, FBH - 0.3, FBH - 0.05, FBZ - FBD + 0.2, FBZ - 0.2, "roof");
P({ id: "fSide", layer: "fBldg", shape: "box", size: [0.05, R2(FBH - 0.4), 0.05], pos: [R2(FB1 + 0.025), R2(0.4 + (FBH - 0.4) / 2), 0], at: XS(30, FBZ - FBD + 0.3, 0.52).map((z) => [0, 0, z]), mat: "steel2" });
// 屋頂空調箱（箱體、側百葉、頂部風扇護網）、排氣管（管身、防雨帽）、屋頂步道
const RTU = [FX - 18, FX - 8, FX + 2, FX + 12, FX + 21];
P({ id: "fRtu", layer: "fBldg", shape: "box", size: [3.0, 1.2, 2.0], pos: [0, R2(FBH + 0.6), R2(FBZ - 4.5)], at: RTU.map((x) => [x, 0, 0]), mat: "panel2" });
P({ id: "fRtuL", layer: "fBldg", shape: "box", size: [2.6, 0.05, 0.03], pos: [0, 0, R2(FBZ - 3.49)], at: RTU.flatMap((x) => [0.3, 0.5, 0.7, 0.9].map((y) => [x, R2(FBH + y), 0])), mat: "pocket" });
P({ id: "fRtuF", layer: "fBldg", shape: "tube", size: [0.5, 0.42, 0.08], rot: V, pos: [0, R2(FBH + 1.24), R2(FBZ - 4.5)], at: RTU.flatMap((x) => [[R2(x - 0.7), 0, 0], [R2(x + 0.7), 0, 0]]), mat: "dark" });
P({ id: "fRtuG", layer: "fBldg", shape: "box", size: [0.85, 0.03, 0.05], pos: [0, R2(FBH + 1.26), R2(FBZ - 4.5)], at: RTU.flatMap((x) => [[R2(x - 0.7), 0, 0], [R2(x + 0.7), 0, 0]]), mat: "dark" });
P({ id: "fRtuC", layer: "fBldg", shape: "box", size: [0.2, 0.2, 2.2], pos: [0, R2(FBH + 0.1), R2(FBZ - 4.5)], at: RTU.flatMap((x) => [[R2(x - 1.3), 0, 0], [R2(x + 1.3), 0, 0]]), mat: "steel" });
const EXH = [FX - 13, FX + 7, FX + 17];
P({ id: "fExh", layer: "fBldg", shape: "cyl", size: [0.3, 2.2], rot: V, pos: [0, R2(FBH + 1.1), R2(FBZ - 8)], at: EXH.map((x) => [x, 0, 0]), mat: "steel2" });
P({ id: "fExhC", layer: "fBldg", shape: "cyl", size: [0.55, 0.15], rot: V, pos: [0, R2(FBH + 2.5), R2(FBZ - 8)], at: EXH.map((x) => [x, 0, 0]), mat: "steel" });
P({ id: "fExhP", layer: "fBldg", shape: "cyl", size: [0.05, 0.3], rot: V, pos: [0, R2(FBH + 2.3), R2(FBZ - 8)], at: EXH.flatMap((x) => [[R2(x - 0.35), 0, 0], [R2(x + 0.35), 0, 0]]), mat: "steel" });
P({ id: "fWalkR", layer: "fBldg", shape: "box", size: [44, 0.05, 0.6], pos: [FX, R2(FBH - 0.02), R2(FBZ - 2.5)], mat: "grate" });
// 辦公區（左端，凸出）：玻璃帷幕＋直橫框、雨庇＋柱、入口門
LAY("fOffice", [12, 8, FX - 21.5, 3.5]);
const OX0 = FX - 27.4, OX1 = FX - 16, OZ = FBZ + 1.6, OH = 7.0;
BOX("fOff", "fOffice", OX0, OX1, 0, OH, FBZ, OZ - 0.1, "panel");
BOX("fOffG", "fOffice", OX0 + 0.4, OX1 - 0.4, 0.4, OH - 0.6, OZ - 0.1, OZ, "glassB");
P({ id: "fOffMv", layer: "fOffice", shape: "box", size: [0.08, R2(OH - 1.0), 0.1], pos: [0, R2(0.4 + (OH - 1.0) / 2), R2(OZ + 0.02)], at: XS(13, OX0 + 0.4, (OX1 - OX0 - 0.8) / 12).map((x) => [x, 0, 0]), mat: "dark" });
P({ id: "fOffMh", layer: "fOffice", shape: "box", size: [R2(OX1 - OX0 - 0.8), 0.08, 0.1], pos: [R2((OX0 + OX1) / 2), 0, R2(OZ + 0.02)], at: [0.4, 2.4, 4.4, 6.4].map((y) => [0, y, 0]), mat: "dark" });
BOX("fOffTop", "fOffice", OX0 - 0.1, OX1 + 0.1, OH, OH + 0.2, FBZ, OZ + 0.1, "steel");
BOX("fCan", "fOffice", OX0 + 3.5, OX0 + 8.0, 2.3, 2.5, OZ, OZ + 2.6, "panel2");
P({ id: "fCanP", layer: "fOffice", shape: "cyl", size: [0.1, 2.3], rot: V, pos: [0, 1.15, R2(OZ + 2.4)], at: [[R2(OX0 + 3.8), 0, 0], [R2(OX0 + 7.7), 0, 0]], mat: "steel" });
P({ id: "fCanL", layer: "fOffice", shape: "box", size: [0.3, 0.03, 0.3], pos: [0, 2.28, R2(OZ + 1.3)], at: [OX0 + 4.8, OX0 + 6.7].map((x) => [R2(x), 0, 0]), mat: "ffu" });
BOX("fDoor", "fOffice", OX0 + 4.9, OX0 + 6.6, 0.05, 1.5, OZ, OZ + 0.06, "glassDark");
// 卸貨月台一排：月台牆、捲門（橫紋）、門框、門罩、緩衝墊、門上燈
LAY("fDock", [30, 4, FX + 11, 1.8]);
const DKX = XS(10, FX - 2.5, 2.85);
BOX("fDkWall", "fDock", FX - 4.2, FB1 - 0.3, 0, 0.62, FBZ, FBZ + 0.3, "concD");
P({ id: "fDkSeal", layer: "fDock", shape: "box", size: [1.9, 2.0, 0.25], pos: [0, 1.62, R2(FBZ + 0.125)], at: DKX.map((x) => [x, 0, 0]), mat: "rubber" });
P({ id: "fDkDoor", layer: "fDock", shape: "box", size: [1.5, 1.7, 0.05], pos: [0, 1.5, R2(FBZ + 0.27)], at: DKX.map((x) => [x, 0, 0]), mat: "steel2" });
P({ id: "fDkRib", layer: "fDock", shape: "box", size: [1.5, 0.025, 0.02], pos: [0, 0, R2(FBZ + 0.3)], at: DKX.flatMap((x) => XS(8, 0.82, 0.2).map((y) => [x, y, 0])), mat: "seam" });
P({ id: "fDkHood", layer: "fDock", shape: "box", size: [1.95, 0.25, 0.35], pos: [0, 2.72, R2(FBZ + 0.17)], at: DKX.map((x) => [x, 0, 0]), mat: "dark" });
P({ id: "fDkBump", layer: "fDock", shape: "box", size: [0.2, 0.3, 0.2], pos: [0, 0.4, R2(FBZ + 0.4)], at: DKX.flatMap((x) => [[R2(x - 0.6), 0, 0], [R2(x + 0.6), 0, 0]]), mat: "bpad" });
P({ id: "fDkLt", layer: "fDock", shape: "box", size: [0.25, 0.12, 0.2], pos: [0, 3.05, R2(FBZ + 0.12)], at: DKX.map((x) => [x, 0, 0]), mat: "warm" });
P({ id: "fDkStr", layer: "fDock", shape: "box", size: [0.06, 0.02, 3.0], pos: [0, 0.01, R2(FBZ + 1.8)], at: DKX.flatMap((x) => [[R2(x - 1.0), 0, 0], [R2(x + 1.0), 0, 0]]), mat: "warnY" });
// 拖車兩台（停在月台前）：車廂、底盤、輪組、尾門條
LAY("fTruck", [6, 3, FX + 11, 1.5]);
[DKX[2], DKX[6]].forEach((x, k) => {
  BOX(`fTrk${k}`, "fTruck", x - 0.62, x + 0.62, 0.62, 2.0, FBZ + 0.6, FBZ + 7.4, "panel");
  P({ id: `fTrkR${k}`, layer: "fTruck", shape: "box", size: [0.04, 1.3, 0.02], pos: [0, 1.31, R2(FBZ + 7.41)], at: [[x - 0.2, 0, 0], [x + 0.2, 0, 0]].map((p) => p.map(R2)), mat: "seam" });
  BOX(`fTrkC${k}`, "fTruck", x - 0.5, x + 0.5, 0.4, 0.62, FBZ + 1, FBZ + 7.2, "dark");
  P({ id: `fTrkW${k}`, layer: "fTruck", shape: "cyl", size: [0.26, 0.2], rot: HX, pos: [0, 0.26, 0], at: [-0.5, 0.5].flatMap((dx) => [FBZ + 6.0, FBZ + 6.6].map((z) => [R2(x + dx), 0, R2(z)])), mat: "rubber" });
  P({ id: `fTrkL${k}`, layer: "fTruck", shape: "box", size: [0.12, 0.08, 0.02], pos: [0, 0.75, R2(FBZ + 7.41)], at: [[R2(x - 0.5), 0, 0], [R2(x + 0.5), 0, 0]], mat: "lampR" });
});
// 停車場車輛（車身、車窗、四輪）
LAY("fCars", [24, 1, FX - 20, 0.5]);
const CARS = [[FX - 29.35, 4.4, "carA"], [FX - 26.75, 4.4, "carB"], [FX - 22.85, 4.4, "carC"], [FX - 19.0, 4.4, "carB"], [FX - 14.95, 4.4, "carA"], [FX - 27.9, 10.8, "carC"], [FX - 24.2, 10.8, "carA"], [FX - 18.8, 10.8, "carB"], [FX - 13.6, 10.8, "carC"]];
// 12-04 r2：車輛：下車身、車艙＋車頂、兩側車窗＋B 柱、前擋與後擋玻璃、四顆獨立輪子（輪胎＋輪圈）、尾燈、後保桿、空白車牌（車頭朝建築）
["carA", "carB", "carC"].forEach((m) => { const cs = CARS.filter((c) => c[2] === m);
  P({ id: `fCar${m}`, layer: "fCars", shape: "box", size: [0.9, 0.34, 2.25], pos: [0, 0.37, 0], at: cs.map(([x, z]) => [R2(x), 0, z]), mat: m });
  P({ id: `fCab${m}`, layer: "fCars", shape: "box", size: [0.8, 0.3, 1.15], pos: [0, 0.69, 0], at: cs.map(([x, z]) => [R2(x), 0, R2(z + 0.05)]), mat: m }); });
P({ id: "fCarSw", layer: "fCars", shape: "box", size: [0.012, 0.2, 0.46], pos: [0, 0.7, 0], at: CARS.flatMap(([x, z]) => [-1, 1].flatMap((sx) => [-0.25, 0.27].map((dz) => [R2(x + sx * 0.403), 0, R2(z + 0.05 + dz)]))), mat: "glassDark" });
P({ id: "fCarFw", layer: "fCars", shape: "box", size: [0.7, 0.22, 0.012], pos: [0, 0.7, 0], at: CARS.flatMap(([x, z]) => [[R2(x), 0, R2(z + 0.05 - 0.581)], [R2(x), 0, R2(z + 0.05 + 0.581)]]), mat: "glassDark" });
P({ id: "fCarW", layer: "fCars", shape: "cyl", size: [0.17, 0.14], rot: HX, pos: [0, 0.17, 0], at: CARS.flatMap(([x, z]) => [-1, 1].flatMap((sx) => [-0.7, 0.7].map((dz) => [R2(x + sx * 0.41), 0, R2(z + dz)]))), mat: "rubber" });
P({ id: "fCarRim", layer: "fCars", shape: "cyl", size: [0.09, 0.15], rot: HX, pos: [0, 0.17, 0], at: CARS.flatMap(([x, z]) => [-1, 1].flatMap((sx) => [-0.7, 0.7].map((dz) => [R2(x + sx * 0.41), 0, R2(z + dz)]))), mat: "chrome" });
P({ id: "fCarL", layer: "fCars", shape: "box", size: [0.2, 0.06, 0.02], pos: [0, 0.47, 0], at: CARS.flatMap(([x, z]) => [[R2(x - 0.3), 0, R2(z + 1.13)], [R2(x + 0.3), 0, R2(z + 1.13)]]), mat: "lampR" });
P({ id: "fCarBp", layer: "fCars", shape: "box", size: [0.92, 0.08, 0.06], pos: [0, 0.25, 0], at: CARS.map(([x, z]) => [R2(x), 0, R2(z + 1.14)]), mat: "dark" });
P({ id: "fCarPl", layer: "fCars", shape: "box", size: [0.24, 0.08, 0.01], pos: [0, 0.38, 0], at: CARS.map(([x, z]) => [R2(x), 0, R2(z + 1.13)]), mat: "silk" });
// 圍籬（立柱、上下橫桿、網線）＋大門缺口＋滑門
LAY("fFence", [64, 2, FX, 1]);
const FZ = 18.4, GATE = [FX + 1, FX + 7];
const FPX = XS(43, FX - 32, 1.5).filter((x) => x < GATE[0] || x > GATE[1]);
P({ id: "fFp", layer: "fFence", shape: "cyl", size: [0.05, 1.0], rot: V, pos: [0, 0.5, FZ], at: FPX.map((x) => [x, 0, 0]), mat: "fence" });
for (const [k, a, b] of [["L", FX - 32, GATE[0]], ["R", GATE[1], FX + 32]]) {
  P({ id: `fFr${k}`, layer: "fFence", shape: "cyl", size: [0.03, R2(b - a)], rot: HX, pos: [R2((a + b) / 2), 0, FZ], at: [[0, 0.95, 0], [0, 0.15, 0]], mat: "fence" });
  P({ id: `fFw${k}`, layer: "fFence", shape: "box", size: [0.012, 0.8, 0.012], pos: [0, 0.55, FZ], at: XS(Math.floor((b - a) / 0.25), a + 0.12, 0.25).map((x) => [x, 0, 0]), mat: "fence" });
}
BOX("fGateR", "fFence", GATE[1] - 0.05, GATE[1] + 3.0, 0.1, 1.0, FZ - 0.35, FZ - 0.25, "fence");
P({ id: "fGateB", layer: "fFence", shape: "box", size: [0.03, 0.85, 0.03], pos: [0, 0.55, R2(FZ - 0.3)], at: XS(12, GATE[1] + 0.2, 0.25).map((x) => [x, 0, 0]), mat: "steel" });
// 入口招牌（底座、框、淺色空白面、地燈）
LAY("fSign", [5, 3, FX - 3, 1.5]);
BOX("fSgBase", "fSign", FX - 5.5, FX - 0.5, 0, 0.5, FZ + 0.6, FZ + 1.6, "concD");
BOX("fSgFr", "fSign", FX - 5.2, FX - 0.8, 0.5, 2.6, FZ + 0.85, FZ + 1.35, "dark");
BOX("fSgF", "fSign", FX - 5.0, FX - 1.0, 0.7, 2.4, FZ + 1.35, FZ + 1.37, "sign");
P({ id: "fSgL", layer: "fSign", shape: "box", size: [0.25, 0.15, 0.2], pos: [0, 0.07, R2(FZ + 1.9)], at: [[FX - 4.2, 0, 0], [FX - 1.8, 0, 0]].map((p) => p.map(R2)), mat: "warm" });
// 樹（樹幹＋三團樹冠）、路燈
LAY("fTrees", [64, 4, FX, 2]);
const TREES = [FX - 30, FX - 24, FX - 17, FX - 10, FX + 10, FX + 16, FX + 22, FX + 28].map((x, i) => [R2(x + (rnd() - 0.5) * 1.2), R2(FZ + 1.2 + (i % 2) * 0.6)]);
P({ id: "fTrunk", layer: "fTrees", shape: "cyl", size: [0.12, 1.4], rot: V, pos: [0, 0.7, 0], at: TREES.map(([x, z]) => [x, 0, z]), mat: "bark" });
P({ id: "fCrown", layer: "fTrees", shape: "sphere", size: [0.9], pos: [0, 2.0, 0], at: TREES.map(([x, z]) => [x, 0, z]), mat: "leaf" });
P({ id: "fCrown2", layer: "fTrees", shape: "sphere", size: [0.65], pos: [0, 0, 0], at: TREES.flatMap(([x, z]) => [[R2(x - 0.55), 1.7, R2(z + 0.2)], [R2(x + 0.5), 2.4, R2(z - 0.1)]]), mat: "leafD" });
const SLX = [FX - 26, FX - 17, FX - 8];
P({ id: "fPole", layer: "fTrees", shape: "cyl", size: [0.06, 4.0], rot: V, pos: [0, 2.0, 7.6], at: SLX.map((x) => [x, 0, 0]), mat: "steel" });
P({ id: "fPoleH", layer: "fTrees", shape: "box", size: [0.5, 0.12, 0.25], pos: [0, 4.0, 7.6], at: SLX.map((x) => [R2(x + 0.2), 0, 0]), mat: "dark" });
P({ id: "fPoleL", layer: "fTrees", shape: "box", size: [0.4, 0.03, 0.2], pos: [0, 3.93, 7.6], at: SLX.map((x) => [R2(x + 0.25), 0, 0]), mat: "warm" });
P({ id: "fPoleB", layer: "fTrees", shape: "cyl", size: [0.18, 0.3], rot: V, pos: [0, 0.15, 7.6], at: SLX.map((x) => [x, 0, 0]), mat: "concD" });

// ═════ 站 C：運算模組特寫（x 300；1 單位≈1 cm）═════
const CX = 300;
LAY("cMat", [64, 2, CX, 0], true);
BOX("cMatB", "cMat", CX - 32, CX + 32, -0.2, 0, -22, 22, "esd");
P({ id: "cMatJ", layer: "cMat", shape: "box", size: [64, 0.01, 0.06], pos: [CX, 0.005, 0], at: XS(9, -20, 5).map((z) => [0, 0, z]), mat: "seam" });
LAY("cBoard", [42, 3, CX, 1]);
const BY = 0.8, BT = 0.16, BY1 = R2(BY + BT), CBX0 = CX - 20, CBX1 = CX + 20, CBZ0 = -12.5, CBZ1 = 12.5;
BOX("cPcb", "cBoard", CBX0, CBX1, BY, BY1, CBZ0, CBZ1, "pcbT");
BOX("cPcbE", "cBoard", CBX0 - 0.02, CBX1 + 0.02, BY + 0.02, BY1 - 0.02, CBZ0 - 0.02, CBZ1 + 0.02, "core");
const MH = [[CBX0 + 1, CBZ0 + 1], [CBX1 - 1, CBZ0 + 1], [CBX0 + 1, CBZ1 - 1], [CBX1 - 1, CBZ1 - 1], [CX, CBZ0 + 1], [CX, CBZ1 - 1], [CBX0 + 1, 0], [CBX1 - 1, 0]];
P({ id: "cStand", layer: "cBoard", shape: "cyl", size: [0.32, BY], rot: V, pos: [0, R2(BY / 2), 0], at: MH.map(([x, z]) => [R2(x), 0, z]), mat: "steel2" });
P({ id: "cMhRing", layer: "cBoard", shape: "tube", size: [0.45, 0.22, 0.02], rot: V, pos: [0, R2(BY1 + 0.005), 0], at: MH.map(([x, z]) => [R2(x), 0, z]), mat: "padAu" });
P({ id: "cMhScr", layer: "cBoard", shape: "cyl", size: [0.24, 0.14], rot: V, pos: [0, R2(BY1 + 0.07), 0], at: MH.map(([x, z]) => [R2(x), 0, z]), mat: "chrome" });
// 封裝位置
const GPC = [[R2(CX - 9.5), -2.5], [R2(CX + 9.5), -2.5]], GS = 7.6, CPU = [CX, 6.2], CS = 4.6;
// 走線（銅色細線束）：繪圖晶片 → 後緣連接器、晶片之間、處理器 → 晶片、處理器 → 記憶體
const TR = [];
const BUNDLE = (x0, z0, x1, z1, n, gap, axis) => { for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * gap; TR.push(axis === "x" ? [R2(Math.min(x0, x1)), R2(Math.max(x0, x1)), R2(z0 + o), R2(z0 + o)] : [R2(x0 + o), R2(x0 + o), R2(Math.min(z0, z1)), R2(Math.max(z0, z1))]); } };
GPC.forEach(([x, z]) => { BUNDLE(x - 2, z - GS / 2, x - 2, CBZ0 + 2.2, 7, 0.22, "z"); BUNDLE(x + 2, z - GS / 2, x + 2, CBZ0 + 2.2, 7, 0.22, "z"); });
BUNDLE(GPC[0][0] + GS / 2, -2.5, GPC[1][0] - GS / 2, -2.5, 9, 0.22, "x");
BUNDLE(CX - CS / 2, CPU[1], GPC[0][0] + 1.5, CPU[1], 6, 0.22, "x"); BUNDLE(CX + CS / 2, CPU[1], GPC[1][0] - 1.5, CPU[1], 6, 0.22, "x");
BUNDLE(GPC[0][0] + 1.5, CPU[1] - 0.6, GPC[0][0] + 1.5, -2.5 + GS / 2, 5, 0.22, "z"); BUNDLE(GPC[1][0] - 1.5, CPU[1] - 0.6, GPC[1][0] - 1.5, -2.5 + GS / 2, 5, 0.22, "z");
BUNDLE(CX, CPU[1] + CS / 2, CX, 9.6, 12, 0.24, "z");
P({ id: "cTrX", layer: "cBoard", shape: "box", size: [1, 0.012, 0.07], pos: [0, R2(BY1 + 0.006), 0], at: TR.filter((t) => t[2] === t[3]).map(([a, b, z]) => [R2((a + b) / 2), 0, z]), scale: undefined, mat: "cu" });
// box 不同長度要各自一個零件：依長度分組
{ const g = {}; TR.forEach(([a, b, c, d]) => { const k = a === b ? `z${R2(d - c)}` : `x${R2(b - a)}`; (g[k] ??= []).push([a, b, c, d]); });
  parts.splice(parts.findIndex((q) => q.id === "cTrX"), 1);
  Object.entries(g).forEach(([k, arr], i) => { const L = Number(k.slice(1)), isX = k[0] === "x";
    P({ id: `cTr${i}`, layer: "cBoard", shape: "box", size: isX ? [L, 0.012, 0.07] : [0.07, 0.012, L], pos: [0, R2(BY1 + 0.006), 0], at: arr.map(([a, b, c, d]) => [R2((a + b) / 2), 0, R2((c + d) / 2)]), mat: "cu" }); }); }
// 過孔（一排排小銅圈）、基準點、絲印框（白色細線，不寫字）
const VIAS = Array.from({ length: 160 }, (_, i) => { let x, z, ok; do { x = CBX0 + 1.5 + rnd() * 37; z = CBZ0 + 2.5 + rnd() * 19; ok = !GPC.some(([gx, gz]) => Math.abs(x - gx) < GS / 2 + 0.4 && Math.abs(z - gz) < GS / 2 + 0.4) && !(Math.abs(x - CPU[0]) < CS / 2 + 0.4 && Math.abs(z - CPU[1]) < CS / 2 + 0.4); } while (!ok); return [R2(x), 0, R2(z)]; });
P({ id: "cVia", layer: "cBoard", shape: "cyl", size: [0.07, 0.016], rot: V, pos: [0, R2(BY1 + 0.008), 0], at: VIAS, mat: "padAu" });
P({ id: "cFid", layer: "cBoard", shape: "cyl", size: [0.18, 0.01], rot: V, pos: [0, R2(BY1 + 0.005), 0], at: [[CBX0 + 2.2, 0, CBZ1 - 2.2], [CBX1 - 2.2, 0, CBZ0 + 2.2], [CBX1 - 2.2, 0, CBZ1 - 2.2]].map((p) => p.map(R2)), mat: "padAu" });
OUTLINE("cSilkG0", "cBoard", GPC[0][0] - GS / 2 - 0.3, GPC[0][0] + GS / 2 + 0.3, -2.5 - GS / 2 - 0.3, -2.5 + GS / 2 + 0.3, R2(BY1 + 0.004), 0.05, "silk");
OUTLINE("cSilkG1", "cBoard", GPC[1][0] - GS / 2 - 0.3, GPC[1][0] + GS / 2 + 0.3, -2.5 - GS / 2 - 0.3, -2.5 + GS / 2 + 0.3, R2(BY1 + 0.004), 0.05, "silk");
// 繪圖晶片封裝 ×2（cGpu）：基板、錫球（側面看得到一排）、補強框、矽中介層、兩顆晶粒、八顆記憶體堆疊、基板電容、外框細線
LAY("cGpu", [27, 2, CX, 1.5]);
const GY0 = BY1, GT = 0.22;
GPC.forEach(([gx, gz], k) => {
  const p = `cG${k}`, y1 = R2(GY0 + 0.1), ys = R2(y1 + GT);
  P({ id: `${p}Ball`, layer: "cGpu", shape: "sphere", size: [0.06], pos: [0, R2(GY0 + 0.05), 0], at: XS(24, gx - GS / 2 + 0.16, (GS - 0.32) / 23).flatMap((x) => [[x, 0, R2(gz + GS / 2 - 0.16)], [x, 0, R2(gz - GS / 2 + 0.16)]]), mat: "solder" });
  BOX(`${p}Sub`, "cGpu", gx - GS / 2, gx + GS / 2, y1, ys, gz - GS / 2, gz + GS / 2, "sm");
  P({ id: `${p}Stf`, layer: "cGpu", shape: "ring", size: [R2(GS - 0.3), R2(GS - 0.3), 0.18], wall: 0.45, r: 0.2, rot: [-90, 0, 0], pos: [gx, R2(ys + 0.09), gz], mat: "steel2" });
  const IW = 5.0, ID = 5.4;
  BOX(`${p}Int`, "cGpu", gx - IW / 2, gx + IW / 2, ys, ys + 0.08, gz - ID / 2, gz + ID / 2, "si");
  // 12-04 r2：晶粒改深色鏡面矽（底下一圈米色底部填充膠）、記憶體堆疊改淺銀拉絲＋深色分層線，兩者一眼分得開
  P({ id: `${p}Uf`, layer: "cGpu", shape: "box", size: [2.42, 0.02, 2.92], pos: [0, R2(ys + 0.09), gz], at: [[R2(gx - 1.2), 0, 0], [R2(gx + 1.2), 0, 0]], mat: "fill" });
  P({ id: `${p}Die`, layer: "cGpu", shape: "box", size: [2.3, 0.09, 2.8], pos: [0, R2(ys + 0.145), gz], at: [[R2(gx - 1.2), 0, 0], [R2(gx + 1.2), 0, 0]], mat: "dieK" });
  P({ id: `${p}Hbm`, layer: "cGpu", shape: "box", size: [1.05, 0.14, 1.0], pos: [0, R2(ys + 0.15), 0], at: [-1.2, 1.2].flatMap((dx) => [-0.58, 0.58].flatMap((ox) => [-1, 1].map((s) => [R2(gx + dx + ox), 0, R2(gz + s * 2.05)]))), mat: "hbmS" });
  P({ id: `${p}HbmL`, layer: "cGpu", shape: "box", size: [0.9, 0.012, 0.02], pos: [0, R2(ys + 0.226), 0], at: [-1.2, 1.2].flatMap((dx) => [-0.58, 0.58].flatMap((ox) => [-1, 1].flatMap((s) => [-0.2, 0.2].map((oz) => [R2(gx + dx + ox), 0, R2(gz + s * 2.05 + oz)])))), mat: "dram" });
  P({ id: `${p}Cap`, layer: "cGpu", shape: "box", size: [0.16, 0.08, 0.09], pos: [0, R2(ys + 0.04), 0], at: XS(14, gx - 2.6, 0.4).flatMap((x) => [[x, 0, R2(gz - GS / 2 + 0.35)], [x, 0, R2(gz + GS / 2 - 0.35)]]), mat: "ceram" });
  P({ id: `${p}Pin1`, layer: "cGpu", shape: "cyl", size: [0.1, 0.01], rot: V, pos: [R2(gx - GS / 2 + 0.3), R2(ys + 0.005), R2(gz - GS / 2 + 0.3)], mat: "padAu" });
  OUTLINE(`${p}Hi`, "cGpu", gx - GS / 2, gx + GS / 2, gz - GS / 2, gz + GS / 2, R2(ys + 0.01), 0.06, "edgeLn");
});
// 處理器（cCpu）：基板、金屬上蓋、電容、外框細線；旁邊一排低功耗記憶體顆粒
LAY("cCpu", [12, 2, CX, 1.5]);
{ const [x, z] = CPU, y1 = R2(BY1 + 0.08), ys = R2(y1 + 0.18);
  P({ id: "cCpuBall", layer: "cCpu", shape: "sphere", size: [0.05], pos: [0, R2(BY1 + 0.04), 0], at: XS(16, x - CS / 2 + 0.14, (CS - 0.28) / 15).flatMap((xx) => [[xx, 0, R2(z + CS / 2 - 0.14)], [xx, 0, R2(z - CS / 2 + 0.14)]]), mat: "solder" });
  BOX("cCpuSub", "cCpu", x - CS / 2, x + CS / 2, y1, ys, z - CS / 2, z + CS / 2, "sm");
  // 12-04 r2：處理器上蓋加細節：黏著邊（深色）、裙邊台階、上蓋中央一圈壓印框、點陣碼小方格（不寫字）、四角小凹點
  P({ id: "cCpuLidE", layer: "cCpu", shape: "box", size: [3.62, 0.03, 3.62], pos: [x, R2(ys + 0.015), z], mat: "dark" });
  BOX("cCpuLidS", "cCpu", x - 1.78, x + 1.78, ys + 0.03, ys + 0.1, z - 1.78, z + 1.78, "lidE");
  BOX("cCpuLid", "cCpu", x - 1.55, x + 1.55, ys + 0.1, ys + 0.28, z - 1.55, z + 1.55, "lid");
  OUTLINE("cCpuLidO", "cCpu", x - 1.15, x + 1.15, z - 1.15, z + 1.15, R2(ys + 0.285), 0.04, "seam");
  P({ id: "cCpuDm", layer: "cCpu", shape: "box", size: [0.06, 0.01, 0.06], pos: [0, R2(ys + 0.284), 0], at: Array.from({ length: 64 }, (_, i) => [i % 8, Math.floor(i / 8)]).filter(([a, b]) => (a * 7 + b * 13 + a * b) % 3 !== 0).map(([a, b]) => [R2(x + 0.75 + a * 0.08), 0, R2(z + 0.6 + b * 0.08)]), mat: "dark" });
  P({ id: "cCpuDp", layer: "cCpu", shape: "cyl", size: [0.05, 0.01], rot: V, pos: [0, R2(ys + 0.284), 0], at: C4(x, z, 1.4, 1.4), mat: "lidE" });
  P({ id: "cCpuCap", layer: "cCpu", shape: "box", size: [0.14, 0.07, 0.08], pos: [0, R2(ys + 0.035), 0], at: XS(9, x - 1.6, 0.4).flatMap((xx) => [[xx, 0, R2(z - CS / 2 + 0.22)], [xx, 0, R2(z + CS / 2 - 0.22)]]), mat: "ceram" });
  OUTLINE("cCpuHi", "cCpu", x - CS / 2, x + CS / 2, z - CS / 2, z + CS / 2, R2(ys + 0.01), 0.06, "edgeLn");
  const LPX = XS(8, x - 6.3, 1.8);
  P({ id: "cLp", layer: "cCpu", shape: "box", size: [1.3, 0.12, 1.5], pos: [0, R2(BY1 + 0.06), R2(z + 3.9)], at: LPX.map((xx) => [xx, 0, 0]), mat: "dram" });
  P({ id: "cLpDot", layer: "cCpu", shape: "cyl", size: [0.06, 0.01], rot: V, pos: [0, R2(BY1 + 0.125), R2(z + 3.4)], at: LPX.map((xx) => [R2(xx - 0.5), 0, 0]), mat: "silk" });
  P({ id: "cLpPad", layer: "cCpu", shape: "box", size: [1.34, 0.01, 0.06], pos: [0, R2(BY1 + 0.005), R2(z + 3.12)], at: LPX.map((xx) => [xx, 0, 0]), mat: "padAu" }); }
// 高速連接器（後緣四座＋側邊一座）：塑膠座、金色接腳排、卡榫
const CONN = [[CX - 14, CBZ0 + 1.3, 6.0, 1.0], [CX - 5, CBZ0 + 1.3, 6.0, 1.0], [CX + 5, CBZ0 + 1.3, 6.0, 1.0], [CX + 14, CBZ0 + 1.3, 6.0, 1.0]];
P({ id: "cCon", layer: "cBoard", shape: "box", size: [6.0, 1.1, 1.0], pos: [0, R2(BY1 + 0.55), 0], at: CONN.map(([x, z]) => [R2(x), 0, R2(z)]), mat: "conn" });
P({ id: "cConSl", layer: "cBoard", shape: "box", size: [5.6, 0.04, 0.4], pos: [0, R2(BY1 + 1.11), 0], at: CONN.map(([x, z]) => [R2(x), 0, R2(z)]), mat: "pocket" });
P({ id: "cConPin", layer: "cBoard", shape: "box", size: [0.08, 0.03, 0.1], pos: [0, R2(BY1 + 1.12), 0], at: CONN.flatMap(([x, z]) => XS(24, x - 2.7, 0.235).flatMap((xx) => [[xx, 0, R2(z - 0.1)], [xx, 0, R2(z + 0.1)]])), mat: "padAu" });
P({ id: "cConLt", layer: "cBoard", shape: "box", size: [0.25, 0.9, 0.5], pos: [0, R2(BY1 + 0.45), 0], at: CONN.flatMap(([x, z]) => [[R2(x - 3.15), 0, R2(z)], [R2(x + 3.15), 0, R2(z)]]), mat: "panel2" });
BOX("cPwrC", "cBoard", CBX1 - 1.6, CBX1 - 0.2, BY1, BY1 + 1.2, -3.5, 3.5, "conn");
P({ id: "cPwrBl", layer: "cBoard", shape: "box", size: [1.0, 0.8, 0.15], pos: [R2(CBX1 - 0.9), R2(BY1 + 0.62), 0], at: [-2.6, -1.3, 0, 1.3, 2.6].map((z) => [0, 0, z]), mat: "cuB" });
// 電源元件：電感（灰色方塊＋頂面標記點）兩列、聚合物電容（圓柱＋頂面刻痕）、小顆積層電容排
const IND = [...XS(9, -9.6, 1.25).flatMap((z) => [[CBX0 + 2.2, z], [CBX1 - 2.8, z]]), ...XS(5, CX - 4.2, 2.1).map((x) => [x, 1.0])];
P({ id: "cInd", layer: "cBoard", shape: "box", size: [1.0, 0.6, 1.0], pos: [0, R2(BY1 + 0.3), 0], at: IND.map(([x, z]) => [R2(x), 0, R2(z)]), mat: "ind" });
P({ id: "cIndM", layer: "cBoard", shape: "cyl", size: [0.08, 0.01], rot: V, pos: [0, R2(BY1 + 0.605), 0], at: IND.map(([x, z]) => [R2(x - 0.3), 0, R2(z - 0.3)]), mat: "silk" });
const PCAP = [...XS(8, -9.0, 1.3).flatMap((z) => [[CBX0 + 3.7, z], [CBX1 - 4.3, z]])];
P({ id: "cPcap", layer: "cBoard", shape: "cyl", size: [0.42, 0.9], rot: V, pos: [0, R2(BY1 + 0.45), 0], at: PCAP.map(([x, z]) => [R2(x), 0, R2(z)]), mat: "cap" });
P({ id: "cPcapT", layer: "cBoard", shape: "box", size: [0.5, 0.01, 0.05], pos: [0, R2(BY1 + 0.905), 0], at: PCAP.map(([x, z]) => [R2(x), 0, R2(z)]), mat: "pocket" });
P({ id: "cMlcc", layer: "cBoard", shape: "box", size: [0.2, 0.1, 0.12], pos: [0, R2(BY1 + 0.05), 0], at: [...XS(16, CX - 6.4, 0.32).map((x) => [x, 0, -7.6]), ...XS(16, CX + 1.6, 0.32).map((x) => [x, 0, -7.6]), ...XS(12, -1.8, 0.32).map((z) => [CX - 13.8, 0, z]), ...XS(12, -1.8, 0.32).map((z) => [CX + 13.8, 0, z])].map((p) => p.map(R2)), mat: "ceram" });
P({ id: "cCtl", layer: "cBoard", shape: "box", size: [0.8, 0.1, 0.8], pos: [0, R2(BY1 + 0.05), 0], at: [[CX - 3.0, 0, -9.0], [CX + 3.0, 0, -9.0], [CBX0 + 4.6, 0, 9.5], [CBX1 - 5.0, 0, 9.5]].map((p) => p.map(R2)), mat: "dram" });
// 冷板固定柱（每顆晶片四根，彈簧螺絲）與冷板快接頭（前緣，支架＋進回水接頭）
P({ id: "cCpStud", layer: "cBoard", shape: "cyl", size: [0.2, 1.2], rot: V, pos: [0, R2(BY1 + 0.6), 0], at: [...GPC.flatMap(([x, z]) => C4(x, z, GS / 2 + 0.7, GS / 2 + 0.7)), ...C4(CPU[0], CPU[1], CS / 2 + 0.6, CS / 2 + 0.6)], mat: "chrome" });
P({ id: "cCpSpr", layer: "cBoard", shape: "tube", size: [0.3, 0.2, 0.6], rot: V, pos: [0, R2(BY1 + 0.9), 0], at: [...GPC.flatMap(([x, z]) => C4(x, z, GS / 2 + 0.7, GS / 2 + 0.7)), ...C4(CPU[0], CPU[1], CS / 2 + 0.6, CS / 2 + 0.6)], mat: "steel" });
LAY("cQd", [8, 3, CX - 14, 2]);
BOX("cQdBr", "cQd", CBX0 + 2.0, CBX0 + 10.0, BY1, BY1 + 0.25, CBZ1 - 3.2, CBZ1 - 1.4, "steel2");
P({ id: "cQdBs", layer: "cQd", shape: "cyl", size: [0.2, 0.1], rot: V, pos: [0, R2(BY1 + 0.3), R2(CBZ1 - 2.3)], at: [[R2(CBX0 + 2.5), 0, 0], [R2(CBX0 + 9.5), 0, 0]], mat: "chrome" });
[[CBX0 + 4.3, "pipeBlue"], [CBX0 + 7.7, "cond"]].forEach(([x, m], k) => {
  P({ id: `cQdB${k}`, layer: "cQd", shape: "box", size: [1.6, 1.4, 1.4], pos: [R2(x), R2(BY1 + 0.95), R2(CBZ1 - 2.3)], mat: "nickel" });
  P({ id: `cQdN${k}`, layer: "cQd", shape: "cyl", size: [0.55, 1.6], pos: [R2(x), R2(BY1 + 0.95), R2(CBZ1 - 0.8)], mat: "chrome" });
  P({ id: `cQdC${k}`, layer: "cQd", shape: "tube", size: [0.72, 0.55, 0.35], pos: [R2(x), R2(BY1 + 0.95), R2(CBZ1 - 0.5)], mat: m });
  P({ id: `cQdV${k}`, layer: "cQd", shape: "cyl", size: [0.3, 0.1], pos: [R2(x), R2(BY1 + 0.95), R2(CBZ1 + 0.02)], mat: "dark" });
});
actions.cGpuHi = { type: "pulse", _說明: "只亮兩顆繪圖晶片封裝外框細線（淡綠、不加大光暈）", parts: ["cG0HiX", "cG0HiZ", "cG1HiX", "cG1HiZ"], color: "nvSoftC", glow: 1.0, freq: 0.01, halo: 0.15, steady: true };
actions.cCpuHi = { type: "pulse", _說明: "只亮處理器封裝外框細線", parts: ["cCpuHiX", "cCpuHiZ"], color: "lampY", glow: 1.0, freq: 0.01, halo: 0.15, steady: true };

// ═════ 站 E：層級與預告（x 360；1 單位≈10 cm）═════
const EX = 360, EZ = -3, ERX = EX - 4.5, E_PULL = 6;
LAY("eGround", [56, 2, EX, 0], true);
BOX("eFloor", "eGround", EX - 28, EX + 28, -0.3, 0, -20, 22, "panel2");
P({ id: "eFloorJ", layer: "eGround", shape: "box", size: [56, 0.012, 0.05], pos: [EX, 0.006, 0], at: XS(7, -18, 6).map((z) => [0, 0, z]), mat: "seam" });
P({ id: "eFloorJz", layer: "eGround", shape: "box", size: [0.05, 0.012, 42], pos: [0, 0.006, 1], at: XS(10, EX - 27, 6).map((x) => [x, 0, 0]), mat: "seam" });
P({ id: "eFloorV", layer: "eGround", shape: "box", size: [1.2, 0.01, 1.2], pos: [0, 0.008, 0], at: XS(5, EX - 27 + 3, 6).map((x) => [x, 0, 9]), mat: "grate" });
LAY("eRack", [7, 26, ERX, 13]);
LAY("eTray", [5, 0.5, ERX, 12]);
const ER = RACK72("eRk", "eRack", ERX, EZ, { hose: { back: 3.5, down: 0.1 }, trayLayer: (k, g, i) => (g === "top" && i === 4 ? "eTray" : "eRack") });
const ETRAY = ER.trays.find((t) => t.layer === "eTray");
actions.eLed = { type: "pulse", _說明: "機櫃狀態燈待命", parts: ER.leds, color: "okC", glow: 0.9, freq: 1.2, halo: 0.15 };
P({ id: "eFloorG", layer: "eRack", shape: "box", size: [5.2, 0.05, 1.4], pos: [ERX, 0.02, R2(EZ - 6 + 0.85 - 3.5)], mat: "rubber" });
// 桌子（桌面、封邊、四腳、橫撐）＋筆電（底座、鍵盤區、鍵帽陣列、觸控板、轉軸、螢幕框＋螢幕畫面、鏡頭、腳墊）
LAY("eDesk", [12, 8, EX + 8, 4]);
const TX0 = EX + 2.5, TX1 = EX + 14.5, TZ0 = -1, TZ1 = 6, TH = 7.4;
BOX("eTop", "eDesk", TX0, TX1, TH - 0.3, TH, TZ0, TZ1, "table");
BOX("eTopE", "eDesk", TX0 - 0.02, TX1 + 0.02, TH - 0.32, TH - 0.02, TZ1, TZ1 + 0.04, "woodD");
P({ id: "eLeg", layer: "eDesk", shape: "box", size: [0.4, R2(TH - 0.3), 0.4], pos: [0, R2((TH - 0.3) / 2), 0], at: C4((TX0 + TX1) / 2, (TZ0 + TZ1) / 2, (TX1 - TX0) / 2 - 0.4, (TZ1 - TZ0) / 2 - 0.4), mat: "steel" });
P({ id: "eLegF", layer: "eDesk", shape: "cyl", size: [0.25, 0.08], rot: V, pos: [0, 0.04, 0], at: C4((TX0 + TX1) / 2, (TZ0 + TZ1) / 2, (TX1 - TX0) / 2 - 0.4, (TZ1 - TZ0) / 2 - 0.4), mat: "rubber" });
P({ id: "eApr", layer: "eDesk", shape: "box", size: [R2(TX1 - TX0 - 1.2), 0.6, 0.1], pos: [R2((TX0 + TX1) / 2), R2(TH - 0.6), 0], at: [[0, 0, R2(TZ0 + 0.4)], [0, 0, R2(TZ1 - 0.4)]], mat: "steel" });
P({ id: "eMug", layer: "eDesk", shape: "tube", size: [0.42, 0.36, 0.9], rot: V, pos: [R2(TX1 - 1.6), R2(TH + 0.45), 3.6], mat: "ceram" });
P({ id: "eMugC", layer: "eDesk", shape: "cyl", size: [0.37, 0.05], rot: V, pos: [R2(TX1 - 1.6), R2(TH + 0.75), 3.6], mat: "cof" });
P({ id: "eMugH", layer: "eDesk", shape: "tube", size: [0.25, 0.16, 0.1], pos: [R2(TX1 - 1.08), R2(TH + 0.45), 3.6], mat: "ceram" });
LAY("eLaptop", [3.4, 2.5, EX + 7.5, TH + 1.2]);
const LPX0 = R2(EX + 7.5), LPZ = 2.6, LW = 3.2, LD = 2.2, LBT = 0.16, LY = R2(TH + 0.05);
P({ id: "eLpFt", layer: "eLaptop", shape: "box", size: [0.4, 0.05, 0.12], pos: [0, R2(TH + 0.025), 0], at: C4(LPX0, LPZ, 1.2, 0.8), mat: "rubber" });
BOX("eLpBase", "eLaptop", LPX0 - LW / 2, LPX0 + LW / 2, LY, LY + LBT, LPZ - LD / 2, LPZ + LD / 2, "laptop");
BOX("eLpKbd", "eLaptop", LPX0 - 1.45, LPX0 + 1.45, LY + LBT - 0.01, LY + LBT + 0.002, LPZ - 1.0, LPZ - 0.05, "dark");
const KEYS = Array.from({ length: 5 * 14 }, (_, i) => [R2(LPX0 - 1.36 + (i % 14) * 0.21 + (Math.floor(i / 14) % 2) * 0.05), 0, R2(LPZ - 0.92 + Math.floor(i / 14) * 0.18)]).filter(([x]) => x < LPX0 + 1.4);
P({ id: "eLpKey", layer: "eLaptop", shape: "box", size: [0.17, 0.025, 0.14], pos: [0, R2(LY + LBT + 0.012), 0], at: KEYS, mat: "key" });
P({ id: "eLpSpace", layer: "eLaptop", shape: "box", size: [1.1, 0.025, 0.14], pos: [LPX0, R2(LY + LBT + 0.012), R2(LPZ - 0.92 + 5 * 0.18)], mat: "key" });
BOX("eLpPad", "eLaptop", LPX0 - 0.6, LPX0 + 0.6, LY + LBT - 0.005, LY + LBT + 0.004, LPZ + 0.15, LPZ + 0.95, "steel2");
P({ id: "eLpHinge", layer: "eLaptop", shape: "cyl", size: [0.1, 2.6], rot: HX, pos: [LPX0, R2(LY + LBT + 0.02), R2(LPZ - LD / 2 + 0.05)], mat: "dark" });
const LA = 15, LH = 2.1, lhz = R2(LPZ - LD / 2 + 0.05), lhy = R2(LY + LBT + 0.05);
const LC = [LPX0, R2(lhy + (LH / 2) * Math.cos(LA * D2R)), R2(lhz - (LH / 2) * Math.sin(LA * D2R))];
P({ id: "eLpLid", layer: "eLaptop", shape: "box", size: [LW, LH, 0.08], rot: [-LA, 0, 0], pos: [LC[0], LC[1], R2(LC[2] - 0.04)], mat: "laptop" });
P({ id: "eLpBez", layer: "eLaptop", shape: "box", size: [R2(LW - 0.08), R2(LH - 0.08), 0.01], rot: [-LA, 0, 0], pos: [LC[0], LC[1], R2(LC[2] + 0.005)], mat: "dark" });
P({ id: "eLpScr", layer: "eLaptop", shape: "box", size: [R2(LW - 0.3), R2(LH - 0.36), 0.01], rot: [-LA, 0, 0], pos: [LC[0], R2(LC[1] + 0.02), R2(LC[2] + 0.012)], mat: "screen" });
P({ id: "eLpWin", layer: "eLaptop", shape: "box", size: [1.1, 0.7, 0.01], rot: [-LA, 0, 0], pos: [0, 0, 0], at: [[R2(LPX0 - 0.6), R2(LC[1] + 0.25), R2(LC[2] + 0.02)], [R2(LPX0 + 0.65), R2(LC[1] - 0.15), R2(LC[2] + 0.02 + 0.1)]], mat: "panel" });
P({ id: "eLpCam", layer: "eLaptop", shape: "cyl", size: [0.03, 0.01], pos: [LPX0, R2(lhy + (LH - 0.08) * Math.cos(LA * D2R)), R2(lhz - (LH - 0.08) * Math.sin(LA * D2R) + 0.02)], mat: "pocket" });

// ═════ 標註點 ═════
const RACKC = (r, cx, cz) => [cx, R2(r.yTop - 3), R2(cz + 6)];
Object.assign(anchors, {
  dRack: A("dMove", DROT.P3([DX, R2(DR.yTop - 4), R2(DPZ + 6)]), 160, -80), dFork: A("dMove", DROT.P3([R2(DX - 3.4), 12, R2(FKM - 0.9)]), -160, 40),
  kMain: A("kKitchen", [R2(TPX), R2(HY + 1.4), -5], -40, -120), kShop1: A("kShop1", [SHOPX[0], 8.9, 0], 0, -100), kShop2: A("kShop2", [SHOPX[1], 8.9, 0], 0, -100), kShop3: A("kShop3", [SHOPX[2], 8.9, 0], 0, -100),
  pCase: A("pCase", [R2(PFIN.pCase[0] - P_CART_D.pCase.d), 3.0, R2(PFIN.pCase[1])], -120, -60), pTray: A("pTray", [R2(PFIN.pTray[0] - P_CART_D.pTray.d), 3.0, R2(PFIN.pTray[1])], 120, -60),
  pCold: A("pCold", [PST.pCold[0], 2.8, R2(PST.pCold[1] - 1)], -120, 40), pPsu: A("pPsu", [PST.pPsu[0], 2.8, R2(PST.pPsu[1] - 1)], 120, 40),
  pFix: A("pFix", [PX, R2(PTY + 0.6), -6], -120, -80), pScreen: A("pScreen", [MX0, R2(MYc + 1.7), MZ], 100, -60),
  aRack: A("aRack", AROT.P3([AX, R2(AR.yTop - 2), R2(AZ + 6)]), 150, -80), aTray: A("aPush", AROT.P3([AX, R2(APT.y + U), R2(AR.zf)]), 150, 0),
  fBldg: A("fBldg", [FX, R2(FBH + 0.2), FBZ], 0, -120),
  cGpu: A("cGpu", [R2(GPC[0][0] + 1.2), R2(BY1 + 0.1 + 0.22 + 0.19), R2(GPC[0][1] - 1.0)], -60, -120), cCpu: A("cCpu", [CPU[0], R2(BY1 + 0.6), R2(CPU[1] - CS / 2)], 80, -120),
  eTray: A("eTray", [R2(ERX + 2.2), R2(ETRAY.y + U), R2(EZ + 6)], 140, -40), eRack: A("eRack", RACKC(ER, ERX, EZ), -150, -80), eLaptop: A("eLaptop", [LPX0, R2(LC[1] + LH / 2 * Math.cos(LA * D2R)), R2(LC[2])], 80, -100),
});

// ═════ 地圖站 G（另檔 map-parts.json，存在才合併）═════
const MAPF = path.join(HERE, "map-parts.json");
if (fs.existsSync(MAPF)) {
  const mp = JSON.parse(fs.readFileSync(MAPF, "utf8"));
  Object.assign(palette, mp.palette ?? {}); Object.assign(materials, mp.materials ?? {}); Object.assign(anchors, mp.anchors ?? {}); Object.assign(actions, mp.actions ?? {});
  layers.push(...(mp.layers ?? [])); parts.push(...(mp.parts ?? []));
  console.log(`合併 map-parts.json：${(mp.parts ?? []).length} 個零件、${(mp.layers ?? []).length} 層`);
}

// ═════ 檢查：id 唯一、零件的 layer 與材質都存在 ═════
{ const seen = new Set(), lay = new Set(layers.map((l) => l.id));
  for (const q of parts) { if (seen.has(q.id)) throw new Error(`零件 id 重複：${q.id}`); seen.add(q.id); if (!lay.has(q.layer)) throw new Error(`${q.id} 的 layer「${q.layer}」沒有 LAY`); if (!materials[q.mat]) throw new Error(`${q.id} 的材質「${q.mat}」不存在`); }
  for (const l of layers) if (!/^[a-zA-Z][A-Z0-9]/.test(l.id)) throw new Error(`layer id 格式不對：${l.id}`);
  for (const [k, a] of Object.entries(actions)) for (const pid of a.parts ?? []) if (!seen.has(pid)) throw new Error(`動作 ${k} 的零件「${pid}」不存在`); }

const per = {}; for (const q of parts) { const s = q.layer[0]; per[s] = (per[s] ?? 0) + 1; }
const model = {
  name: "示意 S-06 組裝地點：台灣出貨口（整櫃＋叉車）、餐廳本店與分店、台灣新產品導入／量產線、墨西哥整櫃組裝、沃斯堡廠房外觀、運算模組特寫、機櫃與筆電",
  unit: "示意", size: { w: 40, h: 18, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 60, elev: 24, y: 3 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: {
    DX, KX, PX, AX, FX, CX, EX, ERX,
    D: { move: D_MOVE, dx: D_DX, dz: D_DZ, yaw: D_YAW, wheelR: { front: DFR, rear: DRR }, rackYTop: DR.yTop, palletZ: DPZ, edgeZ: DEDGE, _說明: "dMove 往 +z 平移 move；dWhl＋dWhlR 同一段觸發" },
    kWin, K_DISH_DZ: KD_DZ, kCard: { x: TPX, y: KC_Y, z: R2(KC_Z0 + 0.04), w: CW, h: CH, _說明: "kCard1 的下緣中心；kCard2、3 的 z 依序再 +0.04" }, kWok: [WX, WY, WZ],
    P_CART_D, P_FINAL: PFIN, P_CART_R: CR,
    A_PUSH_VEC, A_YAW, A_SLOT_Y: APT.y, A_RACK: { cx: AX, cz: AZ, yaw: A_YAW, normal: AROT.ry([0, 0, 1]).map(R2), yTop: AR.yTop }, _A說明: "aPush 建在插好的位置；開場位移 A_PUSH_VEC 放到升降托盤車上，再沿機櫃法線推入（A_PUSH_VEC 長度 9.6）",
    E_PULL, E_TRAY_Y: ETRAY.y, E_RACK: { cx: ERX, cz: EZ, front: R2(EZ + 6), yTop: ER.yTop },
    C_GPU: GPC, C_CPU: CPU, U,
    partsPerStation: per,
  },
};
// 版面檢查：背景層（月台牆與捲門、地圖海面板與一般陸地、試產區地面框）不算主素材（genscript 合併後統一標）
const BG_EXTRA = new Set(["dDock", "gSea", "gLand", "pZone", "pRack", "pLamp", "fGround", "aGround"]);
for (const l of model.layers) if (BG_EXTRA.has(l.id)) l.bg = true;
// 蒸氣是本來就在空中的氣體流動（flow-check 的 free 豁免）
for (const k of ["kSteamUp", "kSteamUp2", "kSteamPuff", "kBowlSteam"]) if (model.actions[k]) model.actions[k].free = true;
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作；各站 ${JSON.stringify(per)}`);
