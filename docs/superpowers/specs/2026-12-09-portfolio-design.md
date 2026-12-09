# Portfolio de Diego Ballonga — Diseño

Fecha: 2026-12-09 · Estado: pendiente de aprobación

## Intención

Diego Ballonga Padilla es desarrollador web en Zaragoza: CFGS DAM terminado, Máster en Desarrollo Web Avanzado en curso y prácticas full-stack en Scann Digital. Quiere un portfolio **público** que encuentren en Google las empresas y recruiters que buscan perfiles de desarrollo web. El objetivo es que quien entre entienda en segundos quién es y qué sabe hacer, vea su trabajo y pueda contactarle o descargar su CV.

La propia web también sirve de muestra técnica: un recruiter técnico puede mirar el código.

## Objetivos

- Que aparezca en Google al buscar «Diego Ballonga» (y, con el tiempo, «desarrollador web Zaragoza»).
- Presentar el perfil (full-stack; busca puesto de back, front o full-stack), los proyectos, la experiencia y la formación.
- Facilitar el contacto: email como acción principal, además de LinkedIn, GitHub y el CV en PDF.
- Que el código sea un ejemplo limpio del stack de Diego (Angular + TypeScript), fácil de mantener por él mismo.

## Fuera de alcance

- Blog, panel de administración o CMS: el contenido vive en el código.
- Formulario de contacto con backend (el email basta).
- Multi-idioma. Solo español en esta versión.
- Dominio propio: por ahora `*.vercel.app`; se podrá añadir más tarde sin tocar el código.

## Lo que no puede pasar (anti-objetivos)

- **Datos inventados**: nada de cifras de relleno («50+ proyectos»), porcentajes de habilidad ni testimonios falsos.
- **Teléfono visible en la web**: solo irá en el CV descargable, para evitar el spam.
- **Foto real de Diego**: se usa una ilustración (avatar) basada en sus fotos.
- **Contenido invisible para Google**: la web no puede depender de JavaScript para mostrar el contenido.

## Restricciones

- **Stack**: Angular (la versión estable más reciente; su app usa Angular 22) con prerenderizado estático (SSG con `@angular/ssr`), de modo que cada página sale como HTML completo.
- **Hosting**: Vercel, plan gratuito, con dirección `diegoballonga.vercel.app` (o la más parecida que esté libre).
- **Código**: repositorio público en la cuenta de GitHub `Ballong03`.
- **Accesibilidad**: WCAG 2.1 AA, igual que Zaragoza a Paso (contraste ≥ 4,5:1, foco visible, objetivos táctiles ≥ 44 px, `prefers-reduced-motion`).
- **Móvil**: se ve bien desde 360 px de ancho.

## Enfoques considerados

| Enfoque | A favor | En contra |
|---|---|---|
| **A. Angular + prerenderizado en Vercel** (elegido) | Usa el stack de Diego, que podrá defenderlo en una entrevista. El HTML prerenderizado es perfecto para Google. Diego ya usa Vercel. | Algo más complejo que HTML puro. |
| B. HTML/CSS/JS sin framework | Lo más ligero y simple. | No demuestra el manejo de frameworks que piden las ofertas. |
| Otros (Astro, Next…) | Muy buenos para SEO. | Diego no los conoce y no podría defenderlos. Descartados. |

Diego eligió **A**.

## Diseño visual (aprobado)

Referencia: artboard **«Final v2 · Estilo moderno»** del lienzo de propuestas
(https://claude.ai/artifact/FYxPBNYKG61Gj4UhczuVsg#artboard-Moderno), inspirado en una referencia que aportó Diego. Diego lo aprobó tal cual.

- **Colores**: fondo `#0a0f24`, franja alterna `#0e1430`, tarjetas `#10163a`, bordes `#232c55`, texto `#eef0ff`, texto secundario `#aab1d6`. Violeta `#5b4bff` en botones (texto blanco) y `#a99cff`/`#c3baff` para acentos sobre fondo oscuro.
- **Tipografía**: Plus Jakarta Sans para todo el texto y JetBrains Mono solo para el código. Fuentes autoalojadas, no cargadas de Google Fonts, por rendimiento y privacidad.
- **Movimiento**: solo el cursor `_` parpadeando en el titular; se desactiva con `prefers-reduced-motion`.

### Estructura de la página (una sola página con anclas)

1. **Cabecera**: logo `</> Diego Ballonga`, enlaces (Inicio, Tecnologías, Proyectos, Experiencia) y botón «Contrátame». En móvil, menú desplegable.
2. **Hero**: etiqueta «Desarrollador web full-stack · Zaragoza»; titular «Hola, soy Diego. Construyo aplicaciones web_»; texto breve sobre su paso de los autómatas a la web; botones «Ver mis proyectos» y «Descargar CV»; fila de iconos de tecnologías; avatar sobre un círculo violeta con la tarjeta de código `diego.ts`.
3. **Franja de cifras reales**: 3 prácticas en empresas · 2 grados superiores · 1 app propia en producción · 6 años formándose en tecnología.
4. **Con qué trabajo**: tres tarjetas (Front-end, Back-end, Datos y más), sin porcentajes.
5. **Proyectos**: tres tarjetas.
   - Zaragoza a Paso (destacada): captura, descripción, «Abrir la app» y «Ver el código».
   - ERP y landing page (Scann Digital, en desarrollo): sin enlaces, marcada «Proyecto de empresa, código privado». Diego ha autorizado mencionarlo.
   - Investigación del almendro (Software Grupo Valero, JSF): igual que la anterior.
6. **Experiencia y formación**: dos líneas de tiempo. Hostelería y monitor de tiempo libre aparecen en una frase breve.
7. **Contacto**: «¿Trabajamos juntos?» en grande; botón de email `diegoballonga@gmail.com`; botones de LinkedIn y GitHub; pie con «© 2026 Diego Ballonga Padilla. Hecho con Angular.»

## Contenido

El contenido (textos, experiencia, formación, proyectos y tecnologías) vive en **un único archivo de datos tipado** (`src/app/data/perfil.ts`), separado de los componentes. Para actualizar el portfolio, Diego solo tiene que editar ese archivo.

Fuente de los datos: el documento `INFO_MIA.docx` de Diego y esta conversación (README de Zaragoza a Paso para la ficha del proyecto).

## SEO (para que lo encuentre Google)

- `<title>`: «Diego Ballonga Padilla · Desarrollador web full-stack en Zaragoza». Meta descripción con su perfil.
- Datos estructurados JSON-LD de tipo `Person` (nombre, puesto, ciudad, `sameAs` con GitHub y LinkedIn).
- Open Graph y Twitter Card con una imagen de previsualización (1200×630) generada a partir del hero, para que el enlace se vea bien al compartirlo en LinkedIn o WhatsApp.
- `robots.txt`, `sitemap.xml` y URL canónica.
- HTML semántico (un solo `h1`, secciones con `h2`), `lang="es"`.
- Rendimiento: imágenes optimizadas y fuentes autoalojadas; objetivo Lighthouse ≥ 95 en las cuatro categorías.
- **Paso manual de Diego** tras publicar: dar de alta la web en Google Search Console y enviar el sitemap (se le guiará).

## Recursos

- **Avatar**: ilustración SVG propia basada en sus fotos (pelo castaño claro peinado hacia arriba, gafas de montura fina, barba corta, pendientes y chaqueta de cuero marrón). Parte del boceto actual, a refinar con Diego. Las fotos no se publican.
- **Captura de Zaragoza a Paso**: la toma el builder de la web en producción (o la aporta Diego).
- **CV en PDF**: lo aporta Diego (con teléfono). Si no lo tiene, se genera uno a partir de estos mismos datos.
- **Favicon**: el `</>` en violeta.

## Publicación

1. Diego crea un repositorio **público vacío** en GitHub (p. ej. `Ballong03/portfolio`) y da acceso a esta sesión para subir el código.
2. Diego importa el repositorio en Vercel (un clic; detecta Angular). Cada `push` a `main` se publica solo.
3. Diego da de alta la URL en Google Search Console.

## Pruebas

- Unitarias: los componentes pintan los datos de `perfil.ts`.
- E2E con Playwright: navegación por anclas, enlaces correctos y menú móvil.
- Accesibilidad con axe en la página completa y recorrido con teclado.
- Comprobación de que el HTML prerenderizado contiene el contenido (sin JavaScript) y las etiquetas SEO.

## Decisiones del builder (no del usuario)

- Organización de componentes, estilos (CSS propio con variables, sin Bootstrap) y estructura de carpetas.
- El texto alternativo exacto, los iconos de las tecnologías (insignias propias en lugar de logotipos de marcas) y el diseño del menú móvil.
- Pequeños ajustes de espaciado para que todo funcione en móvil.
