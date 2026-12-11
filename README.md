# Portfolio · Diego Ballonga Padilla

Portfolio personal de Diego Ballonga, desarrollador web full-stack en Zaragoza.

**En producción:** https://diegoballonga.vercel.app

Está hecho con **Angular 22** y prerenderizado a HTML estático, de modo que Google lee todo el contenido sin ejecutar JavaScript. Se publica en **Vercel**.

## Arrancarlo en local

```bash
npm install
npm start          # http://localhost:4200
```

## Actualizar el contenido

Todo el texto de la web está en un único archivo: **`src/app/data/perfil.ts`**.
Para añadir un trabajo, un proyecto o una tecnología, edita ese archivo y no toques los componentes.

- **LinkedIn:** la URL está en `linkedin` y en `sameAs` de `src/index.html`; si cambia, actualiza las dos (con `null` el botón desaparece).
- **Proyectos:** cada proyecto puede llevar una captura (`imagen`) o, si es privado, un dibujo (`maqueta: 'panel' | 'formulario'`).

## Imágenes y CV

| Archivo | Cómo se genera |
|---|---|
| `public/cv/Diego-Ballonga-Padilla-CV.pdf` | `CV_TELEFONO="+34 …" node scripts/generar-cv.mjs` (usa los datos de `perfil.ts`; el teléfono solo va en el PDF) |
| `public/og.png` | `node scripts/generar-og.mjs` (vista previa al compartir el enlace) |
| `public/img/zaragoza-a-paso.webp` | Captura real: `node scripts/captura-zap.mjs`. Portada provisional: `node scripts/portada-zap.mjs`. También puedes poner tu propia captura (1440×900, WebP). |

Si tienes tu propio CV, sustituye el PDF manteniendo el mismo nombre.

## Pruebas

```bash
npm run build && npm run check:html   # HTML final: SEO, contenido sin JS, sin teléfonos
npx ng test --watch=false             # pruebas unitarias
npm run e2e                           # navegador: navegación, móvil, teclado y accesibilidad (axe)
```

## Publicar

Cada `git push` a `main` se publica solo en Vercel.

**Primera vez:**

1. En [vercel.com](https://vercel.com), entra con tu cuenta de GitHub → **Add New… → Project** → importa `Ballong03/portfolio`.
2. Nombre del proyecto: **`diegoballonga`**. La configuración ya está en `vercel.json`, así que basta con pulsar **Deploy**.
3. Si `diegoballonga.vercel.app` estuviera ocupado, cambia la URL en `src/app/data/sitio.ts`, `src/index.html`, `public/robots.txt`, `public/sitemap.xml` y `scripts/comprobar-html.mjs`.

## Que salga en Google

1. Entra en [Google Search Console](https://search.google.com/search-console) → **Añadir propiedad** → **Prefijo de la URL** → `https://diegoballonga.vercel.app/`.
2. Verifica la propiedad con la opción **Etiqueta HTML**: añade la `<meta name="google-site-verification" …>` que te den en `src/index.html`, haz push y pulsa **Verificar**.
3. En **Sitemaps**, envía `sitemap.xml`.
4. En **Inspección de URLs**, pega la dirección y pulsa **Solicitar indexación**.

Google tarda entre unos días y un par de semanas en mostrarla. Ayuda mucho enlazar el portfolio desde tu LinkedIn y tu perfil de GitHub.
