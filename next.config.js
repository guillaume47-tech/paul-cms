/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@keystatic/core'],
  },
};

module.exports = nextConfig;
