# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Descripción

Sitio personal (https://sotlucas.github.io, dominio en `CNAME`) construido con SvelteKit 2 + Svelte 4, TypeScript y Tailwind CSS 3. Se genera como sitio estático con `@sveltejs/adapter-static` y `export const prerender = true` en `src/routes/+layout.ts`.

## Comandos

- `npm run dev` — servidor de desarrollo (Vite)
- `npm run build` — build estático a `build/`
- `npm run preview` — previsualizar el build
- `npm run check` — `svelte-check` con TypeScript
- `npm run lint` — `prettier --check . && eslint .`
- `npm run format` — `prettier --write .`

No hay tests configurados.

## Arquitectura

- Es una sola página: `src/routes/+page.svelte` solo renderiza `src/components/Main.svelte`. El layout (`+layout.svelte`) envuelve todo con `Header`/`Footer` e inyecta los scripts de Google Analytics y AdSense.
- Los componentes viven en `src/components/` (no en `src/lib/`).
- `Main.svelte` contiene la intro, la lista de proyectos **hardcodeada** (array `projects`), la lista de tags derivada de ella y el filtro por tag (`selectedTag`, `filteredProjects`). Los proyectos se ordenan por `date` descendente. Para agregar un proyecto: añadir un objeto al array y la imagen en `static/images/`. El campo `description` es HTML (se renderiza con `<br>`).
- `Project.svelte` renderiza cada tarjeta de proyecto.

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) construye en cada push a `main` con `BASE_PATH=/<nombre-repo>` y publica `build/` en GitHub Pages. En `svelte.config.js`, `paths.base` es `''` en dev y `BASE_PATH` en build; tenerlo en cuenta al referenciar rutas de assets.

## Estilo

Prettier con plugin de Svelte (tabs; ver `.prettierrc`). El texto del sitio está en inglés.
