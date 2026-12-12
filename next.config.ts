import type { NextConfig } from 'next';
import { base } from './lib/site';

// Static files for Vercel and GitHub Pages. Leave trailingSlash off: Google Play links to
// /privacy.html, and turning it on would move that page.
const config: NextConfig = {
  output: 'export',
  basePath: base,
  images: { unoptimized: true },
};

export default config;
