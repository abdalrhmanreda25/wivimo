import { Features } from '@/components/Features';
import { copy } from '@/content/copy';
import { meta } from '@/lib/site';

const [title, description] = copy.en.meta.features;
export const metadata = meta('en', 'features', title, description);

export default function Page() {
  return <Features lang="en" />;
}
