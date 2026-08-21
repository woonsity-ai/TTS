export type ProviderCapability = 'TEXT' | 'TEMPLATE' | 'MEDIA' | 'WEBHOOKS' | 'READ_RECEIPTS' | 'DELIVERY_RECEIPTS';

export interface SendMessageInput {
  workspaceId: string;
  channelId: string;
  conversationId: string;
  to: string;
  text: string;
  idempotencyKey: string;
}

export interface MessagingProvider {
  readonly provider: 'WHATSAPP' | 'INSTAGRAM' | 'EMAIL' | string;
  getCapabilities(): ProviderCapability[];
  sendMessage(input: SendMessageInput): Promise<{ providerMessageId: string; status: string }>;
  disconnect(workspaceId: string, channelId: string): Promise<void>;
  healthCheck(): Promise<{ ok: boolean; status: string; details?: Record<string, unknown> }>;
}
