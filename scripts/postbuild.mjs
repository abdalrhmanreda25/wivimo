// Next writes /ar as ar.html, but visitors also open /ar/. Add that file, then
// make sure every address already published still exists.
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';

copyFileSync('out/ar.html', 'out/ar/index.html');
writeFileSync('out/.nojekyll', '');

const pages = ['index', 'features', 'privacy', 'support', 'contact'];
const missing = ['', 'ar/']
  .flatMap((dir) => pages.map((page) => `out/${dir}${page}.html`))
  .filter((file) => !existsSync(file));
if (missing.length) {
  console.error('Missing pages:', missing.join(', '));
  process.exit(1);
}
console.log('All pages present.');
