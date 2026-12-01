/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  allowedDevOrigins: ['192.168.45.163'],
  experimental: { agentUpgrade: 'security' },
};
export default nextConfig;
