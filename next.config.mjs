/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/insights/ai-transformation-is-operating-model-work", destination: "/insights/how-long-does-review-take", permanent: true },
      { source: "/share/ai-transformation-is-operating-model-work", destination: "/share/how-long-does-review-take", permanent: true },
      { source: "/insights/analytics-transformation-is-platform-work", destination: "/insights/when-two-dashboards-disagree", permanent: true },
      { source: "/share/analytics-transformation-is-platform-work", destination: "/share/when-two-dashboards-disagree", permanent: true },
      { source: "/insights/leading-analytics-teams-through-change", destination: "/insights/teaching-teams-to-question-ai", permanent: true },
      { source: "/share/leading-analytics-teams-through-change", destination: "/share/teaching-teams-to-question-ai", permanent: true },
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
