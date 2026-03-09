import { z } from 'zod';
import { TRPCError } from '@trpc/server';
import { router, judgeProcedure, organizerProcedure } from '../trpc';
import { db } from '@hackflow/db';

export const judgeRouter = router({
    /**
     * Get all rubrics and their criteria for a hackathon.
     */
    getRubrics: judgeProcedure
        .input(z.object({ hackathonId: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.JudgingQueries.getRubrics(ctx.tenant.id, input.hackathonId);
        }),

    /**
     * Submit a score for a specific criterion on a submission.
     */
    submitScore: judgeProcedure
        .input(
            z.object({
                submissionId: z.string().cuid(),
                criterionId: z.string().cuid(),
                score: z.number().min(0),
                comment: z.string().optional(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            if (!ctx.tenant || !ctx.userId) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.JudgingQueries.submitScore(ctx.tenant.id, {
                ...input,
                judgeUserId: ctx.userId,
            });
        }),

    /**
     * Get scores for a specific submission.
     */
    getSubmissionScores: judgeProcedure
        .input(z.object({ submissionId: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.JudgingQueries.getSubmissionScores(ctx.tenant.id, input.submissionId);
        }),

    /**
     * Get rankings for a hackathon. Restricted to organizers for now.
     */
    getRankings: organizerProcedure
        .input(z.object({ hackathonId: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.JudgingQueries.getHackathonRankings(ctx.tenant.id, input.hackathonId);
        }),
});
