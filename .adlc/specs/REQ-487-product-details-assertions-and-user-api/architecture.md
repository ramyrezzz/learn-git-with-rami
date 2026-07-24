---
req: REQ-487
status: draft
created: 2026-07-23
updated: 2026-07-23
---

# Architecture — REQ-487: ProductDetailsPage assertions + UserApi

## Approach

Two independent, additive slices — no shared code path, so they can be
implemented and reviewed in parallel.

**A. `ProductDetailsPage` (UI).** Extend the existing Page Object with new
private locators (image, description, price, stock status) and public
getters, following the file's existing "locators are private, actions and
state are public" split. `ProductDetailsPage` is also consumed by
`tests/e2e/Checkout.spec.ts` (`addToCart()`), so all existing public methods
(`addToCart`, `addProductToCart`, `title`) keep their current signatures —
this is purely additive. The cart-badge assertion reuses
`ProductsPage.basketCount()` rather than adding a duplicate counter to
`ProductDetailsPage` or `CartPage` — `Checkout.spec.ts:55-56` already
establishes the pattern of instantiating multiple Page Objects against one
`page` and mixing their calls/assertions, so the new test follows the same
shape instead of inventing a composition mechanism.

**B. `UserApi` (API).** Mirrors `PetApi`/`StoreApi` exactly: one method per
endpoint, each returning `Promise<APIResponse>`, no response-parsing inside
the client. `tests/api/User.spec.ts` copies the `Pet.spec.ts`/`Store.spec.ts`
boilerplate verbatim (same `API_BASE_URL` constant + trailing-slash comment,
same two-`describe` shape: a `serial` lifecycle block with
`beforeAll`/`afterAll` creating an `APIRequestContext` with
`Content-Type`+`Accept` headers, and a queries/negative-case block with
`Accept`-only headers). `objects/petstoreUser.ts` and `data/petstoreUsers.ts`
are new, separate from `objects/user.ts`/`data/users.ts` (per the REQ's
already-resolved naming decision) — mirrors the `objects/pet.ts` +
`data/pets.ts` factory shape (module-level `idCounter`, `createX(overrides)`
spreading defaults, `createXs(count, overrides)` bulk helper).

No `playwright.config.ts`, `tsconfig.json`, CI, or lint config changes are
needed: the `api` project's `testDir: './tests/api'` auto-picks up
`User.spec.ts`, path aliases already cover `@objects`, `@data`, `@api`, and
there is no lint config in the repo (only `tsc --noEmit` gates style).

## Data Model Changes

New domain type `objects/petstoreUser.ts`:

```ts
export interface PetstoreUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  userStatus: number;
}
```

New fixture `data/petstoreUsers.ts`, mirroring `data/pets.ts`'s factory shape:
sequential `idCounter`, `createPetstoreUser(overrides)`, `createPetstoreUsers(count, overrides)`.
Usernames are derived from the counter (`petstore_user_${idCounter}`) rather
than reused across runs, since `/user/{username}` is keyed by username, not
by numeric id — this avoids collisions on the shared public sandbox the same
way `data/pets.ts`/`data/orders.ts` avoid numeric-id collisions.

## API Changes (test-client surface, not production API)

New `api/UserApi.ts`:

| Method | Verb/Path | Notes |
|---|---|---|
| `create(user: PetstoreUser)` | `POST user` | mirrors `PetApi.create` |
| `getByUsername(username: string)` | `GET user/{username}` | |
| `update(username: string, user: PetstoreUser)` | `PUT user/{username}` | Petstore requires the username in the path even though the body also carries a username |
| `delete(username: string)` | `DELETE user/{username}` | |

`create`/`createWithArray`/`createWithList`, `login`/`logout` are explicitly
out of scope per the requirement.

## Key Decisions (ADRs)

### ADR-1: Separate domain object per external resource, even when names collide
**Decision**: `objects/petstoreUser.ts` / `data/petstoreUsers.ts` are new,
distinct files — not a rename or extension of `objects/user.ts` /
`data/users.ts`.
**Rationale**: `objects/user.ts` models the demo shop's *own* login user
(`id, name, email, password`) and is consumed by `LoginPage`,
`UserLogin.spec.ts`, `UserLogout.spec.ts`, and `Checkout.spec.ts`. The
Petstore `User` schema is a different, unrelated external resource that
happens to share the English word "user." Merging them would either corrupt
the UI login fixtures' shape or force an artificial union type. This
generalizes: **when this repo's own domain and an external API's domain use
the same noun for unrelated entities, keep them as separate `objects/`
files named after their origin** (`petstoreUser.ts`, not `user2.ts` or a
merged `user.ts`). Recommending this as an addition to
`.adlc/context/architecture.md`'s ADR section (see below).

### ADR-2: No retry/poll logic for `/user` GET-after-write
**Decision**: `User.spec.ts`'s create → get → update → delete lifecycle
asserts immediate consistency, with no retry or wait, exactly like
`Pet.spec.ts` and `Store.spec.ts` already do (both do delete-then-immediate-
GET-404 with zero retry logic anywhere in the codebase or its git history).
**Rationale**: This resolves the REQ's first Open Question. There is no
existing precedent in this repo for handling eventual consistency on the
public Petstore sandbox, and the two existing API suites already accept
immediate-consistency risk without issue. Introducing retry logic only for
`User.spec.ts` would be an inconsistent, unproven pattern; if staleness
becomes an observed problem, it should be fixed once, for all three suites,
as its own REQ — not special-cased here.

### ADR-3: No negative out-of-stock assertion for BR-4
**Decision**: BR-4 is satisfied by asserting the stock-status text is
visible for at least one product (the one already used by the existing
spec, id `1`, which shows "in stock"). No negative/out-of-stock case is
added.
**Rationale**: Resolves the REQ's second Open Question. Confirming whether
an out-of-stock product exists in the live catalogue is a data-exploration
question, not an architectural one, and the requirement's Acceptance
Criteria only ask for the positive case ("displays a stock-status
indicator"). Keeping scope to the positive case avoids the task depending on
undiscovered, potentially unstable catalogue data. If a negative case is
wanted later, it's a small, separable follow-up.

### ADR-4: 404 test for `getByUsername` uses a reserved/clearly-invalid username, not a numeric convention
**Decision**: The `getByUsername` 404 test uses a username that is
guaranteed not to exist (e.g. a fixed sentinel like
`this_username_should_not_exist_487`), with an explanatory comment — mirroring
`Store.spec.ts:96-98`'s comment style ("Ids outside 1..10 are treated as
invalid...") rather than `Pet.spec.ts`'s bare `getById(0)`.
**Rationale**: `/user/{username}` has no numeric-id convention analogous to
Pet/Store, so id-`0`-style conventions don't transfer; a named sentinel with
a comment is clearer for a string-keyed resource.

## Proposed addition to `.adlc/context/architecture.md`

Add to the **Key Patterns** section:

> - **Separate domain objects per external resource**, even when this
>   repo's own UI domain and an external API share a noun (e.g. the demo
>   shop's own `user` vs. the Petstore API's `user`) — name the new file
>   after its origin (`petstoreUser.ts`) rather than merging or overloading
>   the existing type (established in REQ-487).
