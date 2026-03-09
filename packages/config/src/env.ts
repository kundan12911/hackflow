import * as dotenv from 'dotenv';
import path from 'path';

// Load .env relative to the workspace root
dotenv.config({ path: path.join(__dirname, '../../../.env') });

import { createEnv } from '@t3-oss/env-core';
import { z } from 'zod';

/**
 * Validated environment variables for the entire HackFlow application.
 * Uses t3-env for runtime validation with Zod schemas.
 */
export const env = createEnv({
    server: {
        /** PostgreSQL or SQLite connection string */
        DATABASE_URL: z.string().min(1),
        /** Direct PostgreSQL connection string (optional for SQLite) */
        DIRECT_URL: z.string().min(1).optional(),
        /** Clerk secret key for server-side auth */
        CLERK_SECRET_KEY: z.string().min(1),
        /** Clerk publishable key */
        CLERK_PUBLISHABLE_KEY: z.string().min(1),
        /** Supabase project URL (Optional for demo) */
        SUPABASE_URL: z.string().min(1).optional(),
        /** Supabase anon/public key (Optional for demo) */
        SUPABASE_ANON_KEY: z.string().min(1).optional(),
        /** Resend API key for transactional email */
        RESEND_API_KEY: z.string().min(1),
        /** Base domain for subdomain routing (e.g., hackflow.dev) */
        APP_DOMAIN: z.string().min(1),
        /** Port for the standalone tRPC API server */
        API_PORT: z.coerce.number().int().positive().default(4000),
        /** Node environment */
        NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    },
    runtimeEnv: process.env,
    emptyStringAsUndefined: true,
});
