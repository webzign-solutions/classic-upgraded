import { NextResponse } from 'next/server';

export function proxy(request) {
  if (process.env.COMING_SOON !== '1') return NextResponse.next();

  return NextResponse.rewrite(new URL('/coming-soon', request.url));
}

export const config = {
  // admin, api, Next.js assets and files such as images stay reachable
  matcher: ['/((?!admin|api|_next|.*\\..*).*)'],
};
