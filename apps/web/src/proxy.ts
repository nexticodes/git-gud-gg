import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Next.js 16 "proxy" convention (formerly "middleware"). Runs the edge-safe
// auth config; the `authorized` callback gates protected routes and redirects
// unauthenticated users to the sign-in page.
const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  // Run on all app routes except static assets and the auth API.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images).*)"],
};
