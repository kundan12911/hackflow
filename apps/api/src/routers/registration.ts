import { z } from 'zod';
import { TRPCError } from '@trpc/server';
import { router, protectedProcedure, organizerProcedure } from '../trpc';
import { db } from '@hackflow/db';

export const registrationRouter = router({
    mine: protectedProcedure
        .input(z.object({ hackathonId: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant || !ctx.userId) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.RegistrationQueries.getRegistration(ctx.tenant.id, input.hackathonId, ctx.userId);
        }),

    list: organizerProcedure
        .input(z.object({ hackathonId: z.string().cuid() }))
        .query(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.RegistrationQueries.getRegistrationsByHackathon(ctx.tenant.id, input.hackathonId);
        }),

    register: protectedProcedure
        .input(z.object({ hackathonId: z.string().cuid() }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.tenant || !ctx.userId) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.RegistrationQueries.registerParticipant(ctx.tenant.id, input.hackathonId, ctx.userId);
        }),

    updateStatus: organizerProcedure
        .input(
            z.object({
                registrationId: z.string().cuid(),
                status: z.enum(['PENDING', 'APPROVED', 'REJECTED']),
            })
        )
        .mutation(async ({ ctx, input }) => {
            if (!ctx.tenant) throw new TRPCError({ code: 'UNAUTHORIZED' });
            return db.RegistrationQueries.updateRegistrationStatus(ctx.tenant.id, input.registrationId, input.status);
        }),
});
