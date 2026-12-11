# SauceDemo Playwright starter

Small Playwright + TypeScript suite against [SauceDemo](https://www.saucedemo.com). Built for a live interview: a few passing specs, a thin page layer, and room to change a flow in minutes.

Demo users live in `support/factories.ts`. The password for every demo account is `secret_sauce`. `standard_user` and `locked_out_user` are the ones this suite uses.

## Setup

```bash
npm ci
npx playwright install
```

`npm ci` installs the pinned toolchain. `npx playwright install` downloads the browsers. This suite launches Chromium only, so `npx playwright install chromium` is enough. CI installs the system libraries with `npx playwright install --with-deps chromium`.

## Run

| Command                | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm test`             | All projects, headless                       |
| `npm run test:headed`  | Same tests with a visible browser            |
| `npm run test:ui`      | Playwright UI mode                           |
| `npm run test:smoke`   | Tests whose title contains `@smoke`          |
| `npm run lint`         | ESLint, including `eslint-plugin-playwright` |
| `npm run format:check` | Prettier                                     |
| `npm run typecheck`    | `tsc --noEmit`                               |
| `npm run report`       | Open the last HTML report                    |
| `npm run gavel`        | Gavel self-check (constitution scan)         |
| `npm run gavel:audit`  | Gavel audit plus the self-check              |

One spec:

```bash
npx playwright test tests/checkout.spec.ts --project=chromium
```

Login specs run in the `guest` project (no saved session):

```bash
npx playwright test tests/login.spec.ts --project=guest
```

Failures keep a trace and a screenshot. Open them from the HTML report.

## Structure

```
playwright.config.ts      baseURL, Chromium, trace + screenshot on failure, HTML reporter
tests/auth.setup.ts       signs in standard_user and writes storageState
tests/*.spec.ts           specs
pages/locators/           element names only
pages/actions/            multi-step flows, no assertions
support/fixtures.ts       injects actions and locators
support/factories.ts      users, products, buyers, sort options
gavel.config.json         self-check threshold and factory path
```

Two browser projects:

- `guest` runs `login.spec.ts` with an empty session.
- `chromium` depends on `setup`, loads the standard-user `storageState`, and runs the other specs. The saved file is gitignored under `playwright/.auth/`.

## Conventions

- Specs import `test` and `expect` from `support/fixtures.ts`. They do not construct page objects.
- Locator classes own every `getBy*` call. Prefer role and accessible name. SauceDemo exposes `data-test`; use `getByTestId` only when the element has no accessible name.
- Action methods are real flows (sign in, open inventory, add and open the cart, place an order). A single click stays in the spec on a named locator.
- Assertions stay in specs. Use web-first matchers. No `waitForTimeout` and no `networkidle`.
- Strings the product owns (usernames, product names, sort labels, buyer fields) come from factories.
- Tag a test `@smoke` by putting that token in the title.
- `AGENTS.md` and `.cursor/rules/playwright.mdc` tell Cursor and Claude to generate the same shape.

## Add a test fast

1. Put any new user, product, buyer, or label in `support/factories.ts`.
2. Name the element in the matching file under `pages/locators/`. Role and accessible name first.
3. If the user does more than one thing, add that flow to the action class. If it is one click, call the locator from the spec.
4. Create `tests/<area>.spec.ts`. Import `test` and `expect` from `support/fixtures.ts`. Request the fixtures you need. Wrap each chunk in `test.step`. Assert visible state.
5. Run it: `npx playwright test tests/<area>.spec.ts --project=chromium`.
6. `npm run lint && npm run typecheck && npm run gavel`.

Login behavior belongs in `tests/login.spec.ts` so it stays on the guest project.

## Gavel

[Gavel](https://github.com/dsolisp/gavel) is installed as `@dsolisp/gavel` and wired to `npm run gavel` (`gavel self-check`). The same command via npx is `npx @dsolisp/gavel self-check`. Exit code 0 means no finding at the configured threshold (`warning`). `npm run gavel:audit` adds the suite-health audit.
