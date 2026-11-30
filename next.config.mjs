/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old site had separate pages; send any saved links to the matching section.
  async redirects() {
    return [
      { source: "/about", destination: "/#log", permanent: true },
      { source: "/skills", destination: "/#log", permanent: true },
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
