# lpzcode-web

Portfolio editorial en SvelteKit con animaciones GSAP + Lenis, dark/light toggle, bilingüe ES/EN. Desplegado como sitio estático en un VPS con Dokploy detrás de Nginx.

## Stack

- **SvelteKit 2** + Svelte 5 (runes) + TypeScript
- **GSAP** + **ScrollTrigger** + **Lenis** (scroll suave)
- **CSS nativo** con variables y `@scope` opcional (sin Tailwind)
- **adapter-static** → build estático
- **Nginx** en Docker → servido por Dokploy
- Fuentes self-hosted vía `@fontsource-variable/*` (Fraunces, Inter, JetBrains Mono)

## Estructura

```
src/
├── lib/
│   ├── components/   Hero, Projects, About, Skills, Contact, Nav, Footer, Marquee, ThemeToggle, LangToggle
│   ├── data/         portfolio.ts (TODO el contenido editable)
│   ├── i18n/         es.ts, en.ts, store con t() y toggle
│   ├── stores/       theme, lenis
│   └── utils/        motion helpers (GSAP, splitText)
├── routes/
│   ├── +layout.svelte   → Nav + contenido + Footer, init de Lenis
│   ├── +layout.ts       → prerender = true
│   └── +page.svelte     → todas las secciones (single-page)
├── app.css              → tokens, reset, fuentes
└── app.html
```

## Desarrollo

```bash
npm install
npm run dev -- --open
```

## Build local

```bash
npm run build       # genera /build con el sitio estático
npm run preview     # lo sirve en localhost:4173
```

## Docker (lo que usa Dokploy)

```bash
docker build -t lpzcode-web .
docker run --rm -p 8080:80 lpzcode-web
# http://localhost:8080
```

En Dokploy: crear servicio desde este repo, tipo Docker, puerto 80, sin env vars.

## Cómo editar contenido

Toda la info personal vive en **`src/lib/data/portfolio.ts`**. Ahí están el proyecto destacado (`featured`), los actuales (`projects`) y los anteriores (`archive`), con sus textos en los dos idiomas. Las capturas del destacado están en `src/lib/assets/quesillo`.

Las traducciones de strings UI están en **`src/lib/i18n/es.ts`** y **`en.ts`**.

## Temas

Dark por defecto. Toggle en el nav persiste en `localStorage`. La transición usa la View Transitions API (con fallback a cambio directo).

## Animaciones

Cada componente tiene su propio `onMount` con `gsap.context` que se cleanup automáticamente. Respeta `prefers-reduced-motion: reduce` (desactiva todo).

- **Hero**: split-text reveal char-by-char al cargar
- **Sections**: fade-up + clip-path con ScrollTrigger
- **Skills**: una banda infinita en CSS; se detiene con `prefers-reduced-motion`
- **Projects**: cada bloque aparece al llegar a él
- **Theme toggle**: view-transition circular

## Accesibilidad

- `prefers-reduced-motion` respetado
- Foco visible, skip-link
- Contraste WCAG AA en dark/light
- HTML semántico (`<main>`, `<section>`, `<nav>`, `<header>`, `<footer>`)