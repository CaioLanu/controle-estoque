import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from './prisma';

export const auth = betterAuth({
  secret: process.env.AUTH_SECRET || 'dev-secret-key-change-in-prod',

  // Base URL configuration
  baseURL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001',

  // Prisma adapter configuration
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },

  user: {
    changeEmail: {
      enabled: false,
    },
    // Configure email verification to use DateTime
    fields: {
      emailVerified: 'emailVerified',
    },
  },

  // Debug mode for development
});

export type Auth = typeof auth;
