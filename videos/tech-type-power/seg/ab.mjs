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
    abRailC: "#FFB020", abGndC: "#3D7BD9", abGndDotC: "#7FC8FF", abBattC: "#3A4150", abBattLC: "#5B6A86", abPlusC: "#E5484D", abScrC: "#0E1526", abScrOnC: "#8FD0FF", abUiC: "#CFE2FF",
    abWallC: "#E9EEF4", abSlabC: "#C9D2DE", abTankC: "#D5DEE8", abWaterC: "#3D8BFF", abBrassC: "#C9A24A", abDialC: "#FFFFFF", abNeedleC: "#D9484D", abSinkC: "#F4F6F8", abHiC: "#E5484D", abLoC: "#2FBF71",
  });
  Object.assign(materials, {
    abRack: M("std", "abRackC", { rough: 0.5, metal: 0.45, env: 0.35 }), abRackF: M("std", "abRackFC", { rough: 0.45, metal: 0.4, env: 0.35 }), abVent: M("std", "abVentC", { rough: 0.9, metal: 0 }),
    abTile: M("std", "abTileC", { rough: 0.6, metal: 0.2 }), abLed: M("std", "abLedC", { rough: 0.5, metal: 0.2 }), abRet: M("std", "abRetC", { rough: 0.6, metal: 0.4 }),
    abRail: glowM("abRailC", 0.42, 0.55), abRailCap: glowM("abRailC", 1, 1.1), abGnd: M("std", "abGndC", { rough: 0.5, metal: 0.2, emissive: "abGndC", ei: 0.25 }),
    abBatt: M("std", "abBattC", { rough: 0.55, metal: 0.25, env: 0.4 }), abBattL: M("std", "abBattLC", { rough: 0.6, metal: 0.1 }), abPlus: M("std", "abPlusC", { rough: 0.4, metal: 0.2, emissive: "abPlusC", ei: 0.3 }),
    abScr: M("std", "abScrC", { rough: 0.15, metal: 0.3, env: 0.8 }), abUi: M("std", "abUiC", { emissive: "abUiC", ei: 0.7, rough: 0.5, metal: 0 }),
    abWall: M("std", "abWallC", { rough: 0.8, metal: 0 }), abSlab: M("std", "abSlabC", { rough: 0.7, metal: 0.05 }),
    abTank: M("phys", "abTankC", { rough: 0.1, metal: 0, clearcoat: 1, opacity: 0.38, env: 0.6 }), abWater: M("phys", "abWaterC", { rough: 0.05, metal: 0, clearcoat: 1, opacity: 0.6, env: 0.6 }),
    abPipe: M("phys", "abTankC", { rough: 0.1, metal: 0, clearcoat: 1, opacity: 0.42, env: 0.6 }), abBrass: M("std", "abBrassC", { rough: 0.3, metal: 0.85, env: 0.7 }),
    abDial: M("std", "abDialC", { rough: 0.6, metal: 0, emissive: "abDialC", ei: 0.25 }), abNeedle: M("std", "abNeedleC", { rough: 0.4, metal: 0, emissive: "abNeedleC", ei: 0.5 }),
    abSink: M("std", "abSinkC", { rough: 0.3, metal: 0.1, env: 0.5 }), abHi: glowM("abHiC", 1, 0.8), abLo: glowM("abLoC", 1, 0.8),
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
  AIR("aC1a", [[0, 0.1, 4.4], [0, 1.1, 4.4], [0, 1.1, 3.8]], "airCC"); AIR("aC1b", [[0, 0.1, 4.8], [0, 2.4, 4.8], [0, 2.4, 3.8]], "airCC");
  AIR("aH1a", [[0, 1.1, 2.2], [0, 1.1, 1.65], [0, TOPY, 1.65]], "airHC"); AIR("aH1b", [[0, 2.4, 0.8], [0, 2.4, 1.35], [0, TOPY, 1.35]], "airHC");
  AIR("aC2a", [[0, 0.1, -1.3], [0, 1.6, -1.3], [0, 1.6, -0.8]], "airCC"); AIR("aC2b", [[0, 0.1, -1.7], [0, 2.4, -1.7], [0, 2.4, -2.2]], "airCC");
  AIR("aH2", [[0, 1.6, -3.8], [0, 1.6, -4.5], [0, TOPY, -4.5]], "airHC");
  info.A = { X, CY: 2.0, RH };
  Object.assign(anchors, { aRow3: A("aRow3", [X - 1.5, RH - 0.3, -2.2], 0, -90) });
};

// ═════ 站 b（x 100）：s2 手機透視（橫放、背蓋拆開、螢幕翻到前方平放；拆機圖常見擺法）═════
// 電池一路電（最高一道）→ 電源管理晶片 → 分三路到處理器、螢幕、相機。每一路＝立在板上的發光帶：高度＝電壓高低、厚度＝電流大小（無數字）：
//   電池（最高）＞螢幕＞相機＞處理器（最低但最粗＝電流最大）。電流小點只從電池往外走；藍色接地線把三個零件的電流帶回電池負極＝迴路閉合。
const stationB = () => {
  const X = 100, Y0 = 0.42;
  const p = (x, y, z) => [R2(X + x), R2(y), R2(z)];
  LAY("bPhone", [14.4, 7.4, X, -4.1]);
  P({ id: "bShell", layer: "bPhone", shape: "slab", size: [14.4, 7.4, 0.3], r: 0.7, rot: [-90, 0, 0], pos: p(0, 0.15, -4.1), mat: "phone" });
  BOX("bBoard", "bPhone", X - 0.2, X + 6.5, 0.3, Y0, -7.3, -0.9, "pcbT");
  BOX("bBatt", "bPhone", X - 6.6, X - 0.7, 0.3, 0.98, -7.3, -0.9, "abBatt");
  BOX("bBattLbl", "bPhone", X - 5.6, X - 1.7, 0.98, 1.0, -6.2, -2.0, "abBattL");
  BOX("bTabP", "bPhone", X - 0.75, X - 0.15, 0.3, 0.5, -6.05, -5.55, "abPlus");   // 正極片
  BOX("bTabN", "bPhone", X - 0.75, X - 0.15, 0.3, 0.5, -7.05, -6.55, "dark");    // 負極片
  // 電源管理晶片
  BOX("bPmicS", "bPhone", X + 0.55, X + 1.65, Y0, Y0 + 0.08, -3.05, -1.95, "sm");
  BOX("bPmic", "bPhone", X + 0.65, X + 1.55, Y0 + 0.08, Y0 + 0.3, -2.95, -2.05, "soc");
  // 處理器（屏蔽罩打開：封裝＋晶粒）
  BOX("bCpuS", "bPhone", X + 2.5, X + 4.7, Y0, Y0 + 0.1, -5.7, -3.5, "sm");
  BOX("bCpu", "bPhone", X + 2.7, X + 4.5, Y0 + 0.1, Y0 + 0.34, -5.5, -3.7, "soc");
  BOX("bCpuDie", "bPhone", X + 3.2, X + 4.0, Y0 + 0.34, Y0 + 0.38, -5.0, -4.2, "si");
  // 相機模組（方座＋鏡頭）
  BOX("bCamB", "bPhone", X + 4.8, X + 6.1, Y0, Y0 + 0.45, -6.9, -5.6, "dark");
  VC("bCamL", "bPhone", 0.46, Y0 + 0.45, Y0 + 0.75, "glassDark", { x: R2(X + 5.45), z: -6.25 });
  VC("bCamR", "bPhone", 0.56, Y0 + 0.45, Y0 + 0.62, "steel2", { x: R2(X + 5.45), z: -6.25 });
  PA("bCapP", "bPhone", "box", [0.22, 0.12, 0.14], Array.from({ length: 6 }, (_, i) => p(2.2 + (i % 3) * 0.35, Y0 + 0.06, -1.6 - Math.floor(i / 3) * 0.3)), "padAu");
  // 螢幕（翻到前方平放）＋排線
  LAY("bScreen", [14.4, 7.4, X, 4.0]);
  P({ id: "bScr", layer: "bScreen", shape: "slab", size: [14.4, 7.2, 0.42], r: 0.7, rot: [-90, 0, 0], pos: p(0, 0.21, 4.0), mat: "abScr" });
  BOX("bScrDrv", "bScreen", X + 0.3, X + 1.5, Y0, Y0 + 0.12, 1.4, 2.0, "soc");   // 螢幕驅動晶片
  BOX("bFlex", "bScreen", X - 0.2, X + 1.4, 0.28, 0.34, -1.1, 1.4, "cof");
  LAY("bUi", [12, 5.6, X, 4.0]);
  PA("bUiRow", "bUi", "box", [3.2, 0.02, 0.5], [[-4.6, 2.6], [-4.6, 3.5], [-4.6, 4.4], [-4.6, 5.3]].map(([x, z]) => p(x, 0.43, z)), "abUi");
  BOX("bUiPic", "bUi", X + 2.0, X + 6.2, 0.425, 0.44, 2.4, 5.8, "abUi");
  // 一道道電壓帶：高度 h（電壓）、厚度 w（電流）；沿 x／z 軸走的折線；頂上一條亮邊；電流小點沿頂邊跑
  const RAIL = (L, key, pts, h, w) => {
    LAY(L, [14, 7, X, -2]);
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], alongX = Math.abs(x1 - x0) > 1e-6;
      const xa = X + Math.min(x0, x1) - w / 2, xb = X + Math.max(x0, x1) + w / 2, za = Math.min(z0, z1) - w / 2, zb = Math.max(z0, z1) + w / 2;
      BOX(`${L}W${i}`, L, xa, xb, Y0, Y0 + h, alongX ? za : za, alongX ? zb : zb, "abRail");
      BOX(`${L}C${i}`, L, xa, xb, Y0 + h, Y0 + h + 0.05, za, zb, "abRailCap");
    }
    actions[`b${key}`] = { type: "flow", layer: L, path: pts.map(([x, z]) => p(x, Y0 + h + 0.14, z)), n: 6, size: 0.17, shape: "dot", rate: 0.55, color: "powC", track: false, trail: 2, trailGap: 0.04, trailColor: "powC" };
  };
  RAIL("bRailBat", "BatFlow", [[-0.45, -5.8], [1.1, -5.8], [1.1, -3.0]], 1.7, 0.32);
  RAIL("bRailScr", "ScrFlow", [[0.8, -2.0], [0.8, 1.7]], 1.15, 0.2);
  RAIL("bRailCam", "CamFlow", [[1.4, -2.0], [1.4, -1.3], [5.45, -1.3], [5.45, -5.5]], 0.78, 0.12);
  RAIL("bRailCpu", "CpuFlow", [[1.6, -2.6], [3.6, -2.6], [3.6, -3.6]], 0.36, 0.55);
  // 接地回路（板上藍線、貼板；小點流回電池負極）
  LAY("bGnd", [14, 10, X, -2]);
  const GND = (k, pts) => {
    pts.forEach((q, i) => { if (i === 0) return; const [x0, z0] = pts[i - 1], [x1, z1] = q;
      BOX(`bGnd${k}${i}`, "bGnd", X + Math.min(x0, x1) - 0.08, X + Math.max(x0, x1) + 0.08, Y0, Y0 + 0.04, Math.min(z0, z1) - 0.08, Math.max(z0, z1) + 0.08, "abGnd"); });
    actions[`bGnd${k}`] = { type: "flow", layer: "bGnd", path: pts.map(([x, z]) => p(x, Y0 + 0.12, z)), n: 5, size: 0.13, shape: "dot", rate: 0.45, color: "abGndDotC", track: false };
  };
  GND("Cpu", [[3.0, -5.7], [3.0, -6.8], [-0.45, -6.8]]);
  GND("Cam", [[5.45, -6.9], [5.45, -7.1], [3.0, -7.1], [3.0, -6.8]]);
  GND("Scr", [[0.0, 1.7], [0.0, -6.8], [-0.45, -6.8]]);
  GND("Pmic", [[0.55, -2.5], [0.0, -2.5], [0.0, -6.8], [-0.45, -6.8]]);   // 電源管理晶片自己的接地（電池一接上就有迴路）
  // 零件通電發亮
  actions.bBattOn = { type: "pulse", parts: ["bTabP", "bBattLbl"], color: "glowAC", glow: 0.7, freq: 0.02, halo: 0, steady: true };
  actions.bPmicOn = { type: "pulse", parts: ["bPmic"], color: "glowAC", glow: 0.9, freq: 1.0, halo: 1.4 };
  actions.bCpuOn = { type: "pulse", parts: ["bCpuDie", "bCpu"], color: "#FFFFFF", glow: 1.0, freq: 1.6, halo: 1.6 };
  actions.bCamOn = { type: "pulse", parts: ["bCamR"], color: "#6FE3FF", glow: 1.2, freq: 0.02, halo: 1.0, steady: true };
  actions.bScrOn = { type: "pulse", parts: ["bScr"], color: "screen", glow: 0.32, freq: 0.02, halo: 0, steady: true };
  info.B = { X, CY: 0.6 };
  Object.assign(anchors, {
    bBat: A("bRailBat", p(0.3, Y0 + 1.75, -5.8), 0, -90),
    bCamR: A("bRailCam", p(5.45, Y0 + 0.84, -3.2), 0, -90),
  });
};

// ═════ 站 c（x 200）：s3 大樓剖面（正面切開、三層樓＋屋頂水塔）═════
// 水塔在頂樓→出水管→沿左牆的立管往下（重力）→每層一條橫管→減壓閥（前、後各一顆壓力表）→水龍頭往下流進洗手台。水只往下、往旁邊走，不往上。
// 壓力表：減壓前越低樓層越高（水柱越高），減壓後三層都降到同樣低的綠區＝水流平穩。
const stationC = () => {
  const X = 200, W = 6.0, FH = 3.4, NF = 3, RX = -4.8, BX0 = 3.6;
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
    for (const [s, gx] of [["Hi", -2.8], ["Lo", 0.4]]) {
      const gy = by + 1.0;
      VC(`cGS${s}${k}`, L, 0.07, by + 0.2, gy - 0.4, "steel", { x: R2(X + gx), z: 0 });
      ZC(`cGB${s}${k}`, L, 0.5, -0.1, 0.06, R2(X + gx), R2(gy), "steel2");
      ZC(`cGD${s}${k}`, L, 0.43, 0.06, 0.1, R2(X + gx), R2(gy), "abDial");
      SPH(`cGLo${s}${k}`, L, 0.07, R2(X + gx - 0.26), R2(gy + 0.15), 0.12, "abLo");
      SPH(`cGHi${s}${k}`, L, 0.07, R2(X + gx + 0.26), R2(gy + 0.15), 0.12, "abHi");
      BOX(`cGN${s}${k}`, L, X + gx - 0.035, X + gx + 0.035, gy, gy + 0.36, 0.11, 0.15, "abNeedle");
      SPH(`cGP${s}${k}`, L, 0.06, R2(X + gx), R2(gy), 0.14, "dark");
      // 減壓前：越低樓層水柱越高 → 偏右越多（高）；減壓後：三層同樣偏左（低）
      actions[`cNd${s}${k}`] = { type: "rotate", parts: [`cGN${s}${k}`], axis: [0, 0, 1], pivot: p(gx, gy, 0.13), angle: s === "Hi" ? [-72, -58, -42][k] : 40, hold: true, damp: { f: 1.2, tau: 0.35 } };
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
  VC("cTankW", "cTank", 1.5, RY + 1.15, RY + 3.7, "abWater", { x: R2(X - 2.0), z: 0 });
  VC("cTankT", "cTank", 1.7, RY + 4.3, RY + 4.45, "steel2", { x: R2(X - 2.0), z: 0 });
  LAY("cRiser", [1.0, 1.0, X + RX, 0]);
  PIPEA("cRis", "cRiser", [p(-2.0, RY + 1.1), p(-2.0, RY + 0.7), p(RX, RY + 0.7), p(RX, 2.2 - 0.25)], 0.22, "abPipe");
  actions.cRiserPipe = { type: "flow", layer: "cRiser", path: [p(-2.0, RY + 1.15), p(-2.0, RY + 0.7), p(RX, RY + 0.7), p(RX, 2.2)], n: 10, size: 0.16, shape: "dot", rate: 0.35, color: "abWaterC", track: false, trail: 2, trailGap: 0.02, trailColor: "abWaterC" };
  for (const [id, L, path] of pipes) actions[id] = { type: "flow", layer: L, path, n: 7, size: 0.16, shape: "dot", rate: 0.5, color: "abWaterC", track: false, trail: 2, trailGap: 0.03, trailColor: "abWaterC" };
  actions.cTankOn = { type: "pulse", parts: ["cTankW"], color: "#8FD0FF", glow: 0.7, freq: 0.8, halo: 1.6 };
  info.C = { X, CY: 7.0, RY };
  Object.assign(anchors, {
    cTank: A("cTank", p(-0.6, RY + 3.9), 0, -90),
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
