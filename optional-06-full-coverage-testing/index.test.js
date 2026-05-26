import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

// Test normal
test('sum numbers correctly', () => {
  assert.strictEqual(sum(2, 3), 5);
});

// Test bukan number
test('return 0 if input is not number', () => {
  assert.strictEqual(sum('2', 3), 0);
  assert.strictEqual(sum(2, '3'), 0);
  assert.strictEqual(sum('a', 'b'), 0);
});

// Test angka negatif
test('return 0 if negative number', () => {
  assert.strictEqual(sum(-1, 3), 0);
  assert.strictEqual(sum(3, -1), 0);
  assert.strictEqual(sum(-1, -1), 0);
});