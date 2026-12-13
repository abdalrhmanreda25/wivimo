import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { firebaseWeb } from '../firebase-web';

/** An answer the dashboard knows how to explain. */
export class Refused extends Error {
  constructor(readonly status: number, readonly code: string, readonly detail?: unknown) {
    super(code);
  }
}

const usingEmulators = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
export const hasServiceKey = () => usingEmulators || Boolean(process.env.FIREBASE_SERVICE_ACCOUNT);

const adminEmails = () =>
  (process.env.ADMIN_EMAILS ?? '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);

function app(): App {
  const [running] = getApps();
  if (running) return running;
  const { projectId } = firebaseWeb;
  const key = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!key) return initializeApp({ projectId });
  let account;
  try {
    account = JSON.parse(key);
  } catch {
    throw new Refused(503, 'bad_service_key');
  }
  // A key for another project would quietly control the wrong app.
  if (account.project_id !== projectId) throw new Refused(503, 'wrong_project');
  return initializeApp({ projectId, credential: cert(account) });
}

/** The Firebase app, for everything beyond checking who is asking. */
export function serviceApp() {
  if (!hasServiceKey()) throw new Refused(503, 'no_service_key');
  return app();
}

/** Signing in with Google is not enough: the address must be on the ADMIN_EMAILS list. */
async function requireAdmin(request: Request) {
  const token = request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) throw new Refused(401, 'signed_out');
  const user = await getAuth(app()).verifyIdToken(token).catch(() => {
    throw new Refused(401, 'signed_out');
  });
  const allowed = adminEmails();
  if (!allowed.length) throw new Refused(503, 'no_admin_emails');
  const email = user.email?.toLowerCase();
  if (!email || !user.email_verified || user.firebase.sign_in_provider !== 'google.com' || !allowed.includes(email)) {
    throw new Refused(403, 'not_admin');
  }
  return email;
}

/** Wraps a route so that only an admin reaches it, and every failure gets a clear answer. */
export function adminRoute<C = unknown>(run: (request: Request, admin: string, context: C) => Promise<unknown>) {
  return async (request: Request, context: C) => {
    const headers = { 'cache-control': 'no-store' };
    try {
      const admin = await requireAdmin(request);
      return Response.json(await run(request, admin, context), { headers });
    } catch (e) {
      if (e instanceof Refused) return Response.json({ error: e.code, detail: e.detail }, { status: e.status, headers });
      console.error('[admin]', e);
      return Response.json({ error: 'firebase', detail: e instanceof Error ? e.message : undefined }, { status: 502, headers });
    }
  };
}

/** Reads a JSON object from the request, or refuses. */
export async function readBody(request: Request): Promise<Record<string, unknown>> {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Refused(400, 'bad_request');
  return body;
}

/** Trimmed text of at most `max` characters, or a refusal. Missing means empty. */
export function cleanText(value: unknown, max: number) {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string' || value.length > max) throw new Refused(400, 'bad_request');
  return value.trim();
}
