import { z } from 'zod';

/** Schema for creating a new registration. */
export const createRegistrationSchema = z.object({
    hackathonId: z.string().cuid(),
});

/** Schema for updating a registration status (admin action). */
export const updateRegistrationStatusSchema = z.object({
    id: z.string().cuid(),
    status: z.enum(['PENDING', 'APPROVED', 'REJECTED', 'WAITLISTED', 'CANCELLED']),
});

export type CreateRegistrationInput = z.infer<typeof createRegistrationSchema>;
export type UpdateRegistrationStatusInput = z.infer<typeof updateRegistrationStatusSchema>;
