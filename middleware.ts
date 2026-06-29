import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("access_token")?.value;
  const isAuthPage = req.nextUrl.pathname === "/";
  const isDashboard = req.nextUrl.pathname.startsWith("/dashboard");
  if (!token && isDashboard)
    return NextResponse.redirect(new URL("/", req.url));

  if (token && isAuthPage)
    return NextResponse.redirect(new URL("/dashboard", req.url));

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*"],
};
