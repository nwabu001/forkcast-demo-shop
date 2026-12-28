import { roundNaira } from './money.js';

export const VAT_RATE = 0.075;

/** Sum of line totals before any coupon or VAT. */
export function subtotal(items) {
  return roundNaira(items.reduce((sum, item) => sum + item.price * item.qty, 0));
}

/**
 * Checkout total. A coupon is a fixed naira amount taken off the order.
 * VAT is charged on what the customer actually pays for, after the coupon.
 */
export function checkoutTotal(items, { coupon = 0 } = {}) {
  const sub = subtotal(items);
  const vat = roundNaira(sub * VAT_RATE);
  const total = sub + vat - coupon;
  return { subtotal: sub, coupon, vat, total: roundNaira(Math.max(total, 0)) };
}
