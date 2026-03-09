import { z } from 'zod';

/** Schema for creating a rubric. */
export const createRubricSchema = z.object({
    hackathonId: z.string().cuid(),
    name: z.string().min(2).max(200),
});

/** Schema for creating a rubric criterion. */
export const createRubricCriterionSchema = z.object({
    rubricId: z.string().cuid(),
    label: z.string().min(2).max(200),
    description: z.string().max(1000).optional(),
    maxScore: z.number().int().min(1).max(100),
    weight: z.number().min(0).max(1).default(1),
});

/** Schema for submitting a judge score. */
export const createJudgeScoreSchema = z.object({
    submissionId: z.string().cuid(),
    criterionId: z.string().cuid(),
    score: z.number().int().min(0),
    comment: z.string().max(2000).optional(),
});

export type CreateRubricInput = z.infer<typeof createRubricSchema>;
export type CreateRubricCriterionInput = z.infer<typeof createRubricCriterionSchema>;
export type CreateJudgeScoreInput = z.infer<typeof createJudgeScoreSchema>;
