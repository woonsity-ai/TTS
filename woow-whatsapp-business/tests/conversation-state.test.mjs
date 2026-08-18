import test from 'node:test';
import assert from 'node:assert/strict';

const transitions = { BOT_ACTIVE: ['HUMAN_HANDOFF', 'RESOLVED', 'CLOSED'], CLOSED: ['OPEN'] };

test('bot can hand off to a human', () => {
  assert.equal(transitions.BOT_ACTIVE.includes('HUMAN_HANDOFF'), true);
});

test('closed conversations cannot jump to resolved', () => {
  assert.equal(transitions.CLOSED.includes('RESOLVED'), false);
});
