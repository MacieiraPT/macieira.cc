import type { LocalizedText } from './projects.ts';

export interface NoteSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  code?: {
    filename: string;
    body: string;
  };
}

export interface EngineeringNote {
  slug: 'bayer-webgl-apple' | 'electron-atomic-json-argv';
  date: string;
  readTime: LocalizedText;
  tag: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  sections: NoteSection[];
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
}

export const NOTES: EngineeringNote[] = [
  {
    slug: 'bayer-webgl-apple',
    date: '2026-11',
    readTime: { en: '4 min read', pt: '4 min de leitura' },
    tag: { en: 'WebGL & Graphics', pt: 'WebGL e Gráficos' },
    title: {
      en: 'Replacing Three.js with ~5 kB of raw WebGL and 4×4 Bayer dithering',
      pt: 'Substituir Three.js por ~5 kB de WebGL nativo com dithering Bayer 4×4',
    },
    summary: {
      en: 'How the spinning apple on this site renders procedural geometry into an offscreen NEAREST framebuffer with ordered dithering, silhouette outlines, and zero runtime dependencies.',
      pt: 'Como a maçã 3D deste site renderiza geometria procedural num framebuffer offscreen NEAREST com dithering ordenado, contorno de silhueta e zero dependências em runtime.',
    },
    sections: [
      {
        heading: {
          en: 'Why drop Three.js for one hero mesh',
          pt: 'Porquê abandonar Three.js para um único objeto',
        },
        paragraphs: [
          {
            en: 'Pulling in a general-purpose 3D engine (~150 kB gzipped) to spin a single stylized apple in a portfolio hero is hard to justify. All the scene actually needs is three small indexed meshes (a dimpled lathe fruit, a Catmull-Rom tube stem, and a folded leaf), basic perspective/lookAt matrices, and two tiny fragment shaders.',
            pt: 'Importar um motor 3D completo (~150 kB gzip) para rodar uma única maçã estilizada no topo de um portfólio é difícil de justificar. A cena precisa apenas de três malhas indexadas pequenas (fruto por revolução, caule por curva Catmull-Rom e folha dobrada), matrizes básicas de perspetiva e dois shaders curtos.',
          },
          {
            en: 'Writing the renderer directly against WebGL 1/2 brought the dynamically imported module down to ~5.3 kB gzipped and removed every runtime npm dependency from the site. When WebGL is unavailable or JavaScript is disabled, an inline crisp-edges SVG apple renders immediately with zero layout shift.',
            pt: 'Escrever o renderer diretamente em WebGL 1/2 reduziu o módulo carregado dinamicamente para ~5.3 kB gzip e eliminou todas as dependências npm de runtime do site. Quando não há WebGL ou JavaScript, um SVG pixel-art inline aparece de imediato sem salto de layout.',
          },
        ],
      },
      {
        heading: {
          en: 'Two-pass NEAREST pipeline and ordered dithering',
          pt: 'Pipeline de duas passagens NEAREST e dithering ordenado',
        },
        paragraphs: [
          {
            en: 'Pass 1 renders the 678-triangle apple into a low-resolution offscreen RGBA texture (148×148 in 16-bit mode, 82×82 in 8-bit mode) configured with gl.NEAREST filtering. Before color lookup, each fragment adds a 4×4 Bayer matrix offset to scalar luminance and quantizes it into discrete palette bands.',
            pt: 'A passagem 1 renderiza a maçã de 678 triângulos para uma textura RGBA offscreen de baixa resolução (148×148 em modo 16-bit, 82×82 em modo 8-bit) com filtragem gl.NEAREST. Antes da paleta, cada fragmento soma um limiar da matriz Bayer 4×4 à luminância escalar e quantiza o resultado em degraus discretos.',
          },
          {
            en: 'Pass 2 blits that offscreen texture onto the full-size canvas and checks the alpha of the 4 orthogonal texel neighbors. Any transparent pixel touching an opaque fruit pixel emits a crisp 1px pixel-space silhouette border.',
            pt: 'A passagem 2 copia essa textura para o canvas principal e verifica o canal alpha dos 4 texels vizinhos ortogonais. Qualquer píxel transparente adjacente ao objeto desenha um contorno nítido de 1px na grelha de baixa resolução.',
          },
        ],
        code: {
          filename: 'src/lib/webgl/retroAppleShader.ts',
          body: `// Pass 1 fragment quantization (4x4 Bayer ordered dithering)
float lum = clamp(0.14 + diff * 0.72 + fill + spec + rim, 0.0, 1.0);
float bayer = bayer4x4(floor(gl_FragCoord.xy));
float spread = 0.92 / max(uSteps, 2.0);
float dithered = clamp(lum + (bayer - 0.46875) * spread, 0.0, 1.0);
float quantized = clamp(floor(dithered * uSteps + 0.5) / uSteps, 0.0, 1.0);

// Pass 2 silhouette border in low-res texel space
float border = max(
  max(texture2D(tDiffuse, vUv + vec2(0.0, uTexelSize.y)).a,
      texture2D(tDiffuse, vUv - vec2(0.0, uTexelSize.y)).a),
  max(texture2D(tDiffuse, vUv - vec2(uTexelSize.x, 0.0)).a,
      texture2D(tDiffuse, vUv + vec2(uTexelSize.x, 0.0)).a)
);`,
        },
      },
      {
        heading: {
          en: 'Lifecycle, battery, and motion hygiene',
          pt: 'Ciclo de vida, bateria e movimento reduzido',
        },
        paragraphs: [
          {
            en: 'An idle canvas should never burn GPU cycles offscreen. An IntersectionObserver pauses requestAnimationFrame as soon as the hero scrolls out of view, visibilitychange stops frames in background tabs, and prefers-reduced-motion freezes both idle rotation and clip-space vertex snapping while keeping pointer drag functional.',
            pt: 'Um canvas fora do ecrã não deve gastar GPU. Um IntersectionObserver pausa o requestAnimationFrame assim que o topo sai de vista, visibilitychange interrompe frames em separadores inativos e prefers-reduced-motion desativa a rotação automática e o vertex snapping mantendo o arrasto manual funcional.',
          },
          {
            en: 'We also listen to webglcontextlost and webglcontextrestored so a GPU driver reset degrades gracefully back to the inline SVG instead of freezing on a blank rectangle.',
            pt: 'Também tratamos webglcontextlost e webglcontextrestored para que qualquer reinício de driver GPU regresse ao SVG inline em vez de deixar um retângulo vazio.',
          },
        ],
      },
    ],
    seoTitle: {
      en: 'Zero-Dependency 4×4 Bayer WebGL in ~5 kB | macieira.cc',
      pt: 'WebGL Nativo com Dithering Bayer 4×4 em ~5 kB | macieira.cc',
    },
    seoDescription: {
      en: 'Technical breakdown of building a two-pass NEAREST FBO 4×4 Bayer WebGL renderer in ~5 kB gzipped without Three.js.',
      pt: 'Notas técnicas sobre a construção de um renderer WebGL de duas passagens com dithering Bayer 4×4 em ~5 kB sem Three.js.',
    },
  },
  {
    slug: 'electron-atomic-json-argv',
    date: '2026-09',
    readTime: { en: '5 min read', pt: '5 min de leitura' },
    tag: { en: 'Desktop & Systems', pt: 'Desktop e Sistemas' },
    title: {
      en: 'Crash-safe JSON storage and shell-free spawning in Electron',
      pt: 'Persistência JSON segura e lançamento sem shell em Electron',
    },
    summary: {
      en: 'Two boring reliability patterns from EmuHub that prevent corrupted user configs on power loss and eliminate command injection across Windows, macOS, and Linux.',
      pt: 'Dois padrões discretos de fiabilidade aplicados no EmuHub para evitar ficheiros corrompidos em quedas de energia e eliminar injeção de comandos em Windows, macOS e Linux.',
    },
    sections: [
      {
        heading: {
          en: 'Never route user paths through a shell',
          pt: 'Nunca passar caminhos de utilizador por uma shell',
        },
        paragraphs: [
          {
            en: 'A desktop emulator launcher executes arbitrary user-selected binaries with optional flags. Passing a concatenated command string to a shell invites quoting bugs (spaces, parentheses, accented folder names) and command injection if a shared backup file contains crafted arguments.',
            pt: 'Um launcher de emuladores executa binários escolhidos pelo utilizador com argumentos opcionais. Concatenar strings para uma shell introduz erros com espaços, parêntesis ou acentos e abre espaço para injeção de comandos em ficheiros de backup importados.',
          },
          {
            en: 'In EmuHub, every launch happens exclusively in src/main via child_process.spawn with shell: false. Arguments are sanitized into a clean string vector rejecting null bytes, detached from the launcher lifecycle, and unref()ed so closing EmuHub never kills a running emulator.',
            pt: 'No EmuHub, todo o lançamento ocorre exclusivamente em src/main via child_process.spawn com shell: false. Os argumentos são filtrados num vetor limpo sem bytes nulos, desacoplados do ciclo de vida do launcher e libertados com child.unref() para que fechar o EmuHub não encerre o emulador.',
          },
        ],
        code: {
          filename: 'src/main/services/launcher.ts',
          body: `const child = spawn(info.path, sanitizeArgs(profile.args), {
  cwd,
  detached: true,
  stdio: 'ignore',
  windowsHide: false,
  shell: false,
})

child.once('spawn', () => {
  child.unref()
  resolve(child.pid ?? null)
})`,
        },
      },
      {
        heading: {
          en: 'Why plain fs.writeFile corrupts desktop configs',
          pt: 'Porque um simples fs.writeFile corrompe configurações desktop',
        },
        paragraphs: [
          {
            en: 'Overwriting library.json in place truncates the file before the new bytes flush. If the app crashes, a laptop loses power, or two IPC updates overlap, the user is left with a zero-byte or half-written file and loses every configured console.',
            pt: 'Sobrescrever library.json diretamente trunca o ficheiro antes de os novos bytes chegarem ao disco. Se a aplicação falhar, faltar energia ou duas escritas IPC se sobrepuserem, o utilizador fica com um ficheiro vazio ou incompleto.',
          },
          {
            en: 'EmuHub wraps config persistence in a small JsonStore<T> class with three invariants: writes serialize through a promise queue, every save writes to a PID-scoped temp file before copying the previous valid file to .bak and atomically renaming, and any unreadable file found on startup is quarantined to .corrupt-<timestamp> before restoring from .bak.',
            pt: 'O EmuHub encapsula a persistência numa classe JsonStore<T> com três invariantes: escritas serializadas numa fila de promises, gravação num ficheiro temporário com cópia .bak e substituição atómica via rename, e quarentena de ficheiros ilegíveis para .corrupt-<timestamp> antes de restaurar a partir de .bak.',
          },
        ],
        code: {
          filename: 'src/main/services/jsonStore.ts',
          body: `const temp = \`\${this.options.filePath}.tmp-\${process.pid}\`
await fs.writeFile(temp, payload, { encoding: 'utf8', mode: 0o600 })
if (await pathExists(this.options.filePath)) {
  await fs.copyFile(this.options.filePath, this.backupPath).catch(() => undefined)
}
await fs.rename(temp, this.options.filePath)`,
        },
      },
      {
        heading: {
          en: 'When JSON stops being enough',
          pt: 'Quando JSON deixa de chegar',
        },
        paragraphs: [
          {
            en: 'Atomic JSON shines when total state fits comfortably in memory (tens of kilobytes), migrations are pure functions, and human-inspectable export/import matters. Once an app needs concurrent multi-process queries, full-text indexing across tens of thousands of rows, or partial updates, moving to SQLite with WAL mode is the right call.',
            pt: 'JSON atómico funciona muito bem quando todo o estado cabe em memória (dezenas de kilobytes), as migrações são funções puras e a exportação legível importa. Quando surgem queries concorrentes entre processos, pesquisa em dezenas de milhares de registos ou atualizações parciais, SQLite em modo WAL passa a ser a escolha certa.',
          },
        ],
      },
    ],
    seoTitle: {
      en: 'Crash-Safe JSON Storage & Shell-Free Spawning in Electron | macieira.cc',
      pt: 'Persistência JSON Segura e Lançamento sem Shell em Electron | macieira.cc',
    },
    seoDescription: {
      en: 'Reliability patterns from EmuHub: serialized atomic temp-file writes with quarantine recovery and shell-free argv process spawning in Electron.',
      pt: 'Padrões de fiabilidade do EmuHub: escrita atómica serializada com quarentena e lançamento seguro por vetor argv em Electron.',
    },
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return NOTES.find((n) => n.slug === slug);
}
