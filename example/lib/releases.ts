export const versions = ["1.1.0", "1.0.0"] as const;
export type DocsVersion = (typeof versions)[number];
export const latestVersion: DocsVersion = versions[0];
export function resolveVersion(value?: string): DocsVersion {
  return versions.find((version) => version === value) ?? latestVersion;
}

export const features = [
  {
    name: "XPSystem",
    since: "1.0.0",
    description:
      "XP calculations and level-change results without owning player state.",
    topic: "xp-system",
  },
  {
    name: "Progression curves",
    since: "1.0.0",
    description:
      "Linear, quadratic, exponential, and custom cumulative XP thresholds.",
    topic: "configuration",
  },
  {
    name: "Level bounds & progress",
    since: "1.0.0",
    description:
      "Minimum/maximum levels, progress snapshots, and XP formatting.",
    topic: "quick-start",
  },
  {
    name: "TypeScript / CJS / ESM",
    since: "1.0.0",
    description: "Typed public API and dual JavaScript builds.",
    topic: "types",
  },
  {
    name: "Typed events",
    since: "1.1.0",
    description:
      "XP and level events with subscriptions, one-time listeners, and cleanup.",
    topic: "events",
  },
  {
    name: "Ranks & tiers",
    since: "1.1.0",
    description: "Named rank definitions, next tier, and progress toward it.",
    topic: "ranks",
  },
  {
    name: "Reward multipliers & reasons",
    since: "1.1.0",
    description: "Reward options for boosted XP and source tags on XP changes.",
    topic: "events",
  },
  {
    name: "AchievementTracker",
    since: "1.1.0",
    description:
      "Custom badge conditions, hidden achievements, helpers, and serialization.",
    topic: "achievements",
  },
  {
    name: "Player",
    since: "1.1.0",
    description:
      "A stateful player connecting XP, ranks, achievements, events, and persistence.",
    topic: "player",
  },
  {
    name: "Prestige",
    since: "1.1.0",
    description:
      "New progression runs with permanent reward bonuses and retained achievements.",
    topic: "prestige",
  },
  {
    name: "Leaderboard",
    since: "1.1.0",
    description:
      "Pure XP ranking with shared positions for ties and derived levels.",
    topic: "leaderboard",
  },
] as const;

// Patch releases can share an existing API reference.
export const releaseVersions = ["1.1.1", ...versions] as const;
export type ReleaseVersion = (typeof releaseVersions)[number];
export function referenceVersion(version: ReleaseVersion): DocsVersion {
  return version === "1.1.1" ? "1.1.0" : version;
}

export function hasFeature(version: ReleaseVersion, since: string) {
  const target = version.split(".").map(Number);
  const introduced = since.split(".").map(Number);
  for (let index = 0; index < 3; index++) {
    if (target[index] !== introduced[index])
      return target[index] > introduced[index];
  }
  return true;
}

export const patchNotes = [
  {
    lang: "en",
    latestLabel: "Latest release",
    docsLabel: "Read v1.1.0 API docs",
    sourceLabel: "View source",
    name: "English",
    date: "Published on npm on January 2, 2027",
    title: "Security fixes and Node.js support",
    description:
      "The public API and XP calculations are unchanged. The package still has no runtime dependencies.",
    changes: [
      [
        "Compatibility",
        "The package and playground now require Node.js 22.12.0 or later. Node.js 18 and 20 are no longer supported.",
      ],
      [
        "Security",
        "Updated development and playground dependencies to address vulnerabilities, including upgrades to Vitest 5, TypeScript 7, Next.js 16 and React 19.",
      ],
      [
        "Security",
        "Restricted the CI token to read-only access to repository contents. The npm publish workflow now uses trusted publishing (OIDC) instead of a long-lived token.",
      ],
      [
        "Changed",
        "CI uses pnpm and tests on Node.js 22 and 24. The release workflow checks types, runs tests and builds the package on Node.js 24 before publishing.",
      ],
      [
        "Fixed",
        "Fixed the React 19 ref type in the playground’s usePlayer hook and updated the event subscription dependencies.",
      ],
    ],
  },
  {
    lang: "pt-BR",
    latestLabel: "Versão mais recente",
    docsLabel: "Ver a API da v1.1.0",
    sourceLabel: "Ver alterações",
    name: "Português (Brasil)",
    date: "Publicada no npm em 2 de janeiro de 2027",
    title: "Correções de segurança e suporte ao Node.js",
    description:
      "A API pública e os cálculos de XP continuam iguais. O pacote segue sem dependências de execução.",
    changes: [
      [
        "Compatibilidade",
        "O pacote e o playground agora exigem Node.js 22.12.0 ou superior. As versões 18 e 20 deixaram de ser suportadas.",
      ],
      [
        "Segurança",
        "Atualizamos as dependências de desenvolvimento e do playground para corrigir vulnerabilidades. Entre as atualizações estão Vitest 5, TypeScript 7, Next.js 16 e React 19.",
      ],
      [
        "Segurança",
        "O token da CI agora só permite ler o conteúdo do repositório. O fluxo de publicação no npm passou a usar Trusted Publishing (OIDC) no lugar de um token de longa duração.",
      ],
      [
        "Mudança",
        "A CI usa pnpm e executa os testes no Node.js 22 e 24. Antes de publicar, o fluxo de lançamento verifica os tipos, executa os testes e compila o pacote com Node.js 24.",
      ],
      [
        "Correção",
        "No hook usePlayer do playground, corrigimos a tipagem da referência para o React 19 e atualizamos as dependências do efeito que registra os eventos.",
      ],
    ],
  },
  {
    lang: "es",
    latestLabel: "Última versión",
    docsLabel: "Ver la API de la v1.1.0",
    sourceLabel: "Ver cambios",
    name: "Español",
    date: "Publicada en npm el 2 de enero de 2027",
    title: "Correcciones de seguridad y compatibilidad con Node.js",
    description:
      "La API pública y los cálculos de XP siguen igual. El paquete sigue sin dependencias en tiempo de ejecución.",
    changes: [
      [
        "Compatibilidad",
        "El paquete y el entorno de pruebas ahora requieren Node.js 22.12.0 o posterior. Se deja de dar soporte a Node.js 18 y 20.",
      ],
      [
        "Seguridad",
        "Actualizamos las dependencias de desarrollo y del entorno de pruebas para corregir vulnerabilidades. Entre las actualizaciones se incluyen Vitest 5, TypeScript 7, Next.js 16 y React 19.",
      ],
      [
        "Seguridad",
        "El token de CI solo permite leer el contenido del repositorio. El flujo de publicación en npm ahora usa Trusted Publishing (OIDC) en lugar de un token de larga duración.",
      ],
      [
        "Cambio",
        "La CI usa pnpm y ejecuta las pruebas con Node.js 22 y 24. Antes de publicar, el flujo de lanzamiento comprueba los tipos, ejecuta las pruebas y compila el paquete con Node.js 24.",
      ],
      [
        "Corrección",
        "En el hook usePlayer del entorno de pruebas, corregimos el tipo de la referencia para React 19 y actualizamos las dependencias del efecto que gestiona las suscripciones a eventos.",
      ],
    ],
  },
  {
    lang: "ja",
    latestLabel: "最新バージョン",
    docsLabel: "v1.1.0 の API リファレンス",
    sourceLabel: "変更内容を確認",
    name: "日本語",
    date: "2027年1月2日に npm で公開",
    title: "セキュリティ修正と Node.js のサポート範囲の変更",
    description:
      "公開 API と XP の計算方法に変更はありません。引き続き、実行時の依存パッケージはありません。",
    changes: [
      [
        "互換性",
        "パッケージとプレイグラウンドの利用には Node.js 22.12.0 以上が必要です。Node.js 18 と 20 のサポートを終了しました。",
      ],
      [
        "セキュリティ",
        "脆弱性に対処するため、開発環境とプレイグラウンドの依存パッケージを更新しました。主な更新先は Vitest 5、TypeScript 7、Next.js 16、React 19 です。",
      ],
      [
        "セキュリティ",
        "CI トークンの権限をリポジトリの内容の読み取りのみに制限しました。npm への公開には、長期トークンに代わり Trusted Publishing（OIDC）を使用します。",
      ],
      [
        "変更",
        "CI では pnpm を使用し、Node.js 22 と 24 でテストを実行します。公開前に Node.js 24 で型チェック、テスト、パッケージのビルドを行います。",
      ],
      [
        "修正",
        "プレイグラウンドの usePlayer フックで React 19 に合わせて ref の型を修正し、イベントを購読するエフェクトの依存配列を更新しました。",
      ],
    ],
  },
] as const;

const patchSource =
  "https://github.com/bnacci/xp-level-system/compare/21ec20df57192efc637a3dbc4ecd65a652df39ac...b68ebd862c2ab367908ca199bd7011d19b998f31";

export function getReleases(language?: string) {
  const notes =
    patchNotes.find((item) => item.lang === language) ?? patchNotes[0];
  return [
    { ...notes, version: "1.1.1", source: patchSource },
    {
      version: "1.1.0",
      lang: "en",
      date: "September 19, 2026",
      title: "From XP engine to progression toolkit",
      description:
        "Adds events, ranks, reward modifiers, achievements, Player, prestige, and leaderboard helpers. The changelog declares this release backward-compatible with 1.0.0.",
      changes: [
        [
          "Changed",
          "Package description and keywords updated to reflect the broader progression toolkit.",
        ],
      ],
      source:
        "https://github.com/bnacci/xp-level-system/blob/e91b47a1b66aa112b38fa8c587ba55dfbc6626e6/CHANGELOG.md",
    },
    {
      version: "1.0.0",
      lang: "en",
      date: "Initial version · repository snapshot",
      title: "The core XP engine",
      description:
        "The initial package includes XPSystem, configurable curves, level bounds, progress snapshots, TypeScript types, and CJS/ESM builds. This entry is reconstructed from the initial source revision; no publication date is inferred.",
      changes: [],
      source: "https://github.com/bnacci/xp-level-system/tree/9e750b6",
    },
  ] as const;
}
