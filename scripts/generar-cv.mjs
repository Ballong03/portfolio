// CV en PDF (A4) generado con los mismos datos de la web → public/cv/Diego-Ballonga-Padilla-CV.pdf
// El teléfono solo aparece en el PDF, nunca en la web ni en el código:
//   CV_TELEFONO="+34 600 00 00 00" node scripts/generar-cv.mjs
import { readFileSync } from 'node:fs';
import { transform } from 'esbuild';
import { chromium } from 'playwright';

const TELEFONO = process.env.CV_TELEFONO ?? '';
if (!TELEFONO) console.warn('Aviso: sin CV_TELEFONO, el CV se genera sin teléfono.');
const SALIDA = 'public/cv/Diego-Ballonga-Padilla-CV.pdf';

const { code } = await transform(readFileSync('src/app/data/perfil.ts', 'utf8'), { loader: 'ts', format: 'esm' });
const { PERFIL: p } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

const fuente = (peso) =>
  readFileSync(`node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${peso}-normal.woff2`).toString('base64');
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const hitos = (lista) =>
  lista.map((h) => `<li><span class="fecha">${esc(h.fecha)}</span><strong>${esc(h.titulo)}</strong></li>`).join('');

const DETALLE_EXPERIENCIA = [
  'Diseño de un ERP y una landing page; administración de servidores.',
  'Desarrollo con JavaServer Faces para un cliente que investiga la biología del almendro.',
  'Programación de autómatas para las depuradoras de un cliente.',
];

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
@font-face{font-family:J;font-weight:400;src:url(data:font/woff2;base64,${fuente(400)})}
@font-face{font-family:J;font-weight:700;src:url(data:font/woff2;base64,${fuente(700)})}
@font-face{font-family:J;font-weight:800;src:url(data:font/woff2;base64,${fuente(800)})}
@page{size:A4;margin:13mm 15mm}
body{margin:0;font-family:J;color:#16181f;font-size:10pt;line-height:1.4}
h1{margin:0;font-size:26pt;font-weight:800;letter-spacing:-.02em}
.puesto{margin-top:2pt;font-size:13pt;color:#5b4bff;font-weight:700}
.contacto{margin-top:8pt;color:#3d4150}
.contacto span+span::before{content:'  |  ';color:#b5b9c7}
h2{margin:13pt 0 5pt;font-size:11pt;font-weight:800;color:#5b4bff;border-bottom:1.5pt solid #5b4bff;padding-bottom:3pt}
ul{margin:0;padding:0;list-style:none}
li{margin:0 0 5pt}
.fecha{display:inline-block;width:132pt;color:#5d6273}
.detalle{margin:1pt 0 0 132pt;color:#3d4150}
.intro{margin-top:12pt;color:#3d4150}
.columnas{display:flex;gap:24pt}.columnas>div{flex:1}
</style></head><body>
<h1>${esc(p.nombre)}</h1>
<div class="puesto">${esc(p.puesto)} · ${esc(p.ciudad)}</div>
<div class="contacto"><span>${esc(p.email)}</span>${TELEFONO ? `<span>${esc(TELEFONO)}</span>` : ''}<span>github.com/Ballong03</span><span>diegoballonga.vercel.app</span></div>
<p class="intro">${esc(p.intro)} ${esc(p.busco.split('.')[0])}.</p>

<h2>Experiencia</h2>
<ul>${p.experiencia
  .map((h, i) => `<li><span class="fecha">${esc(h.fecha)}</span><strong>${esc(h.titulo)}</strong><div class="detalle">${DETALLE_EXPERIENCIA[i] ?? ''}</div></li>`)
  .join('')}
<li><span class="fecha">2022 – actualidad</span><strong>Otra experiencia</strong><div class="detalle">Camarero (Pans &amp; Company, Goiko, Foster's Hollywood) y monitor de tiempo libre.</div></li></ul>

<h2>Formación</h2>
<ul>${hitos(p.formacion)}</ul>

<h2>Proyecto destacado</h2>
<p style="margin:0"><strong>Zaragoza a Paso</strong> — zaragoza-a-paso.vercel.app<br>
<span style="color:#3d4150">Rutas a pie accesibles por Zaragoza para cinco perfiles de movilidad, con asistente de IA y back-office de moderación. Angular, Node/Express, PostgreSQL + PostGIS, Leaflet. WCAG 2.1 AA verificada con Playwright y axe.</span></p>

<div class="columnas">
  ${p.stack.map((g) => `<div><h2>${esc(g.titulo)}</h2><ul>${g.elementos.map((e) => `<li>${esc(e)}</li>`).join('')}</ul></div>`).join('')}
</div>
<h2>Idiomas</h2>
<p style="margin:0">Español (nativo) · Inglés (intermedio)</p>
</body></html>`;

const navegador = await chromium.launch();
const pagina = await navegador.newPage();
await pagina.setContent(html, { waitUntil: 'load' });
await pagina.pdf({ path: SALIDA, format: 'A4', printBackground: true });
await navegador.close();
console.log(`✓ ${SALIDA}`);
