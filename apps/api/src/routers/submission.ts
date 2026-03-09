import { z } from 'zod';
import { TRPCError } from '@trpc/server';
import { router, protectedProcedure } from '../trpc';
import { db } from '@hackflow/db';

export const submissionRouter = router({
    list: protectedProcedure
        .input(z.object({ hackathonId: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.SubmissionQueries.getSubmissionsByHackathon(ctx.tenant.id, input.hackathonId);
        }),

    byId: protectedProcedure
        .input(z.object({ id: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.SubmissionQueries.getSubmissionById(ctx.tenant.id, input.id);
        }),

    create: protectedProcedure
        .input(
            z.object({
                hackathonId: z.string().cuid(),
                teamId: z.string().cuid(),
                trackId: z.string().cuid().optional(),
                title: z.string().min(3),
                description: z.string().optional(),
                repoUrl: z.string().url().optional(),
                demoUrl: z.string().url().optional(),
                videoUrl: z.string().url().optional(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.SubmissionQueries.createSubmission(
                ctx.tenant.id,
                input.hackathonId,
                input.teamId,
                input
            );
        }),
});
