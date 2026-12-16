/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // fully static site: deploy the out/ folder anywhere (Vercel, Netlify, GitHub Pages)
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
