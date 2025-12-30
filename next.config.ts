import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'gradual-chocolate-cephalopod.myfilebase.com',
        pathname: '/ipfs/**',
      },
    ],
  },
};

export default nextConfig;
