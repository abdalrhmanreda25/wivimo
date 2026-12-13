'use client';

import { useRef, useState, type FormEvent } from 'react';
import { newMessageId, sendMessage } from '@/lib/contact';
import type { Lang } from '@/lib/site';

// The same words as the app's own contact screen.
const copy = {
  en: {
    title: 'Send us a message', message: 'Your message', hint: 'What happened, or what would you like?',
    email: 'Your email (optional)', emailHelp: 'Only used to reply to you.', send: 'Send message', sending: 'Sending…',
    empty: 'Write your message first.', badEmail: 'Check the email address, or leave it empty.',
    offline: 'Not sent: no answer from the internet. Check your connection and try again.',
    failed: 'Could not send your message. Try again, or write by email.',
    sent: 'Message sent', willReply: 'Thank you. We’ll reply to your email.',
    noReply: 'Thank you. You left no email, so we can’t reply.', again: 'Send another message',
  },
  ar: {
    title: 'أرسل لنا رسالة', message: 'رسالتك', hint: 'ماذا حدث، أو ماذا تريد؟',
    email: 'بريدك الإلكتروني (اختياري)', emailHelp: 'نستخدمه للرد عليك فقط.', send: 'إرسال الرسالة', sending: 'جارٍ الإرسال…',
    empty: 'اكتب رسالتك أولًا.', badEmail: 'تحقق من البريد الإلكتروني أو اتركه فارغًا.',
    offline: 'لم تُرسل: لا يوجد رد من الإنترنت. تحقق من اتصالك وحاول مرة أخرى.',
    failed: 'تعذر إرسال رسالتك. حاول مرة أخرى أو راسلنا بالبريد.',
    sent: 'تم إرسال الرسالة', willReply: 'شكرًا لك. سنرد على بريدك الإلكتروني.',
    noReply: 'شكرًا لك. لم تترك بريدًا إلكترونيًا، لذلك لا يمكننا الرد.', again: 'إرسال رسالة أخرى',
  },
};

export function ContactForm({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'offline' | 'failed'>('idle');
  // A retry keeps its id; changed text gets a new one.
  const last = useRef({ id: '', text: '' });

  const noMessage = !message.trim();
  const badEmail = Boolean(email.trim()) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'sending') return;
    setTried(true);
    if (noMessage || badEmail) {
      e.currentTarget.querySelector<HTMLElement>(noMessage ? 'textarea' : 'input')?.focus();
      return;
    }
    const text = JSON.stringify([message.trim(), email.trim()]);
    if (last.current.text !== text) last.current = { id: newMessageId(), text };
    setState('sending');
    setState(await sendMessage(last.current.id, message.trim(), email.trim(), lang));
  }

  if (state === 'sent') {
    return (
      <div className="write done" role="status">
        <h2>{t.sent}</h2>
        <p>{email.trim() ? t.willReply : t.noReply}</p>
        <button type="button" className="btn quiet" onClick={() => { setMessage(''); setTried(false); setState('idle'); }}>{t.again}</button>
      </div>
    );
  }
  return (
    <form className="write" onSubmit={submit} noValidate>
      <h2>{t.title}</h2>
      <label>
        <span>{t.message}</span>
        <textarea rows={5} maxLength={2000} dir="auto" placeholder={t.hint} value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={tried && noMessage} aria-describedby="message-error" />
      </label>
      <p className="wrong" id="message-error">{tried && noMessage && t.empty}</p>
      <label>
        <span>{t.email}</span>
        <input type="email" maxLength={254} dir="ltr" autoComplete="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={tried && badEmail} aria-describedby="email-note" />
      </label>
      <p className={tried && badEmail ? 'wrong' : 'note'} id="email-note">{tried && badEmail ? t.badEmail : t.emailHelp}</p>
      <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
      <p className="wrong" role="alert">{(state === 'offline' || state === 'failed') && t[state]}</p>
    </form>
  );
}
