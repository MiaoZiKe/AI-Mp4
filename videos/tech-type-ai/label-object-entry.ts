// label-object-check.mjs 的打包入口：各層 3D 物件投影框、標註點，全部換成「畫面上」座標（乘上 ART_FIT，和 planHud 的 base3D 同一個式子）。
import { buildModel, stateAt, cameraFor, projectPoint } from "../../src/components/three/engine";
import { layerBoxes, artRegion } from "../../src/components/three/hudLayout";
import { setHudLayout, setHudSkin, L } from "../../src/components/three/hudSkin";
export const setup = (script: any) => {
  setHudSkin(script.hudSkin, script.hud.smallPx); setHudLayout(script.hud.layout);
  const b: any = L, fit = b.ART_FIT ?? 1, R = artRegion(b), cx = b.W / 2, cy = b.BAND_TOP ? (R.y0 + R.y1) / 2 : b.STAGE_TOP + b.STAGE_H / 2;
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
    anchor: (f: number, part: string) => { const a = script.model.anchors[part]; if (!a) return null; const { s, cam } = at(f); return { ...T(projectPoint(s, cam, a.layer, a.p)), layer: a.layer }; },
  };
};
