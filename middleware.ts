import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

// Initialize NextAuth with the Edge-safe config only (no Prisma/bcrypt imports),
// so this middleware can run on the Edge runtime without bundling Node modules.
const { auth } = NextAuth(authConfig);

export default auth((req) => {
  if (!req.auth) {
    const loginUrl = new URL("/login", req.nextUrl);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/decisions/:path*",
    "/settings/:path*",
    "/insights/:path*",
    "/help/:path*",
    "/onboarding/:path*",
  ],
};
