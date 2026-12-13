import { getFirestore } from 'firebase-admin/firestore';
import { adminRoute, hasServiceKey, serviceApp } from '@/lib/server/admin';
import { canMail } from '@/lib/server/mail';
import { messages, toMessage } from '@/lib/server/messages';

export const GET = adminRoute(async (_request, email) => {
  const ready = { serviceKey: hasServiceKey(), mail: canMail() };
  if (!ready.serviceKey) return { email, ready };
  const all = messages();
  const [total, handled, latest, pushes] = await Promise.all([
    all.count().get(),
    all.where('status', 'in', ['read', 'replied', 'closed']).count().get(),
    all.orderBy('createdAt', 'desc').limit(5).get(),
    getFirestore(serviceApp()).collection('push_log').orderBy('at', 'desc').limit(1).get(),
  ]);
  const last = pushes.docs[0]?.data();
  return {
    email,
    ready,
    total: total.data().count,
    unread: total.data().count - handled.data().count,
    latest: latest.docs.map(toMessage),
    lastPush: last ? { title: last.title, at: last.at.toMillis() } : null,
  };
});
