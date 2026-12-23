# Ondra live — sitio web

Sitio de Ondra live: WiFi, redes y CCTV para shows y eventos en Argentina.

Es un sitio 100 % estático hecho con [Astro](https://astro.build) y TypeScript, pensado para un hosting cPanel con Apache, sin Node en el servidor.

## Requisitos

- Node `24.18.0` (ver `.nvmrc`). Con nvm: `nvm use`.
- npm 11 o superior.

## Uso

```sh
npm ci            # instala las dependencias exactas del lockfile
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run check     # chequeo de tipos
npm run build     # genera el sitio estático en dist/
npm run preview   # sirve dist/ en local
```

## Estructura

```text
src/
  data/       textos, datos y configuración del sitio (site.ts tiene el dominio)
  pages/      una página por ruta
```

A medida que avancen las etapas se suman `components/`, `layouts/`, `styles/`, `scripts/` y `assets/`.

## Dominio e indexación

El dominio final todavía no está definido. Vive en una sola variable, `SITE_URL`, en `src/data/site.ts`. Mientras `INDEXABLE` valga `false`, todas las páginas salen con `noindex`.

## Publicación

`npm run build` genera `dist/`. Su contenido se sube a la carpeta pública del hosting. Por ahora no hay deploy configurado.

## Integración continua

GitHub Actions corre el chequeo de tipos y el build en cada PR (`.github/workflows/ci.yml`).
