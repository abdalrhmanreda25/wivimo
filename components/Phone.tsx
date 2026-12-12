import type { Shot } from '@/content/copy';
import { base, type Lang } from '@/lib/site';

export function Phone({ lang, shot, alt, low }: { lang: Lang; shot: Shot; alt: string; low?: boolean }) {
  return (
    <div className={low ? 'phone low' : 'phone'}>
      <div className="bezel">
        <img src={`${base}/shots/${lang}/${shot}.webp`} alt={alt} width={754} height={low ? 1138 : 1341} loading="lazy" />
      </div>
    </div>
  );
}
