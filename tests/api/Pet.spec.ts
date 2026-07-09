import { test, expect, request, APIRequestContext } from '@playwright/test';
import { PetApi } from '@api/PetApi';
import type { Pet } from '@objects/pet';
import { validPets } from '@data/pets';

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
  
  for (const pet of validPets) {
    test(`POST /pet - creates a new pet: ${pet.name}`, async () => {
      const response = await petApi.create(pet);

      expect(response.ok()).toBeTruthy();
      const body: Pet = await response.json();
      expect(body.id).toBe(pet.id);
      expect(body.name).toBe(pet.name);
      expect(body.status).toBe(pet.status);
    });

    test(`GET /pet/{petId} - retrieves the created pet: ${pet.name}`, async () => {
      const response = await petApi.getById(pet.id);

      expect(response.ok()).toBeTruthy();
      const body: Pet = await response.json();
      expect(body.id).toBe(pet.id);
      expect(body.name).toBe(pet.name);
      expect(body.photoUrls).toEqual(pet.photoUrls);
      expect(body.status).toBe(pet.status);
      expect(body.tags).toEqual(pet.tags);
    });

    test(`PUT /pet - updates the pet name and status: ${pet.name}`, async () => {
      const updated: Pet = { ...pet, name: `${pet.name}_updated`, status: 'sold' };

      const response = await petApi.update(updated);

      expect(response.ok()).toBeTruthy();
      const body: Pet = await response.json();
      expect(body.name).toBe(updated.name);
      expect(body.status).toBe('sold');
      expect(body.tags).toEqual(updated.tags);
    });

    test(`PUT /pet - updates the pet Tags : ${pet.name}`, async () => {
      const updated: Pet = { ...pet, tags: [{ id: 3, name: 'tag3' }] };

      const response = await petApi.update(updated);

      expect(response.ok()).toBeTruthy();
      const body: Pet = await response.json();
      expect(body.name).toBe(updated.name);
      expect(body.status).toBe(updated.status);
      expect(body.tags).toEqual(updated.tags);
    });

    test(`POST /pet - updates the pet using Update Form data : ${pet.name}`, async () => {
      const updated: Pet = { ...pet, name: `${pet.name}_updated_form`, status: 'pending'};

      const response = await petApi.updateForm(updated, { 'Content-Type': 'application/x-www-form-urlencoded' });

      expect(response.ok()).toBeTruthy();
      const body = await response.json();
      expect(body.code).toBe(200);
      expect(body.type).toBe('unknown');
      expect(body).toHaveProperty('message');
      expect(typeof body.message).toBe('string');
    });

    test(`DELETE /pet/{petId} - removes the pet: ${pet.name}`, async () => {
      const response = await petApi.delete(pet.id);
      expect(response.ok()).toBeTruthy();

      // The pet is gone: a follow-up read returns 404.
      const followUp = await petApi.getById(pet.id);
      expect(followUp.status()).toBe(404);
    });
  }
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
