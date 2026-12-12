import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import Content from '@/content/pages/en-privacy';
import { meta } from '@/lib/site';

const [title, description] = copy.en.meta.privacy;
export const metadata = meta('en', 'privacy', title, description);

export default function Page() {
  return (
    <Shell lang="en" page="privacy">
      <article className="prose wrap"><Content /></article>
    </Shell>
  );
}
