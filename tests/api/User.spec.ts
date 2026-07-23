import { test, expect, request, APIRequestContext } from '@playwright/test';
import { UserApi } from '@api/UserApi';
import type { PetstoreUser } from '@objects/petstoreUser';
import { createPetstoreUser } from '@data/petstoreUsers';

/**
 * API tests against the public Swagger Petstore.
 * See https://petstore.swagger.io/ (v2 REST API).
 */
// Trailing slash is required: Playwright resolves request paths with `new URL()`,
// so relative paths (no leading slash) in the API POMs preserve the `/v2` base segment.
const API_BASE_URL = 'https://petstore.swagger.io/v2/';

test.describe('Petstore API - user lifecycle', () => {
  let api: APIRequestContext;
  let userApi: UserApi;
  let testUser: PetstoreUser;

  // A single user is created, read, updated and deleted across the ordered tests below.
  // A sequential username keeps the user from clashing with other runs on the shared server.
  test.describe.configure({ mode: 'serial' });

  test.beforeAll(async () => {
    api = await request.newContext({
      baseURL: API_BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
    userApi = new UserApi(api);
    testUser = createPetstoreUser();
  });

  test.afterAll(async () => {
    await api.dispose();
  });

  test('BR-6: POST /user - creates a new user', async () => {
    const response = await userApi.create(testUser);

    // Petstore returns {code, type, message} on POST /user success
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.code).toBe(200);
  });

  test('BR-7: GET /user/{username} - retrieves the created user', async () => {
    const response = await userApi.getByUsername(testUser.username);

    expect(response.ok()).toBeTruthy();
    const body: PetstoreUser = await response.json();
    expect(body.username).toBe(testUser.username);
    expect(body.firstName).toBe(testUser.firstName);
    expect(body.lastName).toBe(testUser.lastName);
    expect(body.email).toBe(testUser.email);
    expect(body.password).toBe(testUser.password);
    expect(body.phone).toBe(testUser.phone);
    expect(body.userStatus).toBe(testUser.userStatus);
  });

  test('BR-8: PUT /user/{username} - updates mutable fields', async () => {
    const updated: PetstoreUser = { ...testUser, email: 'updated@demo.com', phone: '555-0200' };

    const response = await userApi.update(testUser.username, updated);

    // Petstore returns {code, type, message} on PUT /user/{username} success
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.code).toBe(200);

    // Follow-up GET confirms the change persisted
    const getResponse = await userApi.getByUsername(testUser.username);
    expect(getResponse.ok()).toBeTruthy();
    const getBody: PetstoreUser = await getResponse.json();
    expect(getBody.email).toBe(updated.email);
    expect(getBody.phone).toBe(updated.phone);
  });

  test('BR-9: DELETE /user/{username} - removes the user', async () => {
    const response = await userApi.delete(testUser.username);
    expect(response.ok()).toBeTruthy();

    // The user is gone: a follow-up read returns 404.
    const followUp = await userApi.getByUsername(testUser.username);
    expect(followUp.status()).toBe(404);
  });
});

test.describe('Petstore API - user queries', () => {
  let api: APIRequestContext;
  let userApi: UserApi;

  test.beforeAll(async () => {
    api = await request.newContext({
      baseURL: API_BASE_URL,
      extraHTTPHeaders: { Accept: 'application/json' },
    });
    userApi = new UserApi(api);
  });

  test.afterAll(async () => {
    await api.dispose();
  });

  test('BR-10: GET /user/{username} - returns 404 for a non-existent username', async () => {
    // Use a sentinel username that clearly does not exist.
    // Mirroring the phrasing from Store.spec.ts: descriptive enough to be self-documenting.
    const response = await userApi.getByUsername('this_username_should_not_exist_487');
    expect(response.status()).toBe(404);
  });
});
