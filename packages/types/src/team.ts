import { z } from 'zod';

/** Schema for creating a new team. */
export const createTeamSchema = z.object({
    name: z.string().min(2).max(100),
    hackathonId: z.string().cuid(),
});

/** Schema for adding a member to a team. */
export const addTeamMemberSchema = z.object({
    teamId: z.string().cuid(),
    userId: z.string().min(1),
    role: z.enum(['LEADER', 'MEMBER']).default('MEMBER'),
});

/** Schema for removing a team member. */
export const removeTeamMemberSchema = z.object({
    teamId: z.string().cuid(),
    userId: z.string().min(1),
});

export type CreateTeamInput = z.infer<typeof createTeamSchema>;
export type AddTeamMemberInput = z.infer<typeof addTeamMemberSchema>;
export type RemoveTeamMemberInput = z.infer<typeof removeTeamMemberSchema>;
