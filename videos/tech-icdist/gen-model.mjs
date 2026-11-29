// node videos/tech-icdist/gen-model.mjs → 寫 videos/tech-icdist/model.json
// 2026/11/29 tech-icdist（IC 通路，系列 3；前一集 3-15 最終測試；下一集 3-11 銅箔基板）。構造照 physics-spec.md、模組清單照 visual-spec.md。全部示意，非特定廠牌／型號，不放商標。
// 站點（地板頂面 y＝0）：Q 測完出貨（x 0）｜A 原廠只接大單（x 30）｜B 通路拆小量（x 60）｜C 倉庫備貨、分批送（x 90）｜D 應用工程師到府（x 120）
//   E 帳期：貨先走、錢晚點（x 150）｜F 卡住的錢（x 180）｜V 台灣通路商展示台（x 210）｜N 晶片焊到主機板（下一集銅箔基板，x 240）
import fs from "node:fs";
import path from "node:path";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const palette = {
  floorC: "#C9D2DE", panel: "#F3F5F8", panel2: "#E2E8F0", seam: "#8E9BB0", band: "#24324C", steel: "#7D8CA6", steel2: "#A9B5C7", dark: "#3E4A60", darker: "#2A3142",
  lampY: "#F2B632", lampG: "#2FBF71", lampR: "#E5484D", screen: "#5B8DEF", rubber: "#2B2F36", gold: "#C9A24A",
  chipC: "#3C4456", chipTop: "#59647D", pinC: "#C7CCD6", padGold: "#E0B84E", trayC: "#2B2F36",
  boxC: "#C49A63", boxD: "#A07B48", tapeC: "#E3CFA0", labelC: "#FFFFFF", reelC: "#2F5F9E", reelT: "#1B1F27",
  pcbC: "#1E6B4E", pcbD: "#16523B", silk: "#F4F6FA", capC: "#C8A46A", cuC: "#C8794A", ppC: "#E0A43A",
  bldA: "#DCE3EC", bldB: "#B9C6D6", roofC: "#7C8BA1", winC: "#7FB2E5", doorC: "#4E5D75",
  truckC: "#F3F5F8", cabC: "#2F7FE0", vanC: "#14A38B", rackO: "#E5793A", rackB: "#2F5F9E",
  coinC: "#E5B83A", coinD: "#B8902A", billC: "#F6F1E3", billL: "#B9C2D0", calR: "#E5484D",
  orangeC: "#F08A24", crateC: "#B07A45", sigC: "#2FD3E0", goodC: "#2F7FE0", markC: "#E8613C", okC: "#14A38B", whiteP: "#FFFFFF",
};
const M = (kind, color, o = {}) => ({ kind, color, ...o });
const glowM = (c, op, ei = 1) => M("std", c, { emissive: c, ei, opacity: op, rough: 1, metal: 0 });
const materials = {
  floor: M("std", "floorC", { rough: 0.7, metal: 0.3, tex: "brushed", texScale: 3 }),
  panel: M("std", "panel", { rough: 0.55, metal: 0.05, env: 0.25 }), panel2: M("std", "panel2", { rough: 0.6, metal: 0.05, env: 0.2 }),
  seam: M("std", "seam", { rough: 0.6, metal: 0.3 }), band: M("std", "band", { rough: 0.4, metal: 0.3, env: 0.4 }),
  steel: M("std", "steel", { rough: 0.35, metal: 0.85, env: 0.5 }), steel2: M("std", "steel2", { rough: 0.3, metal: 0.8, env: 0.6, tex: "brushed", texScale: 2 }),
  dark: M("std", "dark", { rough: 0.5, metal: 0.4, env: 0.3 }), darker: M("std", "darker", { rough: 0.5, metal: 0.3, env: 0.3 }), rubber: M("std", "rubber", { rough: 0.9, metal: 0 }),
  gold: M("std", "gold", { rough: 0.3, metal: 0.9, env: 0.8 }), padGold: M("std", "padGold", { rough: 0.25, metal: 0.9, env: 0.9 }),
  lampY: M("std", "lampY", { emissive: "lampY", ei: 0.45, rough: 0.4, metal: 0 }), lampG: M("std", "lampG", { emissive: "lampG", ei: 0.45, rough: 0.4, metal: 0 }),
  lampR: M("std", "lampR", { emissive: "lampR", ei: 0.4, rough: 0.4, metal: 0 }), screen: M("std", "screen", { emissive: "screen", ei: 0.5, rough: 0.3, metal: 0 }),
  chip: M("std", "chipC", { rough: 0.3, metal: 0.5, env: 0.8 }), chipTop: M("std", "chipTop", { rough: 0.2, metal: 0.5, env: 0.9, tex: "traces", texScale: 0.6 }),
  pin: M("std", "pinC", { rough: 0.25, metal: 0.9, env: 0.9 }), tray: M("std", "trayC", { rough: 0.8, metal: 0 }),
  box: M("std", "boxC", { rough: 0.85, metal: 0 }), boxD: M("std", "boxD", { rough: 0.85, metal: 0 }), tape: M("std", "tapeC", { rough: 0.4, metal: 0, env: 0.3 }),
  label: M("std", "labelC", { rough: 0.7, metal: 0 }), reel: M("std", "reelC", { rough: 0.35, metal: 0, env: 0.5, opacity: 0.9 }), reelT: M("std", "reelT", { rough: 0.5, metal: 0.2 }),
  pcb: M("std", "pcbC", { rough: 0.45, metal: 0.1, env: 0.35, tex: "traces", texScale: 1.2 }), pcbD: M("std", "pcbD", { rough: 0.5, metal: 0.1 }), silk: M("std", "silk", { rough: 0.6, metal: 0 }),
  cap: M("std", "capC", { rough: 0.5, metal: 0.2 }), cu: M("std", "cuC", { rough: 0.3, metal: 0.9, env: 0.9 }), pp: M("std", "ppC", { rough: 0.35, metal: 0, env: 0.4 }),
  bldA: M("std", "bldA", { rough: 0.6, metal: 0.05, env: 0.2 }), bldB: M("std", "bldB", { rough: 0.6, metal: 0.05, env: 0.2 }), roof: M("std", "roofC", { rough: 0.5, metal: 0.4, env: 0.3 }),
  win: M("std", "winC", { rough: 0.1, metal: 0.3, env: 1.0, emissive: "winC", ei: 0.15 }), door: M("std", "doorC", { rough: 0.5, metal: 0.3 }),
  truck: M("std", "truckC", { rough: 0.4, metal: 0.2, env: 0.4 }), cab: M("std", "cabC", { rough: 0.3, metal: 0.4, env: 0.6 }), van: M("std", "vanC", { rough: 0.3, metal: 0.4, env: 0.6 }),
  rackO: M("std", "rackO", { rough: 0.45, metal: 0.4, env: 0.4 }), rackB: M("std", "rackB", { rough: 0.45, metal: 0.4, env: 0.4 }),
  coin: M("std", "coinC", { rough: 0.25, metal: 0.95, env: 1.0 }), coinD: M("std", "coinD", { rough: 0.3, metal: 0.9, env: 0.8 }),
  bill: M("std", "billC", { rough: 0.8, metal: 0 }), billL: M("std", "billL", { rough: 0.8, metal: 0 }), calR: M("std", "calR", { rough: 0.5, metal: 0 }),
  orange: M("std", "orangeC", { rough: 0.7, metal: 0 }), crate: M("std", "crateC", { rough: 0.85, metal: 0 }),
  sig: glowM("sigC", 1, 0.9), good: glowM("goodC", 1, 0.5), ok: glowM("okC", 1, 0.6), mark: M("std", "markC", { rough: 0.5, metal: 0, emissive: "markC", ei: 0.25 }), white: M("std", "whiteP", { rough: 0.7, metal: 0 }),
};
const parts = [], layers = [], anchors = {}, actions = {};
const P = (o) => { parts.push(o); return o; };
const LAY = (id, outline, bg) => layers.push({ id, z: 0, k: 0, outline, ...(bg ? { bg: true } : {}) });
const V = [90, 0, 0], HX = [0, 90, 0];
const BOX = (id, layer, x0, x1, y0, y1, z0, z1, mat, o = {}) => P({ id, layer, shape: "box", size: [R2(x1 - x0), R2(y1 - y0), R2(z1 - z0)], pos: [R2((x0 + x1) / 2), R2((y0 + y1) / 2), R2((z0 + z1) / 2)], mat, ...o });
const VC = (id, layer, R, y0, y1, mat, o = {}) => { const { x = 0, z = 0, ...r } = o; return P({ id, layer, shape: "cyl", size: [R, R2(y1 - y0)], rot: V, pos: [x, R2((y0 + y1) / 2), z], mat, ...r }); };
const ZC = (id, layer, R, z0, z1, x, y, mat, o = {}) => P({ id, layer, shape: "cyl", size: [R, R2(Math.abs(z1 - z0))], pos: [x, y, R2((z0 + z1) / 2)], mat, ...o });
const SPH = (id, layer, r, x, y, z, mat, o = {}) => P({ id, layer, shape: "sphere", size: [r], pos: [x, y, z], mat, ...o });
const A = (layer, p, dx, dy) => ({ layer, p, dx, dy });
const grid = (nx, nz, px, pz, x0 = 0, z0 = 0) => Array.from({ length: nx * nz }, (_, i) => [R2(x0 + ((i % nx) - (nx - 1) / 2) * px), 0, R2(z0 + (Math.floor(i / nx) - (nz - 1) / 2) * pz)]);

// ═════ 共用零件 ═════
// 晶片（QFP 樣式）：黑色本體＋頂面＋四邊接腳＋一號腳圓點；(x,y,z)＝底面中心，w＝邊長
const CHIP = (id, layer, x, y, z, w = 1.2, t = 0.22) => {
  BOX(`${id}b`, layer, x - w / 2, x + w / 2, y + 0.03, y + 0.03 + t, z - w / 2, z + w / 2, "chip");
  BOX(`${id}t`, layer, x - w / 2 + 0.06, x + w / 2 - 0.06, y + 0.03 + t, y + 0.04 + t, z - w / 2 + 0.06, z + w / 2 - 0.06, "chipTop");
  const n = Math.max(4, Math.round(w / 0.16)), pp = (w - 0.2) / (n - 1), pl = 0.14;
  P({ id: `${id}px`, layer, shape: "box", size: [0.05, 0.03, pl], pos: [x, R2(y + 0.05), z], at: Array.from({ length: n * 2 }, (_, i) => [R2(-w / 2 + 0.1 + (i % n) * pp), 0, R2(i < n ? -w / 2 - pl / 2 + 0.02 : w / 2 + pl / 2 - 0.02)]), mat: "pin" });
  P({ id: `${id}pz`, layer, shape: "box", size: [pl, 0.03, 0.05], pos: [x, R2(y + 0.05), z], at: Array.from({ length: n * 2 }, (_, i) => [R2(i < n ? -w / 2 - pl / 2 + 0.02 : w / 2 + pl / 2 - 0.02), 0, R2(-w / 2 + 0.1 + (i % n) * pp)]), mat: "pin" });
  P({ id: `${id}d`, layer, shape: "cyl", size: [R2(w * 0.06), 0.01], rot: V, pos: [R2(x - w * 0.32), R2(y + 0.045 + t), R2(z - w * 0.32)], mat: "silk" });
};
// 紙箱：本體＋封箱膠帶（頂面一條、前後各垂下一段）＋前面白標籤＋條碼
const CARTON = (id, layer, x, y, z, w = 1.6, h = 1.2, d = 1.4) => {
  BOX(`${id}b`, layer, x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2, "box");
  BOX(`${id}e`, layer, x - w / 2 - 0.01, x + w / 2 + 0.01, y + h - 0.04, y + h + 0.005, z - 0.01, z + 0.01, "boxD");
  BOX(`${id}tp`, layer, x - 0.16, x + 0.16, y + h, y + h + 0.015, z - d / 2 - 0.01, z + d / 2 + 0.01, "tape");
  BOX(`${id}tf`, layer, x - 0.16, x + 0.16, y + h - 0.35, y + h + 0.01, z + d / 2, z + d / 2 + 0.015, "tape");
  BOX(`${id}lb`, layer, x - w * 0.36, x - w * 0.02, y + h * 0.18, y + h * 0.5, z + d / 2, z + d / 2 + 0.012, "label");
  P({ id: `${id}bc`, layer, shape: "box", size: [0.025, R2(h * 0.18), 0.006], pos: [0, R2(y + h * 0.3), R2(z + d / 2 + 0.016)], at: Array.from({ length: 9 }, (_, i) => [R2(x - w * 0.33 + i * w * 0.035), 0, 0]), mat: "darker" });
};
// 捲盤（料帶捲）：立在 xy 平面，兩片藍色盤＋中間黑色料帶＋軸心＋減重孔
const REEL = (id, layer, x, y, z, R = 0.9) => {
  ZC(`${id}f`, layer, R, -0.03, 0.03, x, y + R, "reel", { at: [[0, 0, -0.22], [0, 0, 0.22]] });
  ZC(`${id}t`, layer, R2(R * 0.78), -0.2, 0.2, x, y + R, "reelT");
  ZC(`${id}h`, layer, R2(R * 0.22), -0.27, 0.27, x, y + R, "white");
  P({ id: `${id}o`, layer, shape: "cyl", size: [R2(R * 0.1), 0.07], pos: [x, R2(y + R), z], at: [0, 1, 2, 3, 4, 5].map((k) => [R2(Math.cos(k * Math.PI / 3) * R * 0.5), R2(Math.sin(k * Math.PI / 3) * R * 0.5), 0.23]), mat: "white" });
};
// 建築物：牆＋屋簷女兒牆＋窗格＋門＋屋頂空調箱；(x0..x1, z0..z1) 底面
const BLD = (id, layer, x0, x1, z0, z1, h, mat = "bldA", o = {}) => {
  BOX(`${id}w`, layer, x0, x1, 0, h, z0, z1, mat);
  BOX(`${id}r`, layer, x0 - 0.1, x1 + 0.1, h, h + 0.25, z0 - 0.1, z1 + 0.1, "roof");
  const nx = o.nx ?? Math.max(2, Math.floor((x1 - x0) / 1.4)), ny = o.ny ?? Math.max(1, Math.floor((h - 1.6) / 1.3));
  const wx = (x1 - x0) / nx;
  P({ id: `${id}g`, layer, shape: "box", size: [R2(wx * 0.6), 0.6, 0.04], pos: [0, 0, R2(z1 + 0.02)], at: Array.from({ length: nx * ny }, (_, i) => [R2(x0 + wx * ((i % nx) + 0.5)), R2(h - 0.9 - Math.floor(i / nx) * 1.3), 0]), mat: "win" });
  const dx = o.door ?? (x0 + x1) / 2, dw = o.dw ?? 1.4;
  BOX(`${id}d`, layer, dx - dw / 2, dx + dw / 2, 0, o.dh ?? 1.5, z1, z1 + 0.05, "door");
  P({ id: `${id}ds`, layer, shape: "box", size: [R2(dw - 0.1), 0.04, 0.02], pos: [dx, 0, R2(z1 + 0.06)], at: Array.from({ length: 6 }, (_, i) => [0, R2(0.2 + i * 0.22), 0]), mat: "steel2" });
  if (o.ac !== false) P({ id: `${id}ac`, layer, shape: "box", size: [0.9, 0.5, 0.7], pos: [0, R2(h + 0.5), R2((z0 + z1) / 2)], at: [[R2(x0 + (x1 - x0) * 0.3), 0, 0], [R2(x0 + (x1 - x0) * 0.7), 0, 0]], mat: "steel2" });
};
// 貨車／廂型車：沿 x 朝右；(x 車尾, z 中心)；len 總長
const TRUCK = (id, layer, x, z, len = 6, mat = "cab", box = true) => {
  const cl = Math.min(1.7, len * 0.3), bl = len - cl, wz = 0.95;
  BOX(`${id}ch`, layer, x, x + len, 0.45, 0.65, z - wz, z + wz, "darker");
  if (box) { BOX(`${id}bx`, layer, x, x + bl - 0.1, 0.65, 2.75, z - 1.05, z + 1.05, "truck"); BOX(`${id}st`, layer, x, x + bl - 0.1, 0.9, 1.05, z + 1.05, z + 1.07, mat); BOX(`${id}rd`, layer, x - 0.02, x, 0.8, 2.6, z - 0.95, z + 0.95, "steel2"); }
  else BOX(`${id}bd`, layer, x, x + bl - 0.1, 0.65, 0.85, z - 1.05, z + 1.05, "steel");
  BOX(`${id}cb`, layer, x + bl, x + len, 0.65, 2.2, z - 1.0, z + 1.0, mat);
  BOX(`${id}ws`, layer, x + len - 0.02, x + len + 0.01, 1.45, 2.05, z - 0.85, z + 0.85, "win");
  BOX(`${id}sw`, layer, x + bl + 0.25, x + len - 0.3, 1.45, 2.0, z + 1.0, z + 1.02, "win");
  P({ id: `${id}hl`, layer, shape: "box", size: [0.03, 0.18, 0.3], pos: [R2(x + len + 0.01), 0.95, z], at: [[0, 0, -0.65], [0, 0, 0.65]], mat: "lampY" });
  const wa = [[0.9, 0, -1.0], [0.9, 0, 1.0], [R2(len - 0.8), 0, -1.0], [R2(len - 0.8), 0, 1.0]].concat(len > 5 ? [[2.0, 0, -1.0], [2.0, 0, 1.0]] : []);
  P({ id: `${id}wh`, layer, shape: "cyl", size: [0.42, 0.28], pos: [x, 0.42, z], at: wa, mat: "rubber" });
  P({ id: `${id}hb`, layer, shape: "cyl", size: [0.2, 0.32], pos: [x, 0.42, z], at: wa, mat: "steel2" });
};
// 棧板：木條＋底腳
const PALLET = (id, layer, x, z, w = 3.4, d = 3.0) => {
  P({ id: `${id}k`, layer, shape: "box", size: [0.4, 0.22, d], pos: [x, 0.11, z], at: [-1, 0, 1].map((i) => [R2(i * (w / 2 - 0.2)), 0, 0]), mat: "crate" });
  P({ id: `${id}s`, layer, shape: "box", size: [w, 0.06, 0.4], pos: [x, 0.25, z], at: Array.from({ length: 5 }, (_, i) => [0, 0, R2(-d / 2 + 0.2 + i * (d - 0.4) / 4)]), mat: "crate" });
};
// 硬幣疊
const COINS = (id, layer, x, z, y0, n, r = 0.42) => {
  VC(`${id}c`, layer, r, y0, y0 + n * 0.09, "coin", { x, z });
  P({ id: `${id}g`, layer, shape: "cyl", size: [R2(r + 0.005), 0.012], rot: V, pos: [x, 0, z], at: Array.from({ length: n }, (_, i) => [0, R2(y0 + 0.09 * (i + 1)), 0]), mat: "coinD" });
  VC(`${id}f`, layer, R2(r * 0.7), y0 + n * 0.09, y0 + n * 0.09 + 0.008, "coinD", { x, z });
};
// 道路（光點、箭頭流動的貼地面）
const ROAD = (id, layer, x0, x1, z0, z1) => { BOX(`${id}`, layer, x0, x1, 0, 0.06, z0, z1, "dark"); P({ id: `${id}m`, layer, shape: "box", size: [0.6, 0.01, 0.08], pos: [0, 0.065, R2((z0 + z1) / 2)], at: Array.from({ length: Math.floor((x1 - x0) / 1.2) }, (_, i) => [R2(x0 + 0.6 + i * 1.2), 0, 0]), mat: "white" }); };

// ═════ 地板 ═════
LAY("floor", [300, 2, 120, 0], true);
P({ id: "floor", layer: "floor", shape: "slab", size: [300, 0.5, 44], r: 0.2, pos: [120, -0.25, 0], mat: "floor" });
P({ id: "floorSeam", layer: "floor", shape: "slab", size: [300, 0.04, 0.1], pos: [120, 0.01, 0], at: Array.from({ length: 7 }, (_, i) => [0, 0, -16 + i * 5.3]), mat: "seam" });

// ═════ 站 Q：測完出貨（x 0）：分選機出料口 → 托盤裡一排排晶片 → 裝進紙箱 → 箱子要往哪送？ ═════
const QX = 0;
LAY("qMach", [8, 4, QX - 4, 2]);
BOX("qmBody", "qMach", QX - 8, QX - 2.4, 0, 3.4, -2.2, 2.2, "panel"); BOX("qmBand", "qMach", QX - 8, QX - 2.4, 2.6, 2.75, -2.21, 2.21, "band");
BOX("qmWin", "qMach", QX - 7.4, QX - 3.6, 1.2, 2.4, 2.2, 2.23, "win"); BOX("qmScr", "qMach", QX - 7.6, QX - 6.4, 2.85, 3.25, 2.2, 2.24, "screen");
BOX("qmSlot", "qMach", QX - 2.45, QX - 2.35, 0.9, 1.3, -1.2, 1.2, "darker");
VC("qmPole", "qMach", 0.05, 3.4, 4.2, "steel", { x: QX - 3.0, z: -1.8 });
VC("qmLampG", "qMach", 0.16, 4.2, 4.5, "lampG", { x: QX - 3.0, z: -1.8 }); VC("qmLampY", "qMach", 0.16, 4.5, 4.8, "lampY", { x: QX - 3.0, z: -1.8 });
P({ id: "qmFoot", layer: "qMach", shape: "cyl", size: [0.18, 0.12], rot: V, pos: [QX - 5.2, 0.06, 0], at: [[-2.5, 0, -1.9], [2.5, 0, -1.9], [-2.5, 0, 1.9], [2.5, 0, 1.9]], mat: "rubber" });
// 出料桌＋托盤（3×4 顆晶片）
LAY("qTable", [5, 1, QX + 0.4, 0.5]);
BOX("qtTop", "qTable", QX - 2.4, QX + 3.2, 0.95, 1.05, -1.8, 1.8, "steel2");
P({ id: "qtLeg", layer: "qTable", shape: "box", size: [0.14, 0.95, 0.14], pos: [QX, 0.475, 0], at: [[-2.2, 0, -1.6], [3.0, 0, -1.6], [-2.2, 0, 1.6], [3.0, 0, 1.6]], mat: "steel" });
LAY("qTray", [3, 0.4, QX, 1.2]);
BOX("qtrBase", "qTray", QX - 1.5, QX + 1.5, 1.05, 1.17, -1.15, 1.15, "tray");
P({ id: "qtrRib", layer: "qTray", shape: "box", size: [2.98, 0.08, 0.04], pos: [QX, 1.2, 0], at: [-0.85, -0.3, 0.3, 0.85].map((z) => [0, 0, R2(z - 0.27 * Math.sign(z))]), mat: "tray" });
for (let i = 0; i < 12; i++) CHIP(`qc${i}`, "qTray", R2(QX - 1.05 + (i % 4) * 0.7), 1.14, R2(-0.6 + Math.floor(i / 4) * 0.6), 0.48, 0.12);
// 紙箱（敞開待裝）＋要去的地方：遠處的組裝廠（鉤子問「怎麼送到工廠？」）
LAY("qBox", [2, 1.6, QX + 5, 0.8]);
BOX("qbB", "qBox", QX + 4.0, QX + 6.0, 0, 1.4, -1.0, 1.0, "box");
BOX("qbFl", "qBox", QX + 4.0, QX + 6.0, 1.4, 1.43, 1.0, 1.7, "boxD", { rot: [-30, 0, 0] });
BOX("qbFr", "qBox", QX + 4.0, QX + 6.0, 1.4, 1.43, -1.7, -1.0, "boxD", { rot: [30, 0, 0] });
BOX("qbLb", "qBox", QX + 4.3, QX + 5.0, 0.3, 0.8, 1.0, 1.015, "label");
LAY("qFab", [6, 4, QX + 12, 2]);
BLD("qf", "qFab", QX + 9.5, QX + 14.5, -5.5, -2.5, 3.2, "bldB", { nx: 3, ny: 1 });
LAY("qRoad", [12, 0.1, QX + 6, 0]);
ROAD("qrd", "qRoad", QX + 3.2, QX + 13.5, 1.7, 2.7);
actions.qLamp = { type: "pulse", _說明: "分選機綠燈：測過了", parts: ["qmLampG"], color: "lampG", glow: 0.9, freq: 1.2, halo: 0 };
actions.qGo = { type: "flow", _說明: "貨往工廠的方向（箭頭貼著路面）", layer: "qRoad", path: [[QX + 3.6, 0.1, 2.2], [QX + 12.8, 0.1, 2.2]], n: 3, size: 0.32, shape: "arrow", rate: 0.5, color: "goodC", track: false };

// ═════ 站 A：原廠只接大單（x 30）：原廠大樓 → 大貨車整車 → 大客戶大廠；前面的小工廠等著（門關著） ═════
const AX = 30;
LAY("aFab", [8, 6, AX - 8, 3]);
BLD("af", "aFab", AX - 12, AX - 4.5, -6, -1.5, 5.2, "bldA", { nx: 5, ny: 3, door: AX - 5.6, dw: 1.8, dh: 2.4 });
VC("afStack", "aFab", 0.35, 5.2, 7.2, "steel2", { x: AX - 10.5, z: -4.5 }); VC("afStackB", "aFab", 0.38, 6.6, 6.9, "mark", { x: AX - 10.5, z: -4.5 });
LAY("aBig", [8, 6, AX + 8, 3]);
BLD("ab", "aBig", AX + 4.5, AX + 12, -6, -1.5, 4.6, "bldB", { nx: 5, ny: 2, door: AX + 5.6, dw: 1.8, dh: 2.4 });
LAY("aRoad", [17, 0.1, AX, 0]);
ROAD("ard", "aRoad", AX - 5.2, AX + 5.2, -1.3, 0.9);
LAY("aTruck", [7, 3, AX - 3, 1.5]);
TRUCK("at", "aTruck", AX - 4.8, -0.2, 6.2, "cab", false);
for (let L = 0; L < 2; L++) for (let i = 0; i < 4; i++) CARTON(`atc${L}${i}`, "aTruck", R2(AX - 4.2 + i * 1.02), R2(0.85 + L * 0.8), -0.2, 0.95, 0.78, 1.9);
P({ id: "atStrap", layer: "aTruck", shape: "box", size: [0.06, 1.72, 2.02], pos: [0, 1.71, -0.2], at: [AX - 3.7, AX - 1.66].map((x) => [R2(x), 0, 0]), mat: "lampY" });
LAY("aSmall", [4, 2.4, AX + 2, 1.2]);
BLD("as", "aSmall", AX + 0.4, AX + 3.8, 2.6, 5.2, 2.2, "bldA", { nx: 2, ny: 1, dw: 1.1, dh: 1.4, ac: false });
VC("asLamp", "aSmall", 0.14, 2.2, 2.5, "lampY", { x: AX + 3.4, z: 4.9 });
actions.aWait = { type: "pulse", _說明: "小工廠等料：黃燈閃", parts: ["asLamp"], color: "lampY", glow: 0.9, freq: 1.4, halo: 0 };

// ═════ 站 B：通路拆小量（x 60）：大棧板（整車）→ 拆箱台＋輸送帶 → 小箱 → 三台小廂型車往三家小工廠；旁邊一箱柳丁（批發商比喻） ═════
const BX = 60;
LAY("bPal", [4, 2.4, BX - 6, 1.2]);
PALLET("bp", "bPal", BX - 5.6, 0, 3.4, 3.0);
const BPN = [];
for (let L = 0; L < 2; L++) for (let i = 0; i < 4; i++) { const id = `bPB${L * 4 + i}`; LAY(id, [1.6, 1.2, BX - 6.2, 0.9]); CARTON(id, id, R2(BX - 6.4 + (i % 2) * 1.6), R2(0.28 + L * 1.2), R2(-0.7 + Math.floor(i / 2) * 1.4), 1.55, 1.18, 1.35); BPN.push(id); }
LAY("bConv", [10, 1, BX + 1.2, 0.8]);
BOX("bcBed", "bConv", BX - 3.8, BX + 6.2, 0.9, 1.0, -0.8, 0.8, "band");
BOX("bcRail", "bConv", BX - 3.8, BX + 6.2, 1.0, 1.25, -0.9, -0.8, "steel", { at: [[0, 0, 0], [0, 0, 1.7]] });
P({ id: "bcLeg", layer: "bConv", shape: "box", size: [0.14, 0.9, 0.14], pos: [BX, 0.45, 0], at: [-3.5, -0.3, 2.9, 5.9].flatMap((x) => [[x, 0, -0.65], [x, 0, 0.65]]), mat: "steel" });
const BR = 12;
for (let i = 0; i < BR; i++) { ZC(`bRol${i}`, "bConv", 0.09, -0.75, 0.75, R2(BX - 3.5 + i * 0.85), 1.08, "steel2"); BOX(`bRolMk${i}`, "bConv", R2(BX - 3.52 + i * 0.85), R2(BX - 3.48 + i * 0.85), 1.16, 1.18, -0.2, 0.2, "mark"); actions[`bRS${i}`] = { type: "rotate", parts: [`bRol${i}`, `bRolMk${i}`], axis: [0, 0, -1], pivot: [R2(BX - 3.5 + i * 0.85), 1.08, 0], rps: 0.6, rampSpin: true }; }
const BS = [];
for (let k = 0; k < 6; k++) { const id = `bSB${k}`; LAY(id, [0.8, 0.6, BX - 2.8 + k * 1.5, 1.5]); CARTON(id, id, R2(BX - 2.8 + k * 1.5), 1.17, 0, 0.8, 0.6, 0.72); BS.push(id); }
actions.bFlow = { type: "flow", _說明: "小箱沿輸送帶往右走（箭頭）", layer: "bConv", path: [[BX - 3.4, 1.27, -0.45], [BX + 6.0, 1.27, -0.45]], n: 4, size: 0.22, shape: "arrow", rate: 0.5, color: "goodC", track: false };
LAY("bVans", [6, 2.5, BX + 9.5, 1.2]);
for (let k = 0; k < 3; k++) TRUCK(`bv${k}`, "bVans", BX + 6.5, R2(-4.4 + k * 3.1), 3.6, "van");
LAY("bCrate", [2, 1.2, BX - 6.2, 0.6]);
BOX("bkBox", "bCrate", BX - 7.4, BX - 5.2, 0, 0.7, 2.4, 3.8, "crate");
P({ id: "bkSlat", layer: "bCrate", shape: "box", size: [2.22, 0.06, 0.02], pos: [BX - 6.3, 0, 3.81], at: [0.2, 0.45].map((y) => [0, y, 0]), mat: "boxD" });
P({ id: "bkOr", layer: "bCrate", shape: "sphere", size: [0.3], pos: [BX - 6.3, 0.8, 3.1], at: grid(3, 2, 0.66, 0.62), mat: "orange" });
P({ id: "bkOr2", layer: "bCrate", shape: "sphere", size: [0.3], pos: [BX - 6.3, 1.12, 3.1], at: grid(2, 1, 0.66, 0.62), mat: "orange" });

// ═════ 站 C：倉庫備貨、分批送（x 90）：三格貨架（捲盤＋紙箱）→ 搬運車 → 工廠產線旁的料架（空了→一批批補滿） ═════
const CX = 90;
LAY("cRack", [9, 6, CX - 4, 3]);
for (const x of [-8.5, -5.5, -2.5, 0.5]) for (const z of [-3.6, -1.8]) BOX(`cU${x}_${z}`, "cRack", CX + x - 0.08, CX + x + 0.08, 0, 5.6, z - 0.08, z + 0.08, "rackB");
P({ id: "cBeam", layer: "cRack", shape: "box", size: [9.1, 0.18, 0.1], pos: [CX - 4, 0, -1.78], at: [0.4, 2.2, 4.0].map((y) => [0, y, 0]), mat: "rackO" });
P({ id: "cBeamB", layer: "cRack", shape: "box", size: [9.1, 0.18, 0.1], pos: [CX - 4, 0, -3.62], at: [0.4, 2.2, 4.0].map((y) => [0, y, 0]), mat: "rackO" });
P({ id: "cDeck", layer: "cRack", shape: "box", size: [9.0, 0.04, 1.8], pos: [CX - 4, 0, -2.7], at: [0.51, 2.31, 4.11].map((y) => [0, y, 0]), mat: "steel2" });
P({ id: "cBrace", layer: "cRack", shape: "box", size: [0.05, 2.2, 0.05], pos: [CX, 1.4, -2.7], at: [-8.5, -5.5, -2.5, 0.5].map((x) => [x, 0, 0]), rot: [35, 0, 0], mat: "rackB" });
for (let b = 0; b < 3; b++) {
  const x0 = CX - 7.0 + b * 3;
  CARTON(`cr0_${b}a`, "cRack", R2(x0 - 0.6), 0.53, -2.7, 1.1, 1.0, 1.5); CARTON(`cr0_${b}b`, "cRack", R2(x0 + 0.65), 0.53, -2.7, 1.1, 1.0, 1.5);
  for (let r = 0; r < 3; r++) REEL(`cr1_${b}_${r}`, "cRack", R2(x0 - 0.9 + r * 0.9), 2.33, -2.5, 0.42);
  CARTON(`cr2_${b}`, "cRack", x0, 4.13, -2.7, 2.2, 0.9, 1.5);
}
LAY("cLine", [6, 3, CX + 6, 1.5]);
BOX("clBody", "cLine", CX + 4.0, CX + 10.0, 0, 1.6, -2.0, -0.2, "panel"); BOX("clBand", "cLine", CX + 4.0, CX + 10.0, 1.2, 1.3, -0.21, -0.19, "band");
BOX("clCov", "cLine", CX + 4.3, CX + 9.7, 1.6, 2.5, -1.9, -0.3, "win");
BOX("clScr", "cLine", CX + 8.8, CX + 9.8, 1.7, 2.3, -0.2, -0.17, "screen");
LAY("cShelf", [3, 2, CX + 6, 1]);
P({ id: "csPost", layer: "cShelf", shape: "box", size: [0.08, 2.2, 0.08], pos: [CX + 6.5, 1.1, 1.3], at: [[-1.6, 0, -0.6], [1.6, 0, -0.6], [-1.6, 0, 0.6], [1.6, 0, 0.6]], mat: "steel" });
P({ id: "csDeck", layer: "cShelf", shape: "box", size: [3.3, 0.05, 1.3], pos: [CX + 6.5, 0, 1.3], at: [[0, 0.3, 0], [0, 1.3, 0]], mat: "rackO" });
const CB = [];
for (let k = 0; k < 4; k++) { const id = `cSB${k}`; LAY(id, [1.4, 0.8, CX + 5.7 + (k % 2) * 1.6, 1]); CARTON(id, id, R2(CX + 5.7 + (k % 2) * 1.6), k < 2 ? 0.33 : 1.33, 1.3, 1.3, 0.7, 1.1); CB.push(id); }
LAY("cCart", [2.4, 1.8, CX - 2, 0.9]);
BOX("ccDeck", "cCart", CX - 3.2, CX - 0.8, 0.35, 0.5, 0.6, 2.2, "rackB");
BOX("ccHand", "cCart", CX - 3.3, CX - 3.2, 0.5, 1.6, 0.6, 2.2, "steel");
ZC("ccWh", "cCart", 0.16, -0.1, 0.1, CX - 2, 0.16, "rubber", { at: [[-1.0, 0, -0.7], [1.0, 0, -0.7], [-1.0, 0, 0.7], [1.0, 0, 0.7]], pos: [CX - 2, 0.16, 1.4] });
LAY("cLoad", [2, 0.8, CX - 2, 0.9]);
CARTON("ccc0", "cLoad", CX - 2.5, 0.5, 1.4, 0.9, 0.7, 1.1); CARTON("ccc1", "cLoad", CX - 1.5, 0.5, 1.4, 0.9, 0.7, 1.1);
LAY("cRoad", [10, 0.1, CX + 1, 0]);
ROAD("crd", "cRoad", CX - 4.0, CX + 4.6, 2.4, 3.2);
actions.cGo = { type: "flow", _說明: "倉庫往產線分批送（箭頭）", layer: "cRoad", path: [[CX - 3.6, 0.1, 2.8], [CX + 4.2, 0.1, 2.8]], n: 3, size: 0.26, shape: "arrow", rate: 0.5, color: "goodC", track: false };

// ═════ 站 D：應用工程師到府（x 120）：工作桌＋開發板（走線、銲墊、過孔、排針）＋晶片落進插座＋筆電＋示波器；後面停著工程師的車 ═════
const DX = 120;
LAY("dDesk", [8, 1.2, DX, 0.6]);
BOX("ddTop", "dDesk", DX - 4.2, DX + 4.2, 1.1, 1.22, -2.0, 2.0, "panel2"); BOX("ddEdge", "dDesk", DX - 4.2, DX + 4.2, 1.06, 1.1, 1.95, 2.0, "band");
P({ id: "ddLeg", layer: "dDesk", shape: "box", size: [0.14, 1.06, 0.14], pos: [DX, 0.53, 0], at: [[-4.0, 0, -1.8], [4.0, 0, -1.8], [-4.0, 0, 1.8], [4.0, 0, 1.8]], mat: "steel" });
P({ id: "ddMat", layer: "dDesk", shape: "box", size: [4.6, 0.02, 2.8], pos: [DX - 0.4, 1.23, 0.3], mat: "darker" });
LAY("dBoard", [3.2, 0.4, DX - 0.4, 1.4]);
BOX("dbB", "dBoard", DX - 2.0, DX + 1.2, 1.24, 1.32, -0.9, 1.3, "pcb");
const DTR = [[-1.7, -0.55, -0.4, -0.55], [-1.7, -0.25, -0.4, -0.25], [-1.7, 0.05, -0.4, 0.05], [-1.7, 0.35, -0.4, 0.35], [0.4, -0.4, 1.0, -0.7], [0.4, 0.5, 1.0, 0.9], [-0.4, 0.75, 0.4, 1.1]];
DTR.forEach(([x0, z0, x1, z1], i) => { const L = Math.hypot(x1 - x0, z1 - z0); P({ id: `dbT${i}`, layer: "dBoard", shape: "box", size: [R2(L), 0.012, 0.05], pos: [R2(DX + (x0 + x1) / 2), 1.326, R2((z0 + z1) / 2)], rot: [0, R2(-Math.atan2(z1 - z0, x1 - x0) / D2R), 0], mat: "padGold" }); });
P({ id: "dbPad", layer: "dBoard", shape: "cyl", size: [0.06, 0.015], rot: V, pos: [DX, 1.328, 0], at: DTR.flatMap(([x0, z0, x1, z1]) => [[x0, 0, z0], [x1, 0, z1]]), mat: "padGold" });
P({ id: "dbHdr", layer: "dBoard", shape: "box", size: [0.08, 0.3, 0.08], pos: [DX, 1.47, 1.1], at: Array.from({ length: 10 }, (_, i) => [R2(-1.85 + i * 0.12), 0, 0]), mat: "darker" });
BOX("dbSock", "dBoard", DX - 0.4, DX + 0.4, 1.32, 1.38, -0.4, 0.4, "darker");
P({ id: "dbCap", layer: "dBoard", shape: "box", size: [0.14, 0.08, 0.08], pos: [DX, 1.36, 0], at: [[0.7, 0, 0.2], [0.7, 0, 0], [0.7, 0, -0.2], [-0.2, 0, -0.75], [0, 0, -0.75]], mat: "cap" });
LAY("dChip", [1, 0.6, DX, 1.7]);
CHIP("dch", "dChip", DX, 1.36, 0, 0.7, 0.14);
LAY("dLap", [3, 2, DX + 2.6, 1.8]);
BOX("dlBase", "dLap", DX + 1.6, DX + 3.8, 1.23, 1.32, -0.6, 0.9, "steel2");
P({ id: "dlKey", layer: "dLap", shape: "box", size: [0.14, 0.02, 0.14], pos: [DX + 2.7, 1.33, 0.3], at: grid(10, 4, 0.19, 0.19), mat: "darker" });
BOX("dlScr", "dLap", DX + 1.6, DX + 3.8, 1.32, 2.7, -0.75, -0.65, "steel2", { rot: [-12, 0, 0] });
BOX("dlDisp", "dLap", DX + 1.72, DX + 3.68, 1.45, 2.6, -0.63, -0.6, "screen", { rot: [-12, 0, 0] });
LAY("dScope", [2, 1.4, DX - 3.2, 1.9]);
BOX("dsBody", "dScope", DX - 4.0, DX - 2.4, 1.24, 2.4, -1.6, -0.4, "dark");
BOX("dsScr", "dScope", DX - 3.9, DX - 3.0, 1.45, 2.25, -0.4, -0.38, "screen");
P({ id: "dsKnob", layer: "dScope", shape: "cyl", size: [0.08, 0.06], pos: [DX - 2.7, 1.6, -0.37], at: [0, 0.25, 0.5].map((y) => [0, y, 0]), mat: "steel2" });
// 工程師的工具箱（到府）：箱體＋提把＋扣件
LAY("dTool", [1.2, 0.8, DX - 3.4, 1.5]);
BOX("dtBox", "dTool", DX - 2.25, DX - 1.0, 1.23, 1.68, -1.9, -1.15, "lampR"); BOX("dtLid", "dTool", DX - 2.27, DX - 0.98, 1.6, 1.64, -1.92, -1.13, "darker");
BOX("dtHandle", "dTool", DX - 1.95, DX - 1.3, 1.68, 1.78, -1.57, -1.47, "darker"); P({ id: "dtLatch", layer: "dTool", shape: "box", size: [0.12, 0.1, 0.03], pos: [DX - 1.62, 1.55, -1.14], at: [[-0.35, 0, 0], [0.35, 0, 0]], mat: "steel2" });
actions.dSig = { type: "flow", _說明: "晶片裝好後訊號沿走線跑", layer: "dBoard", path: [[DX - 1.7, 1.34, -0.1], [DX - 0.4, 1.34, -0.1]], n: 3, lanes: 4, laneDir: [0, 0, 1], laneGap: 0.3, size: 0.07, shape: "dot", rate: 0.8, color: "sigC", track: false };
actions.dScr = { type: "pulse", parts: ["dlDisp", "dsScr"], color: "screen", glow: 0.6, freq: 1.0, halo: 0 };

// ═════ 站 E：帳期（x 150）：原廠｜通路倉庫｜工廠三棟並排；貨（藍箭頭）先往右走，錢（金色光點）晚一點才往左回；牆面月曆一頁頁翻 ═════
const EX = 150;
LAY("eO", [4, 4, EX - 7, 2]); BLD("eo", "eO", EX - 9.5, EX - 4.8, -5, -2, 3.6, "bldA", { nx: 3, ny: 2 }); BOX("eoSign", "eO", EX - 9.5, EX - 4.8, 2.0, 2.4, -2.0, -1.94, "cab");
LAY("eD", [4, 4, EX, 2]); BLD("ed", "eD", EX - 2.3, EX + 2.3, -5, -2, 3.0, "bldB", { nx: 3, ny: 1, dw: 2.0, dh: 2.0 }); BOX("edSign", "eD", EX - 2.3, EX + 2.3, 2.1, 2.45, -2.0, -1.94, "lampY");
LAY("eF", [4, 4, EX + 7, 2]); BLD("ef", "eF", EX + 4.8, EX + 9.5, -5, -2, 3.2, "bldA", { nx: 3, ny: 1 }); BOX("efSign", "eF", EX + 4.8, EX + 9.5, 3.0, 3.2, -2.0, -1.94, "van");
LAY("eRoad", [19, 0.1, EX, 0]);
ROAD("erg", "eRoad", EX - 8.6, EX + 8.6, -1.4, -0.4); ROAD("erm", "eRoad", EX - 8.6, EX + 8.6, 0.6, 1.6);
actions.eGood = { type: "flow", _說明: "貨：原廠→通路→工廠（藍箭頭，先走）", layer: "eRoad", path: [[EX - 8.2, 0.1, -0.9], [EX + 8.2, 0.1, -0.9]], n: 3, size: 0.3, shape: "arrow", rate: 0.45, color: "goodC", track: false };
actions.ePayD = { type: "flow", _說明: "錢：通路先付給原廠（金色，右→左）", layer: "eRoad", path: [[EX - 0.4, 0.14, 1.1], [EX - 8.2, 0.14, 1.1]], n: 3, size: 0.28, shape: "arrow", rate: 0.55, color: "coinC", track: false };
actions.ePayF = { type: "flow", _說明: "錢：工廠晚點才付給通路（金色，右→左）", layer: "eRoad", path: [[EX + 8.2, 0.14, 1.1], [EX + 0.4, 0.14, 1.1]], n: 3, size: 0.28, shape: "arrow", rate: 0.55, color: "coinC", track: false };
LAY("eCal", [4, 2.6, EX, 5.9]);
BOX("ecBack", "eCal", EX + 5.0, EX + 9.0, 0.4, 3.0, -1.96, -1.92, "white"); BOX("ecHead", "eCal", EX + 5.0, EX + 9.0, 2.6, 3.0, -1.92, -1.9, "calR");
P({ id: "ecGrid", layer: "eCal", shape: "box", size: [0.4, 0.3, 0.01], pos: [EX + 7, 0, -1.91], at: grid(5, 4, 0.7, 1).map(([x, , z], i) => [x, R2(2.25 - Math.floor(i / 5) * 0.42), 0]), mat: "billL" });
const EPG = [];
for (let k = 0; k < 4; k++) { const id = `ePg${k}`; LAY(id, [4, 2.2, EX, 4.4]); BOX(`${id}p`, id, EX + 5.0, EX + 9.0, 0.4, 2.6, R2(-1.9 + k * 0.006), R2(-1.894 + k * 0.006), "white"); P({ id: `${id}g`, layer: id, shape: "box", size: [0.4, 0.3, 0.004], pos: [EX + 7, 0, R2(-1.891 + k * 0.006)], at: grid(5, 4, 0.7, 1).map(([x], i) => [x, R2(2.25 - Math.floor(i / 5) * 0.42), 0]), mat: "billL" }); EPG.push(id); }
for (const q of parts) if (q.layer === "eCal" || EPG.includes(q.layer)) { q.pos = [R2(q.pos[0] - 7), R2(q.pos[1] + 2.9), R2(q.pos[2] - 1.5)]; }
P({ id: "ecLeg", layer: "eCal", shape: "box", size: [0.12, 0.6, 0.12], pos: [EX, 3.3, -3.5], at: [[-1.6, 0, 0], [1.6, 0, 0]], mat: "steel" });
LAY("eCoin", [3, 1, EX, 0.6]); COINS("ec0", "eCoin", EX - 1.9, -1.7, 0, 6, 0.3); COINS("ec1", "eCoin", EX + 1.9, -1.7, 0, 8, 0.3);

// ═════ 站 F：卡住的錢（x 180）：左邊倉庫的箱子越疊越高、右邊未收帳款的單據越疊越高，硬幣一疊疊壓在兩邊 ═════
const FX = 180;
LAY("fBase", [12, 0.4, FX, 0.2]);
BOX("fPlat", "fBase", FX - 6, FX + 6, 0, 0.3, -3, 3, "band"); BOX("fPlatT", "fBase", FX - 6, FX + 6, 0.3, 0.35, -3, 3, "panel2");
const FB = [], FP = [], FC = [];
for (let k = 0; k < 9; k++) { const id = `fBx${k}`, c = k % 3, r = Math.floor(k / 3); LAY(id, [1.5, 1, FX - 3.6 + c * 1.5, 1]); CARTON(id, id, R2(FX - 4.5 + c * 1.5), R2(0.35 + r * 1.05), 0, 1.4, 1.0, 1.6); FB.push(id); }
for (let k = 0; k < 6; k++) { const id = `fBl${k}`; LAY(id, [2, 0.5, FX + 3, 1]); BOX(`${id}p`, id, FX + 1.8, FX + 4.2, R2(0.35 + k * 0.42), R2(0.35 + k * 0.42 + 0.36), -1.2, 1.2, "bill");
  P({ id: `${id}l`, layer: id, shape: "box", size: [1.8, 0.012, 0.05], pos: [FX + 3, R2(0.35 + k * 0.42 + 0.366), 0], at: [-0.6, -0.2, 0.2, 0.6].map((z) => [0, 0, z]), mat: "billL" });
  BOX(`${id}c`, id, FX + 2.7, FX + 3.3, R2(0.35 + k * 0.42 + 0.33), R2(0.35 + k * 0.42 + 0.4), -1.25, -0.9, "darker"); BOX(`${id}s`, id, FX + 3.5, FX + 4.0, R2(0.35 + k * 0.42 + 0.36), R2(0.35 + k * 0.42 + 0.372), 0.5, 1.0, "calR"); FP.push(id); }
for (let k = 0; k < 4; k++) { const id = `fCn${k}`; LAY(id, [1, 0.8, k < 2 ? FX - 3 : FX + 3, 2]); COINS(id, id, k < 2 ? R2(FX - 4.5 + k * 3) : R2(FX + 2.4 + (k - 2) * 1.2), 0, k < 2 ? 3.5 : 2.82, 5, 0.36); FC.push(id); }

// ═════ 站 V：台灣通路商展示台（x 210）：兩座展示台（紙箱＋捲盤＋晶片托盤），名牌與國旗在 2D 卡 ═════
const VX = 210;
const VP = [];
for (let k = 0; k < 2; k++) { const id = `vP${k}`, x = R2(VX - 2.2 + k * 4.4); LAY(id, [4, 3, x, 1.5]);
  BOX(`${id}b`, id, x - 2, x + 2, 0, 1.0, -1.6, 1.6, k ? "rackB" : "band"); BOX(`${id}n`, id, x - 1.2, x + 1.2, 0.2, 0.5, 1.6, 1.63, "white"); P({ id: `${id}bin`, layer: id, shape: "box", size: [0.5, 0.35, 0.5], pos: [R2(x - 1.4), 1.255, 1.0], mat: k ? "lampY" : "van" }); BOX(`${id}t`, id, x - 2, x + 2, 1.0, 1.08, -1.6, 1.6, "panel2"); BOX(`${id}s`, id, x - 2.01, x + 2.01, 0.55, 0.62, -1.61, 1.61, "lampY");
  CARTON(`${id}c`, id, R2(x - 0.9), 1.08, -0.4, 1.4, 1.1, 1.3); REEL(`${id}r`, id, R2(x + 0.9), 1.08, -0.6, 0.6);
  BOX(`${id}y`, id, x - 0.2, x + 1.8, 1.08, 1.16, 0.4, 1.3, "tray"); for (let i = 0; i < 3; i++) CHIP(`${id}k${i}`, id, R2(x + 0.15 + i * 0.6), 1.14, 0.85, 0.4, 0.1);
  VP.push(id); }

// ═════ 站 N：晶片焊到主機板（x 240；下一集銅箔基板）：主機板（走線、銲墊、記憶體槽、電容）→ 晶片落到銲墊 → 板邊切開看得到銅箔／膠片夾層 ═════
const NX = 240;
LAY("nPCB", [10, 1, NX, 1]);
BOX("npStand", "nPCB", NX - 5.6, NX + 5.6, 0, 0.8, -4, 4, "band"); BOX("npStandT", "nPCB", NX - 5.6, NX + 5.6, 0.8, 0.85, -4, 4, "panel2");
BOX("npBoard", "nPCB", NX - 5, NX + 5, 0.85, 1.05, -3.5, 3.5, "pcb");
P({ id: "npMem", layer: "nPCB", shape: "box", size: [0.3, 0.3, 4.2], pos: [NX + 3.2, 1.2, -0.5], at: [[0, 0, 0], [0.55, 0, 0], [1.1, 0, 0]], mat: "darker" });
P({ id: "npCap", layer: "nPCB", shape: "box", size: [0.3, 0.16, 0.18], pos: [NX, 1.13, -2.6], at: Array.from({ length: 10 }, (_, i) => [R2(-3.7 + i * 0.6), 0, 0]), mat: "cap" });
P({ id: "npFinger", layer: "nPCB", shape: "box", size: [0.22, 0.02, 0.6], pos: [NX - 1.5, 1.06, 3.1], at: Array.from({ length: 12 }, (_, i) => [R2(-2.75 + i * 0.5), 0, 0]), mat: "padGold" });
P({ id: "npPad", layer: "nPCB", shape: "box", size: [0.08, 0.012, 0.08], pos: [NX - 1.2, 1.056, 0.2], at: grid(9, 9, 0.24, 0.24), mat: "padGold" });
P({ id: "npVia", layer: "nPCB", shape: "cyl", size: [0.06, 0.02], rot: V, pos: [NX, 1.06, 0], at: Array.from({ length: 12 }, (_, i) => [R2(-4.4 + (i % 6) * 1.2), 0, i < 6 ? -1.9 : 2.3]), mat: "padGold" });
for (let i = 0; i < 6; i++) P({ id: `npTr${i}`, layer: "nPCB", shape: "box", size: [2.6, 0.01, 0.05], pos: [NX + 0.9, 1.055, R2(-1.0 + i * 0.4)], mat: "padGold" });
LAY("nChip", [2.4, 0.6, NX - 1.2, 1.5]);
CHIP("nch", "nChip", NX - 1.2, 1.06, 0.2, 2.2, 0.3);
LAY("nEdge", [3.8, 2, NX - 7.9, 1.3]);
// 板子切開放大：銅箔／膠片（裡面有玻纖布紋）／銅箔／膠片／銅箔（厚度放大很多）
const NEL = [["cu", 0.14], ["pp", 0.36], ["cu", 0.14], ["pp", 0.36], ["cu", 0.14]];
BOX("neStand", "nEdge", NX - 9.8, NX - 6.0, 0, 0.8, -1.2, 1.2, "band");
let ny0 = 0.8; NEL.forEach(([m, t], i) => { BOX(`neL${i}`, "nEdge", NX - 9.6, NX - 6.2, R2(ny0), R2(ny0 + t), -0.7, 0.7, m);
  if (m === "pp") P({ id: `neY${i}`, layer: "nEdge", shape: "cyl", size: [0.07, 0.04], rot: [0, 0, 0], pos: [NX - 7.9, R2(ny0 + t / 2), 0.7], at: Array.from({ length: 10 }, (_, k) => [R2(-1.55 + k * 0.34), 0, 0]), mat: "white" });
  ny0 += t; });
actions.nSig = { type: "flow", _說明: "焊好後訊號沿走線從晶片跑到記憶體槽", layer: "nPCB", path: [[NX - 0.3, 1.07, -0.4], [NX + 2.1, 1.07, -0.4]], n: 3, lanes: 4, laneDir: [0, 0, 1], laneGap: 0.4, size: 0.08, shape: "dot", rate: 0.7, color: "sigC", track: false };

// 標註點
Object.assign(anchors, {
  qTrayA: A("qTray", [QX + 1.2, 1.3, 0.9], 150, -100), qMachA: A("qMach", [QX - 3.0, 4.6, -1.8], -150, -100), qFabA: A("qFab", [QX + 12, 3.4, -2.5], 150, -100),
  aFabA: A("aFab", [AX - 8, 5.4, -1.5], -150, -100), aBigA: A("aBig", [AX + 8, 4.8, -1.5], 150, -100), aSmallA: A("aSmall", [AX + 2.1, 2.4, 5.2], 150, 100), aTruckA: A("aTruck", [AX - 2.5, 3.3, 0.5], -150, -100),
  bPalA: A("bPal", [BX - 6.2, 2.7, 1.4], -150, -100), bConvA: A("bConv", [BX + 3, 1.3, 0.8], 150, 100), bVansA: A("bVans", [BX + 9, 2.8, 1.8], 150, -100), bCrateA: A("bCrate", [BX - 6.3, 1.3, 3.8], -150, 100),
  cRackA: A("cRack", [CX - 4, 5.2, -1.8], -150, -100), cShelfA: A("cShelf", [CX + 6.5, 2.2, 1.9], 150, -100), cCartA: A("cCart", [CX - 2, 1.4, 2.2], -150, 100),
  dBoardA: A("dBoard", [DX - 1.2, 1.33, 1.3], -150, 100), dChipA: A("dChip", [DX, 1.6, 0.35], 150, -100), dLapA: A("dLap", [DX + 2.7, 2.6, -0.6], 150, -100), dToolA: A("dTool", [DX - 1.62, 1.78, -1.5], -150, -100),
  eOA: A("eO", [EX - 7.2, 3.8, -2], -150, -100), eDA: A("eD", [EX, 3.2, -2], -150, -100), eFA: A("eF", [EX + 7.2, 3.4, -2], 150, -100), eGoodA: A("eRoad", [EX - 3, 0.1, -0.4], -150, 100), ePayA: A("eRoad", [EX + 3, 0.1, 1.6], 150, 100),
  fBoxA: A("fBase", [FX - 3, 3.5, 0.8], -150, -100), fBillA: A("fBase", [FX + 3, 3.0, 1.2], 150, -100),
  vA0: A("vP0", [VX - 2.2, 2.2, 1.6], -150, -100), vA1: A("vP1", [VX + 2.2, 2.2, 1.6], 150, -100),
  nChipA: A("nChip", [NX - 0.2, 1.4, 1.3], 150, -100), nEdgeA: A("nEdge", [NX - 7.9, 1.9, 0.7], -150, -100),
});

const model = {
  name: "示意 IC 通路：測完出貨、原廠只接大單、通路整批進貨拆小量、倉庫備貨分批送、應用工程師到府、帳期（貨先走錢晚點）、卡住的錢、台灣通路商、晶片焊到主機板（示意，非特定公司／型號）",
  unit: "示意",
  size: { w: 40, h: 18, r: 0.6, t: 30 },
  palette, materials,
  partNames: { qTray: "晶片托盤", bConv: "拆箱輸送帶", cRack: "倉庫貨架", dBoard: "開發板" },
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 },
  camera: { stand: { d: 70, elev: 24, y: 4 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { QX, AX, BX, CX, DX, EX, FX, VX, NX, BPN, BS, CB, EPG, FB, FP, FC, VP },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`✔ model.json：${parts.length} 個零件、${parts.reduce((a, p) => a + Math.max(1, p.at?.length ?? 0), 0)} 個實體、${layers.length} 層`);
