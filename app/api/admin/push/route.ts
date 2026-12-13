import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { getMessaging, type Message } from 'firebase-admin/messaging';
import { isHttps, languages, pushPages, topicFor, type AppLang } from '@/lib/appControl';
import { adminRoute, cleanText, readBody, Refused, serviceApp } from '@/lib/server/admin';

const log = () => getFirestore(serviceApp()).collection('push_log');

export const GET = adminRoute(async () => {
  const { docs } = await log().orderBy('at', 'desc').limit(30).get();
  return { sent: docs.map((d) => ({ ...d.data(), id: d.id, at: d.get('at').toMillis() })) };
});

/**
 * Sends to everyone who turned notifications on, each in their own language, or to
 * one phone as a test. A language left empty gets the English text.
 */
export const POST = adminRoute(async (request, admin) => {
  const body = await readBody(request);
  const texts = (body.texts ?? {}) as Record<AppLang, { title?: unknown; body?: unknown }>;
  const filled = Object.fromEntries(
    languages.map((l) => [l, { title: cleanText(texts[l]?.title, 100), body: cleanText(texts[l]?.body, 500) }]),
  ) as Record<AppLang, { title: string; body: string }>;
  const page = cleanText(body.page, 20);
  const link = cleanText(body.link, 500);
  // The Firebase installation ID: the app registers with register(), which has no token.
  const phone = cleanText(body.phone, 200);
  const audience = Array.isArray(body.audience) ? languages.filter((l) => (body.audience as unknown[]).includes(l)) : [];
  if (!audience.length) throw new Refused(400, 'no_audience');
  if (page && !pushPages.includes(page as never)) throw new Refused(400, 'bad_request');
  if (link && !isHttps(link)) throw new Refused(400, 'bad_link');

  const build = (l: AppLang) => {
    const notification = filled[l].title && filled[l].body ? filled[l] : filled.en;
    if (!notification.title || !notification.body) throw new Refused(400, 'no_text');
    return { notification, data: { ...(page && { page }), ...(link && { link }) } };
  };
  const messages: Message[] = phone
    ? [{ ...build(audience[0]), fid: phone }]
    : audience.map((l) => ({ ...build(l), topic: topicFor(l) }));

  const { responses } = await getMessaging(serviceApp()).sendEach(messages);
  const failed = responses.filter((r) => !r.success);
  if (failed.length === responses.length) throw new Refused(502, phone ? 'bad_phone' : 'push_failed', failed[0].error?.message);
  if (!phone) {
    const { title, body: shown } = messages[0].notification as { title: string; body: string };
    await log().add({
      title, body: shown, page, link, by: admin, at: Timestamp.now(),
      audience: audience.filter((_, i) => responses[i].success),
    });
  }
  return { failed: failed.length };
});
