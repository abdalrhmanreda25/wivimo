import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import Content from '@/content/pages/ar-privacy';
import { meta } from '@/lib/site';

const [title, description] = copy.ar.meta.privacy;
export const metadata = meta('ar', 'privacy', title, description);

export default function Page() {
  return (
    <Shell lang="ar" page="privacy">
      <article className="prose wrap"><Content /></article>
    </Shell>
  );
}
