export function logInfo(event: string, metadata: Record<string, unknown> = {}) {
  console.log(JSON.stringify({ level: 'info', event, ...metadata }));
}

export function logError(event: string, metadata: Record<string, unknown> = {}) {
  console.error(JSON.stringify({ level: 'error', event, ...metadata }));
}
