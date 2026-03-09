import { z } from 'zod';
import { TRPCError } from '@trpc/server';
import { router, protectedProcedure } from '../trpc';
import { db } from '@hackflow/db';

export const teamRouter = router({
    list: protectedProcedure
        .input(z.object({ hackathonId: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.TeamQueries.getTeamsByHackathon(ctx.tenant.id, input.hackathonId);
        }),

    byId: protectedProcedure
        .input(z.object({ id: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.TeamQueries.getTeamById(ctx.tenant.id, input.id);
        }),

    create: protectedProcedure
        .input(
            z.object({
                hackathonId: z.string().cuid(),
                name: z.string().min(2),
            })
        )
        .mutation(async ({ ctx, input }) => {
            if (!ctx.tenant || !ctx.userId) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.TeamQueries.createTeam(
                ctx.tenant.id,
                input.hackathonId,
                input.name,
                ctx.userId
            );
        }),
});
