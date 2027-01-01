# Contributing to xp-level-system

You can help by testing a progression curve, improving TypeScript definitions, translating an example or trying the playground. Please read the [Code of Conduct](CODE_OF_CONDUCT.md).

## Report a bug

[Search existing issues](https://github.com/bnacci/xp-level-system/issues) first. Include your package and Node.js versions, the smallest configuration that reproduces the problem, and the expected and actual results. For a type error, include the TypeScript version and the failing call.

For example, if a player levels up twice, show their starting XP, the amount awarded, and the order of the events you received. Use fictional player data. For a possible vulnerability, use **Report a vulnerability** in the [Security tab](https://github.com/bnacci/xp-level-system/security) if available, or request a private contact without posting details.

## Set up and test

Use Node.js 22 and npm to match one of the [CI environments](.github/workflows/ci.yml). [Fork the repository](https://github.com/bnacci/xp-level-system/fork), replace `YOUR-USERNAME` below and choose a branch name for your change.

```sh
git clone https://github.com/YOUR-USERNAME/xp-level-system.git
cd xp-level-system
git switch -c fix/level-boundary
npm ci
npm run lint
npm test
npm run build
```

The lint command type-checks the package. Vitest runs the [tests](src/__tests__), and the build produces CommonJS and ES modules. Use `npm run test:watch` while iterating or `npm run test:coverage` to inspect coverage.

## Make a change

- Keep the library free of runtime dependencies. Check [public exports](src/index.ts) and [types](src/types.ts) together when changing the API.
- Add regression tests near the relevant implementation. For a new curve, test one XP below a boundary, exactly at it and one XP above it.
- For player state changes, check that saving and restoring a player preserves their progress. For events, assert the order and number of calls.
- Update [English](README.md) and [Brazilian Portuguese](README.pt-BR.md) examples when changing public behaviour.

The [Next.js playground](example/README.md) has its own dependencies. To run it, use `pnpm install` and `pnpm dev` inside `example/`. Its [package manifest](example/package.json) references the published library. Use the root tests to verify unpublished changes.

## Send a pull request

Push your branch to your fork and [open a pull request](https://github.com/bnacci/xp-level-system/compare) against `main`. Explain the change, link the related issue if any and list the checks you ran. Flag changes to saved player data, event order or existing level calculations. Include before-and-after screenshots for playground changes.

See the [MIT license](LICENSE) and [contributors](CONTRIBUTORS.md).
