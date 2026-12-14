import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import Content from '@/content/pages/ar-kids';
import { meta } from '@/lib/site';

const [title, description] = copy.ar.meta.kids;
export const metadata = meta('ar', 'kids', title, description);

export default function Page() {
  return (
    <Shell lang="ar" page="kids">
      <article className="prose wrap"><Content /></article>
    </Shell>
  );
}
