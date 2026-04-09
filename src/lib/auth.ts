import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

/**
 * JWT + Credentials: do NOT use PrismaAdapter — the adapter is only for
 * database-backed sessions. OAuth/email providers + DB sessions need the adapter.
 */
const authSecret =
  process.env.NEXTAUTH_SECRET ||
  process.env.AUTH_SECRET;

export const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV !== "production",
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "pharmacist@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        try {
          if (!credentials?.email || !credentials?.password) {
            console.log("[auth] authorize: missing credentials");
            return null;
          }

          const email = credentials.email.trim().toLowerCase();
          console.log("[auth] authorize: lookup by email", { email });

          const user = await prisma.user.findUnique({
            where: { email },
          });

          console.log("[auth] authorize: user found?", {
            found: Boolean(user),
            hasPassword: Boolean(user?.password),
            userId: user?.id ?? null,
          });

          if (!user?.password) {
            return null;
          }

          // Support both bcrypt-hashed passwords and legacy/plain-text passwords.
          const stored = user.password;
          const looksBcrypt =
            stored.startsWith("$2a$") || stored.startsWith("$2b$") || stored.startsWith("$2y$");

          const isValid = looksBcrypt
            ? await bcrypt.compare(credentials.password, stored)
            : credentials.password === stored;

          console.log("[auth] authorize: password valid?", { isValid, looksBcrypt });

          if (!isValid) {
            return null;
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            pharmacyId: user.pharmacyId,
          };
        } catch (err) {
          console.error("[auth] authorize: error", err);
          return null;
        }
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
        token.pharmacyId = (user as any).pharmacyId;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
        (session.user as any).pharmacyId = token.pharmacyId;
      }
      return session;
    }
  },
  secret:
    authSecret || "locatemed-dev-only-change-in-production",
  pages: {
    signIn: '/login',
  }
};
