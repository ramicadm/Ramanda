/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",          // plain static files in /out — free to host anywhere
  images: { unoptimized: true },
};
export default nextConfig;
