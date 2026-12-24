import { NextRequest, NextResponse } from 'next/server';
import { authenticate, cookieName, endSession, sessionSeconds, signedIn } from '@/lib/admin-auth';
import { readOwner, writeOwner } from '@/lib/admin-store';
import { siteConfig } from '@/lib/site';

export async function POST(request: NextRequest) {
  const origin = new URL(siteConfig.url).origin;
  if (request.headers.get('origin') !== origin || request.headers.get('host') !== new URL(origin).host ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/x-www-form-urlencoded') {
    return new NextResponse(null, { status: 403 });
  }
  const length = Number(request.headers.get('content-length'));
  if (!length || length > 4096) return new NextResponse(null, { status: 413 });
  function redirect(error = '', token?: string) {
    const url = new URL('/admin', origin);
    if (error) url.searchParams.set('error', error);
    const response = NextResponse.redirect(url, 303);
    if (token !== undefined) response.cookies.set(cookieName, token, {
      path: '/', secure: true, httpOnly: true, sameSite: 'strict', maxAge: token ? sessionSeconds : 0
    });
    return response;
  }

  const form = await request.formData();
  const logout = form.get('action') === 'logout';
  try {
    const { owner, etag } = await readOwner();
    if (logout) {
      if (owner && signedIn(owner, request.cookies.get(cookieName)?.value)) await writeOwner(endSession(owner), etag);
      return redirect('', '');
    }
    const password = String(form.get('password') ?? '');
    if (!owner && password !== form.get('confirm')) return redirect('mismatch');
    const result = await authenticate(owner, password, String(form.get('invite') ?? ''));
    if ('updated' in result && result.updated) await writeOwner(result.updated, etag);
    return result.status === 'ok' ? redirect('', result.token) : redirect(result.status);
  } catch {
    return redirect('unavailable', logout ? '' : undefined);
  }
}
