import test from 'node:test';
import assert from 'node:assert/strict';
import { additionner, soustraire } from '../index.js';

test('additionner', () => {
  assert.equal(additionner(1, 2), 3);
});

test('soustraire', () => {
  assert.equal(soustraire(5, 3), 2);
  assert.equal(soustraire(3, 5), -2);
  assert.equal(soustraire(0, 0), 0);
});
