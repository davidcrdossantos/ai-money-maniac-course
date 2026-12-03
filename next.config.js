const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: { unoptimized: true },
  optimizeFonts: false,
  experimental: {
    // Verdict pages read Markdown files at request time; make sure Vercel ships them.
    outputFileTracingIncludes: {
      '/**': ['./content/verdicts/**/*'],
    },
  },
};

module.exports = nextConfig;