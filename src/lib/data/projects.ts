export type ProjectCategory = 'desktop' | 'web' | 'systems' | 'mobile' | 'graphics';

export type ProjectSchematicId = 'emuhub' | 'sgeep' | 'finsight';

export interface LocalizedText {
  en: string;
  pt: string;
}

export interface ProjectHighlight {
  value: string | LocalizedText;
  label: LocalizedText;
}

export interface ProjectDecision {
  title: LocalizedText;
  body: LocalizedText;
}

export interface ProjectCodeSample {
  filename: string;
  caption: LocalizedText;
  code: string;
}

export function resolveText(value: string | LocalizedText, lang: 'en' | 'pt'): string {
  return typeof value === 'string' ? value : value[lang];
}

export interface Project {
  /** URL slug for /work/[slug] (any unique URL-safe identifier) */
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  /** Pin to homepage Selected Work (keep 3 or 4 featured for clean grid balance) */
  featured?: boolean;
  /** Set false for smaller repos/experiments that link directly to GitHub without a /work/[slug] page */
  hasCaseStudy?: boolean;
  role: LocalizedText;
  repoUrl: string;
  repoName: string;
  releaseUrl?: string;
  releaseLabel?: string;
  liveUrl?: string;
  /** Optional real app screenshot path under /assets/projects/... */
  screenshot?: string;
  screenshotAlt?: LocalizedText;
  /** Optional bespoke architecture schematic ID; falls back to an auto-generated card when omitted */
  schematic?: ProjectSchematicId;
  license: string;
  headline: LocalizedText;
  summary: LocalizedText;
  problem?: LocalizedText;
  constraints?: LocalizedText;
  stack: string[];
  /** True measured runtime/build benchmarks (only populated where actually benchmarked) */
  measuredMetrics?: ProjectHighlight[];
  /** Concise factual architecture highlights shown on cards, overview, and CV */
  highlights: ProjectHighlight[];
  decisions?: ProjectDecision[];
  tradeoffs?: ProjectDecision[];
  codeSample?: ProjectCodeSample;
  outcomes: LocalizedText;
  seoTitle?: LocalizedText;
  seoDescription?: LocalizedText;
}

export const CATEGORY_LABELS: Record<ProjectCategory, LocalizedText> = {
  desktop: { en: 'Desktop', pt: 'Desktop' },
  web: { en: 'Web & Backend', pt: 'Web e Backend' },
  systems: { en: 'Systems & CLI', pt: 'Sistemas e CLI' },
  mobile: { en: 'Mobile', pt: 'Mobile' },
  graphics: { en: 'Graphics', pt: 'Gráficos' },
};

export const PROJECTS: Project[] = [
  {
    slug: 'emuhub',
    title: 'EmuHub',
    year: '2026',
    category: 'desktop',
    categoryLabel: {
      en: 'Desktop · TypeScript & Electron',
      pt: 'Desktop · TypeScript e Electron',
    },
    featured: true,
    hasCaseStudy: true,
    schematic: 'emuhub',
    role: {
      en: 'Sole developer · TypeScript & Electron',
      pt: 'Programador único · TypeScript e Electron',
    },
    repoUrl: 'https://github.com/MacieiraPT/EmuHub',
    repoName: 'MacieiraPT/EmuHub',
    releaseUrl: 'https://github.com/MacieiraPT/EmuHub/releases/tag/1.2.0',
    releaseLabel: 'v1.2.0',
    license: 'MIT',
    headline: {
      en: 'Cross-platform desktop launcher centralizing installed emulators across 55 playable consoles.',
      pt: 'Launcher desktop multiplataforma que reúne emuladores instalados para 55 consolas jogáveis.',
    },
    summary: {
      en: 'Organizes local emulators across 55 consoles, launches processes strictly via OS argument vectors without a shell, and guards user libraries with atomic JSON backup and recovery.',
      pt: 'Organiza emuladores locais para 55 consolas, lança processos estritamente por vetores de argumentos do SO sem shell e protege bibliotecas com persistência JSON atómica e recuperação.',
    },
    problem: {
      en: 'Managing standalone emulators across dozens of consoles leads to scattered executables, fragile command-line flags, broken paths when tools move, and corrupted JSON configs after unexpected crashes.',
      pt: 'Gerir emuladores independentes para dezenas de consolas resulta em executáveis dispersos, argumentos frágeis em linha de comandos, caminhos quebrados quando ferramentas mudam de sítio e ficheiros JSON corrompidos após falhas.',
    },
    constraints: {
      en: 'Never bundle third-party emulator binaries, exclude systems without working commercial emulation, eliminate shell string interpolation on launch paths, and keep cold start plus renderer memory tight across Windows, macOS, and Linux.',
      pt: 'Nunca incluir binários de emuladores de terceiros, excluir sistemas sem emulação comercial viável, eliminar interpolação de shell nos lançamentos e manter arranque rápido e memória reduzida em Windows, macOS e Linux.',
    },
    stack: ['TypeScript 5.9', 'Electron 44', 'React 19', 'Vite 7', 'electron-vite 5', 'electron-builder 26'],
    measuredMetrics: [
      {
        value: '0.7–0.9 s',
        label: { en: 'Cold launch to painted 55-console grid', pt: 'Arranque até à grelha de 55 consolas' },
      },
      {
        value: '~9.5 MB',
        label: { en: 'Chromium renderer heap footprint', pt: 'Consumo de memória heap no renderer' },
      },
      {
        value: '90 kB gz',
        label: { en: 'Renderer JS bundle (312 kB raw)', pt: 'Bundle JS do renderer (312 kB raw)' },
      },
      {
        value: { en: '55 consoles', pt: '55 consolas' },
        label: { en: 'Playable systems with custom SVG artwork', pt: 'Sistemas jogáveis com ilustrações SVG próprias' },
      },
    ],
    highlights: [
      {
        value: '0.7–0.9 s',
        label: { en: 'Cold boot', pt: 'Arranque' },
      },
      {
        value: '~9.5 MB',
        label: { en: 'Renderer heap', pt: 'Heap renderer' },
      },
      {
        value: { en: '55 consoles', pt: '55 consolas' },
        label: { en: 'Playable catalog', pt: 'Catálogo jogável' },
      },
    ],
    decisions: [
      {
        title: {
          en: 'Three-process isolation with typed IPC',
          pt: 'Isolamento em três processos com IPC tipado',
        },
        body: {
          en: 'Filesystem access, executable inspection, and process spawning stay confined to src/main. The unprivileged React renderer communicates solely through an explicit contextBridge contract in src/preload/index.ts.',
          pt: 'O acesso ao sistema de ficheiros, verificação de executáveis e lançamento de processos ficam confinados a src/main. O renderer React comunica apenas por um contrato contextBridge em src/preload/index.ts.',
        },
      },
      {
        title: {
          en: 'Shell-free OS argument-vector spawning',
          pt: 'Lançamento sem shell por vetor de argumentos',
        },
        body: {
          en: 'Executable paths and arguments pass directly to child_process.spawn with shell: false, detached: true, and child.unref(), rejecting null bytes and shell metacharacter interpretation.',
          pt: 'Executáveis e argumentos passam diretamente para child_process.spawn com shell: false, detached: true e child.unref(), rejeitando bytes nulos e interpretação de shell.',
        },
      },
      {
        title: {
          en: 'Atomic JSON store with quarantine recovery',
          pt: 'Persistência JSON atómica com quarentena',
        },
        body: {
          en: 'JsonStore serializes writes through a promise queue, writes to .tmp-<pid>, preserves the last good file as .bak, swaps atomically via fs.rename, and moves unreadable files aside as .corrupt-<timestamp>.',
          pt: 'JsonStore serializa escritas numa fila de promises, grava em .tmp-<pid>, mantém o último estado válido em .bak, substitui atomicamente por fs.rename e preserva ficheiros inválidos em .corrupt-<timestamp>.',
        },
      },
      {
        title: {
          en: 'Lean renderer budget and GPU discipline',
          pt: 'Renderer leve e disciplina de GPU',
        },
        body: {
          en: 'A minimal 3-route hash router replaces router bloat, console cards use CSS content-visibility, continuous backdrop blurs are avoided, and executable checks run on trailing-edge debounces.',
          pt: 'Um router hash mínimo de 3 rotas evita dependências pesadas, os cartões usam content-visibility, não há blurs contínuos e as verificações de executáveis usam debounce.',
        },
      },
    ],
    tradeoffs: [
      {
        title: {
          en: 'Electron over Tauri',
          pt: 'Electron em vez de Tauri',
        },
        body: {
          en: 'Bundling Chromium yields a larger installer than Tauri, but guarantees identical rendering across Windows, macOS, and Linux without OS WebView discrepancies and lets shared, main, and renderer share one strict TypeScript codebase.',
          pt: 'Incluir o Chromium aumenta o instalador face ao Tauri, mas garante renderização idêntica em Windows, macOS e Linux sem diferenças de WebView nativas e mantém shared, main e renderer numa única base TypeScript.',
        },
      },
      {
        title: {
          en: 'Atomic JSON files over embedded SQLite',
          pt: 'Ficheiros JSON atómicos em vez de SQLite',
        },
        body: {
          en: 'A launcher stores tens of kilobytes of configuration rather than relational history. Atomic JSON files avoid native ABI rebuilds across Electron upgrades and make backup/restore exports trivially portable and inspectable.',
          pt: 'Um launcher guarda dezenas de kilobytes de configuração e não histórico relacional. JSON atómico evita recompilações nativas de ABI entre versões do Electron e torna exportação e restauro diretos e inspecionáveis.',
        },
      },
    ],
    codeSample: {
      filename: 'src/main/services/jsonStore.ts',
      caption: {
        en: 'Serialized atomic write path: temp file with 0600 permissions, .bak snapshot of the prior good file, and atomic rename with temp cleanup on failure.',
        pt: 'Escrita atómica serializada: ficheiro temporário com permissões 0600, cópia .bak do estado anterior válido e substituição atómica com limpeza em caso de erro.',
      },
      code: `private persist(data: T): Promise<void> {
  const run = this.writeQueue.then(() => this.writeAtomic(data))
  this.writeQueue = run.catch(() => undefined)
  return run
}

private async writeAtomic(data: T): Promise<void> {
  const dir = path.dirname(this.options.filePath)
  await fs.mkdir(dir, { recursive: true })

  const temp = \`\${this.options.filePath}.tmp-\${process.pid}\`
  const payload = \`\${JSON.stringify(data, null, 2)}\\n\`

  try {
    await fs.writeFile(temp, payload, { encoding: 'utf8', mode: 0o600 })
    if (await pathExists(this.options.filePath)) {
      await fs.copyFile(this.options.filePath, this.backupPath).catch(() => undefined)
    }
    await fs.rename(temp, this.options.filePath)
  } catch (error) {
    await fs.rm(temp, { force: true }).catch(() => undefined)
    throw error
  }
}`,
    },
    outcomes: {
      en: 'Ships cross-platform installers (v1.2.0) hitting sub-second startup and ~3 ms idle CPU over 3 seconds while protecting local libraries against power loss or moved executables.',
      pt: 'Publica instaladores multiplataforma (v1.2.0) com arranque abaixo de 1 segundo e ~3 ms de CPU em 3 segundos de repouso, protegendo bibliotecas locais contra falhas ou executáveis movidos.',
    },
    seoTitle: {
      en: 'EmuHub Case Study · Desktop Electron Architecture | macieira.cc',
      pt: 'EmuHub · Estudo de Caso Arquitetura Electron | macieira.cc',
    },
    seoDescription: {
      en: 'Engineering case study for EmuHub: TypeScript/Electron launcher across 55 consoles, shell-free argv spawning, atomic JSON recovery, and 9.5 MB heap budget.',
      pt: 'Estudo de caso do EmuHub: launcher TypeScript/Electron para 55 consolas com lançamento sem shell, persistência JSON atómica e 9.5 MB de heap.',
    },
  },
  {
    slug: 'sgeep',
    title: 'SGEEP.Web',
    year: '2026',
    category: 'web',
    categoryLabel: {
      en: 'Full-Stack Web · .NET 10',
      pt: 'Web Full-Stack · .NET 10',
    },
    featured: true,
    hasCaseStudy: true,
    schematic: 'sgeep',
    role: {
      en: 'Sole developer · C# / .NET 10 / PostgreSQL',
      pt: 'Programador único · C# / .NET 10 / PostgreSQL',
    },
    repoUrl: 'https://github.com/MacieiraPT/SGEEP.Web',
    repoName: 'MacieiraPT/SGEEP.Web',
    license: 'Open Source',
    headline: {
      en: 'Multi-role internship administration platform for Portuguese vocational schools (FCT).',
      pt: 'Plataforma de gestão de estágios (FCT) para escolas profissionais portuguesas.',
    },
    summary: {
      en: 'Structured across 4 layered .NET 10 projects with ASP.NET Core MVC, PostgreSQL 16, private Supabase Storage signed URLs, 5 permission scopes, PDF/Excel reporting, and GitHub Actions CI.',
      pt: 'Estruturada em 4 projetos .NET 10 em camadas com ASP.NET Core MVC, PostgreSQL 16, Supabase Storage privado com URLs assinados, 5 âmbitos de permissão, relatórios PDF/Excel e CI no GitHub Actions.',
    },
    problem: {
      en: 'Vocational internship programs (FCT) coordinate course directors, supervising teachers, students, and company tutors across scattered spreadsheets, emailed reports, and manual monthly hour sheets.',
      pt: 'A Formação em Contexto de Trabalho (FCT) obriga diretores de curso, orientadores, alunos e tutores de empresa a coordenar folhas soltas, relatórios por email e registos manuais de horas.',
    },
    constraints: {
      en: 'Enforce fail-closed per-role visibility with zero self-registration, validate Portuguese NIF modulo-11 checksums and uploaded file magic bytes, cap daily logs at 16 h, and keep student PDF/DOCX reports private.',
      pt: 'Garantir controlo de acesso fail-closed sem auto-registo, validar dígitos de controlo NIF módulo 11 e magic bytes de ficheiros, limitar registos a 16 h/dia e manter relatórios de alunos privados.',
    },
    stack: [
      'C#',
      '.NET 10 LTS',
      'ASP.NET Core MVC',
      'EF Core 10',
      'PostgreSQL 16',
      'Supabase Storage',
      'QuestPDF',
      'ClosedXML',
      'MailKit',
      'xUnit + Moq',
    ],
    highlights: [
      {
        value: { en: '4 layers', pt: '4 camadas' },
        label: { en: 'Core, Infrastructure, Web & Tests', pt: 'Core, Infrastructure, Web e Tests' },
      },
      {
        value: { en: '5 scopes', pt: '5 âmbitos' },
        label: { en: 'Admin, Director, Teacher, Student, Company', pt: 'Admin, Diretor, Docente, Aluno, Empresa' },
      },
      {
        value: { en: 'Signed URLs', pt: 'URLs assinados' },
        label: { en: 'Private bucket (60 s TTL) + magic-byte checks', pt: 'Bucket privado (60 s TTL) e magic bytes' },
      },
    ],
    decisions: [
      {
        title: {
          en: 'Four-project layered solution with pure domain core',
          pt: 'Solução em quatro projetos com domínio isolado',
        },
        body: {
          en: 'SGEEP.Core holds zero-dependency entities and enums; SGEEP.Infrastructure owns EF Core 10 DbContext, seeding, and PostgreSQL migrations; SGEEP.Web hosts 16 MVC controllers, middleware, and services; SGEEP.Tests verifies rules with xUnit and Moq.',
          pt: 'SGEEP.Core mantém entidades e enums sem dependências; SGEEP.Infrastructure gere o DbContext EF Core 10 e migrações PostgreSQL; SGEEP.Web aloja 16 controllers MVC, middleware e serviços; SGEEP.Tests valida regras com xUnit e Moq.',
        },
      },
      {
        title: {
          en: 'Fail-closed authorization and domain workflow guards',
          pt: 'Autorização fail-closed e regras de ciclo de vida',
        },
        body: {
          en: 'Accounts are provisioned only by admins or course directors with mandatory first-login password rotation. Queries scope strictly to ownership and active status, while internship completion enforces end dates, minimum validated hours, and approved reports.',
          pt: 'As contas são criadas apenas por administradores ou diretores de curso com troca obrigatória de palavra-passe no 1.º acesso. Queries validam propriedade e estado ativo, e a conclusão exige data de fim, horas mínimas validadas e relatório aprovado.',
        },
      },
      {
        title: {
          en: 'Hardened auth, strict CSP, and private report storage',
          pt: 'Autenticação reforçada, CSP estrita e storage privado',
        },
        body: {
          en: 'Combines 10 req/min IP login throttling, 5-failure lockout, security-stamp revalidation every 5 minutes, SRI-pinned CDN assets, NIF modulo-11 checks, magic-byte inspection (up to 10 MB), and 60-second signed Supabase Storage URLs.',
          pt: 'Combina rate limiting de 10 pedidos/min no login, bloqueio após 5 falhas, revalidação de security stamp a cada 5 minutos, ativos com SRI, validação NIF módulo 11, magic bytes (até 10 MB) e URLs assinados de 60 s no Supabase Storage.',
        },
      },
      {
        title: {
          en: 'Bulk RFC-4180 import, PDF/Excel exports, and CI auditing',
          pt: 'Importação em massa, PDF/Excel e auditoria em CI',
        },
        body: {
          en: 'Supports bulk student/teacher CSV and XLSX imports, role-scoped QuestPDF and ClosedXML exports, MailKit TLS notifications, full audit logs with IP tracking, and GitHub Actions CI running tests plus transitive NuGet vulnerability audits.',
          pt: 'Suporta importação CSV/XLSX de alunos e docentes, exportação filtrada em QuestPDF e ClosedXML, notificações MailKit com TLS, auditoria com IP e pipeline GitHub Actions com testes e auditoria de pacotes NuGet.',
        },
      },
    ],
    tradeoffs: [
      {
        title: {
          en: 'Server-rendered ASP.NET Core MVC over a separate SPA',
          pt: 'ASP.NET Core MVC no servidor em vez de SPA separada',
        },
        body: {
          en: 'School administration revolves around tables, forms, role filters, and formal PDF/Excel exports. Keeping rendering on the server avoids duplicating authorization state in a client store and makes a strict zero-inline-script CSP straightforward.',
          pt: 'A gestão escolar assenta em tabelas, formulários, filtros por perfil e relatórios formais. Renderizar no servidor evita duplicar estado de autorização no cliente e simplifica uma CSP estrita sem scripts inline.',
        },
      },
      {
        title: {
          en: 'Private object storage + signed URLs over database BLOBs',
          pt: 'Object storage privado com URLs assinados em vez de BLOBs',
        },
        body: {
          en: 'Storing 10 MB PDF/DOCX reports in PostgreSQL bloats backups and RAM; writing to local disk breaks across PaaS redeploys. A private Supabase Storage bucket with 60-second signed URLs isolates binary payloads while keeping access server-gated.',
          pt: 'Guardar relatórios de 10 MB no PostgreSQL sobrecarrega backups e memória, e disco local perde ficheiros em PaaS. Um bucket privado com URLs assinados de 60 segundos isola binários mantendo o controlo no servidor.',
        },
      },
    ],
    outcomes: {
      en: 'Replaces error-prone spreadsheets with an auditable .NET 10 platform covering hour logging, rejections/resubmissions, private report storage, final grading, and automated CI checks.',
      pt: 'Substitui folhas soltas por uma plataforma .NET 10 auditável que cobre registo e validação de horas, ressubmissão, relatórios privados, avaliação final e validação contínua em CI.',
    },
    seoTitle: {
      en: 'SGEEP.Web Case Study · .NET 10 & PostgreSQL Architecture | macieira.cc',
      pt: 'SGEEP.Web · Estudo de Caso .NET 10 e PostgreSQL | macieira.cc',
    },
    seoDescription: {
      en: 'Architecture breakdown of SGEEP.Web: C#/.NET 10 MVC internship platform on PostgreSQL 16 with 5 role scopes, Supabase Storage signed URLs, QuestPDF, ClosedXML, and xUnit CI.',
      pt: 'Arquitetura da SGEEP.Web: plataforma .NET 10 MVC em PostgreSQL 16 com 5 âmbitos de permissão, URLs assinados Supabase Storage, QuestPDF, ClosedXML e testes xUnit em CI.',
    },
  },
  {
    slug: 'finsight',
    title: 'FinSight',
    year: '2026',
    category: 'web',
    categoryLabel: {
      en: 'Full-Stack Web · .NET 8',
      pt: 'Web Full-Stack · .NET 8',
    },
    featured: true,
    hasCaseStudy: true,
    schematic: 'finsight',
    role: {
      en: 'Sole developer · C# / .NET 8 / PostgreSQL 16',
      pt: 'Programador único · C# / .NET 8 / PostgreSQL 16',
    },
    repoUrl: 'https://github.com/MacieiraPT/FinSight',
    repoName: 'MacieiraPT/FinSight',
    license: 'MIT',
    headline: {
      en: 'Self-hostable personal expense, monthly budget, and spending analytics platform.',
      pt: 'Plataforma auto-alojável de despesas pessoais, orçamentos mensais e análise financeira.',
    },
    summary: {
      en: 'Pairs ASP.NET Core 8 MVC and PostgreSQL 16 with per-user query isolation, Restrict-delete foreign keys, Google OAuth + QR TOTP 2FA, 6-month Chart.js trends, and filter-consistent Excel exports.',
      pt: 'Combina ASP.NET Core 8 MVC e PostgreSQL 16 com isolamento por utilizador, chaves estrangeiras Restrict, Google OAuth + 2FA TOTP por QR, tendências Chart.js a 6 meses e exportação Excel consistente com filtros.',
    },
    problem: {
      en: 'Consumer expense trackers often push sensitive spending data into opaque third-party clouds or disconnect visual dashboards from the spreadsheets users export for accounting.',
      pt: 'Ferramentas comuns de gestão financeira expõem dados sensíveis em serviços de terceiros ou separam os gráficos do painel dos ficheiros exportados para controlo contabilístico.',
    },
    constraints: {
      en: 'Scope every entity query strictly to the authenticated user, prevent orphaned historical transactions when categories are edited, support Google SSO alongside QR TOTP 2FA, and keep exports aligned with dashboard filters.',
      pt: 'Restringir todas as queries ao utilizador autenticado, impedir transações órfãs ao gerir categorias, suportar Google SSO com 2FA TOTP por QR e manter exportações alinhadas com os filtros do ecrã.',
    },
    stack: [
      'C#',
      '.NET 8',
      'ASP.NET Core MVC',
      'EF Core 8',
      'PostgreSQL 16',
      'Google OAuth',
      'QRCoder',
      'ClosedXML',
      'Chart.js',
    ],
    highlights: [
      {
        value: { en: 'Restrict FKs', pt: 'Chaves Restrict' },
        label: { en: 'User-scoped queries + no cascade data loss', pt: 'Filtros por utilizador sem perdas em cascata' },
      },
      {
        value: 'OAuth + 2FA',
        label: { en: 'Google SSO paired with QR TOTP enrollment', pt: 'Google SSO combinado com 2FA TOTP por QR' },
      },
      {
        value: 'CSV + .xlsx',
        label: { en: 'Shared filter predicates across charts & exports', pt: 'Predicados partilhados entre gráficos e exportação' },
      },
    ],
    decisions: [
      {
        title: {
          en: 'Per-user isolation and Restrict delete integrity',
          pt: 'Isolamento por utilizador e integridade Restrict',
        },
        body: {
          en: 'Despesa, Categoria, Orcamento, and UserProfile bind to UserId predicates at every action. Categories enforce per-user uniqueness and DeleteBehavior.Restrict so historical ledger rows are never silently dropped.',
          pt: 'Despesa, Categoria, Orcamento e UserProfile vinculam-se a predicados de UserId em cada ação. Categorias têm unicidade por utilizador e DeleteBehavior.Restrict para proteger o histórico.',
        },
      },
      {
        title: {
          en: 'Multi-provider auth with in-app QR TOTP onboarding',
          pt: 'Autenticação multi-provedor com 2FA QR integrado',
        },
        body: {
          en: 'Combines ASP.NET Core Identity email/password login with Google OAuth single-sign-on and QR-code TOTP two-factor enrollment generated locally via QRCoder.',
          pt: 'Combina login por email/palavra-passe do ASP.NET Core Identity com Google OAuth e ativação de autenticação em dois fatores TOTP por código QR gerado via QRCoder.',
        },
      },
      {
        title: {
          en: 'Domain validation and salary-aware budget alerts',
          pt: 'Validação de domínio e alertas face ao rendimento',
        },
        body: {
          en: 'Rejects future-dated expense entries, seeds 10 Portuguese default categories in one click, tracks per-category monthly progress bars, and alerts when spending nears user-configured salary thresholds.',
          pt: 'Bloqueia despesas com data futura, inclui seed de 10 categorias portuguesas num clique, acompanha orçamentos mensais por categoria e gera alertas face ao limite de rendimento configurado.',
        },
      },
      {
        title: {
          en: 'Unified filter pipeline for Chart.js and ClosedXML',
          pt: 'Pipeline de filtros partilhado entre Chart.js e ClosedXML',
        },
        body: {
          en: 'Paginated expense tables, 6-month Chart.js spending visualizations, and CSV/.xlsx downloads share the same active filter specification so totals stay identical across views and exports.',
          pt: 'Tabelas paginadas, gráficos Chart.js a 6 meses e exportações CSV/.xlsx reutilizam a mesma especificação de filtros ativos para garantir totais idênticos.',
        },
      },
    ],
    tradeoffs: [
      {
        title: {
          en: 'DeleteBehavior.Restrict over cascade deletes',
          pt: 'DeleteBehavior.Restrict em vez de eliminação em cascata',
        },
        body: {
          en: 'Cascading deletes are convenient during prototyping, but one accidental category removal wipes months of personal accounting. Enforcing Restrict in PostgreSQL turns ledger preservation into a database invariant.',
          pt: 'Eliminações em cascata facilitam protótipos, mas remover uma categoria por engano apagaria meses de registos. Aplicar Restrict no PostgreSQL torna a integridade contabilística uma invariante da base de dados.',
        },
      },
      {
        title: {
          en: 'Single query filter pipeline over separate reporting queries',
          pt: 'Pipeline único de filtros em vez de queries separadas',
        },
        body: {
          en: 'Maintaining separate SQL queries for UI lists and spreadsheet exports invites subtle mismatches in date boundaries or category filters. Driving both from one predicate avoids reconciliation drift.',
          pt: 'Manter queries distintas para ecrã e exportação facilita discrepâncias de datas ou filtros. Partilhar o mesmo predicado elimina divergências nos totais.',
        },
      },
    ],
    outcomes: {
      en: 'Delivers a self-hostable personal finance application built for UFCD 5425 (Databases) with relational integrity, 2FA security, 6-month trend views, and consistent Excel/CSV output.',
      pt: 'Entrega uma aplicação de finanças pessoais auto-alojável (desenvolvida na UFCD 5425, Bases de Dados) com integridade relacional, 2FA, análise a 6 meses e exportação Excel/CSV consistente.',
    },
    seoTitle: {
      en: 'FinSight Case Study · ASP.NET Core 8 & PostgreSQL | macieira.cc',
      pt: 'FinSight · Estudo de Caso .NET 8 e PostgreSQL | macieira.cc',
    },
    seoDescription: {
      en: 'Engineering overview of FinSight: C#/.NET 8 MVC and PostgreSQL 16 finance tracker featuring Restrict-delete integrity, Google OAuth, QR TOTP 2FA, and ClosedXML exports.',
      pt: 'Análise técnica do FinSight: aplicação .NET 8 e PostgreSQL 16 para gestão financeira com integridade Restrict, Google OAuth, 2FA TOTP por QR e exportação ClosedXML.',
    },
  },
];

export function hasCaseStudyPage(project: Project): boolean {
  return project.hasCaseStudy !== false && Boolean(project.decisions?.length);
}

export function getFeaturedProjects(limit = 4): Project[] {
  const pinned = PROJECTS.filter((p) => p.featured);
  return (pinned.length > 0 ? pinned : PROJECTS).slice(0, limit);
}

export function getCaseStudyProjects(): Project[] {
  return PROJECTS.filter(hasCaseStudyPage);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug && hasCaseStudyPage(p));
}

export function getNextProject(slug: string): Project {
  const caseStudies = getCaseStudyProjects();
  const index = caseStudies.findIndex((p) => p.slug === slug);
  if (index === -1) return caseStudies[0];
  return caseStudies[(index + 1) % caseStudies.length];
}
