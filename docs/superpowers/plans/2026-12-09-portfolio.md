# Portfolio de Diego Ballonga — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Portfolio de una página de Diego Ballonga, en Angular prerenderizado a HTML estático y listo para publicar en Vercel y salir en Google.

**Architecture:** Proyecto Angular standalone con `@angular/ssr` en `outputMode: "static"` (todo se prerenderiza en el build). El contenido vive en un único archivo de datos tipado (`src/app/data/perfil.ts`) y cada sección de la página es un componente que recibe sus datos por `input()`. El SEO es estático en `src/index.html`, porque solo hay una página.

**Tech Stack:** Angular 22 (CLI 22.3), TypeScript, CSS propio con variables, Vitest (`ng test`), Playwright 1.63.0 + `@axe-core/playwright`, fuentes `@fontsource/plus-jakarta-sans` y `@fontsource/jetbrains-mono`, Node 22.

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-design.md`. Referencia visual: artboard «Final v2 · Estilo moderno», https://claude.ai/artifact/FYxPBNYKG61Gj4UhczuVsg#artboard-Moderno (el builder copia de ahí textos, colores, tamaños y estructura).

## Global Constraints

- Idioma `es`. Todos los textos visibles, en español y tal como aparecen en el artboard de referencia.
- Colores: fondo `#0a0f24`, franja `#0e1430`, tarjeta `#10163a`, borde `#232c55`, texto `#eef0ff`, texto secundario `#aab1d6`, botón `#5b4bff` (texto blanco), acento `#a99cff` / `#c3baff`, apagado `#8f97c2`.
- Fuentes autoalojadas: Plus Jakarta Sans (400–800) para todo; JetBrains Mono (400, 500) solo para código. Nada de Google Fonts.
- No hay datos inventados, porcentajes de habilidad ni testimonios. El teléfono solo aparece en el CV en PDF, nunca en la web.
- Sin foto real: se usa el avatar SVG.
- WCAG 2.1 AA: contraste ≥ 4,5:1, foco visible (`outline: 3px solid #a99cff`), objetivos táctiles ≥ 44 px, cursor animado desactivado con `prefers-reduced-motion`.
- La web se ve bien desde 360 px de ancho, sin scroll horizontal.
- URL del sitio: `https://diegoballonga.vercel.app` (constante `SITIO_URL`).
- Commits en español y terminados con las líneas de atribución de la sesión.

## Review Focus

1. **LinkedIn todavía no está** (`linkedin: null`): los botones de LinkedIn no se muestran y `sameAs` no lo incluye. No puede haber un enlace roto `#linkedin`. → Prueba en Task 3 (contacto) y en Task 5 (HTML final).
2. **Móvil a 360 px**: el menú se pliega en un botón accesible, el hero y la rejilla de tarjetas pasan a una columna y no hay scroll horizontal. → Prueba E2E en Task 6.
3. **JavaScript desactivado (Google)**: el HTML servido ya contiene nombre, proyectos y experiencia. → Prueba en Task 5.
4. **Enlaces externos**: los de app/código/GitHub abren en pestaña nueva con `rel="noopener"`, y el email usa `mailto:`. → Prueba en Task 3 y Task 4.
5. **Teléfono filtrado**: el número no aparece en ningún archivo de `dist/`. → Prueba en Task 5.

---

## Estructura de archivos

```
portfolio/
  angular.json, package.json, vercel.json, playwright.config.ts
  public/  favicon.svg, og.png, robots.txt, sitemap.xml, img/zaragoza-a-paso.webp, cv/Diego-Ballonga-Padilla-CV.pdf
  scripts/ comprobar-html.mjs, generar-og.mjs, captura-zap.mjs, generar-cv.mjs, cv.html
  src/index.html            ← SEO estático + JSON-LD
  src/styles.css            ← variables, reset, fuentes, foco, utilidades (.contenedor, .boton)
  src/app/app.ts|html|css   ← compone las secciones
  src/app/app.routes.server.ts
  src/app/data/sitio.ts     ← SITIO_URL
  src/app/data/perfil.ts    ← tipos + PERFIL
  src/app/secciones/<nombre>/<nombre>.ts|html|css|spec.ts
      cabecera, hero, avatar, cifras, stack, proyectos, trayectoria, contacto
  e2e/portfolio.spec.ts
```

---

### Task 1: Proyecto Angular prerenderizado con estilos base

**Files:**
- Create: proyecto con `npx @angular/cli@22.3.0 new portfolio --directory . --ssr --style=css --skip-git --skip-install=false --defaults` (desde `/home/user/portfolio`, que ya tiene `docs/`)
- Modify: `angular.json` (añadir `"outputMode": "static"` en las opciones de `build`), `src/app/app.routes.server.ts` (`[{ path: '**', renderMode: RenderMode.Prerender }]`), `src/styles.css`, `src/index.html` (`lang="es"`)
- Create: `vercel.json`, `scripts/comprobar-html.mjs`
- Test: `scripts/comprobar-html.mjs`

**Interfaces:**
- Produces: `npm run build` → `dist/portfolio/browser/index.html`. Script `npm run check:html` = `node scripts/comprobar-html.mjs` (lee ese archivo y comprueba aserciones; cada tarea posterior le añade las suyas). Clases globales `.contenedor` (max-width 1200px, padding-inline 40px; 20px por debajo de 600px) y `.boton`, `.boton--primario`, `.boton--secundario` (min-height 52px, radio 12px).

- [ ] **Step 1:** `git init -b main`, generar el proyecto e instalar `@fontsource/plus-jakarta-sans@5.3.1 @fontsource/jetbrains-mono@5.3.1`. Si `ng new` se niega por el directorio no vacío, generarlo en una carpeta temporal y mover el contenido.
- [ ] **Step 2: Escribir el comprobador (falla)**: `scripts/comprobar-html.mjs` comprueba que `index.html` existe, que contiene `<html lang="es"` y que contiene `<app-root` con contenido renderizado (no vacío). Sale con código 1 y un mensaje claro si algo falla.
- [ ] **Step 3:** `npm run check:html` → FAIL (todavía no hay build).
- [ ] **Step 4:** Configurar `outputMode: "static"`, el prerender `**` y `lang="es"`. En `styles.css`: importar las fuentes (`@fontsource/plus-jakarta-sans/{400,500,600,700,800}.css`, `@fontsource/jetbrains-mono/{400,500}.css`), variables CSS con los colores de Global Constraints, `body` con fondo y fuente, `:focus-visible` y las clases de utilidad. `vercel.json`: `{"buildCommand":"npm run build","outputDirectory":"dist/portfolio/browser","framework":null}`.
- [ ] **Step 5:** `npm run build && npm run check:html` → PASS. `npx ng test --watch=false` → PASS (test por defecto).
- [ ] **Step 6: Commit** `chore: proyecto Angular prerenderizado con estilos base`.

### Task 2: Datos del perfil

**Files:**
- Create: `src/app/data/sitio.ts`, `src/app/data/perfil.ts`, `src/app/data/perfil.spec.ts`

**Interfaces:**
- Produces (`perfil.ts`):
```ts
export interface Enlace { texto: string; url: string; externo: boolean }
export interface Tecnologia { nombre: string; abreviatura: string; fondo: string; color: string; borde?: string }
export interface Cifra { valor: string; texto: string }          // texto con '\n' para el salto de línea
export interface GrupoStack { titulo: string; elementos: string[] }
export interface Proyecto {
  nombre: string; etiqueta: string; descripcion: string; destacado: boolean;
  enlaces: Enlace[]; nota?: string;
  imagen?: { src: string; alt: string };
  maqueta?: 'panel' | 'formulario';                              // dibujo CSS si no hay captura
}
export interface Hito { fecha: string; titulo: string; actual: boolean }
export interface Perfil {
  nombre: string; nombreCorto: string; puesto: string; ciudad: string;
  titular: string; intro: string; email: string; github: string;
  linkedin: string | null; cv: string;
  tecnologias: Tecnologia[]; cifras: Cifra[]; stack: GrupoStack[]; proyectos: Proyecto[];
  experiencia: Hito[]; otraExperiencia: string; formacion: Hito[]; busco: string;
}
export const PERFIL: Perfil;
```
- `sitio.ts`: `export const SITIO_URL = 'https://diegoballonga.vercel.app';`

- [ ] **Step 1: Test (falla)** en `perfil.spec.ts`:
  - `PERFIL.nombre === 'Diego Ballonga Padilla'`, `email === 'diegoballonga@gmail.com'`, `github === 'https://github.com/Ballong03'`, `linkedin === null`, `cv === '/cv/Diego-Ballonga-Padilla-CV.pdf'`.
  - `JSON.stringify(PERFIL)` no contiene ningún teléfono (`+34`, `tel:` o 9 cifras de móvil) ni ningún `%`.
  - Hay 3 proyectos; solo el primero (`Zaragoza a Paso`) es `destacado` y tiene los enlaces `https://zaragoza-a-paso.vercel.app` y `https://github.com/Ballong03/zaragoza-accesible`; los otros dos tienen `enlaces: []` y `nota: 'Proyecto de empresa, código privado'`.
  - `cifras.map(c => c.valor)` es `['3','2','1','6']`; hay 8 tecnologías; 3 hitos de experiencia (solo el primero `actual`) y 4 de formación.
- [ ] **Step 2:** `npx ng test --watch=false` → FAIL (módulo no existe).
- [ ] **Step 3:** Escribir `PERFIL` copiando literalmente los textos del artboard de referencia (titular `Hola, soy Diego.\nConstruyo aplicaciones web`, intro, cifras, grupos de stack, proyectos, hitos, `otraExperiencia`, `busco`). Las tecnologías, con los colores de las insignias del artboard. Imagen de Zaragoza a Paso: `{ src: '/img/zaragoza-a-paso.webp', alt: 'Mapa de Zaragoza a Paso con una ruta accesible calculada' }`. Maquetas: ERP → `'panel'`, almendro → `'formulario'`.
- [ ] **Step 4:** `npx ng test --watch=false` → PASS.
- [ ] **Step 5: Commit** `feat: datos del perfil`.

### Task 3: Cabecera, cifras y contacto

**Files:**
- Create: `src/app/secciones/{cabecera,cifras,contacto}/*` (ts, html, css, spec.ts)
- Modify: `src/app/app.ts`, `src/app/app.html`

**Interfaces:**
- Consumes: `Perfil`, `Cifra` (Task 2).
- Produces: `<app-cabecera [perfil]>`, `<app-cifras [cifras]>`, `<app-contacto [perfil]>`. Todos standalone, `ChangeDetectionStrategy.OnPush`, `input.required<…>()`. `App` expone `protected readonly perfil = PERFIL` y pinta las secciones en el orden de la spec dentro de `<main>`; `<app-cabecera>` va fuera de `<main>`.

- [ ] **Step 1: Tests (fallan)**
  - Cabecera: enlaces `#inicio`, `#stack`, `#proyectos`, `#experiencia` y botón «Contrátame» → `#contacto`. El botón de menú tiene `aria-expanded="false"` y `aria-controls`; al pulsarlo pasa a `"true"`, y pulsar un enlace del menú lo vuelve a cerrar.
  - Cifras: 4 elementos `li`, y el primero contiene «3» y «prácticas en».
  - Contacto: `h2` con texto exacto «¿Trabajamos juntos?»; enlace `mailto:diegoballonga@gmail.com`; GitHub con `target="_blank"` y `rel` que contiene `noopener`; **con `linkedin: null` no existe ningún enlace con texto «LinkedIn»**, y con `linkedin: 'https://linkedin.com/in/x'` sí existe y apunta ahí; pie «© 2026 Diego Ballonga Padilla. Hecho con Angular.».
- [ ] **Step 2:** `npx ng test --watch=false` → FAIL.
- [ ] **Step 3:** Implementar los tres componentes con el aspecto del artboard. El menú móvil usa un `signal<boolean>` y se muestra por debajo de 820px. Las cifras se pintan como `<ul>` en rejilla de 4 columnas (2 por debajo de 820px). El año del pie es fijo («2026»), no `new Date()`, para que el prerender sea estable.
- [ ] **Step 4:** `npx ng test --watch=false` → PASS; `npm run build` → OK.
- [ ] **Step 5: Commit** `feat: cabecera, cifras y contacto`.

### Task 4: Hero con avatar, tecnologías, proyectos y trayectoria

**Files:**
- Create: `src/app/secciones/{hero,avatar,stack,proyectos,trayectoria}/*`
- Modify: `src/app/app.html`

**Interfaces:**
- Consumes: `Perfil`, `Tecnologia`, `GrupoStack`, `Proyecto`, `Hito` (Task 2).
- Produces: `<app-hero [perfil]>` (que usa `<app-avatar>` sin inputs), `<app-stack [grupos]>`, `<app-proyectos [proyectos]>`, `<app-trayectoria [experiencia] [formacion] [otraExperiencia]>`.

- [ ] **Step 1: Tests (fallan)**
  - Hero: hay exactamente un `h1` en el componente y su texto contiene «Hola, soy Diego.» y «Construyo aplicaciones web»; el cursor `_` tiene `aria-hidden="true"`; 8 insignias de tecnología, cada una con `title` igual a su nombre; «Descargar CV» apunta a `perfil.cv` con atributo `download`; «Ver mis proyectos» → `#proyectos`.
  - Avatar: el `svg` tiene `role="img"` y `aria-label="Ilustración de Diego Ballonga"`.
  - Stack: 3 tarjetas con `h3` «Front-end», «Back-end», «Datos y más».
  - Proyectos: 3 `article`; el destacado tiene la clase `proyecto--destacado`, un `img` con `alt` y `loading="lazy"`, y dos enlaces externos (`target="_blank"`, `rel` con `noopener`); los otros dos no tienen enlaces y muestran la nota.
  - Trayectoria: dos `ol`, con 3 y 4 `li`; exactamente un `li` con la clase `hito--actual` en cada lista.
- [ ] **Step 2:** `npx ng test --watch=false` → FAIL.
- [ ] **Step 3:** Implementar con el aspecto del artboard. Avatar: copiar el SVG del artboard (círculo `#5b4bff` detrás) y la tarjeta flotante `diego.ts`. Las maquetas `panel` y `formulario` se dibujan con `div` y `aria-hidden="true"`, como en el artboard. Rejillas de 3 columnas → 1 por debajo de 900px; trayectoria de 2 → 1. El cursor parpadea con la animación `parpadeo` (1,1 s, `steps(1)`), desactivada con `prefers-reduced-motion`.
- [ ] **Step 4:** `npx ng test --watch=false` → PASS; `npm run build` → OK.
- [ ] **Step 5:** Comparar visualmente con el artboard: captura de Playwright de `dist` a 1280 px y a 390 px, revisada a ojo. Ajustar lo que se desvíe.
- [ ] **Step 6: Commit** `feat: hero, avatar, tecnologías, proyectos y trayectoria`.

### Task 5: SEO, imágenes y CV

**Files:**
- Modify: `src/index.html`, `scripts/comprobar-html.mjs`
- Create: `public/favicon.svg` (`</>` en `#a99cff` sobre `#0a0f24`), `public/robots.txt`, `public/sitemap.xml`, `scripts/generar-og.mjs` → `public/og.png`, `scripts/captura-zap.mjs` → `public/img/zaragoza-a-paso.webp`, `scripts/cv.html` + `scripts/generar-cv.mjs` → `public/cv/Diego-Ballonga-Padilla-CV.pdf`
- Delete: `public/favicon.ico` (el generado)

**Interfaces:**
- Consumes: `SITIO_URL` (para los textos fijos de `index.html`, `robots.txt` y `sitemap.xml`; se escriben literalmente).

- [ ] **Step 1: Ampliar el comprobador (falla)**. `dist/portfolio/browser/index.html` contiene:
  - `<title>Diego Ballonga Padilla · Desarrollador web full-stack en Zaragoza</title>`;
  - `<meta name="description"` (120–160 caracteres) y `<link rel="canonical" href="https://diegoballonga.vercel.app/">`;
  - `og:title`, `og:description`, `og:image` = `https://diegoballonga.vercel.app/og.png`, `og:locale` = `es_ES`, `twitter:card` = `summary_large_image`;
  - un `<script type="application/ld+json">` que parsea como JSON con `@type: "Person"`, `name: "Diego Ballonga Padilla"`, `jobTitle`, `address.addressLocality: "Zaragoza"`, `sameAs` que incluye `https://github.com/Ballong03` y no incluye `null`;
  - los textos «Zaragoza a Paso», «Scann Digital» y «¿Trabajamos juntos?»;
  - exactamente un `<h1`; ningún `href="#linkedin"`.
  
  Además: `robots.txt` y `sitemap.xml` existen en `dist`, y **ningún archivo de `dist/portfolio/browser` salvo el PDF contiene un teléfono** (`+34` o `tel:`).
- [ ] **Step 2:** `npm run build && npm run check:html` → FAIL.
- [ ] **Step 3:** Escribir las etiquetas en `index.html`, el favicon, `robots.txt` (`Allow: /` + `Sitemap:`) y `sitemap.xml`.
- [ ] **Step 4: Imágenes.**
  - `captura-zap.mjs`: abre `https://zaragoza-a-paso.vercel.app` a 1440×900, pulsa «Ver el mapa mientras tanto» si aparece la pantalla de carga, espera a que se vea el mapa y guarda una captura WebP (calidad 80) mediante `sharp` (devDependency). Si no se puede generar, se pide la captura a Diego.
  - `generar-og.mjs`: renderiza un HTML de 1200×630 con el avatar, el nombre y el puesto en los colores del sitio, y lo guarda como `og.png`.
- [ ] **Step 5: CV.** `cv.html` es un A4 de una página con los mismos datos que `PERFIL` **más el teléfono** (leído de la variable `CV_TELEFONO`, para que no quede en el código público), en blanco y negro con acento `#5b4bff`. `generar-cv.mjs` lo convierte a PDF con `page.pdf({ format: 'A4' })`. Si Diego aporta su propio CV, se reemplaza el archivo.
- [ ] **Step 6:** `npm run build && npm run check:html` → PASS. Abrir el PDF y la `og.png` y revisarlos a ojo.
- [ ] **Step 7: Commit** `feat: SEO, imágenes y CV`.

### Task 6: Pruebas E2E, accesibilidad y rendimiento

**Files:**
- Create: `playwright.config.ts` (`webServer`: `npx http-server dist/portfolio/browser -p 4300 -s`; `use.baseURL`), `e2e/portfolio.spec.ts`
- Modify: `package.json` (devDependencies `@playwright/test@1.63.0`, `@axe-core/playwright`, `http-server`; script `"e2e": "playwright test --trace off"`)

- [ ] **Step 1: Tests**
  - Escritorio (1280×800): cada enlace del menú lleva a su sección (la sección queda en el viewport); «Descargar CV» devuelve el PDF con HTTP 200; `og.png`, `favicon.svg` y la captura responden 200.
  - Móvil (360×740): `document.documentElement.scrollWidth <= 360`; el menú se abre con el botón, se navega a «Proyectos» y el menú se cierra.
  - Teclado: con Tab desde el principio, el primer elemento enfocado es el logo y el foco es visible (`outline-style` distinto de `none`).
  - Accesibilidad: `new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()` → 0 violaciones, en escritorio y en móvil.
  - Movimiento reducido: con `reducedMotion: 'reduce'`, el `animation-name` del cursor es `none`.
  - Sin JavaScript (`javaScriptEnabled: false`): se ve «Zaragoza a Paso».
- [ ] **Step 2:** `npm run build && npm run e2e` → arreglar lo que falle hasta que todo pase.
- [ ] **Step 3: Lighthouse.** Ejecutar `npx lighthouse http://localhost:4300 --chrome-flags="--headless --no-sandbox" --chrome-path=/opt/pw-browsers/chromium` (o la ruta del Chromium preinstalado) en modo escritorio y móvil. El objetivo es ≥ 95 en las cuatro categorías; corregir lo que baje de ahí.
- [ ] **Step 4: Commit** `test: E2E, accesibilidad y rendimiento`.

### Task 7: README y publicación

**Files:**
- Create: `README.md`: qué es, cómo arrancarlo (`npm start`), cómo actualizar el contenido (editar `src/app/data/perfil.ts`), cómo regenerar el CV y las imágenes, cómo publicar en Vercel y cómo dar de alta la web en Google Search Console.

- [ ] **Step 1:** Escribir el README. Ejecutar `npm run build && npx ng test --watch=false && npm run check:html && npm run e2e` → todo PASS.
- [ ] **Step 2: Commit** `docs: README`.
- [ ] **Step 3: Subir a GitHub** cuando Diego haya creado `Ballong03/portfolio`: `add_repo` con `access: "push"`, `git remote add origin` y `git push -u origin main`. Si no se puede, dejar el proyecto comprimido para que Diego lo suba.
- [ ] **Step 4: Guiar a Diego** paso a paso:
  - importar el repositorio en Vercel con el nombre de proyecto `diegoballonga`;
  - comprobar la URL publicada (si `diegoballonga` está cogido, actualizar `SITIO_URL`, `index.html`, `robots.txt` y `sitemap.xml` y volver a publicar);
  - dar de alta la web en Google Search Console y enviar `sitemap.xml`.
