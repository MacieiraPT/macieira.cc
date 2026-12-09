# CLAUDE.md

Personal portfolio, engineering case studies, and technical notes (`macieira.cc`) built with **SvelteKit 3** (Svelte 5 runes + strict TypeScript) and deployed via **`@sveltejs/adapter-cloudflare`** onto **Cloudflare Workers** (`wrangler.jsonc`), with **zero runtime npm dependencies**.

## Commands

```bash
npm run dev          # Vite dev server at http://localhost:4321
npm run check        # svelte-kit sync && svelte-check --tsconfig ./tsconfig.json
npm run check:worker # wrangler types --check (triggers wrangler build.command)
npm run check:all    # wrangler types --check && svelte-kit sync && svelte-check
npm run build        # vite build -> .svelte-kit/cloudflare
npm run preview      # wrangler dev --port 4321 (runs build.command, local Worker runtime)
npm run deploy       # wrangler deploy (runs build.command via wrangler.jsonc)
npm run gen          # wrangler types
npm run og           # regenerate static/assets/{og,apple-touch-icon,icon-192,icon-512}.png
```

## Project Layout

```text
src/
  hooks.server.ts              Prerender %lang%/%dataLang% transform, ?lang= redirects & strict headers
  app.html / app.d.ts          Zero-blocking-script document shell (media theme-color, font preloads, %lang%)
  params.ts                    SvelteKit 3 defineParams matcher for optional [[lang=lang]] ('pt')
  lib/
    data/projects.ts           Single source of truth for Selected Work & /work/[slug]
    data/writing.ts            Bilingual engineering notes for /writing & /writing/[slug]
    data/site.ts               Shared site origin, contact handles, and external profile links
    i18n/                      en.ts (DeepWiden TranslationShape), pt.ts (satisfies TranslationShape), index.svelte.ts
    state/workbench.svelte.ts  System-aware dark/light theme override (theme:v2), bit depth, clipboard toast
    styles/                    tokens.css (WCAG AA dark + prefers-color-scheme light ramps), global.css
    webgl/retroAppleShader.ts  Zero-dependency raw WebGL two-pass 4x4 Bayer renderer + procedural meshes
    components/                Header, Footer, SeoHead, Icons, ProjectVisual, RetroAppleCanvas
  routes/
    +layout.ts / +layout.svelte Prerender config, shared shell, reactive lang sync & ?lang= fallback
    +error.svelte              Bilingual 404/error view
    [[lang=lang]]/             Prerendered EN (/) and PT (/pt) route tree (18 static HTML pages)
      +page.ts|.svelte         Landing page (Hero + Selected Work + Writing + flat Background & Stack)
      cv/+page.ts|.svelte      Bilingual 1-page A4 print-to-PDF CV sheet
      work/+page.ts|.svelte    Selected Work case-study index
      work/[slug]/+page.ts|.svelte Engineering case studies (emuhub, sgeep, finsight) with trade-offs & code
      writing/+page.ts|.svelte Engineering notes index
      writing/[slug]/+page.ts|.svelte Long-form technical notes
    sitemap.xml/+server.ts     Prerendered bilingual sitemap generated from PROJECTS & NOTES
static/                        manifest.webmanifest, robots.txt, .well-known/, assets/ (favicon, fonts, og.png)
_headers                       Root Cloudflare edge headers (adapter merges immutable /_app/* rules)
vite.config.ts                 SvelteKit 3 Vite plugin + @sveltejs/adapter-cloudflare + auto hash/nonce CSP
wrangler.jsonc                 Worker entry (.svelte-kit/cloudflare/_worker.js), ASSETS binding, workers_dev: false
```

## Architecture & Invariants (Important)

- **SvelteKit 3 Conventions:**
  - Adapter, runes, and CSP live inside `vite.config.ts` (`sveltekit({ adapter: adapter(), csp: { mode: 'auto', ... } })`); there is no `svelte.config.js`.
  - Import hooks types from `'@sveltejs/kit/hooks'` and client env flag from `'$app/env'`.
  - Subpath imports in `package.json` (`#lib/*`) map directly to `./src/lib/*` and include explicit `.ts` / `.svelte` extensions under TS 6 `moduleResolution: "bundler"` + `allowImportingTsExtensions: true`.
  - Keep `./worker-configuration.d.ts` **out** of root `tsconfig.json` `"types"` (the root tsconfig uses `DOM` lib, and Wrangler's global `HTMLRewriter` `Element` interface collides with `HTMLElement.append`). Run `npm run gen` whenever `wrangler.jsonc` changes.
- **Zero-Dependency Raw WebGL:** `RetroAppleCanvas.svelte` probes WebGL directly on `<canvas>` before dynamically `import('#lib/webgl/retroAppleShader.ts')` (~5 kB gz, zero `three` dependency), renders dark/light Bayer palettes synchronized with the site theme, and degrades cleanly to an inline pixel-art SVG when WebGL or JS is unavailable.
- **Prerendered Bilingual Routes:** All 18 pages prerender in EN (`/`, `/work`, `/work/[slug]`, `/writing`, `/writing/[slug]`, `/cv`) and PT-PT (`/pt`, `/pt/work`, `/pt/work/[slug]`, `/pt/writing`, `/pt/writing/[slug]`, `/pt/cv`). `i18n.lang` derives reactively from `page.url.pathname`. Backwards-compatible `?lang=pt` / `?lang=en` links redirect cleanly without intercepting bare `/` visits.
- **Strict Hash-Mode CSP & Zero Render-Blocking Scripts (`vite.config.ts`, `_headers`, `src/app.html`):**
  - Never add inline `<script>` or synchronous external `<script>` tags to `src/app.html`. Theme preference follows native CSS `prefers-color-scheme` with an optional client override.
  - Keep `_headers` at repo root (never inside `static/`). `_headers` enforces HTTP-only `frame-ancestors 'none'` without specifying `script-src` so it never collides with SvelteKit's per-page `<meta http-equiv="content-security-policy">` script hashes.
- **Scalable Selected Work (`src/lib/data/projects.ts`, `ProjectVisual.svelte`):** Adding a new project only requires appending one entry to `PROJECTS` (arbitrary `slug`, domain `category`, optional `featured`, optional `hasCaseStudy: false` for lightweight archive-only repos, optional `screenshot`/`schematic` with automatic typographic card fallback). The homepage pins `getFeaturedProjects(4)` with an orphan-proof grid, `/work` auto-enables category filters once `PROJECTS.length > 4` across multiple categories, and `/cv` caps at `getFeaturedProjects(3)` to preserve the 1-page A4 print layout.
- **Keep case-study metrics factual:** Only populate `measuredMetrics` in `src/lib/data/projects.ts` where real benchmarks exist (`EmuHub`); keep all stack details synced with actual repository code (`EmuHub`, `SGEEP.Web`, `FinSight`). Avoid em-dashes across UI copy.
- **Accessibility, Reduced Motion & Print:** Maintain `--ink-faint` contrast (`>= 4.5:1`), avoid unprefixed single-character global shortcuts (WCAG 2.1.4), keep `prefers-reduced-motion` static for idle loops while keeping pointer drag functional, and keep `/cv` + `/pt/cv` printing cleanly on 1 A4 page with `.skip-link` and `.toast` hidden.

## Git

Work on the designated feature branch, commit with descriptive messages, and keep `.svelte-kit/` and `.wrangler/` untracked via `.gitignore`.
