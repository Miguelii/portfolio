import { loadSystemEnvs } from '@/env/load-system-envs'
import type { NextConfig } from 'next'

loadSystemEnvs()

const nextConfig: NextConfig = {
    reactCompiler: true,
    experimental: {
        optimizePackageImports: [
            'jiti',
            '@portabletext/react',
            '@sanity/vision',
            'next-sanity',
            'sanity',
        ],
        inlineCss: true,
        // React's <ViewTransition> for page transitions (see components/page-transition)
        viewTransition: true,
    },
    images: {
        minimumCacheTTL: 31536000, // 365 days
        remotePatterns: [new URL('https://cdn.sanity.io/images/**')],
    },
    headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'Referrer-Policy', value: 'no-referrer' },
                    {
                        key: 'Strict-Transport-Security',
                        value: 'max-age=31536000; includeSubDomains; preload',
                    },
                    { key: 'X-Xss-Protection', value: '0' },
                ],
            },
        ]
    },
}

export default nextConfig
