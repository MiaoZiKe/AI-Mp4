// 段 A＋B（s1–s3）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴（層 id＝前綴小寫字母＋大寫開頭）：a＝s1 開場機房（x 0）｜b＝s2 手機多種電壓（x 100）｜c＝s3 大樓水塔（x 200）｜備用 n（x 300）、o（x 400）
// 新材質一律 ab 開頭（abRack、abRail…），不覆蓋既有材質／色票（gen-model 會擋）。
import { R2, palette, materials, M, glowM, anchors, actions, info, P, LAY, V, BOX, VC, ZC, SPH, PA, PIPEA, A, FLOOR, YAWST } from "../lib/kit.mjs";

export const SEG = "ab";
export const PREFIX = ["a", "b", "c", "n", "o"];
export const NAMES = { a: "s1 開場：機房一排排加速卡（接 T-2 片尾）", b: "s2 手機透視：電池一路電→電源管理晶片→多路不同電壓", c: "s3 大樓剖面：頂樓水塔→重力往下→減壓閥→各樓層水龍頭" };

const abMats = () => {
  Object.assign(palette, {
    abRackC: "#2A303B", abRackFC: "#3A4254", abVentC: "#151922", abTileC: "#A9CBEB", abLedC: "#2B3446", abRetC: "#59606C",
    abRailC: "#FFB020", abGndC: "#3D7BD9", abGndDotC: "#7FC8FF", abBattC: "#3A4150", abBattLC: "#5B6A86", abPlusC: "#E5484D", abScrC: "#34405A", abScrOnC: "#8FD0FF", abUiC: "#5A6F94",
    abWallC: "#E9EEF4", abSlabC: "#C9D2DE", abTankC: "#7F93AD", abPipeC: "#6F86A6", abWaterC: "#3D8BFF", abBrassC: "#C9A24A", abDialC: "#FFFFFF", abNeedleC: "#D9484D", abSinkC: "#F4F6F8", abMarkC: "#FFFFFF", abSurfC: "#BFE4FF", abHiC: "#E5484D", abLoC: "#2FBF71",
  });
  Object.assign(materials, {
    abRack: M("std", "abRackC", { rough: 0.5, metal: 0.45, env: 0.35 }), abRackF: M("std", "abRackFC", { rough: 0.45, metal: 0.4, env: 0.35 }), abVent: M("std", "abVentC", { rough: 0.9, metal: 0 }),
    abTile: M("std", "abTileC", { rough: 0.6, metal: 0.2 }), abLed: M("std", "abLedC", { rough: 0.5, metal: 0.2 }), abRet: M("std", "abRetC", { rough: 0.6, metal: 0.4 }),
    abRail: glowM("abRailC", 0.42, 0.55), abRailCap: glowM("abRailC", 1, 1.1), abGnd: M("std", "abGndC", { rough: 0.5, metal: 0.2, emissive: "abGndC", ei: 0.25 }),
    abBatt: M("std", "abBattC", { rough: 0.55, metal: 0.25, env: 0.4 }), abBattL: M("std", "abBattLC", { rough: 0.6, metal: 0.1 }), abPlus: M("std", "abPlusC", { rough: 0.4, metal: 0.2, emissive: "abPlusC", ei: 0.3 }),
    abScr: M("std", "abScrC", { rough: 0.15, metal: 0.3, env: 0.8 }), abUi: M("std", "abUiC", { emissive: "abUiC", ei: 0.12, rough: 0.6, metal: 0 }),
    abWall: M("std", "abWallC", { rough: 0.8, metal: 0 }), abSlab: M("std", "abSlabC", { rough: 0.7, metal: 0.05 }),
    abTank: M("phys", "abTankC", { rough: 0.2, metal: 0.2, clearcoat: 1, opacity: 0.45, env: 0.6 }), abWater: M("phys", "abWaterC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.9, env: 0.6 }),
    abPipe: M("phys", "abPipeC", { rough: 0.15, metal: 0.2, clearcoat: 1, opacity: 0.62, env: 0.6 }), abBrass: M("std", "abBrassC", { rough: 0.3, metal: 0.85, env: 0.7 }),
    abDial: M("std", "abDialC", { rough: 0.6, metal: 0, emissive: "abDialC", ei: 0.25 }), abNeedle: M("std", "abNeedleC", { rough: 0.4, metal: 0, emissive: "abNeedleC", ei: 0.5 }),
    abSink: M("std", "abSinkC", { rough: 0.3, metal: 0.1, env: 0.5 }), abMark: M("std", "abMarkC", { emissive: "abMarkC", ei: 0.6, rough: 0.5, metal: 0 }), abSurf: glowM("abSurfC", 1, 0.9), abHi: glowM("abHiC", 1, 0.8), abLo: glowM("abLoC", 1, 0.8),
  });
};

// ═════ 站 a（x 0）：s1 開場＝T-2 片尾同一個機房（三排機櫃×5 櫃×8 層加速卡匣、冷熱通道），3/4 視角 ═════
// 接 T-2 s10 畫面語彙：第 0 幀加速卡亮條已全亮（上一集最後一拍）、grab 起三排急閃（同時搶電）；冷藍：地板→上→吸進正面；熱橘：背面排出→熱通道往上→回風口。
const stationA = () => {
  const X = 0, NR = 5, RW = 1.0, RH = 3.4, RD = 1.5;
  const ROWS = [{ z: 3.0, face: 1 }, { z: 0, face: -1 }, { z: -3.0, face: 1 }];
  FLOOR("a", X);
  BOX("aWall", "aFloor", X - 24, X + 24, -0.2, 12, -9.6, -9.3, "panel2");
  PA("aWallSeam", "aFloor", "box", [0.06, 12, 0.04], Array.from({ length: 33 }, (_, i) => [R2(X - 24 + i * 1.5), 5.9, -9.28]), "seam");
  const tiles = []; for (const zc of [4.5, -1.5]) for (let i = 0; i < 9; i++) for (const dz of [-0.3, 0.3]) tiles.push([R2(X - 2.4 + i * 0.6), 0.0, R2(zc + dz)]);
  PA("aTile", "aFloor", "box", [0.54, 0.03, 0.54], tiles, "abTile");
  PA("aTileH", "aFloor", "box", [0.04, 0.035, 0.04], tiles.flatMap(([x, y, z]) => [[-0.12, 0.12], [0.12, 0.12], [-0.12, -0.12], [0.12, -0.12]].map(([a, b]) => [R2(x + a), 0.01, R2(z + b)])), "abVent");
  ROWS.forEach((rw, r) => {
    const L = `aRow${r + 1}`, z0 = rw.z - RD / 2, z1 = rw.z + RD / 2, fz = rw.face > 0 ? z1 : z0, vz = r === 1 ? z1 : fz;
    LAY(L, [NR * RW + 0.4, RD + 0.4, X, rw.z]);
    for (let c = 0; c < NR; c++) {
      const x0 = X - (NR * RW) / 2 + c * RW, xm = R2(x0 + RW / 2), Lc = `aLit${r + 1}${c}`;
      BOX(`${L}B${c}`, L, x0 + 0.03, x0 + RW - 0.03, 0.05, RH, z0, z1, "abRack");
      BOX(`${L}T${c}`, L, x0 + 0.03, x0 + RW - 0.03, RH, RH + 0.06, z0 - 0.02, z1 + 0.02, "dark");
      if (r !== 1) {
        PA(`${L}Tr${c}`, L, "box", [RW - 0.18, 0.34, 0.04], Array.from({ length: 8 }, (_, t) => [xm, R2(0.3 + t * 0.39), R2(fz + rw.face * 0.02)]), "abRackF");
        PA(`${L}Gr${c}`, L, "box", [0.05, 0.22, 0.02], Array.from({ length: 8 }, (_, t) => [0, 1, 2, 3, 4].map((g) => [R2(x0 + 0.16 + g * 0.1), R2(0.3 + t * 0.39), R2(fz + rw.face * 0.045)])).flat(), "abVent");
      } else {
        PA(`${L}Fan${c}`, L, "cyl", [0.13, 0.03], Array.from({ length: 8 }, (_, t) => [-0.2, 0.2].map((dx) => [R2(xm + dx), R2(0.3 + t * 0.39), R2(vz + 0.02)])).flat(), "abVent");
      }
      PA(Lc, L, "box", [RW - 0.26, 0.07, 0.03], Array.from({ length: 8 }, (_, t) => [xm, R2(0.3 + t * 0.39 + (r === 1 ? 0.17 : 0.13)), R2(vz + (r === 1 ? 1 : rw.face) * 0.06)]), "abLed");
    }
    // 整排亮（上一集已點亮）；同時搶電＝整排白色急閃
    actions[`aOn${r + 1}`] = { type: "pulse", parts: Array.from({ length: NR }, (_, c) => `aLit${r + 1}${c}`), color: "#6FE3FF", glow: 1.5, freq: 0.02, halo: 0, steady: true };
    actions[`aGrab${r + 1}`] = { type: "pulse", parts: Array.from({ length: NR }, (_, c) => `aLit${r + 1}${c}`), color: "#FFFFFF", glow: 1.8, freq: 6, halo: 0 };
  });
  LAY("aRet", [NR * RW + 0.8, 6.5, X, -1.5]);
  for (const z of [1.5, -4.5]) BOX(`aRet${z > 0 ? "A" : "B"}`, "aRet", X - 2.4, X + 2.4, RH + 0.62, RH + 0.72, z - 0.42, z + 0.42, "abRet");
  PA("aRetH", "aRet", "cyl", [0.03, 0.22], [-2.1, 2.1].flatMap((dx) => [[R2(X + dx), R2(RH + 0.83), 1.2], [R2(X + dx), R2(RH + 0.83), 1.8]]), "steel", { rot: V });
  PA("aRetG", "aRet", "box", [0.05, 0.02, 0.74], [1.5, -4.5].flatMap((z) => Array.from({ length: 11 }, (_, i) => [R2(X - 2.2 + i * 0.44), R2(RH + 0.61), z])), "abVent");
  const AIR = (id, pts, col) => { actions[id] = { type: "flow", layer: "aFloor", path: pts.map((q) => [R2(X + q[0]), R2(q[1]), R2(q[2])]), n: 3, size: 0.14, shape: "dot", rate: 0.75, color: col, track: false, trail: 2, trailGap: 0.05, trailColor: col, lanes: 5, laneGap: 1.0, laneDir: [1, 0, 0] }; };
  const TOPY = RH + 0.55;
  // AB r1 結構審：粒子不做深度遮擋，被機櫃擋住的段會透出來（藍點落在排氣面、橘點落在進風面）→ 只畫看得到的段：
  //   冷（藍）：前排正面的冷通道 C1，地板孔磚往上→吸進第 1 排正面；熱（橘）：兩條熱通道在機櫃頂以上的一段，往上進回風口。
  //   被前排擋住的 C2 冷通道與熱通道下半段不畫（第 2 排背面風扇＝排氣面，前方不會有藍點）。
  AIR("aC1a", [[0, 0.1, 4.4], [0, 1.1, 4.4], [0, 1.1, 3.8]], "airCC"); AIR("aC1b", [[0, 0.1, 4.8], [0, 2.4, 4.8], [0, 2.4, 3.8]], "airCC");
  AIR("aH1a", [[0, RH + 0.12, 1.5], [0, TOPY, 1.5]], "airHC"); AIR("aH2", [[0, RH + 0.12, -4.5], [0, TOPY, -4.5]], "airHC");
  info.A = { X, CY: 2.0, RH };
  Object.assign(anchors, { aRow3: A("aRow3", [X - 1.5, RH - 0.3, -2.2], 0, -90) });
};

// ═════ 站 b（x 100）：s2 手機透視（橫放、背蓋拆開、螢幕翻到前方平放；拆機圖常見擺法）═════
// 電池一路電 → 電源管理晶片（旁邊有電感、電容）→ 分三路到處理器、螢幕、相機。每一路＝立在板上的發光帶：高度＝電壓、厚度＝電流（無數字）。
//   高低不排「電池最高」（AB r1 結構審：螢幕常由電池升壓）：螢幕略高於電池、相機中、處理器最低但最粗（電流最大）。
// 佈線（AB r1 結構審：接地線不得與正極交叉）：正極片在電池右側前段、負極片在後段；正極帶 電池→晶片 往右；處理器往右、相機繞前方到右後、螢幕往後接立起的螢幕排線。
//   接地（藍線）全部走板子後緣 z=GZ 匯流到負極片，不碰正極帶；處理器、相機的接地要從螢幕那道帶下方穿過——該處電壓帶開口成跨線橋（電路板不同層），兩線不相接。
const stationB = () => {
  const X = 100, Y0 = 0.42, GZ = -6.95;
  const p = (x, y, z) => [R2(X + x), R2(y), R2(z)];
  LAY("bPhone", [14.4, 7.4, X, -4.1]);
  P({ id: "bShell", layer: "bPhone", shape: "slab", size: [14.4, 7.4, 0.3], r: 0.7, rot: [-90, 0, 0], pos: p(0, 0.15, -4.1), mat: "phone" });
  LAY("bMain", [6.8, 6.5, X + 3.15, -4.1]);   // AB r2：主體（主板＋板上零件）獨立一層，subject-check 量佔比
  BOX("bBoard", "bMain", X - 0.2, X + 6.5, 0.3, Y0, -7.3, -0.9, "pcbT");
  BOX("bBatt", "bPhone", X - 6.6, X - 0.7, 0.3, 0.98, -7.3, -0.9, "abBatt");
  BOX("bBattLbl", "bPhone", X - 5.6, X - 1.7, 0.98, 1.0, -6.2, -2.0, "abBattL");
  BOX("bTabP", "bPhone", X - 0.75, X - 0.15, 0.3, 0.5, -2.8, -2.3, "abPlus");   // 正極片（前段）
  BOX("bTabN", "bPhone", X - 0.75, X - 0.15, 0.3, 0.5, -7.2, -6.7, "dark");    // 負極片（後段）
  // 極性記號（白色＋／−，貼在電池上、靠極片）
  BOX("bPlusH", "bPhone", X - 1.45, X - 0.95, 1.0, 1.03, -2.6, -2.5, "abMark"); BOX("bPlusV", "bPhone", X - 1.25, X - 1.15, 1.0, 1.03, -2.8, -2.3, "abMark");
  BOX("bMinus", "bPhone", X - 1.45, X - 0.95, 1.0, 1.03, -7.0, -6.9, "abMark");
  // 電源管理晶片＋旁邊的電感（灰方塊）、電容（小金屬塊）
  BOX("bPmicS", "bMain", X + 1.5, X + 2.6, Y0, Y0 + 0.08, -3.1, -2.0, "sm");
  BOX("bPmic", "bMain", X + 1.6, X + 2.5, Y0 + 0.08, Y0 + 0.3, -3.0, -2.1, "soc");
  PA("bInd", "bMain", "box", [0.6, 0.42, 0.6], [p(0.35, Y0 + 0.21, -3.75), p(1.05, Y0 + 0.21, -3.75)], "ind");
  PA("bCapP", "bMain", "box", [0.26, 0.2, 0.18], [p(0.25, Y0 + 0.1, -4.55), p(0.7, Y0 + 0.1, -4.55), p(1.15, Y0 + 0.1, -4.55)], "cap");
  // 處理器（屏蔽罩打開：封裝＋晶粒）
  BOX("bCpuS", "bMain", X + 2.5, X + 4.7, Y0, Y0 + 0.1, -5.7, -3.5, "sm");
  BOX("bCpu", "bMain", X + 2.7, X + 4.5, Y0 + 0.1, Y0 + 0.34, -5.5, -3.7, "soc");
  BOX("bCpuDie", "bMain", X + 3.2, X + 4.0, Y0 + 0.34, Y0 + 0.38, -5.0, -4.2, "si");
  // 相機模組（方座＋鏡頭）
  BOX("bCamB", "bMain", X + 4.8, X + 6.1, Y0, Y0 + 0.45, -6.6, -5.6, "dark");
  VC("bCamL", "bMain", 0.46, Y0 + 0.45, Y0 + 0.75, "glassDark", { x: R2(X + 5.45), z: -6.1 });
  VC("bCamR", "bMain", 0.56, Y0 + 0.45, Y0 + 0.62, "steel2", { x: R2(X + 5.45), z: -6.1 });
  // 螢幕（AB r1 審：前方平放面積太大搶戲 → 改翻起立在機身後方，像拆機時把螢幕立起來；電壓帶以它為深色背景）＋兩條排線（電源、接地）
  LAY("bScrBg", [14.4, 1.2, X, -8.0], true);   // 背景層（深色背板，亮起只亮邊框；id 以 Bg 結尾＝各檢查都當背景，不算主素材／物件框）
  P({ id: "bScr", layer: "bScrBg", shape: "slab", size: [14.4, 7.2, 0.3], r: 0.7, pos: p(0, 3.95, -8.05), mat: "abScr" });
  // 亮起時只亮一圈細邊框（AB r2 視覺審：整面淡藍搶過主板）
  BOX("bScrFT", "bScrBg", X - 6.9, X + 6.9, 7.2, 7.3, -7.9, -7.86, "abScr"); BOX("bScrFB", "bScrBg", X - 6.9, X + 6.9, 0.6, 0.7, -7.9, -7.86, "abScr");
  BOX("bScrFL", "bScrBg", X - 6.95, X - 6.85, 0.6, 7.3, -7.9, -7.86, "abScr"); BOX("bScrFR", "bScrBg", X + 6.85, X + 6.95, 0.6, 7.3, -7.9, -7.86, "abScr");
  BOX("bFlex", "bScrBg", X + 1.4, X + 2.4, 0.3, 0.36, -7.9, -7.25, "cof");
  BOX("bFlexG", "bScrBg", X + 0.2, X + 1.0, 0.3, 0.36, -7.9, -7.25, "cof");
  LAY("bUiBg", [12, 1, X, -7.85], true);
  PA("bUiRow", "bUiBg", "box", [3.2, 0.5, 0.02], [[-4.6, 6.1], [-4.6, 5.2], [-4.6, 4.3], [-4.6, 3.4]].map(([x, y]) => p(x, y, -7.88)), "abUi");
  BOX("bUiPic", "bUiBg", X + 1.0, X + 6.0, 2.4, 6.4, -7.9, -7.87, "abUi");
  // 一道道電壓帶：高度 h（電壓）、厚度 w（電流）；沿 x／z 軸走的折線；頂上一條亮邊；電流小點沿頂邊跑
  const RAIL = (L, key, pts, h, w, gapZ) => {
    LAY(L, [14, 7, X, -2]);
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const xa = X + Math.min(x0, x1) - w / 2, xb = X + Math.max(x0, x1) + w / 2, za = Math.min(z0, z1) - w / 2, zb = Math.max(z0, z1) + w / 2;
      if (gapZ !== undefined && x0 === x1 && gapZ > za && gapZ < zb) {   // 跨線橋：接地線從這道帶下方穿過（印刷電路板不同層），牆在此斷開、下緣留空
        BOX(`${L}W${i}`, L, xa, xb, Y0, Y0 + h, za, gapZ - 0.3, "abRail"); BOX(`${L}V${i}`, L, xa, xb, Y0, Y0 + h, gapZ + 0.3, zb, "abRail");
        BOX(`${L}B${i}`, L, xa, xb, Y0 + 0.45, Y0 + h, gapZ - 0.3, gapZ + 0.3, "abRail");
      } else
      BOX(`${L}W${i}`, L, xa, xb, Y0, Y0 + h, za, zb, "abRail");
      BOX(`${L}C${i}`, L, xa, xb, Y0 + h, Y0 + h + 0.05, za, zb, "abRailCap");
    }
    actions[`b${key}`] = { type: "flow", layer: L, path: pts.map(([x, z]) => p(x, Y0 + h + 0.14, z)), n: 6, size: 0.17, shape: "dot", rate: 0.55, color: "powC", track: false, trail: 2, trailGap: 0.04, trailColor: "powC" };
  };
  RAIL("bRailBat", "BatFlow", [[-0.45, -2.55], [1.6, -2.55]], 2.3, 0.32);
  RAIL("bRailScr", "ScrFlow", [[1.9, -3.0], [1.9, -7.4]], 2.6, 0.2, GZ);
  RAIL("bRailCam", "CamFlow", [[2.2, -2.1], [2.2, -1.4], [5.45, -1.4], [5.45, -5.6]], 1.2, 0.14);
  RAIL("bRailCpu", "CpuFlow", [[2.5, -2.55], [3.6, -2.55], [3.6, -3.7]], 0.5, 0.55);
  // 接地回路（板上藍線、貼板；小點流回電池負極）：全部沿板子後緣 z=GZ 匯流
  LAY("bGnd", [14, 10, X, -2]);
  const GND = (k, pts) => {
    pts.forEach((q, i) => { if (i === 0) return; const [x0, z0] = pts[i - 1], [x1, z1] = q;
      BOX(`bGnd${k}${i}`, "bGnd", X + Math.min(x0, x1) - 0.08, X + Math.max(x0, x1) + 0.08, Y0, Y0 + 0.04, Math.min(z0, z1) - 0.08, Math.max(z0, z1) + 0.08, "abGnd"); });
    actions[`bGnd${k}`] = { type: "flow", layer: "bGnd", path: pts.map(([x, z]) => p(x, Y0 + 0.12, z)), n: 5, size: 0.16, shape: "dot", rate: 0.45, color: "abGndDotC", track: false };
  };
  GND("Pmic", [[1.6, -3.0], [1.6, GZ], [-0.45, GZ]]);
  GND("Cpu", [[3.6, -5.5], [3.6, GZ], [-0.45, GZ]]);
  GND("Cam", [[4.8, -6.3], [4.6, -6.3], [4.6, GZ], [-0.45, GZ]]);
  GND("Scr", [[0.6, -7.6], [0.6, GZ], [-0.45, GZ]]);
  // 跨線橋兩側貫孔（接地線在此換到下層、穿過螢幕那道帶下方）
  PA("bVia", "bGnd", "sphere", [0.11], [p(1.45, Y0 + 0.06, GZ), p(2.35, Y0 + 0.06, GZ)], "padAu");
  // 零件通電發亮
  actions.bBattOn = { type: "pulse", parts: ["bTabP"], color: "glowAC", glow: 0.7, freq: 0.02, halo: 0, steady: true };
  actions.bPmicOn = { type: "pulse", parts: ["bPmic"], color: "glowAC", glow: 0.9, freq: 1.0, halo: 1.4 };
  actions.bCpuOn = { type: "pulse", parts: ["bCpuDie", "bCpu"], color: "#FFFFFF", glow: 1.0, freq: 1.6, halo: 1.6 };
  actions.bCamOn = { type: "pulse", parts: ["bCamR"], color: "#6FE3FF", glow: 1.2, freq: 0.02, halo: 1.0, steady: true };
  actions.bScrOn = { type: "pulse", parts: ["bScrFT", "bScrFB", "bScrFL", "bScrFR"], color: "#6FA8FF", glow: 1.0, freq: 0.02, halo: 0, steady: true };
  info.B = { X, CY: 0.6 };
  Object.assign(anchors, {
    bBat: A("bRailBat", p(0.6, Y0 + 2.35, -2.55), 0, -90),
    bCamR: A("bRailCam", p(5.45, Y0 + 1.27, -3.8), 0, -90),
  });
};

// ═════ 站 c（x 200）：s3 大樓剖面（正面切開、兩層樓＋屋頂水塔）═════
// 水塔在頂樓→出水管→沿左牆的立管往下（重力）→每層一條橫管→減壓閥（前、後各一顆壓力表）→水龍頭往下流進洗手台。水只往下、往旁邊走，不往上。
// 壓力表：每層減壓閥前後各一顆（放大 1.8 倍掛在管下），減壓前低樓層較高、減壓後兩層同樣低；下方 2D 卡再放大一組。兩層樓＋水塔，主體放大。
const stationC = () => {
  const X = 200, W = 6.0, FH = 3.4, NF = 2, RX = -4.8, BX0 = 3.6;
  const p = (x, y, z = 0) => [R2(X + x), R2(y), R2(z)];
  FLOOR("c", X);
  LAY("cBg", [12.4, 2, X, -1.6], true);
  BOX("cBack", "cBg", X - W, X + W, 0, NF * FH, -1.8, -1.6, "abWall");
  BOX("cSideL", "cBg", X - W - 0.3, X - W, -0.3, NF * FH + 0.3, -1.8, 1.0, "abSlab");
  BOX("cSideR", "cBg", X + W, X + W + 0.3, -0.3, NF * FH + 0.3, -1.8, 1.0, "abSlab");
  PA("cWin", "cBg", "box", [1.6, 1.3, 0.05], Array.from({ length: NF }, (_, k) => [[-0.6, k], [1.6, k]]).flat().map(([x, k]) => p(x, k * FH + 1.9, -1.56)), "window");
  const pipes = [];
  for (let k = 0; k < NF; k++) {
    const L = `cFl${k}`, f0 = k * FH, by = f0 + 2.2;
    LAY(L, [12.4, 2.8, X, -0.4]);
    BOX(`cSlab${k}`, L, X - W - 0.3, X + W + 0.3, f0 - 0.3, f0, -1.8, 1.0, "abSlab");
    PIPEA(`cBr${k}`, L, [p(RX, by), p(BX0, by), p(BX0, by - 0.35)], 0.2, "abPipe");
    pipes.push([`cBr${k}Pipe`, L, [p(RX + 0.25, by), p(BX0, by), p(BX0, by - 0.6)]]);
    BOX(`cPrv${k}`, L, X - 1.55, X - 0.85, by - 0.38, by + 0.38, -0.34, 0.34, "abBrass");
    VC(`cPrvC${k}`, L, 0.26, by + 0.38, by + 0.78, "abBrass", { x: R2(X - 1.2), z: 0 });
    // 兩顆壓力表（前＝左、後＝右）掛在橫管下方、面向鏡頭（AB r1 審：放大 1.8 倍）；低（綠）在左上、高（紅）在右上；指針從正上方起轉
    for (const [s, gx] of [["Hi", -2.9], ["Lo", 0.5]]) {
      const gy = by - 1.05, R = 0.76;
      VC(`cGS${s}${k}`, L, 0.08, gy + R - 0.05, by - 0.18, "steel", { x: R2(X + gx), z: 0 });
      ZC(`cGB${s}${k}`, L, R + 0.1, -0.12, 0.06, R2(X + gx), R2(gy), "dark");
      ZC(`cGD${s}${k}`, L, R, 0.06, 0.1, R2(X + gx), R2(gy), "abDial");
      SPH(`cGLo${s}${k}`, L, 0.13, R2(X + gx - 0.5), R2(gy + 0.29), 0.13, "abLo");
      SPH(`cGHi${s}${k}`, L, 0.13, R2(X + gx + 0.5), R2(gy + 0.29), 0.13, "abHi");
      BOX(`cGN${s}${k}`, L, X + gx - 0.06, X + gx + 0.06, gy, gy + 0.62, 0.12, 0.17, "abNeedle");
      SPH(`cGP${s}${k}`, L, 0.1, R2(X + gx), R2(gy), 0.17, "dark");
      // 減壓前：低樓層水柱較高 → 偏右較多（高）；減壓後：兩層同樣偏左（低）
      actions[`cNd${s}${k}`] = { type: "rotate", parts: [`cGN${s}${k}`], axis: [0, 0, 1], pivot: p(gx, gy, 0.15), angle: s === "Hi" ? [-70, -52][k] : 52, hold: true, damp: { f: 1.2, tau: 0.35 } };
    }
    BOX(`cTap${k}`, L, X + BX0 - 0.28, X + BX0 + 0.28, by - 0.6, by - 0.35, -0.28, 0.28, "chrome");
    BOX(`cSink${k}`, L, X + BX0 - 1.0, X + BX0 + 1.0, f0 + 0.6, f0 + 0.95, -0.6, 0.6, "abSink");
    BOX(`cSinkP${k}`, L, X + BX0 - 0.2, X + BX0 + 0.2, f0, f0 + 0.6, -0.2, 0.2, "abSink");
    BOX(`cSinkW${k}`, L, X + BX0 - 0.8, X + BX0 + 0.8, f0 + 0.9, f0 + 0.96, -0.45, 0.45, "abWater");
    actions[`cTapW${k}`] = { type: "flow", layer: L, path: [p(BX0, by - 0.62), p(BX0, f0 + 0.98)], n: 4, size: 0.14, shape: "dot", rate: 1.1, color: "abWaterC", track: false, accel: true, lanes: 2, laneGap: 0.12, laneDir: [1, 0, 0] };
    actions[`cPrvOn${k}`] = { type: "pulse", parts: [`cPrv${k}`, `cPrvC${k}`], color: "glowAC", glow: 0.8, freq: 1.0, halo: 1.2 };
  }
  const RY = NF * FH;
  LAY("cRoof", [12.4, 2.8, X, -0.4]);
  BOX("cRoofS", "cRoof", X - W - 0.3, X + W + 0.3, RY, RY + 0.3, -1.8, 1.0, "abSlab");
  LAY("cTank", [3.6, 3.6, X - 2.0, 0]);
  PA("cLeg", "cTank", "box", [0.16, 0.8, 0.16], [[-1.1, -0.9], [1.1, -0.9], [-1.1, 0.9], [1.1, 0.9]].map(([x, z]) => p(-2.0 + x, RY + 0.7, z)), "steel");
  VC("cTankB", "cTank", 1.6, RY + 1.1, RY + 4.3, "abTank", { x: R2(X - 2.0), z: 0 });
  VC("cTankBt", "cTank", 1.7, RY + 1.0, RY + 1.15, "dark", { x: R2(X - 2.0), z: 0 });
  VC("cTankW", "cTank", 1.5, RY + 1.15, RY + 3.7, "abWater", { x: R2(X - 2.0), z: 0 });
  VC("cTankSf", "cTank", 1.52, RY + 3.68, RY + 3.74, "abSurf", { x: R2(X - 2.0), z: 0 });
  VC("cTankT", "cTank", 1.7, RY + 4.3, RY + 4.45, "dark", { x: R2(X - 2.0), z: 0 });
  LAY("cRiser", [1.0, 1.0, X + RX, 0]);
  PIPEA("cRis", "cRiser", [p(-2.0, RY + 1.1), p(-2.0, RY + 0.7), p(RX, RY + 0.7), p(RX, 2.2 - 0.25)], 0.22, "abPipe");
  actions.cRiserPipe = { type: "flow", layer: "cRiser", path: [p(-2.0, RY + 1.15), p(-2.0, RY + 0.7), p(RX, RY + 0.7), p(RX, 2.2)], n: 10, size: 0.16, shape: "dot", rate: 0.35, color: "abWaterC", track: false, trail: 2, trailGap: 0.02, trailColor: "abWaterC" };
  for (const [id, L, path] of pipes) actions[id] = { type: "flow", layer: L, path, n: 7, size: 0.16, shape: "dot", rate: 0.5, color: "abWaterC", track: false, trail: 2, trailGap: 0.03, trailColor: "abWaterC" };
  actions.cTankOn = { type: "pulse", parts: ["cTankSf"], color: "#8FD0FF", glow: 0.8, freq: 0.8, halo: 0.8 };   // r5 自查：整桶發亮會把水洗白，只讓水面線亮
  info.C = { X, CY: 7.0, RY };
  Object.assign(anchors, {
    cTank: A("cTank", p(-0.7, RY + 3.71, 1.2), 0, -90),
    cRis: A("cRiser", p(-3.6, RY + 0.7), 0, -90),
  });
};

export function build() {
  abMats();
  stationA();
  YAWST("a", [0, 0, 0], -35, /^a(Desk|Wall)/);   // 機房 3/4 視角（地板與後牆不轉）
  stationB();
  stationC();
}
