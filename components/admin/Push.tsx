'use client';

import { useEffect, useState } from 'react';
import { isHttps, languages, pushPages, type AppLang } from '@/lib/appControl';
import { api, explain } from './api';
import { useStatus } from './Gate';
import { Confirm, Field, Head, LangTabs, langNames, Problem, when, type Question } from './ui';

type Sent = { id: string; title: string; body: string; page: string; link: string; at: number; audience: string[] };
type Text = { title: string; body: string };

const pageNames: Record<(typeof pushPages)[number], string> = {
  devices: 'الأجهزة', wifi: 'الواي فاي', tools: 'الأدوات', settings: 'الإعدادات', report: 'التقرير اليومي',
  signal: 'قوة الإشارة', channels: 'قنوات الواي فاي', history: 'سجل الأجهزة', kids: 'حماية الأطفال', contact: 'تواصل معنا',
};
const blank = (): Record<AppLang, Text> => ({ en: { title: '', body: '' }, ar: { title: '', body: '' }, fr: { title: '', body: '' } });
const whole = (t: Text) => Boolean(t.title.trim() && t.body.trim());

export function Push() {
  const { refresh } = useStatus();
  const [lang, setLang] = useState<AppLang>('en');
  const [texts, setTexts] = useState(blank);
  const [target, setTarget] = useState('');
  const [link, setLink] = useState('');
  const [audience, setAudience] = useState<AppLang[]>([...languages]);
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState<Sent[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [done, setDone] = useState('');
  const [ask, setAsk] = useState<Question | null>(null);

  const loadSent = () => api<{ sent: Sent[] }>('push').then((r) => setSent(r.sent), (e) => setProblem(explain(e)));
  useEffect(() => { loadSent(); }, []);

  const write = (part: Partial<Text>) => { setDone(''); setTexts((t) => ({ ...t, [lang]: { ...t[lang], ...part } })); };
  const badLink = target === 'link' && !isHttps(link.trim());
  const halfWritten = languages.filter((l) => !whole(texts[l]) && (texts[l].title.trim() || texts[l].body.trim()));
  const ready = audience.length > 0 && halfWritten.length === 0 && !badLink && audience.every((l) => whole(texts[l]) || whole(texts.en));
  const preview = whole(texts[lang]) || lang === 'en' || texts[lang].title || texts[lang].body ? texts[lang] : texts.en;

  async function send(test: boolean) {
    setBusy(true);
    setProblem('');
    setDone('');
    try {
      const { failed } = await api<{ failed: number }>('push', 'POST', {
        texts, link: target === 'link' ? link.trim() : '', page: target === 'link' ? '' : target,
        audience: test ? [lang] : audience, phone: test ? phone.trim() : '',
      });
      setDone(test ? 'التجربة اتبعتت على موبايلك.' : failed ? `اتبعت، بس فشل في ${failed} من اللغات. جرّب اللغات دي تاني.` : 'اتسلّم لـ Firebase وهيوصل للناس خلال دقايق.');
      if (!test) {
        setTexts(blank());
        loadSent();
        refresh();
      }
    } catch (e) {
      setProblem(explain(e));
    } finally {
      setBusy(false);
    }
  }

  const askToSend = () => setAsk({
    title: 'تبعت الإشعار للناس؟',
    body: (
      <>
        <p>هيوصل لكل اللي فعّلوا الإشعارات ولغتهم: {audience.map((l) => langNames[l]).join('، ')}. مش هينفع ترجع فيه.</p>
        <ul>{audience.map((l) => <li key={l}><b>{langNames[l]}:</b> <span dir="auto">{(whole(texts[l]) ? texts[l] : texts.en).title}</span></li>)}</ul>
      </>
    ),
    yes: 'ابعت الإشعار',
    run: () => send(false),
  });

  return (
    <>
      <Head title="الإشعارات">كل واحد بيوصله النص بلغته. اللغة اللي تسيبها فاضية بيوصلها النص الإنجليزي.</Head>
      <div className="split">
        <section className="card form">
          <LangTabs lang={lang} onChange={setLang} filled={(l) => whole(texts[l])} />
          <Field label={`العنوان (${langNames[lang]})`} max={100} value={texts[lang].title} onChange={(title) => write({ title })} error={halfWritten.includes(lang) && !texts[lang].title.trim() ? 'اكتب العنوان كمان' : undefined} />
          <Field label={`النص (${langNames[lang]})`} rows={3} max={500} value={texts[lang].body} onChange={(body) => write({ body })} error={halfWritten.includes(lang) && !texts[lang].body.trim() ? 'اكتب النص كمان' : undefined} />
          <div className="field">
            <label htmlFor="target">لما يضغط عليه يفتح</label>
            <select id="target" value={target} onChange={(e) => setTarget(e.target.value)}>
              <option value="">الأبلكيشن بس</option>
              {pushPages.map((p) => <option key={p} value={p}>{pageNames[p]}</option>)}
              <option value="link">رابط على الإنترنت</option>
            </select>
          </div>
          {target === 'link' && <Field label="الرابط" ltr placeholder="https://" value={link} onChange={setLink} error={link && badLink ? 'الرابط لازم يبدأ بـ https://' : undefined} />}
          <fieldset className="checks">
            <legend>يوصل لمين</legend>
            {languages.map((l) => (
              <label key={l}><input type="checkbox" checked={audience.includes(l)} onChange={(e) => setAudience((a) => languages.filter((x) => (x === l ? e.target.checked : a.includes(x))))} />{langNames[l]}</label>
            ))}
          </fieldset>
          <Problem>{problem}</Problem>
          {done && <p className="good" role="status">{done}</p>}
          <button type="button" className="btn" disabled={busy || !ready} onClick={askToSend}>{busy ? 'بيتبعت…' : 'ابعت للناس'}</button>
          <details>
            <summary>جرّب على موبايلك الأول</summary>
            <Field label="كود الموبايل (Firebase installation ID)" ltr value={phone} onChange={setPhone} help="بيطلع من نسخة التجربة بتاعة الأبلكيشن. التجربة بتستخدم اللغة المفتوحة فوق." />
            <button type="button" className="btn quiet" disabled={busy || !phone.trim() || badLink || !(whole(texts[lang]) || whole(texts.en))} onClick={() => send(true)}>ابعت تجربة</button>
          </details>
        </section>
        <div>
          <div className="lock" aria-hidden="true">
            <p dir="ltr">9:41</p>
            <div className="toast" dir={lang === 'ar' || !(preview.title || preview.body) ? 'rtl' : 'ltr'}>
              <img src="/assets/icons/mono.webp" alt="" width={256} height={256} />
              <span><b>{preview.title || 'العنوان'}</b><span>{preview.body || 'نص الإشعار هيظهر هنا زي ما الناس هتشوفه.'}</span></span>
            </div>
          </div>
        </div>
      </div>
      <section className="card">
        <h2>اللي اتبعت</h2>
        {sent?.length === 0 && <p className="soft">لسه ما بعتش إشعارات من هنا.</p>}
        <ul className="lines">
          {sent?.map((s) => (
            <li key={s.id}>
              <span><b dir="auto">{s.title}</b> <span className="soft" dir="auto">{s.body}</span></span>
              <small>{s.audience.map((l) => langNames[l]).join('، ')}، {when(s.at)}</small>
            </li>
          ))}
        </ul>
      </section>
      <Confirm ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
