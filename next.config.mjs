/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/projects/agentic-reporting-system", destination: "/projects", permanent: true },
      { source: "/projects/ai-intelligence-platform", destination: "/projects", permanent: true }
    ];
  },
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  images: {
    formats: ['image/avif', 'image/webp']
  }
};

export default nextConfig;
