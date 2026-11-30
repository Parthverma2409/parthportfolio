/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old links from the previous site.
  async redirects() {
    return [{ source: "/skills", destination: "/about", permanent: true }];
  },
};

export default nextConfig;
