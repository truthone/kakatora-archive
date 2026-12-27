import { NextResponse } from 'next/server';
import { comingSoonHtml } from './lib/comingSoon';

const unavailable = {
  status: 503,
  headers: {
    'Cache-Control': 'no-store',
    'Retry-After': '3600',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
  },
};

// MAINTENANCE_MODE is scoped to the preview/coming-soon branch in Vercel.
// Match every path, including public files, before the archive or its APIs run.
export function middleware(request) {
  if (process.env.VERCEL_ENV !== 'preview' || process.env.MAINTENANCE_MODE !== 'true') {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  if (pathname === '/api' || pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'maintenance' }, unavailable);
  }

  if (
    !['GET', 'HEAD'].includes(request.method) ||
    pathname.startsWith('/_next/') ||
    /\.(?!html?$)[^/]+$/i.test(pathname) ||
    request.headers.get('rsc') === '1'
  ) {
    return new Response(null, unavailable);
  }

  return new Response(request.method === 'HEAD' ? null : comingSoonHtml, {
    ...unavailable,
    headers: { ...unavailable.headers, 'Content-Type': 'text/html; charset=utf-8' },
  });
}
