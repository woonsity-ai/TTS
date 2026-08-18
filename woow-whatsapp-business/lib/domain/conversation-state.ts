export type ConversationStatus = 'OPEN' | 'PENDING' | 'ASSIGNED' | 'BOT_ACTIVE' | 'HUMAN_HANDOFF' | 'RESOLVED' | 'CLOSED';

const transitions: Record<ConversationStatus, ConversationStatus[]> = {
  OPEN: ['PENDING', 'ASSIGNED', 'BOT_ACTIVE', 'HUMAN_HANDOFF', 'RESOLVED', 'CLOSED'],
  PENDING: ['OPEN', 'ASSIGNED', 'BOT_ACTIVE', 'HUMAN_HANDOFF', 'RESOLVED', 'CLOSED'],
  ASSIGNED: ['OPEN', 'PENDING', 'BOT_ACTIVE', 'HUMAN_HANDOFF', 'RESOLVED', 'CLOSED'],
  BOT_ACTIVE: ['HUMAN_HANDOFF', 'RESOLVED', 'CLOSED'],
  HUMAN_HANDOFF: ['ASSIGNED', 'RESOLVED', 'CLOSED'],
  RESOLVED: ['OPEN', 'CLOSED'],
  CLOSED: ['OPEN'],
};

export function canTransitionConversation(from: ConversationStatus, to: ConversationStatus): boolean {
  return transitions[from].includes(to);
}
