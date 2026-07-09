import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { Order } from '@objects/order';

/**
 * Page-Object-Model for the Petstore `/store` endpoints.
 * Encapsulates the verb, path and payload of each call; callers assert on the
 * returned {@link APIResponse}.
 * See https://petstore.swagger.io/#/store
 */
export class StoreApi {
  constructor(private readonly request: APIRequestContext) {}

  /** POST /store/order — place an order for a pet. */
  placeOrder(order: Order): Promise<APIResponse> {
    return this.request.post('store/order', { data: order });
  }

  /** GET /store/order/{orderId} — find a purchase order by id. */
  getOrder(id: number): Promise<APIResponse> {
    return this.request.get(`store/order/${id}`);
  }

  /** DELETE /store/order/{orderId} — delete a purchase order by id. */
  deleteOrder(id: number): Promise<APIResponse> {
    return this.request.delete(`store/order/${id}`);
  }

  /** GET /store/inventory — pet inventories grouped by status. */
  getInventory(): Promise<APIResponse> {
    return this.request.get('store/inventory');
  }
}
