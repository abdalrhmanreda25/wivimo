'use client';

import Link from 'next/link';
import { useStatus } from './Gate';
import { Head, when } from './ui';

const newMessages = (n: number) =>
  n === 1 ? 'عندك رسالة جديدة' : n === 2 ? 'عندك رسالتين جداد' : `عندك ${n} ${n < 11 ? 'رسائل جديدة' : 'رسالة جديدة'}`;

export function Overview() {
  const { status } = useStatus();
  const { ready, latest = [], total = 0, unread = 0, lastPush } = status;
  const steps = [
    { done: ready.serviceKey, title: 'وصّل الداشبورد بـ Firebase', how: 'ضيف FIREBASE_SERVICE_ACCOUNT في إعدادات Vercel. من غيره مفيش رسائل ولا إشعارات.' },
    { done: ready.mail, title: 'الرد بالإيميل (اختياري)', how: 'ردك على رسائل الأبلكيشن بيظهر جواه من غير إيميل. عشان ترد على رسائل الموقع من هنا، ضيف GMAIL_USER و GMAIL_APP_PASSWORD.' },
  ].filter((s) => !s.done);

  return (
    <>
      <Head title="الرئيسية" />
      {steps.length > 0 && (
        <section className="card steps">
          <h2>فاضل خطوات بسيطة</h2>
          <ul>{steps.map((s) => <li key={s.title}><b>{s.title}</b><p>{s.how}</p></li>)}</ul>
        </section>
      )}
      {ready.serviceKey && (
        <>
          <section className="hero pulse">
            <h2>{unread ? newMessages(unread) : 'مفيش رسائل جديدة'}</h2>
            <div className="stats">
              <p><b>{unread}</b>جديدة</p>
              <p><b>{total - unread}</b>اتشافت</p>
              <p><b>{total}</b>الكل</p>
            </div>
            <p className="row">
              <Link className="btn" href="/admin/messages">افتح الرسائل</Link>
              <Link className="more" href="/admin/push">ابعت إشعار</Link>
            </p>
          </section>
          <section className="card">
            <h2>آخر الرسائل</h2>
            {latest.length === 0 ? <p className="soft">أول رسالة تيجي من الأبلكيشن أو الموقع هتظهر هنا.</p> : (
              <ul className="lines">
                {latest.map((m) => (
                  <li key={m.id}><Link href={`/admin/messages?id=${m.id}`}><span dir="auto">{m.message}</span><small>{m.status === 'new' && <i className="dot" />}{when(m.at)}</small></Link></li>
                ))}
              </ul>
            )}
          </section>
          <section className="card">
            <h2>آخر إشعار</h2>
            {lastPush ? <p><span dir="auto">{lastPush.title}</span> <small className="soft">{when(lastPush.at)}</small></p> : <p className="soft">لسه ما بعتش إشعارات من هنا.</p>}
          </section>
        </>
      )}
    </>
  );
}
