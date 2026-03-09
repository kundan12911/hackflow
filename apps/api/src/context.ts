import type { CreateHTTPContextOptions } from '@trpc/server/adapters/standalone';
import { verifyToken } from '@clerk/backend';
import { prisma } from '@hackflow/db';
import { resolveUserRole } from './lib/clerk';
import type { AppRole } from '@hackflow/types';

/**
 * Context available to every tRPC procedure.
 * Contains the resolved tenant, user identity, and role from Clerk JWT.
 */
export interface Context {
    /** The Clerk user ID, if authenticated. */
    userId: string | null;
    /** The Clerk organization ID, if present. */
    orgId: string | null;
    /** The resolved tenant record from the database. */
    tenant: { id: string; slug: string; plan: string } | null;
    /** The user's role within the current organization. */
    role: AppRole | null;
    /** Prisma client instance. */
    prisma: typeof prisma;
}

/**
 * Creates the tRPC context for each incoming request.
 * Extracts and verifies the Clerk JWT from the Authorization header,
 * resolves the tenant from the organization ID, and determines the user's role.
 *
 * @param opts - The HTTP context options provided by the tRPC standalone adapter.
 * @returns The fully resolved context object.
 */
export async function createContext(opts: CreateHTTPContextOptions): Promise<Context> {
    const authHeader = opts.req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
        return { userId: null, orgId: null, tenant: null, role: null, prisma };
    }

    const token = authHeader.slice(7);

    try {
        const sessionClaims = await verifyToken(token, {
            secretKey: process.env['CLERK_SECRET_KEY'] ?? '',
        });

        const userId = sessionClaims.sub;
        const orgId = (sessionClaims as Record<string, unknown>)['org_id'] as string | undefined;

        let tenant: Context['tenant'] = null;
        let role: AppRole | null = null;

        if (orgId) {
            const tenantRecord = await prisma.tenant.findUnique({
                where: { clerkOrgId: orgId },
                select: { id: true, slug: true, plan: true },
            });

            if (tenantRecord) {
                tenant = tenantRecord;
            }

            role = await resolveUserRole(userId, orgId);
        }

        return { userId, orgId: orgId ?? null, tenant, role, prisma };
    } catch {
        return { userId: null, orgId: null, tenant: null, role: null, prisma };
    }
}
