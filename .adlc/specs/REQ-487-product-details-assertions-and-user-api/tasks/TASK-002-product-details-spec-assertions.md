---
id: TASK-002
title: "Add ProductDetails.spec.ts assertions for content and cart-badge increment"
status: complete
parent: REQ-487
created: 2026-07-23
updated: 2026-07-23
dependencies: [TASK-001]
---

## Description

Extend `tests/smoke/ProductDetails.spec.ts` (currently a single test
asserting only the title) with assertions covering BR-1 through BR-5: image
alt text, non-empty description, price format, stock status, and that
clicking add-to-cart increments the header cart badge.

## Files to Create/Modify

- `tests/smoke/ProductDetails.spec.ts` — add assertions using the new `ProductDetailsPage` getters from TASK-001.

## Acceptance Criteria

- [ ] BR-1: asserts the product image is visible and its `alt` attribute contains the product's name.
- [ ] BR-2: asserts the description paragraph is visible and non-empty.
- [ ] BR-3: asserts the price text matches `/^\d+\.\d{2} EUR$/`.
- [ ] BR-4: asserts the stock-status text (`in stock`) is visible.
- [ ] BR-5: asserts that clicking add-to-cart on the details page increments `ProductsPage.basketCount()` by 1.
- [ ] All new assertions use Page Object getters — no raw selectors in the spec.
- [ ] `npm run test:smoke` and `npm run tc` pass.

## Technical Notes

For BR-5, follow the established pattern from `tests/e2e/Checkout.spec.ts`
(lines ~17-34, ~55-56) of instantiating multiple Page Objects against the
same `page` and mixing their calls: instantiate both `ProductDetailsPage` and
`ProductsPage` on the same `page`, call `productDetailsPage.addToCart()`,
then assert on `productsPage.basketCount()` — do not add a new counter
getter to `ProductDetailsPage` or `CartPage`.

Per ADR-3 in `architecture.md`, do not add a negative/out-of-stock case —
BR-4 only requires the positive "in stock" case to be asserted.
