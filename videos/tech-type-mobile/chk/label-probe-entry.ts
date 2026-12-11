// label-check 用（2026/12/11 tech-type-mobile，#153）：標籤顯示期間，量目標錨點的投影位置、所在層的投影框、有沒有被別的層擋住、目標層是不是正在移動（組回／拆開中）。不渲染。
import * as THREE from "three";
import { buildModel, stateAt, cameraFor, projectPoint } from "../../../src/components/three/engine";
import { layerBoxes } from "../../../src/components/three/hudLayout";
import { setHudLayout, setHudSkin } from "../../../src/components/three/hudSkin";
export const probeLabels = (script: any, reqs: { part: string; frames: number[] }[]) => {
  setHudSkin(script.hudSkin, script.hud.smallPx); setHudLayout(script.hud.layout);
  const m = buildModel(script.scenes, script.timeline, script.model), boxes = layerBoxes(script.model) as any, an = script.model.anchors;
  const bg = new Set(script.model.layers.filter((l: any) => l.bg).map((l: any) => l.id));
  return reqs.map(({ part, frames }) => frames.map((f) => {
    const a = an[part], s = stateAt(m, f), s2 = stateAt(m, f + 3), cam = cameraFor(s), q = s.layers[a.layer] ?? { x: 0, y: 0, z: 0, opacity: 1 };
    const pt = projectPoint(s, cam, a.layer, a.p), b = boxes[a.layer];
    const ps = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => projectPoint(s, cam, a.layer, [i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]]));
    const rect = [Math.min(...ps.map((p) => p.x)), Math.min(...ps.map((p) => p.y)), Math.max(...ps.map((p) => p.x)), Math.max(...ps.map((p) => p.y))].map(Math.round);
    const q2 = s2.layers[a.layer] ?? q, moving = Math.hypot(q2.x - q.x, q2.y - q.y, q2.z - q.z) > 0.03;
    // 遮擋：從錨點往鏡頭射線，打到別層（不透明度 ≥0.35、非背景）的外接盒，且錨點不在那個盒子裡面
    const P = new THREE.Vector3(a.p[0] + q.x, a.p[1] + q.y, a.p[2] + q.z), dir = cam.position.clone().sub(P), len = dir.length(); dir.normalize();
    const occ: string[] = [];
    for (const [id, bb] of Object.entries(boxes) as any) {
      if (id === a.layer || bg.has(id)) continue;
      const L = s.layers[id]; if ((L?.opacity ?? 1) < 0.35) continue;
      const lo = [bb.min[0] + (L?.x ?? 0), bb.min[1] + (L?.y ?? 0), bb.min[2] + (L?.z ?? 0)], hi = [bb.max[0] + (L?.x ?? 0), bb.max[1] + (L?.y ?? 0), bb.max[2] + (L?.z ?? 0)];
      const o = [P.x, P.y, P.z], d = [dir.x, dir.y, dir.z]; let t0 = -1e9, t1 = 1e9;
      for (let k = 0; k < 3; k++) { if (Math.abs(d[k]) < 1e-9) { if (o[k] < lo[k] || o[k] > hi[k]) { t0 = 1; t1 = 0; } continue; } const u = (lo[k] - o[k]) / d[k], v = (hi[k] - o[k]) / d[k]; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
      if (t0 > 0.05 && t0 < t1 && t0 < len) occ.push(id);
    }
    return { f, x: Math.round(pt.x), y: Math.round(pt.y), rect, opacity: q.opacity ?? 1, moving, occ };
  }));
};
// frame-check 用（B、C 兩段資料點太小、空場、裁邊被退，#153）：主素材框（跟 layout-check 同一份 modelRect，乘 ART_FIT）＋流動點的螢幕直徑
import { modelRect } from "../../../src/components/three/hudLayout";
import { canvasBox, L as LAY } from "../../../src/components/three/hudSkin";
export const probeFrames = (script: any, frames: number[], flows: [number, string][], waves: [number, string][] = []) => {
  setHudSkin(script.hudSkin, script.hud.smallPx); setHudLayout(script.hud.layout);
  const m = buildModel(script.scenes, script.timeline, script.model), c = canvasBox(), cy = c.top + c.h / 2, k = (LAY as any).ART_FIT ?? 1;
  // 主體外框：跟 modelRect 同算法，但再排除「外殼／底板」類的層（model.layers[].shell＝true，例如 F 段的手機背板外框），只量有內容的零件（F 第 1 輪退件，#153）
  const shell = new Set(script.model.layers.filter((l: any) => l.bg || l.shell).map((l: any) => l.id)), lb = layerBoxes(script.model) as any;
  const contentRect = (s: any) => { const cam = cameraFor(s); let r: any = null;
    for (const [id, b] of Object.entries(lb) as any) { if (shell.has(id) || (s.layers[id]?.opacity ?? 1) < 0.3) continue;
      const ps = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => projectPoint(s, cam, id, [i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]]));
      let q = { x0: Math.min(...ps.map((p) => p.x)), y0: Math.min(...ps.map((p) => p.y)), x1: Math.max(...ps.map((p) => p.x)), y1: Math.max(...ps.map((p) => p.y)) };
      if (q.x1 < 0 || q.x0 > 1080) continue; q = { ...q, x0: Math.max(0, q.x0), x1: Math.min(1080, q.x1) };
      r = r ? { x0: Math.min(r.x0, q.x0), y0: Math.min(r.y0, q.y0), x1: Math.max(r.x1, q.x1), y1: Math.max(r.y1, q.y1) } : q; }
    return r; };
  const rects = frames.map((f) => { const r = modelRect(script.model, stateAt(m, f)); return [f, r && [540 + (r.x0 - 540) * k, cy + (r.y0 - cy) * k, 540 + (r.x1 - 540) * k, cy + (r.y1 - cy) * k].map(Math.round)]; });
  const crects = frames.map((f) => { const r = contentRect(stateAt(m, f)); return [f, r && [540 + (r.x0 - 540) * k, cy + (r.y0 - cy) * k, 540 + (r.x1 - 540) * k, cy + (r.y1 - cy) * k].map(Math.round)]; });
  const dots = flows.map(([f, id]) => {
    const d = script.model.actions[id], s = stateAt(m, f), cam = cameraFor(s), p0 = d.path[0], p = Array.isArray(p0) ? p0 : p0.p, layer = Array.isArray(p0) ? d.layer : p0.layer;
    const a = projectPoint(s, cam, layer, p), b = projectPoint(s, cam, layer, [p[0] + 3 * (d.size ?? 0.12), p[1], p[2]]);
    return [f, id, Math.round(Math.hypot(b.x - a.x, b.y - a.y) * k)];
  });
  // 移動中的小元素（任務方塊、飛行圖示…）：這一幀到 3 幀後位移 >0.03、不透明度 ≥0.5、非背景層 → 回報投影框
  const boxes = layerBoxes(script.model) as any, bg = new Set(script.model.layers.filter((l: any) => l.bg).map((l: any) => l.id));
  const moving = frames.map((f) => {
    const s = stateAt(m, f), s2 = stateAt(m, f + 3), cam = cameraFor(s), out: any[] = [];
    for (const [id, b] of Object.entries(boxes) as any) {
      if (bg.has(id)) continue; const q = s.layers[id], q2 = s2.layers[id]; if (!q || (q.opacity ?? 1) < 0.5) continue;
      if (Math.hypot((q2?.x ?? 0) - q.x, (q2?.y ?? 0) - q.y, (q2?.z ?? 0) - q.z) <= 0.03) continue;
      const ps = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => projectPoint(s, cam, id, [i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]]));
      out.push([id, Math.round((Math.max(...ps.map((p) => p.x)) - Math.min(...ps.map((p) => p.x))) * k), Math.round((Math.max(...ps.map((p) => p.y)) - Math.min(...ps.map((p) => p.y))) * k)]);
    }
    return [f, out];
  });
  // 外殼層的投影框（frame-check ⑦：外殼裡面大半是空的就報錯）
  const shells = frames.map((f) => { const st = stateAt(m, f), cam = cameraFor(st), out: any[] = [];
    for (const l of script.model.layers.filter((l: any) => l.shell)) { const b = lb[l.id]; if (!b || (st.layers[l.id]?.opacity ?? 1) < 0.5) continue;
      const ps = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => projectPoint(st, cam, l.id, [i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]]));
      out.push([l.id, ...[Math.min(...ps.map((p) => p.x)), Math.min(...ps.map((p) => p.y)), Math.max(...ps.map((p) => p.x)), Math.max(...ps.map((p) => p.y))].map((v, i) => Math.round(i % 2 ? cy + (v - cy) * k : 540 + (v - 540) * k))]); }
    return [f, out]; });
  // 波前（wave）最外圈的投影外框：在最大半徑的圓（或扇形弧）上取 48 點投影（frame-check ⑧：動態元素不能超出安全邊距）
  const wavebox = waves.map(([f, id]) => {
    const d = script.model.actions[id], st = stateAt(m, f), cam = cameraFor(st), fr0 = d.from, layer = Array.isArray(fr0) ? d.layer : fr0.layer, c = Array.isArray(fr0) ? fr0 : fr0.p;
    const R = (d.r0 ?? 0.5) + (d.spread ?? 0.4) * (d.reach ?? 3), a0 = ((d.arcStart ?? 0) * Math.PI) / 180, al = ((d.arc ?? 360) * Math.PI) / 180;
    const ps = Array.from({ length: 48 }, (_, i) => { const t = a0 + (al * i) / 47; return projectPoint(st, cam, layer, [c[0] + R * Math.cos(t), c[1] + R * Math.sin(t), c[2]]); });
    return [f, id, ...[Math.min(...ps.map((p) => p.x)), Math.min(...ps.map((p) => p.y)), Math.max(...ps.map((p) => p.x)), Math.max(...ps.map((p) => p.y))].map((v, i) => Math.round(i % 2 ? cy + (v - cy) * k : 540 + (v - 540) * k))];
  });
  return { rects, crects, dots, moving, shells, wavebox };
};
