import type { CheckoutInfo } from '@objects/checkout';

/**
 * A realistic set of buyer details used to finalise a checkout.
 * Kept deterministic so the end-to-end flow reads the same on every run.
 */
export const defaultCheckoutInfo: CheckoutInfo = {
    firstName: 'Rami',
    lastName: 'Sharaiyri',
    address: '123 Demo Street, Cluj-Napoca',
};
