import { adminRoute } from '@/lib/server/admin';
import { messageRef, messages, toMessage } from '@/lib/server/messages';

const pageSize = 50;

export const GET = adminRoute(async (request) => {
  const after = new URL(request.url).searchParams.get('after');
  let query = messages().orderBy('createdAt', 'desc').limit(pageSize + 1);
  if (after) query = query.startAfter(await messageRef(after).get());
  const { docs } = await query.get();
  return { messages: docs.slice(0, pageSize).map(toMessage), more: docs.length > pageSize };
});
