import type { PetstoreUser } from '@objects/petstoreUser';

/**
 * Sequential id generator so every generated user is unique within a run.
 * A counter is used (instead of Date.now/Math.random) to keep tests deterministic.
 */
let idCounter = 0;

/**
 * @example
 * const user = createPetstoreUser();                              // fully generated
 * const alice = createPetstoreUser({ firstName: 'Alice' });       // only override what you need
 */
export function createPetstoreUser(overrides: Partial<PetstoreUser> = {}): PetstoreUser {
  idCounter += 1;
  return {
    id: idCounter,
    username: `petstore_user_${idCounter}`,
    firstName: 'Test',
    lastName: 'User',
    email: `petstore_user_${idCounter}@demo.com`,
    password: 'demo!',
    phone: '555-0100',
    userStatus: 1,
    ...overrides,
  };
}

export function createPetstoreUsers(count: number, overrides: Partial<PetstoreUser> = {}): PetstoreUser[] {
  return Array.from({ length: count }, () => createPetstoreUser(overrides));
}
