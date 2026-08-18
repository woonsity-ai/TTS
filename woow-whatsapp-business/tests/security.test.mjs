import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';

function verify(rawBody, header, secret) {
  const expected = `sha256=${createHmac('sha256', secret).update(rawBody).digest('hex')}`;
  return header === expected;
}

test('Meta signature verification accepts valid HMAC', () => {
  const body = '{"object":"whatsapp_business_account"}';
  const secret = 'test-secret';
  const signature = `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`;
  assert.equal(verify(body, signature, secret), true);
});

test('Meta signature verification rejects invalid HMAC', () => {
  assert.equal(verify('{}', 'sha256=bad', 'test-secret'), false);
});
