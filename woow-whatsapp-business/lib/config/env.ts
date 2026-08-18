export type AppEnvironment = 'development' | 'test' | 'staging' | 'production';

export const env = {
  nodeEnv: (process.env.NODE_ENV ?? 'development') as AppEnvironment,
  appUrl: process.env.APP_URL ?? 'http://localhost:3000',
  databaseUrl: process.env.DATABASE_URL ?? '',
  redisUrl: process.env.REDIS_URL ?? '',
  sessionSecret: process.env.SESSION_SECRET ?? '',
  encryptionKey: process.env.ENCRYPTION_KEY ?? '',
  meta: {
    graphApiVersion: process.env.META_GRAPH_API_VERSION ?? 'v26.0',
    appId: process.env.META_APP_ID ?? '',
    appSecret: process.env.META_APP_SECRET ?? '',
    configId: process.env.META_CONFIG_ID ?? '',
    webhookVerifyToken: process.env.META_WEBHOOK_VERIFY_TOKEN ?? '',
    webhookAppSecret: process.env.META_WEBHOOK_APP_SECRET ?? '',
  },
  storage: {
    bucket: process.env.STORAGE_BUCKET ?? '',
    accessKey: process.env.STORAGE_ACCESS_KEY ?? '',
    secretKey: process.env.STORAGE_SECRET_KEY ?? '',
  },
  providers: {
    aiKey: process.env.AI_PROVIDER_KEY ?? '',
    emailKey: process.env.EMAIL_PROVIDER_KEY ?? '',
    paymentKey: process.env.PAYMENT_PROVIDER_KEY ?? '',
  },
};

export function requireEnv(name: string, value: string): string {
  if (!value) throw new Error(`${name} is required`);
  return value;
}
