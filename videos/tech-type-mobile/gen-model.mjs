// node videos/tech-type-mobile/gen-model.mjs → 寫 videos/tech-type-mobile/model.json＋model-notes.md
// 科技透明圈 IC 種類系列第 1 集（T-1）「手機晶片」。2026/12/11 起建模。1 單位≈1 cm（示意）。鏡頭一律從 +z 看 −z。
// 物件細節照 objects.md（每件 ≥4 個可辨識細節）；物理照 physics.md。畫面不放真實品牌 die shot、機型外觀、溫度與奈米數字。
// 站別（x 位置）：
//   a（x 0）手機整機（s1 剖開＋主晶片發光；s2 沿 Y 軸爆炸）：螢幕模組／中框／電池＋主機板（同層並排）／相機模組／石墨片與無線充電線圈／背蓋
//   之後各段（B–H）的站另外加在 x 60、120…（段落送審過了才做）
// 隨機一律用 seeded rnd。
import fs from "node:fs";
import path from "node:path";
const HERE = path.dirname(new URL(import.meta.url).pathname);

const R2 = (x) => Math.round(x * 1000) / 1000;
const D2R = Math.PI / 180;
const pol = (aDeg, r) => [R2(r * Math.cos(aDeg * D2R)), R2(r * Math.sin(aDeg * D2R))];
let seed = 20270203;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ═════ 色票與材質 ═════
const palette = {
  floorC: "#C9D2DE", seam: "#8E9BB0", dark: "#3E4A60", steel: "#7D8CA6", steel2: "#A9B5C7", rubber: "#2B2F36", gold: "#C9A24A",
  glassC: "#BFD3F2", lampY: "#F2B632", lampG: "#2FBF71", lampR: "#E5484D", powC: "#FFD34D", sigC: "#4FD8F0", heatC: "#E5602B",
  pcbC: "#2F7A4A", padAu: "#D8B04A", solderC: "#C9CDD4", cuC: "#C8743A", aluC: "#C8CED8", aluD: "#8C96A6",
  oledC: "#161B26", oledEdge: "#2A3346", cofC: "#D99A2B", battC: "#2E3440", battLbl: "#5B6B85", battTab: "#E5484D",
  backC: "#8FA7C8", backEdge: "#6F86A8", graphC: "#3A3F48", coilC: "#C8743A", lensC: "#0E1420", lensRing: "#B9C2CF",
  pkgC: "#1F242E", moldC: "#2B303B", dramC: "#22262E", subC: "#2E6B47", indC: "#59606C", capC: "#A9B5C7", capB: "#B88A5A",
  shieldC: "#C3CAD6", timC: "#E8A0B4", btbC: "#1E222A", plastC: "#3B4250", socGlowC: "#FFB347", flashC: "#FFF4CC",
  deskC: "#E9EEF4", sockC: "#2F3542",
};
const M = (kind, color, o = {}) => ({ kind, color, ...o });
const glowM = (c, op, ei = 1) => M("std", c, { emissive: c, ei, opacity: op, rough: 1, metal: 0 });
const materials = {
  desk: M("std", "deskC", { rough: 0.7, metal: 0.1 }),
  seam: M("std", "seam", { rough: 0.6, metal: 0.3 }), dark: M("std", "dark", { rough: 0.5, metal: 0.4, env: 0.3 }),
  steel: M("std", "steel", { rough: 0.35, metal: 0.85, env: 0.5 }), steel2: M("std", "steel2", { rough: 0.3, metal: 0.8, env: 0.6, tex: "brushed", texScale: 2 }),
  rubber: M("std", "rubber", { rough: 0.9, metal: 0 }), gold: M("std", "gold", { rough: 0.3, metal: 0.9, env: 0.8 }), padAu: M("std", "padAu", { rough: 0.3, metal: 0.9, env: 0.8 }),
  solder: M("std", "solderC", { rough: 0.25, metal: 0.95, env: 0.9 }), cu: M("std", "cuC", { rough: 0.3, metal: 0.9, env: 0.8 }),
  pcb: M("std", "pcbC", { rough: 0.5, metal: 0.1, tex: "traces", texScale: 2 }), sub: M("std", "subC", { rough: 0.45, metal: 0.05, env: 0.3 }),
  alu: M("std", "aluC", { rough: 0.3, metal: 0.8, env: 0.6, tex: "brushed", texScale: 2 }), aluD: M("std", "aluD", { rough: 0.35, metal: 0.8, env: 0.5 }),
  glass: M("phys", "glassC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.35, env: 0.8 }),
  oled: M("std", "oledC", { rough: 0.25, metal: 0.2, env: 0.6 }), oledEdge: M("std", "oledEdge", { rough: 0.4, metal: 0.2 }),
  cof: M("phys", "cofC", { rough: 0.3, metal: 0, clearcoat: 0.6, opacity: 0.9, env: 0.5 }),
  batt: M("std", "battC", { rough: 0.55, metal: 0.15, env: 0.3 }), battLbl: M("std", "battLbl", { rough: 0.6, metal: 0 }), battTab: M("std", "battTab", { rough: 0.6, metal: 0 }),
  back: M("phys", "backC", { rough: 0.15, metal: 0.1, clearcoat: 1, env: 0.7 }), backEdge: M("std", "backEdge", { rough: 0.3, metal: 0.3, env: 0.5 }),
  graph: M("std", "graphC", { rough: 0.5, metal: 0.4, env: 0.3 }), coil: M("std", "coilC", { rough: 0.3, metal: 0.9, env: 0.7 }),
  lens: M("phys", "lensC", { rough: 0.05, metal: 0.2, clearcoat: 1, env: 1 }), lensRing: M("std", "lensRing", { rough: 0.25, metal: 0.9, env: 0.8 }),
  pkg: M("std", "pkgC", { rough: 0.45, metal: 0.1, env: 0.3 }), mold: M("std", "moldC", { rough: 0.6, metal: 0.05 }), dram: M("std", "dramC", { rough: 0.45, metal: 0.1, env: 0.3 }),
  ind: M("std", "indC", { rough: 0.4, metal: 0.5, env: 0.5 }), cap: M("std", "capC", { rough: 0.3, metal: 0.8, env: 0.6 }), capB: M("std", "capB", { rough: 0.5, metal: 0.1 }),
  shield: M("std", "shieldC", { rough: 0.25, metal: 0.9, env: 0.8, tex: "brushed", texScale: 1 }), tim: M("phys", "timC", { rough: 0.6, metal: 0, opacity: 0.85 }),
  btb: M("std", "btbC", { rough: 0.5, metal: 0.2 }), plast: M("std", "plastC", { rough: 0.6, metal: 0 }), flash: M("std", "flashC", { rough: 0.3, metal: 0, emissive: "flashC", ei: 0.2 }),
  vignette: M("std", "floorC", { rough: 0.9, metal: 0, opacity: 0.22 }), shadow: M("std", "dark", { rough: 1, metal: 0, opacity: 0.16 }),
  powDot: glowM("powC", 0.95, 1.0), sigDot: glowM("sigC", 0.95, 1.0), socGlow: glowM("socGlowC", 0.55, 1.2), sock: M("std", "sockC", { rough: 0.6, metal: 0.1 }),
};

// ═════ 積木（沿用 tech-ic-bringup 的寫法）═════
const parts = [], layers = [], anchors = {}, actions = {}, info = {};
const P = (o) => { parts.push(o); return o; };
const LAY = (id, outline, bg) => layers.push({ id, z: 0, k: 0, outline, ...(bg ? { bg: true } : {}) });
const V = [90, 0, 0], FLAT = [-90, 0, 0];
const BOX = (id, layer, x0, x1, y0, y1, z0, z1, mat, o = {}) => P({ id, layer, shape: "box", size: [R2(x1 - x0), R2(y1 - y0), R2(z1 - z0)], pos: [R2((x0 + x1) / 2), R2((y0 + y1) / 2), R2((z0 + z1) / 2)], mat, ...o });
const VC = (id, layer, R, y0, y1, mat, o = {}) => { const { x = 0, z = 0, ...r } = o; return P({ id, layer, shape: "cyl", size: [R, R2(y1 - y0)], rot: V, pos: [x, R2((y0 + y1) / 2), z], mat, ...r }); };
const VT = (id, layer, Ro, Ri, y0, y1, mat, o = {}) => { const { x = 0, z = 0, ...r } = o; return P({ id, layer, shape: "tube", size: [Ro, Ri, R2(y1 - y0)], rot: V, pos: [x, R2((y0 + y1) / 2), z], mat, ...r }); };
const SPH = (id, layer, r, x, y, z, mat, o = {}) => P({ id, layer, shape: "sphere", size: [r], pos: [x, y, z], mat, ...o });
const PA = (id, layer, shape, size, pts, mat, o = {}) => P({ id, layer, shape, size: size.map(R2), pos: [0, 0, 0], at: pts.map((p) => p.map(R2)), mat, ...o });
// 平躺的圓角板（slab）：x 寬 w、z 深 d、y 厚度 y0–y1，圓角 r
const SLAB = (id, layer, cx, cz, w, d, y0, y1, r, mat, o = {}) => P({ id, layer, shape: "slab", size: [R2(w), R2(d), R2(y1 - y0)], r, rot: FLAT, pos: [R2(cx), R2((y0 + y1) / 2), R2(cz)], mat, ...o });
const RINGF = (id, layer, cx, cz, w, d, y0, y1, r, wall, mat, o = {}) => P({ id, layer, shape: "ring", size: [R2(w), R2(d), R2(y1 - y0)], r, wall, rot: FLAT, pos: [R2(cx), R2((y0 + y1) / 2), R2(cz)], mat, ...o });
// 平面多邊形（點給 [x, z]，絕對座標）沿 y 擠出
const POLYF = (id, layer, xz, y0, y1, mat) => {
  const xs = xz.map((p) => p[0]), zs = xz.map((p) => p[1]);
  return P({ id, layer, shape: "poly", pts: xz.map(([x, z]) => [R2(x), R2(-z)]), size: [R2(Math.max(...xs) - Math.min(...xs)), R2(Math.max(...zs) - Math.min(...zs)), R2(y1 - y0)], rot: FLAT, pos: [0, R2((y0 + y1) / 2), 0], mat });
};
const A = (layer, p, dx, dy) => ({ layer, p, dx, dy });
const cam = (x, y, z, d, elev) => ({ x, y, z, d, elev });
// 晶片封裝（平躺）：基板＋模封＋一號腳圓點
const PKG = (id, layer, cx, cz, w, d, y0, t, mat = "pkg", o = {}) => {
  BOX(`${id}Sub`, layer, cx - w / 2, cx + w / 2, y0, y0 + 0.05, cz - d / 2, cz + d / 2, o.smat ?? "sub");
  BOX(`${id}Top`, layer, cx - w / 2 + 0.04, cx + w / 2 - 0.04, y0 + 0.05, y0 + t, cz - d / 2 + 0.04, cz + d / 2 - 0.04, mat);
  P({ id: `${id}Pin1`, layer, shape: "cyl", size: [Math.min(w, d) * 0.05, 0.01], rot: V, pos: [R2(cx - w / 2 + 0.16), R2(y0 + t + 0.006), R2(cz + d / 2 - 0.16)], mat: "seam" });
};
// 板對板連接器：塑膠座＋兩排金腳
const BTB = (id, layer, cx, cz, w, d, y0) => {
  BOX(`${id}B`, layer, cx - w / 2, cx + w / 2, y0, y0 + 0.1, cz - d / 2, cz + d / 2, "btb");
  const n = Math.max(4, Math.round(Math.max(w, d) / 0.12)), along = d >= w;
  PA(`${id}P`, layer, "box", along ? [0.05, 0.03, 0.05] : [0.05, 0.03, 0.05], Array.from({ length: n * 2 }, (_, i) => {
    const k = i % n, s = i < n ? -1 : 1, u = -0.5 + (k + 0.5) / n;
    return along ? [cx + s * (w / 2 + 0.03), y0 + 0.02, cz + u * d * 0.9] : [cx + u * w * 0.9, y0 + 0.02, cz + s * (d / 2 + 0.03)];
  }), "padAu");
};

// ═════ 站 a：手機整機（x 0）═════
// 手機背面朝上平放（螢幕朝下），長邊沿 x（+x＝手機頂端，相機在這一側），短邊沿 z（+z＝靠鏡頭那一側，有音量鍵）。
// 組裝高度（y）：螢幕 0–0.22｜中框 0.22–1.02（中板 0.22–0.30）｜電池與主機板並排 0.30–｜石墨片＋線圈 1.02–1.06｜背蓋 1.06–1.18
const AX = 0, PL = 16, PW = 7.6, PR = 0.95;
// 桌面（背景層）
LAY("aDesk", [40, 24, AX, 0], true);
BOX("aDeskTop", "aDesk", AX - 30, AX + 30, -0.16, -0.1, -20, 20, "desk");                    // 地面
for (let k = 0; k < 6; k++) RINGF(`aDeskVig${k}`, "aDesk", AX, 0, 24 + k * 5, 18 + k * 4, -0.1 + k * 0.0005, -0.099 + k * 0.0005, 8 + k * 2, 30, "vignette");   // 地面微漸層：往外一圈圈略暗（同一灰階、低不透明度）
for (let k = 0; k < 4; k++) SLAB(`aShadow${k}`, "aDesk", AX + 0.25, -0.25, PL + 1.6 - k * 0.5, PW + 1.6 - k * 0.5, -0.088 + k * 0.004, -0.086 + k * 0.004, PR + 0.6 - k * 0.15, "shadow");   // 落影：四層半透明疊出柔邊

// ── 螢幕模組（最下層）：前玻璃、OLED 面板、折到背面的軟排線＋接頭、前鏡頭挖孔、聽筒開孔 ──
LAY("aScreen", [16, 7.6, AX, 0]);
SLAB("aScrGlass", "aScreen", AX, 0, PL - 0.1, PW - 0.1, 0.0, 0.1, PR, "glass");
SLAB("aScrPanel", "aScreen", AX - 0.05, 0, PL - 0.5, PW - 0.5, 0.1, 0.2, PR - 0.25, "oled");
RINGF("aScrPanelEdge", "aScreen", AX - 0.05, 0, PL - 0.5, PW - 0.5, 0.195, 0.215, PR - 0.25, 0.12, "oledEdge");
BOX("aScrFlexUp", "aScreen", AX + 7.45, AX + 7.6, 0.1, 0.5, 1.2, 2.4, "cof");              // 軟排線從面板頂端往上折
BOX("aScrFlexTop", "aScreen", AX + 6.9, AX + 7.6, 0.5, 0.53, 1.2, 2.4, "cof");             // 折到背面，接主機板
BOX("aScrFlexBtb", "aScreen", AX + 6.95, AX + 7.35, 0.53, 0.6, 1.35, 2.25, "btb");          // 螢幕排線端的連接器
VC("aScrPunch", "aScreen", 0.16, 0.2, 0.22, "lens", { x: AX + 7.1, z: 0 });               // 前鏡頭挖孔
BOX("aScrEar", "aScreen", AX + 7.55, AX + 7.75, 0.08, 0.14, -0.9, 0.9, "rubber");          // 聽筒開孔

// ── 中框：金屬外框（圓角）、中板、天線斷縫（4 條塑膠段）、側鍵、USB 座、喇叭孔 ──
LAY("aFrame", [16.2, 7.8, AX, 0]);
RINGF("aFrRing", "aFrame", AX, 0, PL, PW, 0.22, 1.02, PR, 0.3, "alu");
SLAB("aFrPlate", "aFrame", AX, 0, PL - 0.4, PW - 0.4, 0.22, 0.3, PR - 0.2, "aluD");
for (const [i, [x, z]] of [[-6.4, PW / 2 - 0.15], [-6.4, -PW / 2 + 0.15], [6.3, PW / 2 - 0.15], [6.3, -PW / 2 + 0.15]].entries())
  BOX(`aFrSlit${i}`, "aFrame", AX + x - 0.08, AX + x + 0.08, 0.22, 1.02, z - 0.17, z + 0.17, "plast");   // 天線斷縫（塑膠段）
SLAB("aFrVolU", "aFrame", AX + 3.4, PW / 2 + 0.04, 1.3, 0.1, 0.45, 0.8, 0.04, "aluD");     // 音量鍵
SLAB("aFrVolD", "aFrame", AX + 1.8, PW / 2 + 0.04, 1.3, 0.1, 0.45, 0.8, 0.04, "aluD");
SLAB("aFrPwr", "aFrame", AX - 0.4, PW / 2 + 0.04, 1.6, 0.1, 0.45, 0.8, 0.04, "aluD");      // 電源鍵
BOX("aFrUsb", "aFrame", AX - 8.05, AX - 7.75, 0.5, 0.78, -0.55, 0.55, "rubber");          // USB 連接座
PA("aFrSpk", "aFrame", "cyl", [0.06, 0.32], [-2.2, -1.8, -1.4, 1.4, 1.8, 2.2].map((z) => [AX - 7.9, 0.64, z]), "rubber");   // 底部喇叭孔（軸向在轉向後改成沿長邊）

// ── 電池（與主機板並排在中框同一層）：軟包本體、標籤、保護板、排線到主機板、拉膠 ──
LAY("aBatt", [7.2, 6.6, AX - 3.9, 0]);
SLAB("aBtPack", "aBatt", AX - 3.9, 0, 7.0, 6.4, 0.3, 0.86, 0.3, "batt");
SLAB("aBtLbl", "aBatt", AX - 4.2, 0, 4.6, 3.6, 0.86, 0.875, 0.15, "battLbl");
BOX("aBtPcm", "aBatt", AX - 0.62, AX - 0.22, 0.3, 0.9, -2.6, 2.6, "sub");                 // 保護板（綠色小板，凸出軟包頂面）
PA("aBtPcmChip", "aBatt", "box", [0.22, 0.06, 0.4], [-1.8, -0.9, 0.9, 1.8].map((z) => [AX - 0.42, 0.93, z]), "pkg");   // 保護板上的保護 IC／MOS
PA("aBtPcmPad", "aBatt", "box", [0.12, 0.03, 0.12], [-2.3, 2.3].map((z) => [AX - 0.42, 0.915, z]), "padAu");          // 電極焊點
PA("aBtLblLine", "aBatt", "box", [3.2, 0.006, 0.12], [[AX - 4.4, 0.878, -1.0], [AX - 4.4, 0.878, -0.5], [AX - 4.4, 0.878, 0.0], [AX - 4.9, 0.878, 0.5]], "dark");   // 標籤貼紙上的字行（示意，不寫字）
SLAB("aBtLblWarn", "aBatt", AX - 2.6, 1.0, 0.7, 0.7, 0.875, 0.88, 0.08, "battTab");      // 標籤上的警示色塊
BOX("aBtFlex", "aBatt", AX - 0.3, AX + 0.45, 0.6, 0.63, -0.45, 0.05, "cof");             // 電池排線
BOX("aBtFlexBtb", "aBatt", AX + 0.12, AX + 0.45, 0.63, 0.72, -0.45, 0.05, "btb");
BOX("aBtTab0", "aBatt", AX - 7.75, AX - 7.3, 0.86, 0.88, -2.0, -1.3, "battTab");          // 拉膠
BOX("aBtTab1", "aBatt", AX - 7.75, AX - 7.3, 0.86, 0.88, 1.3, 2.0, "battTab");

// ── 主機板：不規則外形 PCB、SoC＋上疊 LPDDR（PoP）、PMIC＋電感電容、射頻收發器、射頻前端一排、UFS、屏蔽罩框、天線饋點彈片、板對板連接器、0402 被動元件 ──
LAY("aBoard", [7.6, 6.6, AX + 3.8, 0]);
const BY = 0.42;   // 主機板頂面
POLYF("aBdPcb", "aBoard", [[0.0, -2.9], [0.35, -3.3], [7.3, -3.3], [7.6, -3.0], [7.6, 3.0], [7.3, 3.3], [4.6, 3.3], [4.25, 2.95], [0.35, 2.95], [0.0, 2.6]].map(([x, z]) => [AX + x, z]), 0.3, BY, "pcb");
const SOC = [AX + 3.0, 0.35], SOCW = 1.7;
// PoP 下層：SoC 封裝（基板＋中央模封）；上層：LPDDR 封裝（基板＋模封）；兩層之間沿邊緣一圈錫球
BOX("aSocSub", "aBoard", SOC[0] - SOCW / 2, SOC[0] + SOCW / 2, BY, BY + 0.06, SOC[1] - SOCW / 2, SOC[1] + SOCW / 2, "sub");
BOX("aSocMold", "aBoard", SOC[0] - 0.55, SOC[0] + 0.55, BY + 0.06, BY + 0.17, SOC[1] - 0.55, SOC[1] + 0.55, "mold");
{
  const pts = [], n = 9, h = SOCW / 2 - 0.1;
  for (let i = 0; i < n; i++) { const u = -h + (2 * h * i) / (n - 1); pts.push([SOC[0] + u, BY + 0.115, SOC[1] - h], [SOC[0] + u, BY + 0.115, SOC[1] + h]); if (i > 0 && i < n - 1) pts.push([SOC[0] - h, BY + 0.115, SOC[1] + u], [SOC[0] + h, BY + 0.115, SOC[1] + u]); }
  PA("aPopBall", "aBoard", "sphere", [0.055], pts, "solder");
}
const DW = SOCW - 0.18;   // 上層 LPDDR 封裝略小於下層 SoC 封裝，露出下層基板邊與層間錫球
BOX("aDramSub", "aBoard", SOC[0] - DW / 2, SOC[0] + DW / 2, BY + 0.17, BY + 0.22, SOC[1] - DW / 2, SOC[1] + DW / 2, "sub");
BOX("aDramTop", "aBoard", SOC[0] - DW / 2 + 0.05, SOC[0] + DW / 2 - 0.05, BY + 0.22, BY + 0.4, SOC[1] - DW / 2 + 0.05, SOC[1] + DW / 2 - 0.05, "dram");
VC("aDramPin1", "aBoard", 0.07, BY + 0.4, BY + 0.41, "seam", { x: SOC[0] - 0.55, z: SOC[1] + 0.55 });
// PMIC＋四顆電感＋輸出電容
PKG("aPmic", "aBoard", AX + 1.35, -2.25, 0.95, 0.95, BY, 0.11);
for (let i = 0; i < 4; i++) {
  const x = AX + 2.25 + i * 0.5;
  BOX(`aInd${i}`, "aBoard", x - 0.2, x + 0.2, BY, BY + 0.22, -2.75, -2.4, "ind");
  BOX(`aIndT${i}`, "aBoard", x - 0.12, x + 0.12, BY + 0.22, BY + 0.23, -2.68, -2.47, "dark");
}
PA("aPmicCap", "aBoard", "box", [0.16, 0.09, 0.09], Array.from({ length: 8 }, (_, i) => [AX + 2.2 + i * 0.25, BY + 0.045, -2.05]), "capB");
// 射頻收發器、射頻前端模組（功放、濾波、天線開關，成排靠板緣）
PKG("aRfx", "aBoard", AX + 5.1, 2.25, 0.9, 0.8, BY, 0.1);
for (let i = 0; i < 4; i++) PKG(`aFem${i}`, "aBoard", AX + 0.95 + i * 0.85, 2.55, 0.65, 0.55, BY, 0.13, "shield", { smat: "sub" });
// UFS 快閃儲存（獨立一顆，與 SoC 並排）
PKG("aUfs", "aBoard", AX + 5.2, 0.55, 1.05, 1.3, BY, 0.14);
// 屏蔽罩框（罩住 SoC 與 PMIC 區）
RINGF("aShFrame", "aBoard", AX + 2.55, -0.75, 3.7, 4.4, BY, BY + 0.45, 0.12, 0.06, "shield");
// 天線饋點：板緣金屬彈片（四角）
for (const [i, [x, z]] of [[0.25, -2.55], [0.6, 2.75], [7.35, 2.75], [7.35, -2.9]].entries()) {
  BOX(`aFeedB${i}`, "aBoard", AX + x - 0.14, AX + x + 0.14, BY, BY + 0.04, z - 0.12, z + 0.12, "padAu");
  P({ id: `aFeedL${i}`, layer: "aBoard", shape: "box", size: [0.26, 0.04, 0.2], rot: [0, 0, 35], pos: [R2(AX + x), R2(BY + 0.12), z], mat: "gold" });
}
// 板對板連接器：螢幕、相機、副板（電池接頭在電池排線那一端）
BTB("aBtbDisp", "aBoard", AX + 6.95, 1.8, 0.38, 0.9, BY);
BTB("aBtbCam", "aBoard", AX + 4.6, -1.95, 0.32, 0.8, BY);
BTB("aBtbSub", "aBoard", AX + 0.35, 1.6, 0.32, 0.8, BY);
BOX("aBtbBatt", "aBoard", AX + 0.12, AX + 0.45, BY, BY + 0.08, -0.45, 0.05, "btb");
// 0402 級貼片電容電阻（成排）
{
  const pts = [];
  for (let i = 0; i < 12; i++) pts.push([SOC[0] - 0.95 + i * 0.17, BY + 0.03, SOC[1] - 1.05], [SOC[0] - 0.95 + i * 0.17, BY + 0.03, SOC[1] + 1.05]);
  for (let i = 0; i < 6; i++) pts.push([AX + 4.4 + i * 0.17, BY + 0.03, 1.45], [AX + 4.5, BY + 0.03, -0.3 + i * 0.17]);
  for (let i = 0; i < 18; i++) pts.push([AX + 5.7 + (i % 6) * 0.2, BY + 0.03, -0.95 + Math.floor(i / 6) * 0.2 + (rnd() - 0.5) * 0.04]);
  PA("aCap0402", "aBoard", "box", [0.1, 0.06, 0.05], pts, "capB");
  PA("aRes0402", "aBoard", "box", [0.1, 0.05, 0.05], pts.slice(0, 24).map(([x, y, z]) => [x + 0.08, y - 0.005, z + (z > SOC[1] ? 0.12 : -0.12)]), "dark");
}
// 走線：SoC 到 UFS、射頻收發器、螢幕接頭、相機接頭、PMIC（銅色細線，訊號點沿著跑）
const TY = BY + 0.006;
const TR = {
  ufs: [[SOC[0] + 0.85, 0.55], [AX + 4.68, 0.55]],
  rf: [[SOC[0] + 0.5, SOC[1] + 0.85], [SOC[0] + 0.5, 1.75], [AX + 5.1, 1.75], [AX + 5.1, 1.85]],
  disp: [[SOC[0] + 0.85, 0.05], [AX + 4.35, 0.05], [AX + 4.35, 1.3], [AX + 6.95, 1.3], [AX + 6.95, 1.35]],
  cam: [[SOC[0] + 0.3, SOC[1] - 0.85], [SOC[0] + 0.3, -1.3], [AX + 4.6, -1.3], [AX + 4.6, -1.55]],
  pmic: [[AX + 1.35, -1.77], [AX + 1.35, -0.6], [SOC[0] - 0.85, -0.6]],
  batt: [[AX + 0.3, -0.45], [AX + 0.3, -2.25], [AX + 0.87, -2.25]],
};
for (const [k, pts] of Object.entries(TR)) pts.slice(1).forEach(([x1, z1], i) => {
  const [x0, z0] = pts[i];
  BOX(`aTr_${k}${i}`, "aBoard", Math.min(x0, x1) - 0.035, Math.max(x0, x1) + 0.035, BY, TY + 0.012, Math.min(z0, z1) - 0.035, Math.max(z0, z1) + 0.035, "cu");
});
// 主晶片發光（脈動）的光暈片：疊在 LPDDR 頂面上方一點
LAY("aSocHalo", [2, 2, SOC[0], SOC[1]]);
RINGF("aSocHaloS", "aSocHalo", SOC[0], SOC[1], SOCW + 0.36, SOCW + 0.36, BY + 0.04, BY + 0.16, 0.2, 0.16, "socGlow");   // 發光框：圍在下層 SoC 封裝外緣（上層記憶體保持深色看得出疊層）

// ── 屏蔽罩上蓋＋導熱墊（先拆蓋才見晶片）──
LAY("aShLid", [3.8, 4.5, AX + 2.55, -0.75]);
SLAB("aShLidTop", "aShLid", AX + 2.55, -0.75, 3.74, 4.44, BY + 0.45, BY + 0.49, 0.12, "shield");
SLAB("aShLidTim", "aShLid", SOC[0], SOC[1], SOCW - 0.1, SOCW - 0.1, BY + 0.38, BY + 0.45, 0.06, "tim");   // 導熱墊（貼在蓋子內側）
PA("aShLidVent", "aShLid", "cyl", [0.05, 0.01], Array.from({ length: 12 }, (_, i) => [AX + 1.1 + (i % 6) * 0.25, BY + 0.495, -2.6 + Math.floor(i / 6) * 0.25]), "dark", { rot: V });

// ── 相機模組：外殼、三顆鏡筒（鏡片＋金屬環）、感光元件座、軟排線到主機板接頭 ──
LAY("aCam", [2.2, 2.8, AX + 6.3, -1.8]);
SLAB("aCamBody", "aCam", AX + 6.3, -1.8, 2.0, 2.6, BY, BY + 0.5, 0.15, "dark");
SLAB("aCamSensor", "aCam", AX + 6.3, -1.8, 1.7, 2.3, BY + 0.5, BY + 0.56, 0.1, "sub");
for (const [i, [x, z]] of [[5.82, -2.45], [5.82, -1.15], [6.82, -1.8]].entries()) {
  VC(`aCamBar${i}`, "aCam", 0.42, BY + 0.56, BY + 0.9, "aluD", { x: AX + x, z });
  VT(`aCamRing${i}`, "aCam", 0.44, 0.33, BY + 0.9, BY + 0.95, "lensRing", { x: AX + x, z });
  VC(`aCamLens${i}`, "aCam", 0.33, BY + 0.88, BY + 0.94, "lens", { x: AX + x, z });
}
BOX("aCamFlex", "aCam", AX + 4.6, AX + 5.3, BY + 0.2, BY + 0.23, -2.2, -1.7, "cof");
BOX("aCamFlexBtb", "aCam", AX + 4.45, AX + 4.75, BY + 0.11, BY + 0.2, -2.3, -1.6, "btb");

// ── 石墨片＋無線充電線圈（貼在背蓋內側）──
LAY("aCoil", [12, 6.4, AX - 1.5, 0]);
SLAB("aCoGraph", "aCoil", AX - 1.6, 0, 11.6, 6.2, 1.02, 1.035, 0.4, "graph");
for (let k = 0; k < 7; k++) VT(`aCoRing${k}`, "aCoil", R2(1.0 + k * 0.22 + 0.08), R2(1.0 + k * 0.22), 1.035, 1.06, "coil", { x: AX - 3.2, z: 0 });
BOX("aCoLead", "aCoil", AX - 1.8, AX + 0.2, 1.035, 1.05, -0.15, 0.15, "coil");
BOX("aCoNfc", "aCoil", AX + 1.2, AX + 4.2, 1.035, 1.05, -2.6, 2.6, "graph");

// ── 背蓋：玻璃背板（圓角）、相機凸台、三個鏡頭窗、閃光燈、麥克風孔 ──
LAY("aBack", [16, 7.6, AX, 0]);
SLAB("aBkPlate", "aBack", AX, 0, PL, PW, 1.06, 1.18, PR, "back");
RINGF("aBkEdge", "aBack", AX, 0, PL, PW, 1.06, 1.1, PR, 0.08, "backEdge");
SLAB("aBkBump", "aBack", AX + 6.3, -1.8, 2.5, 3.0, 1.18, 1.32, 0.45, "back");
for (const [i, [x, z]] of [[5.82, -2.45], [5.82, -1.15], [6.82, -1.8]].entries()) {
  VT(`aBkWinR${i}`, "aBack", 0.46, 0.35, 1.32, 1.37, "lensRing", { x: AX + x, z });
  VC(`aBkWin${i}`, "aBack", 0.35, 1.3, 1.35, "lens", { x: AX + x, z });
}
VC("aBkFlash", "aBack", 0.13, 1.32, 1.36, "flash", { x: AX + 6.95, z: -2.75 });
VC("aBkMic", "aBack", 0.05, 1.18, 1.19, "rubber", { x: AX + 6.95, z: -0.75 });

// ── 動作 ──
const SY = BY + 0.42;
actions.aSocGlow = { type: "pulse", parts: ["aSocHaloS"], color: "socGlowC", glow: 1.0, freq: 1.1, halo: 1.6, at: { layer: "aBoard", p: [SOC[0], BY + 0.1, SOC[1]] } };
// 訊號點（資料）：每條走線 2 顆、點小（0.12），沿自己的走線到螢幕接頭／相機接頭／射頻收發器／UFS；電（金點）沿電池→PMIC→SoC 的銅線
const flowOf = (k, color = "sigC", rate = 1.4, n = 2) => ({ type: "flow", layer: "aBoard", path: TR[k].map(([x, z]) => [R2(x), R2(BY + 0.05), R2(z)]), n, size: 0.34, shape: "dot", rate, color, track: false, rim: "#0B1026", rimScale: 1.35 });   // 12-11 配音後 frame-check ①：0.12 在 540 寬只有約 8px → 0.34（≥20px）
actions.aSocWave = { type: "wave", from: { layer: "aBoard", p: [SOC[0], BY + 0.42, SOC[1]] }, dir: [0, 1, 0], reach: 0.1, count: 3, r0: 1.1, spread: 28, rate: 0.7, color: "flashC", width: 0.1 };   // 主晶片向外一圈圈亮環（示意；白金色，和銅走線區隔）
actions.aSigUfs = flowOf("ufs"); actions.aSigRf = flowOf("rf"); actions.aSigDisp = flowOf("disp"); actions.aSigCam = flowOf("cam");
actions.aPowBatt = flowOf("batt", "powC", 1.2, 2); actions.aPowPmic = flowOf("pmic", "powC", 1.2, 2);
// 終點到達亮起
const hit = (parts, color = "sigC") => ({ type: "pulse", parts, color, glow: 0.9, freq: 1.6, halo: 0.7 });
actions.aHitDisp = hit(["aBtbDispB"]); actions.aHitCam = hit(["aBtbCamB"]); actions.aHitRf = hit(["aRfxTop"]); actions.aHitUfs = hit(["aUfsTop"]); actions.aHitPmic = hit(["aPmicTop"], "powC");

info.A = { X: AX, SOC, BY, PHONE: { L: PL, W: PW }, CAM: cam(AX + 1, 0.6, 0, 30, 48),
  EXPLODE_ORDER: ["aBack", "aCoil", "aCam", "aShLid", "aBoard", "aBatt", "aFrame", "aScreen"], _說明: "沿 Y（厚度方向）由上到下：背蓋→石墨片與線圈→相機→（屏蔽罩上蓋）→主機板與電池（同層並排）→中框→螢幕" };
Object.assign(anchors, {
  aSoc: A("aBoard", [SOC[0], BY + 0.4, SOC[1]], 0, -120), aDram: A("aBoard", [SOC[0] + 0.3, BY + 0.4, SOC[1] - 0.3], 0, -120), aPmic: A("aBoard", [AX + 1.35, BY + 0.12, -2.25], -60, 110), aRf: A("aBoard", [AX + 5.1, BY + 0.11, 2.25], 60, 110),
  aFem: A("aBoard", [AX + 2.2, BY + 0.14, 2.55], 0, 110), aUfs: A("aBoard", [AX + 5.2, BY + 0.15, 0.55], 80, -90), aShFrame: A("aBoard", [AX + 0.7, BY + 0.45, -0.75], -80, -90),
  aFeed: A("aBoard", [AX + 7.35, BY + 0.14, 2.75], 80, 90), aBoard: A("aBoard", [AX + 0.15, BY + 0.05, 1.2], 80, 100),
  aBatt: A("aBatt", [AX - 3.9, 0.87, 0], 0, -110), aFrame: A("aFrame", [AX + 7.0, 1.02, PW / 2], -60, 100), aScreen: A("aScreen", [AX + 6.6, 0.22, 0.9], -60, 110),
  aCam: A("aCam", [AX + 6.82, BY + 0.95, -1.8], 70, -110), aCoil: A("aCoil", [AX - 3.2, 1.06, 2.2], -60, -100), aBack: A("aBack", [AX + 3.5, 1.18, 1.2], -60, -110), aShLid: A("aShLid", [AX + 2.55, BY + 0.49, -0.75], 0, -110),
});

// ═════ 站 a 整體轉向：上面用「手機座標」寫（長邊沿 x），這裡繞 y 轉 −90°，讓長邊朝鏡頭（直式畫面放得下整支手機）═════
// 轉完：手機頂端（相機那頭）靠鏡頭（+z）、底端（USB）在後；音量鍵在左（−x）。零件、複製點、流動路徑、錨點、層外框一起轉。
{
  const ANG = -90 * D2R, ca = Math.cos(ANG), sa = Math.sin(ANG);
  const rp = (p) => { const [x, y, z] = p, dx = x - AX; return [R2(AX + dx * ca + z * sa), y, R2(-dx * sa + z * ca)]; };
  const rv = (p) => { const [x, y, z] = p; return [R2(x * ca + z * sa), y, R2(-x * sa + z * ca)]; };
  const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
  const Rx = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
  const Ry = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
  const Rz = (a) => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
  const isA = (layer) => /^a[A-Z]/.test(layer);
  for (const q of parts) {
    if (!isA(q.layer)) continue;
    const r = q.rot ?? [0, 0, 0], plain = r.every((v) => Math.abs(v) < 1e-6), xOnly = Math.abs(Math.abs(r[0]) - 90) < 1e-6 && Math.abs(r[1]) < 1e-6 && Math.abs(r[2]) < 1e-6;
    q.pos = rp(q.pos ?? [0, 0, 0]);
    if (q.at) q.at = q.at.map((p) => rv([p[0], p[1] ?? 0, p[2] ?? 0]));
    // 常見三種直接換算（版面檢查估外框才準，不會變成外接球）：沒轉的方塊 x、z 尺寸對調；躺平的圓角板／框 寬深對調；平面多邊形點換算；直立圓柱不變
    if (plain && q.shape === "box") { q.size = [q.size[2], q.size[1], q.size[0]]; continue; }
    if (plain && q.shape === "sphere") continue;
    if (xOnly && (q.shape === "slab" || q.shape === "ring")) { q.size = [q.size[1], q.size[0], q.size[2]]; continue; }
    if (xOnly && q.shape === "poly" && r[0] < 0) { q.pts = q.pts.map(([u, v]) => [v, -u]); q.size = [q.size[1], q.size[0], q.size[2]]; continue; }
    if (xOnly && (q.shape === "cyl" || q.shape === "tube")) continue;
    // 其他：引擎套用順序先 X、再 Y、再 Z（矩陣 Rz·Ry·Rx）；新的＝Ry(ANG)·舊的，再拆回三個角
    const Mx = mul(Ry(ANG), mul(Rz(r[2] * D2R), mul(Ry(r[1] * D2R), Rx(r[0] * D2R))));
    const b = Math.asin(Math.max(-1, Math.min(1, -Mx[2][0]))), a = Math.atan2(Mx[2][1], Mx[2][2]), c = Math.atan2(Mx[1][0], Mx[0][0]);
    q.rot = [R2(a / D2R), R2(b / D2R), R2(c / D2R)];
  }
  parts.find((q) => q.id === "aFrSpk").rot = [0, 0, 0];   // 底部喇叭孔：圓柱軸沿手機長邊（轉完是 z）
  for (const l of layers) if (isA(l.id) && l.outline) { const [w, d, cx, cz] = l.outline, [nx, , nz] = rp([cx, 0, cz]); l.outline = [d, w, nx, nz]; }
  const rpt = (p) => (Array.isArray(p) ? rp(p) : { ...p, p: rp(p.p) });
  for (const d of Object.values(actions)) {
    if (d.path && isA(d.layer ?? "a")) d.path = d.path.map(rpt);
    if (d.from) d.from = rpt(d.from);
    if (d.at && !Array.isArray(d.at) && d.at.p) d.at = rpt(d.at);
  }
  for (const [k, v] of Object.entries(anchors)) if (isA(v.layer)) anchors[k] = { ...v, p: rp(v.p) };
  info.A.SOC_XZ = rp([SOC[0], 0, SOC[1]]).filter((_, i) => i !== 1);
}

// s2 爆炸停住時的慢漂浮（12-11 步調審查建議）：線圈層上下慢慢浮動（背蓋、主機板掛分組標，不動）
actions.aFloat = { type: "vibrate", parts: parts.filter((q) => ["aCoil"].includes(q.layer)).map((q) => q.id), axis: [0, 1, 0], amp: 0.12, freq: 0.3 };
// ═════ s2 四個功能圖示（世界座標、直立面向鏡頭；在轉向之後才建，不跟著轉）═════
// 爆炸時主機板層抬高 EXP.board；圖示放在抬高後的主機板兩側，念到時沿直線飛進主晶片（info.A.ICON 給 genscript 位移量）
// 爆炸位移 [dy, dz]：沿 Y（厚度方向）拉開，越上層同時往後退一點（階梯狀），斜上方看下去上層才不會擋住下層
const EXPK = 0.9;
const EXP = Object.fromEntries(Object.entries({ aScreen: 0, aFrame: 1.8, aBoard: 3.8, aBatt: 3.8, aCam: 3.8, aSocHalo: 3.8, aCoil: 5.9, aBack: 6.9 }).map(([k, dy]) => [k, [dy, R2(-EXPK * dy)]]));
info.A.EXP = EXP;
Object.assign(palette, { icCalcC: "#E5484D", icScrC: "#5B8DEF", icNetC: "#2FBF71", icCamC: "#F2B632", icInk: "#1E2430" });
Object.assign(materials, { icCalc: M("std", "icCalcC", { rough: 0.4, metal: 0.1, emissive: "icCalcC", ei: 0.25 }), icScr: M("std", "icScrC", { rough: 0.3, metal: 0.1, emissive: "icScrC", ei: 0.45 }),
  icNet: M("std", "icNetC", { rough: 0.4, metal: 0, emissive: "icNetC", ei: 0.35 }), icCam: M("std", "icCamC", { rough: 0.4, metal: 0.1, emissive: "icCamC", ei: 0.25 }), icInk: M("std", "icInk", { rough: 0.5, metal: 0.2 }) });
{
  const [sx, sz0] = info.A.SOC_XZ, sy = BY + 0.4 + EXP.aBoard[0], sz = R2(sz0 + EXP.aBoard[1]), IY = R2(BY + EXP.aBoard[0] + 1.3);
  const ICP = { iCalc: [-4.9, IY, sz - 1.6], iScreen: [-4.9, IY, sz + 1.8], iNet: [4.9, IY, sz - 1.6], iCam: [4.9, IY, sz + 1.8] };
  const ZS = (id, L, x, y, z, w, h, t, mat, o = {}) => P({ id, layer: L, shape: "slab", size: [R2(w), R2(h), R2(t)], r: o.r ?? 0.08, pos: [R2(x), R2(y), R2(z)], mat, ...o });
  for (const [L, [x, y, z]] of Object.entries(ICP)) LAY(L, [2, 1, x, z]);
  { const [x, y, z] = ICP.iCalc;   // 運算：晶片（本體＋內框＋四邊金腳）
    ZS("iCalcBody", "iCalc", x, y, z, 1.2, 1.2, 0.2, "icInk"); ZS("iCalcDie", "iCalc", x, y, z + 0.11, 0.7, 0.7, 0.04, "icCalc");
    const pins = []; for (let k = 0; k < 4; k++) { const u = -0.42 + k * 0.28; pins.push([u, 0.72, 0], [u, -0.72, 0], [0.72, u, 0], [-0.72, u, 0]); }
    P({ id: "iCalcPin", layer: "iCalc", shape: "box", size: [0.12, 0.12, 0.1], pos: [x, y, z], at: pins, mat: "gold" }); }
  { const [x, y, z] = ICP.iScreen;   // 畫面：螢幕（外框＋發光面板＋支架＋底座）
    P({ id: "iScrFrame", layer: "iScreen", shape: "ring", size: [1.7, 1.15, 0.14], r: 0.08, wall: 0.1, pos: [x, y + 0.15, z], mat: "icInk" });
    ZS("iScrPanel", "iScreen", x, y + 0.15, z, 1.52, 0.97, 0.08, "icScr", { r: 0.04 });
    BOX("iScrStand", "iScreen", x - 0.08, x + 0.08, y - 0.75, y - 0.42, z - 0.05, z + 0.05, "icInk"); BOX("iScrFoot", "iScreen", x - 0.45, x + 0.45, y - 0.8, y - 0.72, z - 0.15, z + 0.15, "icInk"); }
  { const [x, y, z] = ICP.iNet;   // 上網：三道弧＋圓點（扇形環）
    const arc = (r0, r1) => { const pts = []; for (let k = 0; k <= 10; k++) { const a = (45 + k * 9) * D2R; pts.push([R2(r1 * Math.cos(a)), R2(r1 * Math.sin(a))]); } for (let k = 10; k >= 0; k--) { const a = (45 + k * 9) * D2R; pts.push([R2(r0 * Math.cos(a)), R2(r0 * Math.sin(a))]); } return pts; };
    [[0.3, 0.45], [0.6, 0.75], [0.9, 1.05]].forEach(([r0, r1], i) => P({ id: `iNetArc${i}`, layer: "iNet", shape: "poly", pts: arc(r0, r1), size: [R2(2 * r1), r1, 0.14], pos: [x, R2(y - 0.55), z], mat: "icNet" }));
    P({ id: "iNetDot", layer: "iNet", shape: "cyl", size: [0.14, 0.14], pos: [x, R2(y - 0.48), z], mat: "icNet" }); }
  { const [x, y, z] = ICP.iCam;   // 拍照：相機（機身＋觀景凸台＋鏡頭環＋鏡片＋閃光燈）
    ZS("iCamBody", "iCam", x, y, z, 1.5, 0.95, 0.2, "icCam"); ZS("iCamTop", "iCam", x - 0.35, y + 0.55, z, 0.5, 0.2, 0.18, "icCam", { r: 0.05 });
    P({ id: "iCamRing", layer: "iCam", shape: "tube", size: [0.36, 0.26, 0.16], pos: [x, y, z + 0.12], mat: "icInk" });
    P({ id: "iCamLens", layer: "iCam", shape: "cyl", size: [0.26, 0.1], pos: [x, y, z + 0.13], mat: "lens" });
    BOX("iCamFlash", "iCam", x + 0.45, x + 0.62, y + 0.25, y + 0.36, z + 0.1, z + 0.14, "flash"); }
  info.A.ICON = Object.fromEntries(Object.entries(ICP).map(([k, [x, y, z]]) => [k, [R2(sx - x), R2(sy - y), R2(sz - z)]]));
  info.A.SOC_EXP = [sx, sy, sz];
}

// ═════ 站 d：晶粒平面分區（x 60；s3 辦公室座位；俯視示意，不照任何真實 die shot）═════
const DX = 60, DH = 6.0, DT = 0.5, ZY = DT + 0.06;
Object.assign(palette, { dieBase: "#4A5468", zoneCpu: "#A8686C", zoneLit: "#7486A8", zoneGpu: "#5A7398", zoneNpu: "#6D6490", zoneIsp: "#4F8590", zoneSlc: "#7A8496", zoneMdm: "#4F8466", zoneMc: "#958563", zoneOth: "#5C6678" });
Object.assign(materials, { dieBase: M("std", "dieBase", { rough: 0.35, metal: 0.5, env: 0.6 }), zCpu: M("std", "zoneCpu", { rough: 0.4, metal: 0.3 }), zLit: M("std", "zoneLit", { rough: 0.4, metal: 0.3 }),
  zGpu: M("std", "zoneGpu", { rough: 0.4, metal: 0.3 }), zNpu: M("std", "zoneNpu", { rough: 0.4, metal: 0.3 }), zIsp: M("std", "zoneIsp", { rough: 0.4, metal: 0.3 }), zSlc: M("std", "zoneSlc", { rough: 0.4, metal: 0.4 }),
  zMdm: M("std", "zoneMdm", { rough: 0.4, metal: 0.3 }), zMc: M("std", "zoneMc", { rough: 0.4, metal: 0.5 }), zOth: M("std", "zoneOth", { rough: 0.5, metal: 0.3 }), cellL: M("std", "steel2", { rough: 0.3, metal: 0.6 }) });
LAY("dFloor", [40, 30, DX, 0], true);
BOX("dFloorTop", "dFloor", DX - 30, DX + 30, -0.62, -0.56, -20, 20, "desk");
for (let k = 0; k < 4; k++) SLAB(`dShadow${k}`, "dFloor", DX + 0.3, 0.3, (17 - k * 0.6) * 0.96, (17 - k * 0.6) * 0.96, -0.55 + k * 0.003, -0.548 + k * 0.003, 1.2 - k * 0.2, "shadow");
LAY("dDie", [12, 12, DX, 0]);
BOX("dSub", "dDie", DX - 6.7, DX + 6.7, -0.5, -0.05, -6.7, 6.7, "sub");                        // 封裝基板
PA("dSubCap", "dDie", "box", [0.5, 0.18, 0.28], Array.from({ length: 10 }, (_, i) => [DX - 6.0 + (i % 5) * 0.55, 0.04, i < 5 ? -6.35 : 6.35]), "capB");   // 基板上的去耦電容
BOX("dSi", "dDie", DX - DH, DX + DH, -0.05, DT, -DH, DH, "dieBase");                            // 矽晶粒（背面朝下的覆晶示意：這裡畫電路面朝上給觀眾看）
{ const pads = []; for (let k = 0; k < 22; k++) { const u = -5.6 + k * (11.2 / 21); pads.push([u, 0, -5.78], [u, 0, 5.78], [-5.78, 0, u], [5.78, 0, u]); }
  P({ id: "dIoPad", layer: "dDie", shape: "box", size: [0.26, 0.05, 0.26], pos: [DX, DT + 0.02, 0], at: pads, mat: "padAu" }); }   // 邊緣一圈 I/O 接墊
const ZB = (id, x0, x1, z0, z1, mat, h = 0.06) => BOX(id, "dDie", DX + x0, DX + x1, DT, DT + h, z0, z1, mat);
const CELLS = (id, x0, x1, z0, z1, nx, nz, mat, gap = 0.08, h = 0.1) => { const w = (x1 - x0) / nx, d = (z1 - z0) / nz, pts = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) pts.push([R2(x0 + w * (i + 0.5)), 0, R2(z0 + d * (j + 0.5))]);
  P({ id, layer: "dDie", shape: "box", size: [R2(w - gap), h, R2(d - gap)], pos: [DX, R2(DT + h / 2), 0], at: pts, mat }); };
// 大核叢集：兩顆大核（每顆 2×2 內部區塊）＋下方 L2 快取條
ZB("dBigBase", -5.5, -0.7, -5.5, -2.5, "zCpu", 0.04); CELLS("dBigCore", -5.4, -0.8, -5.4, -3.15, 2, 1, "zCpu", 0.25, 0.14); CELLS("dBigL2", -5.4, -0.8, -3.05, -2.6, 8, 1, "cellL", 0.06, 0.08);
// 小核叢集：四顆小核＋共用快取條
ZB("dLitBase", 0.0, 5.5, -5.5, -3.7, "zLit", 0.04); CELLS("dLitCore", 0.1, 5.4, -5.4, -4.45, 4, 1, "zLit", 0.22, 0.12); CELLS("dLitL2", 0.1, 5.4, -4.35, -3.8, 10, 1, "cellL", 0.05, 0.08);
// GPU：重複單元陣列
ZB("dGpuBase", 1.0, 5.5, -3.4, 0.6, "zGpu", 0.04); CELLS("dGpuUnit", 1.1, 5.4, -3.3, 0.5, 4, 3, "zGpu", 0.18, 0.12);
// 系統快取 SLC（中央、共用、大塊重複記憶體陣列）
ZB("dSlcBase", -3.0, 0.7, -2.1, 1.7, "zSlc", 0.04); CELLS("dSlcCell", -2.9, 0.6, -2.0, 1.6, 8, 8, "cellL", 0.06, 0.08);
// NPU：矩陣運算陣列
ZB("dNpuBase", -5.5, -3.3, -2.1, 1.7, "zNpu", 0.04); CELLS("dNpuMac", -5.4, -3.4, -2.0, 1.6, 5, 8, "zNpu", 0.08, 0.1);
// ISP：影像處理（條紋管線）
ZB("dIspBase", 1.0, 3.0, 0.9, 3.4, "zIsp", 0.04); CELLS("dIspPipe", 1.1, 2.9, 1.0, 3.3, 1, 5, "zIsp", 0.12, 0.1);
// 數據機（示意：視機種而定，可能在主晶片外）：本體＋虛線框
ZB("dMdmBase", 3.3, 5.5, 0.9, 5.5, "zMdm", 0.04); CELLS("dMdmBlk", 3.4, 5.4, 1.0, 5.4, 2, 4, "zMdm", 0.15, 0.12);
{ const pts = []; for (let k = 0; k < 9; k++) { const u = 1.0 + k * 0.55; pts.push([3.25, 0, R2(u)], [5.55, 0, R2(u)]); } for (let k = 0; k < 4; k++) { const u = 3.4 + k * 0.55; pts.push([R2(u), 0, 0.85], [R2(u), 0, 5.55]); }
  P({ id: "dMdmDash", layer: "dDie", shape: "box", size: [0.08, 0.04, 0.08], pos: [DX, DT + 0.17, 0], at: pts, mat: "lampOffW" }); }
// 記憶體控制器＋介面（靠晶粒邊緣，連到上方疊的記憶體）
ZB("dMcBase", -5.5, 0.7, 4.5, 5.5, "zMc", 0.04); CELLS("dMcPhy", -5.4, 0.6, 4.6, 5.4, 12, 1, "zMc", 0.1, 0.12);
// 其他（顯示、影片等小區塊）
CELLS("dOther", -5.4, 0.6, 2.0, 4.3, 4, 2, "zOth", 0.2, 0.08);
// 晶粒內走線（細，連各區到中央快取）
for (const [i, [x0, z0, x1, z1]] of [[-3.0, -2.8, -1.2, -2.8], [-1.2, -2.8, -1.2, -2.1], [2.5, -3.7, 2.5, -3.4], [1.0, -1.0, 0.7, -1.0], [2.0, 0.9, 0.0, 0.9], [0.0, 0.9, 0.0, 1.7], [3.3, 2.0, 2.8, 2.0], [-3.3, 0.0, -3.0, 0.0], [-1.0, 1.7, -1.0, 4.5]].entries())
  BOX(`dWire${i}`, "dDie", DX + Math.min(x0, x1) - 0.05, DX + Math.max(x0, x1) + 0.05, DT, DT + 0.03, Math.min(z0, z1) - 0.05, Math.max(z0, z1) + 0.05, "cu");
Object.assign(materials, { lampOffW: M("std", "lampG", { rough: 0.5, metal: 0, emissive: "lampG", ei: 0.4 }) });
// 動作：區塊亮起（念到會計／美編／總機）、資料包在區塊之間短跳
const ids = (pre) => parts.filter((q) => q.layer === "dDie" && q.id.startsWith(pre)).map((q) => q.id);
actions.dLitCpu = { type: "pulse", parts: [...ids("dBig"), ...ids("dLit")], color: "lampR", glow: 0.9, freq: 1.0, halo: 0 };
actions.dLitArt = { type: "pulse", parts: [...ids("dGpu"), ...ids("dIsp")], color: "icScrC", glow: 0.9, freq: 1.0, halo: 0 };
actions.dLitMdm = { type: "pulse", parts: [...ids("dMdm")], color: "lampG", glow: 0.9, freq: 1.0, halo: 0 };
const hop = (pts, rate = 2.2) => ({ type: "flow", layer: "dDie", path: pts.map(([x, z]) => [R2(DX + x), R2(DT + 0.3), z]), n: 2, size: 0.45, shape: "dot", rate, color: "sigC", track: false, rim: "#FFFFFF", rimScale: 1.4 });   // 12-11 配音後 s3 末段 0.26 只有約 12px → 0.45（≥20px）＋白框
actions.dHop1 = hop([[-3.0, -2.8], [-1.2, -2.8], [-1.2, -1.6]]);          // 大核 → 快取
actions.dHop2 = hop([[0.4, -1.0], [2.2, -1.0]]);                          // 快取 → GPU
actions.dHop3 = hop([[2.0, 1.6], [0.0, 0.9], [-0.6, 0.9]]);               // ISP → 快取
actions.dHop4 = hop([[3.6, 2.4], [2.8, 2.0]]);                            // 數據機 → ISP 旁匯流
actions.dHop5 = hop([[-1.0, 1.2], [-1.0, 4.6]], 1.6);                     // 快取 ↔ 記憶體控制器
info.D = { X: DX, H: DH, ZONES: { 大核: [-3.1, -4.0], 小核: [2.7, -4.6], GPU: [3.2, -1.4], SLC: [-1.2, -0.2], NPU: [-4.4, -0.2], ISP: [2.0, 2.1], 數據機: [4.4, 3.2], 記憶體控制器: [-2.4, 5.0] } };
Object.assign(anchors, { dDie: A("dDie", [DX - 6, DT, 6], -60, 100), dSlc: A("dDie", [DX - 1.2, DT + 0.1, -0.2], 0, -120) });


// 建議項：Wi-Fi 與相機圖示放大 30%（以圖示中心整組等比放大）
for (const L of ["iNet", "iCam"]) {
  const c = layers.find((l) => l.id === L).outline, cx = c[2], cz = c[3], k = 1.3, cy = parts.find((q) => q.layer === L).pos[1];
  for (const q of parts.filter((q) => q.layer === L)) {
    q.pos = [R2(cx + (q.pos[0] - cx) * k), R2(cy + (q.pos[1] - cy) * k), R2(cz + (q.pos[2] - cz) * k)];
    q.size = q.size.map((v) => R2(v * k)); if (q.pts) q.pts = q.pts.map(([u, v]) => [R2(u * k), R2(v * k)]); if (q.wall) q.wall = R2(q.wall * k);
  }
}

// ═════ 站 p：PoP 堆疊剖面（x 120；s4 書架）：只建後半（z ≤ 0），剖面朝鏡頭；覆晶封裝示意（有機基板＋凸塊；InFO 另一種做法不在此畫）═════
const PX = 120, PW2 = 7.0;   // 封裝半寬
Object.assign(palette, { siC: "#9AA8C2", moldP: "#4A5670", moldU: "#5A6A8A", dramDie: "#7C8798", ufC: "#C9B98F", spacerC: "#B8BFC9", wireC: "#E0C068", readC: "#3FC6E0", writeC: "#F2B632" });
Object.assign(materials, { si: M("std", "siC", { rough: 0.35, metal: 0.55, env: 0.7 }), moldP: M("std", "moldP", { rough: 0.7, metal: 0 }), moldU: M("phys", "moldU", { rough: 0.6, metal: 0, opacity: 0.55 }), dramDie: M("std", "dramDie", { rough: 0.35, metal: 0.5, env: 0.6 }), uf: M("std", "ufC", { rough: 0.6, metal: 0 }),
  spacer: M("std", "spacerC", { rough: 0.5, metal: 0.1 }), wire: M("std", "wireC", { rough: 0.3, metal: 0.9, env: 0.8 }), mcGlow: glowM("readC", 0.9, 0.8) });
LAY("pFloor", [40, 20, PX, -3], true);
BOX("pFloorTop", "pFloor", PX - 60, PX + 60, -0.62, -0.56, -90, 6, "desk");   // 12-11 審片建議：地面往後延伸，灰地面帶不出現硬邊
const subLayers = (id, L, x0, x1, y0, y1, z0, n) => {   // 多層有機基板：本體＋每層銅走線（剖面看得到）＋上下貫穿的導通孔
  BOX(`${id}Core`, L, x0, x1, y0, y1, z0, 0, "sub");
  for (let k = 1; k < n; k++) { const y = y0 + ((y1 - y0) * k) / n; for (let j = 0; j < 6; j++) { const xa = x0 + 0.4 + j * ((x1 - x0 - 0.8) / 6); BOX(`${id}Tr${k}_${j}`, L, xa, xa + (x1 - x0) / 9, y - 0.03, y + 0.03, -0.3, 0.01, "cu"); } }
  for (let j = 0; j < 7; j++) { const x = x0 + 0.7 + j * ((x1 - x0 - 1.4) / 6); BOX(`${id}Via${j}`, L, x - 0.06, x + 0.06, y0, y1, -0.25, 0.01, "cu"); }
};
// 主機板（最下）：PCB＋焊墊
LAY("pPcb", [16, 8, PX, -3]);
BOX("pPcbB", "pPcb", PX - 7.3, PX + 7.3, 0, 0.6, -6.5, 0, "pcb");
PA("pPcbPad", "pPcb", "box", [0.5, 0.05, 0.5], Array.from({ length: 9 }, (_, i) => [PX - 5.6 + i * 1.4, 0.62, -0.3]), "padAu");
// 下層：SoC 封裝＝底部錫球（BGA）→ 有機基板（多層走線）→ 凸塊＋填膠 → 矽晶粒（電路面朝下）→ 中央封膠；邊緣留一圈給上層的錫球
LAY("pSoc", [14, 7, PX, -3]);
PA("pBga", "pSoc", "sphere", [0.3], Array.from({ length: 9 }, (_, i) => [PX - 5.6 + i * 1.4, 0.9, -0.3]).concat(Array.from({ length: 9 }, (_, i) => [PX - 5.6 + i * 1.4, 0.9, -1.8])), "solder");
subLayers("pSs", "pSoc", PX - PW2, PX + PW2, 1.2, 1.9, -6.5, 4);
PA("pBump", "pSoc", "sphere", [0.15], Array.from({ length: 15 }, (_, i) => [PX - 3.0 + i * 0.43, 2.05, -0.15]), "solder");          // 凸塊（晶粒與基板之間一排小球，放大示意）
BOX("pUf", "pSoc", PX - 3.4, PX + 3.4, 1.9, 2.2, -5.5, -0.32, "uf");   // 填膠（在凸塊後面一條帶，剖面前緣露出凸塊）                                                                    // 填膠
BOX("pDie", "pSoc", PX - 3.3, PX + 3.3, 2.2, 2.65, -5.4, 0, "si");                                                                  // 矽晶粒
BOX("pMc", "pSoc", PX - 3.2, PX - 1.8, 2.2, 2.32, -0.4, 0.02, "mcGlow");                                                            // 記憶體控制器（晶粒邊，示意）
BOX("pMoldL", "pSoc", PX - 4.4, PX - 3.4, 1.9, 2.85, -6.0, 0, "moldP"); BOX("pMoldR", "pSoc", PX + 3.4, PX + 4.4, 1.9, 2.85, -6.0, 0, "moldP");
BOX("pMoldT", "pSoc", PX - 3.4, PX + 3.4, 2.65, 2.85, -6.0, 0, "moldP");
PA("pEdgePad", "pSoc", "box", [0.6, 0.05, 0.6], [-6.2, -5.1, 5.1, 6.2].map((x) => [PX + x, 1.93, -0.4]), "padAu");                  // 邊緣焊墊（接上層錫球）
// 層間錫球：沿下層封裝邊緣一圈（剖面看到左右各兩顆，後面一排）
LAY("pBall", [14, 7, PX, -3]);
PA("pPopBall", "pBall", "sphere", [0.48], [-6.2, -5.1, 5.1, 6.2].flatMap((x) => [[PX + x, 2.4, -0.4], [PX + x, 2.4, -1.6], [PX + x, 2.4, -2.8], [PX + x, 2.4, -4.0], [PX + x, 2.4, -5.2]]), "solder");
// 上層：記憶體封裝＝自己的小基板＋三片記憶體晶粒疊起（間隔片）＋打線＋封膠
LAY("pDram", [14, 7, PX, -3]);
subLayers("pDs", "pDram", PX - PW2, PX + PW2, 2.9, 3.35, -6.5, 2);
for (let k = 0; k < 3; k++) {
  const y = 3.45 + k * 0.42, w = 4.4, ox = (k % 2 ? 0.35 : -0.35);   // 三片同寬、左右略錯位（露出打線墊）
  BOX(`pDd${k}`, "pDram", PX - w + ox, PX + w + ox, y, y + 0.26, -5.6, 0, "dramDie"); BOX(`pDsp${k}`, "pDram", PX - w + 0.3, PX + w - 0.3, y + 0.26, y + 0.42, -5.6, -0.05, "spacer");
  for (const s2 of [-1, 1]) P({ id: `pWire${k}${s2 > 0 ? "R" : "L"}`, layer: "pDram", shape: "box", size: [0.06, R2(y + 0.2 - 3.35), 0.06], pos: [R2(PX + ox + s2 * (w + 0.35)), R2((y + 0.2 + 3.35) / 2), -0.15], rot: [0, 0, R2(s2 * 18)], mat: "wire" });   // 打線（示意）
}
BOX("pDmold", "pDram", PX - 6.6, PX + 6.6, 3.35, 4.95, -6.3, -0.02, "moldU");   // 上層封膠半透明（看得到裡面疊的晶粒）
info.P = { X: PX, EXP: { pDram: 4.2, pBall: 4.2 } };   // 層間錫球長在上層封裝底部，跟著一起抬起、一起疊上
// 資料：讀（記憶體→控制器，青）、寫（控制器→記憶體，金）；走線沿剖面：記憶體晶粒→上層基板→邊緣錫球→下層基板→凸塊→控制器
const RD = [[PX - 2.5, 3.6, 0.05], [PX - 5.1, 3.15, 0.05], [PX - 5.1, 1.95, 0.05], [PX - 3.0, 1.95, 0.05], [PX - 2.6, 2.15, 0.05]];
actions.pRead = { type: "flow", layer: "pSoc", path: RD, n: 3, size: 0.4, shape: "dot", rate: 1.2, color: "readC", track: false, rim: "#FFFFFF", rimScale: 1.4 };
actions.pWrite = { type: "flow", layer: "pSoc", path: [...RD].reverse(), n: 3, size: 0.4, shape: "dot", rate: 1.2, color: "writeC", track: false, rim: "#FFFFFF", rimScale: 1.4 };
actions.pMcGlow = { type: "pulse", parts: ["pMc"], color: "readC", glow: 1.0, freq: 2.0, halo: 0.8 };
actions.pDramGlow = { type: "pulse", parts: ["pDd0", "pDd1", "pDd2"], color: "readC", glow: 0.7, freq: 1.0, halo: 0 };
Object.assign(anchors, { pSoc: A("pSoc", [PX + 5.6, 1.55, 0], 0, 120), pBump: A("pSoc", [PX + 1.3, 2.05, -0.15], 0, 120), pBall: A("pBall", [PX + 5.1, 2.4, -0.4], 60, 100), pDram: A("pDram", [PX + 3.0, 3.15, 0], 0, -110) });


// ═════ s5 大小核（站 d 晶粒上加：匯流排、任務方塊、核心分隔線、熱點、熄燈罩、其他區塊灰罩；晶粒外：遊戲手把、滑動手勢、電池）═════
{
  const T = DT + 0.02;
  Object.assign(palette, { taskG: "#E5484D", taskS: "#3FC6E0", hotC: "#FF7A2F", dimC: "#9AA8C0", greyC: "#8FA0B8", paperW: "#F7F9FC" });
  Object.assign(materials, { taskG: M("std", "taskG", { emissive: "taskG", ei: 0.5, rough: 0.4, metal: 0 }), taskS: M("std", "taskS", { emissive: "taskS", ei: 0.5, rough: 0.4, metal: 0 }),
    hot: glowM("hotC", 0.85, 1.2), dim: M("std", "dimC", { rough: 1, metal: 0, opacity: 0.55 }), grey: M("std", "greyC", { rough: 1, metal: 0, opacity: 0.5 }),
    paperW: M("std", "paperW", { rough: 0.8, metal: 0 }), white: M("std", "paperW", { rough: 0.6, metal: 0, emissive: "paperW", ei: 0.3 }),
    okGreen: M("std", "lampG", { emissive: "lampG", ei: 0.4, rough: 0.5, metal: 0 }) });
  // 任務路徑（晶粒座標 x,z；從晶粒邊進來，沿銅線匯流排走到核心中央）
  const PG = [[-5.95, -2.3], [-4.25, -2.3], [-4.25, -4.28]];                         // 遊戲：左邊緣 → 大核與 NPU 之間的通道 → 大核 A 中央
  const PS = [[5.95, 0.75], [-0.6, 0.75], [-0.6, -3.55], [2.09, -3.55], [2.09, -4.92]];  // 社群：右邊緣 → GPU 與 ISP 之間的通道 → 共用快取 → 上方匯流排 → 小核 2 中央
  const busOf = (pts, pre, stop) => pts.slice(1).forEach(([x1, z1], i) => { const [x0, z0] = pts[i]; if (i === pts.length - 2 && stop) { z1 = z0 + Math.sign(z1 - z0) * stop; }
    BOX(`${pre}${i}`, "dDie", DX + Math.min(x0, x1) - 0.1, DX + Math.max(x0, x1) + 0.1, T, T + 0.05, Math.min(z0, z1) - 0.1, Math.max(z0, z1) + 0.1, "cu"); });
  busOf(PG, "dBusG", 0.3); busOf(PS, "dBusS", 0.2);
  // 核心之間的分隔線（數得出 2 顆大核、4 顆小核）
  BOX("dSepBig", "dDie", DX - 3.15, DX - 3.05, DT + 0.14, DT + 0.2, -5.45, -3.1, "icInk");
  for (const x of [1.42, 2.75, 4.07]) BOX(`dSepLit${x}`, "dDie", DX + x - 0.05, DX + x + 0.05, DT + 0.12, DT + 0.18, -5.45, -4.4, "icInk");
  // 任務方塊（白框＋本體，約 22px）
  const TASK = (L, [x, z], mat, w) => { LAY(L, [w, w, DX + x, z]); SLAB(`${L}F`, L, DX + x, z, w + 0.24, w + 0.24, T + 0.3, T + 0.42, 0.14, "white"); SLAB(`${L}B`, L, DX + x, z, w, w, T + 0.3, T + 0.9, 0.12, mat); };
  TASK("dTaskG", PG[0], "taskG", 1.1); TASK("dTaskS", PS[0], "taskS", 1.0);
  // 熱點：兩顆大核各自中央
  LAY("dHot", [5, 2, DX - 3.1, -4.28]); for (const [n, x] of [["A", -4.25], ["B", -1.95]]) VC(`dHot${n}`, "dHot", 0.5, T + 0.2, T + 0.22, "hot", { x: DX + x, z: -4.28 });
  // 大核熄燈：淡灰藍半透明罩＋保留叢集細框線
  LAY("dBigDim", [5, 3, DX - 3.1, -4.0]); BOX("dBigDimS", "dBigDim", DX - 5.5, DX - 0.7, T + 0.2, T + 0.22, -5.5, -2.5, "dim");
  RINGF("dBigDimF", "dBigDim", DX - 3.1, -4.0, 4.9, 3.1, T + 0.22, T + 0.26, 0.05, 0.08, "icInk");
  // 其他區塊（不在講的）灰藍罩
  LAY("dGrey", [12, 8, DX, 1.8]); BOX("dGreyS", "dGrey", DX - 5.6, DX + 5.6, T + 0.16, T + 0.18, -2.45, 5.6, "grey");
  // 遊戲手把（晶粒左上外側，放大 30%）、滑社群（右上外側）
  const GX = DX - 4.6, GZ = -8.7, K = 1.3; LAY("dPad", [4, 3, GX, GZ]);
  SLAB("dPadBody", "dPad", GX, GZ, 3.0 * K, 1.6 * K, 0.2, 0.7, 0.6 * K, "taskG");
  for (const s2 of [-1, 1]) VC(`dPadGrip${s2 > 0 ? "R" : "L"}`, "dPad", 0.55 * K, 0.2, 0.68, "taskG", { x: GX + s2 * 1.25 * K, z: GZ + 0.55 * K });
  BOX("dPadDx", "dPad", GX - 1.25 * K, GX - 0.55 * K, 0.7, 0.76, GZ - 0.13, GZ + 0.13, "icInk"); BOX("dPadDz", "dPad", GX - 1.03 * K, GX - 0.77 * K, 0.7, 0.76, GZ - 0.35 * K, GZ + 0.35 * K, "icInk");
  for (const [dx, dz] of [[0.9, -0.25], [0.9, 0.25], [0.65, 0], [1.15, 0]]) VC(`dPadBtn${dx}${dz}`, "dPad", 0.14, 0.7, 0.78, "icInk", { x: GX + dx * K, z: GZ + dz * K });
  const SX2 = DX + 4.2, SZ2 = -9.0; LAY("dSwipe", [3, 4, SX2, SZ2]);
  RINGF("dSwFrame", "dSwipe", SX2, SZ2, 1.9 * K, 3.2 * K, 0.2, 0.45, 0.3, 0.16, "icInk"); SLAB("dSwScr", "dSwipe", SX2, SZ2, 1.65 * K, 2.95 * K, 0.2, 0.4, 0.22, "taskS");
  for (let k = 0; k < 3; k++) SLAB(`dSwCard${k}`, "dSwipe", SX2, SZ2 - 1.25 + k * 1.22, 1.7, 0.95, 0.4, 0.47, 0.08, "paperW");
  P({ id: "dSwArrow", layer: "dSwipe", shape: "poly", pts: [[0, 0.65], [0.45, 0.13], [0.16, 0.13], [0.16, -0.65], [-0.16, -0.65], [-0.16, 0.13], [-0.45, 0.13]], size: [0.9, 1.3, 0.06], rot: FLAT, pos: [SX2 + 1.75, 0.5, SZ2], mat: "icInk" });
  // 電池（晶粒下方，放大 1.8 倍、橫放）：外殼框＋正極凸點＋五格電量（每格一層）
  const BX2 = DX, BZ2 = 8.3; LAY("dBatt", [6, 3, BX2, BZ2]);
  RINGF("dBattCase", "dBatt", BX2, BZ2, 6.4, 2.6, 0.2, 0.7, 0.3, 0.22, "icInk"); BOX("dBattCap", "dBatt", BX2 + 3.2, BX2 + 3.6, 0.2, 0.6, BZ2 - 0.6, BZ2 + 0.6, "icInk");
  for (let k = 0; k < 5; k++) { LAY(`dBat${k}`, [1.1, 2, BX2 + 2.4 - k * 1.2, BZ2]); BOX(`dBatBar${k}`, `dBat${k}`, BX2 + 1.9 - k * 1.2, BX2 + 2.9 - k * 1.2, 0.2, 0.62, BZ2 - 0.95, BZ2 + 0.95, "okGreen"); }
    actions.dBigHot = { type: "pulse", parts: parts.filter((q) => q.layer === "dDie" && q.id.startsWith("dBig")).map((q) => q.id), color: "lampR", glow: 1.0, freq: 1.6, halo: 0 };
  actions.dLitOn = { type: "pulse", parts: parts.filter((q) => q.layer === "dDie" && q.id.startsWith("dLit")).map((q) => q.id), color: "taskS", glow: 1.0, freq: 1.0, halo: 0 };
  actions.dHotPulse = { type: "pulse", parts: ["dHotA", "dHotB"], color: "hotC", glow: 1.0, freq: 2.0, halo: 1.0 };
  actions.dSwipeFlow = { type: "flow", layer: "dSwipe", path: [[SX2 + 1.75, 0.6, SZ2 + 1.1], [SX2 + 1.75, 0.6, SZ2 - 1.1]], n: 2, size: 0.3, shape: "arrow", rate: 1.2, color: "taskS", track: false };
  actions.dSwScroll = { type: "pulse", parts: ["dSwCard0", "dSwCard1", "dSwCard2"], color: "taskS", glow: 0.8, freq: 2.0, halo: 0 };
  actions.dBattWarn = { type: "pulse", parts: ["dBattCase", "dBattCap"], color: "lampR", glow: 1.0, freq: 3.0, halo: 0.8 };
  const trail = (pts, color) => ({ type: "flow", layer: "dDie", path: pts.map(([x, z]) => [R2(DX + x), R2(T + 0.6), z]), n: 4, size: 0.52, shape: "dot", rate: 1.6, color, track: false, rim: "#FFFFFF", rimScale: 1.3 });
  actions.dTrailG = trail(PG, "taskG"); actions.dTrailS = { ...trail(PS, "taskS"), n: 2 };
  const segs = (pts) => pts.slice(1).map(([x, z], i) => [R2(z - pts[i][1]), R2(x - pts[i][0])]);
  info.D.TASK = { G: segs(PG), S: segs(PS) };   // 任務方塊分段位移 [dz, dx]
  info.D.PATH = { dTaskG: PG, dTaskS: PS };
  Object.assign(anchors, { dBig: A("dDie", [DX - 1.95, DT + 0.12, -3.4], 0, -110), dLit: A("dDie", [DX + 2.09, DT + 0.14, -4.92], 0, -110), dBatt: A("dBatt", [BX2 - 2.2, 0.7, BZ2], 60, 100) });
}

// ═════ 站 h：散熱堆疊剖面（x 180；s6 後半發燙→降速）：主晶片→導熱膏→屏蔽罩→均溫板（工質蒸發／冷凝／毛細回流）→中框→背蓋→空氣（自然對流上升）；溫度條、時脈錶 ═════
{
  const HX = 180, Z0 = -6, Z1 = 0;
  Object.assign(palette, { vapC: "#E8F4FF", liqC2: "#3A7BD5", t0: "#3B8FE0", t1: "#2FBF71", t2: "#F2B632", t3: "#F08A2B", t4: "#E5602B", t5: "#D9363E", plumeL: "#F7C9A0" });
  Object.assign(materials, { vapor: M("phys", "vapC", { rough: 0.1, metal: 0, opacity: 0.35, clearcoat: 1 }), wickM: M("std", "cuC", { rough: 0.8, metal: 0.4, tex: "wick", texScale: 0.6 }),
    ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((k) => [`tb${k}`, M("std", `t${k}`, { emissive: `t${k}`, ei: 0.6, rough: 0.5, metal: 0 })])) });
  // （E 第 2 輪：拿掉灰地面帶，避免生硬邊）
  LAY("hSoc", [4, 2, HX, -1]);
  BOX("hPcb", "hSoc", HX - 6, HX + 6, -1.3, -0.8, Z0, Z1, "pcb"); BOX("hSub", "hSoc", HX - 2.4, HX + 2.4, -0.8, -0.4, Z0, Z1, "sub");
  PA("hBga", "hSoc", "sphere", [0.12], Array.from({ length: 12 }, (_, i) => [HX - 2.2 + i * 0.4, -0.85, -0.1]), "solder");
  BOX("hDie", "hSoc", HX - 1.5, HX + 1.5, -0.4, 0.2, Z0, Z1, "si");
  BOX("hBigCore", "hSoc", HX - 1.3, HX - 0.2, 0.2, 0.24, Z0 + 0.2, Z1 - 0.01, "zCpu");   // 大核所在位置（熱點）
  LAY("hTim", [4, 2, HX, -1]); BOX("hTimB", "hTim", HX - 1.6, HX + 1.6, 0.2, 0.4, Z0, Z1, "tim");
  LAY("hShield", [7, 2, HX, -1]); BOX("hShTop", "hShield", HX - 3, HX + 3, 0.4, 0.55, Z0, Z1, "shield");
  for (const sx of [-1, 1]) BOX(`hShWall${sx}`, "hShield", HX + sx * 3 - 0.08, HX + sx * 3 + 0.08, -0.8, 0.55, Z0, Z1, "shield");
  LAY("hVc", [11, 2, HX, -1]);   // 均溫板：上下銅殼、內側毛細層、中間蒸氣腔
  BOX("hVcBot", "hVc", HX - 5.5, HX + 5.5, 0.55, 0.65, Z0, Z1, "cu"); BOX("hVcTop", "hVc", HX - 5.5, HX + 5.5, 1.35, 1.45, Z0, Z1, "cu");
  BOX("hVcWickB", "hVc", HX - 5.4, HX + 5.4, 0.65, 0.8, Z0, Z1, "wickM"); BOX("hVcWickT", "hVc", HX - 5.4, HX + 5.4, 1.2, 1.35, Z0, Z1, "wickM");
  BOX("hVcCav", "hVc", HX - 5.4, HX + 5.4, 0.8, 1.2, Z0, Z1 - 0.02, "vapor");
  for (const sx of [-1, 1]) BOX(`hVcEnd${sx}`, "hVc", HX + sx * 5.5 - 0.1, HX + sx * 5.5 + 0.1, 0.55, 1.45, Z0, Z1, "cu");
  LAY("hFrame", [14, 2, HX, -1]); BOX("hFrameB", "hFrame", HX - 7, HX + 7, 1.45, 1.95, Z0, Z1, "alu");
  LAY("hCase", [15, 2, HX, -1]); BOX("hCaseB", "hCase", HX - 7.5, HX + 7.5, 1.95, 2.15, Z0, Z1, "back");
  // 均溫板內工質：熱端（中央）蒸發 → 蒸氣往兩端 → 冷端冷凝 → 毛細層帶回中央
  const vf = (pts, color, size, rate) => ({ type: "flow", layer: "hVc", path: pts.map(([x, y]) => [R2(HX + x), y, 0.02]), n: 3, size, shape: "dot", rate, color, track: false, rim: "#FFFFFF", rimScale: 1.3 });
  actions.hVapL = vf([[-0.3, 1.08], [-5.0, 1.08]], "vapC", 0.4, 0.8); actions.hVapR = vf([[0.3, 1.08], [5.0, 1.08]], "vapC", 0.4, 0.8);   // 蒸氣：腔體上半
  actions.hLiqL = vf([[-5.0, 0.7], [-0.4, 0.7]], "liqC2", 0.4, 0.5); actions.hLiqR = vf([[5.0, 0.7], [0.4, 0.7]], "liqC2", 0.4, 0.5);   // 液體：下方毛細層
  // 熱：由大核往外一層層（顏色由紅到黃，越外越淡）
  const hp = (parts, color, glow) => ({ type: "pulse", parts, color, glow, freq: 0.02, halo: 0, steady: true });   // 穩定亮（熱圖），不閃
  actions.hHotSoc = hp(["hDie", "hBigCore"], "t5", 1.0); actions.hWarmSoc = hp(["hDie", "hBigCore"], "t3", 0.45);
  actions.hHotTim = hp(["hTimB"], "t4", 0.9); actions.hHotSh = hp(["hShTop"], "t4", 0.8); actions.hHotVc = hp(["hVcBot", "hVcTop", "hVcEnd-1", "hVcEnd1"], "t3", 0.8);
  actions.hHotFr = hp(["hFrameB"], "t2", 0.7); actions.hHotCase = hp(["hCaseB"], "t2", 0.55);
  // 熱色貼片：每層正面貼一片（不透明度 0.8），依熱傳順序出現：主晶片深紅 → 導熱膏紅橘 → 屏蔽罩橘 → 均溫板橘黃 → 中框黃 → 背蓋淺黃
  Object.assign(palette, { h0: "#B3122A", h1: "#D9362B", h2: "#EE6A24", h3: "#F59A23", h4: "#F7C232", h5: "#F7DC6F" });
  [["hHeat0", -1.5, 1.5, -0.4, 0.2, "h0"], ["hHeat1", -1.6, 1.6, 0.2, 0.4, "h1"], ["hHeat2", -3, 3, 0.4, 0.55, "h2"], ["hHeat3", -5.5, 5.5, 0.55, 1.45, "h3"], ["hHeat4", -7, 7, 1.45, 1.95, "h4"], ["hHeat5", -7.5, 7.5, 1.95, 2.15, "h5"]].forEach(([L, x0, x1, y0, y1, c]) => {
    materials[`${L}M`] = M("std", c, { emissive: c, ei: 0.55, rough: 0.6, metal: 0, opacity: 0.8 });
    LAY(L, [x1 - x0, 0.2, HX, 0.05]);
    if (L === "hHeat3") { BOX(`${L}T`, L, HX + x0, HX + x1, y0, y0 + 0.12, 0.01, 0.06, `${L}M`); BOX(`${L}B`, L, HX + x0, HX + x1, y1 - 0.12, y1, 0.01, 0.06, `${L}M`); }   // 均溫板只貼上下殼（不擋住裡面的工質）
    else BOX(`${L}P`, L, HX + x0, HX + x1, y0, y1, 0.01, 0.06, `${L}M`);
  });
  // 機殼外熱空氣：細線緩慢上升（自然對流，不畫風扇）
  for (let k = 0; k < 5; k++) actions[`hAir${k}`] = { type: "flow", layer: "hCase", path: [[R2(HX - 2.6 + k * 1.6), 2.3, -1], [R2(HX - 2.6 + k * 1.6 + (k % 2 ? 0.3 : -0.3)), 3.6, -1]], n: 2, size: 0.32, shape: "arrow", rate: 0.35, color: "plumeL", track: false };
  // 溫度色階條（右）：六格由下往上依序亮
  LAY("hTbar", [1.6, 1, HX + 5.8, -1]);
  P({ id: "hTbarFrame", layer: "hTbar", shape: "ring", size: [1.6, 5.0, 0.3], r: 0.2, wall: 0.16, pos: [HX + 5.4, 8.4, -1], mat: "icInk" });
  for (let k = 0; k < 6; k++) { LAY(`hT${k}`, [1.3, 1, HX + 5.8, -1]); BOX(`hTseg${k}`, `hT${k}`, HX + 4.8, HX + 6.0, 6.1 + k * 0.77, 6.75 + k * 0.77, -1.08, -0.92, `tb${k}`); }
  // 時脈錶（左）：外圈＋刻度＋指針（轉到慢的那一側）
  LAY("hClock", [5, 1, HX - 5.4, -1]);
  P({ id: "hClkRing", layer: "hClock", shape: "tube", size: [2.6, 2.3, 0.3], pos: [HX - 5.05, 8.4, -1], mat: "icInk" });
  P({ id: "hClkFace", layer: "hClock", shape: "cyl", size: [2.3, 0.1], pos: [HX - 5.05, 8.4, -1.05], mat: "paperW" });
  for (let k = 0; k < 7; k++) { const a = (200 - k * 36.7) * D2R; P({ id: `hClkTick${k}`, layer: "hClock", shape: "box", size: [0.14, 0.5, 0.06], rot: [0, 0, R2(90 - (200 - k * 36.7))], pos: [R2(HX - 5.05 + Math.cos(a) * 1.9), R2(8.4 + Math.sin(a) * 1.9), -0.95], mat: k > 4 ? "taskG" : "icInk" }); }
  P({ id: "hClkNeedle", layer: "hClock", shape: "box", size: [0.2, 1.8, 0.06], rot: [0, 0, -50], pos: [R2(HX - 5.05 + 0.69), R2(8.4 + 0.58), -0.9], mat: "taskG" });
  actions.hNeedleDown = { type: "rotate", parts: ["hClkNeedle"], axis: [0, 0, 1], pivot: [HX - 5.05, 8.4, -0.9], angle: 110, hold: true };
  // 讓剖面更厚、更好看：除了地面以外，站 h 的零件沿 y 放大 1.6 倍（以 y=0 為基準）；流動路徑、錨點一起放大
  { const KY = 2.6, isH = (l) => /^h[A-Z]/.test(l) && l !== "hFloor" && l !== "hClock" && l !== "hTbar" && !/^hT\d/.test(l);
    for (const q of parts) if (isH(q.layer)) { q.pos = [q.pos[0], R2(q.pos[1] * KY), q.pos[2]]; if (q.shape === "box") q.size = [q.size[0], R2(q.size[1] * KY), q.size[2]]; if (q.at) q.at = q.at.map((p) => [p[0], R2((p[1] ?? 0) * KY), p[2] ?? 0]); }
    for (const [k, d] of Object.entries(actions)) if (/^h/.test(k) && d.path && isH(d.layer)) d.path = d.path.map((p) => [p[0], R2(p[1] * KY), p[2]]);
    for (const [k, a] of Object.entries(anchors)) if (isH(a.layer)) anchors[k] = { ...a, p: [a.p[0], R2(a.p[1] * KY), a.p[2]] };
  }
  info.H = { X: HX };
  Object.assign(anchors, { hVc: A("hVc", [HX + 3.5, 2.6, 0], 60, 110), hSoc: A("hSoc", [HX + 0.9, -0.26, 0], -60, 110) });
}

// ═════ 站 tmH：段落 H（s9 懸念、s10 留言）（x 500，正面看）：左＝手機主晶片（主機板上）＋溫度計（熱度條）＋時脈錶；右＝顯示卡剪影（示意，不畫任何品牌）═════
// s9：念到「訓練大型」溫度計一格格快速衝頂→頂端爆表閃紅、晶片冒熱紋（由晶片往外擴散、越外越淡，熱圈由內往外依序出現）；念到「扛不住」時脈錶指針轉到慢的那側、晶片抖一下；
//     念到「顯示卡」右側顯示卡剪影（散熱鰭片、兩組風扇葉片、金手指、供電接頭、擋板、燈條）由暗亮起、風扇起轉。s10 顯示卡繼續轉。
{
  const HX0 = 500, CX = HX0 - 3.4, CY = 3.0, TXT = HX0 - 6.57, GCY = 8.4;
  Object.assign(palette, { tmHt0: "#3B8FE0", tmHt1: "#2FBF71", tmHt2: "#F2B632", tmHt3: "#F08A2B", tmHt4: "#E5602B", tmHt5: "#D9363E", tmHhotC: "#E5484D", tmHwarmC: "#F59A23",
    tmHledC: "#3FC6E0", tmHfinC: "#C8CED8", tmHshrC: "#2A303C", tmHbladeC: "#4A5366", tmHtubeC: "#FFFFFF" });
  Object.assign(materials, {
    ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((k) => [`tmHtb${k}`, M("std", `tmHt${k}`, { emissive: `tmHt${k}`, ei: 0.6, rough: 0.5, metal: 0 })])),
    tmHh0: M("std", "tmHt5", { emissive: "tmHt5", ei: 0.6, rough: 0.6, metal: 0, opacity: 0.85 }), tmHh1: M("std", "tmHt3", { emissive: "tmHt3", ei: 0.55, rough: 0.6, metal: 0, opacity: 0.8 }),
    tmHh2: M("std", "tmHt2", { emissive: "tmHt2", ei: 0.5, rough: 0.6, metal: 0, opacity: 0.75 }),
    tmHtube: M("phys", "tmHtubeC", { rough: 0.1, metal: 0, clearcoat: 1, opacity: 0.9, env: 0.6 }), tmHboomM: glowM("tmHhotC", 0.95, 1.0),
    tmHfin: M("std", "tmHfinC", { rough: 0.3, metal: 0.85, env: 0.6 }), tmHshr: M("std", "tmHshrC", { rough: 0.45, metal: 0.3, env: 0.3 }), tmHblade: M("std", "tmHbladeC", { rough: 0.4, metal: 0.2, env: 0.3 }),
    tmHled: M("std", "tmHledC", { emissive: "tmHledC", ei: 0.4, rough: 0.4, metal: 0 }),
  });
  // 手機主機板（示意）＋主晶片（基板、模封、一號腳點）＋周邊電容、電源管理小晶片、銅走線
  LAY("tmHBoard", [5, 5, CX, CY]);
  BOX("tmHPcb", "tmHBoard", CX - 2.4, CX + 2.4, CY - 2.4, CY + 2.4, -0.3, 0, "pcb");
  BOX("tmHChipSub", "tmHBoard", CX - 1.3, CX + 1.3, CY - 1.3, CY + 1.3, 0, 0.12, "sub");
  BOX("tmHChipTop", "tmHBoard", CX - 1.1, CX + 1.1, CY - 1.1, CY + 1.1, 0.12, 0.42, "pkg");
  P({ id: "tmHChipPin1", layer: "tmHBoard", shape: "cyl", size: [0.13, 0.02], pos: [R2(CX - 0.82), R2(CY + 0.82), 0.43], mat: "seam" });
  PA("tmHCap", "tmHBoard", "box", [0.3, 0.18, 0.16], [[CX - 1.9, CY + 1.6, 0.08], [CX - 1.9, CY + 1.1, 0.08], [CX - 1.9, CY - 1.1, 0.08], [CX + 1.9, CY - 1.6, 0.08], [CX + 1.9, CY - 1.1, 0.08], [CX + 1.9, CY + 1.2, 0.08]], "capB");
  BOX("tmHPmicS", "tmHBoard", CX + 1.55, CX + 2.25, CY + 1.55, CY + 2.25, 0, 0.05, "sub"); BOX("tmHPmicT", "tmHBoard", CX + 1.6, CX + 2.2, CY + 1.6, CY + 2.2, 0.05, 0.25, "pkg");
  for (const [i, [x0, x1, y0, y1]] of [[CX - 2.3, CX - 1.35, CY - 0.05, CY + 0.05], [CX + 1.35, CX + 2.3, CY + 0.35, CY + 0.45], [CX - 0.05, CX + 0.05, CY - 2.3, CY - 1.35], [CX + 0.45, CX + 0.55, CY + 1.35, CY + 2.3]].entries())
    BOX(`tmHTr${i}`, "tmHBoard", x0, x1, y0, y1, 0, 0.02, "cu");
  // 熱圈（由內往外依序出現：深紅→橘→黃；越外越淡）
  [["tmHHeat0", 3.0, 0.28, "tmHh0"], ["tmHHeat1", 3.8, 0.36, "tmHh1"], ["tmHHeat2", 4.6, 0.36, "tmHh2"]].forEach(([L, w, wall, mat]) => {
    LAY(L, [w, w, CX, CY]); P({ id: `${L}R`, layer: L, shape: "ring", size: [w, w, 0.04], r: 0.2, wall, pos: [CX, CY, 0.04], mat });
  });
  // 溫度計（熱度條）：玻璃管＋底部球泡＋六格由下往上（藍→紅）＋頂端爆表（紅色放射線）
  LAY("tmHTherm", [1.6, 8, TXT, 4.6]);
  P({ id: "tmHTube", layer: "tmHTherm", shape: "ring", size: [1.1, 6.6, 0.3], r: 0.5, wall: 0.16, pos: [TXT, 4.95, 0], mat: "icInk" });
  P({ id: "tmHTubeIn", layer: "tmHTherm", shape: "slab", size: [0.8, 6.3, 0.1], r: 0.38, pos: [TXT, 4.95, -0.1], mat: "tmHtube" });
  SPH("tmHBulb", "tmHTherm", 0.72, TXT, 1.15, 0, "tmHtb5");
  for (let k = 0; k < 6; k++) { LAY(`tmHS${k}`, [0.6, 0.8, TXT, 2.3 + k * 0.95]); BOX(`tmHSeg${k}`, `tmHS${k}`, TXT - 0.3, TXT + 0.3, 2.0 + k * 0.95, 2.8 + k * 0.95, -0.05, 0.12, `tmHtb${k}`); }
  LAY("tmHBoom", [2, 1.4, TXT, 8.9]);
  for (let k = 0; k < 5; k++) { const a = 30 + k * 30, [dx, dy] = pol(a, 0.95);
    P({ id: `tmHRay${k}`, layer: "tmHBoom", shape: "box", size: [0.26, 0.6, 0.1], rot: [0, 0, R2(a - 90)], pos: [R2(TXT + dx), R2(8.35 + dy), 0.1], mat: "tmHboomM" }); }
  // 時脈錶：外圈＋錶面＋七格刻度（快的那側綠）＋指針（一開始在快的那側）
  LAY("tmHGauge", [4, 4, CX, GCY]);
  P({ id: "tmHClkRing", layer: "tmHGauge", shape: "tube", size: [1.9, 1.66, 0.3], pos: [CX, GCY, 0], mat: "icInk" });
  P({ id: "tmHClkFace", layer: "tmHGauge", shape: "cyl", size: [1.66, 0.1], pos: [CX, GCY, -0.05], mat: "paperW" });
  for (let k = 0; k < 7; k++) { const a = (200 - k * 36.7) * D2R;
    P({ id: `tmHTick${k}`, layer: "tmHGauge", shape: "box", size: [0.16, 0.42, 0.06], rot: [0, 0, R2(90 - (200 - k * 36.7))], pos: [R2(CX + Math.cos(a) * 1.35), R2(GCY + Math.sin(a) * 1.35), 0.05], mat: k > 4 ? "taskG" : "icInk" }); }
  P({ id: "tmHNeedle", layer: "tmHGauge", shape: "box", size: [0.22, 1.3, 0.06], rot: [0, 0, -50], pos: [R2(CX + 0.5), R2(GCY + 0.42), 0.1], mat: "taskG" });
  SPH("tmHHub", "tmHGauge", 0.2, CX, GCY, 0.12, "icInk");
  // 顯示卡（示意，直立擺）：電路板＋金手指（左緣，含防呆缺口）＋散熱鰭片（整片橫向薄片）＋外罩框與中隔＋兩組風扇（框、軸心、七片葉片）＋燈條＋供電接頭（右緣）＋擋板（上端，散熱孔）
  const G0 = HX0 + 0.9, G1 = HX0 + 6.3, GC = (G0 + G1) / 2;
  LAY("tmHGpu", [6.4, 12, GC, 5.6]);
  BOX("tmHGPcb", "tmHGpu", G0 - 0.05, G1 + 0.05, 0.2, 10.8, -0.62, -0.5, "pcb");
  BOX("tmHGTab", "tmHGpu", G0 - 0.6, G0, 6.85, 10.45, -0.62, -0.5, "pcb");   // H 審查建議：金手指縮到卡長約 1/3、靠擋板端
  for (let i = 0; i < 10; i++) { if (i === 7) continue; const y = 7.0 + i * 0.33; BOX(`tmHGFin${i}`, "tmHGpu", G0 - 0.55, G0 - 0.12, y, y + 0.22, -0.5, -0.46, "padAu"); }   // 金手指（i＝7 留缺口＝防呆）
  for (let i = 0; i < 40; i++) { const y = 0.75 + i * 0.24; BOX(`tmHGSink${i}`, "tmHGpu", G0 + 0.3, G1 - 0.3, y, y + 0.08, -0.5, 0.05, "tmHfin"); }   // 散熱鰭片
  P({ id: "tmHGShroud", layer: "tmHGpu", shape: "ring", size: [5.4, 10.6, 0.5], r: 0.4, wall: 0.36, pos: [GC, 5.5, 0.3], mat: "tmHshr" });
  BOX("tmHGMid", "tmHGpu", G0 + 0.2, G1 - 0.2, 5.3, 5.7, 0.05, 0.55, "tmHshr");
  BOX("tmHGLed", "tmHGpu", G1 - 0.3, G1 - 0.1, 1.2, 9.8, 0.4, 0.6, "tmHled");
  BOX("tmHGPwr", "tmHGpu", G1 + 0.05, G1 + 0.6, 8.2, 10.0, -0.62, 0.1, "rubber");
  PA("tmHGPin", "tmHGpu", "box", [0.16, 0.16, 0.1], [0, 1, 2, 3].flatMap((r) => [[G1 + 0.2, 8.45 + r * 0.42, 0.13], [G1 + 0.45, 8.45 + r * 0.42, 0.13]]), "padAu");
  BOX("tmHGBrk", "tmHGpu", G0 - 0.4, G1 + 0.1, 10.8, 11.25, -0.75, 0.45, "steel2");
  for (let i = 0; i < 6; i++) BOX(`tmHGVent${i}`, "tmHGpu", G0 + 0.3 + i * 0.8, G0 + 0.75 + i * 0.8, 10.92, 11.13, 0.45, 0.48, "dark");
  // 剪影（深色，蓋在顯示卡正面）：外形＝卡身圓角板＋擋板＋金手指那一截＋供電接頭；念到「顯示卡」前淡出＝顯示卡亮起
  Object.assign(palette, { tmHsilC: "#1E2533" }); materials.tmHsil = M("std", "tmHsilC", { rough: 0.9, metal: 0, opacity: 0.94 });
  LAY("tmHGSil", [6.6, 12, GC, 5.6]);
  P({ id: "tmHSilBody", layer: "tmHGSil", shape: "slab", size: [5.5, 10.7, 0.06], r: 0.45, pos: [GC, 5.5, 0.82], mat: "tmHsil" });
  BOX("tmHSilBrk", "tmHGSil", G0 - 0.4, G1 + 0.1, 10.8, 11.25, 0.79, 0.85, "tmHsil");
  BOX("tmHSilTab", "tmHGSil", G0 - 0.6, G0, 6.85, 10.45, 0.79, 0.85, "tmHsil");
  BOX("tmHSilPwr", "tmHGSil", G1, G1 + 0.6, 8.2, 10.0, 0.79, 0.85, "tmHsil");
  const FANS = [[GC, 2.85], [GC, 8.15]], blades = [], pivots = {};
  FANS.forEach(([fx, fy], j) => {
    P({ id: `tmHGFanRing${j}`, layer: "tmHGpu", shape: "tube", size: [2.3, 2.08, 0.35], pos: [fx, fy, 0.35], mat: "tmHshr" });
    P({ id: `tmHGHub${j}`, layer: "tmHGpu", shape: "cyl", size: [0.62, 0.3], pos: [fx, fy, 0.45], mat: "dark" });
    P({ id: `tmHGCap${j}`, layer: "tmHGpu", shape: "cyl", size: [0.32, 0.05], pos: [fx, fy, 0.62], mat: "steel2" });
    for (let b = 0; b < 7; b++) { const a = b * (360 / 7) + j * 20, [dx, dy] = pol(a, 1.28), id = `tmHGBlade${j}_${b}`;
      P({ id, layer: "tmHGpu", shape: "box", size: [1.3, 0.5, 0.05], rot: [14, 0, R2(a + 12)], pos: [R2(fx + dx), R2(fy + dy), 0.4], mat: "tmHblade" });
      blades.push(id); pivots[id] = [fx, fy, 0.4]; }
  });
  // 動作
  actions.tmHChipHot = { type: "pulse", parts: ["tmHChipTop", "tmHChipSub"], color: "tmHhotC", glow: 1.0, steady: true, halo: 0.9 };
  actions.tmHRipple = { type: "wave", from: { layer: "tmHBoard", p: [CX, CY, 0.5] }, dir: [0, 0, 1], reach: 0.1, count: 3, r0: 1.4, spread: 14, rate: 0.9, color: "tmHwarmC", width: 0.12 };
  actions.tmHFlash = { type: "pulse", parts: ["tmHSeg4", "tmHSeg5", "tmHBulb", "tmHTube", ...[0, 1, 2, 3, 4].map((k) => `tmHRay${k}`)], color: "tmHhotC", glow: 1.0, freq: 4, halo: 0.8 };   // 爆表閃紅
  actions.tmHNeedle = { type: "rotate", parts: ["tmHNeedle"], axis: [0, 0, 1], pivot: [CX, GCY, 0.1], angle: 110, hold: true };   // 轉到慢的那側
  actions.tmHShake = { type: "vibrate", parts: ["tmHChipTop", "tmHChipSub", "tmHChipPin1"], axis: [1, 0, 0], amp: 0.08, freq: 9 };   // 扛不住：晶片抖一下
  actions.tmHFan = { type: "rotate", parts: blades, axis: [0, 0, 1], pivots, rps: 1.4, rampSpin: true };
  actions.tmHGLit = { type: "pulse", parts: ["tmHGLed", "tmHGFanRing0", "tmHGFanRing1"], color: "tmHledC", glow: 0.8, freq: 1.0, halo: 0.5 };   // 燈條與風扇框亮起（外罩保持深色，剪影輪廓清楚）
  info.HH = { X: HX0, CX, CY, GC };
  Object.assign(anchors, { tmHChip: A("tmHBoard", [CX - 1.1, CY + 1.1, 0.42], -60, -60), tmHGauge: A("tmHGauge", [CX + 1.2, GCY + 1.2, 0.1], 60, -60), tmHGpu: A("tmHGpu", [G0 + 0.4, 10.4, 0.95], -60, -60) });
}

// ═════ 站 w：手機裡的方塊電路圖（由下往上：數據機 → 射頻收發器 → 功率放大器 → 天線，方塊間有走線與箭頭）；手機天線發出同心圓（上傳）；右側基地台扇區朝手機回傳扇形波（下傳）═════
// F 第 2 輪：改成直排、放大約 1.6 倍，手機外框只包住電路；拿掉大樓（不擋波前路徑）；基地台縮 10%、左移
{
  const WX = 320, PX0 = WX - 4.2, TX = WX + 3.2, K = 0.9;
  Object.assign(palette, { mdmC: "#1FA85E", rfC: "#3D74E0", paC: "#E8761B", antC: "#C8CED8", upC2: "#3FC6E0", downC2: "#2FBF71", towerS: "#8C96A6" });
  Object.assign(materials, { mdmB: M("std", "mdmC", { rough: 0.5, metal: 0.1 }), rfB: M("std", "rfC", { rough: 0.5, metal: 0.1 }), paB: M("std", "paC", { rough: 0.5, metal: 0.1 }),
    towerM: M("std", "towerS", { rough: 0.5, metal: 0.6, env: 0.4 }), antM: M("std", "antC", { rough: 0.3, metal: 0.8, env: 0.6 }), lampOff: M("std", "seam", { rough: 0.4, metal: 0.1 }) });
  // 手機外殼（只包住電路）：背板＋金屬外框（標記 shell：frame-check 量主體時不算外殼）
  LAY("wPhone", [6.4, 1, PX0, -0.8]); layers[layers.length - 1].shell = true;
  P({ id: "wPhBack", layer: "wPhone", shape: "slab", size: [6.4, 11.4, 0.2], r: 0.8, pos: [PX0, 4.9, -0.9], mat: "back" });
  P({ id: "wPhRim", layer: "wPhone", shape: "ring", size: [6.4, 11.4, 0.5], r: 0.8, wall: 0.22, pos: [PX0, 4.9, -0.6], mat: "alu" });
  LAY("wBoard", [5, 2, PX0, 0]);
  BOX("wPcb", "wBoard", PX0 - 2.5, PX0 + 2.5, -0.2, 9.0, -0.6, -0.4, "pcb");
  const BLK = [["wMdm", 1.55, "mdmB"], ["wRf", 4.25, "rfB"], ["wPa", 6.95, "paB"]];
  for (const [id, y, mat] of BLK) { BOX(`${id}B`, "wBoard", PX0 - 1.6, PX0 + 1.6, y - 0.95, y + 0.95, -0.4, 0.45, mat); BOX(`${id}Chip`, "wBoard", PX0 - 0.55, PX0 + 0.55, y - 0.4, y + 0.4, 0.45, 0.55, "pkg");   // 方塊上的晶片（不再用大片屏蔽蓋擋住顏色）
    PA(`${id}Pin`, "wBoard", "box", [0.14, 0.14, 0.2], [-1.2, -0.4, 0.4, 1.2].flatMap((d) => [[PX0 + d, y - 1.02, 0.2], [PX0 + d, y + 1.02, 0.2]]), "padAu"); }
  // 數據機虛線框（12-11 審片：與 s3 一致——多數整合在主晶片內，此處獨立畫出，示意）
  { const x0 = PX0 - 1.85, x1 = PX0 + 1.85, y0 = 1.55 - 1.2, y1 = 1.55 + 1.2; let k = 0;
    for (let u = x0; u <= x1 + 1e-6; u += 0.46) { BOX(`wMdmDash${k++}`, "wBoard", u - 0.12, u + 0.12, y0 - 0.04, y0 + 0.04, 0.45, 0.5, "lampOffW"); BOX(`wMdmDash${k++}`, "wBoard", u - 0.12, u + 0.12, y1 - 0.04, y1 + 0.04, 0.45, 0.5, "lampOffW"); }
    for (let v = y0 + 0.46; v <= y1 - 0.2; v += 0.46) { BOX(`wMdmDash${k++}`, "wBoard", x0 - 0.04, x0 + 0.04, v - 0.12, v + 0.12, 0.45, 0.5, "lampOffW"); BOX(`wMdmDash${k++}`, "wBoard", x1 - 0.04, x1 + 0.04, v - 0.12, v + 0.12, 0.45, 0.5, "lampOffW"); } }
  // 走線（銅，方塊之間）＋往上的箭頭
  for (const [i, [y0, y1]] of [[2.5, 3.3], [5.2, 6.0], [7.9, 8.5]].entries()) {
    BOX(`wTr${i}`, "wBoard", PX0 - 0.75, PX0 - 0.45, y0, y1, -0.4, 0.3, "cu");
    P({ id: `wArr${i}`, layer: "wBoard", shape: "poly", pts: [[0, 0.32], [0.3, -0.05], [0.12, -0.05], [0.12, -0.32], [-0.12, -0.32], [-0.12, -0.05], [-0.3, -0.05]], size: [0.6, 0.64, 0.08], pos: [PX0 + 0.7, (y0 + y1) / 2, 0.3], mat: "icInk" });
  }
  // 天線：饋點＋直立輻射體＋頂端橫臂（示意）
  BOX("wAntFeed", "wBoard", PX0 - 0.3, PX0 + 0.3, 8.5, 8.8, -0.2, 0.3, "gold"); BOX("wAntRod", "wBoard", PX0 - 0.09, PX0 + 0.09, 8.8, 10.3, -0.1, 0.2, "antM"); BOX("wAntArm", "wBoard", PX0 - 1.2, PX0 + 1.2, 10.2, 10.4, -0.1, 0.2, "antM");
  // 基地台（縮 10%）：兩支塔腳、橫撐、斜撐、塔頂三面扇區天線、塔頂射頻單元、光纖／電源線、接收燈
  LAY("wTower", [4, 2, TX, 0]);
  for (const sx of [-1, 1]) BOX(`wLeg${sx}`, "wTower", TX + sx * 0.72 - 0.12, TX + sx * 0.72 + 0.12, 0, 9.0, -0.12, 0.12, "towerM");
  for (let k = 0; k < 6; k++) { const y = 0.9 + k * 1.44, w = 1.8 - k * 0.2; BOX(`wBr${k}`, "wTower", TX - w / 2, TX + w / 2, y, y + 0.13, -0.1, 0.1, "towerM");
    P({ id: `wX${k}`, layer: "wTower", shape: "box", size: [0.07, 1.6, 0.07], rot: [0, 0, k % 2 ? 32 : -32], pos: [TX, y + 0.72, 0], mat: "towerM" }); }
  for (const [i, dx] of [-0.8, 0, 0.8].entries()) BOX(`wSect${i}`, "wTower", TX + dx - 0.22, TX + dx + 0.22, 9.0, 10.6, -0.15 + (i === 1 ? 0.22 : 0), 0.15 + (i === 1 ? 0.22 : 0), "paperW");
  BOX("wRrh", "wTower", TX - 0.4, TX + 0.4, 8.1, 8.8, 0.2, 0.55, "icInk");
  BOX("wFiber", "wTower", TX + 0.5, TX + 0.59, 0, 8.1, 0.3, 0.39, "cof");
  SPH("wLamp", "wTower", 0.32, TX, 11.05, 0.2, "lampOff");
  // 通話、上網小圖示（念到才亮）：放在手機與塔之間下方
  const IY = 1.4; LAY("wIcCall", [2, 1, WX + 0.6, 0]); LAY("wIcNet", [2, 1, WX + 0.6, 0]);
  P({ id: "wCallMid", layer: "wIcCall", shape: "box", size: [0.4, 1.6, 0.3], rot: [0, 0, -35], pos: [WX + 0.6, IY + 2.6, 0.5], mat: "mdmB" });
  for (const d of [-1, 1]) P({ id: `wCallEnd${d}`, layer: "wIcCall", shape: "box", size: [0.8, 0.45, 0.35], rot: [0, 0, -35], pos: [R2(WX + 0.6 + d * 0.46), R2(IY + 2.6 + d * 0.66), 0.5], mat: "mdmB" });
  SPH("wNetG", "wIcNet", 0.8, WX + 0.6, IY, 0.5, "rfB");
  P({ id: "wNetEq", layer: "wIcNet", shape: "tube", size: [0.83, 0.75, 0.1], rot: [90, 0, 0], pos: [WX + 0.6, IY, 0.5], mat: "paperW" });
  P({ id: "wNetMer", layer: "wIcNet", shape: "tube", size: [0.83, 0.75, 0.1], rot: [0, 90, 0], pos: [WX + 0.6, IY, 0.5], mat: "paperW" });
  for (const L of ["wIcCall", "wIcNet"]) { const qs = parts.filter((q) => q.layer === L), cx = qs.reduce((a, q) => a + q.pos[0], 0) / qs.length, cyy = qs.reduce((a, q) => a + q.pos[1], 0) / qs.length;
    for (const q of qs) { q.pos = [R2(cx + (q.pos[0] - cx) * 1.3), R2(cyy + (q.pos[1] - cyy) * 1.3), q.pos[2]]; q.size = q.size.map((v) => R2(v * 1.3)); } }   // 聽筒、地球放大 30%
  // 動作
  const lit = (parts, color) => ({ type: "pulse", parts, color, glow: 0.45, freq: 1.2, halo: 0.5, steady: true });   // 亮起保留原色（不洗白）
  actions.wLitMdm = lit(["wMdmB"], "mdmC"); actions.wLitRf = lit(["wRfB"], "rfC"); actions.wLitPa = lit(["wPaB"], "paC"); actions.wLitAnt = lit(["wAntRod", "wAntArm"], "upC2");
  actions.wData = { type: "flow", layer: "wBoard", path: [[PX0 - 0.6, 1.2, 0.6], [PX0 - 0.6, 4.2, 0.6], [PX0 - 0.6, 7.0, 0.6], [PX0, 8.6, 0.6], [PX0, 10.0, 0.6]], n: 4, size: 0.42, shape: "dot", rate: 0.8, color: "upC2", track: false, rim: "#FFFFFF", rimScale: 1.35 };
  actions.wWave = { type: "wave", from: { layer: "wBoard", p: [PX0, 10.3, 0.6] }, dir: [0, 0, 1], reach: 0.1, count: 4, r0: 0.4, spread: 62, rate: 0.6, color: "upC2", width: 0.07, arcStart: -45, arc: 55 };   // 上傳：朝基地台方向的扇形波前（示意），最外圈剛好碰到塔；不進標題列、不出左右邊
  actions.wLampOn = { type: "pulse", parts: ["wLamp"], color: "lampG", glow: 1.2, freq: 2.0, halo: 1.2 };
  actions.wBack = { type: "wave", from: { layer: "wTower", p: [TX - 0.8, 9.8, 0.6] }, dir: [0, 0, 1], reach: 0.1, count: 3, r0: 0.4, spread: 60, rate: 0.5, color: "downC2", width: 0.07, arcStart: 175, arc: 60 };   // 下傳：只朝手機方向的扇形弧
  actions.wIcons = { type: "pulse", parts: ["wCallMid", "wCallEnd-1", "wCallEnd1"], color: "mdmC", glow: 0.7, freq: 1.0, halo: 0.6 };
  actions.wIconNet = { type: "pulse", parts: ["wNetG"], color: "rfC", glow: 0.7, freq: 1.0, halo: 0.6 };
  info.W = { X: WX, PX0, TX };
  Object.assign(anchors, { wMdm: A("wBoard", [PX0 - 1.6, 1.55, 0.45], -60, 0), wRf: A("wBoard", [PX0 - 1.6, 5.9, 0.45], -60, 0), wAnt: A("wBoard", [PX0 - 0.6, 10.3, 0.2], -60, 0), wTower: A("wTower", [TX, 9.8, 0.6], 0, 110) });
}

// ═════ 站 m：s8 手機主晶片展示（x 400）：手機主機板（示意）上方，主晶片抬起繞垂直軸左右慢擺展示；念到「設計」時晶片表面浮現電路佈局線條（示意）；念到「手機主晶片」時降回主機板的焊墊位置、閃一下 ═════
// 不照任何真實 die shot：佈局線條＝四個功能分區外框＋格狀繞線（示意）
{
  const MX = 400, CZ = 0.6, LIFT = 2.6, CW = 3.2, MW = 2.7, Y0 = 0, YS = 0.16, YT = 0.5;
  Object.assign(palette, { layC: "#7FE3F5", layG: "#F2C14E", layR: "#F08A8A", layB: "#8FB6FF", layN: "#B6E39A" });
  Object.assign(materials, { layM: glowM("layC", 0.95, 0.8), layGM: glowM("layG", 0.95, 0.8), layRM: glowM("layR", 0.95, 0.8), layBM: glowM("layB", 0.95, 0.8), layNM: glowM("layN", 0.95, 0.8) });
  // 主機板：電路板＋焊墊陣列（主晶片位置）＋絲印框＋周邊小晶片（電源管理、記憶體、射頻示意）＋被動元件＋走線
  LAY("mBoard", [6, 6.8, MX, 0.2]);
  BOX("mPcb", "mBoard", MX - 3.0, MX + 3.0, -0.3, 0, -3.2, 3.6, "pcb");
  PA("mPad", "mBoard", "cyl", [0.09, 0.02], Array.from({ length: 64 }, (_, i) => [MX - 1.26 + (i % 8) * 0.36, 0.01, CZ - 1.26 + Math.floor(i / 8) * 0.36]), "padAu", { rot: V });
  RINGF("mSilk", "mBoard", MX, CZ, CW + 0.3, CW + 0.3, 0, 0.02, 0.05, 0.06, "paperW");
  PKG("mPmic", "mBoard", MX - 2.25, -2.3, 0.9, 0.9, 0, 0.3);
  PKG("mUfs", "mBoard", MX + 2.3, -2.3, 1.0, 0.9, 0, 0.32);
  PKG("mRfic", "mBoard", MX + 2.3, 2.8, 0.9, 0.9, 0, 0.3);
  PA("mCap", "mBoard", "box", [0.22, 0.14, 0.12], [[MX - 2.2, 0.07, -0.6], [MX - 2.2, 0.07, 0.0], [MX - 2.2, 0.07, 0.6], [MX - 2.2, 0.07, 1.2], [MX + 2.2, 0.07, 0.2], [MX + 2.2, 0.07, 0.8], [MX - 2.5, 0.07, 2.7], [MX - 2.1, 0.07, 2.7]], "capB");
  for (const [i, [x0, x1, z0, z1]] of [[MX - 1.8, MX - 1.4, -2.35, -2.25], [MX + 1.4, MX + 1.8, -2.35, -2.25], [MX + 1.4, MX + 1.85, 2.75, 2.85], [MX - 0.05, MX + 0.05, -3.0, -1.1]].entries()) BOX(`mTr${i}`, "mBoard", x0, x1, 0, 0.015, z0, z1, "cu");
  // 主晶片（抬起的那顆）：基板＋模封＋一號腳點；底下一排錫球
  LAY("mChip", [CW, CW, MX, CZ]);
  BOX("mChipSub", "mChip", MX - CW / 2, MX + CW / 2, Y0 + 0.06, Y0 + YS, CZ - CW / 2, CZ + CW / 2, "sub");
  BOX("mChipTop", "mChip", MX - MW / 2, MX + MW / 2, YS, YT, CZ - MW / 2, CZ + MW / 2, "pkg");
  P({ id: "mChipPin1", layer: "mChip", shape: "cyl", size: [0.12, 0.01], rot: V, pos: [R2(MX - MW / 2 + 0.25), R2(YT + 0.006), R2(CZ + MW / 2 - 0.25)], mat: "seam" });
  // 底下錫球（一顆一個零件：轉動與位移是照零件原點算，不能用 at 複製）
  for (let i = 0; i < 64; i++) SPH(`mBall${i}`, "mChip", 0.08, R2(MX - 1.26 + (i % 8) * 0.36), 0.05, R2(CZ - 1.26 + Math.floor(i / 8) * 0.36), "solder");
  // 佈局線條（念到「設計」才浮現）：四個分區外框（大核、圖形、AI、數據機；示意配置）＋格狀繞線
  LAY("mLay", [MW, MW, MX, CZ]);
  const LY0 = YT + 0.005, LY1 = YT + 0.035, h = MW / 2 - 0.12;
  for (const [id, cx, cz, w, d, mat] of [["mZoneA", -0.62, -0.62, 1.1, 1.1, "layRM"], ["mZoneB", 0.62, -0.62, 1.1, 1.1, "layBM"], ["mZoneC", -0.62, 0.62, 1.1, 1.1, "layNM"], ["mZoneD", 0.62, 0.62, 1.1, 1.1, "layGM"]])
    RINGF(id, "mLay", MX + cx, CZ + cz, w, d, LY0, LY1, 0.04, 0.06, mat);
  const g = [-1.0, -0.62, -0.24, 0.24, 0.62, 1.0];
  g.forEach((z, i) => BOX(`mWireX${i}`, "mLay", MX - h, MX + h, LY0, LY0 + 0.02, CZ + z - 0.015, CZ + z + 0.015, "layM"));
  g.forEach((x, i) => BOX(`mWireZ${i}`, "mLay", MX + x - 0.015, MX + x + 0.015, LY0, LY0 + 0.02, CZ - h, CZ + h, "layM"));
  [[-0.8, -0.8], [-0.43, -0.8], [-0.8, -0.43], [0.43, -0.8], [0.8, -0.43], [-0.8, 0.43], [-0.43, 0.8], [0.43, 0.43], [0.8, 0.8], [0.8, 0.43]].forEach(([x, z], i) => BOX(`mCell${i}`, "mLay", MX + x - 0.07, MX + x + 0.07, LY0, LY1, CZ + z - 0.07, CZ + z + 0.07, "layM"));
  // 抬起：在模型裡就放在主機板上方 LIFT（genscript 念到「手機主晶片」時用 shift 往下降 LIFT，回到焊墊位置）
  for (const q of parts) if (q.layer === "mChip" || q.layer === "mLay") { q.pos = [q.pos[0], R2(q.pos[1] + LIFT), q.pos[2]]; if (q.at) q.at = q.at.map((p) => [p[0], R2(p[1] + LIFT), p[2]]); }
  // 降回後閃一下：焊墊外圈發光框
  LAY("mHalo", [CW + 0.8, CW + 0.8, MX, CZ]);
  RINGF("mHaloS", "mHalo", MX, CZ, CW + 0.6, CW + 0.6, 0.02, 0.2, 0.25, 0.18, "socGlow");
  const spinParts = parts.filter((q) => q.layer === "mChip" || q.layer === "mLay").map((q) => q.id);
  actions.mSpin = { type: "rotate", parts: spinParts, axis: [0, 1, 0], pivot: [MX, LIFT + 0.3, CZ], swing: 15, freq: 0.35 };   // 繞垂直軸左右慢擺 ±15°（G 審查建議：傾角 ≤15°，不壓到旁邊零件）；run 結束時跟著 ramp 回到 0°，降回時方正
  actions.mFlash = { type: "pulse", parts: ["mChipTop"], color: "flashC", glow: 1.1, steady: true, halo: 1.0 };
  info.M = { X: MX, CZ, LIFT };
  Object.assign(anchors, { mChip: A("mChip", [MX - MW / 2, LIFT + YT, CZ], -60, -60) });
}

// ═════ 輸出 ═════
const model = {
  name: "示意 T-1 手機晶片：手機整機（螢幕模組、中框、電池與主機板並排、相機模組、石墨片與無線充電線圈、背蓋）；主機板上 SoC＋上疊 LPDDR、PMIC、射頻收發器與前端、UFS、屏蔽罩、天線饋點",
  unit: "示意", size: { w: 40, h: 24, r: 0.6, t: 30 }, palette, materials, partNames: {},
  layers, parts, anchors, actions,
  pose: { yaw0: 0, yawIso: 0, drift: 0 }, camera: { stand: { d: 30, elev: 48, y: 0.6 } },
  fx: { dpr: 1, srcPx: 30, shadows: 0, fog: false, dust: false, vaporSprites: false, shimmer: false },
  info: JSON.parse(JSON.stringify(info), (k, v) => (typeof v === "number" ? R2(v) : v)),
};
fs.writeFileSync(path.join(HERE, "model.json"), JSON.stringify(model, null, 1) + "\n");
const notes = [
  "# tech-type-mobile model 速查（gen-model.mjs 產生，勿手改）", "",
  `零件 ${parts.length}、層 ${layers.length}、動作 ${Object.keys(actions).length}、錨點 ${Object.keys(anchors).length}。`, "",
  "## a｜手機整機（x 0）",
  `- layers：${layers.map((l) => l.id).filter((id) => /^a[A-Z]/.test(id)).join("、")}`,
  `- actions：${Object.keys(actions).filter((id) => id.startsWith("a")).join("、")}`,
  `- anchors：${Object.keys(anchors).filter((id) => id.startsWith("a")).join("、")}`,
  `- 爆炸順序（Y 軸由上到下）：${info.A.EXPLODE_ORDER.join(" → ")}；電池與主機板同層並排（各自往 Y 拉開，不疊）`, "",
];
fs.writeFileSync(path.join(HERE, "model-notes.md"), notes.join("\n") + "\n");
console.log(`model.json：${parts.length} 個零件、${layers.length} 層、${Object.keys(actions).length} 個動作、${Object.keys(anchors).length} 個錨點`);
