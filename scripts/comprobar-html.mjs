// Comprueba el HTML prerenderizado que se publica (lo que ve Google).
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist/portfolio/browser';
const errores = [];
const comprobar = (ok, mensaje) => { if (!ok) errores.push(mensaje); };

const ruta = `${DIST}/index.html`;
if (!existsSync(ruta)) {
  console.error(`✗ No existe ${ruta}. Ejecuta antes "npm run build".`);
  process.exit(1);
}
const html = readFileSync(ruta, 'utf8');

comprobar(html.includes('<html lang="es"'), 'El <html> no tiene lang="es"');
const appRoot = html.match(/<app-root[^>]*>([\s\S]*?)<\/app-root>/);
comprobar(appRoot && appRoot[1].trim().length > 0, '<app-root> está vacío: el contenido no se ha prerenderizado');

// --- SEO ---
const SITIO = 'https://diegoballonga.vercel.app';
const meta = (atributo, nombre) => {
  const re = new RegExp(`<meta[^>]*${atributo}="${nombre}"[^>]*content="([^"]*)"`);
  return html.match(re)?.[1];
};
comprobar(
  html.includes('<title>Diego Ballonga Padilla · Desarrollador web full-stack en Zaragoza</title>'),
  'Falta el <title> correcto',
);
const descripcion = meta('name', 'description');
comprobar(descripcion && descripcion.length >= 120 && descripcion.length <= 160,
  `La meta description debe tener 120–160 caracteres (tiene ${descripcion?.length ?? 0})`);
comprobar(html.includes(`<link rel="canonical" href="${SITIO}/">`), 'Falta la URL canónica');
comprobar(meta('property', 'og:title'), 'Falta og:title');
comprobar(meta('property', 'og:description'), 'Falta og:description');
comprobar(meta('property', 'og:image') === `${SITIO}/og.png`, 'og:image incorrecta');
comprobar(meta('property', 'og:locale') === 'es_ES', 'og:locale debe ser es_ES');
comprobar(meta('name', 'twitter:card') === 'summary_large_image', 'twitter:card incorrecta');

const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
let persona = null;
try { persona = jsonLd && JSON.parse(jsonLd[1]); } catch { /* se informa abajo */ }
comprobar(persona, 'Falta el JSON-LD o no es JSON válido');
if (persona) {
  comprobar(persona['@type'] === 'Person', 'El JSON-LD no es de tipo Person');
  comprobar(persona.name === 'Diego Ballonga Padilla', 'JSON-LD: nombre incorrecto');
  comprobar(persona.jobTitle, 'JSON-LD: falta jobTitle');
  comprobar(persona.address?.addressLocality === 'Zaragoza', 'JSON-LD: falta la ciudad');
  comprobar(Array.isArray(persona.sameAs) && persona.sameAs.includes('https://github.com/Ballong03')
    && !persona.sameAs.includes(null), 'JSON-LD: sameAs incorrecto');
}

// --- Contenido visible sin JavaScript ---
for (const texto of ['Zaragoza a Paso', 'Scann Digital', '¿Trabajamos juntos?']) {
  comprobar(html.includes(texto), `El HTML no contiene «${texto}»`);
}
comprobar((html.match(/<h1[\s>]/g) ?? []).length === 1, 'Debe haber exactamente un <h1>');
comprobar(!html.includes('href="#linkedin"'), 'Hay un enlace de LinkedIn vacío');
comprobar(html.includes('href="https://www.linkedin.com/in/diegoballonga/"'), 'Falta el enlace a LinkedIn');

// --- Archivos públicos ---
for (const archivo of ['robots.txt', 'sitemap.xml', 'og.png', 'favicon.svg', 'img/zaragoza-a-paso.webp', 'cv/Diego-Ballonga-Padilla-CV.pdf']) {
  comprobar(existsSync(join(DIST, archivo)), `Falta ${archivo} en la publicación`);
}

// --- Ningún teléfono fuera del CV ---
const recorrer = (dir) => readdirSync(dir).flatMap((n) => {
  const r = join(dir, n);
  return statSync(r).isDirectory() ? recorrer(r) : [r];
});
for (const archivo of recorrer(DIST)) {
  if (archivo.endsWith('.pdf')) continue;
  const contenido = readFileSync(archivo).toString('latin1');
  comprobar(!/\+34|tel:/.test(contenido), `Aparece un teléfono en ${archivo}`);
}

if (errores.length) {
  for (const e of errores) console.error(`✗ ${e}`);
  process.exit(1);
}
console.log('✓ HTML prerenderizado correcto');
