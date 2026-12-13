import { getFirestore } from 'firebase-admin/firestore';
import { serviceApp } from '@/lib/server/admin';
import { messageId, messages, toMessage } from '@/lib/server/messages';

/**
 * Lets the app show replies to the phone that wrote the message. There are no
 * accounts: the message's random id, known only to that phone, is the key.
 * Answers with the replies alone, never the message, the email or who replied.
 */
export async function GET(request: Request) {
  const headers = { 'cache-control': 'no-store' };
  const ids = [...new Set((new URL(request.url).searchParams.get('ids') ?? '').split(','))];
  if (ids.length > 20 || !ids.every((id) => messageId.test(id))) {
    return Response.json({ error: 'bad_request' }, { status: 400, headers });
  }
  try {
    const docs = await getFirestore(serviceApp()).getAll(...ids.map((id) => messages().doc(id)));
    const answered = docs.map(toMessage).filter((m) => m.replies.length);
    return Response.json(
      { replies: Object.fromEntries(answered.map((m) => [m.id, m.replies.map(({ text, at }) => ({ text, at }))])) },
      { headers },
    );
  } catch (e) {
    console.error('[replies]', e);
    return Response.json({ error: 'server' }, { status: 502, headers });
  }
}
