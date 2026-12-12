import type { NextConfig } from 'next';

// Static files for GitHub Pages. Leave trailingSlash off: Google Play links to
// /privacy.html, and turning it on would move that page.
const config: NextConfig = {
  output: 'export',
  basePath: '/wivimo-site',
  images: { unoptimized: true },
};

export default config;
