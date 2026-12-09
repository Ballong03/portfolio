// Imagen de vista previa al compartir el enlace (1200×630) → public/og.png
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const avatarHtml = readFileSync('src/app/secciones/avatar/avatar.html', 'utf8');
const svg = avatarHtml.match(/<svg class="avatar__dibujo"[\s\S]*?<\/svg>/)[0];
const fuente = (peso) =>
  readFileSync(`node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${peso}-normal.woff2`).toString('base64');

const html = `<!doctype html><html><head><style>
@font-face{font-family:J;font-weight:500;src:url(data:font/woff2;base64,${fuente(500)})}
@font-face{font-family:J;font-weight:800;src:url(data:font/woff2;base64,${fuente(800)})}
body{margin:0}
</style></head><body>
<div style="width:1200px;height:630px;background:#0a0f24;color:#eef0ff;font-family:J;display:flex;align-items:center;gap:56px;padding:0 80px;box-sizing:border-box;position:relative;overflow:hidden">
  <div style="flex:1">
    <div style="display:inline-block;padding:8px 16px;border-radius:10px;background:#1a1f4a;color:#c3baff;font-size:24px;font-weight:500">Desarrollador web full-stack · Zaragoza</div>
    <div style="margin-top:28px;font-size:84px;font-weight:800;line-height:1;letter-spacing:-0.03em">Diego Ballonga<span style="color:#a99cff">_</span></div>
    <div style="margin-top:28px;font-size:30px;font-weight:500;color:#aab1d6">Angular · Java · Spring Boot</div>
  </div>
  <div style="position:relative;width:380px;height:380px;flex:none">
    <div style="position:absolute;inset:0;border-radius:50%;background:#5b4bff"></div>
    <div style="position:absolute;inset:0">${svg.replace('<svg ', '<svg width="380" height="380" ')}</div>
  </div>
</div></body></html>`;

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
await pagina.setContent(html, { waitUntil: 'load' });
await pagina.screenshot({ path: 'public/og.png' });
await navegador.close();
console.log('✓ public/og.png');
