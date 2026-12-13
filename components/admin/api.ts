'use client';

import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth, GoogleAuthProvider, signInWithCredential, signInWithPopup, signOut } from 'firebase/auth';
import { firebaseWeb } from '@/lib/firebase-web';

export const auth = getAuth(initializeApp(firebaseWeb));

// Only for trying the dashboard locally with made-up data; see README.
const emulator = process.env.NEXT_PUBLIC_AUTH_EMULATOR;
if (emulator) connectAuthEmulator(auth, emulator, { disableWarnings: true });

export async function signIn() {
  if (emulator) {
    const person = { sub: 'demo', email: 'admin@example.com', email_verified: true, name: 'Demo' };
    await signInWithCredential(auth, GoogleAuthProvider.credential(JSON.stringify(person)));
    return;
  }
  const google = new GoogleAuthProvider();
  google.setCustomParameters({ prompt: 'select_account' });
  await signInWithPopup(auth, google);
}

export const leave = () => signOut(auth);

export class ApiError extends Error {
  constructor(readonly code: string, readonly detail?: unknown) {
    super(code);
  }
}

export async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const token = await auth.currentUser?.getIdToken();
  let answer: Response;
  try {
    answer = await fetch(`/api/admin/${path}`, {
      method,
      headers: { authorization: `Bearer ${token}`, ...(body !== undefined && { 'content-type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('offline');
  }
  const data = await answer.json().catch(() => ({ error: 'server' }));
  if (!answer.ok) throw new ApiError(data.error ?? 'server', data.detail);
  return data;
}

const problems: Record<string, string> = {
  offline: 'مفيش رد من الإنترنت. اتأكد من الاتصال وجرّب تاني.',
  signed_out: 'الجلسة انتهت. سجّل الدخول تاني.',
  not_admin: 'الإيميل ده مش من الأدمن.',
  no_admin_emails: 'لسه ما حددتش إيميلات الأدمن. ضيف ADMIN_EMAILS في إعدادات Vercel.',
  no_service_key: 'مفتاح Firebase لسه مش متضاف. ضيف FIREBASE_SERVICE_ACCOUNT في إعدادات Vercel.',
  bad_service_key: 'مفتاح Firebase مكتوب غلط. انسخ ملف الـ JSON كامل في FIREBASE_SERVICE_ACCOUNT.',
  wrong_project: 'المفتاح ده بتاع مشروع Firebase تاني.',
  no_mail: 'إرسال الإيميل لسه مش متظبط.',
  mail_failed: 'الإيميل ما اتبعتش. راجع GMAIL_USER و GMAIL_APP_PASSWORD.',
  push_failed: 'الإشعار ما اتبعتش. جرّب تاني.',
  bad_phone: 'الإشعار ما وصلش. اتأكد من كود الموبايل.',
  no_text: 'اكتب العنوان والنص بالإنجليزي على الأقل.',
  no_audience: 'اختار لغة واحدة على الأقل.',
  bad_link: 'الرابط لازم يبدأ بـ https://',
  bad_key: 'الاسم لازم يبدأ بحرف إنجليزي، ومن غير مسافات.',
  bad_value: 'القيمة دي مش مناسبة لنوع الإعداد.',
  bad_control: 'في قيمة محتاجة تتصلح قبل الحفظ.',
  changed: 'الإعدادات اتغيرت من مكان تاني. حمّل الصفحة وجرّب تاني.',
  not_found: 'الرسالة دي مش موجودة. ممكن تكون اتمسحت.',
};

export function explain(e: unknown) {
  if (e instanceof ApiError) return problems[e.code] ?? `حصلت مشكلة من Firebase. ${typeof e.detail === 'string' ? e.detail : ''}`;
  return 'حصلت مشكلة. جرّب تاني.';
}
