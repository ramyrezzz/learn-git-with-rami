# demo-shop-playwright — Architecture

## System Diagram
```
                    Playwright Test Runner
                    (playwright.config.ts)
                            |
        +-------------------+--------------------+
        |                   |                    |
   UI projects          api project         Reporters
 (chromium/firefox/    (browser-agnostic,   (HTML + Allure)
   webkit)              testDir tests/api)
        |                   |
        v                   v
   tests/ (smoke, e2e)  tests/api/
        |                   |
        v                   v
   pages/  <----+       api/  (PetApi, StoreApi)
  (Page Objects)|           |
        |       |           |
        v       |           v
   objects/ (typed domain models: user, pet, order, checkout)
        ^                   ^
        |                   |
   data/ (fixtures: users, pets, orders, checkout)
        |                   |
        v                   v
  FastTrackIT demo shop   Swagger Petstore API
   (baseURL, web UI)      (external REST backend)
```

## Layers
- **Test specs** (`tests/`) — the executable scenarios, grouped by intent:
  `tests/smoke/` (fast confidence), `tests/e2e/` (full flows), `tests/api/`
  (backend contract), plus top-level specs like `HomePage.spec.ts`.
- **Page Objects** (`pages/`) — encapsulate UI locators and interactions for one
  page/screen each (Login, Products, ProductDetails, Cart, Checkout, Home).
  Specs talk to Page Objects, never to raw selectors.
- **API clients** (`api/`) — typed wrappers over REST endpoints (`PetApi`,
  `StoreApi`); API specs call these instead of hitting `request` directly.
- **Domain objects** (`objects/`) — TypeScript types/models for entities (user,
  pet, order, checkout) shared across data and clients.
- **Test data** (`data/`) — fixtures and factories (users, pets, orders,
  checkout) feeding both UI and API tests.

## Key Patterns
- **Page Object Model** for UI, mirrored by an **API client** layer for the
  backend — specs stay declarative and free of low-level detail.
- **Path aliases** (`@pages`, `@objects`, `@data`, `@api`) keep imports stable
  and layer boundaries explicit.
- **Project-based separation** in Playwright config: the `api` project is
  browser-agnostic and runs once; UI projects run per browser and `testIgnore`
  the API directory.
- **`baseURL` via env** (`BASE_URL`) so the target environment is swappable.
- **Dual reporting**: native HTML for local triage, Allure for shareable runs.

## ADRs
(Add architectural decision records here as decisions are made.)
