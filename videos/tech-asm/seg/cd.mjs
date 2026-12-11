// 段 C＋D（s5–s8）的 3D 站別（只准改本檔；共用積木從 ../lib/kit.mjs import，不准改 kit）。
// 站別前綴（層 id＝前綴小寫字母＋大寫開頭）：d＝s5 A 脈衝自我限制（x 500）｜e＝s6 吹淨＋B（x 600）｜f＝s7 閥門時序循環（x 700）｜p＝s8 加熱與射頻電路（x 800）｜備用 q（x 900）
// 新材質一律 cd 開頭；gen-model.mjs 會擋「覆蓋既有材質／色票」。
// 查證（physics-spec.md 第 1–6 節、visual-spec.md）：
//   反應腔剖面（另建，不引用 a* 層）：上蓋（螺栓、O 形環）→噴淋頭（擴散氣室＋阻流板、底板密布小孔＝剖面看到一段一段的孔）→反應空間（窄縫 0.75）
//     →晶圓（直徑 3）→晶座（內嵌加熱絲、升降銷）→中央支撐軸＋波紋管；側壁陶瓷襯環；晶座外圈＝環形抽氣通道→腔底抽氣口→集氣管→蝶閥→深藍乾式幫浦。
//   快速 ALD 閥組：歧管上三顆閥（A 橙、吹淨 灰藍、B 青；黑色氣缸頭、綠色狀態燈＝開閥才亮），各自接保溫管路往左（氣源在畫面外）。
//   氣體＝大量細粒子層流：噴淋頭每個孔向下→越靠中心越貼近晶圓（停滯點流）→沿晶圓徑向往外→過邊緣往下進抽氣環→抽氣口→集氣管→幫浦。
//     每種氣體 8 道噴淋頭流 × 3 道並排 × 10 顆＝240 顆＋進氣、抽氣。A 橙、B 青、吹淨 灰藍、副產物甲烷 淡黃；A、B 絕不同時在腔內（cd.py 用時間窗擋）。
//   自我限制特寫（放大鏡）：晶圓表面兩排羥基格點（紅 O＋白 H）；A 分子（鋁＝橙球＋兩個甲基小白球）一格一格佔住；佔滿後飄來的 A 分子彈開、被氣流帶走。
//   s6 吹淨推走殘餘 A 與副產物→B（水氣）落在 A 分子上反應→A 分子消失、長出新的一層（亮起）＋新的羥基、副產物往上被帶走。
//   s7 一個循環：閥門三顆依 A／吹淨／B／吹淨 輪流亮；放大的反應空間裡膜一層一層疊高（每層＝一個循環，厚度誇大示意）。
//   s8 兩張閉合電路：①直流電源＋→溫控器→加熱絲（嵌在晶座內，鋸齒）→回電源−；熱電偶（晶座→溫控器）回授；晶座色溫 灰→暗紅→橙（示意）。
//     ②射頻產生器（正弦）→同軸→匹配箱（可變電容 C1 串聯、C2 並聯到地、電感 L）→上電極（噴淋頭，陶瓷絕緣饋入）→電漿（只在兩極間）→晶座／腔體接地→回產生器。
//     射頻是交流：電流點在迴路上來回（雙向）、同軸上方一道來回的正弦波；電漿只在 B 步亮（粉紫輝光＋細粒子、兩極附近暗鞘層）。
import { R2, D2R, palette, materials, M, glowM, anchors, actions, info, P, LAY, BOX, VC, HXC, SPH, PA, PIPEA, FLOOR, plen, A, V, HX } from "../lib/kit.mjs";

export const SEG = "cd";
export const PREFIX = ["d", "e", "f", "p", "q"];
export const NAMES = { d: "A 脈衝自我限制（s5）", e: "吹淨＋B（s6）", f: "閥門時序循環（s7）", p: "加熱與射頻電路（s8）" };

// ── 本段材質（cd 開頭）──
function cdMaterials() {
  Object.assign(palette, {
    cdAC: "#F08A24", cdBC: "#22C3D6", cdPgC: "#8FA9CC", cdBpC: "#F3E27A", cdOC: "#E5484D", cdHC: "#FFFFFF", cdMeC: "#E9EEF4",
    cdBackC: "#56627A", cdCutC: "#9AA6B8", cdShC: "#B8C2D0", cdSusC: "#8C96A6", cdWfC: "#4F6688", cdOxC: "#7F93B5", cdLampOffC: "#59606C", cdLampC: "#2FE07A",
    cdPumpC: "#24407A", cdHeatC: "#C2552B", cdHotRC: "#B3261E", cdHotOC: "#FF8A1E", cdCurC: "#FFD34D", cdTcC: "#2FBF71", cdRfC: "#FF6FB5",
    cdPlC: "#C77DFF", cdPlGlowC: "#E3B6FF", cdGndC: "#2B2F36", cdNewC: "#7FE3D6", cdBoxC: "#3E4A60", cdFaceC: "#E9EEF4", cdCoaxC: "#1D2129", cdInsC: "#F7F4EC",
    cdFilmC: "#6FD0C4", cdFilmBC: "#4FB3A7", cdFrameC: "#2E3A55", cdTapeC: "#E8743B", cdLcdGC: "#7FE3A0",
  });
  Object.assign(materials, {
    cdA: M("std", "cdAC", { rough: 0.35, metal: 0.1, env: 0.4 }), cdB: M("std", "cdBC", { rough: 0.35, metal: 0.1, env: 0.4 }), cdPg: M("std", "cdPgC", { rough: 0.35, metal: 0.1, env: 0.4 }),
    cdO: M("std", "cdOC", { rough: 0.4, metal: 0, env: 0.3 }), cdH: M("std", "cdHC", { rough: 0.4, metal: 0, env: 0.3 }), cdMe: M("std", "cdMeC", { rough: 0.5, metal: 0, env: 0.3 }),
    cdBack: M("std", "cdBackC", { rough: 0.7, metal: 0.3, env: 0.2 }), cdCut: M("std", "cdCutC", { rough: 0.35, metal: 0.8, env: 0.5, tex: "brushed", texScale: 2 }),
    cdSh: M("std", "cdShC", { rough: 0.3, metal: 0.85, env: 0.6 }), cdSus: M("std", "cdSusC", { rough: 0.5, metal: 0.2, env: 0.3 }),
    cdWf: M("std", "cdWfC", { rough: 0.15, metal: 0.7, env: 0.9 }), cdOx: M("std", "cdOxC", { rough: 0.3, metal: 0.3, env: 0.5 }),
    cdLampOff: M("std", "cdLampOffC", { rough: 0.4, metal: 0.1 }), cdPump: M("std", "cdPumpC", { rough: 0.45, metal: 0.4, env: 0.4 }),
    cdHeat: M("std", "cdHeatC", { rough: 0.5, metal: 0.3, emissive: "cdHeatC", ei: 0.15 }), cdBox: M("std", "cdBoxC", { rough: 0.45, metal: 0.4, env: 0.35 }),
    cdFace: M("std", "cdFaceC", { rough: 0.6, metal: 0, emissive: "cdFaceC", ei: 0.1 }), cdCoax: M("std", "cdCoaxC", { rough: 0.5, metal: 0.2 }),
    cdIns: M("std", "cdInsC", { rough: 0.5, metal: 0, env: 0.3 }),
    cdFilm: M("std", "cdFilmC", { rough: 0.35, metal: 0.1, env: 0.4 }), cdFilmB: M("std", "cdFilmBC", { rough: 0.35, metal: 0.1, env: 0.4 }),
    cdFrame: M("std", "cdFrameC", { rough: 0.6, metal: 0.2 }), cdTape: M("std", "cdTapeC", { rough: 0.7, metal: 0 }),
    cdPlGlow: glowM("cdPlGlowC", 0.32, 0.9), cdCurW: M("std", "cdHeatC", { rough: 0.5, metal: 0.3 }),
    cdTcW: M("std", "cdTcC", { rough: 0.5, metal: 0.1 }), cdGnd: M("std", "cdGndC", { rough: 0.5, metal: 0.3 }), cdRed: M("std", "cdOC", { rough: 0.4, metal: 0.2 }),
    cdLcdG: M("std", "cdLcdGC", { emissive: "cdLcdGC", ei: 0.5, rough: 0.4, metal: 0 }), cdGlass: M("phys", "panel", { rough: 0.2, metal: 0, clearcoat: 0.6, opacity: 0.3, env: 0.5 }),
  });
}

// ── 本段小工具 ──
const WIRE = (id, layer, pts, r, mat) => PIPEA(id, layer, pts, r, mat, { jmat: mat });
// 流動點（細粒子）：v＝每秒走幾單位；lanes＝沿 z 並排幾道（層流的厚度）
const FLOW = (id, layer, pts, color, o = {}) => {
  const L = plen(pts), n = o.n ?? Math.max(3, Math.min(12, Math.round(L / 0.45)));
  actions[id] = { type: "flow", layer, path: pts.map((p) => p.map(R2)), n, size: o.size ?? 0.07, shape: o.shape ?? "dot", rate: R2((o.v ?? 1.4) / L), color,
    rim: o.rim ?? "#1D2433", rimScale: 1.35, rimO: 0.45, trail: o.trail ?? 1, trailGap: 0.03, trailColor: color, track: false,
    ...(o.lanes ? { lanes: o.lanes, laneGap: o.gap ?? 0.32, laneDir: [0, 0, 1] } : {}), ...(o.x ?? {}) };
};
const HI = (id, ps, o = {}) => (actions[id] = { type: "pulse", parts: ps, color: o.color ?? "glowAC", glow: o.glow ?? 0.9, freq: 0.02, halo: o.halo ?? 0, steady: true });
const BLINK = (id, ps, o = {}) => (actions[id] = { type: "pulse", parts: ps, color: o.color ?? "glowAC", glow: o.glow ?? 1.0, freq: o.freq ?? 1.5, halo: o.halo ?? 0 });
// 斜桿（放大鏡的引線、鋸齒、電容的可變箭頭）：a→b（在 xy 平面）
const ROD = (id, layer, a, b, r, mat) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); P({ id, layer, shape: "box", size: [r, R2(L), r], rot: [0, 0, R2(Math.atan2(-dx, dy) / D2R)], pos: [R2((a[0] + b[0]) / 2), R2((a[1] + b[1]) / 2), R2(a[2] ?? 0)], mat }); };
// 鋸齒（加熱絲＝電阻符號）：x0→x1、中心 y、振幅 h、k 個齒
const ZIG = (id, layer, x0, x1, y, h, k, z, r, mat) => { const st = (x1 - x0) / (2 * k); for (let i = 0; i < 2 * k; i++) ROD(`${id}${i}`, layer, [x0 + i * st, y + (i % 2 ? h : -h), z], [x0 + (i + 1) * st, y + (i % 2 ? -h : h), z], r, mat); };
// 來回（交流）：路徑走過去再走回來，點一半往前、一半往回
const BACKFORTH = (pts) => [...pts, ...pts.slice(0, -1).reverse()];

// ═════ 反應腔剖面（前半切掉，看得到裡面）：回傳幾何 ═════
// yb＝腔底板下緣；Z0..Z1＝剖面深度（後面一塊深色背板）。o.pump＝畫集氣管＋蝶閥＋幫浦（否則只畫抽氣口短管）；o.zig＝加熱絲改畫成鋸齒（電路幕）
function CHAMBER(pre, X, o = {}) {
  const L = `${pre}Ch`, yb = o.yb ?? 1.0, Z0 = -1.5, Z1 = 0.25, y = (v) => R2(yb + v), x = (v) => R2(X + v);
  LAY(L, [9.5, 3.2, X + 0.8, -0.6]);
  BOX(`${pre}Back`, L, x(-2.45), x(2.45), y(0.3), y(3.4), Z0 - 0.06, Z0, "cdBack");
  for (const [i, [a, b]] of [[-2.75, -2.25], [-1.85, -0.4], [0.4, 1.85], [2.25, 2.75]].entries()) BOX(`${pre}Bot${i}`, L, x(a), x(b), y(0), y(0.3), Z0, Z1, "cdCut");
  BOX(`${pre}WallL`, L, x(-2.75), x(-2.45), y(0.3), y(3.4), Z0, Z1, "cdCut"); BOX(`${pre}WallR`, L, x(2.45), x(2.75), y(0.3), y(3.4), Z0, Z1, "cdCut");
  BOX(`${pre}LinL`, L, x(-2.45), x(-2.3), y(1.25), y(2.8), Z0, Z1 - 0.05, "ceram"); BOX(`${pre}LinR`, L, x(2.3), x(2.45), y(1.25), y(2.8), Z0, Z1 - 0.05, "ceram");
  BOX(`${pre}Lid`, L, x(-2.85), x(2.85), y(3.4), y(4.0), Z0, Z1, "cdCut");
  PA(`${pre}Bolt`, L, "cyl", [0.11, 0.16], [-2.55, -1.6, 1.6, 2.55].map((v) => [x(v), y(4.08), -0.6]), "steel", { rot: V });
  PA(`${pre}Oring`, L, "box", [0.22, 0.05, R2(Z1 - Z0)], [[x(-2.6), y(3.4), R2((Z0 + Z1) / 2)], [x(2.6), y(3.4), R2((Z0 + Z1) / 2)]], "rubber");
  BOX(`${pre}ShRL`, L, x(-2.0), x(-1.85), y(2.55), y(3.4), Z0, Z1, "cdSh"); BOX(`${pre}ShRR`, L, x(1.85), x(2.0), y(2.55), y(3.4), Z0, Z1, "cdSh");
  BOX(`${pre}Baf`, L, x(-1.0), x(1.0), y(3.0), y(3.05), Z0, Z1, "cdSh");
  const NH = 19, hw = 0.06, sw = R2((3.7 - NH * hw) / (NH + 1)), holes = [];
  for (let k = 0; k <= NH; k++) { const a = -1.85 + k * (sw + hw); BOX(`${pre}Sh${k}`, L, x(a), x(a + sw), y(2.55), y(2.75), Z0, Z1, "cdSh"); if (k < NH) holes.push(R2(a + sw + hw / 2)); }
  VC(`${pre}Inl`, L, 0.18, y(3.4), y(4.9), "steel2", { x: X, z: -0.3 });
  BOX(`${pre}Sus`, L, x(-1.7), x(1.7), y(1.3), y(1.75), Z0 + 0.2, Z1 - 0.02, "cdSus");
  if (!o.zig) PA(`${pre}Htr`, L, "cyl", [0.065, R2(Z1 - Z0 - 0.3)], [-1.4, -0.95, -0.45, 0.45, 0.95, 1.4].map((v) => [x(v), y(1.52), R2((Z0 + Z1) / 2 + 0.08)]), "cdHeat");
  PA(`${pre}Pin`, L, "cyl", [0.035, 0.55], [[x(-1.05), y(1.28), 0.05], [x(1.05), y(1.28), 0.05]], "ceram", { rot: V });
  VC(`${pre}Shaft`, L, 0.32, y(-0.5), y(1.3), "steel2", { x: X, z: -0.3 });
  PA(`${pre}Bel`, L, "tube", [0.5, 0.33, 0.06], [-0.45, -0.35, -0.25, -0.15, -0.05].map((v) => [X, y(v), -0.3]), "steel", { rot: V });
  BOX(`${pre}Wf`, L, x(-1.5), x(1.5), y(1.75), y(1.8), Z0 + 0.25, Z1, "cdWf");
  const exB = y(o.pump ? -0.75 : -0.45);
  VC(`${pre}ExL`, L, 0.17, exB, y(0.0), "steel2", { x: x(-2.05), z: -0.3 }); VC(`${pre}ExR`, L, 0.17, exB, y(0.0), "steel2", { x: x(2.05), z: -0.3 });
  if (o.pump) {
    HXC(`${pre}Hdr`, L, 0.2, x(-2.05), x(3.35), y(-0.75), -0.3, "steel2");
    P({ id: `${pre}BfH`, layer: L, shape: "tube", size: [0.3, 0.22, 0.24], rot: HX, pos: [x(2.85), y(-0.75), -0.3], mat: "steel" });
    P({ id: `${pre}BfD`, layer: L, shape: "cyl", size: [0.2, 0.03], rot: [0, 55, 0], pos: [x(2.85), y(-0.75), -0.3], mat: "dark" });
    BOX(`${pre}Pump`, L, x(3.35), x(4.75), y(-1.0), y(0.35), -1.0, 0.4, "cdPump");
    PA(`${pre}Grl`, L, "box", [1.1, 0.05, 0.02], [-0.75, -0.55, -0.35, -0.15].map((v) => [x(4.05), y(v), 0.41]), "dark");
    BOX(`${pre}PumpJ`, L, x(4.25), x(4.65), y(0.35), y(0.6), -0.4, 0.1, "dark");
  }
  // 歧管＋三顆快速閥（A 橙／吹淨 灰藍／B 青：顏色環；黑色氣缸頭；綠色狀態燈）＋各自的保溫管路往左（A 那條纏橘色加熱帶）
  const G = `${pre}Gas`; LAY(G, [4.2, 1.2, X - 2.2, 0]);
  HXC(`${pre}Mani`, G, 0.12, x(-3.95), x(-0.18), y(4.6), -0.3, "steel2");
  const VX = { A: -3.4, P: -2.55, B: -1.7 }, COL = { A: "cdA", P: "cdPg", B: "cdB" }, FY = { A: 4.05, P: 4.2, B: 4.35 };
  for (const [k, vx] of Object.entries(VX)) {
    BOX(`${pre}V${k}`, G, x(vx - 0.24), x(vx + 0.24), y(4.72), y(5.1), -0.54, -0.06, "steel2");
    VC(`${pre}V${k}Band`, G, 0.22, y(5.1), y(5.18), COL[k], { x: x(vx), z: -0.3 });
    VC(`${pre}V${k}Head`, G, 0.2, y(5.18), y(5.48), "dark", { x: x(vx), z: -0.3 });
    SPH(`${pre}V${k}Lamp`, G, 0.08, x(vx), y(4.92), -0.02, "cdLampOff");
    WIRE(`${pre}F${k}`, G, [[x(vx), y(4.48), -0.3], [x(vx), y(FY[k]), -0.3], [x(-4.3), y(FY[k]), -0.3]], 0.06, k === "A" ? "cdTape" : "steel2");
  }
  // r3：不取正中央的孔（hx＝0 時 sign＝0，那道流線會直直穿過晶圓、晶座、支撐軸到腔底）；左右各 5 道
  const pick = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map((k) => holes[k]);
  if (pick.some((h) => Math.abs(h) < 0.05)) throw new Error("噴淋頭流線不可取正中央的孔");
  return { pre, L, G, yb, X, wf: y(1.8), plen: y(3.2), mani: y(4.6), holes: pick, VX: Object.fromEntries(Object.entries(VX).map(([k, v]) => [k, x(v)])), exY: y(o.pump ? -0.75 : -0.45), pump: !!o.pump, Z0, Z1, y, x };
}

// 一種氣體從閥到幫浦的整套流動點（細粒子層流）：feed（閥→歧管）→進氣管→12 道噴淋頭流（4 道並排＝層流厚度，細粒）→抽氣（集氣管→幫浦）＋閥燈。
// r2：氣體要「先經晶圓再到排氣」：每一段的流動點從上一段的第一顆到達時才開跑（stages＝[動作 id, 延遲幀]，cd.py 照延遲 run）
function GASFLOW(id, C, k, color, o = {}) {
  const { L, G, X, wf, plen: pl, mani, holes, VX, exY, y } = C, rim = o.rim ?? "#5A3A1A", v = o.v ?? 3.0, sz = o.size ?? 0.045, vx = VX[k], st = [];
  const fr = (len, vv) => Math.round((len / vv) * 30);
  const pf = [[vx, y(4.9), -0.3], [vx, mani, -0.3], [X - 0.18, mani, -0.3]], pi = [[X, mani, 0.3], [X, pl, 0.3]];
  FLOW(`${id}F`, G, pf, color, { v: 5, size: 0.06, n: 10, rim, trail: 0, x: { rimO: 0.3, jitter: 0.04 } }); st.push([`${id}F`, 0]);
  const dI = fr(plen(pf), 5);
  FLOW(`${id}I`, L, pi, color, { v: 5, size: 0.06, n: 7, rim, trail: 0, x: { rimO: 0.3, jitter: 0.05 } }); st.push([`${id}I`, dI]);
  const dS = dI + fr(plen(pi), 5); let maxL = 0;
  holes.forEach((hx, i) => {
    const s = Math.sign(hx), a = Math.abs(hx), ys = R2(wf + 0.08 + 0.26 * (a / 1.7)), ex = R2(X + s * 2.05);
    const pts = [[X, pl, 0], [X + hx, R2(pl - 0.25), 0], [X + hx, ys, 0], [R2(X + s * 1.78), ys, 0], [ex, y(1.15), 0], [ex, R2(exY + 0.1), 0]];
    maxL = Math.max(maxL, plen(pts));
    // r3 打散串珠：每道流線速度 ±15%、顆數 14／16／18 輪替、相位錯開（< 一個間距，不影響分段到達）、側向抖動加大
    const hh = ((i * 0.618034) % 1), nn = (o.n ?? 16) + ((i % 3) - 1) * 2;
    FLOW(`${id}S${i}`, L, pts, color, { v: R2(v * (0.85 + 0.3 * hh)), size: sz, n: nn, lanes: 4, gap: 0.26, rim, trail: 0, x: { rimO: 0.3, rimScale: 1.25, jitter: 0.1, phase: R2(hh / nn) } }); st.push([`${id}S${i}`, dS]);
  });
  if (C.pump) { FLOW(`${id}X`, L, [[X - 2.05, exY, 0.05], [X + 3.35, exY, 0.05], [X + 3.7, R2(exY - 0.1), 0.42]], color, { v: 4, size: 0.05, n: 16, rim, trail: 0, x: { rimO: 0.3, jitter: 0.08 } }); st.push([`${id}X`, dS + fr(maxL * 0.8, v)]); }
  actions[`${id}Lamp`] = { type: "pulse", parts: [`${C.pre}V${k}Lamp`], color: "cdLampC", glow: 1.3, freq: 0.02, halo: 0.35, steady: true }; st.push([`${id}Lamp`, 0]);
  return st;
}

// ═════ 放大鏡（晶圓表面特寫）：yc＝表面高度；格點 2 排 × 8 個（紅 O＋白 H＝羥基）；兩條引線連到晶圓上的一點 ═════
function MAGNIFIER(pre, X, yc, C) {
  const Lm = `${pre}Mg`; LAY(Lm, [5.6, 1.6, X, -0.2]);
  BOX(`${pre}MgSub`, Lm, X - 2.4, X + 2.4, yc - 0.55, yc - 0.15, -0.7, 0.7, "cdWf");
  BOX(`${pre}MgOx`, Lm, X - 2.4, X + 2.4, yc - 0.15, yc - 0.05, -0.7, 0.7, "cdOx");
  const fx0 = X - 2.65, fx1 = X + 2.65, fy0 = yc - 0.75, fy1 = yc + 1.45, t = 0.06, fz = -0.9;
  BOX(`${pre}MgFT`, Lm, fx0, fx1, fy1 - t, fy1, fz - t, fz, "cdFrame"); BOX(`${pre}MgFB`, Lm, fx0, fx1, fy0, fy0 + t, fz - t, fz, "cdFrame");
  BOX(`${pre}MgFL`, Lm, fx0, fx0 + t, fy0, fy1, fz - t, fz, "cdFrame"); BOX(`${pre}MgFR`, Lm, fx1 - t, fx1, fy0, fy1, fz - t, fz, "cdFrame");
  BOX(`${pre}MgBg`, Lm, fx0, fx1, fy0, fy1, fz - 0.1, fz - t, "panel2");
  const Ll = `${pre}MgL`; LAY(Ll, [3, 0.4, X + 0.4, 0]);
  const tgt = [X + 0.6, C.wf + 0.05, 0.3];
  ROD(`${pre}MgL0`, Ll, [fx0 + 0.4, fy0, 0.3], tgt, 0.03, "cdFrame"); ROD(`${pre}MgL1`, Ll, [fx1 - 0.4, fy0, 0.3], tgt, 0.03, "cdFrame");
  SPH(`${pre}MgDot`, Ll, 0.1, tgt[0], tgt[1], 0.3, "cdFrame");
  const site = [];
  for (let i = 0; i < 12; i++) site.push([R2(X - 2.09 + i * 0.38), 0]);   // r2：一排 12 格（2 排時後排被擋，看起來只有 8 格、和計數對不上）
  return { Lm, site, yc, fy1, fx0, fx1 };
}
const OH = (id, layer, site, yc) => {   // 羥基：紅 O＋白 H
  PA(`${id}O`, layer, "sphere", [0.09], site.map(([sx, sz]) => [sx, yc + 0.02, sz]), "cdO");
  PA(`${id}H`, layer, "sphere", [0.06], site.map(([sx, sz]) => [sx, yc + 0.14, sz]), "cdH");
};
const AMOL = (id, layer, sx, sz, yc) => {   // A 分子（吸附後）：鋁＝橙球＋兩個甲基小白球
  SPH(`${id}Al`, layer, 0.15, sx, yc + 0.16, sz, "cdA");
  PA(`${id}Me`, layer, "sphere", [0.085], [[sx - 0.13, yc + 0.3, sz], [sx + 0.13, yc + 0.3, sz]], "cdMe");
};

// ═════ 站 d（s5）：A 脈衝——A 閥開、橙色細粒子層流；放大鏡裡格點一格一格被佔滿，滿了多的彈開被抽走 ═════
function stationD() {
  const X = 500; FLOOR("d", X);
  const C = CHAMBER("d", X, { pump: true, yb: 1.0 });
  const gas = GASFLOW("dGa", C, "A", "cdAC");
  const Mg = MAGNIFIER("d", X, 7.2, C);
  OH("dOh", Mg.Lm, Mg.site, Mg.yc);
  const order = [4, 9, 1, 7, 11, 2, 6, 0, 10, 5, 8, 3];   // 佔位順序（散開，不是由左到右）
  order.forEach((k, i) => { const [sx, sz] = Mg.site[k]; LAY(`dS${i}`, [0.5, 0.5, sx, sz]); AMOL(`dS${i}`, `dS${i}`, sx, sz, Mg.yc); });
  [[-1.5, -0.2], [-0.3, 0.2], [0.9, -0.2], [1.8, 0.2], [-2.0, 0.2], [0.3, -0.2]].forEach(([dx, zz], i) => {
    FLOW(`dIn${i}`, Mg.Lm, [[X + dx, Mg.fy1 - 0.15, zz], [X + dx, Mg.yc + 0.32, zz]], "cdAC", { v: 1.1, size: 0.1, n: 3, rim: "#5A3A1A", x: { phase: R2(i * 0.17) } });
    FLOW(`dBo${i}`, Mg.Lm, [[X + dx - 0.3, Mg.fy1 - 0.15, zz], [X + dx, Mg.yc + 0.5, zz], [X + dx + 0.55, Mg.yc + 1.05, zz], [R2(Math.min(X + 2.45, X + dx + 1.4)), Mg.yc + 1.2, zz]], "cdAC", { v: 1.5, size: 0.1, n: 3, rim: "#5A3A1A", x: { phase: R2(i * 0.21) } });
  });
  HI("dFullHi", Array.from({ length: 12 }, (_, i) => `dS${i}Al`), { color: "cdAC", glow: 0.7 });
  Object.assign(anchors, { dMag: A(Mg.Lm, [X - 0.2, Mg.fy1, -0.9], 0, -90) });
  info.D = { X, CY: 4.6, gas };
}

// ═════ 站 e（s6）：吹淨（灰藍）推走殘餘 A（橙）與副產物（淡黃）→ B 閥開（青，水氣）→ 表面反應、新的一層亮起 ═════
function stationE() {
  const X = 600; FLOOR("e", X);
  const C = CHAMBER("e", X, { pump: true, yb: 1.0 });
  const res = [];
  [-1.2, -0.4, 0.4, 1.2].forEach((hx, i) => {
    const s = Math.sign(hx), ys = R2(C.wf + 0.3 + 0.1 * (i % 2));
    FLOW(`eRa${i}`, C.L, [[X + hx, ys, 0], [X + s * 1.78, ys, 0], [X + s * 2.05, C.y(1.15), 0], [X + s * 2.05, R2(C.exY + 0.1), 0]], "cdAC", { v: 2.2, size: 0.05, n: 8, lanes: 3, gap: 0.3, rim: "#5A3A1A", trail: 0, x: { phase: R2(i * 0.23), jitter: 0.06, rimO: 0.3 } });
    FLOW(`eRb${i}`, C.L, [[X + hx * 0.8, R2(ys + 0.15), 0.15], [X + s * 1.78, R2(ys + 0.1), 0.15], [X + s * 2.05, C.y(1.15), 0.15], [X + s * 2.05, R2(C.exY + 0.1), 0.15]], "cdBpC", { v: 2.4, size: 0.045, n: 8, lanes: 2, gap: 0.3, rim: "#6A5A10", trail: 0, x: { phase: R2(i * 0.31), jitter: 0.06, rimO: 0.3 } });
    res.push(`eRa${i}`, `eRb${i}`);
  });
  FLOW("eRx", C.L, [[X - 2.05, C.exY, 0.05], [X + 3.35, C.exY, 0.05], [X + 3.7, R2(C.exY - 0.1), 0.42]], "cdAC", { v: 3, size: 0.05, n: 12, rim: "#5A3A1A", trail: 0, x: { jitter: 0.08, rimO: 0.3 } }); res.push("eRx");
  const purge = GASFLOW("ePg", C, "P", "cdPgC", { rim: "#2F4A73", v: 3.6, n: 14 });
  const gasB = GASFLOW("eGb", C, "B", "cdBC", { rim: "#0F5A66" });
  const Mg = MAGNIFIER("e", X, 7.2, C);
  OH("eOh", Mg.Lm, Mg.site, Mg.yc);
  LAY("eAll", [5, 1, X, 0]); Mg.site.forEach(([sx, sz], i) => AMOL(`eA${i}`, "eAll", sx, sz, Mg.yc));
  [[-1.8, 0.2], [-0.6, -0.2], [0.6, 0.2], [1.8, -0.2], [-1.2, -0.2], [1.2, 0.2]].forEach(([dx, zz], i) => {
    FLOW(`eBin${i}`, Mg.Lm, [[X + dx, Mg.fy1 - 0.15, zz], [X + dx, Mg.yc + 0.45, zz]], "cdBC", { v: 1.1, size: 0.1, n: 3, rim: "#0F5A66", x: { phase: R2(i * 0.19) } });
    FLOW(`eBy${i}`, Mg.Lm, [[X + dx + 0.3, Mg.yc + 0.35, -zz], [X + dx + 0.7, Mg.yc + 1.0, -zz], [R2(Math.min(X + 2.45, X + dx + 1.5)), Mg.fy1 - 0.2, -zz]], "cdBpC", { v: 1.0, size: 0.07, n: 3, rim: "#6A5A10", x: { phase: R2(i * 0.27) } });
  });
  LAY("eNew", [5, 1, X, 0]);
  BOX("eNewL", "eNew", X - 2.4, X + 2.4, Mg.yc - 0.05, Mg.yc + 0.1, -0.7, 0.7, "cdFilm");
  OH("eNoh", "eNew", Mg.site, Mg.yc + 0.15);
  HI("eNewHi", ["eNewL"], { color: "cdNewC", glow: 0.9 });
  HI("eAllHi", Mg.site.map((_, i) => `eA${i}Al`), { color: "cdBC", glow: 0.5 });
  Object.assign(anchors, { eMag: A(Mg.Lm, [X - 0.2, Mg.fy1, -0.9], 0, -90) });
  info.E = { X, CY: 4.6, res, purge, gasB };
}

// ═════ 站 f（s7）：一個循環——三顆閥（A／吹淨／B）輪流亮；放大的反應空間：噴淋頭底板＋晶圓表面，膜一層一層疊高（厚度誇大，示意）═════
function stationF() {
  const X = 700; FLOOR("f", X);
  const Lv = "fVlv", Lr = "fRx", NL = 5; LAY(Lv, [6, 1.4, X, -0.3]); LAY(Lr, [7.2, 2.2, X, -0.4]);
  const VY = 5.9, VX = { A: -2.0, P: 0, B: 2.0 }, COL = { A: "cdA", P: "cdPg", B: "cdB" };
  HXC("fMani", Lv, 0.16, X - 2.8, X + 2.8, VY, -0.3, "steel2");
  for (const [k, vx] of Object.entries(VX)) {
    BOX(`fV${k}`, Lv, X + vx - 0.42, X + vx + 0.42, VY + 0.16, VY + 0.8, -0.72, 0.12, "steel2");
    VC(`fV${k}Band`, Lv, 0.38, VY + 0.8, VY + 0.92, COL[k], { x: X + vx, z: -0.3 });
    VC(`fV${k}Head`, Lv, 0.34, VY + 0.92, VY + 1.42, "dark", { x: X + vx, z: -0.3 });
    SPH(`fV${k}Lamp`, Lv, 0.14, X + vx, VY + 0.48, 0.14, "cdLampOff");
  }
  VC("fDown", Lv, 0.16, 4.88, VY, "steel2", { x: X, z: -0.3 });
  const SY = 4.6, WY = 2.4, TH = 0.22;
  BOX("fShTop", Lr, X - 3.4, X + 3.4, SY + 0.2, SY + 0.28, -1.2, 0.2, "cdSh");
  for (let k = 0; k < 12; k++) { const a = X - 3.4 + k * 0.575; BOX(`fSh${k}`, Lr, a, a + 0.48, SY - 0.05, SY + 0.2, -1.2, 0.2, "cdSh"); }
  BOX("fSub", Lr, X - 3.4, X + 3.4, WY - 1.0, WY, -1.2, 0.2, "cdWf");
  BOX("fBack", Lr, X - 3.4, X + 3.4, WY, SY - 0.05, -1.3, -1.2, "cdBack");
  for (let i = 0; i < NL; i++) { LAY(`fL${i}`, [6.8, 1.4, X, -0.5]); BOX(`fL${i}B`, `fL${i}`, X - 3.4, X + 3.4, R2(WY + i * TH), R2(WY + i * TH + TH - 0.02), -1.2, 0.2, i % 2 ? "cdFilmB" : "cdFilm"); }
  for (let i = 0; i < NL; i++) HI(`fL${i}Hi`, [`fL${i}B`], { color: "cdNewC", glow: 0.8 });
  const top = R2(WY + NL * TH + 0.2), xs = [-2.875, -2.3, -1.15, -0.575, 0.575, 1.15, 2.3, 2.875].map((v) => R2(v + (v < 0 ? 0.24 : -0.24)));
  const stream = (id, color, rim, n, v) => xs.forEach((hx, i) => { const s = Math.sign(hx);
    FLOW(`${id}${i}`, Lr, [[X + hx, SY - 0.05, 0], [X + hx, top, 0], [X + s * 3.4, top, 0]], color, { v, size: 0.06, n, lanes: 3, gap: 0.4, rim, trail: 0, x: { phase: R2((i * 0.29) % 1), jitter: 0.07, rimO: 0.3 } }); });
  stream("fGa", "cdAC", "#5A3A1A", 9, 2.2); stream("fPg", "cdPgC", "#2F4A73", 10, 3.0); stream("fGb", "cdBC", "#0F5A66", 9, 2.2);
  for (const k of ["A", "P", "B"]) actions[`fLp${k}`] = { type: "pulse", parts: [`fV${k}Lamp`], color: "cdLampC", glow: 1.4, freq: 0.02, halo: 0.45, steady: true };
  Object.assign(anchors, { fVlv: A(Lv, [X, VY + 1.42, -0.3], 0, -90), fFilm: A(Lr, [X + 3.25, R2(WY + NL * TH), 0.2], 0, -90) });
  info.F = { X, CY: 4.6, NL, NS: xs.length };
}

// ═════ 站 p（s8）：兩張閉合電路——加熱（電源→溫控器→加熱絲→回電源；熱電偶回授）＋射頻（產生器→同軸→匹配箱→上電極→電漿→接地→回產生器）═════
function stationP() {
  const X = 800; FLOOR("p", X);
  const yb = 2.2, C = CHAMBER("p", X, { pump: false, yb, zig: true }), y = C.y, x = C.x, Z = 0.32;
  ZIG("pZig", C.L, x(-1.45), x(1.45), y(1.53), 0.09, 9, Z, 0.035, "cdHeat");
  // ── 加熱電路（pHt）：直流電源（＋紅、−黑端子）→溫控器（顯示窗）→加熱絲→回電源；熱電偶（晶座）→溫控器
  const Lh = "pHt"; LAY(Lh, [5, 1.3, X - 2, 0.2]);
  // r2：電源、溫控器放大（原本約 130px 寬，手機看不清）
  const S0 = x(-4.65), S1 = x(-2.9), K0 = x(-2.55), K1 = x(-0.7);
  BOX("pSup", Lh, S0, S1, 0.1, 1.55, -0.5, 0.25, "cdBox");
  BOX("pSupP", Lh, S1, S1 + 0.14, 0.86, 1.04, -0.1, 0.2, "cdRed"); BOX("pSupN", Lh, S1, S1 + 0.14, 0.36, 0.54, -0.1, 0.2, "dark");
  BOX("pSupF", Lh, S0 + 0.15, S1 - 0.15, 0.7, 1.4, 0.25, 0.28, "cdFace");
  BOX("pSupPl", Lh, S0 + 0.3, S0 + 0.72, 1.02, 1.1, 0.28, 0.31, "cdRed"); BOX("pSupPv", Lh, S0 + 0.47, S0 + 0.55, 0.85, 1.27, 0.28, 0.31, "cdRed");
  BOX("pSupMi", Lh, S0 + 0.95, S0 + 1.37, 1.02, 1.1, 0.28, 0.31, "dark");
  BOX("pCtl", Lh, K0, K1, 0.6, 1.65, -0.5, 0.25, "cdBox");
  BOX("pCtlD", Lh, K0 + 0.15, K1 - 0.15, 1.12, 1.5, 0.25, 0.28, "cdLcdG");
  PA("pCtlK", Lh, "cyl", [0.1, 0.06], [[K0 + 0.4, 0.82, 0.28], [K0 + 0.92, 0.82, 0.28], [K0 + 1.44, 0.82, 0.28]], "steel2");
  const hp1 = [[S1 + 0.12, 0.95, Z], [K0, 0.95, Z]];
  const hp2 = [[K1, 0.95, Z], [x(-0.08), 0.95, Z], [x(-0.08), y(1.4), Z], [x(-1.5), y(1.4), Z], [x(-1.5), y(1.53), Z]];
  const hp3 = [[x(1.5), y(1.53), Z], [x(1.5), y(1.4), Z], [x(0.12), y(1.4), Z], [x(0.12), 0.45, Z], [S1 + 0.12, 0.45, Z]];
  WIRE("pH1", Lh, hp1, 0.04, "cdCurW"); WIRE("pH2", C.L, hp2, 0.04, "cdCurW"); WIRE("pH3", C.L, hp3, 0.04, "cdCurW");
  const tc = [[x(-0.22), y(1.62), Z], [x(-0.22), 1.22, Z], [K1, 1.22, Z]];
  WIRE("pTc", C.L, tc, 0.03, "cdTcW"); SPH("pTcTip", C.L, 0.06, x(-0.22), y(1.62), Z, "cdTcW");
  FLOW("pHc", Lh, hp1, "cdCurC", { v: 1.2, size: 0.09, n: 3, rim: "#6A4A00", trail: 2 });
  FLOW("pHc2", C.L, [...hp2, [x(1.5), y(1.53), Z], ...hp3.slice(1)], "cdCurC", { v: 1.2, size: 0.09, n: 14, rim: "#6A4A00", trail: 2 });
  FLOW("pTcF", C.L, tc, "cdTcC", { v: 0.8, size: 0.08, n: 4, rim: "#145A30", shape: "arrow" });
  HI("pZigHi", Array.from({ length: 18 }, (_, i) => `pZig${i}`), { color: "cdHotOC", glow: 1.0 });
  actions.pWarm = { type: "pulse", parts: ["pSus"], color: "cdHotRC", glow: 0.55, freq: 0.02, halo: 0, steady: true };
  actions.pHot = { type: "pulse", parts: ["pSus"], color: "cdHotOC", glow: 0.75, freq: 0.02, halo: 0, steady: true };
  HI("pCtlHi", ["pCtlD"], { color: "cdLampC", glow: 0.8 });
  // ── 射頻電路（pRf）：產生器（正弦面板、燈）→同軸（黑）→匹配箱（透視：C1 串聯、L 線圈、C2 並聯到地）→饋入（陶瓷絕緣）→噴淋頭（上電極）
  const Lr = "pRf"; LAY(Lr, [8, 1.4, X - 0.4, 0]);
  const GX0 = x(-4.4), GX1 = x(-2.5), GY0 = y(5.55), GY1 = y(6.35), MX0 = x(0.55), MX1 = x(2.45), MY0 = y(4.55), MY1 = y(5.75), CY = y(5.95);
  BOX("pGen", Lr, GX0, GX1, GY0, GY1, -0.6, 0.2, "cdBox");
  BOX("pGenF", Lr, GX0 + 0.12, GX0 + 1.15, GY0 + 0.15, GY1 - 0.15, 0.2, 0.23, "cdFace");
  PA("pGenW", Lr, "box", [0.07, 0.07, 0.03], Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [R2(GX0 + 0.2 + u * 0.87), R2((GY0 + GY1) / 2 + 0.17 * Math.sin(u * Math.PI * 2)), 0.25]; }), "dark");
  SPH("pGenLamp", Lr, 0.08, GX1 - 0.3, GY1 - 0.25, 0.22, "cdLampOff");
  PA("pGenKn", Lr, "cyl", [0.09, 0.06], [[GX1 - 0.55, GY0 + 0.25, 0.22], [GX1 - 0.3, GY0 + 0.25, 0.22]], "steel2");
  const my = R2(MY1 - 0.3);
  WIRE("pCoax", Lr, [[GX1, CY, 0], [MX0 - 0.3, CY, 0], [MX0 - 0.3, my, 0], [MX0, my, 0]], 0.09, "cdCoax");
  BOX("pMatch", Lr, MX0, MX1, MY0, MY1, -0.6, -0.5, "steel");
  BOX("pMatchG", Lr, MX0, MX1, MY0, MY1, -0.5, 0.2, "cdGlass");
  const mz = -0.2, C1x = MX0 + 0.4, Lx0 = MX0 + 0.75, Lx1 = MX1 - 0.4;
  WIRE("pMw0", Lr, [[MX0, my, mz], [C1x - 0.06, my, mz]], 0.03, "cdCurW");
  PA("pC1", Lr, "box", [0.05, 0.36, 0.2], [[C1x - 0.06, my, mz], [C1x + 0.06, my, mz]], "steel2");
  ROD("pC1a", Lr, [C1x - 0.18, my - 0.22, mz + 0.12], [C1x + 0.18, my + 0.22, mz + 0.12], 0.025, "cdRed");
  WIRE("pMw1", Lr, [[C1x + 0.06, my, mz], [Lx0, my, mz]], 0.03, "cdCurW");
  PA("pLcoil", Lr, "tube", [0.13, 0.09, 0.05], Array.from({ length: 6 }, (_, i) => [R2(Lx0 + 0.08 + i * 0.12), my, mz]), "cu", { rot: HX });
  WIRE("pMw2", Lr, [[R2(Lx0 + 0.7), my, mz], [Lx1, my, mz], [Lx1, MY0, mz]], 0.03, "cdCurW");
  const C2x = Lx0;
  WIRE("pMw3", Lr, [[C2x, my, mz], [C2x, R2(my - 0.35), mz]], 0.03, "cdCurW");
  PA("pC2", Lr, "box", [0.36, 0.05, 0.2], [[C2x, R2(my - 0.41), mz], [C2x, R2(my - 0.53), mz]], "steel2");
  ROD("pC2a", Lr, [C2x - 0.22, my - 0.65, mz + 0.12], [C2x + 0.22, my - 0.29, mz + 0.12], 0.025, "cdRed");
  WIRE("pMw4", Lr, [[C2x, R2(my - 0.59), mz], [C2x, R2(MY0 + 0.12), mz]], 0.03, "cdGnd");
  PA("pMgnd", Lr, "box", [0.3, 0.04, 0.12], [[C2x, R2(MY0 + 0.1), mz], [C2x, R2(MY0 + 0.04), mz]], "cdGnd");
  const fx = Lx1;
  WIRE("pFeed", Lr, [[fx, MY0, mz], [fx, MY0, 0.35], [fx, y(2.75), 0.35]], 0.06, "cu");
  VC("pIns", Lr, 0.15, y(3.3), y(4.2), "cdIns", { x: fx, z: 0.35 });
  SPH("pFeedJ", Lr, 0.09, fx, y(2.75), 0.35, "cu");
  // 回路：晶座→支撐軸→腔體→接地；接地→沿右側往上→回產生器（同軸外導體）
  const gx = x(3.35), gy = y(0.55);
  const ret = [[x(2.75), y(1.0), 0], [gx, y(1.0), 0], [gx, y(6.75), 0], [R2((GX0 + GX1) / 2), y(6.75), 0], [R2((GX0 + GX1) / 2), GY1, 0]];
  WIRE("pRet", Lr, ret, 0.045, "cdGnd");
  WIRE("pGw", Lr, [[gx, y(1.0), 0], [gx, R2(gy + 0.03), 0]], 0.045, "cdGnd");
  PA("pGsym", Lr, "box", [0.5, 0.05, 0.12], [[gx, gy, 0]], "cdGnd"); PA("pGsym2", Lr, "box", [0.32, 0.05, 0.12], [[gx, R2(gy - 0.12), 0]], "cdGnd"); PA("pGsym3", Lr, "box", [0.14, 0.05, 0.12], [[gx, R2(gy - 0.24), 0]], "cdGnd");
  // 交流電流點（來回）
  const fwd = [[GX1, CY, 0.14], [MX0 - 0.3, CY, 0.14], [MX0 - 0.3, my, 0.14], [Lx1, my, 0.14], [Lx1, MY0, 0.14], [fx, MY0, 0.45], [fx, y(2.8), 0.45]];
  FLOW("pAc1", Lr, BACKFORTH(fwd), "cdRfC", { v: 1.6, size: 0.09, n: 10, rim: "#6A1040", trail: 1 });
  FLOW("pAc2", Lr, BACKFORTH(ret.map((p) => [p[0], p[1], 0.14])), "cdRfC", { v: 1.6, size: 0.09, n: 12, rim: "#6A1040", trail: 1 });
  actions.pWave = { type: "trace", layer: Lr, from: [GX1 + 0.15, R2(CY + 0.32), 0.2], to: [MX0 - 0.45, R2(CY + 0.32), 0.2], up: [0, 1, 0], cycles: 3, amp: 0.15, rate: 1.4, radius: 0.025, color: "cdRfC", axisLine: false };
  HI("pGenOn", ["pGenLamp"], { color: "cdLampC", glow: 1.3 });
  HI("pMatchHi", ["pC1", "pC2", "pLcoil"], { color: "cdRfC", glow: 0.6 });
  // ── 電漿（pPl，只在兩極之間）：輝光（兩極附近留暗鞘層）＋粉紫細粒子
  const Lp = "pPl"; LAY(Lp, [3.4, 1.4, X, -0.6]);
  BOX("pGlow", Lp, x(-1.6), x(1.6), y(1.93), y(2.42), C.Z0 + 0.3, C.Z1 + 0.2, "cdPlGlow");
  BLINK("pGlowHi", ["pGlow"], { color: "cdPlC", glow: 0.9, freq: 2.2 });
  for (let i = 0; i < 9; i++) { const px = R2(-1.45 + i * 0.36), up = i % 2;
    FLOW(`pPf${i}`, Lp, BACKFORTH([[x(px), y(up ? 1.97 : 2.38), 0.1], [x(px + 0.12), y(up ? 2.38 : 1.97), 0.1]]), "cdPlC", { v: 0.9, size: 0.06, n: 4, lanes: 3, gap: 0.45, rim: "#4A1A6A", trail: 0, x: { phase: R2((i * 0.41) % 1), jitter: 0.12 } }); }
  const gasB = GASFLOW("pGb", C, "B", "cdBC", { rim: "#0F5A66", n: 12 });
  Object.assign(anchors, { pSus: A(C.L, [x(1.25), y(1.75), 0.3], 0, -90), pPlas: A(Lp, [x(1.4), y(2.2), 0.3], 0, -90) });
  info.P = { X, CY: 4.4, gasB, NP: 9 };
}

export function build() {
  cdMaterials();
  stationD(); stationE(); stationF(); stationP();
}
