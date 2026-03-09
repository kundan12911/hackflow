import { z } from 'zod';

/** Schema for creating a new hackathon. */
export const createHackathonSchema = z.object({
    title: z.string().min(3).max(200),
    description: z.string().max(5000).optional(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    registrationDeadline: z.coerce.date().optional(),
    maxParticipants: z.number().int().positive().optional(),
    bannerUrl: z.string().url().optional(),
    status: z
        .enum(['DRAFT', 'PUBLISHED', 'REGISTRATION_OPEN', 'IN_PROGRESS', 'JUDGING', 'COMPLETED', 'ARCHIVED'])
        .default('DRAFT'),
});

/** Schema for updating an existing hackathon. */
export const updateHackathonSchema = createHackathonSchema.partial().extend({
    id: z.string().cuid(),
});

/** Schema for listing hackathons with optional filters. */
export const listHackathonsSchema = z.object({
    status: z
        .enum(['DRAFT', 'PUBLISHED', 'REGISTRATION_OPEN', 'IN_PROGRESS', 'JUDGING', 'COMPLETED', 'ARCHIVED'])
        .optional(),
    cursor: z.string().cuid().optional(),
    limit: z.number().int().min(1).max(100).default(20),
});

export type CreateHackathonInput = z.infer<typeof createHackathonSchema>;
export type UpdateHackathonInput = z.infer<typeof updateHackathonSchema>;
export type ListHackathonsInput = z.infer<typeof listHackathonsSchema>;
