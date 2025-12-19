import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";


export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnCart = nextUrl.pathname.startsWith("/cart");
      if (isOnCart) {
        if (isLoggedIn) return true;
        return Response.redirect(new URL("/login", nextUrl));
      } else if (isLoggedIn) {
        return true
      }
      return true;
    },
  },

  providers: [Credentials({})],
} satisfies NextAuthConfig;
