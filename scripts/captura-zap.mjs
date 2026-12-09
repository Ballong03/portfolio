// Captura de Zaragoza a Paso para la tarjeta del proyecto → public/img/zaragoza-a-paso.webp
import { chromium } from 'playwright';
import sharp from 'sharp';

const URL_APP = 'https://zaragoza-a-paso.vercel.app';
const SALIDA = 'public/img/zaragoza-a-paso.webp';

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1440, height: 900 } });
await pagina.goto(URL_APP, { waitUntil: 'networkidle', timeout: 90_000 });

// Si el servidor gratuito está dormido, la app ofrece ver el mapa mientras tanto.
const verMapa = pagina.getByText('Ver el mapa mientras tanto');
if (await verMapa.isVisible().catch(() => false)) await verMapa.click();
await pagina.locator('.leaflet-container').waitFor({ timeout: 60_000 });
await pagina.waitForTimeout(4000); // que terminen de cargar las teselas

const png = await pagina.screenshot();
await sharp(png).webp({ quality: 80 }).toFile(SALIDA);
await navegador.close();
console.log(`✓ ${SALIDA}`);
