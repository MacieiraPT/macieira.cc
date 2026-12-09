export const en = {
  meta: {
    homeTitle: 'Rodrigo Macieira · Full-Stack Software Engineer | macieira.cc',
    homeDescription:
      'Rodrigo Macieira (MacieiraPT): Software engineer in Portugal building TypeScript/Electron desktop tools, C#/.NET + SQL systems, and cross-platform software across C/C++, Java, Python, Kotlin, and Rust.',
    ogLocale: 'en_GB',
    ogLocaleAlt: 'pt_PT',
    ogImageAlt: 'macieira.cc: Rodrigo Macieira, Full-Stack Software Engineer, Portugal.',
    workTitle: 'Selected Work | macieira.cc',
    workDescription:
      'Engineering case studies and project archive covering EmuHub (TypeScript/Electron), SGEEP.Web (.NET 10 + PostgreSQL), and FinSight (ASP.NET Core + PostgreSQL).',
    writingTitle: 'Writing & Engineering Notes | macieira.cc',
    writingDescription:
      'Technical notes on raw WebGL Bayer dithering, crash-safe Electron persistence, and pragmatic full-stack engineering.',
    cvTitle: 'CV · Rodrigo Macieira | macieira.cc',
    cvDescription:
      'Printable 1-page CV for Rodrigo Macieira: C#, TypeScript/JS, SQL, C/C++, Java, Python, Kotlin (Android Studio), and Rust.',
  },
  nav: {
    skip: 'Skip to content',
    brandAria: 'macieira.cc home',
    sectionsAria: 'Primary navigation',
    work: 'Work',
    writing: 'Writing',
    cv: 'CV',
    contact: 'Contact',
    langAria: 'Language selector',
    githubAria: 'GitHub profile',
    themeToLightAria: 'Switch to light theme',
    themeToDarkAria: 'Switch to dark theme',
    menuOpenAria: 'Toggle navigation menu',
  },
  hero: {
    regionLine: 'Portugal · Remote (EU)',
    availabilityPill: 'Available for work',
    name: 'Rodrigo Macieira',
    ledeLead:
      'Full-stack software engineer building TypeScript/Electron desktop tools and C#/.NET + SQL systems.',
    ledeSub:
      'Macieira means apple tree in Portuguese, hence the interactive Bayer-dithered apple.',
    primaryCta: 'Selected work',
    cvCta: 'CV / Resume',
    shaderCanvasAria: 'Interactive retro 3D apple rendered with Bayer ordered dithering',
    shaderModeGroupAria: 'Pixel quantization mode',
    shaderMode16: '16-bit',
    shaderMode8: '8-bit',
  },
  work: {
    sectionLabel: 'Selected Work',
    heading: 'Shipped systems, documented with constraints and trade-offs.',
    archiveLink: (total: number) => `All work (${total})`,
    archiveHeading: 'Work & Archive',
    archiveSub:
      'Selected case studies documenting domain constraints, architecture decisions, and trade-offs, alongside smaller shipped projects.',
    filterGroupAria: 'Filter projects by domain',
    filterAll: (n: number) => `All (${n})`,
    moreProjectsHeading: 'More projects',
    caseStudyLink: 'Case study',
    sourceLink: 'Source',
    releaseLink: 'Release',
    backToWork: 'Back to work',
    breadcrumbAria: 'Breadcrumb',
    metricsHeading: 'Benchmarked indicators',
    highlightsHeading: 'Key architecture',
    architectureLabel: 'Architecture',
    diagramCaption: 'System architecture schematic',
    tradeoffsHeading: 'Trade-offs & alternatives considered',
    codeHeading: 'Implementation excerpt',
    nextProject: 'Next case study',
    problemHeading: 'Problem',
    constraintsHeading: 'Constraints',
    decisionsHeading: 'Key decisions',
    outcomesHeading: 'Outcome',
    metaRole: 'Role',
    metaYear: 'Year',
    metaLicense: 'License',
    metaRepo: 'Repository',
    metaStack: 'Stack',
    techStackAria: 'Tech stack',
  },
  writing: {
    sectionLabel: 'Writing',
    heading: 'Engineering notes',
    intro: 'Short technical write-ups on decisions, trade-offs, and implementation details from shipped code.',
    allNotesLink: 'All notes',
    readNote: 'Read note',
    backToWriting: 'Back to writing',
    empty: 'More notes coming soon.',
  },
  about: {
    sectionLabel: 'Background',
    heading: 'Pragmatic systems, clear boundaries.',
    bodyPrimary:
      'I build desktop tools in TypeScript and Electron, relational web systems in C# / .NET and SQL, and lean web interfaces with SvelteKit and raw WebGL, backed by a multi-language foundation across C, C++, Java, Python, Kotlin (Android Studio), and recently Rust.',
    bodySecondary:
      'I prefer explicit contracts, small runtime footprints, and software that handles disk failures, validation edge cases, and concurrency calmly rather than assuming happy paths.',
    qualificationLabel: 'Qualification',
    qualificationTitle: 'Programador de Informática',
    qualificationMeta: 'EQF Level 4 · Quadro Nacional de Qualificações (SNQ 7382)',
    qualificationBody:
      'Three-year Portuguese vocational software engineering track covering C/C++, Java, C#, SQL, Python, Android (Kotlin), and web engineering alongside full secondary education.',
    qualificationCta: 'Official syllabus (481040)',
    stackGroups: [
      {
        label: 'Languages',
        items: 'C#, TypeScript, JavaScript, SQL, C, C++, Java, Python, Kotlin, Rust (recent)',
      },
      {
        label: 'Web, Desktop & Mobile',
        items: 'ASP.NET Core MVC (.NET 8 / 10 LTS), Electron, SvelteKit, React, HTML / CSS, Android Studio (Kotlin)',
      },
      {
        label: 'Data, Graphics & Infra',
        items: 'PostgreSQL, EF Core, xUnit + Moq, Raw WebGL / GLSL ES, Cloudflare Workers, GitHub Actions CI, Supabase Storage',
      },
    ],
  },
  footer: {
    sectionIndex: 'Contact',
    heading: 'Open to full-stack engineering roles and select freelance work.',
    copyEmailAria: 'Copy email address',
    cvCta: 'Read CV',
    githubCta: 'GitHub',
    locationLine: 'Lisbon, Portugal (WET/WEST)',
    colophonSource: 'Source',
    backToTop: 'Back to top',
    copiedToast: (val: string) => `Copied ${val}`,
    copyFailedToast: (val: string) => `Copy failed: ${val}`,
  },
  cv: {
    backHome: 'Back to portfolio',
    printCta: 'Print / Save PDF',
    roleTitle: 'Full-Stack Software Engineer',
    location: 'Portugal · Remote & Hybrid (EU / Lisbon TZ)',
    status: 'Available for full-stack roles and select freelance',
    contactWeb: 'Web',
    contactEmail: 'Email',
    contactGitHub: 'GitHub',
    contactLinkedIn: 'LinkedIn',
    contactStatus: 'Status',
    contactLanguages: 'Languages',
    languagesValue: 'Portuguese (Native) · English (Fluent)',
    summaryHeading: 'Profile',
    summaryBody:
      'Full-stack software engineer in Portugal building TypeScript / Electron desktop tools, layered C# / .NET 10 + SQL web systems, and lean web software, with multi-language experience across C, C++, Java, Python, Kotlin (Android Studio), and recently Rust.',
    skillsHeading: 'Technical Stack',
    skillGroups: [
      {
        label: 'Languages',
        items: 'C# · TypeScript / JavaScript · SQL · C · C++ · Java · Python · Kotlin · Rust (recent)',
      },
      {
        label: 'Web, Desktop & Mobile',
        items:
          'ASP.NET Core MVC (.NET 8 / 10 LTS) · Electron · SvelteKit · React · HTML / CSS · Android Studio (Kotlin)',
      },
      {
        label: 'Data, Graphics & Infra',
        items:
          'PostgreSQL · EF Core · xUnit + Moq · Raw WebGL / GLSL ES · Cloudflare Workers · GitHub Actions CI',
      },
    ],
    projectsHeading: 'Selected Engineering Work',
    educationHeading: 'Qualification',
    educationCredentialMeta: 'EQF Level 4 · Quadro Nacional de Qualificações (SNQ 7382)',
    ethosHeading: 'Engineering Practices',
    principles: [
      {
        label: 'Typed system boundaries',
        detail:
          'Isolate privileged I/O behind explicit contracts: contextBridge IPC and shell-free argv spawning in Electron, layered solutions and fail-closed authorization policies in .NET.',
      },
      {
        label: 'Data integrity & crash safety',
        detail:
          'Design for disk and workflow failure: atomic temp-file writes with .bak recovery, PostgreSQL Restrict foreign keys, audit trails, and automated xUnit suites.',
      },
      {
        label: 'Lean runtime budgets',
        detail:
          'Ship minimal dependencies and measure real startup, heap, and bundle footprints rather than assuming defaults.',
      },
    ],
  },
  errorPage: {
    code: 'Error',
    title: 'Nothing on this branch.',
    body: "That page isn't here. The link may be outdated, or the route doesn't exist.",
    homeCta: 'Return home',
    workCta: 'Selected work',
  },
} as const;

type DeepWiden<T> = T extends (...args: infer A) => infer R
  ? (...args: A) => R extends string ? string : R
  : T extends string
    ? string
    : T extends readonly (infer U)[]
      ? readonly DeepWiden<U>[]
      : T extends object
        ? { readonly [K in keyof T]: DeepWiden<T[K]> }
        : T;

export type TranslationShape = DeepWiden<typeof en>;
