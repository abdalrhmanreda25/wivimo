'use client';

import { useEffect, useState } from 'react';
import type { Message, Status as MessageStatus } from '@/lib/server/messages';
import { api, explain } from './api';
import { useStatus } from './Gate';
import { Confirm, Field, Head, Icon, langNames, Problem, when, type Question } from './ui';

const statusNames: Record<MessageStatus, string> = { new: 'جديدة', read: 'اتقرت', replied: 'اترد عليها', closed: 'مقفولة' };
const filters = ['all', 'new', 'read', 'replied', 'closed'] as const;
const viaNames = { app: 'في الأبلكيشن', email: 'بالإيميل', push: 'بإشعار', manual: 'من برنامج الإيميل' };
const source = (m: Message) => (m.platform === 'web' ? 'الموقع' : m.platform === 'iOS' ? 'iPhone' : 'Android');

export function Inbox() {
  const { status, refresh } = useStatus();
  const [list, setList] = useState<Message[] | null>(null);
  const [more, setMore] = useState(false);
  const [filter, setFilter] = useState<(typeof filters)[number]>('all');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState('');
  const [problem, setProblem] = useState('');
  const [ask, setAsk] = useState<Question | null>(null);

  const put = (m: Message) => setList((all) => all && all.map((x) => (x.id === m.id ? m : x)));

  async function load(after = '') {
    try {
      const page = await api<{ messages: Message[]; more: boolean }>(`messages${after && `?after=${after}`}`);
      setList((all) => (after && all ? [...all, ...page.messages] : page.messages));
      setMore(page.more);
      setProblem('');
    } catch (e) {
      setProblem(explain(e));
    }
  }

  async function setStatus(m: Message, next: MessageStatus) {
    try {
      put(await api<Message>(`messages/${m.id}`, 'PATCH', { status: next }));
      refresh();
    } catch (e) {
      setProblem(explain(e));
    }
  }

  useEffect(() => {
    setOpenId(new URLSearchParams(location.search).get('id') ?? '');
    load();
  }, []);

  // Opening a message counts as reading it.
  const current = list?.find((m) => m.id === openId);
  const unseen = current?.status === 'new' ? current : undefined;
  useEffect(() => {
    if (unseen) setStatus(unseen, 'read');
  }, [unseen?.id]);

  const remove = (m: Message) => setAsk({
    title: 'تمسح الرسالة؟',
    body: <p>هتتمسح نهائي مع الردود اللي عليها، ومش هينفع ترجع.</p>,
    yes: 'امسح الرسالة',
    danger: true,
    run: async () => {
      try {
        await api(`messages/${m.id}`, 'DELETE');
        setList((all) => all && all.filter((x) => x.id !== m.id));
        setOpenId('');
        refresh();
      } catch (e) {
        setProblem(explain(e));
      }
    },
  });

  const words = search.trim().toLowerCase();
  const shown = (list ?? []).filter((m) =>
    (filter === 'all' || m.status === filter) && (!words || `${m.message} ${m.email} ${m.router}`.toLowerCase().includes(words)));

  return (
    <>
      <Head title="الرسائل" />
      <Problem>{problem}</Problem>
      <div className={current ? 'inbox reading' : 'inbox'}>
        <section className="list" aria-label="قائمة الرسائل">
          <input type="search" placeholder="دوّر في الرسائل" aria-label="دوّر في الرسائل" value={search} onChange={(e) => setSearch(e.target.value)} />
          <div className="chips" role="group" aria-label="الحالة">
            {filters.map((f) => <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f === 'all' ? 'الكل' : statusNames[f]}</button>)}
          </div>
          {list && shown.length === 0 && <p className="soft empty">{list.length ? 'مفيش رسائل بالاختيار ده.' : 'لسه مفيش رسائل. أول رسالة من الأبلكيشن أو الموقع هتظهر هنا.'}</p>}
          {!list && !problem && <p className="soft empty">بنحمّل الرسائل…</p>}
          <ul>
            {shown.map((m) => (
              <li key={m.id}>
                <button type="button" className={m.status === 'new' ? 'item fresh' : 'item'} aria-current={m.id === openId || undefined} onClick={() => { setOpenId(m.id); setProblem(''); }}>
                  <span className="top-line"><b dir="auto">{m.email || 'من غير إيميل'}</b><small>{when(m.at)}</small></span>
                  <span className="peek" dir="auto">{m.message}</span>
                  <span className={`tag t-${m.status}`}>{statusNames[m.status]}</span>
                </button>
              </li>
            ))}
          </ul>
          {more && <button type="button" className="btn quiet" onClick={() => load(list?.at(-1)?.id)}>رسائل أقدم</button>}
        </section>
        {current ? (
          <section className="thread" aria-label="الرسالة">
            <p className="row">
              <button type="button" className="back" onClick={() => setOpenId('')}><Icon name="back" />كل الرسائل</button>
              <button type="button" className="btn quiet small" onClick={() => setStatus(current, current.status === 'closed' ? 'read' : 'closed')}>{current.status === 'closed' ? 'افتحها تاني' : 'اقفلها'}</button>
              <button type="button" className="btn quiet small risky" onClick={() => remove(current)}>امسح</button>
            </p>
            <article className="bubble">
              <p dir="auto">{current.message}</p>
              <small>{when(current.at)}</small>
            </article>
            <dl className="facts">
              <div><dt>من</dt><dd>{source(current)}</dd></div>
              <div><dt>اللغة</dt><dd>{langNames[current.language] ?? current.language}</dd></div>
              {current.appVersion && <div><dt>الإصدار</dt><dd dir="ltr">{current.appVersion}</dd></div>}
              {current.router && <div><dt>الراوتر</dt><dd dir="auto">{current.router}</dd></div>}
              {current.email && <div><dt>الإيميل</dt><dd dir="ltr">{current.email}</dd></div>}
            </dl>
            {current.replies.map((r) => (
              <article className="bubble mine" key={r.at}>
                <p dir="auto">{r.text}</p>
                <small>{when(r.at)}، {viaNames[r.via]}</small>
              </article>
            ))}
            <Composer key={current.id} message={current} canMail={status.ready.mail} onSent={(m) => { put(m); refresh(); }} />
          </section>
        ) : <p className="soft thread none">اختار رسالة عشان تقراها وترد عليها.</p>}
      </div>
      <Confirm ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}

function Composer({ message, canMail, onSent }: { message: Message; canMail: boolean; onSent: (m: Message) => void }) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [opened, setOpened] = useState(false);

  async function send(via: 'app' | 'email' | 'push' | 'manual') {
    setBusy(true);
    setProblem('');
    try {
      onSent(await api<Message>(`messages/${message.id}/reply`, 'POST', { text: text.trim(), via }));
      setText('');
      setOpened(false);
    } catch (e) {
      setProblem(explain(e));
    } finally {
      setBusy(false);
    }
  }

  // The website has no place to show a reply; the app does.
  const inApp = message.platform !== 'web';
  if (!inApp && !message.email) {
    return <p className="notice">الرسالة دي من الموقع ومن غير إيميل، فمفيش طريقة نوصل لصاحبها.</p>;
  }
  const empty = !text.trim();
  const mailto = `mailto:${encodeURIComponent(message.email)}?subject=Wivimo&body=${encodeURIComponent(text.trim())}`;
  return (
    <div className="composer">
      <Field label={`ردك (لغة صاحب الرسالة: ${langNames[message.language] ?? message.language})`} rows={4} max={5000} value={text} onChange={setText} />
      <Problem>{problem}</Problem>
      <p className="row">
        {inApp && <button type="button" className="btn" disabled={busy || empty} onClick={() => send(message.canPush ? 'push' : 'app')}>{busy ? 'بيتبعت…' : 'ابعت الرد'}</button>}
        {message.email && canMail && <button type="button" className={inApp ? 'btn quiet' : 'btn'} disabled={busy || empty} onClick={() => send('email')}>{inApp ? 'ابعت بالإيميل كمان' : busy ? 'بيتبعت…' : 'ابعت بالإيميل'}</button>}
        {message.email && !canMail && !opened && <a className={inApp ? 'btn quiet' : 'btn'} aria-disabled={empty} href={empty ? undefined : mailto} onClick={() => !empty && setOpened(true)}>افتح الرد في الإيميل</a>}
        {message.email && !canMail && opened && <button type="button" className="btn" disabled={busy || empty} onClick={() => send('manual')}>بعته، سجّل الرد</button>}
      </p>
      {inApp && <p className="help">الرد هيظهر لصاحب الرسالة جوه الأبلكيشن{message.canPush && '، وهيوصله إشعار'}.</p>}
    </div>
  );
}
