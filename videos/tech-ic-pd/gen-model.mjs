// node videos/tech-ic-pd/gen-model.mjs → 寫 videos/tech-ic-pd/model.json（IC 上游第 5 集「把藍圖排成電路圖：擺位置、拉線（實體設計）」，2026/12/06）。1 單位≈10 cm（晶片放大示意）。
// 共用積木（材質、BOX／PA／SEGS／GEAR／GRID 等）照抄 tech-ic-verify/gen-model.mjs 第 8–333 行；以下站點全部新寫。鏡頭一律從 +z 看 −z，俯視靠 elev。
//   A 晶片底板（x 0）：基板＋晶粒（銲墊環、金封環、細格線）＝一塊要規劃的地；左側一疊藍色描圖紙＋文字行（藍圖文字稿）、虛線箭頭指向晶片
//   T 標準小元件（x 60）：文字稿一疊 → 轉換機（齒輪轉）→ 輸送帶（四色小元件）→ 待擺放區（四種標準小元件各一排）
//   D 都市擺放（x 120）：同款底板；地塊淡格、十四棟房子（大中小）逐棟落下、主幹道兩層（沿 z 下層、沿 x 上層＋通孔）、支線三組；車流沿路跑
//   L 取捨（x 180）：左＝長繞線車慢到、節拍時鐘紅燈／短直線準時、綠燈；右＝九塊擠在一起發熱（熱環、熱泡）、拉開後轉冷色（冷環）
//   R 反覆（x 240）：小版圖（四塊可挪、舊線／新線）vs 大版圖（十六塊、兩塊可挪、舊線／新線）；輪次燈（小兩盞、大五盞，不放數字）＋循環軌道
//   S 軟體（x 300）：手繪稿＋筆、紅色大叉；設計軟體視窗（深色螢幕、空白格線、游標，無字無標誌）＋自動擺出的方塊與走線、兩個齒輪
//   E 收尾（x 360）：排好的完整電路圖（同 D 的座標，銅色發光走線＋訊號跑）、驗收打勾框（五格空框，最後一格亮起打勾）
// 畫面不放任何公司名稱與 LOGO、不放數字、不畫人；沒有文字貼圖（不需要等字型）。隨機一律用 seeded rnd。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);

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

// 站別中心（各站相隔 60，桌面 ±24：硬切時間窗切換，鏡頭不會同時拍到兩站）
const AX = 0, TX = 60, DX = 120, LX = 180, RX = 240, SX = 300, EX = 360;
const FLOOR = (pre, X) => { LAY(`${pre}Floor`, [40, 2, X, 0], true); BOX(`${pre}Desk`, `${pre}Floor`, X - 24, X + 24, -0.2, -0.02, -14, 12, "tableT"); };
// 晶片底板（一塊要規劃的地）：基板、外圈接點、金色封環（框在晶粒外，不穿進晶粒）、晶粒、銲墊環、表面細格線
const DH = 8, SUBH = 0.35, DIE_T = 1.05, TOP = DIE_T + 0.02, HB = TOP + 0.02, RW = 0.34;   // TOP＝格線頂面＝道路底；HB＝房子底（地塊薄片之上）
const BASE = (pre, L, cx, cz) => {
  BOX(`${pre}Sub`, L, cx - DH - 2, cx + DH + 2, 0, SUBH, cz - DH - 2, cz + DH + 2, "sm");
  PA(`${pre}SubF`, L, "box", [0.34, 0.04, 0.34], ringPts(cx, cz, DH + 1.3, 24, SUBH + 0.02, 0), "padAu");
  PA(`${pre}SealX`, L, "box", [2 * DH + 0.6, 0.15, 0.3], [[cx, SUBH + 0.075, cz - DH - 0.15], [cx, SUBH + 0.075, cz + DH + 0.15]], "gold");
  PA(`${pre}SealZ`, L, "box", [0.3, 0.15, 2 * DH], [[cx - DH - 0.15, SUBH + 0.075, cz], [cx + DH + 0.15, SUBH + 0.075, cz]], "gold");
  BOX(`${pre}Die`, L, cx - DH, cx + DH, SUBH, DIE_T, cz - DH, cz + DH, "dieTop");
  PA(`${pre}Pad`, L, "box", [0.42, 0.04, 0.42], ringPts(cx, cz, DH - 0.55, 20, DIE_T + 0.02, 0), "padAu");
  GRID(`${pre}Fine`, L, cx, cz, DH - 1.2, 0.8, DIE_T + 0.01, "gridL", 0.02);
};
// 都市版圖（D 站逐棟、E 站整片共用同一組座標）：[x0, x1, z0, z1, 大小 0 大／1 中／2 小]，房子間留 0.4 縫、道路走 ±2.3 的通道
const HOUSES = [
  [-6.7, -3.0, -6.7, -3.0, 0], [-1.6, 1.6, -6.7, -5.0, 1], [-1.6, 1.6, -4.6, -3.0, 1], [3.0, 6.7, -6.7, -5.0, 1], [3.0, 6.7, -4.6, -3.0, 1],
  [-6.7, -3.0, -1.6, 1.6, 1], [-1.6, 1.6, -1.6, 1.6, 0], [3.0, 4.65, -1.6, 1.6, 2], [5.05, 6.7, -1.6, 1.6, 2],
  [-6.7, -3.0, 3.0, 6.7, 0], [-1.6, -0.2, 3.0, 4.6, 2], [0.2, 1.6, 3.0, 4.6, 2], [-1.6, 1.6, 5.0, 6.7, 1], [3.0, 6.7, 3.0, 6.7, 0],
];
const KH = [1.3, 0.9, 0.55];
const HMAT = HOUSES.map(([, , , , k], i) => (k === 0 ? "brA" : k === 2 ? "brC" : i === 2 || i === 12 ? "legoP" : "brB"));
const ROADS = [[-2.3, -7.0, -2.3, 7.0], [2.3, -7.0, 2.3, 7.0], [-7.0, -2.3, 7.0, -2.3], [-7.0, 2.3, 7.0, 2.3]];   // 0、1 沿 z（下層）；2、3 沿 x（上層，跨過下層）
const STUBS = [   // 房子邊緣接到主幹道的支線（三組，各一層）
  [[-3.0, -4.8, -2.47, -4.8], [-2.13, -5.85, -1.6, -5.85], [-3.0, 0.6, -2.47, 0.6], [-2.13, -0.6, -1.6, -0.6], [-3.0, 4.8, -2.47, 4.8], [-2.13, 3.8, -1.6, 3.8]],
  [[1.6, -3.8, 2.13, -3.8], [2.47, -3.8, 3.0, -3.8], [1.6, 0.6, 2.13, 0.6], [2.47, -0.6, 3.0, -0.6], [1.6, 5.85, 2.13, 5.85], [2.47, 4.8, 3.0, 4.8], [1.6, 3.8, 2.13, 3.8]],
  [[4.85, -3.0, 4.85, -2.47], [5.85, -2.13, 5.85, -1.6], [5.85, 1.6, 5.85, 2.13], [-4.85, 2.47, -4.85, 3.0], [-4.85, 1.6, -4.85, 2.13]],
];
const HOUSE = (id, L, cx, cz, h, mat) => {   // 房子＝區塊：本體、淺色屋頂、屋頂上一排排標準元件列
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
    if (up) PA(`${pre}Via${k}`, RL(k), "box", [0.42, 0.03, 0.42], [-2.3, 2.3].map((x) => [cx + x, TOP + 0.135, cz + r[1]]), "padAu");   // 交叉口通孔
  });
  STUBS.forEach((g, j) => SEGS(`${pre}St${j}_`, RL(4 + j), g, cx, cz, TOP, 0.2, 0.05, o.stub ?? "roadZ"));
};
const CARP = (cx, y) => [   // 沿道路跑的三條路徑（D 站車流、E 站訊號共用）
  [[cx - 2.3, y, -7.0], [cx - 2.3, y, 2.3], [cx + 2.3, y, 2.3], [cx + 2.3, y, 7.0]],
  [[cx - 7.0, y, -2.3], [cx + 2.3, y, -2.3], [cx + 2.3, y, -7.0]],
  [[cx + 7.0, y, 2.3], [cx - 2.3, y, 2.3], [cx - 2.3, y, 7.0]],
];
const XYSEGS = (id, L, segs, z, w, d, mat) => segs.forEach(([x0, y0, x1, y1], i) => {   // 直立面上的線段（螢幕上的走線）
  const hy = Math.abs(y1 - y0) < 1e-6;
  BOX(`${id}${i}`, L, Math.min(x0, x1) - (hy ? 0 : w / 2), Math.max(x0, x1) + (hy ? 0 : w / 2), Math.min(y0, y1) - (hy ? w / 2 : 0), Math.max(y0, y1) + (hy ? w / 2 : 0), z - d / 2, z + d / 2, mat);
});
const JOINTS = (id, L, pts, cx, cz, y, w, h, mat) => PA(id, L, "box", [w, h, w], pts.slice(1, -1).map(([x, z]) => [cx + x, y + h / 2, cz + z]), mat);   // 折線轉角補方塊
const segsOf = (pts) => pts.slice(0, -1).map((p, i) => [p[0], p[1], pts[i + 1][0], pts[i + 1][1]]);

// ═════ 站 A：晶片底板＋藍圖文字稿（x 0）═════
FLOOR("a", AX);
LAY("aChip", [20, 20, AX, 0]); BASE("aChip", "aChip", AX, 0);
const APX = AX - 18.5;
LAY("aPaper", [6.4, 8.4, APX + 0.2, -0.2]);
for (let k = 0; k < 4; k++) BOX(`aPaperS${k}`, "aPaper", APX - 3 + k * 0.12, APX + 3 + k * 0.12, k * 0.06, k * 0.06 + 0.04, -4 - k * 0.1, 4 - k * 0.1, "bpPaper");
const TEXTLINES = (id, L, x0, x1, z0, z1, y, rows, mat) => {   // 文字行（像程式碼：縮排＋幾個長短不一的字串），無真實文字
  const pts = []; const step = (z1 - z0) / rows;
  for (let r = 0; r < rows; r++) {
    let x = x0 + [0, 0.5, 1.0, 0.5, 0, 0.5][r % 6]; const z = z0 + step * (r + 0.5), nw = 2 + Math.floor(rnd() * 3);
    for (let w = 0; w < nw; w++) { const len = R2(0.5 + rnd() * 0.9); if (x + len > x1) break; pts.push([len, [R2(x + len / 2), y, R2(z)]]); x += len + 0.25; }
  }
  const byLen = {}; pts.forEach(([len, p]) => (byLen[len] ??= []).push(p));
  Object.entries(byLen).forEach(([len, ps], i) => PA(`${id}${i}`, L, "box", [Number(len), 0.02, 0.16], ps, mat));
};
LAY("aBpL", [5.4, 7.4, APX + 0.36, -0.3]);
TEXTLINES("aBpL", "aBpL", APX - 2.4, APX + 3.0, -3.9, 3.3, 0.23, 11, "bpInk");
LAY("aGuide", [4.4, 1, AX - 12.6, 0]);
PA("aGuideD", "aGuide", "box", [0.5, 0.04, 0.12], Array.from({ length: 6 }, (_, i) => [R2(AX - 14.6 + i * 0.8), 0.0, 0]), "dash");
actions.aToChip = { type: "flow", layer: "aGuide", path: [[AX - 14.8, 0.2, 0], [AX - 10.3, 0.2, 0]], n: 3, size: 0.4, shape: "arrow", rate: 0.35, color: "dashC", track: false };
info.A = { PAPER: [APX, 0], DH, TOP };

// ═════ 站 T：文字稿→標準小元件（x 60）═════
const T0 = TX; FLOOR("t", T0);
const TPX = T0 - 18.5;
LAY("tPaper", [5.4, 7.4, TPX + 0.15, -0.15]);
for (let k = 0; k < 4; k++) BOX(`tPaperS${k}`, "tPaper", TPX - 2.5 + k * 0.1, TPX + 2.5 + k * 0.1, k * 0.06, k * 0.06 + 0.04, -3.5 - k * 0.1, 3.5 - k * 0.1, "bpPaper");
LAY("tLine", [4.6, 6.4, TPX + 0.3, -0.3]);
TEXTLINES("tLine", "tLine", TPX - 1.9, TPX + 2.5, -3.4, 2.9, 0.23, 9, "bpInk");
// 轉換機：機身、頂帶、進紙口（左）、出料口（右）、前面指示燈、齒輪
const BX0 = T0 - 14.5, BX1 = T0 - 9.5, TGP = [T0 - 12, 1.4, 2.4];
LAY("tBox", [5, 3.2, T0 - 12, 0]);
BOX("tBoxB", "tBox", BX0, BX1, 0, 3.0, -2.2, 2.2, "panel");
BOX("tBoxT", "tBox", BX0 - 0.1, BX1 + 0.1, 3.0, 3.2, -2.3, 2.3, "band");
BOX("tBoxIn", "tBox", BX0 - 0.03, BX0, 0.12, 0.62, -1.6, 1.6, "hole");
BOX("tBoxOut", "tBox", BX1, BX1 + 0.03, 0.85, 1.55, -1.4, 1.4, "hole");
PA("tBoxL", "tBox", "box", [0.5, 0.22, 0.06], [0, 1, 2, 3].map((i) => [R2(T0 - 13.4 + i * 0.95), 2.7, 2.23]), "lampG");
BOX("tFeedP", "tBox", TPX + 2.9, BX0 - 0.03, 0, 0.2, -1.6, 1.6, "steel2");
const TG = GEAR("tGear", "tBox", TGP, 0.7);
actions.tGear = { type: "rotate", parts: TG, axis: [0, 0, 1], rps: 0.3, pivots: Object.fromEntries(TG.map((id) => [id, TGP])) };
actions.tFeed = { type: "flow", layer: "tBox", path: [[TPX - 1.5, 0.3, 0], [BX0 + 0.1, 0.3, 0]], n: 3, size: 0.32, shape: "flake", rate: 0.25, color: "bpLine", track: false };
// 輸送帶（照 IC-4）：皮帶、肋條、側欄、滾輪、框、腳、馬達
const CX0 = T0 - 9.1, CX1 = T0 + 1.5;
LAY("tConv", [10.6, 3, (CX0 + CX1) / 2, 0]);
BOX("tBelt", "tConv", CX0, CX1, 0.95, 1.15, -1.3, 1.3, "belt");
PA("tBeltRib", "tConv", "box", [0.08, 0.03, 2.5], Array.from({ length: 21 }, (_, i) => [R2(CX0 + 0.25 + i * 0.49), 1.16, 0]), "rubber");
PA("tRail", "tConv", "box", [R2(CX1 - CX0), 0.75, 0.3], [[R2((CX0 + CX1) / 2), 1.08, -1.45], [R2((CX0 + CX1) / 2), 1.08, 1.45]], "steel2");
PA("tRailB", "tConv", "cyl", [0.1, 0.06], Array.from({ length: 8 }, (_, i) => [R2(CX0 + 1.6 + i * 1.2), 1.2, 1.63]), "steel");
ZC("tRol0", "tConv", 0.42, -1.3, 1.3, CX0, 0.75, "roller"); ZC("tRol1", "tConv", 0.42, -1.3, 1.3, CX1, 0.75, "roller");
BOX("tFrame", "tConv", CX0 + 0.5, CX1 - 0.5, 0.38, 0.55, -1.2, 1.2, "steel2");
PA("tLeg", "tConv", "box", [0.35, 0.36, 0.35], [[CX0 + 0.8, 0.18, -1.0], [CX0 + 0.8, 0.18, 1.0], [CX1 - 0.8, 0.18, -1.0], [CX1 - 0.8, 0.18, 1.0]], "dark");
ZC("tMot", "tConv", 0.55, 1.62, 2.9, CX0 + 0.9, 0.75, "motor"); ZC("tMotC", "tConv", 0.6, 2.9, 3.1, CX0 + 0.9, 0.75, "steel");
actions.tBelt = { type: "rotate", parts: ["tRol0", "tRol1"], axis: [0, 0, 1], rps: 0.5, pivots: { tRol0: [CX0, 0.75, 0], tRol1: [CX1, 0.75, 0] } };
const CPATH = [[BX1 + 0.2, 1.35, 0], [CX1 - 0.1, 1.35, 0]];
[["tOutA", "brickA", 0], ["tOutB", "brickB", 0.12], ["tOutC", "brickC", 0.24], ["tOutP", "legoP", 0.36]].forEach(([id, c, ph]) => {
  actions[id] = { type: "flow", layer: "tConv", path: CPATH, n: 2, size: 0.4, shape: "grit", rate: 0.2, color: c, track: false, ...(ph ? { phase: ph } : {}) };
});
// 待擺放區：托盤、圍邊、四排虛線格；四種標準小元件各一排（tCell0..3，可逐排出現）
const SX0 = T0 + 3, SX1 = T0 + 17, SCX = T0 + 10, ROWZ = [-4.2, -1.4, 1.4, 4.2];
LAY("tStage", [14, 12, SCX, 0]);
BOX("tStageB", "tStage", SX0, SX1, 0, 0.25, -6, 6, "tray");
PA("tStageWx", "tStage", "box", [14, 0.35, 0.2], [[SCX, 0.425, -5.9], [SCX, 0.425, 5.9]], "tray");
PA("tStageWz", "tStage", "box", [0.2, 0.35, 11.6], [[SX0 + 0.1, 0.425, 0], [SX1 - 0.1, 0.425, 0]], "tray");
ROWZ.forEach((z, r) => DASHRECT(`tSlot${r}`, "tStage", SX0 + 0.4, SX1 - 0.4, z - 0.7, z + 0.7, 0.27, 0.04, 0.5, 0.3));
const CELLT = [[0.9, 0.6, "brA"], [1.5, 0.6, "brB"], [2.1, 0.6, "brC"], [0.9, 1.0, "legoP"]];
const CELLX = [];
CELLT.forEach(([w, h, m], r) => {
  const L = `tCell${r}`, pitch = w + 0.4, n = Math.floor((13 + 0.4) / pitch), tot = n * pitch - 0.4, z = ROWZ[r];
  const xs = Array.from({ length: n }, (_, i) => R2(SCX - tot / 2 + w / 2 + i * pitch)); CELLX.push(xs);
  LAY(L, [tot, 0.9, SCX, z]);
  PA(`${L}B`, L, "box", [w, h, 0.9], xs.map((x) => [x, 0.25 + h / 2, z]), m);
  PA(`${L}Pw`, L, "box", [w - 0.1, 0.03, 0.08], xs.flatMap((x) => [[x, 0.25 + h + 0.015, z - 0.33], [x, 0.25 + h + 0.015, z + 0.33]]), "padAu");   // 上下電源軌
  PA(`${L}Pin`, L, "box", [0.14, 0.03, 0.14], xs.map((x) => [x, 0.25 + h + 0.015, z]), "dark");
});
info.T = { T0, CX0, CX1, ROWZ, CELLX, STAGE: [SX0, SX1, -6, 6] };

// ═════ 站 D：都市擺放與拉線（x 120）═════
const D0 = DX; FLOOR("d", D0);
LAY("dChip", [20, 20, D0, 0]); BASE("dChip", "dChip", D0, 0);
LAY("dPlot", [14, 14, D0, 0]);   // 地塊（房子落下前先亮的淡色格）
HOUSES.forEach(([x0, x1, z0, z1], i) => BOX(`dPlot${i}`, "dPlot", D0 + x0, D0 + x1, TOP, TOP + 0.02, z0, z1, "plot"));
HOUSES.forEach(([x0, x1, z0, z1, k], i) => LAY(`dHouse${i}`, [R2(x1 - x0), KH[k], R2(D0 + (x0 + x1) / 2), R2((z0 + z1) / 2)]));
ROADS.forEach(([x0, z0, x1, z1], k) => LAY(`dRoad${k}`, [R2(Math.abs(x1 - x0) || RW), R2(Math.abs(z1 - z0) || RW), R2(D0 + (x0 + x1) / 2), R2((z0 + z1) / 2)]));
STUBS.forEach((_, j) => LAY(`dRoad${4 + j}`, [14, 14, D0, 0]));
CITY("dC", D0, 0, (i) => `dHouse${i}`, (k) => `dRoad${k}`);
CARP(D0, TOP + 0.2).forEach((p, i) => { actions[`dCar${i}`] = { type: "flow", layer: `dRoad${i === 0 ? 0 : i === 1 ? 2 : 3}`, path: p, n: 3, size: 0.26, shape: "grit", rate: 0.12, color: "carC", track: false, ...(i ? { phase: i * 0.3 } : {}) }; });
actions.dRoadGlow = { type: "pulse", parts: [0, 1, 2, 3].map((k) => `dCRd${k}_0`), color: "roadZC", glow: 1.1, freq: 0.02, halo: 0, steady: true };
info.D = { D0, HOUSES, ROADS, STUBS, TOP, HB, KH, ROADY: { z: TOP, x: TOP + 0.07 } };

// ═════ 站 L：取捨（x 180）═════
const L0 = LX; FLOOR("l", L0);
// 左半：時序。底板、起點（藍）與終點（青）區塊、長繞線／短直線、終點的節拍時鐘＋紅綠燈
LAY("lBoard", [14.5, 11.4, L0 - 8.75, -1.9]);
BOX("lBoardB", "lBoard", L0 - 16, L0 - 1.5, 0, 0.3, -7.6, 3.8, "dieTop");
GRID("lBoardG", "lBoard", L0 - 8.75, -1.9, 5.4, 0.9, 0.31, "gridL", 0.02);
const BTOP = 0.32;
LAY("lEnds", [12.4, 2.4, L0 - 9, 0]);
[["lSrc", -14, "brA"], ["lDst", -4, "brB"]].forEach(([id, x, m]) => {
  BOX(`${id}B`, "lEnds", L0 + x - 1.2, L0 + x + 1.2, BTOP, BTOP + 1.0, -1.2, 1.2, m);
  BOX(`${id}C`, "lEnds", L0 + x - 1.05, L0 + x + 1.05, BTOP + 1.0, BTOP + 1.08, -1.05, 1.05, "hRoof");
});
const LONG = [[-14, -1.2], [-14, -6.5], [-11, -6.5], [-11, -3.2], [-8.6, -3.2], [-8.6, -6.5], [-4, -6.5], [-4, -1.2]];
const SHORT = [[-12.8, 0], [-5.2, 0]];
LAY("lLong", [10.3, 5.6, L0 - 9, -3.9]);
SEGS("lLongW", "lLong", segsOf(LONG), L0, 0, BTOP, 0.26, 0.06, "longW"); JOINTS("lLongJ", "lLong", LONG, L0, 0, BTOP, 0.26, 0.06, "longW");
LAY("lShort", [7.6, 0.3, L0 - 9, 0]);
SEGS("lShortW", "lShort", segsOf(SHORT), L0, 0, BTOP, 0.3, 0.06, "shortW");
const plen = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0), CAR_V = 3;   // 車速相同：rate＝速度／路長
actions.lCarLong = { type: "flow", layer: "lLong", path: LONG.map(([x, z]) => [L0 + x, BTOP + 0.2, z]), n: 1, size: 0.36, shape: "grit", rate: R2(CAR_V / plen(LONG)), color: "carC", track: false };
actions.lCarShort = { type: "flow", layer: "lShort", path: SHORT.map(([x, z]) => [L0 + x, BTOP + 0.2, z]), n: 1, size: 0.36, shape: "grit", rate: R2(CAR_V / plen(SHORT)), color: "carC", track: false };
// 節拍時鐘：立柱、錶盤、外框、刻度、指針（轉）、燈座；紅燈 lLate、綠燈 lOnTime 各一層
const CK = [L0 - 4, 3.2, 2.62], LMP = [L0 - 4, 5.2];
LAY("lClk", [3, 5.4, L0 - 4, 2.7]);
BOX("lClkP", "lClk", L0 - 4.25, L0 - 3.75, BTOP, 5.4, 2.25, 2.55, "steel2");
P({ id: "lClkD", layer: "lClk", shape: "cyl", size: [1.2, 0.12], pos: CK, mat: "dial" });
P({ id: "lClkRim", layer: "lClk", shape: "tube", size: [1.32, 1.2, 0.18], pos: [CK[0], CK[1], 2.65], mat: "steel2" });
PA("lClkT", "lClk", "box", [0.08, 0.22, 0.04], Array.from({ length: 12 }, (_, i) => { const [x, y] = pol(i * 30, 0.95); return [CK[0] + x, CK[1] + y, 2.7]; }), "dark");
P({ id: "lClkHand", layer: "lClk", shape: "box", size: [0.08, 0.72, 0.04], pos: [CK[0], R2(CK[1] + 0.3), 2.73], mat: "needle" });
P({ id: "lClkHub", layer: "lClk", shape: "cyl", size: [0.1, 0.06], pos: [CK[0], CK[1], 2.74], mat: "dark" });
P({ id: "lLampB", layer: "lClk", shape: "cyl", size: [0.5, 0.12], pos: [LMP[0], LMP[1], 2.62], mat: "steel2" });
P({ id: "lLampO", layer: "lClk", shape: "cyl", size: [0.42, 0.1], pos: [LMP[0], LMP[1], 2.73], mat: "ledOff" });
LAY("lLate", [1, 1, LMP[0], LMP[1]]); P({ id: "lLateL", layer: "lLate", shape: "cyl", size: [0.43, 0.1], pos: [LMP[0], LMP[1], 2.735], mat: "lampR" });
LAY("lOnTime", [1, 1, LMP[0], LMP[1]]); P({ id: "lOnTimeL", layer: "lOnTime", shape: "cyl", size: [0.43, 0.1], pos: [LMP[0], LMP[1], 2.74], mat: "okLamp" });
actions.lTick = { type: "rotate", parts: ["lClkHand"], axis: [0, 0, 1], rps: -0.5, pivots: { lClkHand: [CK[0], CK[1], 2.73] } };
actions.lLateBlink = { type: "pulse", parts: ["lLateL"], color: "lampR", glow: 1.6, freq: 0.15, halo: 1.6 };
actions.lOnTimeGlow = { type: "pulse", parts: ["lOnTimeL"], color: "okC", glow: 1.4, freq: 0.02, halo: 1.4, steady: true };
// 右半：擠／散。底板、九個區塊（lBlk0..8 各一層，定位＝拉開後的位置；info.L.TIGHT＝擠在一起時的位移）、熱環＋熱泡（lHot）、冷環（lCool）
const HC = [L0 + 10, -1.9], LOOSE = 3.4, TIGHT = 1.76, BW = 1.6, BLKM = ["brA", "brB", "brC", "legoP", "brA", "brB", "brC", "legoP", "brB"];
LAY("lHeatB", [16, 11.4, HC[0], HC[1]]);
BOX("lHeatBB", "lHeatB", L0 + 2, L0 + 18, 0, 0.3, -7.6, 3.8, "dieTop");
GRID("lHeatBG", "lHeatB", HC[0], HC[1], 5.4, 0.9, 0.31, "gridL", 0.02);
const LB = [], TOFF = {};
for (let i = 0; i < 9; i++) {
  const c = (i % 3) - 1, r = Math.floor(i / 3) - 1, x = R2(HC[0] + c * LOOSE), z = R2(HC[1] + r * LOOSE), L = `lBlk${i}`;
  LAY(L, [BW, BW, x, z]); LB.push(`${L}B`);
  BOX(`${L}B`, L, x - BW / 2, x + BW / 2, BTOP, BTOP + 0.9, z - BW / 2, z + BW / 2, BLKM[i]);
  BOX(`${L}C`, L, x - BW / 2 + 0.15, x + BW / 2 - 0.15, BTOP + 0.9, BTOP + 0.96, z - BW / 2 + 0.15, z + BW / 2 - 0.15, "hRoof");
  TOFF[L] = { x: R2(c * (TIGHT - LOOSE)), z: R2(r * (TIGHT - LOOSE)) };
}
LAY("lHot", [8, 8, HC[0], HC[1]]);
P({ id: "lHotR", layer: "lHot", shape: "tube", size: [4.0, 3.8, 0.04], rot: V, pos: [HC[0], BTOP + 0.02, HC[1]], mat: "hotRing" });
const BUB = [[-1.2, 2.0, -0.6, 0.32], [0.4, 2.5, 0.8, 0.26], [1.1, 2.1, -1.1, 0.22], [-0.4, 3.0, 0.2, 0.2], [0.9, 3.3, 0.5, 0.16], [-1.0, 2.7, 1.1, 0.18]];
BUB.forEach(([dx, y, dz, r], i) => SPH(`lHotU${i}`, "lHot", r, R2(HC[0] + dx), y, R2(HC[1] + dz), "hotBub"));
actions.lHotGlow = { type: "pulse", parts: LB, color: "hotC", glow: 1.4, freq: 0.1, halo: 7 };
actions.lHotBub = { type: "pulse", parts: BUB.map((_, i) => `lHotU${i}`), color: "hotBubC", glow: 1.2, freq: 0.15, halo: 0 };
LAY("lCool", [10, 10, HC[0], HC[1]]);
PA("lCoolR", "lCool", "tube", [1.45, 1.3, 0.04], Array.from({ length: 9 }, (_, i) => [R2(HC[0] + ((i % 3) - 1) * LOOSE), BTOP + 0.02, R2(HC[1] + (Math.floor(i / 3) - 1) * LOOSE)]), "coolRing", { rot: V });
actions.lCoolGlow = { type: "pulse", parts: LB, color: "coolC", glow: 0.9, freq: 0.02, halo: 0, steady: true };
info.L = { L0, LONG, SHORT, HC, LOOSE, TIGHT, TOFF, CLOCK: CK, LAMP: LMP };

// ═════ 站 R：反覆（x 240）═════
const R0 = RX; FLOOR("r", R0);
const RTOP = 0.52;
const MINI = (id, L, c, half) => {   // 小晶片底板：基板、晶粒、細格線
  BOX(`${id}Sub`, L, c[0] - half - 0.5, c[0] + half + 0.5, 0, 0.25, c[1] - half - 0.5, c[1] + half + 0.5, "sm");
  BOX(`${id}Die`, L, c[0] - half, c[0] + half, 0.25, 0.5, c[1] - half, c[1] + half, "dieTop");
  GRID(`${id}G`, L, c[0], c[1], half - 0.3, 0.9, 0.51, "gridL", 0.02);
};
const RBLK = (id, L, x, z, w, d, h, m) => {
  BOX(`${id}B`, L, x - w / 2, x + w / 2, RTOP, RTOP + h, z - d / 2, z + d / 2, m);
  BOX(`${id}C`, L, x - w / 2 + 0.12, x + w / 2 - 0.12, RTOP + h, RTOP + h + 0.06, z - d / 2 + 0.12, z + d / 2 - 0.12, "hRoof");
};
// 小版圖（左）
const SC = [R0 - 11, -1];
LAY("rSmall", [10, 10, SC[0], SC[1]]); MINI("rSmall", "rSmall", SC, 4.5);
const SBLK = [[-2.6, -2.6, 2.4, 2.4, "brA"], [2.4, -2.6, 2.0, 1.6, "brB"], [-2.4, 2.4, 2.0, 2.0, "brC"], [2.6, 2.4, 2.4, 2.0, "legoP"]];
SBLK.forEach(([x, z, w, d, m], i) => { LAY(`rMove${i}`, [w, d, SC[0] + x, SC[1] + z]); RBLK(`rMove${i}`, `rMove${i}`, SC[0] + x, SC[1] + z, w, d, 0.8, m); });
const SOLD = [[-1.4, -3.2, -0.4, -3.2], [-0.4, -3.2, -0.4, -0.4], [-0.4, -0.4, 0.6, -0.4], [0.6, -0.4, 0.6, -2.0], [0.6, -2.0, 1.4, -2.0],
  [-3.4, -1.4, -3.4, 0.6], [-3.4, 0.6, -1.8, 0.6], [-1.8, 0.6, -1.8, 1.4],
  [-1.4, 3.0, -0.2, 3.0], [-0.2, 3.0, -0.2, 0.9], [-0.2, 0.9, 0.8, 0.9], [0.8, 0.9, 0.8, 1.8], [0.8, 1.8, 1.4, 1.8],
  [3.2, -1.8, 3.2, -0.8], [3.2, -0.8, 4.1, -0.8], [4.1, -0.8, 4.1, 0.8], [4.1, 0.8, 3.2, 0.8], [3.2, 0.8, 3.2, 1.4]];
const SNEW = [[-1.4, -2.6, 1.4, -2.6], [-2.5, -1.4, -2.5, 1.4], [-1.4, 2.4, 1.4, 2.4], [2.6, -1.8, 2.6, 1.4]];
LAY("rRoute0", [9, 9, SC[0], SC[1]]); SEGS("rRoute0W", "rRoute0", SOLD, SC[0], SC[1], RTOP, 0.18, 0.05, "longW");
LAY("rRoute1", [9, 9, SC[0], SC[1]]); SEGS("rRoute1W", "rRoute1", SNEW, SC[0], SC[1], RTOP + 0.01, 0.22, 0.05, "shortW");
// 大版圖（右）：十六塊區塊（中間兩塊可挪 rMove4、rMove5），舊線 rRoute2、新線 rRoute3 走在通道裡
const BC = [R0 + 8, -1], BG = [-4.5, -1.5, 1.5, 4.5], BSZ = [[2.2, 1.8], [1.8, 2.2], [2.0, 2.0], [2.2, 1.6], [1.6, 2.0], [1.8, 1.8], [2.2, 2.2], [2.0, 1.6], [1.8, 2.0], [2.2, 2.0], [1.8, 1.8], [1.6, 2.2], [2.0, 1.8], [2.2, 1.8], [1.8, 1.6], [2.0, 2.2]];
const BMAT = ["brA", "brB", "brC", "legoP"];
LAY("rBig", [14, 14, BC[0], BC[1]]); MINI("rBig", "rBig", BC, 6.5);
LAY("rBigBlk", [13, 13, BC[0], BC[1]]);
for (let i = 0; i < 16; i++) {
  const x = BC[0] + BG[i % 4], z = BC[1] + BG[Math.floor(i / 4)];
  const mv = i === 5 ? 4 : i === 10 ? 5 : -1, [w, d] = mv >= 0 ? [1.8, 1.8] : BSZ[i];
  if (mv >= 0) { LAY(`rMove${mv}`, [w, d, x, z]); RBLK(`rMove${mv}`, `rMove${mv}`, x, z, w, d, 0.8, BMAT[i % 4]); }
  else RBLK(`rBigK${i}`, "rBigBlk", x, z, w, d, [0.8, 0.6, 1.0][i % 3], BMAT[(i + Math.floor(i / 4)) % 4]);
}
const BOLD = [[-6, -3, 0, -3], [0, -3, 0, 3], [0, 3, 6, 3], [-3, -6, -3, 6], [3, -6, 3, 0], [3, 0, 6, 0]];
const BNEW = [[-6, 0, 6, 0], [0, -6, 0, 6], [-6, 3, -3, 3], [3, -6, 3, -3], [-3, -6, -3, -3], [3, 3, 3, 6]];
LAY("rRoute2", [12, 12, BC[0], BC[1]]); SEGS("rRoute2W", "rRoute2", BOLD, BC[0], BC[1], RTOP, 0.16, 0.05, "longW");
LAY("rRoute3", [12, 12, BC[0], BC[1]]); SEGS("rRoute3W", "rRoute3", BNEW, BC[0], BC[1], RTOP + 0.01, 0.2, 0.05, "shortW");
// 輪次指示燈（不放數字）：小版圖兩盞、大版圖五盞；底座與熄燈在 rBarS／rBarB，亮燈各一層 rRound0..6
const RB = [["rBarS", SC[0], 6.2, 2, 0], ["rBarB", BC[0], 8.2, 5, 2]];
const RLX = {};
RB.forEach(([L, cx, z, n, k0]) => {
  const xs = Array.from({ length: n }, (_, i) => R2(cx + (i - (n - 1) / 2) * 1.6)); RLX[L] = xs;
  LAY(L, [n * 1.6 + 0.6, 0.8, cx, z]);
  BOX(`${L}B`, L, xs[0] - 1.1, xs[n - 1] + 1.1, 0, 0.4, z - 0.4, z + 0.4, "bezel");
  PA(`${L}O`, L, "cyl", [0.4, 0.08], xs.map((x) => [x, 0.44, z]), "ledOff", { rot: V });
  xs.forEach((x, i) => { const id = `rRound${k0 + i}`; LAY(id, [0.9, 0.9, x, z]); PA(`${id}L`, id, "cyl", [0.42, 0.12], [[x, 0.46, z]], "roundOn", { rot: V }); });
});
// 一輪一輪的循環軌道（桌面發光細線＋箭頭）
const LPS = [R0 - 17, R0 - 5, -7, 5], LPB = [R0 + 0, R0 + 16, -9, 7];
[["rLoopS", LPS], ["rLoopB", LPB]].forEach(([id, [x0, x1, z0, z1]]) => {
  LAY(id, [x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2]);
  OUTLINE(`${id}O`, id, x0, x1, z0, z1, 0.06, 0.14, "loop");
  actions[id] = { type: "flow", layer: id, path: [[x0, 0.12, z1], [x1, 0.12, z1], [x1, 0.12, z0], [x0, 0.12, z0], [x0, 0.12, z1]], n: 8, size: 0.5, shape: "arrow", rate: 0.12, color: "loopC", track: false };
});
actions.rRoundS = { type: "pulse", parts: ["rRound0L", "rRound1L"], color: "roundC", glow: 1.3, freq: 0.02, halo: 0.8, steady: true };
actions.rRoundB = { type: "pulse", parts: [2, 3, 4, 5, 6].map((k) => `rRound${k}L`), color: "roundC", glow: 1.3, freq: 0.02, halo: 0.8, steady: true };
info.R = { R0, SC, BC, SBLK: SBLK.map(([x, z, w, d]) => [SC[0] + x, SC[1] + z, w, d]), MOVE_MAX: { small: 0.6, big: 0.3 }, ROUNDX: RLX, LOOPS: LPS, LOOPB: LPB };

// ═════ 站 S：手畫不行、靠設計軟體（x 300）═════
const S0 = SX; FLOOR("s", S0);
// 手繪稿：稿紙、歪歪扭扭的鉛筆線（方塊與連線），旁邊一支筆；紅色大叉 sX
LAY("sSheet", [8, 9, S0 - 13, -0.5]);
BOX("sSheetP", "sSheet", S0 - 17, S0 - 9, 0, 0.05, -5, 4, "sheet");
const STROKE = (id, L, pts, y, w = 0.09) => {
  const q = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(len / 0.7)), nx = -(z1 - z0) / len, nz = (x1 - x0) / len;
    for (let k = i ? 1 : 0; k <= n; k++) { const u = k / n, j = k === 0 || k === n ? 0 : (rnd() - 0.5) * 0.22; q.push([x0 + (x1 - x0) * u + nx * j, z0 + (z1 - z0) * u + nz * j]); }
  }
  for (let i = 0; i < q.length - 1; i++) {
    const [x0, z0] = q[i], [x1, z1] = q[i + 1], dx = x1 - x0, dz = z1 - z0;
    P({ id: `${id}${i}`, layer: L, shape: "box", size: [R2(Math.hypot(dx, dz) + w), 0.02, w], rot: [0, R2(Math.atan2(-dz, dx) / D2R), 0], pos: [R2((x0 + x1) / 2), y, R2((z0 + z1) / 2)], mat: "pencil" });
  }
};
const SK = (x, z) => [S0 - 13 + x, z];
LAY("sDraw", [7, 6.6, S0 - 13, -1.1]);
STROKE("sDrawA", "sDraw", [SK(-3.2, -4.2), SK(-0.8, -4.2), SK(-0.8, -2.2), SK(-3.2, -2.2), SK(-3.2, -4.2)], 0.06);
STROKE("sDrawB", "sDraw", [SK(0.8, -1.2), SK(3.2, -1.2), SK(3.2, 1.6), SK(0.8, 1.6), SK(0.8, -1.2)], 0.06);
STROKE("sDrawC", "sDraw", [SK(-0.8, -3.2), SK(0.0, -3.2), SK(0.0, -0.2), SK(0.8, -0.2)], 0.06);
STROKE("sDrawD", "sDraw", [SK(-3.2, 0.4), SK(-1.6, 0.4), SK(-1.6, 2.0), SK(-0.2, 2.0)], 0.06);
LAY("sPen", [5, 0.5, S0 - 12.6, 2.9]);
HXC("sPenB", "sPen", 0.2, S0 - 14, S0 - 10.6, 0.25, 2.9, "cab"); HXC("sPenC", "sPen", 0.23, S0 - 15, S0 - 14, 0.28, 2.9, "dark");
HXC("sPenF", "sPen", 0.21, S0 - 10.6, S0 - 10.3, 0.26, 2.9, "padAu"); SPH("sPenT", "sPen", 0.12, S0 - 10.2, 0.17, 2.9, "pencil");
LAY("sX", [10, 8, S0 - 13, -0.5]);
P({ id: "sX0", layer: "sX", shape: "box", size: [11, 0.1, 0.55], rot: [0, 40, 0], pos: [S0 - 13, 0.62, -0.5], mat: "lampR" });
P({ id: "sX1", layer: "sX", shape: "box", size: [11, 0.1, 0.55], rot: [0, -40, 0], pos: [S0 - 13, 0.74, -0.5], mat: "lampR" });
// 設計軟體視窗（無字無標誌）：腳座、支架、外框、深色螢幕、標題列、空白格線、游標；sRoute＝軟體自動擺出的方塊與走線
const WZ = -5;
LAY("sWin", [14, 9, S0 + 3, 7]);
BOX("sWinF", "sWin", S0 + 1, S0 + 5, 0, 0.2, WZ - 1.2, WZ + 1.0, "dark");
BOX("sWinN", "sWin", S0 + 2.7, S0 + 3.3, 0.2, 2.6, WZ - 0.4, WZ - 0.1, "steel");
BOX("sWinBz", "sWin", S0 - 4, S0 + 10, 2.6, 11.4, WZ - 0.1, WZ + 0.2, "bezel");
BOX("sWinG", "sWin", S0 - 3.6, S0 + 9.6, 3.0, 11.0, WZ + 0.2, WZ + 0.26, "screenD");
BOX("sWinT", "sWin", S0 - 3.6, S0 + 9.6, 10.3, 11.0, WZ + 0.26, WZ + 0.32, "steel");
PA("sWinD", "sWin", "cyl", [0.16, 0.06], [0, 1, 2].map((k) => [R2(S0 - 3.1 + k * 0.5), 10.65, WZ + 0.35]), "padAu");
PA("sWinGv", "sWin", "box", [0.03, 6.5, 0.03], Array.from({ length: 16 }, (_, i) => [R2(S0 - 3.0 + i * 0.8), 6.65, WZ + 0.28]), "scrGrid");
PA("sWinGh", "sWin", "box", [12.4, 0.03, 0.03], Array.from({ length: 9 }, (_, i) => [S0 + 3, R2(3.4 + i * 0.8), WZ + 0.28]), "scrGrid");
LAY("sCur", [1, 1.2, S0 + 6.9, 7.6]);
P({ id: "sCurA", layer: "sCur", shape: "poly", size: [1, 1, 0.05], pts: [[0, 0], [0, -1.0], [0.28, -0.75], [0.5, -1.15], [0.65, -1.08], [0.44, -0.68], [0.8, -0.68]], pos: [S0 + 6.5, 8.2, WZ + 0.33], mat: "cursor" });
const SR = [[-2.2, -0.6, 4.0, 5.4], [1.6, 3.4, 7.6, 9.2], [6.4, 8.4, 3.8, 5.2], [4.4, 5.8, 6.0, 7.0]];
const SRW = [[-0.6, 4.7, 1.0, 4.7], [1.0, 4.7, 1.0, 8.4], [1.0, 8.4, 1.6, 8.4], [3.4, 8.4, 5.1, 8.4], [5.1, 8.4, 5.1, 7.0], [5.1, 6.0, 5.1, 4.5], [5.1, 4.5, 6.4, 4.5]];
LAY("sRoute", [11, 5.4, S0 + 3, 6.6]);
SR.forEach(([x0, x1, y0, y1], i) => BOX(`sRouteK${i}`, "sRoute", S0 + x0, S0 + x1, y0, y1, WZ + 0.295, WZ + 0.325, "scrUi"));
XYSEGS("sRouteW", "sRoute", SRW.map(([a, b, c, d]) => [S0 + a, b, S0 + c, d]), WZ + 0.31, 0.12, 0.02, "shortW");
actions.sCalc = { type: "flow", layer: "sRoute", path: [[-0.6, 4.7], [1.0, 4.7], [1.0, 8.4], [5.1, 8.4], [5.1, 4.5], [6.4, 4.5]].map(([x, y]) => [S0 + x, y, WZ + 0.45]), n: 4, size: 0.3, shape: "dot", rate: 0.2, color: "shortC", track: false };
actions.sCurBlink = { type: "pulse", parts: ["sCurA"], color: "curC", glow: 1.0, freq: 0.5, halo: 0 };
// 齒輪：大小兩個（各自立柱），不咬合但緊鄰，反向轉
const GP1 = [S0 + 13, 4.6, -4.4], GP2 = [S0 + 15.5, 2.2, -4.4];
LAY("sGear", [6, 6.6, S0 + 14, 3.3]);
BOX("sGearBase", "sGear", S0 + 11, S0 + 17, 0, 0.15, -5.4, -3.4, "dark");
BOX("sGearP1", "sGear", S0 + 12.75, S0 + 13.25, 0.15, 4.6, -4.9, -4.6, "steel");
BOX("sGearP2", "sGear", S0 + 15.25, S0 + 15.75, 0.15, 2.2, -4.9, -4.6, "steel");
const SG1 = GEAR("sGearL", "sGear", GP1, 1.6), SG2 = GEAR("sGearS", "sGear", GP2, 1.0);
actions.sGear = { type: "rotate", parts: SG1, axis: [0, 0, 1], rps: 0.2, pivots: Object.fromEntries(SG1.map((id) => [id, GP1])) };
actions.sGearS = { type: "rotate", parts: SG2, axis: [0, 0, 1], rps: -0.32, pivots: Object.fromEntries(SG2.map((id) => [id, GP2])) };
info.S = { S0, WZ, SCREEN: [S0 - 3.6, S0 + 9.6, 3.0, 11.0], GEARS: [GP1, GP2] };

// ═════ 站 E：排好的電路圖＋總驗收（x 360）═════
const E0 = EX; FLOOR("e", E0);
const EC = E0 - 4;
LAY("eChip", [20, 20, EC, 0]); BASE("eChip", "eChip", EC, 0);
LAY("eCity", [14, 14, EC, 0]); LAY("eWire", [14, 14, EC, 0]);
CITY("eC", EC, 0, () => "eCity", () => "eWire", { road: "cuB", stub: "cuB" });
actions.eWireGlow = { type: "pulse", parts: idsOf("eWire").filter((id) => !id.includes("Via")), color: "cuBrightC", glow: 1.3, freq: 0.02, halo: 0, steady: true };
CARP(EC, TOP + 0.2).forEach((p, i) => { actions[`eSig${i}`] = { type: "flow", layer: "eWire", path: p, n: 4, size: 0.26, shape: "dot", rate: 0.25, color: "powC", track: false, ...(i ? { phase: i * 0.33 } : {}) }; });
// 驗收打勾框：腳座、立板、五個空框＋旁邊的橫線（無字）；最後一格 eCheckOn 亮起打勾
const KX = E0 + 12, KZ = -1.5, KY = [10.2, 8.0, 5.8, 3.6, 1.4];
LAY("eCheck", [6.4, 11.8, KX + 0.4, 6]);
BOX("eCheckF", "eCheck", KX - 2.8, KX + 3.6, 0, 0.3, KZ - 1.2, KZ + 1.0, "dark");
BOX("eCheckP", "eCheck", KX - 2.6, KX + 3.4, 0.3, 11.6, KZ - 0.2, KZ, "bezel");
PA("eCheckK", "eCheck", "ring", [1.5, 1.5, 0.1], KY.map((y) => [KX - 1.4, y, KZ + 0.05]), "steel2", { wall: 0.16, r: 0.12 });
PA("eCheckLn", "eCheck", "box", [2.8, 0.2, 0.06], KY.flatMap((y) => [[KX + 1.4, R2(y + 0.3), KZ + 0.03], [KX + 1.0, R2(y - 0.3), KZ + 0.03]]), "sheetLine");
const KL = KY[KY.length - 1];
LAY("eCheckOn", [1.5, 1.5, KX - 1.4, KL]);
BOX("eCheckOnF", "eCheckOn", KX - 1.95, KX - 0.85, KL - 0.55, KL + 0.55, KZ + 0.01, KZ + 0.07, "okGlow");
P({ id: "eCheckOnT0", layer: "eCheckOn", shape: "box", size: [0.45, 0.14, 0.08], rot: [0, 0, -45], pos: [R2(KX - 1.62), R2(KL - 0.08), KZ + 0.12], mat: "chalk" });
P({ id: "eCheckOnT1", layer: "eCheckOn", shape: "box", size: [0.85, 0.14, 0.08], rot: [0, 0, 52], pos: [R2(KX - 1.2), R2(KL + 0.1), KZ + 0.12], mat: "chalk" });
actions.eCheckGlow = { type: "pulse", parts: ["eCheckOnF"], color: "okC2", glow: 1.3, freq: 0.02, halo: 1.2, steady: true };
info.E = { E0, EC, CHECK: { x: KX - 1.4, ys: KY, z: KZ } };

// ═════ 標註點 ═════
Object.assign(anchors, {
  aChip: A("aChip", [AX, DIE_T, -4], 0, -170), aPaper: A("aPaper", [APX, 0.3, -3.6], 0, -120), aBpL: A("aBpL", [APX, 0.25, 0], 0, -140),
  tPaper: A("tPaper", [TPX, 0.3, -3.4], 0, -120), tBox: A("tBox", [T0 - 12, 3.2, 0], 0, -110), tConv: A("tConv", [(CX0 + CX1) / 2, 1.3, 0], 0, -140),
  tStage: A("tStage", [SCX, 0.6, -6], 0, -150), tCell0: A("tCell0", [CELLX[0][0], 0.85, ROWZ[0]], -60, -110), tCell1: A("tCell1", [CELLX[1][0], 0.85, ROWZ[1]], -60, -110),
  tCell2: A("tCell2", [CELLX[2][0], 0.85, ROWZ[2]], -60, -110), tCell3: A("tCell3", [CELLX[3][0], 1.25, ROWZ[3]], -60, -110),
  dChip: A("dChip", [D0, DIE_T, -8], 0, -150), dPlot: A("dPlot", [D0 - 4.85, TOP, -4.85], -60, -120), dHouse0: A("dHouse0", [D0 - 4.85, HB + 1.3, -4.85], -60, -120),
  dHouse6: A("dHouse6", [D0, HB + 1.3, 0], 0, -140), dHouse7: A("dHouse7", [D0 + 3.83, HB + 0.55, 0], 40, -120), dHouse13: A("dHouse13", [D0 + 4.85, HB + 1.3, 4.85], 60, -100),
  dRoad0: A("dRoad0", [D0 - 2.3, TOP, 4.0], -60, -110), dRoad2: A("dRoad2", [D0 + 5.0, TOP + 0.07, -2.3], 60, -120), dRoad4: A("dRoad4", [D0 - 2.7, TOP, -4.8], -60, -120),
  lEnds: A("lEnds", [L0 - 14, BTOP + 1.0, 0], -40, -120), lDst: A("lEnds", [L0 - 4, BTOP + 1.0, 0], 40, -140), lLong: A("lLong", [L0 - 9.8, BTOP, -6.5], 0, -120),
  lShort: A("lShort", [L0 - 9, BTOP, 0], 0, -120), lClk: A("lClk", [CK[0], 4.5, 2.7], 0, -110), lLate: A("lLate", [LMP[0], LMP[1] + 0.45, 2.73], 0, -90), lOnTime: A("lOnTime", [LMP[0], LMP[1] + 0.45, 2.74], 0, -90),
  lHot: A("lHot", [HC[0], 3.3, HC[1]], 0, -120), lCool: A("lCool", [HC[0], BTOP, HC[1] + LOOSE + 1.4], 0, 90), lBlk4: A("lBlk4", [HC[0], BTOP + 0.96, HC[1]], 0, -150),
  rSmall: A("rSmall", [SC[0], 0.5, SC[1] - 4.5], 0, -140), rBig: A("rBig", [BC[0], 0.5, BC[1] - 6.5], 0, -140), rMove0: A("rMove0", [SC[0] - 2.6, RTOP + 0.86, SC[1] - 2.6], -50, -110),
  rRoute1: A("rRoute1", [SC[0], RTOP, SC[1] + 2.4], 0, 100), rRoute3: A("rRoute3", [BC[0], RTOP, BC[1]], 0, -150), rRound0: A("rRound0", [RLX.rBarS[0], 0.52, 6.2], 0, 90), rRound2: A("rRound2", [RLX.rBarB[0], 0.52, 8.2], 0, 90),
  rBarB: A("rBarB", [BC[0], 0.52, 8.2], 0, 90),
  sSheet: A("sSheet", [S0 - 13, 0.05, -5], 0, -120), sX: A("sX", [S0 - 13, 0.74, -0.5], 0, -150), sPen: A("sPen", [S0 - 12.5, 0.45, 2.9], 0, 90),
  sWin: A("sWin", [S0 + 3, 11.4, WZ], 0, -100), sRoute: A("sRoute", [S0 + 2.5, 9.2, WZ + 0.3], 0, -110), sGear: A("sGear", [GP1[0], GP1[1] + 2.0, GP1[2]], 30, -100),
  eChip: A("eChip", [EC, DIE_T, -8], 0, -150), eCity: A("eCity", [EC, HB + 1.3, 0], 0, -150), eWire: A("eWire", [EC - 2.3, TOP, 5.0], -60, -110),
  eCheck: A("eCheck", [KX + 0.4, 11.6, KZ], 0, -100), eCheckOn: A("eCheckOn", [KX - 1.4, KL, KZ + 0.1], -90, 0),
});
const model = {
  name: "示意 IC 上游第 5 集 實體設計：晶片底板與藍圖文字稿、文字稿變標準小元件（轉換機、輸送帶、待擺放區）、都市式擺放與拉線、長線遲到與元件擠熱的取捨、小版圖與大版圖反覆調整、手繪打叉與設計軟體視窗、排好的電路圖與驗收打勾框",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 70, elev: 20, y: 11 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { AX, TX, DX, LX, RX, SX, EX, ...info },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
