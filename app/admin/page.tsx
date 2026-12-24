import { Traffic } from './traffic';
import { Suspense } from 'react';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { cookieName, signedIn } from '@/lib/admin-auth';
import { readOwner, workshopOverview } from '@/lib/admin-store';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false, noarchive: true }
};

const time = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit'
});

function Login({ setup, error }: { setup: boolean; error?: string }) {
  const message = error === 'wait' ? 'Please wait a minute before trying again.'
    : error === 'unavailable' ? 'Could not update your session. Please try again.'
    : error === 'mismatch' ? 'The passwords did not match. Enter the same password twice.'
    : error === 'length' ? 'Use a password between 15 and 128 characters.'
    : error ? (setup ? 'Check the setup code and try again.' : 'Check your password and try again.') : '';
  const field = 'mt-2 block w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-base font-normal';
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-ink-200 bg-ink-50 p-6 sm:p-9">
      <p className="kicker">Admin</p>
      <h1 className="mb-3 mt-4 text-3xl font-extrabold tracking-tight">{setup ? 'Set your password' : 'Sign in'}</h1>
      <p className="text-ink-700">{setup ? 'Enter your one-time setup code and choose a password with at least 15 characters.' : 'Use your password to view site traffic and workshop submissions.'}</p>
      <form action="/admin/access" method="post" className="mt-6 space-y-5 text-sm font-bold">
        {setup && <label className="block">Setup code
          <input className={field} name="invite" type="password" autoComplete="one-time-code" maxLength={100} required />
        </label>}
        <label className="block">{setup ? 'New password' : 'Password'}
          <input className={field} name="password" type="password" autoComplete={setup ? 'new-password' : 'current-password'} minLength={15} maxLength={128} required />
        </label>
        {setup && <label className="block">Confirm password
          <input className={field} name="confirm" type="password" autoComplete="new-password" minLength={15} maxLength={128} required />
        </label>}
        {message && <p role="alert" className="text-red-800">{message}</p>}
        <button className="action primary w-full justify-center" type="submit">{setup ? 'Set password and sign in' : 'Sign in'}</button>
      </form>
    </div>
  );
}

async function Submissions({ requested }: { requested: number }) {
  const data = await workshopOverview(requested).catch(() => null);
  if (!data) return <p role="alert">Couldn’t load workshop submissions. Please refresh to try again.</p>;
  const { total, recent, rows, page, pages } = data;
  return <>
    <h2 className="mb-4 text-2xl">Free 3-day workshop</h2>
    <dl className="mb-8 grid grid-cols-2 gap-3 sm:gap-5">
      {[['Total submissions', total], ['Last 7 days', recent]].map(([label, count]) => (
        <div key={label} className="rounded-2xl border border-ink-200 bg-ink-50 p-4 sm:p-6">
          <dt className="text-sm font-semibold text-ink-700">{label}</dt>
          <dd className="mt-1 text-3xl font-extrabold text-brand-blue">{count}</dd>
        </div>
      ))}
    </dl>
    <h3>Workshop interest</h3>
    <p className="mb-5 mt-2 text-sm text-ink-700">{total ? 'Newest first · All times in IST · Open a name for details.' : 'No submissions yet.'}</p>
    {rows.map(row => (
      <details key={row.id} className="border-t border-ink-200 py-2">
        <summary className="cursor-pointer py-3 font-bold">{row.name}
          <span className="ml-2 inline-block text-sm font-normal text-ink-600">{time.format(row.received)}</span>
        </summary>
        <dl className="grid gap-4 rounded-xl bg-ink-50 p-5 sm:grid-cols-2">
          {[['Parent or guardian email', row.email], ['Coding experience', row.currentLevel],
            ['What they want to build', row.interests], ['Message', row.message]].map(([label, value]) => value && (
            <div key={label}><dt className="text-sm font-bold text-ink-700">{label}</dt><dd className="whitespace-pre-wrap">{value}</dd></div>
          ))}
        </dl>
      </details>
    ))}
    {pages > 1 && <nav aria-label="Submissions" className="mt-6 flex items-center justify-between gap-3">
      {page > 1 && <a className="more" href={`/admin?page=${page - 1}`}>← Newer</a>}
      <span>{page} of {pages}</span>
      {page < pages && <a className="more" href={`/admin?page=${page + 1}`}>Older →</a>}
    </nav>}
  </>;
}

export default async function Admin({ searchParams }: { searchParams: Promise<{ error?: string; page?: string; days?: string }> }) {
  const query = await searchParams;
  const account = await readOwner().catch(() => null);
  if (!account) return <div className="wrap band"><h1 className="text-2xl font-bold">Admin unavailable</h1><p>Couldn’t connect to private storage. Please try again later.</p></div>;
  const token = (await cookies()).get(cookieName)?.value;
  if (!signedIn(account.owner, token)) {
    return <section className="wrap band"><Login setup={!account.owner} error={query.error} /></section>;
  }
  return (
    <section className="wrap band">
      <div className="mx-auto max-w-3xl">
        <div className="heading">
          <div><p className="kicker">Admin</p><h1 className="mt-3 text-3xl font-extrabold">Site overview</h1></div>
          <form action="/admin/access" method="post">
            <button type="submit" className="more" name="action" value="logout">Sign out</button>
          </form>
        </div>
        <Suspense fallback={<p className="mb-8">Loading website traffic…</p>}>
          <Traffic days={query.days === '1' ? 1 : query.days === '30' ? 30 : 7} />
        </Suspense>
        <section id="registrations">
          <Submissions requested={Number(query.page)} />
        </section>
      </div>
    </section>
  );
}
