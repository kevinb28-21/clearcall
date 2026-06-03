import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe NextAuth configuration.
 *
 * This file MUST NOT import Prisma, bcrypt, or any Node-only module, because it
 * is loaded by `middleware.ts`, which runs on the Edge runtime. The Credentials
 * `authorize` callback (which needs Prisma + bcrypt) lives in `lib/auth.ts` and
 * is only evaluated inside the Node.js route handler, never on the Edge.
 */
export const authConfig = {
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  // Provider list is overridden with the real Credentials provider in lib/auth.ts.
  providers: [],
  callbacks: {
    // Used by middleware to gate protected routes without touching the DB.
    authorized: ({ auth }) => Boolean(auth?.user),
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id as string;
        token.plan = (user as { plan?: string }).plan ?? "free";
      }
      return token;
    },
    session: async ({ session, token }) => {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.plan = (token.plan as string) ?? "free";
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
