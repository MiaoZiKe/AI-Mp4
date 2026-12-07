// node scripts/three/body-try.mjs <slug> <scene#i@frame> <x:y:d,...>：同一個鏡頭試幾組 (x, y, d)，各渲一張到 out/chk/try/，印出本體上下緣（body-measure.py）。x 寫 = 表示不改。
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
import { renderStill, selectComposition } from "@remotion/renderer";
import { BROWSER, loadScript, makeBundle, chromiumOptions } from "../lib.mjs";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const [slug, key, list] = process.argv.slice(2);
await import("../fetch-fonts.mjs");
const base = loadScript(slug); const serveUrl = await makeBundle();
const [k0, fS] = key.split("@"); const [sid, iS] = k0.split("#"); const dir = path.join(ROOT, "out/chk/try", process.env.TRY ?? "x"); fs.mkdirSync(dir, { recursive: true });
for (const c of list.split(",")) {
  const [x, y, d] = c.split(":"); const props = JSON.parse(JSON.stringify(base)); const sh = props.scenes.find((s) => s.id === sid).props.shot[Number(iS)];
  if (x !== "=") sh.x = Number(x); sh.y = Number(y); sh.d = Number(d);
  const opts = { serveUrl, inputProps: props, browserExecutable: BROWSER, chromiumOptions, logLevel: "error" };
  const comp = await selectComposition({ ...opts, id: "Video" }); const out = path.join(dir, `${sid}-${iS}_${c.replaceAll(":", "_")}.png`);
  await renderStill({ ...opts, composition: comp, frame: Number(fS), output: out });
  console.log(c, execFileSync("python3", [path.join(ROOT, "scripts/three/body-measure.py"), out], { encoding: "utf8" }).trim().split(": ")[1]);
}
