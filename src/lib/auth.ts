/**
 * NextAuth.js v5 configuration with Google OAuth
 * SPEC: SPEC-TOOLS-001 Phase 3.1
 */
import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import { DrizzleAdapter } from '@auth/drizzle-adapter'
import { db } from '@/lib/db'

// Check if we're in test environment
const isTestEnv = process.env.NODE_ENV === 'test' || process.env.VITEST === 'true'

export const { handlers, signIn, signOut, auth } = NextAuth({
  // Only use adapter in non-test environment
  ...(isTestEnv ? {} : { adapter: DrizzleAdapter(db) }),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  session: {
    strategy: 'jwt', // JWT strategy for serverless
  },
  pages: {
    signIn: '/auth/signin',
  },
  callbacks: {
    async session({ session, token }) {
      // Add user ID to session
      if (session.user) {
        session.user.id = token.sub!
      }
      return session
    },
    async jwt({ token, user }) {
      // Add user info to JWT token
      if (user) {
        token.sub = user.id
      }
      return token
    },
  },
})
