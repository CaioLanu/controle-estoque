/**
 * Schemas Entry Point
 *
 * Central export for all Zod schemas
 */

export * from './product.schema';
export * from './auth.schema';

// Re-export zod for custom schemas
export { z } from 'zod';
