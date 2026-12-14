'use client';

import { useState } from 'react';
import { compareVersions, controlErrors, controlKeys, routerFeatures, toolFeatures, type AppLang, type features, type Values } from '@/lib/appControl';
import { Confirm, Field, Head, Problem, TextInLanguages, Toggle, when, type Question } from './ui';
import { useConfig } from './useConfig';

const featureNames: Record<(typeof features)[number], [string, string]> = {
  speed_test: ['اختبار السرعة', 'قياس التحميل والرفع'],
  kids_protection: ['حماية الأطفال', 'فحص حجب المواقع الإباحية وخطوات تفعيله على موبايل الطفل'],
  daily_report: ['التقرير اليومي', 'الانقطاعات والأجهزة الجديدة'],
  signal_monitor: ['مراقب الإشارة', 'قوة الواي فاي مباشرة، أندرويد بس'],
  channel_finder: ['محلل القنوات', 'أنسب قناة للواي فاي، أندرويد بس'],
  ping_monitor: ['مراقب زمن الاستجابة', 'ثبات الاتصال بالراوتر والإنترنت'],
  device_history: ['سجل الأجهزة', 'كل جهاز دخل الشبكة وإمتى'],
  network_tools: ['أدوات الشبكة', 'Ping و Traceroute و DNS وفحص المنافذ'],
  wake_device: ['التشغيل عن بُعد', 'Wake-on-LAN'],
  contact: ['تواصل معنا', 'استقبال رسائل جديدة من الأبلكيشن'],
  router_controls: ['التحكم في الراوتر', 'المفتاح الرئيسي. اقفله لو تحديث راوتر عمل مشكلة. اللي محظور أو موقوف فعلًا يفضل ينفع يترجع'],
  pause_bedtime: ['إيقاف الإنترنت ووقت النوم', 'في صفحة كل جهاز'],
  block_devices: ['حظر الأجهزة', 'زر «حظر من الواي فاي» في صفحة الجهاز'],
  approved_only: ['الأجهزة المعتمدة فقط', 'محدش يدخل الشبكة غير بموافقة'],
  stop_strangers: ['بطاقة «امنع الغرباء»', 'بتعرض وضع الأجهزة المعتمدة في أول شاشة'],
  wifi_changes: ['تعديل الواي فاي', 'الاسم وكلمة المرور والإخفاء والنطاقات وعدد الأجهزة'],
  restart_router: ['إعادة تشغيل الراوتر', 'في الإعدادات. مالوش علاقة بالمفتاح الرئيسي'],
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
  const feature = (f: (typeof features)[number]) => <Toggle key={f} label={featureNames[f][0]} help={featureNames[f][1]} {...flag(`feature_${f}`)} />;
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
      <div className="duo">
        <section className="card form">
          <h2>الأدوات والتواصل</h2>
          {toolFeatures.map(feature)}
        </section>
        <section className="card form">
          <h2>الراوتر</h2>
          {feature('router_controls')}
          {v.feature_router_controls === 'true'
            ? routerFeatures.map(feature)
            : <p className="notice">الإيقاف والحظر والأجهزة المعتمدة وتعديل الواي فاي كلهم مقفولين. افتح المفتاح الرئيسي عشان تتحكم في كل واحد لوحده.</p>}
          {feature('restart_router')}
        </section>
      </div>
      <div className={changed.length ? 'save' : 'save idle'}>
        <p role="status">{changed.length ? `${changed.length} تغيير لسه ما اتنشرش` : saved ? 'اتنشر' : config.changedAt ? `آخر نشر ${when(config.changedAt)}` : 'لسه ما نشرتش إعدادات'}</p>
        {changed.length > 0 && <button type="button" className="btn quiet" onClick={() => setEdits({})}>الغي</button>}
        <button type="button" className="btn" disabled={busy || !changed.length || Object.keys(errors).length > 0} onClick={review}>{busy ? 'بيتنشر…' : 'انشر'}</button>
      </div>
      <Confirm ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}
