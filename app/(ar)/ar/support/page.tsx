import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import Content from '@/content/pages/ar-support';
import { meta } from '@/lib/site';

const [title, description] = copy.ar.meta.support;
export const metadata = meta('ar', 'support', title, description);

export default function Page() {
  return (
    <Shell lang="ar" page="support">
      <article className="prose wrap"><Content /></article>
    </Shell>
  );
}
