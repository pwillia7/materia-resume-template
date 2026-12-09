import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    // Stars and push dates move slowly; refresh hourly in the background,
    // and a GitHub webhook can revalidate the tag sooner.
    github: {
      stale: 300,
      revalidate: 3600,
      expire: 60 * 60 * 24 * 7,
    },
    // The blog publishes a few times a month.
    journal: {
      stale: 3600,
      revalidate: 60 * 60 * 6,
      expire: 60 * 60 * 24 * 30,
    },
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'avatars.githubusercontent.com' }],
  },
}

export default nextConfig
