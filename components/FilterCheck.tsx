'use client';

import { useState } from 'react';
import { copy } from '@/content/copy';
import type { Lang } from '@/lib/site';

type State = 'ask' | 'on' | 'off' | 'unknown';

/** Whether [host] answers at all; what it says stays unread. */
async function reaches(host: string) {
  try {
    await fetch(`https://${host}/?t=${Date.now()}`, { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(8000) });
    return true;
  } catch {
    return false;
  }
}

/**
 * Cloudflare keeps nudity.testcategory.com for testing its family filter: with
 * the filter on, the address leads nowhere. A phone that is offline can't reach
 * it either, so "blocked" also needs a site that does answer.
 */
async function check(): Promise<State> {
  if (await reaches('nudity.testcategory.com')) return 'off';
  return (await reaches('www.cloudflare.com')) ? 'on' : 'unknown';
}

export function FilterCheck({ lang }: { lang: Lang }) {
  const t = copy[lang].kids;
  const [state, setState] = useState<State>('ask');
  const [busy, setBusy] = useState(false);
  const [title, body] = t[state];
  return (
    <div className={`check ${state}`}>
      <div role="status">
        <p><strong>{title}</strong></p>
        <p>{body}</p>
      </div>
      <button
        type="button"
        className="btn"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setState(await check());
          setBusy(false);
        }}
      >
        {busy ? t.checking : state === 'ask' ? t.button : t.again}
      </button>
    </div>
  );
}
