<script lang="ts">
  import { onDestroy } from 'svelte';
  import { page } from '$app/state';
  import { SITE } from '#lib/data/site.ts';
  import { i18n } from '#lib/i18n/index.svelte.ts';
  import { stripLangPrefix } from '#lib/i18n/paths.ts';
  import { workbench } from '#lib/state/workbench.svelte.ts';
  import Icons from './Icons.svelte';

  let copied = $state(false);
  let copiedTimer: ReturnType<typeof setTimeout> | undefined;

  onDestroy(() => {
    clearTimeout(copiedTimer);
    workbench.clearToastTimer();
  });

  let isCvPage = $derived(stripLangPrefix(page.url.pathname) === '/cv');

  async function copyEmail() {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE.email);
        ok = true;
      }
    } catch {
      /* fallback below */
    }

    if (!ok) {
      try {
        const area = document.createElement('textarea');
        area.value = SITE.email;
        area.setAttribute('readonly', '');
        area.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.appendChild(area);
        area.select();
        ok = document.execCommand('copy');
        area.remove();
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      workbench.showToast(i18n.t.footer.copyFailedToast(SITE.email));
      return;
    }

    copied = true;
    workbench.showToast(i18n.t.footer.copiedToast(SITE.email));
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => {
      copied = false;
    }, 2000);
  }
</script>

<footer class="footer section" id="contact">
  <div class="wrap footer__wrap">
    <div class="footer__top">
      <p class="section-label">{i18n.t.footer.sectionIndex}</p>
      <h2 class="footer__big">{i18n.t.footer.heading}</h2>

      <div class="footer__actions">
        <div class="email-group">
          <a class="btn btn--solid email-group__link" href={`mailto:${SITE.email}`}>
            <Icons name="mail" />
            <span>{SITE.email}</span>
          </a>
          <button
            class="email-group__copy"
            type="button"
            aria-label={i18n.t.footer.copyEmailAria}
            onclick={copyEmail}
          >
            <Icons name={copied ? 'check' : 'copy'} class="icon icon--sm" />
          </button>
        </div>

        {#if !isCvPage}
          <a class="btn btn--ghost" href={i18n.href('/cv')}>
            <Icons name="file-text" class="icon icon--sm" />
            <span>{i18n.t.footer.cvCta}</span>
          </a>
        {/if}

        <a
          class="btn btn--ghost"
          href={SITE.githubUrl}
          target="_blank"
          rel="me noopener"
        >
          <Icons name="github" />
          <span>{i18n.t.footer.githubCta}</span>
          <Icons name="arrow-up-right" class="icon icon--sm" />
        </a>

        {#if SITE.linkedinUrl}
          <a
            class="btn btn--ghost"
            href={SITE.linkedinUrl}
            target="_blank"
            rel="me noopener"
          >
            <span>LinkedIn</span>
            <Icons name="arrow-up-right" class="icon icon--sm" />
          </a>
        {/if}
      </div>
    </div>

    <div class="colophon mono">
      <p>{i18n.t.footer.locationLine}</p>

      <p class="colophon__meta">
        <a class="colophon__link" href={SITE.repoUrl} target="_blank" rel="noopener">
          {i18n.t.footer.colophonSource}
        </a>
        <span class="sep" aria-hidden="true">/</span>
        <a class="colophon__link" href="#top">{i18n.t.footer.backToTop}</a>
      </p>
    </div>
  </div>
</footer>

<div class="toast" class:is-visible={workbench.toastVisible} role="status" aria-live="polite">
  {workbench.toastText}
</div>

<style>
  .footer {
    padding-bottom: clamp(2.5rem, 5vh, 4rem);
  }

  .footer__wrap {
    display: grid;
    gap: clamp(2.25rem, 5vh, 3.5rem);
  }

  .footer__top {
    display: grid;
    justify-items: start;
    gap: 1.2rem;
  }

  .footer__big {
    font-size: clamp(1.6rem, 3.4vw, 2.85rem);
    font-weight: 700;
    font-variation-settings: 'wdth' 98;
    line-height: 1.08;
    letter-spacing: -0.03em;
    max-width: 24ch;
    text-wrap: balance;
  }

  .footer__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.65rem;
    margin-top: 0.25rem;
  }

  .email-group {
    display: inline-flex;
    align-items: stretch;
  }

  .email-group__link {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  .email-group__copy {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    border: 1px solid var(--line-strong);
    border-left: 0;
    border-radius: 0 999px 999px 0;
    background: var(--bg-raise);
    color: var(--ink-dim);
    cursor: pointer;
    transition:
      background-color 0.2s var(--ease-out),
      color 0.2s var(--ease-out),
      border-color 0.2s var(--ease-out);
  }

  .email-group__copy:hover {
    color: var(--ink);
    background: var(--hover-wash);
    border-color: var(--ink);
  }

  .colophon {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--line);
    color: var(--ink-faint);
  }

  .colophon__meta {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  .colophon__link {
    color: var(--ink-dim);
    border-bottom: 1px solid var(--line);
    transition: color 0.2s var(--ease-out), border-color 0.2s var(--ease-out);
  }

  .colophon__link:hover {
    color: var(--ink);
    border-color: var(--ink);
  }

  .sep {
    color: var(--ink-faint);
  }
</style>
