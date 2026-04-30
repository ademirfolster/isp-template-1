import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isAdminRoute = nextUrl.pathname.startsWith("/admin");

      if (isAdminRoute) {
        if (isLoggedIn) return true;
        return false; // Redireciona para login
      }
      return true;
    },
  },
  providers: [], // Fica vazio aqui, preenchemos no auth.ts
} satisfies NextAuthConfig;
