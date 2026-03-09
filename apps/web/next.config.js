/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    transpilePackages: [
        '@hackflow/config',
        '@hackflow/db',
        '@hackflow/types',
    ],
};

module.exports = nextConfig;
