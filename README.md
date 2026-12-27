<div align="center">

<img src="static/assets/favicon.svg" width="96" alt="">

# macieira.cc

**Personal portfolio, engineering case studies, and technical notes for Rodrigo Macieira.**

*Macieira* is Portuguese for **apple tree**, and my surname. The hero pairs direct engineering work with a draggable **8-bit / 16-bit Bayer-dithered 3D Apple** rendered on a zero-dependency raw WebGL target, alongside case studies, engineering notes, and a 1-page printable CV.

[**↗ Visit the site**](https://macieira.cc) · [@MacieiraPT](https://github.com/MacieiraPT)

<br>

![macieira.cc](static/assets/og.png)

<br>

![SvelteKit](https://img.shields.io/badge/SvelteKit-Svelte_5_·_TS-ff3e00?style=for-the-badge&labelColor=08080a)
![Cloudflare Workers](https://img.shields.io/badge/edge-Cloudflare_Workers-f38020?style=for-the-badge&labelColor=08080a)
![WebGL](https://img.shields.io/badge/WebGL-Zero--Dep_Bayer_GLSL-cdfb45?style=for-the-badge&labelColor=08080a)
![Made in Portugal](https://img.shields.io/badge/made_in-Portugal-006600?style=for-the-badge&labelColor=08080a)

</div>

---

## Architecture Overview

- **Framework:** [SvelteKit 3](https://svelte.dev/docs/kit) (Svelte 5 runes + TypeScript `strict: true`), **zero runtime dependencies**, built with `@sveltejs/adapter-cloudflare` for Cloudflare Workers Static Assets (`wrangler.jsonc`).
- **Prerendered Bilingual Routing (EN / PT-PT):** All 18 pages prerender as static HTML across `/` (EN) and `/pt` (PT-PT) via SvelteKit's `[[lang=lang]]` route tree, with localized `<html lang>`, self-referencing canonicals, reciprocal `hreflang`, auto-generated [`/sitemap.xml`](src/routes/sitemap.xml/+server.ts), and zero-JS `EN`/`PT` navigation.
- **Zero-Dependency Raw WebGL Apple:** Dynamically loaded pure WebGL renderer (~5 kB gz, no Three.js) in [retroAppleShader.ts](src/lib/webgl/retroAppleShader.ts) and [RetroAppleCanvas.svelte](src/lib/components/RetroAppleCanvas.svelte) rendering faceted fruit, Catmull-Rom bark stem, and folded leaf geometry into a `NEAREST`-filtered offscreen FBO with 4×4 Bayer ordered dithering, dark/light palette sync, and a 1px silhouette outline pass.
- **Zero Render-Blocking Scripts & Strict Hash-Mode CSP:** System-aware dark/light theming runs via native CSS `prefers-color-scheme` with an optional client override; SvelteKit `csp: { mode: 'auto' }` emits per-page script SHA-256 hashes alongside edge framing headers in [`_headers`](_headers).

## Routes & Content

| Route (EN / PT-PT) | Purpose |
| --- | --- |
| `/` · `/pt` | Hero with interactive Bayer WebGL apple, **Selected Work**, **Writing**, flat **Background & Stack** (*Programador de Informática*, EQF Level 4), and **Contact**. |
| `/work` · `/pt/work` | Selected Work index (`EmuHub`, `SGEEP.Web`, `FinSight`). |
| `/work/[slug]` · `/pt/work/[slug]` | Case studies detailing problem framing, constraints, architecture decisions, trade-offs considered, code excerpts, and outcomes from [`projects.ts`](src/lib/data/projects.ts). |
| `/writing` · `/pt/writing` | Engineering notes index. |
| `/writing/[slug]` · `/pt/writing/[slug]` | Technical write-ups with real code excerpts from [`writing.ts`](src/lib/data/writing.ts). |
| `/cv` · `/pt/cv` | Bilingual 1-page A4 print-to-PDF CV sheet with clean print typography. |
| `/sitemap.xml` | Prerendered bilingual XML sitemap generated from [`projects.ts`](src/lib/data/projects.ts) and [`writing.ts`](src/lib/data/writing.ts). |

## Development

```bash
npm install
npm run dev          # Vite dev server on http://localhost:4321
npm run check        # Fast svelte-kit sync + svelte-check
npm run check:all    # Wrangler types check + svelte-kit sync + svelte-check
npm test             # Unit tests (node:test)
npm run build        # Production SSR + client + prerender + Cloudflare Worker build
npm run preview      # Local Cloudflare Worker runtime via wrangler dev
npm run deploy       # Tests + check:all, then wrangler deploy
npm run og           # Regenerate static/assets/og.png & touch/PWA icons via Chromium
```

## Graceful Degradation & Accessibility

- **Zero JS:** Prerendered EN & PT HTML keeps every page, the `EN`/`PT` switcher, native `<details>` mobile menu, inline pixel-art SVG apple, case studies, writing notes, and contact links completely usable.
- **No WebGL / Context Loss:** `RetroAppleCanvas.svelte` probes WebGL directly on `<canvas>` before importing the raw WebGL module, handles `webglcontextlost`/`webglcontextrestored`, and keeps the crisp pixel-art SVG fallback visible when WebGL is unavailable.
- **`prefers-reduced-motion`:** Idle rotation and clip-space vertex snapping disable automatically while pointer drag stays responsive.
- **WCAG AA Contrast:** Both Dark (`Acid Orchard`) and Light (`Paper`) ramps clear `>= 5.0:1` contrast, with zero unprefixed character-key shortcuts (WCAG 2.1.4).

## Credits

- Typefaces: [Archivo](https://fonts.google.com/specimen/Archivo) & [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (OFL, self-hosted Latin subsets in [`static/assets/fonts`](static/assets/fonts)).
- Domain & code: [@MacieiraPT](https://github.com/MacieiraPT) (`rodrigo@macieira.cc`).
