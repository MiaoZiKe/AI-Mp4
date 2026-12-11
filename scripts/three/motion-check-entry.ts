// scripts/three/motion-check.mjs 用 esbuild 打包這支（不開瀏覽器）。2026/12/11 IC-9 段落 CHK 第 1 輪退件（lessons #153 重複退件預防）新增兩條自動檢查：
//  ① 機台靜止只換標籤：內容幕（有旁白的幕）裡，3D 主素材連續 >1.5 秒（45 幀）沒有任何畫面事件就報錯。
//     「畫面事件」＝鏡頭位置／距離／仰角在變、任何一層在位移或變透明度、或有持續性運作動畫（flow 光點、vibrate、rotate、trace、會閃的 pulse）在跑。
//     標籤出現／消失「不算」事件（這就是被退件的情形）。
//  ② 標籤壓零件：標籤卡（xy 手動或自動位置）和畫面上任何一個可見零件（所在層不透明度 ≥0.5、非背景層、非半透明發光的光束）的投影外框重疊（零件外框外擴 4px）超過標籤面積 1.5% 就報錯。
import { buildModel, stateAt, cameraFor, projectPoint } from "../../src/components/three/engine";
import { planHud, zoomKeys, layerBoxes, applyY } from "../../src/components/three/hudLayout";
import { setHudLayout, setHudSkin } from "../../src/components/three/hudSkin";
import { EASE, tween } from "../../src/components/anim";

type Issue = { level: "error" | "warn"; kind: string; msg: string; frames?: [number, number] };
const CONT = (d: any) => d && (d.type === "flow" || d.type === "trace" || d.type === "vibrate" || (d.type === "rotate" && (d.rps || d.swing !== undefined)) || (d.type === "pulse" && !d.steady));

export const check = (script: any, opt: { still?: number; overlap?: number; scenes?: string[] } = {}) => {
  const out: Issue[] = [];
  const hud = script.hud, tl = script.timeline;
  if (!hud || !tl) return { issues: out, stats: {} };
  setHudSkin(script.hudSkin, hud.smallPx);
  const L = setHudLayout(hud.layout) as any;
  const m = buildModel(script.scenes, tl, script.model);
  const pr = m.product, acts = pr.actions ?? {}, bg = new Set(pr.layers.filter((l: any) => l.bg).map((l: any) => l.id));
  const STILL = opt.still ?? 45, OVR = opt.overlap ?? 0.015;
  // ── ① 靜止 ──
  const only = opt.scenes?.length ? new Set(opt.scenes) : null, inScope = (f: number) => !only || tl.scenes.some((x: any) => only.has(x.id) && f >= x.startFrame && f < x.startFrame + x.durationFrames);
  const content = tl.scenes.filter((x: any) => !x.silent && (!only || only.has(x.id)) && (script.scenes.find((s: any) => s.id === x.id)?.narration));
  const sig = (s: any) => {
    const c = s.cam, parts = [c.x, c.y, c.d, c.elev, c.yaw ?? 0, s.yaw, s.pitch].map((v: number) => (v ?? 0).toFixed(3));
    for (const [id, q] of Object.entries(s.layers as Record<string, any>)) if ((q.opacity ?? 1) > 0.02) parts.push(id, (q.x ?? 0).toFixed(3), (q.y ?? 0).toFixed(3), (q.z ?? 0).toFixed(3), (q.opacity ?? 1).toFixed(3));
    return parts.join(",");
  };
  let stillN = 0;
  for (const sc of content) {
    const f0 = sc.startFrame, f1 = sc.startFrame + sc.durationFrames;
    let prev = "", run0 = -1;
    const flush = (f: number) => { if (run0 >= 0 && f - run0 > STILL) { out.push({ level: "error", kind: "機台靜止", msg: `${sc.id}：3D 主素材連續 ${((f - run0) / 30).toFixed(2)} 秒沒有畫面事件（只換標籤不算；要有位移、亮滅、運作動畫或鏡頭移動）`, frames: [run0, f - 1] }); stillN++; } run0 = -1; };
    for (let f = f0; f < f1; f++) {
      const s = stateAt(m, f, true), g = sig(s);
      const live = Object.entries(s.ops as Record<string, any>).some(([id, op]) => op && op.k > 0.15 && f <= (op.until ?? 1e9) && CONT(acts[id]));
      const moving = live || (prev !== "" && g !== prev);
      if (!moving) { if (run0 < 0) run0 = f; } else flush(f);
      prev = g;
    }
    flush(f1);
  }
  // ── ② 標籤壓零件 ──
  const keys = zoomKeys(script.scenes, tl, hud);
  const hookOut = keys.find((k: any) => !k.drift && k.at > 0)?.at ?? 1e9;
  const plan = planHud(m, L, hud, keys, 28, hookOut);
  // 每個零件自己一個外框（同一層合成一個外框太粗：機架、底座會把整台機器包起來）；光束、光點這類發光材質不算零件
  const glow = new Set(Object.entries(pr.materials ?? {}).filter(([, v]: any) => v && v.emissive && (v.opacity ?? 1) < 0.9).map(([k]) => k));
  const per = layerBoxes({ ...pr, parts: pr.parts.filter((p: any) => !glow.has(p.mat)).map((p: any) => ({ ...p, layer: `${p.layer}§${p.id}` })) } as any);
  const hits: Record<string, [number, number]> = {};
  for (const { l, rect } of plan.labels as any[]) {
    if (!inScope(l.at + 3)) continue;
    const A = (rect.x1 - rect.x0) * (rect.y1 - rect.y0);
    const REC: any[] | undefined = (globalThis as any).__OVR;   // overlap-report.mjs 逐幀收集（每幀都量）
    for (let f = Math.max(0, l.at + 3); f < Math.min(tl.totalFrames, l.until); f += REC ? 1 : 2) {
      const k = tween(f, l.at + 3, 6, EASE.enter) * (1 - tween(f, l.until, 6, EASE.exit));
      if (k < 0.15) continue;
      const s = stateAt(m, f, true), cam = cameraFor(s);
      for (const [key, b] of Object.entries(per)) {
        const id = key.split("§")[0];
        if (bg.has(id) || (s.layers[id]?.opacity ?? 1) < 0.5) continue;
        let q: any = null;
        for (let i = 0; i < 8; i++) { const p = projectPoint(s, cam, id, [i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]]); q = q ? { x0: Math.min(q.x0, p.x), y0: Math.min(q.y0, p.y), x1: Math.max(q.x1, p.x), y1: Math.max(q.y1, p.y) } : { x0: p.x, y0: p.y, x1: p.x, y1: p.y }; }
        q = applyY(q, plan.base3D); q = { x0: q.x0 - 4, y0: q.y0 - 4, x1: q.x1 + 4, y1: q.y1 + 4 };   // 3D 畫布的縮放（同 layout-check）＋細件外擴 4px
        const ix = Math.max(0, Math.min(q.x1, rect.x1) - Math.max(q.x0, rect.x0)), iy = Math.max(0, Math.min(q.y1, rect.y1) - Math.max(q.y0, rect.y0));
        if (REC && ix * iy > 0) REC.push([f, "標籤×零件", l.text, key.replace("§", "／"), Math.round(ix * iy), ix * iy > OVR * A ? 1 : 0]);
        if (ix * iy > OVR * A) { const hk = `${l.text}｜${key.replace("§", "／")}`; const h = hits[hk]; hits[hk] = h ? [Math.min(h[0], f), Math.max(h[1], f)] : [f, f]; if ((globalThis as any).process?.env?.MC_DEBUG && !h) console.log("壓件", hk, f, JSON.stringify(rect), JSON.stringify(q)); }
      }
    }
  }
  for (const [key, fr] of Object.entries(hits)) { const [t, id] = key.split("｜"); out.push({ level: "error", kind: "標籤壓零件", msg: `標籤「${t}」壓到零件 ${id}（投影外框重疊 >${(OVR * 100).toFixed(1)}% 標籤面積）`, frames: fr }); }
  return { issues: out, stats: { frames: tl.totalFrames, labels: plan.labels.length, still: stillN, overlap: Object.keys(hits).length } };
};
