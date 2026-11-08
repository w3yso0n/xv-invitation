/**
 * Genera imágenes provisionales para la invitación.
 *
 *   npm run imagenes          → crea solo las imágenes que falten (no toca tus fotos)
 *   npm run imagenes -- --og  → además vuelve a generar app/opengraph-image.jpg con el nombre y la fecha de CONFIG
 *
 * Usa "sharp", que ya viene instalado con Next.js.
 */
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(raiz, "package.json"));
const sharp = require("sharp");
const forzarOg = process.argv.includes("--og");

// Lee el nombre y la fecha corta directamente de lib/config.ts
const config = readFileSync(path.join(raiz, "lib", "config.ts"), "utf8");
const nombre = config.match(/const nombre = "([^"]+)"/)?.[1] ?? "Mis XV";
const fecha = config.match(/fechaCorta: "([^"]+)"/)?.[1] ?? "";

const img = path.join(raiz, "public", "img");
const app = path.join(raiz, "app");
mkdirSync(img, { recursive: true });

const defs = `
<defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#E4EEF5"/><stop offset=".55" stop-color="#B9D3E3"/><stop offset="1" stop-color="#C7B5E6"/>
  </linearGradient>
  <radialGradient id="r" cx=".5" cy=".4" r=".6">
    <stop offset="0" stop-color="#F7F9FB" stop-opacity=".9"/><stop offset="1" stop-color="#F7F9FB" stop-opacity="0"/>
  </radialGradient>
  <filter id="acuarela"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4"/>
    <feDisplacementMap in="SourceGraphic" scale="14"/><feGaussianBlur stdDeviation="1.2"/></filter>
</defs>`;

async function svgA(archivo, svg, forzar = false) {
  if (existsSync(archivo) && !forzar) {
    console.log("existe, no se toca:", path.relative(raiz, archivo));
    return;
  }
  let s = sharp(Buffer.from(svg));
  const ext = path.extname(archivo);
  if (ext === ".webp") s = s.webp({ quality: 80 });
  else if (ext === ".jpg") s = s.jpeg({ quality: 86 });
  else s = s.png();
  await s.toFile(archivo);
  console.log("creada:", path.relative(raiz, archivo));
}

function foto(w, h, etiqueta, semilla) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}
  <rect width="100%" height="100%" fill="url(#g)"/>
  <circle cx="${w * (0.3 + (semilla % 3) * 0.2)}" cy="${h * 0.35}" r="${w * 0.35}" fill="url(#r)"/>
  <g fill="none" stroke="#6E93AD" stroke-width="${w / 260}" opacity=".55">
    <circle cx="${w / 2}" cy="${h * 0.42}" r="${w * 0.14}"/>
    <path d="M${w * 0.24} ${h * 0.86} C ${w * 0.28} ${h * 0.6}, ${w * 0.72} ${h * 0.6}, ${w * 0.76} ${h * 0.86}"/>
  </g>
  <text x="50%" y="${h * 0.94}" text-anchor="middle" font-family="Georgia, serif" font-size="${w / 22}" fill="#3A5266" letter-spacing="4">${etiqueta}</text>
</svg>`;
}

function icono(dibujo, color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">${defs}
  <g filter="url(#acuarela)">
    <circle cx="128" cy="128" r="104" fill="${color}" opacity=".55"/>
    <circle cx="112" cy="116" r="70" fill="#F7F9FB" opacity=".45"/>
  </g>
  <g fill="none" stroke="#3A5266" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${dibujo}</g>
</svg>`;
}

const iconos = {
  "ic-iglesia": [
    `<path d="M128 48v30M116 60h24"/><path d="M84 200V122l44-36 44 36v78z"/><path d="M112 200v-34a16 16 0 0 1 32 0v34"/><circle cx="128" cy="124" r="10"/>`,
    "#B9D3E3",
  ],
  "ic-cena": [
    `<path d="M70 188h116"/><path d="M84 160a44 44 0 0 1 88 0z"/><path d="M128 104v-10"/><path d="M60 96v40M52 96v18a8 8 0 0 0 16 0V96M196 96c-10 8-10 30 0 40v52"/>`,
    "#C7B5E6",
  ],
  "ic-vals": [
    `<circle cx="104" cy="70" r="14"/><circle cx="152" cy="78" r="14"/><path d="M104 86l-6 40 26 20M152 94l-4 32-24 20"/><path d="M98 126l-30 72h112l-32-72"/>`,
    "#94BAD1",
  ],
  "ic-fiesta": [
    `<path d="M70 196l40-110 60 60z"/><path d="M92 136l30 30M84 162l18 18"/><path d="M150 70c10-14 26-10 30-24M178 98c14-4 24 8 36 0M150 52l6-12M196 70l12-4"/><circle cx="196" cy="128" r="5"/><circle cx="140" cy="40" r="4"/>`,
    "#B9D3E3",
  ],
};

// Enredadera vertical que se repite sin cortes (lo que sale por abajo continúa arriba)
const enredadera = `<svg xmlns="http://www.w3.org/2000/svg" width="92" height="400" viewBox="0 0 92 400">
  <g fill="none" stroke="#6E93AD" stroke-width="2.4" stroke-linecap="round" opacity=".85">
    <path d="M46 0 C 30 50, 62 100, 46 150 C 30 200, 62 250, 46 300 C 30 350, 62 380, 46 400"/>
  </g>
  <g fill="#94BAD1" opacity=".75">
    <path d="M40 40 c-18 -6 -28 6 -26 16 c12 2 22 -4 26 -16z"/>
    <path d="M54 110 c18 -6 28 6 26 16 c-12 2 -22 -4 -26 -16z"/>
    <path d="M40 190 c-18 -6 -28 6 -26 16 c12 2 22 -4 26 -16z"/>
    <path d="M54 260 c18 -6 28 6 26 16 c-12 2 -22 -4 -26 -16z"/>
    <path d="M40 340 c-18 -6 -28 6 -26 16 c12 2 22 -4 26 -16z"/>
  </g>
  <g fill="#C7B5E6" opacity=".85">
    <circle cx="62" cy="70" r="5"/><circle cx="28" cy="150" r="4"/><circle cx="64" cy="225" r="5"/><circle cx="28" cy="300" r="4"/><circle cx="62" cy="372" r="4"/>
  </g>
</svg>`;

function portada(w, h, nombre, fecha) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}
  <rect width="100%" height="100%" fill="url(#g)"/>
  <circle cx="${w * 0.15}" cy="${h * 0.1}" r="${h * 0.6}" fill="#C7B5E6" opacity=".25"/>
  <circle cx="${w * 0.9}" cy="${h * 0.9}" r="${h * 0.55}" fill="#94BAD1" opacity=".25"/>
  <rect x="40" y="40" width="${w - 80}" height="${h - 80}" rx="26" fill="none" stroke="#F7F9FB" stroke-width="3"/>
  <rect x="52" y="52" width="${w - 104}" height="${h - 104}" rx="20" fill="none" stroke="#C7B5E6" stroke-width="1.5"/>
  <text x="50%" y="${h * 0.32}" text-anchor="middle" font-family="Georgia, serif" font-size="34" letter-spacing="12" fill="#3A5266">MIS QUINCE AÑOS</text>
  <text x="50%" y="${h * 0.62}" text-anchor="middle" font-family="'Palace Script MT','Edwardian Script ITC','Segoe Script',cursive" font-size="170" fill="#3A5266">${nombre}</text>
  <text x="50%" y="${h * 0.8}" text-anchor="middle" font-family="Georgia, serif" font-size="32" letter-spacing="10" fill="#3A5266">${fecha}</text>
</svg>`;
}

function sello(tam) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${tam}" height="${tam}" viewBox="0 0 512 512">
  <defs><radialGradient id="s" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#D7C6EE"/><stop offset="1" stop-color="#8FA9CF"/></radialGradient></defs>
  <rect width="512" height="512" rx="110" fill="#E4EEF5"/>
  <circle cx="256" cy="256" r="190" fill="url(#s)"/>
  <circle cx="256" cy="256" r="160" fill="none" stroke="#F7F9FB" stroke-width="6" opacity=".7"/>
  <text x="256" y="300" text-anchor="middle" font-family="Georgia, serif" font-size="150" fill="#F7F9FB">XV</text>
</svg>`;
}

await svgA(path.join(img, "retrato.webp"), foto(800, 1000, "RETRATO", 1));
await svgA(path.join(img, "lugar.webp"), foto(1200, 750, "FOTO DEL LUGAR", 2));
for (let i = 1; i <= 6; i++) await svgA(path.join(img, `galeria-${i}.webp`), foto(800, 1000, `FOTO ${i}`, i));
for (const [nombreIc, [dibujo, color]] of Object.entries(iconos)) {
  await svgA(path.join(img, `${nombreIc}.webp`), icono(dibujo, color));
}
await svgA(path.join(img, "enredadera.webp"), enredadera);
await svgA(path.join(app, "opengraph-image.jpg"), portada(1200, 630, nombre, fecha), forzarOg);
await svgA(path.join(app, "icon.png"), sello(512));
await svgA(path.join(app, "apple-icon.png"), sello(180));
