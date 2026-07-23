---
id: TASK-004
title: "Add petstoreUsers data fixture factory"
status: complete
parent: REQ-487
created: 2026-07-23
updated: 2026-07-23
dependencies: [TASK-003]
---

## Description

Add a `data/petstoreUsers.ts` fixture factory for `PetstoreUser`, mirroring
the `data/pets.ts` factory shape (sequential id counter, `createX(overrides)`,
bulk `createXs(count, overrides)`), kept separate from `data/users.ts` (the
demo shop's own login fixtures, also consumed by `Checkout.spec.ts`) per
ADR-1.

## Files to Create/Modify

- `data/petstoreUsers.ts` — new `createPetstoreUser`/`createPetstoreUsers` factory.

## Acceptance Criteria

- [ ] Module-level `idCounter` incremented per call, matching `data/pets.ts`'s pattern.
- [ ] `createPetstoreUser(overrides: Partial<PetstoreUser> = {})` returns a `PetstoreUser` with sensible generated defaults for every field and spreads `overrides` last.
- [ ] Generated `username` is derived from the counter (e.g. `petstore_user_${idCounter}`) so it is unique per test run on the shared public sandbox.
- [ ] `createPetstoreUsers(count: number, overrides = {})` bulk-generates an array, matching `createPets`'s signature.
- [ ] `npm run tc` passes.

## Technical Notes

Mirror `data/pets.ts:7-25` exactly in shape:
```ts
let idCounter = 0;
export function createPetstoreUser(overrides: Partial<PetstoreUser> = {}): PetstoreUser {
  idCounter += 1;
  return {
    id: idCounter,
    username: `petstore_user_${idCounter}`,
    firstName: 'Test',
    lastName: 'User',
    email: `petstore_user_${idCounter}@demo.com`,
    password: 'demo!',
    phone: '555-0100',
    userStatus: 1,
    ...overrides,
  };
}
```
No `validX`-style preset array is required (unlike `data/pets.ts`'s
`validPets`) unless the TASK-006 spec needs more than one fixed user —
default to just the factory functions.
