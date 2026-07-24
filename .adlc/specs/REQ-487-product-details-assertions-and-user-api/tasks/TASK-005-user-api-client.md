---
id: TASK-005
title: "Add UserApi REST client for Petstore /user CRUD endpoints"
status: complete
parent: REQ-487
created: 2026-07-23
updated: 2026-07-23
dependencies: [TASK-003]
---

## Description

Add `api/UserApi.ts`, a thin REST client over the Petstore `/user`
create/get/update/delete endpoints, mirroring the shape of `api/PetApi.ts`
and `api/StoreApi.ts` (one method per endpoint, returns `Promise<APIResponse>`,
no response parsing inside the client). Login/logout/createWithArray/
createWithList are explicitly out of scope.

## Files to Create/Modify

- `api/UserApi.ts` — new `UserApi` class.

## Acceptance Criteria

- [ ] `create(user: PetstoreUser): Promise<APIResponse>` → `POST user`.
- [ ] `getByUsername(username: string): Promise<APIResponse>` → `GET user/{username}`.
- [ ] `update(username: string, user: PetstoreUser): Promise<APIResponse>` → `PUT user/{username}`.
- [ ] `delete(username: string): Promise<APIResponse>` → `DELETE user/{username}`.
- [ ] Class doc comment follows `PetApi`/`StoreApi`'s style (links to `https://petstore.swagger.io/#/user`), each method has a one-line doc comment naming the verb+path.
- [ ] `npm run tc` passes.

## Technical Notes

Mirror `api/PetApi.ts:10-45` exactly in shape:
```ts
export class UserApi {
  constructor(private readonly request: APIRequestContext) {}

  create(user: PetstoreUser): Promise<APIResponse> {
    return this.request.post('user', { data: user });
  }
  getByUsername(username: string): Promise<APIResponse> {
    return this.request.get(`user/${username}`);
  }
  update(username: string, user: PetstoreUser): Promise<APIResponse> {
    return this.request.put(`user/${username}`, { data: user });
  }
  delete(username: string): Promise<APIResponse> {
    return this.request.delete(`user/${username}`);
  }
}
```
No leading slash on paths (relative to the `/v2/` base URL — see the
trailing-slash comment in `Pet.spec.ts`/`Store.spec.ts`).
