/**
 * Prints the newsletter stamp: node scripts/stamp/make.mjs <picture> <output.webp>
 * The picture should be three wide by two tall. Give each new stamp a new file name, as browsers keep the old one.
 *
 * Every measurement is a multiple of P, the distance between two perforations.
 * The stamp is 20P by 15P on a 24P by 18P canvas, leaving room for the shadow and the postmark.
 */
import { readFileSync } from "node:fs";
import sharp from "sharp";

const [picturePath = "scripts/stamp/fort-shirley.jpg", output = "public/images/stamp-portsmouth.webp"] = process.argv.slice(2);

const P = 64;
const W = 24 * P;
const H = 18 * P;
const N = W * H;
const LEFT = P;
const TOP = 2 * P;
const SW = 20 * P;
const SH = 15 * P;

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ---------- Noise ---------- */

let seed = 1978;
const random = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

function boxPass(src, radius, across) {
  const out = new Float32Array(N);
  const [lines, length, step, stride] = across ? [H, W, 1, W] : [W, H, W, 1];
  const size = 2 * radius + 1;
  for (let l = 0; l < lines; l++) {
    const base = l * stride;
    let sum = 0;
    for (let i = -radius; i <= radius; i++) sum += src[base + clamp(i, 0, length - 1) * step];
    for (let i = 0; i < length; i++) {
      out[base + i * step] = sum / size;
      sum += src[base + clamp(i + radius + 1, 0, length - 1) * step] - src[base + clamp(i - radius, 0, length - 1) * step];
    }
  }
  return out;
}

/** Three box passes, close to a Gaussian */
function blur(src, sigma) {
  const radius = Math.max(1, Math.round(sigma * 0.94));
  let out = src;
  for (let i = 0; i < 3; i++) out = boxPass(boxPass(out, radius, true), radius, false);
  return out;
}

function normalise(a) {
  let mean = 0;
  for (const v of a) mean += v / N;
  let variance = 0;
  for (const v of a) variance += (v - mean) ** 2 / N;
  const sd = Math.sqrt(variance);
  return a.map((v) => (v - mean) / sd);
}

const noise = (sigma) => {
  const a = new Float32Array(N);
  for (let i = 0; i < N; i++) a[i] = random() - 0.5;
  return normalise(sigma ? blur(a, sigma) : a);
};

/** Paper fibres: short curling hairs pressed into the sheet */
function fibres(count) {
  const a = new Float32Array(N);
  for (let f = 0; f < count; f++) {
    let x = random() * W;
    let y = random() * H;
    let angle = random() * Math.PI * 2;
    const bend = (random() - 0.5) * 0.09;
    const weight = random() < 0.5 ? 1 : -0.8;
    for (let s = 20 + random() * 70; s > 0; s--) {
      angle += bend + (random() - 0.5) * 0.12;
      x += Math.cos(angle);
      y += Math.sin(angle);
      if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) break;
      const i = (y | 0) * W + (x | 0);
      a[i] += weight;
      a[i + 1] += weight * 0.6;
      a[i + W] += weight * 0.6;
    }
  }
  return normalise(blur(a, 1));
}

/* ---------- Artwork ---------- */

const grey = async (input) => {
  const { data } = await sharp(input).resize(W, H).greyscale().raw().toBuffer({ resolveWithObject: true });
  return Float32Array.from(data, (v) => v / 255);
};

const logoSource = readFileSync("lib/logo.ts", "utf8");
const logoPath = logoSource.match(/path:\s*"([^"]+)"/)[1];
const logoHeight = Number(logoSource.match(/height:\s*(\d+)/)[1]);
const logoScale = (0.98 * P) / logoHeight;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#000"/><path fill="#fff" transform="translate(${LEFT + P} ${TOP + 13.93 * P - (logoHeight * logoScale) / 2}) scale(${logoScale})" d="${logoPath}"/></svg>`;

const [logo, country, postmark, picture] = await Promise.all([
  grey(Buffer.from(logoSvg)),
  grey("scripts/stamp/country.png"),
  grey("scripts/stamp/postmark.png"),
  sharp(picturePath).resize(18 * P, 12 * P, { fit: "cover" }).removeAlpha().raw().toBuffer(),
]);

/* ---------- Paper ---------- */

const grain = noise(1.4);
const tooth = noise(3.4);
const cloud = noise(11);
const drift = noise(70);
const hairs = fibres(5200);
const height = new Float32Array(N);
for (let i = 0; i < N; i++) height[i] = 0.75 * grain[i] + 1.4 * tooth[i] + 1.1 * cloud[i] + 1.5 * hairs[i];

/** Side light from the top left */
const relief = new Float32Array(N);
for (let y = 2; y < H - 2; y++)
  for (let x = 2; x < W - 2; x++) {
    const i = y * W + x;
    relief[i] = height[i + 2 + 2 * W] - height[i - 2 - 2 * W];
  }
const light = normalise(relief);

/* The sheet, torn along its perforations */
const wobble = noise(2.6);
const rag = noise(1.1);
const hole = 0.32 * P;
const sheet = new Float32Array(N);
const depth = new Float32Array(N);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const sx = x + 0.5 - LEFT;
    const sy = y + 0.5 - TOP;
    const side = Math.min(sx, sy, SW - sx, SH - sy);
    // Nearest hole on whichever edges are close
    const nx = Math.round(sx / P) * P;
    const ny = Math.round(sy / P) * P;
    let d = side;
    for (const [hx, hy] of [[0, ny], [SW, ny], [nx, 0], [nx, SH]]) d = Math.min(d, Math.hypot(sx - hx, sy - hy) - hole);
    // Punched holes are clean; the tips between them are torn
    const torn = 1 - smooth(1, 9, side);
    d += wobble[i] * (0.35 + 1.05 * torn) + rag[i] * (0.2 + 1 * torn) - 0.8 * torn;
    depth[i] = d;
    sheet[i] = clamp(d + 0.5);
  }

const thickness = blur(sheet, 2.2);

/* ---------- Ink ---------- */

const mottle = noise(2.1);
const pool = noise(24);
const speck = noise(1.5);
const skip = noise(4.5);
const spread = noise(1.8);

/** Rough edges where ink creeps along the fibres */
const printed = (art, creep) => {
  const soft = blur(art, 1);
  return soft.map((v, i) => (v < 0.04 ? 0 : smooth(0.3, 0.7, v + spread[i] * creep)));
};
const logoInk = printed(logo, 0.03);
const countryInk = printed(country, 0.035);
const postInk = printed(postmark, 0.13);

const PAPER = [252, 247, 235];
const GREEN = [0, 154, 68]; // --green
const FOREST = [13, 38, 23]; // --forest
const CANCEL = [24, 34, 36];

const shadowNear = blur(sheet, 3.2);
const shadowFar = blur(sheet, 17);
const at = (a, x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : a[y * W + x]);

const out = Buffer.alloc(N * 4);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const sx = x - LEFT;
    const sy = y - TOP;

    // Paper, with a slight rise across the sheet so it does not lie dead flat
    const u = sx / SW;
    const v = sy / SH;
    const bow = 0.018 * Math.cos((u - 0.3) * 3.1) + 0.012 * Math.cos((v - 0.25) * 3.3) - 0.018;
    const edge = 1 - smooth(0, 26, depth[i]);
    const shade = 1 + bow + 0.018 * light[i] + 0.007 * drift[i] - 0.03 * edge;
    const rgb = PAPER.map((c, k) => c * shade * (1 - edge * 0.012 * k));

    // Picture: thin where the paper dips, missing in a few flecks
    const cover = clamp(0.95 + 0.035 * mottle[i] + 0.028 * pool[i] - 0.03 * Math.max(0, light[i]));
    const fleck = 1 - 0.55 * smooth(2.35, 3.1, speck[i] * 0.8 + tooth[i] * 0.6);
    const px = sx - P;
    const py = sy - P;
    const border = Math.min(px, py, 18 * P - px, 12 * P - py) + 0.5 + wobble[i] * 0.8 + rag[i] * 0.5;
    if (border > 0) {
      const j = (clamp(py, 0, 12 * P - 1) * 18 * P + clamp(px, 0, 18 * P - 1)) * 3;
      const ink = clamp(border) * cover * fleck;
      for (let k = 0; k < 3; k++) rgb[k] *= 1 - ink * (1 - picture[j + k] / 255);
    }
    const letter = clamp(cover - 0.02) * (0.35 + 0.65 * fleck);
    for (let k = 0; k < 3; k++) {
      rgb[k] *= 1 - logoInk[i] * letter * (1 - GREEN[k] / 255);
      rgb[k] *= 1 - countryInk[i] * letter * (1 - FOREST[k] / 255);
    }

    // Postmark: struck by hand, so heavier on one side and worn in places
    const lean = 0.86 - 0.16 * smooth(W * 0.72, W * 0.95, x) + 0.1 * smooth(0.45 * P, 5 * P, y);
    const worn = smooth(-1.9, -0.5, 0.75 * skip[i] + 0.7 * pool[i] + 0.35 * speck[i]);
    const stepDown = depth[i] < 0 ? smooth(1, 9, -depth[i]) : 1;
    const strike = postInk[i] * clamp(lean * (0.3 + 0.7 * worn) * (1 + 0.1 * mottle[i])) * (0.25 + 0.75 * stepDown);
    for (let k = 0; k < 3; k++) rgb[k] *= 1 - strike * (1 - CANCEL[k] / 255);

    // The cut edge catches the light on one side and falls away on the other
    if (sheet[i] > 0) {
      const slope = at(thickness, x + 2, y + 2) - at(thickness, x - 2, y - 2);
      const lift = 1 + clamp(slope, -0.6, 0.6) * (slope > 0 ? 0.1 : 0.3);
      for (let k = 0; k < 3; k++) rgb[k] *= lift;
    }

    // Beneath the stamp: its shadow, and the postmark carrying on across the envelope
    const near = 0.34 * at(shadowNear, x - 2, y - 4);
    const far = 0.24 * at(shadowFar, x - 6, y - 14);
    const shadow = 1 - (1 - near) * (1 - far);
    const struck = strike * 0.9;
    const under = 1 - (1 - shadow) * (1 - struck);
    const a = sheet[i] + (1 - sheet[i]) * under;
    const SHADE = [58, 28, 18];
    for (let k = 0; k < 3; k++) {
      const below = under ? (CANCEL[k] * struck + SHADE[k] * shadow * (1 - struck)) / under : 0;
      out[i * 4 + k] = a ? clamp((rgb[k] * sheet[i] + below * under * (1 - sheet[i])) / a, 0, 255) : 0;
    }
    out[i * 4 + 3] = Math.round(a * 255);
  }

await sharp(out, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 90, alphaQuality: 95, effort: 5 }).toFile(output);
