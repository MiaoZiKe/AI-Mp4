// 段 C＋D（#153，主體寬度連兩輪被退→寫成檢查）：width-check.mjs 的打包入口（12-11 由 seg/cd-width-* 搬來）。
// 逐「零件」投影（box／cyl／tube／sphere 依 size、rot、yaw 算 8 個角），比 label-object-entry 的整層外接框準（斜擺的薄板整層框會大很多）。
import { buildModel, stateAt, cameraFor, projectPoint } from "../../src/components/three/engine";
import { setHudLayout, setHudSkin, L } from "../../src/components/three/hudSkin";
import { artRegion } from "../../src/components/three/hudLayout";
export const setup = (script: any) => {
  setHudSkin(script.hudSkin, script.hud.smallPx); setHudLayout(script.hud.layout);
  const b: any = L, fit = b.ART_FIT ?? 1, R = artRegion(b), cx = b.W / 2, cy = b.BAND_TOP ? (R.y0 + R.y1) / 2 : b.STAGE_TOP + b.STAGE_H / 2;
  const T = (p: { x: number; y: number }) => ({ x: p.x * fit + cx * (1 - fit), y: p.y * fit + cy * (1 - fit) });
  const m = buildModel(script.scenes, script.timeline, script.model);
  const half = (q: any): number[] => {
    const s = q.size ?? [1, 1, 1], r = q.rot ?? [0, 0, 0];
    if (q.shape === "sphere") return [s[0], s[0], s[0]];
    if (q.shape === "cyl" || q.shape === "tube") { const R0 = s[0], len = (q.shape === "tube" ? s[2] : s[1]) / 2;
      return r[0] === 90 ? [R0, len, R0] : r[1] === 90 ? [len, R0, R0] : [R0, R0, len]; }
    return [s[0] / 2, s[1] / 2, s[2] / 2];
  };
  return {
    L: b,
    // 每一層的「零件聯集」畫面框；skip＝不算的層（正規式）
    parts: (f: number, skip: RegExp) => { const s = stateAt(m, f), cam = cameraFor(s), out: Record<string, number[]> = {};
      for (const q of script.model.parts) {
        if (skip.test(q.layer) || (s.layers[q.layer]?.opacity ?? 1) < 0.3) continue;
        const h = half(q), y = ((q.yaw ?? 0) * Math.PI) / 180, c = Math.cos(y), sn = Math.sin(y);
        const cs = q.at && q.pos.every((v: number) => v === 0) ? q.at : q.at ? q.at.map((a: number[]) => [q.pos[0] + a[0], q.pos[1] + a[1], q.pos[2] + (a[2] ?? 0)]) : [q.pos];
        for (const p of cs) for (let i = 0; i < 8; i++) {
          const lx = i & 1 ? h[0] : -h[0], ly = i & 2 ? h[1] : -h[1], lz = i & 4 ? h[2] : -h[2];
          const w = [p[0] + lx * c + lz * sn, p[1] + ly, p[2] - lx * sn + lz * c], pt = T(projectPoint(s, cam, q.layer, w));
          const o = (out[q.layer] ??= [1e9, 1e9, -1e9, -1e9]); o[0] = Math.min(o[0], pt.x); o[1] = Math.min(o[1], pt.y); o[2] = Math.max(o[2], pt.x); o[3] = Math.max(o[3], pt.y);
        }
      }
      return out; },
  };
};
