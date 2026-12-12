import { copy } from '@/content/copy';
import type { Lang } from '@/lib/site';
import { Phone } from './Phone';

export function Blocks({ lang, count }: { lang: Lang; count?: number }) {
  return (
    <div className="blocks wrap">
      {copy[lang].blocks.slice(0, count).map((b) => (
        <section className="block" key={b.shot}>
          <div className="words">
            <h2>{b.title}</h2>
            <p>{b.body}</p>
            <ul>{b.points.map((p) => <li key={p}>{p}</li>)}</ul>
            {b.note && <p className="note">{b.note}</p>}
          </div>
          <Phone lang={lang} shot={b.shot} alt={b.alt} />
        </section>
      ))}
    </div>
  );
}
