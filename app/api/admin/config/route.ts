import { getRemoteConfig, type RemoteConfigTemplate } from 'firebase-admin/remote-config';
import { controlErrors, controlKeys } from '@/lib/appControl';
import { adminRoute, readBody, Refused, serviceApp } from '@/lib/server/admin';

type Params = RemoteConfigTemplate['parameters'];
const shown = (p?: Params[string]) => (p?.defaultValue && 'value' in p.defaultValue ? p.defaultValue.value : '');

const answer = (t: RemoteConfigTemplate) => ({
  etag: t.etag,
  version: t.version?.versionNumber ?? '0',
  changedAt: t.version?.updateTime ? Date.parse(t.version.updateTime) : 0,
  params: Object.entries(t.parameters).map(([key, p]) => ({
    key,
    value: shown(p),
    type: p.valueType ?? 'STRING',
    // Set in the Firebase console; this dashboard leaves them alone.
    conditions: Object.keys(p.conditionalValues ?? {}).length,
  })),
});

export const GET = adminRoute(async () => answer(await getRemoteConfig(serviceApp()).getTemplate()));

/** Changes the values given and deletes the keys listed. Everything else stays as it was. */
export const PUT = adminRoute(async (request) => {
  const body = await readBody(request);
  const values = (body.values ?? {}) as Record<string, unknown>;
  const remove = Array.isArray(body.remove) ? body.remove.map(String) : [];
  const rc = getRemoteConfig(serviceApp());
  const template = await rc.getTemplate();
  // Somebody else changed it since this page was opened.
  if (template.etag !== body.etag) throw new Refused(409, 'changed');

  for (const [key, value] of Object.entries(values)) {
    if (!/^[A-Za-z_]\w{0,255}$/.test(key) || typeof value !== 'string') throw new Refused(400, 'bad_key');
    const known = controlKeys.find((k) => k.key === key);
    const before = Object.hasOwn(template.parameters, key) ? template.parameters[key] : undefined;
    const valueType = before?.valueType ?? known?.type ?? 'STRING';
    if (valueType === 'BOOLEAN' && !['true', 'false'].includes(value)) throw new Refused(400, 'bad_value', key);
    if (valueType === 'NUMBER' && (!value.trim() || !Number.isFinite(Number(value)))) throw new Refused(400, 'bad_value', key);
    template.parameters[key] = { ...before, valueType, defaultValue: { value } } as Params[string];
  }
  for (const key of remove) delete template.parameters[key];

  const control = Object.fromEntries(controlKeys.map((k) => [k.key, template.parameters[k.key] ? shown(template.parameters[k.key]) : k.fallback]));
  const errors = controlErrors(control);
  if (Object.keys(errors).length) throw new Refused(400, 'bad_control', errors);

  return answer(await rc.publishTemplate(template));
});
