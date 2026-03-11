import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Turbopack root configuration to suppress workspace warning
  turbopack: {
    root: __dirname,
  },
}

export default nextConfig
