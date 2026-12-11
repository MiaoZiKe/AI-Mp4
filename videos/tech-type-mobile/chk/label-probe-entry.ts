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
