import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatNaira, roundNaira, splitBill } from '../src/money.js';

test('formats naira with thousands separators', () => {
  assert.equal(formatNaira(12500), '₦12,500.00');
  assert.equal(formatNaira(-3.5), '-₦3.50');
});

test('rounds to the nearest kobo', () => {
  assert.equal(roundNaira(1.005 + 0.001), 1.01);
});

test('splits an even bill equally', () => {
  assert.deepEqual(splitBill(90, 3), [30, 30, 30]);
});

test('split parts always add up to the bill', () => {
  const parts = splitBill(100, 3);
  assert.equal(Math.round(parts.reduce((a, b) => a + b, 0) * 100), 10000);
  assert.deepEqual(parts, [33.34, 33.33, 33.33]);
});

test('split of 10 kobo between 4 people', () => {
  assert.deepEqual(splitBill(0.1, 4), [0.03, 0.03, 0.02, 0.02]);
});

test('rejects a split between zero people', () => {
  assert.throws(() => splitBill(10, 0), RangeError);
});
