import type { Shot } from '@/content/copy';
import { base, type Lang } from '@/lib/site';
import { styles } from '@/lib/theme';

/**
 * A real app screen in all eight looks. The stylesheet shows the one that matches
 * the page, and browsers don't download the hidden ones.
 */
export function Phone({ lang, shot, alt, full }: { lang: Lang; shot: Shot; alt: string; full?: boolean }) {
  return (
    <div className={full ? 'phone full' : 'phone'}>
      <div className="screen">
        <div className="bar" dir="ltr" aria-hidden="true">
          <span>9:41</span>
          <svg viewBox="0 0 62 16"><path d="M1 5.500a13 13 0 0 1 18 0L10 15ZM25 15 39 1v14ZM49 3.500h2.500v-2h4v2H58a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V4.500a1 1 0 0 1 1-1Z" /></svg>
        </div>
        {styles.flatMap((s) => ['light', 'dark'].map((m) => (
          <img key={s + m} className={`shot s-${s} m-${m}`} src={`${base}/shots/${lang}/${shot}-${s}-${m}.webp`} alt={alt} width={720} height={shot === 'devices' ? 1564 : 1227} loading="lazy" />
        )))}
      </div>
    </div>
  );
}
