// 段 E＋F（s9–s12＋片尾卡 s13）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：g＝s9 環繞式閘極＋記憶體深孔（x 1000）｜h＝s10 公司（單片式 ALD 模組＋銘板，x 1100）｜i＝s11 懸念源瓶（x 1200）｜j＝s12 留言＋下一集（x 1300）
//   備用 k、r、s、t（x 1400–1700）。新材質一律 ef 開頭；gen-model.mjs 會擋「覆蓋既有材質／色票」。
// 物件細節（physics-spec.md、visual-spec.md、research #25–#27）：
//   g 左＝環繞式閘極剖面（橫切閘極、面向鏡頭）：基板＋三片水平奈米片通道（後方源／汲極磊晶塊撐住），ALD 膜一圈一圈（gF0–gF4，每圈 0.07，琥珀／淺琥珀交錯）四面包住每片通道，
//        基板頂面同步長同一層；最外圈之間仍留縫（閘極金屬之後填，示意不畫）。
//     右＝記憶體深孔剖面（高深寬比孔，孔壁＝氧化層／氮化層交錯堆疊示意）：每層膜 gL0–gL4 同時長在孔口頂面、孔壁、孔底，處處一樣厚（保形）。
//     氣體細粒子（前驅物）從上往下落進兩個結構（深孔的粒子一路落到孔底＝深處也到得了）。
//   h 展示台上的單片式 ALD 模組（示意外型）：前面板 ASM 銘板（tex/brand/sign-asm.png＝public/logos/asm.svg 原檔置中，unlit 不改色不變淡）＋荷蘭國旗（flag-NL.png，程式繪製）；
//     觀察窗裡晶圓依循環 A／B 交替亮（琥珀／青），左側兩瓶氣源經管路送氣（細粒子）；整組左右輕擺。
//   i 前驅物源瓶放大（不鏽鋼瓶身半透明看得到液位、外罩橘紅加熱保溫套＝分段纏繞的帶、瓶頂雙閥）：載氣（氮氣，青）經入口閥、浸管打進液體冒泡，
//     出口閥把前驅物蒸氣（橙色細粒子）沿保溫管路送進右邊的反應腔；大問號（立體）念「誰做的」才跳出。
//   i 只給 B 版 s11（氣體懸念）；j 只給 B 版 s12（晶圓慢轉＋三支氣瓶）。
//   k A 版 s11＋s12（12-12 主控核准：懸念改指向驅動晶片）：做好的晶圓→顯示面板像素一列列亮→問號指向面板底邊驅動晶片；s12 驅動晶片亮、訊號沿每行上送。
import { R2, palette, materials, M, glowM, anchors, actions, info, P, LAY, BOX, VC, ZC, PA, PIPE, PED, FLOOR, A } from "../lib/kit.mjs";

export const SEG = "ef";
export const PREFIX = ["g", "h", "i", "j", "k", "r", "s", "t"];
export const NAMES = { g: "環繞式閘極＋記憶體深孔（s9）", h: "公司：單片式 ALD 模組＋銘板（s10）", i: "B 版懸念源瓶（s11）", j: "B 版留言＋氣瓶（s12）", k: "A 版晶片→螢幕像素→驅動晶片（s11＋s12）" };

function efMaterials() {
  Object.assign(palette, { efFaC: "#F2B632", efFbC: "#FFE7A3", efNitC: "#9AA6B8", efEpiC: "#6F93C2", efJackC: "#D9482E", efLiqC: "#9FD3F0", efQC: "#F2A200", efPanC: "#1D2433", efCyanC: "#1FD1C2", efGasAC: "#FF9F43", efRdC: "#5A2626", efGdC: "#24502F", efBdC: "#26345E", efChipC: "#22262E" });
  Object.assign(materials, {
    efFa: M("std", "efFaC", { emissive: "efFaC", ei: 0.25, rough: 0.45, metal: 0.1 }),
    efFb: M("std", "efFbC", { emissive: "efFbC", ei: 0.15, rough: 0.45, metal: 0.1 }),
    efNit: M("std", "efNitC", { rough: 0.6, metal: 0.05 }),
    efEpi: M("std", "efEpiC", { rough: 0.5, metal: 0.2, env: 0.4 }),
    efJack: M("std", "efJackC", { rough: 0.85, metal: 0 }),
    efLiq: M("phys", "efLiqC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.6, env: 0.6 }),
    efQ: M("std", "efQC", { emissive: "efQC", ei: 0.2, rough: 0.4, metal: 0 }),
    efPan: M("std", "efPanC", { rough: 0.3, metal: 0.3, env: 0.6 }),
    efWafA: glowM("efGasAC", 0.95, 0.9), efWafB: glowM("efCyanC", 0.95, 0.9),
    efRd: M("std", "efRdC", { rough: 0.5, metal: 0 }), efGd: M("std", "efGdC", { rough: 0.5, metal: 0 }), efBd: M("std", "efBdC", { rough: 0.5, metal: 0 }),
    efChip: M("std", "efChipC", { rough: 0.35, metal: 0.2, env: 0.5 }),
    efSign: { kind: "unlit", color: "#FFFFFF", img: "tex/brand/sign-asm.png" },
    efFlag: { kind: "unlit", color: "#FFFFFF", img: "tex/brand/flag-NL.png" },
  });
}
const flow = (id, layer, pts, o = {}) => (actions[id] = { type: "flow", layer, path: pts.map((p) => p.map(R2)), n: 6, size: 0.08, shape: "dot", rate: 0.5, color: "#FFC24D", rim: "#1D2433", rimScale: 1.4, rimO: 0.4, trail: 1, trailGap: 0.04, track: false, ...o });
const hi = (id, parts, color = "glowAC", o = {}) => (actions[id] = { type: "pulse", parts, color, glow: 1.0, freq: 0.02, halo: 0, steady: true, ...o });

// 立體大問號（鉤＝環帶、直筆、點）；QX, QY＝鉤的圓心，s＝縮放（1＝鉤外半徑 0.85）
function QMARK(pre, L, QX, QY, s = 1, z = 0.4) {
  const R = 0.85 * s, r = 0.48 * s, arc = [];
  for (let a = 160; a >= -90; a -= 10) arc.push([R2(R * Math.cos((a * Math.PI) / 180)), R2(R * Math.sin((a * Math.PI) / 180))]);
  for (let a = -90; a <= 160; a += 10) arc.push([R2(r * Math.cos((a * Math.PI) / 180)), R2(r * Math.sin((a * Math.PI) / 180))]);
  P({ id: `${pre}h`, layer: L, shape: "poly", pts: arc, size: [2, 2, R2(0.4 * s)], pos: [QX, QY, z], mat: "efQ" });
  BOX(`${pre}s`, L, QX - 0.19 * s, QX + 0.19 * s, QY - 1.45 * s, QY - 0.62 * s, z - 0.2 * s, z + 0.2 * s, "efQ");
  P({ id: `${pre}d`, layer: L, shape: "cyl", size: [R2(0.24 * s), R2(0.4 * s)], pos: [QX, R2(QY - 1.95 * s), z], mat: "efQ" });
  return [`${pre}h`, `${pre}s`, `${pre}d`];
}

// ═════ 站 g：s9 環繞式閘極剖面＋記憶體深孔剖面 ═════
const T = 0.07, K = 5;   // 每層膜厚（示意）、層數
function stationG() {
  const X = 1000, XL = X - 3.0, XR = X + 3.0, Z = 1.0;
  FLOOR("g", X);
  // 左：環繞式閘極（GAA）
  LAY("gGaa", [4.2, 5.0, XL, 0]);
  BOX("gGaaB", "gGaa", XL - 1.9, XL + 1.9, 0, 0.7, -Z, Z, "si");
  BOX("gGaaSD", "gGaa", XL - 1.6, XL + 1.6, 0.7, 4.75, -Z - 0.5, -Z, "efEpi");   // 後方源／汲極（撐住通道）
  const CH = [1.75, 3.05, 4.35], CW = 2.6, CHH = 0.4;
  PA("gCh", "gGaa", "box", [CW, CHH, 2 * Z], CH.map((y) => [XL, y, 0]), "si");
  for (let k = 0; k < K; k++) {
    LAY(`gF${k}`, [3.4, 4.4, XL, 0.7]);
    const mat = k % 2 ? "efFb" : "efFa";
    PA(`gR${k}`, `gF${k}`, "ring", [CW + 2 * (k + 1) * T, CHH + 2 * (k + 1) * T, 2 * Z], CH.map((y) => [XL, y, 0]), mat, { wall: T, r: R2(0.03 + k * T) });
    BOX(`gRb${k}`, `gF${k}`, XL - 1.9, XL + 1.9, 0.7 + k * T, 0.7 + (k + 1) * T, -Z, Z, mat);
  }
  // 右：記憶體深孔（氧化層／氮化層交錯堆疊；孔寬 1.0、深 4.3）
  LAY("gHole", [3.8, 5.0, XR, 0]);
  BOX("gHoleB", "gHole", XR - 1.9, XR + 1.9, 0, 0.7, -Z, Z, "si");
  const NL = 8, HT = (5.0 - 0.7) / NL;
  for (let i = 0; i < NL; i++) {
    const y0 = 0.7 + i * HT, y1 = y0 + HT, m = i % 2 ? "efNit" : "siO2";
    BOX(`gSl${i}`, "gHole", XR - 1.9, XR - 0.5, y0, y1, -Z, Z, m);
    BOX(`gSr${i}`, "gHole", XR + 0.5, XR + 1.9, y0, y1, -Z, Z, m);
  }
  for (let k = 0; k < K; k++) {
    LAY(`gL${k}`, [3.8, 4.8, XR, 0.7]);
    const mat = k % 2 ? "efFb" : "efFa", a = k * T, b = (k + 1) * T;
    BOX(`gLl${k}`, `gL${k}`, XR - 0.5 + a, XR - 0.5 + b, 0.7 + a, 5.0 + a, -Z, Z, mat);
    BOX(`gLr${k}`, `gL${k}`, XR + 0.5 - b, XR + 0.5 - a, 0.7 + a, 5.0 + a, -Z, Z, mat);
    BOX(`gLb${k}`, `gL${k}`, XR - 0.5 + a, XR + 0.5 - a, 0.7 + a, 0.7 + b, -Z, Z, mat);
    BOX(`gLt${k}`, `gL${k}`, XR - 1.9, XR - 0.5 + b, 5.0 + a, 5.0 + b, -Z, Z, mat);
    BOX(`gLu${k}`, `gL${k}`, XR + 0.5 - b, XR + 1.9, 5.0 + a, 5.0 + b, -Z, Z, mat);
    hi(`gW${k}`, [`gR${k}`, `gRb${k}`, `gLl${k}`, `gLr${k}`, `gLb${k}`, `gLt${k}`, `gLu${k}`], "glowAC", { glow: 0.55 });
  }
  // 前驅物細粒子：從上往下落（GAA 兩側＋正上方；深孔正中一路到孔底）
  const g = { n: 8, size: 0.07, rate: 0.45, color: "#FFC24D", trail: 1 };
  [-1.75, 1.75].forEach((dx, i) => flow(`gGas${i}`, "gGaa", [[XL + dx, 6.4, 0.9], [XL + dx, 4.0, 0.9], [XL + dx, 0.95, 0.9]], { ...g, phase: i * 0.3 }));
  flow("gGas2", "gGaa", [[XL, 6.4, 0.9], [XL, 5.0, 0.9]], { ...g, n: 4 });
  flow("gHgas0", "gHole", [[XR, 6.4, 0.9], [XR, 5.0, 0.9], [XR, 0.9, 0.9]], { ...g, n: 10 });
  flow("gHgas1", "gHole", [[XR - 1.2, 6.4, 0.9], [XR - 1.2, 5.45, 0.9]], { ...g, n: 4, phase: 0.4 });
  flow("gHgas2", "gHole", [[XR + 1.2, 6.4, 0.9], [XR + 1.2, 5.45, 0.9]], { ...g, n: 4, phase: 0.7 });
  Object.assign(anchors, { gGaa: A("gGaa", [XL, 4.75, Z], 0, -90), gHole: A("gHole", [XR, 5.0, Z], 0, -90) });
  info.G = { X, XL, XR, CY: 2.7 };
}

// ═════ 站 h：s10 展示台上的單片式 ALD 模組（示意）＋ASM 銘板＋荷蘭國旗 ═════
function stationH() {
  const X = 1100, TOP = 0.92, XM = X + 0.6;
  FLOOR("h", X);
  LAY("hPed", [7, 1.0, X, 0]);
  PED("hPd", "hPed", X, 0, 6.6, 0.8);
  LAY("hMod", [4.6, 3.6, XM, TOP]);
  const ids = [];
  const b = (id, ...a) => { BOX(id, "hMod", ...a); ids.push(id); };
  b("hBody", XM - 2.0, XM + 2.0, TOP, TOP + 2.9, -1.3, 1.2, "panel");
  b("hLid", XM - 2.1, XM + 2.1, TOP + 2.9, TOP + 3.15, -1.4, 1.3, "band");
  b("hBase", XM - 2.05, XM + 2.05, TOP, TOP + 0.25, -1.35, 1.25, "dark");
  ZC("hWinR", "hMod", 0.86, 1.2, 1.24, XM - 0.8, TOP + 1.25, "steel2"); ids.push("hWinR");
  ZC("hWafA", "hMod", 0.62, 1.24, 1.25, XM - 0.8, TOP + 1.25, "efWafA"); ids.push("hWafA");
  ZC("hWafB", "hMod", 0.62, 1.25, 1.26, XM - 0.8, TOP + 1.25, "efWafB"); ids.push("hWafB");
  ZC("hWin", "hMod", 0.78, 1.26, 1.3, XM - 0.8, TOP + 1.25, "window"); ids.push("hWin");
  // 銘板（ASM LOGO 原檔，764×320）＋荷蘭國旗（3:2）
  b("hPlate", XM + 0.15, XM + 1.85, TOP + 1.95, TOP + 2.7, 1.2, 1.24, "panel");
  P({ id: "hSign", layer: "hMod", shape: "plane", size: [1.6, R2((1.6 * 320) / 764)], pos: [XM + 1.0, TOP + 2.32, 1.25], uv01: true, shadow: false, mat: "efSign" }); ids.push("hSign");
  P({ id: "hFlag", layer: "hMod", shape: "plane", size: [0.9, 0.6], pos: [XM + 0.65, TOP + 1.2, 1.25], uv01: true, shadow: false, mat: "efFlag" }); ids.push("hFlag");
  b("hLamp", XM + 1.35, XM + 1.7, TOP + 1.05, TOP + 1.35, 1.2, 1.26, "lampG");
  hi("hA", ["hWafA"], "#FF9F43", { glow: 1.0, steady: false, freq: 0.5 });
  hi("hB", ["hWafB"], "#1FD1C2", { glow: 1.0, steady: false, freq: 0.5 });
  actions.hSwing = { type: "rotate", parts: ids, axis: [0, 1, 0], pivot: [XM, TOP, 0], swing: 12, freq: 0.18 };
  // 左側氣源兩瓶＋管路（細粒子送進模組）
  LAY("hSrc", [1.8, 3.2, X - 2.6, TOP]);
  VC("hCyl0", "hSrc", 0.32, TOP, TOP + 2.4, "steel", { x: X - 3.0, z: -0.4 });
  VC("hCyl1", "hSrc", 0.32, TOP, TOP + 2.4, "steel", { x: X - 2.2, z: -0.4 });
  VC("hCap0", "hSrc", 0.14, TOP + 2.4, TOP + 2.7, "dark", { x: X - 3.0, z: -0.4 });
  VC("hCap1", "hSrc", 0.14, TOP + 2.4, TOP + 2.7, "dark", { x: X - 2.2, z: -0.4 });
  const pa = [[X - 3.0, TOP + 2.7, -0.4], [X - 3.0, TOP + 3.0, -0.4], [XM - 2.0, TOP + 3.0, -0.4]], pb = [[X - 2.2, TOP + 2.7, -0.4], [X - 2.2, TOP + 2.85, -0.4], [XM - 2.0, TOP + 2.85, -0.4]];
  PIPE("hPa", "hSrc", pa, 0.07, "gasPipe"); PIPE("hPb", "hSrc", pb, 0.07, "gasPipe");
  flow("hGa", "hSrc", pa, { n: 8, size: 0.06, rate: 0.6, color: "#FF9F43", trail: 0 });
  flow("hGb", "hSrc", pb, { n: 8, size: 0.06, rate: 0.6, color: "#1FD1C2", trail: 0, phase: 0.5 });
  anchors.hMod = A("hMod", [XM, TOP + 3.15, 0], 0, -90);
  info.H = { X, XM, CY: 2.6 };
}

// ═════ 站 i：s11 前驅物源瓶放大＋保溫管路＋氣體細粒子＋大問號 ═════
function stationI() {
  const X = 1200, XB = X - 1.8, XC = X + 2.4;
  FLOOR("i", X);
  LAY("iBottle", [2.6, 5.6, XB, 0]);
  VC("iBase", "iBottle", 0.96, 0, 0.3, "steel", { x: XB });
  VC("iBody", "iBottle", 0.9, 0.3, 3.9, "steelCut", { x: XB });
  VC("iCap", "iBottle", 0.9, 3.9, 4.1, "steel2", { x: XB });
  VC("iNeck", "iBottle", 0.32, 4.1, 4.5, "steel2", { x: XB });
  BOX("iMan", "iBottle", XB - 0.75, XB + 0.75, 4.5, 4.8, -0.3, 0.3, "steel2");
  VC("iLiq", "iBottle", 0.84, 0.35, 2.0, "efLiq", { x: XB });
  VC("iDip", "iBottle", 0.06, 0.6, 4.5, "steel2", { x: XB - 0.45 });
  // 加熱保溫套（橘紅，分段纏繞的帶；中間露出半透明瓶身看得到液位）＋電源線
  PA("iJack", "iBottle", "tube", [1.0, 0.9, 0.36], Array.from({ length: 6 }, (_, i) => [XB, R2(0.68 + i * 0.56), 0]), "efJack", { rot: [90, 0, 0] });
  PIPE("iCord", "iBottle", [[XB + 0.95, 0.9, 0.3], [XB + 1.35, 0.9, 0.3], [XB + 1.35, 0.05, 0.3]], 0.05, "cable");
  // 瓶頂雙閥（左＝入口 載氣、右＝出口 前驅物蒸氣），狀態燈
  PA("iVal", "iBottle", "cyl", [0.2, 0.6], [[XB - 0.45, 5.1, 0], [XB + 0.45, 5.1, 0]], "dark", { rot: [90, 0, 0] });
  PA("iHdl", "iBottle", "box", [0.5, 0.08, 0.12], [[XB - 0.45, 5.45, 0], [XB + 0.45, 5.45, 0]], "steel2");
  PA("iLed", "iBottle", "sphere", [0.07], [[XB - 0.45, 5.1, 0.22], [XB + 0.45, 5.1, 0.22]], "lampG");
  // 管路：入口（左上進）、出口（右上往反應腔）＝透明不鏽鋼管＋橘色保溫帶
  const pin = [[XB - 0.45, 6.1, 0], [XB - 0.45, 5.4, 0]];   // 入口：從上方直下（左邊留給標籤引線）
  const pout = [[XB + 0.45, 5.4, 0], [XB + 0.45, 5.9, 0], [XC - 0.6, 5.9, 0], [XC - 0.6, 4.6, 0]];
  LAY("iLine", [5.0, 1.0, X - 0.2, 5.4]);
  PIPE("iPin", "iBottle", pin, 0.13, "gasPipe");   // 入口短管歸瓶身層（標籤引線指瓶身，不算穿件）
  PIPE("iPout", "iLine", pout, 0.13, "gasPipe");
  PA("iTape", "iLine", "cyl", [0.16, 0.12], Array.from({ length: 6 }, (_, i) => [R2(XB + 1.0 + i * 0.6), 5.9, 0]), "efJack", { rot: [0, 90, 0] });
  // 反應腔（右邊一角，示意）
  LAY("iCh", [2.0, 3.3, XC, 1.3]);
  BOX("iChB", "iCh", XC - 1.0, XC + 1.0, 1.3, 4.4, -1.0, 1.0, "panel");
  BOX("iChL", "iCh", XC - 1.1, XC + 1.1, 4.4, 4.6, -1.1, 1.1, "band");
  BOX("iChW", "iCh", XC - 0.6, XC + 0.6, 2.2, 3.4, 1.0, 1.04, "window");
  // 氣體細粒子：載氣（青）→浸管→冒泡；前驅物蒸氣（橙）從液面上方→出口閥→管路→反應腔
  flow("iN2", "iLine", [...pin, [XB - 0.45, 0.7, 0]], { n: 16, size: 0.06, rate: 0.5, color: "#7FE3E8", trail: 0 });
  flow("iBub", "iBottle", [[XB - 0.45, 0.7, 0], [XB - 0.3, 1.4, 0.2], [XB - 0.1, 2.0, 0.3]], { n: 6, size: 0.13, rate: 0.5, color: "#BFF3F6", trail: 0 });
  flow("iOut", "iLine", [[XB + 0.45, 2.2, 0], ...pout], { n: 30, size: 0.065, rate: 0.45, color: "#FF9F43", trail: 0 });
  hi("iHot", ["iJack"], "#FF5A2E", { glow: 0.6, steady: false, freq: 0.4 });
  hi("iPipeHi", ["iPout0", "iPout1", "iPout2"], "#FF9F43", { glow: 0.9 });
  // 大問號（立體，琥珀發光）：鉤（環帶）＋直筆＋點
  LAY("iQ", [1.9, 3.4, X + 0.45, 1.6]);
  QMARK("iQ", "iQ", X + 0.45, 4.0);
  hi("iQGlow", ["iQh", "iQs", "iQd"], "#F2A200", { glow: 0.9, steady: false, freq: 1.2 });
  anchors.iBottle = A("iBottle", [XB - 0.95, 2.4, 0.3], 0, -90);
  info.I = { X, XB, XC, CY: 2.9 };
}

// ═════ 站 j：s12 晶圓（多層膜）慢轉；A 版背後顯示面板＋驅動晶片、B 版背後三支氣瓶 ═════
function stationJ() {
  const X = 1300, TOP = 0.92;
  FLOOR("j", X);
  LAY("jPed", [5, 1.0, X, 0]);
  PED("jPd", "jPed", X, 0, 4.6, 0.8);
  LAY("jWaf", [3.4, 0.6, X, TOP]);
  VC("jWafS", "jWaf", 1.6, TOP, TOP + 0.06, "si", { x: X });
  const disc = [];
  for (let k = 0; k < K; k++) { VC(`jFl${k}`, "jWaf", R2(1.6 - k * 0.12), R2(TOP + 0.06 + k * 0.07), R2(TOP + 0.06 + (k + 1) * 0.07), k % 2 ? "efFb" : "efFa", { x: X }); disc.push(`jFl${k}`); }
  for (let k = 0; k < K; k++) hi(`jW${k}`, [`jFl${k}`], "glowAC", { glow: 0.35, steady: false, freq: 0.6 });
  actions.jSpin = { type: "rotate", parts: ["jWafS", ...disc], axis: [0, 1, 0], pivot: [X, TOP, 0], rps: 0.04 };
  // A：顯示面板（深色玻璃＋源極線）＋底邊 COF＋驅動晶片
  LAY("jDrv", [5.0, 3.6, X, TOP]);
  BOX("jPanel", "jDrv", X - 2.0, X + 2.0, TOP + 1.6, TOP + 3.6, -2.0, -1.8, "efPan");
  PA("jSrcL", "jDrv", "box", [0.03, 1.8, 0.01], Array.from({ length: 7 }, (_, i) => [R2(X - 1.5 + i * 0.5), TOP + 2.6, -1.79]), "steel2");
  BOX("jCof", "jDrv", X - 0.9, X + 0.9, TOP + 0.9, TOP + 1.62, -1.82, -1.78, "cof");
  BOX("jChip", "jDrv", X - 0.6, X + 0.6, TOP + 1.05, TOP + 1.35, -1.78, -1.66, "dark");
  hi("jDrvOn", ["jChip"], "glowAC", { glow: 1.3, freq: 1.0, steady: false });
  [0, 1, 3, 5, 6].forEach((i, j) => flow(`jSig${j}`, "jDrv", [[R2(X - 1.5 + i * 0.5), TOP + 1.7, -1.77], [R2(X - 1.5 + i * 0.5), TOP + 3.5, -1.77]], { n: 3, rate: 0.8, size: 0.09, color: "#FFD34D", phase: j * 0.2 }));
  // B：三支氣瓶（不同氣體，示意）
  LAY("jBot", [4.0, 3.2, X, TOP]);
  [-1.4, 0, 1.4].forEach((dx, i) => {
    VC(`jB${i}`, "jBot", 0.38, TOP, TOP + 2.4, "steel", { x: X + dx, z: -1.7 });
    VC(`jBc${i}`, "jBot", 0.16, TOP + 2.4, TOP + 2.75, ["efJack", "dark", "lampG"][i], { x: X + dx, z: -1.7 });
  });
  hi("jBotOn", ["jBc0", "jBc1", "jBc2"], "glowAC", { glow: 0.9, freq: 0.8, steady: false });
  Object.assign(anchors, { jDrv: A("jDrv", [X, TOP + 1.35, -1.66], 0, -90), jBot: A("jBot", [X, TOP + 2.75, -1.7], 0, -90) });
  info.J = { X, CY: 2.4 };
}

// ═════ 站 k：A 版 s11＋s12「晶片做好了→螢幕小點→誰叫它們亮？」→ 下一集驅動晶片 ═════
// 左＝展示台上做好的晶圓（一格格晶片亮）；右＝立著的顯示面板（6×4 像素，每像素紅綠藍三條子像素，暗→一列列亮）；
// 面板底邊 COF 軟板＋驅動晶片（深色長條、金色接腳）；s11 問號在面板右下、指向驅動晶片；s12 next 起驅動晶片亮、訊號沿每行往上送。
function stationK() {
  const X = 1400, XW = X - 2.9, XP = X + 1.4, TOP = 0.92, U = 0.45;   // U＝面板整組抬高
  FLOOR("k", X);
  LAY("kChip", [2.8, 1.2, XW, 0]);
  PED("kPd", "kChip", XW, 0, 2.6, 0.8);
  VC("kWaf", "kChip", 1.1, TOP, TOP + 0.06, "si", { x: XW });
  const dies = [];
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (i * i + j * j <= 5) dies.push([R2(XW + i * 0.38), TOP + 0.08, R2(j * 0.38)]);
  PA("kDie", "kChip", "box", [0.32, 0.04, 0.32], dies, "efFa");
  hi("kDieOn", ["kDie"], "glowAC", { glow: 0.8, steady: false, freq: 0.6 });
  // 顯示面板（立著、面向鏡頭）＋兩支腳
  LAY("kScr", [5.4, 5.2, XP, 0]);
  BOX("kBez", "kScr", XP - 2.6, XP + 2.6, 1.35 + U, 4.65 + U, -0.32, -0.12, "dark");
  BOX("kPan", "kScr", XP - 2.45, XP + 2.45, 1.5 + U, 4.5 + U, -0.12, -0.1, "efPan");
  BOX("kLeg0", "kScr", XP - 2.2, XP - 1.95, 0, 1.35 + U, -0.27, -0.17, "steel");
  BOX("kLeg1", "kScr", XP + 1.95, XP + 2.2, 0, 1.35 + U, -0.27, -0.17, "steel");
  PA("kFoot", "kScr", "box", [0.5, 0.08, 1.1], [[XP - 2.075, 0.04, -0.2], [XP + 2.075, 0.04, -0.2]], "steel");
  const NC = 6, NR = 4, cx = (c) => XP + (c - 2.5) * 0.75, ry = (r) => 4.05 + U - r * 0.7, C3 = ["R", "G", "B"], COL = { R: "#FF3B3B", G: "#2FE36A", B: "#3B7BFF" };
  for (let r = 0; r < NR; r++) C3.forEach((c, k) => {
    PA(`kSp${c}${r}`, "kScr", "box", [0.17, 0.5, 0.03], Array.from({ length: NC }, (_, i) => [R2(cx(i) + (k - 1) * 0.21), R2(ry(r)), -0.08]), `ef${c}d`);
    hi(`kRow${c}${r}`, [`kSp${c}${r}`], COL[c], { glow: 1.4 });
  });
  // COF 軟板＋驅動晶片（面板底邊正中）
  LAY("kDrv", [1.6, 0.7, XP, 1.35]);
  BOX("kCof", "kDrv", XP - 0.75, XP + 0.75, 0.9 + U, 1.5 + U, -0.1, -0.06, "cof");
  BOX("kIc", "kDrv", XP - 0.6, XP + 0.6, 0.98 + U, 1.3 + U, -0.06, 0.1, "efChip");
  PA("kPin", "kDrv", "box", [0.05, 0.08, 0.05], Array.from({ length: 10 }, (_, i) => [R2(XP - 0.54 + i * 0.12), 0.94 + U, 0.02]), "gold");
  hi("kDrvQ", ["kIc"], "glowAC", { glow: 0.6, steady: false, freq: 1.4 });
  hi("kDrvOn", ["kIc"], "glowAC", { glow: 1.3 });
  Array.from({ length: NC }, (_, i) => flow(`kSig${i}`, "kDrv", [[XP, 1.3 + U, 0.12], [R2(cx(i)), 1.5 + U, -0.06], [R2(cx(i)), 4.3 + U, -0.06]], { n: 3, rate: 0.7, size: 0.09, color: "#FFD34D", trail: 1, phase: i * 0.15 }));
  // 大問號（面板右下，指向驅動晶片）
  LAY("kQ", [1.2, 2.2, XP + 2.95, 1.3]);
  const q = QMARK("kQ", "kQ", XP + 2.95, 3.0, 0.62, 0.3);
  hi("kQGlow", q, "#F2A200", { glow: 0.9, steady: false, freq: 1.2 });
  Object.assign(anchors, { kScr: A("kScr", [R2(XP - 1.6), 4.65 + U, -0.1], 0, -90), kDrv: A("kDrv", [XP, 1.3 + U, 0.1], 0, -90) });
  info.K = { X, XW, XP, CY: 2.4 };
}

export function build() {
  efMaterials();
  stationG();
  stationH();
  stationI();
  stationJ();
  stationK();
}
