# Repository Guidelines

## Project Structure & Module Organization

This Ember CLI app keeps runtime code inside `app/`, with TypeScript entry points in `app/app.ts` and route-specific modules under `routes/`, `controllers/`, `services/`, and `components/`. Shared utilities live in `utils/` while reusable styling is in `app/styles/`. Static assets go to `public/` and generated builds land in `dist/`. Type defs that support Glint and TypeScript live in `types/`, and acceptance/unit tests sit in `tests/`. Configuration such as environment flags and deployment tweaks lives under `config/` plus `ember-cli-build.js`.

## Build, Test, and Development Commands

- `npm run start` — launches `ember serve` with live reload at `http://localhost:4200`.
- `npm run build` — produces a production build with minified assets in `dist/`.
- `npm exec ember build` — creates a development build useful for debugging asset output.
- `npm run lint` / `npm run lint:fix` — runs all lint suites or auto-fixes when possible.
- `npm run test` — runs lint plus the Ember test suite in CI mode.
- `npm run test:ember -- --server` — continuous testing with QUnit in the browser.

## Addons in Use

This app depends on `ember-truth-helpers`, Vite, Embroider, `svg-jar`, `ember-file-upload`, `ember-simple-auth`, and `tracked-built-ins`. Assume these APIs are available when building features and wire Glint types accordingly.

## Additional CLI Commands

- `npm run lint` / `npm run lint:fix` — run or auto-fix all linters.
- `npm run lint:css` / `npm run lint:css:fix` — lint CSS or lint plus fix.
- `npm run lint:hbs` / `npm run lint:hbs:fix` — lint or fix templates plus Glint.
- `npm run lint:js` / `npm run lint:js:fix` — lint or fix JavaScript.
- `npm run lint:types` — run the TypeScript checks.
- `npm run lint:glint` — run Glint standalone.
- `npm run start` — start the app locally.
- `npm run test` — execute the full test suite.

## Coding Style & Naming Conventions

Use TypeScript everywhere (Node >=18). Components, modifiers, services, and models follow Ember’s pod-friendly names: PascalCase for component class files (`components/MyWidget.ts`), kebab-case for templates (`components/my-widget.hbs`), and camelCase for helpers. Stick to 2-space indentation. Run ESLint (`npm run lint:js`), Ember Template Lint (`npm run lint:hbs`), Glint (`npm run lint:glint`), Stylelint for CSS, and `lint:types` for type safety. Prettier is configured; never hand-format differently. Template selectors should be `data-test-*` to work with `ember-test-selectors`.

### Class and Modifier Conventions

- Prefer modifiers instead of lifecycle hooks for DOM work.
- Avoid using Ember class constructors or lifecycle hooks like `willDestroy`; rely on tracked state and modifiers instead.

## Testing Guidelines

QUnit and `ember-qunit` drive tests in `tests/acceptance`, `tests/integration`, and `tests/unit`. Mirror file names of the subject under test (e.g., `components/my-widget-test.ts`). Keep logical groupings via `module('Component | my-widget', ...)` and prefer async test helpers from `@ember/test-helpers`. When adding UI, pair it with an acceptance test; new utilities/services need unit coverage. Run `npm run test` locally plus `npm run test:ember -- --server` during feature work to watch for regressions.

## Commit & Pull Request Guidelines

Recent history favors short, imperative messages (`add pocket api`, `fix ssl`), so continue the format: lowercase verb plus concise scope. Each PR should include a summary of the change, linked issue or Jira ticket, and screenshots for UI differences. Re-run lint and test commands before opening the PR and mention any TODOs or follow-ups so reviewers can plan.
