export type OrderStatus = 'placed' | 'approved' | 'delivered';

/**
 * Store order resource as defined by the Swagger Petstore API.
 * See https://petstore.swagger.io/#/store
 */
export interface Order {
    id: number;
    petId: number;
    quantity: number;
    shipDate: string;
    status: OrderStatus;
    complete: boolean;
}
