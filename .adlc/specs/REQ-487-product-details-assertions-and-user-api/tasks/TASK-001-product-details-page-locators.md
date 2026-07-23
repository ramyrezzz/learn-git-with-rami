---
id: TASK-001
title: "Extend ProductDetailsPage with image, description, price, and stock-status getters"
status: complete
parent: REQ-487
created: 2026-07-23
updated: 2026-07-23
dependencies: []
---

## Description

Add locators and public getters to `pages/ProductDetailsPage.ts` for the
product image, description text, price, and stock-status indicator, so
specs can assert on them without touching raw selectors. This is purely
additive — existing public methods (`addToCart`, `addProductToCart`,
`title`) keep their current signatures, since `tests/e2e/Checkout.spec.ts`
also depends on this Page Object.

## Files to Create/Modify

- `pages/ProductDetailsPage.ts` — add private locators + public getters for image, description, price, stock status.

## Acceptance Criteria

- [ ] A private locator + public getter exposes the product image (e.g. `.product-image`), so a spec can assert its `alt` attribute contains the product name.
- [ ] A private locator + public getter exposes the description paragraph.
- [ ] A private locator + public getter exposes the price text (e.g. the bold `24px` price paragraph).
- [ ] A private locator + public getter exposes the stock-status text (e.g. `in stock`).
- [ ] Existing methods (`addToCart`, `addProductToCart`, `title`) are unchanged in signature and behavior.
- [ ] `npm run tc` passes.

## Technical Notes

Live DOM observed on `#/product/1` (structure to base locators on):

```html
<img class="product-image" alt="Awesome Granite Chips product photo [...]" ...>
<div class="col"><p>Omnis excepturi laudantium...</p></div>
<div class="col col-lg-2 ...">
  <p style="font-weight: bold; font-size: 24px;">15.99 EUR</p>
  <button ...cart-plus...></button>
  <button ...heart...></button>
  <p><small>in stock</small></p>
</div>
```

Follow the file's existing convention: locators are `private get x(): Locator`,
state getters are public methods/getters returning `Locator` (see `title(name)`
for the pattern). Do not add a getter for the wishlist/heart button — out of
scope per REQ-487.
