# demo-shop-playwright — Conventions

## File Organization
```
tests/          Test specs, grouped by intent
  smoke/        Fast confidence checks (UserLogin, UserLogout, ProductDetails)
  e2e/          Full user flows (Checkout)
  api/          Backend contract tests (Pet, Store)
  *.spec.ts     Top-level specs (e.g. HomePage.spec.ts)
pages/          Page Objects (one per screen), imported via @pages/*
api/            REST API clients (PetApi, StoreApi), imported via @api/*
objects/        Typed domain models (user, pet, order, checkout), via @objects/*
data/           Test data / fixtures (users, pets, orders, checkout), via @data/*
```
Layer imports always go through path aliases (`@pages`, `@api`, `@objects`,
`@data`) — never relative `../../` across layers.

## Naming
- **Spec files**: `PascalCase` + `.spec.ts` (e.g. `Checkout.spec.ts`,
  `UserLogin.spec.ts`). Name after the feature/flow under test.
- **Page Objects**: `PascalCase` + `Page` suffix, one file per screen
  (e.g. `LoginPage.ts`, `ProductDetailsPage.ts`). Class name matches the file.
- **API clients**: `PascalCase` + `Api` suffix (e.g. `PetApi.ts`, `StoreApi.ts`).
- **Domain objects & data**: `lowercase` singular for models (`user.ts`,
  `pet.ts`), `lowercase` plural for data fixtures (`users.ts`, `pets.ts`).

## Testing
- **Framework**: Playwright Test. UI runs on Chromium, Firefox, WebKit; the
  `api` project is browser-agnostic and runs once.
- **Structure**: specs drive Page Objects (UI) or API clients (API); no raw
  selectors or raw `request` calls in specs.
- **Target env**: `baseURL` defaults to the FastTrackIT demo shop and is
  overridable via `BASE_URL`.
- **Type check**: `npm run tc` (`tsc --noEmit`) — TypeScript is `strict` with
  `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`.
- **Common commands**: `npm test` (all), `npm run test:smoke`, `npm run test:e2e`,
  `npm run test:api`, `npm run allure:report`.
- Always run tests (and `tc`) before committing.

## Test Data Cleanup
- Clean up all generated test data after each run; keep exactly 3 realistic
  "showcase" entries. Do not delete the existing seed test users.
- Re-seed showcase entries if a run affected them, and confirm cleanup before
  ending a session.

## Error Handling
- Prefer Playwright's built-in auto-waiting and web-first assertions
  (`expect(locator).to...`) over manual waits/sleeps.
- API clients surface status codes and typed responses so specs assert on
  contract, not on transport details.

## Git Conventions
- Never commit directly to `main`/`master`; branch first using
  `feature/`, `fix/`, `task/`, or `test/` prefixes.
- Conventional, business-oriented commit messages; clean and specific; no
  "co-authored-by Claude".
- Run tests before every commit. Squash to a clean history (>3 WIP commits)
  before merging. PR title follows conventional-commit format; never self-merge
  without review.
