/** @type {import('next').NextConfig} */
const nextConfig = {
    basePath: '/lin/site',
    assetPrefix: '/lin/site',
    
    output: 'export',
    
    typescript: {
        ignoreBuildErrors: true,
    },
    
    images: {
        unoptimized: true,
    },
    
    trailingSlash: true,
}

export default nextConfig
