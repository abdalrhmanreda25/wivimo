import type { NextConfig } from 'next';

// Leave trailingSlash off: Google Play links to /privacy.html, which leads to /privacy.
const config: NextConfig = {
  images: { unoptimized: true },
  // Each language has its own root layout, so the 404 page needs its own file.
  experimental: { globalNotFound: true },
  redirects: async () => [
    { source: '/:page(features|kids|privacy|support|contact).html', destination: '/:page', permanent: true },
    { source: '/ar/:page(features|kids|privacy|support|contact).html', destination: '/ar/:page', permanent: true },
  ],
  headers: async () => [
    {
      source: '/admin/:path*',
      headers: [
        { key: 'x-robots-tag', value: 'noindex, nofollow' },
        { key: 'x-frame-options', value: 'DENY' },
        { key: 'referrer-policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ],
};

export default config;
