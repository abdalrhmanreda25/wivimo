// What the dashboard and the app agree on. docs/app-integration.md explains each
// one for the app; released apps rely on these names, so don't rename them.

export const languages = ['en', 'ar', 'fr'] as const;
export type AppLang = (typeof languages)[number];

/** Pages a notification can open in the app. */
export const pushPages = ['devices', 'wifi', 'tools', 'settings', 'report', 'signal', 'channels', 'history', 'kids', 'contact'] as const;

export const topicFor = (lang: AppLang) => `lang_${lang}`;

type Key = { key: string; type: 'STRING' | 'BOOLEAN'; fallback: string };
const text = (key: string, fallback = ''): Key => ({ key, type: 'STRING', fallback });
const flag = (key: string, fallback: boolean): Key => ({ key, type: 'BOOLEAN', fallback: String(fallback) });
const inEachLanguage = (key: string) => languages.map((l) => text(`${key}_${l}`));

/** Features that can be switched off from here without a new release. */
export const toolFeatures = [
  'speed_test', 'kids_protection', 'daily_report', 'signal_monitor', 'channel_finder', 'ping_monitor',
  'device_history', 'network_tools', 'wake_device', 'contact',
] as const;

/** `router_controls` switches all of these off at once, whatever they say themselves. */
export const routerFeatures = ['pause_bedtime', 'block_devices', 'approved_only', 'stop_strangers', 'wifi_changes'] as const;

export const features = [...toolFeatures, 'router_controls', ...routerFeatures, 'restart_router'] as const;

export const controlKeys: Key[] = [
  text('android_latest_version'),
  text('android_min_version'),
  text('android_store_url', 'https://play.google.com/store/apps/details?id=com.alsafwa.parent'),
  text('ios_latest_version'),
  text('ios_min_version'),
  text('ios_store_url'),
  ...inEachLanguage('update_message'),
  flag('maintenance_on', false),
  ...inEachLanguage('maintenance_message'),
  flag('banner_on', false),
  ...inEachLanguage('banner_text'),
  text('banner_link'),
  ...features.map((f) => flag(`feature_${f}`, true)),
];

export type Values = Record<string, string>;

const version = /^\d{1,4}(\.\d{1,4}){0,2}$/;

export function compareVersions(a: string, b: string) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < 3; i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

export const isHttps = (url: string) => {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
};

/**
 * Mistakes that would lock people out of the app or send them nowhere, by key.
 * The form shows them and the server refuses them.
 */
export function controlErrors(v: Values): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const os of ['android', 'ios']) {
    const latest = v[`${os}_latest_version`] ?? '';
    const min = v[`${os}_min_version`] ?? '';
    const store = v[`${os}_store_url`] ?? '';
    if (latest && !version.test(latest)) errors[`${os}_latest_version`] = 'اكتب رقم إصدار زي 1.0.8';
    if (min && !version.test(min)) errors[`${os}_min_version`] = 'اكتب رقم إصدار زي 1.0.8';
    if (min && !latest) errors[`${os}_latest_version`] = 'اكتب آخر إصدار الأول';
    if (version.test(latest) && version.test(min) && compareVersions(min, latest) > 0) {
      errors[`${os}_min_version`] = 'أعلى من آخر إصدار، يعني كل الناس هتتقفل بره التطبيق';
    }
    if (store && !isHttps(store)) errors[`${os}_store_url`] = 'الرابط لازم يبدأ بـ https://';
    if (!store && (latest || min)) errors[`${os}_store_url`] = 'محتاجين رابط المتجر عشان زرار التحديث';
  }
  if (v.banner_link && !isHttps(v.banner_link)) errors.banner_link = 'الرابط لازم يبدأ بـ https://';
  if (v.banner_on === 'true' && !v.banner_text_en) errors.banner_text_en = 'اكتب النص الإنجليزي على الأقل';
  if (v.maintenance_on === 'true' && !v.maintenance_message_en) errors.maintenance_message_en = 'اكتب الرسالة الإنجليزي على الأقل';
  return errors;
}
