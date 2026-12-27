// Cream and maroon theme. Run from the project folder:  node theme.mjs
// Undo:  node theme.mjs --undo
import fs from "node:fs";
import path from "node:path";

const SRC = "src";
const BACKUP = "theme-backup";

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(full) : /\.(css|tsx|ts)$/.test(full) ? [full] : [];
});

function toHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

function toRgb(h, s, l) {
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [f(0), f(8), f(4)];
}

function recolour(rgb) {
  const [h, s, l] = toHsl(rgb);
  if (Math.max(...rgb) === 0) return rgb;                                  // shadows stay black
  if (l > 0.93) return toRgb(36, 0.6, Math.min(l, 0.97));                  // whites become cream
  const green = h >= 60 && h <= 215;
  if (green && l < 0.16) return toRgb(350, 0.5, l + 0.02);                 // deep maroon panels
  if (green && s >= 0.2) {
    if (l < 0.45) return toRgb(348, 0.58, Math.min(l + 0.02, 0.34));       // maroon
    if (l < 0.62) return toRgb(350, 0.42, 0.45);                           // soft maroon
    return toRgb(38, 0.66, Math.min(l, 0.84));                             // warm gold
  }
  if (green || s < 0.12) return toRgb(24, Math.min(Math.max(s, 0.08), 0.25), l); // warm neutrals
  return rgb;                                                              // golds and clays stay
}

const hex = /#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![\w-])/g;
const fn = /rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/g;

function theme(text) {
  return text
    .replace(hex, (_, value) => {
      const long = value.length < 5 ? [...value].map((c) => c + c).join("") : value;
      const rgb = [0, 2, 4].map((i) => parseInt(long.slice(i, i + 2), 16));
      return "#" + recolour(rgb).map((n) => n.toString(16).padStart(2, "0")).join("") + long.slice(6);
    })
    .replace(fn, (match, r, g, b) => match.slice(0, match.indexOf("(") + 1) + recolour([+r, +g, +b]).join(","));
}

// Classic serif headings, and no floating mouse light
const extra = `

/* Boutique theme extras */
.vh-section-head h2, .vh-stats__intro h2, .vh-wholesale__intro h2, .vh-final h2, .vh-inner__hero h1 {
  font-family: "Iowan Old Style", Baskerville, "Times New Roman", Georgia, serif;
  font-weight: 400;
  letter-spacing: -.03em;
}
.fx-light { display: none; }
`;

const backupOf = (file) => path.join(BACKUP, path.relative(SRC, file) + ".bak");

if (!fs.existsSync(SRC)) {
  console.error("Run this from the project folder (the one that contains src).");
  process.exit(1);
}

let changed = 0;
for (const file of walk(SRC)) {
  const backup = backupOf(file);
  if (process.argv.includes("--undo")) {
    if (fs.existsSync(backup)) { fs.copyFileSync(backup, file); changed += 1; }
    continue;
  }
  const original = fs.readFileSync(fs.existsSync(backup) ? backup : file, "utf8");
  let next = theme(original);
  if (file.endsWith("showroom.css")) next += extra;
  if (next === original) continue;
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  if (!fs.existsSync(backup)) fs.writeFileSync(backup, original);
  fs.writeFileSync(file, next);
  changed += 1;
}
console.log(process.argv.includes("--undo") ? `Restored ${changed} files.` : `Recoloured ${changed} files. Originals are in ${BACKUP}/.`);