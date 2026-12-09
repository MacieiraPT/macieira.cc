<script lang="ts">
  import { SITE } from '#lib/data/site.ts';
  import { i18n } from '#lib/i18n/index.svelte.ts';
  import {
    PROJECTS,
    getFeaturedProjects,
    hasCaseStudyPage,
    resolveText,
  } from '#lib/data/projects.ts';
  import { NOTES } from '#lib/data/writing.ts';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import RetroAppleCanvas from '#lib/components/RetroAppleCanvas.svelte';
  import ProjectVisual from '#lib/components/ProjectVisual.svelte';
  import Icons from '#lib/components/Icons.svelte';

  const featuredProjects = getFeaturedProjects(4);
  const leadFeatured = featuredProjects.length % 2 === 1;

  let canonicalUrl = $derived(i18n.lang === 'pt' ? `${SITE.origin}/pt` : `${SITE.origin}/`);

  let personJsonLd = $derived(
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: SITE.author,
      alternateName: SITE.githubUser,
      url: canonicalUrl,
      nationality: 'PT',
      jobTitle: i18n.t.cv.roleTitle,
      email: SITE.email,
      sameAs: SITE.linkedinUrl ? [SITE.githubUrl, SITE.linkedinUrl] : [SITE.githubUrl],
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: 'Programador/a de Informática',
        credentialCategory: 'Professional certification',
        educationalLevel: 'Level 4, Quadro Nacional de Qualificações (EQF 4)',
        url: SITE.qualificationUrl,
      },
    })
  );
</script>

<SeoHead
  title={i18n.t.meta.homeTitle}
  description={i18n.t.meta.homeDescription}
  path="/"
  jsonLd={personJsonLd}
/>

<!-- HERO -->
<section class="hero wrap" aria-labelledby="hero-name">
  <div class="hero__grid">
    <div class="hero__copy">
      <div class="hero__topline mono">
        <span class="hero__region">{i18n.t.hero.regionLine}</span>
        <span class="hero__sep" aria-hidden="true">·</span>
        <span class="availability">
          <span class="availability__dot" aria-hidden="true"></span>
          <span>{i18n.t.hero.availabilityPill}</span>
        </span>
      </div>

      <h1 class="hero__name" id="hero-name">{i18n.t.hero.name}</h1>

      <div class="hero__lede">
        <p class="hero__lede-strong">{i18n.t.hero.ledeLead}</p>
        <p class="hero__lede-sub">{i18n.t.hero.ledeSub}</p>
      </div>

      <div class="hero__actions">
        <a class="btn btn--solid" href="#work">
          <span>{i18n.t.hero.primaryCta}</span>
        </a>
        <a class="btn btn--ghost" href={i18n.href('/cv')}>
          <Icons name="file-text" class="icon icon--sm" />
          <span>{i18n.t.hero.cvCta}</span>
        </a>
      </div>
    </div>

    <div class="hero__visual">
      <RetroAppleCanvas />
    </div>
  </div>
</section>

<!-- SELECTED WORK (curated featured subset, orphan-proof 1/2/3/4 grid) -->
<section class="section wrap" id="work" aria-labelledby="work-heading">
  <div class="section__head section-row">
    <div class="section-row__copy">
      <p class="section-label">{i18n.t.work.sectionLabel}</p>
      <h2 class="h2" id="work-heading">{i18n.t.work.heading}</h2>
    </div>
    <a class="inline-link mono" href={i18n.href('/work')}>
      <span>{i18n.t.work.archiveLink(PROJECTS.length)}</span>
      <Icons name="arrow-up-right" class="icon icon--sm" />
    </a>
  </div>

  <div class="work-grid">
    {#each featuredProjects as project, index (project.slug)}
      {@const featured = leadFeatured && index === 0}
      {@const hasStudy = hasCaseStudyPage(project)}
      {@const primaryHref = hasStudy ? i18n.href(`/work/${project.slug}`) : project.repoUrl}
      <article class="project-card" class:project-card--featured={featured}>
        <a
          class="project-card__visual"
          href={primaryHref}
          target={hasStudy ? undefined : '_blank'}
          rel={hasStudy ? undefined : 'noopener'}
          tabindex="-1"
          aria-hidden="true"
        >
          <ProjectVisual {project} />
        </a>

        <div class="project-card__body">
          <div class="project-card__meta mono">
            <span>{project.categoryLabel[i18n.lang]}</span>
            <span>{project.year}</span>
          </div>

          <h3 class="project-card__title">
            <a
              href={primaryHref}
              target={hasStudy ? undefined : '_blank'}
              rel={hasStudy ? undefined : 'noopener'}
            >
              {project.title}
            </a>
          </h3>

          <p class="project-card__summary">{project.summary[i18n.lang]}</p>

          <dl class="project-card__facts">
            {#each project.highlights.slice(0, 3) as item}
              <div>
                <dt class="mono">{resolveText(item.value, i18n.lang)}</dt>
                <dd>{item.label[i18n.lang]}</dd>
              </div>
            {/each}
          </dl>

          <div class="project-card__links">
            {#if hasStudy}
              <a
                class="project-link project-link--primary mono"
                href={i18n.href(`/work/${project.slug}`)}
              >
                <span>{i18n.t.work.caseStudyLink}</span>
                <Icons name="arrow-up-right" class="icon icon--sm" />
              </a>
            {:else}
              <a
                class="project-link project-link--primary mono"
                href={project.repoUrl}
                target="_blank"
                rel="noopener"
              >
                <Icons name="github" size={14} />
                <span>{project.repoName}</span>
                <Icons name="arrow-up-right" class="icon icon--sm" />
              </a>
            {/if}

            <div class="project-card__ext">
              {#if project.releaseUrl}
                <a
                  class="project-link mono"
                  href={project.releaseUrl}
                  target="_blank"
                  rel="noopener"
                >
                  <Icons name="download" size={13} />
                  <span>{project.releaseLabel ?? i18n.t.work.releaseLink}</span>
                </a>
              {/if}
              {#if hasStudy}
                <a class="project-link mono" href={project.repoUrl} target="_blank" rel="noopener">
                  <Icons name="github" size={14} />
                  <span>{i18n.t.work.sourceLink}</span>
                </a>
              {/if}
            </div>
          </div>
        </div>
      </article>
    {/each}
  </div>
</section>

<!-- WRITING / ENGINEERING NOTES -->
<section class="section wrap" id="writing" aria-labelledby="writing-heading">
  <div class="section__head section-row">
    <div class="section-row__copy">
      <p class="section-label">{i18n.t.writing.sectionLabel}</p>
      <h2 class="h2" id="writing-heading">{i18n.t.writing.heading}</h2>
      <p class="prose">{i18n.t.writing.intro}</p>
    </div>
    <a class="inline-link mono" href={i18n.href('/writing')}>
      <span>{i18n.t.writing.allNotesLink}</span>
      <Icons name="arrow-up-right" class="icon icon--sm" />
    </a>
  </div>

  <ol class="notes-list">
    {#each NOTES as note (note.slug)}
      <li>
        <a class="note-row" href={i18n.href(`/writing/${note.slug}`)}>
          <span class="note-row__date mono">{note.date}</span>
          <div class="note-row__body">
            <h3 class="note-row__title">{note.title[i18n.lang]}</h3>
            <p class="note-row__summary">{note.summary[i18n.lang]}</p>
          </div>
          <span class="note-row__meta mono">
            <span>{note.readTime[i18n.lang]}</span>
            <Icons name="arrow-up-right" class="icon icon--sm note-row__arrow" />
          </span>
        </a>
      </li>
    {/each}
  </ol>
</section>

<!-- BACKGROUND & STACK (flat, non-tabbed) -->
<section class="section wrap" id="about" aria-labelledby="about-heading">
  <div class="about-grid">
    <div class="about-col">
      <p class="section-label">{i18n.t.about.sectionLabel}</p>
      <h2 class="h2" id="about-heading">{i18n.t.about.heading}</h2>
      <p class="prose">{i18n.t.about.bodyPrimary}</p>
      <p class="prose">{i18n.t.about.bodySecondary}</p>

      <div class="credential">
        <p class="credential__label mono">{i18n.t.about.qualificationLabel}</p>
        <h3 class="credential__title">{i18n.t.about.qualificationTitle}</h3>
        <p class="credential__meta mono">{i18n.t.about.qualificationMeta}</p>
        <p class="credential__body">{i18n.t.about.qualificationBody}</p>
        <a
          class="inline-link mono credential__link"
          href={SITE.qualificationUrl}
          target="_blank"
          rel="noopener"
        >
          <span>{i18n.t.about.qualificationCta}</span>
          <Icons name="arrow-up-right" class="icon icon--sm" />
        </a>
      </div>
    </div>

    <dl class="stack-list">
      {#each i18n.t.about.stackGroups as group (group.label)}
        <div class="stack-list__row">
          <dt class="mono">{group.label}</dt>
          <dd>{group.items}</dd>
        </div>
      {/each}
    </dl>
  </div>
</section>

<style>
  /* Hero */
  .hero {
    padding-block: clamp(2.5rem, 6.5vh, 5rem) clamp(3.25rem, 7.5vh, 5.5rem);
  }

  .hero__grid {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    align-items: center;
    gap: clamp(2rem, 4.5vw, 4rem);
  }

  .hero__copy {
    display: grid;
    justify-items: start;
    gap: clamp(1rem, 2vh, 1.5rem);
  }

  .hero__topline {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    color: var(--ink-dim);
  }

  .hero__sep {
    color: var(--ink-faint);
  }

  .availability {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
    color: var(--ink);
  }

  .availability__dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--leaf-mid);
  }

  .hero__name {
    font-size: clamp(2.65rem, 6.2vw, 5.25rem);
    font-weight: 800;
    font-variation-settings: 'wdth' 114;
    line-height: 0.96;
    letter-spacing: -0.045em;
    margin-left: -0.025em;
    color: var(--ink);
    text-wrap: balance;
  }

  .hero__lede {
    display: grid;
    gap: 0.6rem;
    max-width: 50ch;
  }

  .hero__lede-strong {
    color: var(--ink);
    font-size: clamp(1.04rem, 1.15vw, 1.18rem);
    line-height: 1.5;
    text-wrap: pretty;
  }

  .hero__lede-sub {
    color: var(--ink-dim);
    font-size: 0.96rem;
    line-height: 1.55;
    text-wrap: pretty;
  }

  .hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
    margin-top: 0.25rem;
  }

  .hero__visual {
    width: 100%;
    display: grid;
    justify-items: center;
  }

  /* Shared section header row */
  .section-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1.25rem;
  }

  .section-row__copy {
    display: grid;
    gap: 0.75rem;
  }

  .inline-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--ink-dim);
    border-bottom: 1px solid var(--line);
    padding-bottom: 0.15rem;
    transition: color 0.2s var(--ease-out), border-color 0.2s var(--ease-out);
  }

  .inline-link:hover {
    color: var(--ink);
    border-color: var(--ink);
  }

  /* Selected Work */
  .work-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(1rem, 2vw, 1.5rem);
  }

  .project-card {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    padding: clamp(1.15rem, 2vw, 1.55rem);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-raise);
    transition: border-color 0.2s var(--ease-out);
  }

  .project-card:hover {
    border-color: var(--line-strong);
  }

  .project-card--featured {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(1.25rem, 3vw, 2.5rem);
    border-color: var(--line-strong);
  }

  .project-card__visual {
    display: block;
    border-radius: 8px;
  }

  .project-card__body {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    flex: 1;
  }

  .project-card__meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    color: var(--ink-faint);
  }

  .project-card__title {
    font-size: var(--step-h3);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.15;
  }

  .project-card--featured .project-card__title {
    font-size: clamp(1.35rem, 2vw, 1.75rem);
  }

  .project-card__title a:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-thickness: 1.5px;
  }

  .project-card__summary {
    color: var(--ink-dim);
    font-size: 0.94rem;
    line-height: 1.55;
  }

  .project-card__facts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
    padding-block: 0.75rem;
    border-block: 1px solid var(--line);
    margin-top: auto;
  }

  .project-card__facts dt {
    color: var(--ink);
    font-weight: 600;
    font-size: 0.78rem;
  }

  .project-card__facts dd {
    color: var(--ink-faint);
    font-size: 0.76rem;
    line-height: 1.35;
    margin-top: 0.15rem;
  }

  .project-card__links {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .project-card__ext {
    display: inline-flex;
    align-items: center;
    gap: 1rem;
  }

  .project-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--ink-dim);
    transition: color 0.2s var(--ease-out);
  }

  .project-link--primary {
    color: var(--ink);
    font-weight: 600;
  }

  .project-link:hover {
    color: var(--ink);
  }

  /* Writing notes list */
  .notes-list {
    display: grid;
    border-top: 1px solid var(--line);
  }

  .notes-list li {
    border-bottom: 1px solid var(--line);
  }

  .note-row {
    display: grid;
    grid-template-columns: 5.5rem minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 0.6rem 1.5rem;
    padding-block: 1.35rem;
    padding-inline: 0.5rem;
    margin-inline: -0.5rem;
    border-radius: 8px;
    transition: background-color 0.2s var(--ease-out);
  }

  .note-row:hover {
    background: var(--hover-wash);
  }

  .note-row__date {
    color: var(--ink-faint);
    font-variant-numeric: tabular-nums;
  }

  .note-row__body {
    display: grid;
    gap: 0.3rem;
  }

  .note-row__title {
    font-size: clamp(1.04rem, 1.35vw, 1.22rem);
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.3;
    color: var(--ink);
  }

  .note-row__summary {
    color: var(--ink-dim);
    font-size: 0.92rem;
    max-width: 64ch;
  }

  .note-row__meta {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--ink-faint);
    white-space: nowrap;
  }

  :global(.note-row__arrow) {
    transition: transform 0.2s var(--ease-out), color 0.2s var(--ease-out);
  }

  .note-row:hover :global(.note-row__arrow) {
    color: var(--ink);
    transform: translate(2px, -2px);
  }

  /* Background & stack */
  .about-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: clamp(2rem, 5vw, 4.5rem);
    align-items: start;
  }

  .about-col {
    display: grid;
    justify-items: start;
    gap: 1rem;
  }

  .credential {
    margin-top: 0.75rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--line);
    display: grid;
    justify-items: start;
    gap: 0.35rem;
    width: 100%;
  }

  .credential__label {
    color: var(--ink-faint);
    text-transform: uppercase;
    letter-spacing: 0.12em;
  }

  .credential__title {
    font-size: 1.08rem;
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  .credential__meta {
    color: var(--ink-dim);
  }

  .credential__body {
    color: var(--ink-dim);
    font-size: 0.92rem;
    max-width: 52ch;
    margin-top: 0.15rem;
  }

  .credential__link {
    margin-top: 0.35rem;
  }

  .stack-list {
    display: grid;
    border-top: 1px solid var(--line);
  }

  .stack-list__row {
    display: grid;
    gap: 0.45rem;
    padding-block: 1.15rem;
    border-bottom: 1px solid var(--line);
  }

  .stack-list__row dt {
    color: var(--ink);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .stack-list__row dd {
    color: var(--ink-dim);
    font-size: 0.95rem;
    line-height: 1.55;
  }

  /* Responsive */
  @media (max-width: 960px) {
    .hero__grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .work-grid,
    .project-card--featured,
    .about-grid {
      grid-template-columns: 1fr;
    }

    .note-row {
      grid-template-columns: 1fr;
      gap: 0.35rem;
    }
  }

  @media (max-width: 600px) {
    .project-card__facts {
      grid-template-columns: 1fr;
    }
  }
</style>
