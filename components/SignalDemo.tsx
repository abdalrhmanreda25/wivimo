'use client';

import { useState } from 'react';
import { copy } from '@/content/copy';
import type { Lang } from '@/lib/site';

// Positions are in the drawing's units, which run from 0 to 100 across and from
// 22 to 97 down. The router sits at (50, 88) and the three rings are the arcs of
// the Wivimo logo. "out" is past the last ring.
const spots = [
  { ip: '192.168.1.10', on: [35, 74], out: [35, 74], icon: 'phone' },
  { ip: '192.168.1.14', on: [65, 74], out: [93, 52], icon: 'laptop' },
  { ip: '192.168.1.20', on: [14, 60], out: [14, 37], icon: 'tv' },
  { ip: '192.168.1.22', on: [49, 56], out: [46, 31], icon: 'tablet' },
  { ip: '192.168.1.57', on: [76, 51], out: [81, 31], icon: 'phone' },
] as const;
const own = 0;

const icons = {
  phone: 'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3Zm3 14.8h2',
  tablet: 'M6 3h12a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 18 21H6a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 6 3Zm5 14.8h2',
  laptop: 'M6 5h12a1 1 0 0 1 1 1v9H5V6a1 1 0 0 1 1-1ZM2.5 18.5h19',
  tv: 'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4.5 15h7',
};

export function SignalDemo({ lang }: { lang: Lang }) {
  const t = copy[lang].demo;
  const [picked, setPicked] = useState(4);
  const [blocked, setBlocked] = useState<number[]>([]);
  const isBlocked = blocked.includes(picked);
  const toggle = () =>
    setBlocked((b) => (b.includes(picked) ? b.filter((i) => i !== picked) : [...b, picked]));

  return (
    <div className="demo" role="group" aria-label={t.label}>
      {/* A map, not text: it keeps the same layout in both languages. */}
      <div className="stage" dir="ltr">
        <svg viewBox="0 22 100 75" aria-hidden="true">
          <path className="ring r3" d="M14.5 60.300A45 45 0 0 1 85.5 60.300" />
          <path className="ring r2" d="M24.100 69.200A32 32 0 0 1 75.900 69.200" />
          <path className="ring r1" d="M36.200 74.200A19.500 19.500 0 0 1 63.800 74.200" />
          <circle className="router" cx="50" cy="88" r="4.500" />
        </svg>
        {spots.map((s, i) => {
          const off = blocked.includes(i);
          const [x, y] = off ? s.out : s.on;
          return (
            <button
              key={s.ip}
              type="button"
              className={`dev${off ? ' off' : ''}${i === 4 && !off ? ' new' : ''}`}
              style={{ left: `${x}%`, top: `${(y - 22) / 0.75}%` }}
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
            >
              <span className="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[s.icon]} /></svg></span>
              <span className="name" lang={lang} dir="auto">{t.devices[i]}</span>
            </button>
          );
        })}
      </div>
      <div className="panel">
        <div aria-live="polite">
          <p className="who"><strong>{t.devices[picked]}</strong> <bdi>{spots[picked].ip}</bdi></p>
          <p className="state">{picked === own ? t.own : isBlocked ? t.isBlocked : t.isOn}</p>
        </div>
        {picked !== own && (
          <button type="button" className={isBlocked ? 'act allow' : 'act'} onClick={toggle}>
            {isBlocked ? t.allow : t.block}
          </button>
        )}
      </div>
      <p className="tally">
        <span><b>{spots.length - blocked.length}</b> {t.onWifi}</span>
        <span><b>{blocked.length}</b> {t.blocked}</span>
        {blocked.length === 0 && <span className="hint">{t.hint}</span>}
      </p>
    </div>
  );
}
