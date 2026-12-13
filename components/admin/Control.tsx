'use client';

import { useState } from 'react';
import { compareVersions, controlErrors, controlKeys, features, type AppLang, type Values } from '@/lib/appControl';
import { Confirm, Field, Head, Problem, TextInLanguages, Toggle, when, type Question } from './ui';
import { useConfig } from './useConfig';

const featureNames: Record<(typeof features)[number], [string, string]> = {
  speed_test: ['اختبار السرعة', 'قياس التحميل والرفع'],
  network_tools: ['أدوات الشبكة', 'Ping و Traceroute و DNS وفحص المنافذ'],
  daily_report: ['التقرير اليومي', 'الانقطاعات والأجهزة الجديدة'],
  router_controls: ['التحكم في الراوتر', 'الحظر وتغيير الواي فاي. اقفله لو تحديث راوتر عمل مشكلة'],
  contact: ['تواصل معنا', 'استقبال رسائل جديدة من الأبلكيشن'],
};

const whoUpdates = (latest: string, min: string) => {
  if (!latest) return 'مفيش أي تنبيه تحديث دلوقتي.';
  if (!min) return `أي إصدار أقدم من ${latest} هيشوف تنبيه يقدر يأجله.`;
  if (compareVersions(min, latest) === 0) return `أي إصدار أقدم من ${latest} لازم يحدّث عشان يكمل.`;
  return `أقدم من ${min} لازم يحدّث عشان يكمل. من ${min} لحد ما قبل ${latest} هيشوف تنبيه يقدر يأجله.`;
};

export function Control() {
  const { config, problem, busy, publish } = useConfig();
  const [edits, setEdits] = useState<Values>({});
  const [lang, setLang] = useState<AppLang>('en');
  const [saved, setSaved] = useState(false);
  const [ask, setAsk] = useState<Question | null>(null);

  if (!config) return <><Head title="الأبلكيشن" /><Problem>{problem}</Problem>{!problem && <p className="soft">بنحمّل الإعدادات…</p>}</>;

  const live: Values = Object.fromEntries(controlKeys.map((k) => [k.key, config.params.find((p) => p.key === k.key)?.value ?? k.fallback]));
  const v: Values = { ...live, ...edits };
  const errors = controlErrors(v);
  const changed = controlKeys.filter((k) => v[k.key] !== live[k.key]).map((k) => k.key);
  const set = (key: string, value: string) => { setSaved(false); setEdits((e) => ({ ...e, [key]: value })); };
  const flag = (key: string) => ({ on: v[key] === 'true', onChange: (on: boolean) => set(key, String(on)) });
  const text = { lang, onLang: setLang, values: v, set, errors };
  const special = config.params.filter((p) => p.conditions > 0 && p.key in live).map((p) => p.key);

  async function save() {
    // The first save also creates the settings the app expects to find.
    const missing = controlKeys.filter((k) => !config!.params.some((p) => p.key === k.key)).map((k) => k.key);
    if (await publish(Object.fromEntries([...new Set([...changed, ...missing])].map((k) => [k, v[k].trim()])))) {
      setEdits({});
      setSaved(true);
    }
  }

  function review() {
    const blocks = [
      ...(['android', 'ios'] as const).filter((os) => v[`${os}_min_version`] && v[`${os}_min_version`] !== live[`${os}_min_version`])
        .map((os) => `${os === 'ios' ? 'iPhone' : 'Android'}: كل اللي أقدم من ${v[`${os}_min_version`]} مش هيقدر يفتح الأبلكيشن لحد ما يحدّث. اتأكد إن الإصدار ده نازل على المتجر فعلًا.`),
      ...(v.maintenance_on === 'true' && live.maintenance_on !== 'true' ? ['وضع الصيانة هيوقف الأبلكيشن عند كل الناس.'] : []),
    ];
    if (!blocks.length) return void save();
    setAsk({ title: 'التغيير ده هيوقف ناس عن استخدام الأبلكيشن', body: <ul>{blocks.map((b) => <li key={b}>{b}</li>)}</ul>, yes: 'انشر التغيير', danger: true, run: save });
  }

  return (
    <>
      <Head title="الأبلكيشن">التغييرات بتوصل للموبايلات من غير ما تنزّل إصدار جديد.</Head>
      <Problem>{problem}</Problem>
      {special.length > 0 && <p className="notice">في شروط متظبطة من Firebase Console على: <bdi>{special.join(', ')}</bdi>. القيم اللي هنا هي الافتراضية، والشروط دي ليها الأولوية.</p>}
      <div className="duo">
        {(['android', 'ios'] as const).map((os) => (
          <section className="card form" key={os}>
            <h2>تحديث {os === 'ios' ? 'iPhone' : 'Android'}</h2>
            <div className="duo tight">
              <Field label="آخر إصدار" ltr placeholder="1.0.8" value={v[`${os}_latest_version`]} onChange={(x) => set(`${os}_latest_version`, x.trim())} error={errors[`${os}_latest_version`]} />
              <Field label="أقل إصدار مسموح" ltr placeholder="1.0.0" value={v[`${os}_min_version`]} onChange={(x) => set(`${os}_min_version`, x.trim())} error={errors[`${os}_min_version`]} />
            </div>
            <p className="notice">{errors[`${os}_latest_version`] || errors[`${os}_min_version`] ? 'صلّح أرقام الإصدارات عشان تعرف مين هيتأثر.' : whoUpdates(v[`${os}_latest_version`], v[`${os}_min_version`])}</p>
            <Field label="رابط المتجر" ltr placeholder="https://" value={v[`${os}_store_url`]} onChange={(x) => set(`${os}_store_url`, x.trim())} error={errors[`${os}_store_url`]} />
          </section>
        ))}
      </div>
      <section className="card form">
        <h2>رسالة التحديث</h2>
        <TextInLanguages name="update_message" label="إيه الجديد" {...text} />
      </section>
      <div className="duo">
        <section className="card form">
          <Toggle label="إعلان جوه الأبلكيشن" help="شريط صغير فوق الأجهزة، من غير إشعار" {...flag('banner_on')} />
          {v.banner_on === 'true' && (
            <>
              <TextInLanguages name="banner_text" label="نص الإعلان" {...text} />
              <Field label="رابط (اختياري)" ltr placeholder="https://" value={v.banner_link} onChange={(x) => set('banner_link', x.trim())} error={errors.banner_link} />
            </>
          )}
        </section>
        <section className="card form">
          <Toggle label="وضع الصيانة" help="بيوقف الأبلكيشن ويعرض رسالة لكل الناس" {...flag('maintenance_on')} />
          {v.maintenance_on === 'true' && <TextInLanguages name="maintenance_message" label="رسالة الصيانة" {...text} />}
        </section>
      </div>
      <section className="card form">
        <h2>المميزات</h2>
        {features.map((f) => <Toggle key={f} label={featureNames[f][0]} help={featureNames[f][1]} {...flag(`feature_${f}`)} />)}
      </section>
      <div className={changed.length ? 'save' : 'save idle'}>
        <p role="status">{changed.length ? `${changed.length} تغيير لسه ما اتنشرش` : saved ? 'اتنشر' : config.changedAt ? `آخر نشر ${when(config.changedAt)}` : 'لسه ما نشرتش إعدادات'}</p>
        {changed.length > 0 && <button type="button" className="btn quiet" onClick={() => setEdits({})}>الغي</button>}
        <button type="button" className="btn" disabled={busy || !changed.length || Object.keys(errors).length > 0} onClick={review}>{busy ? 'بيتنشر…' : 'انشر'}</button>
      </div>
      <Confirm ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
