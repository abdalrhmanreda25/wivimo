import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import Content from '@/content/pages/en-support';
import { meta } from '@/lib/site';

const [title, description] = copy.en.meta.support;
export const metadata = meta('en', 'support', title, description);

export default function Page() {
  return (
    <Shell lang="en" page="support">
      <article className="prose wrap"><Content /></article>
    </Shell>
  );
}
