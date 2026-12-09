// Comprueba el HTML prerenderizado que se publica (lo que ve Google).
import { existsSync, readFileSync } from 'node:fs';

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

if (errores.length) {
  for (const e of errores) console.error(`✗ ${e}`);
  process.exit(1);
}
console.log('✓ HTML prerenderizado correcto');
