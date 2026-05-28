/**
 * Database module exports
 *
 * Import fixtures and utilities from this entry point.
 */

export { fixtures } from './fixtures';

// Re-export Prisma types
export type { User, Produto, Role } from '@prisma/client';
