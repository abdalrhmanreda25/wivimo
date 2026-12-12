import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import Content from '@/content/pages/en-contact';
import { meta } from '@/lib/site';

const [title, description] = copy.en.meta.contact;
export const metadata = meta('en', 'contact', title, description);

export default function Page() {
  return (
    <Shell lang="en" page="contact">
      <article className="prose wrap"><Content /></article>
    </Shell>
  );
}
