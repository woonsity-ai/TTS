import { env } from '@/lib/config/env';
import { json } from '@/lib/security/http';
import { verifyMetaSignature } from '@/lib/security/signature';

export function GET(request: Request){
  const url = new URL(request.url);
  const mode = url.searchParams.get('hub.mode');
  const token = url.searchParams.get('hub.verify_token');
  const challenge = url.searchParams.get('hub.challenge');
  if (mode === 'subscribe' && token && token === env.meta.webhookVerifyToken) return new Response(challenge ?? '', { status: 200 });
  return json({ ok:false, error:{ message:'Webhook verification failed', code:'WEBHOOK_VERIFY_FAILED' } }, 403);
}

export async function POST(request: Request){
  if (!env.meta.webhookAppSecret) return json({ ok:false, error:{ message:'META_WEBHOOK_APP_SECRET is required', code:'CONFIG_REQUIRED' } }, 503);
  const rawBody = await request.text();
  if (!verifyMetaSignature(rawBody, request.headers.get('x-hub-signature-256'), env.meta.webhookAppSecret)) return json({ ok:false, error:{ message:'Invalid Meta webhook signature', code:'INVALID_SIGNATURE' } }, 401);
  const payload = JSON.parse(rawBody);
  const providerEventId = payload.entry?.map((entry: { id?: string; time?: number }) => `${entry.id}:${entry.time}`).join('|') || crypto.randomUUID();
  return json({ ok:true, accepted:true, provider:'INSTAGRAM', providerEventId });
}
