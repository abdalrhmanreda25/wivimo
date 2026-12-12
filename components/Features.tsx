import Link from 'next/link';
import { copy, support } from '@/content/copy';
import { href, type Lang } from '@/lib/site';
import { Blocks } from './Blocks';
import { Shell } from './Shell';

export function Features({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const r = t.routers;
  return (
    <Shell
      lang={lang}
      page="features"
      lead={
        <section className="intro wrap">
          <h1>{t.features.title}</h1>
          <p className="lead">{t.features.body}</p>
          <p><a className="more" href="#routers">{t.features.check}</a></p>
        </section>
      }
    >
      <Blocks lang={lang} />
      <section className="routers wrap" id="routers">
        <h2>{r.title}</h2>
        <div className="scroll" tabIndex={0} role="region" aria-label={r.caption}>
          <table>
            <thead>
              <tr>
                <th scope="col">{r.feature}</th>
                {r.names.map((n) => <th scope="col" key={n}>{n}</th>)}
              </tr>
            </thead>
            <tbody>
              {r.rows.map((row, i) => (
                <tr key={row}>
                  <th scope="row">{row}</th>
                  {[...support[i]].map((v, c) => (
                    <td key={r.names[c]} className={v}><span>{v === 'y' ? r.yes : v === 'b' ? r.beta : r.no}</span></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">{r.note}</p>
        <p><Link className="more" href={href(lang, 'support')}>{r.help}</Link></p>
      </section>
    </Shell>
  );
}
