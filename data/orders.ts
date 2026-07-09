import type { Order } from '@objects/order';

/**
 * Sequential id generator so every generated order is unique within a run.
 * A counter is used (instead of Date.now/Math.random) to keep tests deterministic.
 */
let idCounter = 0;

/**
 * @example
 * const order = createOrder();                    // fully generated
 * const bulk = createOrder({ quantity: 5 });      // only override what you need
 *
 * Note: the Petstore only serves order ids 1..10 reliably, so the generated id
 * is kept inside that range.
 */
export function createOrder(overrides: Partial<Order> = {}): Order {
  idCounter += 1;
  return {
    id: ((idCounter - 1) % 10) + 1,
    petId: 1000 + idCounter,
    quantity: 1,
    shipDate: '2026-07-09T00:00:00.000Z',
    status: 'placed',
    complete: true,
    ...overrides,
  };
}

export function createOrders(count: number, overrides: Partial<Order> = {}): Order[] {
  return Array.from({ length: count }, () => createOrder(overrides));
}
