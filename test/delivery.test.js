import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deliveryPromise, isBeforeSameDayCutoff } from '../src/delivery.js';

test('1:30 pm in Lagos is before the cut-off', () => {
  assert.equal(isBeforeSameDayCutoff(new Date('2026-12-28T12:30:00Z')), true);
});

test('2:30 pm in Lagos is after the cut-off', () => {
  assert.equal(isBeforeSameDayCutoff(new Date('2026-12-28T13:30:00Z')), false);
});

test('promise text follows the cut-off', () => {
  assert.equal(deliveryPromise(new Date('2026-12-28T08:00:00Z')), 'Arrives today');
});
