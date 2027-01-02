# Changelog

English · Português (Brasil) · Español · 日本語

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

<details>
<summary>Português (Brasil)</summary>

Compatível com a v1.0.0, sem alterações incompatíveis na API.

#### Adições

- **Eventos** — `XPSystem` estende `TypedEmitter` sem dependências. Use `on()` para acompanhar `xpGained`, `xpLost`, `levelUp`, `levelDown` e `maxLevelReached`. Também estão disponíveis `once()`, `off()` e `removeAllListeners()`.
- **Patentes** — configure `ranks: RankDefinition[]` e use `sys.getRank(level)` para consultar a patente atual, a próxima e o progresso entre elas.
- **Multiplicadores e motivos** — `addXP` e `removeXP` aceitam um terceiro argumento `{ multiplier, reason }` para bônus e identificação da origem do XP.
- **`AchievementTracker`** — gerencie conquistas com `evaluate()`, `getUnlocked()`, `getLocked()` (incluindo conquistas ocultas) e `getCompletionPercent()`. Salve e restaure com `toJSON()` e `fromJSON()`. Inclui `levelAchievement()`, `xpAchievement()` e `prestigeAchievement()`.
- **`Player`** — integra `XPSystem` e `AchievementTracker`, armazena `totalXP`, expõe `level`, `rank` e `progress` e desbloqueia conquistas automaticamente. O prestígio opcional usa `canPrestige()`, `prestige()` e o bônus permanente `bonusPerPrestige`. Use `toJSON()` e `Player.fromJSON()` para persistir o estado.
- **`buildLeaderboard()`** — classifica entradas `{ id, totalXP }` por XP, calcula o nível e mantém a mesma posição para empates.
- Mais 65 testes unitários, totalizando 138.

#### Mudanças

- Atualizamos a descrição e as palavras-chave em `package.json` para incluir os novos recursos.

</details>

<details>
<summary>Español</summary>

Compatible con la v1.0.0 sin cambios incompatibles en la API.

#### Novedades

- **Eventos** — `XPSystem` extiende `TypedEmitter` sin dependencias. Usa `on()` para escuchar `xpGained`, `xpLost`, `levelUp`, `levelDown` y `maxLevelReached`. También incluye `once()`, `off()` y `removeAllListeners()`.
- **Rangos** — configura `ranks: RankDefinition[]` y usa `sys.getRank(level)` para consultar el rango actual, el siguiente y el progreso entre ambos.
- **Multiplicadores y motivos** — `addXP` y `removeXP` aceptan un tercer argumento `{ multiplier, reason }` para aplicar bonificaciones e indicar el origen del XP.
- **`AchievementTracker`** — gestiona logros con `evaluate()`, `getUnlocked()`, `getLocked()` (incluidos los logros ocultos) y `getCompletionPercent()`. Guarda y restaura con `toJSON()` y `fromJSON()`. Incluye `levelAchievement()`, `xpAchievement()` y `prestigeAchievement()`.
- **`Player`** — combina `XPSystem` y `AchievementTracker`, conserva `totalXP`, expone `level`, `rank` y `progress` y desbloquea logros automáticamente. El prestigio opcional usa `canPrestige()`, `prestige()` y el bono permanente `bonusPerPrestige`. Guarda y restaura con `toJSON()` y `Player.fromJSON()`.
- **`buildLeaderboard()`** — ordena entradas `{ id, totalXP }` por XP, calcula el nivel y asigna la misma posición en caso de empate.
- 65 pruebas unitarias nuevas, 138 en total.

#### Cambios

- Actualizamos la descripción y las palabras clave de `package.json` para reflejar las funciones nuevas.

</details>

<details>
<summary>日本語</summary>

v1.0.0 との後方互換性を維持しています。

#### 追加

- **イベント** — `XPSystem` が外部依存のない `TypedEmitter` を継承します。`on()` で `xpGained`、`xpLost`、`levelUp`、`levelDown`、`maxLevelReached` を購読できます。`once()`、`off()`、`removeAllListeners()` にも対応します。
- **ランク** — `ranks: RankDefinition[]` を設定し、`sys.getRank(level)` で現在のランク、次のランクとそこまでの進捗を取得できます。
- **XP 倍率と理由** — `addXP` と `removeXP` の第3引数に `{ multiplier, reason }` を渡し、ボーナスや XP の獲得理由を指定できます。
- **`AchievementTracker`** — `evaluate()`、`getUnlocked()`、隠し実績に対応する `getLocked()`、`getCompletionPercent()` で実績を管理します。`toJSON()` と `fromJSON()` で保存・復元でき、`levelAchievement()`、`xpAchievement()`、`prestigeAchievement()` も利用できます。
- **`Player`** — `XPSystem` と `AchievementTracker` を統合し、`totalXP` の保持、`level`、`rank`、`progress` の取得、実績の自動解除に対応します。任意のプレステージ機能では `canPrestige()`、`prestige()` と永続ボーナス `bonusPerPrestige` が使えます。`toJSON()` と `Player.fromJSON()` で状態を保存・復元できます。
- **`buildLeaderboard()`** — `{ id, totalXP }` を XP 順に並べ、レベルを計算します。同点の場合は同順位です。
- 単体テストを65件追加し、合計138件になりました。

#### 変更

- 新機能に合わせて `package.json` の説明とキーワードを更新しました。

</details>

## [1.0.0] - 2026-06-04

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

<details>
<summary>Português (Brasil)</summary>

#### Versão inicial

- `XPSystem` com curvas `linear`, `quadratic`, `exponential` e `custom`.
- `getLevelInfo(totalXP)` retorna a progressão completa. `xpForLevel(level)` e `levelFromXP(totalXP)` convertem entre nível e XP acumulado.
- `addXP(total, amount)` e `removeXP(total, amount)` retornam a variação de XP e detectam mudanças de nível. `levelUp(total)` promove diretamente.
- `xpRequiredForLevel(level)` calcula o intervalo de XP de um nível. `format(info)` gera texto legível.
- Suporte ao limite `maxLevel` e ao nível inicial `minLevel`.
- Tipos TypeScript exportados — `LevelInfo`, `XPChangeResult`, `XPSystemConfig` e `LevelCurve`.
- 73 testes unitários com Vitest e distribuição em CJS e ESM.

</details>

<details>
<summary>Español</summary>

#### Versión inicial

- `XPSystem` con curvas `linear`, `quadratic`, `exponential` y `custom`.
- `getLevelInfo(totalXP)` devuelve el progreso completo. `xpForLevel(level)` y `levelFromXP(totalXP)` convierten entre nivel y XP acumulado.
- `addXP(total, amount)` y `removeXP(total, amount)` devuelven la variación de XP y detectan cambios de nivel. `levelUp(total)` sube un nivel directamente.
- `xpRequiredForLevel(level)` calcula el intervalo de XP de un nivel. `format(info)` genera texto legible.
- Compatibilidad con el límite `maxLevel` y el nivel inicial `minLevel`.
- Tipos de TypeScript exportados — `LevelInfo`, `XPChangeResult`, `XPSystemConfig` y `LevelCurve`.
- 73 pruebas unitarias con Vitest y distribución en CJS y ESM.

</details>

<details>
<summary>日本語</summary>

#### 初版

- `XPSystem` で `linear`、`quadratic`、`exponential`、`custom` の成長曲線を設定できます。
- `getLevelInfo(totalXP)` で進捗全体を取得し、`xpForLevel(level)` と `levelFromXP(totalXP)` でレベルと累積 XP を相互変換できます。
- `addXP(total, amount)` と `removeXP(total, amount)` は XP の変化量を返し、レベルの上下を検出します。`levelUp(total)` で直接レベルアップできます。
- `xpRequiredForLevel(level)` は1レベル分の XP を計算し、`format(info)` は読みやすい文字列を返します。
- 上限 `maxLevel` と開始レベル `minLevel` に対応します。
- TypeScript 型 `LevelInfo`、`XPChangeResult`、`XPSystemConfig`、`LevelCurve` をエクスポートします。
- Vitest による単体テスト73件。CJS と ESM の両形式で配布します。

</details>
