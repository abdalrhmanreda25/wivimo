'use client';

import { useState } from 'react';
import { controlKeys } from '@/lib/appControl';
import { Confirm, Field, Head, Problem, Toggle, type Question } from './ui';
import { useConfig, type Param } from './useConfig';

/** Every Remote Config value that has no place of its own on the app page. */
export function Advanced() {
  const { config, problem, busy, publish } = useConfig();
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const [ask, setAsk] = useState<Question | null>(null);

  const others = config?.params.filter((p) => !controlKeys.some((k) => k.key === p.key)) ?? [];
  const name = key.trim();
  const taken = Boolean(config?.params.some((p) => p.key === name)) || controlKeys.some((k) => k.key === name);

  const remove = (p: Param) => setAsk({
    title: `تمسح ${p.key}؟`,
    body: <p>الأبلكيشن هيرجع للقيمة المكتوبة جواه.{p.conditions > 0 && ' والشروط اللي عليها في Firebase هتتمسح كمان.'}</p>,
    yes: 'امسح',
    danger: true,
    run: () => publish({}, [p.key]),
  });

  return (
    <>
      <Head title="متقدم">أي قيمة Remote Config إضافية الأبلكيشن بيقراها.</Head>
      <Problem>{problem}</Problem>
      <section className="card">
        <h2>القيم الحالية</h2>
        {config && others.length === 0 && <p className="soft">مفيش قيم إضافية. التحديثات والمميزات ليها صفحة الأبلكيشن.</p>}
        {others.map((p) => <Row key={`${p.key} ${p.value}`} param={p} busy={busy} onSave={(x) => publish({ [p.key]: x })} onRemove={() => remove(p)} />)}
      </section>
      <section className="card form">
        <h2>قيمة جديدة</h2>
        <div className="duo tight">
          <Field label="الاسم" ltr placeholder="my_setting" value={key} onChange={setKey} error={taken ? 'الاسم ده موجود' : undefined} />
          <Field label="القيمة" ltr value={value} onChange={setValue} />
        </div>
        <button type="button" className="btn" disabled={busy || !config || !name || taken} onClick={async () => { if (await publish({ [name]: value })) { setKey(''); setValue(''); } }}>ضيف وانشر</button>
      </section>
      <Confirm ask={ask} onClose={() => setAsk(null)} />
    </>
  );
}

function Row({ param, busy, onSave, onRemove }: { param: Param; busy: boolean; onSave: (v: string) => void; onRemove: () => void }) {
  const [value, setValue] = useState(param.value);
  return (
    <div className="setting">
      {param.type === 'BOOLEAN'
        ? <Toggle label={param.key} on={value === 'true'} onChange={(on) => setValue(String(on))} />
        : <Field label={param.key} ltr rows={value.length > 60 ? 3 : undefined} value={value} onChange={setValue} />}
      <p className="row">
        {param.conditions > 0 && <small className="soft">عليها {param.conditions} شرط في Firebase</small>}
        {value !== param.value && <button type="button" className="btn small" disabled={busy} onClick={() => onSave(value)}>انشر</button>}
        <button type="button" className="btn quiet small risky" disabled={busy} onClick={onRemove}>امسح</button>
      </p>
    </div>
  );
}
