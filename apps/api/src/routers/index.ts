import { router, publicProcedure } from '../trpc';
import { hackathonRouter } from './hackathon';

import { teamRouter } from './team';
import { registrationRouter } from './registration';
import { submissionRouter } from './submission';
import { judgeRouter } from './judge';

/**
 * Root application router that merges all sub-routers.
 * This is the single entry point for all tRPC procedures.
 */
export const appRouter = router({
    /** Health check endpoint — public, no auth required. */
    health: publicProcedure.query(() => {
        return { status: 'ok', timestamp: new Date().toISOString() };
    }),

    /** Hackathon management routes. */
    hackathon: hackathonRouter,
    team: teamRouter,
    registration: registrationRouter,
    submission: submissionRouter,
    judge: judgeRouter,
});

/** Type-safe router type for client-side inference. */
export type AppRouter = typeof appRouter;
