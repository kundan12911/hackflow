import { z } from 'zod';

/** Schema for creating a submission. */
export const createSubmissionSchema = z.object({
    hackathonId: z.string().cuid(),
    teamId: z.string().cuid(),
    trackId: z.string().cuid().optional(),
    title: z.string().min(3).max(200),
    description: z.string().max(10000),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    videoUrl: z.string().url().optional(),
});

/** Schema for updating a submission. */
export const updateSubmissionSchema = createSubmissionSchema.partial().extend({
    id: z.string().cuid(),
});

export type CreateSubmissionInput = z.infer<typeof createSubmissionSchema>;
export type UpdateSubmissionInput = z.infer<typeof updateSubmissionSchema>;
