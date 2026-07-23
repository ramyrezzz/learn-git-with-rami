import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { PetstoreUser } from '@objects/petstoreUser';

/**
 * Page-Object-Model for the Petstore `/user` endpoints.
 * Encapsulates the verb, path and payload of each call; callers assert on the
 * returned {@link APIResponse}.
 * See https://petstore.swagger.io/#/user
 */
export class UserApi {
  constructor(private readonly request: APIRequestContext) {}

  /** POST /user — create a new user. */
  create(user: PetstoreUser): Promise<APIResponse> {
    return this.request.post('user', { data: user });
  }

  /** GET /user/{username} — get a user by username. */
  getByUsername(username: string): Promise<APIResponse> {
    return this.request.get(`user/${username}`);
  }

  /** PUT /user/{username} — update an existing user. */
  update(username: string, user: PetstoreUser): Promise<APIResponse> {
    return this.request.put(`user/${username}`, { data: user });
  }

  /** DELETE /user/{username} — delete a user. */
  delete(username: string): Promise<APIResponse> {
    return this.request.delete(`user/${username}`);
  }
}
