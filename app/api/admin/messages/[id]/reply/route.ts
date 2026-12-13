import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { adminRoute, cleanText, readBody, Refused, serviceApp } from '@/lib/server/admin';
import { canMail, mailReply } from '@/lib/server/mail';
import { messageRef, toMessage, type Reply } from '@/lib/server/messages';

const replyTitle: Record<string, string> = { en: 'Wivimo replied to you', ar: 'وصلك رد من Wivimo', fr: 'Wivimo vous a répondu' };

/**
 * Every saved reply shows in the app, through /api/replies. `via` is how it
 * travels besides: "app" adds nothing, "manual" records one sent by hand.
 */
export const POST = adminRoute<{ params: Promise<{ id: string }> }>(async (request, admin, { params }) => {
  const body = await readBody(request);
  const text = cleanText(body.text, 5000);
  let via = body.via as Reply['via'];
  if (!text || !['app', 'email', 'push', 'manual'].includes(via)) throw new Refused(400, 'bad_request');

  const ref = messageRef((await params).id);
  const doc = await ref.get();
  if (!doc.exists) throw new Refused(404, 'not_found');
  const message = toMessage(doc);

  // Send first: an email reply is recorded only once it has left.
  if (via === 'email') {
    if (!message.email) throw new Refused(400, 'no_email');
    if (!canMail()) throw new Refused(503, 'no_mail');
    await mailReply(message, text).catch((e) => {
      console.error('[mail]', e);
      throw new Refused(502, 'mail_failed');
    });
  }
  if (via === 'push') {
    if (!message.canPush) throw new Refused(400, 'no_push');
    await getMessaging(serviceApp())
      .send({
        fid: doc.get('installationId'),
        notification: { title: replyTitle[message.language] ?? replyTitle.en, body: text.slice(0, 500) },
        data: { page: 'contact' },
      })
      .catch((e) => {
        // The reply still shows in the app; only the alert is missing.
        console.error('[push]', e);
        via = 'app';
      });
  }
  await ref.update({
    status: 'replied',
    replies: FieldValue.arrayUnion({ text, at: Timestamp.now(), by: admin, via }),
  });
  return toMessage(await ref.get());
});
