import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import Content from '@/content/pages/en-kids';
import { meta } from '@/lib/site';

const [title, description] = copy.en.meta.kids;
export const metadata = meta('en', 'kids', title, description);

export default function Page() {
  return (
    <Shell lang="en" page="kids">
      <article className="prose wrap"><Content /></article>
    </Shell>
  );
}
