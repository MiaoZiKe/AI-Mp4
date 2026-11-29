// node videos/tech-finaltest/gen-model.mjs → 寫 videos/tech-finaltest/model.json
// 2026/11/29 tech-finaltest（3-15 最終測試＋老化測試：出貨前最後一關）。構造與物理照 physics-spec.md，模組與爆炸步驟對照 visual-spec.md。
// 單位：示意（1＝約 1 cm 級的機台示意比例；地圖另有示意比例），地板頂面 y＝0，x 向右、z 向觀眾。站點：
//   A 測試站＝分選機（進料托盤、取放頭、測試座、分級托盤、紅色不良品盒）＋後方測試機（x 0）｜B 老化爐（爐門、六層老化板、加熱管、風扇；x 40）
//   C 老化插座放大（電路板、彈簧針、插座本體、BGA 晶片、壓蓋；爆炸分解；x 75）｜T 台灣地圖＋京元電子（新竹市）、欣銓（湖口）、矽格（竹東）（x 110）
//   G AI 晶片測試座（大顆封裝＋HBM、主動溫控頭、冷卻管；x 145）｜E 出貨（托盤疊、捲帶、防潮袋、紙箱、貨車；x 175）
//   外形依一般分選機、老化爐、老化插座（示意，非特定廠牌／型號）；不標溫度以外的數字（溫度依 JESD22-A108）。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const ROOT = path.join(HERE, "..", "..");

const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const pol = (aDeg, r) => [R2(r * Math.cos(aDeg * D2R)), R2(r * Math.sin(aDeg * D2R))]; // (x, z)
let seed = 20261315;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const palette = {
  floorC: "#C9D2DE", panel: "#F3F5F8", panel2: "#E2E8F0", seam: "#8E9BB0", band: "#24324C", steel: "#7D8CA6", steel2: "#A9B5C7", dark: "#3E4A60", black: "#23262D",
  glassC: "#BFD3F2", lampY: "#F2B632", lampG: "#2FBF71", lampR: "#E5484D", screen: "#5B8DEF", rubber: "#2B2F36", gold: "#D4A83C", estop: "#D93A2B", warnY: "#F2B632",
  pcbC: "#1F6B45", pcbD: "#164F33", maskC: "#2A8558", capC: "#C8A26A", resC: "#2B2B2B", icC: "#30343B", connC: "#F1F1EC", labelC: "#FFFFFF",
  ceramC: "#F4F1E8", gpC: "#4A5468", needleC: "#C9CED8", tipC: "#E9EDF3", waferC: "#3C4E7A", waferE: "#6F84B8", dieLine: "#9FB0D6", padAl: "#B8BEC9",
  okC: "#2FBF71", badC: "#E5484D", laserC: "#38E07B", heightY: "#F2B632",
  depC: "#8A6A3E", grit: "#6E7480", sheetC: "#5E6573", seaC: "#CFE3F2", landC: "#9CCB8A", landT: "#7DB46B", gridC: "#A9C4DC", routeC: "#E8613C",
  cleanW: "#F7F8FA", winC: "#7FA6D9", roofFF: "#2F7FE0", roofMPI: "#E8613C", roofCH: "#14A38B", tankC: "#D9DEE6", pinR: "#E8613C", pinB: "#F2B632",
  tapeC: "#4F8FE0", frameC: "#B7C0CE", bladeC: "#D9DEE6", coolC: "#9FD3F5", markC: "#E8613C", edgeC: "#F4FAFF",
};
const M = (kind, color, o = {}) => ({ kind, color, ...o });
const glowM = (c, op, ei = 1) => M("std", c, { emissive: c, ei, opacity: op, rough: 1, metal: 0 });
const materials = {
  floor: M("std", "floorC", { rough: 0.7, metal: 0.3, tex: "brushed", texScale: 3 }),
  panel: M("std", "panel", { rough: 0.55, metal: 0.05, env: 0.25 }), panel2: M("std", "panel2", { rough: 0.6, metal: 0.05, env: 0.2 }),
  seam: M("std", "seam", { rough: 0.6, metal: 0.3 }), band: M("std", "band", { rough: 0.4, metal: 0.3, env: 0.4 }),
  steel: M("std", "steel", { rough: 0.35, metal: 0.85, env: 0.5 }), steel2: M("std", "steel2", { rough: 0.3, metal: 0.8, env: 0.6, tex: "brushed", texScale: 2 }),
  dark: M("std", "dark", { rough: 0.5, metal: 0.4, env: 0.3 }), black: M("std", "black", { rough: 0.45, metal: 0.5, env: 0.35 }), rubber: M("std", "rubber", { rough: 0.9, metal: 0 }),
  gold: M("std", "gold", { rough: 0.28, metal: 0.9, env: 0.9 }),
  window: M("phys", "glassC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.3, env: 0.6 }),
  lampY: M("std", "lampY", { emissive: "lampY", ei: 0.4, rough: 0.4, metal: 0 }), lampG: M("std", "lampG", { emissive: "lampG", ei: 0.45, rough: 0.4, metal: 0 }),
  lampR: M("std", "lampR", { emissive: "lampR", ei: 0.35, rough: 0.4, metal: 0 }), estop: M("std", "estop", { rough: 0.4, metal: 0, emissive: "estop", ei: 0.15 }),
  screen: M("std", "screen", { emissive: "screen", ei: 0.5, rough: 0.3, metal: 0 }), warnY: M("std", "warnY", { rough: 0.5, metal: 0, emissive: "warnY", ei: 0.2 }),
  pcb: M("std", "pcbC", { rough: 0.8, metal: 0, env: 0.08 }) /* 防焊綠漆：霧面，翻面正對鏡頭時不反白 */, pcbD: M("std", "pcbD", { rough: 0.5, metal: 0.05 }), mask: M("std", "maskC", { rough: 0.35, metal: 0.05, env: 0.4 }),
  cap: M("std", "capC", { rough: 0.5, metal: 0.1 }), res: M("std", "resC", { rough: 0.5, metal: 0.1 }), ic: M("std", "icC", { rough: 0.35, metal: 0.2, env: 0.3 }),
  conn: M("std", "connC", { rough: 0.6, metal: 0 }), label: M("std", "labelC", { rough: 0.7, metal: 0 }),
  ceram: M("std", "ceramC", { rough: 0.5, metal: 0, env: 0.3 }), gp: M("std", "gpC", { rough: 0.4, metal: 0.2, env: 0.4 }),
  needle: M("std", "needleC", { rough: 0.18, metal: 0.95, env: 1.1 }), tip: M("std", "tipC", { rough: 0.1, metal: 0.95, env: 1.2, emissive: "tipC", ei: 0.15 }),
  wafer: M("std", "waferC", { rough: 0.15, metal: 0.6, env: 1.0 }), waferE: M("std", "waferE", { rough: 0.2, metal: 0.6, env: 0.9 }), dieLine: M("std", "dieLine", { rough: 0.4, metal: 0.3, emissive: "dieLine", ei: 0.15 }),
  padAl: M("std", "padAl", { rough: 0.3, metal: 0.85, env: 0.7 }),
  ok: glowM("okC", 0.95, 0.7), bad: glowM("badC", 0.95, 0.7), laser: glowM("laserC", 0.85, 1.2), heightY: glowM("heightY", 0.95, 0.6),
  dep: M("std", "depC", { rough: 0.95, metal: 0 }), grit: M("std", "grit", { rough: 1, metal: 0.1 }), sheet: M("std", "sheetC", { rough: 0.95, metal: 0.05 }),
  sea: M("std", "seaC", { rough: 0.6, metal: 0 }), land: M("std", "landC", { rough: 0.8, metal: 0 }), landT: M("std", "landT", { rough: 0.8, metal: 0 }), grid: M("std", "gridC", { rough: 0.8, metal: 0 }),
  route: glowM("routeC", 0.95, 0.5),
  clean: M("std", "cleanW", { rough: 0.5, metal: 0.05, env: 0.3 }), win: M("std", "winC", { rough: 0.1, metal: 0.3, env: 0.9, emissive: "winC", ei: 0.12 }),
  roofFF: M("std", "roofFF", { rough: 0.5, metal: 0.1 }), roofMPI: M("std", "roofMPI", { rough: 0.5, metal: 0.1 }), roofCH: M("std", "roofCH", { rough: 0.5, metal: 0.1 }),
  tank: M("std", "tankC", { rough: 0.3, metal: 0.7, env: 0.7 }), pinR: glowM("pinR", 0.95, 0.6), pinB: glowM("pinB", 0.8, 0.8),
  tape: M("phys", "tapeC", { rough: 0.25, metal: 0, clearcoat: 0.8, opacity: 0.75, env: 0.6 }), frame: M("std", "frameC", { rough: 0.25, metal: 0.9, env: 0.8, tex: "brushed", texScale: 1.5 }),
  blade: M("std", "bladeC", { rough: 0.2, metal: 0.95, env: 1.1 }), cool: glowM("coolC", 0.85, 0.5), mark: M("std", "markC", { rough: 0.5, metal: 0, emissive: "markC", ei: 0.25 }), edge: glowM("edgeC", 0.95, 0.5),
};
const parts = [], layers = [], anchors = {}, actions = {};
const P = (o) => { parts.push(o); return o; };
const LAY = (id, outline, bg) => layers.push({ id, z: 0, k: 0, outline, ...(bg ? { bg: true } : {}) });
const V = [90, 0, 0], HX = [0, 90, 0];
const BOX = (id, layer, x0, x1, y0, y1, z0, z1, mat, o = {}) => P({ id, layer, shape: "box", size: [R2(x1 - x0), R2(y1 - y0), R2(z1 - z0)], pos: [R2((x0 + x1) / 2), R2((y0 + y1) / 2), R2((z0 + z1) / 2)], mat, ...o });
const VC = (id, layer, R, y0, y1, mat, o = {}) => { const { x = 0, z = 0, ...r } = o; return P({ id, layer, shape: "cyl", size: [R, R2(y1 - y0)], rot: V, pos: [x, R2((y0 + y1) / 2), z], mat, ...r }); };
const VT = (id, layer, Ro, Ri, y0, y1, mat, o = {}) => { const { x = 0, z = 0, ...r } = o; return P({ id, layer, shape: "tube", size: [Ro, Ri, R2(y1 - y0)], rot: V, pos: [x, R2((y0 + y1) / 2), z], mat, ...r }); };
const SPH = (id, layer, r, x, y, z, mat, o = {}) => P({ id, layer, shape: "sphere", size: [r], pos: [x, y, z], mat, ...o });
const RING = (n, r, a0 = 0, cx = 0, cz = 0) => Array.from({ length: n }, (_, i) => { const [x, z] = pol(a0 + (i * 360) / n, r); return [R2(x + cx), 0, R2(z + cz)]; });
const A = (layer, p, dx, dy) => ({ layer, p, dx, dy });
const PIPE = (id, layer, pts, r, mat, o = {}) => {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0, z0] = pts[i], [x1, y1, z1] = pts[i + 1];
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, L = Math.hypot(dx, dy, dz);
    const rot = Math.abs(dx) > 1e-6 ? HX : Math.abs(dy) > 1e-6 ? V : [0, 0, 0];
    P({ id: `${id}${i}`, layer, shape: "cyl", size: [r, R2(L)], rot, pos: [R2((x0 + x1) / 2), R2((y0 + y1) / 2), R2((z0 + z1) / 2)], mat, ...o });
    if (i > 0) SPH(`${id}J${i}`, layer, r * 1.12, x0, y0, z0, mat);
  }
};
const idsOf = (layer) => parts.filter((q) => q.layer === layer).map((q) => q.id);

// 文字名牌與國旗貼圖（make-brand-tex.mjs → public/tex/brand/，不進 git，每次重產）。官方 LOGO：官網被本環境網路設定擋下、Commons 查無（見 assets.md），用白底深色字名牌，不仿商標。
const SIGNS = [["ftkyec", "京元電子|KYEC"], ["ftard", "欣銓|Ardentec"], ["ftsig", "矽格|Sigurd"]];
{ const r = spawnSync("node", [path.join(ROOT, "scripts", "three", "make-brand-tex.mjs"), "tech-finaltest", "flag:TW", ...SIGNS.map(([id, t]) => `text:${id}=${t}`)], { encoding: "utf8" }); if (r.status !== 0) { console.error(r.stdout, r.stderr); process.exit(1); } }
const SIGNM = JSON.parse(fs.readFileSync(path.join(ROOT, "public", "tex", "brand", "meta.json"), "utf8"));
const tex = (name) => { materials[`t_${name}`] = { kind: "unlit", color: "#FFFFFF", img: `tex/brand/${name}.png` }; return `t_${name}`; };
const plate = (id, layer, name, w, cx, cy, cz, rotY = 0) => { const a = SIGNM[name].aspect, h = R2(w / a); P({ id, layer, shape: "plane", size: [w, h], pos: [cx, cy, cz], uv01: true, shadow: false, mat: tex(name), ...(rotY ? { rot: [0, rotY, 0] } : {}) }); return h; };

// ═════ 追加色票與材質 ═════
Object.assign(palette, {
  subC: "#2C5A3F", lidC: "#B9C2CF", hbmC: "#5E6673", siC: "#3B4C6E", heatC: "#F28C38", hotC: "#E5484D", chillC: "#5BC0EB", cableC: "#2F3542",
  trayC: "#2E3440", trayE: "#4C566A", bagC: "#B8BEC6", boxC: "#C9A66B", boxD: "#A9844F", reelC: "#3A7BD5", tapeW: "#E9EDF2", tireC: "#1E2228", truckC: "#F3F5F8",
  bin1C: "#2FBF71", bin2C: "#F2B632", failC: "#E5484D", ovenIn: "#C7CED8", heaterC: "#FF7A3D", sigC: "#38E07B", hoseC: "#4B5D78",
});
Object.assign(materials, {
  sub: M("std", "subC", { rough: 0.7, metal: 0, env: 0.1 }), lid: M("std", "lidC", { rough: 0.3, metal: 0.85, env: 0.7, tex: "brushed", texScale: 1 }),
  hbm: M("std", "hbmC", { rough: 0.4, metal: 0.3, env: 0.4 }), si: M("std", "siC", { rough: 0.15, metal: 0.6, env: 1.0 }),
  ball: M("std", "steel2", { rough: 0.2, metal: 0.95, env: 1.1 }), cable: M("std", "cableC", { rough: 0.8, metal: 0 }),
  tray: M("std", "trayC", { rough: 0.7, metal: 0.05 }), trayE: M("std", "trayE", { rough: 0.6, metal: 0.05 }),
  bag: M("std", "bagC", { rough: 0.25, metal: 0.8, env: 0.8 }), box: M("std", "boxC", { rough: 0.9, metal: 0 }), boxD: M("std", "boxD", { rough: 0.9, metal: 0 }),
  reel: M("std", "reelC", { rough: 0.4, metal: 0, env: 0.3 }), tapeW: M("std", "tapeW", { rough: 0.5, metal: 0 }), tire: M("std", "tireC", { rough: 0.9, metal: 0 }),
  truck: M("std", "truckC", { rough: 0.4, metal: 0.1, env: 0.4 }), ovenIn: M("std", "ovenIn", { rough: 0.35, metal: 0.8, env: 0.5, tex: "brushed", texScale: 2 }),
  bin1: glowM("bin1C", 0.95, 0.5), bin2: glowM("bin2C", 0.95, 0.5), fail: M("std", "failC", { rough: 0.5, metal: 0, emissive: "failC", ei: 0.25 }),
  ovenGlass: M("std", "glassC", { rough: 0.9, metal: 0, opacity: 0.1, env: 0 }),
  pinTip: M("std", "gold", { rough: 0.2, metal: 0.9, env: 1.0, emissive: "gold", ei: 0.45 }),
  tapeB: M("std", "reelC", { rough: 0.5, metal: 0 }),
  heater: M("std", "heaterC", { emissive: "heaterC", ei: 0.6, rough: 0.5, metal: 0.2 }), hose: M("std", "hoseC", { rough: 0.7, metal: 0.1 }),
});

// ═════ 小工具 ═════
// BGA 晶片（錫球朝下）：基板＋金屬上蓋＋第一腳記號＋錫球陣列；pts＝各顆晶片中心 [x, z]；y0＝錫球底
const BALLG = 6, BALLP = 0.21;
const chips = (pid, lay, pts, y0, o = {}) => {
  const s = o.s ?? 1.5, ls = o.ls ?? 1.0, k = s / 1.5;
  const yb = y0 + 0.05 * k, ys0 = y0 + 0.1 * k, ys1 = ys0 + 0.12 * k, yl1 = ys1 + 0.16 * k;
  P({ id: `${pid}Sub`, layer: lay, shape: "box", size: [s, R2(ys1 - ys0), s], pos: [0, R2((ys0 + ys1) / 2), 0], at: pts.map(([x, z]) => [x, 0, z]), mat: "sub" });
  P({ id: `${pid}Lid`, layer: lay, shape: "box", size: [ls, R2(yl1 - ys1), ls], pos: [0, R2((ys1 + yl1) / 2), 0], at: pts.map(([x, z]) => [x, 0, z]), mat: "lid" });
  P({ id: `${pid}Dot`, layer: lay, shape: "cyl", size: [0.05 * k, 0.01], rot: V, pos: [0, R2(ys1 + 0.005), 0], at: pts.map(([x, z]) => [R2(x - s * 0.4), 0, R2(z + s * 0.4)]), mat: "label" });
  P({ id: `${pid}Cap`, layer: lay, shape: "box", size: [0.1 * k, 0.04 * k, 0.06 * k], pos: [0, R2(ys1 + 0.02 * k), 0], at: pts.flatMap(([x, z]) => [[R2(x + s * 0.4), 0, R2(z - s * 0.3)], [R2(x + s * 0.4), 0, R2(z)], [R2(x - s * 0.4), 0, R2(z - s * 0.3)]]), mat: "cap" });
  const g = []; const b0 = -((BALLG - 1) * BALLP * k) / 2;
  for (const [x, z] of pts) for (let i = 0; i < BALLG; i++) for (let j = 0; j < BALLG; j++) g.push([R2(x + b0 + i * BALLP * k), 0, R2(z + b0 + j * BALLP * k)]);
  P({ id: `${pid}Ball`, layer: lay, shape: "sphere", size: [R2(0.06 * k)], pos: [0, R2(yb), 0], at: g, mat: "ball" });
  return yl1;
};
// JEDEC 托盤：深灰框＋凹槽格＋邊緣切角＋側邊把手凹口；cols×rows 個凹槽，回傳各凹槽中心
const tray = (pid, lay, cx, cz, cols, rows, pitch, y0, y1, o = {}) => {
  const w = cols * pitch + 0.6, d = rows * pitch + 0.6;
  BOX(`${pid}T`, lay, cx - w / 2, cx + w / 2, y0, y1, cz - d / 2, cz + d / 2, o.mat ?? "tray");
  const pk = []; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) pk.push([R2(cx - ((cols - 1) * pitch) / 2 + i * pitch), R2(cz - ((rows - 1) * pitch) / 2 + j * pitch)]);
  P({ id: `${pid}Pk`, layer: lay, shape: "box", size: [R2(pitch * 0.86), 0.012, R2(pitch * 0.86)], pos: [0, R2(y1 + 0.004), 0], at: pk.map(([x, z]) => [x, 0, z]), mat: "trayE" });
  P({ id: `${pid}Rib`, layer: lay, shape: "box", size: [R2(w - 0.3), 0.06, 0.06], pos: [cx, R2(y1 + 0.03), 0], at: Array.from({ length: rows + 1 }, (_, j) => [0, 0, R2(cz - (rows * pitch) / 2 + j * pitch)]), mat: "trayE" });
  P({ id: `${pid}RibZ`, layer: lay, shape: "box", size: [0.06, 0.06, R2(d - 0.3)], pos: [0, R2(y1 + 0.03), cz], at: Array.from({ length: cols + 1 }, (_, i) => [R2(cx - (cols * pitch) / 2 + i * pitch), 0, 0]), mat: "trayE" });
  BOX(`${pid}Notch`, lay, cx - 0.5, cx + 0.5, y0 + 0.05, y1 - 0.05, cz + d / 2, cz + d / 2 + 0.02, "black");
  P({ id: `${pid}Ch`, layer: lay, shape: "box", size: [0.3, R2(y1 - y0 + 0.01), 0.3], rot: [0, 45, 0], pos: [R2(cx - w / 2), R2((y0 + y1) / 2), R2(cz - d / 2)], mat: "dark" });
  return pk;
};
const screws = (id, lay, pts, y, r = 0.07, mat = "steel") => P({ id, layer: lay, shape: "cyl", size: [r, 0.04], rot: V, pos: [0, y, 0], at: pts, mat });
const faceScrews = (id, lay, pts, z, r = 0.06) => P({ id, layer: lay, shape: "cyl", size: [r, 0.04], pos: [0, 0, z], at: pts, mat: "steel" });

// ═════ 地板 ═════
LAY("floor", [260, 2, 85, 0], true);
P({ id: "floor", layer: "floor", shape: "slab", size: [300, 0.5, 60], r: 0.2, pos: [85, -0.25, 0], mat: "floor" });
P({ id: "floorSeam", layer: "floor", shape: "slab", size: [300, 0.04, 0.1], pos: [85, 0.01, 0], at: Array.from({ length: 10 }, (_, i) => [0, 0, -24 + i * 5.2]), mat: "seam" });

// ═════ 站 A：分選機（handler）＋測試機（tester）＝最終測試站 ═════
// 分選機機櫃（背景層）：下櫃門板、把手、百葉、急停、警示貼、銘牌、腳座；檯面＋四根立柱＋頂框（前窗拿掉，示意）；左前操作螢幕、右後三色燈塔
const DECK = 4.15, PF = 4.45;   // 檯面頂、托盤／測試座凹槽底（錫球底）
LAY("handler", [26, 9, 0, 4.5], true);
BOX("hBase", "handler", -12.5, 12.5, 0.35, 4.0, -6, 6, "panel"); BOX("hKick", "handler", -12.3, 12.3, 0, 0.35, -5.8, 5.8, "band");
BOX("hDeck", "handler", -12.6, 12.6, 4.0, DECK, -6.1, 6.1, "steel2");
for (let i = 0; i < 4; i++) { const x0 = -12.2 + i * 6.15; BOX(`hDoor${i}`, "handler", x0, x0 + 5.95, 0.6, 3.75, 6.0, 6.06, "panel2"); BOX(`hHdl${i}`, "handler", x0 + 5.3, x0 + 5.45, 1.7, 2.6, 6.06, 6.16, "steel"); }
for (let i = 0; i < 7; i++) BOX(`hVent${i}`, "handler", 7.0, 9.6, 0.9 + i * 0.16, 0.97 + i * 0.16, 6.06, 6.1, "dark");
BOX("hName", "handler", -11.6, -9.2, 3.1, 3.55, 6.06, 6.09, "label"); BOX("hWarn", "handler", -8.6, -7.9, 3.05, 3.6, 6.06, 6.09, "warnY");
VC("hEstop", "handler", 0.25, 3.7, 3.9, "estop", { x: 11.6, z: 5.7 }); VC("hEstopB", "handler", 0.33, 3.62, 3.7, "warnY", { x: 11.6, z: 5.7 });
P({ id: "hFoot", layer: "handler", shape: "cyl", size: [0.3, 0.35], rot: V, pos: [0, 0.17, 0], at: [[-12, 0, -5.5], [12, 0, -5.5], [-12, 0, 5.5], [12, 0, 5.5]], mat: "rubber" });
BOX("hBack", "handler", -12, 12, DECK, DECK + 2.0, -5.95, -5.85, "panel2");   // 前窗、頂框拿掉（示意），後板只留到 2.0 讓後方測試機露出
P({ id: "hBackSeam", layer: "handler", shape: "box", size: [0.05, 1.9, 0.03], pos: [0, R2(DECK + 1.0), -5.83], at: [-6, 0, 6].map((x) => [x, 0, 0]), mat: "seam" });
BOX("hSideL", "handler", -12.1, -11.95, DECK, DECK + 2.0, -5.7, 5.7, "panel2"); BOX("hSideR", "handler", 11.95, 12.1, DECK, DECK + 2.0, -5.7, 5.7, "panel2");
screws("hDeckScr", "handler", [[-12.2, 0, -5.8], [12.2, 0, -5.8], [-12.2, 0, 5.8], [12.2, 0, 5.8], [0, 0, 5.8], [0, 0, -5.8]], DECK + 0.02);
// 檯面上的分區線（黃色安全線）、軌道
P({ id: "hZone", layer: "handler", shape: "box", size: [0.08, 0.01, 10.5], pos: [0, R2(DECK + 0.005), 0], at: [[-3.6, 0, 0], [3.6, 0, 0]], mat: "warnY" });
// 三色燈塔＋操作螢幕（懸臂）＋鍵盤托盤
VC("hTowerPole", "handler", 0.1, DECK + 2.0, DECK + 6.4, "steel2", { x: 11.4, z: -5.2 });
[["lampR", 0], ["lampY", 0.36], ["lampG", 0.72]].forEach(([mt, dy], i) => VC(`hTower${i}`, "handler", 0.24, DECK + 6.4 + dy, DECK + 6.74 + dy, mt, { x: 11.4, z: -5.2 }));
VC("hTowerCap", "handler", 0.25, DECK + 7.48, DECK + 7.58, "dark", { x: 11.4, z: -5.2 });
VC("hMonPole", "handler", 0.09, DECK, DECK + 3.6, "steel2", { x: -12.9, z: 5.2 }); BOX("hMonArm", "handler", -12.95, -11.6, DECK + 3.5, DECK + 3.65, 5.1, 5.3, "steel2");
P({ id: "hMon", layer: "handler", shape: "box", size: [2.2, 1.4, 0.12], pos: [-11.0, DECK + 3.9, 5.4], rot: [-10, 20, 0], mat: "dark" });
P({ id: "hMonScr", layer: "handler", shape: "box", size: [2.0, 1.2, 0.02], pos: [-10.98, DECK + 3.9, 5.47], rot: [-10, 20, 0], mat: "screen" });
BOX("hKbd", "handler", -12.4, -10.0, 3.3, 3.42, 6.1, 7.0, "dark"); P({ id: "hKey", layer: "handler", shape: "box", size: [0.16, 0.03, 0.14], pos: [0, 3.44, 0], at: Array.from({ length: 30 }, (_, i) => [R2(-12.2 + (i % 10) * 0.22), 0, R2(6.3 + Math.floor(i / 10) * 0.22)]), mat: "steel2" });
// 後方測試機主機（ATE）：機殼分塊、散熱孔、狀態燈、銘牌、粗排線接到檯面下的測試頭
LAY("tester", [12, 9, 0, 4.5], true);
BOX("tBody", "tester", -6, 6, 0, 8.6, -12.6, -8.2, "panel"); BOX("tBand", "tester", -6, 6, 8.2, 8.6, -8.2, -8.15, "band");
P({ id: "tSeam", layer: "tester", shape: "box", size: [0.05, 8.0, 0.03], pos: [0, 4.2, -8.17], at: [-2, 2].map((x) => [x, 0, 0]), mat: "seam" });
for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) BOX(`tVent${k}_${i}`, "tester", -5.6 + k * 4, -2.6 + k * 4, 1.0 + i * 0.22, 1.1 + i * 0.22, -8.18, -8.14, "dark");
BOX("tScr", "tester", -5.4, -2.4, 4.6, 6.6, -8.18, -8.12, "screen"); BOX("tScrF", "tester", -5.55, -2.25, 4.45, 6.75, -8.2, -8.17, "dark");
P({ id: "tLed", layer: "tester", shape: "sphere", size: [0.12], pos: [2.4, 7.4, -8.12], at: [[0, 0, 0], [0.45, 0, 0], [0.9, 0, 0], [1.35, 0, 0]], mat: "lampG" });
BOX("tName", "tester", 2.2, 5.4, 6.0, 6.8, -8.18, -8.14, "label");
faceScrews("tScrw", "tester", [[-5.8, 0.3, 0], [5.8, 0.3, 0], [-5.8, 8.3, 0], [5.8, 8.3, 0]], -8.13);
for (const [i, cx] of [-2.2, -0.7, 0.8, 2.3].entries()) { PIPE(`tCable${i}`, "tester", [[cx, 5.2, -8.2], [cx, 5.2, -7.2], [cx, 3.7, -7.2], [cx, 3.7, -6.0]], 0.22, "cable"); P({ id: `tPlug${i}`, layer: "tester", shape: "box", size: [0.6, 0.6, 0.3], pos: [cx, 5.2, -8.3], mat: "steel2" }); }
BOX("tHeadArm", "tester", -3.4, 3.4, 2.7, 3.5, -8.2, -6.0, "dark"); BOX("tHead", "tester", -3.6, 3.6, 2.4, 3.95, -6.0, -4.2, "panel2"); BOX("tHeadBand", "tester", -3.6, 3.6, 3.75, 3.95, -4.22, -4.18, "band");
// 測試區：負載板（綠色電路板、走線、銲墊、被動元件、連接器）＋測試座（深色座體、導位銷、凹槽、彈簧針格）
LAY("site", [6.4, 1.2, 0, 4.6]);
BOX("lbPcb", "site", -3.2, 3.2, DECK, DECK + 0.15, -3.2, 3.2, "pcb");
P({ id: "lbTrace", layer: "site", shape: "box", size: [1.6, 0.006, 0.04], pos: [0, R2(DECK + 0.154), 0], at: Array.from({ length: 20 }, (_, i) => [i % 2 ? 2.2 : -2.2, 0, R2(-2.6 + Math.floor(i / 2) * 0.58)]), mat: "gold" });
P({ id: "lbTraceZ", layer: "site", shape: "box", size: [0.04, 0.006, 1.3], pos: [0, R2(DECK + 0.154), 0], at: Array.from({ length: 12 }, (_, i) => [R2(-1.5 + (i % 6) * 0.6), 0, i < 6 ? -2.35 : 2.35]), mat: "gold" });
P({ id: "lbCap", layer: "site", shape: "box", size: [0.16, 0.08, 0.1], pos: [0, R2(DECK + 0.19), 0], at: Array.from({ length: 24 }, (_, i) => [R2(-2.9 + (i % 12) * 0.52), 0, i < 12 ? -2.95 : 2.95]), mat: "cap" });
P({ id: "lbIc", layer: "site", shape: "box", size: [0.5, 0.07, 0.5], pos: [0, R2(DECK + 0.185), 0], at: [[-2.6, 0, -1.6], [2.6, 0, -1.6], [-2.6, 0, 1.6], [2.6, 0, 1.6]], mat: "ic" });
BOX("lbConn", "site", -2.0, 2.0, DECK + 0.15, DECK + 0.4, -3.15, -2.85, "conn");
BOX("skL", "site", -1.35, -0.95, DECK + 0.15, DECK + 0.75, -1.35, 1.35, "dark"); BOX("skR", "site", 0.95, 1.35, DECK + 0.15, DECK + 0.75, -1.35, 1.35, "dark");
BOX("skF", "site", -0.95, 0.95, DECK + 0.15, DECK + 0.75, 0.95, 1.35, "dark"); BOX("skB", "site", -0.95, 0.95, DECK + 0.15, DECK + 0.75, -1.35, -0.95, "dark");
BOX("skFl", "site", -0.95, 0.95, DECK + 0.15, PF - 0.02, -0.95, 0.95, "black");
P({ id: "skPogo", layer: "site", shape: "cyl", size: [0.035, 0.06], rot: V, pos: [0, R2(PF - 0.02), 0], at: Array.from({ length: 36 }, (_, i) => [R2(-0.525 + (i % 6) * 0.21), 0, R2(-0.525 + Math.floor(i / 6) * 0.21)]), mat: "gold" });
P({ id: "skPin", layer: "site", shape: "cyl", size: [0.06, 0.3], rot: V, pos: [0, R2(DECK + 0.9), 0], at: [[-1.15, 0, -1.15], [1.15, 0, 1.15]], mat: "steel2" });
screws("skScr", "site", [[-1.15, 0, 1.15], [1.15, 0, -1.15]], DECK + 0.77);
// 進料托盤（左）＋疊在下面的托盤邊；托盤裡的待測晶片（取放頭夾走的那顆在 carry 層）
LAY("inTray", [7, 1, -8, 4.5]);
BOX("inStack", "inTray", -11.0, -5.0, DECK, DECK + 0.08, -4.0, 4.0, "trayE");
const INP = tray("in", "inTray", -8, 0, 3, 3, 2.1, DECK + 0.08, PF - 0.02);
const PICK0 = [-5.9, 0];   // 被夾走的那顆（右排中間）
chips("inC", "inTray", INP.filter(([x, z]) => !(Math.abs(x - PICK0[0]) < 0.01 && Math.abs(z) < 0.01)), PF);
// 分級托盤（右）：第一級（綠標）、第二級（黃標）、紅色不良品盒；各級的晶片依 cue 一列列出現（binA*／binB*／failC 層）
LAY("outTray", [9, 1, 8, 4.5]);
const BAP = tray("ba", "outTray", 5.6, -0.9, 2, 2, 1.8, DECK, PF - 0.02);   // 第一級（跑得快）：取放頭只在 z＝0 那排放片
const BBP = tray("bb", "outTray", 10.0, 3.2, 2, 1, 1.8, DECK, PF - 0.02);  // 第二級（前排）
BOX("baTag", "outTray", 3.7, 7.5, PF + 0.02, PF + 0.04, -3.45, -3.15, "bin1"); BOX("bbTag", "outTray", 8.1, 11.9, PF + 0.02, PF + 0.04, 4.6, 4.9, "bin2");
BOX("fbF", "outTray", 8.6, 11.6, DECK, DECK + 1.1, 1.0, 1.15, "fail"); BOX("fbB", "outTray", 8.6, 11.6, DECK, DECK + 1.1, -1.15, -1.0, "fail");
BOX("fbL", "outTray", 8.6, 8.75, DECK, DECK + 1.1, -1.0, 1.0, "fail"); BOX("fbR", "outTray", 11.45, 11.6, DECK, DECK + 1.1, -1.0, 1.0, "fail"); BOX("fbFl", "outTray", 8.75, 11.45, DECK, DECK + 0.08, -1.0, 1.0, "dark");
BOX("fbTag", "outTray", 9.2, 11.0, DECK + 0.6, DECK + 0.95, 1.15, 1.18, "label");
const BIN1 = BAP, BIN2 = BBP, DROP = [10.1, 0];   // DROP：這次測的那顆是壞的 → 放進不良品盒
LAY("binA", [4, 0.5, 5.6, 4.6]); chips("bA", "binA", BAP, PF);
LAY("binB", [4, 0.5, 10.0, 4.6]); chips("bB", "binB", BBP.slice(0, 1), PF);
LAY("failC", [2, 0.5, 10.1, 4.6]); chips("fC", "failC", [[9.4, -0.4]], DECK + 0.08);   // 之前挑掉的一顆
// 取放龍門：後方橫樑（滾珠螺桿、線軌、拖鏈）＋滑座＋取放頭（直立桿、真空吸嘴、真空管）
LAY("gantry", [24, 1, 0, 9.0], true);
const GY = DECK + 4.4;
BOX("gBeam", "gantry", -11.9, 11.9, GY, GY + 0.7, -1.95, -1.15, "band"); BOX("gRail", "gantry", -11.6, 11.6, GY + 0.12, GY + 0.34, -1.15, -1.0, "steel2");
P({ id: "gScrew", layer: "gantry", shape: "cyl", size: [0.08, 23.0], rot: HX, pos: [0, R2(GY + 0.5), -1.05], mat: "steel" });
P({ id: "gChain", layer: "gantry", shape: "box", size: [0.3, 0.12, 0.3], pos: [0, R2(GY + 0.82), -1.6], at: Array.from({ length: 30 }, (_, i) => [R2(-11 + i * 0.4), 0, 0]), mat: "black" });
P({ id: "gCol", layer: "gantry", shape: "box", size: [0.7, R2(GY - DECK), 0.9], pos: [0, R2((GY + DECK) / 2), -1.55], at: [[-12.05, 0, 0], [12.05, 0, 0]], mat: "steel2" });
P({ id: "gColFoot", layer: "gantry", shape: "box", size: [1.2, 0.12, 1.4], pos: [0, R2(DECK + 0.06), -1.55], at: [[-12.05, 0, 0], [12.05, 0, 0]], mat: "dark" });
screws("gColScr", "gantry", [[-12.45, 0, -1.0], [-11.65, 0, -2.1], [11.65, 0, -1.0], [12.45, 0, -2.1]], DECK + 0.13);
BOX("gMotor", "gantry", 11.2, 12.2, GY - 0.1, GY + 0.8, -2.0, -0.9, "dark"); BOX("gMotorC", "gantry", 11.0, 11.2, GY + 0.1, GY + 0.6, -1.7, -1.2, "steel");
LAY("pick", [2.4, 4, PICK0[0], 6.5]);
const NZ0 = PF + 0.38 + 1.6;   // 取放頭在「上位」時吸嘴底的高度（往下 1.6 碰到晶片上蓋）
BOX("pCar", "pick", PICK0[0] - 0.7, PICK0[0] + 0.7, GY - 0.05, GY + 0.75, -1.0, -0.4, "steel2");
BOX("pArm", "pick", PICK0[0] - 0.35, PICK0[0] + 0.35, GY + 0.1, GY + 0.5, -0.4, 0.2, "steel2");
VC("pRod", "pick", 0.16, NZ0 + 0.35, GY + 0.4, "steel", { x: PICK0[0], z: 0 }); VC("pCyl", "pick", 0.3, NZ0 + 1.6, NZ0 + 2.6, "panel2", { x: PICK0[0], z: 0 });
VC("pHead", "pick", 0.42, NZ0 + 0.12, NZ0 + 0.35, "dark", { x: PICK0[0], z: 0 }); VC("pCup", "pick", 0.3, NZ0, NZ0 + 0.12, "rubber", { x: PICK0[0], z: 0 });
PIPE("pHose", "pick", [[PICK0[0] + 0.3, NZ0 + 2.2, 0.0], [PICK0[0] + 0.3, NZ0 + 2.2, -0.5], [PICK0[0] + 0.3, GY + 0.6, -0.5]], 0.05, "hose");
BOX("pZRail", "pick", PICK0[0] - 0.62, PICK0[0] - 0.5, NZ0 + 0.6, GY + 0.1, -0.36, -0.24, "steel2"); VC("pZScrew", "pick", 0.05, NZ0 + 0.6, GY + 0.1, "steel", { x: PICK0[0] + 0.45, z: -0.3 });
BOX("pZMotor", "pick", PICK0[0] + 0.2, PICK0[0] + 0.7, GY + 0.75, GY + 1.45, -0.55, -0.05, "dark"); BOX("pVac", "pick", PICK0[0] - 0.75, PICK0[0] - 0.35, NZ0 + 1.8, NZ0 + 2.3, -0.2, 0.25, "panel2");
SPH("pLed", "pick", 0.08, PICK0[0] - 0.35, NZ0 + 2.2, 0.3, "lampG");
// 被搬的晶片（carry）：在進料托盤右排中間
LAY("carry", [1.6, 0.5, PICK0[0], 4.6]); chips("cC", "carry", [PICK0], PF);
// 測試中指示：測試座兩側的綠燈、測試機螢幕（pulse）
LAY("siteLed", [1, 0.3, 0, 4.9]); P({ id: "sLed", layer: "siteLed", shape: "sphere", size: [0.1], pos: [0, R2(DECK + 0.85), 1.55], at: [[-1.0, 0, 0], [1.0, 0, 0]], mat: "lampG" });

// ═════ 站 B：老化爐（burn-in oven）═════
const BX = 40, BIB_Y = [2.0, 3.65, 5.3, 6.95, 8.6, 10.25], OUT_K = 2;   // 第 3 層（y 5.3）那片會被拉出來
LAY("oven", [14, 13, BX + 1, 6.5], true);
BOX("oWallL", "oven", BX - 6.4, BX - 5.85, 0.4, 12.6, -4.4, 4.0, "panel"); BOX("oWallR", "oven", BX + 2.65, BX + 6.6, 0.4, 12.6, -4.4, 4.0, "panel");
BOX("oWallT", "oven", BX - 5.85, BX + 2.65, 12.05, 12.6, -4.4, 4.0, "panel"); BOX("oWallBt", "oven", BX - 5.85, BX + 2.65, 0.4, 0.85, -4.4, 4.0, "panel"); BOX("oWallBk", "oven", BX - 5.85, BX + 2.65, 0.85, 12.05, -4.4, -4.0, "panel"); BOX("oKick", "oven", BX - 6.2, BX + 6.4, 0, 0.4, -4.2, 3.8, "band");
BOX("oTop", "oven", BX - 6.5, BX + 6.7, 12.6, 12.9, -4.5, 4.1, "band");
// 爐腔（開口與內壁：不鏽鋼髮絲紋）
BOX("oInB", "oven", BX - 5.8, BX + 2.6, 0.9, 12.0, -4.0, -3.7, "ovenIn"); BOX("oInL", "oven", BX - 5.85, BX - 5.6, 0.9, 12.0, -3.7, 4.02, "ovenIn"); BOX("oInR", "oven", BX + 2.4, BX + 2.65, 0.9, 12.0, -3.7, 4.02, "ovenIn");
BOX("oInT", "oven", BX - 5.85, BX + 2.65, 11.8, 12.05, -3.7, 4.02, "ovenIn"); BOX("oInF", "oven", BX - 5.85, BX + 2.65, 0.85, 1.05, -3.7, 4.02, "ovenIn");
// 每層的導軌（左右）
P({ id: "oRail", layer: "oven", shape: "box", size: [0.25, 0.12, 7.4], pos: [0, 0, 0.1], at: BIB_Y.flatMap((y) => [[BX - 5.5, R2(y - 0.12), 0], [BX + 2.3, R2(y - 0.12), 0]]), mat: "steel2" });
// 後牆：背板連接器（金手指插座）、加熱管（橘色發熱）、兩個循環風扇
P({ id: "oBack", layer: "oven", shape: "box", size: [6.4, 0.35, 0.3], pos: [R2(BX - 1.6), 0, -3.55], at: BIB_Y.map((y) => [0, R2(y + 0.05), 0]), mat: "conn" });
LAY("heater", [8, 10, BX - 1.6, 6.5]);
P({ id: "oHeat", layer: "heater", shape: "cyl", size: [0.17, 7.8], rot: HX, pos: [R2(BX - 1.6), 0, -3.62], at: BIB_Y.map((y) => [0, R2(y + 0.75), 0]), mat: "heater" });
P({ id: "oHeatV", layer: "heater", shape: "cyl", size: [0.13, 10.2], rot: V, pos: [0, 6.5, 3.6], at: [[BX - 3.4, 0, 0], [BX + 0.2, 0, 0]], mat: "heater" });   // 觀察窗兩側內緣的直立加熱管（從觀察窗看得到）
P({ id: "oHeatVClip", layer: "heater", shape: "box", size: [0.4, 0.15, 0.3], pos: [0, 0, 3.6], at: [[BX - 3.4, 1.6, 0], [BX - 3.4, 11.4, 0], [BX + 0.2, 1.6, 0], [BX + 0.2, 11.4, 0]], mat: "steel" });
P({ id: "oFan", layer: "oven", shape: "tube", size: [0.85, 0.7, 0.1], pos: [0, 0, -3.66], at: [[BX - 4.0, 11.25, 0], [BX + 0.8, 11.25, 0]], mat: "dark" });
LAY("fan", [4, 1, BX - 1.6, 11.2]);
for (const [i, fx] of [[0, BX - 4.0], [1, BX + 0.8]]) for (let b = 0; b < 5; b++) P({ id: `oBlade${i}_${b}`, layer: "fan", shape: "box", size: [0.7, 0.16, 0.03], pos: [R2(fx + 0.35 * Math.cos(b * 72 * D2R)), R2(11.25 + 0.35 * Math.sin(b * 72 * D2R)), -3.6], rot: [0, 0, b * 72], mat: "steel2" });
// 右側控制櫃：螢幕、溫度表頭、按鈕、急停、銘牌、警示貼（高溫）、通風孔；頂上三色燈塔
BOX("oCtrl", "oven", BX + 2.9, BX + 6.4, 1.0, 12.2, 4.0, 4.06, "panel2");
BOX("oScr", "oven", BX + 3.3, BX + 6.0, 8.6, 10.6, 4.06, 4.1, "screen"); BOX("oScrF", "oven", BX + 3.15, BX + 6.15, 8.45, 10.75, 4.04, 4.07, "dark");
BOX("oMeter", "oven", BX + 3.4, BX + 4.6, 7.2, 7.9, 4.06, 4.1, "black"); BOX("oMeterD", "oven", BX + 3.5, BX + 4.5, 7.35, 7.75, 4.1, 4.12, "heater");
P({ id: "oBtn", layer: "oven", shape: "cyl", size: [0.16, 0.08], pos: [0, 6.4, 4.1], at: [[BX + 3.6, 0, 0], [BX + 4.3, 0, 0], [BX + 5.0, 0, 0]], mat: "lampG" });
P({ id: "oEstop", layer: "oven", shape: "cyl", size: [0.3, 0.2], pos: [BX + 5.6, 6.4, 4.15], mat: "estop" });
BOX("oName", "oven", BX + 3.3, BX + 6.0, 4.6, 5.3, 4.06, 4.09, "label"); BOX("oWarn", "oven", BX + 3.3, BX + 4.2, 3.4, 4.2, 4.06, 4.09, "warnY");
for (let i = 0; i < 8; i++) BOX(`oVent${i}`, "oven", BX + 3.4, BX + 6.0, 1.4 + i * 0.2, 1.48 + i * 0.2, 4.06, 4.1, "dark");
VC("oTowerPole", "oven", 0.1, 12.9, 13.6, "steel2", { x: BX + 5.6, z: -3.0 });
[["lampR", 0], ["lampY", 0.36], ["lampG", 0.72]].forEach(([mt, dy], i) => VC(`oTower${i}`, "oven", 0.24, 13.6 + dy, 13.94 + dy, mt, { x: BX + 5.6, z: -3.0 }));
VC("oTowerCap", "oven", 0.25, 14.68, 14.78, "dark", { x: BX + 5.6, z: -3.0 });
P({ id: "oHinge", layer: "oven", shape: "cyl", size: [0.12, 0.9], rot: V, pos: [R2(BX - 5.95), 0, 4.1], at: [[0, 2.2, 0], [0, 6.5, 0], [0, 10.8, 0]], mat: "steel" });
faceScrews("oScrw", "oven", [[BX - 6.2, 0.6, 0], [BX + 6.4, 0.6, 0], [BX - 6.2, 12.4, 0], [BX + 6.4, 12.4, 0]], 4.02);
// 老化板推車（爐前，與第 3 層同高）：兩根導軌＋車架＋四根立柱＋腳輪＋推把（板子拉出時放在車上的導軌）
LAY("cart", [8, 6, BX - 1.6, 3], true);
const CY = BIB_Y[OUT_K] - 0.12, CZ0 = 4.4, CZ1 = 12.6;
P({ id: "cRail", layer: "cart", shape: "box", size: [0.25, 0.12, R2(CZ1 - CZ0)], pos: [0, CY, R2((CZ0 + CZ1) / 2)], at: [[BX - 5.5, 0, 0], [BX + 2.3, 0, 0]], mat: "steel2" });
P({ id: "cRailB", layer: "cart", shape: "box", size: [0.3, 0.3, R2(CZ1 - CZ0)], pos: [0, R2(CY - 0.2), R2((CZ0 + CZ1) / 2)], at: [[BX - 5.5, 0, 0], [BX + 2.3, 0, 0]], mat: "dark" });
P({ id: "cLeg", layer: "cart", shape: "box", size: [0.3, R2(CY - 0.9), 0.3], pos: [0, R2((CY + 0.9) / 2 - 0.1), 0], at: [[BX - 5.5, 0, CZ0 + 0.4], [BX + 2.3, 0, CZ0 + 0.4], [BX - 5.5, 0, CZ1 - 0.4], [BX + 2.3, 0, CZ1 - 0.4]], mat: "steel2" });
P({ id: "cBase", layer: "cart", shape: "box", size: [8.4, 0.25, R2(CZ1 - CZ0)], pos: [R2(BX - 1.6), 0.75, R2((CZ0 + CZ1) / 2)], mat: "band" });
P({ id: "cWheel", layer: "cart", shape: "cyl", size: [0.3, 0.2], rot: HX, pos: [0, 0.3, 0], at: [[BX - 5.4, 0, CZ0 + 0.5], [BX + 2.2, 0, CZ0 + 0.5], [BX - 5.4, 0, CZ1 - 0.5], [BX + 2.2, 0, CZ1 - 0.5]], mat: "rubber" });
P({ id: "cCaster", layer: "cart", shape: "box", size: [0.35, 0.3, 0.35], pos: [0, 0.6, 0], at: [[BX - 5.4, 0, CZ0 + 0.5], [BX + 2.2, 0, CZ0 + 0.5], [BX - 5.4, 0, CZ1 - 0.5], [BX + 2.2, 0, CZ1 - 0.5]], mat: "steel" });
P({ id: "cHandle", layer: "cart", shape: "cyl", size: [0.09, 7.8], rot: HX, pos: [R2(BX - 1.6), R2(CY + 1.4), R2(CZ1 - 0.1)], mat: "steel2" });
P({ id: "cHandleP", layer: "cart", shape: "box", size: [0.15, 1.5, 0.15], pos: [0, R2(CY + 0.7), R2(CZ1 - 0.1)], at: [[BX - 5.5, 0, 0], [BX + 2.3, 0, 0]], mat: "steel2" });
BOX("cartTag", "cart", BX - 2.4, BX - 0.8, 1.0, 1.6, CZ1, CZ1 + 0.03, "label");
// 爐門（左邊鉸鏈，往外開約 100 度）：門板、觀察窗、門把、密封條、門閂
LAY("door", [8.6, 11.4, BX - 1.6, 6.5]);
const DZ = 4.12, DX0 = BX - 5.95;
BOX("dPanelL", "door", DX0, BX - 4.6, 0.85, 12.1, DZ, DZ + 0.3, "panel2"); BOX("dPanelR", "door", BX + 1.4, BX + 2.75, 0.85, 12.1, DZ, DZ + 0.3, "panel2");
BOX("dPanelT", "door", BX - 4.6, BX + 1.4, 11.6, 12.1, DZ, DZ + 0.3, "panel2"); BOX("dPanelB", "door", BX - 4.6, BX + 1.4, 0.85, 1.6, DZ, DZ + 0.3, "panel2");
BOX("dWin", "door", BX - 4.6, BX + 1.4, 1.6, 11.6, DZ + 0.3, DZ + 0.32, "ovenGlass"); BOX("dWinT", "door", BX - 4.8, BX + 1.6, 11.6, 11.8, DZ + 0.28, DZ + 0.36, "dark"); BOX("dWinB", "door", BX - 4.8, BX + 1.6, 1.4, 1.6, DZ + 0.28, DZ + 0.36, "dark"); BOX("dWinL", "door", BX - 4.8, BX - 4.6, 1.6, 11.6, DZ + 0.28, DZ + 0.36, "dark"); BOX("dWinR", "door", BX + 1.4, BX + 1.6, 1.6, 11.6, DZ + 0.28, DZ + 0.36, "dark");
BOX("dHdl", "door", BX + 2.0, BX + 2.3, 5.0, 8.0, DZ + 0.3, DZ + 0.75, "steel2"); BOX("dLatch", "door", BX + 1.9, BX + 2.4, 9.0, 9.6, DZ + 0.3, DZ + 0.5, "dark");
BOX("dSealT", "door", DX0 + 0.1, BX + 2.65, 11.75, 12.0, DZ - 0.04, DZ, "rubber"); BOX("dSealB", "door", DX0 + 0.1, BX + 2.65, 0.95, 1.2, DZ - 0.04, DZ, "rubber");
BOX("dSealL", "door", DX0 + 0.1, DX0 + 0.35, 1.2, 11.75, DZ - 0.04, DZ, "rubber"); BOX("dSealR", "door", BX + 2.4, BX + 2.65, 1.2, 11.75, DZ - 0.04, DZ, "rubber");
BOX("dLabel", "door", BX + 1.7, BX + 2.6, 2.0, 2.8, DZ + 0.3, DZ + 0.33, "warnY");
// 老化板（burn-in board）：每層一片綠色電路板＋4×3 個插座（深色座＋淺灰壓蓋＋扣環）＋每格一顆狀態燈＋後緣金手指＋前緣拉把
const BIBX0 = BX - 5.3, BIBX1 = BX + 2.1, BZ0 = -3.4, BZ1 = 3.3;
const SKX = [BX - 4.4, BX - 2.6, BX - 0.8, BX + 1.0], SKZ = [-2.1, -0.1, 1.9];
const bib = (pid, lay, y, led = true) => {
  BOX(`${pid}Pcb`, lay, BIBX0, BIBX1, y, y + 0.1, BZ0, BZ1, "pcb");
  P({ id: `${pid}Tr`, layer: lay, shape: "box", size: [6.9, 0.006, 0.03], pos: [R2((BIBX0 + BIBX1) / 2), R2(y + 0.103), 0], at: Array.from({ length: 6 }, (_, i) => [0, 0, R2(-3.0 + i * 1.95 * (i % 2 ? 1 : 1) / 1)]).map(([a, b, c], i) => [a, b, R2(-3.05 + i * 1.2)]), mat: "gold" });
  P({ id: `${pid}Fing`, layer: lay, shape: "box", size: [0.14, 0.012, 0.3], pos: [0, R2(y + 0.106), R2(BZ0 + 0.15)], at: Array.from({ length: 24 }, (_, i) => [R2(BIBX0 + 0.5 + i * 0.27), 0, 0]), mat: "gold" });
  BOX(`${pid}Pull`, lay, BX - 3.0, BX - 0.2, y - 0.05, y + 0.35, BZ1, BZ1 + 0.18, "dark");
  const pts = SKX.flatMap((x) => SKZ.map((z) => [x, z]));
  P({ id: `${pid}Sk`, layer: lay, shape: "box", size: [1.25, 0.3, 1.25], pos: [0, R2(y + 0.25), 0], at: pts.map(([x, z]) => [x, 0, z]), mat: "dark" });
  P({ id: `${pid}Lid`, layer: lay, shape: "box", size: [1.05, 0.14, 1.05], pos: [0, R2(y + 0.47), 0], at: pts.map(([x, z]) => [x, 0, z]), mat: "steel2" });
  P({ id: `${pid}Clip`, layer: lay, shape: "box", size: [0.2, 0.32, 0.12], pos: [0, R2(y + 0.3), 0], at: pts.map(([x, z]) => [x, 0, R2(z + 0.68)]), mat: "steel" });
  P({ id: `${pid}Cap`, layer: lay, shape: "box", size: [0.14, 0.06, 0.08], pos: [0, R2(y + 0.13), 0], at: pts.map(([x, z]) => [R2(x + 0.78), 0, z]), mat: "cap" });
  if (led) P({ id: `${pid}Led`, layer: lay, shape: "sphere", size: [0.08], pos: [0, R2(y + 0.15), 0], at: pts.map(([x, z]) => [R2(x - 0.78), 0, R2(z + 0.5)]), mat: "ok" });
  return pts;
};
LAY("bibs", [8, 10, BX - 1.6, 6.5]); BIB_Y.forEach((y, k) => { if (k !== OUT_K) bib(`b${k}`, "bibs", y); });
LAY("bibOut", [8, 0.8, BX - 1.6, 5.6]); const OUTP = bib("bo", "bibOut", BIB_Y[OUT_K]);
// 拉出來那片上「體質弱、在爐裡先壞掉」的兩格：狀態燈轉紅（s5）
const BAD = [OUTP[5], OUTP[10]];   // 前兩排的格子（拉出 8 之後完全在爐外的推車上）
LAY("bibBad", [6, 0.5, BX - 1.6, 5.6]); P({ id: "boBad", layer: "bibBad", shape: "sphere", size: [0.11], pos: [0, R2(BIB_Y[OUT_K] + 0.15), 0], at: BAD.map(([x, z]) => [R2(x - 0.78), 0, R2(z + 0.5)]), mat: "bad" });
P({ id: "boBadRing", layer: "bibBad", shape: "tube", size: [0.75, 0.66, 0.04], rot: V, pos: [0, R2(BIB_Y[OUT_K] + 0.56), 0], at: BAD.map(([x, z]) => [x, 0, z]), mat: "bad" });

// ═════ 站 C：老化插座放大（爆炸分解）═════
// 由下而上：電路板（走線、銲墊、過孔）→ 彈簧針 7×7（針筒＋針頭）→ 插座本體（外框、導位孔、針板孔）→ BGA 晶片（基板、上蓋、錫球）→ 壓蓋（散熱鰭片、壓塊、扣環、鉸鏈耳）
const CX = 75, CB = 1.2;   // 底座頂
LAY("cStand", [12, 1.2, CX, 0.6], true);
BOX("cStand", "cStand", CX - 6, CX + 6, 0, CB, -4.5, 4.5, "band"); BOX("cStandT", "cStand", CX - 6.1, CX + 6.1, CB - 0.08, CB, -4.6, 4.6, "steel2");
LAY("cBoard", [10, 0.4, CX, CB + 0.2]);
const CB1 = CB + 0.3;
BOX("cPcb", "cBoard", CX - 5, CX + 5, CB, CB1, -3.8, 3.8, "pcb");
const PG = 7, PP = 0.5, P0 = -((PG - 1) * PP) / 2, PGRID = []; for (let i = 0; i < PG; i++) for (let j = 0; j < PG; j++) PGRID.push([R2(CX + P0 + i * PP), R2(P0 + j * PP)]);
P({ id: "cPad", layer: "cBoard", shape: "cyl", size: [0.14, 0.01], rot: V, pos: [0, R2(CB1 + 0.005), 0], at: PGRID.map(([x, z]) => [x, 0, z]), mat: "gold" });
P({ id: "cTrace", layer: "cBoard", shape: "box", size: [1.9, 0.006, 0.05], pos: [0, R2(CB1 + 0.004), 0], at: Array.from({ length: 14 }, (_, i) => [R2(CX + (i % 2 ? 3.6 : -3.6)), 0, R2(P0 + Math.floor(i / 2) * PP)]), mat: "gold" });
P({ id: "cVia", layer: "cBoard", shape: "cyl", size: [0.07, 0.012], rot: V, pos: [0, R2(CB1 + 0.006), 0], at: Array.from({ length: 14 }, (_, i) => [R2(CX + (i % 2 ? 4.6 : -4.6)), 0, R2(P0 + Math.floor(i / 2) * PP)]), mat: "black" });
P({ id: "cCap", layer: "cBoard", shape: "box", size: [0.3, 0.12, 0.16], pos: [0, R2(CB1 + 0.06), 0], at: [[-4.2, 0, -3.2], [-3.6, 0, -3.2], [3.6, 0, 3.2], [4.2, 0, 3.2], [4.2, 0, -3.2]].map(([x, y, z]) => [R2(CX + x), y, z]), mat: "cap" });
LAY("cPins", [4, 0.6, CX, CB1 + 0.3]);
const PIN1 = CB1 + 0.62;   // 針頭頂
P({ id: "cBarrel", layer: "cPins", shape: "cyl", size: [0.07, 0.42], rot: V, pos: [0, R2(CB1 + 0.21), 0], at: PGRID.map(([x, z]) => [x, 0, z]), mat: "gold" });
P({ id: "cSpring", layer: "cPins", shape: "tube", size: [0.075, 0.05, 0.12], rot: V, pos: [0, R2(CB1 + 0.36), 0], at: PGRID.map(([x, z]) => [x, 0, z]), mat: "steel2" });
P({ id: "cPlunger", layer: "cPins", shape: "cyl", size: [0.04, 0.2], rot: V, pos: [0, R2(CB1 + 0.52), 0], at: PGRID.map(([x, z]) => [x, 0, z]), mat: "needle" });
P({ id: "cCrown", layer: "cPins", shape: "cone", size: [0.005, 0.06, 0.07], rot: V, pos: [0, R2(PIN1 - 0.03), 0], at: PGRID.map(([x, z]) => [x, 0, z]), mat: "pinTip" });
LAY("cBody", [6, 1.2, CX, CB1 + 0.6]); LAY("cFront", [5, 1, CX, CB1 + 0.6]);
const SKT = CB1 + 1.1, SPL0 = CB1 + 0.5, SPL1 = PIN1 - 0.05;   // 插座外框頂、針板（針頭穿出）
BOX("cWallL", "cBody", CX - 2.9, CX - 2.3, CB1, SKT, -2.9, 2.9, "dark"); BOX("cWallR", "cBody", CX + 2.3, CX + 2.9, CB1, SKT, -2.9, 2.9, "dark");
BOX("cWallF", "cFront", CX - 2.3, CX + 2.3, CB1, SKT, 2.3, 2.9, "dark"); BOX("cWallB", "cBody", CX - 2.3, CX + 2.3, CB1, SKT, -2.9, -2.3, "dark");
BOX("cPlate", "cFront", CX - 2.3, CX + 2.3, SPL0, SPL1, -2.3, 2.3, "gp");   // 針板跟前牆一起剖開（半透明），露出針頭頂到錫球
P({ id: "cHole", layer: "cFront", shape: "cyl", size: [0.08, 0.01], rot: V, pos: [0, R2(SPL1 + 0.004), 0], at: PGRID.map(([x, z]) => [x, 0, z]), mat: "black" });
P({ id: "cGuide", layer: "cBody", shape: "cyl", size: [0.12, 0.5], rot: V, pos: [0, R2(SKT + 0.25), 0], at: [[CX - 2.6, 0, -2.6], [CX + 2.6, 0, 2.6]], mat: "steel2" });
P({ id: "cEar", layer: "cBody", shape: "box", size: [0.5, 0.5, 0.6], pos: [R2(CX - 3.1), R2(SKT - 0.2), 0], at: [[0, 0, -1.6], [0, 0, 1.6]], mat: "dark" });
BOX("cHook", "cBody", CX + 2.9, CX + 3.2, CB1 + 0.3, SKT, -0.5, 0.5, "steel");
screws("cScr", "cBody", [[CX - 2.6, 0, 2.6], [CX + 2.6, 0, -2.6]], SKT + 0.02, 0.1);
LAY("cChip", [4.4, 0.8, CX, SPL1 + 0.4]);
const CTOP = chips("cBga", "cChip", [[CX, 0]], SPL1 - 0.02, { s: 4.2, ls: 2.9 });   // 錫球底剛好碰針頭頂（壓下前留 0.03）
LAY("cLid", [6, 1.6, CX, CTOP + 0.8]);
BOX("cLidP", "cLid", CX - 2.95, CX + 2.95, SKT + 0.6, SKT + 0.85, -2.95, 2.95, "steel2");
BOX("cPush", "cLid", CX - 1.45, CX + 1.45, CTOP, SKT + 0.6, -1.45, 1.45, "steel");
P({ id: "cFin", layer: "cLid", shape: "box", size: [5.4, 0.9, 0.12], pos: [CX, R2(SKT + 1.3), 0], at: Array.from({ length: 11 }, (_, i) => [0, 0, R2(-2.5 + i * 0.5)]), mat: "lid" });
BOX("cLatch", "cLid", CX + 2.95, CX + 3.35, SKT - 0.1, SKT + 0.85, -0.45, 0.45, "dark"); BOX("cLidEar", "cLid", CX - 3.35, CX - 2.95, SKT + 0.2, SKT + 0.85, -2.0, 2.0, "dark");
screws("cLidScr", "cLid", [[CX - 2.7, 0, -2.7], [CX + 2.7, 0, -2.7], [CX - 2.7, 0, 2.7], [CX + 2.7, 0, 2.7]], SKT + 0.87, 0.1);
// 通電：訊號亮點從電路板走線→彈簧針→錫球（壓下後）
LAY("cSigL", [8, 1, CX, CB1]);

// ═════ 站 T：台灣地圖＋三家專業測試廠（示意比例；廠房在旁邊展示台，虛線連回真實位置）═════
const MAPJ = JSON.parse(fs.readFileSync(path.join(ROOT, "videos", "tech-mask2", "map.json"), "utf8")).rings;   // Natural Earth 1:50m（公有領域）
const TX = 110, TOPT = 0.52;
const PT = (lon, lat) => [R2(TX + (lon - 120.95) * 3.5), R2(-(lat - 23.75) * 3.8)];
LAY("tMap", [20, 1, TX, 0.4], true);
BOX("tSea", "tMap", TX - 10, TX + 10, 0, 0.3, -8.5, 8.5, "sea"); BOX("tRim", "tMap", TX - 10.3, TX + 10.3, -0.05, 0.22, -8.8, 8.8, "dark");
P({ id: "tLat", layer: "tMap", shape: "box", size: [19.6, 0.012, 0.05], pos: [TX, 0.306, 0], at: [22, 23, 24, 25, 26].map((la) => [0, 0, R2(-(la - 23.75) * 3.8)]), mat: "grid" });
P({ id: "tLon", layer: "tMap", shape: "box", size: [0.05, 0.012, 16.6], pos: [TX, 0.306, 0], at: [119, 120, 121, 122, 123].map((lo) => [R2((lo - 120.95) * 3.5), 0, 0]), mat: "grid" });
{ const ring = MAPJ.TW[0].map(([lo, la]) => PT(lo, la)); const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]); const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
  P({ id: "tLand", layer: "tMap", shape: "poly", size: [1, 1, 0.22], pts: ring.map(([x, z]) => [R2(x - cx), R2(-(z - cz))]), rot: [-90, 0, 0], pos: [R2(cx), 0.3, R2(cz)], mat: "land" }); }
const plant = (pid, lay, x, z, w, d, h, roof, y0, o = {}) => {
  BOX(`${pid}Pad`, lay, x - w / 2 - 0.3, x + w / 2 + 0.3, y0, y0 + 0.05, z - d / 2 - 0.3, z + d / 2 + 0.6, "panel2");
  BOX(`${pid}B`, lay, x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, "clean");
  const ns = Math.max(3, Math.floor(w / 0.32));
  P({ id: `${pid}Sm`, layer: lay, shape: "box", size: [0.02, R2(h * 0.9), 0.012], pos: [R2(x - w / 2), R2(y0 + h / 2), R2(z + d / 2 + 0.008)], at: Array.from({ length: ns }, (_, i) => [R2((w * (i + 1)) / (ns + 1)), 0, 0]), mat: "seam" });
  for (const yy of o.winRows ?? [0.68]) BOX(`${pid}Wn${yy * 100}`, lay, x - w * 0.45, x + w * 0.45, y0 + h * yy - h * 0.06, y0 + h * yy + h * 0.06, z + d / 2, z + d / 2 + 0.02, "win");
  BOX(`${pid}Bd`, lay, x - w / 2 - 0.01, x + w / 2 + 0.01, y0 + h * 0.9, y0 + h, z - d / 2 - 0.01, z + d / 2 + 0.01, roof);
  BOX(`${pid}R`, lay, x - w / 2 - 0.03, x + w / 2 + 0.03, y0 + h, y0 + h + 0.04, z - d / 2 - 0.03, z + d / 2 + 0.03, "panel2");
  const na = Math.max(2, Math.floor(w / 0.75));
  P({ id: `${pid}Ah`, layer: lay, shape: "box", size: [0.42, 0.22, 0.32], pos: [R2(x - w / 2 + 0.4), R2(y0 + h + 0.15), R2(z - d * 0.18)], at: Array.from({ length: na }, (_, i) => [R2(((w - 0.8) * i) / (na - 1)), 0, 0]), mat: "steel2" });
  P({ id: `${pid}Fn`, layer: lay, shape: "cyl", size: [0.1, 0.03], rot: V, pos: [R2(x - w / 2 + 0.4), R2(y0 + h + 0.27), R2(z - d * 0.18)], at: Array.from({ length: na }, (_, i) => [R2(((w - 0.8) * i) / (na - 1)), 0, 0]), mat: "dark" });
  P({ id: `${pid}Sk`, layer: lay, shape: "cyl", size: [0.07, 0.7], rot: V, pos: [R2(x + w / 2 - 0.3), R2(y0 + h + 0.35), R2(z + d * 0.22)], at: [[0, 0, 0], [-0.25, 0, 0]], mat: "steel" });
  BOX(`${pid}Dk`, lay, x + w * 0.18, x + w * 0.38, y0, y0 + h * 0.32, z + d / 2, z + d / 2 + 0.03, "dark");
  BOX(`${pid}Door`, lay, x - w * 0.36, x - w * 0.26, y0, y0 + h * 0.3, z + d / 2, z + d / 2 + 0.03, "win");
  VC(`${pid}N2`, lay, 0.16, y0, y0 + h * 0.85, "tank", { x: R2(x + w / 2 + 0.3), z: R2(z - d * 0.15) });
  if (o.sign) { const sw = o.signW ?? Math.min(2.2, w * 0.72); const sh = R2(sw / SIGNM[o.sign].aspect);
    P({ id: `${pid}Sp`, layer: lay, shape: "cyl", size: [0.03, 0.4], rot: V, pos: [R2(x - sw / 2 + 0.12), R2(y0 + 0.2), R2(z + d / 2 + 0.45)], at: [[0, 0, 0], [R2(sw - 0.24), 0, 0]], mat: "steel2" });
    plate(`${pid}Sg`, lay, o.sign, sw, R2(x), R2(y0 + 0.38 + sh / 2), R2(z + d / 2 + 0.47)); }
  if (o.flag) { const ph = o.poleH ?? h * 1.35, px = R2(x + w / 2 + 0.75), pz = R2(z + d / 2 + 0.35);
    VC(`${pid}Pole`, lay, 0.025, y0, y0 + ph, "steel2", { x: px, z: pz }); SPH(`${pid}PoleB`, lay, 0.045, px, R2(y0 + ph + 0.02), pz, "steel2");
    const fw = o.flagW ?? 0.7; plate(`${pid}Flag`, lay, o.flag, fw, R2(px + fw / 2 + 0.03), R2(y0 + ph - fw / SIGNM[o.flag].aspect / 2 - 0.04), pz); }
};
const pin = (pid, lay, x, z, y0, r = 0.5, hgt = 2.2) => {
  VT(`${pid}Ring`, lay, r, r - 0.07, y0 + 0.01, y0 + 0.05, "pinR", { x, z }); VC(`${pid}Beam`, lay, 0.04, y0, y0 + hgt, "pinB", { x, z }); SPH(`${pid}Head`, lay, 0.13, x, R2(y0 + hgt + 0.08), z, "pinR");
};
const dots = (id, lay, a, b, y, n, mat = "route") => P({ id, layer: lay, shape: "sphere", size: [0.07], pos: [0, y, 0], at: Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n; return [R2(a[0] + (b[0] - a[0]) * t), 0, R2(a[1] + (b[1] - a[1]) * t)]; }), mat });
// 京元電子：總部新竹市（公道五路，120.99E 24.80N）；欣銓：新竹縣湖口（新竹工業區，121.06E 24.87N）；矽格：新竹縣竹東（121.09E 24.73N）
const [KYX, KYZ] = PT(120.99, 24.80), [ARX, ARZ] = PT(121.06, 24.87), [SGX, SGZ] = PT(121.09, 24.73);
LAY("tPinK", [1, 3, KYX, 1.5]); pin("tPK", "tPinK", KYX, KYZ, TOPT, 0.32, 1.8);
LAY("tPinA", [1, 3, ARX, 1.5]); pin("tPA", "tPinA", ARX, ARZ, TOPT, 0.32, 2.3);
LAY("tPinS", [1, 3, SGX, 1.5]); pin("tPS", "tPinS", SGX, SGZ, TOPT, 0.32, 1.4);
// 京元：海峽上的展示台（左），長條三層測試廠、橘色屋頂帶
const KX = TX - 6.2, KZ = -3.0;
LAY("tKyec", [6, 4, KX, 2]);
BOX("tKyDeck", "tKyec", KX - 2.9, KX + 2.9, TOPT - 0.2, TOPT, KZ - 1.7, KZ + 2.2, "band");
plant("ky", "tKyec", KX, KZ, 4.2, 1.9, 2.2, "roofMPI", TOPT, { sign: "sign-ftkyec", signW: 3.0, flag: "flag-TW", winRows: [0.3, 0.55, 0.8], flagW: 0.75 });
dots("tLeadK", "tKyec", [KX + 3.0, KZ - 0.4], [KYX - 0.35, KYZ + 0.05], TOPT + 0.05, 8);
// 欣銓：北邊外海展示台（右上），寬低廠房＋外牆鰭片、藍色屋頂帶
const AX = TX + 5.8, AZ = -5.2;
LAY("tArd", [6, 4, AX, 2]);
BOX("tArDeck", "tArd", AX - 2.8, AX + 2.8, TOPT - 0.2, TOPT, AZ - 1.5, AZ + 2.1, "band");
plant("ar", "tArd", AX, AZ, 3.8, 1.6, 1.6, "roofFF", TOPT, { sign: "sign-ftard", signW: 3.0, flag: "flag-TW", winRows: [0.62], flagW: 0.75, poleH: 2.4 });
P({ id: "arFin", layer: "tArd", shape: "box", size: [0.07, 1.3, 0.16], pos: [R2(AX - 1.75), R2(TOPT + 0.75), R2(AZ + 0.83)], at: Array.from({ length: 11 }, (_, i) => [R2(i * 0.35), 0, 0]), mat: "panel2" });
dots("tLeadA", "tArd", [AX - 2.9, AZ + 0.3], [ARX + 0.35, ARZ - 0.05], TOPT + 0.05, 8);
// 矽格：東邊外海展示台（右下），方正兩棟相連、青綠屋頂帶
const GX2 = TX + 6.0, GZ2 = 0.6;
LAY("tSig", [6, 4, GX2, 2]);
BOX("tSgDeck", "tSig", GX2 - 2.9, GX2 + 2.9, TOPT - 0.2, TOPT, GZ2 - 1.6, GZ2 + 2.2, "band");
plant("sg", "tSig", GX2 - 0.6, GZ2, 2.8, 1.8, 1.9, "roofCH", TOPT, { sign: "sign-ftsig", signW: 2.6, flag: "flag-TW", winRows: [0.35, 0.7], flagW: 0.75 });
BOX("sgB2", "tSig", GX2 + 0.8, GX2 + 2.3, TOPT, TOPT + 1.3, GZ2 - 0.7, GZ2 + 0.7, "clean"); BOX("sgB2r", "tSig", GX2 + 0.78, GX2 + 2.32, TOPT + 1.2, TOPT + 1.3, GZ2 - 0.72, GZ2 + 0.72, "roofCH");
dots("tLeadS", "tSig", [GX2 - 2.95, GZ2 - 0.3], [SGX + 0.35, SGZ + 0.05], TOPT + 0.05, 8);

// ═════ 站 G：AI 晶片測試座（大顆封裝＋HBM、主動溫控頭往下壓、冷卻水管）═════
const GX = 145, GD = 1.2;
LAY("gStand", [14, 1.2, GX, 0.6], true);
BOX("gStand", "gStand", GX - 7, GX + 7, 0, GD, -5, 5, "band"); BOX("gStandT", "gStand", GX - 7.1, GX + 7.1, GD - 0.08, GD, -5.1, 5.1, "steel2");
LAY("gBoard", [12, 0.6, GX, GD + 0.3]);
BOX("gPcb", "gBoard", GX - 6, GX + 6, GD, GD + 0.3, -4.4, 4.4, "pcb");
P({ id: "gTr", layer: "gBoard", shape: "box", size: [2.2, 0.006, 0.05], pos: [0, R2(GD + 0.304), 0], at: Array.from({ length: 16 }, (_, i) => [R2(GX + (i % 2 ? 4.6 : -4.6)), 0, R2(-3.5 + Math.floor(i / 2) * 1.0)]), mat: "gold" });
P({ id: "gCapB", layer: "gBoard", shape: "box", size: [0.3, 0.12, 0.16], pos: [0, R2(GD + 0.36), 0], at: Array.from({ length: 16 }, (_, i) => [R2(GX - 5.5 + (i % 8) * 1.55), 0, i < 8 ? -4.0 : 4.0]), mat: "cap" });
P({ id: "gIc", layer: "gBoard", shape: "box", size: [0.9, 0.1, 0.9], pos: [0, R2(GD + 0.35), 0], at: [[GX - 5, 0, -2.5], [GX + 5, 0, 2.5], [GX + 5, 0, -2.5]], mat: "ic" });
BOX("gSkL", "gBoard", GX - 3.8, GX - 3.2, GD + 0.3, GD + 1.0, -3.8, 3.8, "dark"); BOX("gSkR", "gBoard", GX + 3.2, GX + 3.8, GD + 0.3, GD + 1.0, -3.8, 3.8, "dark");
BOX("gSkF", "gBoard", GX - 3.2, GX + 3.2, GD + 0.3, GD + 1.0, 3.2, 3.8, "dark"); BOX("gSkB", "gBoard", GX - 3.2, GX + 3.2, GD + 0.3, GD + 1.0, -3.8, -3.2, "dark");
P({ id: "gSkGuide", layer: "gBoard", shape: "cyl", size: [0.14, 0.6], rot: V, pos: [0, R2(GD + 1.3), 0], at: [[GX - 3.5, 0, -3.5], [GX + 3.5, 0, 3.5]], mat: "steel2" });
P({ id: "gSkHinge", layer: "gBoard", shape: "cyl", size: [0.18, 0.9], rot: [0, 0, 0], pos: [R2(GX - 3.95), R2(GD + 0.9), 0], at: [[0, 0, -2.2], [0, 0, 2.2]], mat: "steel" });
BOX("gSkLatch", "gBoard", GX + 3.8, GX + 4.15, GD + 0.4, GD + 1.2, -0.6, 0.6, "steel"); BOX("gSkLatchT", "gBoard", GX + 3.55, GX + 4.15, GD + 1.05, GD + 1.2, -0.6, 0.6, "steel");
screws("gSkScr", "gBoard", [[GX - 3.5, 0, 3.5], [GX + 3.5, 0, -3.5], [GX, 0, 3.5], [GX, 0, -3.5]], GD + 1.02, 0.1);
LAY("gPkg", [6, 1, GX, GD + 1.2]);
const GS0 = GD + 0.6, GS1 = GS0 + 0.3;
BOX("gSub", "gPkg", GX - 3.1, GX + 3.1, GS0, GS1, -3.1, 3.1, "sub");
BOX("gInt", "gPkg", GX - 2.3, GX + 2.3, GS1, GS1 + 0.15, -1.8, 1.8, "si");
BOX("gDie", "gPkg", GX - 1.0, GX + 1.0, GS1 + 0.15, GS1 + 0.45, -1.4, 1.4, "si");
P({ id: "gHbm", layer: "gPkg", shape: "box", size: [0.8, 0.5, 1.2], pos: [0, R2(GS1 + 0.4), 0], at: [[GX - 1.7, 0, -0.75], [GX - 1.7, 0, 0.75], [GX + 1.7, 0, -0.75], [GX + 1.7, 0, 0.75]], mat: "hbm" });
P({ id: "gHbmL", layer: "gPkg", shape: "box", size: [0.82, 0.012, 1.22], pos: [0, 0, 0], at: [-1.7, 1.7].flatMap((dx) => [-0.75, 0.75].flatMap((dz) => [0.25, 0.37, 0.49, 0.61].map((dy) => [R2(GX + dx), R2(GS1 + dy), dz]))), mat: "seam" });
P({ id: "gSubCap", layer: "gPkg", shape: "box", size: [0.16, 0.08, 0.1], pos: [0, R2(GS1 + 0.04), 0], at: Array.from({ length: 20 }, (_, i) => [R2(GX - 2.8 + (i % 10) * 0.62), 0, i < 10 ? -2.6 : 2.6]), mat: "cap" });
LAY("gHead", [6, 4, GX, GD + 4]);
const GH0 = GS1 + 0.45 + 2.0;   // 溫控頭在上位時的底面（往下 2.0 壓到晶片）
BOX("gHPlate", "gHead", GX - 2.6, GX + 2.6, GH0, GH0 + 0.4, -2.6, 2.6, "steel");
BOX("gHBody", "gHead", GX - 2.2, GX + 2.2, GH0 + 0.4, GH0 + 1.6, -2.2, 2.2, "panel2");
VC("gHRod", "gHead", 0.35, GH0 + 1.6, GH0 + 2.6, "steel2", { x: GX, z: 0 });
BOX("gAtc", "gHead", GX - 2.4, GX + 2.4, GH0 + 2.6, GH0 + 4.0, -1.6, 1.6, "panel"); BOX("gAtcScr", "gHead", GX - 1.0, GX + 0.6, GH0 + 3.1, GH0 + 3.7, 1.6, 1.63, "screen");
for (let i = 0; i < 6; i++) BOX(`gAtcVent${i}`, "gHead", GX + 0.9, GX + 2.1, GH0 + 2.85 + i * 0.18, GH0 + 2.92 + i * 0.18, 1.6, 1.63, "dark");
P({ id: "gQc", layer: "gHead", shape: "cyl", size: [0.2, 0.4], rot: HX, pos: [R2(GX - 2.4), R2(GH0 + 1.0), 0], at: [[0, 0, 1.2], [0, 0, -1.2]], mat: "gold" });
PIPE("gHoseIn", "gHead", [[GX - 2.6, GH0 + 1.0, 1.2], [GX - 3.3, GH0 + 1.0, 1.2], [GX - 3.3, GH0 + 3.3, 1.2], [GX - 2.4, GH0 + 3.3, 1.2]], 0.16, "hose");
PIPE("gHoseOut", "gHead", [[GX - 2.6, GH0 + 1.0, -1.2], [GX - 3.3, GH0 + 1.0, -1.2], [GX - 3.3, GH0 + 3.3, -1.2], [GX - 2.4, GH0 + 3.3, -1.2]], 0.16, "hose");
// 支架：溫控頭沿兩根導柱上下（導柱固定在底座，頭上的滑套跟著動）
LAY("gFrame", [10, 8, GX, 5], true); P({ id: "gPost", layer: "gFrame", shape: "cyl", size: [0.22, R2(GH0 + 5 - GD)], rot: V, pos: [0, R2((GH0 + 5 + GD) / 2), 0], at: [[GX + 4.8, 0, -3.0], [GX + 4.8, 0, 3.0]], mat: "steel2" }); BOX("gTopBar", "gFrame", GX + 4.4, GX + 5.2, GH0 + 5, GH0 + 5.4, -3.4, 3.4, "band");
P({ id: "gSleeve", layer: "gHead", shape: "tube", size: [0.42, 0.24, 0.8], rot: V, pos: [0, R2(GH0 + 1.0), 0], at: [[GX + 4.8, 0, -3.0], [GX + 4.8, 0, 3.0]], mat: "dark" }); P({ id: "gArmH", layer: "gHead", shape: "box", size: [2.4, 0.4, 0.5], pos: [R2(GX + 3.4), R2(GH0 + 1.0), 0], at: [[0, 0, -2.6], [0, 0, 2.6]], mat: "steel" });
SPH("gHLed", "gHead", 0.12, GX + 2.25, GH0 + 1.2, 1.6, "lampG");
BOX("gHLabel", "gHead", GX - 1.2, GX + 1.2, GH0 + 0.7, GH0 + 1.2, 2.2, 2.23, "label");
LAY("gHot", [2.4, 0.3, GX, GS1 + 0.5]); BOX("gHotP", "gHot", GX - 0.95, GX + 0.95, GS1 + 0.46, GS1 + 0.48, -1.35, 1.35, "heater");

// ═════ 站 E：出貨（托盤疊＋綁帶、捲帶盤、防潮袋、紙箱、貨車）═════
const EX = 175;
LAY("eFloor", [20, 0.3, EX, 0.15], true); BOX("ePallet", "eFloor", EX - 9, EX - 2, 0, 0.5, -3, 3, "boxD");
P({ id: "ePalSlat", layer: "eFloor", shape: "box", size: [7, 0.06, 0.6], pos: [R2(EX - 5.5), 0.53, 0], at: Array.from({ length: 5 }, (_, i) => [0, 0, R2(-2.4 + i * 1.2)]), mat: "box" });
LAY("eTrays", [5, 2, EX - 7.5, 1.5]);
for (let k = 0; k < 5; k++) { const y0 = 0.56 + k * 0.42; tray(`et${k}`, "eTrays", EX - 7.6, 0, 3, 2, 1.0, y0, y0 + 0.38); }
P({ id: "eStrap", layer: "eTrays", shape: "box", size: [0.25, 2.3, 2.75], pos: [0, 1.7, 0], at: [[R2(EX - 8.6), 0, 0], [R2(EX - 6.6), 0, 0]], mat: "label" });
chips("eTop", "eTrays", [[EX - 8.6, -0.5], [EX - 7.6, -0.5], [EX - 6.6, -0.5], [EX - 8.6, 0.5], [EX - 7.6, 0.5]], 0.56 + 4 * 0.42 + 0.3, { s: 0.75, ls: 0.5 });
LAY("eReel", [4, 4, EX - 3.6, 2.5]);
P({ id: "eReelF", layer: "eReel", shape: "cyl", size: [1.9, 0.08], pos: [R2(EX - 3.6), 2.5, 0.45], mat: "reel" }); P({ id: "eReelB", layer: "eReel", shape: "cyl", size: [1.9, 0.08], pos: [R2(EX - 3.6), 2.5, -0.45], mat: "reel" });
P({ id: "eReelHub", layer: "eReel", shape: "cyl", size: [0.5, 0.95], pos: [R2(EX - 3.6), 2.5, 0], mat: "tapeW" });
P({ id: "eReelTape", layer: "eReel", shape: "tube", size: [1.45, 0.55, 0.82], pos: [R2(EX - 3.6), 2.5, 0], mat: "black" });
P({ id: "eReelWin", layer: "eReel", shape: "cyl", size: [0.26, 0.02], pos: [0, 0, 0.5], at: Array.from({ length: 6 }, (_, i) => [R2(EX - 3.6 + 1.05 * Math.cos(i * 60 * D2R)), R2(2.5 + 1.05 * Math.sin(i * 60 * D2R)), 0]), mat: "dark" });
BOX("eReelLbl", "eReel", EX - 2.75, EX - 2.15, 2.2, 2.8, 0.5, 0.52, "label");
BOX("eReelStd", "eReel", EX - 4.4, EX - 2.8, 0.5, 0.62, -0.8, 0.8, "steel2");
LAY("eBag", [3, 0.5, EX - 0.4, 0.8]); P({ id: "eBagB", layer: "eBag", shape: "sphere", size: [1], scale: [1.3, 0.22, 1.45], pos: [R2(EX - 0.4), 0.72, 0], mat: "bag" }); BOX("eBagSeal", "eBag", EX - 1.7, EX + 0.9, 0.5, 0.58, 1.35, 1.75, "bag");
P({ id: "eBagSealL", layer: "eBag", shape: "box", size: [2.5, 0.012, 0.05], pos: [R2(EX - 0.4), 0.585, 0], at: [[0, 0, 1.45], [0, 0, 1.6]], mat: "steel" });
BOX("eHic", "eBag", EX + 1.1, EX + 1.8, 0.5, 0.53, 0.4, 1.3, "label"); P({ id: "eHicDot", layer: "eBag", shape: "cyl", size: [0.1, 0.01], rot: V, pos: [0, 0.54, 0], at: [[EX + 1.45, 0, 0.6], [EX + 1.45, 0, 0.85], [EX + 1.45, 0, 1.1]], mat: "reel" });
BOX("eDes", "eBag", EX + 1.1, EX + 1.9, 0.5, 0.62, -1.1, -0.2, "tapeW"); BOX("eDesTxt", "eBag", EX + 1.25, EX + 1.75, 0.62, 0.63, -0.9, -0.4, "dark");
BOX("eBagLbl", "eBag", EX - 1.1, EX + 0.3, 0.9, 0.92, -0.6, 0.4, "label"); BOX("eBagWarn", "eBag", EX - 1.0, EX - 0.4, 0.9, 0.92, 0.6, 1.1, "warnY");
LAY("eBox", [4, 3, EX + 3.4, 1.6]);
BOX("eCarton", "eBox", EX + 1.8, EX + 5.0, 0.5, 3.0, -1.8, 1.8, "box"); BOX("eTape", "eBox", EX + 3.2, EX + 3.6, 3.0, 3.02, -1.8, 1.8, "tapeB");
BOX("eLbl", "eBox", EX + 2.2, EX + 4.0, 1.2, 2.3, 1.8, 1.82, "label"); BOX("eLblBar", "eBox", EX + 2.4, EX + 3.8, 1.35, 1.6, 1.82, 1.83, "black");
BOX("eArrow", "eBox", EX + 4.3, EX + 4.8, 2.0, 2.6, 1.8, 1.82, "boxD");
LAY("eTruck", [9, 5, EX + 11, 2.5]);
const TRX = EX + 11;
BOX("trBox", "eTruck", TRX - 3.0, TRX + 3.4, 1.2, 5.2, -2.0, 2.0, "truck"); BOX("trCab", "eTruck", TRX + 3.5, TRX + 5.6, 1.2, 4.0, -1.9, 1.9, "band");
BOX("trWin", "eTruck", TRX + 4.6, TRX + 5.62, 2.8, 3.8, -1.7, 1.7, "win"); BOX("trChassis", "eTruck", TRX - 3.0, TRX + 5.6, 0.8, 1.2, -1.8, 1.8, "dark");
P({ id: "trWheel", layer: "eTruck", shape: "cyl", size: [0.7, 0.5], pos: [0, 0.7, 0], at: [[TRX - 1.8, 0, 1.75], [TRX + 4.4, 0, 1.75], [TRX - 1.8, 0, -1.75], [TRX + 4.4, 0, -1.75]], mat: "tire" });
P({ id: "trHub", layer: "eTruck", shape: "cyl", size: [0.3, 0.52], pos: [0, 0.7, 0], at: [[TRX - 1.8, 0, 1.76], [TRX + 4.4, 0, 1.76]], mat: "steel2" });
BOX("trIn", "eTruck", TRX - 2.9, TRX - 2.85, 1.3, 5.1, -1.9, 1.9, "dark"); BOX("trFloor", "eTruck", TRX - 3.0, TRX + 3.3, 1.2, 1.3, -1.9, 1.9, "steel");
BOX("trDoorL", "eTruck", TRX - 3.1, TRX - 3.02, 1.4, 5.0, 2.0, 3.8, "panel2"); BOX("trDoorR", "eTruck", TRX - 3.1, TRX - 3.02, 1.4, 5.0, -3.8, -2.0, "panel2");
P({ id: "trHingeP", layer: "eTruck", shape: "cyl", size: [0.08, 0.4], rot: V, pos: [R2(TRX - 3.06), 0, 0], at: [[0, 2.0, 2.0], [0, 4.4, 2.0], [0, 2.0, -2.0], [0, 4.4, -2.0]], mat: "steel" });
BOX("trBumper", "eTruck", TRX - 3.4, TRX - 3.0, 0.7, 1.0, -1.9, 1.9, "dark"); BOX("trStripe", "eTruck", TRX - 3.0, TRX + 3.4, 2.4, 2.7, 2.0, 2.02, "tapeB");
SPH("trLamp", "eTruck", 0.18, TRX + 5.62, 1.6, 1.4, "lampY");

// ═════ 動作 ═════
actions.pickShuttle = { type: "vibrate", _說明: "第 0 幀：取放頭已經在進料托盤與測試座之間來回（示意）", parts: idsOf("pick"), axis: [1, 0, 0], amp: 0.6, freq: 0.5 };
actions.siteTest = { type: "pulse", parts: ["sLed"], color: "lampG", glow: 1, freq: 2.2, halo: 0.3 };
actions.testerLed = { type: "pulse", parts: ["tLed", "tScr"], color: "screen", glow: 0.8, freq: 1.6, halo: 0 };
actions.towerG = { type: "pulse", parts: ["hTower2"], color: "lampG", glow: 1, freq: 1.0, halo: 0.3 };
actions.sigUp = { type: "flow", _說明: "測試時：訊號亮點從測試機經排線、負載板走線進到測試座裡的晶片，再回到測試機", layer: "site", path: [[-0.7, 3.4, -5.95], [-0.7, DECK + 0.16, -5.6], [-0.7, DECK + 0.16, -2.9], [-0.3, DECK + 0.16, -1.2], [-0.3, PF + 0.3, 0]], n: 6, size: 0.1, shape: "dot", rate: 0.8, color: "sigC", track: false, free: true };
actions.sigBack = { type: "flow", layer: "site", path: [[0.3, PF + 0.3, 0], [0.3, DECK + 0.16, -1.2], [0.8, DECK + 0.16, -2.9], [0.8, DECK + 0.16, -5.6], [0.8, 3.4, -5.95]], n: 6, size: 0.1, shape: "dot", rate: 0.8, phase: 0.5, color: "lampY", track: false, free: true };
actions.doorOpen = { type: "rotate", _說明: "爐門繞左邊鉸鏈往外打開約 100 度，停住", parts: idsOf("door"), axis: [0, 1, 0], pivot: [DX0, 0, DZ], angle: -100, hold: true };
actions.doorOpen2 = { type: "rotate", _說明: "s5 再開門", parts: idsOf("door"), axis: [0, 1, 0], pivot: [DX0, 0, DZ], angle: -100, hold: true };
actions.doorClose = { type: "rotate", _說明: "關門", parts: idsOf("door"), axis: [0, 1, 0], pivot: [DX0, 0, DZ], angle: 100, hold: true };
actions.heatGlow = { type: "pulse", parts: ["oHeat", "oHeatV", "oMeterD"], color: "heaterC", glow: 1, freq: 0.8, halo: 0.4 };
actions.fanSpin = { type: "rotate", parts: idsOf("fan").filter((i) => i.startsWith("oBlade0")), axis: [0, 0, 1], pivot: [BX - 4.0, 11.25, -3.6], rps: 2, rampSpin: true };
actions.fanSpin2 = { type: "rotate", parts: idsOf("fan").filter((i) => i.startsWith("oBlade1")), axis: [0, 0, 1], pivot: [BX + 0.8, 11.25, -3.6], rps: 2, rampSpin: true };
actions.hotAir = { type: "flow", _說明: "熱風：加熱管加熱、風扇把熱空氣在各層老化板之間循環（往前吹過板面、沿門內側往下、再回到後牆）", layer: "oven", path: [[BX - 1.6, 11.0, -3.2], [BX - 1.6, 11.0, 3.4], [BX - 1.6, 1.5, 3.4], [BX - 1.6, 1.5, -3.2]], n: 5, lanes: 6, laneDir: [1, 0, 0], laneGap: 1.2, size: 0.17, shape: "dot", rate: 0.35, color: "heatC", track: false, free: true, jitter: 0.06, depth: true };
actions.bibLedAll = { type: "pulse", parts: idsOf("bibs").filter((i) => i.endsWith("Led")).concat(["boLed"]), color: "okC", glow: 0.8, freq: 1.2, halo: 0 };
actions.badBlink = { type: "pulse", parts: ["boBad", "boBadRing"], color: "badC", glow: 1, freq: 1.8, halo: 0.4 };
actions.cPress = { type: "vibrate", _說明: "壓蓋往下壓：彈簧針被壓縮一點（示意），錫球與針頭接觸", parts: [...idsOf("cLid"), ...idsOf("cChip")], axis: [0, 1, 0], amp: 0.03, freq: 1.2 };
actions.cSig = { type: "flow", _說明: "通電：電路板走線→彈簧針→錫球→晶片", layer: "cBoard", path: [[CX - 4.6, CB1 + 0.02, P0 + PP], [CX + P0, CB1 + 0.02, P0 + PP], [CX + P0, PIN1 + 0.1, P0 + PP]], n: 4, lanes: 5, laneDir: [0, 0, 1], laneGap: PP, size: 0.08, shape: "dot", rate: 0.9, color: "sigC", track: false, free: true, depth: true };
actions.cSig2 = { type: "flow", layer: "cBoard", path: [[CX + 4.6, CB1 + 0.02, P0 + PP], [CX - P0, CB1 + 0.02, P0 + PP], [CX - P0, PIN1 + 0.1, P0 + PP]], n: 4, lanes: 5, laneDir: [0, 0, 1], laneGap: PP, size: 0.08, shape: "dot", rate: 0.9, phase: 0.5, color: "sigC", track: false, free: true, depth: true };
actions.gHotGlow = { type: "pulse", _說明: "AI 晶片運算時發熱（示意）", parts: ["gHotP", "gDie"], color: "hotC", glow: 1, freq: 1.0, halo: 0.6 };
actions.gCool = { type: "flow", _說明: "進水（藍）：溫控模組 → 進水軟管 → 冷板（貼著晶片）", layer: "gHead", path: [[GX - 2.4, GH0 + 3.3, 1.2], [GX - 3.3, GH0 + 3.3, 1.2], [GX - 3.3, GH0 + 1.0, 1.2], [GX - 1.5, GH0 + 0.2, 1.2]], n: 5, size: 0.12, shape: "dot", rate: 0.4, color: "chillC", track: false, free: true };
actions.gCoolOut = { type: "flow", _說明: "出水（橘）：從冷板帶著熱流回溫控模組", layer: "gHead", path: [[GX - 1.5, GH0 + 0.2, -1.2], [GX - 3.3, GH0 + 1.0, -1.2], [GX - 3.3, GH0 + 3.3, -1.2], [GX - 2.4, GH0 + 3.3, -1.2]], n: 5, size: 0.13, shape: "dot", rate: 0.5, color: "heatC", track: false, free: true };
actions.gHLed = { type: "pulse", parts: ["gHLed"], color: "lampG", glow: 1, freq: 2, halo: 0.3 };
actions.ship = { type: "flow", _說明: "裝箱後從貨車後門送進車廂（下一集：IC 通路）", layer: "eBox", path: [[EX + 5.2, 2.0, 0], [EX + 9.0, 2.0, 0]], n: 4, size: 0.14, shape: "arrow", rate: 0.7, color: "routeC", track: false, free: true };
actions.kyPin = { type: "pulse", parts: ["tPKRing", "tPKHead"], color: "pinR", glow: 1, freq: 1.4, halo: 0.5 };
actions.arPin = { type: "pulse", parts: ["tPARing", "tPAHead"], color: "pinR", glow: 1, freq: 1.4, halo: 0.5 };
actions.sgPin = { type: "pulse", parts: ["tPSRing", "tPSHead"], color: "pinR", glow: 1, freq: 1.4, halo: 0.5 };

// ═════ 標註點 ═════
Object.assign(anchors, {
  handler: A("pick", [PICK0[0] - 0.3, NZ0 + 2.6, 0], -150, -110), socket: A("site", [-1.1, DECK + 0.75, 1.2], -160, 110), tester: A("tester", [2.6, 3.7, -4.2], 160, -100),
  inTray: A("inTray", [PICK0[0] - 2.1, PF + 0.3, 0], -120, -150), bin1: A("outTray", [5.6, PF, -3.2], -150, -100), bin2: A("outTray", [10.0, PF, 4.4], 150, 100), fail: A("outTray", [11.6, DECK + 1.1, 0.0], 150, 100),
  door: A("door", [BX + 2.2, 9.0, DZ + 0.4], 150, -100), bib: A("bibOut", [BX - 2.6, BIB_Y[OUT_K] + 0.5, 1.9], -150, -100), heater: A("heater", [BX - 3.4, 4.0, 3.6], -150, -90),
  bad: A("bibBad", [BAD[0][0], BIB_Y[OUT_K] + 0.6, BAD[0][1]], -160, -150),
  cLid: A("cLid", [CX + 2.0, SKT + 1.7, 1.5], 150, -100), cChip: A("cChip", [CX - 1.6, SPL1 + 0.1, 1.6], -200, 30), cPins: A("cPins", [CX + 1.5, PIN1, 1.5], 150, 90), cBody: A("cBody", [CX - 2.6, SKT, 2.6], -150, -90), contact: A("cChip", [CX + P0 + 2 * PP, SPL1, P0 + 6 * PP], 150, 100),
  kyFab: A("tKyec", [KX - 1.2, TOPT + 2.4, KZ + 0.95], -110, 130), arFab: A("tArd", [AX + 1.0, TOPT + 1.8, AZ + 0.8], 110, -140), sgFab: A("tSig", [GX2 + 0.8, TOPT + 1.6, GZ2 + 0.9], 140, 120),
  gPkg: A("gPkg", [GX - 1.7, GS1 + 0.65, 0.75], -150, 100), gHead: A("gHead", [GX + 2.2, GH0 + 1.4, 2.2], 150, -100),
  eReel: A("eReel", [EX - 3.6, 4.4, 0.5], -150, -90), eTrays: A("eTrays", [EX - 7.6, 2.9, 1.3], -150, -100), eBox: A("eBox", [EX + 3.4, 3.0, 1.8], 150, -100), eTruck: A("eTruck", [TRX, 5.2, 2.0], 150, -100),
});

const model = {
  name: "示意 最終測試站（分選機＋測試機＋測試座）、老化爐與老化板、老化插座爆炸分解、台灣三家專業測試廠（地圖＋廠房）、AI 晶片測試座與溫控頭、出貨包裝（示意，非特定廠牌／型號）",
  unit: "示意（機台示意比例；地圖另有示意比例）",
  size: { w: 40, h: 18, r: 0.6, t: 30 },
  palette, materials,
  partNames: { site: "測試座", pick: "取放頭", door: "爐門", bibOut: "老化板", cLid: "壓蓋", cChip: "晶片", cPins: "彈簧針", cBody: "插座本體" },
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 },
  camera: { stand: { d: 40, elev: 30, y: 3 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { DECK, PF, PICK0, NZ0, BX, BIB_Y, OUT_K, CX, CB1, SKT, TX, KYX, KYZ, ARX, ARZ, SGX, SGZ, KX, KZ, AX, AZ, GX2, GZ2, GX, GS1, GH0, EX, TRX, BIN1, BIN2, DROP },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`✔ model.json：${parts.length} 個零件、${parts.reduce((a, p) => a + Math.max(1, p.at?.length ?? 0), 0)} 個實體、${layers.length} 層`);
