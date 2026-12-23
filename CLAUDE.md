# CLAUDE.md — Ondra live web

Sitio de producción de Ondra live (WiFi, redes y CCTV para eventos, Argentina), construido a partir de la maqueta de Claude Design ubicada en `../Ondra-Test`.

## Maqueta de referencia

- La maqueta es `../Ondra-Test/Ondra.dc.html`. Es de solo lectura: no se modifica.
- Para verla, servir `../Ondra-Test` con `python3 -m http.server` y abrir `Ondra.dc.html`.
- No se copian `support.js`, `_ds_bundle.js` ni `_runtime/`: todo se reescribe como código normal.
- Si los tokens de `_ds/*/styles.css` difieren de los de `Ondra.dc.html`, vale lo que se ve renderizado en `Ondra.dc.html`. No se sigue la guía visual de `_ds/*/readme.md`, que describe un tema oscuro.
- `uploads/` es material de trabajo y no se copia. Solo se usan los archivos de `assets/` que la maqueta referencia.

## Stack

- Astro con TypeScript y salida 100 % estática. El destino es un hosting cPanel con Apache, sin Node en el servidor.
- CSS propio con variables, sin Tailwind ni librerías de componentes.
- JavaScript mínimo, sin React ni Vue. El contenido tiene que verse aunque falle JavaScript.
- Textos y datos en `src/data/`, separados de los componentes.
- npm, con `package-lock.json` versionado. Node fijado en `.nvmrc` y `engines`.

## Contenido

- No se cambian ni se inventan textos, cifras, clientes ni casos. Si algo parece un error, se anota en el PR.
- Páginas: `/` (WiFi), `/cctv/` y `/otros-servicios/`. "Pedir cotización" en `/otros-servicios/` lleva a `/#contacto`.
- Mail de contacto: `info@ondra.live`.
- Lo que la maqueta define pero no muestra (por ejemplo `numeros`, `dato` y `label` de los casos, `span` de las especificaciones o la variante de botones "sobrio") no se porta.

## Requisitos

- Fidelidad visual con la maqueta en 1440, 1024, 768 y 390 px, incluidos hovers, carrusel de afiches y animaciones al hacer scroll. Respetar `prefers-reduced-motion`.
- SEO: title y description por página, un solo h1, canonical, Open Graph, sitemap y robots.txt. El dominio vive solo en `SITE_URL` (`src/data/site.ts`). Mientras `INDEXABLE` sea `false`, el sitio va con noindex.
- Accesibilidad: HTML semántico, navegación por teclado, foco visible, alt y contraste AA.
- Imágenes optimizadas y con dimensiones definidas. Fuentes alojadas en el proyecto. De Phosphor, solo los íconos usados, como SVG, conservando su licencia.

## Formulario de contacto

- Es SOLO un placeholder, en el componente aislado `ContactForm`.
- No se conecta a nada: sin fetch, PHP, reCAPTCHA ni servicios externos.
- Al enviar, se evita el envío real y se muestra: "El formulario todavía no está disponible. Escribinos a info@ondra.live o por WhatsApp.", con los enlaces.
- El botón de envío queda deshabilitado hasta que carga el JavaScript, para que los datos nunca terminen en la URL.
- El componente lleva un TODO que apunta al issue "Conectar formulario de contacto".

## Forma de trabajo

- El único commit directo a `main` fue el inicial. Todo lo demás va en ramas y PRs.
- Un PR por etapa, chico y revisable. Commits convencionales, sin atribución de IA.
- Descripción de PR en español: qué cambia, cómo probarlo, capturas o diferencias con la maqueta, y dudas.
- Antes de abrir cada PR: `npm run check` y `npm run build` sin errores, y comparación visual con la maqueta en un navegador. Si no se puede comparar, se dice en el PR.
- No se mergea: se abre el PR y se espera a que el responsable lo mergee.
- Sin force push, sin secretos, sin configurar deploy y sin tocar ningún servidor.

## Etapas

1. Base: Astro, estructura, este archivo, README y GitHub Actions con chequeo de tipos y build en cada PR.
2. Tokens, fuentes, íconos, layout, header y footer.
3. Página WiFi, sin FAQ ni contacto.
4. FAQ, clientes y contacto con el formulario placeholder.
5. Página CCTV.
6. Página Otros servicios.
7. Animaciones, SEO, accesibilidad, rendimiento y página 404.

## Comandos

- `npm ci`: instala las dependencias exactas del lockfile.
- `npm run dev`: servidor de desarrollo.
- `npm run check`: chequeo de tipos (`astro check`).
- `npm run build`: genera el sitio estático en `dist/`.
- `npm run preview`: sirve `dist/` en local.
