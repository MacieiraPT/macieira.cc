<script lang="ts">
  import { resolveText } from '#lib/data/projects.ts';
  import { i18n } from '#lib/i18n/index.svelte.ts';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import ProjectVisual from '#lib/components/ProjectVisual.svelte';
  import Icons from '#lib/components/Icons.svelte';

  let { data } = $props();
  let project = $derived(data.project);
  let nextProject = $derived(data.nextProject);

  let seoTitle = $derived(
    project.seoTitle?.[i18n.lang] ?? `${project.title} | macieira.cc`
  );
  let seoDescription = $derived(
    project.seoDescription?.[i18n.lang] ?? project.summary[i18n.lang]
  );
</script>

<SeoHead
  title={seoTitle}
  description={seoDescription}
  path={`/work/${project.slug}`}
  ogType="article"
/>

<article class="case-study wrap">
  <nav class="case-study__crumb" aria-label={i18n.t.work.breadcrumbAria}>
    <a class="crumb-link mono" href={i18n.href('/work')}>
      <Icons name="arrow-left" class="icon icon--sm" />
      <span>{i18n.t.work.backToWork}</span>
    </a>
  </nav>

  <header class="case-study__hero" class:case-study__hero--split={Boolean(project.screenshot)}>
    <div class="case-study__intro">
      <p class="section-label">{project.year} · {project.categoryLabel[i18n.lang]}</p>
      <h1 class="case-study__title">{project.title}</h1>
      <p class="case-study__headline">{project.headline[i18n.lang]}</p>
      <p class="prose">{project.summary[i18n.lang]}</p>

      <div class="case-study__actions">
        <a class="btn btn--solid" href={project.repoUrl} target="_blank" rel="noopener">
          <Icons name="github" />
          <span>{project.repoName}</span>
          <Icons name="arrow-up-right" class="icon icon--sm" />
        </a>
        {#if project.releaseUrl}
          <a class="btn btn--ghost" href={project.releaseUrl} target="_blank" rel="noopener">
            <Icons name="download" class="icon icon--sm" />
            <span>{i18n.t.work.releaseLink} {project.releaseLabel}</span>
          </a>
        {/if}
        {#if project.liveUrl}
          <a class="btn btn--ghost" href={project.liveUrl} target="_blank" rel="noopener">
            <span>Demo</span>
            <Icons name="arrow-up-right" class="icon icon--sm" />
          </a>
        {/if}
      </div>
    </div>

    {#if project.screenshot}
      <div class="case-study__visual">
        <ProjectVisual {project} />
      </div>
    {/if}
  </header>

  <dl class="meta-strip">
    <div>
      <dt class="mono">{i18n.t.work.metaRole}</dt>
      <dd>{project.role[i18n.lang]}</dd>
    </div>
    <div>
      <dt class="mono">{i18n.t.work.metaYear}</dt>
      <dd>{project.year}</dd>
    </div>
    <div>
      <dt class="mono">{i18n.t.work.metaLicense}</dt>
      <dd>{project.license}</dd>
    </div>
    <div>
      <dt class="mono">{i18n.t.work.metaRepo}</dt>
      <dd>
        <a class="meta-link" href={project.repoUrl} target="_blank" rel="noopener">
          {project.repoName}
        </a>
      </dd>
    </div>
  </dl>

  {#if project.measuredMetrics?.length}
    <section class="metrics-section" aria-labelledby="metrics-title">
      <p class="section-label" id="metrics-title">{i18n.t.work.metricsHeading}</p>
      <div class="metrics-band">
        {#each project.measuredMetrics as metric}
          <div class="metric-tile">
            <p class="metric-tile__val">{resolveText(metric.value, i18n.lang)}</p>
            <p class="metric-tile__label">{metric.label[i18n.lang]}</p>
          </div>
        {/each}
      </div>
    </section>
  {:else}
    <section class="metrics-section" aria-labelledby="highlights-title">
      <p class="section-label" id="highlights-title">{i18n.t.work.highlightsHeading}</p>
      <dl class="highlights-band">
        {#each project.highlights as item}
          <div class="highlight-tile">
            <dt class="mono">{resolveText(item.value, i18n.lang)}</dt>
            <dd>{item.label[i18n.lang]}</dd>
          </div>
        {/each}
      </dl>
    </section>
  {/if}

  {#if project.problem || project.constraints}
    <section class="narrative-pair">
      {#if project.problem}
        <div class="narrative-block">
          <h2 class="narrative-block__h">{i18n.t.work.problemHeading}</h2>
          <p class="prose">{project.problem[i18n.lang]}</p>
        </div>
      {/if}
      {#if project.constraints}
        <div class="narrative-block">
          <h2 class="narrative-block__h">{i18n.t.work.constraintsHeading}</h2>
          <p class="prose">{project.constraints[i18n.lang]}</p>
        </div>
      {/if}
    </section>
  {/if}

  {#if project.decisions?.length}
    <section class="decisions" aria-labelledby="decisions-title">
      <div class="section__head">
        <p class="section-label">{i18n.t.work.architectureLabel}</p>
        <h2 class="h2" id="decisions-title">{i18n.t.work.decisionsHeading}</h2>
      </div>

      {#if project.schematic}
        <figure class="diagram-figure">
          <ProjectVisual {project} preferSchematic />
          <figcaption class="mono">{i18n.t.work.diagramCaption}</figcaption>
        </figure>
      {/if}

      <div class="decisions__grid">
        {#each project.decisions as item, index}
          <article class="decision-card">
            <p class="decision-card__idx mono">0{index + 1}</p>
            <h3 class="decision-card__title">{item.title[i18n.lang]}</h3>
            <p class="decision-card__body">{item.body[i18n.lang]}</p>
          </article>
        {/each}
      </div>
    </section>
  {/if}

  {#if project.tradeoffs?.length}
    <section class="tradeoffs" aria-labelledby="tradeoffs-title">
      <h2 class="narrative-block__h" id="tradeoffs-title">{i18n.t.work.tradeoffsHeading}</h2>
      <div class="tradeoffs__grid">
        {#each project.tradeoffs as item}
          <article class="tradeoff-card">
            <h3>{item.title[i18n.lang]}</h3>
            <p>{item.body[i18n.lang]}</p>
          </article>
        {/each}
      </div>
    </section>
  {/if}

  {#if project.codeSample}
    <section class="code-section" aria-labelledby="code-title">
      <div class="code-section__head">
        <p class="section-label" id="code-title">{i18n.t.work.codeHeading}</p>
        <p class="code-section__caption prose">{project.codeSample.caption[i18n.lang]}</p>
      </div>

      <div class="code-box">
        <div class="code-box__bar mono">{project.codeSample.filename}</div>
        <pre><code>{project.codeSample.code}</code></pre>
      </div>
    </section>
  {/if}

  <section class="outcomes">
    <div class="outcomes__box">
      <div>
        <p class="section-label">{i18n.t.work.outcomesHeading}</p>
        <p class="outcomes__text">{project.outcomes[i18n.lang]}</p>
      </div>
      <div class="outcomes__stack">
        <p class="section-label">{i18n.t.work.metaStack}</p>
        <ul class="stack-pills">
          {#each project.stack as tech}
            <li class="mono">{tech}</li>
          {/each}
        </ul>
      </div>
    </div>
  </section>

  {#if nextProject && nextProject.slug !== project.slug}
    <nav class="next-nav" aria-label={i18n.t.work.nextProject}>
      <a class="next-card" href={i18n.href(`/work/${nextProject.slug}`)}>
        <span class="section-label">{i18n.t.work.nextProject}</span>
        <span class="next-card__row">
          <span class="next-card__title">{nextProject.title}</span>
          <Icons name="arrow-up-right" />
        </span>
        <span class="next-card__sub">{nextProject.headline[i18n.lang]}</span>
      </a>
    </nav>
  {/if}
</article>

<style>
  .case-study {
    padding-block: clamp(2rem, 5vh, 3.5rem) var(--section-y);
    display: grid;
    gap: clamp(2.25rem, 5vh, 3.5rem);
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

  .case-study__hero {
    display: grid;
    gap: clamp(1.5rem, 3.5vw, 3rem);
    align-items: center;
  }

  .case-study__hero--split {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }

  .case-study__intro {
    display: grid;
    justify-items: start;
    gap: 0.95rem;
  }

  .case-study__title {
    font-size: clamp(2.4rem, 5.2vw, 4.35rem);
    font-weight: 800;
    font-variation-settings: 'wdth' 114;
    line-height: 0.98;
    letter-spacing: -0.04em;
  }

  .case-study__headline {
    font-size: clamp(1.1rem, 1.55vw, 1.32rem);
    color: var(--ink);
    font-weight: 500;
    max-width: 48ch;
  }

  .case-study__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
    margin-top: 0.35rem;
  }

  .meta-strip {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
    padding: 1.15rem 1.25rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
  }

  .meta-strip dt {
    color: var(--ink-faint);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    font-size: 0.68rem;
    margin-bottom: 0.3rem;
  }

  .meta-strip dd {
    font-size: 0.92rem;
    font-weight: 500;
  }

  .meta-link {
    border-bottom: 1px solid var(--line-strong);
  }

  .meta-link:hover {
    border-color: var(--ink);
  }

  .metrics-section {
    display: grid;
    gap: 0.85rem;
  }

  .metrics-band {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
  }

  .metric-tile {
    padding: 1.15rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
  }

  .metric-tile__val {
    font-size: clamp(1.3rem, 2.2vw, 1.75rem);
    font-weight: 700;
    color: var(--ink);
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }

  .metric-tile__label {
    margin-top: 0.35rem;
    color: var(--ink-dim);
    font-size: 0.88rem;
  }

  .highlights-band {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  .highlight-tile {
    padding: 1.1rem 1.2rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
  }

  .highlight-tile dt {
    color: var(--ink);
    font-weight: 600;
    font-size: 0.86rem;
  }

  .highlight-tile dd {
    margin-top: 0.3rem;
    color: var(--ink-dim);
    font-size: 0.88rem;
  }

  .narrative-pair {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(1.25rem, 3vw, 2.5rem);
    padding-top: 1.5rem;
    border-top: 1px solid var(--line);
  }

  .narrative-block {
    display: grid;
    align-content: start;
    gap: 0.65rem;
  }

  .narrative-block__h {
    font-size: var(--step-h3);
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .decisions {
    display: grid;
    gap: 1.5rem;
  }

  .decisions .section__head {
    margin-bottom: 0;
  }

  .diagram-figure {
    display: grid;
    gap: 0.55rem;
    max-width: 780px;
  }

  .diagram-figure figcaption {
    color: var(--ink-faint);
  }

  .decisions__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .decision-card {
    display: grid;
    align-content: start;
    gap: 0.55rem;
    padding: clamp(1.15rem, 2.2vw, 1.55rem);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
  }

  .decision-card__idx {
    color: var(--ink-faint);
  }

  .decision-card__title {
    font-size: 1.08rem;
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  .decision-card__body {
    color: var(--ink-dim);
    font-size: 0.94rem;
  }

  .tradeoffs {
    display: grid;
    gap: 1.1rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--line);
  }

  .tradeoffs__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem 2.25rem;
  }

  .tradeoff-card {
    display: grid;
    align-content: start;
    gap: 0.45rem;
  }

  .tradeoff-card h3 {
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.01em;
  }

  .tradeoff-card p {
    color: var(--ink-dim);
    font-size: 0.94rem;
  }

  .code-section {
    display: grid;
    gap: 0.9rem;
  }

  .code-section__head {
    display: grid;
    gap: 0.45rem;
  }

  .code-section__caption {
    font-size: 0.92rem;
  }

  .code-box {
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
    overflow: hidden;
  }

  .code-box__bar {
    padding: 0.6rem 1rem;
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

  .outcomes__box {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: clamp(1.5rem, 3vw, 2.5rem);
    padding: clamp(1.25rem, 2.5vw, 1.85rem);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
  }

  .outcomes__text {
    margin-top: 0.6rem;
    font-size: 1rem;
    color: var(--ink);
  }

  .stack-pills {
    margin-top: 0.7rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .stack-pills li {
    padding: 0.24rem 0.58rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    color: var(--ink-dim);
    font-size: 0.68rem;
  }

  .next-card {
    display: grid;
    gap: 0.45rem;
    padding: clamp(1.2rem, 2.4vw, 1.75rem);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
    transition: border-color 0.2s var(--ease-out);
  }

  .next-card:hover {
    border-color: var(--line-strong);
  }

  .next-card__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .next-card__title {
    font-size: clamp(1.3rem, 2.5vw, 1.9rem);
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  .next-card__sub {
    color: var(--ink-dim);
  }

  @media (max-width: 960px) {
    .case-study__hero--split,
    .narrative-pair,
    .decisions__grid,
    .tradeoffs__grid,
    .outcomes__box,
    .highlights-band {
      grid-template-columns: 1fr;
    }

    .meta-strip,
    .metrics-band {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 560px) {
    .meta-strip,
    .metrics-band {
      grid-template-columns: 1fr;
    }
  }
</style>
