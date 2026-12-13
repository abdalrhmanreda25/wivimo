import nodemailer from 'nodemailer';
import type { Message } from './messages';

/** Gmail with an app password: free, and replies come from the address people already know. */
export const canMail = () => Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

const words: Record<string, { subject: string; wrote: string }> = {
  en: { subject: 'Re: your message to Wivimo', wrote: 'You wrote:' },
  ar: { subject: 'رد على رسالتك إلى Wivimo', wrote: 'رسالتك:' },
  fr: { subject: 'Re : votre message à Wivimo', wrote: 'Vous avez écrit :' },
};

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`).replace(/\n/g, '<br>');

export async function mailReply(to: Message, text: string) {
  const { subject, wrote } = words[to.language] ?? words.en;
  const user = process.env.GMAIL_USER!;
  await nodemailer
    .createTransport({ service: 'gmail', auth: { user, pass: process.env.GMAIL_APP_PASSWORD!.replace(/\s/g, '') } })
    .sendMail({
      from: { name: 'Wivimo', address: user },
      to: { name: '', address: to.email },
      subject,
      text: `${text}\n\n--\n${wrote}\n${to.message.replace(/^/gm, '> ')}`,
      html: `<div dir="auto" style="font:16px/1.6 sans-serif;color:#111">${escape(text)}<div style="margin-top:28px;padding:14px 18px;border-radius:14px;background:#f5f5f5;color:#5c5c5c;font-size:14px">${wrote}<br>${escape(to.message)}</div></div>`,
    });
}
