# SauceDemo Playwright starter

Write the smallest test that fails when the behavior breaks. Follow the layering below. Gavel self-check (`npm run gavel`) is the gate.

## Layering

- `pages/locators/` owns every `getByRole`, `getByText`, `getByLabel`, `getByPlaceholder`, and `getByTestId`.
- `pages/actions/` owns multi-step flows. No `expect` in actions or locators.
- `tests/` stays thin. Inject fixtures from `support/fixtures.ts`. Never `new LoginActions` or `new *Locators` in a spec.
- A single click or fill stays in the spec on a named locator. Do not add a one-line action method.
- `support/factories.ts` owns users, products, buyers, and sort options. Specs do not embed credentials or product copy.

## Locators

1. `getByRole` / `getByLabel` / `getByPlaceholder`
2. Visible text when the text is the behavior
3. `getByTestId` (`data-test` on this site) when the element has no accessible name
4. No CSS, no XPath

## Assertions and waits

- Web-first `expect` only. `toBeVisible`, `toHaveText`, `toHaveURL`, `toHaveAccessibleName`, `expect.poll`.
- No `waitForTimeout`, no `networkidle`, no `page.waitForTimeout`.
- Group each chunk with `test.step`.
- Tag smoke with `@smoke` in the test title.

## Data and isolation

- `UserFactory`, `ProductFactory`, `BuyerFactory`, `SortFactory`.
- Authenticated specs run in the `chromium` project, which loads `storageState` from `tests/auth.setup.ts`.
- Login specs run in the `guest` project with a clean session.
- Each test gets its own browser context. Do not share cart state across tests.

## Checks

```bash
npm run typecheck
npm run lint
npm test
npm run gavel
```
