<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { SITE } from '#lib/data/site.ts';
  import { i18n } from '#lib/i18n/index.svelte.ts';
  import { stripLangPrefix } from '#lib/i18n/paths.ts';
  import { workbench } from '#lib/state/workbench.svelte.ts';
  import Icons from './Icons.svelte';

  let cleanPath = $derived(stripLangPrefix(page.url.pathname));
  let enHref = $derived(i18n.alternatePath('en'));
  let ptHref = $derived(i18n.alternatePath('pt'));
  let workHref = $derived(i18n.isHome ? '#work' : i18n.href('/work'));

  let mounted = $state(false);
  let menuDetailsEl: HTMLDetailsElement | undefined = $state();

  onMount(() => {
    mounted = true;
  });

  $effect(() => {
    void page.url.pathname;
    void page.url.hash;
    if (menuDetailsEl) menuDetailsEl.open = false;
  });

  function closeMobileMenu() {
    if (menuDetailsEl) menuDetailsEl.open = false;
  }

  function onWindowKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape' && menuDetailsEl?.open) {
      menuDetailsEl.open = false;
    }
  }
</script>

<svelte:window onkeydown={onWindowKeyDown} />

<header class="masthead">
  <div class="masthead__inner wrap">
    <a class="masthead__brand" href={i18n.href('/')} aria-label={i18n.t.nav.brandAria}>
      <Icons name="pixel-apple" class="monogram" size={24} />
      <span class="masthead__wordmark">macieira<span class="masthead__tld">.cc</span></span>
    </a>

    <nav class="masthead__nav" aria-label={i18n.t.nav.sectionsAria}>
      <a href={workHref} class:is-current={cleanPath.startsWith('/work')}>
        {i18n.t.nav.work}
      </a>
      <a href={i18n.href('/writing')} class:is-current={cleanPath.startsWith('/writing')}>
        {i18n.t.nav.writing}
      </a>
      <a href={i18n.href('/cv')} class:is-current={cleanPath === '/cv'}>
        {i18n.t.nav.cv}
      </a>
      <a href="#contact">{i18n.t.nav.contact}</a>
    </nav>

    <div class="masthead__end">
      <div class="lang" role="group" aria-label={i18n.t.nav.langAria}>
        <a
          class="lang__btn mono"
          href={enHref}
          hreflang="en"
          lang="en"
          aria-current={i18n.lang === 'en' ? 'page' : undefined}
          data-sveltekit-noscroll
        >
          EN
        </a>
        <a
          class="lang__btn mono"
          href={ptHref}
          hreflang="pt-PT"
          lang="pt-PT"
          aria-current={i18n.lang === 'pt' ? 'page' : undefined}
          data-sveltekit-noscroll
        >
          PT
        </a>
      </div>

      {#if mounted}
        <button
          type="button"
          class="icon-btn"
          aria-label={workbench.theme === 'dark'
            ? i18n.t.nav.themeToLightAria
            : i18n.t.nav.themeToDarkAria}
          onclick={() => workbench.toggleTheme()}
        >
          <Icons name={workbench.theme === 'dark' ? 'sun' : 'moon'} size={15} />
        </button>
      {/if}

      <a
        class="icon-btn icon-btn--github"
        href={SITE.githubUrl}
        target="_blank"
        rel="me noopener"
        aria-label={i18n.t.nav.githubAria}
      >
        <Icons name="github" size={16} />
      </a>

      <!-- Zero-JS friendly mobile menu using native <details> -->
      <details class="mobile-menu" bind:this={menuDetailsEl}>
        <summary class="icon-btn mobile-menu__toggle" aria-label={i18n.t.nav.menuOpenAria}>
          <Icons name="menu" size={17} />
        </summary>

        <nav class="mobile-drawer" aria-label={i18n.t.nav.sectionsAria}>
          <a
            href={workHref}
            class:is-current={cleanPath.startsWith('/work')}
            onclick={closeMobileMenu}
          >
            {i18n.t.nav.work}
          </a>
          <a
            href={i18n.href('/writing')}
            class:is-current={cleanPath.startsWith('/writing')}
            onclick={closeMobileMenu}
          >
            {i18n.t.nav.writing}
          </a>
          <a href={i18n.href('/cv')} class:is-current={cleanPath === '/cv'} onclick={closeMobileMenu}>
            {i18n.t.nav.cv}
          </a>
          <a href="#contact" onclick={closeMobileMenu}>{i18n.t.nav.contact}</a>
        </nav>
      </details>
    </div>
  </div>
</header>

<style>
  .masthead {
    position: sticky;
    top: 0;
    z-index: 30;
    border-bottom: 1px solid var(--line);
    background: color-mix(in oklab, var(--bg) 92%, transparent);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  .masthead__inner {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 60px;
  }

  .masthead__brand {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    white-space: nowrap;
  }

  .masthead__brand:hover :global(.monogram) {
    transform: rotate(-7deg) scale(1.06);
  }

  :global(.monogram) {
    transition: transform 0.3s var(--ease-out);
  }

  .masthead__wordmark {
    font-size: 0.96rem;
  }

  .masthead__tld {
    color: var(--ink-dim);
  }

  .masthead__nav {
    display: flex;
    align-items: center;
    gap: clamp(1rem, 2.2vw, 2rem);
    font-size: 0.88rem;
    font-weight: 500;
    color: var(--ink-dim);
  }

  .masthead__nav a {
    padding-block: 0.3rem;
    white-space: nowrap;
    transition: color 0.2s var(--ease-out);
  }

  .masthead__nav a:hover,
  .masthead__nav a.is-current {
    color: var(--ink);
  }

  .masthead__end {
    flex: none;
    display: flex;
    align-items: center;
    gap: 0.45rem;
  }

  .lang {
    display: inline-flex;
    align-items: center;
    padding: 2px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--bg-raise);
  }

  .lang__btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 28px;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: var(--ink-dim);
    transition: color 0.2s var(--ease-out), background-color 0.2s var(--ease-out);
  }

  .lang__btn:hover {
    color: var(--ink);
  }

  .lang__btn[aria-current='page'] {
    background: var(--ink);
    color: var(--bg);
  }

  .icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 999px;
    border: 1px solid var(--line);
    color: var(--ink-dim);
    cursor: pointer;
    transition:
      color 0.2s var(--ease-out),
      border-color 0.2s var(--ease-out),
      background-color 0.2s var(--ease-out);
  }

  .icon-btn:hover {
    color: var(--ink);
    border-color: var(--line-strong);
    background: var(--hover-wash);
  }

  .mobile-menu {
    display: none;
    position: relative;
  }

  .mobile-menu__toggle {
    list-style: none;
  }

  .mobile-menu__toggle::-webkit-details-marker {
    display: none;
  }

  .mobile-drawer {
    position: absolute;
    top: calc(100% + 0.6rem);
    right: 0;
    min-width: 180px;
    display: grid;
    gap: 0.2rem;
    padding: 0.45rem;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
    background: var(--bg-raise);
    box-shadow: 0 12px 32px rgb(0 0 0 / 0.28);
  }

  .mobile-drawer a {
    display: flex;
    align-items: center;
    min-height: 40px;
    padding-inline: 0.75rem;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--ink-dim);
    transition: background-color 0.15s var(--ease-out), color 0.15s var(--ease-out);
  }

  .mobile-drawer a:hover,
  .mobile-drawer a.is-current {
    background: var(--hover-wash);
    color: var(--ink);
  }

  @media (pointer: coarse) {
    .icon-btn {
      width: 40px;
      height: 40px;
    }

    .lang__btn {
      min-height: 34px;
    }
  }

  @media (max-width: 780px) {
    .masthead__nav {
      display: none;
    }

    .mobile-menu {
      display: block;
    }
  }

  /* Keep the menu button on screen down to 320px (GitHub is also linked in the footer) */
  @media (max-width: 400px) {
    .icon-btn--github {
      display: none;
    }

    .masthead__inner {
      gap: 0.5rem;
    }

    .masthead__brand {
      gap: 0.4rem;
    }

    .masthead__end {
      gap: 0.3rem;
    }

    .lang__btn {
      padding-inline: 0.45rem;
    }
  }
</style>
