import { test, expect, request, APIRequestContext } from '@playwright/test';
import { StoreApi } from '@api/StoreApi';
import { createOrder } from '@data/orders';
import type { Order } from '@objects/order';

/**
 * API tests for the Petstore `/store` endpoints (orders and inventory).
 * See https://petstore.swagger.io/#/store
 */
// Trailing slash is required: Playwright resolves request paths with `new URL()`,
// so relative paths (no leading slash) in the API POMs preserve the `/v2` base segment.
const API_BASE_URL = 'https://petstore.swagger.io/v2/';

test.describe('Petstore API - store order lifecycle', () => {
  let api: APIRequestContext;
  let storeApi: StoreApi;

  // A single order is placed, read and deleted across the ordered tests below.
  const order: Order = createOrder();

  test.describe.configure({ mode: 'serial' });

  test.beforeAll(async () => {
    api = await request.newContext({
      baseURL: API_BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
    storeApi = new StoreApi(api);
  });

  test.afterAll(async () => {
    await api.dispose();
  });

  test('POST /store/order - places an order for a pet', async () => {
    const response = await storeApi.placeOrder(order);

    expect(response.ok()).toBeTruthy();
    const body: Order = await response.json();
    expect(body.id).toBe(order.id);
    expect(body.petId).toBe(order.petId);
    expect(body.quantity).toBe(order.quantity);
    expect(body.status).toBe('placed');
  });

  test('GET /store/order/{orderId} - retrieves the placed order', async () => {
    const response = await storeApi.getOrder(order.id);

    expect(response.ok()).toBeTruthy();
    const body: Order = await response.json();
    expect(body.id).toBe(order.id);
    expect(body.petId).toBe(order.petId);
    expect(body.complete).toBe(order.complete);
  });

  test('DELETE /store/order/{orderId} - cancels the order', async () => {
    const response = await storeApi.deleteOrder(order.id);
    expect(response.ok()).toBeTruthy();

    // The order is gone: a follow-up read returns 404.
    const followUp = await storeApi.getOrder(order.id);
    expect(followUp.status()).toBe(404);
  });
});

test.describe('Petstore API - store queries', () => {
  let api: APIRequestContext;
  let storeApi: StoreApi;

  test.beforeAll(async () => {
    api = await request.newContext({
      baseURL: API_BASE_URL,
      extraHTTPHeaders: { Accept: 'application/json' },
    });
    storeApi = new StoreApi(api);
  });

  test.afterAll(async () => {
    await api.dispose();
  });

  test('GET /store/inventory - returns status counts as a map of numbers', async () => {
    const response = await storeApi.getInventory();

    expect(response.ok()).toBeTruthy();
    const inventory: Record<string, number> = await response.json();
    expect(typeof inventory).toBe('object');
    for (const count of Object.values(inventory)) {
      expect(typeof count).toBe('number');
    }
  });

  test('GET /store/order/{orderId} - returns 404 for a non-existent order', async () => {
    // Ids outside 1..10 are treated as invalid by the Petstore and yield a 404.
    const response = await storeApi.getOrder(999_999);
    expect(response.status()).toBe(404);
  });
});
