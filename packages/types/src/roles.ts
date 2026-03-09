import { z } from 'zod';

/**
 * Zod enum for application roles.
 * Matches the Clerk organization membership publicMetadata `role` field.
 */
export const appRoleSchema = z.enum([
    'SUPER_ADMIN',
    'TENANT_ADMIN',
    'ORGANIZER',
    'JUDGE',
    'MENTOR',
    'PARTICIPANT',
]);

/** Inferred TypeScript type for application roles. */
export type AppRole = z.infer<typeof appRoleSchema>;
