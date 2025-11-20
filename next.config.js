const nextConfig = {
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  allowedDevOrigins: [
    'http://localhost:9002',
    'http://127.0.0.1:9002',
    'http://192.168.56.1:9002',
  ],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'picsum.photos', port: '', pathname: '/**' },
    ],
  },
  webpack: (config, { isServer }) => {
    if (!isServer) config.resolve.alias['node-fetch'] = 'globalthis.fetch';
    return config;
  },
  experimental: {
    turbo: {
      resolveAlias: {
        'node-fetch': { browser: 'globalthis.fetch' },
      },
    },
  },
};

module.exports = nextConfig;