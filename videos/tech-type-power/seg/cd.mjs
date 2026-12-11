// 段 C＋D（s4–s5）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴：d＝s4 手機爆炸圖（x 500）｜e＝s5 電源管理晶片封裝爆炸圖（x 600）｜f、p、q 備用（s5 降壓電路以 2D 卡 tpw-cd-buck 為主，不建 3D 站）
// 新材質、色票一律 cd 開頭（gen-model.mjs 會擋「覆蓋既有材質／色票」）。物件細節見 videos/tech-type-power/objects.md。
//
// 站 d：手機（橫放、螢幕朝下、背蓋朝上；長邊沿 x、短邊沿 z，鏡頭在 +z），沿厚度方向（+y）拆開，由下到上：
//   中框＋螢幕（不動）→ 主機板（處理器、電源管理晶片、電感、電容、相機模組、連接器）→ 屏蔽罩（只罩處理器）→ 電池 → 背蓋（往上再往後退，露出下面）
//   分 3 組：外殼組（背蓋＋中框／螢幕）、電池、主機板（主機板＋屏蔽罩）；每組一個高亮動作（dHi…）＋描邊層（dOl…）。
// 站 e：電源管理晶片封裝（覆晶 BGA 示意），由下到上：錫球（不動）→ 載板 → 銅柱凸塊 → 晶粒（半透明矽，電路面朝下：功率開關區＋控制區）→ 封膠
//   分 2 組：上層（封膠＋晶粒）、底座（凸塊＋載板＋錫球）。
import { R2, palette, materials, parts, layers, anchors, actions, info, M, P, LAY, V, HX, BOX, PA, A, FLOOR, OLBOX, YAWST } from "../lib/kit.mjs";

// 12-11 改直立（頁首空白 --gap 規則：3D 物件上緣要 ≤ y478，平躺的手機／封裝組回後太扁，一定判空）：
//   零件先用「平躺」座標建（長邊 u＝x−X、厚度 t＝y、短邊 v＝z），再整站轉成「直立、厚度朝鏡頭」：y＝YC−u、z＝t、x＝X−v（正交旋轉，右手系不變）；
//   之後 YAWST 斜擺 YAW 度＝3/4 視角，沿厚度軸拆開時各層往右前方錯開，不互相擋住。
// land＝true（r8，手機）：長邊橫放（u→x、v→−y、t→+z），合體後寬度夠（直立合體寬只 32%，CD-art r1／r2 連兩輪退）
const STAND = (pre, X, YC, land = false) => {
  const re = new RegExp(`^${pre}[A-Z0-9]`), skip = new RegExp(`^${pre}Floor$`);
  const mp = land ? ([x, y, z]) => [R2(x), R2(YC - z), R2(y)] : ([x, y, z]) => [R2(X - z), R2(YC - (x - X)), R2(y)];
  for (const q of parts) if (re.test(q.layer) && !skip.test(q.layer)) {
    const abs = q.at ? q.at.map((a) => [q.pos[0] + a[0], q.pos[1] + a[1], q.pos[2] + (a[2] ?? 0)]) : null;
    if (q.shape === "box") q.size = land ? [q.size[0], q.size[2], q.size[1]] : [q.size[2], q.size[0], q.size[1]];
    else if (q.shape === "cyl" || q.shape === "tube") { const vert = q.rot && q.rot[0] === 90; if (vert) delete q.rot; else q.rot = land ? V : HX; }
    if (abs) { q.at = abs.map(mp); q.pos = [0, 0, 0]; } else q.pos = mp(q.pos);
  }
  for (const a of Object.values(anchors)) if (re.test(a.layer)) a.p = mp(a.p);
  for (const l of layers) if (re.test(l.id) && !skip.test(l.id)) l.outline = [8, 2, X, 0];
  return (b) => { const c0 = mp([b[0], b[2], b[4]]), c1 = mp([b[1], b[3], b[5]]); return [Math.min(c0[0], c1[0]), Math.max(c0[0], c1[0]), Math.min(c0[1], c1[1]), Math.max(c0[1], c1[1]), Math.min(c0[2], c1[2]), Math.max(c0[2], c1[2])]; };
};

export const SEG = "cd";
export const PREFIX = ["d", "e", "f", "p", "q"];
export const NAMES = { d: "s4 手機爆炸圖（3 組）", e: "s5 電源管理晶片封裝爆炸圖（2 組）" };

const DYAW = Number(process.env.D_YAW ?? 40), EYAW = Number(process.env.E_YAW ?? 35);
export function build() {
  Object.assign(palette, { cdBackC: "#4C5A75", cdBattC: "#AFC2D6", cdBattL: "#E9EEF4", cdMoldC: "#23272F", cdSiC: "#7D8BA6", cdPswC: "#E08A2E", cdCtlC: "#4F86E8", cdWarmC: "#FFB070" });
  Object.assign(materials, {
    cdBack: M("phys", "cdBackC", { rough: 0.15, metal: 0.2, clearcoat: 1, env: 0.8 }),
    cdBatt: M("std", "cdBattC", { rough: 0.35, metal: 0.6, env: 0.6 }), cdBattL: M("std", "cdBattL", { rough: 0.8, metal: 0 }),
    cdMold: M("std", "cdMoldC", { rough: 0.75, metal: 0.05, env: 0.2 }),
    cdSi: M("phys", "cdSiC", { rough: 0.2, metal: 0.3, clearcoat: 0.6, opacity: 0.42, env: 0.7 }),
    cdPsw: M("std", "cdPswC", { rough: 0.35, metal: 0.6, env: 0.6, emissive: "cdPswC", ei: 0.25 }),
    cdCtl: M("std", "cdCtlC", { rough: 0.4, metal: 0.2, env: 0.5, emissive: "cdCtlC", ei: 0.25 }),
  });

  // ═════ 站 d：手機 ═════
  const X = 500;
  FLOOR("d", X);
  // 中框＋螢幕（外殼組，不動）：螢幕玻璃、顯示面板、鋁中框四邊、中板、側鍵、USB-C 孔、喇叭孔
  LAY("dScr", [15, 8, X, 0]);
  BOX("dScrG", "dScr", X - 7.0, X + 7.0, 0, 0.08, -3.4, 3.4, "screenD");
  BOX("dScrP", "dScr", X - 6.8, X + 6.8, 0.08, 0.15, -3.2, 3.2, "panelD");
  PA("dFrmX", "dScr", "box", [14.0, 0.66, 0.2], [[X, 0.33, -3.3], [X, 0.33, 3.3]], "alu");
  PA("dFrmZ", "dScr", "box", [0.2, 0.66, 6.4], [[X - 6.9, 0.33, 0], [X + 6.9, 0.33, 0]], "alu");
  BOX("dMidP", "dScr", X - 6.8, X + 6.8, 0.15, 0.23, -3.2, 3.2, "alu");
  PA("dBtn", "dScr", "box", [0.9, 0.2, 0.08], [[X - 3.6, 0.36, 3.44], [X - 2.4, 0.36, 3.44], [X + 1.6, 0.36, 3.44]], "steel2");
  BOX("dUsb", "dScr", X + 6.98, X + 7.04, 0.24, 0.42, -0.45, 0.45, "rubber");
  PA("dSpk", "dScr", "box", [0.06, 0.1, 0.1], Array.from({ length: 6 }, (_, i) => [X + 7.01, 0.33, R2(1.0 + i * 0.22)]), "rubber");
  // 主機板（主機板組）：綠板＋走線、處理器（大）、電源管理晶片（處理器旁、屏蔽罩外）、電感一排、電容一群、相機模組（朝背蓋）、電池與螢幕排線連接器
  const B0 = 0.23, B1 = 0.31;
  LAY("dBoard", [8, 8, X - 3.4, 0]);
  BOX("dPcb", "dBoard", X - 6.6, X - 0.3, B0, B1, -3.0, 3.0, "pcbT");
  BOX("dSoc", "dBoard", X - 5.0, X - 2.8, B1, B1 + 0.18, -1.5, 0.6, "soc");
  BOX("dSocT", "dBoard", X - 4.8, X - 3.0, B1 + 0.18, B1 + 0.22, -1.3, 0.4, "chrome");
  BOX("dPmic", "dBoard", X - 2.3, X - 1.1, B1, B1 + 0.14, 1.15, 2.25, "soc");
  P({ id: "dPmicPin1", layer: "dBoard", shape: "cyl", size: [0.07, 0.01], rot: V, pos: [X - 2.15, R2(B1 + 0.145), 2.1], mat: "seam" });
  PA("dInd", "dBoard", "box", [0.42, 0.3, 0.42], [-2.5, -1.9, -1.3, -0.7].map((dx) => [X + dx, R2(B1 + 0.15), 2.7]), "ind");
  PA("dIndT", "dBoard", "box", [0.28, 0.02, 0.28], [-2.5, -1.9, -1.3, -0.7].map((dx) => [X + dx, R2(B1 + 0.31), 2.7]), "steel2");
  PA("dCapM", "dBoard", "box", [0.16, 0.1, 0.09], [...Array.from({ length: 8 }, (_, i) => [R2(X - 2.4 + i * 0.18), R2(B1 + 0.05), 0.65]), ...Array.from({ length: 6 }, (_, i) => [R2(X - 0.85), R2(B1 + 0.05), R2(1.15 + i * 0.2)]),
    ...Array.from({ length: 10 }, (_, i) => [R2(X - 5.2 + i * 0.25), R2(B1 + 0.05), 0.95])], "ceram");
  PA("dCam", "dBoard", "cyl", [0.5, 0.5], [[X - 5.7, R2(B1 + 0.25), -2.1], [X - 5.7, R2(B1 + 0.25), -0.8]], "dark", { rot: V });
  PA("dCamL", "dBoard", "cyl", [0.3, 0.02], [[X - 5.7, R2(B1 + 0.51), -2.1], [X - 5.7, R2(B1 + 0.51), -0.8]], "glassDark", { rot: V });
  PA("dConn", "dBoard", "box", [0.5, 0.14, 0.9], [[X - 0.8, R2(B1 + 0.07), -2.0], [X - 6.0, R2(B1 + 0.07), 2.0]], "conn");
  // 屏蔽罩（主機板組）：只罩處理器那一區（電源管理晶片在罩外，看得到）
  LAY("dShield", [4, 4, X - 3.9, 0]);
  const S0 = B1 + 0.26;
  BOX("dShT", "dShield", X - 5.25, X - 2.55, S0, S0 + 0.04, -1.75, 0.85, "steel2");
  PA("dShSx", "dShield", "box", [2.7, 0.26, 0.04], [[X - 3.9, R2(S0 - 0.11), -1.75], [X - 3.9, R2(S0 - 0.11), 0.85]], "steel2");
  PA("dShSz", "dShield", "box", [0.04, 0.26, 2.6], [[X - 5.25, R2(S0 - 0.11), -0.45], [X - 2.55, R2(S0 - 0.11), -0.45]], "steel2");
  PA("dShH", "dShield", "box", [0.12, 0.01, 0.12], Array.from({ length: 12 }, (_, i) => [R2(X - 4.9 + (i % 6) * 0.4), R2(S0 + 0.045), R2(-1.2 + Math.floor(i / 6) * 1.2)]), "dark");
  // 電池（電池組）：鋁箔軟包、上面一張貼紙、往主機板接的排線、拉膠條
  LAY("dBatt", [7, 7, X + 3.3, 0]);
  BOX("dBat", "dBatt", X + 0.0, X + 6.6, 0.23, 0.72, -3.0, 3.0, "cdBatt");
  BOX("dBatL", "dBatt", X + 0.6, X + 6.0, 0.72, 0.73, -2.4, 2.4, "cdBattL");
  PA("dBatS", "dBatt", "box", [5.4, 0.006, 0.12], [[X + 3.3, 0.734, -1.6], [X + 3.3, 0.734, 1.6]], "seam");
  BOX("dBatF", "dBatt", X - 0.8, X + 0.0, 0.5, 0.54, -2.25, -1.75, "cof");
  PA("dBatTab", "dBatt", "box", [0.5, 0.02, 0.7], [[X + 6.3, 0.73, -2.0], [X + 6.3, 0.73, 2.0]], "rubber");
  // 背蓋（外殼組）：玻璃背板、相機凸台（對準主機板相機）、鏡頭環、閃光燈
  LAY("dBack", [15, 8, X, 0]);
  BOX("dBk", "dBack", X - 7.0, X + 7.0, 0.74, 0.84, -3.4, 3.4, "cdBack");
  BOX("dBkBump", "dBack", X - 6.5, X - 4.9, 0.84, 0.96, -2.85, -0.05, "glassDark");
  P({ id: "dBkLens", layer: "dBack", shape: "tube", size: [0.42, 0.3, 0.04], rot: V, pos: [0, 0.98, 0], at: [[X - 5.7, 0, -2.1], [X - 5.7, 0, -0.8]], mat: "steel2" });
  P({ id: "dBkFl", layer: "dBack", shape: "cyl", size: [0.14, 0.02], rot: V, pos: [X - 5.2, 0.97, -0.3], mat: "cdBattL" });
  anchors.dPmic = A("dBoard", [X - 1.4, R2(B1 + 0.14), 1.8], 0, -90);
  const mb = STAND("d", X, 3.9, true);
  // 拆開：沿厚度軸（直立後＝朝鏡頭 +z，斜擺後＝右前方）每層 DG 單位 × 層序（genscript 換算成 dx／dz）
  const DXP = { dScr: -2, dBoard: -1, dShield: 0, dBatt: 1, dBack: 2 };   // 以屏蔽罩為中心往兩側拆開（組回與拆開時整體置中不漂移）
  actions.dHiCase = { type: "pulse", parts: ["dBk", "dBkBump", "dScrG", "dFrmX", "dFrmZ", "dMidP"], color: "olC", glow: 0.18, freq: 0.02, halo: 0, steady: true };
  actions.dHiBatt = { type: "pulse", parts: ["dBat", "dBatL"], color: "olC", glow: 0.18, freq: 0.02, halo: 0, steady: true };
  actions.dHiBoard = { type: "pulse", parts: ["dPcb", "dSoc", "dInd", "dCapM", "dShT", "dShSx", "dShSz"], color: "olC", glow: 0.18, freq: 0.02, halo: 0, steady: true };
  actions.dPmicOn = { type: "pulse", parts: ["dPmic"], color: "glowAC", glow: 1.4, freq: 1.0, halo: 0.6 };
  OLBOX("dOlBack", "dBack", [mb([X - 7.0, X + 7.0, 0.74, 0.96, -3.4, 3.4])], 0.06);
  OLBOX("dOlScr", "dScr", [mb([X - 7.0, X + 7.0, 0, 0.66, -3.4, 3.4])], 0.06);
  OLBOX("dOlBatt", "dBatt", [mb([X + 0.0, X + 6.6, 0.23, 0.73, -3.0, 3.0])], 0.06);
  OLBOX("dOlBoard", "dBoard", [mb([X - 6.6, X - 0.3, B0, B1 + 0.5, -3.0, 3.0])], 0.06);
  OLBOX("dOlShield", "dShield", [mb([X - 5.25, X - 2.55, B1 + 0.04, S0 + 0.04, -1.75, 0.85])], 0.045);
  YAWST("d", [X, 0, 0], DYAW, /Desk$/);
  info.D = { X, DXP, DG: Number(process.env.D_DG ?? 2.6), YAW: DYAW, OL: { dOlBack: "dBack", dOlScr: "dScr", dOlBatt: "dBatt", dOlBoard: "dBoard", dOlShield: "dShield" } };

  // ═════ 站 e：電源管理晶片封裝（覆晶 BGA 示意）═════
  const EX = 600;
  FLOOR("e", EX);
  // 錫球（底座，不動）：6×6 陣列
  LAY("eBall", [8, 8, EX, 0]);
  PA("eBallS", "eBall", "sphere", [0.26], Array.from({ length: 36 }, (_, i) => [R2(EX - 2.5 + (i % 6) * 1.0), 0.26, R2(-2.5 + Math.floor(i / 6) * 1.0)]), "solder");
  // 載板（底座）：多層（防焊、銅、介電、核心），上表面銅墊（接凸塊）、邊緣小電容
  const SB0 = 0.5;
  LAY("eSub", [8, 8, EX, 0]);
  const SBL = [["sm", 0.05], ["cu", 0.04], ["abf", 0.1], ["fiber", 0.16], ["abf", 0.1], ["cu", 0.04], ["sm", 0.05]];
  let y = SB0; SBL.forEach(([m, t], i) => { BOX(`eSubL${i}`, "eSub", EX - 3.3, EX + 3.3, y, y + t, -3.3, 3.3, m); y += t; });
  const SB1 = R2(y);
  PA("eSubPad", "eSub", "box", [0.26, 0.02, 0.26], Array.from({ length: 49 }, (_, i) => [R2(EX - 1.5 + (i % 7) * 0.5), R2(SB1 + 0.01), R2(-1.5 + Math.floor(i / 7) * 0.5)]), "padAu");
  PA("eSubCap", "eSub", "box", [0.36, 0.14, 0.2], [[EX + 2.7, R2(SB1 + 0.07), -2.4], [EX + 2.7, R2(SB1 + 0.07), 2.4], [EX - 2.7, R2(SB1 + 0.07), 2.4]], "ceram");
  // 銅柱凸塊（底座）：7×7 銅柱＋頂端錫帽
  const BP0 = R2(SB1 + 0.02), BP1 = R2(BP0 + 0.3);
  LAY("eBump", [5, 5, EX, 0]);
  PA("eBumpC", "eBump", "cyl", [0.12, 0.24], Array.from({ length: 49 }, (_, i) => [R2(EX - 1.5 + (i % 7) * 0.5), R2(BP0 + 0.12), R2(-1.5 + Math.floor(i / 7) * 0.5)]), "cu", { rot: V });
  PA("eBumpS", "eBump", "cyl", [0.12, 0.06], Array.from({ length: 49 }, (_, i) => [R2(EX - 1.5 + (i % 7) * 0.5), R2(BP1 - 0.03), R2(-1.5 + Math.floor(i / 7) * 0.5)]), "solder", { rot: V });
  // 晶粒（上層）：半透明矽本體，電路面朝下（覆晶）：功率開關區（大面積指狀電晶體，橘銅）＋控制區（小方格邏輯，藍）
  const DI0 = BP1, DI1 = R2(DI0 + 0.4);
  LAY("eDie", [5, 5, EX, 0]);
  BOX("eDieB", "eDie", EX - 1.9, EX + 1.9, DI0, DI1, -1.9, 1.9, "cdSi");
  PA("eDieSw", "eDie", "box", [2.1, 0.07, 0.16], Array.from({ length: 12 }, (_, i) => [R2(EX - 0.75), R2(DI0 + 0.04), R2(-1.65 + i * 0.3)]), "cdPsw");
  PA("eDieCtl", "eDie", "box", [0.26, 0.07, 0.26], Array.from({ length: 3 * 9 }, (_, i) => [R2(EX + 0.85 + (i % 3) * 0.38), R2(DI0 + 0.04), R2(-1.6 + Math.floor(i / 3) * 0.4)]), "cdCtl");
  PA("eDieGap", "eDie", "box", [0.04, 0.075, 3.6], [[EX + 0.5, R2(DI0 + 0.04), 0]], "seam");
  // 封膠（上層）：黑色環氧模封、一號腳圓點、頂面雷射刻印線（不放字）
  const MO0 = SB1, MO1 = R2(DI1 + 0.5);
  LAY("eMold", [6, 6, EX, 0]);
  BOX("eMoldB", "eMold", EX - 2.6, EX + 2.6, MO0, MO1, -2.6, 2.6, "cdMold");
  P({ id: "eMoldPin1", layer: "eMold", shape: "cyl", size: [0.18, 0.01], rot: V, pos: [EX - 2.1, R2(MO1 + 0.006), 2.1], mat: "steel2" });
  PA("eMoldMk", "eMold", "box", [2.6, 0.006, 0.08], [[EX + 0.2, R2(MO1 + 0.004), -0.6], [EX + 0.2, R2(MO1 + 0.004), 0.0], [EX - 0.3, R2(MO1 + 0.004), 0.6]], "seam");
  anchors.eMold = A("eMold", [EX - 2.4, MO1, -2.4], 0, -90);
  anchors.eSub = A("eSub", [EX - 3.1, SB1, 3.1], 0, -90);
  const mbe = STAND("e", EX, 3.8);
  const EXP = { eBall: -2, eSub: -1, eBump: 0, eDie: 0.9, eMold: 2.9 };   // 封膠多拉開一格，露出晶粒兩區
  actions.eHiTop = { type: "pulse", parts: ["eMoldB", "eDieB"], color: "olC", glow: 0.18, freq: 0.02, halo: 0, steady: true };
  actions.eHiBase = { type: "pulse", parts: ["eBumpC", "eSubL1", "eSubL3", "eSubL5", "eSubL6", "eBallS"], color: "olC", glow: 0.18, freq: 0.02, halo: 0, steady: true };
  actions.eWarm = { type: "pulse", parts: ["eDieSw"], color: "cdWarmC", glow: 0.7, freq: 0.5, halo: 0 };   // 開關切換有少量損耗→功率開關區微熱（淡橘）
  OLBOX("eOlMold", "eMold", [mbe([EX - 2.6, EX + 2.6, MO0, MO1, -2.6, 2.6])], 0.045);
  OLBOX("eOlDie", "eDie", [mbe([EX - 1.9, EX + 1.9, DI0, DI1, -1.9, 1.9])], 0.04);
  OLBOX("eOlBump", "eBump", [mbe([EX - 1.65, EX + 1.65, BP0, BP1, -1.65, 1.65])], 0.035);
  OLBOX("eOlSub", "eSub", [mbe([EX - 3.3, EX + 3.3, SB0, SB1, -3.3, 3.3])], 0.045);
  OLBOX("eOlBall", "eBall", [mbe([EX - 2.8, EX + 2.8, 0, 0.52, -2.8, 2.8])], 0.045);
  YAWST("e", [EX, 0, 0], EYAW, /Desk$/);
  info.E = { X: EX, EXP, DG: Number(process.env.E_DG ?? 2.0), YAW: EYAW, OL: { eOlMold: "eMold", eOlDie: "eDie", eOlBump: "eBump", eOlSub: "eSub", eOlBall: "eBall" } };
}
