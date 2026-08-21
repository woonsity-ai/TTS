import { createHmac, timingSafeEqual } from 'node:crypto';

const META_SIGNATURE_PREFIX = 'sha256=';

export function verifyMetaSignature(rawBody: string, header: string | null, appSecret: string): boolean {
  if (!rawBody || !header || !appSecret || !header.startsWith(META_SIGNATURE_PREFIX)) return false;
  const expected = `${META_SIGNATURE_PREFIX}${createHmac('sha256', appSecret).update(rawBody).digest('hex')}`;
  const expectedBuffer = Buffer.from(expected, 'utf8');
  const receivedBuffer = Buffer.from(header, 'utf8');
  return expectedBuffer.length === receivedBuffer.length && timingSafeEqual(expectedBuffer, receivedBuffer);
}
