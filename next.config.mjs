import { networkInterfaces } from "node:os";

const localAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((address) => address?.family === "IPv4" && !address.internal)
  .map((address) => address.address);

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  allowedDevOrigins: [...new Set(localAddresses)],
  experimental: { agentUpgrade: "security" },
};
export default nextConfig;
