<script lang="ts">
  import { i18n } from '#lib/i18n/index.svelte.ts';
  import { NOTES } from '#lib/data/writing.ts';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import Icons from '#lib/components/Icons.svelte';
</script>

<SeoHead
  title={i18n.t.meta.writingTitle}
  description={i18n.t.meta.writingDescription}
  path="/writing"
/>

<section class="writing wrap">
  <header class="writing__head">
    <p class="section-label">{i18n.t.writing.sectionLabel}</p>
    <h1 class="writing__title">{i18n.t.writing.heading}</h1>
    <p class="prose">{i18n.t.writing.intro}</p>
  </header>

  <ol class="notes">
    {#each NOTES as note (note.slug)}
      <li>
        <a class="note-card" href={i18n.href(`/writing/${note.slug}`)}>
          <div class="note-card__meta mono">
            <span>{note.date}</span>
            <span>·</span>
            <span>{note.tag[i18n.lang]}</span>
            <span>·</span>
            <span>{note.readTime[i18n.lang]}</span>
          </div>

          <h2 class="note-card__title">{note.title[i18n.lang]}</h2>
          <p class="note-card__summary">{note.summary[i18n.lang]}</p>

          <span class="note-card__cta mono">
            <span>{i18n.t.writing.readNote}</span>
            <Icons name="arrow-up-right" class="icon icon--sm" />
          </span>
        </a>
      </li>
    {/each}
  </ol>
</section>

<style>
  .writing {
    max-width: 920px;
    padding-block: clamp(2.5rem, 6vh, 4.5rem) var(--section-y);
    display: grid;
    gap: clamp(2rem, 5vh, 3.25rem);
  }

  .writing__head {
    display: grid;
    justify-items: start;
    gap: 0.85rem;
  }

  .writing__title {
    font-size: clamp(2.1rem, 4.6vw, 3.6rem);
    font-weight: 800;
    font-variation-settings: 'wdth' 112;
    line-height: 1.02;
    letter-spacing: -0.035em;
  }

  .notes {
    display: grid;
    gap: 1.1rem;
  }

  .note-card {
    display: grid;
    justify-items: start;
    gap: 0.65rem;
    padding: clamp(1.25rem, 2.5vw, 1.85rem);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
    transition: border-color 0.2s var(--ease-out);
  }

  .note-card:hover {
    border-color: var(--line-strong);
  }

  .note-card__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    color: var(--ink-faint);
  }

  .note-card__title {
    font-size: clamp(1.2rem, 2vw, 1.6rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    max-width: 34ch;
  }

  .note-card__summary {
    color: var(--ink-dim);
    font-size: 0.96rem;
    max-width: 64ch;
  }

  .note-card__cta {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--ink);
    font-weight: 600;
    margin-top: 0.25rem;
  }
</style>
