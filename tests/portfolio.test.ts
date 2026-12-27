import assert from 'node:assert/strict';
import test from 'node:test';
import { getCollection, getCollectionMeta, getItem } from '../lib/content.ts';
import { navItems, siteConfig } from '../lib/site.ts';

test('public project links are available in both listings and details', () => {
  const projects = getCollectionMeta('projects');
  const repositories = projects.map(project => project.repository).filter(Boolean);
  assert.equal(new Set(repositories).size, repositories.length);
  for (const name of ['agent-memory-manager', 'context-optimizer-tool']) {
    const project = projects.find(item => item.repository === name);
    assert.ok(project);
    const detail = getItem('projects', project.slug);
    assert.equal(detail?.repository, name);
    assert.equal(new URL(`${siteConfig.links.github}/${name}`).pathname, `/chethanp11/${name}`);
  }
});

test('public collections have complete entries and exclude placeholders', () => {
  for (const kind of ['projects', 'frameworks', 'lab', 'insights'] as const) {
    const items = getCollection(kind);
    assert.ok(items.length);
    for (const item of items) {
      assert.ok(item.body.trim(), item.slug);
      assert.doesNotMatch(item.status ?? '', /placeholder|draft/i, item.slug);
    }
  }
});

import { topicArticles, writingTopics } from '../lib/writing.ts';
import { partLabel } from '../lib/economics.ts';

test('AI Economics keeps its reading order and original links, even in filtered results', () => {
  const items = getCollectionMeta('insights');
  const series = topicArticles([...items].reverse(), 'AI Economics');
  assert.deepEqual(series.map(item => item.economicsPart), [1,2,3,4,5,6,7,8]);
  assert.equal(items.filter(item => item.category === 'AI Economics').length, series.length);
  assert.ok(series.every(item => item.category === 'AI Economics'));
  assert.deepEqual(series.map(item => item.slug), [
    'when-is-a-second-model-worth-it', 'context-engineering-for-enterprise-ai',
    'what-should-an-agent-remember', 'when-should-ai-not-be-used',
    'does-human-review-catch-mistakes', 'testing-an-agent-with-missing-data',
    'governance-first-ai', 'how-long-does-review-take'
  ]);
  const subset = topicArticles(items.filter(item => item.tags.includes('Insurance')), 'AI Economics');
  assert.deepEqual(subset.map(item => partLabel(item.economicsPart!)), ['Part 05', 'Part 06']);
});

import { visuals } from '../lib/visuals.ts';

test('every article, project and implementation guide has a cover and an inline explanation', () => {
  for (const kind of ['projects', 'frameworks', 'lab', 'insights'] as const) {
    for (const item of getCollection(kind)) {
      const figure = visuals[item.slug];
      assert.ok(figure?.heading && figure.takeaway, item.slug);
      assert.equal(item.body.split('<Figure />').length, 2, item.slug);
      if (['stack', 'bars', 'calendar'].includes(figure.layout)) {
        assert.equal(figure.values?.length, figure.rows.length);
        assert.ok(figure.values?.every(n => n > 0));
      }
    }
  }
});

test('illustrative figures reconcile to the worked examples', () => {
  assert.equal(visuals['when-is-a-fix-verified'].values?.reduce((a, b) => a + b), 120);
  assert.deepEqual(visuals['routecostcheck'].values, [100, 200, 400]);
  assert.deepEqual(visuals['testing-an-agent-with-missing-data'].values, [31, 23]);
});

test('writing metadata has unique slugs and dates with reading times for every article', () => {
  const writing = getCollectionMeta('insights');
  const slugs = writing.map(item => item.slug);
  assert.equal(new Set(slugs).size, getCollection('insights').length);
  assert.ok(writing.every(item => item.summary && item.readingTime));
  const dates = writing.map(item => item.date ?? '');
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test('every article remains listed with its reading time and only the detail carries preview status', () => {
  const listing = getCollectionMeta('insights');
  const articles = getCollection('insights');
  assert.deepEqual(listing.map(item => item.slug), articles.map(item => item.slug));
  for (const item of listing) {
    const article = getItem('insights', item.slug);
    assert.ok(article, item.slug);
    assert.equal(item.status, undefined, item.slug);
    assert.equal(item.readingTime, article.readingTime, item.slug);
    if (article.status !== undefined) {
      assert.equal(article.status, 'More details to come');
      assert.ok(article.body.includes('<Decision />'), item.slug);
    }
  }
  const routing = getItem('insights', 'when-is-a-second-model-worth-it');
  assert.ok(routing && !routing.status);
});

test('frameworks and writing are separate destinations in the main menu', () => {
  const links = new Map(navItems.map(item => [item.label, item.href]));
  assert.equal(links.get('Frameworks'), '/#frameworks');
  assert.equal(links.get('Writing'), '/#writing');
});

test('the claims comparison stays in its article', () => {
  const writing = getCollectionMeta('insights');
  const comparison = writing.filter(item => getItem('insights', item.slug)?.body.includes('<OrderComparison />'));
  assert.deepEqual(comparison.map(item => item.slug), ['testing-an-agent-with-missing-data']);
  assert.equal(comparison[0].category, 'AI Economics');
});

test('portfolio operating costs include shared exceptions and support', () => {
  const shared = 2_000 * 0.02 + 200 * 0.01 + 1_000 * 2;
  const fixed = 100_000 * 0.06 + shared + 500;
  const routed = fixed - 1_200 + 90 + 100 + 310 + 300;
  assert.equal(visuals['when-is-a-second-model-worth-it'].currency, 'USD');
  assert.deepEqual(visuals['when-is-a-second-model-worth-it'].values, [4_000 + shared + 300, fixed, routed]);
  assert.ok(getItem('insights','when-is-a-second-model-worth-it')!.body.includes('<PortfolioLab />'));
});

test('career references stay out of essays, perspectives and other published content', () => {
  for (const kind of ['insights', 'projects', 'frameworks', 'lab'] as const) {
    for (const item of getCollection(kind)) {
      assert.doesNotMatch(JSON.stringify(item), /\bciti(?:bank|group)?\b|\bAI Transformation Workgroup\b/i, item.slug);
    }
  }
});

test('published writing and chart labels use dollars for monetary examples', () => {
  const content = (['insights', 'projects', 'frameworks', 'lab'] as const).flatMap(getCollection);
  for (const item of content) {
    assert.doesNotMatch(JSON.stringify([item, visuals[item.slug]]), /₹|\b(?:INR|rupees?)\b|\bRs\.?\s*\d/i, item.slug);
  }
  assert.ok(getItem('frameworks', 'routecostcheck')?.body.includes('$0.00504'));
});

import { compareRoutes } from '../lib/routing-example.ts';

test('the coding simulator reproduces the public example and keeps ties fixed', () => {
  assert.deepEqual(compareRoutes(100000, 90, 200), {
    routine: 90000, fixed: 720, pair: 466.4, net: 253.6, mode: 'selective'
  });
  assert.deepEqual(compareRoutes(10000, 90, 200), {
    routine: 9000, fixed: 72, pair: 226.64, net: -154.64, mode: 'fixed'
  });
  assert.equal(compareRoutes(100000, 90, 453.60).mode, 'fixed');
  assert.equal(compareRoutes(39682, 100, 200).mode, 'fixed');
  assert.equal(compareRoutes(39683, 100, 200).mode, 'selective');
});

test('routing starts with a diagram and keeps the code optional', () => {
  const body = getItem('frameworks', 'routecostcheck')!.body;
  const steps = ['heroView', 'design', 'runtime', 'decisionJson', 'evaluation', 'python'];
  let previous = -1;
  for (const step of steps) {
    const offset = body.indexOf('id="' + step + '"');
    assert.ok(offset > previous, step);
    previous = offset;
  }
  for (const id of ['compare', 'trial', 'runView', 'evalView']) assert.ok(body.includes('id="' + id + '"'));
  assert.ok(visuals['routecostcheck'].coverSrc);
  assert.match(body, /<details[^>]*>\s*<summary>Show the commands[^]*?```python[^]*?<\/details>/);
});

import { videos } from '../lib/videos.ts';

test('the home menu leads with writing and separates videos and education', () => {
  assert.deepEqual(navItems.map(item => item.href), [
    '/#writing', '/#projects', '/#frameworks', '/#videos', '/#journey', '/#education', '/#beyond', '/#contact'
  ]);
});

test('each public video links to a readable article with the matching player', () => {
  assert.equal(new Set(Object.values(videos).map(video => video.id)).size, 5);
  for (const [topic, video] of Object.entries(videos)) {
    assert.match(video.id, /^[a-zA-Z0-9_-]{11}$/);
    const article = getItem('insights', video.article);
    assert.ok(article && article.body.trim());
    assert.equal(article.body.split(`<Video topic="${topic}" />`).length, 2);
  }
  for (const item of [...getCollection('projects'), ...getCollection('insights')]) {
    for (const match of item.body.matchAll(/<Video topic="([^"]+)"/g)) assert.ok(Object.hasOwn(videos, match[1]));
  }
});

test('links between perspectives, tools and frameworks reach existing pages', () => {
  const pages = (['insights', 'projects', 'frameworks', 'lab'] as const).flatMap(getCollection);
  const paths = new Set(pages.map(item => `/${item.kind}/${item.slug}`));
  for (const item of pages) {
    for (const [, path] of item.body.matchAll(/\]\((\/(?:insights|projects|frameworks|lab)\/[^)#]+)/g)) {
      assert.ok(paths.has(path), `${item.slug} links to ${path}`);
    }
  }
});

test('My Perspectives groups all writing under exactly three categories', () => {
  const articles = getCollection('insights');
  assert.deepEqual([...new Set(articles.map(item => item.category))].sort(),
    ['AI Economics', 'AI Security', 'AI Transformation']);
  const groups = writingTopics.map(topic => topicArticles(articles, topic.name));
  assert.deepEqual(writingTopics.map(topic => topic.id), ['ai-economics','ai-security','ai-transformation']);
  assert.ok(groups.every(group => group.length > 0));
  assert.deepEqual(groups.flat().map(item => item.slug).sort(), articles.map(item => item.slug).sort());
  for (const group of groups.slice(1)) {
    assert.ok(group.every(item => !item.economicsPart));
    assert.deepEqual(group.map(item => item.seriesPart), group.map((_, index) => index + 1));
  }
  for (const article of articles) {
    assert.doesNotMatch(JSON.stringify(article), /\bAML\b|remediation|anti-money-laundering|reporting transformation/i, article.slug);
  }
});

import { decisions } from '../lib/perspectives.ts';
import { chooseFormat, packets } from '../lib/tool-samples.ts';
import { measurements } from '../lib/format-examples.ts';

test('each perspective has its own decision and a real tool or framework', () => {
  const targets = (['projects','frameworks','lab'] as const).flatMap(getCollection).map(item => `/${item.kind}/${item.slug}`);
  for (const item of getCollection('insights')) {
    const decision = decisions[item.slug];
    assert.ok(decision?.options.length >= 2, item.slug);
    assert.ok(targets.includes(decision.related));
    assert.ok(targets.includes(decision.companion));
    const resources = [decision.related,decision.companion];
    assert.notEqual(decision.related, decision.companion);
    const framework = '/frameworks/routecostcheck';
    if (resources.includes(framework)) assert.ok(resources.every(path => !path.startsWith('/projects/')));
    else assert.equal(resources.filter(path => path.startsWith('/projects/')).length, 1);
    assert.ok(decision.application.trim());
    const video = videos[decision.video];
    assert.ok(video);
    assert.equal(item.body.includes('<Video '), video.article === item.slug);
    assert.equal(item.body.split('<Decision />').length, 2);
    assert.equal(item.body.split('<PracticalLink />').length, 2);
    assert.doesNotMatch(JSON.stringify([item, decision, visuals[item.slug]]), /Indiranagar|cycle shop|print shop|furniture|parcel|warehouse|courier|chairs/i);
  }
  // The routing optimiser is introduced in the article body, beside the test counts.
  const links = new Set(Object.values(decisions).map(d => d.related));
  const walkthrough = '/projects/routepathopt';
  const article = getItem('insights','when-is-a-second-model-worth-it')!;
  assert.ok(article.body.includes('href="' + walkthrough + '"'));
  links.add(walkthrough);
  assert.deepEqual(links, new Set(targets));
});

test('format decisions use the measured unit, threshold, ties and fallback', () => {
  assert.equal(measurements.length, 6);
  for (const sample of measurements) {
    assert.deepEqual([sample.json,sample.toon].map(x=>Buffer.byteLength(x)),sample.bytes);
    assert.equal(JSON.stringify(JSON.parse(sample.json)), sample.json);
  }
  const claim = measurements.find(m => m.slug === 'nested')!;
  assert.equal(chooseFormat(claim.bytes[0], claim.bytes[1], 1), 'TOON');
  assert.equal(chooseFormat(claim.tokens[0], claim.tokens[1], 1), 'JSON');
  assert.equal(chooseFormat(29,23,6),'TOON');
  assert.equal(chooseFormat(29,23,7),'JSON');
  assert.equal(chooseFormat(29,29,1),'JSON');
  assert.equal(chooseFormat(29,null,1),'JSON');
});

test('the memory walkthrough accounts for the serialized packet and empty array', () => {
  for (const packet of packets) {
    assert.ok(packet.used <= packet.budget);
    assert.equal(packet.segments.reduce((n, size) => n + size, 0) || 2, packet.used);
  }
});

test('AI Security has eight ordered decisions including the three existing case studies', () => {
  const group = topicArticles(getCollectionMeta('insights').reverse(), 'AI Security');
  assert.deepEqual(group.map(item => item.seriesPart), [1,2,3,4,5,6,7,8]);
  assert.deepEqual(group.map(item => item.slug), [
    'knowledge-systems-for-ai-workflows', 'architecture-of-trust-in-agentic-ai',
    'ai-context-security', 'derived-intelligence-and-data-entitlements',
    'human-in-the-loop-for-enterprise-ai', 'risk-based-ai-autonomy',
    'explaining-an-alert', 'governance-by-design'
  ]);
  const insurance = topicArticles(group.filter(item => item.tags.includes('Insurance')).reverse(), 'AI Security');
  assert.deepEqual(insurance.map(item => item.seriesPart), [1,3,6]);
  assert.equal(group[4].slug, videos.review.article);
  assert.ok(group.every(item => getItem('insights', item.slug)?.body.includes('**Further reading**')));
  assert.ok(topicArticles(getCollectionMeta('insights'), 'AI Economics')
    .every(item => item.seriesPart === item.economicsPart));
});

test('AI Transformation retains the four case study URLs in the numbered series', () => {
  const articles = getCollectionMeta('insights').reverse();
  const series = topicArticles(articles, 'AI Transformation');
  assert.deepEqual(series.map(item => item.slug), [
    'from-dashboards-to-decision-systems', 'paradox-of-abundant-intelligence',
    'when-two-dashboards-disagree', 'when-is-a-fix-verified',
    'coordination-in-an-agentic-enterprise', 'independent-thinking-in-an-ai-enabled-enterprise',
    'teaching-teams-to-question-ai', 'continuous-ai-transformation', 'workflow-reimagination-using-ai'
  ]);
  assert.equal(series[8].seriesPart, 9);
  assert.equal(series[8].title, 'Workflow Reimagination Using AI');
  const subset = topicArticles(articles.filter(item => item.tags.includes('Leadership')), 'AI Transformation');
  assert.deepEqual(subset.map(item => item.seriesPart), [1,6,7]);
  assert.ok(series.every(item => getItem('insights', item.slug)?.title === item.title));
});

test('routing pages keep the simulator and three video chapters connected', () => {
  const article = getItem('insights', 'when-is-a-second-model-worth-it')!;
  const tool = getItem('frameworks', 'routecostcheck')!;
  assert.equal(article.body.split('<PortfolioLab />').length, 2);
  for (const id of ['calculator', 'simulator']) assert.ok(article.body.includes('id="' + id + '"'));
  assert.ok(tool.body.includes('/insights/' + article.slug + '#calculator'));
  assert.ok(article.body.includes('/frameworks/' + tool.slug + '#design'));
  for (const page of [tool, article]) {
    for (const topic of ['routingEconomics', 'routingPlanner', 'routing'])
      assert.equal(page.body.split('<Video topic="' + topic + '" />').length, 2);
  }
});

test('the architecture comparison leads to the workbench and the request example leads to runnable code', () => {
  const article = getItem('insights', 'when-is-a-second-model-worth-it')!.body;
  const guide = getItem('frameworks', 'routecostcheck')!.body;
  const toolCard = article.match(/<aside id="selective-routing"[^]*?<\/aside>/)?.[0];
  const codeCard = guide.match(/<aside className="github-invite"[^]*?<\/aside>/)?.[0];
  assert.ok(toolCard && codeCard);
  assert.ok(article.indexOf('id="architectureView"') < article.indexOf(toolCard));
  assert.ok(article.indexOf(toolCard) < article.indexOf('id="workflows"'));
  assert.ok(toolCard.includes('href="/frameworks/routecostcheck"'));
  assert.ok(article.includes('href="#selective-routing"'));
  assert.ok(article.includes('/frameworks/routecostcheck#combinations'));
  assert.ok(guide.includes('id="combinations"'));
  assert.ok(guide.indexOf('id="heroView"') < guide.indexOf(codeCard));
  assert.ok(guide.indexOf(codeCard) < guide.indexOf('id="design"'));
  const repo = 'https://github.com/chethanp11/routecostcheck';
  for (const path of ['', '/blob/main/docs/PILOT.md']) {
    assert.ok(codeCard.includes('href="' + repo + path + '"'));
  }
  assert.ok(codeCard.includes('routecostcheck --scenario medium-half-price'));
  assert.ok(guide.includes('from routecostcheck import compare_strategies'));
  assert.ok(guide.includes('python3 -m examples.portfolio.pilot'));
  for (const body of [article,guide,getItem('projects','routepathopt')!.body]) {
    assert.match(body,/RouteCostCheck/);
    assert.match(body,/RoutePathOpt/);
    assert.match(body,/Python package/);
  }
  assert.ok(guide.includes(repo + '/blob/main/docs/INTEGRATION.md'));
  assert.ok(article.includes(repo + '/blob/main/docs/PILOT.md'));
  assert.ok(guide.includes('id="assessmentResult"'));
});
