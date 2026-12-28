import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkoutTotal, subtotal } from '../src/cart.js';

const basket = [
  { sku: 'JOLLOF-PACK', price: 4500, qty: 2 },
  { sku: 'ZOBO-1L', price: 1500, qty: 1 },
];

test('subtotal sums the lines', () => {
  assert.equal(subtotal(basket), 10500);
});

test('VAT is 7.5% with no coupon', () => {
  assert.deepEqual(checkoutTotal(basket), { subtotal: 10500, coupon: 0, vat: 787.5, total: 11287.5 });
});

test('coupon is taken off before VAT', () => {
  assert.deepEqual(checkoutTotal(basket, { coupon: 500 }), { subtotal: 10500, coupon: 500, vat: 750, total: 10750 });
});
