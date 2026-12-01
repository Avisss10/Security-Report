import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hashPassword, verifyPassword, isHashed } from '../utils/password.js';

test('hash tidak sama dengan plaintext dan bisa diverifikasi', async () => {
  const hash = await hashPassword('rahasia123');
  assert.notEqual(hash, 'rahasia123');
  assert.equal(isHashed(hash), true);
  assert.equal(await verifyPassword('rahasia123', hash), true);
  assert.equal(await verifyPassword('salah', hash), false);
});

test('password plaintext lama tetap bisa dicocokkan', async () => {
  assert.equal(await verifyPassword('abc', 'abc'), true);
  assert.equal(await verifyPassword('abd', 'abc'), false);
});

test('password kosong atau null selalu ditolak', async () => {
  assert.equal(await verifyPassword('', ''), false);
  assert.equal(await verifyPassword('apa-saja', null), false);
});
