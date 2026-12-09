import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ESCRITORIO = { width: 1280, height: 800 };
const MOVIL = { width: 360, height: 740 };

test.describe('escritorio', () => {
  test.use({ viewport: ESCRITORIO });

  for (const [texto, id] of [
    ['Tecnologías', 'stack'],
    ['Proyectos', 'proyectos'],
    ['Experiencia', 'experiencia'],
    ['Contrátame', 'contacto'],
  ]) {
    test(`el menú lleva a «${texto}»`, async ({ page }) => {
      await page.goto('/');
      await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: texto }).click();
      await expect(page.locator(`#${id}`)).toBeInViewport();
    });
  }

  test('los archivos públicos responden', async ({ request }) => {
    for (const ruta of ['/cv/Diego-Ballonga-Padilla-CV.pdf', '/og.png', '/favicon.svg', '/img/zaragoza-a-paso.webp', '/robots.txt', '/sitemap.xml']) {
      const r = await request.get(ruta);
      expect(r.status(), ruta).toBe(200);
    }
  });

  test('el teclado empieza por el logo con foco visible', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const foco = page.locator(':focus');
    await expect(foco).toHaveText(/Diego Ballonga/);
    expect(await foco.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
  });

  test('sin errores de accesibilidad (WCAG 2.1 AA)', async ({ page }) => {
    await page.goto('/');
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });
});

test.describe('móvil', () => {
  test.use({ viewport: MOVIL });

  test('no hay scroll horizontal', async ({ page }) => {
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(MOVIL.width);
  });

  test('el menú se abre, navega y se cierra', async ({ page }) => {
    await page.goto('/');
    const boton = page.getByRole('button', { name: 'Abrir menú' });
    await boton.click();
    const menu = page.getByRole('navigation', { name: 'Principal' });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: 'Proyectos' }).click();
    await expect(menu).toBeHidden();
    await expect(page.locator('#proyectos')).toBeInViewport();
  });

  test('sin errores de accesibilidad (WCAG 2.1 AA)', async ({ page }) => {
    await page.goto('/');
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });
});

test('con movimiento reducido el cursor no parpadea', async ({ browser }) => {
  const contexto = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await contexto.newPage();
  await page.goto('http://localhost:4300/');
  expect(await page.locator('.hero__cursor').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  await contexto.close();
});

test('sin JavaScript el contenido sigue ahí (lo que lee Google)', async ({ browser }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexto.newPage();
  await page.goto('http://localhost:4300/');
  await expect(page.getByRole('heading', { name: 'Zaragoza a Paso' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '¿Trabajamos juntos?' })).toBeVisible();
  await contexto.close();
});
