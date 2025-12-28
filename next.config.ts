import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3.filebase.com',
        pathname: '/nusajobs/**',
      },
    ],
  },
};

export default nextConfig;
