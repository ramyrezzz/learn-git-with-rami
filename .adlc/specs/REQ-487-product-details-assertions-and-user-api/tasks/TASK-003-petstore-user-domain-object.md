---
id: TASK-003
title: "Add PetstoreUser domain object"
status: complete
parent: REQ-487
created: 2026-07-23
updated: 2026-07-23
dependencies: []
---

## Description

Add the `PetstoreUser` domain type modeling the Swagger Petstore `/user`
resource, kept separate from the existing `objects/user.ts` (the demo
shop's own login-user model) per ADR-1 in `architecture.md`.

## Files to Create/Modify

- `objects/petstoreUser.ts` — new `PetstoreUser` interface.

## Acceptance Criteria

- [ ] `PetstoreUser` has fields: `id: number`, `username: string`, `firstName: string`, `lastName: string`, `email: string`, `password: string`, `phone: string`, `userStatus: number`.
- [ ] File follows the style of `objects/pet.ts` / `objects/order.ts` (plain exported interface, brief doc comment linking to the Petstore `/user` Swagger docs).
- [ ] `npm run tc` passes.

## Technical Notes

Mirror `objects/pet.ts`'s doc-comment style:
```ts
/**
 * User resource as defined by the Swagger Petstore API.
 * See https://petstore.swagger.io/#/user
 */
```
This is a leaf task with no dependencies — can run in parallel with TASK-001/TASK-002.
