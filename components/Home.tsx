import Link from 'next/link';
import { copy } from '@/content/copy';
import { href, playUrl, type Lang } from '@/lib/site';
import { Blocks } from './Blocks';
import { Phone } from './Phone';
import { Shell } from './Shell';
import { SignalDemo } from './SignalDemo';

export function Home({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <Shell lang={lang} page="">
      <section className="hero wrap">
        <div>
          <h1>{t.hero.title}</h1>
          <p className="lead">{t.hero.body}</p>
          <p className="go">
            {playUrl ? <a className="btn" href={playUrl}>{t.hero.get}</a> : <span className="soon">{t.hero.soon}</span>}
            <Link className="more" href={href(lang, 'features')}>{t.hero.more}</Link>
          </p>
          <p className="note">{t.hero.need}</p>
        </div>
        <SignalDemo lang={lang} />
      </section>
      <Blocks lang={lang} count={4} />
      <section className="night wrap">
        <div>
          <h2>{t.night.title}</h2>
          <p>{t.night.body}</p>
        </div>
        <Phone lang={lang} shot="devices-dark" alt={t.night.alt} />
      </section>
      <section className="keep wrap">
        <h2>{t.privacy.title}</h2>
        <p>{t.privacy.body}</p>
        <p><Link className="more" href={href(lang, 'privacy')}>{t.privacy.link}</Link></p>
      </section>
    </Shell>
  );
}
