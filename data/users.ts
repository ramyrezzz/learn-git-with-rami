import type { User } from '@objects/user';

/**
 * Sequential id generator so every generated user is unique within a run.
 * A counter is used (instead of Date.now/Math.random) to keep tests deterministic.
 */
let idCounter = 0;

/**
 * @example
 * const user = createUser();                     // fully generated
 * const admin = createUser({ name: 'admin' });   // only override what you need
 */
export function createUser(overrides: Partial<User> = {}): User {
  idCounter += 1;
  return {
    id: idCounter,
    name: `test_user_${idCounter}`,
    email: `test_user_${idCounter}@demo.com`,
    password: 'demo!',
    ...overrides,
  };
}

export function createUsers(count: number, overrides: Partial<User> = {}): User[] {
  return Array.from({ length: count }, () => createUser(overrides));
}

/**
 * Known good accounts that already exist on the demo shop and can be logged in with.
 * Add more entries here to have the positive login test run against each of them.
 */
export const validUsers: User[] = [
  createUser({ name: 'dino', email: 'dino@b.com', password: 'choochoo' }),
  createUser({ name: 'beetle', email: 'beetle@b.com', password: 'choochoo' }),
  createUser({ name: 'turtle', email: 'turtle@b.com', password: 'choochoo' }),
];

/**
 * Accounts that should NOT be able to log in (unregistered / wrong credentials).
 * The negative login test asserts each of these fails to authenticate.
 */
export const invalidUsers: User[] = [
  createUser({ name: 'beetle', email: 'beetle@b.com', password: 'wrongPassword' }),
  createUser({ name: 'wrongUser', email: 'wrongUser@b.com', password: 'choochoo' }),
];

/**
 * Accounts that should NOT be able to log in (Locked Account).
 * The negative login test asserts each of these fails to authenticate.
 */
export const lockedUsers: User[] = [
  createUser({ name: 'locked', email: 'choochoo@b.com', password: 'choochoo' }),
];
