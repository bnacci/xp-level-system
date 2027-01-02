<!-- Read [Contributing](https://github.com/bnacci/xp-level-system/blob/main/CONTRIBUTING.md) and [Code of Conduct](https://github.com/bnacci/xp-level-system/blob/main/CODE_OF_CONDUCT.md). Use fictional players. Remove private IDs, saved player records and credentials. -->

## What changed and why

<!-- Link the issue if applicable (Fixes #123). Explain the problem, the change and any compatibility impact. -->

## How to verify

<!-- Give reproducible steps, expected and observed results. Include Node.js or browser version, module format and a minimal progression example. -->

## Validation

<!-- Keep relevant checks only. Mark a box after completing every item on that line. Note partial runs, failures and anything left to CI below. -->

- [ ] Reviewed the diff for unrelated files, private data and credentials.
- [ ] Added or updated regression tests for changed behaviour, or explained why tests do not apply.

### Library

- [ ] At the repository root, ran `npm ci`, `npm run lint` (TypeScript), `npm test` (Vitest) and `npm run build` (CommonJS and ESM).
- [ ] For public API changes, checked both import styles, exported types and runtime dependency changes.
- [ ] For progression changes, checked just below, at and above a level boundary and verified event count and order.
- [ ] For player state changes, tested save and restore with existing data, including achievements and prestige. Documented any migration.
- [ ] For changes to test coverage, inspected `npm run test:coverage`.

### Examples and documentation

- [ ] Updated relevant English and Brazilian Portuguese examples.
- [ ] For playground changes, ran `pnpm install`, `pnpm dev` and `pnpm build` in `example/`. Attached screenshots. Identified which library version was tested, since the playground defaults to the published package.

Review [CI](https://github.com/bnacci/xp-level-system/blob/main/.github/workflows/ci.yml) for the Node.js 18, 20 and 22 matrix.

## Results and remaining gaps

<!-- Summarize local results, platforms tested, CI-only checks and any skipped steps with reasons. Include redacted evidence when useful. -->
