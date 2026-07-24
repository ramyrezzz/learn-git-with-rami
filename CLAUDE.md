# demo-shop-playwright

End-to-end (UI) and API test-automation framework for the FastTrackIT demo shop
(`https://fasttrackit-test.netlify.app/`) and the Swagger Petstore API, built on
Playwright Test + TypeScript with the Page Object Model and Allure reporting.

## Project Context (`.adlc/context/`)
Read these before non-trivial work — they are the source of truth:
- **[project-overview.md](.adlc/context/project-overview.md)** — what this is, tech stack, scope.
- **[architecture.md](.adlc/context/architecture.md)** — layers (specs → pages/api → objects → data), system diagram, patterns.
- **[conventions.md](.adlc/context/conventions.md)** — file organization, naming, testing, git conventions.
- **[taxonomy.md](.adlc/context/taxonomy.md)** — retrieval tag vocabulary for REQs/bugs/lessons.

## ADLC Workflow
Spec-driven development lives under `.adlc/`. Standard flow:

`/spec` → `/validate` → `/architect` → `/validate` → implement → `/reflect` → `/review` → `/wrapup`

Or run the full pipeline with `/proceed`. Specs live in `.adlc/specs/`, bugs in
`.adlc/bugs/`, and captured knowledge in `.adlc/knowledge/{assumptions,lessons}/`.

## Quick Reference

### Layout
- `tests/` — specs, grouped: `smoke/` (fast checks), `e2e/` (full flows), `api/` (backend contract)
- `pages/` — Page Objects (`@pages/*`), one per screen
- `api/` — REST clients (`@api/*`), e.g. `PetApi`, `StoreApi`
- `objects/` — typed domain models (`@objects/*`)
- `data/` — test data / fixtures (`@data/*`)

Cross-layer imports go through path aliases, never relative `../../`.

### Commands
- `npm test` — run everything · `npm run test:smoke` / `test:e2e` / `test:api`
- `npm run tc` — type-check (`tsc --noEmit`)
- `npm run allure:report` — generate + open Allure report
- `BASE_URL=...` overrides the target environment

### Conventions
- Specs: `PascalCase.spec.ts`; Page Objects: `*Page.ts`; API clients: `*Api.ts`;
  domain models `lowercase.ts` (singular), data fixtures `lowercase.ts` (plural).
- Specs drive Page Objects / API clients — no raw selectors or raw `request` in specs.
- Prefer Playwright auto-waiting and web-first assertions over manual sleeps.

### Working Rules
- Never commit to `main`/`master`; branch with `feature/`, `fix/`, `task/`, `test/`.
- Run tests and `npm run tc` before committing. Conventional commit messages.
- After each run, clean up generated test data; keep exactly 3 realistic
  showcase entries and don't delete the existing seed test users.
