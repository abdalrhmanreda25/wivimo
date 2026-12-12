import { Features } from '@/components/Features';
import { copy } from '@/content/copy';
import { meta } from '@/lib/site';

const [title, description] = copy.ar.meta.features;
export const metadata = meta('ar', 'features', title, description);

export default function Page() {
  return <Features lang="ar" />;
}
