import { firebaseWeb } from './firebase-web';
import type { Lang } from './site';

/** One id per message: sending the same id again after a lost answer saves it once, not twice. */
export function newMessageId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  // 248 is the largest multiple of 62 in a byte, so no letter comes up more often.
  let id = '';
  while (id.length < 20) {
    for (const b of crypto.getRandomValues(new Uint8Array(20))) if (b < 248 && id.length < 20) id += chars[b % 62];
  }
  return id;
}

/**
 * Saves a message to `contact_messages`, the same collection and fields the app
 * writes, so firestore.rules (in the app's repository) covers both.
 */
export async function sendMessage(id: string, message: string, email: string, lang: Lang): Promise<'sent' | 'offline' | 'failed'> {
  const db = `projects/${firebaseWeb.projectId}/databases/(default)/documents`;
  const fields: Record<string, string> = { message, language: lang, router: '', appVersion: '', platform: 'web' };
  if (email) fields.email = email;
  const host = process.env.NEXT_PUBLIC_FIRESTORE_HOST ?? 'https://firestore.googleapis.com';
  try {
    const answer = await fetch(`${host}/v1/${db}:commit?key=${firebaseWeb.apiKey}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      signal: AbortSignal.timeout(20_000),
      body: JSON.stringify({
        writes: [{
          update: {
            name: `${db}/contact_messages/${id}`,
            fields: Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, { stringValue: v }])),
          },
          updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
        }],
      }),
    });
    return answer.ok ? 'sent' : 'failed';
  } catch {
    return 'offline';
  }
}
