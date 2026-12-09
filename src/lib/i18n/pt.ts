import type { TranslationShape } from './en.ts';

export const pt = {
  meta: {
    homeTitle: 'Rodrigo Macieira · Programador Full-Stack | macieira.cc',
    homeDescription:
      'Rodrigo Macieira (MacieiraPT): programador full-stack em Portugal. Aplicações desktop TypeScript/Electron, sistemas C#/.NET + SQL e desenvolvimento em C/C++, Java, Python, Kotlin e Rust.',
    ogLocale: 'pt_PT',
    ogLocaleAlt: 'en_GB',
    ogImageAlt: 'macieira.cc: Rodrigo Macieira, Programador Full-Stack, Portugal.',
    workTitle: 'Projetos Escolhidos | macieira.cc',
    workDescription:
      'Estudos de caso e arquivo de projetos incluindo EmuHub (TypeScript/Electron), SGEEP.Web (.NET 10 + PostgreSQL) e FinSight (ASP.NET Core + PostgreSQL).',
    writingTitle: 'Notas Técnicas | macieira.cc',
    writingDescription:
      'Notas de engenharia sobre WebGL nativo com dithering Bayer, persistência segura em Electron e desenvolvimento full-stack.',
    cvTitle: 'Currículo · Rodrigo Macieira | macieira.cc',
    cvDescription:
      'Currículo técnico de 1 página de Rodrigo Macieira: C#, TypeScript/JS, SQL, C/C++, Java, Python, Kotlin (Android Studio) e Rust.',
  },
  nav: {
    skip: 'Saltar para o conteúdo',
    brandAria: 'macieira.cc início',
    sectionsAria: 'Navegação principal',
    work: 'Projetos',
    writing: 'Notas',
    cv: 'CV',
    contact: 'Contacto',
    langAria: 'Selecionar idioma',
    githubAria: 'Perfil GitHub',
    themeToLightAria: 'Mudar para tema claro',
    themeToDarkAria: 'Mudar para tema escuro',
    menuOpenAria: 'Abrir ou fechar menu de navegação',
  },
  hero: {
    regionLine: 'Portugal · Remoto (UE)',
    availabilityPill: 'Disponível para propostas',
    name: 'Rodrigo Macieira',
    ledeLead:
      'Programador full-stack dedicado a aplicações desktop em TypeScript/Electron e sistemas web em C#/.NET com SQL.',
    ledeSub:
      'Macieira dá nome ao domínio e explica a maçã 3D interativa com dithering Bayer.',
    primaryCta: 'Projetos escolhidos',
    cvCta: 'Currículo / CV',
    shaderCanvasAria: 'Ilustração 3D interativa de maçã em estilo retro com dithering Bayer',
    shaderModeGroupAria: 'Modo de quantização de píxeis',
    shaderMode16: '16-bit',
    shaderMode8: '8-bit',
  },
  work: {
    sectionLabel: 'Projetos Escolhidos',
    heading: 'Sistemas publicados, com restrições e compromissos documentados.',
    archiveLink: (total: number) => `Todos os projetos (${total})`,
    archiveHeading: 'Projetos e Arquivo',
    archiveSub:
      'Estudos de caso detalhados sobre restrições, arquitetura e alternativas ponderadas, junto de outros projetos publicados.',
    filterGroupAria: 'Filtrar projetos por domínio',
    filterAll: (n: number) => `Todos (${n})`,
    moreProjectsHeading: 'Outros projetos',
    caseStudyLink: 'Estudo de caso',
    sourceLink: 'Código',
    releaseLink: 'Versão',
    backToWork: 'Voltar aos projetos',
    breadcrumbAria: 'Caminho de navegação',
    metricsHeading: 'Indicadores medidos',
    highlightsHeading: 'Arquitetura principal',
    architectureLabel: 'Arquitetura',
    diagramCaption: 'Esquema de arquitetura do sistema',
    tradeoffsHeading: 'Compromissos e alternativas ponderadas',
    codeHeading: 'Excerto de implementação',
    nextProject: 'Próximo estudo de caso',
    problemHeading: 'Problema',
    constraintsHeading: 'Restrições',
    decisionsHeading: 'Decisões principais',
    outcomesHeading: 'Resultado',
    metaRole: 'Função',
    metaYear: 'Ano',
    metaLicense: 'Licença',
    metaRepo: 'Repositório',
    metaStack: 'Stack',
    techStackAria: 'Tecnologias utilizadas',
  },
  writing: {
    sectionLabel: 'Notas',
    heading: 'Notas de engenharia',
    intro: 'Apontamentos técnicos curtos sobre decisões, compromissos e detalhes de implementação em código publicado.',
    allNotesLink: 'Todas as notas',
    readNote: 'Ler nota',
    backToWriting: 'Voltar às notas',
    empty: 'Mais notas em breve.',
  },
  about: {
    sectionLabel: 'Percurso',
    heading: 'Sistemas pragmáticos, fronteiras claras.',
    bodyPrimary:
      'Desenvolvo aplicações desktop em TypeScript e Electron, sistemas relacionais em C# / .NET com SQL e interfaces web leves com SvelteKit e WebGL nativo, apoiado numa base multi-linguagem em C, C++, Java, Python, Kotlin (Android Studio) e, recentemente, Rust.',
    bodySecondary:
      'Prefiro contratos explícitos, poucas dependências em runtime e software preparado para falhas de disco, validações exigentes e casos limite.',
    qualificationLabel: 'Qualificação',
    qualificationTitle: 'Programador de Informática',
    qualificationMeta: 'QNQ Nível 4 (EQF 4) · Catálogo Nacional de Qualificações (SNQ 7382)',
    qualificationBody:
      'Curso profissional de desenvolvimento de software concluído em três anos (C/C++, Java, C#, SQL, Python, Android em Kotlin e web) em paralelo com o ensino secundário.',
    qualificationCta: 'Referencial oficial (481040)',
    stackGroups: [
      {
        label: 'Linguagens',
        items: 'C#, TypeScript, JavaScript, SQL, C, C++, Java, Python, Kotlin, Rust (recente)',
      },
      {
        label: 'Web, Desktop e Mobile',
        items: 'ASP.NET Core MVC (.NET 8 / 10 LTS), Electron, SvelteKit, React, HTML / CSS, Android Studio (Kotlin)',
      },
      {
        label: 'Dados, Gráficos e Infra',
        items: 'PostgreSQL, EF Core, xUnit + Moq, WebGL Nativo / GLSL ES, Cloudflare Workers, GitHub Actions CI, Supabase Storage',
      },
    ],
  },
  footer: {
    sectionIndex: 'Contacto',
    heading: 'Disponível para equipas de engenharia e projetos freelance selecionados.',
    copyEmailAria: 'Copiar endereço de email',
    cvCta: 'Ver CV',
    githubCta: 'GitHub',
    locationLine: 'Lisboa, Portugal (WET/WEST)',
    colophonSource: 'Código',
    backToTop: 'Topo',
    copiedToast: (val: string) => `${val} copiado`,
    copyFailedToast: (val: string) => `Não foi possível copiar: ${val}`,
  },
  cv: {
    backHome: 'Voltar ao portfólio',
    printCta: 'Imprimir / Guardar PDF',
    roleTitle: 'Programador Full-Stack',
    location: 'Portugal · Remoto e Híbrido (UE / Fuso de Lisboa)',
    status: 'Disponível para equipas full-stack e projetos freelance selecionados',
    contactWeb: 'Web',
    contactEmail: 'Email',
    contactGitHub: 'GitHub',
    contactLinkedIn: 'LinkedIn',
    contactStatus: 'Estado',
    contactLanguages: 'Idiomas',
    languagesValue: 'Português (Nativo) · Inglês (Fluente)',
    summaryHeading: 'Perfil',
    summaryBody:
      'Programador full-stack em Portugal dedicado a aplicações desktop TypeScript / Electron, sistemas web em camadas com C# / .NET 10 e SQL e software web leve, com base multi-linguagem em C, C++, Java, Python, Kotlin (Android Studio) e, recentemente, Rust.',
    skillsHeading: 'Stack Técnica',
    skillGroups: [
      {
        label: 'Linguagens',
        items: 'C# · TypeScript / JavaScript · SQL · C · C++ · Java · Python · Kotlin · Rust (recente)',
      },
      {
        label: 'Web, Desktop e Mobile',
        items:
          'ASP.NET Core MVC (.NET 8 / 10 LTS) · Electron · SvelteKit · React · HTML / CSS · Android Studio (Kotlin)',
      },
      {
        label: 'Dados, Gráficos e Infra',
        items:
          'PostgreSQL · EF Core · xUnit + Moq · WebGL Nativo / GLSL ES · Cloudflare Workers · GitHub Actions CI',
      },
    ],
    projectsHeading: 'Projetos Principais',
    educationHeading: 'Qualificação',
    educationCredentialMeta: 'QNQ Nível 4 (EQF 4) · Catálogo Nacional de Qualificações (SNQ 7382)',
    ethosHeading: 'Práticas de Engenharia',
    principles: [
      {
        label: 'Fronteiras de sistema tipadas',
        detail:
          'Isolar I/O privilegiado atrás de contratos explícitos: contextBridge e lançamento sem shell em Electron, camadas limpas e autorização fail-closed em .NET.',
      },
      {
        label: 'Integridade de dados e tolerância a falhas',
        detail:
          'Projetar para falhas reais: escrita atómica via ficheiro temporário com cópia .bak, chaves estrangeiras Restrict no PostgreSQL, auditoria e testes xUnit.',
      },
      {
        label: 'Orçamentos leves de execução',
        detail:
          'Entregar dependências mínimas e medir arranque, memória heap e tamanho de bundle em vez de assumir valores por defeito.',
      },
    ],
  },
  errorPage: {
    code: 'Erro',
    title: 'Nada neste ramo.',
    body: 'Esta página não está aqui. A ligação pode estar desatualizada ou o endereço não existe.',
    homeCta: 'Voltar ao início',
    workCta: 'Projetos escolhidos',
  },
} as const satisfies TranslationShape;
