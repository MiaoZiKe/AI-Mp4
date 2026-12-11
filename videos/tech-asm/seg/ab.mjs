// 段 A＋B（s1–s4）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴（層 id＝前綴小寫字母＋大寫開頭）：
//   a＝單片 ALD 反應腔機台（x 0；s1 鉤子：剖開的反應腔正在噴 A 氣體｜s2 機台外觀＋正面 ASM 銘板｜s4 爆炸四組→組回→A 氣體噴下，停到 s5:stick-2）
//   b＝深溝剖面（x 100；s3 一般鍍膜「口厚底薄」vs 原子層「處處一樣厚」，逐步長厚）｜備用 c（x 200）、n（x 300）、o（x 400）
// 型式示意，非特定機型、非實物比例（physics-spec 第 1 節）；單位 1＝10 cm，晶圓直徑 3。座標：X 右、Y 上、Z 朝鏡頭；站 a 最後整站繞 y 轉 YAW 成 3/4 視角。
// 模組與細節照 visual-spec.md 第一節（每件 ≥4 項）；爆炸四組照第二節：①上蓋與噴淋頭（＋射頻往 +X）②反應空間與晶座（−Y）③氣體源與快速閥（−X）④抽氣與真空（後下）。
// 新材質一律 ab 開頭；gen-model.mjs 會擋「覆蓋既有材質／色票」。
import { R2, D2R, pol, palette, materials, M, anchors, actions, info, P, LAY, BOX, VC, VT, ZC, SPH, PA, PIPEA, CLAMPS, FLOOR, YAWST, plen, A, V } from "../lib/kit.mjs";

export const SEG = "ab";
export const PREFIX = ["a", "b", "c", "n", "o"];
export const NAMES = { a: "單片 ALD 反應腔機台（s1、s2、s4）", b: "深溝剖面（s3）" };

// ── 本段材質（ab 開頭）──
function abMaterials() {
  Object.assign(palette, {
    abAluC: "#B9C2CF", abAluDC: "#8F99A8", abSsC: "#A7B0BC", abCabC: "#E3E7EC", abCabDC: "#59616E", abPlateC: "#2B3038",
    abSuscC: "#9AA3AE", abWaferC: "#5E6F8C", abHoleC: "#1C2027", abPumpC: "#1F3E7A", abJackC: "#D4572A", abTapeC: "#E08A3E",
    abLiqC: "#7FC8E8", abLinerC: "#DCE6EE", abN2C: "#D5DAE0", abCoaxC: "#15171B", abGasAC: "#FF8A1F", abGasAR: "#8A3A00",
    abPumpDotC: "#9FB4C8", abSubC: "#7C8696", abAld1C: "#1FA39A", abAld2C: "#43C2B5", abPvd1C: "#D98A2B", abPvd2C: "#F0AE55",
    abDepAC: "#F2A23A", abDepBC: "#22C3B4", abHotC: "#FF6A2A", abGrnC: "#3FE07A", abCerC: "#F7F6F1", abSweepC: "#5FE3FF",
  });
  Object.assign(materials, {
    abAlu: M("std", "abAluC", { rough: 0.32, metal: 0.75, env: 0.8 }), abAluD: M("std", "abAluDC", { rough: 0.4, metal: 0.7, env: 0.6 }),
    abSs: M("std", "abSsC", { rough: 0.28, metal: 0.85, env: 0.9 }),
    abCab: M("std", "abCabC", { rough: 0.55, metal: 0.1, env: 0.35 }), abCabD: M("std", "abCabDC", { rough: 0.5, metal: 0.2, env: 0.3 }),
    abPlate: M("std", "abPlateC", { rough: 0.45, metal: 0.3, env: 0.4 }),
    abSusc: M("phys", "abSuscC", { rough: 0.35, metal: 0.2, opacity: 0.62, env: 0.5 }),
    abWafer: M("std", "abWaferC", { rough: 0.12, metal: 0.8, env: 1.0 }), abHole: M("std", "abHoleC", { rough: 0.9, metal: 0 }),
    abPump: M("std", "abPumpC", { rough: 0.45, metal: 0.25, env: 0.4 }),
    abJack: M("std", "abJackC", { rough: 0.8, metal: 0 }), abTape: M("std", "abTapeC", { rough: 0.8, metal: 0 }),
    abLiq: M("phys", "abLiqC", { rough: 0.1, metal: 0, opacity: 0.75, env: 0.5 }),
    abLiner: M("phys", "abLinerC", { rough: 0.3, metal: 0, opacity: 0.22, env: 0.4 }),
    abN2: M("std", "abN2C", { rough: 0.35, metal: 0.3, env: 0.5 }), abCoax: M("std", "abCoaxC", { rough: 0.6, metal: 0.1 }),
    abHot: M("std", "abHotC", { emissive: "abHotC", ei: 0.55, rough: 0.6, metal: 0 }),
    abGrn: M("std", "abGrnC", { emissive: "abGrnC", ei: 0.35, rough: 0.5, metal: 0 }),
    abSub: M("std", "abSubC", { rough: 0.55, metal: 0.25, env: 0.35 }),
    abAld1: M("std", "abAld1C", { rough: 0.4, metal: 0.1, env: 0.3 }), abAld2: M("std", "abAld2C", { rough: 0.4, metal: 0.1, env: 0.3 }),
    abPvd1: M("std", "abPvd1C", { rough: 0.45, metal: 0.1, env: 0.3 }), abPvd2: M("std", "abPvd2C", { rough: 0.45, metal: 0.1, env: 0.3 }),
    abSweep: M("std", "abSweepC", { emissive: "abSweepC", ei: 0.9, opacity: 0.45, rough: 1, metal: 0 }),
    abCer: M("std", "abCerC", { rough: 0.35, metal: 0, env: 0.4 }),
    abSign: { kind: "unlit", color: "#FFFFFF", img: "tex/brand/sign-asm.png" },
    abFlag: { kind: "unlit", color: "#FFFFFF", img: "tex/brand/flag-NL.png" },
  });
}

// 沿 y 的一圈點（螺栓、孔）：半徑 r、n 顆、起始角 a0
const RINGY = (n, r, y, a0 = 0) => Array.from({ length: n }, (_, i) => { const [x, z] = pol(a0 + (i * 360) / n, r); return [x, y, z]; });
// 粒子流：v＝每秒走幾單位
const FLOW = (id, layer, pts, color, o = {}) => {
  const L = plen(pts);
  actions[id] = { type: "flow", layer, path: pts.map((p) => p.map(R2)), n: o.n ?? 6, size: o.size ?? 0.06, shape: "dot", rate: R2((o.v ?? 2.0) / L), color,
    rim: o.rim ?? "abGasAR", rimScale: 1.35, rimO: 0.35, trail: o.trail ?? 1, trailGap: 0.05, trailColor: color, track: false, phase: o.phase ?? 0, depth: true };   // r2：depth＝被實體擋住就看不到（不再畫在閘閥方箱上）
};
const HI = (id, ps, o = {}) => (actions[id] = { type: "pulse", parts: ps, color: o.color ?? "glowAC", glow: o.glow ?? 0.6, freq: 0.02, halo: 0, steady: true });

// ═════ 站 a：單片 ALD 反應腔機台（本地座標，最後 YAWST）═════
const AX = 0, YAW = -28;
const Y0 = 3.0;               // 機櫃頂＝腔體底
const SH = { y0: 5.5, y1: 5.75 }, SU = { y0: 4.45, y1: 4.85 }, WF = 4.88, LID = { y0: 6.2, y1: 7.0 };
const OPEN = [12, 112];        // 剖開的扇形（本地角度，YAW −28 後正對鏡頭）
function stationA() {
  FLOOR("a", AX);
  // ── 機櫃（不拆；爆炸期間淡出）：機櫃本體、前門板、通風格柵、銘板（ASM LOGO 原檔貼圖）、荷蘭國旗、型號小牌、緊急停止鈕、燈號塔、調整腳
  LAY("aCab", [8, 7, AX, 0]);
  BOX("aCabBody", "aCab", -3.6, 3.6, 0.15, Y0, -3.0, 3.0, "abCab");
  BOX("aCabSkirt", "aCab", -3.55, 3.55, 0.0, 0.18, -2.95, 2.95, "abCabD");
  PA("aCabFoot", "aCab", "cyl", [0.16, 0.12], [[-3.2, 0.06, -2.6], [3.2, 0.06, -2.6], [-3.2, 0.06, 2.6], [3.2, 0.06, 2.6]], "rubber", { rot: V });
  BOX("aCabDoor", "aCab", -3.4, 3.4, 0.35, 2.85, 3.0, 3.05, "abCab");
  PA("aCabSeam", "aCab", "box", [0.04, 2.5, 0.03], [[-0.02, 1.6, 3.06], [1.7, 1.6, 3.06]], "seam");
  PA("aCabVent", "aCab", "box", [1.3, 0.05, 0.03], [0.6, 0.75, 0.9, 1.05].map((y) => [2.6, y, 3.07]), "abCabD");
  BOX("aPlate", "aCab", -3.2, -0.5, 1.55, 2.7, 3.05, 3.1, "abPlate");
  P({ id: "aLogo", layer: "aCab", shape: "plane", size: [2.5, R2(2.5 / 2.3875)], pos: [-1.85, 2.125, 3.115], uv01: true, shadow: false, mat: "abSign" });
  P({ id: "aFlagNL", layer: "aCab", shape: "plane", size: [0.6, 0.4], pos: [-2.85, 1.3, 3.08], uv01: true, shadow: false, mat: "abFlag" });
  BOX("aModel", "aCab", -2.4, -0.9, 1.1, 1.45, 3.05, 3.09, "abCabD");
  ZC("aEstop", "aCab", 0.16, 3.04, 3.16, 2.9, 2.4, "estop");
  VC("aTowerP", "aCab", 0.05, Y0, Y0 + 0.9, "abSs", { x: 3.3, z: -2.6 });
  [["lampR", 0], ["lampY", 1], ["lampG", 2]].forEach(([m, i]) => VC(`aTower${i}`, "aCab", 0.13, Y0 + 0.9 + 0.24 * i, Y0 + 1.12 + 0.24 * i, m, { x: 3.3, z: -2.6 }));

  // ── 腔體下殼（不拆，定位用）：剖開的碗（背面 260° 立板）、底環（晶座軸穿過）、外壁加熱帶、觀察孔、壓力計接口、泵送環、陶瓷襯環（半透明）
  LAY("aShell", [6, 6, AX, 0]);
  VT("aShellBot", "aShell", 2.75, 1.85, Y0, Y0 + 0.2, "abAlu");
  for (let k = 0, a = OPEN[1]; a < OPEN[0] + 360 - 1; a += 10, k++) {
    const am = a + 5, [x, z] = pol(am, 2.65), [hx, hz] = pol(am, 2.78);
    P({ id: `aStave${k}`, layer: "aShell", shape: "box", size: [0.2, 3.0, 0.47], pos: [x, R2(Y0 + 1.7), z], yaw: R2(-am), mat: "abAlu" });
    P({ id: `aBand${k}`, layer: "aShell", shape: "box", size: [0.06, 0.16, 0.47], pos: [hx, 4.0, hz], yaw: R2(-am), mat: "abTape" });
    P({ id: `aBandU${k}`, layer: "aShell", shape: "box", size: [0.06, 0.16, 0.47], pos: [hx, 5.6, hz], yaw: R2(-am), mat: "abTape" });
  }
  for (const [i, a] of OPEN.entries()) { const [x, z] = pol(a, 2.65); P({ id: `aCut${i}`, layer: "aShell", shape: "box", size: [0.22, 3.0, 0.05], pos: [x, R2(Y0 + 1.7), z], yaw: R2(-a), mat: "steelCut" }); }
  { const [x, z] = pol(200, 2.84); P({ id: "aView", layer: "aShell", shape: "cyl", size: [0.32, 0.12], pos: [x, 4.6, z], yaw: R2(90 - 200), mat: "window" }); }
  { const [x, z] = pol(300, 2.86); P({ id: "aGauge", layer: "aShell", shape: "cyl", size: [0.12, 0.35], pos: [x, 5.1, z], yaw: R2(90 - 300), mat: "abSs" });
    const [x2, z2] = pol(300, 3.1); SPH("aGaugeDial", "aShell", 0.22, x2, 5.1, z2, "dial"); }
  VT("aPumpRing", "aShell", 2.45, 2.0, Y0 + 0.25, Y0 + 0.45, "abAluD");

  // ── 組②：反應空間與晶座（−Y）：晶座（半透明，看得到內嵌加熱器）、淺凹袋、三孔、支撐軸、波紋管、熱電偶、兩條供電線；晶圓（缺口）；升降銷三支＋升降環；閘閥＋傳送口（+X 微開）
  LAY("aSusc", [4, 4, AX, 0]);
  VC("aSuscP", "aSusc", 1.7, SU.y0, SU.y1, "abSusc");
  VC("aPocket", "aSusc", 1.53, SU.y1 - 0.01, SU.y1 + 0.005, "abAluD");
  PA("aLiftHole", "aSusc", "cyl", [0.06, 0.02], RINGY(3, 1.0, SU.y1 + 0.01, 90), "abHole", { rot: V });
  VT("aHeatO", "aSusc", 1.32, 1.22, 4.6, 4.68, "abHot"); VT("aHeatI", "aSusc", 0.82, 0.72, 4.6, 4.68, "abHot");
  PA("aHeatS", "aSusc", "box", [0.08, 0.08, 0.9], [[-0.35, 4.64, 0], [0.35, 4.64, 0]], "abHot");
  VC("aShaft", "aSusc", 0.35, 2.95, SU.y0, "abAluD");
  PA("aBellows", "aSusc", "tube", [0.46, 0.36, 0.05], [2.98, 3.06, 3.14, 3.22, 3.3, 3.38].map((y) => [0, y, 0]), "abSs", { rot: V });
  VC("aTc", "aSusc", 0.03, 2.8, 4.66, "needle", { x: 0.18, z: 0.12 });
  VC("aLeadP", "aSusc", 0.05, 2.75, 2.97, "lampR", { x: -0.15 }); VC("aLeadN", "aSusc", 0.05, 2.75, 2.97, "dark", { x: 0.15, z: -0.1 });
  LAY("aWafer", [3, 3, AX, 0]);
  VC("aWaferP", "aWafer", 1.5, SU.y1 + 0.005, WF, "abWafer");
  { const [x, z] = pol(270, 1.47); BOX("aNotch", "aWafer", x - 0.05, x + 0.05, SU.y1 + 0.004, WF + 0.002, z - 0.05, z + 0.05, "abHole"); }
  LAY("aPins", [3, 3, AX, 0]);
  PA("aPin", "aPins", "cyl", [0.035, 1.0], RINGY(3, 1.0, SU.y1 - 0.5, 90), "abCer", { rot: V });
  VT("aPinRing", "aPins", 1.12, 0.95, 3.6, 3.68, "abCer");
  LAY("aGv", [2, 4, AX + 3, 0]);
  BOX("aGvBody", "aGv", 2.7, 3.25, 4.45, 5.35, -1.85, 1.85, "abCabD");
  BOX("aGvSlit", "aGv", 3.24, 3.27, 4.75, 5.05, -1.6, 1.6, "abHole");
  BOX("aGvDoor", "aGv", 3.27, 3.37, 4.55, 5.25, -1.7, 1.7, "abSs");
  BOX("aGvXfer", "aGv", 3.37, 4.3, 4.5, 5.3, -1.4, 1.4, "abAluD");

  // ── 組①：上蓋與噴淋頭（+Y）：上蓋（12 螺栓、O 形環、中央進氣法蘭、加熱帶、把手）；噴淋頭（底面同心孔 300+、擴散氣室、阻流板、中央進氣管）；上電極（陶瓷絕緣環＋饋入端子）
  LAY("aLid", [6, 2, AX, 0]);
  VC("aLidP", "aLid", 2.75, LID.y0, LID.y1, "abAlu");
  PA("aBolt", "aLid", "cyl", [0.09, 0.14], RINGY(12, 2.5, LID.y1 + 0.07, 15), "abSs", { rot: V });
  VT("aOring", "aLid", 2.62, 2.5, LID.y0 - 0.04, LID.y0 + 0.02, "rubber");
  VC("aFlange", "aLid", 0.5, LID.y1, LID.y1 + 0.45, "abSs");
  VT("aLidBand", "aLid", 2.79, 2.75, 6.45, 6.72, "abTape");
  PA("aHandle", "aLid", "box", [0.5, 0.18, 0.18], [[-3.0, 6.6, 0], [3.0, 6.6, 0]], "abCabD");
  LAY("aShw", [4, 2, AX, 0]);
  VC("aShwP", "aShw", 1.8, SH.y0, SH.y1, "abSs");
  VC("aPlenum", "aShw", 1.5, SH.y1, SH.y1 + 0.3, "abAluD");
  VC("aBaffle", "aShw", 1.0, SH.y1 + 0.31, SH.y1 + 0.34, "abSs");
  VC("aInlet", "aShw", 0.15, SH.y1 + 0.34, 7.62, "abSs");
  const holes = [];
  for (let r = 0.2; r < 1.72; r += 0.15) { const n = Math.round((2 * Math.PI * r) / 0.17); for (const p of RINGY(n, r, SH.y0 - 0.006, r * 40)) holes.push(p); }
  PA("aHoles", "aShw", "cyl", [0.035, 0.012], holes, "abHole", { rot: V });
  VT("aElecRing", "aShw", 2.06, 1.81, SH.y0 - 0.06, SH.y1 + 0.1, "abCer");   // r2：上電極外圈白色陶瓷絕緣環
  VC("aFeed", "aShw", 0.08, SH.y1 + 0.08, SH.y1 + 0.55, "gold", { x: 1.25 });
  // 射頻組（併入 ①，往 +X）：射頻產生器（機櫃式方箱、前面板旋鈕、紅綠燈、輸出接頭）＋匹配箱（半透明：兩顆可變電容＋線圈）＋黑色同軸電纜
  LAY("aRf", [4, 3, AX + 4, 0]);
  BOX("aMatch", "aRf", 1.4, 2.4, LID.y1 + 0.05, LID.y1 + 0.85, -0.35, 0.35, "lidClear");
  VC("aVc1", "aRf", 0.13, LID.y1 + 0.2, LID.y1 + 0.55, "gold", { x: 1.65, z: 0.05 }); VC("aVc2", "aRf", 0.13, LID.y1 + 0.2, LID.y1 + 0.55, "gold", { x: 2.1, z: 0.05 });
  PA("aCoil", "aRf", "tube", [0.15, 0.1, 0.05], [0, 1, 2, 3].map((i) => [1.88, LID.y1 + 0.3 + 0.08 * i, -0.15]), "cu", { rot: V });
  PIPEA("aFeedW", "aRf", [[1.55, LID.y1 + 0.05, 0], [1.25, LID.y1 + 0.05, 0]], 0.05, "gold");
  BOX("aRfGen", "aRf", 4.4, 6.4, 1.2, 1.75, -0.5, 0.5, "abCabD");
  BOX("aRfFace", "aRf", 4.45, 6.35, 1.25, 1.7, 0.5, 0.53, "dark");
  PA("aRfKnob", "aRf", "cyl", [0.08, 0.06], [[4.8, 1.48, 0.56], [5.15, 1.48, 0.56]], "abSs");
  SPH("aRfLedR", "aRf", 0.05, 5.6, 1.55, 0.54, "lampR"); SPH("aRfLedG", "aRf", 0.05, 5.8, 1.55, 0.54, "lampG");
  BOX("aRfStand", "aRf", 4.6, 6.2, 0.0, 1.2, -0.4, 0.4, "abCabD");
  PIPEA("aCoax", "aRf", [[2.4, LID.y1 + 0.45, 0], [3.9, LID.y1 + 0.45, 0], [3.9, 1.45, 0], [4.4, 1.45, 0]], 0.08, "abCoax");

  // ── 組③：氣體源與快速閥（−X）：前驅物源瓶（加熱保溫套、瓶頂雙閥、液位窗）＋水氣源瓶；快速閥組（歧管、4 顆閥、黑色氣缸頭、綠色狀態燈）；保溫管路（橘色加熱帶）；氮氣瓶＋MFC（顯示窗）
  LAY("aSrc", [6, 4, AX - 5, 0]);
  const SX = -5.3, SZ = 0.7, BX2 = -5.3, BZ = -0.7;
  VC("aBottle", "aSrc", 0.5, 0.0, 2.0, "abSs", { x: SX, z: SZ });
  VT("aJacket", "aSrc", 0.57, 0.5, 0.2, 1.85, "abJack", { x: SX, z: SZ });
  PA("aJackRib", "aSrc", "tube", [0.59, 0.56, 0.04], [0.45, 0.75, 1.05, 1.35, 1.65].map((y) => [SX, y, SZ]), "abCabD", { rot: V });
  BOX("aLvlWin", "aSrc", SX - 0.12, SX + 0.12, 0.35, 1.7, SZ + 0.56, SZ + 0.6, "glassDark");
  BOX("aLvl", "aSrc", SX - 0.1, SX + 0.1, 0.38, 1.0, SZ + 0.6, SZ + 0.62, "abLiq");
  PA("aBotV", "aSrc", "box", [0.22, 0.25, 0.22], [[SX - 0.18, 2.12, SZ], [SX + 0.18, 2.12, SZ]], "abSs");
  PA("aBotVK", "aSrc", "cyl", [0.1, 0.08], [[SX - 0.18, 2.3, SZ], [SX + 0.18, 2.3, SZ]], "dark", { rot: V });
  VC("aBottleB", "aSrc", 0.38, 0.0, 1.6, "abSs", { x: BX2, z: BZ });
  PA("aBotVB", "aSrc", "box", [0.2, 0.22, 0.2], [[BX2, 1.71, BZ]], "abSs");
  VC("aN2", "aSrc", 0.4, 0.0, 2.6, "abN2", { x: -7.0, z: -1.4 });
  VC("aN2Cap", "aSrc", 0.2, 2.6, 2.85, "abCabD", { x: -7.0, z: -1.4 });
  BOX("aMfc", "aSrc", -5.0, -4.0, 5.3, 5.8, -1.4, -1.0, "alu");
  BOX("aMfcLcd", "aSrc", -4.75, -4.25, 5.45, 5.68, -1.0, -0.97, "screen");
  VC("aPost", "aSrc", 0.12, 0.0, 6.4, "abCabD", { x: -3.8, z: -1.0 });
  BOX("aMani", "aSrc", -4.4, -3.2, 6.4, 6.7, -0.85, 0.85, "abSs");
  const VZ = [-0.6, -0.2, 0.2, 0.6];
  PA("aVlv", "aSrc", "box", [0.4, 0.42, 0.34], VZ.map((z) => [-3.8, 6.91, z]), "abSs");
  PA("aVlvHead", "aSrc", "cyl", [0.15, 0.3], VZ.map((z) => [-3.8, 7.27, z]), "dark", { rot: V });
  VZ.forEach((z, i) => SPH(`aVlvLed${i}`, "aSrc", 0.06, -3.58, 6.98, z, "abGrn"));
  PIPEA("aLineA", "aSrc", [[SX, 2.4, SZ], [SX, 6.55, SZ], [-4.4, 6.55, SZ]], 0.07, "abSs");
  PIPEA("aLineB", "aSrc", [[BX2, 1.85, BZ], [BX2, 6.25, BZ], [-4.4, 6.25, BZ]], 0.07, "abSs");
  PIPEA("aLineN", "aSrc", [[-7.0, 2.85, -1.4], [-7.0, 5.55, -1.4], [-5.0, 5.55, -1.4]], 0.06, "abSs");
  PIPEA("aLineM", "aSrc", [[-4.0, 5.55, -1.2], [-3.55, 5.55, -1.2], [-3.55, 6.4, -1.2]], 0.06, "abSs");
  PIPEA("aLineO", "aSrc", [[-3.2, 6.55, 0], [-2.9, 6.55, 0], [-2.9, 7.78, 0], [0, 7.78, 0]], 0.08, "abSs");
  CLAMPS("aTapeA", "aSrc", [[SX, 2.4, SZ], [SX, 6.55, SZ]], 0.1, 0.35, "abTape");
  CLAMPS("aTapeO", "aSrc", [[-2.9, 7.78, 0], [-0.2, 7.78, 0]], 0.11, 0.35, "abTape");

  // ── 組④：抽氣與真空（後下）：抽氣口大口徑管（ISO 法蘭）→節流蝶閥（閥體＋斜開圓板＋致動器）→真空幫浦（深藍、散熱格柵、接線盒、排氣管）
  // r2：抽氣改在腔底（背面左後，避開晶座軸與閘閥）：腔底大口徑抽氣口（ISO 法蘭）→ 往下 → 節流蝶閥（閥體環＋斜開圓板＋致動器）→ 轉向後方 → 深藍乾式幫浦（機櫃後方，和 s5–s8 剖面一致：腔底抽氣）
  const PX = -1.7, PZ = -1.55, PY1 = 1.8, PZ2 = -4.35;
  LAY("aPort", [3, 4, AX - 2, -3]);
  VC("aIso", "aPort", 0.58, Y0 - 0.1, Y0, "abSs", { x: PX, z: PZ });
  VC("aPortP", "aPort", 0.4, 2.55, Y0 - 0.1, "abSs", { x: PX, z: PZ });
  VT("aThrot", "aPort", 0.6, 0.42, 2.1, 2.55, "abAluD", { x: PX, z: PZ });
  P({ id: "aThDisc", layer: "aPort", shape: "cyl", size: [0.4, 0.04], pos: [PX, 2.33, PZ], rot: [55, 0, 0], mat: "dark" });
  BOX("aThAct", "aPort", PX + 0.6, PX + 1.0, 2.15, 2.5, PZ - 0.2, PZ + 0.2, "dark");
  PIPEA("aPortD", "aPort", [[PX, 2.1, PZ], [PX, PY1, PZ], [PX, PY1, PZ2], [PX, 1.5, PZ2]], 0.4, "abSs");
  LAY("aPump", [4, 3, AX - 2, -5]);
  BOX("aPumpP", "aPump", PX - 1.25, PX + 1.25, 0.0, 1.5, PZ2 - 0.8, PZ2 + 0.8, "abPump");
  PA("aGrille", "aPump", "box", [0.04, 0.9, 0.12], [-0.6, -0.3, 0, 0.3, 0.6].map((dz) => [PX + 1.27, 0.75, PZ2 + dz]), "abCabD");
  BOX("aJbox", "aPump", PX - 1.1, PX - 0.5, 1.5, 1.85, PZ2 - 0.6, PZ2 - 0.1, "abCabD");
  ZC("aExh", "aPump", 0.15, PZ2 - 1.5, PZ2 - 0.8, PX + 0.8, 0.6, "abSs");

  // ── 反應空間（不拆，原位）：A 氣體（橙）細粒子層流：噴淋頭小孔向下 → 越靠中心越貼近晶圓（停滯點流）→ 沿晶圓徑向往外 → 過邊緣往下進泵送環
  LAY("aGap", [4, 1, AX, 0]);
  BOX("aGapAnc", "aGap", -0.01, 0.01, 5.1, 5.12, -0.01, 0.01, "abLiner");
  const gas = [];
  for (let k = 0; k < 16; k++) {
    const th = k * 22.5 + 5;
    [[0.3, 4.93], [0.85, 5.04], [1.35, 5.17]].forEach(([r0, yk], j) => {
      const P0 = pol(th, r0), P1 = pol(th, 1.72), P2 = pol(th, 2.22);
      const pts = [[P0[0], SH.y0 - 0.03, P0[1]], [P0[0], yk, P0[1]], [P1[0], yk - 0.03, P1[1]], [P2[0], yk - 0.35, P2[1]], [P2[0], Y0 + 0.5, P2[1]]];
      const id = `aGasA${k}x${j}`; FLOW(id, "aGap", pts, "abGasAC", { n: 7, v: 1.6, size: 0.032, trail: 2, phase: ((k * 7 + j * 3) % 10) / 10 }); gas.push(id);
    });
  }
  // 抽氣流（組④ 標名時）：泵送環 → 抽氣口 → 蝶閥 → 幫浦（灰藍細粒子）
  const pumpPts = [[PX * 1.2, Y0 + 0.4, PZ * 1.2], [PX, Y0 - 0.05, PZ], [PX, PY1, PZ], [PX, PY1, PZ2], [PX, 1.55, PZ2]];
  for (let j = 0; j < 3; j++) FLOW(`aPumpFlow${j}`, "aPort", pumpPts.map(([x, y, z]) => [x + (j - 1) * 0.15, y, z]), "abPumpDotC", { n: 6, v: 1.4, size: 0.05, phase: j / 3, rim: "dark" });

  // 高亮（每組一個 steady pulse）＋組內動態
  HI("aHi1", ["aLidP", "aShwP", "aPlenum", "aElecRing", "aFeed", "aMatch", "aRfGen", "aCoax0", "aCoax1", "aCoax2"], { glow: 0.5 });
  HI("aHi2", ["aSuscP", "aWaferP", "aPin", "aPinRing", "aGvBody", "aGvDoor"], { glow: 0.7 });
  HI("aHi3", ["aJacket", "aBottle", "aBottleB", "aMani", "aVlv", "aMfc", "aN2", "aPost"], { glow: 0.85 });
  HI("aHi4", ["aPortP", "aThrot", "aPumpP", "aPortD0", "aIso", "aJbox"], { glow: 0.35, color: "abPumpDotC" });   // r3：淡藍微亮，不蓋掉深藍幫浦本色
  // 組① 標名時噴淋頭朝鏡頭翻 65°，讓底面密布小孔看得到（識別特徵 1），組② 前翻回；支點＝噴淋頭中心（3D 支點，跟著爆炸位移）
  actions.aShwTilt = { type: "rotate", parts: ["aShwP", "aPlenum", "aBaffle", "aInlet", "aHoles", "aElecRing", "aFeed"], axis: [1, 0, 0], angle: -65, pivot: [0, 5.62, 0] };
  actions.aShwBack = { ...actions.aShwTilt, angle: 65 };   // r2：翻回用反向轉動疊上去（進場 ramp 平滑翻回，不跳格）
  actions.aHeatGlow = { type: "pulse", parts: ["aHeatO", "aHeatI", "aHeatS"], color: "abHotC", glow: 1.0, freq: 0.6, halo: 0 };
  actions.aVlvBlink = { type: "pulse", parts: ["aVlvLed0", "aVlvLed1", "aVlvLed2", "aVlvLed3"], color: "abGrnC", glow: 1.2, freq: 1.2, halo: 0 };
  actions.aRfBlink = { type: "pulse", parts: ["aRfLedG", "aVc1", "aVc2"], color: "glowAC", glow: 0.9, freq: 1.0, halo: 0 };

  // 錨點（YAWST 前給本地座標）
  anchors.aPlate = A("aCab", [-1.85, 2.7, 3.1], 0, -90);
  anchors.aChamber = A("aLid", [0, LID.y1 + 0.45, 0], 0, -90);
  anchors.aGapA = A("aGap", [0, 5.11, 0], 0, -90);

  // 爆炸向量（本地；YAWST 後轉成世界座標存 info.A.EXP）
  const EXP = {
    aLid: [0, 6.0, 0], aShw: [0, 3.6, 0], aRf: [3.2, 3.6, 0],
    aSusc: [0, -2.6, 3.8], aPins: [0, -1.85, 3.8], aWafer: [0, -1.3, 3.8], aGv: [1.1, 0, 0],
    aSrc: [-4.2, 0, 0],
    aPort: [-2.4, -0.3, 0.6], aPump: [-4.3, 0, 1.5],
  };
  YAWST("a", [AX, 0, 0], YAW, /^aDesk$/);
  // r2：轉場剖切面（世界座標，YAWST 之後建）：一片青色半透明平面從腔體前方掃到後方，接 s5 剖面圖
  LAY("aSweep", [8, 1, AX, 0]);
  BOX("aSweepP", "aSweep", -3.6, 3.6, 2.6, 8.2, 3.3, 3.36, "abSweep");
  const t = YAW * D2R, rv = (v) => [R2(v[0] * Math.cos(t) + v[2] * Math.sin(t)), v[1], R2(-v[0] * Math.sin(t) + v[2] * Math.cos(t))];
  info.A = { X: AX, CY: 4.2, YAW, GAS: gas, EXP: Object.fromEntries(Object.entries(EXP).map(([k, v]) => [k, rv(v)])) };
}

// ═════ 站 b：深溝剖面（s3）：左＝一般鍍膜（口厚底薄，4 步）｜右＝原子層（處處一樣厚，4 層）═════
// 每個試片：基板（寬 5、高 4、深 3）中間一條深溝（寬 1.2、深 3）；正面 z＝+1.5 是剖面。膜每一步一個層（bPv1–4、bAl1–4），genscript 依拍點一層層出現。
const BX = 100;
function trench(pre, cx) {
  LAY(`${pre}Sub`, [6, 4, cx, 0]);
  BOX(`${pre}SubL`, `${pre}Sub`, cx - 2.5, cx - 0.6, 0, 4, -1.5, 1.5, "abSub");
  BOX(`${pre}SubR`, `${pre}Sub`, cx + 0.6, cx + 2.5, 0, 4, -1.5, 1.5, "abSub");
  BOX(`${pre}SubB`, `${pre}Sub`, cx - 0.6, cx + 0.6, 0, 1, -1.5, 1.5, "abSub");
  BOX(`${pre}SubFoot`, `${pre}Sub`, cx - 2.7, cx + 2.7, -0.15, 0, -1.7, 1.7, "abCabD");
}
// 一層膜：頂（左右，含溝口外凸 ov）、側壁（上中下三段可不同厚）、底；o＝目前累積厚度（各區），d＝這一層增加的厚度
function film(L, cx, o, d, mat) {
  LAY(L, [6, 4, cx, 0]);
  const z0 = -1.5, z1 = 1.5, W = 0.6, top = 4, bot = 1, seg = [[3.0, 4.0, "u"], [2.0, 3.0, "m"], [1.0, 2.0, "l"]];
  BOX(`${L}TL`, L, cx - 2.5, cx - W + o.ov + d.ov, top + o.t, top + o.t + d.t, z0, z1, mat);
  BOX(`${L}TR`, L, cx + W - o.ov - d.ov, cx + 2.5, top + o.t, top + o.t + d.t, z0, z1, mat);
  for (const [y0, y1, k] of seg) {
    const a = o[k], b = d[k], yy0 = k === "l" ? bot + o.b : y0, yy1 = k === "u" ? top + o.t : y1;
    BOX(`${L}W${k}L`, L, cx - W + a, cx - W + a + b, yy0, yy1, z0, z1, mat);
    BOX(`${L}W${k}R`, L, cx + W - a - b, cx + W - a, yy0, yy1, z0, z1, mat);
  }
  BOX(`${L}B`, L, cx - W + o.l, cx + W - o.l, bot + o.b, bot + o.b + d.b, z0, z1, mat);
}
function stationB() {
  FLOOR("b", BX);
  const XL = BX - 3.4, XR = BX + 3.4;
  trench("bL", XL); trench("bR", XR);
  // 一般鍍膜：頂面每步 +0.13、溝口外凸 +0.07、側壁上／中／下 +0.05／0.025／0.01、底 +0.015；原子層：每層各處 +0.045
  const dP = { t: 0.13, ov: 0.07, u: 0.05, m: 0.025, l: 0.01, b: 0.015 }, dA = { t: 0.045, ov: 0.045, u: 0.045, m: 0.045, l: 0.045, b: 0.045 };
  const z = { t: 0, ov: 0, u: 0, m: 0, l: 0, b: 0 };
  let oP = { ...z }, oA = { ...z };
  for (let k = 1; k <= 4; k++) {
    film(`bPv${k}`, XL, oP, dP, k % 2 ? "abPvd1" : "abPvd2");
    film(`bAl${k}`, XR, oA, dA, k % 2 ? "abAld1" : "abAld2");
    oP = Object.fromEntries(Object.entries(oP).map(([q, v]) => [q, v + dP[q]])); oA = Object.fromEntries(Object.entries(oA).map(([q, v]) => [q, v + dA[q]]));
  }
  // 沉積粒子：左＝從上直直落下（看得到的地方才鍍得到：頂面、溝口多，溝底少）；右＝進溝後貼向側壁與底（每一處都鍍到）
  LAY("bDep", [14, 6, BX, 0]);
  BOX("bDepAnc", "bDep", BX - 0.01, BX + 0.01, 6.0, 6.02, -0.01, 0.01, "abLiner");
  [-2.1, -1.6, -1.1, 1.1, 1.6, 2.1].forEach((dx, i) => FLOW(`bDepL${i}`, "bDep", [[XL + dx, 7.6, 1.2], [XL + dx, 4.65, 1.2]], "abDepAC", { n: 4, v: 2.2, size: 0.07, phase: i / 6, rim: "abCabD" }));
  [-0.15, 0.15].forEach((dx, i) => FLOW(`bDepLi${i}`, "bDep", [[XL + dx, 7.6, 1.2], [XL + dx, 1.2, 1.2]], "abDepAC", { n: 3, v: 2.2, size: 0.07, phase: 0.3 + i / 2, rim: "abCabD" }));
  [-2.1, -1.4, 1.4, 2.1].forEach((dx, i) => FLOW(`bDepR${i}`, "bDep", [[XR + dx, 7.6, 1.2], [XR + dx, 4.3, 1.2]], "abDepBC", { n: 4, v: 1.8, size: 0.07, phase: i / 4, rim: "abCabD" }));
  [[-0.3, 3.4, -0.42], [0.3, 2.6, 0.42], [-0.2, 1.8, -0.42], [0.2, 1.5, 0.42], [0, 1.3, 0]].forEach(([dx, y, wx], i) =>
    FLOW(`bDepRi${i}`, "bDep", [[XR + dx, 7.6, 1.2], [XR + dx, y, 1.2], [XR + wx, y - 0.1, 1.2]], "abDepBC", { n: 3, v: 1.8, size: 0.07, phase: i / 5, rim: "abCabD" }));
  anchors.bL = A("bLSub", [XL - 0.9, 3.9, 1.45], 0, -90);
  anchors.bR = A("bRSub", [XR - 0.9, 3.9, 1.45], 0, -90);
  info.B = { X: BX, CY: 2.6, XL, XR };
}

export function build() {
  abMaterials();
  stationA();
  stationB();
}
