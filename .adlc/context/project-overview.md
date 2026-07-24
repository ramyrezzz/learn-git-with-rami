# demo-shop-playwright — Project Overview

## What It Does
An end-to-end and API test-automation framework for the FastTrackIT demo shop
(`https://fasttrackit-test.netlify.app/`). It exercises the web storefront —
login/logout, product browsing, product details, cart, and checkout — through
UI tests, and validates a separate REST backend (Swagger Petstore) through API
tests. Results are published as both the native Playwright HTML report and
Allure reports. The suite is layered into `smoke`, `e2e`, and `api` groupings so
fast confidence checks and deeper flows can run independently.

## Tech Stack
| Concern            | Choice                                                    |
| ------------------ | --------------------------------------------------------- |
| Language           | TypeScript (strict; `nodenext` modules, `esnext` target)  |
| Test runner        | Playwright Test (`@playwright/test` ^1.60)                |
| Browsers           | Chromium, Firefox, WebKit (UI); browser-agnostic API proj |
| Reporting          | Playwright HTML + Allure (`allure-playwright`, `allure-commandline`) |
| Design pattern     | Page Object Model + typed data/domain objects             |
| Path aliases       | `@pages/*`, `@objects/*`, `@data/*`, `@api/*`             |
| System under test  | FastTrackIT demo shop (web) + Swagger Petstore (API)      |

## Project Scope

### In Scope
- UI test coverage of the demo shop: authentication, product listing/details,
  cart, and checkout flows.
- API test coverage of the Petstore backend: pet and store endpoints.
- Page Objects, API clients, domain objects, and test data fixtures.
- Multi-browser execution and Allure/HTML reporting.

### Out of Scope
- The application under test itself (demo shop and Petstore are external).
- Load/performance testing and visual-regression testing.
- CI/CD pipeline definitions (config supports `CI`, but pipelines are external).
