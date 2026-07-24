---
id: REQ-487
title: "Extend ProductDetailsPage assertions and add UserApi /user coverage"
status: approved
deployable: true
created: 2026-07-23
updated: 2026-07-23
component: "tests/product-details-and-user-api"
domain: "testing"
stack: ["playwright", "typescript", "petstore-api"]
concerns: ["test-coverage", "reliability"]
tags: ["ProductDetailsPage", "UserApi", "petstore-user", "assertions"]
---

## Description

Two independent test-coverage gaps close in this REQ:

1. **`ProductDetailsPage` (UI)** — the current Page Object and
   `tests/smoke/ProductDetails.spec.ts` only assert the page title. A live
   check of `#/product/1` shows the page actually renders a product image
   (with descriptive `alt` text), a description paragraph, a price
   (`"<amount> EUR"`, e.g. `15.99 EUR`), a stock-status line (`"in stock"`),
   and an add-to-cart control that increments the header cart badge. None of
   this is currently locatable through the Page Object or asserted in specs.
   This REQ extends `ProductDetailsPage` with locators/getters for these
   elements and adds assertions exercising them, plus an assertion that
   adding an item from the details page updates the basket badge — mirroring
   the badge-update coverage `ProductsPage` already gets from its own
   add-to-cart action.

2. **`UserApi` (API)** — `PetApi` and `StoreApi` already give CRUD-style
   coverage of the Petstore `/pet` and `/store` resources; the `/user`
   resource has no client or tests at all. This REQ adds a `UserApi` client
   (mirroring the existing `PetApi`/`StoreApi` shape: one method per
   endpoint, callers assert on the returned `APIResponse`) and a
   `tests/api/User.spec.ts` suite covering the CRUD subset of `/user`
   (create, get-by-username, update, delete). Login/logout are explicitly
   deferred (see Out of Scope).

   The Petstore `User` schema (`id`, `username`, `firstName`, `lastName`,
   `email`, `password`, `phone`, `userStatus`) is unrelated to the existing
   UI-domain `objects/user.ts` (`id`, `name`, `email`, `password`, used by
   `LoginPage`/`data/users.ts`). To avoid colliding the two, this REQ
   introduces a distinct domain object, `objects/petstoreUser.ts`, and a
   matching fixture, `data/petstoreUsers.ts` (factory pattern matching
   `data/pets.ts`/`data/orders.ts`) — the existing UI `user.ts`/`users.ts`
   are untouched.

## System Model

### Entities

| Entity | Field | Type | Constraints |
|--------|-------|------|-------------|
| PetstoreUser | id | number | required, unique within a test run (mirrors the large-id convention used by `validPets`) |
| PetstoreUser | username | string | required, unique |
| PetstoreUser | firstName | string | required |
| PetstoreUser | lastName | string | required |
| PetstoreUser | email | string | required |
| PetstoreUser | password | string | required |
| PetstoreUser | phone | string | optional |
| PetstoreUser | userStatus | number | required, integer (Petstore uses it as a generic status code) |

## Business Rules

- [ ] BR-1: The product-details page displays a product image whose `alt` text includes the product's name.
- [ ] BR-2: The product-details page displays a non-empty description paragraph.
- [ ] BR-3: The product-details page displays a price matching the pattern `<number>.<two-decimals> EUR` (e.g. `15.99 EUR`).
- [ ] BR-4: The product-details page displays a stock-status indicator (e.g. `in stock`).
- [ ] BR-5: Clicking the add-to-cart control on the product-details page increments the header cart badge count by 1 per click.
- [ ] BR-6: `UserApi.create` sends a `PetstoreUser` payload to `POST /user`; the created user's fields, once fetched, match what was submitted.
- [ ] BR-7: `UserApi.getByUsername` retrieves a previously created user by `username` via `GET /user/{username}`.
- [ ] BR-8: `UserApi.update` changes mutable fields (e.g. `email`, `phone`) of an existing user via `PUT /user/{username}`, and a follow-up `GET` reflects the change.
- [ ] BR-9: `UserApi.delete` removes the user via `DELETE /user/{username}`; a follow-up `GET` for that username returns `404`.
- [ ] BR-10: `GET /user/{username}` for a non-existent username returns `404`.

## Acceptance Criteria

- [ ] `ProductDetailsPage` exposes locators/getters for the product image, description, price, stock status, and (already-existing) add-to-cart control — no raw selectors in specs.
- [ ] `tests/smoke/ProductDetails.spec.ts` (or a new spec under the same suite) asserts BR-1 through BR-4 for at least one product.
- [ ] A test asserts BR-5: adding a product from the details page increases the cart badge count by 1, using `ProductsPage.basketCount()` (or an equivalent details-page getter) exactly as `ProductsPage`/`CartPage` specs already do.
- [ ] `api/UserApi.ts` exists with `create`, `getByUsername`, `update`, and `delete` methods, typed against `PetstoreUser`, following the `PetApi`/`StoreApi` doc-comment and method-shape conventions.
- [ ] `objects/petstoreUser.ts` defines the `PetstoreUser` interface; `data/petstoreUsers.ts` exports a `createPetstoreUser` factory (sequential id, matching the `createUser`/`createPet` pattern) and any fixture arrays the tests need.
- [ ] `tests/api/User.spec.ts` covers BR-6 through BR-10, using `test.describe.configure({ mode: 'serial' })` for the create → get → update → delete lifecycle, matching the structure of `tests/api/Pet.spec.ts`.
- [ ] `npm run tc` and the full test suite (`npm test`) pass after the changes.

## External Dependencies

- None — reuses the existing Petstore `https://petstore.swagger.io/v2/` sandbox already used by `PetApi`/`StoreApi`, and the existing FastTrackIT demo shop UI.

## Assumptions

- The Petstore `/user` CRUD endpoints do not require prior authentication, consistent with how `PetApi`/`StoreApi` are called today (no login step in `Pet.spec.ts`/`Store.spec.ts`).
- The product-details DOM structure observed on `#/product/1` (image, price, description paragraph, `in stock` text) is representative of other catalogue products.
- Price is always rendered as `<digits>.<two-digits> EUR` (no alternate currency or locale formatting).

## Open Questions

- [x] The public Petstore sandbox is known to sometimes return stale/cached data on `GET` immediately after a `POST`/`PUT` (shared, unauthenticated server). Should `User.spec.ts` add a retry/poll for `GET` assertions the way `Pet.spec.ts`/`Store.spec.ts` currently do not, or accept the same flakiness risk they already accept? — **Resolved in `architecture.md` ADR-2**: no retry/poll, stay consistent with existing Pet/Store suites.
- [x] Product 1 shows `in stock` — is an out-of-stock product available in the catalogue to also assert the negative case, or is `in stock` the only state ever observed in this demo shop? — **Resolved in `architecture.md` ADR-3**: scope BR-4 to the positive case only; no negative case added.

## Out of Scope

- Wishlist (heart button) behavior on the product-details page.
- `/user/login`, `/user/logout`, `/user/createWithArray`, `/user/createWithList` — deferred to a future REQ.
- Any quantity selector/stepper on the product-details page (none exists in the current UI).
- Changes to the existing UI-domain `objects/user.ts` / `data/users.ts` (login fixtures) — they remain untouched.

## Retrieved Context

No prior context retrieved — no tagged documents matched this area.
