import { Worker } from 'bullmq';
import { env, requireEnv } from '@/lib/config/env';

const connection = { url: requireEnv('REDIS_URL', env.redisUrl) };

new Worker('outbound-messages', async (job) => {
  console.log(JSON.stringify({ level: 'info', event: 'job.received', queue: job.queueName, jobId: job.id }));
  return { processedAt: new Date().toISOString() };
}, { connection });
