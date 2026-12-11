// 段 A＋B（s1–s3）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴（層 id＝前綴小寫字母＋大寫開頭）：
//   a＝洗衣機（x 0；s1 主視覺＋電源線、s1 尾～s2 爆炸解析：外殼／前門→滾筒／馬達→控制板，再組回）
//   b＝控制板特寫（x 100；s2 尾推近、s3 底座）｜c＝MCU（LQFP）爆炸（x 100，疊在 b 的板子上；s3）｜備用 n（x 300）、o（x 400）
// 新材質一律 ab 開頭；gen-model.mjs 會擋「覆蓋既有材質／色票」。
// 物件細節照 objects.md：洗衣機（前開滾筒、頂部操作面板＝按鍵＋小螢幕、控制板在面板後方、直驅馬達在桶後、進水閥在機背上方、壓力式水位導氣管）、
//   控制板（MCU 居中、光耦合＋TRIAC＋繼電器在高壓區、隔離槽、晶振、電容、小電源晶片、端子排）、MCU（LQFP：海鷗翼腳、第 1 腳圓點、晶粒座、金線、導線架、上下塑封）。
// 每站一個獨立函式（stationA／stationB／stationC），各自只建自己前綴的東西。
import { R2, D2R, palette, materials, M, glowM, anchors, actions, info, P, LAY, BOX, VC, ZC, PA, PIPEA, FLOOR, YAWST, plen, A, V } from "../lib/kit.mjs";

export const SEG = "ab";
export const PREFIX = ["a", "b", "c", "n", "o"];
export const NAMES = { a: "洗衣機（s1 主視覺＋s2 爆炸）", b: "控制板特寫（s2 尾～s3）", c: "MCU LQFP 爆炸（s3）" };

// ── 本段材質（ab 開頭）──
function abMaterials() {
  Object.assign(palette, { abMoldC: "#22262D", abTopC: "#E9EEF4", abLcdC: "#7FE3A0", abBtnC: "#F4F6F8", abLC: "#8A5A2B", abNC: "#2F6FD6",
    abLDotC: "#FFB020", abNDotC: "#5FB2FF", abPcbC: "#1F6B45", abCoreC: "#3D7BD9", abFlashC: "#1FA39A", abSramC: "#7FD1C6", abPeriC: "#E8862B", abBusC: "#D8C88A", abTriC: "#30343B" });
  Object.assign(materials, {
    abMold: M("std", "abMoldC", { rough: 0.62, metal: 0.05, env: 0.25 }),
    abTop: M("phys", "abTopC", { rough: 0.2, metal: 0.05, clearcoat: 0.6, opacity: 0.34, env: 0.5 }),
    abLcd: M("std", "abLcdC", { emissive: "abLcdC", ei: 0.8, rough: 0.4, metal: 0 }),
    abBtn: M("std", "abBtnC", { rough: 0.5, metal: 0, env: 0.3 }),
    abL: M("std", "abLC", { rough: 0.5, metal: 0.1 }), abN: M("std", "abNC", { rough: 0.5, metal: 0.1 }),
    abSheath: M("phys", "abTopC", { rough: 0.3, metal: 0, clearcoat: 0.4, opacity: 0.3, env: 0.4 }),
    abPcb: M("std", "abPcbC", { rough: 0.55, metal: 0.1, env: 0.2 }),
    abCore: M("std", "abCoreC", { rough: 0.35, metal: 0.2, env: 0.5 }), abFlash: M("std", "abFlashC", { rough: 0.35, metal: 0.2, env: 0.5 }),
    abSram: M("std", "abSramC", { rough: 0.35, metal: 0.2, env: 0.5 }), abPeri: M("std", "abPeriC", { rough: 0.35, metal: 0.2, env: 0.5 }),
    abBus: M("std", "abBusC", { rough: 0.3, metal: 0.8, env: 0.7 }), abTri: M("std", "abTriC", { rough: 0.5, metal: 0.2 }),
  });
}

// 任意方向的細圓柱（金線、斜線段）：幾何依序繞 X、Y 轉（model.ts），z 軸轉到 p0→p1
const SEG3 = (id, layer, p0, p1, r, mat) => {
  const d = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], L = Math.hypot(...d), u = d.map((v) => v / L);
  const ax = -Math.asin(u[1]) / D2R, ay = Math.atan2(u[0], u[2]) / D2R;
  P({ id, layer, shape: "cyl", size: [r, R2(L)], rot: [R2(ax), R2(ay), 0], pos: p0.map((v, i) => R2(v + d[i] / 2)), mat });
};

// ═════ 站 a：洗衣機（前開滾筒）═════
// 本地座標：寬 6（x ±3）、高 8.4、深 6（z ±3，前面 +z）；最後整站繞 y 轉 YAW 度成 3/4 視角（看得到正面＋右側）。
const AX = 0, YAW = -28, DC = 3.8;   // DC＝門／滾筒中心高度
function stationA() {
  FLOOR("a", AX);
  // 底座（不拆）：底盤＋4 支腳
  LAY("aBase", [6, 6, AX, 0]);
  BOX("aBasePl", "aBase", AX - 3, AX + 3, 0.12, 0.2, -3, 3, "dark");
  PA("aFoot", "aBase", "cyl", [0.22, 0.14], [[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]].map(([x, z]) => [AX + x, 0.06, z]), "rubber", { rot: V });
  // ── 外殼（組一）：左右側板、背板（含進水閥）、上蓋（半透明，推近時看得到控制板）
  LAY("aSideL", [0.2, 6, AX - 3, 0]); BOX("aSideLP", "aSideL", AX - 3, AX - 2.9, 0.2, 8.2, -3, 2.9, "ext");
  LAY("aSideR", [0.2, 6, AX + 3, 0]); BOX("aSideRP", "aSideR", AX + 2.9, AX + 3, 0.2, 8.2, -3, 2.9, "ext");
  PA("aSideRib", "aSideR", "box", [0.04, 7.6, 0.05], [[AX + 3.02, 4.2, -1.5], [AX + 3.02, 4.2, 1.5]], "seam");
  LAY("aBack", [6, 1, AX, -3.2]);
  BOX("aBackP", "aBack", AX - 3, AX + 3, 0.2, 8.2, -3, -2.9, "ext");
  // 進水閥（機背上方）：閥體＋銅線圈＋進水接頭（接水龍頭管）
  BOX("aValve", "aBack", AX + 1.1, AX + 2.1, 7.1, 7.7, -3.55, -3.0, "dark");
  VC("aValveCoil", "aBack", 0.26, 7.7, 8.05, "cu", { x: AX + 1.6, z: -3.28 });
  ZC("aValveIn", "aBack", 0.16, -4.2, -3.55, AX + 1.6, 7.4, "steel2");
  LAY("aTop", [6, 6, AX, 0]);
  BOX("aTopP", "aTop", AX - 3, AX + 3, 8.2, 8.4, -3, 3, "abTop");
  PA("aTopEdge", "aTop", "box", [6, 0.06, 0.06], [[AX, 8.4, -3], [AX, 8.4, 3]], "seam");
  // ── 前門＋面板（組一）：門框四條＋四角（圓與方之間）、踢腳板、門封（橡膠）、門圈（金屬）、玻璃、把手、鉸鏈；頂部操作面板（洗劑盒、旋鈕、3 顆按鍵、小螢幕）
  LAY("aFront", [6, 1, AX, 3.2]);
  const R = 2.25;
  BOX("aFrL", "aFront", AX - 3, AX - R, 0.2, 7.0, 2.9, 3.0, "panel"); BOX("aFrR", "aFront", AX + R, AX + 3, 0.2, 7.0, 2.9, 3.0, "panel");
  BOX("aFrT", "aFront", AX - R, AX + R, DC + R, 7.0, 2.9, 3.0, "panel"); BOX("aFrB", "aFront", AX - R, AX + R, 0.2, DC - R, 2.9, 3.0, "panel");
  const arc = (a0, a1) => Array.from({ length: 9 }, (_, i) => { const t = (a0 + ((a1 - a0) * i) / 8) * D2R; return [R2(R * Math.cos(t)), R2(R * Math.sin(t))]; });
  [[0, 90, [R, R]], [90, 180, [-R, R]], [180, 270, [-R, -R]], [270, 360, [R, -R]]].forEach(([a0, a1, c], i) => {
    P({ id: `aFrC${i}`, layer: "aFront", shape: "poly", pts: [c, ...arc(a1, a0)], size: [R, R, 0.1], pos: [AX, DC, 2.95], mat: "panel" });
  });
  BOX("aKick", "aFront", AX - 3, AX + 3, 0.2, 0.62, 3.0, 3.04, "panel2");
  P({ id: "aGasket", layer: "aFront", shape: "tube", size: [R, 1.72, 0.16], pos: [AX, DC, 3.0], mat: "rubber" });
  P({ id: "aDoorRing", layer: "aFront", shape: "tube", size: [2.05, 1.5, 0.32], pos: [AX, DC, 3.2], mat: "steel2" });
  P({ id: "aGlass", layer: "aFront", shape: "cyl", size: [1.5, 0.14], pos: [AX, DC, 3.18], mat: "window" });
  BOX("aHandle", "aFront", AX + 1.62, AX + 1.86, DC - 0.6, DC + 0.6, 3.3, 3.5, "dark");
  PA("aHinge", "aFront", "box", [0.2, 0.36, 0.2], [[AX - 2.05, DC + 1.0, 3.1], [AX - 2.05, DC - 1.0, 3.1]], "steel");
  BOX("aPanel", "aFront", AX - 3, AX + 3, 7.0, 8.2, 2.9, 3.05, "panel2");
  BOX("aDrawer", "aFront", AX - 2.8, AX - 1.5, 7.15, 8.05, 3.05, 3.12, "panel");
  BOX("aDrawerH", "aFront", AX - 2.55, AX - 1.75, 7.25, 7.38, 3.12, 3.16, "seam");
  P({ id: "aKnob", layer: "aFront", shape: "cyl", size: [0.42, 0.22], pos: [AX - 0.8, 7.6, 3.16], mat: "steel2" });
  BOX("aKnobMk", "aFront", AX - 0.83, AX - 0.77, 7.65, 7.95, 3.27, 3.29, "dark");
  PA("aBtn", "aFront", "cyl", [0.15, 0.1], [[AX + 0.2, 7.6, 3.1], [AX + 0.62, 7.6, 3.1]], "abBtn");
  P({ id: "aBtnQ", layer: "aFront", shape: "cyl", size: [0.15, 0.1], pos: [AX + 1.04, 7.6, 3.1], mat: "abBtn" });   // 快洗鍵（s4 按下）
  BOX("aLcdF", "aFront", AX + 1.4, AX + 2.75, 7.25, 7.95, 3.05, 3.09, "dark");
  BOX("aLcd", "aFront", AX + 1.5, AX + 2.65, 7.33, 7.87, 3.09, 3.1, "abLcd");
  PA("aLcdSeg", "aFront", "box", [0.16, 0.3, 0.012], [0, 1, 2, 3].map((i) => [AX + 1.68 + i * 0.26, 7.6, 3.106]), "dark");
  // ── 滾筒＋馬達（組二）：外桶（半透明，看得到裡面滾筒）、滾筒（舉升片 3 片、前緣、排水孔）、桶底排水口、壓力式水位氣室＋導氣管（桶下→沿左側往上到控制板）
  LAY("aTub", [5, 5, AX, 0.3]);
  P({ id: "aTubO", layer: "aTub", shape: "tube", size: [2.5, 2.36, 4.0], pos: [AX, DC, 0.4], mat: "steelCut" });
  P({ id: "aTubB", layer: "aTub", shape: "cyl", size: [2.5, 0.14], pos: [AX, DC, -1.65], mat: "steel" });
  P({ id: "aDrum", layer: "aTub", shape: "tube", size: [2.24, 2.14, 3.6], pos: [AX, DC, 0.45], mat: "steel2" });
  P({ id: "aDrumLip", layer: "aTub", shape: "tube", size: [2.24, 1.7, 0.1], pos: [AX, DC, 2.3], mat: "steel2" });
  [90, 210, 330].forEach((a, i) => { const t = a * D2R; P({ id: `aLift${i}`, layer: "aTub", shape: "box", size: [0.3, 0.3, 3.2], rot: [0, 0, a], pos: [R2(AX + 1.98 * Math.cos(t)), R2(DC + 1.98 * Math.sin(t)), 0.45], mat: "steel" }); });
  PA("aDrumHole", "aTub", "sphere", [0.05], Array.from({ length: 30 }, (_, i) => { const t = ((i % 10) * 36 + 18) * D2R; return [AX + 2.15 * Math.cos(t), DC + 2.15 * Math.sin(t), -0.8 + Math.floor(i / 10) * 1.1]; }), "dark");
  VC("aDrain", "aTub", 0.28, 0.8, DC - 2.45, "dark", { x: AX + 0.6, z: 0.8 });
  BOX("aAirCh", "aTub", AX - 1.4, AX - 0.9, 1.0, 1.4, 0.2, 0.7, "dark");
  PIPEA("aAirTube", "aTub", [[AX - 1.15, 1.2, 0.45], [AX - 2.7, 1.2, 0.45], [AX - 2.7, 7.3, 0.45], [AX - 2.7, 7.3, 1.6]], 0.07, "pipeCl", { jmat: "pipeCl" });
  // 直驅馬達（桶後）：外轉子（磁鐵環）＋定子（銅繞線＋12 齒）＋軸
  LAY("aMotor", [3, 1.5, AX, -2.2]);
  P({ id: "aRotor", layer: "aMotor", shape: "tube", size: [1.4, 1.22, 0.5], pos: [AX, DC, -2.15], mat: "motorB" });
  P({ id: "aRotorB", layer: "aMotor", shape: "cyl", size: [1.4, 0.08], pos: [AX, DC, -2.42], mat: "steel" });
  P({ id: "aStator", layer: "aMotor", shape: "tube", size: [1.12, 0.55, 0.42], pos: [AX, DC, -2.1], mat: "cu" });
  PA("aStTooth", "aMotor", "box", [0.18, 0.16, 0.44], Array.from({ length: 12 }, (_, i) => { const t = i * 30 * D2R; return [AX + 0.95 * Math.cos(t), DC + 0.95 * Math.sin(t), -2.1]; }), "steel");
  ZC("aShaft", "aMotor", 0.14, -2.55, -1.6, AX, DC, "steel2");
  // ── 控制板（組三）：面板後方、上蓋下方的水平綠板；MCU（黑色方形＋四邊腳）、高壓區（光耦合、TRIAC＋散熱片、繼電器）以隔離槽分開、晶振、電容、小電源晶片、端子排、接面板排線
  LAY("aBoard", [5.4, 1.8, AX, 1.9]);
  const BY = 7.5, BZ0 = 1.0, BZ1 = 2.75;
  BOX("aPcb", "aBoard", AX - 2.6, AX + 2.6, BY, BY + 0.08, BZ0, BZ1, "abPcb");
  BOX("aMcu", "aBoard", AX - 0.45, AX + 0.45, BY + 0.08, BY + 0.2, 1.45, 2.35, "abMold");
  PA("aMcuPinX", "aBoard", "box", [0.03, 0.03, 0.12], Array.from({ length: 16 }, (_, i) => [AX - 0.36 + (i % 8) * 0.103, BY + 0.11, i < 8 ? 1.4 : 2.4]), "steel2");
  PA("aMcuPinZ", "aBoard", "box", [0.12, 0.03, 0.03], Array.from({ length: 16 }, (_, i) => [i < 8 ? AX - 0.5 : AX + 0.5, BY + 0.11, 1.54 + (i % 8) * 0.103]), "steel2");
  BOX("aIso", "aBoard", AX + 0.95, AX + 1.0, BY + 0.08, BY + 0.09, BZ0 + 0.05, BZ1 - 0.05, "silk");
  PA("aTriac", "aBoard", "box", [0.3, 0.42, 0.1], [[AX + 1.35, BY + 0.29, 1.3], [AX + 1.85, BY + 0.29, 1.3], [AX + 2.3, BY + 0.29, 1.3]], "abTri");
  PA("aTriacTab", "aBoard", "box", [0.3, 0.5, 0.03], [[AX + 1.35, BY + 0.33, 1.24], [AX + 1.85, BY + 0.33, 1.24], [AX + 2.3, BY + 0.33, 1.24]], "steel2");
  BOX("aRelay", "aBoard", AX + 1.4, AX + 2.2, BY + 0.08, BY + 0.55, 1.9, 2.5, "motorB");
  PA("aOpto", "aBoard", "box", [0.22, 0.1, 0.16], [[AX + 0.75, BY + 0.13, 1.4], [AX + 0.75, BY + 0.13, 1.8], [AX + 0.75, BY + 0.13, 2.2]], "panel");
  BOX("aXtal", "aBoard", AX - 1.0, AX - 0.7, BY + 0.08, BY + 0.18, 1.54, 1.66, "steel2");
  PA("aCapE", "aBoard", "cyl", [0.12, 0.34], [[AX - 2.2, BY + 0.25, 1.4], [AX - 1.85, BY + 0.25, 1.4], [AX - 2.2, BY + 0.25, 2.3]], "cap", { rot: V });
  BOX("aPwrIc", "aBoard", AX - 1.75, AX - 1.35, BY + 0.08, BY + 0.16, 2.05, 2.45, "soc");
  PA("aCapM", "aBoard", "box", [0.1, 0.06, 0.06], [[AX - 0.7, BY + 0.11, 2.1], [AX - 0.7, BY + 0.11, 1.95], [AX + 0.6, BY + 0.11, 2.45]], "ceram");
  PA("aTerm", "aBoard", "box", [0.5, 0.3, 0.32], [-2.2, -1.5, 1.4, 2.1].map((x) => [AX + x, BY + 0.23, BZ0 + 0.18]), "pipeGreen");
  PA("aTrace", "aBoard", "box", [0.02, 0.01, 0.5], [-0.3, -0.1, 0.1, 0.3].map((x) => [AX + x, BY + 0.085, 1.15]), "cuB");
  BOX("aRibbon", "aBoard", AX - 0.6, AX + 0.6, BY + 0.1, BY + 0.12, BZ1, BZ1 + 0.2, "silk");
  // ── 電源線（不拆；CHK r1：放大、移到右前角靠鏡頭、棕藍兩線拉開）：右側板中下段的護線套→兩條線分開走在地上（棕色火線 L 在前、藍色中性線 N 在後，間距 0.6）→插頭
  //    電流點：L 由插頭往機器流入（琥珀）、N 由機器往插頭流回（亮藍），迴路閉合（示意單一瞬間方向）；線端各一圈色環（棕 L／藍 N）
  LAY("aCord", [4, 2, AX + 4.6, 0.9]);
  const cord = (dz) => [[AX + 6.4, 0.16, 0.9 + dz], [AX + 3.8, 0.16, 0.9 + dz], [AX + 3.8, 0.7, 0.9 + dz], [AX + 3.0, 0.7, 0.9 + dz]];
  PIPEA("aCordL", "aCord", cord(0.3), 0.11, "abL", { jmat: "abL" });
  PIPEA("aCordN", "aCord", cord(-0.3), 0.11, "abN", { jmat: "abN" });
  BOX("aPlug", "aCord", AX + 6.4, AX + 7.3, 0.02, 0.62, 0.2, 1.6, "abBtn");
  PA("aPlugPin", "aCord", "box", [0.55, 0.1, 0.06], [[AX + 7.55, 0.32, 0.6], [AX + 7.55, 0.32, 1.2]], "steel2");
  BOX("aGrommet", "aCord", AX + 2.95, AX + 3.1, 0.35, 1.05, 0.3, 1.5, "rubber");
  PA("aCordTagL", "aCord", "cyl", [0.17, 0.14], [[AX + 6.1, 0.16, 1.2]], "abL", { rot: [0, 90, 0] });
  PA("aCordTagN", "aCord", "cyl", [0.17, 0.14], [[AX + 6.1, 0.16, 0.6]], "abN", { rot: [0, 90, 0] });
  const fl = (id, pts, col) => { actions[id] = { type: "flow", layer: "aCord", path: pts, n: 6, size: 0.15, shape: "dot", rate: R2(plen(pts) / 75), color: col, rim: "#1D2433", rimScale: 1.35, rimO: 0.6, trail: 3, trailGap: 0.07, trailColor: col, track: false }; };
  fl("aFlowL", cord(0.3), "abLDotC");                       // 火線：插頭→機器
  fl("aFlowN", cord(-0.3).slice().reverse(), "abNDotC");    // 中性線：機器→插頭
  // ── 動作：小螢幕閃、分組高亮（steady）、控制板 MCU 亮
  actions.aLcdBlink = { type: "pulse", parts: ["aLcd"], color: "abLcdC", glow: 0.5, freq: 1.0, halo: 0 };
  actions.aHiShell = { type: "pulse", parts: ["aSideLP", "aSideRP", "aBackP", "aTopP", "aFrL", "aFrR", "aFrT", "aFrB", "aFrC0", "aFrC1", "aFrC2", "aFrC3", "aKick", "aPanel", "aDoorRing", "aGasket"], color: "glowAC", glow: 0.55, freq: 0.02, halo: 0, steady: true };
  actions.aHiDrum = { type: "pulse", parts: ["aTubO", "aTubB", "aDrum", "aRotor", "aStator", "aStTooth"], color: "glowAC", glow: 0.7, freq: 0.02, halo: 0, steady: true };
  actions.aHiBoard = { type: "pulse", parts: ["aPcb", "aTerm", "aTriac", "aRelay"], color: "glowAC", glow: 0.6, freq: 0.02, halo: 0, steady: true };
  actions.aMcuGlow = { type: "pulse", parts: ["aMcu"], color: "glowAC", glow: 1.2, freq: 1.2, halo: 0.8 };
  Object.assign(anchors, {
    aMcu: A("aBoard", [AX, BY + 0.2, 1.9], 0, -90),
    aDoor: A("aFront", [AX, DC + 2.05, 3.3], 0, -90),
    aWasher: A("aTop", [AX, 8.4, 0], 0, -90),
  });
  // 拆開方向（本地座標，yaw 前）：上蓋往上、側板往兩側、背板往後、前門＋面板往前、馬達往後、控制板往上
  const EXP = { aTop: [0, 3.4, 0], aSideL: [-2.6, 0, 0], aSideR: [2.6, 0, 0], aBack: [0, 0, -3.4], aFront: [0, 0, 3.4], aMotor: [0, 0, -2.0], aBoard: [0, 1.8, 0] };
  YAWST("a", [AX, 0, 0], YAW, /^aDesk$/);
  const t = YAW * D2R, rv = (v) => [R2(v[0] * Math.cos(t) + v[2] * Math.sin(t)), v[1], R2(-v[0] * Math.sin(t) + v[2] * Math.cos(t))];
  info.A = { X: AX, CY: 4.2, YAW, EXP: Object.fromEntries(Object.entries(EXP).map(([k, v]) => [k, rv(v)])) };
}

// ═════ 站 b：控制板特寫（x 100）：大比例綠板，中央是 MCU 焊墊（MCU 本體在站 c），四周元件與走線 ═════
const BXc = 100, PCBT = 0.22;
function stationB() {
  FLOOR("b", BXc);
  LAY("bPcb", [9.2, 7.2, BXc, 0]);
  BOX("bBoard", "bPcb", BXc - 4.6, BXc + 4.6, 0, PCBT, -3.6, 3.6, "abPcb");
  // MCU 焊墊（腳底下）＋放射走線
  const pads = [];
  for (let i = 0; i < 12; i++) { const u = -1.65 + i * 0.3; pads.push([BXc + u, -2.95], [BXc + u, 2.95], [BXc - 2.95, u], [BXc + 2.95, u]); }
  PA("bPad", "bPcb", "box", [0.16, 0.02, 0.16], pads.map(([x, z]) => [x, PCBT + 0.01, z]), "padAu");
  PA("bTrZ", "bPcb", "box", [0.06, 0.012, 0.4], [0, 2, 4, 6, 8, 10].flatMap((i) => [[BXc - 1.65 + i * 0.3, PCBT + 0.006, 3.3], [BXc - 1.65 + i * 0.3, PCBT + 0.006, -3.3]]), "cuB");
  PA("bTrX", "bPcb", "box", [0.9, 0.012, 0.06], [0, 2, 4, 6, 8, 10].flatMap((i) => [[BXc - 3.55, PCBT + 0.006, -1.65 + i * 0.3], [BXc + 3.55, PCBT + 0.006, -1.65 + i * 0.3]]), "cuB");
  // 晶振（銀色）、去耦電容、電解電容、小電源晶片（呼應上一集）、光耦合（白）、TRIAC＋散熱片（高壓區，隔離槽右側）、端子排、接按鍵面板的排線座
  BOX("bXtal", "bPcb", BXc - 4.4, BXc - 3.5, PCBT, PCBT + 0.32, 2.2, 2.6, "steel2");
  PA("bCapM", "bPcb", "box", [0.32, 0.18, 0.18], [[BXc - 3.4, -2.6], [BXc - 3.4, 2.6], [BXc + 2.6, -3.3], [BXc - 2.6, -3.3]].map(([x, z]) => [x, PCBT + 0.09, z]), "ceram");
  PA("bCapE", "bPcb", "cyl", [0.36, 0.9], [[BXc - 3.95, PCBT + 0.45, -0.9], [BXc - 3.95, PCBT + 0.45, 0.1]], "cap", { rot: V });
  BOX("bPwrIc", "bPcb", BXc - 4.4, BXc - 3.5, PCBT, PCBT + 0.24, 1.0, 1.8, "soc");
  BOX("bIso", "bPcb", BXc + 3.3, BXc + 3.4, PCBT, PCBT + 0.02, -3.5, 3.5, "silk");
  PA("bOpto", "bPcb", "box", [0.5, 0.3, 0.4], [[BXc + 3.0, PCBT + 0.15, -2.2], [BXc + 3.0, PCBT + 0.15, 2.2]], "panel");
  PA("bTriac", "bPcb", "box", [0.6, 0.8, 0.24], [[BXc + 4.0, PCBT + 0.4, -1.6], [BXc + 4.0, PCBT + 0.4, 0.2], [BXc + 4.0, PCBT + 0.4, 2.0]], "abTri");
  PA("bTriacTab", "bPcb", "box", [0.6, 1.0, 0.06], [[BXc + 4.0, PCBT + 0.5, -1.76], [BXc + 4.0, PCBT + 0.5, 0.04], [BXc + 4.0, PCBT + 0.5, 1.84]], "steel2");
  BOX("bRibbon", "bPcb", BXc - 1.2, BXc + 1.2, PCBT, PCBT + 0.3, 3.15, 3.5, "dark");
  info.B = { X: BXc, CY: 0.5, PCBT };
}

// ═════ 站 c：MCU（LQFP）爆炸（x 100，疊在站 b 板子正中央）═════
// 由上到下：上塑封（第 1 腳圓點）→ 晶粒（三組區塊：運算核心／記憶體：快閃＋SRAM／周邊：GPIO、ADC、計時器、UART；匯流排；邊緣焊墊）
//   → 打線（細金線：晶粒焊墊→內腳尖）→ 導線架（晶粒座＋內腳＋海鷗翼外接腳）→ 下塑封；沿 +y 拆開（info.C.EXP）
function stationC() {
  const X = BXc, Y0 = PCBT, HB = 2.2;            // 本體半寬 2.2（4.4 見方）
  const yLb = Y0 + 0.03, yLf = Y0 + 0.62;          // 外腳腳底、導線架平面高度
  const DP = 1.72, DIE = 1.5, DT = 0.12, KD = 1.5 / 1.15;   // KD＝晶粒區塊座標放大倍數（區塊照 1.15 半寬畫，再乘 KD）         // 晶粒座半寬、晶粒半寬、晶粒厚
  // 下塑封
  LAY("cBot", [4.4, 4.4, X, 0]);
  BOX("cBotB", "cBot", X - HB, X + HB, Y0 + 0.2, yLf, -HB, HB, "abMold");
  // 導線架＋外接腳：晶粒座、每邊 12 支內腳（往晶粒座收）、外接腳（海鷗翼：水平→往下→腳底）
  LAY("cLead", [5.4, 5.4, X, 0]);
  BOX("cPad", "cLead", X - DP, X + DP, yLf, yLf + 0.04, -DP, DP, "needle");
  const IN = [], OUTH = [], OUTV = [], FOOT = [], TIP = [];
  for (let i = 0; i < 12; i++) {
    const u = -1.65 + i * 0.3, uc = u * 0.62;
    for (const [s, ax] of [[1, "z"], [-1, "z"], [1, "x"], [-1, "x"]]) {
      const p0 = ax === "z" ? [X + uc, s * (DP + 0.22)] : [X + s * (DP + 0.22), uc];           // 內腳尖
      const p1 = ax === "z" ? [X + u, s * (HB - 0.05)] : [X + s * (HB - 0.05), u];              // 本體邊
      TIP.push([p0[0], yLf + 0.02, p0[1]]);
      IN.push({ p0, p1 });
      const o1 = ax === "z" ? [X + u, s * (HB + 0.25)] : [X + s * (HB + 0.25), u], o2 = ax === "z" ? [X + u, s * (HB + 0.5)] : [X + s * (HB + 0.5), u];
      OUTH.push({ c: [(p1[0] + o1[0]) / 2, yLf + 0.02, (p1[1] + o1[1]) / 2], ax });
      OUTV.push({ c: [o1[0], (yLf + yLb) / 2, o1[1]], ax });
      FOOT.push({ c: [(o1[0] + o2[0]) / 2, yLb, (o1[1] + o2[1]) / 2], ax });
    }
  }
  IN.forEach(({ p0, p1 }, i) => SEG3(`cIn${i}`, "cLead", [p0[0], yLf + 0.02, p0[1]], [p1[0], yLf + 0.02, p1[1]], 0.045, "needle"));
  PA("cOutHz", "cLead", "box", [0.12, 0.05, 0.35], OUTH.filter((q) => q.ax === "z").map((q) => q.c), "needle");
  PA("cOutHx", "cLead", "box", [0.35, 0.05, 0.12], OUTH.filter((q) => q.ax === "x").map((q) => q.c), "needle");
  PA("cOutV", "cLead", "box", [0.12, R2(yLf - yLb), 0.12], OUTV.map((q) => q.c), "needle");
  PA("cFootZ", "cLead", "box", [0.12, 0.05, 0.3], FOOT.filter((q) => q.ax === "z").map((q) => q.c), "needle");
  PA("cFootX", "cLead", "box", [0.3, 0.05, 0.12], FOOT.filter((q) => q.ax === "x").map((q) => q.c), "needle");
  // 晶粒（坐在晶粒座上）：矽本體、三組區塊、匯流排、邊緣焊墊
  LAY("cDie", [2.4, 2.4, X, 0]);
  const yD = yLf + 0.04, yT = yD + DT;
  BOX("cDieB", "cDie", X - DIE, X + DIE, yD, yT, -DIE, DIE, "si");
  // 運算核心（左前）
  BOX("cCore", "cDie", X - 0.95 * KD, X - 0.1 * KD, yT, yT + 0.07, 0.05 * KD, 0.9 * KD, "abCore");
  PA("cCoreAlu", "cDie", "box", [0.42, 0.02, 0.38], [[-0.75, 0.3], [-0.3, 0.3], [-0.52, 0.7]].map(([x, z]) => [X + x * KD, yT + 0.08, z * KD]), "brA");
  // 記憶體：快閃（後方大塊，存程式）＋SRAM（右後，工作資料）
  BOX("cFlash", "cDie", X - 0.95 * KD, X + 0.25 * KD, yT, yT + 0.07, -0.95 * KD, -0.15 * KD, "abFlash");
  PA("cFlashRow", "cDie", "box", [1.1 * KD, 0.015, 0.05], Array.from({ length: 5 }, (_, i) => [X - 0.35 * KD, yT + 0.078, (-0.85 + i * 0.15) * KD]), "brB");
  BOX("cSram", "cDie", X + 0.4 * KD, X + 0.95 * KD, yT, yT + 0.07, -0.95 * KD, -0.35 * KD, "abSram");
  PA("cSramCell", "cDie", "box", [0.13, 0.015, 0.13], Array.from({ length: 8 }, (_, i) => [X + 0.5 * KD + (i % 4) * 0.12 * KD, yT + 0.078, (-0.85 + Math.floor(i / 4) * 0.25) * KD]), "brB");
  // 周邊：GPIO（前排一列小格）、ADC、計時器／PWM、UART（右側一列）
  PA("cGpio", "cDie", "box", [0.2, 0.06, 0.2], Array.from({ length: 4 }, (_, i) => [X + 0.15 * KD + i * 0.22 * KD, yT + 0.03, 0.85 * KD]), "abPeri");
  PA("cPeri", "cDie", "box", [0.55, 0.06, 0.36], [-0.05, 0.3, 0.62].map((z) => [X + 0.68 * KD, yT + 0.03, z * KD]), "abPeri");
  // 匯流排（連接各區塊）
  BOX("cBus", "cDie", X - 0.005 * KD, X + 0.045 * KD, yT, yT + 0.03, -0.7 * KD, 0.8 * KD, "abBus");
  PA("cBusX", "cDie", "box", [1.7 * KD, 0.03, 0.05], [[X - 0.05 * KD, yT + 0.015, -0.05 * KD], [X - 0.05 * KD, yT + 0.015, 0.7 * KD]], "abBus");
  // 邊緣焊墊（每邊 12，接金線）
  const BP = [];
  for (let i = 0; i < 12; i++) { const u = -1.35 + i * 0.245; for (const [s, ax] of [[1, "z"], [-1, "z"], [1, "x"], [-1, "x"]]) BP.push(ax === "z" ? [X + u, s * (DIE - 0.07)] : [X + s * (DIE - 0.07), u]); }
  PA("cBondPad", "cDie", "box", [0.09, 0.02, 0.09], BP.map(([x, z]) => [x, yT + 0.01, z]), "padAu");
  // 打線：每支腳一條細金線，晶粒焊墊往上拱→落到內腳尖（拆開時整層浮在晶粒與導線架之間）；焊墊順序與內腳尖一一對應
  LAY("cWire", [3, 3, X, 0]);
  BP.forEach((b, i) => {
    const tp = TIP[i], top = [R2(b[0] + (tp[0] - b[0]) * 0.25), R2(yT + 0.32), R2(b[1] + (tp[2] - b[1]) * 0.25)];
    SEG3(`cWu${i}`, "cWire", [b[0], yT + 0.02, b[1]], top, 0.018, "gold");
    SEG3(`cWd${i}`, "cWire", top, [tp[0], yLf + 0.04, tp[2]], 0.018, "gold");
  });
  // 上塑封（第 1 腳圓點）
  LAY("cTop", [4.4, 4.4, X, 0]);
  BOX("cTopB", "cTop", X - HB, X + HB, yLf + 0.04, yLf + 0.62, -HB, HB, "abMold");
  P({ id: "cDot", layer: "cTop", shape: "cyl", size: [0.2, 0.02], rot: V, pos: [X - 1.6, R2(yLf + 0.63), 1.6], mat: "steel2" });
  // 動作：分組高亮（steady）＋匯流排資料閃
  // CHK r1：三組高亮各自深色（核心深藍、記憶體深青、周邊深橘），金線單獨一組（金色）
  const hi = (id, ps, c, g) => (actions[id] = { type: "pulse", parts: ps, color: c, glow: g, freq: 0.02, halo: 0.5, steady: true });
  hi("cHiCore", ["cCore", "cCoreAlu"], "#1E5FD0", 0.8);
  hi("cHiMem", ["cFlash", "cFlashRow", "cSram", "cSramCell"], "#0E8F80", 0.8);
  hi("cHiIo", ["cGpio", "cPeri", "cBondPad", "cOutHz", "cOutHx", "cOutV", "cFootZ", "cFootX"], "#D9620F", 0.8);
  hi("cHiWire", [...BP.map((_, i) => `cWu${i}`), ...BP.map((_, i) => `cWd${i}`)], "#FFB000", 1.0);
  actions.cBusFlow = { type: "pulse", parts: ["cBus", "cBusX"], color: "#5FE3FF", glow: 1.0, freq: 1.6, halo: 0 };
  Object.assign(anchors, { cDie: A("cDie", [X + 1.15, yT, -1.15], 0, -90), cTop: A("cTop", [X + 2.2, yLf + 0.62, -2.2], 0, -90), cMcu: A("cTop", [X, yLf + 0.62, -2.2], 0, -90) });
  // 拆開（往 +y；CHK r1 中間三層間距拉大、下塑封明顯分開）：下塑封 +0.25、導線架 +1.55、金線 +2.75、晶粒 +3.95、上塑封 +7.1（上塑封拉高，晶粒頂面三組區塊才看得到）
  info.C = { X, CY: 0.8, YLF: yLf, EXP: { cBot: 0.25, cLead: 1.55, cWire: 2.75, cDie: 3.95, cTop: 7.1 } };
}

export function build() {
  abMaterials();
  stationA();
  stationB();
  stationC();
}
