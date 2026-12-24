// Cuts each falling layer out of its render, then writes every picture as WebP into the site.
import { chromium } from "playwright"; import { readFileSync, writeFileSync, existsSync } from "node:fs"; import { execFileSync } from "node:child_process";
const to = "../public/images"; const b64 = (f) => `data:image/png;base64,${readFileSync(f).toString("base64")}`;
const b = await chromium.launch(); const p = await b.newPage();
for (const n of [2, 3, 4, 5, 6]) { if (!existsSync(`out/layer-${n}.png`)) continue;
  const url = await p.evaluate(async ([a, m]) => { const load = async (s) => { const i = new Image(); i.src = s; await i.decode(); return i; }; const [A, M] = [await load(a), await load(m)]; const c = Object.assign(document.createElement("canvas"), { width: A.width, height: A.height }), g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(M, 0, 0); const k = g.getImageData(0, 0, c.width, c.height).data; g.clearRect(0, 0, c.width, c.height); g.drawImage(A, 0, 0); const d = g.getImageData(0, 0, c.width, c.height); for (let i = 0; i < k.length; i += 4) d.data[i + 3] = d.data[i + 3] * k[i] / 255; g.putImageData(d, 0, 0); return c.toDataURL("image/png"); }, [b64(`out/layer-${n}.png`), b64(`out/mask-${n}.png`)]);
  writeFileSync(`out/falling-${n}.png`, Buffer.from(url.split(",")[1], "base64")); }
await b.close();
const all = ["hero-wide", "hero-tall", "worn", "renewed", "detail-flashing", "detail-eave", ...[1, 2, 3, 4, 5, 6].map((n) => `layer-${n}`), ...[2, 3, 4, 5, 6].map((n) => `falling-${n}`), ...["slate", "asphalt", "copper", "shake"].map((k) => `material-${k}`), ...["slate", "copper", "cedar", "asphalt"].map((k) => `example-${k}`)];
for (const f of all) if (existsSync(`out/${f}.png`)) execFileSync("cwebp", ["-quiet", "-q", "84", "-m", "6", "-sharp_yuv", `out/${f}.png`, "-o", `${to}/${f}.webp`]); else console.log("missing", f);
