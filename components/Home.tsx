import Link from 'next/link';
import { copy } from '@/content/copy';
import { href, playUrl, type Lang } from '@/lib/site';
import { Picker } from './Appearance';
import { Blocks } from './Blocks';
import { Phone } from './Phone';
import { Shell } from './Shell';
import { SignalDemo } from './SignalDemo';

export function Home({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <Shell
      lang={lang}
      page=""
      lead={
        <section className="hero wrap">
          <div className="pitch">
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
      }
    >
      <Blocks lang={lang} count={4} />
      <section className="yours wrap">
        <div>
          <h2>{t.night.title}</h2>
          <p>{t.night.body}</p>
          <Picker lang={lang} />
        </div>
        <Phone lang={lang} shot="devices" alt={t.night.alt} full />
      </section>
      <section className="keep wrap">
        <h2>{t.kids.title}</h2>
        <div>
          <p>{t.kids.body}</p>
          <p><Link className="more" href={href(lang, 'kids')}>{t.kids.link}</Link></p>
        </div>
      </section>
      <section className="keep wrap">
        <h2>{t.privacy.title}</h2>
        <div>
          <p>{t.privacy.body}</p>
          <p><Link className="more" href={href(lang, 'privacy')}>{t.privacy.link}</Link></p>
        </div>
      </section>
    </Shell>
  );
}
