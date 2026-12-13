'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { languages, type AppLang, type Values } from '@/lib/appControl';

export const langNames: Record<string, string> = { en: 'إنجليزي', ar: 'عربي', fr: 'فرنسي' };

const paths = {
  home: 'M4 11 12 4l8 7v8a1.500 1.500 0 0 1-1.500 1.500H15V15H9v5.500H5.500A1.500 1.500 0 0 1 4 19Z',
  chat: 'M20.500 11.500a8 8 0 0 1-11.700 7.100L4 20l1.400-4.600A8 8 0 1 1 20.500 11.500ZM8.500 10h7M8.500 13.500h4.500',
  bell: 'M6 10a6 6 0 1 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7ZM10 20.500h4',
  phone: 'M8 3h8a1.500 1.500 0 0 1 1.500 1.500v15A1.500 1.500 0 0 1 16 21H8a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 8 3Zm3 14.800h2',
  sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.800v4.400M9 14.800v4.400',
  out: 'M14 4.500H6.500A1.500 1.500 0 0 0 5 6v12a1.500 1.500 0 0 0 1.500 1.500H14M10.500 12H20m-3.500-3.500L20 12l-3.500 3.500',
  back: 'M9.500 5.500 16 12l-6.500 6.500',
};
export type IconName = keyof typeof paths;
export const Icon = ({ name }: { name: IconName }) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>
);

export const when = (ms: number) =>
  ms ? new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(ms) : 'من غير تاريخ';

export function Head({ title, children }: { title: string; children?: ReactNode }) {
  return <header className="head"><h1>{title}</h1>{children && <p>{children}</p>}</header>;
}

export const Problem = ({ children }: { children: ReactNode }) => (children ? <p className="problem" role="alert">{children}</p> : null);

export function Field(props: { label: string; value: string; onChange: (v: string) => void; error?: string; help?: string; rows?: number; ltr?: boolean; max?: number; placeholder?: string }) {
  const { label, value, onChange, error, help, rows, ltr, max, placeholder } = props;
  const id = useId();
  const shared = {
    id, value, placeholder, maxLength: max, dir: ltr ? 'ltr' : 'auto',
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    'aria-invalid': Boolean(error), 'aria-describedby': error || help ? `${id}-note` : undefined,
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {rows ? <textarea rows={rows} {...shared} /> : <input {...shared} />}
      {(error || help) && <p id={`${id}-note`} className={error ? 'wrong' : 'help'}>{error || help}</p>}
    </div>
  );
}

export function Toggle({ label, help, on, onChange }: { label: string; help?: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} className="toggle" onClick={() => onChange(!on)}>
      <span><b>{label}</b>{help && <small>{help}</small>}</span>
      <i />
    </button>
  );
}

/** Picks the language being written; a dot marks the ones that have text. */
export function LangTabs({ lang, onChange, filled }: { lang: AppLang; onChange: (l: AppLang) => void; filled: (l: AppLang) => boolean }) {
  return (
    <div className="tabs" role="group" aria-label="اللغة">
      {languages.map((l) => (
        <button key={l} type="button" aria-pressed={l === lang} onClick={() => onChange(l)}>
          {langNames[l]}{filled(l) && <i aria-label="مكتوب" />}
        </button>
      ))}
    </div>
  );
}

/** One text in three languages, stored as name_en, name_ar and name_fr. */
export function TextInLanguages({ name, label, lang, onLang, values, set, errors }: { name: string; label: string; lang: AppLang; onLang: (l: AppLang) => void; values: Values; set: (key: string, v: string) => void; errors: Values }) {
  return (
    <>
      <LangTabs lang={lang} onChange={onLang} filled={(l) => Boolean(values[`${name}_${l}`])} />
      <Field label={`${label} (${langNames[lang]})`} rows={2} max={300} value={values[`${name}_${lang}`]} onChange={(v) => set(`${name}_${lang}`, v)} error={errors[`${name}_${lang}`] || (lang !== 'en' && errors[`${name}_en`]) || undefined} />
    </>
  );
}

export type Question = { title: string; body: ReactNode; yes: string; danger?: boolean; run: () => void };

/** Asks before anything that reaches people or can't be undone. */
export function Confirm({ ask, onClose }: { ask: Question | null; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (ask) box.current?.showModal();
    else box.current?.close();
  }, [ask]);
  return (
    <dialog ref={box} className="ask" onClose={onClose} aria-labelledby="ask-title">
      {ask && (
        <>
          <h2 id="ask-title">{ask.title}</h2>
          <div>{ask.body}</div>
          <p className="row">
            <button type="button" className={ask.danger ? 'btn stop' : 'btn'} onClick={() => { onClose(); ask.run(); }}>{ask.yes}</button>
            <button type="button" className="btn quiet" onClick={onClose}>رجوع</button>
          </p>
        </>
      )}
    </dialog>
  );
}
