import { test, expect, request, APIRequestContext } from '@playwright/test';
import { PetApi } from '@api/PetApi';
import { createPet } from '@data/pets';
import type { Pet } from '@objects/pet';

/**
 * API tests against the public Swagger Petstore.
 * See https://petstore.swagger.io/ (v2 REST API).
 */
// Trailing slash is required: Playwright resolves request paths with `new URL()`,
// so relative paths (no leading slash) in the API POMs preserve the `/v2` base segment.
const API_BASE_URL = 'https://petstore.swagger.io/v2/';

test.describe('Petstore API - pet lifecycle', () => {
  let api: APIRequestContext;
  let petApi: PetApi;

  // A single pet is created, read, updated and deleted across the ordered tests below.
  // A large, run-specific id keeps the pet from clashing with other users of the shared server.
  const pet: Pet = createPet({ id: 9_900_000 + Math.floor(Date.now() % 100_000) });

  test.describe.configure({ mode: 'serial' });

  test.beforeAll(async () => {
    api = await request.newContext({
      baseURL: API_BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
    petApi = new PetApi(api);
  });

  test.afterAll(async () => {
    await api.dispose();
  });

  test('POST /pet - creates a new pet', async () => {
    const response = await petApi.create(pet);

    expect(response.ok()).toBeTruthy();
    const body: Pet = await response.json();
    expect(body.id).toBe(pet.id);
    expect(body.name).toBe(pet.name);
    expect(body.status).toBe('available');
  });

  test('GET /pet/{petId} - retrieves the created pet', async () => {
    const response = await petApi.getById(pet.id);

    expect(response.ok()).toBeTruthy();
    const body: Pet = await response.json();
    expect(body.id).toBe(pet.id);
    expect(body.name).toBe(pet.name);
    expect(body.photoUrls).toEqual(pet.photoUrls);
  });

  test('PUT /pet - updates the pet name and status', async () => {
    const updated: Pet = { ...pet, name: `${pet.name}_updated`, status: 'sold' };

    const response = await petApi.update(updated);

    expect(response.ok()).toBeTruthy();
    const body: Pet = await response.json();
    expect(body.name).toBe(updated.name);
    expect(body.status).toBe('sold');
  });

  test('DELETE /pet/{petId} - removes the pet', async () => {
    const response = await petApi.delete(pet.id);
    expect(response.ok()).toBeTruthy();

    // The pet is gone: a follow-up read returns 404.
    const followUp = await petApi.getById(pet.id);
    expect(followUp.status()).toBe(404);
  });
});

test.describe('Petstore API - pet queries', () => {
  let api: APIRequestContext;
  let petApi: PetApi;

  test.beforeAll(async () => {
    api = await request.newContext({
      baseURL: API_BASE_URL,
      extraHTTPHeaders: { Accept: 'application/json' },
    });
    petApi = new PetApi(api);
  });

  test.afterAll(async () => {
    await api.dispose();
  });

  test('GET /pet/findByStatus - returns only pets with the requested status', async () => {
    const response = await petApi.findByStatus('available');

    expect(response.ok()).toBeTruthy();
    const body: Pet[] = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    // Every returned pet must honour the filter.
    for (const p of body) {
      expect(p.status).toBe('available');
    }
  });

  test('GET /pet/{petId} - returns 404 for a non-existent pet', async () => {
    const response = await petApi.getById(0);
    expect(response.status()).toBe(404);
  });
});
