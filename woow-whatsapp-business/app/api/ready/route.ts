import { json } from '@/lib/security/http';
import { env } from '@/lib/config/env';
export function GET(){return json({ok:Boolean(env.databaseUrl&&env.redisUrl),checks:{database:env.databaseUrl?'CONFIGURED':'MISSING',redis:env.redisUrl?'CONFIGURED':'MISSING'}})}
