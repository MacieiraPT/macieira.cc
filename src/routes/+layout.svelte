<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import '#lib/styles/tokens.css';
  import '#lib/styles/global.css';
  import { applyDocumentLang, i18n } from '#lib/i18n/index.svelte.ts';
  import { workbench } from '#lib/state/workbench.svelte.ts';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';

  let { children } = $props();

  $effect(() => {
    applyDocumentLang(i18n.lang);
  });

  onMount(() => {
    const stopThemeSync = workbench.syncFromClient();

    // Non-blocking fallback for legacy ?lang=pt / ?lang=en bookmarks on static assets
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang')?.slice(0, 2).toLowerCase();
    if (qLang === 'pt' || qLang === 'en') {
      params.delete('lang');
      const qs = params.toString();
      const targetBase = i18n.href(window.location.pathname, qLang);
      const target = `${targetBase}${qs ? `?${qs}` : ''}${window.location.hash}`;
      goto(target, { replaceState: true });
    }

    return () => {
      stopThemeSync();
    };
  });
</script>

<div class="atmosphere" aria-hidden="true">
  <div class="atmosphere__glow"></div>
</div>

<div class="page-shell">
  <a class="skip-link" href="#top">{i18n.t.nav.skip}</a>

  <Header />

  <main id="top" tabindex="-1">
    {@render children()}
  </main>

  <Footer />
</div>
