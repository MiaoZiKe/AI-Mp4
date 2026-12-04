// node videos/tech-mobo/gen-model.mjs → 寫 videos/tech-mobo/model.json
// 2026/11/30 tech-mobo（PCB-3：AI 伺服器主機板，系列 3 第 13 集）。構造照 research.md／physics-spec.md，模組清單照 visual-spec.md。全部放大示意，非特定廠牌／型號。
// 站點（地板頂面 y＝0）：K 加速器底板（x 0）｜B 多層爆炸＝蓋大樓＋熱壓（30）｜D 鑽孔鍍銅（60）｜C 接腳逃線分層（90）｜G 接地層（120）｜L 層數對照（150）｜R 背鑽（180）｜V 台灣廠商（210）｜N 下一集晶片設計（240）
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const palette = {
  floorC: "#C9D2DE", panel: "#F3F5F8", panel2: "#E2E8F0", seam: "#8E9BB0", band: "#24324C", steel: "#7D8CA6", steel2: "#A9B5C7", dark: "#3E4A60", darker: "#2A3142",
  lampY: "#F2B632", lampG: "#2FBF71", lampR: "#E5484D", screen: "#5B8DEF", rubber: "#2B2F36", gold: "#C9A24A", warnY: "#F2B632",
  cuC: "#C8794A", cuHi: "#E39A68", chipC: "#4C5568", chipTop: "#6B7690", padGold: "#E0B84E",
  yarnC: "#EEF2F6", filC: "#3E7FC1", yarnS: "#C9D3DE", ppC: "#E0A43A", ppD: "#B9822A", coreC: "#9C7A3C", resinL: "#D8962A", heatC: "#E5484D", hotC: "#E5602B",
  pcbC: "#1E6B4E", pcbD: "#16523B", silk: "#F4F6FA", capC: "#C8A46A", mudC: "#6B5236", mudD: "#4E3B27", trackC: "#3D7BD9", trackL: "#F4F7FB",
  sigC: "#2FD3E0", sigW: "#8FA1B8", glassC: "#BFD3F2", markC: "#E8613C", okC: "#14A38B", whiteP: "#FFFFFF",
};
const M = (kind, color, o = {}) => ({ kind, color, ...o });
const glowM = (c, op, ei = 1) => M("std", c, { emissive: c, ei, opacity: op, rough: 1, metal: 0 });
const materials = {
  floor: M("std", "floorC", { rough: 0.7, metal: 0.3, tex: "brushed", texScale: 3 }),
  panel: M("std", "panel", { rough: 0.55, metal: 0.05, env: 0.25 }), panel2: M("std", "panel2", { rough: 0.6, metal: 0.05, env: 0.2 }),
  seam: M("std", "seam", { rough: 0.6, metal: 0.3 }), band: M("std", "band", { rough: 0.4, metal: 0.3, env: 0.4 }),
  steel: M("std", "steel", { rough: 0.35, metal: 0.85, env: 0.5 }), steel2: M("std", "steel2", { rough: 0.3, metal: 0.8, env: 0.6, tex: "brushed", texScale: 2 }),
  mirror: M("std", "steel2", { rough: 0.08, metal: 0.95, env: 1.2 }),
  dark: M("std", "dark", { rough: 0.5, metal: 0.4, env: 0.3 }), darker: M("std", "darker", { rough: 0.5, metal: 0.3, env: 0.3 }), rubber: M("std", "rubber", { rough: 0.9, metal: 0 }),
  gold: M("std", "gold", { rough: 0.3, metal: 0.9, env: 0.8 }), padGold: M("std", "padGold", { rough: 0.25, metal: 0.9, env: 0.9 }),
  lampY: M("std", "lampY", { emissive: "lampY", ei: 0.45, rough: 0.4, metal: 0 }), lampG: M("std", "lampG", { emissive: "lampG", ei: 0.45, rough: 0.4, metal: 0 }),
  lampR: M("std", "lampR", { emissive: "lampR", ei: 0.4, rough: 0.4, metal: 0 }), screen: M("std", "screen", { emissive: "screen", ei: 0.5, rough: 0.3, metal: 0 }),
  warnY: M("std", "warnY", { rough: 0.5, metal: 0, emissive: "warnY", ei: 0.2 }),
  cu: M("std", "cuC", { rough: 0.3, metal: 0.9, env: 0.9 }), cuHi: M("std", "cuHi", { rough: 0.2, metal: 0.9, env: 1.1 }),
  chip: M("std", "chipC", { rough: 0.3, metal: 0.5, env: 0.8 }), chipTop: M("std", "chipTop", { rough: 0.2, metal: 0.5, env: 0.9, tex: "traces", texScale: 0.6 }),
  yarn: M("std", "yarnC", { rough: 0.45, metal: 0, env: 0.5 }), yarnS: M("std", "yarnS", { rough: 0.5, metal: 0, env: 0.4 }), fil: M("std", "filC", { rough: 0.25, metal: 0, env: 0.7 }),
  pp: M("phys", "ppC", { rough: 0.25, metal: 0, clearcoat: 0.6, opacity: 0.72, env: 0.5 }), ppD: M("std", "ppD", { rough: 0.4, metal: 0, env: 0.3 }),
  core: M("std", "coreC", { rough: 0.5, metal: 0, env: 0.25 }), resinL: M("phys", "resinL", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.8, env: 0.8 }),
  heat: glowM("heatC", 1, 0.8), hot: glowM("hotC", 1, 0.6),
  film: M("std", "trackC", { rough: 0.4, metal: 0, opacity: 0.85 }),
  pcb: M("std", "pcbC", { rough: 0.45, metal: 0.1, env: 0.35, tex: "traces", texScale: 1.2 }), pcbD: M("std", "pcbD", { rough: 0.5, metal: 0.1 }), silk: M("std", "silk", { rough: 0.6, metal: 0 }),
  cap: M("std", "capC", { rough: 0.5, metal: 0.2 }), mud: M("std", "mudC", { rough: 0.95, metal: 0 }), mudD: M("std", "mudD", { rough: 0.95, metal: 0 }),
  track: M("std", "trackC", { rough: 0.5, metal: 0, env: 0.3 }), trackL: M("std", "trackL", { rough: 0.5, metal: 0 }),
  glass: M("phys", "glassC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.22, env: 0.6 }), mark: M("std", "markC", { rough: 0.5, metal: 0, emissive: "markC", ei: 0.25 }),
  ok: glowM("okC", 1, 0.6), sig: glowM("sigC", 1, 0.9), white: M("std", "whiteP", { rough: 0.7, metal: 0 }),
};
const parts = [], layers = [], anchors = {}, actions = {};
const P = (o) => { parts.push(o); return o; };
const LAY = (id, outline, bg) => layers.push({ id, z: 0, k: 0, outline, ...(bg ? { bg: true } : {}) });
const V = [90, 0, 0], HX = [0, 90, 0];
const BOX = (id, layer, x0, x1, y0, y1, z0, z1, mat, o = {}) => P({ id, layer, shape: "box", size: [R2(x1 - x0), R2(y1 - y0), R2(z1 - z0)], pos: [R2((x0 + x1) / 2), R2((y0 + y1) / 2), R2((z0 + z1) / 2)], mat, ...o });
const VC = (id, layer, R, y0, y1, mat, o = {}) => { const { x = 0, z = 0, ...r } = o; return P({ id, layer, shape: "cyl", size: [R, R2(y1 - y0)], rot: V, pos: [x, R2((y0 + y1) / 2), z], mat, ...r }); };
const HXC = (id, layer, R, x0, x1, y, z, mat, o = {}) => P({ id, layer, shape: "cyl", size: [R, R2(Math.abs(x1 - x0))], rot: HX, pos: [R2((x0 + x1) / 2), y, z], mat, ...o });
const ZC = (id, layer, R, z0, z1, x, y, mat, o = {}) => P({ id, layer, shape: "cyl", size: [R, R2(Math.abs(z1 - z0))], pos: [x, y, R2((z0 + z1) / 2)], mat, ...o });
const SPH = (id, layer, r, x, y, z, mat, o = {}) => P({ id, layer, shape: "sphere", size: [r], pos: [x, y, z], mat, ...o });
const A = (layer, p, dx, dy) => ({ layer, p, dx, dy });
// 任意方向的圓柱（3D，a→b）
const SEG3 = (id, layer, a, b, r, mat, o = {}) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz), ux = dx / L, uy = dy / L, uz = dz / L;
  const t1 = -Math.asin(uy) / D2R, t2 = Math.atan2(ux, uz) / D2R;
  return P({ id, layer, shape: "cyl", size: [r, R2(L)], rot: [R2(t1), R2(t2), 0], pos: [R2((a[0] + b[0]) / 2), R2((a[1] + b[1]) / 2), R2((a[2] + b[2]) / 2)], mat, ...o });
};
// 平的帶子（布、銅箔）：在 xy 平面從 a 走到 b，z 方向寬 w、厚 t
const WEB = (id, layer, a, b, w, t, mat) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) / D2R;
  return P({ id, layer, shape: "box", size: [R2(L + t), t, w], pos: [R2((a[0] + b[0]) / 2), R2((a[1] + b[1]) / 2), 0], rot: [0, 0, R2(ang)], mat });
};
// ── tech-mobo 追加材質 ──
Object.assign(palette, { substC: "#2C3A30", subst2: "#3B4A3E", hbmC: "#30343C", indC: "#4A505C", connC: "#1C1F24", gndC: "#B8692F", noiseC: "#E5484D", plateC: "#E8A56A", holeC: "#15181D", deskC: "#C9B48E", fpA: "#5B8DEF", fpB: "#14A38B", fpC: "#E0A43A", fpD: "#8B7CFF", bldC: "#D7DCE4", winC: "#7FA6D9" });
Object.assign(materials, {
  subst: M("std", "substC", { rough: 0.5, metal: 0.1, env: 0.3, tex: "traces", texScale: 0.8 }), subst2: M("std", "subst2", { rough: 0.5, metal: 0.1 }),
  hbm: M("std", "hbmC", { rough: 0.3, metal: 0.4, env: 0.7 }), ind: M("std", "indC", { rough: 0.5, metal: 0.4, env: 0.4 }), conn: M("std", "connC", { rough: 0.6, metal: 0.1 }),
  gnd: M("std", "gndC", { rough: 0.25, metal: 0.9, env: 1.0 }), plate: M("std", "plateC", { rough: 0.2, metal: 0.9, env: 1.1 }), hole: M("std", "holeC", { rough: 0.9, metal: 0 }),
  noise: glowM("noiseC", 1, 0.8), desk: M("std", "deskC", { rough: 0.7, metal: 0, tex: "brushed", texScale: 2 }),
  fpA: M("std", "fpA", { emissive: "fpA", ei: 0.4, rough: 0.4, metal: 0 }), fpB: M("std", "fpB", { emissive: "fpB", ei: 0.4, rough: 0.4, metal: 0 }),
  fpC: M("std", "fpC", { emissive: "fpC", ei: 0.4, rough: 0.4, metal: 0 }), fpD: M("std", "fpD", { emissive: "fpD", ei: 0.4, rough: 0.4, metal: 0 }),
  bld: M("std", "bldC", { rough: 0.6, metal: 0.1, env: 0.3 }), win: M("std", "winC", { rough: 0.15, metal: 0.3, env: 0.9 }),
});
materials.substG = M("std", "substC", { rough: 0.4, metal: 0.1, opacity: 0.45 }); materials.ppG = M("std", "ppC", { rough: 0.3, metal: 0, opacity: 0.35 });
const ann = (id, layer, xc, y, zc, R, r, mat) => P({ id, layer, shape: "tube", size: [R, r, 0.03], rot: V, pos: [xc, y, zc], mat });

// ═════ 地板 ═════
LAY("floor", [300, 2, 120, 0], true);
P({ id: "floor", layer: "floor", shape: "slab", size: [330, 0.5, 44], r: 0.2, pos: [120, -0.25, 0], mat: "floor" });
P({ id: "floorSeam", layer: "floor", shape: "slab", size: [330, 0.04, 0.1], pos: [120, 0.01, 0], at: Array.from({ length: 7 }, (_, i) => [0, 0, -16 + i * 5.3]), mat: "seam" });

// ═════ 站 K：AI 伺服器加速器底板（x 0）：綠漆、走線、兩顆加速器封裝（晶片＋四顆高頻寬記憶體＋補強框）、供電電感、電容、高速連接器、鎖孔；前緣看得到一層層銅 ═════
LAY("kBase", [14, 1, 0, 0.45]);
BOX("kPlinth", "kBase", -7.2, 7.2, 0, 0.8, -5, 5, "band"); BOX("kPlinthTop", "kBase", -7.2, 7.2, 0.8, 0.85, -5, 5, "panel2");
P({ id: "kBolt", layer: "kBase", shape: "cyl", size: [0.12, 0.05], rot: V, pos: [0, 0.86, 0], at: [[-6.8, 0, -4.6], [6.8, 0, -4.6], [-6.8, 0, 4.6], [6.8, 0, 4.6]], mat: "steel" });
const KB0 = 0.85, KBT = 0.56, KBY = KB0 + KBT;   // 板厚放大
LAY("kBoard", [12, 1, 0, 1.3]);
const KSL = 12, KSX = 5.3, KSZ = 3.45, KSH = R2(KBT / KSL);   // 切塊：x 4.6–6.0、z 2.9–4.0，12 層填滿板厚（板邊也是 12 道）
BOX("kbCore", "kBoard", -6, 4.6, KB0, KBY - 0.02, -4, 4, "core"); BOX("kbCore2", "kBoard", 4.6, 6, KB0, KBY - 0.02, -4, 2.9, "core");
BOX("kbMask", "kBoard", -6, 4.6, KBY - 0.02, KBY, -4, 4, "pcb"); BOX("kbMask2", "kBoard", 4.6, 6, KBY - 0.02, KBY, -4, 2.9, "pcb");

// 前緣與右緣：22 道銅層（看得出越疊越多層）
P({ id: "kbEdgeF", layer: "kBoard", shape: "box", size: [10.6, 0.011, 0.012], pos: [-0.7, 0, 4.002], at: Array.from({ length: KSL - 1 }, (_, i) => [0, R2(KB0 + (i + 1) * KSH - 0.006), 0]), mat: "cuHi" });
P({ id: "kbNotchX", layer: "kBoard", shape: "box", size: [0.012, 0.011, 1.1], pos: [4.598, 0, 3.45], at: Array.from({ length: KSL - 1 }, (_, i) => [0, R2(KB0 + (i + 1) * KSH - 0.006), 0]), mat: "cuHi" });
P({ id: "kbNotchZ", layer: "kBoard", shape: "box", size: [1.4, 0.011, 0.012], pos: [5.3, 0, 2.898], at: Array.from({ length: KSL - 1 }, (_, i) => [0, R2(KB0 + (i + 1) * KSH - 0.006), 0]), mat: "cuHi" });
P({ id: "kbEdgeR", layer: "kBoard", shape: "box", size: [0.012, 0.011, 6.9], pos: [6.002, 0, -0.55], at: Array.from({ length: KSL - 1 }, (_, i) => [0, R2(KB0 + (i + 1) * KSH - 0.006), 0]), mat: "cuHi" });
P({ id: "kbHole", layer: "kBoard", shape: "tube", size: [0.26, 0.16, 0.02], rot: V, pos: [0, R2(KBY + 0.005), 0], at: [[-5.5, 0, -3.5], [5.5, 0, -3.5], [-5.5, 0, 3.5], [0, 0, -3.5], [0, 0, 3.5]], mat: "padGold" });
// 兩顆加速器封裝
for (const [n, cx] of [["A", -2.7], ["B", 2.7]]) {
  const cz = -0.6, y0 = KBY;
  BOX(`k${n}Sub`, "kBoard", cx - 1.7, cx + 1.7, y0, y0 + 0.16, cz - 1.7, cz + 1.7, "subst");
  BOX(`k${n}Die`, "kBoard", cx - 0.6, cx + 0.6, y0 + 0.16, y0 + 0.3, cz - 0.75, cz + 0.75, "chip"); BOX(`k${n}DieT`, "kBoard", cx - 0.56, cx + 0.56, y0 + 0.3, y0 + 0.305, cz - 0.71, cz + 0.71, "chipTop");
  P({ id: `k${n}Hbm`, layer: "kBoard", shape: "box", size: [0.42, 0.26, 0.62], pos: [0, R2(y0 + 0.29), 0], at: [[cx - 1.05, 0, cz - 0.4], [cx - 1.05, 0, cz + 0.4], [cx + 1.05, 0, cz - 0.4], [cx + 1.05, 0, cz + 0.4]].map(([x, , z]) => [R2(x), 0, R2(z)]), mat: "hbm" });
  P({ id: `k${n}HbmL`, layer: "kBoard", shape: "box", size: [0.43, 0.012, 0.63], pos: [0, 0, 0], at: [[-1.05, -0.4], [-1.05, 0.4], [1.05, -0.4], [1.05, 0.4]].flatMap(([x, z]) => [0.2, 0.26, 0.32, 0.38].map((dy) => [R2(cx + x), R2(y0 + dy), R2(cz + z)])), mat: "steel2" });
  for (const s of [-1, 1]) { BOX(`k${n}StX${s}`, "kBoard", cx - 1.6, cx + 1.6, y0 + 0.16, y0 + 0.24, R2(cz + s * 1.55 - 0.06), R2(cz + s * 1.55 + 0.06), "steel"); BOX(`k${n}StZ${s}`, "kBoard", R2(cx + s * 1.55 - 0.06), R2(cx + s * 1.55 + 0.06), y0 + 0.16, y0 + 0.24, cz - 1.6, cz + 1.6, "steel"); }
  P({ id: `k${n}Cap`, layer: "kBoard", shape: "box", size: [0.14, 0.06, 0.08], pos: [0, R2(y0 + 0.19), 0], at: Array.from({ length: 8 }, (_, i) => [R2(cx - 1.2 + i * 0.34), 0, R2(cz + 1.35)]), mat: "cap" });
}
// 供電：電感一排＋電容
P({ id: "kInd", layer: "kBoard", shape: "box", size: [0.5, 0.36, 0.5], pos: [0, R2(KBY + 0.18), 2.0], at: Array.from({ length: 12 }, (_, i) => [R2(-5.0 + i * 0.9), 0, 0]), mat: "ind" });
P({ id: "kIndT", layer: "kBoard", shape: "box", size: [0.36, 0.01, 0.12], pos: [0, R2(KBY + 0.365), 2.0], at: Array.from({ length: 12 }, (_, i) => [R2(-5.0 + i * 0.9), 0, 0]), mat: "silk" });
P({ id: "kCapE", layer: "kBoard", shape: "cyl", size: [0.16, 0.42], rot: V, pos: [0, R2(KBY + 0.21), 2.9], at: Array.from({ length: 10 }, (_, i) => [R2(-4.6 + i * 1.0), 0, 0]), mat: "steel2" });
P({ id: "kCapS", layer: "kBoard", shape: "box", size: [0.16, 0.06, 0.09], pos: [0, R2(KBY + 0.03), 3.4], at: Array.from({ length: 21 }, (_, i) => [R2(-5.4 + i * 0.47), 0, 0]), mat: "cap" });
// 高速連接器（後緣）
P({ id: "kConn", layer: "kBoard", shape: "box", size: [1.8, 0.5, 0.6], pos: [0, R2(KBY + 0.25), -3.4], at: [-4.5, -1.5, 1.5, 4.5].map((x) => [x, 0, 0]), mat: "conn" });
P({ id: "kConnPin", layer: "kBoard", shape: "box", size: [0.05, 0.02, 0.05], pos: [0, R2(KBY + 0.505), -3.4], at: [-4.5, -1.5, 1.5, 4.5].flatMap((x) => Array.from({ length: 24 }, (_, i) => [R2(x - 0.8 + (i % 12) * 0.145), 0, i < 12 ? -0.12 : 0.12])), mat: "padGold" });
// 表層走線（加速器 → 連接器）
const KTR = [];
for (const cx of [-2.7, 2.7]) for (let t = 0; t < 4; t++) { const x0 = R2(cx - 0.6 + t * 0.4); KTR.push([[x0, -2.3], [x0, -2.75], [R2(x0 + (cx < 0 ? -0.9 : 0.9) * 0.6), -3.0]]); }
KTR.forEach((pts, k) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], L = Math.hypot(x1 - x0, z1 - z0), ang = -Math.atan2(z1 - z0, x1 - x0) / D2R;
  P({ id: `kT${k}_${i}`, layer: "kBoard", shape: "box", size: [R2(L + 0.06), 0.012, 0.06], pos: [R2((x0 + x1) / 2), R2(KBY + 0.006), R2((z0 + z1) / 2)], rot: [0, R2(ang), 0], mat: "padGold" }); } });
P({ id: "kVia", layer: "kBoard", shape: "cyl", size: [0.05, 0.015], rot: V, pos: [0, R2(KBY + 0.008), 0], at: Array.from({ length: 30 }, (_, i) => [R2(-5.6 + (i % 15) * 0.8), 0, i < 15 ? 1.3 : -2.0]), mat: "padGold" });
// 角落切一小塊出來（念到「越疊越多層」抬起、各層散開）
for (let i = 0; i < KSL; i++) { const id = `kSl${i}`, y0 = R2(KB0 + i * KSH); LAY(id, [1.4, 0.1, KSX, y0]);
  BOX(`${id}c`, id, KSX - 0.7, KSX + 0.7, y0, R2(y0 + KSH * 0.7), KSZ - 0.55, KSZ + 0.55, i % 2 ? "pp" : "core");
  BOX(`${id}u`, id, KSX - 0.7, KSX + 0.7, R2(y0 + KSH * 0.7), R2(y0 + KSH), KSZ - 0.55, KSZ + 0.55, i === KSL - 1 ? "pcb" : "cuHi"); }
// 切下來那塊頂面的元件（跟著抬起）：鎖孔、三顆貼片電容、走線
P({ id: "kSlCap", layer: `kSl${KSL - 1}`, shape: "box", size: [0.16, 0.06, 0.09], pos: [0, R2(KBY + 0.03), 3.4], at: [4.9, 5.3, 5.7].map((x) => [x, 0, 0]), mat: "cap" });
ann("kSlHole", `kSl${KSL - 1}`, 5.5, R2(KBY + 0.005), 3.75, 0.2, 0.12, "padGold");
BOX("kSlTr", `kSl${KSL - 1}`, 4.65, 5.95, KBY, R2(KBY + 0.012), 3.05, 3.1, "padGold");

// ═════ 站 B：多層板爆炸＝蓋大樓（x 30）：銅箔／膠片／芯板（各有走線）交錯 9 張；旁邊一棟小樓；上下熱板壓合 ═════
const BX = 30, BW = 3.4, BZ = 2.4;
LAY("bBase", [10, 1, BX, 0.4]); BOX("bTable", "bBase", BX - 4.6, BX + 4.6, 0, 0.8, -3.2, 3.2, "band"); BOX("bTableTop", "bBase", BX - 4.6, BX + 4.6, 0.8, 0.85, -3.2, 3.2, "panel2");
// 下熱板（固定）＋上熱板（可動，在 bTop 層）
BOX("bPlB", "bBase", BX - 3.8, BX + 3.8, 0.85, 1.15, -2.8, 2.8, "steel"); P({ id: "bPlBH", layer: "bBase", shape: "cyl", size: [0.07, 0.05], pos: [0, 1.0, 2.82], at: Array.from({ length: 7 }, (_, i) => [R2(BX - 3.0 + i), 0, 0]), mat: "heat" });
for (const [x, z] of [[-4.2, -2.8], [4.2, -2.8], [-4.2, 2.8], [4.2, 2.8]]) VC(`bPost${x}${z}`, "bBase", 0.16, 0.85, 7.4, "steel2", { x: BX + x, z });
BOX("bCrown", "bBase", BX - 4.6, BX + 4.6, 7.4, 7.9, -3.2, 3.2, "band"); VC("bCyl", "bBase", 0.6, 7.9, 12.4, "steel", { x: BX }); VC("bCylCap", "bBase", 0.66, 12.4, 12.6, "dark", { x: BX });
VC("bHose", "bBase", 0.07, 8.3, 11.6, "rubber", { x: BX + 1.0 }); SEG3("bHose2", "bBase", [BX + 1.0, 8.3, 0], [BX + 5.4, 4.0, 0], 0.07, "rubber");
BOX("bNamePl", "bBase", BX - 1.2, BX + 1.2, 7.5, 7.8, 3.2, 3.24, "gold");
BOX("bCab", "bBase", BX + 5.0, BX + 6.4, 0, 4.0, -1.0, 1.0, "panel"); BOX("bCabScr", "bBase", BX + 5.2, BX + 6.2, 2.8, 3.6, 1.0, 1.02, "screen");
P({ id: "bCabLamp", layer: "bBase", shape: "sphere", size: [0.11], pos: [0, 2.3, 1.05], at: [[BX + 5.4, 0, 0], [BX + 5.7, 0, 0], [BX + 6.0, 0, 0]], mat: "lampG" });
LAY("bTop", [7.6, 1, BX, 6.4]); BOX("btPl", "bTop", BX - 3.8, BX + 3.8, 6.0, 6.3, -2.8, 2.8, "steel"); VC("btRod", "bTop", 0.3, 6.3, 12.0, "steel2", { x: BX });
for (const [x, z] of [[-4.2, -2.8], [4.2, -2.8], [-4.2, 2.8], [4.2, 2.8]]) { BOX(`btEar${x}${z}`, "bTop", R2(BX + Math.min(3.8 * Math.sign(x), 4.5 * Math.sign(x))), R2(BX + Math.max(3.8 * Math.sign(x), 4.5 * Math.sign(x))), 6.0, 6.3, R2(z - 0.35), R2(z + 0.35), "steel");
  P({ id: `btBush${x}${z}`, layer: "bTop", shape: "tube", size: [0.3, 0.18, 0.5], rot: V, pos: [R2(BX + x), 6.15, z], mat: "gold" }); }
P({ id: "btH", layer: "bTop", shape: "cyl", size: [0.07, 0.05], pos: [0, 6.15, 2.82], at: Array.from({ length: 7 }, (_, i) => [R2(BX - 3.0 + i), 0, 0]), mat: "heat" });
const BSEQ = ["cu", "pp", "core", "pp", "core", "pp", "core", "pp", "cu"];
const BTH = { cu: 0.04, pp: 0.14, core: 0.2 };
let by = 1.15; const BY = [];
BSEQ.forEach((k, i) => { const id = `bL${i}`, t = BTH[k]; LAY(id, [6.8, 0.2, BX, R2(by + t / 2)]); BY.push([by, by + t]);
  if (k === "cu") BOX(`${id}b`, id, BX - BW, BX + BW, R2(by), R2(by + t), -BZ, BZ, "cuHi");
  if (k === "pp") { BOX(`${id}b`, id, BX - BW, BX + BW, R2(by), R2(by + t), -BZ, BZ, "pp");
    P({ id: `${id}w`, layer: id, shape: "box", size: [0.08, 0.03, R2(2 * BZ - 0.1)], pos: [0, R2(by + t / 2), 0], at: Array.from({ length: 16 }, (_, j) => [R2(BX - BW + 0.25 + j * 0.42), 0, 0]), mat: "yarn" }); }
  if (k === "core") { BOX(`${id}b`, id, BX - BW, BX + BW, R2(by + 0.012), R2(by + t - 0.012), -BZ, BZ, "core");
    BOX(`${id}p`, id, BX - BW, BX + BW, R2(by), R2(by + 0.012), -BZ, BZ, "gnd");   // 底面：整片銅（參考層）
    // 頂面：走線（每張芯板方向不同）＋銲墊
    const ty = R2(by + t - 0.006), rot = i % 4 === 2 ? 0 : 90;
    P({ id: `${id}t`, layer: id, shape: "box", size: rot ? [0.07, 0.012, R2(2 * BZ - 0.4)] : [R2(2 * BW - 0.4), 0.012, 0.07], pos: [BX, ty, 0], at: Array.from({ length: 12 }, (_, j) => (rot ? [R2(-BW + 0.5 + j * 0.55), 0, 0] : [0, 0, R2(-BZ + 0.4 + j * 0.37)])), mat: "cuHi" });
    P({ id: `${id}d`, layer: id, shape: "cyl", size: [0.1, 0.014], rot: V, pos: [BX, ty, 0], at: Array.from({ length: 12 }, (_, j) => (rot ? [R2(-BW + 0.5 + j * 0.55), 0, R2(BZ - 0.2)] : [R2(BW - 0.2), 0, R2(-BZ + 0.4 + j * 0.37)])), mat: "padGold" }); }
  by += t; });
const BTOP = by;
BOX("bL0m", "bL0", BX - BW - 0.1, BX + BW + 0.1, 1.09, 1.15, -BZ - 0.1, BZ + 0.1, "mirror"); BOX("bL8m", "bL8", BX - BW - 0.1, BX + BW + 0.1, R2(BTOP), R2(BTOP + 0.06), -BZ - 0.1, BZ + 0.1, "mirror");
// 旁邊一棟小樓（比喻）：五層樓板＋柱子＋窗
const BBX = BX - 7.2;
LAY("bBld0", [3, 0.2, BBX, 0.1]); BOX("bbFound", "bBld0", BBX - 1.5, BBX + 1.5, 0, 0.2, -1.5, 1.5, "dark");
for (let f = 0; f < 5; f++) { const id = `bBld${f + 1}`, y = R2(0.2 + f * 0.9); LAY(id, [3, 0.9, BBX, R2(y + 0.45)]);
  BOX(`${id}s`, id, BBX - 1.4, BBX + 1.4, R2(y + 0.72), R2(y + 0.9), -1.4, 1.4, f % 2 ? "pp" : "bld");
  P({ id: `${id}c`, layer: id, shape: "box", size: [0.14, 0.72, 0.14], pos: [0, R2(y + 0.36), 0], at: [[BBX - 1.3, 0, -1.3], [BBX + 1.3, 0, -1.3], [BBX - 1.3, 0, 1.3], [BBX + 1.3, 0, 1.3]], mat: "steel2" });
  P({ id: `${id}w`, layer: id, shape: "box", size: [0.5, 0.4, 0.02], pos: [0, R2(y + 0.38), 1.36], at: [-0.8, 0, 0.8].map((x) => [R2(BBX + x), 0, 0]), mat: "win" });
  P({ id: `${id}r`, layer: id, shape: "box", size: [2.4, 0.03, 0.05], pos: [BBX, R2(y + 0.25), 1.3], mat: "cuHi" }); }

// ═════ 站 D：鑽孔＋孔壁鍍銅（x 60；剖面看：板子前面切開，z＝0 是剖面） ═════
const DX = 60, DN = 10, DT = 0.12, DY0 = 1.08, DHW = 0.22;   // 10 層，每層 0.12；孔寬 0.44
LAY("dBase", [10, 1.2, DX, 0.5]);
BOX("dTable", "dBase", DX - 5, DX + 5, 0, 0.9, -3, 1.2, "darker"); BOX("dTableTop", "dBase", DX - 5, DX + 5, 0.9, 1.0, -3, 1.2, "steel");
for (const x of [-4.6, 4.6]) BOX(`dPost${x}`, "dBase", R2(DX + x - 0.3), R2(DX + x + 0.3), 1.0, 7.2, -2.8, -2.2, "panel");
BOX("dBeam", "dBase", DX - 4.9, DX + 4.9, 6.6, 7.4, -2.9, -2.1, "band"); BOX("dRail", "dBase", DX - 4.4, DX + 4.4, 6.8, 6.95, -2.1, -2.0, "steel2");
P({ id: "dGrid", layer: "dBase", shape: "box", size: [0.03, 0.02, 4], pos: [0, 1.01, -0.9], at: Array.from({ length: 13 }, (_, i) => [R2(DX - 4.5 + i * 0.75), 0, 0]), mat: "dark" });
BOX("dPanelBox", "dBase", DX + 5.2, DX + 6.6, 0, 3.6, -1.0, 0.6, "panel"); BOX("dScreen", "dBase", DX + 5.35, DX + 6.45, 2.5, 3.3, 0.6, 0.62, "screen");
P({ id: "dLamp", layer: "dBase", shape: "sphere", size: [0.1], pos: [0, 1.9, 0.65], at: [[DX + 5.6, 0, 0], [DX + 5.9, 0, 0], [DX + 6.2, 0, 0]], mat: "lampG" });
// 板子（剖面）：每層＝介電＋銅
const DTOP = DY0 + DN * DT;
BOX("dBackup", "dBase", DX - 3.2, DX + 3.2, 1.0, DY0, -2.1, 0, "panel2");
LAY("dBoard", [6, 1.2, DX, R2(DY0 + DN * DT / 2)]);
for (let i = 0; i < DN; i++) { const y0 = R2(DY0 + i * DT);
  for (const [s, a, b] of [["L", DX - 3, DX - DHW], ["R", DX + DHW, DX + 3]]) { BOX(`dD${i}${s}`, "dBoard", a, b, y0, R2(y0 + DT - 0.02), -2, 0, i % 2 ? "pp" : "core"); BOX(`dC${i}${s}`, "dBoard", a, b, R2(y0 + DT - 0.02), R2(y0 + DT), -2, 0, "cuHi"); }
  BOX(`dD${i}K`, "dBoard", DX - DHW, DX + DHW, y0, R2(y0 + DT), -2, -0.5, i % 2 ? "pp" : "core"); }
BOX("dHoleBack", "dBoard", DX - DHW, DX + DHW, DY0, DTOP, -0.52, -0.48, "hole");
// 孔還沒鑽之前：洞的位置被每層填滿（鑽頭往下時一層層消失）
for (let i = 0; i < DN; i++) { const id = `dPlug${i}`, y0 = R2(DY0 + i * DT); LAY(id, [0.44, 0.12, DX, R2(y0 + DT / 2)]);
  BOX(`${id}b`, id, DX - DHW, DX + DHW, y0, R2(y0 + DT - 0.02), -0.5, 0, i % 2 ? "pp" : "core"); BOX(`${id}c`, id, DX - DHW, DX + DHW, R2(y0 + DT - 0.02), R2(y0 + DT), -0.5, 0, "cuHi"); }
// 鍍銅（孔壁三面＋上下環）
LAY("dPlate", [0.6, 1.3, DX, R2((DY0 + DTOP) / 2)]);
BOX("dpL", "dPlate", R2(DX - DHW), R2(DX - DHW + 0.04), DY0 - 0.02, R2(DTOP + 0.02), -0.5, 0, "plate"); BOX("dpR", "dPlate", R2(DX + DHW - 0.04), R2(DX + DHW), DY0 - 0.02, R2(DTOP + 0.02), -0.5, 0, "plate");
BOX("dpB", "dPlate", DX - DHW, DX + DHW, DY0 - 0.02, R2(DTOP + 0.02), -0.5, -0.46, "plate");
for (const [n, y] of [["T", DTOP], ["Bt", DY0 - 0.03]]) for (const s of [-1, 1]) BOX(`dpRing${n}${s}`, "dPlate", R2(DX + s * DHW - (s > 0 ? 0 : 0.18)), R2(DX + s * DHW + (s > 0 ? 0.18 : 0)), R2(y), R2(y + 0.03), -0.7, 0, "plate");
// 表層走線（左，從板邊到孔）＋內層走線（右，在第 4 層剖面）
BOX("dTrTop", "dBoard", DX - 2.9, DX - DHW, R2(DTOP), R2(DTOP + 0.035), -0.35, -0.15, "cuHi");
for (const [a, b] of [[DX - 3.1, DX - DHW], [DX + DHW, DX + 3.1]]) BOX(`dEntry${a > DX ? "R" : "L"}`, "dBoard", R2(a), R2(b), R2(DTOP), R2(DTOP + 0.03), -2, 0, "steel2");
BOX("dEntryK", "dBoard", DX - DHW, DX + DHW, R2(DTOP), R2(DTOP + 0.03), -2, -0.5, "steel2");
const DIN = 3; BOX("dTrIn", "dBoard", DX + DHW, DX + 2.9, R2(DY0 + DIN * DT + DT - 0.02), R2(DY0 + DIN * DT + DT + 0.005), -0.08, 0.005, "gold");
// 鑽頭與主軸（dHead 整組往下）
LAY("dHead", [1.6, 4, DX, 4.6]);
BOX("dhCar", "dHead", DX - 0.8, DX + 0.8, 4.8, 6.6, -2.1, -1.3, "panel2"); BOX("dhCarB", "dHead", DX - 0.85, DX + 0.85, 6.2, 6.6, -2.15, -1.25, "band");
VC("dhMotor", "dHead", 0.5, 4.2, 5.6, "steel", { x: DX, z: -0.3 }); VC("dhMotorCap", "dHead", 0.54, 5.6, 5.75, "dark", { x: DX, z: -0.3 });
BOX("dhArm", "dHead", DX - 0.3, DX + 0.3, 5.0, 5.4, -1.3, -0.3, "steel2");
// 壓力腳（套在鑽頭外，先壓住蓋板）：dFoot 層
LAY("dFoot", [1.2, 1.6, DX, 3.4]);
P({ id: "dfRing", layer: "dFoot", shape: "tube", size: [0.45, 0.3, 0.18], rot: V, pos: [DX, R2(DTOP + 0.03 + 0.09 + 1.2), -0.3], mat: "steel" });
for (const sx of [-1, 1]) VC(`dfRod${sx}`, "dFoot", 0.05, R2(DTOP + 0.03 + 0.18 + 1.2), 4.8, "steel2", { x: R2(DX + sx * 0.38), z: -0.3 });
P({ id: "dhFin", layer: "dHead", shape: "tube", size: [0.53, 0.5, 0.05], rot: V, pos: [DX, 0, -0.3], at: [4.5, 4.8, 5.1, 5.4].map((y) => [0, y, 0]), mat: "darker" });
VC("dhCollet", "dHead", 0.2, 3.85, 4.2, "steel2", { x: DX, z: -0.3 });
VC("dhBit", "dHead", 0.21, 2.6, 3.85, "steel2", { x: DX, z: -0.3 }); VC("dhRing", "dHead", 0.22, 3.6, 3.66, "mark", { x: DX, z: -0.3 });
P({ id: "dhFlute", layer: "dHead", shape: "box", size: [0.07, 0.2, 0.05], pos: [0, 0, 0], at: Array.from({ length: 14 }, (_, i) => { const a = i * 0.9; return [R2(DX + 0.2 * Math.cos(a)), R2(2.7 + i * 0.065), R2(-0.3 + 0.2 * Math.sin(a))]; }), rot: [0, 0, 35], mat: "dark" });
P({ id: "dhTip", layer: "dHead", shape: "cone", size: [0.21, 0.01, 0.2], rot: [-90, 0, 0], pos: [DX, 2.5, -0.3], mat: "steel2" });

// ═════ 站 C：晶片接腳太多 → 一層擺不下（x 90）：封裝浮在上方、底下 10×10 錫球；四層訊號層分開，外圈在表層拉出去、越內圈越深層 ═════
const CX = 90, CN = 10, CPI = 0.34, CH = (CN - 1) * CPI / 2, CW = 3.4, CLY = [4.2, 3.2, 2.2, 1.2];
LAY("cBase", [9, 1, CX, 0.4]); BOX("cTable", "cBase", CX - 4.4, CX + 4.4, 0, 0.6, -4.4, 4.4, "band"); BOX("cTableTop", "cBase", CX - 4.4, CX + 4.4, 0.6, 0.65, -4.4, 4.4, "panel2");
for (const [x, z] of [[-3.6, -3.6], [3.6, -3.6], [-3.6, 3.6], [3.6, 3.6]]) VC(`cPost${x}${z}`, "cBase", 0.08, 0.65, 4.3, "steel2", { x: CX + x, z });
LAY("cPkg", [3.8, 1, CX, 5.6]);
BOX("cpSub", "cPkg", CX - 1.9, CX + 1.9, 5.3, 5.5, -1.9, 1.9, "substG"); BOX("cpDie", "cPkg", CX - 0.7, CX + 0.7, 5.5, 5.66, -0.8, 0.8, "chip"); BOX("cpDieT", "cPkg", CX - 0.66, CX + 0.66, 5.66, 5.665, -0.76, 0.76, "chipTop");
P({ id: "cpHbm", layer: "cPkg", shape: "box", size: [0.46, 0.28, 0.66], pos: [0, 5.64, 0], at: [[-1.2, -0.42], [-1.2, 0.42], [1.2, -0.42], [1.2, 0.42]].map(([x, z]) => [R2(CX + x), 0, z]), mat: "hbm" });
P({ id: "cpBall", layer: "cPkg", shape: "sphere", size: [0.1], pos: [0, 5.22, 0], at: Array.from({ length: CN * CN }, (_, k) => [R2(CX - CH + (k % CN) * CPI), 0, R2(-CH + Math.floor(k / CN) * CPI)]), mat: "padGold" });
const ring = (i, j) => Math.min(i, j, CN - 1 - i, CN - 1 - j);   // 0＝最外圈
CLY.forEach((y, L) => { const id = `cL${L}`; LAY(id, [7, 0.2, CX, y]);
  BOX(`${id}b`, id, CX - CW, CX + CW, R2(y - 0.1), R2(y - 0.01), -CW, CW, "ppG");
  P({ id: `${id}e`, layer: id, shape: "box", size: [R2(2 * CW), 0.02, 0.03], pos: [CX, R2(y - 0.1), 0], at: [[0, 0, -CW], [0, 0, CW]], mat: "cuHi" });
  P({ id: `${id}k`, layer: id, shape: "box", size: [0.4, 0.06, 0.4], pos: [0, R2(y - 0.08), 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(CX + a * 3.55), 0, R2(b * 3.55)]), mat: "steel" }); });
// 每層的走線：第 L 層負責 ring L（表層另外多帶 ring 0）；四個方向直直拉到板邊
const CRINGS = [[0, 1], [2], [3], [4]];
CRINGS.forEach((rs, L) => { const id = `cT${L}`, y = R2(CLY[L] + 0.0); LAY(id, [7, 0.1, CX, y]);
  const pads = [];
  for (const r of rs) for (let i = 0; i < CN; i++) for (let j = 0; j < CN; j++) { if (ring(i, j) !== r) continue;
    const x = R2(-CH + i * CPI), z = R2(-CH + j * CPI); pads.push([R2(CX + x), 0, z]);
    // 往最近的板邊拉（i 小往 −x、i 大往 +x、j 決定 ±z），每顆一條
    const dl = [i, CN - 1 - i, j, CN - 1 - j], m = dl.indexOf(Math.min(...dl));
    const ex = [-CW + 0.1, CW - 0.1][m] ?? 0, ez = [-CW + 0.1, CW - 0.1][m - 2] ?? 0;
    if (m < 2) P({ id: `${id}_${i}_${j}`, layer: id, shape: "box", size: [R2(Math.abs(ex - x)), 0.012, 0.045], pos: [R2(CX + (ex + x) / 2), y, z], mat: "cuHi" });
    else P({ id: `${id}_${i}_${j}`, layer: id, shape: "box", size: [0.045, 0.012, R2(Math.abs(ez - z))], pos: [R2(CX + x), y, R2((ez + z) / 2)], mat: "cuHi" });
  }
  P({ id: `${id}Pad`, layer: id, shape: "cyl", size: [0.07, 0.016], rot: V, pos: [0, y, 0], at: pads, mat: "padGold" });
  // 換層的過孔（從表層到這層的小銅柱）
  if (L > 0) P({ id: `${id}Via`, layer: id, shape: "cyl", size: [0.045, R2(CLY[0] - y)], rot: V, pos: [0, R2((CLY[0] + y) / 2), 0], at: pads.map(([x, , z]) => [x, 0, z]), mat: "plate" });
});

// ═════ 站 G：接地層＝隔音樓板（x 120）：上層走線（吵的）、下層走線（被吵的）；中間滑進一整片銅 ═════
const GX = 120, GW = 4.2, GZ = 2.4;
LAY("gBase", [10, 1, GX, 0.4]); BOX("gTable", "gBase", GX - 5, GX + 5, 0, 0.7, -3, 3, "band"); BOX("gTableTop", "gBase", GX - 5, GX + 5, 0.7, 0.75, -3, 3, "panel2");
for (const [x, z] of [[-4.4, -2.6], [4.4, -2.6], [-4.4, 2.6], [4.4, 2.6]]) VC(`gPost${x}${z}`, "gBase", 0.08, 0.75, 4.0, "steel2", { x: GX + x, z });
const GYT = 3.4, GYB = 1.4, GYM = 2.4;
LAY("gTopL", [8.4, 0.3, GX, GYT]); BOX("gtB", "gTopL", GX - GW, GX + GW, GYT - 0.16, GYT - 0.02, -GZ, GZ, "pp");
P({ id: "gtTr", layer: "gTopL", shape: "box", size: [R2(2 * GW - 1.2), 0.03, 0.09], pos: [GX, R2(GYT - 0.005), 0], at: [[0, 0, -0.35], [0, 0, 0.35], [0, 0, -1.4], [0, 0, 1.4]], mat: "cuHi" });
LAY("gBotL", [8.4, 0.3, GX, GYB]); BOX("gbB", "gBotL", GX - GW, GX + GW, GYB - 0.16, GYB - 0.02, -GZ, GZ, "core");
P({ id: "gbTr", layer: "gBotL", shape: "box", size: [R2(2 * GW - 1.2), 0.03, 0.09], pos: [GX, R2(GYB - 0.005), 0], at: [[0, 0, -0.35], [0, 0, 0.35], [0, 0, -1.4], [0, 0, 1.4]], mat: "cuHi" });
for (const [n, y] of [["t", GYT], ["b", GYB]]) for (const s of [-1, 1]) { BOX(`g${n}Chip${s}`, n === "t" ? "gTopL" : "gBotL", R2(GX + s * (GW - 0.3) - 0.45), R2(GX + s * (GW - 0.3) + 0.45), R2(y), R2(y + 0.3), -1.0, 1.0, "chip");
  BOX(`g${n}ChipT${s}`, n === "t" ? "gTopL" : "gBotL", R2(GX + s * (GW - 0.3) - 0.4), R2(GX + s * (GW - 0.3) + 0.4), R2(y + 0.3), R2(y + 0.305), -0.95, 0.95, "chipTop"); }
for (const [n, y, lay] of [["t", GYT, "gTopL"], ["b", GYB, "gBotL"]]) {
  P({ id: `g${n}Pin`, layer: lay, shape: "box", size: [0.06, 0.04, 0.18], pos: [0, R2(y + 0.02), 0], at: [-1, 1].flatMap((s) => Array.from({ length: 8 }, (_, i) => [[R2(GX + s * (GW - 0.3) - 0.35 + i * 0.1), 0, -1.08], [R2(GX + s * (GW - 0.3) - 0.35 + i * 0.1), 0, 1.08]]).flat()), mat: "padGold" });
  P({ id: `g${n}Pad`, layer: lay, shape: "cyl", size: [0.07, 0.02], rot: V, pos: [0, R2(y + 0.005), 0], at: [-1, 1].flatMap((s) => [-1.4, -0.35, 0.35, 1.4].map((z) => [R2(GX + s * (GW - 0.6)), 0, z])), mat: "padGold" });
  P({ id: `g${n}Via`, layer: lay, shape: "cyl", size: [0.05, 0.022], rot: V, pos: [0, R2(y + 0.006), 0], at: [-1.4, -0.35, 0.35, 1.4].map((z, i) => [R2(GX - 1.2 + i * 0.8), 0, z]), mat: "plate" });
  P({ id: `g${n}Brk`, layer: lay, shape: "box", size: [0.4, 0.06, 0.4], pos: [0, R2(y - 0.12), 0], at: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R2(GX + a * 4.35), 0, R2(b * 2.55)]), mat: "steel" }); }
LAY("gVLed", [0.3, 0.3, GX + GW - 0.3, GYB + 0.45]); SPH("gvLed", "gVLed", 0.12, GX + GW - 0.3, GYB + 0.42, 1.15, "lampY");
LAY("gPlane", [8.4, 0.1, GX, GYM]); BOX("gpB", "gPlane", GX - GW, GX + GW, GYM - 0.05, GYM + 0.05, -GZ, GZ, "gnd");
P({ id: "gpVia", layer: "gPlane", shape: "cyl", size: [0.07, 0.11], rot: V, pos: [0, GYM, 0], at: Array.from({ length: 14 }, (_, i) => [R2(GX - GW + 0.4 + (i % 7) * 1.25), 0, i < 7 ? -2.1 : 2.1]), mat: "padGold" });
P({ id: "gpEdge", layer: "gPlane", shape: "box", size: [R2(2 * GW), 0.012, 0.012], pos: [GX, R2(GYM + 0.052), R2(GZ + 0.002)], mat: "cuHi" });

// ═════ 站 L：層數對照（x 150）：一般主機板（十幾層）vs 加速器底板（二十多層），剖面條紋 ═════
const LX = 150;
LAY("lBase", [12, 1, LX, 0.4]); BOX("lTable", "lBase", LX - 6, LX + 6, 0, 0.7, -2.6, 2.6, "band"); BOX("lTableTop", "lBase", LX - 6, LX + 6, 0.7, 0.75, -2.6, 2.6, "panel2");
const slab = (pre, lay, x0, x1, n, y0, t) => { for (let i = 0; i < n; i++) { const y = R2(y0 + i * t);
  BOX(`${pre}d${i}`, lay, x0, x1, y, R2(y + t * 0.7), -1.6, 1.6, i % 2 ? "pp" : "core"); BOX(`${pre}c${i}`, lay, x0, x1, R2(y + t * 0.7), R2(y + t), -1.6, 1.6, "cuHi"); } return R2(y0 + n * t); };
LAY("lNorm", [4.4, 1.4, LX - 3, 1.4]); const lnT = slab("ln", "lNorm", LX - 5.2, LX - 0.8, 14, 0.75, 0.09); BOX("lnMask", "lNorm", LX - 5.2, LX - 0.8, lnT, R2(lnT + 0.03), -1.6, 1.6, "pcb");
P({ id: "lnChip", layer: "lNorm", shape: "box", size: [1.2, 0.2, 1.2], pos: [LX - 3, R2(lnT + 0.13), 0], mat: "chip" });
LAY("lAI", [4.4, 2.6, LX + 3, 2.0]); const laT = slab("la", "lAI", LX + 0.8, LX + 5.2, 24, 0.75, 0.09); BOX("laMask", "lAI", LX + 0.8, LX + 5.2, laT, R2(laT + 0.03), -1.6, 1.6, "pcb");
BOX("laSub", "lAI", LX + 1.9, LX + 4.1, R2(laT + 0.03), R2(laT + 0.15), -1.1, 1.1, "subst"); BOX("laDie", "lAI", LX + 2.5, LX + 3.5, R2(laT + 0.15), R2(laT + 0.27), -0.6, 0.6, "chip");
P({ id: "laHbm", layer: "lAI", shape: "box", size: [0.3, 0.2, 0.45], pos: [0, R2(laT + 0.24), 0], at: [[LX + 2.15, 0, -0.35], [LX + 2.15, 0, 0.35], [LX + 3.85, 0, -0.35], [LX + 3.85, 0, 0.35]], mat: "hbm" });

// ═════ 站 R：背鑽（x 180；剖面）：16 層板架在治具，通孔只在第 5 層接出去，下面多一段殘段；從背面用稍大的鑽頭鑽掉 ═════
const RX0 = 180, RN = 16, RT = 0.1, RY0 = 3.0, RHW = 0.2, REX = 11;   // REX：從底數第 11 層（上面第 5 層）接出去
const RTOP = R2(RY0 + RN * RT), REY = R2(RY0 + REX * RT + RT);
LAY("rFix", [10, 2.2, RX0, 1.1]);
BOX("rfBedL", "rFix", RX0 - 5, RX0 - 0.9, 0, 0.5, -2.6, 1.0, "darker"); BOX("rfBedR", "rFix", RX0 + 0.9, RX0 + 5, 0, 0.5, -2.6, 1.0, "darker");
for (const x of [-4.2, 4.2]) BOX(`rfBlk${x}`, "rFix", R2(RX0 + x - 0.5), R2(RX0 + x + 0.5), 0.5, RY0, -2.4, 0.8, "steel");
P({ id: "rfClamp", layer: "rFix", shape: "box", size: [0.8, 0.25, 0.6], pos: [0, R2(RTOP + 0.13), -1.2], at: [[RX0 - 4.2, 0, 0], [RX0 + 4.2, 0, 0]], mat: "dark" });
LAY("rBoard", [8, 1.6, RX0, R2((RY0 + RTOP) / 2)]);
for (let i = 0; i < RN; i++) { const y0 = R2(RY0 + i * RT);
  for (const [s, a, b] of [["L", RX0 - 4, RX0 - RHW], ["R", RX0 + RHW, RX0 + 4]]) { BOX(`rD${i}${s}`, "rBoard", a, b, y0, R2(y0 + RT - 0.018), -2, 0, i % 2 ? "pp" : "core"); BOX(`rC${i}${s}`, "rBoard", a, b, R2(y0 + RT - 0.018), R2(y0 + RT), -2, 0, "cuHi"); }
  BOX(`rD${i}K`, "rBoard", RX0 - RHW, RX0 + RHW, y0, R2(y0 + RT), -2, -0.5, i % 2 ? "pp" : "core"); }
BOX("rHoleBack", "rBoard", RX0 - RHW, RX0 + RHW, RY0, RTOP, -0.52, -0.48, "hole");
// 孔壁鍍銅：上段（有用）與下段殘段（rStub，背鑽時從下往上一段段消失）
LAY("rPlateU", [0.5, 0.6, RX0, R2((REY + RTOP) / 2)]);
for (const [n, a, b] of [["L", RX0 - RHW, RX0 - RHW + 0.04], ["R", RX0 + RHW - 0.04, RX0 + RHW]]) BOX(`rpU${n}`, "rPlateU", R2(a), R2(b), R2(REY - 0.02), R2(RTOP + 0.02), -0.5, 0, "plate");
BOX("rpUB", "rPlateU", RX0 - RHW, RX0 + RHW, R2(REY - 0.02), R2(RTOP + 0.02), -0.5, -0.46, "plate");
for (const s of [-1, 1]) BOX(`rpRing${s}`, "rPlateU", R2(RX0 + s * RHW - (s > 0 ? 0 : 0.16)), R2(RX0 + s * RHW + (s > 0 ? 0.16 : 0)), RTOP, R2(RTOP + 0.03), -0.7, 0, "plate");
const RSN = 5, RSH = R2((REY - RY0) / RSN);
for (let k = 0; k < RSN; k++) { const id = `rStub${k}`, y0 = R2(RY0 - 0.03 + k * RSH), y1 = R2(RY0 + (k + 1) * RSH); LAY(id, [0.5, RSH, RX0, R2((y0 + y1) / 2)]);
  BOX(`${id}L`, id, RX0 - RHW, R2(RX0 - RHW + 0.04), y0, y1, -0.5, 0, "plate"); BOX(`${id}R`, id, R2(RX0 + RHW - 0.04), RX0 + RHW, y0, y1, -0.5, 0, "plate"); BOX(`${id}B`, id, RX0 - RHW, RX0 + RHW, y0, y1, -0.5, -0.46, "plate"); }
// 背鑽後：下段孔變大一點（深色），只留很短一截
LAY("rBack", [0.6, 1.1, RX0, R2((RY0 + REY) / 2)]); BOX("rbHole", "rBack", RX0 - RHW - 0.08, RX0 + RHW + 0.08, R2(RY0 - 0.02), R2(REY - 0.08), -0.5, 0.004, "hole");
// 走線：表層從左進、第 5 層從右出去
BOX("rTrTop", "rBoard", RX0 - 3.9, RX0 - RHW, RTOP, R2(RTOP + 0.03), -0.35, -0.15, "cuHi");
BOX("rTrEx", "rBoard", RX0 + RHW, RX0 + 3.9, R2(REY - 0.018), R2(REY + 0.005), -0.08, 0.005, "gold");
// 背鑽鑽頭（從下面往上）
LAY("rBit", [1.2, 2.9, RX0, 1.45]);
VC("rbMotor", "rBit", 0.42, 0.55, 1.75, "steel", { x: RX0, z: -0.3 }); VC("rbCollet", "rBit", 0.22, 1.75, 2.05, "steel2", { x: RX0, z: -0.3 });
P({ id: "rbFin", layer: "rBit", shape: "tube", size: [0.45, 0.42, 0.05], rot: V, pos: [RX0, 0, -0.3], at: [0.8, 1.1, 1.4].map((y) => [0, y, 0]), mat: "darker" });
BOX("rbBase", "rFix", RX0 - 0.6, RX0 + 0.6, 0.0, 0.3, -0.9, 0.3, "dark");
for (const sx of [-1, 1]) BOX(`rbRail${sx}`, "rFix", R2(RX0 + sx * 0.55 - 0.05), R2(RX0 + sx * 0.55 + 0.05), 0.3, 2.9, -0.75, -0.65, "steel2");   // 滑軌：主軸沿著往上
SEG3("rbCable0", "rFix", [RX0 + 0.6, 0.15, -0.3], [RX0 + 1.2, 0.15, -0.3], 0.05, "rubber"); SEG3("rbCable1", "rFix", [RX0 + 1.2, 0.15, -0.3], [RX0 + 1.6, 0.05, -0.9], 0.05, "rubber");
BOX("rbSlide", "rBit", RX0 - 0.6, RX0 + 0.6, 0.3, 0.55, -0.8, -0.6, "dark");   // 滑座（跟主軸一起走）
VC("rbBit", "rBit", 0.28, 2.05, 2.75, "steel2", { x: RX0, z: -0.3 }); P({ id: "rbFlute", layer: "rBit", shape: "box", size: [0.08, 0.2, 0.05], pos: [0, 0, 0], at: Array.from({ length: 10 }, (_, i) => { const a = i * 0.9; return [R2(RX0 + 0.27 * Math.cos(a)), R2(2.12 + i * 0.065), R2(-0.3 + 0.27 * Math.sin(a))]; }), rot: [0, 0, 35], mat: "dark" });
P({ id: "rbTip", layer: "rBit", shape: "cone", size: [0.01, 0.28, 0.2], rot: [-90, 0, 0], pos: [RX0, 2.85, -0.3], mat: "steel2" });

// ═════ 站 V：台灣公司展示台（x 210）：兩座台，名牌＋國旗；一疊高層數板（側面一道道銅）＋立起的加速器板樣品 ═════
const VX = 210;
const VSIGNS = [["mbgce", "金像電"], ["mbzdt", "臻鼎"]];
{ const r = spawnSync("node", [path.join(HERE, "..", "..", "scripts", "three", "make-brand-tex.mjs"), "tech-mobo", "flag:TW", ...VSIGNS.map(([id, t]) => `text:${id}=${t}`)], { encoding: "utf8" }); if (r.status !== 0) { console.error(r.stderr); process.exit(1); } }
VSIGNS.forEach(([id]) => { materials[`t_${id}`] = { kind: "unlit", color: "#FFFFFF", img: `tex/brand/sign-${id}.png` }; });
materials.flag_TW = { kind: "unlit", color: "#FFFFFF", img: "tex/brand/flag-TW.png" };
for (const [k, dx] of [[0, -2.6], [1, 2.6]]) {
  const id = `vP${k}`, x = VX + dx; LAY(id, [4, 3.6, x, 1.8]);
  BOX(`${id}Pl`, id, x - 2, x + 2, 0, 1.1, -1.7, 1.7, "band"); BOX(`${id}Top`, id, x - 2, x + 2, 1.1, 1.15, -1.7, 1.7, "panel2"); BOX(`${id}Kick`, id, x - 2.05, x + 2.05, 0, 0.12, -1.75, 1.75, "darker");
  for (let s = 0; s < 3; s++) { const jx = R2(((s * 37 + k * 11) % 7 - 3) * 0.03), y = R2(1.15 + s * 0.3);
    BOX(`${id}B${s}`, id, x - 1.5 + jx, x + 1.5 + jx, y, R2(y + 0.27), -1.3, 0.9, "core"); BOX(`${id}M${s}`, id, x - 1.5 + jx, x + 1.5 + jx, R2(y + 0.27), R2(y + 0.29), -1.3, 0.9, "pcb");
    P({ id: `${id}S${s}`, layer: id, shape: "box", size: [3.0, 0.008, 0.01], pos: [R2(x + jx), 0, 0.905], at: Array.from({ length: 10 }, (_, i) => [0, R2(y + 0.02 + i * 0.025), 0]), mat: "cuHi" }); }
  const bz = -1.4, byc = 2.9;
  BOX(`${id}Easel`, id, x - 0.08, x + 0.08, 1.15, 2.2, R2(bz - 0.14), R2(bz - 0.04), "dark");
  BOX(`${id}Bd`, id, x - 1.4, x + 1.4, R2(byc - 0.9), R2(byc + 0.9), R2(bz - 0.04), R2(bz + 0.03), "pcb");
  BOX(`${id}Sub`, id, x - 0.6, x + 0.6, R2(byc - 0.35), R2(byc + 0.45), R2(bz + 0.03), R2(bz + 0.09), "subst"); BOX(`${id}Die`, id, x - 0.28, x + 0.28, R2(byc - 0.12), R2(byc + 0.22), R2(bz + 0.09), R2(bz + 0.14), "chip");
  P({ id: `${id}Hbm`, layer: id, shape: "box", size: [0.18, 0.26, 0.05], pos: [0, 0, R2(bz + 0.11)], at: [[-0.43, -0.1], [-0.43, 0.22], [0.43, -0.1], [0.43, 0.22]].map(([a, b]) => [R2(x + a), R2(byc + b), 0]), mat: "hbm" });
  P({ id: `${id}Ind`, layer: id, shape: "box", size: [0.26, 0.22, 0.12], pos: [0, R2(byc - 0.68), R2(bz + 0.09)], at: Array.from({ length: 7 }, (_, i) => [R2(x - 1.05 + i * 0.35), 0, 0]), mat: "ind" });
  P({ id: `${id}Tr`, layer: id, shape: "box", size: [0.03, 0.5, 0.01], pos: [0, R2(byc + 0.68), R2(bz + 0.035)], at: Array.from({ length: 12 }, (_, i) => [R2(x - 1.1 + i * 0.2), 0, 0]), mat: "padGold" });
  P({ id: `${id}Sign`, layer: id, shape: "plane", size: [2.2, 0.7], pos: [R2(x + 0.3), 0.6, 1.72], mat: `t_${VSIGNS[k][0]}`, uv01: true });
  P({ id: `${id}Flag`, layer: id, shape: "plane", size: [0.72, 0.48], pos: [R2(x - 1.45), 0.6, 1.72], mat: "flag_TW", uv01: true });
}

// ═════ 站 N：下一集＝晶片設計（x 240）：桌上螢幕顯示晶片平面圖（方塊分區）、放大的晶片模型（核心陣列、快取、輸入輸出環） ═════
const NX = 240;
LAY("nDesk", [10, 2, NX, 1]); BOX("ndTop", "nDesk", NX - 5, NX + 5, 1.6, 1.75, -2.4, 2.4, "desk");
for (const [x, z] of [[-4.7, -2.1], [4.7, -2.1], [-4.7, 2.1], [4.7, 2.1]]) BOX(`ndLeg${x}${z}`, "nDesk", R2(NX + x - 0.1), R2(NX + x + 0.1), 0, 1.6, R2(z - 0.1), R2(z + 0.1), "steel");
LAY("nMon", [5, 3.4, NX - 1.8, 3.8]);
BOX("nmStand", "nMon", NX - 2.0, NX - 1.6, 1.75, 2.6, -1.9, -1.7, "steel"); BOX("nmFoot", "nMon", NX - 2.6, NX - 1.0, 1.75, 1.8, -2.2, -1.3, "steel");
BOX("nmFrame", "nMon", NX - 4.3, NX + 0.7, 2.4, 5.4, -1.75, -1.6, "darker"); BOX("nmScr", "nMon", NX - 4.15, NX + 0.55, 2.55, 5.25, -1.6, -1.58, "dark");
[["fpA", -4.0, 2.7, -2.4, 4.2], ["fpA", -2.3, 2.7, -0.7, 4.2], ["fpB", -0.6, 2.7, 0.4, 4.2], ["fpC", -4.0, 4.3, -1.5, 5.1], ["fpD", -1.4, 4.3, 0.4, 5.1]].forEach(([m, x0, y0, x1, y1], q) =>
  BOX(`nmB${q}`, "nMon", R2(NX + x0), R2(NX + x1), y0, y1, -1.58, -1.56, m));
BOX("nmKey", "nMon", NX - 3.2, NX - 0.4, 1.75, 1.82, 0.2, 1.1, "darker");
P({ id: "nmKeyK", layer: "nMon", shape: "box", size: [0.16, 0.03, 0.16], pos: [0, 1.835, 0], at: Array.from({ length: 30 }, (_, i) => [R2(NX - 3.05 + (i % 15) * 0.18), 0, i < 15 ? 0.45 : 0.75]), mat: "steel2" });
LAY("nChip", [3, 1.2, NX + 2.9, 2.3]);
BOX("ncBase", "nChip", NX + 1.6, NX + 4.2, 1.75, 1.95, -1.3, 1.3, "subst");
BOX("ncDie", "nChip", NX + 2.0, NX + 3.8, 1.95, 2.1, -0.9, 0.9, "chip");
P({ id: "ncCore", layer: "nChip", shape: "box", size: [0.34, 0.03, 0.34], pos: [0, 2.115, 0], at: Array.from({ length: 12 }, (_, i) => [R2(NX + 2.3 + (i % 4) * 0.42), 0, R2(-0.6 + Math.floor(i / 4) * 0.42)]), mat: "fpA" });
BOX("ncCache", "nChip", NX + 2.1, NX + 3.7, 2.1, 2.13, 0.55, 0.82, "fpB");
P({ id: "ncIO", layer: "nChip", shape: "box", size: [0.08, 0.03, 0.08], pos: [0, 2.115, 0], at: [...Array.from({ length: 14 }, (_, i) => [R2(NX + 2.05 + i * 0.13), 0, -0.86]), ...Array.from({ length: 14 }, (_, i) => [R2(NX + 2.05 + i * 0.13), 0, 0.86])], mat: "padGold" });
P({ id: "ncBall", layer: "nChip", shape: "sphere", size: [0.07], pos: [0, 1.93, 1.32], at: Array.from({ length: 12 }, (_, i) => [R2(NX + 1.8 + i * 0.2), 0, 0]), mat: "padGold" });

// ═════ 動作 ═════
const ky = R2(KBY + 0.02);
actions.kSig = { type: "flow", _說明: "鉤子：加速器到連接器的走線上訊號來回跑（示意）", layer: "kBoard", path: [[-2.7, ky, -2.3], [-2.7, ky, -2.75], [-3.24, ky, -3.0], [-4.5, ky, -3.1]], n: 4, size: 0.1, shape: "dot", rate: 0.9, color: "sigC", track: false };
actions.kSig2 = { type: "flow", layer: "kBoard", path: [[2.7, ky, -2.3], [2.7, ky, -2.75], [3.24, ky, -3.0], [4.5, ky, -3.1]], n: 4, size: 0.1, shape: "dot", rate: 0.9, color: "sigC", track: false };
actions.kDie = { type: "pulse", _說明: "加速器晶片運算中", parts: ["kADieT", "kBDieT"], color: "screen", glow: 0.5, freq: 1.2, halo: 0 };
actions.bHeat = { type: "pulse", _說明: "上下熱板加熱（示意，不標溫度）", parts: ["bPlBH", "btH"], color: "heatC", glow: 0.9, freq: 0.8, halo: 0 };
actions.bPPHot = { type: "pulse", _說明: "膠片受熱變軟、流動", parts: ["bL1b", "bL3b", "bL5b", "bL7b"], color: "hotC", glow: 0.35, freq: 1.0, halo: 0 };
actions.dSpin = { type: "rotate", _說明: "主軸高速轉（示意轉速）", parts: ["dhBit", "dhFlute", "dhTip", "dhCollet"], axis: [0, 1, 0], pivot: [DX, 0, -0.3], rps: 3, rampSpin: true };
actions.dChips = { type: "flow", _說明: "鑽屑從孔口被推到板面兩側", layer: "dBase", path: [[DX + 0.25, R2(DTOP + 0.05), -0.2], [DX + 1.3, R2(DTOP + 0.05), -0.2]], n: 5, size: 0.05, shape: "dot", rate: 1.4, color: "cuHi", track: false };
actions.dPlateGlow = { type: "pulse", _說明: "孔壁鍍上銅（發亮一下）", parts: ["dpL", "dpR", "dpB"], color: "plateC", glow: 0.7, freq: 1.0, halo: 0 };
actions.dSig = { type: "flow", _說明: "訊號：表層走線 → 沿孔壁往下 → 第 4 層走線出去（搭電梯換樓層）", layer: "dBoard", path: [[DX - 2.8, R2(DTOP + 0.04), -0.1], [DX - DHW, R2(DTOP + 0.04), -0.1], [DX - DHW + 0.05, R2(DY0 + DIN * DT + DT), 0.02], [DX + 2.8, R2(DY0 + DIN * DT + DT), 0.02]], n: 4, size: 0.1, shape: "dot", rate: 0.6, color: "sigC", track: true };
actions.cBall = { type: "pulse", _說明: "錫球（接腳）一顆顆亮，密密麻麻", parts: ["cpBall"], color: "padGold", glow: 0.6, freq: 1.4, halo: 0 };
actions.gNoise = { type: "wave", _說明: "上層的快訊號往外散雜訊（波紋往下打到下層）", from: { layer: "gTopL", p: [GX - 1.5, GYT - 0.1, 0] }, dir: [0, -1, 0], reach: 2.1, count: 4, r0: 0.4, spread: 0.6, rate: 0.9, phase: 0, color: "noiseC" };
actions.gNoise2 = { type: "wave", from: { layer: "gTopL", p: [GX + 1.5, GYT - 0.1, 0] }, dir: [0, -1, 0], reach: 2.1, count: 4, r0: 0.4, spread: 0.6, rate: 0.9, phase: 0.5, color: "noiseC" };
actions.gBlocked = { type: "wave", _說明: "接地層滑進來後：雜訊只走到接地層就停", from: { layer: "gTopL", p: [GX, GYT - 0.1, 0] }, dir: [0, -1, 0], reach: 0.9, count: 3, r0: 0.4, spread: 0.6, rate: 0.9, phase: 0, color: "noiseC" };
actions.gSigT = { type: "flow", _說明: "上層快訊號", layer: "gTopL", path: [[GX - GW + 0.6, R2(GYT + 0.03), -0.35], [GX + GW - 0.6, R2(GYT + 0.03), -0.35]], n: 5, size: 0.09, shape: "dot", rate: 1.2, color: "sigC", track: false };
actions.gVicT = { type: "trace", _說明: "下層訊號被吵：線上波形亂跳（示意，不是量測）", from: { layer: "gBotL", p: [GX - GW + 0.6, GYB + 0.1, 0.35] }, to: { layer: "gBotL", p: [GX + GW - 0.6, GYB + 0.1, 0.35] }, up: [0, 1, 0], amp: 0.22, cycles: 7, rate: 1.4, harmonics: [[3, 0.5], [7, 0.3]], radius: 0.025, color: "noiseC" };
actions.gVicOK = { type: "trace", _說明: "接地層擋住後：下層訊號平穩", from: { layer: "gBotL", p: [GX - GW + 0.6, GYB + 0.1, 0.35] }, to: { layer: "gBotL", p: [GX + GW - 0.6, GYB + 0.1, 0.35] }, up: [0, 1, 0], amp: 0.03, cycles: 2, rate: 0.6, radius: 0.025, color: "okC" };
actions.gLedBad = { type: "pulse", parts: ["gvLed"], color: "lampR", glow: 0.9, freq: 3.0, halo: 0 };
actions.rSig = { type: "flow", _說明: "訊號：表層進 → 沿孔壁往下 → 第 5 層出去", layer: "rBoard", path: [[RX0 - 3.8, R2(RTOP + 0.04), -0.1], [RX0 - RHW, R2(RTOP + 0.04), -0.1], [RX0 - RHW + 0.05, REY, 0.02], [RX0 + 3.8, REY, 0.02]], n: 4, size: 0.1, shape: "dot", rate: 0.6, color: "sigC", track: true };
actions.rRefl = { type: "flow", _說明: "多出來的殘段：訊號跑進去撞到底又彈回來（像死巷）", layer: "rBoard", path: [[RX0 + 0.06, REY, 0.04], [RX0 + 0.06, R2(RY0 + 0.05), 0.04], [RX0 + 0.12, R2(RY0 + 0.05), 0.04], [RX0 + 0.12, REY, 0.04]], n: 3, size: 0.1, shape: "dot", rate: 0.9, color: "noiseC", track: false };
actions.rSpin = { type: "rotate", parts: ["rbBit", "rbFlute", "rbTip", "rbCollet"], axis: [0, 1, 0], pivot: [RX0, 0, -0.3], rps: 3, rampSpin: true };
actions.nScr = { type: "pulse", _說明: "螢幕上的晶片平面圖亮著", parts: ["nmB0", "nmB1", "nmB2", "nmB3", "nmB4"], color: "screen", glow: 0.3, freq: 0.6, halo: 0 };

// 標註點
Object.assign(anchors, {
  kGpuA: A("kBoard", [-2.7, R2(KBY + 0.3), -0.6], -150, -100), kEdgeA: A("kBoard", [3.0, R2(KB0 + 0.3), 4.0], 150, 100), kSliceA: A("kSl11", [KSX, R2(KB0 + 0.6), KSZ], 150, -100),
  bCuA: A("bL8", [R2(BX - BW), R2(BY[8][1]), BZ], -150, -100), bCoreA: A("bL4", [R2(BX + BW), R2((BY[4][0] + BY[4][1]) / 2), BZ], 150, -100), bPPA: A("bL3", [R2(BX - BW), R2((BY[3][0] + BY[3][1]) / 2), BZ], -150, 100), bBldA: A("bBld5", [BBX, 4.6, 1.4], -150, -100), bTopA: A("bTop", [R2(BX + 3.8), 6.15, 2.8], 150, -100),
  dBitA: A("dHead", [DX + 0.2, 3.3, -0.3], 150, -100), dPlateA: A("dPlate", [DX + DHW, R2(DY0 + 0.6), 0], 150, 100), dTrA: A("dBoard", [DX + 2.2, R2(DY0 + DIN * DT + DT), 0], 150, 100),
  cBallA: A("cPkg", [R2(CX + CH), 5.2, R2(CH)], 150, -100), cL0A: A("cT0", [R2(CX - CW + 0.4), CLY[0], R2(CW - 0.4)], -150, -100), cL3A: A("cT3", [R2(CX + 2 * CPI - CH), R2((CLY[0] + CLY[3]) / 2), R2(2 * CPI - CH)], 150, 100),
  gTopA: A("gTopL", [R2(GX - 2), GYT, -0.35], -150, -100), gPlaneA: A("gPlane", [R2(GX + GW), GYM, GZ], 150, 100), gBotA: A("gBotL", [R2(GX + 2), GYB, 0.35], 150, 100),
  lNormA: A("lNorm", [LX - 3, 2.1, 1.6], -150, -100), lAIA: A("lAI", [LX + 3, 3.2, 1.6], 150, -100),
  rStubA: A("rStub1", [R2(RX0 + RHW), R2(RY0 + 0.4), 0], 150, 100), rExA: A("rBoard", [RX0 + 2.5, REY, 0], 150, -100), rBitA: A("rBit", [RX0 + 0.3, 2.4, -0.3], 150, 100),
  vA0: A("vP0", [VX - 2.6, 2.2, 1.2], -150, -100), vA1: A("vP1", [VX + 2.6, 2.2, 1.2], 150, -100),
  nMonA: A("nMon", [NX - 1.8, 5.3, -1.6], -150, -100), nChipA: A("nChip", [NX + 2.9, 2.13, 0], 150, -100),
});

const model = {
  name: "示意 AI 伺服器主機板：加速器底板、多層疊構（芯板／膠片／銅）與熱壓、鑽孔鍍銅、接腳逃線分層、接地層擋雜訊、層數對照、背鑽、台灣廠商、下一集晶片設計（示意，非特定廠牌／型號）",
  unit: "示意（放大）",
  size: { w: 40, h: 18, r: 0.6, t: 30 },
  palette, materials,
  partNames: { kBoard: "主機板", bL4: "芯板", bL3: "膠片", dPlate: "鍍銅孔", gPlane: "接地層" },
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 },
  camera: { stand: { d: 70, elev: 24, y: 4 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: { BX, DX, CX, GX, LX, RX0, VX, NX, BTOP: R2(BTOP), DTOP: R2(DTOP), DT, DN, RTOP, REY, RSN, CLY, KSL, DY0, RY0, RTIP: 2.95, DTOP: R2(DTOP) },
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
console.log(`✔ model.json：${parts.length} 個零件、${parts.reduce((a, p) => a + Math.max(1, p.at?.length ?? 0), 0)} 個實體、${layers.length} 層`);
