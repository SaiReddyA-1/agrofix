import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateOrderTotal, formatPrice, isValidPhoneNumber, toNumber } from '../app/lib/pricing.ts';

test('toNumber parses strings, numbers and decimal-like objects', () => {
  assert.equal(toNumber('12.50'), 12.5);
  assert.equal(toNumber(7), 7);
  assert.equal(toNumber({ valueOf: () => '3.25' }), 3.25);
});

test('formatPrice renders USD with two decimals', () => {
  assert.equal(formatPrice(5), '$5.00');
  assert.equal(formatPrice('1234.5'), '$1,234.50');
});

test('calculateOrderTotal sums price times quantity', () => {
  const total = calculateOrderTotal([
    { price: 10, quantity: 2 },
    { price: '2.50', quantity: 4 },
  ]);
  assert.equal(total, 30);
});

test('calculateOrderTotal avoids floating point drift', () => {
  const total = calculateOrderTotal([
    { price: 0.1, quantity: 1 },
    { price: 0.2, quantity: 1 },
  ]);
  assert.equal(total, 0.3);
});

test('calculateOrderTotal of an empty cart is zero', () => {
  assert.equal(calculateOrderTotal([]), 0);
});

test('isValidPhoneNumber accepts common formats', () => {
  assert.ok(isValidPhoneNumber('9281184144'));
  assert.ok(isValidPhoneNumber('+91 92811-84144'));
});

test('isValidPhoneNumber rejects short or lettered input', () => {
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('98765abc10'), false);
  assert.equal(isValidPhoneNumber(''), false);
});
