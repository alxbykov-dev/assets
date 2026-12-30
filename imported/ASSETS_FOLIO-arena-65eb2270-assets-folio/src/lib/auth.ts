import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

/**
 * Конфигурация NextAuth.js
 *
 * Используется CredentialsProvider — вход по email + паролю.
 * Логин/пароль берутся из env-переменных:
 *   ADMIN_EMAIL / ADMIN_PASSWORD — задаются только через env (см. .env.example)
 *
 * В проде обязательно задать:
 *   NEXTAUTH_SECRET — случайная строка (openssl rand -base64 32)
 *   NEXTAUTH_URL — https://assets.alxbykov.ru
 *   ADMIN_EMAIL — ваш email
 *   ADMIN_PASSWORD — надёжный пароль
 */

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Пароль", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Простая проверка — захардкоженный admin
        if (
          credentials.email === ADMIN_EMAIL &&
          credentials.password === ADMIN_PASSWORD
        ) {
          return {
            id: "1",
            email: credentials.email,
            name: "Admin",
          } as {
            id: string;
            email: string;
            name?: string | null;
          };
        }

        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 дней
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET ?? "", // задаётся только через env, без fallback-секретов
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.email = user.email;
        token.name = user.name ?? "Admin";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.email = token.email as string;
        session.user.name = token.name as string;
      }
      return session;
    },
  },
};
