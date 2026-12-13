import { getFirestore, Timestamp, type DocumentSnapshot } from 'firebase-admin/firestore';
import { Refused, serviceApp } from './admin';

export const statuses = ['new', 'read', 'replied', 'closed'] as const;
export type Status = (typeof statuses)[number];
export type Reply = { text: string; at: number; by: string; via: 'app' | 'email' | 'push' | 'manual' };
export type Message = {
  id: string;
  message: string;
  email: string;
  language: string;
  router: string;
  appVersion: string;
  platform: string;
  at: number;
  status: Status;
  replies: Reply[];
  /** The app sent its installation ID with the message, so a reply can reach the phone. */
  canPush: boolean;
};

export const messages = () => getFirestore(serviceApp()).collection('contact_messages');

export const messageId = /^[A-Za-z0-9]{20}$/;

export function messageRef(id: string) {
  if (!messageId.test(id)) throw new Refused(404, 'not_found');
  return messages().doc(id);
}

const millis = (t: unknown) => (t instanceof Timestamp ? t.toMillis() : 0);
const str = (v: unknown) => (typeof v === 'string' ? v : '');

// The app writes no status: a message without one is new.
export function toMessage(doc: DocumentSnapshot): Message {
  const d = doc.data() ?? {};
  return {
    id: doc.id,
    message: str(d.message),
    email: str(d.email),
    language: str(d.language),
    router: str(d.router),
    appVersion: str(d.appVersion),
    platform: str(d.platform),
    at: millis(d.createdAt),
    status: statuses.includes(d.status) ? d.status : 'new',
    replies: Array.isArray(d.replies) ? d.replies.map((r) => ({ ...r, at: millis(r.at) })) : [],
    canPush: str(d.installationId) !== '',
  };
}
