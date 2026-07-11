import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

// Edge-safe auth config: no database adapter here, so it can run in middleware.
// Google reads AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET from the environment.
export const authConfig = {
  providers: [Google],
  pages: { signIn: "/" },
  session: { strategy: "jwt" },
  callbacks: {
    // Route protection, evaluated in middleware. Everything under /matches and
    // /users requires a logged-in user; everything else is public.
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const { pathname } = request.nextUrl;
      const isProtected =
        pathname.startsWith("/matches") || pathname.startsWith("/users");
      return isProtected ? isLoggedIn : true;
    },
    // Surface the user id on the session so the data layer can scope by owner.
    session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
