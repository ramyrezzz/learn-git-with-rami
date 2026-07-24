/**
 * User resource as defined by the Swagger Petstore API.
 * See https://petstore.swagger.io/#/user
 */
export interface PetstoreUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  userStatus: number;
}
