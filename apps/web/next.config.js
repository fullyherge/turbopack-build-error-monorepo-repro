/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@repo/test-package", "@repo/test-package-dependency"],
};

export default nextConfig;
