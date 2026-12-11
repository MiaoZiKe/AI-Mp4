// 段 C＋D（s4–s6）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：d＝s4 管家＋按鍵（x 500）｜e＝s5 壓力式水位感測器（x 600）｜f＝s6 進水閥＋馬達驅動（x 700）｜備用 p（x 800）、q（x 900）
// 新材質一律 cd 開頭；gen-model.mjs 會擋「覆蓋既有材質／色票」。
// 查證（objects.md、research.md）：
//   s4 管家比喻：管家手拿步驟表（4 列）；按鍵＝按鍵帽→導電橡膠→板上接點（按下接通）→排線→MCU 輸入腳（訊號點由按鍵流向 MCU）。
//   s5 壓力式水位：桶底下方小氣室＋柔軟導氣管接到控制板上的壓力感測器（不畫浮球）；水位上升→氣室裡的空氣被壓縮→壓力沿導氣管傳到感測器
//      →感測器類比訊號線→MCU 接腳→ADC（類比轉數位）→匯流排→運算核心。進水從上方落下（重力），水面逐步上升。
//   s6 進水閥：MCU 腳→光耦合（LED 光隔離）→TRIAC 閘極；交流迴路 L（棕）→TRIAC→閥線圈→N（藍）回去，閉合；線圈剖面（銅線截面、鐵芯、活塞、彈簧），
//      通電活塞吸起、水由右側進水口經閥口往下落進桶（重力）。
//      馬達：MCU PWM 腳→閘極驅動 IC→逆變橋（3 臂 6 開關，直流＋／−母線、直流電容）→三相線 U／V／W→直驅馬達定子；
//      分流電阻→電流回授線回到 MCU（MCU 不直接推馬達）；滾筒＋馬達（外轉子磁鐵＋定子 12 齒繞線）沿軸往後拆開、整組轉 3/4 視角。
//      MCU 內部計時器（晶片正面的錶盤）到點：全部動作一起停。
import { R2, D2R, palette, materials, M, anchors, actions, info, P, LAY, BOX, VC, HXC, ZC, SPH, PA, PIPEA, FLOOR, plen, A, V, parts } from "../lib/kit.mjs";

export const SEG = "cd";
export const PREFIX = ["d", "e", "f", "p", "q"];
export const NAMES = { d: "s4 管家＋快洗鍵→MCU 接腳", e: "s5 壓力式水位感測器→ADC→核心", f: "s6 光耦合→TRIAC→進水閥、PWM→逆變橋→馬達" };

// ── 本段材質（cd 開頭）──
function cdMaterials() {
  Object.assign(palette, {
    cdLC: "#8A5A2B", cdNC: "#2F6FD6", cdLDotC: "#FFB020", cdNDotC: "#5FB2FF", cdSigC: "#FFD34D", cdDigC: "#4FD8F0", cdFbC: "#2FBF71", cdPwmC: "#B98CFF",
    cdMoldC: "#22262D", cdAdcC: "#E8862B", cdCoreC: "#3D7BD9", cdMemC: "#1FA39A", cdPcbC: "#1F6B45", cdFaceC: "#FFFDF7", cdMarkC: "#E5484D",
    cdSuitC: "#1F2A44", cdShirtC: "#F4F6F8", cdBowC: "#B3263A", cdPaperC: "#FFF8E8", cdInkC: "#5B4632", cdClipC: "#B98A55", cdQC: "#F2B632",
    cdLcdC: "#7FE3A0", cdLedC: "#FF4D4D", cdTriC: "#30343B", cdMagNC: "#D9484D", cdMagSC: "#3D7BD9", cdPhUC: "#8A5A2B", cdPhVC: "#2B2F36", cdPhWC: "#9AA6B8",
    cdDiaC: "#D8B04A", cdBusC: "#D8C88A", cdCapC: "#2F5FA8", cdOkC: "#2FBF71",
  });
  Object.assign(materials, {
    cdL: M("std", "cdLC", { rough: 0.5, metal: 0.1 }), cdN: M("std", "cdNC", { rough: 0.5, metal: 0.1 }),
    cdMold: M("std", "cdMoldC", { rough: 0.6, metal: 0.05, env: 0.25 }), cdMoldCut: M("phys", "cdMoldC", { rough: 0.3, metal: 0, clearcoat: 0.6, opacity: 0.28, env: 0.5 }),
    cdAdc: M("std", "cdAdcC", { rough: 0.35, metal: 0.2, env: 0.5 }), cdCore: M("std", "cdCoreC", { rough: 0.35, metal: 0.2, env: 0.5 }), cdMem: M("std", "cdMemC", { rough: 0.35, metal: 0.2, env: 0.5 }),
    cdBus: M("std", "cdBusC", { rough: 0.3, metal: 0.8, env: 0.7 }), cdPcb: M("std", "cdPcbC", { rough: 0.55, metal: 0.1, env: 0.2 }),
    cdFace: M("std", "cdFaceC", { rough: 0.6, metal: 0, emissive: "cdFaceC", ei: 0.15 }), cdMark: M("std", "cdMarkC", { rough: 0.4, metal: 0, emissive: "cdMarkC", ei: 0.5 }),
    cdSuit: M("std", "cdSuitC", { rough: 0.75, metal: 0.05 }), cdShirt: M("std", "cdShirtC", { rough: 0.8, metal: 0 }), cdBow: M("std", "cdBowC", { rough: 0.6, metal: 0 }),
    cdPaper: M("std", "cdPaperC", { rough: 0.9, metal: 0 }), cdInk: M("std", "cdInkC", { rough: 0.8, metal: 0 }), cdClip: M("std", "cdClipC", { rough: 0.8, metal: 0 }),
    cdQ: M("std", "cdQC", { rough: 0.45, metal: 0, emissive: "cdQC", ei: 0.2 }), cdGlass: M("phys", "cdShirtC", { rough: 0.1, metal: 0, clearcoat: 1, opacity: 0.26, env: 0.5 }),
    cdLcd: M("std", "cdLcdC", { emissive: "cdLcdC", ei: 0.7, rough: 0.4, metal: 0 }), cdLed: M("std", "cdLedC", { emissive: "cdLedC", ei: 0.25, rough: 0.4, metal: 0 }),
    cdOpto: M("phys", "cdShirtC", { rough: 0.2, metal: 0, clearcoat: 0.6, opacity: 0.45, env: 0.5 }), cdTri: M("std", "cdTriC", { rough: 0.5, metal: 0.2 }),
    cdBody: M("phys", "steel2", { rough: 0.3, metal: 0.4, opacity: 0.3, env: 0.6 }),
    cdMagN: M("std", "cdMagNC", { rough: 0.4, metal: 0.3, env: 0.4 }), cdMagS: M("std", "cdMagSC", { rough: 0.4, metal: 0.3, env: 0.4 }),
    cdPhU: M("std", "cdPhUC", { rough: 0.5, metal: 0.1 }), cdPhV: M("std", "cdPhVC", { rough: 0.5, metal: 0.1 }), cdPhW: M("std", "cdPhWC", { rough: 0.5, metal: 0.1 }),
    cdDia: M("std", "cdDiaC", { rough: 0.3, metal: 0.8, env: 0.7 }), cdCap: M("std", "cdCapC", { rough: 0.4, metal: 0.3, env: 0.4 }),
    cdOk: M("std", "cdOkC", { emissive: "cdOkC", ei: 0.6, rough: 0.4, metal: 0 }),
  });
}

// ── 本段小工具 ──
const WIRE = (id, layer, pts, r, mat) => PIPEA(id, layer, pts, r, mat, { jmat: mat });
// 流動點：v＝每秒走幾單位；drive＝停的時候慢下來、停住（「時間到就停」）
const FLOW = (id, layer, pts, color, o = {}) => {
  const L = plen(pts), n = o.n ?? Math.max(3, Math.min(10, Math.round(L / 0.55)));
  actions[id] = { type: "flow", layer, path: pts.map((p) => p.map(R2)), n, size: o.size ?? 0.09, shape: o.shape ?? "dot", rate: R2((o.v ?? 1.6) / L), color,
    rim: o.rim ?? "#1D2433", rimScale: 1.4, rimO: 0.5, trail: o.trail ?? 2, trailGap: 0.04, trailColor: color, track: false, drive: o.drive ?? true, rest: o.rest ?? 6, restO: 0.5, ...(o.x ?? {}) };
};
const HI = (id, ps, o = {}) => (actions[id] = { type: "pulse", parts: ps, color: o.color ?? "glowAC", glow: o.glow ?? 0.9, freq: 0.02, halo: o.halo ?? 0, steady: true });
const BLINK = (id, ps, o = {}) => (actions[id] = { type: "pulse", parts: ps, color: o.color ?? "glowAC", glow: o.glow ?? 1.0, freq: o.freq ?? 1.5, halo: o.halo ?? 0 });
// 方形 QFP 晶片（正面朝 +z）：本體＋四邊接腳；回傳接腳在邊上的位置（相對中心）
const QFP = (id, layer, cx, cy, half, z0, z1, mat, n = 6) => {
  BOX(`${id}B`, layer, cx - half, cx + half, cy - half, cy + half, z0, z1, mat);
  const st = (2 * half) / (n + 1), us = Array.from({ length: n }, (_, i) => R2(-half + st * (i + 1))), zc = R2((z0 + z1) / 2);
  PA(`${id}PinT`, layer, "box", [0.09, 0.22, 0.06], us.map((u) => [cx + u, cy + half + 0.11, zc]), "steel2");
  PA(`${id}PinB`, layer, "box", [0.09, 0.22, 0.06], us.map((u) => [cx + u, cy - half - 0.11, zc]), "steel2");
  PA(`${id}PinL`, layer, "box", [0.22, 0.09, 0.06], us.map((u) => [cx - half - 0.11, cy + u, zc]), "steel2");
  PA(`${id}PinR`, layer, "box", [0.22, 0.09, 0.06], us.map((u) => [cx + half + 0.11, cy + u, zc]), "steel2");
  return us;
};
// 圓弓形（水）：圓心 (0,0)、半徑 r、水面在 ys（<0）以下；回傳 poly 點
const SEGPTS = (r, ys) => { const a0 = Math.asin(ys / r), pts = []; for (let i = 0; i <= 16; i++) { const t = a0 + ((-Math.PI - 2 * a0) * i) / 16; pts.push([R2(r * Math.cos(t)), R2(r * Math.sin(t))]); } return pts; };
// 指定零件繞直立軸（過 c）轉 deg 度（3/4 視角）；位置、複製點一起轉，零件幾何用 yaw 欄位；回傳點的轉換函式
const GYAW = (ids, c, deg) => {
  const t = deg * D2R, cs = Math.cos(t), sn = Math.sin(t), set = new Set(ids);
  const rp = (p) => [R2(c[0] + (p[0] - c[0]) * cs + (p[2] - c[2]) * sn), p[1], R2(c[2] - (p[0] - c[0]) * sn + (p[2] - c[2]) * cs)];
  for (const q of parts) if (set.has(q.id)) {
    if (q.at) { q.at = q.at.map((a) => rp([q.pos[0] + a[0], q.pos[1] + a[1], q.pos[2] + (a[2] ?? 0)])).map((w) => [w[0], R2(w[1] - q.pos[1]), w[2]]); q.pos = [0, q.pos[1], 0]; }
    else q.pos = rp(q.pos);
    q.yaw = (q.yaw ?? 0) + deg;
  }
  return rp;
};

// ═════ 站 d：管家（拿步驟表）＋洗衣機操作面板（快洗鍵剖面：按鍵帽→導電橡膠→接點）＋排線→MCU 輸入腳 ═════
function stationD() {
  const X = 500;
  FLOOR("d", X);
  // ── 管家（站在左邊，面向鏡頭）：皮鞋、西裝褲、燕尾服、白襯衫、紅領結、背心鈕扣、頭、頭髮、眼睛、嘴；左手放下、右手拿步驟表
  LAY("dBut", [3.6, 1.6, X - 2.1, 0.2]);
  const bx = X - 2.7;
  BOX("dShoeL", "dBut", bx - 0.55, bx - 0.08, 0, 0.18, -0.2, 0.38, "dark"); BOX("dShoeR", "dBut", bx + 0.08, bx + 0.55, 0, 0.18, -0.2, 0.38, "dark");
  BOX("dLegL", "dBut", bx - 0.5, bx - 0.08, 0.18, 2.05, -0.2, 0.2, "cdSuit"); BOX("dLegR", "dBut", bx + 0.08, bx + 0.5, 0.18, 2.05, -0.2, 0.2, "cdSuit");
  BOX("dTorso", "dBut", bx - 0.72, bx + 0.72, 2.0, 3.95, -0.32, 0.3, "cdSuit");
  BOX("dTail", "dBut", bx - 0.62, bx + 0.62, 1.25, 2.1, -0.34, -0.22, "cdSuit");
  P({ id: "dShirt", layer: "dBut", shape: "poly", pts: [[-0.3, 0.55], [0.3, 0.55], [0, -0.55]], size: [0.6, 1.1, 0.03], pos: [bx, 3.4, 0.31], mat: "cdShirt" });
  P({ id: "dBowL", layer: "dBut", shape: "poly", pts: [[0, 0], [-0.26, 0.13], [-0.26, -0.13]], size: [0.26, 0.26, 0.06], pos: [bx, 3.8, 0.34], mat: "cdBow" });
  P({ id: "dBowR", layer: "dBut", shape: "poly", pts: [[0, 0], [0.26, 0.13], [0.26, -0.13]], size: [0.26, 0.26, 0.06], pos: [bx, 3.8, 0.34], mat: "cdBow" });
  SPH("dBowK", "dBut", 0.07, bx, 3.8, 0.37, "cdBow");
  PA("dVestBtn", "dBut", "sphere", [0.055], [[bx, 2.65, 0.31], [bx, 2.35, 0.31]], "gold");
  VC("dNeck", "dBut", 0.17, 3.95, 4.15, "skin", { x: bx, z: 0 });
  SPH("dHead", "dBut", 0.48, bx, 4.58, 0, "skin");
  SPH("dHair", "dBut", 0.47, bx, 4.74, -0.1, "hair");
  PA("dEye", "dBut", "sphere", [0.055], [[bx - 0.16, 4.64, 0.44], [bx + 0.16, 4.64, 0.44]], "dark");
  BOX("dMouth", "dBut", bx - 0.12, bx + 0.12, 4.38, 4.42, 0.44, 0.46, "cdBow");
  BOX("dArmL", "dBut", bx - 0.98, bx - 0.72, 2.25, 3.9, -0.13, 0.13, "cdSuit"); SPH("dHandL", "dBut", 0.15, bx - 0.85, 2.12, 0, "skin");
  BOX("dArmRU", "dBut", bx + 0.72, bx + 0.98, 3.0, 3.9, -0.13, 0.13, "cdSuit");
  BOX("dArmRF", "dBut", bx + 0.72, bx + 0.98, 2.95, 3.2, -0.13, 0.55, "cdSuit");
  SPH("dHandR", "dBut", 0.15, bx + 0.92, 3.02, 0.6, "skin");
  // 步驟表（夾板＋紙＋夾子＋4 列：勾選框＋字條）；第一列底色會亮（目前這一步）
  const cx0 = bx + 0.95, cx1 = bx + 2.35, cz = 0.62;
  BOX("dClip", "dBut", cx0, cx1, 2.1, 4.05, cz, cz + 0.06, "cdClip");
  BOX("dPaper", "dBut", cx0 + 0.08, cx1 - 0.08, 2.18, 3.88, cz + 0.06, cz + 0.08, "cdPaper");
  BOX("dClipM", "dBut", (cx0 + cx1) / 2 - 0.28, (cx0 + cx1) / 2 + 0.28, 3.85, 4.12, cz + 0.04, cz + 0.13, "steel2");
  const RY = [3.5, 3.1, 2.7, 2.3], LEN = [0.8, 0.62, 0.72, 0.55];
  RY.forEach((y, i) => {
    BOX(`dRow${i}`, "dBut", cx0 + 0.12, cx1 - 0.12, y - 0.15, y + 0.15, cz + 0.08, cz + 0.09, "cdPaper");
    BOX(`dBoxk${i}`, "dBut", cx0 + 0.2, cx0 + 0.38, y - 0.09, y + 0.09, cz + 0.09, cz + 0.11, "cdInk");
    BOX(`dText${i}`, "dBut", cx0 + 0.5, cx0 + 0.5 + LEN[i], y - 0.04, y + 0.04, cz + 0.09, cz + 0.11, "cdInk");
  });
  // 第一列打勾（綠勾，訊號到 MCU 後出現）
  LAY("dTick", [0.4, 0.2, cx0 + 0.29, cz]);
  P({ id: "dTick0", layer: "dTick", shape: "box", size: [0.12, 0.04, 0.03], rot: [0, 0, -45], pos: [R2(cx0 + 0.25), RY[0] - 0.01, cz + 0.13], mat: "cdOk" });
  P({ id: "dTick1", layer: "dTick", shape: "box", size: [0.26, 0.04, 0.03], rot: [0, 0, 50], pos: [R2(cx0 + 0.36), RY[0] + 0.05, cz + 0.13], mat: "cdOk" });
  // 管家輕微呼吸（細微流動）
  actions.dBreath = { type: "vibrate", parts: ["dTorso", "dTail", "dShirt", "dBowL", "dBowR", "dBowK", "dVestBtn", "dNeck", "dHead", "dHair", "dEye", "dMouth", "dArmL", "dHandL", "dArmRU", "dArmRF", "dHandR",
    "dClip", "dPaper", "dClipM", ...RY.flatMap((_, i) => [`dRow${i}`, `dBoxk${i}`, `dText${i}`])], axis: [0, 1, 0], amp: 0.025, freq: 0.45 };
  // ── 洗衣機操作面板（右上；正面半透明，看得到按鍵下方的導電橡膠與接點）
  LAY("dMain", [4.2, 1.2, X + 1.9, -0.3]);
  const PX0 = X + 0.2, PX1 = X + 3.7, PY0 = 4.6, PY1 = 6.2, BY = 5.25;
  BOX("dPanB", "dMain", PX0, PX1, PY0, PY1, -0.72, -0.62, "panel2");
  BOX("dPanT", "dMain", PX0, PX1, PY1 - 0.06, PY1, -0.72, 0.06, "panel"); BOX("dPanBo", "dMain", PX0, PX1, PY0, PY0 + 0.06, -0.72, 0.06, "panel");
  BOX("dPanL", "dMain", PX0, PX0 + 0.06, PY0, PY1, -0.72, 0.06, "panel"); BOX("dPanR", "dMain", PX1 - 0.06, PX1, PY0, PY1, -0.72, 0.06, "panel");
  BOX("dPanG", "dMain", PX0 + 0.06, PX1 - 0.06, PY0 + 0.06, PY1 - 0.06, 0.0, 0.04, "cdGlass");
  BOX("dKeyPcb", "dMain", PX0 + 0.1, PX1 - 0.1, PY0 + 0.1, PY1 - 0.1, -0.62, -0.56, "cdPcb");
  P({ id: "dKnob", layer: "dMain", shape: "cyl", size: [0.36, 0.3], pos: [X + 0.75, 5.45, 0.18], mat: "steel2" });
  BOX("dKnobMk", "dMain", X + 0.72, X + 0.78, 5.5, 5.75, 0.33, 0.35, "dark");
  BOX("dLcdF", "dMain", X + 2.75, X + 3.55, 5.55, 6.0, 0.04, 0.08, "dark");
  BOX("dLcd", "dMain", X + 2.82, X + 3.48, 5.6, 5.95, 0.08, 0.09, "cdLcd");
  // 按鍵（標準、脫水、快洗）：板上接點（兩片金）；標準、脫水的鍵帽＋桿＋導電橡膠在本層，快洗在可按的 dBtn 層
  const KX = [X + 1.45, X + 2.0, X + 2.55], QX = KX[2];
  KX.forEach((x, i) => { PA(`dPad${i}`, "dMain", "cyl", [0.11, 0.02], [[x - 0.07, BY, -0.55], [x + 0.07, BY, -0.55]], "padAu"); });
  for (const i of [0, 1]) {
    P({ id: `dCap${i}`, layer: "dMain", shape: "cyl", size: [0.2, 0.22], pos: [KX[i], BY, 0.15], mat: "panel" });
    ZC(`dStem${i}`, "dMain", 0.05, -0.32, 0.04, KX[i], BY, "panel");
    SPH(`dDome${i}`, "dMain", 0.16, KX[i], BY, -0.4, "rubber");
  }
  LAY("dBtn", [0.5, 0.9, QX, -0.1]);
  P({ id: "dCapQ", layer: "dBtn", shape: "cyl", size: [0.22, 0.24], pos: [QX, BY, 0.16], mat: "cdQ" });
  ZC("dStemQ", "dBtn", 0.05, -0.32, 0.04, QX, BY, "panel");
  SPH("dDomeQ", "dBtn", 0.16, QX, BY, -0.4, "rubber");
  // 排線（面板下緣→MCU 小板上緣）＋ MCU 小板（直立、面向鏡頭）＋ MCU（四邊接腳）、晶振、電容、走線
  BOX("dRibbon", "dMain", QX - 0.35, QX + 0.15, 3.85, PY0, -0.62, -0.58, "silk");
  const MX = X + 2.0, MY = 2.55;
  BOX("dBoard", "dMain", X + 0.6, X + 3.5, 1.2, 3.9, -0.66, -0.56, "cdPcb");
  const us = QFP("dMcu", "dMain", MX, MY, 0.62, -0.56, -0.4, "cdMold", 6);
  P({ id: "dMcuDot", layer: "dMain", shape: "cyl", size: [0.07, 0.02], pos: [MX - 0.45, MY + 0.45, -0.39], mat: "steel2" });
  PA("dTr", "dMain", "box", [0.04, 0.5, 0.01], [-0.8, -0.5, 0.6, 0.9].map((dx) => [MX + dx, MY - 1.0, -0.555]), "cuB");
  BOX("dXtal", "dMain", X + 0.8, X + 1.15, 1.45, 1.75, -0.56, -0.44, "steel2");
  PA("dCapM", "dMain", "box", [0.2, 0.12, 0.1], [[X + 3.1, 1.6, -0.5], [X + 3.1, 3.4, -0.5]], "ceram");
  // 訊號：接點→排線→板上走線→MCU 上排第 5 腳（輸入腳）
  const pinX = R2(MX + us[4]), PIN = [pinX, R2(MY + 0.62 + 0.11), -0.48];
  P({ id: "dPinQ", layer: "dMain", shape: "box", size: [0.12, 0.26, 0.08], pos: PIN, mat: "steel2" });
  BOX("dTrQ", "dMain", pinX - 0.03, pinX + 0.03, MY + 0.85, 3.85, -0.56, -0.55, "cuB");
  BOX("dTrQ2", "dMain", Math.min(pinX, QX - 0.1) - 0.03, Math.max(pinX, QX - 0.1) + 0.03, 3.82, 3.88, -0.56, -0.55, "cuB");
  const sig = [[QX, BY, -0.53], [QX - 0.1, BY - 0.25, -0.53], [QX - 0.1, 3.85, -0.53], [pinX, 3.85, -0.53], [pinX, PIN[1] + 0.1, -0.45]];
  FLOW("dSig", "dMain", sig, "cdSigC", { v: 1.6, size: 0.1, n: 5 });
  HI("dPadHi", ["dPad2"], { glow: 1.0 });
  HI("dPinHi", ["dPinQ"], { glow: 1.2 });
  BLINK("dMcuGlow", ["dMcuB"], { glow: 0.3, freq: 1.2 });
  HI("dRow0Hi", ["dRow0"], { glow: 0.8 });
  BLINK("dLcdBlink", ["dLcd"], { color: "cdLcdC", glow: 0.5, freq: 1.0 });
  // MCU 左排第 2 腳→板邊→往前→步驟表右下（訊號線：MCU 照這張表做事）
  const lk = [[R2(MX - 0.73), R2(MY + us[1]), -0.48], [X + 0.4, R2(MY + us[1]), -0.48], [X + 0.4, 2.35, 0.66], [R2(cx1 - 0.02), 2.35, 0.66]];
  WIRE("dLinkW", "dMain", lk, 0.035, "cuB");
  FLOW("dLink", "dMain", lk, "cdSigC", { v: 1.4, size: 0.09, n: 4 });
  [1, 2, 3].forEach((i) => HI(`dRow${i}Hi`, [`dRow${i}`], { glow: 0.55 }));
  Object.assign(anchors, { dButler: A("dBut", [bx, 5.1, 0], 0, -90), dMcu: A("dMain", [MX, MY + 0.8, -0.4], 0, -90) });
  info.D = { X, CY: 3.1 };
}

// ═════ 站 e：壓力式水位感測（電路圖）：桶（正面）＋靜止低水位＋氣室＋導氣管＋壓力感測器＋MCU（ADC→核心）═════
function stationE() {
  const X = 600;
  FLOOR("e", X);
  LAY("eMain", [8, 3, X - 0.2, 0]);
  const TX = X - 1.7, TY = 5.5, RO = 2.2, RI = 2.06, TD = 2.4;
  // 外桶（半透明，看得到水）：桶身、後蓋、前緣
  P({ id: "eTub", layer: "eMain", shape: "tube", size: [RO, RI, TD], pos: [TX, TY, 0], mat: "steelCut" });
  P({ id: "eTubB", layer: "eMain", shape: "cyl", size: [RO, 0.08], pos: [TX, TY, -TD / 2], mat: "steelCut" });
  P({ id: "eTubLip", layer: "eMain", shape: "tube", size: [RO + 0.06, RI - 0.12, 0.1], pos: [TX, TY, TD / 2], mat: "steel2" });
  // 桶底下方小氣室（半透明）＋頸管；導氣管（柔軟透明）沿右側往上到壓力感測器
  const CHX = X - 1.0, CH0 = 2.25, CH1 = 3.0, neckTop = R2(TY - Math.sqrt(RI * RI - (CHX - TX) ** 2) + 0.05);
  BOX("eCham", "eMain", CHX - 0.38, CHX + 0.38, CH0, CH1, -0.32, 0.32, "pipeCl");
  BOX("eChamT", "eMain", CHX - 0.42, CHX + 0.42, CH1 - 0.03, CH1 + 0.03, -0.36, 0.36, "steel2");
  VC("eNeck", "eMain", 0.13, CH1, neckTop, "pipeCl", { x: CHX, z: 0 });
  const SX = X + 1.7, SY = 7.6;
  const tube = [[CHX + 0.38, 2.75, 0], [X + 0.75, 2.75, 0], [X + 0.75, SY, 0], [SX - 0.42, SY, 0]];
  WIRE("eAirT", "eMain", tube, 0.085, "pipeCl");
  // 壓力感測器（控制板上）：小板、金屬殼、膜片、進氣嘴、3 支腳、電阻
  BOX("eSPcb", "eMain", SX - 0.55, SX + 0.95, SY - 0.85, SY + 0.65, -0.3, -0.2, "cdPcb");
  P({ id: "eSens", layer: "eMain", shape: "cyl", size: [0.4, 0.42], pos: [SX, SY, 0.0], mat: "steel2" });
  P({ id: "eDia", layer: "eMain", shape: "cyl", size: [0.3, 0.03], pos: [SX, SY, 0.22], mat: "cdDia" });
  HXC("eNip", "eMain", 0.1, SX - 0.48, SX - 0.36, SY, 0, "steel2");
  PA("eSLeg", "eMain", "box", [0.05, 0.3, 0.05], [-0.15, 0, 0.15].map((d) => [SX + d, SY - 0.52, -0.15]), "steel2");
  BOX("eSRes", "eMain", SX + 0.5, SX + 0.8, SY + 0.1, SY + 0.25, -0.2, -0.12, "ceram");
  // MCU（上蓋半透明看得到晶粒：ADC＝橘、運算核心＝藍、記憶體＝青、GPIO、匯流排）
  const MX = X + 2.35, MY = 4.4, MH = 0.95;
  BOX("eMcuBot", "eMain", MX - MH, MX + MH, MY - MH, MY + MH, -0.3, 0.0, "cdMold");
  BOX("eMcuTop", "eMain", MX - MH, MX + MH, MY - MH, MY + MH, 0.0, 0.2, "cdMoldCut");
  const st = (2 * MH) / 7, us = Array.from({ length: 6 }, (_, i) => R2(-MH + st * (i + 1)));
  PA("eMPinT", "eMain", "box", [0.09, 0.22, 0.06], us.filter((_, i) => i !== 1).map((u) => [MX + u, MY + MH + 0.11, -0.05]), "steel2");
  PA("eMPinB", "eMain", "box", [0.09, 0.22, 0.06], us.map((u) => [MX + u, MY - MH - 0.11, -0.05]), "steel2");
  PA("eMPinL", "eMain", "box", [0.22, 0.09, 0.06], us.map((u) => [MX - MH - 0.11, MY + u, -0.05]), "steel2");
  PA("eMPinR", "eMain", "box", [0.22, 0.09, 0.06], us.map((u) => [MX + MH + 0.11, MY + u, -0.05]), "steel2");
  BOX("eDie", "eMain", MX - 0.72, MX + 0.72, MY - 0.72, MY + 0.72, 0.0, 0.04, "si");
  BOX("eAdc", "eMain", MX - 0.62, MX - 0.08, MY + 0.18, MY + 0.62, 0.04, 0.1, "cdAdc");
  BOX("eCore", "eMain", MX + 0.06, MX + 0.62, MY - 0.62, MY + 0.0, 0.04, 0.1, "cdCore");
  BOX("eMem", "eMain", MX - 0.62, MX - 0.08, MY - 0.62, MY + 0.0, 0.04, 0.1, "cdMem");
  BOX("eGpio", "eMain", MX + 0.06, MX + 0.62, MY + 0.18, MY + 0.62, 0.04, 0.1, "cdAdc");
  BOX("eBusH", "eMain", MX - 0.62, MX + 0.62, MY + 0.06, MY + 0.12, 0.04, 0.08, "cdBus");
  BOX("eBusV", "eMain", MX - 0.03, MX + 0.01, MY - 0.62, MY + 0.62, 0.04, 0.08, "cdBus");
  // 感測器訊號線（類比）：感測器小板下緣→MCU 上排第 2 腳→打線→ADC
  const pin = R2(MX + us[1]);
  P({ id: "ePinA", layer: "eMain", shape: "box", size: [0.12, 0.26, 0.08], pos: [pin, R2(MY + MH + 0.11), -0.05], mat: "steel2" });
  const sl = [[SX, SY - 0.85, -0.2], [SX, 6.3, -0.2], [pin, 6.3, -0.2], [pin, R2(MY + MH + 0.22), -0.05]];
  WIRE("eSigW", "eMain", sl, 0.04, "cuB");
  // ── 水：閥還沒開，桶底只有靜止的低水位（上次留下的少量水）；氣室裡的水也只到底部一點點＝管內空氣幾乎沒被壓縮＝感測器讀到「水位低」
  P({ id: "eWat", layer: "eMain", shape: "poly", pts: SEGPTS(RI - 0.04, -1.8), size: [RI, RI, TD - 0.2], pos: [TX, TY, 0], mat: "water" });
  BOX("eWch", "eMain", CHX - 0.33, CHX + 0.33, CH0 + 0.05, CH0 + 0.14, -0.27, 0.27, "water");
  // ── 動作
  FLOW("eAirPipe", "eMain", tube, "#FFFFFF", { shape: "arrow", size: 0.11, v: 0.45, n: 3, rim: "#2F6FB5" });   // 壓力小：箭頭少、慢
  FLOW("eSig", "eMain", [...sl.slice(0, -1), [pin, R2(MY + MH + 0.1), 0.06], [MX - 0.35, MY + 0.42, 0.12]], "cdSigC", { v: 1.4, size: 0.1, n: 6 });
  FLOW("eDig", "eMain", [[MX - 0.35, MY + 0.3, 0.13], [MX - 0.02, MY + 0.09, 0.13], [MX + 0.34, MY - 0.3, 0.13]], "cdDigC", { v: 0.9, size: 0.08, n: 4, shape: "arrow" });
  HI("eDiaHi", ["eDia"], { glow: 1.0 });
  HI("eAdcHi", ["eAdc"], { glow: 0.9 });
  BLINK("eCoreHi", ["eCore"], { glow: 0.9, freq: 1.4 });
  Object.assign(anchors, { eSens: A("eMain", [SX, SY + 0.42, 0], 0, -90), eAdc: A("eMain", [MX - 0.35, MY + 0.62, 0.1], 0, -90) });
  info.E = { X, CY: 5.6 };
}

// ═════ 站 f：控制輸出（電路圖）：MCU（正面計時器錶盤）→光耦合→TRIAC→進水閥線圈（L／N 迴路）；PWM→閘極驅動→逆變橋→三相→直驅馬達（拆開）＋電流回授 ═════
// ═════ 站 f：控制輸出（電路圖，兩鏡錯開）═════
// 層：fCore＝MCU（正面計時器）＋桶／滾筒（兩鏡都在）｜fValve＝閥路（光耦合、TRIAC、交流端子 L／N＋交流記號、L／N 迴路、進水閥線圈剖面、進水管、出水管；鏡一）
//     fPlg＝活塞＋橡膠墊（吸起）｜fWtr＝水流（開閥那段才出現）｜fW0–fW4＝桶裡水位（開閥後逐階上升）
//     fDrv＝馬達路（PWM 線、閘極驅動、逆變橋、母線、電容、分流電阻、三相線、電流回授；鏡二）｜fMot＝直驅馬達拆開（軸、外轉子、定子、接點；鏡二）
// 字母 L／N 與交流「～」用小方塊拼成的立體記號（不是文字貼圖）。
function stationF() {
  const X = 700;
  FLOOR("f", X);
  LAY("fCore", [10, 4, X - 0.6, -0.6]); LAY("fValve", [7, 2, X + 0.6, 0]); LAY("fDrv", [8, 2, X + 0.6, 0.2]); LAY("fMot", [3, 3, X + 4.5, -2.2]);
  // ── MCU（左中）：本體＋四邊接腳＋正面計時器錶盤（12 刻度、紅色到點記號、指針）
  const MX = X - 3.6, MY = 5.3, MH = 1.0;
  const us = QFP("fMcu", "fCore", MX, MY, MH, -0.2, 0.2, "cdMold", 6);
  P({ id: "fFace", layer: "fCore", shape: "cyl", size: [0.66, 0.03], pos: [MX, MY, 0.22], mat: "cdFace" });
  PA("fTick", "fCore", "box", [0.04, 0.12, 0.02], Array.from({ length: 12 }, (_, i) => { const t = i * 30 * D2R; return [MX + 0.55 * Math.sin(t), MY + 0.55 * Math.cos(t), 0.245]; }), "cdInk");
  BOX("fMark", "fCore", MX - 0.07, MX + 0.07, MY + 0.44, MY + 0.64, 0.24, 0.26, "cdMark");
  P({ id: "fHand", layer: "fCore", shape: "box", size: [0.07, 0.5, 0.025], pos: [MX, MY + 0.23, 0.265], mat: "dark" });
  P({ id: "fHub", layer: "fCore", shape: "cyl", size: [0.07, 0.04], pos: [MX, MY, 0.27], mat: "dark" });
  const pinT = R2(MX + us[4]), pinB = R2(MX + us[3]), pinF = R2(MX + us[0]);
  // ── 閥路：MCU 上排腳→光耦合（放大：LED＋光敏元件，光隔離）→TRIAC（放大）閘極
  const V_ = "fValve", OY = 8.1, OX = X - 1.55, TRX = X + 0.25;
  WIRE("fGateW", V_, [[pinT, MY + MH + 0.22, 0], [pinT, OY, 0], [OX - 0.5, OY, 0]], 0.04, "cuB");
  BOX("fOpto", V_, OX - 0.5, OX + 0.5, OY - 0.4, OY + 0.4, -0.2, 0.2, "cdOpto");
  SPH("fLed", V_, 0.13, OX - 0.22, OY, 0, "cdLed");
  BOX("fPhoto", V_, OX + 0.12, OX + 0.32, OY - 0.13, OY + 0.13, -0.08, 0.08, "dark");
  PA("fOptoPin", V_, "box", [0.07, 0.18, 0.07], [[OX - 0.25, OY + 0.49, 0], [OX + 0.25, OY + 0.49, 0], [OX - 0.25, OY - 0.49, 0], [OX + 0.25, OY - 0.49, 0]], "steel2");
  WIRE("fGateW2", V_, [[OX + 0.5, OY, 0], [TRX - 0.45, OY, 0]], 0.04, "cuB");
  BOX("fTriac", V_, TRX - 0.45, TRX + 0.45, OY - 0.5, OY + 0.5, -0.14, 0.14, "cdTri");
  BOX("fTriacTab", V_, TRX - 0.45, TRX + 0.45, OY + 0.5, OY + 1.0, -0.16, -0.1, "steel2");
  P({ id: "fTriacH", layer: V_, shape: "cyl", size: [0.11, 0.08], pos: [TRX, OY + 0.75, -0.1], mat: "dark" });
  // ── 進水閥（線圈剖面）：軛鐵、線圈銅線截面（左右各 3 排）、骨架、固定鐵芯、彈簧；活塞＋橡膠墊（fPlg）；閥體（半透明）、閥座、進水口、進水管（管裡有水）、出水管
  const VX = X + 2.3, VY0 = 8.6, VY1 = 9.6;
  BOX("fYokeL", V_, VX - 0.72, VX - 0.62, VY0 - 0.1, VY1 + 0.15, -0.36, 0.36, "steel"); BOX("fYokeR", V_, VX + 0.62, VX + 0.72, VY0 - 0.1, VY1 + 0.15, -0.36, 0.36, "steel");
  BOX("fYokeT", V_, VX - 0.72, VX + 0.72, VY1 + 0.05, VY1 + 0.15, -0.36, 0.36, "steel");
  const wy = Array.from({ length: 8 }, (_, i) => R2(VY0 + 0.07 + i * 0.12));
  PA("fCoilL", V_, "cyl", [0.05, 0.66], wy.flatMap((y) => [[VX - 0.53, y, 0], [VX - 0.42, y, 0], [VX - 0.31, y, 0]]), "cu");
  PA("fCoilR", V_, "cyl", [0.05, 0.66], wy.flatMap((y) => [[VX + 0.31, y, 0], [VX + 0.42, y, 0], [VX + 0.53, y, 0]]), "cu");
  BOX("fBobL", V_, VX - 0.25, VX - 0.21, VY0, VY1, -0.34, 0.34, "panel"); BOX("fBobR", V_, VX + 0.21, VX + 0.25, VY0, VY1, -0.34, 0.34, "panel");
  BOX("fBobBk", V_, VX - 0.6, VX + 0.6, VY0, VY1, -0.36, -0.34, "panel2");
  BOX("fCore0", V_, VX - 0.19, VX + 0.19, VY1 - 0.3, VY1 + 0.05, -0.19, 0.19, "steel");
  PA("fSpring", V_, "tube", [0.13, 0.1, 0.04], [0, 1, 2].map((i) => [VX, R2(VY1 - 0.36 - i * 0.07), 0]), "steel2", { rot: V });
  LAY("fPlg", [0.5, 0.5, VX, 0]);
  BOX("fPlunger", "fPlg", VX - 0.17, VX + 0.17, 8.37, VY1 - 0.55, -0.17, 0.17, "steel2");
  BOX("fSeal", "fPlg", VX - 0.2, VX + 0.2, 8.29, 8.37, -0.2, 0.2, "rubber");
  const BYb = 7.4, BYt = 8.5, IY = 7.95, HOSE1 = VX + 1.9;
  BOX("fBody", V_, VX - 0.8, VX + 0.8, BYb, BYt, -0.4, 0.4, "cdBody");
  P({ id: "fSeat", layer: V_, shape: "tube", size: [0.2, 0.12, 0.86], rot: V, pos: [VX, R2((BYb + 8.28) / 2), 0], mat: "steel" });
  HXC("fInPort", V_, 0.2, VX + 0.8, VX + 1.1, IY, 0, "steel2");
  HXC("fHose", V_, 0.17, VX + 1.1, HOSE1, IY, 0, "pipeCl");
  HXC("fHoseW", V_, 0.12, VX + 1.1, HOSE1, IY, 0, "water");     // 管裡有水（有水壓、閥關著時不流）
  // ── 交流端子台（L 棕、N 藍，立體字母）＋交流記號「～」；迴路：L→TRIAC MT2→MT1→線圈下引線…線圈上引線→N 回端子台（閉合）
  const KX = X - 1.3, KY = 9.75;
  BOX("fTerm", V_, KX - 0.6, KX + 0.6, KY - 0.32, KY + 0.32, -0.25, 0.25, "pipeGreen");
  PA("fScrew", V_, "cyl", [0.12, 0.06], [[KX - 0.28, KY + 0.08, 0.27], [KX + 0.28, KY + 0.08, 0.27]], "steel2");
  const zf = 0.29, s = 0.16, lx = KX + 0.12, nx = KX - 0.44, ly = KY - 0.22;
  BOX("fLtrL1", V_, lx, lx + 0.04, ly, ly + s, zf, zf + 0.03, "cdL"); BOX("fLtrL2", V_, lx, lx + 0.11, ly, ly + 0.04, zf, zf + 0.03, "cdL");
  BOX("fLtrN1", V_, nx, nx + 0.04, ly, ly + s, zf, zf + 0.03, "cdN"); BOX("fLtrN3", V_, nx + 0.1, nx + 0.14, ly, ly + s, zf, zf + 0.03, "cdN");
  P({ id: "fLtrN2", layer: V_, shape: "box", size: [0.04, 0.2, 0.03], rot: [0, 0, 32], pos: [R2(nx + 0.07), R2(ly + s / 2), zf + 0.015], mat: "cdN" });
  // 交流記號：端子台左邊一個小圓牌，上面一條正弦（小方塊排成）
  const AX0 = KX - 1.05;
  P({ id: "fAcDisk", layer: V_, shape: "cyl", size: [0.3, 0.06], pos: [AX0, KY, 0.0], mat: "cdFace" });
  PA("fAcWave", V_, "box", [0.05, 0.05, 0.03], Array.from({ length: 9 }, (_, i) => { const u = -0.2 + i * 0.05; return [R2(AX0 + u), R2(KY + 0.09 * Math.sin((u / 0.2) * Math.PI)), 0.05]; }), "dark");
  WIRE("fAcW", V_, [[AX0 + 0.3, KY, 0], [KX - 0.6, KY, 0]], 0.03, "steel2");
  const pL = [[KX + 0.28, KY + 0.32, 0], [KX + 0.28, 10.2, 0], [TRX, 10.2, 0], [TRX, OY + 1.0, 0]];
  const pT = [[TRX, OY + 1.0, 0.18], [TRX, OY - 0.5, 0.18]];
  const pM = [[TRX, OY - 0.5, 0], [TRX, 7.25, 0], [X + 1.25, 7.25, 0], [X + 1.25, 8.75, 0], [VX - 0.72, 8.75, 0]];
  const pC = [[VX - 0.62, 8.75, 0.4], [VX - 0.42, 8.75, 0.4], [VX - 0.42, VY1 - 0.05, 0.4], [VX, VY1 + 0.15, 0.4]];
  const pN = [[VX, VY1 + 0.15, 0], [VX, 10.55, 0], [KX - 0.28, 10.55, 0], [KX - 0.28, KY + 0.32, 0]];
  WIRE("fWL", V_, pL, 0.06, "cdL"); WIRE("fWM", V_, pM, 0.06, "cdL"); WIRE("fWN", V_, pN, 0.06, "cdN");
  FLOW("fLFlow", V_, [...pL, ...pT.slice(1), ...pM.slice(1)], "cdLDotC", { rest: 0, v: 1.8, size: 0.11, rim: "#5A3A1A" });
  FLOW("fCFlow", V_, pC, "cdLDotC", { rest: 0, v: 1.0, size: 0.09, n: 3, rim: "#5A3A1A" });
  FLOW("fNFlow", V_, pN, "cdNDotC", { rest: 0, v: 1.8, size: 0.11, rim: "#1D3A7A" });
  FLOW("fGate", V_, [[pinT, MY + MH + 0.22, 0.07], [pinT, OY, 0.07], [OX - 0.22, OY, 0.07]], "cdSigC", { rest: 0, v: 1.6, size: 0.1, n: 4 });
  FLOW("fLight", V_, [[OX - 0.08, OY, 0.0], [OX + 0.12, OY, 0.0]], "cdLedC", { rest: 0, v: 0.5, size: 0.07, n: 2, trail: 0, rim: "#FFFFFF" });
  FLOW("fGate2", V_, [[OX + 0.5, OY, 0.07], [TRX - 0.45, OY, 0.07]], "cdSigC", { rest: 0, v: 1.2, size: 0.09, n: 2 });
  // ── 桶＋滾筒（fCore）＋直驅馬達（fMot，沿軸往後拆開）；整組 yaw −50° 成 3/4
  const TX = VX, TY = 5.4, RO = 1.8, RI = 1.69, TD = 2.2;
  VC("fOut", V_, 0.14, TY + RO - 0.05, BYb, "pipeCl", { x: VX, z: 0 });
  const n0 = parts.length;
  P({ id: "fTub", layer: "fCore", shape: "tube", size: [RO, RI, TD], pos: [TX, TY, 0], mat: "steelCut" });
  P({ id: "fTubB", layer: "fCore", shape: "cyl", size: [RO, 0.06], pos: [TX, TY, -TD / 2], mat: "steelCut" });
  P({ id: "fTubLip", layer: "fCore", shape: "tube", size: [RO + 0.05, RI - 0.1, 0.1], pos: [TX, TY, TD / 2], mat: "steel2" });
  const LVF = [-1.45, -1.25, -1.05, -0.85, -0.65];
  LVF.forEach((ys, i) => { LAY(`fW${i}`, [3.6, 2.2, TX, 0]); P({ id: `fWat${i}`, layer: `fW${i}`, shape: "poly", pts: SEGPTS(RI - 0.04, ys), size: [RI, RI, TD - 0.2], pos: [TX, TY, 0], mat: "water" }); });
  const drum = [];
  const DP = (o) => { drum.push(o.id); return P(o); };
  DP({ id: "fDrum", layer: "fCore", shape: "tube", size: [1.55, 1.48, 1.9], pos: [TX, TY, 0.05], mat: "steel2" });
  [90, 210, 330].forEach((a, i) => { const t = a * D2R; DP({ id: `fLift${i}`, layer: "fCore", shape: "box", size: [0.26, 0.3, 1.7], rot: [0, 0, a], pos: [R2(TX + 1.35 * Math.cos(t)), R2(TY + 1.35 * Math.sin(t)), 0.05], mat: "steel" }); });
  [30, 150, 270].forEach((a, i) => { const t = a * D2R; DP({ id: `fSpd${i}`, layer: "fCore", shape: "box", size: [1.45, 0.15, 0.08], rot: [0, 0, a], pos: [R2(TX + 0.72 * Math.cos(t)), R2(TY + 0.72 * Math.sin(t)), -0.9], mat: "steel" }); });
  DP({ id: "fHubD", layer: "fCore", shape: "cyl", size: [0.2, 0.12], pos: [TX, TY, -0.92], mat: "steel" });
  const rotor = [], Mo = "fMot";
  ZC("fShaft", Mo, 0.09, -3.9, -1.1, TX, TY, "steel2"); rotor.push("fShaft");
  const RZ = -2.35, SZ = -3.5;
  P({ id: "fRotor", layer: Mo, shape: "tube", size: [1.0, 0.87, 0.36], pos: [TX, TY, RZ], mat: "steel" }); rotor.push("fRotor");
  P({ id: "fRotorB", layer: Mo, shape: "cyl", size: [1.0, 0.05], pos: [TX, TY, RZ - 0.2], mat: "steel" }); rotor.push("fRotorB");
  for (const [k, mat] of [[0, "cdMagN"], [1, "cdMagS"]]) for (let i = 0; i < 6; i++) { const a = i * 60 + k * 30, t = a * D2R;
    P({ id: `fMag${k}${i}`, layer: Mo, shape: "box", size: [0.12, 0.26, 0.32], rot: [0, 0, a], pos: [R2(TX + 0.8 * Math.cos(t)), R2(TY + 0.8 * Math.sin(t)), RZ], mat }); rotor.push(`fMag${k}${i}`); }
  P({ id: "fStat", layer: Mo, shape: "tube", size: [0.44, 0.22, 0.32], pos: [TX, TY, SZ], mat: "steel" });
  for (let i = 0; i < 12; i++) { const a = i * 30, t = a * D2R;
    P({ id: `fTooth${i}`, layer: Mo, shape: "box", size: [0.38, 0.12, 0.32], rot: [0, 0, a], pos: [R2(TX + 0.61 * Math.cos(t)), R2(TY + 0.61 * Math.sin(t)), SZ], mat: "steel" });
    P({ id: `fWind${i}`, layer: Mo, shape: "box", size: [0.2, 0.2, 0.27], rot: [0, 0, a], pos: [R2(TX + 0.58 * Math.cos(t)), R2(TY + 0.58 * Math.sin(t)), SZ], mat: "cu" }); }
  const TERM = [-0.26, 0, 0.26].map((dx) => [TX + dx, TY - 0.92, SZ]);
  PA("fStTerm", Mo, "box", [0.13, 0.2, 0.13], TERM, "steel2");
  const YAW = -50, grp = parts.slice(n0).map((q) => q.id);
  const rp = GYAW(grp, [TX, 0, 0], YAW);
  const ax = [R2(Math.sin(YAW * D2R)), 0, R2(Math.cos(YAW * D2R))];
  actions.fSpin = { type: "rotate", parts: [...drum, ...rotor], axis: ax, rps: -0.55, pivot: [TX, TY, 0], rampSpin: true };
  // ── 馬達路（fDrv）：MCU 下排腳（PWM）→閘極驅動 IC→逆變橋（3 臂 6 開關）→三相線→定子；直流母線＋電容；分流電阻→電流回授（綠）→MCU
  const D_ = "fDrv", GX = X - 1.9, GY = 1.65, P1 = 2.55, N1 = 0.75, LX = [X - 0.4, X + 0.45, X + 1.3], HY = 2.05, LY = 1.25, MIDY = 1.65;
  WIRE("fPwmW", D_, [[pinB, MY - MH - 0.22, 0], [pinB, GY, 0], [GX - 0.56, GY, 0]], 0.04, "cuB");
  QFP("fGd", D_, GX, GY, 0.45, -0.15, 0.15, "cdMold", 3);
  WIRE("fGateH", D_, [[GX + 0.56, HY, -0.12], [LX[2] - 0.05, HY, -0.12]], 0.025, "cuB");
  WIRE("fGateL", D_, [[GX + 0.56, LY, -0.12], [LX[2] - 0.05, LY, -0.12]], 0.025, "cuB");
  WIRE("fBusP", D_, [[X - 0.9, P1, 0], [X + 2.05, P1, 0]], 0.05, "cdMagN");
  WIRE("fBusN", D_, [[X - 0.9, N1, 0], [X + 2.05, N1, 0]], 0.05, "dark");
  VC("fDcCap", D_, 0.26, N1 + 0.25, P1 - 0.25, "cdCap", { x: X + 1.95, z: 0 });
  PA("fDcCapL", D_, "box", [0.05, 0.25, 0.05], [[X + 1.95, P1 - 0.12, 0], [X + 1.95, N1 + 0.12, 0]], "steel2");
  LX.forEach((lx, k) => {
    WIRE(`fLeg${k}`, D_, [[lx, P1, 0], [lx, N1, 0]], 0.035, "cuB");
    for (const [y, hl] of [[HY, "H"], [LY, "L"]]) {
      BOX(`fSw${hl}${k}`, D_, lx - 0.22, lx + 0.22, y - 0.26, y + 0.26, -0.1, 0.14, "cdTri");
      BOX(`fSwT${hl}${k}`, D_, lx - 0.22, lx + 0.22, y + 0.26, y + 0.36, -0.12, -0.06, "steel2");
    }
  });
  BOX("fShunt", D_, X - 0.85, X - 0.6, N1 - 0.1, N1 + 0.1, -0.08, 0.08, "ceram");
  const rterm = TERM.map((p) => rp(p)), PH = [], PHM = ["cdPhU", "cdPhV", "cdPhW"];
  LX.forEach((lx, k) => {
    const t = rterm[k], ry = R2(2.85 - k * 0.12);
    const pts = [[lx, MIDY, 0.15], [lx + 0.3, MIDY, 0.15], [lx + 0.3, MIDY, 0.42], [lx + 0.3, ry, 0.42], [t[0], ry, 0.42], [t[0], ry, t[2]], [t[0], R2(t[1] - 0.12), t[2]]];
    WIRE(`fPh${k}`, D_, pts, 0.045, PHM[k]); PH.push(pts);
  });
  const fb = [[X - 0.72, N1 - 0.1, 0.1], [X - 0.72, 0.3, 0.1], [pinF, 0.3, 0.1], [pinF, MY - MH - 0.22, 0.1]];
  WIRE("fFbW", D_, fb, 0.045, "pipeGreen");
  FLOW("fPwm", D_, [[pinB, MY - MH - 0.22, 0.07], [pinB, GY, 0.07], [GX - 0.56, GY, 0.07]], "cdPwmC", { v: 1.6, size: 0.1, n: 5 });
  FLOW("fGH", D_, [[GX + 0.56, HY, -0.02], [LX[2], HY, -0.02]], "cdPwmC", { v: 1.4, size: 0.07, n: 4, trail: 0 });
  FLOW("fGL", D_, [[GX + 0.56, LY, -0.02], [LX[2], LY, -0.02]], "cdPwmC", { v: 1.4, size: 0.07, n: 4, trail: 0, x: { phase: 0.5 } });
  PH.forEach((pts, k) => FLOW(`fPhF${k}`, D_, pts, "cdLDotC", { v: 1.8, size: 0.1, n: 7, rim: "#5A3A1A", x: { phase: R2(k / 3) } }));
  FLOW("fFb", D_, fb, "cdFbC", { v: 1.4, size: 0.11, n: 6, rim: "#145A30" });
  actions.fSwA = { type: "pulse", parts: ["fSwH0", "fSwL1", "fSwH2"], color: "cdPwmC", glow: 0.6, freq: 2.2, halo: 0 };
  actions.fSwB = { type: "pulse", parts: ["fSwL0", "fSwH1", "fSwL2"], color: "cdPwmC", glow: 0.6, freq: 2.2, halo: 0 };
  HI("fFbHi", ["fFbW0", "fFbW1", "fFbW2"], { color: "cdFbC", glow: 0.8 });
  // 閥：光耦合 LED 亮、線圈通電（銅亮）；計時器指針（一圈）＋到點紅閃；閘極驅動亮
  HI("fLedHi", ["fLed"], { color: "cdLedC", glow: 1.4 });
  HI("fOptoHi", ["fOpto"], { glow: 0.5 });
  HI("fCoilHi", ["fCoilL", "fCoilR"], { glow: 0.8 });
  actions.fTimer = { type: "rotate", parts: ["fHand"], axis: [0, 0, 1], rps: -1, pivot: [MX, MY] };
  BLINK("fStopHi", ["fFace", "fMark"], { color: "cdMarkC", glow: 1.0, freq: 2.0 });
  HI("fGdHi", ["fGdB"], { color: "cdPwmC", glow: 0.35 });
  // 水（fWtr，開閥那段才出現）：進水管→閥口→出水管（有壓力的水平流）＋出水管口→桶裡（重力往下落，越落越快）
  LAY("fWtr", [0.4, 0.4, VX, 0]);
  BOX("fWtrMk", "fWtr", VX - 0.01, VX + 0.01, IY - 0.01, IY + 0.01, -0.01, 0.01, "water");
  FLOW("fInPipe", "fWtr", [[HOSE1, IY, 0], [VX, IY, 0], [VX, TY + RO, 0]], "upwC", { rest: 0, shape: "liquid", size: 0.15, v: 1.8, n: 7, trail: 0, rim: "#2F6FB5", x: { band: 0.07, bandO: 0.35 } });
  FLOW("fFallPipe", "fCore", [[VX, TY + RO, 0], [VX, TY - 0.7, 0]], "upwC", { rest: 0, shape: "liquid", size: 0.17, v: 3.0, n: 6, trail: 0, rim: "#2F6FB5", x: { accel: true, band: 0.06, bandO: 0.3 } });
  Object.assign(anchors, {
    fTriac: A(V_, [TRX, OY + 1.0, 0], 0, -90),
    fMotor: A(Mo, rp([TX, TY + 1.0, RZ]), 0, -90),
  });
  info.F = { X, CY: 6.0, LV: LVF.length };
}

export function build() {
  cdMaterials();
  stationD();
  stationE();
  stationF();
}
