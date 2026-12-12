import { Home } from '@/components/Home';
import { copy } from '@/content/copy';
import { meta } from '@/lib/site';

const [title, description] = copy.ar.meta.home;
export const metadata = meta('ar', '', title, description);

export default function Page() {
  return <Home lang="ar" />;
}
