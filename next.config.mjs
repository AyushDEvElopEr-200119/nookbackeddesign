/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets a production build live next to the running dev server (e.g. NEXT_DIST_DIR=.next-prod).
  distDir: process.env.NEXT_DIST_DIR || ".next",
};
export default nextConfig;
