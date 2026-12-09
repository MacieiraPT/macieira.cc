<script lang="ts">
  import { i18n } from '#lib/i18n/index.svelte.ts';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import Icons from '#lib/components/Icons.svelte';

  let { data } = $props();
  let note = $derived(data.note);
</script>

<SeoHead
  title={note.seoTitle[i18n.lang]}
  description={note.seoDescription[i18n.lang]}
  path={`/writing/${note.slug}`}
  ogType="article"
/>

<article class="note wrap">
  <nav aria-label={i18n.t.work.breadcrumbAria}>
    <a class="crumb-link mono" href={i18n.href('/writing')}>
      <Icons name="arrow-left" class="icon icon--sm" />
      <span>{i18n.t.writing.backToWriting}</span>
    </a>
  </nav>

  <header class="note__head">
    <div class="note__meta mono">
      <span>{note.date}</span>
      <span>·</span>
      <span>{note.tag[i18n.lang]}</span>
      <span>·</span>
      <span>{note.readTime[i18n.lang]}</span>
    </div>

    <h1 class="note__title">{note.title[i18n.lang]}</h1>
    <p class="note__summary">{note.summary[i18n.lang]}</p>
  </header>

  <div class="note__body">
    {#each note.sections as section (section.heading.en)}
      <section class="note__section">
        <h2>{section.heading[i18n.lang]}</h2>
        {#each section.paragraphs as paragraph}
          <p>{paragraph[i18n.lang]}</p>
        {/each}

        {#if section.code}
          <div class="code-box">
            <div class="code-box__bar mono">{section.code.filename}</div>
            <pre><code>{section.code.body}</code></pre>
          </div>
        {/if}
      </section>
    {/each}
  </div>
</article>

<style>
  .note {
    max-width: 780px;
    padding-block: clamp(2rem, 5vh, 3.5rem) var(--section-y);
    display: grid;
    gap: clamp(2rem, 4.5vh, 3rem);
  }

  .crumb-link {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--ink-dim);
    transition: color 0.2s var(--ease-out);
  }

  .crumb-link:hover {
    color: var(--ink);
  }

  .note__head {
    display: grid;
    gap: 0.9rem;
    padding-bottom: 1.75rem;
    border-bottom: 1px solid var(--line);
  }

  .note__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    color: var(--ink-faint);
  }

  .note__title {
    font-size: clamp(1.9rem, 4.2vw, 3rem);
    font-weight: 800;
    font-variation-settings: 'wdth' 106;
    line-height: 1.06;
    letter-spacing: -0.035em;
    text-wrap: balance;
  }

  .note__summary {
    color: var(--ink-dim);
    font-size: clamp(1.02rem, 1.3vw, 1.14rem);
    line-height: 1.55;
    text-wrap: pretty;
  }

  .note__body {
    display: grid;
    gap: 2.25rem;
  }

  .note__section {
    display: grid;
    gap: 0.95rem;
  }

  .note__section h2 {
    font-size: clamp(1.22rem, 1.8vw, 1.5rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }

  .note__section p {
    color: var(--ink-dim);
    font-size: 1rem;
    line-height: 1.7;
    text-wrap: pretty;
  }

  .code-box {
    margin-top: 0.35rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
    overflow: hidden;
  }

  .code-box__bar {
    padding: 0.55rem 1rem;
    border-bottom: 1px solid var(--line);
    color: var(--ink-faint);
  }

  .code-box pre {
    padding: 1rem 1.15rem;
    overflow-x: auto;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    line-height: 1.62;
    color: var(--ink);
    tab-size: 2;
  }
</style>
