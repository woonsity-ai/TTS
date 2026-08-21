import test from 'node:test';
import assert from 'node:assert/strict';

const matrix = {
  OWNER: ['billing.manage', 'integrations.manage'],
  AGENT: ['conversations.read', 'conversations.write'],
  VIEWER: ['conversations.read'],
};

test('viewer cannot manage billing', () => {
  assert.equal(matrix.VIEWER.includes('billing.manage'), false);
});

test('owner has billing access', () => {
  assert.equal(matrix.OWNER.includes('billing.manage'), true);
});
