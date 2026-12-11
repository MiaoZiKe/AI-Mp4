// tech-asm：照 tech-type-mcu（T-3 原樣）搬來（label-object-check.mjs 打包入口），不改內容。
// label-object-check.mjs 的打包入口：各層 3D 物件投影框、標註點，全部換成「畫面上」座標（乘上 ART_FIT，和 planHud 的 base3D 同一個式子）。
import * as THREE from "three";
import { buildModel, stateAt, cameraFor, projectPoint } from "../../src/components/three/engine";
import { layerBoxes, artRegion } from "../../src/components/three/hudLayout";
import { setHudLayout, setHudSkin, L } from "../../src/components/three/hudSkin";
export const setup = (script: any) => {
  setHudSkin(script.hudSkin, script.hud.smallPx); setHudLayout(script.hud.layout);
  const b: any = L, fit = b.ART_FIT ?? 1, R = artRegion(b), cx = b.W / 2, cy = b.BAND_TOP ? (R.y0 + R.y1) / 2 : b.STAGE_TOP + b.STAGE_H / 2;
  const b0W = b.W;
  const T = (p: { x: number; y: number }) => ({ x: p.x * fit + cx * (1 - fit), y: p.y * fit + cy * (1 - fit) });
  const m = buildModel(script.scenes, script.timeline, script.model), boxes = layerBoxes(script.model);
  const at = (f: number) => { const s = stateAt(m, f), cam = cameraFor(s); return { s, cam }; };
  return {
    L: b,
    layers: (f: number) => { const { s, cam } = at(f), out: any[] = [];
      for (const [id, bx] of Object.entries(boxes) as any) {
        if ((s.layers[id]?.opacity ?? 1) < 0.3) continue;
        const ps = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => T(projectPoint(s, cam, id, [i & 1 ? bx.max[0] : bx.min[0], i & 2 ? bx.max[1] : bx.min[1], i & 4 ? bx.max[2] : bx.min[2]])));
        out.push({ id, x0: Math.min(...ps.map((p) => p.x)), y0: Math.min(...ps.map((p) => p.y)), x1: Math.max(...ps.map((p) => p.x)), y1: Math.max(...ps.map((p) => p.y)) });
      }
      return out; },
    // D r2（#153 管路閉合可見）：管線（flow 動作的 path）每段取樣，從相機打直線到取樣點，被「不透明零件」的外接框擋住＝看不到；也算出畫面外／字幕卡下＝看不到。
    //   不透明＝材質 opacity 沒寫或 ≥0.6；管線自己那一層不算（管是半透明、泵與接頭包在管上）；已隱藏（opacity<0.3）的層不算。回傳每段可見比例。
    pipeVis: (f: number, act: any, capTop: number) => {
      const { s, cam } = at(f), mats = script.model.materials ?? {}, off = (id: string) => [s.layers[id]?.x ?? 0, s.layers[id]?.y ?? 0, s.layers[id]?.z ?? 0];
      if ((s.layers[act.layer]?.opacity ?? 1) < 0.3) return null;
      const cp = cam.position.clone().applyEuler(new THREE.Euler(0, -s.yaw, 0)).applyEuler(new THREE.Euler(-s.pitch, 0, 0));
      const boxes: number[][] = [];
      for (const q of script.model.parts as any[]) {
        if (q.layer === act.layer || (s.layers[q.layer]?.opacity ?? 1) < 0.3) continue;
        const mo = mats[q.mat]?.opacity; if (mo !== undefined && mo < 0.6) continue;
        let h = q.shape === "box" ? [q.size[0] / 2, q.size[1] / 2, q.size[2] / 2] : q.shape === "sphere" ? [q.size[0], q.size[0], q.size[0]] : [q.size[0], q.size[0], (q.shape === "tube" ? q.size[2] : q.size[1]) / 2];
        const r = q.rot ?? [0, 0, 0];
        if (Math.abs(Math.abs(r[0]) - 90) < 1) h = [h[0], h[2], h[1]]; if (Math.abs(Math.abs(r[1]) - 90) < 1) h = [h[2], h[1], h[0]];
        if (r[2] && Math.abs(Math.abs(r[2]) - 90) > 1) { const m = Math.max(h[0], h[1]); h = [m, m, h[2]]; } else if (Math.abs(Math.abs(r[2]) - 90) < 1) h = [h[1], h[0], h[2]];
        const o = off(q.layer), ps = q.at && q.pos.every((v: number) => v === 0) ? q.at : [q.pos];
        for (const p of ps) boxes.push([0, 1, 2].map((k) => p[k] + o[k] - h[k] + 0.01).concat([0, 1, 2].map((k) => p[k] + o[k] + h[k] - 0.01)));
      }
      const hit = (a: THREE.Vector3, b: THREE.Vector3) => boxes.some((bx) => { let t0 = 0, t1 = 0.985; const d = [b.x - a.x, b.y - a.y, b.z - a.z], s0 = [a.x, a.y, a.z];
        for (let k = 0; k < 3; k++) { if (Math.abs(d[k]) < 1e-9) { if (s0[k] < bx[k] || s0[k] > bx[k + 3]) return false; continue; }
          let u = (bx[k] - s0[k]) / d[k], v = (bx[k + 3] - s0[k]) / d[k]; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return false; }
        return true; });
      const o = off(act.layer), pts = act.path as number[][];
      return pts.slice(1).map((b, i) => { const a = pts[i], len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(4, Math.ceil(len / 0.1)); let vis = 0;
        for (let j = 0; j <= n; j++) { const u = j / n, w = [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * u + o[k]), sp = T(projectPoint(s, cam, act.layer, [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]));
          if (sp.x < 0 || sp.x > b0W || sp.y < 0 || sp.y > capTop) continue; if (!hit(cp, new THREE.Vector3(w[0], w[1], w[2]))) vis++; }
        return { i, len, vis: vis / (n + 1) }; });
    },
    anchor: (f: number, part: string) => { const a = script.model.anchors[part]; if (!a) return null; const { s, cam } = at(f); return { ...T(projectPoint(s, cam, a.layer, a.p)), layer: a.layer }; },
  };
};
