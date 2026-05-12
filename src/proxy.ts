import { NextResponse, type NextRequest } from "next/server";

/**
 * If a /r/<slug> request arrives with ?t=<token> matching MANYCHAT_TOKEN,
 * set the unlock cookie and redirect to the clean URL.
 * This is how IG DM links from ManyChat auto-unlock the site for visitors.
 */
export function proxy(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/r/")) {
    return NextResponse.next();
  }

  const t = request.nextUrl.searchParams.get("t");
  const expected = process.env.MANYCHAT_TOKEN;
  if (!t || !expected) return NextResponse.next();

  // constant-time compare
  if (t.length !== expected.length) return NextResponse.next();
  let diff = 0;
  for (let i = 0; i < t.length; i++) {
    diff |= t.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  if (diff !== 0) return NextResponse.next();

  const cleaned = new URL(request.nextUrl);
  cleaned.searchParams.delete("t");
  const res = NextResponse.redirect(cleaned);
  res.cookies.set({
    name: "ah_unlocked",
    value: "1",
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return res;
}

export const config = {
  matcher: ["/r/:path*"],
};
