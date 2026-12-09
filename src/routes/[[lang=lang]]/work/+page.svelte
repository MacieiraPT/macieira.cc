<script lang="ts">
  import { i18n } from '#lib/i18n/index.svelte.ts';
  import { PROJECTS, resolveText } from '#lib/data/projects.ts';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import ProjectVisual from '#lib/components/ProjectVisual.svelte';
  import Icons from '#lib/components/Icons.svelte';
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
  </header>

  <div class="archive__list">
    {#each PROJECTS as project (project.slug)}
      <article class="archive-card">
        <a
          class="archive-card__visual"
          href={i18n.href(`/work/${project.slug}`)}
          tabindex="-1"
          aria-hidden="true"
        >
          <ProjectVisual
            slug={project.slug}
            screenshot={project.screenshot}
            screenshotAlt={project.screenshotAlt?.[i18n.lang]}
          />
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
            {#each project.highlights as item}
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

  @media (max-width: 960px) {
    .archive-card {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 600px) {
    .archive-card__facts {
      grid-template-columns: 1fr;
    }
  }
</style>
