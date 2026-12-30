/**
 * Makes every size of every picture the site uses, before the site is built, so no reader waits for one.
 * Runs by itself as part of `npm run dev` and `npm run build`. Put originals in public/images and refer to
 * them as /images/name.webp; nothing else is needed.
 *
 * Finished sizes go in public/pictures, and lib/pictures.json tells components/Picture.tsx what exists.
 * Neither is kept in git. Work is cached in .next/cache, so only new or changed pictures take time.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, copyFileSync, writeFileSync, renameSync } from "node:fs";
import { availableParallelism } from "node:os";
import path from "node:path";
import sharp from "sharp";

const CACHE = ".next/cache/pictures";
const OUT = "public/pictures";
const MANIFEST = "lib/pictures.json";

const WIDTHS = [384, 640, 828, 1080, 1500];
const FALLBACK_WIDTHS = [640, 1080, 1500];
/** Pictures only ever shown small: the masthead drawings and the portrait */
const SMALL = [96, 192, 320];
const SMALL_NAMES = ["reporting-from-portsmouth", "founder-dispatch-parrot", "bradley-mcwhinney"];
const AVIF = { quality: 50, effort: 2 }; // more effort takes eight times longer for the same size
const WEBP = { quality: 78 };

const files = (dir) =>
  !existsSync(dir)
    ? []
    : readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(path.join(dir, f.name)) : [path.join(dir, f.name)]));

// Pictures named anywhere on the site. Share cards are made separately, so their artwork is left out.
const used = new Set();
for (const file of ["content", "components", "app", "lib", process.env.DBGI_DRAFTS ?? ""].filter(Boolean).flatMap(files)) {
  if (!/\.(mdx|tsx?|json)$/.test(file) || file === MANIFEST) continue;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (line.startsWith("shareImage:")) continue;
    for (const [src] of line.matchAll(/\/images\/[\w.-]+\.(?:png|jpe?g|webp|avif)/g)) if (existsSync(`public${src}`)) used.add(src);
  }
}

mkdirSync(CACHE, { recursive: true });
mkdirSync(OUT, { recursive: true });

const manifest = {};
const wanted = new Set();
const jobs = [];

for (const src of [...used].sort()) {
  const original = readFileSync(`public${src}`);
  const name = path.parse(src).name;
  const small = SMALL_NAMES.includes(name);
  const settings = JSON.stringify([WIDTHS, FALLBACK_WIDTHS, SMALL, AVIF, WEBP]);
  const key = `${name}-${createHash("sha256").update(original).update(settings).digest("hex").slice(0, 10)}`;
  const { width, height, hasAlpha } = await sharp(original).metadata();

  // Never enlarge: the last size is the original's own width when that is smaller
  const fit = (list) => [...new Set(list.map((w) => Math.min(w, width)))];
  const avif = fit(small ? SMALL : WIDTHS);
  const webp = fit(small ? SMALL : FALLBACK_WIDTHS);

  // A tiny copy, shown blurred while the real one arrives. Cut-outs show the page behind them instead.
  const blur = hasAlpha
    ? undefined
    : `data:image/webp;base64,${(await sharp(original).resize(16).webp({ quality: 40 }).toBuffer()).toString("base64")}`;
  manifest[src] = { key, width, height, avif, webp, blur };

  for (const [format, widths] of [["avif", avif], ["webp", webp]])
    for (const w of widths) {
      const file = `${key}-${w}.${format}`;
      wanted.add(file);
      jobs.push(async () => {
        const cached = path.join(CACHE, file);
        if (!existsSync(cached)) {
          await sharp(original).resize(w).toFormat(format, format === "avif" ? AVIF : WEBP).toFile(`${cached}.part`);
          renameSync(`${cached}.part`, cached);
          made++;
        }
        if (!existsSync(path.join(OUT, file))) copyFileSync(cached, path.join(OUT, file));
      });
    }
}

let made = 0;
const started = Date.now();
sharp.concurrency(1);
await Promise.all(
  Array.from({ length: Math.max(2, availableParallelism() - 2) }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job();
  }),
);

for (const dir of [OUT, CACHE]) for (const f of readdirSync(dir)) if (!wanted.has(f)) rmSync(path.join(dir, f));
writeFileSync(MANIFEST, `${JSON.stringify(manifest)}\n`);
console.log(`Pictures: ${used.size} in use, ${wanted.size} files, ${made} new in ${((Date.now() - started) / 1000).toFixed(1)}s`);
