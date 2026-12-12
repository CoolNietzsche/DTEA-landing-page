// Downloads the Ethics First photos from the Ethics Desk into public/img/gallery/ethics,
// so the site no longer depends on dtea.et/ethicsdesk for them.
// Run once on a machine with internet access:  node scripts/localize-photos.mjs
// Then set ETHICS_BASE in lib/gallery.ts to "/img/gallery/ethics" and commit the files.
import { mkdir, writeFile } from "node:fs/promises";

const BASE = "https://dtea.et/ethicsdesk/gallery";
const NAMES = [
  "batch", "certificates", "baheru-zeyenu", "mesay-cipe", "yesunew-hailu", "hailu-kassaye", "haile-melaku",
  ...Array.from({ length: 18 }, (_, i) => `moment-${String(i + 1).padStart(2, "0")}`),
];
const OUT = new URL("../public/img/gallery/ethics/", import.meta.url);

await mkdir(OUT, { recursive: true });
for (const name of NAMES) {
  const res = await fetch(`${BASE}/${name}.jpg`);
  if (!res.ok) { console.error(`skip ${name}: HTTP ${res.status}`); continue; }
  await writeFile(new URL(`${name}.jpg`, OUT), Buffer.from(await res.arrayBuffer()));
  console.log(`saved ${name}.jpg`);
}
