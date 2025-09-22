/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/void/callback',
        destination: '/void-callback',
      },
    ];
  },
};

module.exports = nextConfig;
