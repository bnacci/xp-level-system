# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1](https://github.com/bnacci/xp-level-system/compare/21ec20df57192efc637a3dbc4ecd65a652df39ac...b68ebd862c2ab367908ca199bd7011d19b998f31) - 2027-01-02

**Security fixes and Node.js support** · Published on [npm](https://www.npmjs.com/package/xp-level-system/v/1.1.1) on January 2, 2027

The public API and XP calculations are unchanged. The package still has no runtime dependencies.

- **Compatibility** — The package and playground now require Node.js 22.12.0 or later. Node.js 18 and 20 are no longer supported.
- **Security** — Updated development and playground dependencies to address vulnerabilities, including upgrades to Vitest 5, TypeScript 7, Next.js 16 and React 19.
- **Security** — Restricted the CI token to read-only access to repository contents. The npm publish workflow now uses trusted publishing (OIDC) instead of a long-lived token.
- **Changed** — CI uses pnpm and tests on Node.js 22 and 24. The release workflow checks types, runs tests and builds the package on Node.js 24 before publishing.
- **Fixed** — Fixed the React 19 ref type in the playground’s `usePlayer` hook and updated the event subscription dependencies.

<details>
<summary>Português (Brasil)</summary>

**Correções de segurança e suporte ao Node.js** · Publicada no npm em 2 de janeiro de 2027

A API pública e os cálculos de XP continuam iguais. O pacote segue sem dependências de execução.

- **Compatibilidade** — O pacote e o playground agora exigem Node.js 22.12.0 ou superior. As versões 18 e 20 deixaram de ser suportadas.
- **Segurança** — Atualizamos as dependências de desenvolvimento e do playground para corrigir vulnerabilidades. Entre as atualizações estão Vitest 5, TypeScript 7, Next.js 16 e React 19.
- **Segurança** — O token da CI agora só permite ler o conteúdo do repositório. O fluxo de publicação no npm passou a usar Trusted Publishing (OIDC) no lugar de um token de longa duração.
- **Mudança** — A CI usa pnpm e executa os testes no Node.js 22 e 24. Antes de publicar, o fluxo de lançamento verifica os tipos, executa os testes e compila o pacote com Node.js 24.
- **Correção** — No hook `usePlayer` do playground, corrigimos a tipagem da referência para o React 19 e atualizamos as dependências do efeito que registra os eventos.

</details>

<details>
<summary>Español</summary>

**Correcciones de seguridad y compatibilidad con Node.js** · Publicada en npm el 2 de enero de 2027

La API pública y los cálculos de XP siguen igual. El paquete sigue sin dependencias en tiempo de ejecución.

- **Compatibilidad** — El paquete y el entorno de pruebas ahora requieren Node.js 22.12.0 o posterior. Se deja de dar soporte a Node.js 18 y 20.
- **Seguridad** — Actualizamos las dependencias de desarrollo y del entorno de pruebas para corregir vulnerabilidades. Entre las actualizaciones se incluyen Vitest 5, TypeScript 7, Next.js 16 y React 19.
- **Seguridad** — El token de CI solo permite leer el contenido del repositorio. El flujo de publicación en npm ahora usa Trusted Publishing (OIDC) en lugar de un token de larga duración.
- **Cambio** — La CI usa pnpm y ejecuta las pruebas con Node.js 22 y 24. Antes de publicar, el flujo de lanzamiento comprueba los tipos, ejecuta las pruebas y compila el paquete con Node.js 24.
- **Corrección** — En el hook `usePlayer` del entorno de pruebas, corregimos el tipo de la referencia para React 19 y actualizamos las dependencias del efecto que gestiona las suscripciones a eventos.

</details>

<details>
<summary>日本語</summary>

**セキュリティ修正と Node.js のサポート範囲の変更** · 2027年1月2日に npm で公開

公開 API と XP の計算方法に変更はありません。引き続き、実行時の依存パッケージはありません。

- **互換性** — パッケージとプレイグラウンドの利用には Node.js 22.12.0 以上が必要です。Node.js 18 と 20 のサポートを終了しました。
- **セキュリティ** — 脆弱性に対処するため、開発環境とプレイグラウンドの依存パッケージを更新しました。主な更新先は Vitest 5、TypeScript 7、Next.js 16、React 19 です。
- **セキュリティ** — CI トークンの権限をリポジトリの内容の読み取りのみに制限しました。npm への公開には、長期トークンに代わり Trusted Publishing（OIDC）を使用します。
- **変更** — CI では pnpm を使用し、Node.js 22 と 24 でテストを実行します。公開前に Node.js 24 で型チェック、テスト、パッケージのビルドを行います。
- **修正** — プレイグラウンドの `usePlayer` フックで React 19 に合わせて ref の型を修正し、イベントを購読するエフェクトの依存配列を更新しました。

</details>

## [1.1.0] - 2026-09-19

Fully backward-compatible — no breaking changes from 1.0.0.

### Added
- **Events** — `XPSystem` now extends a zero-dependency `TypedEmitter`. Subscribe with
  `.on("xpGained" | "xpLost" | "levelUp" | "levelDown" | "maxLevelReached", ...)`,
  plus `.once()`, `.off()`, `removeAllListeners()`.
- **Ranks / Tiers** — pass `ranks: RankDefinition[]` to `XPSystem` (Bronze/Silver/Gold-style
  tiers) and call `sys.getRank(level)` to get the current tier, the next one, and progress
  toward it.
- **XP multiplier & reason tag** — `addXP` / `removeXP` accept a third `options` argument:
  `{ multiplier, reason }`, for double-XP boosts, weekend events, and quest-sourced XP.
- **`AchievementTracker`** — standalone, persistence-friendly achievement/badge engine with
  `evaluate()`, `getUnlocked()`, `getLocked()` (with `hidden` achievement support),
  `getCompletionPercent()`, and `toJSON()`/`fromJSON()`. Ships with `levelAchievement()`,
  `xpAchievement()`, and `prestigeAchievement()` factory helpers.
- **`Player`** — a new stateful, event-driven convenience class wrapping `XPSystem` +
  `AchievementTracker`: holds `totalXP` internally, exposes `level` / `rank` / `progress`
  getters, auto-unlocks achievements, supports an optional **prestige** system
  (`canPrestige()` / `prestige()` with a permanent `bonusPerPrestige` XP multiplier), and
  round-trips through `toJSON()` / `Player.fromJSON()` for database persistence.
- **`buildLeaderboard()`** — pure helper that ranks a list of `{ id, totalXP }` entries by
  XP (standard competition ranking — ties share a position) and attaches each entry's
  derived level.
- 65 additional unit tests (138 total) covering every new module.

### Changed
- `package.json` description/keywords updated to reflect the broader feature set.

### Added
- `XPSystem` class with configurable leveling curves
- Supported curves: `linear`, `quadratic`, `exponential`, `custom`
- `getLevelInfo(totalXP)` — full snapshot derived from total XP
- `xpForLevel(level)` — bidirectional: level → cumulative XP threshold
- `levelFromXP(totalXP)` — bidirectional: XP → level
- `addXP(total, amount)` — adds XP, returns delta with level-up detection
- `removeXP(total, amount)` — removes XP, returns delta with level-down detection
- `levelUp(total)` — direct level promotion
- `xpRequiredForLevel(level)` — XP delta inside a specific level
- `format(info)` — human-readable string
- `maxLevel` cap support
- `minLevel` offset support
- Full TypeScript types exported: `LevelInfo`, `XPChangeResult`, `XPSystemConfig`, `LevelCurve`
- 73 unit tests with Vitest
- CJS + ESM dual build
