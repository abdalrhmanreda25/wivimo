import { adminRoute, readBody, Refused } from '@/lib/server/admin';
import { messageRef, statuses, toMessage } from '@/lib/server/messages';

type Context = { params: Promise<{ id: string }> };

export const PATCH = adminRoute<Context>(async (request, _admin, { params }) => {
  const { status } = await readBody(request);
  if (!statuses.includes(status as never)) throw new Refused(400, 'bad_request');
  const ref = messageRef((await params).id);
  if (!(await ref.get()).exists) throw new Refused(404, 'not_found');
  await ref.update({ status });
  return toMessage(await ref.get());
});

export const DELETE = adminRoute<Context>(async (_request, _admin, { params }) => {
  await messageRef((await params).id).delete();
  return {};
});
