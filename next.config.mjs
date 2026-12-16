/** @type {import('next').NextConfig} */
const nextConfig = {
    devIndicators: false,
    agentRules: false,
    experimental: {
        optimizePackageImports: ["@untitledui/icons"],
    },
    ...(process.env.ALLOWED_DEV_ORIGINS ? { allowedDevOrigins: [process.env.ALLOWED_DEV_ORIGINS] } : {}),
};

export default nextConfig;
