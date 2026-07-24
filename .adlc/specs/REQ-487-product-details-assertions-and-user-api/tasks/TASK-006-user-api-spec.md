---
id: TASK-006
title: "Add User.spec.ts covering /user CRUD lifecycle and 404 cases"
status: complete
parent: REQ-487
created: 2026-07-23
updated: 2026-07-23
dependencies: [TASK-004, TASK-005]
---

## Description

Add `tests/api/User.spec.ts` covering BR-6 through BR-10: create → get →
update → delete lifecycle, and a 404 case for a non-existent username.
Structure mirrors `tests/api/Pet.spec.ts`/`tests/api/Store.spec.ts` exactly
(same `APIRequestContext` setup, same two-`describe` split).

## Files to Create/Modify

- `tests/api/User.spec.ts` — new spec file.

## Acceptance Criteria

- [ ] BR-6: `POST /user` via `UserApi.create` — a follow-up `GET` confirms the created user's fields match what was submitted.
- [ ] BR-7: `GET /user/{username}` via `UserApi.getByUsername` retrieves the created user.
- [ ] BR-8: `PUT /user/{username}` via `UserApi.update` changes mutable fields (e.g. `email`, `phone`); a follow-up `GET` reflects the change.
- [ ] BR-9: `DELETE /user/{username}` via `UserApi.delete` removes the user; a follow-up `GET` returns `404`.
- [ ] BR-10: `GET /user/{username}` for a reserved, clearly non-existent username returns `404`.
- [ ] Lifecycle tests (create/get/update/delete) run in `test.describe.configure({ mode: 'serial' })`, matching `Pet.spec.ts`.
- [ ] `npm run test:api` and `npm run tc` pass.

## Technical Notes

Copy the `APIRequestContext` boilerplate verbatim from `Pet.spec.ts`/`Store.spec.ts`:
```ts
// Trailing slash is required: Playwright resolves request paths with `new URL()`,
// so relative paths (no leading slash) in the API POMs preserve the `/v2` base segment.
const API_BASE_URL = 'https://petstore.swagger.io/v2/';
```
Lifecycle `describe` block: `beforeAll` creates the context with
`{'Content-Type': 'application/json', Accept: 'application/json'}` headers;
queries/negative-case `describe` block: `beforeAll` with `{ Accept: 'application/json' }`
only. Both `afterAll` dispose the context — see `Pet.spec.ts:22-35`,
`108-122`.

Per ADR-4 in `architecture.md`, the BR-10 404 test uses a fixed sentinel
username (e.g. `this_username_should_not_exist_487`) with an explanatory
comment mirroring `Store.spec.ts:96-98`'s phrasing — not a numeric-id
convention (there is none for username-keyed resources).

Per ADR-2, no retry/poll logic is added for GET-after-write — assert
immediate consistency, matching `Pet.spec.ts`/`Store.spec.ts`.
