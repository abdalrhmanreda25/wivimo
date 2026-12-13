'use client';

import { onAuthStateChanged, type User } from 'firebase/auth';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, use, useCallback, useEffect, useState, type ReactNode } from 'react';
import type { Message } from '@/lib/server/messages';
import { styles, themeCopy } from '@/lib/theme';
import { setTheme, useTheme } from '../useTheme';
import { api, ApiError, auth, explain, leave, signIn } from './api';
import { Icon, type IconName } from './ui';

export type Status = {
  email: string;
  ready: { serviceKey: boolean; mail: boolean };
  total?: number;
  unread?: number;
  latest?: Message[];
  lastPush?: { title: string; at: number } | null;
};

const StatusContext = createContext<{ status: Status; refresh: () => void } | null>(null);
export const useStatus = () => use(StatusContext)!;

const pages: [string, string, IconName][] = [
  ['/admin', 'الرئيسية', 'home'],
  ['/admin/messages', 'الرسائل', 'chat'],
  ['/admin/push', 'الإشعارات', 'bell'],
  ['/admin/app', 'الأبلكيشن', 'phone'],
  ['/admin/config', 'متقدم', 'sliders'],
];

export function Mark() {
  return (
    <span className="brand">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <rect width="100" height="100" rx="27" />
        <path className="w" d="M24 47 37 77 50 59 63 77 76 47" />
        <path className="arc" d="M40.500 36.500a14 14 0 0 1 19 0M30.500 26.500a28 28 0 0 1 39 0" />
        <circle cx="50" cy="45" r="5.500" />
      </svg>
      <span dir="ltr">wivimo<i>.</i></span>
    </span>
  );
}

function Looks() {
  const { style, mode } = useTheme();
  return (
    <div className="looks" role="group" aria-label={themeCopy.ar.label}>
      {styles.map((s) => (
        <button key={s} type="button" aria-pressed={s === style} aria-label={themeCopy.ar.styles[s]} title={themeCopy.ar.styles[s]} onClick={(e) => setTheme({ style: s }, e.currentTarget)}><i className={`disc d-${s}`} /></button>
      ))}
      <button type="button" className="mode" onClick={(e) => setTheme({ pref: mode === 'dark' ? 'light' : 'dark' }, e.currentTarget)}>{mode === 'dark' ? themeCopy.ar.modes.light : themeCopy.ar.modes.dark}</button>
    </div>
  );
}

function Welcome({ user, problem, retry }: { user: User | null; problem: string; retry: () => void }) {
  const [failed, setFailed] = useState('');
  const enter = () => {
    setFailed('');
    signIn().catch((e) => {
      const code = (e as { code?: string }).code ?? '';
      if (code.includes('popup-closed') || code.includes('cancelled-popup')) return;
      setFailed(
        code.includes('unauthorized-domain') ? 'ضيف عنوان الموقع ده في Firebase: Authentication ثم Settings ثم Authorized domains.'
        : code.includes('operation-not-allowed') ? 'فعّل الدخول بجوجل في Firebase: Authentication ثم Sign-in method.'
        : code.includes('popup-blocked') ? 'المتصفح منع نافذة جوجل. اسمح بالنوافذ المنبثقة وجرّب تاني.'
        : 'الدخول ما نجحش. جرّب تاني.',
      );
    });
  };
  return (
    <main className="welcome">
      <section className="hero">
        <Mark />
        <h1>لوحة تحكم Wivimo</h1>
        <p className="lead">الرسائل والإشعارات وإعدادات الأبلكيشن، في مكان واحد.</p>
        {user ? (
          <>
            <p className="problem" role="alert">{problem}</p>
            <p className="who-am-i"><bdi>{user.email}</bdi></p>
            <p className="row">
              <button type="button" className="btn" onClick={retry}>جرّب تاني</button>
              <button type="button" className="btn quiet" onClick={leave}>ادخل بحساب تاني</button>
            </p>
          </>
        ) : (
          <>
            <button type="button" className="btn google" onClick={enter}>
              <svg viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.640 9.200c0-.640-.060-1.250-.160-1.840H9v3.480h4.840a4.140 4.140 0 0 1-1.800 2.720v2.260h2.910c1.700-1.570 2.690-3.880 2.690-6.620Z" /><path fill="#34A853" d="M9 18c2.430 0 4.470-.800 5.950-2.180l-2.910-2.260c-.800.540-1.840.860-3.040.860-2.340 0-4.330-1.580-5.040-3.710H.960v2.330A9 9 0 0 0 9 18Z" /><path fill="#FBBC05" d="M3.960 10.710a5.410 5.410 0 0 1 0-3.420V4.960H.960a9 9 0 0 0 0 8.080l3-2.330Z" /><path fill="#EA4335" d="M9 3.580c1.320 0 2.510.450 3.440 1.350l2.580-2.590A9 9 0 0 0 .960 4.960l3 2.330C4.670 5.160 6.660 3.580 9 3.580Z" /></svg>
              تسجيل الدخول بجوجل
            </button>
            {failed && <p className="problem" role="alert">{failed}</p>}
          </>
        )}
      </section>
    </main>
  );
}

/** Shows the dashboard only once the server has confirmed an admin. The server checks every request too. */
export function Gate({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [user, setUser] = useState<User | null | undefined>();
  const [status, setStatus] = useState<Status | null>(null);
  const [problem, setProblem] = useState('');

  const refresh = useCallback(() => {
    api<Status>('status').then(
      (s) => { setStatus(s); setProblem(''); },
      (e) => {
        setProblem(explain(e));
        // Lost access closes the dashboard; a passing fault leaves it open.
        if (e instanceof ApiError && ['signed_out', 'not_admin', 'no_admin_emails'].includes(e.code)) setStatus(null);
      },
    );
  }, []);

  useEffect(() => onAuthStateChanged(auth, (u) => {
    setUser(u);
    setStatus(null);
    setProblem('');
    if (u) refresh();
  }), [refresh]);

  // New messages show up without reloading.
  useEffect(() => {
    if (!user) return;
    const onReturn = () => document.visibilityState === 'visible' && refresh();
    const timer = setInterval(onReturn, 60_000);
    document.addEventListener('visibilitychange', onReturn);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', onReturn); };
  }, [user, refresh]);

  if (user === undefined || (user && !status && !problem)) return <main className="welcome" aria-busy="true"><Mark /></main>;
  if (!user || !status) return <Welcome user={user} problem={problem} retry={refresh} />;

  return (
    <StatusContext value={{ status, refresh }}>
      <div className="desk">
        <aside className="rail">
          <Mark />
          <nav aria-label="أقسام لوحة التحكم">
            {pages.map(([to, name, icon]) => (
              <Link key={to} href={to} aria-current={path === to ? 'page' : undefined}>
                <Icon name={icon} /><span>{name}</span>
                {to === '/admin/messages' && Boolean(status.unread) && <b aria-label={`${status.unread} جديدة`}>{status.unread}</b>}
              </Link>
            ))}
          </nav>
          <div className="foot">
            <Looks />
            <p><bdi>{status.email}</bdi></p>
            <button type="button" className="leave" onClick={leave}><Icon name="out" />خروج</button>
          </div>
        </aside>
        <main className="work">{children}</main>
      </div>
    </StatusContext>
  );
}
