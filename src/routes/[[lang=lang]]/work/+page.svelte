<script lang="ts">
  import { i18n } from '#lib/i18n/index.svelte.ts';
  import {
    CATEGORY_LABELS,
    PROJECTS,
    hasCaseStudyPage,
    resolveText,
    type ProjectCategory,
  } from '#lib/data/projects.ts';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import ProjectVisual from '#lib/components/ProjectVisual.svelte';
  import Icons from '#lib/components/Icons.svelte';

  type Filter = 'all' | ProjectCategory;

  let activeFilter = $state<Filter>('all');

  const categories = Array.from(new Set(PROJECTS.map((p) => p.category)));
  /** Only show category filters once the archive grows beyond 4 projects across multiple domains */
  const showFilters = PROJECTS.length > 4 && categories.length > 1;

  let filteredProjects = $derived(
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter)
  );

  let caseStudies = $derived(filteredProjects.filter(hasCaseStudyPage));
  let archiveOnly = $derived(filteredProjects.filter((p) => !hasCaseStudyPage(p)));
</script>

<SeoHead
  title={i18n.t.meta.workTitle}
  description={i18n.t.meta.workDescription}
  path="/work"
/>

<section class="archive wrap">
  <header class="archive__head">
    <p class="section-label">{i18n.t.work.sectionLabel}</p>
    <h1 class="archive__title">{i18n.t.work.archiveHeading}</h1>
    <p class="prose">{i18n.t.work.archiveSub}</p>

    {#if showFilters}
      <div class="filters" role="group" aria-label={i18n.t.work.filterGroupAria}>
        <button
          type="button"
          class="filter-btn mono"
          class:is-active={activeFilter === 'all'}
          aria-pressed={activeFilter === 'all'}
          onclick={() => (activeFilter = 'all')}
        >
          {i18n.t.work.filterAll(PROJECTS.length)}
        </button>
        {#each categories as cat (cat)}
          {@const count = PROJECTS.filter((p) => p.category === cat).length}
          <button
            type="button"
            class="filter-btn mono"
            class:is-active={activeFilter === cat}
            aria-pressed={activeFilter === cat}
            onclick={() => (activeFilter = cat)}
          >
            {CATEGORY_LABELS[cat][i18n.lang]} ({count})
          </button>
        {/each}
      </div>
    {/if}
  </header>

  {#if caseStudies.length > 0}
    <div class="archive__list">
      {#each caseStudies as project (project.slug)}
        <article class="archive-card">
          <a
            class="archive-card__visual"
            href={i18n.href(`/work/${project.slug}`)}
            tabindex="-1"
            aria-hidden="true"
          >
            <ProjectVisual {project} />
          </a>

          <div class="archive-card__content">
            <div class="archive-card__meta mono">
              <span>{project.categoryLabel[i18n.lang]}</span>
              <span>{project.year} · {project.license}</span>
            </div>

            <h2 class="archive-card__title">
              <a href={i18n.href(`/work/${project.slug}`)}>{project.title}</a>
            </h2>

            <p class="archive-card__headline">{project.headline[i18n.lang]}</p>
            <p class="archive-card__summary">{project.summary[i18n.lang]}</p>

            <dl class="archive-card__facts">
              {#each project.highlights.slice(0, 3) as item}
                <div>
                  <dt class="mono">{resolveText(item.value, i18n.lang)}</dt>
                  <dd>{item.label[i18n.lang]}</dd>
                </div>
              {/each}
            </dl>

            <ul class="archive-card__tags" aria-label={i18n.t.work.techStackAria}>
              {#each project.stack as tech}
                <li class="mono">{tech}</li>
              {/each}
            </ul>

            <div class="archive-card__actions">
              <a class="btn btn--solid" href={i18n.href(`/work/${project.slug}`)}>
                <span>{i18n.t.work.caseStudyLink}</span>
                <Icons name="arrow-up-right" class="icon icon--sm" />
              </a>
              {#if project.releaseUrl}
                <a class="btn btn--ghost" href={project.releaseUrl} target="_blank" rel="noopener">
                  <Icons name="download" class="icon icon--sm" />
                  <span>{project.releaseLabel ?? i18n.t.work.releaseLink}</span>
                </a>
              {/if}
              <a class="btn btn--ghost" href={project.repoUrl} target="_blank" rel="noopener">
                <Icons name="github" />
                <span>{project.repoName}</span>
              </a>
            </div>
          </div>
        </article>
      {/each}
    </div>
  {/if}

  {#if archiveOnly.length > 0}
    <section class="more-projects" aria-labelledby="more-projects-title">
      <h2 class="section-label" id="more-projects-title">{i18n.t.work.moreProjectsHeading}</h2>
      <ol class="archive-rows">
        {#each archiveOnly as project (project.slug)}
          <li>
            <a class="archive-row" href={project.repoUrl} target="_blank" rel="noopener">
              <span class="archive-row__year mono">{project.year}</span>
              <div class="archive-row__body">
                <h3 class="archive-row__title">{project.title}</h3>
                <p class="archive-row__summary">{project.headline[i18n.lang]}</p>
              </div>
              <span class="archive-row__stack mono">{project.stack.slice(0, 3).join(' · ')}</span>
              <Icons name="arrow-up-right" class="icon icon--sm archive-row__arrow" />
            </a>
          </li>
        {/each}
      </ol>
    </section>
  {/if}
</section>

<style>
  .archive {
    padding-block: clamp(2.5rem, 6vh, 4.5rem) var(--section-y);
    display: grid;
    gap: clamp(2.25rem, 5vh, 3.5rem);
  }

  .archive__head {
    display: grid;
    justify-items: start;
    gap: 0.85rem;
  }

  .archive__title {
    font-size: clamp(2.1rem, 4.6vw, 3.6rem);
    font-weight: 800;
    font-variation-settings: 'wdth' 112;
    line-height: 1.02;
    letter-spacing: -0.035em;
  }

  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-top: 0.35rem;
  }

  .filter-btn {
    min-height: 34px;
    padding: 0.38rem 0.85rem;
    border-radius: 999px;
    border: 1px solid var(--line);
    color: var(--ink-dim);
    cursor: pointer;
    transition:
      background-color 0.2s var(--ease-out),
      color 0.2s var(--ease-out),
      border-color 0.2s var(--ease-out);
  }

  .filter-btn:hover {
    color: var(--ink);
    border-color: var(--line-strong);
  }

  .filter-btn.is-active {
    background: var(--ink);
    border-color: var(--ink);
    color: var(--bg);
    font-weight: 600;
  }

  .archive__list {
    display: grid;
    gap: clamp(1.5rem, 3vh, 2.25rem);
  }

  .archive-card {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: clamp(1.5rem, 3vw, 2.75rem);
    align-items: center;
    padding: clamp(1.25rem, 2.5vw, 2rem);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
  }

  .archive-card__visual {
    display: block;
    border-radius: 8px;
  }

  .archive-card__content {
    display: grid;
    gap: 0.9rem;
  }

  .archive-card__meta {
    display: flex;
    justify-content: space-between;
    color: var(--ink-faint);
  }

  .archive-card__title {
    font-size: clamp(1.45rem, 2.4vw, 2rem);
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.1;
  }

  .archive-card__title a:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-thickness: 1.5px;
  }

  .archive-card__headline {
    color: var(--ink);
    font-weight: 500;
  }

  .archive-card__summary {
    color: var(--ink-dim);
    font-size: 0.95rem;
  }

  .archive-card__facts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.85rem;
    padding-block: 0.85rem;
    border-block: 1px solid var(--line);
  }

  .archive-card__facts dt {
    color: var(--ink);
    font-weight: 600;
    font-size: 0.82rem;
  }

  .archive-card__facts dd {
    color: var(--ink-dim);
    font-size: 0.78rem;
    margin-top: 0.2rem;
  }

  .archive-card__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .archive-card__tags li {
    padding: 0.22rem 0.56rem;
    border-radius: 999px;
    border: 1px solid var(--line);
    color: var(--ink-dim);
    font-size: 0.68rem;
  }

  .archive-card__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: 0.25rem;
  }

  /* Compact scalable list for non-case-study archive repos */
  .more-projects {
    display: grid;
    gap: 1rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--line);
  }

  .archive-rows {
    display: grid;
    border-top: 1px solid var(--line);
  }

  .archive-rows li {
    border-bottom: 1px solid var(--line);
  }

  .archive-row {
    display: grid;
    grid-template-columns: 4rem minmax(0, 1fr) auto auto;
    align-items: baseline;
    gap: 0.45rem 1.25rem;
    padding: 1.1rem 0.5rem;
    margin-inline: -0.5rem;
    border-radius: 8px;
    transition: background-color 0.2s var(--ease-out);
  }

  .archive-row:hover {
    background: var(--hover-wash);
  }

  .archive-row__year,
  .archive-row__stack {
    color: var(--ink-faint);
    white-space: nowrap;
  }

  .archive-row__body {
    display: grid;
    gap: 0.2rem;
  }

  .archive-row__title {
    font-size: 1.05rem;
    font-weight: 600;
  }

  .archive-row__summary {
    color: var(--ink-dim);
    font-size: 0.9rem;
  }

  :global(.archive-row__arrow) {
    color: var(--ink-faint);
    transition: transform 0.2s var(--ease-out), color 0.2s var(--ease-out);
  }

  .archive-row:hover :global(.archive-row__arrow) {
    color: var(--ink);
    transform: translate(2px, -2px);
  }

  @media (max-width: 960px) {
    .archive-card {
      grid-template-columns: 1fr;
    }

    .archive-row {
      grid-template-columns: 1fr auto;
    }

    .archive-row__year,
    .archive-row__stack {
      grid-column: 1;
    }
  }

  @media (max-width: 600px) {
    .archive-card__facts {
      grid-template-columns: 1fr;
    }
  }
</style>
