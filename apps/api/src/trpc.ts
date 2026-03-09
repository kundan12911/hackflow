import { initTRPC, TRPCError } from '@trpc/server';
import superjson from 'superjson';
import type { Context } from './context';
import { hasRole } from './lib/clerk';
import { ORGANIZER_ROLES, JUDGE_ROLES } from '@hackflow/config';

/**
 * tRPC initialization with superjson transformer for proper
 * Date / BigInt / Map serialization across the wire.
 */
const t = initTRPC.context<Context>().create({
    transformer: superjson,
    errorFormatter({ shape }) {
        return shape;
    },
});

/** Create a tRPC router. */
export const router = t.router;

/** Create a server-side caller for testing. */
export const createCallerFactory = t.createCallerFactory;

/**
 * Middleware that merges the router context.
 * Available as a base for all procedure types.
 */
export const middleware = t.middleware;

// ─── Procedure Factories ─────────────────────────────────────────────

/**
 * Public procedure — no authentication required.
 * Use for health checks, public listing endpoints, etc.
 */
export const publicProcedure = t.procedure;

/**
 * Middleware that enforces a valid Clerk session.
 * Throws UNAUTHORIZED if no userId is found in context.
 */
const enforceAuth = t.middleware(({ ctx, next }) => {
    if (!ctx.userId) {
        throw new TRPCError({
            code: 'UNAUTHORIZED',
            message: 'You must be signed in to access this resource.',
        });
    }

    return next({
        ctx: {
            ...ctx,
            userId: ctx.userId,
        },
    });
});

/**
 * Middleware that enforces tenant resolution.
 * Throws FORBIDDEN if no tenant is resolved in context.
 */
const enforceTenant = t.middleware(({ ctx, next }) => {
    if (!ctx.tenant) {
        throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'No tenant found for the current organization.',
        });
    }

    return next({
        ctx: {
            ...ctx,
            tenant: ctx.tenant,
        },
    });
});

/**
 * Protected procedure — requires a valid Clerk session and resolved tenant.
 * Use for any authenticated endpoint.
 */
export const protectedProcedure = t.procedure.use(enforceAuth).use(enforceTenant);

/**
 * Organizer procedure — requires ORGANIZER, TENANT_ADMIN, or SUPER_ADMIN role.
 * Use for hackathon management, team oversight, email campaigns, etc.
 */
export const organizerProcedure = protectedProcedure.use(
    t.middleware(({ ctx, next }) => {
        if (!hasRole(ctx.role, ORGANIZER_ROLES)) {
            throw new TRPCError({
                code: 'FORBIDDEN',
                message: 'You need organizer privileges to access this resource.',
            });
        }
        return next({ ctx });
    }),
);

/**
 * Judge procedure — requires JUDGE, ORGANIZER, TENANT_ADMIN, or SUPER_ADMIN role.
 * Use for scoring submissions, viewing rubrics, etc.
 */
export const judgeProcedure = protectedProcedure.use(
    t.middleware(({ ctx, next }) => {
        if (!hasRole(ctx.role, JUDGE_ROLES)) {
            throw new TRPCError({
                code: 'FORBIDDEN',
                message: 'You need judge privileges to access this resource.',
            });
        }
        return next({ ctx });
    }),
);
