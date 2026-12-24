import { publicPages } from '@/lib/public-pages';
import { trafficReport, type Row, type WindowDays } from '@/lib/traffic';

const number = new Intl.NumberFormat('en-IN');
const names = new Intl.DisplayNames(['en'], { type: 'region' });
const country = (code: string) => /^[A-Z]{2}$/.test(code) ? names.of(code) || code : code;
const source = (host: string) => {
  const key = host.toLowerCase().replace(/^www\./, '');
  if (key === 't.co' || key === 'x.com' || key === 'twitter.com') return 'X';
  if (key === 'lnkd.in' || key === 'linkedin.com' || key.endsWith('.linkedin.com')) return 'LinkedIn';
  if (key === 'github.com') return 'GitHub';
  return key === 'direct or unknown' ? 'Direct or unknown' : key;
};

function Ranking({ title, data }: { title: string; data: Pick<Row, 'label' | 'pageviews'>[] | null }) {
  return <div className="min-w-0 rounded-2xl border border-ink-200 p-4 sm:p-5">
    <div className="mb-3 flex items-baseline justify-between gap-2">
      <h3 className="text-base font-bold">{title}</h3>
      <span className="text-xs text-ink-600">Views</span>
    </div>
    {!data ? <p>Data unavailable</p> : !data.length ? <p className="text-sm">No views recorded yet.</p> :
      <ol className="space-y-3">
        {data.slice(0, 5).map(({label, pageviews}) => (
          <li key={label} className="text-sm">
            <div className="flex justify-between gap-2"><span>{label}</span><b>{number.format(pageviews)}</b></div>
            <div className="mt-1.5 h-1.5 rounded-full bg-ink-100" aria-hidden="true">
              <div className="h-full rounded-full bg-brand-blue" style={{width: (100 * pageviews / (data[0].pageviews || 1)) + '%'}} />
            </div>
          </li>
        ))}
      </ol>}
  </div>;
}

function ranked(data: PromiseSettledResult<Row[]>, name: (key: string) => string | undefined) {
  if (data.status === 'rejected') return null;
  const views = new Map<string, number>();
  for (const row of data.value) {
    const label = name(row.label);
    if (label) views.set(label, (views.get(label) || 0) + row.pageviews);
  }
  return Array.from(views, ([label,pageviews]) => ({label, pageviews})).sort((a,b) => b.pageviews - a.pageviews);
}

export async function Traffic({ days }: { days: WindowDays }) {
  const { total, pages, sources, countries } = await trafficReport(days);
  const titles = publicPages();
  return <section aria-labelledby="traffic" className="mb-10 border-b border-ink-200 pb-9">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 id="traffic" className="text-2xl">Website traffic</h2>
      <nav aria-label="Traffic period" className="flex gap-1 rounded-xl bg-ink-100 p-1 text-sm font-bold">
        {([1,7,30] as const).map(n =>
          <a key={n} href={`/admin?days=${n}#traffic`} aria-current={n === days ? 'page' : undefined}
            className={`rounded-lg px-3 py-3 ${days === n ? 'bg-brand-blue text-white' : 'hover:bg-white'}`}>
            {n === 1 ? 'Today' : n + ' days'}
          </a>)}
      </nav>
    </div>
    {total.status === 'fulfilled' ? <>
      <dl className="grid grid-cols-2 gap-3 sm:gap-5">
        {([['Unique visitors',total.value.visitors],['Page views',total.value.pageviews]] as const).map(([label, value]) =>
          <div key={label} className="rounded-2xl bg-brand-navy p-4 text-white sm:p-6">
            <dt className="text-sm font-semibold">{label}</dt>
            <dd className="mt-1 text-3xl font-extrabold">{number.format(value)}</dd>
          </div>)}
      </dl>
      <p className="my-4 text-sm text-ink-700">The period includes today (IST). Vercel resets visitor IDs daily, so someone returning on a different day can count again.</p>
      <div className="grid gap-4">
        <Ranking title="Articles and projects" data={ranked(pages, path => path.split('/').length === 3 ? titles.get(path) : undefined)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Ranking title="Traffic sources" data={ranked(sources, source)} />
          <Ranking title="Countries" data={ranked(countries, country)} />
        </div>
      </div>
    </> : <p role="status">Traffic data is unavailable. Check the project’s analytics connection and token expiry.</p>}
    <a className="more mt-2 text-sm" href="https://vercel.com/chethanp11s-projects/chethan-space/analytics">Open Vercel Analytics ↗</a>
  </section>;
}
