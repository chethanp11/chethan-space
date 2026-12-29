# Chethan Puttegowda

[Chethan Space](https://chethan-space.vercel.app) is a personal portfolio for Chethan Puttegowda, Principal AI Engineer in Bengaluru.

The homepage brings selected writing, engineering tools, frameworks, videos, career history, education, personal interests and contact links into one continuous scroll. The dedicated pages remain available for search and detail. Shared career and personal copy lives in `components/profile.tsx`. The Videos menu opens /videos. The existing /#videos link still works.

## Videos

Keep video IDs, durations, chapter times and poster paths in `lib/videos.ts`. Add one stable slug and description in `lib/video-pages.ts` per recording. The homepage, Videos index and individual watch pages share this catalogue. Share and Copy link use the canonical watch URL. The YouTube link opens the recording directly. Place a <Video topic="memory" /> block (or the matching topic) in each associated MDX article. A local poster loads first. The YouTube player loads on request, and a direct link remains available. When changing a thumbnail, replace both its 960 × 540 WebP and 1200 × 630 `-card.jpg`. Check the homepage, /videos, watch page, and the associated article, framework or tool. Run `npm test` and `CHROMIUM=/path/to/chromium python scripts/check-routing.py http://localhost:3000` against a production build. Run `CHROMIUM=/path/to/chromium python scripts/check-videos.py http://localhost:3000` to exercise sharing and all nine watch pages.

## Editorial scope

Keep employment history at the level of public roles and professional skills. Leave out internal structures, operational details, client information and business figures. Use independent projects, public repositories and illustrative data for technical examples. Review article bodies, images, metadata and previews before publishing.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- MDX content via file-based collections
- Static generation for content routes
- Responsive, light theme with locally served Manrope
- SEO metadata, sitemap, robots, Open Graph image route

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.


### Start with port cleanup

Use the bundled script to start the app and automatically stop any process already listening on the selected port:

```bash
npm run dev:clean
```

Optional configuration:

```bash
PORT=3001 HOST=127.0.0.1 npm run dev:clean
MODE=prod npm run start:clean
```

## Validation

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Content authoring

Add MDX files under:

```txt
content/projects
content/insights
content/frameworks
content/lab
```

Required frontmatter:

```yaml
title: Example Title
summary: One sentence summary.
tags: [Enterprise AI, Governance]
category: Enterprise AI
date: '2026-01-01'
status: Draft
featured: true
featureImage: /images/example.png
```

`date`, `status`, `featured`, and `featureImage` are optional depending on collection. `coverImage` remains supported as a backwards-compatible image field. Body content supports Markdown, code fences, GFM tables/lists, and reusable MDX components like `<Callout title="Note">...</Callout>`.

For a public project, set `repository` to its GitHub repository name under the configured profile. Project links are generated on the homepage, project index and detail page. All MDX files are public regardless of status.

Edit the articles in `content/insights` in place to preserve shared links. My Perspectives has eight articles each in AI Economics and AI Security, and nine in AI Transformation. Use the matching category and part field.

| Series | Part field | Index |
| --- | --- | --- |
| AI Economics | `economicsPart` | `/insights#ai-economics` |
| AI Security | `securityPart` | `/insights#ai-security` |
| AI Transformation | `transformationPart` | `/insights#ai-transformation` |

Add `status: More details to come` to an article’s frontmatter to keep a readable preview. When the full article is ready, remove that line and update the date. Only the article itself displays the preview notice, just below the summary. Listings show reading times and link to every article. Social cards omit the notice. The lead chart uses the routing essay figures in `lib/visuals.ts`. The Frameworks section combines implementation guides from `content/frameworks` and `content/lab` and preserves their URLs.

Use a unique slug across all collections. Add an entry in `lib/visuals.ts` for the banner and insert one `<Figure />` where the diagram helps explain the example. The social preview at `/share/[slug]` uses the page title, category and accent colour.

## Site configuration

Edit `lib/site.ts` for name, canonical URL, and social links.

## Deployment

Deploy to Vercel. Set `NEXT_PUBLIC_SITE_URL` to the production URL for canonical links and sitemap output.

The free workshop uses a same-origin form. Submissions go to a configured private HTTPS webhook (`WORKSHOP_INTEREST_WEBHOOK_URL`) or a connected private Vercel Blob store under `workshop-interest/<uuid>.json`. Keep this store private and use production-only access. The API returns 503 if storage is unavailable. There is no public read route. Local development without credentials uses the ignored `data/workshop-interest.json`.

AppFlow, KnowledgeFlow and Context Quality Score use interactive MDX components. The examples run locally in the browser. The decision rules in `lib/experiments.ts` have deterministic tests.

See the [routing content and link map](docs/routing-journey.md) before moving routing content. The optional analysis example and the article’s drafting simulation have different cost boundaries.

The footer links to the owner's YouTube channel and to `/admin`. The free three-day workshop form remains available via Beyond work and Contact. The read-only dashboard uses production private Blob storage, lists recent submissions in IST and excludes the original form verification record. A webhook-only deployment does not support reading responses.

On first use, the invitation and new password are submitted to the canonical site over HTTPS. Only the SHA-256 digest of the random invitation is configured. Sessions last 30 minutes and a new login replaces the previous session. For recovery, first configure a fresh random invitation digest and expiry with `ADMIN_INVITE_DIGEST` and `ADMIN_INVITE_EXPIRY` (ISO timestamp) in production and redeploy. Only then retire the private `site-admin/owner.json` record and repeat setup. Keep previous deployments protected and never store plaintext credentials in Git.

Admin reads Vercel Web Analytics only after session verification. Public page views are restricted to known routes and stripped of query strings and fragments. No workshop fields, custom events or admin URLs are tracked. Reporting periods include today in IST. Vercel rotates visitor identifiers daily, so longer ranges can count a returning person more than once. The totals come directly from the count endpoint.

Keep `WEB_ANALYTICS_TOKEN` in a secret production-only environment variable scoped to this project. Rotate before its 90-day expiry and redeploy. The production build checks the count and breakdown endpoints, logging only availability. The registration list remains accessible if analytics fails.

## Interactive Perspectives

Each article includes one `<Decision />`. Add a matching entry in `lib/perspectives.ts` with a question, alternative inputs, the decision for each input and a primary resource (`related` plus `connection`). Add the complementary resource (`companion` plus `application`) so there is one tool and one framework. Assign a key from `lib/videos.ts` to `video`. The original article embeds the player inline. Other articles offer the clip as a related video. Tools and frameworks remain separate destinations.

Keep real customer data out of examples. To check the recorded measurements in `lib/format-examples.ts` and `lib/tool-samples.ts`, run [the optimizer comparison](https://github.com/chethanp11/context-optimizer-tool/blob/main/docs/EXAMPLES.md) and [the memory example](https://github.com/chethanp11/agent-memory-manager/blob/main/examples/delivery.py). Keep the website diagrams in `public/images/tools` in sync with their source repositories. Before publishing, run `npm test`, `npm run typecheck`, `npm run lint` and `npm run build`.

## AI Economics 01

[When Is Model Routing Worth the Cost?](https://chethan-space.vercel.app/insights/when-is-a-second-model-worth-it)

[Routing Decision Engine](https://chethan-space.vercel.app/frameworks/routing-decision-engine) explains how to select an eligible plan and then assess its economics. [Model Routing Toolkit](https://chethan-space.vercel.app/projects/model-routing-toolkit) covers the two Python packages. Keep the three original recordings in the article. The framework and toolkit each have two independently replaceable video slots. Preserve redirects, working package identifiers and the article simulator in public/portfolio-routing.html.

| [When Does Model Routing Become Economically Justified?](https://www.youtube.com/watch?v=pPp-ubfTNmI) | [How Does Model Routing Adapt as Tasks Get Harder?](https://www.youtube.com/watch?v=QmAGK52ahIE) |
| --- | --- |
| [![Does AI routing save money? Play the 3:07 video](public/images/economics-01/economics.webp)](https://www.youtube.com/watch?v=pPp-ubfTNmI) | [![Does complexity change model routing? Play the 3:07 video](public/images/economics-01/planner.webp)](https://www.youtube.com/watch?v=QmAGK52ahIE) |
| **3:07** · [Compare routing costs at 01:18](https://www.youtube.com/watch?v=pPp-ubfTNmI&t=78s) · [Change the release frequency at 01:58](https://www.youtube.com/watch?v=pPp-ubfTNmI&t=118s) | **3:07** · [Spot the missing breakdown at 01:22](https://www.youtube.com/watch?v=QmAGK52ahIE&t=82s) · [See the model switch at 01:57](https://www.youtube.com/watch?v=QmAGK52ahIE&t=117s) |

The homepage and article use the same video IDs, runtimes and local posters from `lib/videos.ts`. Keep the original evaluation walkthrough as the resource link. When replacing a companion video, check the chapter links against its final captions and test all three players on the article.

For AI Economics 01, the reading list and article header use the square illustration in public/images/economics-01. The share route returns the 1200 × 630 JPEG in that directory. Increment the image version in lib/content-metadata.ts after replacing it. Check each poster at phone width and ensure the play button clears the headline. The home comparison uses fixed specialists and selective drafting at 100,000 requests. One release is included in both starting costs.

### Testing the toolkit

The Toolkit uses the local Python Studios, with inline diagrams based on the recorded Conversational BA benchmark. The model assignment controls explain the workflow without projecting financial results. The Optimizer and Decider recordings and their chapter links come from `toolkitVideos` in `lib/videos.ts`. Keep local URLs, credentials and raw recordings off the website.

Run `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`. With the server running, use `python scripts/check-routing.py http://127.0.0.1:3000` with Python Playwright and Chromium installed.
