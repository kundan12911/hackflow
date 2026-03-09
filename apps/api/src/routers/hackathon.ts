import { z } from 'zod';
import { TRPCError } from '@trpc/server';
import { router, protectedProcedure, organizerProcedure } from '../trpc';
import { createHackathonSchema, listHackathonsSchema } from '@hackflow/types';

/**
 * Hackathon router — CRUD operations for hackathon management.
 */
export const hackathonRouter = router({
    /**
     * List hackathons for the current tenant with optional status filter and cursor pagination.
     */
    list: protectedProcedure.input(listHackathonsSchema).query(async ({ ctx, input }) => {
        if (!ctx.tenant) {
            throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Tenant not found context' });
        }

        const hackathons = await ctx.prisma.hackathon.findMany({
            where: {
                tenantId: ctx.tenant.id,
                ...(input.status ? { status: input.status } : {}),
            },
            take: input.limit + 1,
            ...(input.cursor ? { cursor: { id: input.cursor }, skip: 1 } : {}),
            orderBy: { createdAt: 'desc' },
        });

        let nextCursor: string | undefined;
        if (hackathons.length > input.limit) {
            const nextItem = hackathons.pop();
            nextCursor = nextItem?.id;
        }

        return { hackathons, nextCursor };
    }),

    /**
     * Get a single hackathon by ID.
     */
    byId: protectedProcedure
        .input(z.object({ id: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant) {
                throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Tenant not found context' });
            }

            const hackathon = await ctx.prisma.hackathon.findFirst({
                where: { id: input.id, tenantId: ctx.tenant.id },
                include: { tracks: true },
            });

            return hackathon;
        }),

    /**
     * Create a new hackathon (organizer only).
     */
    create: organizerProcedure.input(createHackathonSchema).mutation(async ({ ctx, input }) => {
        if (!ctx.tenant) {
            throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Tenant not found context' });
        }

        const hackathon = await ctx.prisma.hackathon.create({
            data: {
                ...input,
                tenantId: ctx.tenant.id,
            },
        });

        return hackathon;
    }),
});
