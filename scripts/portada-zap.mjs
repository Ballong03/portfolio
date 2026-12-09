// Portada provisional de Zaragoza a Paso (logo de la app sobre sus colores) → public/img/zaragoza-a-paso.webp
// Sustitúyela por una captura real con scripts/captura-zap.mjs o a mano.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';

const logo = readFileSync(new URL('./zap-logo.png', import.meta.url)).toString('base64');
const html = `<!doctype html><html><body style="margin:0">
<div style="position:relative;width:1440px;height:900px;background:#0b5f6e;overflow:hidden;font-family:sans-serif">
  <svg width="1440" height="900" style="position:absolute;inset:0">
    <g fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="3">
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 140 - 200} 0 L${i * 140 + 300} 900"/>`).join('')}
      ${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${i * 130} L1440 ${i * 130 - 260}"/>`).join('')}
    </g>
    <path d="M140 760 C 420 700, 460 520, 720 560 S 1080 380, 1300 200" fill="none" stroke="#f2b632" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 30"/>
    <circle cx="140" cy="760" r="26" fill="#f2b632"/><circle cx="1300" cy="200" r="22" fill="#ffffff"/>
  </svg>
  <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#ffffff;border-radius:36px;padding:56px 72px;box-shadow:0 30px 80px rgba(0,0,0,.35)">
    <img src="data:image/png;base64,${logo}" style="display:block;width:620px">
  </div>
</div></body></html>`;

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1440, height: 900 } });
await pagina.setContent(html, { waitUntil: 'load' });
await sharp(await pagina.screenshot()).webp({ quality: 82 }).toFile('public/img/zaragoza-a-paso.webp');
await navegador.close();
console.log('✓ public/img/zaragoza-a-paso.webp (portada provisional)');
