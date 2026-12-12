import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import Content from '@/content/pages/ar-contact';
import { meta } from '@/lib/site';

const [title, description] = copy.ar.meta.contact;
export const metadata = meta('ar', 'contact', title, description);

export default function Page() {
  return (
    <Shell lang="ar" page="contact">
      <article className="prose wrap"><Content /></article>
    </Shell>
  );
}
