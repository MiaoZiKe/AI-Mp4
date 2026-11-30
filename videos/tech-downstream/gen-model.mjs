// node videos/tech-downstream/gen-model.mjs → 寫 videos/tech-downstream/model.json
// 2026/11/30 tech-downstream（系列 3 開頭總覽：晶片做好之後還要經過哪幾關）。
// 做法：下游各集已過雙審的 3D 站點直接搬來（先跑各集 gen-model.mjs，再從它們的 model.json 依 x 範圍挑圖層、平移、加前綴），
// 再加一站自建的「台灣公司」名牌台。每站相隔 200，換站硬切。單位沿用各集（示意）：
//   D 切割站（tech-dicing：切割機、晶圓貼膠膜繃鐵框、鑽石刀片＋冷卻水）x 0｜K 晶片／載板／主機板三層（tech-abfsub）x 200｜
//   W 打線近景（tech-wirebond：導線架、晶片、金線）x 400｜T 測試區（tech-tester：測試機、測試頭、分選機）x 600｜
//   R 通路倉庫貨架（tech-icdist）x 800｜N 晶片焊到主機板（tech-icdist）x 1000｜C 台灣公司名牌台（自建）x 1200
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const ROOT = path.join(HERE, "..", "..");
const R2 = (x) => Math.round(x * 1000) / 1000;

const SRC = [
  // [前綴, 來源 slug, 來源 x 範圍, 本片 x, 不要的圖層]
  ["dc", "tech-dicing", [-40, 40], 0, []],
  ["kb", "tech-abfsub", [-16, 16], 200, []],
  ["wb", "tech-wirebond", [-22, 22], 400, []],
  ["ts", "tech-tester", [-22, 14], 600, ["tBad"]],
  ["ir", "tech-icdist", [76, 106], 800, []],
  ["in", "tech-icdist", [222, 250], 1000, []],
];
const palette = {}, materials = {}, parts = [], layers = [], anchors = {}, actions = {}, info = { ST: {} };
const done = new Set();
for (const [pre, slug, [x0, x1], X, skip] of SRC) {
  if (!done.has(slug)) {
    const gm = path.join(ROOT, "videos", slug, "gen-model.mjs");
    const r = spawnSync("node", [gm], { encoding: "utf8" }); if (r.status !== 0) { console.error(slug, r.stderr); process.exit(1); }
    done.add(slug);
  }
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, "videos", slug, "model.json"), "utf8"));
  const byL = {};
  for (const p of m.parts) (byL[p.layer] ??= []).push(p);
  const keep = new Set();
  for (const l of m.layers) {
    const ps = byL[l.id] ?? [];
    if (!ps.length || skip.includes(l.id) || /^floor/.test(l.id)) continue;
    if (ps.some((p) => p.shape === "slab" && p.size[0] > 100)) continue;
    const xs = ps.flatMap((p) => (p.at ? p.at.map((a) => p.pos[0] + a[0]) : [p.pos[0]]));
    if (Math.min(...xs) >= x0 && Math.max(...xs) <= x1) keep.add(l.id);
  }
  const dx = X - (x0 + x1) / 2;
  const cx = (x0 + x1) / 2;
  const P = (k) => `${pre}_${k}`;
  const L = (id) => `${pre}${id[0].toUpperCase()}${id.slice(1)}`;
  for (const [k, v] of Object.entries(m.palette)) palette[P(k)] = v;
  const usedMat = new Set();
  for (const l of m.layers) if (keep.has(l.id)) {
    layers.push({ ...l, id: L(l.id), outline: l.outline ? [l.outline[0], l.outline[1], R2(l.outline[2] + dx), l.outline[3]] : l.outline });
  }
  const idMap = {};
  for (const p of m.parts) if (keep.has(p.layer)) {
    const q = JSON.parse(JSON.stringify(p));
    q.id = P(p.id); idMap[p.id] = q.id; q.layer = L(p.layer); q.pos = [R2(p.pos[0] + dx), p.pos[1], p.pos[2]];
    usedMat.add(p.mat); q.mat = P(p.mat); if (q.jmat) { usedMat.add(q.jmat); q.jmat = P(q.jmat); }
    parts.push(q);
  }
  for (const k of usedMat) { const v = { ...m.materials[k] }; if (v.color && m.palette[v.color]) v.color = P(v.color); if (v.emissive && m.palette[v.emissive]) v.emissive = P(v.emissive); materials[P(k)] = v; }
  for (const [k, a] of Object.entries(m.anchors ?? {})) if (keep.has(a.layer)) anchors[`${pre}${k[0].toUpperCase()}${k.slice(1)}`] = { ...a, layer: L(a.layer), p: [R2(a.p[0] + dx), a.p[1], a.p[2]] };
  for (const [k, a] of Object.entries(m.actions ?? {})) {
    const ok = (a.layer ? keep.has(a.layer) : true) && (a.parts ? a.parts.every((id) => idMap[id]) : true);
    if (!ok || (!a.layer && !a.parts)) continue;
    const b = JSON.parse(JSON.stringify(a));
    if (b.layer) b.layer = L(b.layer);
    if (b.parts) b.parts = b.parts.map((id) => idMap[id]);
    if (b.path) b.path = b.path.map(([x, y, z]) => [R2(x + dx), y, z]);
    if (b.pivot) b.pivot = [R2(b.pivot[0] + dx), b.pivot[1], b.pivot[2]];
    if (b.pivots) b.pivots = Object.fromEntries(Object.entries(b.pivots).map(([id, v]) => [idMap[id] ?? id, [R2(v[0] + dx), v[1], v[2]]]));
    if (b.color && m.palette[b.color]) b.color = P(b.color);
    actions[`${pre}${k[0].toUpperCase()}${k.slice(1)}`] = b;
  }
  info.ST[pre] = { X, dx: R2(dx), srcCx: cx, layers: [...keep].map(L) };
  if (pre === "ts") info.tsInfo = Object.fromEntries(Object.entries(m.info).filter(([, v]) => typeof v === "number").map(([k, v]) => [k, R2(v + dx)]));
}

// ═════ 地板（每站一塊，示意）═════
Object.assign(palette, { floorC: "#C9D2DE", seam: "#8E9BB0", panel: "#F3F5F8", band: "#24324C", steel: "#7D8CA6", steel2: "#A9B5C7", dark: "#3E4A60", gold: "#C9A24A", pcbC: "#2F7A4A", smC: "#2E6B47", dieC2: "#3B4658", solderC: "#C9CDD4", cuC: "#C8743A", lidC: "#B9C2CF", kraftC: "#C9A66B", trayC: "#262B36", abfC: "#EFE4C8", markC: "#E8613C", screen: "#5B8DEF" });
const M = (kind, color, o = {}) => ({ kind, color, ...o });
Object.assign(materials, {
  floor: M("std", "floorC", { rough: 0.7, metal: 0.3, tex: "brushed", texScale: 3 }), seam: M("std", "seam", { rough: 0.6, metal: 0.3 }),
  panel: M("std", "panel", { rough: 0.55, metal: 0.05, env: 0.25 }), band: M("std", "band", { rough: 0.4, metal: 0.3, env: 0.4 }),
  steel: M("std", "steel", { rough: 0.35, metal: 0.85, env: 0.5 }), steel2: M("std", "steel2", { rough: 0.3, metal: 0.8, env: 0.6, tex: "brushed", texScale: 2 }),
  dark: M("std", "dark", { rough: 0.5, metal: 0.4, env: 0.3 }), gold: M("std", "gold", { rough: 0.3, metal: 0.9, env: 0.8 }),
  pcbT: M("std", "pcbC", { rough: 0.5, metal: 0.1, tex: "traces", texScale: 2 }), sm: M("std", "smC", { rough: 0.4, metal: 0.05, env: 0.4 }),
  die2: M("std", "dieC2", { rough: 0.3, metal: 0.6, env: 0.7 }), solder: M("std", "solderC", { rough: 0.25, metal: 0.95, env: 0.9 }), cu: M("std", "cuC", { rough: 0.3, metal: 0.9, env: 0.8 }),
  lid: M("std", "lidC", { rough: 0.3, metal: 0.85, env: 0.7, tex: "brushed", texScale: 1 }), kraft: M("std", "kraftC", { rough: 0.85, metal: 0 }), tray: M("std", "trayC", { rough: 0.7, metal: 0.05 }),
  abf: M("std", "abfC", { rough: 0.8, metal: 0, env: 0.15 }), tapeM: M("std", "markC", { rough: 0.35, metal: 0, env: 0.3 }), labelW: M("std", "panel", { rough: 0.6, metal: 0 }), mark: M("std", "markC", { rough: 0.5, metal: 0, emissive: "markC", ei: 0.25 }), screen: M("std", "screen", { emissive: "screen", ei: 0.5, rough: 0.3, metal: 0 }),
});
const LAY = (id, outline, bg) => layers.push({ id, z: 0, k: 0, outline, ...(bg ? { bg: true } : {}) });
const Pp = (o) => { parts.push(o); return o; };
const V = [90, 0, 0];
const BOX = (id, layer, x0, x1, y0, y1, z0, z1, mat, o = {}) => Pp({ id, layer, shape: "box", size: [R2(x1 - x0), R2(y1 - y0), R2(z1 - z0)], pos: [R2((x0 + x1) / 2), R2((y0 + y1) / 2), R2((z0 + z1) / 2)], mat, ...o });
const VC = (id, layer, R, y0, y1, mat, o = {}) => { const { x = 0, z = 0, ...r } = o; return Pp({ id, layer, shape: "cyl", size: [R, R2(y1 - y0)], rot: V, pos: [x, R2((y0 + y1) / 2), z], mat, ...r }); };
const SPH = (id, layer, r, x, y, z, mat, o = {}) => Pp({ id, layer, shape: "sphere", size: [r], pos: [x, y, z], mat, ...o });
for (const [pre, , , X] of SRC.concat([["co", "", [0, 0], 1200]])) {
  if (pre === "kb" || pre === "wb" || pre === "in") continue; // 這幾站來源本身有底座／近景，不加地板
  LAY(`fl${pre}`, [80, 1, X, 0], true);
  Pp({ id: `fl${pre}`, layer: `fl${pre}`, shape: "slab", size: [90, 0.5, 50], r: 0.2, pos: [X, -0.25, 0], mat: "floor" });
  Pp({ id: `fl${pre}S`, layer: `fl${pre}`, shape: "slab", size: [90, 0.04, 0.1], pos: [X, 0.01, 0], at: Array.from({ length: 9 }, (_, i) => [0, 0, -20 + i * 5]), mat: "seam" });
}

// ═════ 站 C：台灣公司名牌台（自建）。三組：封裝（日月光投控、力成）｜載板（欣興、南電、景碩）｜測試＋通路（京元電子、大聯大、文曄）═════
// 每家＝名牌台座（底座、立牌框、白底名牌、螺絲）＋台灣國旗旗桿＋一件代表物（封裝好的晶片／載板／測試機／紙箱）。官方 LOGO 原檔在此環境抓不到 → 白底深色字名牌（assets.md）。
const TEX = ["flag:TW", "text:ase=日月光投控|封裝", "text:pti=力成|封裝", "text:unimicron=欣興|載板", "text:nanyapcb=南電|載板", "text:kinsus=景碩|載板", "text:kyec=京元電子|測試", "text:wpg=大聯大|通路", "text:wt=文曄|通路"];
{ const r = spawnSync("node", [path.join(ROOT, "scripts", "three", "make-brand-tex.mjs"), "tech-downstream", ...TEX], { encoding: "utf8" }); if (r.status !== 0) { console.error(r.stdout, r.stderr); process.exit(1); } }
const SIGN = JSON.parse(fs.readFileSync(path.join(ROOT, "public", "tex", "brand", "meta.json"), "utf8"));
const TEXMAT = (name) => { materials[`t_${name}`] = { kind: "unlit", color: "#FFFFFF", img: `tex/brand/${name}.png` }; return `t_${name}`; };
const PLATE = (id, layer, name, w, x, y, z, o = {}) => { const s = SIGN[name]; if (!s) throw new Error(`缺貼圖 ${name}`); return Pp({ id, layer, shape: "plane", size: [w, R2(w / s.aspect)], pos: [x, y, z], uv01: true, shadow: false, mat: TEXMAT(name), ...o }); };
const CX = 1200;
const GROUPS = [["ase", "pti"], ["unimicron", "nanyapcb", "kinsus", "kyec"], ["wpg", "wt"]];
const PROP = { ase: "chip", pti: "chip", unimicron: "sub", nanyapcb: "sub", kinsus: "sub", kyec: "tester", wpg: "box", wt: "box" };
const GX = [CX - 30, CX, CX + 30]; info.CO = {};
GROUPS.forEach((g, gi) => g.forEach((name, i) => {
  const n = g.length, x = R2(GX[gi] + (i - (n - 1) / 2) * (n > 2 ? 7.4 : 8.5)), lay = `co${name[0].toUpperCase()}${name.slice(1)}`;
  info.CO[name] = x;
  LAY(lay, [7, 7, x, 3.5]);
  BOX(`${lay}Base`, lay, x - 3.2, x + 3.2, 0, 0.5, -1.6, 1.6, "dark"); BOX(`${lay}Top`, lay, x - 3.0, x + 3.0, 0.5, 0.62, -1.4, 1.4, "steel2");
  BOX(`${lay}PostL`, lay, x - 2.9, x - 2.6, 0.62, 5.6, -0.4, -0.1, "steel"); BOX(`${lay}PostR`, lay, x + 2.6, x + 2.9, 0.62, 5.6, -0.4, -0.1, "steel");
  BOX(`${lay}Frame`, lay, x - 2.75, x + 2.75, 3.0, 5.9, -0.32, -0.18, "band");
  PLATE(`${lay}Plate`, lay, `sign-${name}`, 5.1, x, 4.45, -0.16);
  Pp({ id: `${lay}Screw`, layer: lay, shape: "cyl", size: [0.07, 0.04], rot: V, pos: [0, 0.64, 0], at: [[x - 2.7, 0, -1.2], [x + 2.7, 0, -1.2], [x - 2.7, 0, 1.2], [x + 2.7, 0, 1.2]], mat: "steel" });
  // 國旗旗桿（台灣）
  const fx = x + 2.2, fz = -1.1; VC(`${lay}FB`, lay, 0.18, 0.62, 0.8, "dark", { x: fx, z: fz }); VC(`${lay}FP`, lay, 0.04, 0.8, 7.6, "steel2", { x: fx, z: fz }); SPH(`${lay}FBall`, lay, 0.08, fx, 7.65, fz, "gold");
  const s = SIGN["flag-TW"], fw = 1.5, fh = R2(fw / s.aspect); PLATE(`${lay}Flag`, lay, "flag-TW", fw, R2(fx + fw / 2 + 0.05), R2(7.5 - fh / 2), fz);
  // 代表物（放在台座前緣）
  const px = x - 0.4, pz = 0.5, y0 = 0.62, k = PROP[name], S = 1.6;
  if (k === "chip") {
    // 封裝好的晶片放大 1.6 倍，墊在小展示座上（綠色載板、銀色上蓋、底面錫球、邊緣被動元件、上蓋刻字條）
    BOX(`${lay}PkStd`, lay, px - 2.1, px + 2.1, y0, y0 + 0.35, pz - 1.1, pz + 1.1, "dark");
    const yb = y0 + 0.35;
    BOX(`${lay}PkS`, lay, px - 1.2 * S, px + 1.2 * S, yb + 0.22, yb + 0.48, pz - 0.6 * S, pz + 0.6 * S, "sm"); BOX(`${lay}PkL`, lay, px - 0.8 * S, px + 0.8 * S, yb + 0.48, yb + 0.86, pz - 0.42 * S, pz + 0.42 * S, "lid");
    BOX(`${lay}PkMk`, lay, px - 0.5 * S, px + 0.3 * S, yb + 0.86, yb + 0.88, pz - 0.1, pz + 0.05, "dark");
    Pp({ id: `${lay}PkB`, layer: lay, shape: "sphere", size: [0.12], pos: [0, yb + 0.12, 0], at: Array.from({ length: 8 }, (_, a) => Array.from({ length: 4 }, (_, b) => [R2(px - 1.6 + a * 0.46), 0, R2(pz - 0.75 + b * 0.5)])).flat(), mat: "solder" });
    Pp({ id: `${lay}PkC`, layer: lay, shape: "box", size: [0.2, 0.1, 0.12], pos: [0, yb + 0.53, 0], at: Array.from({ length: 6 }, (_, a) => [R2(px - 1.6 + a * 0.64), 0, R2(pz + 0.85)]), mat: "dark" });
    Pp({ id: `${lay}PkTr`, layer: lay, shape: "box", size: [0.5, 0.012, 0.03], pos: [0, yb + 0.49, 0], at: Array.from({ length: 6 }, (_, a) => [R2(px + (a % 2 ? 1.55 : -1.55)), 0, R2(pz - 0.7 + Math.floor(a / 2) * 0.7)]), mat: "cu" });
  } else if (k === "sub") {
    // 載板放大、斜靠在小支架（看得到頂面走線、銲墊陣列、過孔與底面錫球）
    BOX(`${lay}SbStd`, lay, px - 2.0, px + 2.0, y0, y0 + 0.3, pz - 0.9, pz + 0.9, "dark");
    const yb = y0 + 0.3, rot = [35, 0, 0], C35 = Math.cos(35 * Math.PI / 180), S35 = Math.sin(35 * Math.PI / 180), g = (dx, dy, dz) => [R2(px + dx), R2(yb + 0.9 + dy * C35 - dz * S35), R2(pz + dy * S35 + dz * C35)];
    Pp({ id: `${lay}SbC`, layer: lay, shape: "box", size: [3.6, 0.3, 1.8], pos: g(0, 0, 0), rot, mat: "abf" });
    Pp({ id: `${lay}SbT`, layer: lay, shape: "box", size: [3.6, 0.06, 1.8], pos: g(0, 0.18, 0), rot, mat: "sm" });
    for (let a = 0; a < 8; a++) Pp({ id: `${lay}SbTr${a}`, layer: lay, shape: "box", size: [1.0, 0.014, 0.08], pos: g(a % 2 ? 1.1 : -1.1, 0.215, -0.7 + Math.floor(a / 2) * 0.46), rot, mat: "cu" });
    for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) Pp({ id: `${lay}SbPad${a}${b}`, layer: lay, shape: "box", size: [0.12, 0.02, 0.12], pos: g(-0.4 + a * 0.2, 0.22, -0.3 + b * 0.2), rot, mat: "gold" });
    for (let a = 0; a < 10; a++) Pp({ id: `${lay}SbVia${a}`, layer: lay, shape: "box", size: [0.09, 0.02, 0.09], pos: g(-1.5 + (a % 5) * 0.75, 0.22, a < 5 ? -0.8 : 0.8), rot, mat: "cu" });
    BOX(`${lay}SbLeg`, lay, px - 1.4, px + 1.4, yb, yb + 1.25, pz - 0.95, pz - 0.8, "steel"); BOX(`${lay}SbLip`, lay, px - 1.4, px + 1.4, yb, yb + 0.2, pz + 0.85, pz + 1.0, "steel");
  } else if (k === "tester") {
    // 迷你測試機：主機（螢幕、百葉、門縫）＋電纜＋測試頭（風扇）＋燈塔
    BOX(`${lay}TsB`, lay, px - 1.0, px + 0.4, y0, y0 + 2.6, pz - 0.6, pz + 0.6, "panel"); BOX(`${lay}TsS`, lay, px - 0.8, px + 0.2, y0 + 1.7, y0 + 2.3, pz + 0.6, pz + 0.63, "screen");
    Pp({ id: `${lay}TsV`, layer: lay, shape: "box", size: [1.0, 0.05, 0.02], pos: [0, 0, pz + 0.62], at: Array.from({ length: 5 }, (_, a) => [R2(px - 0.3), R2(y0 + 0.3 + a * 0.18), 0]), mat: "dark" });
    BOX(`${lay}TsSeam`, lay, px - 0.32, px - 0.28, y0 + 0.1, y0 + 1.4, pz + 0.6, pz + 0.63, "dark");
    BOX(`${lay}TsTop`, lay, px - 1.05, px + 0.45, y0 + 2.6, y0 + 2.72, pz - 0.65, pz + 0.65, "band");
    BOX(`${lay}TsHd`, lay, px + 0.9, px + 2.1, y0 + 0.9, y0 + 1.6, pz - 0.55, pz + 0.55, "panel"); BOX(`${lay}TsHdB`, lay, px + 0.9, px + 2.1, y0 + 0.75, y0 + 0.9, pz - 0.55, pz + 0.55, "pcbT");
    Pp({ id: `${lay}TsFan`, layer: lay, shape: "tube", size: [0.2, 0.15, 0.03], pos: [0, y0 + 1.25, pz + 0.56], at: [[px + 1.2, 0, 0], [px + 1.8, 0, 0]], mat: "dark" });
    BOX(`${lay}TsCab`, lay, px + 0.4, px + 0.9, y0 + 1.1, y0 + 1.25, pz - 0.2, pz - 0.05, "dark"); BOX(`${lay}TsLeg`, lay, px + 1.4, px + 1.6, y0, y0 + 0.75, pz - 0.2, pz + 0.2, "steel");
    VC(`${lay}TsPole`, lay, 0.04, y0 + 2.72, y0 + 3.3, "steel2", { x: px - 0.8, z: pz - 0.4 });
    [["mark", 3.3], ["screen", 3.48]].forEach(([mt, y], i) => VC(`${lay}TsT${i}`, lay, 0.1, y0 + y, y0 + y + 0.16, mt, { x: px - 0.8, z: pz - 0.4 }));
  } else {
    // 紙箱：兩箱疊放、封箱膠帶（十字）、出貨標籤＋條碼、上箱開口露出料盤
    BOX(`${lay}Bx`, lay, px - 1.1, px + 1.1, y0, y0 + 1.4, pz - 0.7, pz + 0.7, "kraft"); BOX(`${lay}BxT`, lay, px - 0.15, px + 0.15, y0, y0 + 1.42, pz - 0.72, pz + 0.72, "tapeM");
    BOX(`${lay}BxLb`, lay, px - 0.95, px - 0.25, y0 + 0.5, y0 + 1.1, pz + 0.7, pz + 0.72, "labelW");
    Pp({ id: `${lay}BxBc`, layer: lay, shape: "box", size: [0.03, 0.22, 0.01], pos: [0, y0 + 0.66, pz + 0.725], at: Array.from({ length: 9 }, (_, a) => [R2(px - 0.88 + a * 0.065 + (a % 3) * 0.01), 0, 0]), mat: "dark" });
    BOX(`${lay}Bx2`, lay, px - 0.8, px + 0.8, y0 + 1.4, y0 + 2.2, pz - 0.5, pz + 0.5, "kraft");
    BOX(`${lay}Bx2T`, lay, px - 0.82, px + 0.82, y0 + 1.75, y0 + 1.85, pz - 0.52, pz + 0.52, "tapeM");
    BOX(`${lay}Bx2Tray`, lay, px - 0.7, px + 0.7, y0 + 2.2, y0 + 2.32, pz - 0.4, pz + 0.4, "tray");
    Pp({ id: `${lay}Bx2Chip`, layer: lay, shape: "box", size: [0.22, 0.05, 0.22], pos: [0, y0 + 2.35, 0], at: Array.from({ length: 4 }, (_, a) => Array.from({ length: 2 }, (_, b) => [R2(px - 0.5 + a * 0.33), 0, R2(pz - 0.18 + b * 0.36)])).flat(), mat: "sm" });
    Pp({ id: `${lay}Bx2Flap`, layer: lay, shape: "box", size: [1.6, 0.04, 0.5], pos: [px, y0 + 2.4, pz - 0.72], rot: [-55, 0, 0], mat: "kraft" });
  }
}));

const name = "示意 下游總覽：切割（切割機、晶圓膠膜鐵框、鑽石刀片＋冷卻水）、封裝打線近景、晶片／載板／主機板三層、測試區（測試機、測試頭、分選機）、通路倉庫、晶片焊到主機板、台灣公司名牌台（示意，非特定廠牌／型號）";
const out = { name, unit: "示意", size: { w: 40, h: 18, r: 0.6, t: 30 }, palette, materials, partNames: {}, layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 70, elev: 24, y: 4 } }, fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false }, info };
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(out));
console.log("parts", parts.length, "layers", layers.length, "actions", Object.keys(actions).length, Object.fromEntries(Object.entries(info.ST).map(([k, v]) => [k, v.layers.length])));
