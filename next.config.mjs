/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    // Cached social cards may still request a JPEG from a previous build.
    // Keep the article URL untouched and serve the same prerendered image.
    return [{
      source: '/share/when-is-a-second-model-worth-it-:revision([a-f0-9]{12}).jpg',
      destination: '/share/when-is-a-second-model-worth-it'
    }];
  },
  async headers() {
    return [{
      source: '/admin/:path*',
      headers: [
        { key: 'Cache-Control', value: 'private, no-store, max-age=0' },
        { key: 'Referrer-Policy', value: 'same-origin' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; form-action 'self'; base-uri 'none'" }
      ]
    }];
  },
  async redirects() {
    return [
      { source: "/frameworks/routecostcheck", destination: "/frameworks/routing-decision-engine", permanent: true },
      { source: "/projects/routepathopt", destination: "/projects/model-routing-toolkit", permanent: true },
      { source: "/share/routecostcheck", destination: "/share/routing-decision-engine", permanent: true },
      { source: "/share/routepathopt", destination: "/share/model-routing-toolkit", permanent: true },
      { source: "/frameworks/routing-assessment-framework", destination: "/frameworks/routing-decision-engine", permanent: true },
      { source: "/share/routing-assessment-framework", destination: "/share/routing-decision-engine", permanent: true },
      { source: "/projects/selective-routing-algorithm", destination: "/frameworks/routing-decision-engine", permanent: true },
      { source: "/share/selective-routing-algorithm", destination: "/share/routing-decision-engine", permanent: true },
      { source: "/insights/workflow-automation-readiness", destination: "/insights/workflow-reimagination-using-ai", permanent: true },
      { source: "/share/workflow-automation-readiness", destination: "/share/workflow-reimagination-using-ai", permanent: true },
      { source: "/insights/aml-analytics-needs-explainability", destination: "/insights/explaining-an-alert", permanent: true },
      { source: "/share/aml-analytics-needs-explainability", destination: "/share/explaining-an-alert", permanent: true },
      { source: "/insights/building-trusted-remediation-analytics", destination: "/insights/when-is-a-fix-verified", permanent: true },
      { source: "/share/building-trusted-remediation-analytics", destination: "/share/when-is-a-fix-verified", permanent: true },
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
