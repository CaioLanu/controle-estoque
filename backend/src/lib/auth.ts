import { betterAuth } from 'better-auth';
import { prisma } from './prisma';

export const auth = betterAuth({
  secret: process.env.AUTH_SECRET || 'dev-secret-key-change-in-prod',
  database: {
    provider: 'postgresql',
    prismaClient: prisma,
  },
  emailAndPassword: {
    enabled: true,
  },
});
