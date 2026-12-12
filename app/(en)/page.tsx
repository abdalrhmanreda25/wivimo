import { Home } from '@/components/Home';
import { copy } from '@/content/copy';
import { meta } from '@/lib/site';

const [title, description] = copy.en.meta.home;
export const metadata = meta('en', '', title, description);

export default function Page() {
  return <Home lang="en" />;
}
