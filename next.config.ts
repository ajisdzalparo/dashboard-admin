import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'fake-store-api.mock.beeceptor.com'
      },
      {
        protocol: 'https',
        hostname: 'example.com',
        pathname: '/images/**' 
      }
    ]
  }
}

export default nextConfig
