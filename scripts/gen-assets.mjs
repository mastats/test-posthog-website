// Deterministic SVG asset generator for the Nebula test site.
// Produces gallery art, product covers, blog covers, avatars, a brand mark,
// an OG image and a video poster. Run with: node scripts/gen-assets.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function write(rel, content) {
  const path = join(ROOT, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

// Small seeded PRNG so output is stable across runs (nice git diffs).
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const palettes = [
  ["#6d28d9", "#a855f7"],
  ["#4f46e5", "#06b6d4"],
  ["#db2777", "#f59e0b"],
  ["#0ea5e9", "#22d3ee"],
  ["#7c3aed", "#ec4899"],
  ["#059669", "#84cc16"],
  ["#f43f5e", "#fb923c"],
  ["#2563eb", "#7c3aed"],
  ["#0891b2", "#8b5cf6"],
  ["#c026d3", "#6366f1"],
];

function art(seed, w, h) {
  const rnd = mulberry32((seed * 2654435761) >>> 0);
  const [c1, c2] = palettes[seed % palettes.length];
  const shapes = [];
  const n = 5 + Math.floor(rnd() * 6);
  for (let i = 0; i < n; i++) {
    const t = rnd();
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 40 + rnd() * Math.min(w, h) * 0.42;
    const op = (0.12 + rnd() * 0.4).toFixed(2);
    const fill = rnd() > 0.5 ? "#ffffff" : "#0b0b17";
    if (t < 0.45) {
      shapes.push(
        `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(
          0
        )}" fill="${fill}" opacity="${op}"/>`
      );
    } else if (t < 0.8) {
      const s = r;
      shapes.push(
        `<rect x="${(x - s / 2).toFixed(0)}" y="${(y - s / 2).toFixed(
          0
        )}" width="${s.toFixed(0)}" height="${s.toFixed(0)}" rx="${(
          s * 0.14
        ).toFixed(0)}" fill="${fill}" opacity="${op}" transform="rotate(${(
          rnd() * 90
        ).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`
      );
    } else {
      const s = r;
      shapes.push(
        `<polygon points="${x.toFixed(0)},${(y - s).toFixed(0)} ${(
          x - s
        ).toFixed(0)},${(y + s).toFixed(0)} ${(x + s).toFixed(0)},${(
          y + s
        ).toFixed(0)}" fill="${fill}" opacity="${op}"/>`
      );
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs><linearGradient id="g${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g${seed})"/>
  <g>${shapes.join("")}</g>
</svg>`;
}

function avatar(seed, initials) {
  const [c1, c2] = palettes[seed % palettes.length];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs><linearGradient id="a${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <rect width="200" height="200" rx="100" fill="url(#a${seed})"/>
  <text x="100" y="100" dy="0.35em" text-anchor="middle" font-family="system-ui, sans-serif" font-size="78" font-weight="700" fill="#ffffff">${initials}</text>
</svg>`;
}

function brandMark(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 48 48">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d28d9"/><stop offset="1" stop-color="#c026d3"/></linearGradient></defs>
  <rect width="48" height="48" rx="12" fill="url(#bg)"/>
  <ellipse cx="24" cy="24" rx="15" ry="6.5" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.9" transform="rotate(-30 24 24)"/>
  <circle cx="24" cy="24" r="5.5" fill="#ffffff"/>
  <circle cx="37" cy="14" r="2.2" fill="#ffffff"/>
</svg>`;
}

function poster(w, h) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e1b4b"/><stop offset="1" stop-color="#4c1d95"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#pg)"/>
  <circle cx="${w / 2}" cy="${h / 2}" r="64" fill="#ffffff" opacity="0.92"/>
  <polygon points="${w / 2 - 22},${h / 2 - 34} ${w / 2 - 22},${h / 2 + 34} ${
    w / 2 + 38
  },${h / 2}" fill="#4c1d95"/>
  <text x="${w / 2}" y="${
    h - 48
  }" text-anchor="middle" font-family="system-ui, sans-serif" font-size="28" font-weight="600" fill="#ffffff" opacity="0.85">Nebula · Sample clip</text>
</svg>`;
}

function og() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4c1d95"/><stop offset="1" stop-color="#9333ea"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#og)"/>
  <g transform="translate(96,210)">
    <rect width="96" height="96" rx="22" fill="#ffffff" opacity="0.14"/>
    <ellipse cx="48" cy="48" rx="30" ry="13" fill="none" stroke="#ffffff" stroke-width="5" transform="rotate(-30 48 48)"/>
    <circle cx="48" cy="48" r="11" fill="#ffffff"/>
  </g>
  <text x="96" y="400" font-family="system-ui, sans-serif" font-size="92" font-weight="800" fill="#ffffff">Nebula</text>
  <text x="100" y="462" font-family="system-ui, sans-serif" font-size="34" font-weight="500" fill="#ffffff" opacity="0.82">The all-in-one creative platform — a PostHog test playground</text>
</svg>`;
}

// ---- Generate everything ----
const galleryDims = [
  [800, 1000], [800, 600], [800, 800], [800, 1100], [800, 560], [800, 900],
  [800, 620], [800, 760], [800, 1000], [800, 600], [800, 840], [800, 600],
  [800, 1120], [800, 700], [800, 600], [800, 920],
];
galleryDims.forEach(([w, h], i) => {
  write(`public/gallery/${String(i + 1).padStart(2, "0")}.svg`, art(i + 101, w, h));
});

for (let i = 0; i < 12; i++) {
  write(`public/products/p${String(i + 1).padStart(2, "0")}.svg`, art(i + 201, 800, 600));
}

for (let i = 0; i < 6; i++) {
  write(`public/blog/b${String(i + 1).padStart(2, "0")}.svg`, art(i + 301, 1200, 630));
}

const avatarInitials = ["AR", "MK", "JT", "SL", "DP", "NV", "RC", "EB", "FO", "KW"];
avatarInitials.forEach((initials, i) => {
  write(`public/avatars/a${String(i + 1).padStart(2, "0")}.svg`, avatar(i + 1, initials));
});

write("public/media/poster.svg", poster(1280, 720));
write("public/og.svg", og());
write("app/icon.svg", brandMark(48));
write("public/favicon.svg", brandMark(48));

console.log("Generated SVG assets:");
console.log("  gallery:", galleryDims.length);
console.log("  products: 12, blog: 6, avatars:", avatarInitials.length);
console.log("  + poster, og, icon, favicon");
