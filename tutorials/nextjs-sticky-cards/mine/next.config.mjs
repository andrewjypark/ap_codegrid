/** @type {import('next').NextConfig} */
const basePath = '/nextjs-sticky-cards';

const nextConfig = {
  transpilePackages: ['ap-ds-storybook'],
  output: 'export',
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  // Exposed so hand-written root-relative asset paths (plain <img src>, etc.)
  // can be prefixed -- basePath only touches what Next itself generates.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
