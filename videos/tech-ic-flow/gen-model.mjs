// node videos/tech-ic-flow/gen-model.mjs → 寫 videos/tech-ic-flow/model.json（科技透明圈 IC 上游系列第 1 集「一顆晶片從想法到大量生產，要過哪幾關？」，2026/12/05）
// 共用積木（材質、BOX／PA／CHIP 等）照抄 tech-system-compare/gen-model.mjs（S-07）；以下站點全部新寫。1 單位≈10 cm。鏡頭一律從 +z 看 −z。
// 主視覺：一條由左往右延伸的「晶片之路」，路旁八座關卡站牌（①～⑧，牌上燈珠數＝關卡號），每過一關牌子亮起並蓋上打勾章。站別（x 相隔 60）：
//   A 起點（x 0）：手機主晶片、伺服器大晶片（含散熱蓋）、螢幕驅動晶片三顆走上同一條路（s1）
//   H 蓋房子（x 60）：需求便條→建築藍圖（尺寸線）→驗圖章→營造廠圍籬與塔吊；電腦螢幕與檔案送往遠方工廠（s2）
//   D 設計桌（x 120）：①規格書欄位填色 ②藍圖三分區＋程式文字 ③螢幕波形模擬（紅框錯處→綠框）（s3）
//   L 排電路（x 180）：④晶片版圖元件落位＋金屬線由短到長 ⑤驗收清單逐項打勾＋「全過」章（s4）
//   M 光罩（x 240）：⑥檔案交件→光罩一層一片疊成一套；印刷底片錯一筆整疊都錯；晶圓出現紅框錯處→箭頭繞回再跑一輪、時鐘與錢幣（s5）
//   B 點亮（x 300）：⑦測試板通電、示波器波形；放大鏡找問題、版本牌翻面 ⑧晶圓一片片出廠堆疊（s6）
//   C 公司（x 360）：設計服務括號罩住④～⑧路段；電路授權區塊拼進②藍圖站（s7）
//   R 回顧（x 420）：八關站牌全亮，①再亮一次（s8）
// 外觀擬真、無品牌、不畫任何人；3D 全程不放文字貼圖（文字只在 2D 卡與標籤）。隨機一律用 seeded rnd。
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

// ═════ 本片材質 ═════
Object.assign(palette, { noteC: "#FFE27A", bpDimC: "#BFD9FF", crossC: "#E5484D", fenceC: "#D9DEE6", craneC: "#F2B632", codeA: "#7FE3E8", codeB: "#FFD34D", codeC: "#9CC6FF" });
Object.assign(materials, {
  note: M("std", "noteC", { rough: 0.9, metal: 0 }), fence: M("std", "fenceC", { rough: 0.5, metal: 0.4, env: 0.4 }), crane: M("std", "craneC", { rough: 0.5, metal: 0.3, env: 0.4 }),
  codeA: glowM("codeA", 0.95, 0.8), codeB: glowM("codeB", 0.95, 0.8), codeC: glowM("codeC", 0.95, 0.8), cross: M("std", "crossC", { emissive: "crossC", ei: 0.7, rough: 0.5, metal: 0 }),
});
const info = {};
const XA = 0, XH = 60, XD = 120, XL = 180, XM = 240, XB = 300, XC = 360, XR = 420;
// 站別地板＋一段「晶片之路」（路面、虛線、白邊）＋後牆；虛線單獨一層（路亮起用）
const FL = (p, X, W = 18, WH = 26) => {
  const L = `${p}Bg`; LAY(L, [2 * W, 24, X, 10], true);
  BOX(`${p}Floor`, L, X - W, X + W, -0.06, 0, -10, 9, "floor");
  BOX(`${p}Road`, L, X - W, X + W, 0, 0.05, -3, 3, "road");
  BOX(`${p}Wall`, L, X - W, X + W, 0, WH, -10.4, -10, "panel");
  BOX(`${p}Skirt`, L, X - W, X + W, 0, 0.5, -10, -9.9, "band");
  PA(`${p}Edge`, L, "box", [2 * W, 0.012, 0.1], [[X, 0.056, -2.8], [X, 0.056, 2.8]], "ln");
  LAY(`${p}Rl`, [2 * W, 1, X, 0.1]);
  PA(`${p}Dash`, `${p}Rl`, "box", [1.4, 0.014, 0.16], Array.from({ length: Math.floor((2 * W) / 3) }, (_, i) => [R2(X - W + 1.5 + i * 3), 0.058, 0]), "ln");
  actions[`${p}RoadHi`] = { type: "pulse", _說明: "路面虛線亮起（同一條路）", parts: [`${p}Dash`], color: "bpC", glow: 1.0, freq: 0.01, halo: 0.2, steady: true };
};
// 關卡站牌：柱＋牌＋n 顆燈珠（牌號＝燈數，不印字）；亮起＝燈與下緣變綠，打勾章另一層（念到才出現）
const SIGN = (p, n, x, z = -8.8, y0 = 8.6) => {
  const L = `${p}S${n}`, K = `${p}K${n}`; LAY(L, [4.4, y0 + 3, x, (y0 + 3) / 2]); LAY(K, [2.4, 2.4, x, y0 + 1.2]);
  BOX(`${L}Foot`, L, x - 0.9, x + 0.9, 0, 0.3, z - 0.9, z + 0.9, "dark");
  BOX(`${L}Pole`, L, x - 0.14, x + 0.14, 0.3, y0, z - 0.14, z + 0.14, "steel");
  BOX(`${L}Pl`, L, x - 2.0, x + 2.0, y0, y0 + 2.3, z - 0.1, z + 0.1, "panel2");
  BOX(`${L}Rim`, L, x - 2.1, x + 2.1, y0 - 0.12, y0, z - 0.12, z + 0.12, "band");
  PA(`${L}La`, L, "sphere", [0.15], Array.from({ length: n }, (_, i) => [x + (i - (n - 1) / 2) * 0.44, y0 + 0.5, z + 0.14]), "lampOff");
  PA(`${L}Bar`, L, "box", [3.2, 0.12, 0.04], [[x, y0 + 1.3, z + 0.11], [x, y0 + 1.75, z + 0.11]], "seam");
  P({ id: `${K}A`, layer: K, shape: "box", size: [0.22, 0.95, 0.06], pos: [R2(x + 0.55), R2(y0 + 1.2), R2(z + 0.16)], rot: [0, 0, -42], mat: "tick" });
  P({ id: `${K}B`, layer: K, shape: "box", size: [0.22, 0.5, 0.06], pos: [R2(x - 0.1), R2(y0 + 0.95), R2(z + 0.16)], rot: [0, 0, 48], mat: "tick" });
  actions[`${p}Lit${n}`] = { type: "pulse", _說明: `關卡 ${n} 亮起（燈珠、下緣變綠，亮了留到片尾）`, parts: [`${L}La`, `${L}Rim`], color: "okC", glow: 1.1, freq: 0.01, halo: 0.5, steady: true };
  anchors[`${p}S${n}`] = A(L, [x, y0 + 2.3, z], 70, -110);
};

// ═════ 站 A：起點（x 0）═════
FL("a", XA, 21);
LAY("aPhone", [5, 1.6, XA - 8.6, 0.6]); LAY("aSrv", [9, 2, XA, 1.0]); LAY("aDisp", [10.4, 2.4, XA + 10.2, 0.5]);
CHIP("aPh", "aPhone", XA - 8.6, 0.08, 1.8, 4.6, 4.6, { t: 0.2, lid: 0.74, lt: 0.26, nb: 12, lmat: "die" });
BOX("aPhLz", "aPhone", XA - 8.6 - 0.8, XA - 8.6 + 0.8, 0.54, 0.556, 1.8 - 0.8, 1.8 + 0.8, "steel2");   // 雷射刻字區（空白）
CHIP("aSv", "aSrv", XA, 0.08, 0.4, 8.8, 8.8, { t: 0.26, lid: 0.9, lt: 0.85, nb: 16, lmat: "lid" });
PA("aSvScr", "aSrv", "cyl", [0.16, 0.06], [[-3.4, -3.4], [3.4, -3.4], [-3.4, 3.4], [3.4, 3.4]].map(([a, b]) => [XA + a, 1.22, 0.4 + b]), "steel");
PA("aSvGr", "aSrv", "box", [6.8, 0.02, 0.1], [-2.4, -1.2, 0, 1.2, 2.4].map((d) => [XA, 1.2, 0.4 + d]), "seam");
BOX("aSvLz", "aSrv", XA - 1.6, XA + 1.6, 1.2, 1.215, 0.4 - 1.0, 0.4 + 1.0, "steel2");
CHIP("aDp", "aDisp", XA + 10.2, 0.08, 0.4, 10.4, 2.2, { t: 0.16, lid: 0.9, lt: 0.18, nb: 6, lmat: "die" });
PA("aDpPad", "aDisp", "box", [0.3, 0.03, 0.12], Array.from({ length: 24 }, (_, i) => [XA + 10.2 - 4.6 + Math.floor(i / 2) * 0.84, 0.27, 0.4 + (i % 2 ? 1.04 : -1.04)]), "padAu");
LAY("aRow0", [18, 1, XA - 9, 0.3]); LAY("aRow1", [18, 1, XA + 9, 0.3]);
for (const k of [0, 1]) {
  const pts = Array.from({ length: 5 }, (_, i) => [XA - 10.8 + (k * 5 + i) * 2.4, 0.16, -6.4]);
  PA(`aRs${k}`, `aRow${k}`, "box", [1.9, 0.16, 1.9], pts, "sm");
  PA(`aRl${k}`, `aRow${k}`, "box", [1.3, 0.2, 1.3], pts.map(([a, b, c]) => [a, 0.34, c]), "die");
}
for (const [id, lid] of [["aPhHi", "aPhLid"], ["aSvHi", "aSvLid"], ["aDpHi", "aDpLid"]]) actions[id] = { type: "pulse", _說明: "念到哪顆晶片就亮哪顆（亮了留到幕尾）", parts: [lid], color: "bpC", glow: 1.1, freq: 0.01, halo: 0.5, steady: true };
Object.assign(anchors, { aPh: A("aPhone", [XA - 8.6, 0.7, 1.8], -60, -110), aSv: A("aSrv", [XA, 1.2, 0.4], 0, -120), aDp: A("aDisp", [XA + 10.2, 0.5, 0.4], 40, -110) });

// ═════ 站 H：蓋房子（x 60）═════
FL("h", XH, 21);
LAY("hDesk", [16, 5, XH - 8, 2.5]);
BOX("hDeskTop", "hDesk", XH - 15, XH - 1, 3.5, 3.8, -8, -3.5, "desk");
PA("hDeskLeg", "hDesk", "box", [0.35, 3.5, 0.35], [[XH - 14.5, 1.75, -7.6], [XH - 1.5, 1.75, -7.6], [XH - 14.5, 1.75, -3.9], [XH - 1.5, 1.75, -3.9]], "steel");
BOX("hDeskSh", "hDesk", XH - 15, XH - 1, 1.0, 1.15, -8, -3.5, "panel2");
// 需求便條（立在桌上的小板）
LAY("hNote", [2.8, 3, XH - 12.4, 6]);
BOX("hNoteBd", "hNote", XH - 13.8, XH - 11.0, 3.8, 6.6, -5.9, -5.8, "wood");
BOX("hNoteP", "hNote", XH - 13.5, XH - 11.3, 4.1, 6.3, -5.8, -5.74, "note");
PA("hNoteL", "hNote", "box", [1.6, 0.18, 0.02], [0, 1, 2, 3].map((i) => [XH - 12.4, 5.9 - i * 0.5, -5.72]), "ink");
// 建築藍圖（立在畫架上，念到才一層層畫出：外框→格局→尺寸線）
LAY("hEasel", [8, 6, XH - 7, 6.5]); LAY("hBp0", [7.4, 5.4, XH - 7, 6.9]); LAY("hBp1", [6.4, 4.4, XH - 7, 6.9]); LAY("hBp2", [7, 5, XH - 7, 6.9]);
const BPZ = -5.5, BPX = XH - 7;
PA("hEaslLeg", "hEasel", "box", [0.2, 3.4, 0.2], [[BPX - 3, 5.4, BPZ - 0.6], [BPX + 3, 5.4, BPZ - 0.6]], "woodD", { rot: [-14, 0, 0] });
BOX("hEaslLip", "hEasel", BPX - 3.8, BPX + 3.8, 3.8, 4.2, BPZ - 0.25, BPZ + 0.3, "woodD");
BOX("hBpSh", "hBp0", BPX - 3.7, BPX + 3.7, 4.2, 9.6, BPZ - 0.04, BPZ + 0.04, "bpPaper");
VOUT("hBpF", "hBp0", BPX - 3.3, BPX + 3.3, 4.6, 9.2, BPZ + 0.06, 0.07, "bpInk");
VOUT("hBpR0", "hBp1", BPX - 3.0, BPX - 0.2, 6.2, 8.9, BPZ + 0.06, 0.05, "bpInk");
VOUT("hBpR1", "hBp1", BPX - 0.2, BPX + 3.0, 7.2, 8.9, BPZ + 0.06, 0.05, "bpInk");
VOUT("hBpR2", "hBp1", BPX - 0.2, BPX + 3.0, 5.4, 7.2, BPZ + 0.06, 0.05, "bpInk");
PA("hBpDr", "hBp1", "box", [0.5, 0.05, 0.03], [[BPX - 1.6, 6.2, BPZ + 0.07], [BPX + 1.6, 7.2, BPZ + 0.07]], "bpInk");
BOX("hBpD0", "hBp2", BPX - 3.0, BPX + 3.0, 4.98, 5.02, BPZ + 0.06, BPZ + 0.09, "bpDash");
PA("hBpDt", "hBp2", "box", [0.04, 0.3, 0.03], [[BPX - 3.0, 5.0, BPZ + 0.07], [BPX + 3.0, 5.0, BPZ + 0.07]], "bpDash");
BOX("hBpD1", "hBp2", BPX + 3.3, BPX + 3.34, 5.4, 8.9, BPZ + 0.06, BPZ + 0.09, "bpDash");
// 驗圖章（水平壓向直立圖紙）與章痕
LAY("hStamp", [2, 2, BPX + 1.6, 5.6]); LAY("hOk", [2, 1, BPX + 1.6, 5.6]);
ZC("hStB", "hStamp", 0.72, BPZ + 0.1, BPZ + 0.4, BPX + 1.6, 5.7, "estop");
ZC("hStH", "hStamp", 0.3, BPZ + 0.4, BPZ + 1.9, BPX + 1.6, 5.7, "wood");
SPH("hStK", "hStamp", 0.46, BPX + 1.6, 5.7, BPZ + 2.0, "estop");
BOX("hOkB", "hOk", BPX + 0.7, BPX + 2.5, 5.3, 6.0, BPZ + 0.07, BPZ + 0.1, "estop");
BOX("hOkW", "hOk", BPX + 0.85, BPX + 2.35, 5.45, 5.85, BPZ + 0.1, BPZ + 0.12, "silk");
// 電腦螢幕（念到「電腦裡」藍圖疊進螢幕）與送走的檔案
LAY("hPc", [8, 6, BPX, 6.9]);
BOX("hPcBz", "hPc", BPX - 3.9, BPX + 3.9, 4.6, 9.6, BPZ - 0.15, BPZ + 0.25, "bezel");
BOX("hPcSc", "hPc", BPX - 3.6, BPX + 3.6, 4.9, 9.3, BPZ + 0.25, BPZ + 0.29, "bpPaper");
VOUT("hPcBp", "hPc", BPX - 3.0, BPX + 3.0, 5.4, 8.8, BPZ + 0.3, 0.06, "bpDash");
PA("hPcRm", "hPc", "box", [0.05, 2.4, 0.03], [[BPX - 0.4, 7.0, BPZ + 0.31], [BPX + 1.2, 7.0, BPZ + 0.31]], "bpDash");
BOX("hPcNk", "hPc", BPX - 0.4, BPX + 0.4, 3.8, 4.6, BPZ - 0.1, BPZ + 0.1, "steel");
BOX("hPcSt", "hPc", BPX - 1.6, BPX + 1.6, 3.8, 3.95, BPZ - 0.7, BPZ + 0.8, "steel");
BOX("hPcKb", "hPc", BPX - 2.4, BPX + 2.4, 3.8, 3.98, BPZ + 1.3, BPZ + 2.5, "dark");
LAY("hFile", [2, 1, BPX + 3, 0.5]);
BOX("hFlB", "hFile", BPX + 2.1, BPX + 3.9, 0.06, 0.34, 0.9, 2.2, "kraft");
BOX("hFlT", "hFile", BPX + 2.1, BPX + 2.9, 0.34, 0.4, 0.9, 1.1, "kraft");
BOX("hFlS", "hFile", BPX + 2.3, BPX + 3.7, 0.4, 0.42, 1.2, 1.9, "paper");
// 營造廠：地基、圍籬、樓體骨架（兩層樓板）、塔吊（吊臂可旋轉）
LAY("hSite", [16, 16, XH + 11, 8]); LAY("hFence", [16, 3, XH + 11, 1.3]); LAY("hFl2", [7, 1, XH + 8.5, 7.2]); LAY("hJib", [16, 4, XH + 10, 15]);
BOX("hSlab", "hSite", XH + 2, XH + 19, 0, 0.4, -9.2, -4.6, "conc");
PA("hCol", "hSite", "box", [0.5, 6.9, 0.5], [[XH + 5.2, 3.85, -8.6], [XH + 11.2, 3.85, -8.6], [XH + 5.2, 3.85, -5.4], [XH + 11.2, 3.85, -5.4]], "conc");
PA("hFl1", "hSite", "box", [6.9, 0.3, 3.9], [[XH + 8.2, 3.4, -7]], "conc");
PA("hRebar", "hSite", "cyl", [0.05, 2.2], [[XH + 5.2, 7.6, -8.6], [XH + 11.2, 7.6, -8.6], [XH + 5.2, 7.6, -5.4], [XH + 11.2, 7.6, -5.4]], "rust" in materials ? "rust" : "steel");
PA("hFl2P", "hFl2", "box", [6.9, 0.3, 3.9], [[XH + 8.2, 7.1, -7]], "conc");
PA("hFnP", "hFence", "box", [2.4, 2.2, 0.1], Array.from({ length: 8 }, (_, i) => [XH + 3.6 + i * 2.1, 1.3, -4.3]), "fence");
PA("hFnPo", "hFence", "box", [0.14, 2.6, 0.14], Array.from({ length: 9 }, (_, i) => [XH + 2.5 + i * 2.1, 1.3, -4.3]), "steel");
BOX("hFnTp", "hFence", XH + 2.4, XH + 19.4, 2.35, 2.55, -4.35, -4.25, "warnY");
BOX("hMast", "hSite", XH + 14.0, XH + 14.8, 0.4, 15.4, -7.4, -6.6, "crane");
PA("hMastX", "hSite", "box", [0.1, 1.3, 0.1], Array.from({ length: 10 }, (_, i) => [XH + 14.4, 1.2 + i * 1.5, -6.55]), "steel2", { rot: [0, 0, 35] });
BOX("hBase", "hSite", XH + 13.2, XH + 15.6, 0.4, 1.0, -8.2, -5.8, "conc");
const JB = (id, x0, x1, y0, y1, z0, z1, mat) => BOX(`hJb${id}`, "hJib", XH + x0, XH + x1, y0, y1, z0, z1, mat);
JB("Arm", 3.0, 18.2, 15.4, 15.9, -7.25, -6.75, "crane"); JB("Top", 13.8, 15.0, 15.9, 16.9, -7.3, -6.7, "crane");
JB("Cw", 16.8, 18.4, 14.5, 15.4, -7.5, -6.5, "conc"); JB("Cab", 14.9, 16.3, 14.6, 15.4, -7.7, -6.3, "window");
JB("Tr", 7.6, 8.6, 15.0, 15.4, -7.1, -6.9, "dark");
P({ id: "hJbCb", layer: "hJib", shape: "cyl", size: [0.05, 5.0], rot: V, pos: [XH + 8.1, 12.5, -7.0], mat: "steel" });
BOX("hJbHk", "hJib", XH + 7.8, XH + 8.4, 9.7, 10.2, -7.2, -6.8, "estop");
actions.hCrane = { type: "rotate", _說明: "塔吊吊臂繞塔身緩起緩停轉開（動工）", parts: parts.filter((q) => q.id.startsWith("hJb")).map((q) => q.id), axis: [0, 1, 0], angle: 34, hold: true,
  pivots: Object.fromEntries(parts.filter((q) => q.id.startsWith("hJb")).map((q) => [q.id, [XH + 14.4, 15.4, -7.0]])) };
actions.hBpHi = { type: "pulse", _說明: "螢幕裡的藍圖亮起", parts: ["hPcBpH", "hPcBpV", "hPcRm"], color: "bpC", glow: 1.0, freq: 0.01, halo: 0.4, steady: true };
Object.assign(anchors, { hBp: A("hBp0", [BPX, 9.6, BPZ], -30, -120), hSite: A("hSite", [XH + 9, 7.6, -7], 40, -110), hPc: A("hPc", [BPX, 9.6, BPZ + 0.2], -30, -110), hNote: A("hNote", [XH - 12.4, 6.6, -5.8], -50, -100) });

// ═════ 站 D：設計桌（x 120）═════
FL("d", XD, 22);
LAY("dDesk", [34, 5, XD, 2.5]);
BOX("dDeskTop", "dDesk", XD - 16, XD + 19, 3.5, 3.8, -8, -1, "desk");
PA("dDeskLeg", "dDesk", "box", [0.4, 3.5, 0.4], [[XD - 15.5, 1.75, -7.5], [XD + 18.5, 1.75, -7.5], [XD - 15.5, 1.75, -1.5], [XD + 18.5, 1.75, -1.5]], "steel");
BOX("dDeskSh", "dDesk", XD - 16, XD + 19, 1.0, 1.15, -8, -1, "panel2");
// ① 規格書：立著的表單（標題條、四列＝欄位名＋值；值格依序填色：速度、耗電、面積、成本，只畫格線不寫數字）
const SPX = XD - 9, SPZ = -4.5;
LAY("dSpec", [5.6, 6.6, SPX, 6.9]);
BOX("dSpBd", "dSpec", SPX - 2.8, SPX + 2.8, 3.8, 10.2, SPZ - 0.1, SPZ, "board");
BOX("dSpPp", "dSpec", SPX - 2.5, SPX + 2.5, 4.1, 9.9, SPZ, SPZ + 0.05, "paper");
BOX("dSpHd", "dSpec", SPX - 2.3, SPX + 2.3, 9.0, 9.5, SPZ + 0.05, SPZ + 0.08, "ink");
for (let i = 0; i < 4; i++) {
  const yc = 8.2 - i * 1.15; LAY(`dSp${i}`, [2.4, 0.9, SPX + 0.9, yc]);
  BOX(`dSpL${i}`, "dSpec", SPX - 2.3, SPX - 0.6, yc - 0.35, yc + 0.35, SPZ + 0.05, SPZ + 0.07, "panel2");
  BOX(`dSpF${i}`, `dSp${i}`, SPX - 0.3, SPX + 2.3, yc - 0.38, yc + 0.38, SPZ + 0.05, SPZ + 0.09, ["tape", "bp", "tick", "mark"][i]);
}
PA("dSpClip", "dSpec", "box", [1.4, 0.4, 0.12], [[SPX, 10.3, SPZ + 0.02]], "chrome");
PA("dSpFt", "dSpec", "box", [0.2, 1.9, 0.2], [[SPX - 2.2, 2.8, SPZ - 0.4], [SPX + 2.2, 2.8, SPZ - 0.4]], "steel");
// ② 畫藍圖：藍圖板三分區（運算／記憶／對外傳輸）＋右側程式視窗（文字一行行打出）
const RBX = XD - 1, RBZ = -4.5;
LAY("dRtl", [7.4, 6.4, RBX, 7]); LAY("dZ0", [3.6, 5, RBX - 1.8, 7]); LAY("dZ1", [3.6, 2.3, RBX + 1.8, 8.4]); LAY("dZ2", [3.6, 2.3, RBX + 1.8, 5.8]);
BOX("dRtBd", "dRtl", RBX - 3.7, RBX + 3.7, 3.9, 10.3, RBZ - 0.1, RBZ, "bpPaper");
VOUT("dRtF", "dRtl", RBX - 3.4, RBX + 3.4, 4.2, 10.0, RBZ + 0.02, 0.07, "bpInk");
PA("dRtFt", "dRtl", "box", [0.2, 2.4, 0.2], [[RBX - 2.6, 2.7, RBZ - 0.5], [RBX + 2.6, 2.7, RBZ - 0.5]], "steel");
BOX("dZ0B", "dZ0", RBX - 3.2, RBX - 0.1, 4.4, 9.8, RBZ + 0.02, RBZ + 0.05, "bpSoft");
BOX("dZ1B", "dZ1", RBX + 0.1, RBX + 3.2, 7.2, 9.8, RBZ + 0.02, RBZ + 0.05, "bpSoft");
BOX("dZ2B", "dZ2", RBX + 0.1, RBX + 3.2, 4.4, 7.0, RBZ + 0.02, RBZ + 0.05, "bpSoft");
VOUT("dZ0O", "dZ0", RBX - 3.2, RBX - 0.1, 4.4, 9.8, RBZ + 0.06, 0.05, "bpInk"); VOUT("dZ1O", "dZ1", RBX + 0.1, RBX + 3.2, 7.2, 9.8, RBZ + 0.06, 0.05, "bpInk"); VOUT("dZ2O", "dZ2", RBX + 0.1, RBX + 3.2, 4.4, 7.0, RBZ + 0.06, 0.05, "bpInk");
PA("dZ0G", "dZ0", "box", [0.7, 0.7, 0.04], Array.from({ length: 6 }, (_, i) => [RBX - 2.6 + (i % 3) * 1.0, 5.4 + Math.floor(i / 3) * 1.4, RBZ + 0.08]), "bpInk");
PA("dZ1G", "dZ1", "box", [0.5, 0.5, 0.04], Array.from({ length: 4 }, (_, i) => [RBX + 0.7 + i * 0.75, 8.5, RBZ + 0.08]), "bpInk");
PA("dZ2G", "dZ2", "box", [2.6, 0.12, 0.04], [5.4, 5.9, 6.4].map((y) => [RBX + 1.65, y, RBZ + 0.08]), "bpInk");
const CDX = XD + 6.2;
LAY("dCode", [5.6, 5, CDX, 6.8]);
BOX("dCdBz", "dCode", CDX - 2.9, CDX + 2.9, 4.2, 9.6, RBZ - 0.2, RBZ + 0.1, "bezel"); BOX("dCdSc", "dCode", CDX - 2.65, CDX + 2.65, 4.45, 9.35, RBZ + 0.1, RBZ + 0.14, "screenD");
BOX("dCdNk", "dCode", CDX - 0.35, CDX + 0.35, 3.8, 4.3, RBZ - 0.1, RBZ + 0.1, "steel"); BOX("dCdBs", "dCode", CDX - 1.4, CDX + 1.4, 3.8, 3.95, RBZ - 0.7, RBZ + 0.7, "steel");
const CODE = [[0.8, 2.2, "codeA"], [1.6, 1.6, "codeB"], [1.6, 2.4, "codeC"], [2.4, 1.2, "codeA"], [0.8, 2.6, "codeB"], [1.6, 1.8, "codeC"], [2.4, 2.0, "codeA"], [0.8, 1.4, "codeB"], [1.6, 2.2, "codeC"], [2.4, 1.6, "codeB"], [0.8, 2.0, "codeC"], [1.6, 1.0, "codeA"]];
for (let g = 0; g < 3; g++) { LAY(`dCd${g}`, [5, 1.6, CDX, 8.4 - g * 1.4]);
  CODE.slice(g * 4, g * 4 + 4).forEach(([ind, len, m], i) => BOX(`dCdL${g}${i}`, `dCd${g}`, CDX - 2.3 + ind * 0.4, CDX - 2.3 + ind * 0.4 + len, 8.9 - g * 1.5 - i * 0.34 - 0.07, 8.9 - g * 1.5 - i * 0.34 + 0.07, RBZ + 0.14, RBZ + 0.17, m)); }
// ③ 反覆檢查：模擬螢幕（兩條波形；紅框錯處→修正轉綠，循環兩次）
const SMX = XD + 14, SMZ = -4.5;
LAY("dSim", [6.6, 5.2, SMX, 6.8]);
BOX("dSmBz", "dSim", SMX - 3.3, SMX + 3.3, 4.2, 9.6, SMZ - 0.2, SMZ + 0.1, "bezel"); BOX("dSmSc", "dSim", SMX - 3.05, SMX + 3.05, 4.45, 9.35, SMZ + 0.1, SMZ + 0.14, "screenD");
BOX("dSmNk", "dSim", SMX - 0.35, SMX + 0.35, 3.8, 4.3, SMZ - 0.1, SMZ + 0.1, "steel"); BOX("dSmBs", "dSim", SMX - 1.4, SMX + 1.4, 3.8, 3.95, SMZ - 0.7, SMZ + 0.7, "steel");
PA("dSmGr", "dSim", "box", [5.6, 0.02, 0.01], [5.2, 6.4, 7.6, 8.8].map((y) => [SMX, y, SMZ + 0.145]), "seam");
// 因 PA 的 size 是統一值，水平段用固定長度（每段 0.9，剛好銜接）排出方波
const WV = (id, y0, hi, mat, n) => { const pts = [], vs = []; let x = SMX - 2.7, up = false; for (let i = 0; i < n; i++) { pts.push([x + 0.45, up ? y0 + hi : y0, SMZ + 0.17]); x += 0.9; vs.push([x, y0 + hi / 2, SMZ + 0.17]); up = !up; }
  PA(`${id}H`, "dSim", "box", [0.9, 0.1, 0.03], pts, mat); PA(`${id}V`, "dSim", "box", [0.1, hi, 0.03], vs.slice(0, n - 1), mat); };
WV("dWvA", 8.0, 0.8, "sigDot", 6); WV("dWvB", 6.2, 0.8, "sig2Dot", 6);
for (const [k, [bx, by]] of [[0, [SMX - 0.9, 8.4]], [1, [SMX + 1.35, 6.6]]]) {
  LAY(`dBad${k}`, [2, 1.6, bx, by]); LAY(`dOk${k}`, [2, 1.6, bx, by]);
  VOUT(`dBadF${k}`, `dBad${k}`, bx - 0.9, bx + 0.9, by - 0.6, by + 0.6, SMZ + 0.2, 0.07, "cross");
  BOX(`dBadS${k}`, `dBad${k}`, bx - 0.05, bx + 0.05, by - 0.4, by + 0.4, SMZ + 0.17, SMZ + 0.2, "cross");
  VOUT(`dOkF${k}`, `dOk${k}`, bx - 0.9, bx + 0.9, by - 0.6, by + 0.6, SMZ + 0.2, 0.07, "okGlow");
}
SIGN("d", 1, SPX, -8.8, 11.4); SIGN("d", 2, RBX, -8.8, 11.4); SIGN("d", 3, SMX, -8.8, 11.4);
Object.assign(anchors, { dSp: A("dSpec", [SPX, 10.3, SPZ], -40, -110), dRt: A("dRtl", [RBX, 10.3, RBZ], 0, -110), dSm: A("dSim", [SMX, 9.6, SMZ], 40, -110) });

// ═════ 站 L：排電路（x 180）═════
FL("l", XL, 22, 10);
const FPX = XL - 8, FPZ = -2.0;   // 晶片版圖（俯視、平放）
LAY("lDie", [11.4, 1, FPX, 0.4]); LAY("lMacro", [8, 1, FPX, 0.8]);
BOX("lDieB", "lDie", FPX - 5.7, FPX + 5.7, 0.05, 0.3, FPZ - 5.2, FPZ + 5.2, "sm");
BOX("lDieC", "lDie", FPX - 5.2, FPX + 5.2, 0.3, 0.45, FPZ - 4.7, FPZ + 4.7, "die2");
PA("lPad", "lDie", "box", [0.32, 0.04, 0.2], Array.from({ length: 20 }, (_, i) => [FPX - 4.6 + (i % 10) * 1.02, 0.32, FPZ + (i < 10 ? -5.05 : 5.05)]).concat(Array.from({ length: 16 }, (_, i) => [FPX + (i < 8 ? -5.5 : 5.5), 0.32, FPZ - 3.5 + (i % 8) * 1.0])), "padAu");
BOX("lMc0", "lMacro", FPX - 4.6, FPX - 0.4, 0.45, 0.85, FPZ + 0.6, FPZ + 4.2, "inter");
BOX("lMc1", "lMacro", FPX + 0.6, FPX + 4.6, 0.45, 0.85, FPZ + 0.6, FPZ + 4.2, "hbm");
PA("lMcG", "lMacro", "box", [3.8, 0.03, 0.08], [0, 1, 2].flatMap((i) => [[FPX - 2.5, 0.87, FPZ + 1.2 + i * 1.0], [FPX + 2.6, 0.87, FPZ + 1.2 + i * 1.0]]), "seam");
const CELLM = ["legoB", "legoT", "legoP", "legoY"];
for (let g = 0; g < 4; g++) { LAY(`lCell${g}`, [10, 1.8, FPX, 0.6]);
  const ps = []; for (let i = 0; i < 2; i++) for (let c = 0; c < 8; c++) ps.push([R2(FPX - 4.4 + c * 1.1 + (i % 2) * 0.1), 0.55, R2(FPZ - 4.3 + (g * 2 + i) * 0.55)]);
  PA(`lCellB${g}`, `lCell${g}`, "box", [0.9, 0.2, 0.42], ps, CELLM[g]); }
for (let g = 0; g < 3; g++) { LAY(`lWire${g}`, [10, 0.5, FPX, 0.6]);
  const n = [12, 8, 5][g], len = [0.8, 2.4, 5.0][g], vl = [0.6, 1.2, 2.2][g], ys = [0.52, 0.6, 0.68][g], mat = g === 2 ? "cuB" : "cu";
  const hz = Array.from({ length: n }, (_, i) => [R2(FPX - 4.6 + len / 2 + (((i * 37) % 7) / 7) * (9.2 - len)), ys, R2(FPZ - 3.95 + ((i * 3) % 8) * 0.55)]);
  PA(`lWh${g}`, `lWire${g}`, "box", [len, 0.06, 0.07], hz, mat);
  PA(`lWv${g}`, `lWire${g}`, "box", [0.07, 0.06, vl], hz.map(([x, y, z]) => [R2(x + len / 2), y + 0.04, R2(z - vl / 2)]), mat); }
// ⑤ 總驗收：驗收清單板（五項，逐項打勾）＋「全過」章
const CKX = XL + 8, CKZ = -4.5;
LAY("lList", [5.6, 7, CKX, 6.8]); LAY("lPass", [4.6, 1.8, CKX, 5.4]);
BOX("lLsBd", "lList", CKX - 2.8, CKX + 2.8, 3.4, 10.0, CKZ - 0.12, CKZ, "board"); BOX("lLsPp", "lList", CKX - 2.5, CKX + 2.5, 3.7, 9.6, CKZ, CKZ + 0.05, "paper");
PA("lLsCl", "lList", "box", [1.5, 0.45, 0.14], [[CKX, 10.0, CKZ + 0.02]], "chrome"); PA("lLsFt", "lList", "box", [0.2, 2.2, 0.2], [[CKX - 2.2, 2.3, CKZ - 0.4], [CKX + 2.2, 2.3, CKZ - 0.4]], "steel");
for (let i = 0; i < 5; i++) { const yc = 8.7 - i * 1.0; LAY(`lTk${i}`, [0.9, 0.9, CKX - 1.8, yc]);
  VOUT(`lBx${i}`, "lList", CKX - 2.2, CKX - 1.4, yc - 0.4, yc + 0.4, CKZ + 0.06, 0.06, "ink"); BOX(`lLn${i}`, "lList", CKX - 1.0, CKX + 2.0, yc - 0.07, yc + 0.07, CKZ + 0.05, CKZ + 0.08, "seam");
  P({ id: `lTkA${i}`, layer: `lTk${i}`, shape: "box", size: [0.12, 0.62, 0.05], pos: [R2(CKX - 1.65), R2(yc + 0.05), R2(CKZ + 0.1)], rot: [0, 0, -42], mat: "tick" });
  P({ id: `lTkB${i}`, layer: `lTk${i}`, shape: "box", size: [0.12, 0.34, 0.05], pos: [R2(CKX - 1.98), R2(yc - 0.12), R2(CKZ + 0.1)], rot: [0, 0, 48], mat: "tick" }); }
BOX("lPsB", "lPass", CKX - 2.3, CKX + 2.3, 4.5, 6.3, CKZ + 0.1, CKZ + 0.3, "okGlow");
P({ id: "lPsA", layer: "lPass", shape: "box", size: [0.3, 1.2, 0.08], pos: [R2(CKX + 0.4), 5.45, R2(CKZ + 0.34)], rot: [0, 0, -42], mat: "silk" });
P({ id: "lPsC", layer: "lPass", shape: "box", size: [0.3, 0.64, 0.08], pos: [R2(CKX - 0.4), 5.15, R2(CKZ + 0.34)], rot: [0, 0, 48], mat: "silk" });
SIGN("l", 4, FPX, -8.8, 3.6); SIGN("l", 5, CKX, -8.8, 11.6);
Object.assign(anchors, { lDie: A("lDie", [FPX, 0.8, FPZ - 4.5], -60, -110), lList: A("lList", [CKX, 10.0, CKZ], 40, -100) });

// ═════ 站 M：光罩（x 240）═════
FL("m", XM + 4, 30);
// 工廠窗口牆（檔案遞進去）、光罩疊成一套、印刷機＋底片＋紙疊、晶圓＋繞圈箭頭＋時鐘與錢幣
LAY("mFab", [11, 9, XM - 5.5, 4.5]); LAY("mFile", [2, 1, XM - 15, 0.5]);
BOX("mFbW", "mFab", XM - 11, XM, 0, 9, -5.6, -5.0, "tile");
BOX("mFbWin", "mFab", XM - 7, XM - 4, 2.4, 4.6, -5.0, -4.9, "glassDark");
VOUT("mFbFr", "mFab", XM - 7.2, XM - 3.8, 2.2, 4.8, -4.88, 0.14, "steel");
BOX("mFbSl", "mFab", XM - 7.4, XM - 3.6, 2.0, 2.2, -4.9, -3.9, "steel2");
BOX("mFbRf", "mFab", XM - 11.4, XM + 0.4, 9, 9.5, -5.9, -4.7, "roof");
PA("mFbVt", "mFab", "box", [1.2, 0.6, 1.2], [[XM - 8.5, 9.8, -5.3], [XM - 3, 9.8, -5.3]], "steel");
BOX("mFlA", "mFile", XM - 15.9, XM - 14.1, 0.06, 0.34, 0.6, 1.9, "kraft"); BOX("mFlB", "mFile", XM - 15.9, XM - 15.1, 0.34, 0.4, 0.6, 0.8, "kraft"); BOX("mFlC", "mFile", XM - 15.7, XM - 14.3, 0.4, 0.42, 0.9, 1.6, "paper");
const MKX = XM + 6;   // 光罩疊（5 片，一層一片）
LAY("mMaskBase", [6, 1, MKX, 0.6]);
BOX("mMkSt", "mMaskBase", MKX - 3.2, MKX + 3.2, 0, 0.4, -2.0, 2.4, "dark"); PA("mMkPg", "mMaskBase", "box", [0.2, 1.9, 0.2], [[MKX - 3, 1.3, -1.8], [MKX + 3, 1.3, -1.8], [MKX - 3, 1.3, 2.2], [MKX + 3, 1.3, 2.2]], "steel");
for (let k = 0; k < 5; k++) { const y = 0.9 + k * 0.7; LAY(`mMk${k}`, [5.4, 0.7, MKX, y + 0.3]);
  BOX(`mMkQ${k}`, `mMk${k}`, MKX - 2.6, MKX + 2.6, y, y + 0.22, -1.8, 2.2, "quartz");
  PA(`mMkC${k}`, `mMk${k}`, "box", [1.0, 0.04, 0.5], Array.from({ length: 6 }, (_, i) => [MKX - 1.3 + (i % 3) * 1.3 + (k % 2) * 0.2, y + 0.24, 0.0 + Math.floor(i / 3) * 1.4 - 0.4]), "chrome");
  PA(`mMkI${k}`, `mMk${k}`, "box", [1.4, 0.04, 0.3], [[MKX + 1.4, y + 0.24, 1.85]], "ink");
  OUTLINE(`mMkP${k}`, `mMk${k}`, MKX - 2.3, MKX + 2.3, -1.5, 1.9, y + 0.5, 0.06, "steel2"); }
// 印刷機（右）：底片→整疊紙都錯
const PRX = XM + 19;
LAY("mPress", [9, 5, PRX, 2.5]); LAY("mFilm", [4, 3, PRX - 3, 6.2]);
BOX("mPrB", "mPress", PRX - 4.5, PRX + 2.5, 0.4, 3.4, -2.6, 1.4, "dark"); BOX("mPrT", "mPress", PRX - 4.8, PRX + 2.8, 3.4, 3.7, -2.9, 1.7, "steel");
PA("mPrLg", "mPress", "box", [0.5, 0.4, 0.5], [[PRX - 4.2, 0.2, -2.3], [PRX + 2.2, 0.2, -2.3], [PRX - 4.2, 0.2, 1.1], [PRX + 2.2, 0.2, 1.1]], "rubber");
for (let i = 0; i < 3; i++) HXC(`mPrRl${i}`, "mPress", 0.55, PRX - 4.0, PRX + 2.0, 1.4 + i * 0.7, 1.45, "roller");
BOX("mPrSl", "mPress", PRX - 4.4, PRX - 3.2, 0.9, 1.0, 1.4, 4.2, "steel2");   // 進紙板
BOX("mPrOut", "mPress", PRX + 2.5, PRX + 6.2, 0.45, 0.55, -1.0, 1.8, "steel2");  // 出紙盤
BOX("mFlmB", "mFilm", PRX - 5.0, PRX - 1.0, 3.7, 7.1, 0.0, 0.05, "paper");
PA("mFlmL", "mFilm", "box", [0.8, 0.5, 0.02], [[PRX - 4.2, 6.3, 0.06], [PRX - 3.0, 6.3, 0.06], [PRX - 4.2, 5.1, 0.06], [PRX - 3.0, 5.1, 0.06], [PRX - 1.8, 5.7, 0.06]], "ink");
P({ id: "mFlmX", layer: "mFilm", shape: "box", size: [1.2, 0.12, 0.03], pos: [R2(PRX - 1.8), 4.3, 0.07], rot: [0, 0, 30], mat: "cross" });
P({ id: "mFlmY", layer: "mFilm", shape: "box", size: [1.2, 0.12, 0.03], pos: [R2(PRX - 1.8), 4.3, 0.07], rot: [0, 0, -30], mat: "cross" });
for (let i = 0; i < 8; i++) { LAY(`mPp${i}`, [3.2, 0.3, PRX + 4.4, 0.7 + i * 0.1]);
  BOX(`mPpS${i}`, `mPp${i}`, PRX + 2.9, PRX + 5.9, 0.55 + i * 0.1, 0.63 + i * 0.1, -0.8, 1.6, "paper");
  P({ id: `mPpA${i}`, layer: `mPp${i}`, shape: "box", size: [1.0, 0.02, 0.1], pos: [R2(PRX + 4.4), R2(0.65 + i * 0.1), 0.4], rot: [0, 30, 0], mat: "cross" });
  P({ id: `mPpB${i}`, layer: `mPp${i}`, shape: "box", size: [1.0, 0.02, 0.1], pos: [R2(PRX + 4.4), R2(0.65 + i * 0.1), 0.4], rot: [0, -30, 0], mat: "cross" }); }
actions.mPrRoll = { type: "rotate", _說明: "印刷機滾筒起轉加速、停轉減速", parts: [0, 1, 2].map((i) => `mPrRl${i}`), axis: [1, 0, 0], rps: -1.6, rampSpin: true, pivots: Object.fromEntries([0, 1, 2].map((i) => [`mPrRl${i}`, [PRX - 1.0, 1.4 + i * 0.7, 1.45]])) };
// 晶圓（紅框錯處）、換光罩繞回再跑一輪的圈、時鐘與錢幣
const WFX = XM - 4;
LAY("mWafer", [7, 1, WFX, 0.6]); LAY("mBug", [1.4, 0.4, WFX + 1.2, 0.8]); LAY("mLoop", [8, 1, WFX, 0.5]); LAY("mClock", [3, 3, WFX - 4.4, 3.8]); LAY("mCoin", [3, 3, WFX + 4.4, 3.8]);
VC("mWfD", "mWafer", 3.2, 0.1, 0.3, "si", { x: WFX, z: 0.4 }); VC("mWfG", "mWafer", 3.2, 0.3, 0.34, "die2", { x: WFX, z: 0.4 });
{ const dies = []; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) if (Math.hypot(i * 0.5, j * 0.5) < 2.8) dies.push([R2(WFX + i * 0.52), 0.36, R2(0.4 + j * 0.52)]);
  PA("mWfDie", "mWafer", "box", [0.44, 0.04, 0.44], dies, "inter"); }
BOX("mWfFl", "mWafer", WFX - 0.8, WFX + 0.8, 0.1, 0.3, 0.4 + 3.1, 0.4 + 3.3, "dark");
OUTLINE("mBgF", "mBug", WFX + 0.7, WFX + 1.7, -0.1, 0.9, 0.42, 0.09, "cross");
BOX("mBgD", "mBug", WFX + 1.05, WFX + 1.35, 0.36, 0.46, 0.3, 0.6, "cross");
P({ id: "mLpRing", layer: "mLoop", shape: "tube", size: [4.6, 4.3, 0.12], rot: V, pos: [WFX, 0.22, 0.4], mat: "steel2" });
SPH("mLpDot", "mLoop", 0.35, WFX + 4.45, 0.4, 0.4, "okGlow");
P({ id: "mLpHd", layer: "mLoop", shape: "box", size: [0.9, 0.12, 0.35], pos: [R2(WFX + 4.45), 0.4, R2(0.4 - 0.5)], rot: [0, 0, 0], mat: "okGlow" });
actions.mLoop = { type: "rotate", _說明: "箭頭繞回⑥再跑一輪：勻速繞圈", parts: ["mLpDot", "mLpHd"], axis: [0, 1, 0], rps: 0.5, rampSpin: true, pivots: { mLpDot: [WFX, 0.4, 0.4], mLpHd: [WFX, 0.4, 0.4] } };
ZC("mClkF", "mClock", 1.5, -0.1, 0.2, WFX - 4.4, 3.8, "dial"); ZC("mClkR", "mClock", 1.62, -0.14, 0.12, WFX - 4.4, 3.8, "chrome");
P({ id: "mClkH", layer: "mClock", shape: "box", size: [0.14, 0.9, 0.05], pos: [WFX - 4.4, 4.2, 0.24], mat: "ink" }); P({ id: "mClkM", layer: "mClock", shape: "box", size: [0.1, 1.2, 0.05], pos: [WFX - 4.4, 4.35, 0.28], mat: "cross" });
actions.mClk = { type: "rotate", _說明: "時鐘分針轉動", parts: ["mClkM"], axis: [0, 0, 1], rps: -0.35, rampSpin: true, pivots: { mClkM: [WFX - 4.4, 3.8, 0.28] } };
for (let i = 0; i < 3; i++) ZC(`mCn${i}`, "mCoin", 0.95, -0.1 - i * 0.18, 0.1 - i * 0.18, WFX + 4.4 + i * 0.15, 3.8 - i * 0.15, "gold");
ZC("mCnR", "mCoin", 0.62, 0.1, 0.14, WFX + 4.4, 3.8, "padAu");
SIGN("m", 6, MKX, -8.8, 9.0);
Object.assign(anchors, { mMask: A("mMk4", [MKX, 4.6, 0.2], 60, -100), mFilm: A("mFilm", [PRX - 3, 7.1, 0.0], -60, -100), mWafer: A("mWafer", [WFX, 0.6, -2.8], 0, -110) });

// ═════ 站 B：點亮・改版（x 300）═════
FL("b", XB, 32);
// 測試板（晶片插在座上、電源線、四顆指示燈）＋第一批晶片托盤
const TBX = XB - 8, TBZ = -2.2;
LAY("bBoard", [11, 3, TBX, 1.2]); LAY("bLeds", [3, 1, TBX + 3.6, 1.6]); LAY("bTray", [5, 1, TBX, 0.4]);
BOX("bBdP", "bBoard", TBX - 5.5, TBX + 5.5, 0.3, 0.8, TBZ - 3, TBZ + 3, "pcb");
PA("bBdF", "bBoard", "box", [0.5, 0.3, 0.5], [[TBX - 5.3, 0.15, TBZ - 2.8], [TBX + 5.3, 0.15, TBZ - 2.8], [TBX - 5.3, 0.15, TBZ + 2.8], [TBX + 5.3, 0.15, TBZ + 2.8]], "rubber");
BOX("bBdSk", "bBoard", TBX - 2.4, TBX + 0.8, 0.8, 1.3, TBZ - 1.6, TBZ + 1.6, "dark");
BOX("bBdCh", "bBoard", TBX - 2.0, TBX + 0.4, 1.3, 1.65, TBZ - 1.2, TBZ + 1.2, "die");
BOX("bBdLd", "bBoard", TBX - 2.4, TBX + 0.8, 1.65, 1.75, TBZ - 1.6, TBZ - 1.1, "steel");
PA("bBdCap", "bBoard", "cyl", [0.22, 0.6], Array.from({ length: 6 }, (_, i) => [TBX - 4.6 + i * 0.7, 1.1, TBZ + 2.2]), "cap");
PA("bBdRs", "bBoard", "box", [0.5, 0.15, 0.25], Array.from({ length: 8 }, (_, i) => [TBX - 4.8 + i * 0.6, 0.88, TBZ - 2.2]), "ceram");
BOX("bBdHd", "bBoard", TBX + 1.6, TBX + 5.0, 0.8, 1.5, TBZ - 2.4, TBZ - 1.6, "conn");
BOX("bBdUs", "bBoard", TBX + 4.3, TBX + 5.6, 0.8, 1.6, TBZ + 0.2, TBZ + 1.8, "chrome");
PA("bBdPw", "bBoard", "cyl", [0.12, 3.5], [[TBX + 6.9, 1.2, TBZ + 1.0]], "cable", { rot: HX });
PA("bBdLn", "bBoard", "box", [3.4, 0.03, 0.04], [0.5, 0.9, 1.3].map((d) => [TBX - 3.2, 0.82, TBZ - 0.9 + d]), "padAu");
for (let i = 0; i < 4; i++) BOX(`bLd${i}`, "bLeds", TBX + 2.6 + i * 0.7, TBX + 3.1 + i * 0.7, 0.8, 1.0, TBZ + 2.3, TBZ + 2.7, "lampOff");
actions.bPwr = { type: "pulse", _說明: "通電：指示燈亮", parts: [0, 1, 2, 3].map((i) => `bLd${i}`), color: "okC", glow: 1.1, freq: 0.01, halo: 0.5, steady: true };
actions.bChipHi = { type: "pulse", _說明: "晶片通電微亮", parts: ["bBdCh"], color: "bpC", glow: 0.8, freq: 0.012, halo: 0.3, steady: true };
BOX("bTrB", "bTray", TBX - 3, TBX + 3, 0.0, 0.3, 2.6, 5.0, "tray");
PA("bTrC", "bTray", "box", [1.4, 0.3, 1.4], [0, 1, 2].map((i) => [TBX - 1.8 + i * 1.8, 0.4, 3.8]), "die");
// 示波器（右）：波形在通電後出現
const OSX = XB + 4.5;
LAY("bScope", [7, 5, OSX, 2.8]); LAY("bWave", [5, 3, OSX, 3.4]);
BOX("bScBd", "bScope", OSX - 3.5, OSX + 3.5, 0.0, 5.0, -4.2, -0.6, "dark"); BOX("bScSc", "bScope", OSX - 3.0, OSX + 1.2, 1.4, 4.6, -0.6, -0.55, "screenD");
PA("bScKn", "bScope", "cyl", [0.3, 0.2], [[OSX + 2.2, 3.8, -0.5], [OSX + 2.2, 2.9, -0.5], [OSX + 2.2, 2.0, -0.5], [OSX + 2.9, 3.4, -0.5], [OSX + 2.9, 2.5, -0.5]], "steel2", { rot: [90, 0, 0] });
PA("bScGr", "bScope", "box", [4.0, 0.02, 0.01], [2.2, 3.0, 3.8].map((y) => [OSX - 0.9, y, -0.54]), "seam");
{ const hp = [], vp = []; let x = OSX - 2.7, up = false; for (let i = 0; i < 8; i++) { hp.push([x + 0.2, up ? 3.8 : 2.4, -0.52]); x += 0.4; vp.push([x, 3.1, -0.52]); up = !up; }
  PA("bWvH", "bWave", "box", [0.4, 0.1, 0.03], hp, "sig2Dot"); PA("bWvV", "bWave", "box", [0.1, 1.4, 0.03], vp.slice(0, 7), "sig2Dot"); }
// 放大鏡（找問題）＋問題記號，版本牌（A0→A1 翻牌）
LAY("bLens", [4, 3, TBX - 7, 3]); LAY("bBug", [1, 1, TBX - 1.5, 1.8]); LAY("bVer", [3, 3, XB - 0.4, 3]);
P({ id: "bLnR", layer: "bLens", shape: "tube", size: [1.5, 1.28, 0.16], pos: [TBX - 8.5, 4.6, TBZ + 2.4], mat: "chrome" });
P({ id: "bLnG", layer: "bLens", shape: "cyl", size: [1.3, 0.04], pos: [TBX - 8.5, 4.6, TBZ + 2.4], mat: "pet" });
P({ id: "bLnH", layer: "bLens", shape: "box", size: [0.3, 2.4, 0.3], pos: [TBX - 9.8, 3.3, TBZ + 2.4], rot: [0, 0, -38], mat: "wood" });
SPH("bBgD", "bBug", 0.32, TBX - 1.5, 1.95, TBZ + 1.35, "lampR");
actions.bBugHi = { type: "pulse", _說明: "找到問題：紅點閃亮", parts: ["bBgD"], color: "lampR", glow: 1.4, freq: 0.012, halo: 0.8, steady: true };
const VRX = XB - 0.4;
BOX("bVrPl", "bVer", VRX - 0.9, VRX - 0.7, 0, 2.6, -1.0, -0.8, "steel"); BOX("bVrPr", "bVer", VRX + 0.7, VRX + 0.9, 0, 2.6, -1.0, -0.8, "steel");
P({ id: "bVrC", layer: "bVer", shape: "box", size: [1.8, 1.4, 0.1], pos: [VRX, 3.0, -0.9], mat: "silk" });
P({ id: "bVrF", layer: "bVer", shape: "box", size: [0.2, 0.9, 0.04], pos: [VRX, 3.0, -0.82], mat: "ink" });
P({ id: "bVrB1", layer: "bVer", shape: "box", size: [0.2, 0.9, 0.04], pos: [VRX - 0.3, 3.0, -0.98], mat: "cross" }); P({ id: "bVrB2", layer: "bVer", shape: "box", size: [0.2, 0.9, 0.04], pos: [VRX + 0.3, 3.0, -0.98], mat: "cross" });
{ const ids = ["bVrC", "bVrF", "bVrB1", "bVrB2"]; actions.bFlip = { type: "rotate", _說明: "版本牌繞中軸翻面（A0→A1），緩起緩停", parts: ids, axis: [0, 1, 0], angle: 180, hold: true, pivots: Object.fromEntries(ids.map((id) => [id, [VRX, 3.0, -0.9]])) }; }
// ⑧ 晶圓一片片出廠堆疊（六片）
const WSX = XB + 15;
LAY("bPallet", [6, 1, WSX, 0.4]);
BOX("bPlB", "bPallet", WSX - 3.4, WSX + 3.4, 0, 0.5, -2.8, 2.8, "pallet");
for (let k = 0; k < 6; k++) { const y = 0.5 + k * 0.4; LAY(`bW${k}`, [6, 0.5, WSX, y + 0.2]);
  VC(`bWd${k}`, `bW${k}`, 2.7, y, y + 0.14, "si", { x: WSX, z: 0 }); VC(`bWg${k}`, `bW${k}`, 2.7, y + 0.14, y + 0.18, "die2", { x: WSX, z: 0 }); }
{ const dies = []; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) if (Math.hypot(i * 0.5, j * 0.5) < 2.3) dies.push([R2(WSX + i * 0.52), 0, R2(j * 0.52)]);
  for (let k = 0; k < 6; k++) PA(`bWdie${k}`, `bW${k}`, "box", [0.44, 0.04, 0.44], dies.map(([a, , c]) => [a, 0.5 + k * 0.4 + 0.2, c]), "inter"); }
SIGN("b", 7, TBX, -8.8, 8.0); SIGN("b", 8, WSX, -8.8, 8.0);
Object.assign(anchors, { bBoard: A("bBoard", [TBX - 1, 1.8, TBZ], -60, -110), bBug: A("bBug", [TBX - 1.5, 2.2, TBZ + 1.3], -90, -80), bVer: A("bVer", [VRX, 3.8, -0.9], 0, -100), bWaf: A("bW5", [WSX, 2.7, 0], 50, -100), bScope: A("bScope", [OSX, 5.0, -2], 0, -100) });

// ═════ 站 C：公司（x 360）═════
FL("c", XC, 26);
// 路旁④～⑧五塊站牌（燈已亮、打勾）＋「設計服務」括號罩住這一段、②藍圖站（力旺的電路區塊拼進來）
const CSX = [0, 1, 2, 3, 4].map((i) => XC - 4 + i * 4.9);
for (let i = 0; i < 5; i++) SIGN("c", 4 + i, CSX[i], -8.8, 5.6);
LAY("cBrace", [28, 6, XC + 6, 13]);
BOX("cBrB", "cBrace", XC - 7.2, XC + 18.2, 12.6, 13.0, -2.2, -1.8, "steel2");
BOX("cBrL", "cBrace", XC - 7.2, XC - 6.8, 5.2, 12.6, -2.2, -1.8, "steel2"); BOX("cBrR", "cBrace", XC + 17.8, XC + 18.2, 5.2, 12.6, -2.2, -1.8, "steel2");
BOX("cBrSg", "cBrace", XC + 3.0, XC + 8.0, 13.0, 14.8, -2.2, -1.8, "frp");
PA("cBrBar", "cBrace", "box", [3.6, 0.14, 0.04], [[XC + 5.5, 14.2, -1.77], [XC + 5.5, 13.6, -1.77]], "silk");
LAY("cBp", [8.6, 6.4, XC - 15, 6.6]); LAY("cIpSign", [5.6, 2.4, XC - 15, 12.4]); LAY("cArrow", [1.6, 3, XC - 15, 10.4]);
const CBX = XC - 15, CBZ = -4.5;
BOX("cBpBd", "cBp", CBX - 4.3, CBX + 4.3, 3.8, 9.8, CBZ - 0.1, CBZ, "bpPaper"); VOUT("cBpF", "cBp", CBX - 4.0, CBX + 4.0, 4.1, 9.5, CBZ + 0.03, 0.07, "bpInk");
PA("cBpFt", "cBp", "box", [0.2, 2.2, 0.2], [[CBX - 3.4, 2.7, CBZ - 0.5], [CBX + 3.4, 2.7, CBZ - 0.5]], "steel");
for (let i = 0; i < 3; i++) VDASH(`cBpSl${i}`, "cBp", CBX - 3.6 + i * 2.5, CBX - 1.4 + i * 2.5, 4.5, 6.4, CBZ + 0.06, 0.05, 0.3, 0.2, "bpDash");
VOUT("cBpTop", "cBp", CBX - 3.6, CBX + 3.6, 7.0, 9.1, CBZ + 0.06, 0.05, "bpInk");
for (let i = 0; i < 3; i++) { LAY(`cBk${i}`, [2.2, 2, CBX - 2.5 + i * 2.5, 5.5]);
  BLOCK(`cBkB${i}`, `cBk${i}`, CBX - 2.5 + i * 2.5, 4.55, CBZ + 0.7, 2.0, 1.0, 1.5, ["legoB", "legoT", "legoP"][i]); }
BOX("cIpS", "cIpSign", CBX - 2.8, CBX + 2.8, 11.4, 13.4, CBZ - 0.1, CBZ + 0.1, "frp"); PA("cIpBar", "cIpSign", "box", [4.2, 0.14, 0.04], [[CBX, 12.7, CBZ + 0.11], [CBX, 12.1, CBZ + 0.11]], "silk");
PA("cIpPl", "cIpSign", "box", [0.14, 2.6, 0.14], [[CBX - 2.0, 10.1, CBZ - 0.1], [CBX + 2.0, 10.1, CBZ - 0.1]], "steel");
BOX("cArS", "cArrow", CBX - 0.14, CBX + 0.14, 9.2, 11.0, CBZ + 0.2, CBZ + 0.4, "mark");
P({ id: "cArH", layer: "cArrow", shape: "box", size: [0.8, 0.8, 0.2], pos: [CBX, 9.0, CBZ + 0.3], rot: [0, 0, 45], mat: "mark" });
actions.cBrHi = { type: "pulse", _說明: "設計服務括號亮起", parts: ["cBrSg"], color: "bpC", glow: 0.9, freq: 0.01, halo: 0.4, steady: true };
actions.cIpHi = { type: "pulse", _說明: "電路授權招牌亮起", parts: ["cIpS"], color: "bpC", glow: 0.9, freq: 0.01, halo: 0.4, steady: true };
SIGN("c", 2, CBX - 7.4, -8.8, 5.6);
Object.assign(anchors, { cBrace: A("cBrace", [XC + 5.5, 14.8, -2], 0, -100), cIp: A("cIpSign", [CBX, 13.4, CBZ], 0, -100), cBp: A("cBp", [CBX, 9.8, CBZ], 70, -90) });

// ═════ 站 R：回顧（x 420）═════
FL("r", XR, 22);
// 八座站牌排成兩列（①～④ 後排高、⑤～⑧ 前排低），每座牌上方放一個小道具（規格書、藍圖、波形螢幕、版圖、驗收清單、光罩、測試板、晶圓）
const RPROP = (n, x, y, z) => {
  const L = `rS${n}`, id = `rP${n}`;
  if (n === 1) { BOX(`${id}a`, L, x - 0.9, x + 0.9, y, y + 2.2, z - 0.05, z + 0.05, "paper"); PA(`${id}b`, L, "box", [1.4, 0.12, 0.04], [0, 1, 2].map((i) => [x, y + 0.5 + i * 0.55, z + 0.07]), "ink"); BOX(`${id}c`, L, x - 0.7, x + 0.7, y + 1.85, y + 2.0, z + 0.05, z + 0.09, "tape"); }
  if (n === 2) { BOX(`${id}a`, L, x - 1.2, x + 1.2, y, y + 1.9, z - 0.05, z + 0.05, "bpPaper"); VOUT(`${id}b`, L, x - 1.0, x + 1.0, y + 0.15, y + 1.75, z + 0.06, 0.05, "bpInk"); }
  if (n === 3) { BOX(`${id}a`, L, x - 0.4, x + 0.4, y, y + 0.4, z - 0.2, z + 0.2, "steel"); BOX(`${id}b`, L, x - 1.2, x + 1.2, y + 0.4, y + 1.9, z - 0.1, z + 0.1, "bezel"); BOX(`${id}c`, L, x - 1.05, x + 1.05, y + 0.55, y + 1.75, z + 0.1, z + 0.13, "screenD"); PA(`${id}d`, L, "box", [0.4, 0.07, 0.03], [[x - 0.6, y + 1.3, z + 0.15], [x - 0.2, y + 0.8, z + 0.15], [x + 0.2, y + 1.3, z + 0.15], [x + 0.6, y + 0.8, z + 0.15]], "sigDot"); }
  if (n === 4) { BOX(`${id}a`, L, x - 1.1, x + 1.1, y, y + 2.1, z - 0.05, z + 0.05, "sm"); PA(`${id}b`, L, "box", [0.5, 0.5, 0.04], Array.from({ length: 9 }, (_, i) => [x - 0.65 + (i % 3) * 0.65, y + 0.5 + Math.floor(i / 3) * 0.55, z + 0.07]), "legoB"); PA(`${id}c`, L, "box", [0.5, 0.5, 0.04], [[x + 0.0, y + 1.05, z + 0.07], [x + 0.65, y + 1.6, z + 0.07]], "legoY"); }
  if (n === 5) { BOX(`${id}a`, L, x - 0.9, x + 0.9, y, y + 2.2, z - 0.06, z, "board"); BOX(`${id}b`, L, x - 0.75, x + 0.75, y + 0.15, y + 1.95, z, z + 0.04, "paper"); PA(`${id}c`, L, "box", [0.2, 0.2, 0.04], [0, 1, 2].map((i) => [x - 0.45, y + 1.5 - i * 0.55, z + 0.06]), "tick"); PA(`${id}d`, L, "box", [0.8, 0.08, 0.03], [0, 1, 2].map((i) => [x + 0.2, y + 1.5 - i * 0.55, z + 0.06]), "seam"); }
  if (n === 6) { BOX(`${id}a`, L, x - 1.1, x + 1.1, y + 0.1, y + 2.1, z - 0.06, z + 0.06, "quartz"); PA(`${id}b`, L, "box", [0.6, 0.5, 0.03], [[x - 0.4, y + 1.4, z + 0.08], [x + 0.4, y + 1.4, z + 0.08], [x - 0.4, y + 0.7, z + 0.08], [x + 0.4, y + 0.7, z + 0.08]], "chrome"); }
  if (n === 7) { BOX(`${id}a`, L, x - 1.3, x + 1.3, y, y + 0.2, z - 0.8, z + 0.8, "pcb"); BOX(`${id}b`, L, x - 0.4, x + 0.4, y + 0.2, y + 0.5, z - 0.4, z + 0.4, "die"); PA(`${id}c`, L, "box", [0.2, 0.1, 0.2], [0, 1, 2].map((i) => [x + 0.5 + i * 0.28, y + 0.25, z + 0.55]), "lampG"); }
  if (n === 8) { ZC(`${id}a`, L, 1.1, z - 0.05, z + 0.05, x, y + 1.2, "si"); PA(`${id}b`, L, "box", [0.3, 0.3, 0.03], Array.from({ length: 16 }, (_, i) => [x - 0.6 + (i % 4) * 0.4, y + 0.6 + Math.floor(i / 4) * 0.4, z + 0.07]), "inter"); }
};
for (let i = 0; i < 8; i++) { const row = Math.floor(i / 4), col = i % 4, x = XR - 9.3 + col * 6.2, z = row ? 3.6 : -8.8, y0 = row ? 2.4 : 8.6;
  SIGN("r", i + 1, x, z, y0); RPROP(i + 1, x, y0 + 2.35, z); }
actions.rS1Hi = { type: "pulse", _說明: "念到「規格書」①再亮一次（琥珀色）", parts: ["rS1La", "rS1Rim", "rS1Pl"], color: "lampY", glow: 1.4, freq: 0.01, halo: 0.8, steady: true };

// ═════ 站 H 動作＋輸出 ═════
const model = {
  name: "示意 IC 流程：晶片之路八關（起點三顆晶片、蓋房子工地、設計桌、版圖與驗收清單、光罩與印刷底片、點亮測試與晶圓出廠、設計服務與電路授權招牌、八關回顧）",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 70, elev: 20, y: 11 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { XA, XH, XD, XL, XM, XB, XC, XR, FPX, CKX, MKX, PRX, WFX, TBX, WSX, OSX, CBX, SPX, RBX, SMX, BPX, ...info },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作`);
