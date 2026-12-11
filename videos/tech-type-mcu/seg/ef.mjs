// 段 E＋F（s7–s11＋片尾卡）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：g＝s7 不求快（x 1000）｜h＝s8 汽車透視（x 1100）｜i＝s9 公司（x 1200）｜j＝s10 螢幕像素（x 1300）｜k＝s11＋片尾卡（x 1400）
//   備用 r（x 1500）、s（x 1600）、t（x 1700）
// 新材質一律 ef 開頭；gen-model.mjs 會擋「覆蓋既有材質／色票」。
// 物件細節照 objects.md：
//   g：左＝手機（直立機身＋螢幕）＋拆開的主機板（大顆 BGA 應用處理器、銅散熱片、熱空氣往上散＝快、熱），右＝小綠板（MCU、石英震盪器、接腳排、鈕扣電池、穩壓 IC；拆一次分兩組）；不標任何數字。
//   h：汽車側面透視（半透明車殼、車窗、擋風玻璃、輪胎＋輪框）；車窗（車門）、雨刷（擋風玻璃下）、座椅、引擎（前艙）各一顆 MCU，
//      依序亮＋訊號點流到執行件（車窗降、雨刷擺、座椅前移、引擎震）；不寫顆數、不放品牌。
//   i：展示台上一顆 MCU（LQFP，第 1 腳圓點）慢慢轉；公司 LOGO 在 2D 卡（mc-ef-co）。
//   j：放大的像素格（背板／TFT 驅動層／RGB 子像素／玻璃蓋 四層，拆一次分兩組）：每像素紅綠藍三條子像素、閘極線（橫）＋源極線（直），
//      列一條條掃過、再一起亮；光子＝從子像素直直往上、越遠越淡（keep＋bounces 衰減），限高。洗衣機小螢幕→手機的放大順序在 2D 卡。
//   k：顯示面板（玻璃＋淡像素格）＋底邊 COF 軟板上的驅動晶片（下一集預告）；驅動晶片亮起、訊號沿源極線往上送。
import { R2, palette, materials, M, glowM, anchors, actions, info, P, LAY, BOX, VC, PA, PED, FLOOR, A, V } from "../lib/kit.mjs";

export const SEG = "ef";
export const PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"];
export const NAMES = { g: "s7 不求快：手機晶片 vs MCU", h: "s8 汽車透視：四處各一顆 MCU", i: "s9 新唐：展示台 MCU", j: "s10 螢幕像素懸念", k: "s11 下一集：驅動晶片" };

function efMaterials() {
  Object.assign(palette, { efShellC: "#CFE3F5", efSeatC: "#3E4A60", efHotC: "#FF7A2F", efRC: "#FF3B3B", efGC: "#2FE36A", efBC: "#3B7BFF", efBmC: "#14181F", efLineC: "#6B7689", efPhoneC: "#1D2433", efCellC: "#C9CED6" });
  Object.assign(materials, {
    efShell: M("phys", "efShellC", { rough: 0.15, metal: 0, clearcoat: 0.8, opacity: 0.34, env: 0.6 }),
    efSeat: M("std", "efSeatC", { rough: 0.8, metal: 0 }),
    efR: M("std", "efRC", { emissive: "efRC", ei: 0.35, rough: 0.4, metal: 0 }),
    efG: M("std", "efGC", { emissive: "efGC", ei: 0.35, rough: 0.4, metal: 0 }),
    efB: M("std", "efBC", { emissive: "efBC", ei: 0.35, rough: 0.4, metal: 0 }),
    efBm: M("std", "efBmC", { rough: 0.6, metal: 0.1 }),
    efLine: M("std", "efLineC", { rough: 0.4, metal: 0.7, env: 0.4 }),
    efPhone: M("std", "efPhoneC", { rough: 0.3, metal: 0.3, env: 0.6 }),
    efCell: M("std", "efCellC", { rough: 0.25, metal: 0.9, env: 0.8 }),
  });
}

// LQFP 小晶片（黑色塑封＋四邊腳＋第 1 腳圓點）：中心 (x, 底 y, z)、半寬 h、每邊 n 支腳、厚 t；回傳本體 id
function LQFP(id, L, x, y, z, h, n = 8, t = 0.3) {
  BOX(`${id}B`, L, x - h, x + h, y + 0.04, y + 0.04 + t, z - h, z + h, "abMold");
  const st = (2 * h * 0.8) / (n - 1), pw = R2(Math.min(0.09, st * 0.45)), ln = R2(h * 0.3), pz = [], px = [];
  for (let i = 0; i < n; i++) { const u = -h * 0.8 + i * st; pz.push([x + u, y + 0.05, z + h + ln / 2], [x + u, y + 0.05, z - h - ln / 2]); px.push([x + h + ln / 2, y + 0.05, z + u], [x - h - ln / 2, y + 0.05, z + u]); }
  PA(`${id}Pz`, L, "box", [pw, 0.04, ln], pz, "steel2");
  PA(`${id}Px`, L, "box", [ln, 0.04, pw], px, "steel2");
  P({ id: `${id}Dot`, layer: L, shape: "cyl", size: [R2(h * 0.12), 0.02], rot: V, pos: [R2(x - h * 0.68), R2(y + 0.05 + t), R2(z + h * 0.68)], mat: "steel2" });
  return `${id}B`;
}
const flow = (id, layer, pts, o = {}) => (actions[id] = { type: "flow", layer, path: pts.map((p) => p.map(R2)), n: 4, size: 0.1, shape: "dot", rate: 0.6, color: "#5FE3FF", rim: "#1D2433", rimScale: 1.4, rimO: 0.45, trail: 2, trailGap: 0.04, track: false, ...o });
const hi = (id, parts, color = "glowAC", o = {}) => (actions[id] = { type: "pulse", parts, color, glow: 1.0, freq: 0.02, halo: 0, steady: true, ...o });

// ═════ 站 g：s7 手機晶片（快、熱）vs MCU（慢、省電、待機）═════
function stationG() {
  const X = 1000, XL = X - 3.4, XR = X + 3.4;
  FLOOR("g", X);
  // 左：手機（直立機身＋螢幕）＋拆出來的主機板（BGA 應用處理器＋銅散熱片）
  LAY("gPhone", [6, 4, XL, 0]);
  BOX("gPhB", "gPhone", XL - 1.1, XL + 1.1, 0, 4.2, -2.3, -2.0, "efPhone");
  BOX("gPhS", "gPhone", XL - 0.95, XL + 0.95, 0.25, 3.95, -2.0, -1.98, "scr");
  BOX("gPhCam", "gPhone", XL - 0.12, XL + 0.12, 4.02, 4.1, -2.0, -1.97, "dark");
  BOX("gPcb", "gPhone", XL - 2.4, XL + 2.4, 0, 0.14, -1.4, 1.6, "pcbT");
  PA("gRam", "gPhone", "box", [0.9, 0.16, 0.7], [[XL - 1.7, 0.22, 0.9], [XL - 1.7, 0.22, -0.4]], "dram");
  PA("gPmic", "gPhone", "box", [0.5, 0.12, 0.5], [[XL + 1.8, 0.2, 1.0], [XL + 1.8, 0.2, -0.5]], "soc");
  BOX("gSocS", "gPhone", XL - 1.0, XL + 1.0, 0.14, 0.3, -0.8, 1.2, "sm");
  BOX("gSoc", "gPhone", XL - 0.8, XL + 0.8, 0.3, 0.55, -0.6, 1.0, "lid");
  BOX("gCu", "gPhone", XL - 1.15, XL + 1.15, 0.62, 0.7, -0.95, 1.35, "cu");
  // 快：主機板一圈高速資料點（多、快）
  PA("gTr", "gPhone", "box", [4.4, 0.012, 0.05], [[XL, 0.145, 1.45], [XL, 0.145, -1.25]], "cuB");
  PA("gTrZ", "gPhone", "box", [0.05, 0.012, 2.7], [[XL - 2.2, 0.145, 0.1], [XL + 2.2, 0.145, 0.1]], "cuB");
  flow("gFast", "gPhone", [[XL - 2.2, 0.2, 1.45], [XL + 2.2, 0.2, 1.45], [XL + 2.2, 0.2, -1.25], [XL - 2.2, 0.2, -1.25], [XL - 2.2, 0.2, 1.45]], { n: 14, rate: 1.6, size: 0.12 });
  // 熱：散熱片上方熱空氣往上（3 道，越高越淡）
  [-0.6, 0, 0.6].forEach((dx, i) => flow(`gHeat${i}`, "gPhone", [[XL + dx, 0.75, 0.2], [XL + dx, 1.7, 0.2], [XL + dx, 2.7, 0.2], [XL + dx, 3.7, 0.2]], { n: 4, rate: 0.55, size: 0.11, color: "#FF7A2F", rise: true, keep: 0.6, bounces: [1, 2], phase: i * 0.3, trail: 0 }));
  hi("gHot", ["gSoc", "gCu"], "#FF7A2F", { glow: 0.9, freq: 1.4, steady: false });
  // 右：小綠板（CHK r1：拆一次、分兩組標名）。層：gMcu＝電路板（綠板、走線、鈕扣電池、穩壓 IC）｜gMChip＝MCU 晶片（LQFP）｜gMXt＝石英震盪器｜gMHdr＝接腳排（排針）
  //   拆開方向（info.G.EXP）：晶片 +y 1.5、石英震盪器 +y 1.0（往後）、接腳排 +y 0.7（往前）；組一＝晶片＋石英震盪器、組二＝電路板＋接腳排
  LAY("gMcu", [4, 3, XR, 0]);
  BOX("gMPcb", "gMcu", XR - 1.8, XR + 1.8, 0, 0.12, -1.3, 1.3, "abPcb");
  VC("gCell", "gMcu", 0.62, 0.12, 0.34, "efCell", { x: XR + 1.05, z: 0.2 });
  VC("gCellT", "gMcu", 0.5, 0.34, 0.37, "steel", { x: XR + 1.05, z: 0.2 });
  BOX("gLdo", "gMcu", XR + 0.25, XR + 0.55, 0.12, 0.22, -0.75, -0.5, "soc");
  PA("gLdoP", "gMcu", "box", [0.05, 0.03, 0.08], [[XR + 0.3, 0.13, -0.45], [XR + 0.5, 0.13, -0.45], [XR + 0.4, 0.13, -0.8]], "steel2");
  PA("gMTr", "gMcu", "box", [0.9, 0.012, 0.05], [[XR + 0.4, 0.125, 0.0], [XR + 0.4, 0.125, 0.4]], "cuB");
  PA("gMTrZ", "gMcu", "box", [0.05, 0.012, 0.8], [[XR + 0.4, 0.125, -0.3]], "cuB");
  PA("gMPad", "gMcu", "box", [0.12, 0.01, 0.12], Array.from({ length: 8 }, (_, i) => [XR - 1.33 + i * 0.27, 0.125, 1.05]), "padAu");
  LAY("gMChip", [1.6, 1.6, XR - 0.5, 0]);
  const mb = LQFP("gM", "gMChip", XR - 0.5, 0.12, 0, 0.62, 8);
  LAY("gMXt", [0.6, 0.4, XR - 0.5, -1.05]);
  BOX("gMXtB", "gMXt", XR - 0.75, XR - 0.25, 0.12, 0.3, -1.18, -0.92, "steel2");
  PA("gMXtL", "gMXt", "box", [0.04, 0.1, 0.04], [[XR - 0.65, 0.08, -1.05], [XR - 0.35, 0.08, -1.05]], "steel2");
  LAY("gMHdr", [2.4, 0.3, XR - 0.4, 1.05]);
  BOX("gMHdrB", "gMHdr", XR - 1.45, XR + 0.65, 0.12, 0.3, 0.95, 1.15, "dark");
  PA("gMHdrP", "gMHdr", "box", [0.06, 0.6, 0.06], Array.from({ length: 8 }, (_, i) => [XR - 1.33 + i * 0.27, 0.32, 1.05]), "gold");
  // 慢：MCU 只有少量慢慢的資料點；待機：電池 → 穩壓 → MCU 一兩顆很慢的電流點
  flow("gSlow", "gMcu", [[XR - 1.4, 0.2, 0.75], [XR + 0.4, 0.2, 0.75], [XR + 0.4, 0.2, -1.05], [XR - 1.4, 0.2, -1.05], [XR - 1.4, 0.2, 0.75]], { n: 3, rate: 0.18 });
  flow("gStby", "gMcu", [[XR + 1.05, 0.42, 0.2], [XR + 0.4, 0.42, 0.2], [XR + 0.4, 0.3, -0.6], [XR - 0.05, 0.3, -0.3]], { n: 2, rate: 0.22, color: "#6FE3A0" });
  hi("gMcuOn", [mb], "#6FE3A0", { glow: 0.55, freq: 0.35, steady: false });
  hi("gHi1", [mb, "gMPz", "gMPx", "gMXtB"], "glowAC", { glow: 0.8 });
  hi("gHi2", ["gMPcb", "gMHdrB", "gMHdrP", "gMPad"], "glowAC", { glow: 0.6 });
  Object.assign(anchors, { gSoc: A("gPhone", [XL, 0.7, 0.2], 0, -90), gMcu: A("gMChip", [XR - 0.5, 0.46, 0], 0, -90) });
  info.G = { X, CY: 1.2, XL, XR, EXP: { gMChip: [0, 1.5, 0], gMXt: [0, 1.0, -0.5], gMHdr: [0, 0.7, 0.6] } };
}

// ═════ 站 h：s8 汽車側面透視（車長沿 x、面向鏡頭 +z）═════
function stationH() {
  const X = 1100;
  FLOOR("h", X);
  LAY("hCar", [12, 4.4, X, 0]);
  const prof = [[-5.5, 0.75], [5.5, 0.75], [5.65, 1.6], [5.3, 2.25], [3.1, 2.5], [1.6, 3.75], [-2.7, 3.8], [-4.7, 2.7], [-5.6, 2.5]];
  P({ id: "hShell", layer: "hCar", shape: "poly", pts: prof, size: [6, 4, 4.0], pos: [X, 0, 0], mat: "efShell" });
  P({ id: "hWinR", layer: "hCar", shape: "poly", pts: [[-2.5, 2.6], [-0.2, 2.6], [-0.2, 3.55], [-2.4, 3.55], [-3.6, 2.65]], size: [3, 1, 0.04], pos: [X, 0, 2.03], mat: "window" });
  P({ id: "hWsh", layer: "hCar", shape: "poly", pts: [[1.55, 3.68], [3.0, 2.55], [3.2, 2.55], [1.75, 3.72]], size: [1, 1, 3.6], pos: [X, 0, 0], mat: "window" });
  BOX("hPill", "hCar", X - 0.25, X - 0.1, 2.5, 3.75, 1.9, 2.05, "dark");
  PA("hTire", "hCar", "cyl", [0.78, 0.6], [[X - 3.6, 0.78, 1.75], [X + 3.6, 0.78, 1.75]], "rubber");
  PA("hRim", "hCar", "cyl", [0.45, 0.64], [[X - 3.6, 0.78, 1.75], [X + 3.6, 0.78, 1.75]], "steel2");
  PA("hTireB", "hCar", "cyl", [0.78, 0.6], [[X - 3.6, 0.78, -1.75], [X + 3.6, 0.78, -1.75]], "rubber");
  BOX("hFloorP", "hCar", X - 5.2, X + 5.2, 0.85, 0.95, -1.8, 1.8, "dark");
  // ① 車窗：車門內板（半透明）＋可升降玻璃（hWin 層，亮起後往下降）＋升降馬達＋導軌；MCU 貼在升降馬達旁（車門內）
  BOX("hDoor", "hCar", X - 0.1, X + 1.7, 1.0, 2.5, 1.86, 1.9, "efShell");
  LAY("hWin", [2, 1, X + 0.8, 2.0]);
  BOX("hWinG", "hWin", X - 0.05, X + 1.55, 2.55, 3.45, 2.0, 2.04, "window");
  BOX("hWinE", "hWin", X - 0.05, X + 1.55, 3.42, 3.48, 1.99, 2.05, "dark");
  BOX("hReg", "hCar", X + 0.95, X + 1.0, 1.35, 2.55, 1.93, 1.97, "steel2");
  P({ id: "hWinM", layer: "hCar", shape: "cyl", size: [0.2, 0.16], pos: [X + 0.98, 1.4, 1.95], mat: "motor" });
  const m1 = LQFP("hM1", "hCar", X + 0.45, 1.28, 1.92, 0.2, 4, 0.12);
  // ② 雨刷：擋風玻璃下緣（樞軸座＋雨刷臂，來回擺）；MCU 貼在樞軸座下（前擋風玻璃下方）
  BOX("hWpB", "hCar", X + 3.05, X + 3.25, 2.45, 2.6, 0.6, 0.8, "dark");
  BOX("hWiper", "hCar", X + 2.15, X + 3.15, 2.62, 2.7, 0.66, 0.74, "dark", { rot: [0, 0, -38] });
  P({ id: "hWpM", layer: "hCar", shape: "cyl", size: [0.16, 0.2], pos: [X + 3.15, 2.32, 0.7], mat: "motor" });
  const m2 = LQFP("hM2", "hCar", X + 3.5, 2.12, 0.95, 0.2, 4, 0.12);
  // ③ 座椅（椅墊＋椅背＋頭枕；hSeat 層，亮起後往前滑）＋椅下滑軌＋滑軌馬達；MCU 在椅墊正下方
  LAY("hSeat", [2, 2, X - 1.0, 0]);
  BOX("hSeatC", "hSeat", X - 1.7, X - 0.4, 1.4, 1.65, -0.2, 1.2, "efSeat");
  BOX("hSeatB", "hSeat", X - 1.9, X - 1.6, 1.65, 3.0, -0.2, 1.2, "efSeat", { rot: [0, 0, 12] });
  BOX("hSeatH", "hSeat", X - 2.15, X - 1.85, 3.05, 3.4, 0.2, 0.8, "efSeat");
  BOX("hRail", "hCar", X - 2.0, X - 0.1, 0.95, 1.02, 0.2, 0.8, "steel2");
  P({ id: "hSeatM", layer: "hCar", shape: "cyl", size: [0.14, 0.3], pos: [X - 1.5, 1.12, 1.05], mat: "motor" });
  const m3 = LQFP("hM3", "hCar", X - 1.0, 1.0, 1.05, 0.2, 4, 0.12);
  // ④ 引擎艙：引擎本體＋汽缸蓋＋散熱鰭；引擎控制 MCU 貼在引擎艙內、引擎旁
  LAY("hEng", [2, 2, X + 4.3, 0]);
  BOX("hEngB", "hEng", X + 3.7, X + 5.0, 1.0, 1.9, -1.0, 1.0, "motor");
  BOX("hEngH", "hEng", X + 3.8, X + 4.9, 1.9, 2.15, -0.8, 0.8, "steel");
  PA("hEngF", "hEng", "box", [1.3, 0.05, 0.08], [0, 1, 2, 3].map((i) => [X + 4.35, 1.2 + i * 0.18, 1.02]), "steel2");
  const m4 = LQFP("hM4", "hCar", X + 5.25, 1.55, 1.25, 0.2, 4, 0.12);
  hi("hL1", [m1], "glowAC", { glow: 1.3 }); hi("hL2", [m2], "glowAC", { glow: 1.3 }); hi("hL3", [m3], "glowAC", { glow: 1.3 }); hi("hL4", [m4], "glowAC", { glow: 1.3 });
  // 訊號（電）：MCU 輸出腳 → 執行件（馬達），走線畫出來（track）、點往執行件走
  const sig = { n: 3, rate: 1.0, size: 0.09, color: "#FFD34D", track: true };
  flow("hS1", "hCar", [[X + 0.65, 1.36, 1.95], [X + 0.85, 1.4, 1.95]], sig);
  flow("hS2", "hCar", [[X + 3.5, 2.3, 0.95], [X + 3.5, 2.32, 0.7], [X + 3.25, 2.32, 0.7]], sig);
  flow("hS3", "hCar", [[X - 1.2, 1.08, 1.05], [X - 1.38, 1.1, 1.05]], sig);
  flow("hS4", "hCar", [[X + 5.25, 1.7, 1.25], [X + 5.25, 1.7, 1.02], [X + 4.95, 1.6, 1.02]], sig);
  actions.hWipe = { type: "rotate", parts: ["hWiper"], axis: [0, 0, 1], pivot: [X + 3.15, 2.66, 0.7], swing: 28, freq: 0.9 };
  actions.hEngVib = { type: "vibrate", parts: ["hEngB", "hEngH", "hEngF"], axis: [0, 1, 0], amp: 0.025, freq: 9 };
  Object.assign(anchors, { hCar: A("hCar", [X - 0.5, 3.8, 0], 0, -90) });
  info.H = { X, CY: 2.2 };
}

// ═════ 站 i：s9 展示台上一顆 MCU 慢慢轉 ═════
function stationI() {
  const X = 1200;
  FLOOR("i", X);
  LAY("iPed", [5, 5, X, 0]);
  PED("iPd", "iPed", X, 0, 4.2, 1.2);
  LAY("iChip", [4, 4, X, 0]);
  const b = LQFP("iM", "iChip", X, 1.32, 0, 1.25, 10, 0.4);
  actions.iSpin = { type: "rotate", parts: ["iMB", "iMPz", "iMPx", "iMDot"], axis: [0, 1, 0], pivot: [X, 1.5, 0], rps: 0.05 };
  hi("iGlow", [b], "glowAC", { glow: 0.9, freq: 0.6, steady: false });
  anchors.iChip = A("iChip", [X, 1.8, 0], 0, -90);
  info.I = { X, CY: 1.3 };
}

// ═════ 站 j：s10 放大的像素格（CHK r1：拆一次，四層兩組標名）═════
// 「洗衣機小螢幕 → 手機螢幕 → 子像素」的放大順序改在 2D 卡（mc-ef-q）跟 cue 走；3D 整幕一鏡對著像素格慢推（放大），省下時間給爆炸。
// 層（下→上，自發光面板示意）：jBack 背板｜jTft TFT 驅動層（每個子像素一顆薄膜電晶體＋閘極線橫、源極線直）｜jRgb RGB 子像素（黑色間隔＋紅綠藍三條）｜jGlass 玻璃蓋
//   拆開 +y：TFT 0.45、RGB 0.95、玻璃 1.45（info.J.EXP）；組一＝玻璃蓋＋RGB 子像素、組二＝TFT 驅動層＋背板
function stationJ() {
  const X = 1300, XG = X;
  FLOOR("j", X);
  const NC = 6, NR = 4, PX = 1.3, W0 = XG - (NC * PX) / 2, Z0 = -(NR * PX) / 2, C3 = ["R", "G", "B"], WX = NC * PX + 0.6, WZ = NR * PX + 0.6;
  const sx = (cI, k) => R2(W0 + cI * PX + 0.27 + k * 0.38), sz = (r) => R2(Z0 + r * PX + PX / 2);
  LAY("jBack", [9, 6, XG, 0]);
  BOX("jBackB", "jBack", XG - WX / 2, XG + WX / 2, 0, 0.1, -WZ / 2, WZ / 2, "dark");
  LAY("jTft", [9, 6, XG, 0]);
  BOX("jTftF", "jTft", XG - WX / 2, XG + WX / 2, 0.1, 0.13, -WZ / 2, WZ / 2, "pet");
  PA("jGate", "jTft", "box", [NC * PX + 0.4, 0.03, 0.05], Array.from({ length: NR + 1 }, (_, r) => [XG, 0.145, Z0 + r * PX]), "efLine");
  PA("jSrc", "jTft", "box", [0.04, 0.03, NR * PX + 0.4], Array.from({ length: NC * 3 }, (_, i) => [W0 + Math.floor(i / 3) * PX + 0.08 + (i % 3) * 0.38, 0.145, Z0 + (NR * PX) / 2]), "efLine");
  PA("jTfts", "jTft", "box", [0.14, 0.06, 0.14], Array.from({ length: NC * NR * 3 }, (_, i) => { const k = i % 3, cI = Math.floor(i / 3) % NC, r = Math.floor(i / (3 * NC)); return [sx(cI, k), 0.16, Z0 + r * PX + 0.2]; }), "padAu");
  LAY("jRgb", [9, 6, XG, 0]);
  BOX("jBm", "jRgb", XG - WX / 2 + 0.2, XG + WX / 2 - 0.2, 0.2, 0.24, -WZ / 2 + 0.2, WZ / 2 - 0.2, "efBm");
  for (let r = 0; r < NR; r++) C3.forEach((c, k) => PA(`jSp${c}${r}`, "jRgb", "box", [0.28, 0.06, 0.95], Array.from({ length: NC }, (_, cI) => [sx(cI, k), 0.27, sz(r)]), `ef${c}`));
  LAY("jGlass", [9, 6, XG, 0]);
  BOX("jGl", "jGlass", XG - WX / 2, XG + WX / 2, 0.36, 0.42, -WZ / 2, WZ / 2, "window");
  PA("jGlE", "jGlass", "box", [WX, 0.07, 0.06], [[XG, 0.39, -WZ / 2], [XG, 0.39, WZ / 2]], "seam");
  const COL = { R: "#FF3B3B", G: "#2FE36A", B: "#3B7BFF" };
  for (let r = 0; r < NR; r++) C3.forEach((c) => hi(`jRow${c}${r}`, [`jSp${c}${r}`], COL[c], { glow: 1.4 }));
  // 光子：從子像素直直往上、穿過玻璃蓋，越遠越淡（衰減）；限高（子像素上方 1.9，CHK r1：不得飛進頁首）
  const pick = [[1, 0], [4, 1], [2, 2], [5, 3]];
  C3.forEach((c, k) => pick.forEach(([cI, r], j) => {
    const x = sx(cI, k), z = sz(r);
    flow(`jPh${c}${j}`, "jRgb", [[x, 0.32, z], [x, 0.95, z], [x, 1.6, z], [x, 2.2, z]], { n: 3, rate: 0.8, size: 0.11, color: COL[c], trail: 1, keep: 0.5, bounces: [1, 2], lossFloor: 0.08, phase: (j + k) * 0.17 });
  }));
  hi("jHi1", ["jGl", "jBm"], "glowAC", { glow: 0.6 });
  hi("jHi2", ["jTftF", "jTfts", "jGate", "jSrc", "jBackB"], "glowAC", { glow: 0.8 });
  Object.assign(anchors, { jPix: A("jRgb", [XG, 0.3, Z0], 0, -90), jTft: A("jTft", [XG + 2.0, 0.16, Z0], 0, -90) });
  info.J = { X, XG, CY: 0.6, EXP: { jTft: 0.45, jRgb: 0.95, jGlass: 1.45 } };
}

// ═════ 站 k：s11 顯示面板＋底邊 COF 驅動晶片（下一集：驅動晶片）═════
function stationK() {
  const X = 1400;
  FLOOR("k", X);
  LAY("kPanel", [9, 1, X, 0]);
  BOX("kFrame", "kPanel", X - 2.8, X + 2.8, 1.6, 7.0, -0.25, 0, "efPhone");
  BOX("kGlass", "kPanel", X - 2.6, X + 2.6, 1.8, 6.8, 0, 0.02, "panelD");
  const SX = Array.from({ length: 8 }, (_, i) => R2(X - 2.275 + i * 0.65));
  PA("kSrc", "kPanel", "box", [0.03, 4.8, 0.01], SX.map((x) => [x, 4.3, 0.03]), "efLine");
  PA("kGate", "kPanel", "box", [5.0, 0.03, 0.01], Array.from({ length: 8 }, (_, i) => [X, R2(2.1 + i * 0.65), 0.03]), "efLine");
  // 底邊 COF 軟板（往前彎）＋驅動晶片（長條）
  LAY("kCof", [2.4, 2, X + 1.4, 0.6]);
  BOX("kCofV", "kCof", X + 0.3, X + 2.5, 0.9, 1.8, 0.02, 0.06, "cof");
  BOX("kCofH", "kCof", X + 0.3, X + 2.5, 0.86, 0.9, 0.02, 1.4, "cof");
  BOX("kDrv", "kCof", X + 0.6, X + 2.2, 0.9, 1.08, 0.5, 0.85, "dark");
  PA("kCofTr", "kCof", "box", [0.03, 0.01, 0.45], Array.from({ length: 7 }, (_, i) => [X + 0.5 + i * 0.3, 0.905, 0.25]), "cuB");
  hi("kDrvOn", ["kDrv"], "glowAC", { glow: 1.3, freq: 1.0, steady: false });
  hi("kDim", ["kGlass"], "#2F4C7A", { glow: 0.5 });
  [0, 2, 4, 5, 7].forEach((i, j) => flow(`kSig${j}`, "kPanel", [[SX[i], 1.85, 0.06], [SX[i], 4.3, 0.06], [SX[i], 6.75, 0.06]], { n: 3, rate: 0.8, size: 0.1, color: "#FFD34D", phase: j * 0.2 }));
  anchors.kDrv = A("kCof", [X + 2.2, 1.08, 0.68], 0, -90);
  info.K = { X, CY: 4.0 };
}

export function build() {
  efMaterials();
  stationG();
  stationH();
  stationI();
  stationJ();
  stationK();
}
