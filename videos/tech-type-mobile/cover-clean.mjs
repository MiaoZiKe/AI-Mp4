// node videos/tech-type-mobile/cover-clean.mjs [輸出 png]：乾淨封面（#119／#145 封面無小字）＝第 0 幀，Hud 開 coverClean，
// 只留頻道 LOGO 列、鉤子主句、3D 主圖；鉤子的「接上集」kicker 也拿掉。不改正式成片。
import path from "node:path";
import { renderStill, selectComposition } from "@remotion/renderer";
import { BROWSER, loadScript, makeBundle, chromiumOptions } from "../../scripts/lib.mjs";
await import("../../scripts/fetch-fonts.mjs");
const out = process.argv[2] ?? "out/tech-type-mobile-cover-clean.png";
const script = loadScript("tech-type-mobile");
script.coverClean = true;
const s1 = script.scenes.find((s) => s.id === "s1"); if (s1?.props?.hook) s1.props.hook = { ...s1.props.hook, kicker: "" };
const serveUrl = await makeBundle();
const opts = { serveUrl, inputProps: script, browserExecutable: BROWSER, chromiumOptions, logLevel: "error" };
const comp = await selectComposition({ ...opts, id: "Video" });
await renderStill({ ...opts, composition: comp, frame: 0, output: path.resolve(out) });
console.log("✔", out);
