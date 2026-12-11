// 段 E＋F（s6–s10＋片尾卡）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：g＝s6 晶粒分區（x 1000）｜h＝s7 類比（x 1100）｜i＝s8 公司（x 1200）｜j＝s9 洗衣機（x 1300）｜k＝s10 控制板＋片尾卡（x 1400）
//   備用 r（x 1500）、s（x 1600）、t（x 1700）（目前沒用）
// 新材質一律 ef 開頭；不覆蓋既有材質／色票。
import { R2, palette, materials, M, glowM, actions, anchors, info, P, LAY, V, BOX, ZC, SPH, A, PA, PIPE, OLBOX, FLOOR, plen, YAWST } from "../lib/kit.mjs";

export const SEG = "ef";
export const PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"];
export const NAMES = { g: "s6 處理器晶粒分區＋晶片內電源開關", h: "s7 類比晶片＋設計稿疊層", i: "s8 主機板上的電源管理晶片（立錡公司卡）", j: "s9 洗衣機剖面（電已到、全部待命）", k: "s10 控制板：電源晶片＋微控制器（下一集）" };

Object.assign(palette, { efBigC: "#2F6FD6", efGpuC: "#7E5BD6", efLitC: "#1FA39A", efIspC: "#E8862B", efModC: "#3FA34F", efTileC: "#1B2233", efDimC: "#0B0F18", efSwC: "#E6EBF2",
  efWaveC: "#2FD0C0", efL1C: "#3FBF71", efL2C: "#E5484D", efL3C: "#3D8BFF", efL4C: "#F2B632", efWashC: "#F4F6F8", efDrumC: "#B9C3D0", efBrassC: "#C9A24A", efMcuC: "#262B36" });
const blk = (c) => M("std", c, { rough: 0.45, metal: 0.1, env: 0.4, emissive: c, ei: 0.12 });
const lay = (c) => M("phys", c, { rough: 0.3, metal: 0, opacity: 0.72, env: 0.4, emissive: c, ei: 0.25 });
Object.assign(materials, {
  efBig: blk("efBigC"), efGpu: blk("efGpuC"), efLit: blk("efLitC"), efIsp: blk("efIspC"), efMod: blk("efModC"),
  efTile: M("std", "efTileC", { rough: 0.5, metal: 0.2, env: 0.3 }), efDim: M("std", "efDimC", { rough: 0.9, metal: 0, opacity: 0.78 }), efSw: M("std", "efSwC", { rough: 0.25, metal: 0.85, env: 0.8 }),
  efL1: lay("efL1C"), efL2: lay("efL2C"), efL3: lay("efL3C"), efL4: lay("efL4C"),
  efWash: M("std", "efWashC", { rough: 0.35, metal: 0.05, env: 0.4 }), efWashCut: M("phys", "efWashC", { rough: 0.2, metal: 0, clearcoat: 0.6, opacity: 0.3, env: 0.6 }),
  efDrum: M("std", "efDrumC", { rough: 0.3, metal: 0.85, env: 0.7, tex: "brushed", texScale: 2 }), efBrass: M("std", "efBrassC", { rough: 0.3, metal: 0.85, env: 0.7 }),
  efMcu: M("std", "efMcuC", { rough: 0.4, metal: 0.3, env: 0.4 }),
});
// 電流小點（黃點＋深色外圈＋短拖尾）；sp＝每秒走幾單位
const CUR = (id, L, pts, o = {}) => { const c = o.color ?? "powC"; actions[id] = { type: "flow", layer: L, path: pts.map((p) => p.map(R2)), n: o.n ?? 6, size: o.size ?? 0.17, shape: "dot", rate: R2((o.sp ?? 3.2) / plen(pts)), color: c, rim: "#1D2433", rimScale: 1.45, rimO: 0.55, trail: 2, trailGap: 0.025, trailColor: c, track: false }; };
// 板上銅走線（沿電流點路徑的水平段鋪一條細金線，點就不會像飄在板上）
const TRACE = (id, L, pts, w = 0.16) => pts.slice(1).forEach((b, i) => { const q = pts[i]; if (Math.abs(q[1] - b[1]) > 1e-6) return;
  BOX(`${id}${i}`, L, Math.min(q[0], b[0]) - w / 2, Math.max(q[0], b[0]) + w / 2, 0.0, 0.035, Math.min(q[2], b[2]) - w / 2, Math.max(q[2], b[2]) + w / 2, "padAu"); });
const TILES = (id, L, x0, x1, z0, z1, y, nx, nz, mat = "efTile", gap = 0.18) => {
  const w = (x1 - x0) / nx, d = (z1 - z0) / nz;
  PA(id, L, "box", [w - gap, 0.05, d - gap], Array.from({ length: nx * nz }, (_, i) => [x0 + w * ((i % nx) + 0.5), y + 0.025, z0 + d * (Math.floor(i / nx) + 0.5)]), mat);
};

// ═════ g：s6 處理器晶粒分區（x 1000）═════
// 主機板（綠）左側電源管理晶片：送一條電源軌、聽處理器指示（細青線上的訊號點）；右側處理器封裝＋晶粒。晶粒分 5 區：
//   後排 大核心（藍）、繪圖（紫）；前排 小核心（青）、相機影像（橘）、數據機（綠）。中間走道＝晶粒內電源軌（金），每區一個「晶片內電源開關」（刀閘：兩個接點＋一片刀片）。
//   開關閉合＝電流點經刀片流進該區；閒置區（相機影像、數據機）在 off 時刀片往上掀開（斷開、轉紅），電流點同一拍停掉、區塊蓋暗。（研究檔：區塊斷電由處理器晶粒內的電源開關完成，不畫成電源管理晶片直接切）
const GX = 1000, GY = 0.55, GBT = GY + 0.25;   // 晶粒頂面、區塊頂面
export const GB = [ // [名, x0, x1, z0, z1, 材質, 後排?]
  ["Big", 995.9, 1000.5, -4.6, -1.35, "efBig", true], ["Gpu", 1001.0, 1005.6, -4.6, -1.35, "efGpu", true],
  ["Lit", 995.9, 998.8, 1.35, 4.6, "efLit", false], ["Isp", 999.3, 1002.2, 1.35, 4.6, "efIsp", false], ["Mod", 1002.7, 1005.6, 1.35, 4.6, "efMod", false]];
const buildG = () => {
  FLOOR("g", GX);
  LAY("gBoard", [17.2, 13, 998.8, 0]);
  BOX("gPcb", "gBoard", 990.2, 1007.4, -0.3, 0, -6.4, 6.4, "pcbT");
  LAY("gPmic", [3, 3, 992.3, 0]);
  BOX("gPmB", "gPmic", 991.0, 993.6, 0, 0.5, -1.3, 1.3, "soc");
  PA("gPmPin", "gPmic", "box", [0.18, 0.08, 0.3], Array.from({ length: 6 }, (_, i) => [991.3 + i * 0.4, 0.04, 1.45]).concat(Array.from({ length: 6 }, (_, i) => [991.3 + i * 0.4, 0.04, -1.45])), "padAu");
  SPH("gPmDot", "gPmic", 0.12, 991.3, 0.52, 1.0, "seam");
  LAY("gDie", [12, 12, 1000.75, 0]);
  BOX("gSub", "gDie", 994.9, 1006.6, 0, 0.3, -5.7, 5.7, "sm");
  BOX("gSi", "gDie", 995.5, 1006.0, 0.3, GY, -5.0, 5.0, "die2");
  for (const [n, x0, x1, z0, z1, m] of GB) {
    BOX(`g${n}B`, "gDie", x0, x1, GY, GBT, z0, z1, m);
    TILES(`g${n}T`, "gDie", x0 + 0.35, x1 - 0.35, z0 + 0.35, z1 - 0.35, GBT, n === "Gpu" ? 4 : 2, n === "Gpu" ? 3 : 2);
  }
  BOX("gRailB", "gDie", 993.6, 995.5, 0.0, 0.07, -0.2, 0.2, "padAu");
  BOX("gRail", "gDie", 995.5, 1005.8, GY, GY + 0.07, -0.2, 0.2, "padAu");
  BOX("gSigA", "gDie", 993.6, 995.9, 0.0, 0.05, -1.05, -0.95, "cyanL");
  GB.forEach(([n, x0, x1, z0, z1, m, back]) => {
    const cx = R2((x0 + x1) / 2), s = back ? -1 : 1, zh = 1.15 * s, zr = 0.42 * s, L = `gSw${n}`, zc = R2((z0 + z1) / 2);
    LAY(L, [1.2, 1.4, cx, R2(0.78 * s)]);
    PA(`${L}C`, L, "cyl", [0.22, 0.14], [[cx, GY + 0.07, zh], [cx, GY + 0.07, zr]], "padAu", { rot: V });
    BOX(`${L}F`, L, cx - 0.12, cx + 0.12, GY, GY + 0.06, Math.min(zh, s * 1.35), Math.max(zh, s * 1.35), "padAu");
    BOX(`${L}F2`, L, cx - 0.12, cx + 0.12, GY, GY + 0.06, Math.min(zr, s * 0.2), Math.max(zr, s * 0.2), "padAu");
    BOX(`${L}Bl`, L, cx - 0.24, cx + 0.24, GY + 0.14, GY + 0.3, Math.min(zh, zr) - 0.12, Math.max(zh, zr) + 0.12, "efSw");
    SPH(`${L}Hg`, L, 0.13, cx, GY + 0.21, zh, "steel");
    // 掀開：繞鉸鏈（x 軸）把尖端抬起 55°（後排尖端在 +z、前排在 −z，方向相反）
    actions[`g${n}Open`] = { type: "rotate", parts: [`${L}Bl`], axis: [1, 0, 0], pivot: [cx, GY + 0.21, zh], angle: back ? -65 : 65 };
    actions[`g${n}Red`] = { type: "pulse", parts: [`${L}Bl`], color: "lampR", glow: 1.0, freq: 0.02, halo: 0, steady: true };
    anchors[L] = A(L, [cx, GY + 0.3, R2((zh + zr) / 2)], 0, -60);
    CUR(`g${n}Cur`, "gDie", [[992.3, 0.6, 0], [993.68, 0.6, 0], [993.68, 0.13, 0], [994.95, 0.13, 0], [994.95, 0.42, 0], [995.45, 0.42, 0], [995.45, GY + 0.16, 0], [cx, GY + 0.16, 0], [cx, GY + 0.36, zr], [cx, GY + 0.36, zh], [cx, GBT + 0.16, R2(s * 1.6)], [cx, GBT + 0.16, zc]],
      { n: back ? 9 : 6, sp: back ? 4.6 : 2.4 });
    actions[`g${n}Hot`] = { type: "pulse", parts: [`g${n}B`], color: `${m}C`, glow: back ? 0.95 : 0.45, freq: back ? 2.2 : 0.02, halo: back ? 1.6 : 0, steady: !back };
  });
  for (const n of ["Isp", "Mod"]) {
    const [, x0, x1, z0, z1] = GB.find((b) => b[0] === n);
    OLBOX(`gOl${n}`, "gDie", [[x0, x1, GY, GBT + 0.06, z0, z1]], 0.1);
    LAY(`gDim${n}`, [R2(x1 - x0), R2(z1 - z0), R2((x0 + x1) / 2), R2((z0 + z1) / 2)]);
    BOX(`gDim${n}B`, `gDim${n}`, x0 - 0.02, x1 + 0.02, GBT + 0.06, GBT + 0.1, z0 - 0.02, z1 + 0.02, "efDim");
  }
  actions.gPmOn = { type: "pulse", parts: ["gPmB"], color: "glowAC", glow: 0.25, freq: 0.02, halo: 0, steady: true };
  actions.gSig = { type: "flow", layer: "gDie", path: [[996.2, 0.12, -1.0], [993.2, 0.12, -1.0]], n: 3, size: 0.15, shape: "dot", rate: 0.7, color: "sig2C", rim: "#1D2433", rimScale: 1.4, rimO: 0.5, track: false };
  anchors.gBig = A("gDie", [998.2, GBT + 0.06, -4.2], 0, -60);
  info.G = { X: 998.8, CY: 0.4 };
};

// ═════ h：s7 類比晶片（x 1100）═════
// 電源管理晶片（掀蓋看晶粒：大面積功率開關陣列＋控制區），後上方一條「連續變化」的電壓曲線（平滑、往右走）；exp 時設計稿（電路布局）4 層一層層疊上晶粒。
const HX0 = 1100;
const buildH = () => {
  FLOOR("h", HX0);
  LAY("hChip", [14, 9, HX0, 0]);
  BOX("hPcb", "hChip", HX0 - 7, HX0 + 7, -0.3, 0, -4.5, 4.5, "pcbT");
  BOX("hSub", "hChip", HX0 - 4.2, HX0 + 4.2, 0, 0.35, -3.2, 3.2, "sm");
  BOX("hDie", "hChip", HX0 - 3.4, HX0 + 3.4, 0.35, 0.6, -2.5, 2.5, "die2");
  PA("hPwr", "hChip", "box", [0.5, 0.06, 1.9], Array.from({ length: 6 }, (_, i) => [HX0 - 3.0 + i * 0.6, 0.63, -1.15]).concat(Array.from({ length: 6 }, (_, i) => [HX0 - 3.0 + i * 0.6, 0.63, 1.15])), "cuB");
  BOX("hCtl1", "hChip", HX0 + 0.6, HX0 + 2.2, 0.6, 0.68, -2.1, -0.4, "efTile");
  BOX("hCtl2", "hChip", HX0 + 2.5, HX0 + 3.1, 0.6, 0.68, -2.1, 0.2, "efTile");
  BOX("hCtl3", "hChip", HX0 + 0.6, HX0 + 3.1, 0.6, 0.68, 0.5, 2.1, "efTile");
  PA("hCap", "hChip", "box", [0.5, 0.35, 0.3], [[HX0 - 5.6, 0.17, -2.6], [HX0 - 5.6, 0.17, 2.6], [HX0 + 5.6, 0.17, -2.6], [HX0 + 5.6, 0.17, 2.6]], "ceram");
  LAY("hWave", [12, 0.6, HX0, -2.0]);
  BOX("hScr", "hWave", HX0 - 6.0, HX0 + 6.0, 2.5, 4.7, -2.35, -2.25, "panelD");   // 示波器式深色底板（曲線在板前）
  BOX("hAxis", "hWave", HX0 - 5.6, HX0 + 5.6, 3.55, 3.6, -2.0, -1.95, "steel2");
  actions.hCurve = { type: "trace", layer: "hWave", from: [HX0 - 5.6, 3.6, -2.0], to: [HX0 + 5.6, 3.6, -2.0], up: [0, 1, 0], amp: 0.8, cycles: 1.6, rate: 0.35, harmonics: [[1, 1], [2, 0.35]], radius: 0.09, color: "efWaveC", axisLine: false };
  anchors.hWave = A("hWave", [HX0 - 2.4, 3.62, -2.0], 0, -60);
  const LY = [2.2, 2.7, 3.2, 3.7], MT = ["efL1", "efL2", "efL3", "efL4"];
  LY.forEach((y, k) => {
    const L = `hLay${k}`;
    LAY(L, [7, 5, HX0, 0]);
    BOX(`${L}P`, L, HX0 - 3.4, HX0 + 3.4, y, y + 0.04, -2.5, 2.5, "pet");
    if (k % 2 === 0) PA(`${L}S`, L, "box", [6.2, 0.06, 0.22], Array.from({ length: 6 }, (_, i) => [HX0 + (k ? 0.2 : 0), y + 0.07, -2.0 + i * 0.8]), MT[k]);
    else PA(`${L}S`, L, "box", [0.22, 0.06, 4.4], Array.from({ length: 9 }, (_, i) => [HX0 - 3.0 + i * 0.75, y + 0.07, k === 3 ? 0.15 : 0]), MT[k]);
  });
  anchors.hLay3 = A("hLay3", [HX0 - 2.0, 3.78, -2.3], 0, -60);
  // 設計稿懸在晶粒上方：4 根細支撐標出「疊在這顆晶片上」
  LAY("hPost", [7, 5, HX0, 0]);
  PA("hPostP", "hPost", "cyl", [0.05, 3.1], [[HX0 - 3.3, 2.15, -2.4], [HX0 + 3.3, 2.15, -2.4], [HX0 - 3.3, 2.15, 2.4], [HX0 + 3.3, 2.15, 2.4]], "steel2", { rot: V });
  actions.hPwrOn = { type: "pulse", parts: ["hPwr"], color: "cuBrightC", glow: 0.5, freq: 1.0, halo: 0 };
  info.H = { X: HX0, CY: 1.5 };
};

// ═════ i：s8 主機板上的電源管理晶片（x 1200）═════
const IX = 1200;
const buildI = () => {
  FLOOR("i", IX);
  LAY("iBoard", [16, 10, IX, 0]);
  BOX("iPcb", "iBoard", IX - 8, IX + 8, -0.3, 0, -5, 5, "pcbT");
  BOX("iSoc", "iBoard", IX + 0.5, IX + 5.5, 0, 0.6, -3.2, 1.8, "soc");
  BOX("iMem", "iBoard", IX + 0.5, IX + 5.5, 0, 0.45, 2.4, 4.0, "dram");
  BOX("iCon", "iBoard", IX - 7.4, IX - 5.2, 0, 0.5, 1.5, 4.2, "dark");
  PA("iInd", "iBoard", "box", [0.8, 0.55, 0.8], [[IX - 4.8, 0.28, -3.8], [IX - 3.7, 0.28, -3.8], [IX - 2.6, 0.28, -3.8], [IX - 1.5, 0.28, -3.8]], "ind");
  PA("iCap", "iBoard", "box", [0.36, 0.3, 0.22], Array.from({ length: 6 }, (_, i) => [IX - 4.9 + i * 0.7, 0.15, 3.2]), "ceram");
  LAY("iPmic", [4, 4, IX - 3.2, -0.6]);
  BOX("iPmB", "iPmic", IX - 4.9, IX - 1.5, 0, 0.55, -2.3, 1.1, "soc");
  SPH("iPmDot", "iPmic", 0.13, IX - 4.6, 0.57, 0.8, "seam");
  OLBOX("iPmOl", "iPmic", [[IX - 4.9, IX - 1.5, 0, 0.55, -2.3, 1.1]], 0.1);
  actions.iPmOn = { type: "pulse", parts: ["iPmB"], color: "glowAC", glow: 0.3, freq: 0.9, halo: 1.0 };
  TRACE("iToSocT", "iBoard", [[IX - 1.5, 0.12, -0.6], [IX + 0.5, 0.12, -0.6]]); CUR("iToSoc", "iBoard", [[IX - 1.5, 0.12, -0.6], [IX + 0.5, 0.12, -0.6]], { n: 4, sp: 1.6 });
  TRACE("iToMemT", "iBoard", [[IX - 2.2, 0.12, 1.1], [IX - 2.2, 0.12, 3.2], [IX + 0.5, 0.12, 3.2]]); CUR("iToMem", "iBoard", [[IX - 2.2, 0.12, 1.1], [IX - 2.2, 0.12, 3.2], [IX + 0.5, 0.12, 3.2]], { n: 5, sp: 2.2, color: "sig2C" });
  TRACE("iToCamT", "iBoard", [[IX - 4.4, 0.12, 1.1], [IX - 4.4, 0.12, 2.8], [IX - 5.2, 0.12, 2.8]]); CUR("iToCam", "iBoard", [[IX - 4.4, 0.12, 1.1], [IX - 4.4, 0.12, 2.8], [IX - 5.2, 0.12, 2.8]], { n: 3, sp: 1.4, color: "airHC" });
  anchors.iPmic = A("iPmic", [IX - 3.2, 0.6, -2.0], 0, -60);
  info.I = { X: IX, CY: 0.2 };
};

// ═════ j：s9 洗衣機剖面（x 1300）═════
// 滾筒洗衣機：背板、左側板實心；正面、右側板、頂板半透明（看得到裡面）。內部：滾筒（水平軸）＋後方大皮帶輪、下方馬達＋皮帶、右上後方進水閥（兩個電磁閥＋進水管）、
//   頂部前方控制面板（電源燈＋旋鈕）、面板後方控制板（一顆還沒下指令的小晶片＝下一集）。電源線從背面下方接到控制板：電流點只流到控制板（電已到），
//   之後沒有任何指令 → 進水閥不開（沒有水流）、馬達與滾筒不轉（物理：沒有指令就不動）。
const JX = 1300, JW = 3.1, JH = 8.4, JD = 3.0, DY = 4.0, DR = 2.2;
const buildJ = () => {
  FLOOR("j", JX);
  LAY("jBody", [7, 7, JX, 0]);
  BOX("jPlinth", "jBody", JX - JW, JX + JW, 0, 0.45, -JD, JD, "dark");
  BOX("jBack", "jBody", JX - JW, JX + JW, 0.45, JH, -JD, -JD + 0.12, "efWash");
  BOX("jLeft", "jBody", JX - JW, JX - JW + 0.12, 0.45, JH, -JD, JD, "efWash");
  BOX("jRight", "jBody", JX + JW - 0.12, JX + JW, 0.45, JH, -JD, JD, "efWashCut");
  BOX("jTop", "jBody", JX - JW, JX + JW, JH - 0.12, JH, -JD, JD, "efWashCut");
  BOX("jFront", "jBody", JX - JW, JX + JW, 0.45, JH - 1.3, JD - 0.12, JD, "efWashCut");
  BOX("jPanel", "jBody", JX - JW, JX + JW, JH - 1.3, JH - 0.12, JD - 0.5, JD, "panel2");
  ZC("jKnob", "jBody", 0.42, JD, JD + 0.22, JX + 1.6, JH - 0.72, "steel2");
  BOX("jDrawer", "jBody", JX - 2.7, JX - 1.0, JH - 1.15, JH - 0.3, JD - 0.02, JD + 0.06, "panel");
  P({ id: "jDoorR", layer: "jBody", shape: "tube", size: [2.0, 1.65, 0.3], pos: [JX, DY, JD + 0.15], mat: "steel2" });
  ZC("jDoorG", "jBody", 1.66, JD + 0.04, JD + 0.2, JX, DY, "window");
  LAY("jDrum", [5, 5, JX, -0.3]);
  ZC("jDrumC", "jDrum", DR, -2.2, 1.9, JX, DY, "efDrum");
  P({ id: "jDrumRim", layer: "jDrum", shape: "tube", size: [DR + 0.08, DR - 0.35, 0.18], pos: [JX, DY, 1.95], mat: "steel" });
  ZC("jDrumIn", "jDrum", DR - 0.36, 1.86, 1.98, JX, DY, "dark");
  ZC("jPulley", "jDrum", 1.7, -2.7, -2.45, JX, DY, "steel");
  ZC("jAxle", "jDrum", 0.22, -2.45, -2.2, JX, DY, "steel2");
  LAY("jMotor", [2.4, 2.4, JX, -1.8]);
  ZC("jMotorC", "jMotor", 0.75, -2.4, -0.9, JX, 1.25, "motorB");
  ZC("jMotorP", "jMotor", 0.3, -2.75, -2.4, JX, 1.25, "steel");
  PA("jBelt", "jMotor", "box", [0.08, R2(DY - 1.25), 0.12], [[JX - 0.33, R2((DY + 1.25) / 2), -2.58], [JX + 0.33, R2((DY + 1.25) / 2), -2.58]], "rubber");
  LAY("jValve", [2, 2, JX + 2.0, -2.2]);
  BOX("jValveB", "jValve", JX + 1.4, JX + 2.6, JH - 2.1, JH - 1.4, -2.75, -1.95, "efBrass");
  PA("jSol", "jValve", "cyl", [0.26, 0.6], [[JX + 1.7, JH - 1.1, -2.35], [JX + 2.3, JH - 1.1, -2.35]], "motorR", { rot: V });
  PIPE("jHose", "jValve", [[JX + 1.4, JH - 1.75, -2.35], [JX - 1.8, JH - 1.75, -2.35], [JX - 1.8, JH - 1.75, 2.0]], 0.13, "pipeW", { jmat: "pipeW" });
  PIPE("jIn", "jValve", [[JX + 2.0, JH - 1.75, -2.75], [JX + 2.0, JH - 1.75, -3.6]], 0.15, "pipeW", { jmat: "pipeW" });
  OLBOX("jOlValve", "jValve", [[JX + 1.35, JX + 2.65, JH - 2.15, JH - 0.8, -2.8, -1.9]], 0.08);
  OLBOX("jOlMotor", "jMotor", [[JX - 0.8, JX + 0.8, 0.45, 2.05, -2.8, -0.85]], 0.08);
  LAY("jCtrl", [3, 1, JX + 0.3, JD - 0.8]);
  BOX("jCtrlB", "jCtrl", JX - 0.9, JX + 1.4, JH - 1.25, JH - 0.35, JD - 0.75, JD - 0.65, "pcbT");
  BOX("jMcu", "jCtrl", JX - 0.2, JX + 0.6, JH - 1.0, JH - 0.55, JD - 0.66, JD - 0.58, "efMcu");
  LAY("jLed", [0.6, 0.4, JX + 0.6, JD]);
  P({ id: "jLedL", layer: "jLed", shape: "cyl", size: [0.2, 0.08], pos: [JX + 0.6, JH - 0.72, JD + 0.04], mat: "lampOff" });
  actions.jLedOn = { type: "pulse", parts: ["jLedL"], color: "okC", glow: 1.4, freq: 0.02, halo: 1.0, steady: true };
  const CORD = [[JX - 2.4, 0.3, -3.8], [JX - 2.4, 0.3, -2.7], [JX - 2.4, JH - 0.8, -2.7], [JX - 2.4, JH - 0.8, JD - 0.7], [JX - 0.9, JH - 0.8, JD - 0.7]];
  LAY("jCord", [2, 7, JX - 2.4, 0]);
  PIPE("jCordP", "jCord", CORD, 0.1, "cable", { jmat: "cable" });
  CUR("jPow", "jCord", CORD, { n: 7, sp: 3.0 });
  anchors.jLed = A("jLed", [JX + 0.6, JH - 0.6, JD + 0.05], 0, -60);
  anchors.jValve = A("jValve", [JX + 2.0, JH - 0.8, -2.35], 0, -60);
  // 整站繞中心轉 −35°：右側板（半透明）朝鏡頭，看得到後下方的馬達與皮帶、右上後方的進水閥
  YAWST("j", [JX, 0, 0], -35, /^jDesk$/);
  info.J = { X: JX, CY: 4.2 };
};

// ═════ k：s10 控制板（x 1400）：電源晶片已分好電 → 微控制器（還沒下指令）＝下一集 ═════
const KX = 1400;
const buildK = () => {
  FLOOR("k", KX);
  LAY("kBoard", [16, 10, KX, 0]);
  BOX("kPcb", "kBoard", KX - 8, KX + 8, -0.3, 0, -5, 5, "pcbT");
  PA("kRelay", "kBoard", "box", [1.6, 1.2, 1.2], [[KX + 5.8, 0.6, -3.2], [KX + 5.8, 0.6, -1.4]], "motorB");
  BOX("kTerm", "kBoard", KX + 4.4, KX + 7.6, 0, 0.8, 1.6, 4.0, "panel2");
  PA("kCap", "kBoard", "cyl", [0.55, 1.2], [[KX - 6.2, 0.6, 2.6], [KX - 4.8, 0.6, 2.6]], "cap", { rot: V });
  LAY("kPmic", [4, 4, KX - 4.6, -2.2]);
  BOX("kPmB", "kPmic", KX - 6.3, KX - 2.9, 0, 0.55, -3.8, -0.6, "soc");
  SPH("kPmDot", "kPmic", 0.13, KX - 6.0, 0.57, -0.9, "seam");
  actions.kPmOn = { type: "pulse", parts: ["kPmB"], color: "glowAC", glow: 0.25, freq: 0.9, halo: 0.8 };
  LAY("kMcu", [4, 4, KX + 1.0, 0.2]);
  BOX("kMcuB", "kMcu", KX - 0.7, KX + 2.7, 0, 0.5, -1.5, 1.9, "efMcu");
  PA("kMcuPin", "kMcu", "box", [0.16, 0.08, 0.34], Array.from({ length: 8 }, (_, i) => [KX - 0.45 + i * 0.42, 0.04, 2.05]).concat(Array.from({ length: 8 }, (_, i) => [KX - 0.45 + i * 0.42, 0.04, -1.65])), "padAu");
  SPH("kMcuDot", "kMcu", 0.13, KX - 0.4, 0.52, 1.6, "seam");
  OLBOX("kMcuOl", "kMcu", [[KX - 0.7, KX + 2.7, 0, 0.5, -1.5, 1.9]], 0.1);
  actions.kMcuQ = { type: "pulse", parts: ["kMcuB"], color: "sig2C", glow: 0.45, freq: 1.2, halo: 1.2 };
  TRACE("kToMcuT", "kBoard", [[KX - 2.9, 0.12, -2.2], [KX - 1.8, 0.12, -2.2], [KX - 1.8, 0.12, 0.2], [KX - 0.7, 0.12, 0.2]]); CUR("kToMcu", "kBoard", [[KX - 2.9, 0.12, -2.2], [KX - 1.8, 0.12, -2.2], [KX - 1.8, 0.12, 0.2], [KX - 0.7, 0.12, 0.2]], { n: 5, sp: 2.2 });
  TRACE("kToRlyT", "kBoard", [[KX - 4.6, 0.12, -3.8], [KX - 4.6, 0.12, -4.4], [KX + 5.0, 0.12, -4.4], [KX + 5.0, 0.12, -3.8]]); CUR("kToRly", "kBoard", [[KX - 4.6, 0.12, -3.8], [KX - 4.6, 0.12, -4.4], [KX + 5.0, 0.12, -4.4], [KX + 5.0, 0.12, -3.8]], { n: 8, sp: 3.0 });
  anchors.kPmic = A("kPmic", [KX - 4.6, 0.6, -3.4], 0, -60);
  anchors.kMcu = A("kMcu", [KX + 1.0, 0.55, -1.2], 0, -60);
  info.K = { X: KX, CY: 0.2 };
};

export function build() { buildG(); buildH(); buildI(); buildJ(); buildK(); }
